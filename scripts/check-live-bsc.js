"use strict";

const assert = require("node:assert/strict");
const { ethers } = require("ethers");
const allocation = require("../miya-allocation.json");

const RPC_URL = process.env.BSC_RPC_URL || "https://bsc-dataseed.bnbchain.org";
const SALE_ADDRESS = "0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e";
const MIYA_ADDRESS = "0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC";
const PAYMENT_ADDRESS = "0x55d398326f99059fF775485246999027B3197955";
const TREASURY_ADDRESS = "0x0e3336559279168e6942bc44783cd137f64b5f9b";

const MIYA_UNIT = 10n ** 8n;
const PAYMENT_UNIT = 10n ** 18n;
const TOTAL_SUPPLY = 100_000_000_000n * MIYA_UNIT;
const PURCHASE_INVENTORY = BigInt(allocation.purchaseInventory) * MIYA_UNIT;
const REWARDS_RESERVE = BigInt(allocation.rewardsReserve) * MIYA_UNIT;

const tokenAbi = [
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address,address) view returns (uint256)"
];

const saleAbi = [
  "function miya() view returns (address)",
  "function paymentToken() view returns (address)",
  "function treasury() view returns (address)",
  "function MAX_INVENTORY() view returns (uint256)",
  "function MIYA_SCALE() view returns (uint256)",
  "function PRICE_PER_MIYA_USDT() view returns (uint256)",
  "function totalSold() view returns (uint256)"
];

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const network = await provider.getNetwork();
  assert.equal(network.chainId, 56n, "RPC endpoint must be BNB Smart Chain mainnet");

  const [saleCode, miyaCode, paymentCode] = await Promise.all([
    provider.getCode(SALE_ADDRESS),
    provider.getCode(MIYA_ADDRESS),
    provider.getCode(PAYMENT_ADDRESS)
  ]);
  assert.notEqual(saleCode, "0x", "Direct-purchase contract code is missing");
  assert.notEqual(miyaCode, "0x", "MIYA token contract code is missing");
  assert.notEqual(paymentCode, "0x", "Payment token contract code is missing");

  const sale = new ethers.Contract(SALE_ADDRESS, saleAbi, provider);
  const miya = new ethers.Contract(MIYA_ADDRESS, tokenAbi, provider);
  const payment = new ethers.Contract(PAYMENT_ADDRESS, tokenAbi, provider);

  const [saleMiya, salePayment, saleTreasury, maxInventory, scale, price, sold, miyaDecimals, totalSupply, paymentDecimals] = await Promise.all([
    sale.miya(),
    sale.paymentToken(),
    sale.treasury(),
    sale.MAX_INVENTORY(),
    sale.MIYA_SCALE(),
    sale.PRICE_PER_MIYA_USDT(),
    sale.totalSold(),
    miya.decimals(),
    miya.totalSupply(),
    payment.decimals()
  ]);

  assert.equal(saleMiya.toLowerCase(), MIYA_ADDRESS.toLowerCase(), "Sale contract MIYA address mismatch");
  assert.equal(salePayment.toLowerCase(), PAYMENT_ADDRESS.toLowerCase(), "Sale contract payment token mismatch");
  assert.equal(saleTreasury.toLowerCase(), TREASURY_ADDRESS.toLowerCase(), "Sale contract treasury mismatch");
  assert.equal(maxInventory, PURCHASE_INVENTORY, "Purchase inventory mismatch");
  assert.equal(scale, MIYA_UNIT, "MIYA scale mismatch");
  assert.equal(price, 10n ** 13n, "Encoded MIYA price mismatch");
  assert.equal(miyaDecimals, 8n, "MIYA decimals mismatch");
  assert.equal(totalSupply, TOTAL_SUPPLY, "MIYA total supply mismatch");
  assert.equal(paymentDecimals, 18n, "Payment token decimals mismatch");
  assert.ok(sold <= PURCHASE_INVENTORY, "Cumulative sold amount exceeds inventory");

  const remaining = PURCHASE_INVENTORY - sold;
  const [treasuryBalance, treasuryAllowance] = await Promise.all([
    miya.balanceOf(TREASURY_ADDRESS),
    miya.allowance(TREASURY_ADDRESS, SALE_ADDRESS)
  ]);

  assert.ok(
    treasuryBalance >= remaining + REWARDS_RESERVE,
    "Treasury MIYA balance must cover remaining purchase inventory plus the configured " + allocation.rewardsReserve + " MIYA rewards reserve"
  );
  assert.equal(
    treasuryAllowance,
    remaining,
    "Treasury sale allowance must equal remaining purchase inventory"
  );

  const blockNumber = await provider.getBlockNumber();
  console.log(JSON.stringify({
    result: "PASS",
    chainId: network.chainId.toString(),
    blockNumber,
    saleContract: SALE_ADDRESS,
    miyaContract: MIYA_ADDRESS,
    paymentToken: PAYMENT_ADDRESS,
    treasury: TREASURY_ADDRESS,
    totalSupply: ethers.formatUnits(totalSupply, 8),
    totalSold: ethers.formatUnits(sold, 8),
    remainingPurchaseInventory: ethers.formatUnits(remaining, 8),
    rewardsReserve: ethers.formatUnits(REWARDS_RESERVE, 8),
    treasuryMiyaBalance: ethers.formatUnits(treasuryBalance, 8),
    treasuryAllowance: ethers.formatUnits(treasuryAllowance, 8)
  }, null, 2));

  await provider.destroy();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
