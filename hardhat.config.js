// Local compile/test plus separate BSC Testnet and Mainnet RPC definitions.
// Testnet signing key is read only from BSC_TESTNET_PRIVATE_KEY in the local environment.
// No Mainnet signer, private key, deployment script, or deploy command is configured.
require("@nomicfoundation/hardhat-ethers");

const testnetRpcUrl =
  process.env.BSC_TESTNET_RPC_URL ||
  "https://bsc-testnet-dataseed.bnbchain.org";

const mainnetRpcUrl =
  process.env.BSC_MAINNET_RPC_URL ||
  "https://bsc-dataseed.bnbchain.org";

const testnetAccounts = process.env.BSC_TESTNET_PRIVATE_KEY
  ? [process.env.BSC_TESTNET_PRIVATE_KEY]
  : [];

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
      accounts: testnetAccounts
    },
    bscMainnet: {
      url: mainnetRpcUrl,
      chainId: 56
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
