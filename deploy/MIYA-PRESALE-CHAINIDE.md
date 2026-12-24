# MIYA early-sale deployment — ChainIDE

This guide is for the existing `presale-draft` branch. It does not deploy or open the sale.

## Fixed constructor values

Use BNB Smart Chain Mainnet (chain ID 56) and connect the **general project MetaMask wallet**:

- Owner / initialOwner: `0x0e3336559279168e6942bc44783cd137f64b5f9b`
- MIYA token: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`
- Payment token (BEP-20 USDT representation): `0x55d398326f99059fF775485246999027B3197955`
- Treasury: `0x0e3336559279168e6942bc44783cd137f64b5f9b`
- Price: `10000000000000` (USDT base units per whole MIYA; 1 USDT quotes 100,000 MIYA when USDT is at its USD peg)
- Allocation: `1500000000000000000` (15,000,000,000 MIYA, 8 decimals)
- Per-transaction cap: `100000000000000000` (1,000,000,000 MIYA, 8 decimals)

## Sale dates

The contract requires a future start and an end exactly 365 days later. Choose a start at least 2 hours after the expected deployment time to leave room for the separate inventory transfer and opening transactions. Enter Unix timestamps in seconds (not milliseconds):

- `startTime`: chosen future date/time, Unix seconds
- `endTime`: `startTime + 31536000`

Do not reuse old timestamps; recalculate immediately before deployment.

## Required transaction sequence

1. Compile `contracts/MIYAPresale.sol` with Solidity 0.8.24, optimizer enabled, 200 runs, using OpenZeppelin Contracts 5.0.2.
2. Deploy on BNB Smart Chain Mainnet with the nine constructor arguments above, plus the two freshly calculated timestamps in the required order:
   `initialOwner, miya, usdt, treasuryAddress, price, allocation, perBuyerCap, startTime, endTime`.
3. Verify the deployed contract address and constructor values on BscScan.
4. From the general project wallet, transfer exactly `1500000000000000000` MIYA base units to the new presale contract address. This is a separate token transfer and a separate MetaMask signature.
5. Confirm the presale contract's MIYA balance is at least the full allocation.
6. From the same general project wallet, call `openSale()`. This is a separate MetaMask signature.

## Important

- Do not use the founder's personal wallet for owner or treasury.
- Do not send BNB as the purchase asset; BNB is only used for network gas.
- Do not send USDT to the presale contract. Purchases transfer the payment token directly from buyer to the general project treasury.
- The sale cannot accept purchases until `openSale()` succeeds and the start time is reached.
- Never paste a seed phrase or private key into an IDE, website, chat, or repository.
- This file is an operational checklist, not a security audit or a guarantee that deployment will succeed. Confirm the selected payment token's identity and live contract behavior before accepting public funds.
