// Local compile/test plus separate BSC Testnet and Mainnet RPC definitions.
// Testnet signing key is read only from BSC_TESTNET_PRIVATE_KEY in the local environment.
// Mainnet signer is environment-only; the deployment script requires a separate explicit approval flag.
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

// Mainnet credentials are read only from the local environment. They must never
// be committed. The deployment script additionally requires a separate approval flag.
const mainnetAccounts = process.env.BSC_MAINNET_PRIVATE_KEY
  ? [process.env.BSC_MAINNET_PRIVATE_KEY]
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
      chainId: 56,
      accounts: mainnetAccounts
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
