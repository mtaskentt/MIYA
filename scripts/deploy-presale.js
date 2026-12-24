const { ethers } = require("hardhat");

const PROJECT_WALLET = "0x0e3336559279168e6942bc44783cd137f64b5f9b";
const MIYA = "0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC";
const USDT = "0x55d398326f99059fF775485246999027B3197955";
const PRICE = 10n ** 13n;
const ALLOCATION = 15_000_000_000n * 10n ** 8n;
const BUYER_CAP = 1_000_000_000n * 10n ** 8n;
const DURATION = 365n * 24n * 60n * 60n;
const TOKEN_ABI = [
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)"
];

async function main() {
  if ((await ethers.provider.getNetwork()).chainId !== 56n) {
    throw new Error("Wrong network: deployment is allowed only on BNB Smart Chain Mainnet (56).");
  }

  const [deployer] = await ethers.getSigners();
  const signer = ethers.getAddress(await deployer.getAddress());
  if (signer !== ethers.getAddress(PROJECT_WALLET)) {
    throw new Error("Connected signer is not the approved general project wallet. No deployment sent.");
  }

  const [miyaCode, usdtCode] = await Promise.all([
    ethers.provider.getCode(MIYA),
    ethers.provider.getCode(USDT)
  ]);
  if (miyaCode === "0x" || usdtCode === "0x") {
    throw new Error("MIYA or payment token contract code missing. No deployment sent.");
  }

  const miya = new ethers.Contract(MIYA, TOKEN_ABI, ethers.provider);
  const usdt = new ethers.Contract(USDT, TOKEN_ABI, ethers.provider);
  const [miyaDecimals, usdtDecimals, supply] = await Promise.all([
    miya.decimals(), usdt.decimals(), miya.totalSupply()
  ]);
  if (Number(miyaDecimals) !== 8 || Number(usdtDecimals) !== 18) {
    throw new Error("Unexpected token decimals. No deployment sent.");
  }
  if (supply !== 100_000_000_000n * 10n ** 8n) {
    throw new Error("MIYA supply differs from expected fixed 100 billion. No deployment sent.");
  }

  const rawStart = process.env.PRESALE_START_UNIX;
  if (!rawStart || !/^[0-9]+$/.test(rawStart)) {
    throw new Error("Set PRESALE_START_UNIX to a future Unix timestamp in seconds. No deployment sent.");
  }
  const start = BigInt(rawStart);
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (start < now + 2n * 60n * 60n) {
    throw new Error("Sale start must be at least two hours in the future. No deployment sent.");
  }
  const end = start + DURATION;

  console.log("Deployment checks passed.");
  console.log("Signer / owner / treasury:", signer);
  console.log("MIYA:", MIYA);
  console.log("BEP-20 payment token:", USDT);
  console.log("Price:", PRICE.toString());
  console.log("Allocation:", ALLOCATION.toString());
  console.log("Per-transaction cap:", BUYER_CAP.toString());
  console.log("Start / end:", start.toString(), end.toString());
  console.log("A wallet transaction will now be requested by the configured signer.");

  const Factory = await ethers.getContractFactory("MIYAPresale", deployer);
  const sale = await Factory.deploy(
    PROJECT_WALLET, MIYA, USDT, PROJECT_WALLET,
    PRICE, ALLOCATION, BUYER_CAP, start, end
  );
  const tx = sale.deploymentTransaction();
  console.log("Deployment transaction:", tx.hash);
  await sale.waitForDeployment();
  console.log("PRESALE CONTRACT ADDRESS:", await sale.getAddress());
  console.log("Next: independently verify this address and constructor values, transfer the 15B MIYA inventory, then call openSale() separately.");
  console.log("This script does NOT transfer MIYA inventory or open the sale.");
}

main().catch((error) => {
  console.error("Deployment stopped:", error.shortMessage || error.message || String(error));
  process.exitCode = 1;
});
