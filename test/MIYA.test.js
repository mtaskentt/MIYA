const assert = require("node:assert/strict");
const { ethers, artifacts } = require("hardhat");

describe("MIYA token draft", function () {
  async function deployToken() {
    const [founder, project, recipient, spender] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    const token = await factory.deploy(founder.address, project.address);
    await token.waitForDeployment();
    return { token, founder, project, recipient, spender };
  }

  it("sets the expected token identity and 8 decimals", async function () {
    const { token } = await deployToken();
    assert.equal(await token.name(), "MIYA");
    assert.equal(await token.symbol(), "MIYA");
    assert.equal(await token.decimals(), 8n);
  });

  it("creates exactly 100 billion MIYA in the two planned initial allocations", async function () {
    const { token, founder, project } = await deployToken();
    const unit = 10n ** 8n;
    const founderAmount = 25_000_000_000n * unit;
    const projectAmount = 75_000_000_000n * unit;
    const total = 100_000_000_000n * unit;

    assert.equal(await token.TOTAL_SUPPLY(), total);
    assert.equal(await token.totalSupply(), total);
    assert.equal(await token.FOUNDER_ALLOCATION(), founderAmount);
    assert.equal(await token.PROJECT_ALLOCATION(), projectAmount);
    assert.equal(founderAmount + projectAmount, total);
    assert.equal(await token.balanceOf(founder.address), founderAmount);
    assert.equal(await token.balanceOf(project.address), projectAmount);
  });

  it("supports standard ERC-20 transfers", async function () {
    const { token, founder, recipient } = await deployToken();
    const amount = 123_456_789n;
    await (await token.connect(founder).transfer(recipient.address, amount)).wait();
    assert.equal(await token.balanceOf(recipient.address), amount);
  });

  it("supports approve and transferFrom and reduces the allowance", async function () {
    const { token, founder, recipient, spender } = await deployToken();
    const amount = 5_000_000n;

    await (await token.connect(founder).approve(spender.address, amount)).wait();
    assert.equal(await token.allowance(founder.address, spender.address), amount);

    await (await token.connect(spender).transferFrom(founder.address, recipient.address, amount)).wait();
    assert.equal(await token.balanceOf(recipient.address), amount);
    assert.equal(await token.allowance(founder.address, spender.address), 0n);
  });

  it("rejects transfers above the sender's available balance", async function () {
    const { token, founder, recipient } = await deployToken();
    const balance = await token.balanceOf(founder.address);
    await assert.rejects(
      token.connect(founder).transfer(recipient.address, balance + 1n)
    );
  });

  it("rejects transferFrom when the approved allowance is insufficient", async function () {
    const { token, founder, recipient, spender } = await deployToken();
    await (await token.connect(founder).approve(spender.address, 10n)).wait();
    await assert.rejects(
      token.connect(spender).transferFrom(founder.address, recipient.address, 11n)
    );
  });

  it("preserves total supply after transfers", async function () {
    const { token, founder, project, recipient } = await deployToken();
    const initialSupply = await token.totalSupply();

    await (await token.connect(founder).transfer(recipient.address, 1_000n)).wait();
    await (await token.connect(project).transfer(recipient.address, 2_000n)).wait();

    assert.equal(await token.totalSupply(), initialSupply);
    assert.equal(
      (await token.balanceOf(founder.address)) +
      (await token.balanceOf(project.address)) +
      (await token.balanceOf(recipient.address)),
      initialSupply
    );
  });

  it("allows a zero-value transfer without changing balances or supply", async function () {
    const { token, founder, recipient } = await deployToken();
    const supplyBefore = await token.totalSupply();
    const founderBefore = await token.balanceOf(founder.address);

    await (await token.connect(founder).transfer(recipient.address, 0n)).wait();

    assert.equal(await token.balanceOf(founder.address), founderBefore);
    assert.equal(await token.balanceOf(recipient.address), 0n);
    assert.equal(await token.totalSupply(), supplyBefore);
  });

  it("rejects zero and identical initial wallet addresses", async function () {
    const [founder, project] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    await assert.rejects(factory.deploy(ethers.ZeroAddress, project.address));
    await assert.rejects(factory.deploy(founder.address, founder.address));
  });

  it("rejects a zero project wallet", async function () {
    const [founder] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    await assert.rejects(factory.deploy(founder.address, ethers.ZeroAddress));
  });

  it("preserves an infinite allowance after transferFrom", async function () {
    const { token, founder, recipient, spender } = await deployToken();
    const maxAllowance = ethers.MaxUint256;

    await (await token.connect(founder).approve(spender.address, maxAllowance)).wait();
    await (await token.connect(spender).transferFrom(founder.address, recipient.address, 1n)).wait();

    assert.equal(await token.allowance(founder.address, spender.address), maxAllowance);
    assert.equal(await token.balanceOf(recipient.address), 1n);
  });

  it("does not expose a post-deployment mint function", async function () {
    const artifact = await artifacts.readArtifact("MIYA");
    const hasMint = artifact.abi.some(
      (item) => item.type === "function" && item.name === "mint"
    );
    assert.equal(hasMint, false);
  });

  it("emits exactly two initial mint Transfer events with the planned amounts", async function () {
    const [founder, project] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    const token = await factory.deploy(founder.address, project.address);
    const receipt = await token.deploymentTransaction().wait();
    const transfers = receipt.logs
      .map((log) => {
        try { return token.interface.parseLog(log); } catch { return null; }
      })
      .filter((event) => event && event.name === "Transfer");

    assert.equal(transfers.length, 2);
    assert.equal(transfers[0].args.from, ethers.ZeroAddress);
    assert.equal(transfers[0].args.to, founder.address);
    assert.equal(transfers[0].args.value, await token.FOUNDER_ALLOCATION());
    assert.equal(transfers[1].args.from, ethers.ZeroAddress);
    assert.equal(transfers[1].args.to, project.address);
    assert.equal(transfers[1].args.value, await token.PROJECT_ALLOCATION());
  });

  it("rejects transfers to the zero address", async function () {
    const { token, founder } = await deployToken();
    await assert.rejects(token.connect(founder).transfer(ethers.ZeroAddress, 1n));
  });

  it("emits the standard Transfer and Approval events", async function () {
    const { token, founder, recipient, spender } = await deployToken();
    await expectEvent(token, token.connect(founder).transfer(recipient.address, 7n), "Transfer");
    await expectEvent(token, token.connect(founder).approve(spender.address, 9n), "Approval");
  });

  it("exposes no owner, pause, blacklist, fee, or arbitrary balance-control functions", async function () {
    const artifact = await artifacts.readArtifact("MIYA");
    const functionNames = artifact.abi
      .filter((item) => item.type === "function")
      .map((item) => item.name);
    const forbidden = [
      "owner", "transferOwnership", "renounceOwnership", "pause", "unpause",
      "blacklist", "setBlacklist", "setFee", "setTax", "mint",
      "burn", "burnFrom", "recoverToken", "rescueTokens"
    ];
    for (const name of forbidden) {
      assert.equal(functionNames.includes(name), false, `unexpected function: ${name}`);
    }
  });
});

async function expectEvent(token, transactionPromise, eventName) {
  const tx = await transactionPromise;
  const receipt = await tx.wait();
  const parsed = receipt.logs
    .map((log) => {
      try { return token.interface.parseLog(log); } catch { return null; }
    })
    .filter((event) => event && event.name === eventName);
  assert.equal(parsed.length, 1, `expected one ${eventName} event`);
}
