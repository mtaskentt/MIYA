# MIYA — Technical & Launch Readiness Report

**Document status:** Working report for founder review  
**Prepared:** 20 December 2026  
**Project stage:** Preparation only  
**Network under consideration:** BNB Smart Chain  
**Important:** This report is not an audit, legal opinion, launch announcement, sale offer or authorization to deploy.

## 1. Executive status

MIYA is currently a project and community in preparation. A preliminary BEP-20 source-code draft, local test suite and compile/test workflow have been added to the repository. The GitHub Actions run for the reviewed two-wallet deployer guard commit, 50553121206, completed successfully. Its job passed locked dependency installation, Mainnet script and chain-ID checks, the fail-closed approval-gate check, live read-only Mainnet RPC checks, Solidity compilation and the local test step (the repository suite contains sixteen tests). A later documentation-only workflow run, 50554214599, also passed. The latest revalidation run 50558307673 passed the same locked-install, Mainnet script/chain, approval-gate, read-only RPC, compile and 16-test checks. The founder has chosen to skip Testnet deployment and validation; the preparation path is Mainnet-focused, with additional local/CI checks and live read-only Mainnet preflight. No Testnet transaction will be made. The founder and ChatGPT are conducting a documented internal review together. This is not an independent third-party audit. The token has not been deployed. No verified contract address exists. The founder supplied and verbally confirmed control of the two public BNB wallet addresses recorded in Section 3; this confirmation is not cryptographic proof of key control. A separate TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md documents the official Remix WalletConnect route. A connection-only phone test has now succeeded and the Remix account matched the founder address; however, Remix reported Main (1)/ETH (chain ID 1), not BNB Smart Chain Mainnet (chain ID 56). The BNB network has not yet been verified in the active session. The internal review is documented in JOINT-INTERNAL-REVIEW.md. Exact Remix source/bytecode comparison remains outstanding.

At the time of this report:
- no mainnet token contract has been deployed;
- no token has been distributed to wallets;
- no presale or public sale is open;
- no payment collection or user-facing token-sale wallet connection is active (a connection-only Trust Wallet-to-Remix preparation test was performed);
- no liquidity pool or swap trading is active;
- no independent third-party audit has been completed or claimed; the planned review is internal and collaborative.

Website and documentation work can continue without any blockchain transaction. No on-chain or financial action is authorized by this report.

## 2. Planned token parameters

| Parameter | Current plan | Status |
|---|---|---|
| Token name | MIYA | Planned |
| Symbol | MIYA | Planned |
| Network | BNB Smart Chain | Planned |
| Standard | BEP-20 | Planned |
| Total supply | 100,000,000,000 MIYA | Planned |
| Additional minting | No post-deployment mint function in the current draft | ABI test and documented joint internal source review completed; not independently audited |
| Decimals | 8 | Founder-approved and implemented in draft source; compile check passed |
| Contract address | None | Not deployed |

The founder confirmed 8 decimals on 20 December 2026. The current source draft implements `decimals() = 8`; this has passed compilation but is not yet deployed on-chain.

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

The source draft currently mints 25B MIYA to the `founderWallet` constructor address and 75B MIYA to the `projectWallet` constructor address at deployment. The Mainnet deployment script additionally requires the deployer/signing address to be one of these two allocation wallets, so the deployment process does not introduce an undisclosed third wallet. The founder supplied and verbally confirmed these public addresses on 20 December 2026: founder wallet (25B) `0x06cad0baEb6F844c6f1faFAfa23e3dBa2Cf68045`; general project wallet (75B) `0x6996cCDAa02e0C5f5Ff89022A5B76D9918f2ABf5`. They are distinct EVM-format addresses, but the founder must compare them against the receive addresses shown inside Trust Wallet immediately before any transaction; no cryptographic ownership challenge has been performed. No deployment has occurred. The 10B, 15B and 50B amounts are sub-allocations of the 75B project wallet; they are not separately encoded or minted as three additional wallets.

The project currently intends to use two wallets, not a multisig arrangement. This makes secure key custody, independent address verification, backup procedures and clear transaction records especially important. No private key, recovery phrase or password should ever be shared with the website, repository, helpers or chat.

## 4. Contract design requirements — draft implementation pending review

Before development is accepted, the proposed contract should be reviewed against these requirements:

1. The initial supply must equal exactly 100,000,000,000 MIYA, using the approved 8 decimals (10^8 base units per MIYA).
2. There must be no function that can create additional tokens after initial issuance.
3. There must be no hidden transfer tax, blacklist, trading restriction, arbitrary confiscation or undisclosed privileged balance.
4. Any owner or administrator permissions must be minimal, explicit and documented.
5. Token transfers and balance accounting must follow the expected BEP-20 behavior.
6. The deployment and initial allocation process must be reproducible and checked by the founder together with the documented internal review.
7. Source code must be verified on the relevant BNB Smart Chain explorer after deployment.
8. Automated local tests, static checks and live read-only Mainnet RPC checks must pass before any mainnet decision. The founder has elected to skip Testnet deployment; this removes that validation layer and leaves additional residual risk.
9. The founder and ChatGPT must complete and document the internal code review, expanded tests and Mainnet preflight review before any deployment decision. This is not equivalent to an independent audit and leaves residual risk.
10. The final contract address, network and token metadata must be cross-checked before public communication.

### Wallet-native signing preparation

The Hardhat mainnet deploy script is not compatible with a Trust Wallet mobile approval flow because it expects a local private-key environment variable. The founder must never export or share a Trust Wallet private key or recovery phrase. The repository contains a separate procedure using the official Remix IDE WalletConnect environment with Trust Wallet. The founder's connection-only test established a WalletConnect session and the founder address matched; Remix nevertheless reported Ethereum Mainnet chain ID 1, not BNB chain ID 56. No transaction has been signed and no deployment has occurred. The procedure now explains disconnecting, switching the wallet network, and reconnecting to refresh the chain. If the mobile interface only presents a QR code that cannot be scanned on the same phone, a second trusted display is required; do not use remote-access tools or share device control.

The joint internal source/configuration review is recorded in JOINT-INTERNAL-REVIEW.md. It is not an independent audit or security certification. The requirements above remain acceptance criteria for any final deployment decision, and the exact Remix compiler output/bytecode comparison remains outstanding.

### Dependency maintenance note

The review branch pins OpenZeppelin Contracts 5.6.1, which npm currently marks as the latest audited (`latest`) release. Version 5.7.0 is tagged `dev`, not `latest`, and OpenZeppelin describes that channel as not audited; it must not be presented as the latest audited stable release or adopted as a production upgrade on that basis. Keep 5.6.1 pinned, preserve the lockfile, and recheck the official release channel immediately before any production build. Hardhat 2.22.5 remains pinned. Hardhat 2 support is scheduled to end no later than 1 June 2027, so a Hardhat 3 migration is a planned maintenance task, not a prerequisite that should be rushed into this release candidate. Any migration must be performed on a separate branch and pass the full regression suite before adoption.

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

After deployment, the team must:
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
- [x] Record the founder's two supplied public wallet addresses and verbal confirmation; [ ] re-confirm both addresses on the Trust Wallet signing device immediately before deployment (verbal confirmation is not cryptographic proof).
- [ ] Document key custody and recovery procedures without exposing secrets.
- [x] Mainnet deployment script enforces the two-wallet model by requiring the deployer to be either the founder or project allocation wallet; this guard passed CI run 50553121206.
- [ ] Finalize the contract permission model.

### Gate B — Development and testing
- [x] Add preliminary fixed-supply contract draft; 8 decimals and the 25B/75B constructor allocations are present in source.
- [x] Compile-only GitHub Actions checks succeeded (runs 50542614277 and 50542813079).
- [x] Add sixteen local automated tests covering identity/decimals, exact supply and allocations, transfers, approvals, transferFrom, insufficient balance, insufficient allowance, supply invariance, zero-value transfer, invalid initial wallet addresses, zero project-wallet rejection, infinite-allowance behavior and absence of a mint function.
- [x] Pin OpenZeppelin 5.6.1 and verify clean `npm ci`, compilation and all sixteen tests in GitHub Actions run 50549870247 on PR #5's review branch.
- [x] Founder decision recorded: skip BSC Testnet deployment/validation and proceed with a Mainnet-focused preparation path. No Testnet transaction is planned.
- [x] Add BNB Smart Chain Mainnet read-only RPC preflight (chain ID 56) and a separately approval-gated mainnet deployment script. GitHub Actions run 50550751295 passed script syntax/network-ID checks and confirmed that mainnet deployment refuses to run without the founder approval flag. This verifies the code gates only; it is not a live RPC check and does not validate a real deployment.
- [x] CI live read-only BNB Smart Chain Mainnet RPC check passed in run 50551652643 (chain ID 56, block number and gas price). This does not sign a transaction, connect a wallet or deploy.
- [ ] Run the final local Mainnet read-only preflight immediately before any separately approved deployment and review chain ID, block height and fee data.
- [ ] Verify no minting or unexpected privileged functions remain.
- [ ] Complete the documented joint internal review and resolve all findings; this is not independent third-party assurance.

### Gate C — Sale and legal readiness
- [ ] Complete sale mechanism and payment-flow review.
- [ ] Finalize price, dates, eligibility, buyer cap and payment method.
- [ ] Publish cancellation/refund terms and risk disclosures.
- [ ] Complete legal, tax, privacy and operational review.
- [ ] Document treasury custody and proceeds-use policy.

### Gate D — Founder review
- [ ] Deliver the complete final technical and launch report.
- [ ] Founder reviews the report and all addresses/amounts.
- [ ] Receive separate explicit written approval for mainnet deployment.
- [ ] Receive separate explicit written approval for any token distribution.
- [ ] Receive separate explicit written approval before opening any sale or collecting payment.
- [ ] Receive separate explicit written approval for liquidity or swap trading.

## 10. Current authorization boundary

This report authorizes preparation and documentation only.

It does **not** authorize:
- deploying a contract to BNB Smart Chain mainnet;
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

**Bottom line (20 December 2026):** Pull-request CI run 50553121206 passed after the final two-wallet deployer guard change, including script/chain checks, the no-approval refusal check, live read-only Mainnet RPC checks, compilation and the local test step. The founder has chosen to skip Testnet deployment; this removes an end-to-end rehearsal and leaves additional residual risk. MIYA is not launched; no contract address exists. Complete documented internal review, verified wallet addresses, key-custody confirmation and a final local Mainnet preflight remain outstanding. The founder has indicated approval to continue preparation; no transaction has been authorized by this report. The current Hardhat deployment script expects a local `BSC_MAINNET_PRIVATE_KEY` environment variable; it is not a Trust Wallet mobile/WalletConnect signing flow. The founder must never export or share a Trust Wallet private key to make this script work. A safe wallet-native signing/deployment method must be designed and reviewed before deployment. Deployment remains blocked until the exact wallet addresses and transaction details are verified and a separate, specific final deployment confirmation is obtained.
