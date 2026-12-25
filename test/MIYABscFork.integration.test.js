const { expect } = require("chai");
const { ethers, network } = require("hardhat");

const MIYA_ADDRESS = "0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC";
const PAYMENT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
const TREASURY_ADDRESS = "0x0e3336559279168e6942bc44783cd137f64b5f9b";
// A BSC-USD liquidity-pair contract used only as a funded fork-test buyer.
const FUNDED_BUYER_ADDRESS = "0xb720ea2a201c03578cca05191e8b4ab859704cfe";
const MIYA_UNIT = 10n ** 8n;
const USD_UNIT = 10n ** 18n;
const PURCHASE_ALLOCATION = 60_000_000_000n * MIYA_UNIT;
const REWARDS_RESERVE = 15_000_000_000n * MIYA_UNIT;

const forkDescribe = process.env.BSC_RPC_URL ? describe : describe.skip;

forkDescribe("MIYA BSC mainnet-fork integration", function () {
  it("checks live token addresses, treasury inventory, exact allowance and a small atomic purchase", async function () {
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

    expect(await miya.decimals()).to.equal(8n);
    expect(await payment.decimals()).to.equal(18n);
    expect(await ethers.provider.getCode(MIYA_ADDRESS)).not.to.equal("0x");
    expect(await ethers.provider.getCode(PAYMENT_ADDRESS)).not.to.equal("0x");

    const treasuryMiyaBefore = await miya.balanceOf(TREASURY_ADDRESS);
    expect(treasuryMiyaBefore >= PURCHASE_ALLOCATION + REWARDS_RESERVE).to.equal(true);

    const buyerPaymentBefore = await payment.balanceOf(FUNDED_BUYER_ADDRESS);
    expect(buyerPaymentBefore >= 20n * USD_UNIT).to.equal(true);

    const [deployer] = await ethers.getSigners();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase", deployer);
    const sale = await Sale.deploy(MIYA_ADDRESS, PAYMENT_ADDRESS, TREASURY_ADDRESS);
    await sale.waitForDeployment();
    const saleAddress = await sale.getAddress();

    await network.provider.send("hardhat_setBalance", [
      TREASURY_ADDRESS,
      "0x56BC75E2D63100000"
    ]);
    await network.provider.send("hardhat_impersonateAccount", [TREASURY_ADDRESS]);
    const treasurySigner = await ethers.getSigner(TREASURY_ADDRESS);
    const treasuryMiya = miya.connect(treasurySigner);
    await (await treasuryMiya.approve(saleAddress, PURCHASE_ALLOCATION)).wait();
    expect(await miya.allowance(TREASURY_ADDRESS, saleAddress)).to.equal(PURCHASE_ALLOCATION);

    await network.provider.send("hardhat_setBalance", [
      FUNDED_BUYER_ADDRESS,
      "0x56BC75E2D63100000"
    ]);
    await network.provider.send("hardhat_impersonateAccount", [FUNDED_BUYER_ADDRESS]);
    const buyerSigner = await ethers.getSigner(FUNDED_BUYER_ADDRESS);
    const buyerPayment = payment.connect(buyerSigner);
    await (await buyerPayment.approve(saleAddress, 20n * USD_UNIT)).wait();

    const buyerMiyaBefore = await miya.balanceOf(FUNDED_BUYER_ADDRESS);
    const treasuryPaymentBefore = await payment.balanceOf(TREASURY_ADDRESS);
    const expectedMiya = 2_000_000n * MIYA_UNIT;
    await (await sale.connect(buyerSigner).buy(20n * USD_UNIT, expectedMiya)).wait();

    expect(await payment.balanceOf(TREASURY_ADDRESS) - treasuryPaymentBefore).to.equal(20n * USD_UNIT);
    expect(await miya.balanceOf(FUNDED_BUYER_ADDRESS) - buyerMiyaBefore).to.equal(expectedMiya);
    expect(await miya.balanceOf(TREASURY_ADDRESS)).to.equal(treasuryMiyaBefore - expectedMiya);
    expect((await miya.balanceOf(TREASURY_ADDRESS)) >= REWARDS_RESERVE).to.equal(true);
    expect(await sale.totalSold()).to.equal(expectedMiya);
    expect(await miya.allowance(TREASURY_ADDRESS, saleAddress)).to.equal(PURCHASE_ALLOCATION - expectedMiya);

    await network.provider.send("hardhat_stopImpersonatingAccount", [TREASURY_ADDRESS]);
    await network.provider.send("hardhat_stopImpersonatingAccount", [FUNDED_BUYER_ADDRESS]);
  });
});
