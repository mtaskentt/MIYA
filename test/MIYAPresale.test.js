const assert = require("node:assert/strict");
const { ethers } = require("hardhat");

describe("MIYAPresale draft", function () {
  const MIYA_UNIT = 10n ** 8n;
  const USDT_UNIT = 10n ** 18n;
  const USDT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
  const PRICE = 10n ** 13n; // 0.00001 payment token per whole MIYA
  const ALLOCATION = 1_000_000n * MIYA_UNIT;
  const BUYER_CAP = 200_000n * MIYA_UNIT;

  async function fixture({ fundInventory = true } = {}) {
    // Reset the local chain before reusing the fixed BSC token address; hardhat_setCode
    // replaces bytecode but does not clear storage from prior test cases.
    await ethers.provider.send("hardhat_reset", []);
    const [owner, project, buyer, treasury, other] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MIYA");
    const miya = await Token.deploy(owner.address, project.address);
    await miya.waitForDeployment();

    const MockUSDT = await ethers.getContractFactory("MockUSDT");
    const usdtImplementation = await MockUSDT.deploy();
    await usdtImplementation.waitForDeployment();
    const mockRuntime = await ethers.provider.getCode(await usdtImplementation.getAddress());
    await ethers.provider.send("hardhat_setCode", [USDT_ADDRESS, mockRuntime]);
    const usdt = await ethers.getContractAt("MockUSDT", USDT_ADDRESS);

    const latest = await ethers.provider.getBlock("latest");
    const start = BigInt(latest.timestamp + 100);
    const end = start + 3600n;

    const Sale = await ethers.getContractFactory("MIYAPresale");
    const sale = await Sale.deploy(
      project.address,
      await miya.getAddress(),
      USDT_ADDRESS,
      treasury.address,
      PRICE,
      ALLOCATION,
      BUYER_CAP,
      start,
      end
    );
    await sale.waitForDeployment();

    if (fundInventory) {
      await (await miya.connect(project).transfer(await sale.getAddress(), ALLOCATION)).wait();
    }
    await (await usdt.mint(buyer.address, 10n * USDT_UNIT)).wait();
    await (await usdt.connect(buyer).approve(await sale.getAddress(), 10n * USDT_UNIT)).wait();

    return { owner, project, buyer, treasury, other, miya, usdt, sale, start, end };
  }

  async function moveTo(timestamp) {
    await ethers.provider.send("evm_setNextBlockTimestamp", [Number(timestamp)]);
    await ethers.provider.send("evm_mine", []);
  }

  it("runs the local Hardhat suite with BNB Chain chain ID 56", async function () {
    assert.equal((await ethers.provider.getNetwork()).chainId, 56n);
  });

  it("rejects a payment token at any address other than the approved BEP-20 address", async function () {
    const [owner, project, buyer, treasury] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("MIYA");
    const miya = await Token.deploy(owner.address, project.address);
    await miya.waitForDeployment();
    const MockUSDT = await ethers.getContractFactory("MockUSDT");
    const wrongPaymentToken = await MockUSDT.deploy();
    await wrongPaymentToken.waitForDeployment();
    const latest = await ethers.provider.getBlock("latest");
    const start = BigInt(latest.timestamp + 100);
    const Sale = await ethers.getContractFactory("MIYAPresale");
    await assert.rejects(
      Sale.deploy(project.address, await miya.getAddress(), await wrongPaymentToken.getAddress(),
        treasury.address, PRICE, ALLOCATION, BUYER_CAP, start, start + 3600n),
      /payment token address not approved/
    );
  });

  it("quotes 1 payment token as 100,000 MIYA at the configured indicative price", async function () {
    const { sale } = await fixture();
    assert.equal(await sale.quote(USDT_UNIT), 100_000n * MIYA_UNIT);
  });

  it("does not accept payments before the owner opens the sale", async function () {
    const { buyer, sale } = await fixture();
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /sale inactive/);
  });

  it("rejects purchases unless the full sale inventory is funded", async function () {
    const { project, buyer, usdt, sale, start } = await fixture({ fundInventory: false });
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);

    const buyerBalanceBefore = await usdt.balanceOf(buyer.address);
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /inventory not funded/);
    assert.equal(await usdt.balanceOf(buyer.address), buyerBalanceBefore);
    assert.equal(await usdt.balanceOf(await sale.getAddress()), 0n);
  });

  it("does not release escrowed payment to the treasury before finalization", async function () {
    const { project, buyer, treasury, usdt, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();

    await assert.rejects(sale.connect(project).withdrawProceeds(), /proceeds unavailable/);
    assert.equal(await usdt.balanceOf(await sale.getAddress()), USDT_UNIT);
    assert.equal(await usdt.balanceOf(treasury.address), 0n);
  });

  it("escrows payment and reserves MIYA until finalization", async function () {
    const { project, buyer, treasury, miya, usdt, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);

    const miyaOut = 100_000n * MIYA_UNIT;
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();

    assert.equal(await usdt.balanceOf(await sale.getAddress()), USDT_UNIT);
    assert.equal(await usdt.balanceOf(treasury.address), 0n);
    assert.equal(await miya.balanceOf(buyer.address), 0n);
    assert.equal(await sale.purchased(buyer.address), miyaOut);
    assert.equal(await sale.contributions(buyer.address), USDT_UNIT);
    assert.equal(await sale.totalMiyaCommitted(), miyaOut);
    assert.equal(await sale.totalUsdtEscrowed(), USDT_UNIT);

    await moveTo(end + 1n);
    await (await sale.connect(project).finalizeSale()).wait();
    await (await sale.connect(buyer).claimTokens()).wait();
    await (await sale.connect(project).withdrawProceeds()).wait();

    assert.equal(await miya.balanceOf(buyer.address), miyaOut);
    assert.equal(await usdt.balanceOf(treasury.address), USDT_UNIT);
    assert.equal(await usdt.balanceOf(await sale.getAddress()), 0n);
  });

  it("automatically returns unsold MIYA to the fixed treasury on finalization and preserves buyer claims", async function () {
    const { project, buyer, treasury, miya, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await moveTo(end + 1n);

    const committed = 100_000n * MIYA_UNIT;
    const treasuryBefore = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).finalizeSale()).wait();

    assert.equal((await miya.balanceOf(treasury.address)) - treasuryBefore, ALLOCATION - committed);
    assert.equal(await miya.balanceOf(await sale.getAddress()), committed);

    await (await sale.connect(buyer).claimTokens()).wait();
    assert.equal(await miya.balanceOf(buyer.address), committed);
    assert.equal(await miya.balanceOf(await sale.getAddress()), 0n);
  });

  it("returns only unsold MIYA to treasury even when a buyer claims before finalization", async function () {
    const { project, buyer, treasury, miya, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await (await sale.connect(buyer).claimTokens()).catch(() => {});
    await moveTo(end + 1n);
    const treasuryBefore = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).finalizeSale()).wait();
    assert.equal(await miya.balanceOf(treasury.address), treasuryBefore + (ALLOCATION - 200_000n * MIYA_UNIT));
    assert.equal(await miya.balanceOf(await sale.getAddress()), 200_000n * MIYA_UNIT);
  });

  it("enforces the cumulative per-buyer cap", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(2n * USDT_UNIT)).wait();
    await assert.rejects(sale.connect(buyer).buy(1n * USDT_UNIT), /buyer cap exceeded/);
  });

  it("blocks purchases while paused", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await (await sale.connect(project).pauseSale()).wait();
    await moveTo(start);
    await assert.rejects(sale.connect(buyer).buy(USDT_UNIT), /sale inactive/);
  });

  it("allows the owner to resume a paused sale before its end", async function () {
    const { project, buyer, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await (await sale.connect(project).pauseSale()).wait();
    await (await sale.connect(project).unpauseSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    assert.equal(await sale.purchased(buyer.address), 100_000n * MIYA_UNIT);
  });

  it("rejects payment amounts that would round down the buyer's MIYA allocation", async function () {
    const { sale } = await fixture();
    await assert.rejects(sale.quote(USDT_UNIT + 1n), /payment amount not exact/);
  });

  it("allows a buyer to reclaim escrowed payment if the owner cancels", async function () {
    const { project, buyer, usdt, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await (await sale.connect(project).cancelSale()).wait();
    await (await sale.connect(buyer).claimRefund()).wait();

    assert.equal(await usdt.balanceOf(buyer.address), 10n * USDT_UNIT);
    assert.equal(await usdt.balanceOf(await sale.getAddress()), 0n);
    assert.equal(await sale.refunded(buyer.address), true);
    await assert.rejects(sale.connect(buyer).claimRefund(), /nothing to refund/);
    await assert.rejects(sale.connect(buyer).claimTokens(), /sale not finalized/);
  });

  it("automatically returns the entire MIYA inventory to treasury on cancellation", async function () {
    const { project, buyer, treasury, miya, sale, start } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    const treasuryBefore = await miya.balanceOf(treasury.address);
    await (await sale.connect(project).cancelSale()).wait();
    assert.equal(await miya.balanceOf(treasury.address), treasuryBefore + ALLOCATION);
    assert.equal(await miya.balanceOf(await sale.getAddress()), 0n);
    await assert.rejects(sale.connect(project).openSale(), /cannot open/);
  });

  it("rejects owner-only controls from an unrelated wallet", async function () {
    const { other, buyer, sale } = await fixture();
    await assert.rejects(sale.connect(other).openSale());
    await assert.rejects(sale.connect(other).cancelSale());
    await assert.rejects(sale.connect(other).withdrawProceeds());
    await assert.rejects(sale.connect(other).cancelSale());
  });

  it("allows any account to finalize after the sale deadline", async function () {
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

  it("does not allow a second token claim", async function () {
    const { project, buyer, sale, start, end } = await fixture();
    await (await sale.connect(project).openSale()).wait();
    await moveTo(start);
    await (await sale.connect(buyer).buy(USDT_UNIT)).wait();
    await moveTo(end + 1n);
    await (await sale.connect(project).finalizeSale()).wait();
    await (await sale.connect(buyer).claimTokens()).wait();
    await assert.rejects(sale.connect(buyer).claimTokens(), /nothing to claim/);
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
