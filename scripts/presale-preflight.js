const { ethers } = require("ethers");

const BSC_CHAIN_ID = 56n;
const MIYA_ADDRESS = "0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC";
const PAYMENT_TOKEN = "0x55d398326f99059fF775485246999027B3197955";
const EXPECTED_MIYA_SUPPLY = 100_000_000_000n * 10n ** 8n;
const PRICE_PAYMENT_UNITS_PER_WHOLE_MIYA = 10n ** 13n;
const APPROVED_BUYER_CAP_WHOLE_MIYA = 1_000_000_000n;
const APPROVED_PROJECT_WALLET = "0x0e3336559279168e6942bc44783cd137f64b5f9b";

const required = [
  "BSC_RPC_URL",
  "PRESALE_OWNER",
  "PRESALE_TREASURY",
  "PRESALE_BUYER_CAP_MIYA",
  "PRESALE_START_UNIX",
  "PRESALE_END_UNIX"
];

function fail(message) {
  console.error("\nPREFLIGHT FAILED: " + message);
  process.exit(1);
}

function requiredAddress(name) {
  const value = process.env[name];
  if (!value || !ethers.isAddress(value) || value === ethers.ZeroAddress) {
    fail(name + " must be a valid, non-zero EVM address.");
  }
  return ethers.getAddress(value);
}

function requiredPositiveBigInt(name) {
  const raw = process.env[name];
  if (!raw || !/^[0-9]+$/.test(raw)) fail(name + " must be a positive integer.");
  const value = BigInt(raw);
  if (value <= 0n) fail(name + " must be greater than zero.");
  return value;
}

async function main() {
  for (const name of required) {
    if (!process.env[name]) fail("Missing environment variable " + name + ".");
  }

  const provider = new ethers.JsonRpcProvider(process.env.BSC_RPC_URL);
  const network = await provider.getNetwork();
  if (network.chainId !== BSC_CHAIN_ID) {
    fail("RPC chain ID is " + network.chainId + "; expected BNB Smart Chain 56.");
  }

  const [miyaCode, paymentCode] = await Promise.all([
    provider.getCode(MIYA_ADDRESS),
    provider.getCode(PAYMENT_TOKEN)
  ]);
  if (miyaCode === "0x") fail("No contract code at the official MIYA address.");
  if (paymentCode === "0x") fail("No contract code at the approved BEP-20 payment-token address.");

  const tokenAbi = [
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)"
  ];
  const miya = new ethers.Contract(MIYA_ADDRESS, tokenAbi, provider);
  const payment = new ethers.Contract(PAYMENT_TOKEN, tokenAbi, provider);
  const [miyaDecimals, paymentDecimals, totalSupply] = await Promise.all([
    miya.decimals(),
    payment.decimals(),
    miya.totalSupply()
  ]);
  if (Number(miyaDecimals) !== 8) fail("MIYA decimals is not 8.");
  if (Number(paymentDecimals) !== 18) fail("Payment token decimals are not 18.");
  if (totalSupply !== EXPECTED_MIYA_SUPPLY) fail("MIYA total supply differs from the expected fixed 100 billion supply.");

  const owner = requiredAddress("PRESALE_OWNER");
  const treasury = requiredAddress("PRESALE_TREASURY");
  const buyerCapWholeMiya = requiredPositiveBigInt("PRESALE_BUYER_CAP_MIYA");
  if (owner !== ethers.getAddress(APPROVED_PROJECT_WALLET)) {
    fail("PRESALE_OWNER must be the founder-approved general project wallet.");
  }
  if (treasury !== ethers.getAddress(APPROVED_PROJECT_WALLET)) {
    fail("PRESALE_TREASURY must be the founder-approved general project wallet.");
  }
  const start = requiredPositiveBigInt("PRESALE_START_UNIX");
  const end = requiredPositiveBigInt("PRESALE_END_UNIX");
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (buyerCapWholeMiya !== APPROVED_BUYER_CAP_WHOLE_MIYA) {
    fail("PRESALE_BUYER_CAP_MIYA must equal the founder-approved 1,000,000,000 MIYA.");
  }
  if (start <= now) fail("PRESALE_START_UNIX must be in the future.");
  if (end !== start + 365n * 24n * 60n * 60n) fail("PRESALE_END_UNIX must be exactly 365 days after PRESALE_START_UNIX.");
  if (owner === treasury) console.log("Owner and treasury: same founder-approved general project wallet ✓");

  // The currently planned early-sale allocation is 15 billion MIYA.
  // This remains a separate founder decision before deployment.
  const allocationWholeMiya = 15_000_000_000n;
  const miyaUnit = 10n ** 8n;
  const allocation = allocationWholeMiya * miyaUnit;
  const buyerCap = buyerCapWholeMiya * miyaUnit;
  if (buyerCap > allocation) fail("Buyer cap cannot exceed the configured 15 billion MIYA early-sale allocation.");

  console.log("\nMIYA PRESALE PREFLIGHT — READ ONLY; NO TRANSACTION WILL BE SENT");
  console.log("Network: BNB Smart Chain Mainnet (56) ✓");
  console.log("MIYA address/code/8 decimals/100B fixed supply: verified ✓");
  console.log("Payment token address/code/18 decimals: verified ✓");
  console.log("Payment asset: USDT (BEP-20, Binance-Peg representation)");
  console.log("Price parameter: " + PRICE_PAYMENT_UNITS_PER_WHOLE_MIYA.toString() + " payment base units per whole MIYA");
  console.log("Indicative ratio: 1 USDT = 100,000 MIYA when the peg is 1:1");
  console.log("Presale allocation (provisional): " + allocationWholeMiya.toString() + " MIYA");
  console.log("Founder-approved per-transaction purchase cap: " + buyerCapWholeMiya.toString() + " MIYA");
  console.log("Owner: " + owner);
  console.log("Treasury: " + treasury);
  console.log("Founder wallet remains separate for personal allocation/investment.");
  console.log("Sale start (Unix): " + start.toString());
  console.log("Sale end (Unix): " + end.toString());
  console.log("\nPASS: read-only checks completed. This script does not deploy, approve, transfer, or open the sale.");
  console.log("Independent security review and explicit separate founder deployment approval remain mandatory.");
}

main().catch((error) => fail(error.shortMessage || error.message || String(error)));
