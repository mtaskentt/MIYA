require("@nomicfoundation/hardhat-ethers");

const deployerKey = process.env.DEPLOYER_PRIVATE_KEY;
const bscRpc = process.env.BSC_RPC_URL;

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: { optimizer: { enabled: true, runs: 200 } }
  },
  networks: {
    hardhat: { chainId: 56 },
    ...(bscRpc && deployerKey ? {
      bsc: {
        url: bscRpc,
        chainId: 56,
        accounts: [deployerKey]
      }
    } : {})
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
