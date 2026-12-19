// Local compile/test plus a read-only BSC Mainnet network connection.
// No private key, signer account, deployment task, or transaction automation is configured.
require("@nomicfoundation/hardhat-ethers");

const mainnetRpcUrl =
  process.env.BSC_MAINNET_RPC_URL ||
  "https://bsc-dataseed.bnbchain.org";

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
