# MIYA Buy & Hold — Deployed Direct-Purchase Contract

**Status:** Deployed on BNB Smart Chain mainnet and source verified on BscScan. This is not an independent security audit.

## Deployed addresses

- Network: BNB Smart Chain mainnet, chain ID 56.
- MIYA token: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC` (8 decimals).
- Payment token: Binance-Peg BSC-USD, `0x55d398326f99059fF775485246999027B3197955` (18 decimals).
- Project treasury: `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- Purchase contract: `0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e`.
- Deployment transaction: `0x381eebf86fae6955d07d9a05eddfb04e9773500ecf1c5c29f231509afe93c8f0`.
- Treasury MIYA approval transaction: `0xcbd8cdb3fe87bf8c435ce833e0f1d5f4df0d16e54cfb350618e66e97569d354d`.

## Allocation and price

- Fixed MIYA supply: 100,000,000,000 MIYA, 8 decimals.
- Founder wallet: 25,000,000,000 MIYA.
- General project wallet: 75,000,000,000 MIYA.
- 60,000,000,000 MIYA are allocated to continuous direct public purchases.
- 15,000,000,000 MIYA remain reserved for rewards in the same general project wallet.
- No sale end date and no per-wallet purchase cap.
- Contract price: 1 MIYA = 0.00001 BSC-USD (equivalent to 100,000 MIYA per 1 BSC-USD).

## Purchase flow

1. Buyer connects MetaMask on BNB Smart Chain.
2. Buyer approves the exact BSC-USD amount for the purchase contract.
3. Buyer confirms `buy(usdtAmount,minMiyaOut)`.
4. The purchase contract transfers BSC-USD from the buyer directly to the treasury and MIYA from the treasury directly to the buyer in the same transaction.
5. If either transfer or a contract check fails, the whole transaction reverts.

The treasury's MIYA approval is capped at 60B MIYA, not unlimited. The rewards reserve is not included in that allowance.

## Contract functions and limitations

The deployed ABI exposes `MAX_INVENTORY`, `MIYA_SCALE`, `PRICE_PER_MIYA_USDT`, `totalSold`, `miya`, `paymentToken`, `treasury`, `quoteMiyaOut`, and `buy`.

The purchase contract has no owner/admin, pause, upgrade, sale-end, or per-wallet-cap function. It has a reentrancy lock and checks exact payment receipt and exact MIYA delivery. These controls do not replace an independent audit.

## Release and operational checks

- [ ] Confirm the website page is published on the official domain.
- [ ] Confirm the page checks the BNB Smart Chain network and the deployed contract's token, payment-token, treasury, price, scale, and inventory values.
- [ ] Confirm the page checks the treasury MIYA balance and allowance before enabling a purchase.
- [ ] Confirm buyers approve only the exact BSC-USD amount they intend to spend.
- [ ] Perform and verify a small-value end-to-end purchase before broad public promotion, if the founder chooses to do so.
- [ ] Keep the no-liquidity and no-independent-audit disclosures visible.

## Risk disclosure

No MIYA DEX liquidity pool currently exists. A buyer may be unable to resell tokens on an open market. Future liquidity, market price, price increases, or returns are not guaranteed. BscScan source verification is not a security audit. The contract has no emergency pause function.
