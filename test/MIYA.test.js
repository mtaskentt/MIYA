const assert = require("node:assert/strict");
const { ethers, artifacts } = require("hardhat");

describe("MIYA token draft", function () {
  async function deployToken() {
    const [founder, project, recipient] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    const token = await factory.deploy(founder.address, project.address);
    await token.waitForDeployment();
    return { token, founder, project, recipient };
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
    assert.equal(await token.balanceOf(founder.address), founderAmount);
    assert.equal(await token.balanceOf(project.address), projectAmount);
  });

  it("supports standard ERC-20 transfers", async function () {
    const { token, founder, recipient } = await deployToken();
    const amount = 123_456_789n;
    await (await token.connect(founder).transfer(recipient.address, amount)).wait();
    assert.equal(await token.balanceOf(recipient.address), amount);
  });

  it("rejects zero and identical initial wallet addresses", async function () {
    const [founder, project] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("MIYA");
    await assert.rejects(factory.deploy(ethers.ZeroAddress, project.address));
    await assert.rejects(factory.deploy(founder.address, founder.address));
  });

  it("does not expose a post-deployment mint function", async function () {
    const artifact = await artifacts.readArtifact("MIYA");
    const hasMint = artifact.abi.some(
      (item) => item.type === "function" && item.name === "mint"
    );
    assert.equal(hasMint, false);
  });
});
