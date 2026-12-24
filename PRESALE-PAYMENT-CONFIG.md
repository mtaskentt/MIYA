# MIYA Presale Payment Configuration

**Status: selected for the draft; not deployed or enabled.**

## Network

- Network: BNB Smart Chain Mainnet
- Chain ID: 56
- Native gas asset: BNB (gas only; not accepted as sale payment)

## Selected payment token

- Display name: Binance-Peg BSC-USD
- Display ticker: BSC-USD
- Contract: `0x55d398326f99059ff775485246999027b3197955`
- Decimals: 18
- Explorer: https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955

BscScan identifies this contract as Binance-Peg BSC-USD and reports 18 decimals. It is a Binance-pegged BSC asset; it must not be described in the MIYA sale UI as Tether-issued USD₮. Tether's current supported-protocols page lists XAU₮, not USD₮, for BNB Smart Chain.

## Integration rules

1. The presale constructor's payment-token argument must be exactly the address above on chain ID 56.
2. The UI must verify chain ID 56 and the payment-token address before offering an approval or purchase flow.
3. The UI must display **BSC-USD** and the full token contract address before any wallet approval.
4. Do not accept BNB, arbitrary BEP-20 tokens, or a token with a matching symbol but a different contract address.
5. Keep all purchase and claim actions disabled until deployment, independent review, and explicit launch approval.
6. Confirm the token contract's live code, decimals, transfer behavior, and current operational status again immediately before any deployment. Do not rely on a ticker or logo alone.

## Important status

The payment asset choice is a configuration decision only. The MIYA presale contract remains a draft in pull request #10. It has not been deployed, funded, or opened. Passing automated tests is not an independent security audit and does not establish legal or operational readiness.

## Sources checked

- BscScan token page: https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955
- Tether supported protocols: https://tether.to/en/supported-protocols/
