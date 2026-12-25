const assert = require("node:assert/strict");
const { ethers } = require("hardhat");

describe("MIYADirectPurchase", function () {
  const USDT = 10n ** 18n;
  const MIYA = 10n ** 8n;

  async function setup() {
    const [owner, treasury, buyer, other] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MIYA");
    const miya = await Token.deploy(owner.address, treasury.address);
    await miya.waitForDeployment();

    const Mock = await ethers.getContractFactory("MockUSDT");
    const usdt = await Mock.deploy();
    await usdt.waitForDeployment();

    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const purchase = await Sale.deploy(await miya.getAddress(), await usdt.getAddress(), treasury.address);
    await purchase.waitForDeployment();

    await miya.connect(treasury).approve(await purchase.getAddress(), ethers.MaxUint256);
    await usdt.mint(buyer.address, 10_000n * USDT);
    await usdt.connect(buyer).approve(await purchase.getAddress(), ethers.MaxUint256);
    return { owner, treasury, buyer, other, miya, usdt, purchase };
  }

  it("quotes the agreed reference price with 8-decimal MIYA and 18-decimal BSC USD", async function () {
    const { purchase } = await setup();
    assert.equal(await purchase.quoteMiyaOut(1n * USDT), 100_000n * MIYA);
    assert.equal(await purchase.quoteMiyaOut(20n * USDT), 2_000_000n * MIYA);
    assert.equal(await purchase.quoteMiyaOut(2_000n * USDT), 200_000_000n * MIYA);
  });

  it("rounds down at the 8-decimal MIYA base-unit boundary without over-quoting", async function () {
    const { purchase } = await setup();
    const oneMiyaBaseUnitPayment = 10n ** 5n;

    assert.equal(await purchase.quoteMiyaOut(oneMiyaBaseUnitPayment - 1n), 0n);
    assert.equal(await purchase.quoteMiyaOut(oneMiyaBaseUnitPayment), 1n);
    assert.equal(await purchase.quoteMiyaOut(oneMiyaBaseUnitPayment + 1n), 1n);

    const samples = [
      1n,
      oneMiyaBaseUnitPayment - 1n,
      oneMiyaBaseUnitPayment,
      3n * oneMiyaBaseUnitPayment + 7n,
      1n * USDT,
      20n * USDT,
      2_000n * USDT
    ];
    let previousQuote = 0n;
    for (const amount of samples) {
      const quote = await purchase.quoteMiyaOut(amount);
      assert.equal(quote, amount * MIYA / (10n ** 13n));
      assert.ok(quote >= previousQuote, "quote must not decrease as payment increases");
      previousQuote = quote;
    }
  });

  it("sends payment directly to treasury and MIYA directly to the buyer atomically", async function () {
    const { treasury, buyer, miya, usdt, purchase } = await setup();
    const payment = 20n * USDT;
    const expected = 2_000_000n * MIYA;
    const treasuryBefore = await usdt.balanceOf(treasury.address);
    const buyerBefore = await miya.balanceOf(buyer.address);

    const tx = await purchase.connect(buyer).buy(payment, expected);
    const receipt = await tx.wait();
    const parsed = receipt.logs
      .map((log) => { try { return purchase.interface.parseLog(log); } catch { return null; } })
      .find((event) => event && event.name === "Purchased");

    assert.ok(parsed);
    assert.equal(parsed.args.buyer, buyer.address);
    assert.equal(parsed.args.usdtAmount, payment);
    assert.equal(parsed.args.miyaAmount, expected);
    assert.equal((await usdt.balanceOf(treasury.address)) - treasuryBefore, payment);
    assert.equal((await miya.balanceOf(buyer.address)) - buyerBefore, expected);
    assert.equal(await purchase.totalSold(), expected);
  });

  it("has no time window or per-wallet cap while preserving the total 60B inventory", async function () {
    const { buyer, miya, purchase } = await setup();
    const oneBuy = 1_000n * USDT;
    await (await purchase.connect(buyer).buy(oneBuy, 0)).wait();
    await (await purchase.connect(buyer).buy(oneBuy, 0)).wait();
    assert.equal(await miya.balanceOf(buyer.address), 200_000_000n * MIYA);
    assert.equal(await purchase.MAX_INVENTORY(), 60_000_000_000n * MIYA);
  });

  it("rejects zero payment and amounts too small to produce one base unit", async function () {
    const { buyer, purchase } = await setup();
    await assert.rejects(purchase.connect(buyer).buy(0, 0), /Zero payment/i);
    await assert.rejects(purchase.connect(buyer).buy(1, 0), /Payment too small/i);
  });

  it("enforces the buyer's minimum MIYA output", async function () {
    const { buyer, purchase } = await setup();
    await assert.rejects(purchase.connect(buyer).buy(USDT, 100_001n * MIYA), /Slippage/i);
  });

  it("reverts payment atomically if treasury has not approved or lacks MIYA", async function () {
    const { treasury, buyer, miya, usdt, purchase } = await setup();
    await (await miya.connect(treasury).approve(await purchase.getAddress(), 0)).wait();
    const treasuryBefore = await usdt.balanceOf(treasury.address);
    const buyerBefore = await usdt.balanceOf(buyer.address);

    await assert.rejects(purchase.connect(buyer).buy(USDT, 0));
    assert.equal(await usdt.balanceOf(treasury.address), treasuryBefore);
    assert.equal(await usdt.balanceOf(buyer.address), buyerBefore);
    assert.equal(await purchase.totalSold(), 0n);
  });

  it("rejects purchases after the 60B inventory has been consumed", async function () {
    const { treasury, buyer, miya, usdt, purchase } = await setup();
    const inventory = await purchase.MAX_INVENTORY();
    await (await miya.connect(treasury).approve(await purchase.getAddress(), inventory)).wait();
    const exactPayment = inventory * 10n ** 13n / (10n ** 8n);
    await usdt.mint(buyer.address, exactPayment);
    await (await usdt.connect(buyer).approve(await purchase.getAddress(), exactPayment)).wait();
    await (await purchase.connect(buyer).buy(exactPayment, inventory)).wait();
    await assert.rejects(purchase.connect(buyer).buy(USDT, 0), /Inventory exhausted/i);
  });

  it("rejects invalid constructor addresses", async function () {
    const { owner, treasury, miya, usdt } = await setup();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    await assert.rejects(Sale.deploy(ethers.ZeroAddress, await usdt.getAddress(), treasury.address));
    await assert.rejects(Sale.deploy(await miya.getAddress(), ethers.ZeroAddress, treasury.address));
    await assert.rejects(Sale.deploy(await miya.getAddress(), await usdt.getAddress(), ethers.ZeroAddress));
  });

  it("rejects a payment token that returns false from transferFrom", async function () {
    const { treasury, buyer, miya } = await setup();
    const BadToken = await ethers.getContractFactory("MockFalseReturnUSDT");
    const badToken = await BadToken.deploy();
    await badToken.waitForDeployment();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const sale = await Sale.deploy(await miya.getAddress(), await badToken.getAddress(), treasury.address);
    await sale.waitForDeployment();
    await miya.connect(treasury).approve(await sale.getAddress(), ethers.MaxUint256);

    await assert.rejects(sale.connect(buyer).buy(USDT, 0), /Payment failed/i);
    assert.equal(await sale.totalSold(), 0n);
  });

  it("rejects a payment token that returns no data from transferFrom", async function () {
    const { treasury, buyer, miya } = await setup();
    const BadToken = await ethers.getContractFactory("MockNoReturnUSDT");
    const badToken = await BadToken.deploy();
    await badToken.waitForDeployment();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const sale = await Sale.deploy(await miya.getAddress(), await badToken.getAddress(), treasury.address);
    await sale.waitForDeployment();
    await miya.connect(treasury).approve(await sale.getAddress(), ethers.MaxUint256);

    await assert.rejects(sale.connect(buyer).buy(USDT, 0));
    assert.equal(await sale.totalSold(), 0n);
  });

  it("blocks a reentrant purchase attempt from the payment token", async function () {
    const { treasury, buyer, miya } = await setup();
    const ReentrantToken = await ethers.getContractFactory("MockReentrantUSDT");
    const token = await ReentrantToken.deploy();
    await token.waitForDeployment();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const sale = await Sale.deploy(await miya.getAddress(), await token.getAddress(), treasury.address);
    await sale.waitForDeployment();

    await miya.connect(treasury).approve(await sale.getAddress(), ethers.MaxUint256);
    await token.mint(buyer.address, USDT);
    await token.configureReentry(await sale.getAddress(), true);

    const expected = 100_000n * MIYA;
    await (await sale.connect(buyer).buy(USDT, expected)).wait();

    assert.equal(await token.reentryBlocked(), true);
    assert.equal(await sale.totalSold(), expected);
    assert.equal(await miya.balanceOf(buyer.address), expected);
  });

  it("rejects fee-on-transfer payment tokens and rolls the payment back", async function () {
    const { treasury, buyer, miya } = await setup();
    const FeeToken = await ethers.getContractFactory("MockFeeOnTransferUSDT");
    const token = await FeeToken.deploy();
    await token.waitForDeployment();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const sale = await Sale.deploy(await miya.getAddress(), await token.getAddress(), treasury.address);
    await sale.waitForDeployment();

    await token.mint(buyer.address, USDT);
    const buyerBefore = await token.balanceOf(buyer.address);
    const treasuryBefore = await token.balanceOf(treasury.address);
    await assert.rejects(sale.connect(buyer).buy(USDT, 0), /Incorrect payment/i);

    assert.equal(await token.balanceOf(buyer.address), buyerBefore);
    assert.equal(await token.balanceOf(treasury.address), treasuryBefore);
    assert.equal(await sale.totalSold(), 0n);
  });

  it("rejects a MIYA token that reports success without delivering the quoted amount", async function () {
    const { treasury, buyer, usdt } = await setup();
    const FakeMiya = await ethers.getContractFactory("MockShortDeliveryMIYA");
    const fakeMiya = await FakeMiya.deploy();
    await fakeMiya.waitForDeployment();
    const Sale = await ethers.getContractFactory("MIYADirectPurchase");
    const sale = await Sale.deploy(await fakeMiya.getAddress(), await usdt.getAddress(), treasury.address);
    await sale.waitForDeployment();
    await usdt.connect(buyer).approve(await sale.getAddress(), ethers.MaxUint256);

    const buyerBefore = await usdt.balanceOf(buyer.address);
    const treasuryBefore = await usdt.balanceOf(treasury.address);
    await assert.rejects(sale.connect(buyer).buy(USDT, 0), /Incorrect MIYA delivery/i);

    assert.equal(await usdt.balanceOf(buyer.address), buyerBefore);
    assert.equal(await usdt.balanceOf(treasury.address), treasuryBefore);
    assert.equal(await sale.totalSold(), 0n);
  });
});
