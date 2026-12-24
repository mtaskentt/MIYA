# MIYA Presale — Manual Security Review (Draft)

**Review status: preliminary manual review only — NOT an independent audit.**
**Deployment status: not deployed. Sale status: closed.**
**Reviewed branch:** `presale-draft`
**Scope:** `contracts/MIYAPresale.sol`, local tests, payment configuration, read-only `presale.html`.

## Findings and required actions

### RESOLVED IN CODE — Payment token and chain enforcement
The constructor now requires BNB Smart Chain chain ID 56 and the exact approved BEP-20 payment-token address `0x55d398326f99059fF775485246999027B3197955`. A local test verifies that an alternate payment-token address is rejected.

**Remaining limitation:** the automated suite uses a mock implementation installed at the approved address on a local Hardhat chain. This validates constructor logic and local behavior, not live BSC token behavior or mainnet deployment.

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
- Unsold MIYA is now returned automatically to the immutable treasury during finalization; unclaimed buyer allocations remain reserved. On cancellation, the complete MIYA inventory is returned automatically to treasury.
- Purchase actions are absent/disabled in the current preparation page.

## Founder decisions recorded after latest review

- Buyer cap is now explicitly approved: **1,000,000,000 MIYA cumulatively per buyer wallet**.
- The read-only deployment preflight now rejects any buyer-cap value other than exactly 1,000,000,000 MIYA.
- This does not settle the sale start/end times, final allocation, owner/treasury addresses, cancellation policy, or independent review requirement.

## Automatic return of unsold MIYA (draft change)

On successful finalization, the contract transfers `inventory balance - unclaimed buyer reservations` directly to the immutable treasury in the same transaction. On cancellation, it transfers the entire MIYA inventory to treasury because buyers receive USDT refunds instead of MIYA. There is no owner-selected recipient and no separate withdrawal call. If the token transfer fails, the finalization/cancellation transaction reverts atomically. Buyer claim balances remain in the contract after normal finalization.

## Latest automated verification

- GitHub Actions run: https://github.com/mtaskentt/MIYA/actions/runs/51674930481
- Head commit: `cca430c3b8144594efe0a0985cdc0f1416f707f1`
- Solidity compilation: successful (13 files).
- Local automated tests: **33 passing, 0 failing**.
- The suite includes MIYA token supply/decimals/transfer checks and presale quote, allocation, buyer cap, pause, cancellation/refund, claims, and timing checks.
- The cancellation/refund test initially exposed persistent storage at the fixed mock-token address; the test fixture now resets the local chain before reusing that address.

## Decision

**Do not merge as production-ready, deploy, fund, approve, or open the sale yet.**
The successful local CI run is evidence for compilation and local unit tests only. It is not a security audit, live-token integration test, legal review, or launch approval. The payment-token/chain enforcement is a useful mitigation, not a substitute for independent review.

Before deployment: resolve remaining HIGH findings (especially owner cancellation authority and reviewed production deployment procedure), finish MEDIUM actions, finalize dates, independently review the complete source and deployment configuration, and obtain separate written founder approvals for deployment and later sale opening.
