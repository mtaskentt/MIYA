# MIYA Presale — Manual Security Review (Draft)

**Review status: preliminary manual review only — NOT an independent audit.**
**Deployment status: not deployed. Sale status: closed.**
**Reviewed branch:** `presale-draft`
**Scope:** `contracts/MIYAPresale.sol`, local tests, payment configuration, read-only `presale.html`.

## Findings and required actions

### HIGH — Payment token and chain are not enforced by the contract
The constructor accepts any token address whose `decimals()` returns 18. It does not require BNB Smart Chain chain ID 56 or pin the payment-token address to the approved BEP-20 token address. A deployment mistake could therefore create a sale that accepts a different token or is deployed on another chain.

**Required before production:** enforce chain ID 56 and the exact approved payment-token address in a production-safe design, and test that rejection. Do not rely only on a human checklist or a token ticker. The local test setup currently uses mock tokens, so tests must be adapted deliberately rather than weakening the production check.

### HIGH — No production deployment configuration or independently verified deployment procedure
The repository has no production deployment process that proves the constructor arguments, chain, owner, treasury, allocation, cap, and timestamps before broadcast.

**Required before production:** create a reviewed deployment procedure with a dry-run/preflight that prints and verifies every constructor argument; require a separate explicit founder approval before any mainnet broadcast. Never put private keys or seed phrases in source files or chat.

### HIGH — Owner has unilateral cancellation power
The owner can cancel at any point after opening and before finalization. Buyers can claim refunds after cancellation, but this gives the owner a powerful control over an active sale.

**Required before production:** explicitly disclose this authority in the sale terms and UI; decide whether cancellation should be time-limited or otherwise constrained. Add tests for cancellation before any purchase, after multiple purchases, and after the deadline.

### MEDIUM — Read-only page does not yet verify a deployed presale contract
The current page checks wallet network and MIYA/payment-token code and decimals, but there is no deployed presale address to inspect and it does not yet read the presale contract's immutable token, price, allocation, cap, owner, treasury, or sale times.

**Required before production:** once a reviewed contract is deployed, the UI must read those values from the exact presale address and compare them with the approved configuration before enabling any transaction controls.

### MEDIUM — Payment-token operational and issuer risks
The selected BNB Chain token is the Binance-Peg representation commonly shown as USDT by wallets, while BscScan labels it Binance-Peg BSC-USD. It is not to be described as a directly Tether-issued BSC USD₮ contract. Its peg, transferability, and operational status can change.

**Required before production:** re-check live contract code, decimals, symbol, transfer behavior, operational status, and official documentation immediately before deployment and launch. Clearly disclose the Binance-Peg representation.

### MEDIUM — No end-to-end tests with the actual payment token
Current automated tests use a mock payment token. They validate contract logic but do not prove the selected live token behaves identically under all conditions.

**Required before production:** test on a BNB Chain test environment or controlled fork, including exact transfer deltas, approval flow, claims, refunds, and any token restrictions. Use only test tokens and do not solicit real payments during testing.

### LOW — Naming still uses legacy `usdt` identifiers internally
The Solidity contract and test variable names include `usdtToken`, `priceUsdtPerMiya`, and `totalUsdtEscrowed`. This is not itself a vulnerability, but documentation and UI must consistently say **USDT (BEP-20, Binance-Peg)** and must not overstate issuer provenance.

## Existing positive controls observed

- Solidity checked arithmetic; exact-quote divisibility prevents silent rounding.
- `SafeERC20` and `ReentrancyGuard` used for token transfers and state-changing claim/buy functions.
- Buyer cap and sale allocation enforced cumulatively.
- Payment balance delta checked to reject fee-on-transfer behavior.
- Buyer claims are pull-based and protected against duplicate claims.
- Refunds are pull-based after cancellation.
- Proceeds are unavailable until finalization.
- Unsold-token withdrawal preserves unclaimed buyer allocations.
- Purchase actions are absent/disabled in the current preparation page.

## Decision

**Do not merge as production-ready, deploy, fund, approve, or open the sale yet.**
The successful local CI run is useful evidence for compilation and unit tests only. It is not a security audit, live-token integration test, legal review, or launch approval. Constructor enforcement is a newly added mitigation, not a substitute for independent review.

Before deployment: resolve all HIGH findings, finish MEDIUM actions, finalize buyer cap and dates, independently review the complete source and deployment configuration, and obtain separate written founder approvals for deployment and later sale opening.
