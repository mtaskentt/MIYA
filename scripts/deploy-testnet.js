const hre = require("hardhat");

async function main() {
  if (hre.network.name !== "bscTestnet") {
    throw new Error("Refusing to deploy: only the bscTestnet network is permitted.");
  }

  const network = await hre.ethers.provider.getNetwork();
  if (network.chainId !== 97n) {
    throw new Error(`Refusing to deploy: expected BSC Testnet chain ID 97, received ${network.chainId}.`);
  }

  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("DEPLOYER_PRIVATE_KEY is missing. Set it locally; never commit or share it.");
  }

  const founderWallet = process.env.MIYA_FOUNDER_WALLET;
  const projectWallet = process.env.MIYA_PROJECT_WALLET;
  if (!hre.ethers.isAddress(founderWallet || "")) {
    throw new Error("MIYA_FOUNDER_WALLET must be a valid public address.");
  }
  if (!hre.ethers.isAddress(projectWallet || "")) {
    throw new Error("MIYA_PROJECT_WALLET must be a valid public address.");
  }
  if (founderWallet.toLowerCase() === projectWallet.toLowerCase()) {
    throw new Error("Founder and project wallet addresses must be different.");
  }

  const [deployer] = await hre.ethers.getSigners();
  if (!deployer) {
    throw new Error("No deployer signer is available. Check DEPLOYER_PRIVATE_KEY.");
  }

  console.log("Network:", hre.network.name, "Chain ID:", network.chainId.toString());
  console.log("Deployer:", await deployer.getAddress());
  console.log("Founder allocation address:", founderWallet);
  console.log("Project allocation address:", projectWallet);
  console.log("No transaction will be sent unless this script is explicitly run.");

  const factory = await hre.ethers.getContractFactory("MIYA", deployer);
  const token = await factory.deploy(founderWallet, projectWallet);
  await token.waitForDeployment();

  console.log("Testnet contract address:", await token.getAddress());
  console.log("Deployment transaction:", token.deploymentTransaction().hash);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
