const assert = require("node:assert/strict");
const { ethers } = require("hardhat");

describe("MIYAPresale instant delivery", function () {
  const MIYA_UNIT = 10n ** 8n;
  const USDT_UNIT = 10n ** 18n;
  const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
  const PRICE = 10n ** 13n;
  const ALLOCATION = 15_000_000_000n * MIYA_UNIT;
  const BUYER_CAP = 1_000_000_000n * MIYA_UNIT;

  async function fixture({ fundInventory = true } = {}) {
    await ethers.provider.send("hardhat_reset", []);
    const [owner, project, buyer, , other] = await ethers.getSigners();
    const treasury = project;
    const Token = await ethers.getContractFactory("MIYA");
    const miya = await Token.deploy(owner.address, project.address);
    await miya.waitForDeployment();
    const MockUSDT = await ethers.getContractFactory("contracts/mocks/MockUSDT.sol:MockUSDT");
    const implementation = await MockUSDT.deploy();
    await implementation.waitForDeployment();
    const runtime = await ethers.provider.getCode(await implementation.getAddress());
    await ethers.provider.send("hardhat_setCode", [USDT_ADDRESS, runtime]);
    const usdt = await ethers.getContractAt("contracts/mocks/MockUSDT.sol:MockUSDT", USDT_ADDRESS);
    const latest = await ethers.provider.getBlock("latest");
    const start = BigInt(latest.timestamp + 100);
    const end = start + 365n * 24n * 60n * 60n;
    const Sale = await ethers.getContractFactory("MIYAPresale");
    const sale = await Sale.deploy(project.address, await miya.getAddress(), USDT_ADDRESS,
      treasury.address, PRICE, ALLOCATION, BUYER_CAP, start, end);
    await sale.waitForDeployment();
    if (fundInventory) await (await miya.connect(project).transfer(await sale.getAddress(), ALLOCATION)).wait();
    await (await usdt.mint(buyer.address, 20_000n * USDT_UNIT)).wait();
    await (await usdt.connect(buyer).approve(await sale.getAddress(), 20_000n * USDT_UNIT)).wait();
    return { owner, project, buyer, treasury, other, miya, usdt, sale, start, end };
  }

  async function moveTo(timestamp) {
    await ethers.provider.send("evm_setNextBlockTimestamp", [Number(timestamp)]);
    await ethers.provider.send("evm_mine", []);
  }

  it("runs with BNB Chain chain ID 56", async function () {
    assert.equal((await ethers.provider.getNetwork()).chainId, 56n);
  });

  it("rejects any payment token other than the approved BEP-20 address", async function () {
    const [owner, project] = await ethers.getSigners();
    const treasury = project;
    const Token = await ethers.getContractFactory("MIYA");
    const miya = await Token.deploy(owner.address, project.address);
    const MockUSDT = await ethers.getContractFactory("contracts/mocks/MockUSDT.sol:MockUSDT");
    const wrong = await MockUSDT.deploy();
    const latest = await ethers.provider.getBlock("latest");
    const start = BigInt(latest.timestamp + 100);
    const Sale = await ethers.getContractFactory("MIYAPresale");
    await assert.rejects(Sale.deploy(project.address, await miya.getAddress(), await wrong.getAddress(),
      treasury.address, PRICE, ALLOCATION, BUYER_CAP, start, start + 365n * 24n * 60n * 60n), /payment token address not approved/);
  });

  it("requires the same approved wallet to own the sale and receive USDT", async function () {
    const { project, buyer, miya, start } = await fixture();
    const Sale = await ethers.getContractFactory("MIYAPresale");
    await assert.rejects(
      Sale.deploy(project.address, await miya.getAddress(), USDT_ADDRESS, buyer.address,
        PRICE, ALLOCATION, BUYER_CAP, start, start + 3600n),
      /owner and treasury must match/
    );
  });

  it("quotes 1 payment token as 100,000 MIYA", async function () {
    const { sale } = await fixture();
    assert.equal(await sale.quote(USDT_UNIT), 100_000n * MIYA_UNIT);
  });

  it("does not accept payments before the owner opens the sale", async function () {
    const { buyer, sale } = await fixture();
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /sale inactive/);
  });

  it("refuses to open the sale unless the full inventory is funded", async function () {
    const { project, sale } = await fixture({ fundInventory: false });
    await assert.rejects(sale.connect(project).openSale(), /inventory not funded/);
    assert.equal(await sale.saleStarted(), false);
  });

  it("sends MIYA to the buyer and USDT directly to treasury in one purchase", async function () {
    const { project, buyer, treasury, miya, usdt, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    const miyaOut = 100_000n * MIYA_UNIT;
    const buyerBefore = await miya.balanceOf(buyer.address);
    const treasuryBefore = await usdt.balanceOf(treasury.address);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    assert.equal(await miya.balanceOf(buyer.address), buyerBefore + miyaOut);
    assert.equal(await usdt.balanceOf(treasury.address), treasuryBefore + USDT_UNIT);
    assert.equal(await usdt.balanceOf(await sale.getAddress()), 0n);
    assert.equal(await miya.balanceOf(await sale.getAddress()), ALLOCATION - miyaOut);
    assert.equal(await sale.purchased(buyer.address), miyaOut);
    assert.equal(await sale.totalMiyaCommitted(), miyaOut);
    assert.equal(await sale.totalUsdtReceived(), USDT_UNIT);
  });

  it("returns all unsold MIYA automatically at finalization", async function () {
    const { project, buyer, treasury, miya, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    const committed = 100_000n * MIYA_UNIT;
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await moveTo(end + 1n);
    const before = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).finalizeSale()).wait();
    assert.equal(await miya.balanceOf(treasury.address), before + ALLOCATION - committed);
    assert.equal(await miya.balanceOf(await sale.getAddress()), 0n);
    assert.equal(await miya.balanceOf(buyer.address), committed);
  });

  it("limits each purchase to 1 billion MIYA but permits later purchases", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    const oneBillionMiya = 1_000_000_000n * MIYA_UNIT;
    const paymentForOneBillion = oneBillionMiya * PRICE / MIYA_UNIT;
    await (await sale.connect(buyer).buy(paymentForOneBillion)).wait();
    await (await sale.connect(buyer).buy(1n * USDT_UNIT)).wait();
    assert.equal(await sale.purchased(buyer.address), oneBillionMiya + 100_000n * MIYA_UNIT);
    await assert.rejects(sale.connect(buyer).buy(paymentForOneBillion + 1n), /payment amount not exact/);
    await assert.rejects(sale.connect(buyer).buy(paymentForOneBillion * 2n), /per-transaction cap exceeded/);
  });

  it("blocks purchases while paused", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await (await sale.connect(project).pauseSale()).wait();
    await moveTo(start);
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /sale inactive/);
  });

  it("allows the owner to resume a paused sale before its end", async function () {
    const { project, buyer, miya, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await (await sale.connect(project).pauseSale()).wait();
    await (await sale.connect(project).unpauseSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    assert.equal(await miya.balanceOf(buyer.address), 100_000n * MIYA_UNIT);
  });

  it("rejects payment amounts that would round down the MIYA allocation", async function () {
    const { sale } = await fixture();
    await assert.rejects(sale.quote(USDT_UNIT + 1n), /payment amount not exact/);
  });

  it("does not allow cancellation after the first successful purchase", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await assert.rejects(sale.connect(project).cancelSale(), /purchases already completed/);
    assert.equal(await sale.saleCancelled(), false);
    assert.equal(await sale.purchased(buyer.address), 100_000n * MIYA_UNIT);
  });

  it("allows cancellation before opening and returns all funded MIYA to treasury", async function () {
    const { project, treasury, miya, sale } = await fixture();
    const treasuryBefore = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).cancelSale()).wait();
    assert.equal(await miya.balanceOf(treasury.address), treasuryBefore + ALLOCATION);
    assert.equal(await miya.balanceOf(await sale.getAddress()), 0n);
    assert.equal(await sale.saleCancelled(), true);
  });

  it("allows cancellation after opening but before the first purchase", async function () {
    const { project, treasury, miya, sale } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    const treasuryBefore = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).cancelSale()).wait();
    assert.equal(await miya.balanceOf(treasury.address), treasuryBefore + ALLOCATION);
    assert.equal(await miya.balanceOf(await sale.getAddress()), 0n);
    assert.equal(await sale.saleCancelled(), true);
  });

  it("rejects owner-only controls from an unrelated wallet", async function () {
    const { other, sale } = await fixture();
    await assert.rejects(sale.connect(other).openSale());
    await assert.rejects(sale.connect(other).cancelSale());
  });

  it("allows any account to finalize after the deadline", async function () {
    const { project, other, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await moveTo(end + 1n);
    await (await sale.connect(other).finalizeSale()).wait();
    assert.equal(await sale.saleFinalized(), true);
  });

  it("cannot finalize early unless the full allocation is sold", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await assert.rejects(sale.connect(project).finalizeSale(), /sale not complete/);
  });

  it("does not allow purchases after the sale end", async function () {
    const { project, buyer, sale, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(end + 1n);
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /outside sale/);
  });

  it("rejects zero and too-small payment quotes", async function () {
    const { sale } = await fixture();
    await assert.rejects(sale.quote(0n), /zero payment/);
    await assert.rejects(sale.quote(1n), /payment amount not exact/);
  });
});
