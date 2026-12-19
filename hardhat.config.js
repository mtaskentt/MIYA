// Local compile/test plus an explicitly testnet-only deployment target.
// No mainnet network or deployment task is defined in this project configuration.
require("@nomicfoundation/hardhat-ethers");

const testnetRpcUrl =
  process.env.BSC_TESTNET_RPC_URL ||
  "https://data-seed-prebsc-1-s1.bnbchain.org:8545";

const deployerKey = process.env.DEPLOYER_PRIVATE_KEY;

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    bscTestnet: {
      url: testnetRpcUrl,
      chainId: 97,
      accounts: deployerKey ? [deployerKey] : []
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
