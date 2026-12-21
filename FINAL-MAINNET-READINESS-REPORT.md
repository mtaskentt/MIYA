# MIYA — Final Mainnet Preparation Status Report

**Updated:** 21 December 2026  
**Repository:** https://github.com/mtaskentt/MIYA  
**Branch:** `mainnet-only-prep/no-testnet`  
**Reviewed code commit:** `8a89704ea389ee6e30b34bb22f19554149d75844`  
**Code CI:** [GitHub Actions run 50553121206](https://github.com/mtaskentt/MIYA/actions/runs/50553121206) — passed  
**Latest documentation/revalidation CI:** [GitHub Actions run 50558307673](https://github.com/mtaskentt/MIYA/actions/runs/50558307673) — passed locked install, Mainnet script checks, fail-closed approval check, live read-only Mainnet RPC, compilation and all 16 local tests  
**Additional CI run:** [GitHub Actions run 50554214599](https://github.com/mtaskentt/MIYA/actions/runs/50554214599) — passed on the earlier documentation revision; later changes were documentation-only.  
**Status:** MetaMask is now the founder's active wallet. The founder confirmed BNB Smart Chain Mainnet is selected in MetaMask and supplied the current founder and general project wallet addresses. MetaMask-to-Remix connection and exact Remix bytecode comparison have not yet been tested. Deployment remains NO-GO.

> This report supersedes earlier status statements that said the final two-wallet deployer guard was still waiting for CI. It is a preparation report, not an independent audit, legal opinion, sale offer, or authorization to deploy.

## 1. Verified current state

The original code CI run 50553121206 and latest revalidation run 50558307673 completed successfully. The latest run again passed locked dependency installation, Mainnet script/chain checks, fail-closed approval check, live read-only Mainnet RPC, Solidity compilation and all 16 local tests. Its single job passed all listed steps:

- exact locked dependency installation;
- Mainnet script syntax and BNB Chain ID configuration checks;
- confirmation that deployment refuses to proceed without the explicit founder approval flag;
- live, read-only BNB Smart Chain Mainnet RPC checks;
- Solidity contract compilation;
- local automated contract tests.

The workflow reports the test step as successful. The repository's test suite is documented as 16 local tests. The workflow run did not sign a transaction, use the founder's wallet, deploy a contract, transfer tokens, open a sale, or create liquidity.

## 2. Token specification in the reviewed source

| Item | Current implementation / plan |
|---|---|
| Name / symbol | MIYA / MIYA |
| Network | BNB Smart Chain Mainnet target |
| Standard | ERC-20 compatible / BEP-20 |
| Decimals | 8 |
| Fixed initial supply | 100,000,000,000 MIYA |
| Founder allocation | 25,000,000,000 MIYA |
| General project allocation | 75,000,000,000 MIYA |
| Post-deployment mint function | None in the reviewed contract source |
| Contract address | None — not deployed |

The 75B project allocation is planned to be used as follows: 10B rewards/promotions/campaigns, 15B possible early sale, and 50B possible public allocation. These are internal sub-allocations of the one 75B project wallet, not three additional wallets or extra supply.

The contract constructor rejects zero addresses and identical founder/project addresses, then mints the initial allocations once. The reviewed source inherits OpenZeppelin ERC20 and overrides decimals to 8. This is a source-level inspection and CI result, not a guarantee of security.

## 3. Mainnet deployment safeguards

The deployment script contains the following fail-closed checks:

1. Requires the exact local approval value `MIYA_MAINNET_DEPLOYMENT_APPROVED=I_HAVE_REVIEWED_AND_APPROVE_MAINNET_DEPLOYMENT`.
2. Requires the Hardhat network name `bscMainnet` and live chain ID 56.
3. Requires two non-zero, different allocation wallet addresses.
4. Requires a locally configured signer.
5. Requires the signer/deployer to equal either the founder wallet or the general project wallet; a third wallet is rejected.
6. Checks that the deployer has BNB for gas and estimates deployment cost.
7. After deployment, checks total supply and both initial allocation balances.

The CI test confirms that the script refuses to run when the approval flag is absent. It does not prove that a real deployment will succeed or that wallet ownership has been cryptographically verified. The current Hardhat deployment script loads `BSC_MAINNET_PRIVATE_KEY` from a local environment variable; it is not a MetaMask mobile signing flow. Do not export or share a MetaMask private key or recovery phrase. A MetaMask-specific Remix connection procedure is being prepared; no MetaMask-to-Remix signing test has yet been completed.

**Never share a seed phrase, private key, password, or one-time code.** A private key, if ever used, must remain only in the founder's own local signing environment and must never be committed to GitHub or pasted into chat.

## 4. Testnet decision and residual risk

The founder chose to skip BNB Testnet deployment and validation. No Testnet transaction is planned. CI compilation, local tests, script checks, and read-only Mainnet RPC checks are being used instead.

Skipping Testnet removes a useful end-to-end deployment rehearsal. It increases residual operational risk: constructor arguments, signing, gas behavior, deployment receipt handling, and explorer verification have not been exercised in a test deployment. The successful CI run must not be described as a successful on-chain deployment test.

## 5. Wallets and custody

The founder supplied these current public BNB Smart Chain addresses and confirmed they are the active MetaMask accounts on 21 December 2026:

| Allocation | Address | Initial MIYA allocation |
|---|---|---:|
| Founder | `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d` | 25,000,000,000 |
| General project | `0x0e3336559279168e6942bc44783cd137f64b5f9b` | 75,000,000,000 |

The addresses are syntactically valid EVM-style addresses and are distinct. The founder's confirmation is recorded as a user statement; it is not cryptographic proof of key control. No signature challenge or on-chain transaction has been performed.

Before any deployment decision:
- re-check both addresses inside MetaMask immediately before any separately approved deployment;
- confirm the signer will be one of those two addresses;
- document key custody and recovery without sharing secrets;
- understand that the two-wallet, non-multisig arrangement concentrates control risk.

## 6. Sale, payments, liquidity and legal readiness

No presale contract or payment flow is implemented. No sale price, dates, payment asset, buyer eligibility, refund terms, or proceeds policy are finalized. The discussed 1B MIYA per-buyer cap and previously discussed indicative price are not finalized terms and must not be advertised as such.

No public sale, payment collection, liquidity pool, or swap trading is active. The 50B public allocation is only a proposed allocation to be considered gradually according to demand and available funding after any separately approved early-sale phase.

Before any sale or public distribution, the project needs a separate design and review of the sale/payment mechanism, refund/cancellation rules, user disclosures, proceeds custody and use, and applicable legal, tax, privacy, and consumer-protection requirements. This report does not determine whether an offering is lawful.

## 7. Review scope and limitations

The founder and ChatGPT completed and documented a source/configuration/test/deployment-script review in [JOINT-INTERNAL-REVIEW.md](JOINT-INTERNAL-REVIEW.md). This is not an independent third-party audit and must not be represented as one. No obvious custom privileged-control path was found in the inspected token source. CI success is evidence that configured checks passed; it is not a security certification. The exact Remix compiler output/bytecode still needs comparison with the reviewed source/build before deployment. Any future production build should preserve pinned dependencies and be reproducible. Deployed source and bytecode would need explorer verification if deployment is separately approved.

## 8. Outstanding gates — deployment remains NO-GO

- [x] Complete and document the joint internal review of contract, configuration, deployment and test files in JOINT-INTERNAL-REVIEW.md; this is not an independent third-party audit.
- [x] Record the two public wallet addresses and the founder's confirmation of control; independently verify each address on the signing device immediately before deployment.
- [ ] Complete the key custody/recovery plan without exporting or sharing wallet secrets.
- [x] Document the MetaMask-native Remix signing procedure; do not export or share MetaMask private keys or recovery phrases.
- [x] MetaMask currently shows BNB Smart Chain Mainnet selected and the founder has confirmed both current account addresses. [ ] Complete a connection-only MetaMask-to-Remix check and confirm chain ID 56; no MetaMask signing session has yet been tested.
- [ ] Verify Remix compilation settings and bytecode/source correspondence; perform a final read-only Mainnet preflight and exact deployment gas estimate immediately before any separately approved deployment.
- [ ] Founder reviews this report, source commit, wallet addresses, constructor parameters, and estimated transaction cost.
- [ ] Receive a separate, explicit written approval for Mainnet deployment.

Separate written approvals are also required before any token transfer/distribution, presale/payment collection, public sale, liquidity creation, or swap trading. Approval for deployment does not approve any of those later actions.

## 9. Current authorization boundary

**No contract has been deployed. No contract address exists. No tokens have been distributed. No sale or payment collection is active. No liquidity or swap trading is active.**

This report records preparation and CI evidence only. It does not authorize any blockchain transaction or financial action.
