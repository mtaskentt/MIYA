# MIYA Direct Purchase — Technical Review Notes

**Review status:** Internal source and configuration review. Not an independent security audit, formal verification, or guarantee of safety.

## Mainnet facts

- MIYA token: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`, 8 decimals.
- Direct-purchase contract: `0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e`.
- Payment token: Binance-Peg BSC-USD, `0x55d398326f99059fF775485246999027B3197955`, 18 decimals.
- Treasury: `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- Chain ID: 56.
- MIYA source and purchase-contract source are shown as exact-match verified on BscScan.

## Allocation and arithmetic

- Fixed supply: 100B MIYA.
- Founder allocation: 25B MIYA.
- General project wallet: 75B MIYA.
- 60B MIYA are the purchase inventory.
- 15B MIYA are reserved for rewards in the same project wallet.
- Price: 1 MIYA = 0.00001 BSC-USD.
- Examples: 1 BSC-USD = 100,000 MIYA; 20 BSC-USD = 2,000,000 MIYA; 200 BSC-USD = 20,000,000 MIYA.

## Verified operational transaction supplied by the founder

- Purchase contract deployment succeeded on BNB Smart Chain.
- Treasury approved exactly 60B MIYA to the purchase contract in transaction `0xcbd8cdb3fe87bf8c435ce833e0f1d5f4df0d16e54cfb350618e66e97569d354d`.
- The MIYA token's read-only `allowance(treasury,purchaseContract)` query returned `6000000000000000000` base units, equal to 60B MIYA at 8 decimals.

## Positive controls in deployed source

- No mint, owner, admin, pause, upgrade, time-window, or per-wallet-cap function.
- Buyer payment is transferred directly to the treasury.
- MIYA is transferred directly from the treasury to the buyer in the same transaction.
- If either transfer or a validation check fails, the entire transaction reverts.
- A reentrancy lock is present.
- Token decimals, token code existence, exact payment receipt, exact MIYA delivery, and the cumulative 60B inventory limit are checked.

## Remaining risks and limitations

1. No independent smart-contract security audit has been completed.
2. There is no emergency pause function. A discovered contract defect cannot be stopped by an owner function.
3. The website still needs a published, reviewed integration with the deployed contract and a real end-to-end purchase confirmation.
4. Local mock-token tests do not prove behavior against the live BSC-USD token or the live BNB Chain network.
5. Public BSC fork testing has been unreliable due RPC rate limits/timeouts; it must not be reported as passed.
6. There is no MIYA DEX liquidity pool. Buyers may be unable to resell on an open market.
7. No future liquidity, market price, price increase, or profit is guaranteed.

## Operational recommendation

Keep the direct-purchase interface restricted to the official MIYA website. It should verify the live contract configuration, treasury balance, remaining purchase inventory, and treasury allowance before enabling the buy button. Buyers should approve only the exact BSC-USD amount they intend to spend. Never ask for seed phrases or private keys and never ask buyers to send tokens manually to a wallet address.
