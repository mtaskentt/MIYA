# MIYA — Mainnet Preparation Status Report

**Updated:** 21 December 2026  
**Repository:** https://github.com/mtaskentt/MIYA  
**Working branch:** `update-metamask-wallets`  
**Target:** BNB Smart Chain Mainnet (chain ID 56)  
**Status:** **NO-GO — not deployed.**

## 1. Token specification reviewed

| Item | Reviewed source |
|---|---|
| Name / symbol | MIYA / MIYA |
| Standard / network | ERC-20 compatible / BNB Smart Chain |
| Decimals | 8 |
| Fixed supply | 100,000,000,000 MIYA |
| Founder allocation | 25,000,000,000 MIYA |
| General project allocation | 75,000,000,000 MIYA |
| Further minting | No mint function in reviewed source |

The 75B project allocation is internally planned as 10B rewards/campaigns, 15B possible early sale, and 50B possible public allocation. These are subdivisions of the same project wallet, not extra wallets or supply. Sale terms remain unfinalized.

## 2. Current wallet addresses

The founder supplied these current MetaMask account addresses:

| Allocation | Address | Initial allocation |
|---|---|---:|
| Founder | `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d` | 25B MIYA |
| General project | `0x0e3336559279168e6942bc44783cd137f64b5f9b` | 75B MIYA |

The addresses are different and syntactically valid. This record reflects the founder's statement; it is not cryptographic proof of key ownership. Re-check both directly inside MetaMask before any separately approved deployment.

MetaMask currently has BNB Smart Chain Mainnet selected according to the founder. **The connection from MetaMask to Remix and Remix's reported chain ID have not yet been verified.** Do not infer chain ID 56 from the wallet's network label alone.

## 3. Code and test evidence

The reviewed Solidity source uses Solidity 0.8.24 and OpenZeppelin ERC20 5.6.1, with optimizer enabled and 200 runs in the project build configuration. The constructor rejects zero or identical allocation addresses and mints the fixed allocations once.

Earlier CI runs recorded in the project report passed dependency installation, script/chain checks, the missing-approval refusal test, read-only Mainnet RPC checks, compilation, and 16 local tests. These are CI/local checks only. They do not verify MetaMask signing, Remix bytecode equivalence, a deployment, or security against all vulnerabilities. Testnet deployment was intentionally skipped, so there has been no end-to-end deployment rehearsal.

The read-only estimator at `scripts/estimate-mainnet.js` now uses the two addresses above. It must still be run against the configured live read-only BNB Mainnet RPC before its output can be treated as a current gas estimate. No gas amount is asserted in this report.

## 4. Signing route and security

The previous Trust Wallet procedure is obsolete. The active wallet is MetaMask. See [METAMASK-MAINNET-SIGNING-PROCEDURE.md](METAMASK-MAINNET-SIGNING-PROCEDURE.md) for a cautious **connection-only** check.

The Hardhat deployment script uses a locally configured private-key signer; it is not a MetaMask mobile signing flow. Do not export a MetaMask private key or recovery phrase, and do not paste secrets into chat, websites, GitHub, or files. The deployment script must not be used as a substitute for a verified MetaMask flow.

Never share a seed phrase, private key, password, or one-time code.

## 5. Remaining deployment gates

- [ ] Confirm both addresses on-device in MetaMask immediately before any deployment.
- [ ] Connect MetaMask to the official Remix site without signing; verify Remix reports BNB Smart Chain Mainnet and chain ID 56. If this cannot be confirmed, stop.
- [ ] Compile the exact reviewed source in Remix using Solidity 0.8.24, optimizer enabled / 200 runs, and the matching OpenZeppelin 5.6.1 dependency.
- [ ] Compare Remix compilation output/bytecode with the reproducible project build.
- [ ] Run the read-only Mainnet estimator and record the actual current gas/fee estimate and deployer balance. Do not guess the amount.
- [ ] Complete a key custody/recovery plan without exposing secrets.
- [ ] Founder reviews the complete report, source, constructor arguments, network, and gas estimate.
- [ ] Receive a separate, explicit written approval for Mainnet deployment.

The joint internal review documented in [JOINT-INTERNAL-REVIEW.md](JOINT-INTERNAL-REVIEW.md) is not an independent third-party audit and must not be described as one.

## 6. Sale and operational readiness

No presale mechanism, payment collection, public sale, token distribution, liquidity pool, or swap trading is active. No sale price, dates, payment asset, buyer eligibility, refund terms, or proceeds policy are finalized. Earlier discussion of a buyer cap or indicative price is not a finalized offer.

Sale/payment design, cancellation/refund terms, disclosures, treasury policy, and applicable legal, tax, privacy, and consumer requirements need separate review. Separate explicit approval is required for token distributions, any sale/payment collection, liquidity creation, and swap trading. Deployment approval alone would not authorize those activities.

## 7. Current authorization boundary

**No contract has been deployed. No contract address or transaction hash exists. No tokens have been distributed. No sale or payment collection is active. No liquidity or swap trading is active.**

This report records preparation only. It does not authorize any blockchain transaction or financial action.
