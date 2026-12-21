# MIYA — Mainnet Preparation Checklist

Current wallet: MetaMask. Target network: BNB Smart Chain Mainnet (chain ID 56). Current result: **NO-GO for deployment**. See [FINAL-MAINNET-READINESS-REPORT.md](FINAL-MAINNET-READINESS-REPORT.md).

## A. Contract specification
- [x] MIYA name and symbol in source.
- [x] BNB Smart Chain Mainnet target configured (chain ID 56).
- [x] 8 decimals in reviewed source.
- [x] Fixed supply of 100B MIYA; no post-deployment mint function in reviewed source.
- [x] Constructor allocation: 25B founder / 75B general project.
- [x] Project wallet sub-allocation documented as 10B rewards/campaigns, 15B possible early sale, 50B possible public allocation.

## B. Current wallet details
- [x] Founder address recorded: `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d`.
- [x] General project address recorded: `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- [x] Addresses are distinct and syntactically valid.
- [ ] Re-check both addresses directly inside MetaMask immediately before any separately approved deployment.
- [x] MetaMask selected BNB Smart Chain Mainnet according to founder confirmation.
- [ ] Connect MetaMask to Remix without signing and verify Remix reports chain ID 56. Wallet network selection alone is not sufficient proof.

## C. Build, tests and deployment readiness
- [x] Solidity 0.8.24 and OpenZeppelin 5.6.1 pinned in project.
- [x] Optimizer enabled with 200 runs in project configuration.
- [x] Mainnet deployment script has a separate explicit approval gate and chain/address checks.
- [x] Earlier CI records show compilation, read-only RPC checks, approval-gate refusal and 16 local tests passed.
- [x] Joint internal review documented; it is not an independent third-party audit.
- [x] Read-only gas estimator updated to the current MetaMask addresses.
- [ ] Run estimator against live read-only BNB Mainnet RPC and record actual estimate; no estimate is claimed yet.
- [ ] Compile exact reviewed source in Remix and compare source/settings/bytecode with project build.
- [ ] Complete key custody/recovery plan without sharing secrets.
- [ ] Founder reviews final report, source, wallet addresses, constructor parameters, network and actual gas estimate.
- [ ] Receive separate explicit written approval for deployment.

Testnet deployment was intentionally skipped. This means no end-to-end deployment rehearsal has been performed and leaves additional operational risk.

## D. Sale and later operations — not ready
- [ ] Design and separately review sale/payment mechanism and finalize all terms.
- [ ] Finalize cancellation/refund rules and disclosures.
- [ ] Review applicable legal, tax, privacy and consumer requirements.
- [ ] Document treasury custody and proceeds-use policy.
- [ ] Obtain separate explicit approval before distributions, sale/payment collection, liquidity creation or swap trading.

**No contract is deployed. No transaction is authorized by this checklist. Never share a private key, recovery phrase, password or one-time code.**
