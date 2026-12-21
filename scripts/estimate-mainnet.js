const { ethers, network } = require("hardhat");

// Read-only deployment estimate. This script never signs or broadcasts a transaction.
// Wallet addresses confirmed by the founder for the MetaMask setup on 21 Dec 2026.
const FOUNDER_WALLET = "0x73bd0b58020fa9ae0cd01057e7b8125621fe691d";
const PROJECT_WALLET = "0x0e3336559279168e6942bc44783cd137f64b5f9b";

async function main() {
  if (network.name !== "bscMainnet") {
    throw new Error(`Refusing estimate on unexpected network: ${network.name}`);
  }

  const chain = await ethers.provider.getNetwork();
  if (chain.chainId !== 56n) {
    throw new Error(`Wrong chain: expected BNB Smart Chain Mainnet 56, got ${chain.chainId}`);
  }

  const founderWallet = ethers.getAddress(FOUNDER_WALLET);
  const projectWallet = ethers.getAddress(PROJECT_WALLET);
  if (founderWallet === ethers.ZeroAddress || projectWallet === ethers.ZeroAddress ||
      founderWallet === projectWallet) {
    throw new Error("Invalid allocation wallet configuration.");
  }

  // Estimate from the founder allocation address. No signer/private key is loaded.
  const factory = await ethers.getContractFactory("MIYA");
  const deploymentTx = await factory.getDeployTransaction(founderWallet, projectWallet);
  const gasLimit = await ethers.provider.estimateGas({
    ...deploymentTx,
    from: founderWallet
  });
  const feeData = await ethers.provider.getFeeData();
  const gasPrice = feeData.gasPrice ?? feeData.maxFeePerGas;
  if (gasPrice === null || gasPrice === undefined) {
    throw new Error("RPC did not return a usable gas price; no estimate can be shown.");
  }

  const estimatedCostWei = gasLimit * gasPrice;
  const balance = await ethers.provider.getBalance(founderWallet);

  console.log(JSON.stringify({
    status: "READ_ONLY_ESTIMATE_ONLY",
    network: "BNB Smart Chain Mainnet",
    chainId: chain.chainId.toString(),
    token: "MIYA",
    founderWallet,
    projectWallet,
    estimatedGas: gasLimit.toString(),
    gasPriceGwei: ethers.formatUnits(gasPrice, "gwei"),
    estimatedCostBNB: ethers.formatEther(estimatedCostWei),
    founderWalletBalanceBNB: ethers.formatEther(balance),
    deploymentPerformed: false,
    transactionBroadcast: false,
    walletSignerLoaded: false,
    note: "Estimate only. Actual gas and fee may differ at signing time."
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
