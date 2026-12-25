# MIYA — Technical & Launch Readiness Report

**Document status:** Working report for founder review  
**Prepared:** 20 December 2026  
**Project stage:** Token deployed; sale and liquidity not launched  
**Network:** BNB Smart Chain  
**Important:** This report is not an audit, legal opinion, launch announcement, sale offer or authorization to deploy.

## Current status update — 25 December 2026

This update supersedes the pre-purchase status snapshot in the original report below.

- MIYA token contract and direct-purchase contract are deployed on BNB Smart Chain and source-verified on BscScan.
- The official website's direct-purchase interface is live. It accepts the configured BNB Smart Chain payment token and sends MIYA from the project treasury to the buyer through the deployed purchase contract.
- A founder-wallet self-test completed successfully, including the separate token approval and purchase transactions. This does not establish third-party device compatibility or an independent audit.
- The current project-wallet allocation is 60B MIYA for ongoing direct purchases and 15B MIYA reserved for rewards.
- No DEX liquidity pool or open-market swap trading is active.
- No independent security audit has been completed.
- The current internal hardening findings and remaining risks are tracked in [SECURITY-REVIEW-STATUS.md](SECURITY-REVIEW-STATUS.md).

## 1. Executive status

MIYA (MIYA) is deployed on BNB Smart Chain as a BEP-20 token. The contract source code is verified on BscScan with an exact match. Contract address: 0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC. Independent security audit remains pending; source-code verification is not a security audit.

At the time of this report:
- the BEP-20 token contract is deployed and source-code verified;
- the constructor minted the initial token allocations to the two configured wallet addresses at deployment; no subsequent public distribution or sale is active;
- no presale or public sale is open;
- no payment collection or wallet connection is active;
- no liquidity pool or swap trading is active;
- no independent smart-contract audit has been completed or claimed.

Website and documentation work can continue without any blockchain transaction. No on-chain or financial action is authorized by this report.

## 2. Planned token parameters

| Parameter | Current plan | Status |
|---|---|---|
| Token name | MIYA | Deployed; BscScan token tracker identifies MIYA |
| Symbol | MIYA | Deployed; BscScan token tracker identifies MIYA |
| Network | BNB Smart Chain | Deployed |
| Standard | BEP-20 | Deployed |
| Total supply | 100,000,000,000 MIYA | Fixed-supply design; confirm live read value before public claims |
| Additional minting | No mint function appears in the verified contract ABI | ABI inspection; independent security audit pending |
| Decimals | 8 | Verified contract ABI and deployed bytecode show 8 decimals |
| Contract address | 0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC | Deployed; source code verified on BscScan |

The deployed contract exposes `decimals()` and its verified bytecode implements 8 decimals.

## 3. Planned allocation

The current planning model uses two wallets:

| Planned wallet | Amount | Share of total supply |
|---|---:|---:|
| Founder wallet | 25,000,000,000 MIYA | 25% |
| General project wallet | 75,000,000,000 MIYA | 75% |
| **Total** | **100,000,000,000 MIYA** | **100%** |

Planned uses within the general project allocation:

| Use | Amount | Share of total supply |
|---|---:|---:|
| Rewards, promotion and campaigns | 10,000,000,000 MIYA | 10% |
| Possible early sale | 15,000,000,000 MIYA | 15% |
| Possible public sale / market allocation | 50,000,000,000 MIYA | 50% |
| **Total project allocation** | **75,000,000,000 MIYA** | **75%** |

The verified contract constructor takes two wallet addresses: founder wallet `0x73bd0b58020fa9ae0CD01057e7B8125621FE691d` and project wallet `0x0e3336559279168e6942BC44783cD137f64B5f9b`. The constructor arguments are visible on BscScan. The 10B, 15B and 50B amounts are sub-allocations of the 75B project wallet; they are not separately encoded as three additional wallets. Verify live `balanceOf` and allocation getter values before treating the distribution as independently confirmed.

The project currently intends to use two wallets, not a multisig arrangement. This makes secure key custody, independent address verification, backup procedures and clear transaction records especially important. No private key, recovery phrase or password should ever be shared with the website, repository, helpers or chat.

## 4. Deployed contract review criteria — independent review pending

The already-deployed contract should be independently reviewed against these requirements before any sale, further distribution, liquidity or trading. BscScan source verification confirms source/bytecode matching, not security:

1. The initial supply must equal exactly 100,000,000,000 MIYA, using the approved 8 decimals (10^8 base units per MIYA).
2. There must be no function that can create additional tokens after initial issuance.
3. There must be no hidden transfer tax, blacklist, trading restriction, arbitrary confiscation or undisclosed privileged balance.
4. Any owner or administrator permissions must be minimal, explicit and documented.
5. Token transfers and balance accounting must follow the expected BEP-20 behavior.
6. The deployment and initial allocation process must be reproducible and independently checked.
7. Source code must be verified on the relevant BNB Smart Chain explorer after deployment.
8. Automated tests and relevant testnet trials must pass before any future sale mechanism or financial operation.
9. An independent security review must be completed before any sale or other financial operation.
10. The final contract address, network and token metadata must be cross-checked before public communication.

No independent security audit has been published. Source verification is not a security audit. The requirements above remain review criteria.

### Dependency maintenance note

The deployed source and reproducible build currently pin OpenZeppelin Contracts 5.0.2 and Hardhat 2.22.5. As of 24 December 2026, OpenZeppelin 5.6.1 is the latest audited npm release; 5.7.0 is on the `dev` tag and 5.8.0-rc.0 is a prerelease. OpenZeppelin's security policy provides routine security updates for the latest minor. Hardhat's lifecycle notice says Hardhat 2 support ends no later than 1 June 2027. These are maintenance concerns, not evidence of a confirmed vulnerability in MIYA's present source. Do not change the pinned OpenZeppelin version used to reproduce the already-deployed and BscScan-verified source without a separate source/build review: changing it may alter compiled bytecode and invalidate exact-match verification. Plan a separately tested Hardhat 3 migration for future development, especially any new sale tooling. Rerun all tests and review build output before adopting any toolchain change.

## 5. Early-sale readiness

A possible early sale has been discussed, but it is not open and its terms are not final.

| Item | Current position |
|---|---|
| Planned allocation | 15B MIYA |
| Per-buyer maximum | 1B MIYA was discussed; not finalized |
| Price | Not finalized |
| Start/end dates | Not finalized |
| Payment asset and route | Not finalized |
| Sale contract / payment flow | Not designed or audited |
| Eligibility and geographic restrictions | Not finalized |
| Cancellation and refund terms | Not finalized |
| Proceeds custody and spending policy | Must be documented |

A previously discussed indicative price must not be advertised as a confirmed sale price. No payment address should be published and no funds should be accepted until the full sale process, legal review, user disclosures and founder approval are complete.

The public allocation of 50B MIYA is intended to be considered gradually according to demand and available project funding, after the early-sale phase if that phase is approved. This is not a promise that a public sale, liquidity pool or exchange trading will occur.

## 6. Liquidity, trading and proceeds controls

No liquidity pool or swap market currently exists. Any future liquidity plan requires a separate written plan showing:
- source and amount of funds;
- token and paired-asset quantities;
- wallet ownership and signing process;
- transaction costs and slippage assumptions;
- liquidity-provider position custody and risks;
- public disclosure of material transactions.

The project does not require a liquidity lock as a stated condition of its current plan. Any future liquidity arrangement must nevertheless be described transparently, including who controls the position and what risks that creates.

Gross sale proceeds must not be described as personal income. Before any sale, the project should publish how funds may be divided among development, liquidity, operations, marketing, taxes/legal costs, refunds and any founder compensation. No profit or price appreciation may be promised.

## 7. Wallet compatibility and token information

BNB Smart Chain compatibility is the target. Trust Wallet and other compatible wallets may support custom token import, but automatic logo/name display or listing is not guaranteed.

The team must:
- verify the contract address and chain ID;
- publish the official contract address only from the official website and official social accounts;
- prepare accurate token name, symbol, decimals and logo metadata;
- follow each wallet or token-list provider's submission process;
- explain safe manual token import where appropriate;
- warn users that a token name or logo alone does not prove contract authenticity.

The original selected MIYA mascot artwork should be used consistently when its source file is available. Do not substitute an unrelated or newly invented mascot.

## 8. Legal, operational and user-protection review

Before any sale or public distribution, obtain appropriate professional review for the jurisdictions in which the project and prospective buyers operate. The review should address, as applicable:
- token and offering classification;
- advertising and consumer-protection rules;
- sanctions and restricted-jurisdiction screening;
- tax, accounting and recordkeeping;
- privacy and personal-data handling;
- payment processing and refund obligations;
- terms of participation and risk disclosures.

This document does not determine whether a sale is lawful in any jurisdiction. If these matters cannot be resolved, the sale must not proceed.

## 9. Required launch gates

The following gates are sequential. Passing a checklist does not itself authorize the next step.

### Gate A — Specification
- [x] Confirm decimals: 8 approved by the founder. Other token parameters remain subject to the checks below.
- [ ] Confirm allocation figures and the two wallet addresses through a safe, independent verification process.
- [ ] Document key custody and recovery procedures without exposing secrets.
- [ ] Finalize the contract permission model.

### Gate B — Development and testing
- [x] Deployed fixed-supply contract source confirms 8 decimals and 25B/75B constructor allocations.
- [x] Compile-only GitHub Actions checks succeeded (runs 50542614277 and 50542813079).
- [x] Add twelve local automated tests covering identity/decimals, exact supply and allocations, transfers, approvals, transferFrom, insufficient balance, insufficient allowance, supply invariance, zero-value transfer, invalid initial wallet addresses, zero project-wallet rejection, infinite-allowance behavior and absence of a mint function.
- [x] Generate and merge npm v3 `package-lock.json` through PR #4 (merged into `main` on 19 December 2026); `npm ci`, compilation and all twelve local tests passed in GitHub Actions run 50544621340.
- [x] Deploy the BEP-20 token contract to BNB Smart Chain mainnet; contract source code verified on BscScan.
- [ ] Verify no minting or unexpected privileged functions remain.
- [ ] Complete independent security review and resolve findings.

### Gate C — Sale and legal readiness
- [ ] Complete sale mechanism and payment-flow review.
- [ ] Finalize price, dates, eligibility, buyer cap and payment method.
- [ ] Publish cancellation/refund terms and risk disclosures.
- [ ] Complete legal, tax, privacy and operational review.
- [ ] Document treasury custody and proceeds-use policy.

### Gate D — Founder review
- [ ] Deliver the complete final technical and launch report.
- [ ] Founder reviews the report and all addresses/amounts.
- [x] Mainnet deployment has occurred. This does not authorize sale, distribution, liquidity or trading.
- [ ] Receive separate explicit written approval for any token distribution.
- [ ] Receive separate explicit written approval before opening any sale or collecting payment.
- [ ] Receive separate explicit written approval for liquidity or swap trading.

## 10. Current authorization boundary

This report authorizes preparation and documentation only.

It does **not** authorize:
- further contract deployments or replacement contracts;
- creating or transferring tokens;
- connecting a wallet to a sale contract;
- accepting or forwarding payments;
- opening a presale or public sale;
- creating liquidity or enabling swap trading.

Each such action requires its own explicit written approval after the relevant technical, security and operational information is presented.

## 11. Official public information

- Website: https://mtaskentt.github.io/MIYA/
- X: https://x.com/MIYAOfficialll
- Telegram community: https://t.me/MIYACommunity
- YouTube: https://youtube.com/@MIYAOfficialll

Treat messages, contract addresses and payment instructions from unofficial accounts as untrusted. The official website is the canonical place for public project links and status updates.

---

**Bottom line:** The MIYA BEP-20 contract is deployed and source-code verified on BscScan. The constructor minted the initial allocations to the two configured wallets; this is not an open public sale or subsequent public distribution. No presale, public sale, subsequent public distribution, liquidity pool or swap trading is currently active. Independent security review and the remaining launch-readiness work are pending. No further blockchain or financial action should occur without separate written approval.
