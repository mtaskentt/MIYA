# MIYA — Smart Contract Threat Model & Test Plan

**Status:** Draft source exists; joint internal source/configuration review documented 20 December 2026; residual security review and deployment gates remain  
**Network target:** BNB Smart Chain  
**Token standard target:** BEP-20  
**Scope:** Planned MIYA token contract and the operational process around it  
**Review status:** Internal review document only. The founder and ChatGPT are reviewing source and tests together; this is not an independent third-party audit.

## 1. Purpose and current boundary

This document defines security questions and acceptance tests to be addressed before any MIYA mainnet deployment.

Current project status:
- No mainnet token contract is deployed.
- No verified contract address exists.
- No token has been distributed.
- No sale, payment collection, liquidity pool or swap trading is active.
- The founder and ChatGPT completed and documented a joint internal source/configuration/test review in JOINT-INTERNAL-REVIEW.md. The expanded local test suite (16 tests), clean locked install and compilation passed in GitHub Actions pull-request runs 50553121206 and 50558307673 on the Mainnet-only preparation branch. This internal process is not an independent third-party audit.

This threat model is preparation only. It does not authorize contract deployment, token transfers, sale, payment collection, liquidity or trading.

## 2. Assets to protect

1. **Token supply integrity:** the intended fixed supply of 100,000,000,000 MIYA.
2. **Allocation integrity:** planned 25B founder allocation and 75B general project allocation.
3. **Wallet control:** founder wallet and general project wallet; private keys and recovery material.
4. **User funds:** any funds that might be involved in a future sale or liquidity process.
5. **Official identity:** verified contract address, website, X account, Telegram community and YouTube channel.
6. **Project reputation and user trust:** accurate public status, clear risk disclosures and resistance to impersonation.

The 10B rewards/campaigns, 15B possible early-sale and 50B possible public-market figures are sub-allocations within the planned 75B general project wallet. They are not additional supply or separate wallets.

## 3. Trust boundaries and roles

| Area | Intended control |
|---|---|
| Founder wallet | Controlled by the founder; no credentials shared |
| General project wallet | Controlled by the project owner; no helper receives unrestricted custody |
| Website / Git repository | Publishes information; must never request seed phrases or private keys |
| Community helpers | No owner-level or equivalent privileges; only limited, revocable access if ever needed |
| Smart-contract owner role | To be minimized or removed where technically appropriate; final design not decided |
| Future sale process | Separate design, review and written approval required |

A website, social account, repository collaborator or community moderator must never be treated as proof that a wallet address or token contract is authentic.

## 4. Threat scenarios and required controls

### T1 — Unexpected or unlimited minting
**Risk:** A privileged function or hidden code path creates additional tokens after launch.

**Required controls:**
- No post-deployment mint function.
- Initial supply created exactly once.
- Joint internal source-code review and tests checking the absence of minting paths; this is not independent assurance.
- Verify total supply and allocation immediately after deployment, if ever authorized.

### T2 — Hidden privileged transfer or balance manipulation
**Risk:** Owner-only functions can seize balances, block selected holders, change transfer behavior or apply undisclosed fees.

**Required controls:**
- Avoid blacklist, confiscation, hidden tax and arbitrary balance modification functions.
- Document every privileged function and state variable.
- Test that ordinary holders can transfer tokens under expected standard behavior.
- The founder checks the verified source and build settings; post-deployment bytecode verification remains required if deployment is approved.

### T3 — Compromised founder or project wallet
**Risk:** A lost, phished or stolen key exposes the relevant allocation.

**Required controls:**
- Never share seed phrases, private keys, passwords or one-time codes.
- Use reputable wallet software and device security.
- Keep recovery material offline and separately protected.
- Verify destination addresses on the signing device and through an independent channel.
- Document incident response and recovery limitations before funds are held.

The current plan uses two wallets and does not specify multisig. This concentrates control risk; the implications must be explicitly understood before any funds or tokens are placed in them. The Mainnet deployment script requires the deployer/signing address to match one of these two allocation wallets, preventing an undisclosed third deployment wallet. This safeguard passed GitHub Actions pull-request run 50553121206.

### T4 — Fake contract, website or social impersonation
**Risk:** Users are directed to a counterfeit token address, fake sale page or fraudulent support account.

**Required controls:**
- Publish a contract address only after deployment, verification and cross-checking.
- Publish the same canonical address on the official website and official social channels.
- Never announce a contract address through unsolicited direct messages.
- Maintain a prominent warning that token name/logo can be copied.
- Provide a clear reporting path for impersonation.

### T5 — Unsafe future presale or payment flow
**Risk:** A sale contract, payment address or manual process mishandles funds, sends tokens incorrectly or leaves users without a refund route.

**Required controls:**
- Treat sale design as a separate project and security review.
- Define accepted payment asset, chain, price, limits, timing, cancellation and refund rules before opening.
- Test underpayment, overpayment, duplicate transactions, wrong network, failed transfer, refund and deadline edge cases.
- Never accept payments before all terms and the exact official route are published.
- Keep auditable records of receipts, allocations, refunds and treasury use.

### T6 — Allocation mismatch
**Risk:** The actual initial distribution differs from the public plan or is accidentally double-counted.

**Required controls:**
- Independently calculate raw token units using the final decimals.
- Reconcile the total: 25B + 75B = 100B.
- Reconcile project sub-allocations: 10B + 15B + 50B = 75B.
- Confirm the two destination addresses and exact amounts before signing.
- Record transaction hashes and reconcile on-chain balances after any approved transfer.

### T7 — Dependency or build compromise
**Risk:** Malicious or vulnerable dependencies, compiler settings or build artifacts introduce unsafe behavior.

**Current maintenance note (20 December 2026):**
- The review branch pins OpenZeppelin Contracts 5.6.1 in package.json and package-lock.json. At the time of this report, OpenZeppelin's release documentation distinguishes audited `latest` releases from the unaudited `dev` channel; confirm the exact pinned version's status against the official changelog and security center immediately before any production build. Keep 5.6.1 pinned for this candidate, recheck official advisories before production, and run the full regression suite for any dependency change.
- The project currently pins Hardhat 2.22.5. Hardhat 2 support is scheduled to end no later than 1 June 2027. A Hardhat 3 migration is planned maintenance, not an untested last-minute release gate; migrate separately and require a full passing regression run before adopting it.

**Required controls:**
- Pin dependency versions and compiler version.
- Prefer well-reviewed standard libraries and avoid unnecessary custom code.
- Preserve reproducible build instructions and deployment parameters.
- Review dependency advisories and compiler warnings.
- Verify deployed bytecode corresponds to the reviewed source and build settings.

### T8 — Misleading wallet display or token metadata
**Risk:** Users import a counterfeit token or assume a logo/listing guarantees authenticity.

**Required controls:**
- Publish the chain/network and exact contract address together.
- Explain that wallet logo/name visibility may require separate listing and is not guaranteed.
- Never ask users to connect a wallet merely to view project information.
- Never request a recovery phrase to add or display a token.

## 5. Minimum token-contract test plan

A preliminary implementation is present at `contracts/MIYA.sol`. Build configuration pins Solidity 0.8.24, OpenZeppelin Contracts 5.6.1 and Hardhat 2.22.5. The review branch includes an npm lockfile; GitHub Actions runs 50553121206 and 50558307673 successfully used `npm ci`, compiled the contract and passed the local automated test step (16 tests in the repository suite). This is not an independent audit. Tests should include at least:

| Test | Expected result |
|---|---|
| Initial total supply | Exactly 100,000,000,000 MIYA in token units |
| Initial allocation | Exactly 25B and 75B to the two approved addresses |
| Allocation sum | 100B total; no duplicate counting of sub-allocations |
| Post-deployment mint attempt | No mint function/path is available |
| Standard transfer | Sender and recipient balances update correctly |
| Transfer above balance | Reverts / fails safely |
| Zero-value transfer | Matches the chosen standard implementation |
| Allowance and transferFrom | Standard allowance behavior; no unexpected spending |
| Unauthorized privileged call | Reverts / fails safely |
| Hidden tax / blacklist / seizure review | No such undisclosed mechanism exists |
| Event emission | Standard transfer and approval events emitted correctly |
| Decimals | Matches the final documented and approved value |
| Source verification | Published source matches deployed bytecode and compiler settings |

Boundary and fuzz testing should also cover large values, repeated transfers, allowance changes, and arithmetic edge cases.

## 6. Separate future sale test plan

No sale contract is currently specified or authorized. If a sale is later proposed, it needs its own architecture and review. At minimum test:
- correct payment asset and network;
- exact price calculation and rounding;
- buyer cap enforcement, if approved;
- sale start and end boundaries;
- allocation exhaustion;
- duplicate payment and replay handling;
- wrong token or wrong network;
- failed token delivery;
- underpayment and overpayment;
- cancellation and refunds;
- pause/emergency behavior, if any, and who can invoke it;
- accounting reconciliation between collected funds, sold tokens and remaining allocation.

The previously discussed 1B MIYA per-buyer cap is not final and must not be coded as a requirement unless explicitly finalized.

## 7. Joint internal review deliverables

Before any mainnet consideration, the founder and ChatGPT will document a joint internal review that identifies:
- exact source commit and source files reviewed;
- compiler version and build settings;
- dependency versions;
- privileged functions and access-control model;
- token supply and allocation verification;
- test suite and results;
- potential vulnerabilities found, severity and remediation;
- unresolved risks and explicit limitations, including that this review is not independent third-party assurance;
- deployed-source verification method, if deployment is later approved.

A checklist or automated test run is not a substitute for a documented joint internal security review.

## 8. Go / no-go gates

A mainnet decision must remain **NO-GO** until all applicable items are evidenced:
- final token parameters and decimals approved;
- two wallet addresses independently verified;
- source code completed and reviewed;
- tests pass and results retained;
- joint internal security review completed and findings addressed;
- deployment transaction parameters independently checked;
- final written technical/launch report reviewed by the founder;
- separate explicit written approval for mainnet deployment.

A sale, distribution, liquidity pool and swap trading each require their own separate readiness review and explicit written approval. Approval for one action does not authorize the others.

## 9. Incident response preparation

Before any launch:
1. Identify official channels for urgent security notices.
2. Prepare a concise warning template for fake contracts and compromised accounts.
3. Document who can pause or disable any future sale mechanism, if such a mechanism is designed.
4. Preserve transaction hashes, source commits and incident evidence.
5. Do not promise that stolen funds can be recovered; blockchain transfers may be irreversible.
6. Never ask users to disclose seed phrases or private keys during support.

## 10. Current conclusion

MIYA remains in preparation. There is no live contract to audit and no sale to test today. The founder and ChatGPT are carrying out the internal code review together. The latest applicable pull-request CI run 50553121206 passed the Mainnet script/chain checks, refusal without approval, read-only Mainnet RPC, compilation and local test steps. No Testnet deployment was performed or is planned. On-chain deployment, wallet address verification and final local preflight remain outstanding. This internal review is not equivalent to an independent audit; that limitation must be accepted explicitly before any mainnet decision.

**This document is a threat model and test plan, not a completed audit, legal opinion, guarantee of security or launch authorization.**
