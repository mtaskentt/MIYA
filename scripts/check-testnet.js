const { ethers, network } = require("hardhat");

async function main() {
  if (network.name !== "bscTestnet") {
    throw new Error(`Refusing network check on unexpected Hardhat network: ${network.name}`);
  }

  const actual = await ethers.provider.getNetwork();
  if (actual.chainId !== 97n) {
    throw new Error(`Wrong chain ID. Expected BSC Testnet 97, received ${actual.chainId}`);
  }

  const block = await ethers.provider.getBlockNumber();
  console.log("BSC Testnet RPC check passed.");
  console.log(JSON.stringify({
    network: "BSC Testnet",
    chainId: actual.chainId.toString(),
    latestBlock: block,
    rpc: process.env.BSC_TESTNET_RPC_URL ? "custom environment URL" : "BNB Chain public RPC"
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
