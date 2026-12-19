const { ethers, network } = require("hardhat");

const APPROVAL_PHRASE = "I_HAVE_REVIEWED_AND_APPROVE_MAINNET_DEPLOYMENT";

function requiredAddress(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return ethers.getAddress(value);
}

async function main() {
  // Deliberate fail-closed gate: this script cannot run without a separate,
  // explicit local approval value supplied by the founder after reviewing the report.
  if (process.env.MIYA_MAINNET_DEPLOYMENT_APPROVED !== APPROVAL_PHRASE) {
    throw new Error("MAINNET DEPLOYMENT BLOCKED: explicit founder approval flag is absent.");
  }
  if (network.name !== "bscMainnet") {
    throw new Error(`Refusing deployment on unexpected network: ${network.name}`);
  }

  const chain = await ethers.provider.getNetwork();
  if (chain.chainId !== 56n) {
    throw new Error(`Refusing deployment: expected BNB Smart Chain Mainnet chain ID 56, got ${chain.chainId}`);
  }

  const founderWallet = requiredAddress("MIYA_FOUNDER_WALLET");
  const projectWallet = requiredAddress("MIYA_PROJECT_WALLET");
  if (founderWallet === ethers.ZeroAddress || projectWallet === ethers.ZeroAddress) {
    throw new Error("Allocation wallet addresses cannot be the zero address.");
  }
  if (founderWallet === projectWallet) {
    throw new Error("Founder and project allocation wallets must be different.");
  }

  const [deployer] = await ethers.getSigners();
  if (!deployer) throw new Error("No mainnet signer configured. Set BSC_MAINNET_PRIVATE_KEY locally; never commit it.");
  // Preserve the founder-approved two-wallet model: the deployer must be one
  // of the two allocation wallets, not an undisclosed third wallet.
  if (deployer.address !== founderWallet && deployer.address !== projectWallet) {
    throw new Error("Deployer must be either the verified founder wallet or project wallet; no third wallet is permitted.");
  }

  const balance = await ethers.provider.getBalance(deployer.address);
  if (balance === 0n) throw new Error("Mainnet deployer has no BNB for gas.");

  console.log("MAINNET DEPLOYMENT APPROVED — verify every value on the signing device.");
  console.log(JSON.stringify({
    network: "BNB Smart Chain Mainnet",
    chainId: chain.chainId.toString(),
    deployer: deployer.address,
    founderWallet,
    projectWallet,
    deployerBalanceBNB: ethers.formatEther(balance)
  }, null, 2));

  const factory = await ethers.getContractFactory("MIYA", deployer);
  const estimatedGas = await factory.getDeployTransaction(founderWallet, projectWallet);
  const feeData = await ethers.provider.getFeeData();
  const gasEstimate = await ethers.provider.estimateGas({ ...estimatedGas, from: deployer.address });
  const estimatedCost = gasEstimate * (feeData.maxFeePerGas ?? feeData.gasPrice ?? 0n);
  console.log(JSON.stringify({
    estimatedGas: gasEstimate.toString(),
    maxEstimatedCostBNB: ethers.formatEther(estimatedCost),
    note: "Estimate only; actual fee may differ. No sale, liquidity or token transfer is performed."
  }, null, 2));

  const contract = await factory.deploy(founderWallet, projectWallet);
  const tx = contract.deploymentTransaction();
  const receipt = await tx.wait();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const totalSupply = await contract.totalSupply();
  const founderBalance = await contract.balanceOf(founderWallet);
  const projectBalance = await contract.balanceOf(projectWallet);

  if (totalSupply !== 100_000_000_000n * 10n ** 8n) throw new Error("Post-deployment total supply verification failed.");
  if (founderBalance !== 25_000_000_000n * 10n ** 8n) throw new Error("Post-deployment founder allocation verification failed.");
  if (projectBalance !== 75_000_000_000n * 10n ** 8n) throw new Error("Post-deployment project allocation verification failed.");

  console.log("MIYA mainnet deployment and initial allocation checks passed.");
  console.log(JSON.stringify({
    network: "BNB Smart Chain Mainnet",
    chainId: chain.chainId.toString(),
    contractAddress: address,
    transactionHash: receipt.hash,
    blockNumber: receipt.blockNumber,
    gasUsed: receipt.gasUsed.toString(),
    tokenName: await contract.name(),
    tokenSymbol: await contract.symbol(),
    decimals: await contract.decimals(),
    totalSupply: ethers.formatUnits(totalSupply, 8),
    founderWallet,
    founderBalance: ethers.formatUnits(founderBalance, 8),
    projectWallet,
    projectBalance: ethers.formatUnits(projectBalance, 8),
    explorer: `https://bscscan.com/address/${address}`
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
