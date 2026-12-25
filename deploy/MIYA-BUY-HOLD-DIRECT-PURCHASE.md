# MIYA Buy & Hold — Direct Purchase Draft

**Status: draft only. Not deployed, not independently audited, and not accepting payments.**

## Intended model

- BNB Smart Chain mainnet (chain ID 56).
- Buyer pays Binance-Peg BSC-USD, commonly called USDT on BSC.
- Payment-token address: `0x55d398326f99059fF775485246999027B3197955` (18 decimals).
- MIYA token address: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC` (8 decimals).
- Project treasury: `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- Reference price: 1 MIYA = 0.00001 BSC-USD.
- No sale start/end date and no per-wallet purchase cap.
- The general project wallet allocates 60,000,000,000 MIYA to continuous direct public purchases (Buy & Hold), with no sale end date or per-wallet cap.
- The remaining 15,000,000,000 MIYA in the general project wallet are reserved separately for rewards distributions; they are not included in purchase inventory.
- The founder wallet retains its separate 25,000,000,000 MIYA allocation.
- The buyer receives MIYA in the same transaction that transfers payment directly to the treasury.
- The buyer supplies `minMiyaOut` to protect against unexpected quote changes.

## Required project-wallet action

The project treasury must approve the deployed purchase contract to spend **up to exactly 60 billion MIYA**, not an unlimited allowance. The contract transfers MIYA directly from the treasury to each buyer. The treasury retains custody of the remaining MIYA.

## Required buyer flow

1. Connect MetaMask on BNB Smart Chain.
2. Approve the exact BSC-USD amount for the purchase contract (first interaction may require this separate transaction).
3. Confirm the purchase transaction.
4. The contract transfers BSC-USD directly to the treasury and MIYA directly to the buyer atomically.

## Safety and launch gates

Before any deployment or payment collection:
- Compile and pass the new automated tests.
- Verify deployment constructor addresses and chain ID 56.
- Review the exact treasury MIYA allowance and remaining inventory.
- Test on a BSC fork or suitable test environment.
- Independently review the purchase contract and frontend transaction flow.
- Confirm the price, disclosures, risk notice, and any applicable legal requirements.
- Founder must separately approve deployment, treasury approval, and opening purchases.

There is no MIYA DEX liquidity pool at this stage. Buyers may hold the tokens in their wallets, but no resale market or future liquidity is guaranteed. The website must clearly disclose this before any payment.

**Never ask buyers for seed phrases or private keys.**
