const { expect } = require("chai");
const { ethers, network } = require("hardhat");
const allocation = require("../miya-allocation.json");

const SALE_ADDRESS = "0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e";
const MIYA_ADDRESS = "0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC";
const PAYMENT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
const TREASURY_ADDRESS = "0x0e3336559279168e6942bc44783cd137f64b5f9b";
// Used only on a disposable local BSC fork as a funded test buyer.
const FUNDED_BUYER_ADDRESS = "0xb720ea2a201c03578cca05191e8b4ab859704cfe";
const MIYA_UNIT = 10n ** 8n;
const USD_UNIT = 10n ** 18n;
const PURCHASE_ALLOCATION = BigInt(allocation.purchaseInventory) * MIYA_UNIT;
const REWARDS_RESERVE = BigInt(allocation.rewardsReserve) * MIYA_UNIT;

const forkDescribe = process.env.RUN_BSC_FORK_TEST === "true" && process.env.BSC_RPC_URL ? describe : describe.skip;

describe("MIYA allocation configuration", function () {
  it("pins the approved 14B rewards reserve and reconciles the original 75B project allocation", function () {
    expect(allocation.rewardsReserve).to.equal("14000000000");
    expect(allocation.purchaseInventory).to.equal("60000000000");
    expect(allocation.rewardsDistributed).to.equal("1000000000");
    expect(BigInt(allocation.purchaseInventory) + BigInt(allocation.rewardsReserve)).to.equal(74_000_000_000n);
    expect(BigInt(allocation.purchaseInventory) + BigInt(allocation.rewardsReserve) + BigInt(allocation.rewardsDistributed)).to.equal(75_000_000_000n);
  });
});

forkDescribe("MIYA deployed BSC purchase contract fork test", function () {
  it("checks the deployed contract, exact treasury allowance and a simulated atomic purchase", async function () {
    this.timeout(120000);
    const chain = await ethers.provider.getNetwork();
    expect(chain.chainId).to.equal(56n);

    const erc20Abi = [
      "function decimals() view returns (uint8)",
      "function balanceOf(address) view returns (uint256)",
      "function allowance(address,address) view returns (uint256)",
      "function approve(address,uint256) returns (bool)"
    ];
    const miya = new ethers.Contract(MIYA_ADDRESS, erc20Abi, ethers.provider);
    const payment = new ethers.Contract(PAYMENT_ADDRESS, erc20Abi, ethers.provider);
    const saleAbi = [
      "function miya() view returns (address)",
      "function paymentToken() view returns (address)",
      "function treasury() view returns (address)",
      "function MAX_INVENTORY() view returns (uint256)",
      "function MIYA_SCALE() view returns (uint256)",
      "function PRICE_PER_MIYA_USDT() view returns (uint256)",
      "function totalSold() view returns (uint256)",
      "function quoteMiyaOut(uint256) view returns (uint256)",
      "function buy(uint256,uint256) returns (uint256)"
    ];
    // Use a read-only provider until the explicitly impersonated buyer is connected.
    const sale = new ethers.Contract(SALE_ADDRESS, saleAbi, ethers.provider);

    expect(await ethers.provider.getCode(SALE_ADDRESS)).not.to.equal("0x");
    expect(await ethers.provider.getCode(MIYA_ADDRESS)).not.to.equal("0x");
    expect(await ethers.provider.getCode(PAYMENT_ADDRESS)).not.to.equal("0x");
    expect((await sale.miya()).toLowerCase()).to.equal(MIYA_ADDRESS.toLowerCase());
    expect((await sale.paymentToken()).toLowerCase()).to.equal(PAYMENT_ADDRESS.toLowerCase());
    expect((await sale.treasury()).toLowerCase()).to.equal(TREASURY_ADDRESS.toLowerCase());
    expect(await sale.MAX_INVENTORY()).to.equal(PURCHASE_ALLOCATION);
    expect(await sale.MIYA_SCALE()).to.equal(MIYA_UNIT);
    expect(await sale.PRICE_PER_MIYA_USDT()).to.equal(10n ** 13n);
    const soldBefore = await sale.totalSold();
    expect(soldBefore).to.be.lte(PURCHASE_ALLOCATION);
    const remainingBefore = PURCHASE_ALLOCATION - soldBefore;

    expect(await miya.decimals()).to.equal(8n);
    expect(await payment.decimals()).to.equal(18n);
    const treasuryMiyaBefore = await miya.balanceOf(TREASURY_ADDRESS);
    expect(remainingBefore).to.be.gte(2_000_000n * MIYA_UNIT);
    expect(treasuryMiyaBefore).to.be.gte(remainingBefore + REWARDS_RESERVE);
    expect(await miya.allowance(TREASURY_ADDRESS, SALE_ADDRESS)).to.equal(remainingBefore);

    const buyerPaymentBefore = await payment.balanceOf(FUNDED_BUYER_ADDRESS);
    expect(buyerPaymentBefore).to.be.gte(20n * USD_UNIT);

    await network.provider.send("hardhat_setBalance", [
      FUNDED_BUYER_ADDRESS,
      "0x56BC75E2D63100000"
    ]);
    await network.provider.send("hardhat_impersonateAccount", [FUNDED_BUYER_ADDRESS]);
    const buyerSigner = await ethers.getSigner(FUNDED_BUYER_ADDRESS);
    const buyerPayment = payment.connect(buyerSigner);
    const existingAllowance = await payment.allowance(FUNDED_BUYER_ADDRESS, SALE_ADDRESS);
    if (existingAllowance > 0n) {
      await (await buyerPayment.approve(SALE_ADDRESS, 0n)).wait();
    }
    await (await buyerPayment.approve(SALE_ADDRESS, 20n * USD_UNIT)).wait();

    const buyerMiyaBefore = await miya.balanceOf(FUNDED_BUYER_ADDRESS);
    const treasuryPaymentBefore = await payment.balanceOf(TREASURY_ADDRESS);
    const expectedMiya = 2_000_000n * MIYA_UNIT;
    const quote = await sale.quoteMiyaOut(20n * USD_UNIT);
    expect(quote).to.equal(expectedMiya);

    await (await sale.connect(buyerSigner).buy(20n * USD_UNIT, expectedMiya)).wait();

    expect(await payment.balanceOf(TREASURY_ADDRESS) - treasuryPaymentBefore).to.equal(20n * USD_UNIT);
    expect(await miya.balanceOf(FUNDED_BUYER_ADDRESS) - buyerMiyaBefore).to.equal(expectedMiya);
    expect(await miya.balanceOf(TREASURY_ADDRESS)).to.equal(treasuryMiyaBefore - expectedMiya);
    expect(await miya.balanceOf(TREASURY_ADDRESS)).to.be.gte(REWARDS_RESERVE);
    expect(await sale.totalSold()).to.equal(soldBefore + expectedMiya);
    expect(await miya.allowance(TREASURY_ADDRESS, SALE_ADDRESS)).to.equal(remainingBefore - expectedMiya);

    await network.provider.send("hardhat_stopImpersonatingAccount", [FUNDED_BUYER_ADDRESS]);
  });
});
