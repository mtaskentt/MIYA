const { ethers, network } = require("hardhat");

async function main() {
  if (network.name !== "bscMainnet") {
    throw new Error(`Refusing mainnet check on unexpected network: ${network.name}`);
  }
  const chain = await ethers.provider.getNetwork();
  if (chain.chainId !== 56n) {
    throw new Error(`Wrong chain: expected BNB Smart Chain Mainnet 56, got ${chain.chainId}`);
  }
  const block = await ethers.provider.getBlockNumber();
  const fee = await ethers.provider.getFeeData();
  console.log(JSON.stringify({
    status: "READ_ONLY_MAINNET_RPC_CHECK_PASSED",
    network: "BNB Smart Chain Mainnet",
    chainId: chain.chainId.toString(),
    latestBlock: block,
    gasPriceWei: fee.gasPrice?.toString() ?? null,
    maxFeePerGasWei: fee.maxFeePerGas?.toString() ?? null,
    deploymentPerformed: false,
    walletConnected: false
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
