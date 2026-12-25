// MIYA local compile/test configuration only. No network or deployment settings are defined here.
require("@nomicfoundation/hardhat-ethers");
const hardhatNetwork = { chainId: 56 };
if (process.env.BSC_RPC_URL) {
  hardhatNetwork.forking = { url: process.env.BSC_RPC_URL };
}

module.exports = {
  networks: { hardhat: hardhatNetwork },
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
