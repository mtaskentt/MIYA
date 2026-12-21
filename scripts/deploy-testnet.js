const { ethers, network } = require("hardhat");

function requiredAddress(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return ethers.getAddress(value);
}

async function main() {
  // Double guard: both the selected Hardhat network and live RPC chain ID
  // must identify BSC Testnet. This script cannot deploy to Mainnet.
  if (network.name !== "bscTestnet") {
    throw new Error(`Refusing deployment on unexpected network: ${network.name}`);
  }

  const chain = await ethers.provider.getNetwork();
  if (chain.chainId !== 97n) {
    throw new Error(`Refusing deployment: expected BSC Testnet chain ID 97, got ${chain.chainId}`);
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
  if (!deployer) {
    throw new Error("No testnet signer configured. Set BSC_TESTNET_PRIVATE_KEY locally; never commit it.");
  }

  const balance = await ethers.provider.getBalance(deployer.address);
  if (balance === 0n) {
    throw new Error("Testnet deployer has no tBNB for gas. Fund this test-only wallet using the official faucet.");
  }

  console.log("Deploying MIYA to BSC TESTNET only.");
  console.log(JSON.stringify({
    chainId: chain.chainId.toString(),
    deployer: deployer.address,
    founderAllocationWallet: founderWallet,
    projectAllocationWallet: projectWallet,
    deployerTestBalance: ethers.formatEther(balance) + " tBNB"
  }, null, 2));

  const factory = await ethers.getContractFactory("MIYA", deployer);
  const contract = await factory.deploy(founderWallet, projectWallet);
  const deploymentTx = contract.deploymentTransaction();
  const receipt = await deploymentTx.wait();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const totalSupply = await contract.totalSupply();
  const founderBalance = await contract.balanceOf(founderWallet);
  const projectBalance = await contract.balanceOf(projectWallet);

  if (totalSupply !== 100_000_000_000n * 10n ** 8n) {
    throw new Error("Post-deployment total supply verification failed.");
  }
  if (founderBalance !== 25_000_000_000n * 10n ** 8n) {
    throw new Error("Post-deployment founder allocation verification failed.");
  }
  if (projectBalance !== 75_000_000_000n * 10n ** 8n) {
    throw new Error("Post-deployment project allocation verification failed.");
  }

  console.log("BSC TESTNET deployment and initial allocation checks passed.");
  console.log(JSON.stringify({
    network: "BSC Testnet",
    chainId: chain.chainId.toString(),
    contractAddress: address,
    deploymentTransaction: receipt.hash,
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
    explorer: `https://testnet.bscscan.com/address/${address}`
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
