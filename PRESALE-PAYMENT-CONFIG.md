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

## Founder-approved buyer cap

- Maximum cumulative purchase per wallet: **1,000,000,000 MIYA**.
- This is a cumulative cap across all purchases made by the same wallet, not a per-transaction allowance.
- The presale preflight script rejects any buyer-cap input other than exactly `1000000000` MIYA.

## Integration rules

1. The presale constructor now enforces chain ID 56 and the exact payment-token address above. Tests must continue to cover rejection of other addresses.
2. The UI must verify chain ID 56 and the payment-token address before offering an approval or purchase flow.
3. The UI must display **USDT (BEP-20, Binance-Peg)** and the full token contract address before any wallet approval.
4. Do not accept BNB, arbitrary BEP-20 tokens, or a token with a matching symbol but a different contract address.
5. Keep all purchase and claim actions disabled until deployment, independent review, and explicit launch approval.
6. Confirm the token contract's live code, decimals, transfer behavior, and current operational status again immediately before any deployment. Do not rely on a ticker or logo alone.
7. Encode the approved price exactly as documented; independently verify quote calculations and rounding against the 8/18 decimal combination before deployment.

## Important status

The payment asset, price, and 1-billion-MIYA cumulative buyer cap are configuration decisions for the draft only. The MIYA presale contract remains a draft in pull request #10. It has not been deployed, funded, or opened. Sale start/end times, owner and treasury addresses, and final sale allocation remain unresolved. Passing automated tests is not an independent security audit and does not establish legal or operational readiness.

## Sources checked

- BscScan token page: https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955
- Tether supported protocols: https://tether.to/en/supported-protocols/
