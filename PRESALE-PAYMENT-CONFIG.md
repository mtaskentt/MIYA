# MIYA Presale Payment Configuration

**Status: selected for the draft; not deployed or enabled.**

## Network

- Network: BNB Smart Chain Mainnet
- Chain ID: 56
- Native gas asset: BNB (gas only; not accepted as sale payment)

## Selected payment token

- Display name: USDT (BEP-20, Binance-Peg)
- Display ticker: USDT
- Contract: `0x55d398326f99059ff775485246999027b3197955`
- Decimals: 18
- Explorer: https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955

The commonly used BEP-20 USDT representation on BNB Smart Chain is this Binance-Peg token (18 decimals). Wallets and token lists may show the name/symbol as Tether USD / USDT, while BscScan labels it Binance-Peg BSC-USD. Tether's own supported-protocols page does not list a directly issued USD₮ contract for BNB Smart Chain; it lists XAU₮ there. Therefore MIYA must describe the payment asset precisely as “USDT (BEP-20, Binance-Peg)” and must not imply it is directly issued by Tether on BSC.

## Founder-approved draft sale price

- Price decision: **1 MIYA = 0.00001 USD** (the agreed nominal USD quote).
- Payment denomination in the contract/UI: USDT (BEP-20, Binance-Peg).
- At a 1:1 USDT/USD reference, this corresponds to **100,000 MIYA per 1 USDT (BEP-20)**.
- With 8 MIYA decimals and 18 payment-token decimals, the contract's `priceUsdtPerMiya` constructor value for this quote is **10,000,000,000,000 (1e13)** payment-token base units per whole MIYA.
- The Binance-Peg representation targets the value of USDT but may deviate; this quote is not a guarantee of redemption or market value. It is not directly issued by Tether on BSC.

## Founder-approved per-transaction purchase cap

- Maximum purchase per single transaction: **1,000,000,000 MIYA**.
- A wallet may make later purchases in separate transactions, subject to the remaining 15-billion-MIYA sale allocation. The contract does not impose a cumulative wallet cap.
- The presale preflight script rejects any buyer-cap input other than exactly `1000000000` MIYA.

## Founder-approved early-sale allocation

- Early-sale allocation: **15,000,000,000 MIYA (15 billion)**.
- This is part of the general project wallet's 75-billion-MIYA allocation, not additional supply.
- Remaining planned allocation within the general project wallet: 10 billion MIYA for rewards/advertising/campaigns and 50 billion MIYA for public sale/market allocation.
- The founder's separate 25-billion-MIYA allocation is not part of the presale inventory.
- The sale contract must be funded only with the approved 15-billion-MIYA early-sale inventory; the amount and actual balance must be verified on-chain before launch.

## Approved wallet roles

- Presale contract owner/admin: **general project wallet** `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- USDT proceeds treasury/recipient: **the same general project wallet** `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- Founder wallet `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d`: reserved for the founder's personal 25-billion-MIYA allocation and personal investment; it is not the presale owner or proceeds recipient.
- This is the founder-approved single-wallet arrangement for the draft. It concentrates administrative and treasury risk in one wallet; a multisig treasury is a future security improvement. Never place seed phrases or private keys in repository files or chat.

## Integration rules

1. The presale constructor now enforces chain ID 56 and the exact payment-token address above. Tests must continue to cover rejection of other addresses.
2. The UI must verify chain ID 56 and the payment-token address before offering an approval or purchase flow.
3. The UI must display **USDT (BEP-20, Binance-Peg)** and the full token contract address before any wallet approval.
4. Do not accept BNB, arbitrary BEP-20 tokens, or a token with a matching symbol but a different contract address.
5. Keep all purchase and claim actions disabled until deployment, independent review, and explicit launch approval.
6. Confirm the token contract's live code, decimals, transfer behavior, and current operational status again immediately before any deployment. Do not rely on a ticker or logo alone.
7. Encode the approved price exactly as documented; independently verify quote calculations and rounding against the 8/18 decimal combination before deployment.

## Important status

The payment asset, price, 1-billion-MIYA per-transaction purchase cap, and 15-billion-MIYA early-sale allocation are founder-approved configuration decisions for the draft only. The MIYA presale contract remains a draft in pull request #10. It has not been deployed, funded, or opened. Sale start/end times remain unresolved. The owner and treasury roles are assigned to the general project wallet as documented above. Passing automated tests is not an independent security audit and does not establish legal or operational readiness.

## Sources checked

- BscScan token page: https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955
- Tether supported protocols: https://tether.to/en/supported-protocols/
