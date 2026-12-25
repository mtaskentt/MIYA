# MIYA — Smart Contract Threat Model & Test Plan

**Status:** MIYA BEP-20 contract deployed on BNB Smart Chain; BscScan source verification completed. Independent security review remains pending.  
**Network:** BNB Smart Chain  
**Token standard:** BEP-20  
**Contract:** `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`  
**Scope:** Threat model and operational controls for the deployed MIYA token and any separately proposed sale process.  
**Not an audit:** This document is a threat model and test plan, not an independent security audit.

## 1. Purpose and current boundary

This document defines security questions and acceptance tests for the already-deployed MIYA token and for any future, separately approved sale or financial operation. It does not authorize new deployment or blockchain activity.

Current project status:
- The MIYA BEP-20 token contract is deployed on BNB Smart Chain; its source code is verified on BscScan.
- Contract address: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`.
- The constructor created the initial token allocations to the two wallet addresses. Verify current `balanceOf` values before asserting exact live balances.
- The MIYA direct-purchase contract is deployed and the website purchase interface is live. A founder-wallet self-test completed successfully; this is not a third-party production test or independent audit.
- No DEX liquidity pool or open-market swap trading is active.
- The purchase contract accepts the configured BNB Smart Chain payment token and sends MIYA from the project treasury to the buyer in the same transaction.
- No independent smart-contract audit has been completed. The current security-branch workflow has passed 20 local automated tests in run 51756412669; this is not an independent audit. Archive-backed BSC fork execution remains unverified unless its RPC secret is configured.

This threat model is a security review document, not authorization to deploy or modify contracts, change wallet approvals, move tokens, change the live purchase flow, create liquidity or enable swap trading.

## 2. Assets to protect

1. **Token supply integrity:** the intended fixed supply of 100,000,000,000 MIYA.
2. **Allocation integrity:** planned 25B founder allocation and 75B general project allocation.
3. **Wallet control:** founder wallet and general project wallet; private keys and recovery material.
4. **User funds:** any funds that might be involved in a future sale or liquidity process.
5. **Official identity:** verified contract address, website, X account, Telegram community and YouTube channel.
6. **Project reputation and user trust:** accurate public status, clear risk disclosures and resistance to impersonation.

The original 75B general project wallet allocation was divided into 60B MIYA for ongoing direct purchases and 15B for rewards. After the approved 1B rewards gift, the current treasury allocation is 60B purchase inventory + 14B rewards reserve = 74B; the gifted 1B is held outside the treasury. The purchase inventory and rewards reserve must never be double-counted.

## 3. Trust boundaries and roles

**Allocation configuration:** `miya-allocation.json` is the single source of truth for the off-chain purchase inventory and current rewards reserve. The website, live-chain check, fork test and UI regression test read this same file. When an approved rewards transfer changes the reserve, update this file once; all dependent checks then use the same value. The automated UI regression test intentionally asserts the currently approved 14B reserve so an unreviewed change cannot silently pass.

| Area | Intended control |
|---|---|
| Founder wallet | Controlled by the founder; no credentials shared |
| General project wallet | Controlled by the project owner; no helper receives unrestricted custody |
| Website / Git repository | Publishes information; must never request seed phrases or private keys |
| Community helpers | No owner-level or equivalent privileges; only limited, revocable access if ever needed |
| Smart-contract owner role | To be minimized or removed where technically appropriate; final design not decided |
| Live direct-purchase process | Fixed deployed contract; website must verify network, addresses, quote, balances and exact allowance before transactions |

A website, social account, repository collaborator or community moderator must never be treated as proof that a wallet address or token contract is authentic.

## 4. Threat scenarios and required controls

### T1 — Unexpected or unlimited minting
**Risk:** A privileged function or hidden code path creates additional tokens after launch.

**Required controls:**
- No post-deployment mint function.
- Initial supply created exactly once.
- Independent source-code review and tests proving the absence of minting paths.
- Reconcile live `totalSupply`, allocation constants and current `balanceOf` values against the intended allocations; retain transaction and explorer evidence.

### T2 — Hidden privileged transfer or balance manipulation
**Risk:** Owner-only functions can seize balances, block selected holders, change transfer behavior or apply undisclosed fees.

**Required controls:**
- Avoid blacklist, confiscation, hidden tax and arbitrary balance modification functions.
- Document every privileged function and state variable.
- Test that ordinary holders can transfer tokens under expected standard behavior.
- Independent reviewer checks bytecode against verified source.

### T3 — Compromised founder or project wallet
**Risk:** A lost, phished or stolen key exposes the relevant allocation.

**Required controls:**
- Never share seed phrases, private keys, passwords or one-time codes.
- Use reputable wallet software and device security.
- Keep recovery material offline and separately protected.
- Verify destination addresses on the signing device and through an independent channel.
- Document incident response and recovery limitations before funds are held.

The current plan uses two wallets and does not specify multisig. This concentrates control risk; the implications must be explicitly understood before any funds or tokens are placed in them.

### T4 — Fake contract, website or social impersonation
**Risk:** Users are directed to a counterfeit token address, fake sale page or fraudulent support account.

**Required controls:**
- Keep the deployed contract address, network and verified-source link consistent across the official website and official channels.
- Publish the same canonical address on the official website and official social channels.
- Never announce a contract address through unsolicited direct messages.
- Maintain a prominent warning that token name/logo can be copied.
- Provide a clear reporting path for impersonation.

### T5 — Direct-purchase flow manipulation or payment mismatch
**Risk:** The website displays misleading amounts, targets the wrong spender or payment token, requests an excessive allowance, or reports a purchase that did not settle.

**Required controls:**
- Verify chain ID 56 and the exact deployed MIYA, purchase-contract, payment-token and treasury addresses against independent on-chain reads.
- Check immutable contract parameters, decimals, price, remaining purchase inventory, treasury MIYA balance and exact remaining treasury allowance before enabling a purchase.
- Request only the buyer's exact entered payment amount; wait for the approval transaction to confirm before calling `buy`.
- Re-read buyer balance and allowance immediately before purchase; pass the current on-chain quote as `minMiyaOut`.
- Verify the receipt and transaction hash before displaying success.
- Test wrong chain, wrong token, wrong spender, insufficient balance, stale quote, insufficient allowance, exhausted inventory, failed token transfer and repeated/parallel attempts.
- Never direct buyers to send payment tokens manually to a wallet address.

### T6 — Allocation mismatch
**Risk:** The actual initial distribution differs from the public plan or is accidentally double-counted.

**Required controls:**
- Independently calculate raw token units using the final decimals.
- Reconcile the total: 25B + 75B = 100B.
- Reconcile the original 75B project allocation: 60B current purchase inventory + 14B current treasury rewards reserve + 1B rewards already distributed = 75B.
- Confirm the two destination addresses and exact amounts before signing.
- Record transaction hashes and reconcile on-chain balances after any approved transfer.

### T7 — Dependency or build compromise
**Risk:** Malicious or vulnerable dependencies, compiler settings or build artifacts introduce unsafe behavior.

**Current maintenance note (24 December 2026):**
- The deployed and verified build pins OpenZeppelin Contracts 5.0.2. This version is not within the published affected range for CVE-2025-54070 (that advisory affects 5.2.0 through versions before 5.4.0), and 5.0.2 is the fixed version for the earlier Base64 advisory. As of 24 December 2026, 5.6.1 is the latest audited npm release; 5.7.0 is tagged `dev` and 5.8.0-rc.0 is a prerelease. OpenZeppelin's policy provides routine security updates for the latest minor. Do not change the pinned OpenZeppelin version used to reproduce the deployed BscScan-verified source without a separate source/build review: it may change bytecode and break exact-match verification.
- The current security branch pins Hardhat 2.30.0 (verify the default branch separately before merging). Hardhat's published lifecycle notice says Hardhat 2 support ends no later than 1 June 2027. Plan and test a migration to Hardhat 3 for future development and any new sale tooling; do not change the deployed token source/build just to upgrade the toolchain.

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

The deployed contract source is present at `contracts/MIYA.sol`. The security branch build configuration pins Solidity 0.8.24, OpenZeppelin Contracts 5.0.2 and Hardhat 2.30.0. Its current GitHub Actions run 51756412669 successfully used `npm ci`, compiled the contracts and passed 20 local automated tests. The lockfile pins the transitive dependency tree for reproducible `npm ci` installs. This is not an independent audit. Re-check the exact deployed-source reproduction settings before any merge or deployment. Tests should include at least:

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

## 6. Live direct-purchase contract test plan

The direct-purchase contract is deployed at `0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e` on BNB Smart Chain. It accepts the configured BNB Smart Chain payment token at `0x55d398326f99059fF775485246999027B3197955`, sends payment to treasury `0x0e3336559279168e6942bc44783cd137f64b5f9b`, and transfers MIYA from that treasury to the buyer atomically.

Current purchase terms and off-chain allocation:
- 60B MIYA maximum cumulative purchase inventory;
- 14B MIYA currently reserved for rewards and excluded from the purchase inventory;
- 8 MIYA decimals and 18 payment-token decimals;
- encoded price: 1 MIYA = 0.00001 payment-token units;
- no per-wallet purchase cap or sale end date is encoded;
- no owner, pause, upgrade or emergency-stop function exists.

Required regression and fork tests:
- verify all three immutable addresses and chain ID 56;
- verify decimals, price, maximum inventory and cumulative sold amount;
- verify remaining treasury allowance equals remaining sale inventory;
- verify treasury MIYA balance covers remaining sale inventory plus the currently configured 14B rewards reserve;
- verify exact payment amount reaches treasury and exact MIYA amount reaches buyer;
- verify `minMiyaOut`, zero/too-small payment, rounding and inventory exhaustion;
- verify payment-token and MIYA transfer failures revert atomically;
- verify malicious/reentrant token callbacks cannot re-enter the purchase path;
- verify concurrent/stale quotes cannot exceed inventory;
- verify a successful purchase increments `totalSold` and reduces treasury allowance by exactly the delivered MIYA amount.

A founder-wallet self-test purchase has been completed on mainnet. Fork tests must derive expectations from the live `totalSold` and remaining allowance rather than assuming the deployment has never processed a purchase.

## 7. Independent review deliverables

Before any sale, payment collection, additional token distribution, liquidity or trading decision, request a written review that identifies:
- exact source commit and source files reviewed;
- compiler version and build settings;
- dependency versions;
- privileged functions and access-control model;
- token supply and allocation verification;
- test suite and results;
- vulnerabilities found, severity and remediation;
- unresolved risks and explicit limitations;
- deployed-source verification method, compiler version and build settings; recheck the match against BscScan before any future financial operation.

A checklist or automated test run is not a substitute for an independent security review.

## 8. Go / no-go gates

The live direct-purchase interface is already active. This document does not authorize any new deployment or change to the live flow. Before increasing promotion or making further protocol changes, the following controls should be evidenced:
- live token parameters, decimals, total supply and source verification rechecked;
- the two initial wallet addresses and current balances independently verified;
- source code, privileged functions and allocation logic independently reviewed;
- tests pass and results retained;
- independent security review completed and findings addressed;
- final written technical/launch report reviewed by the founder;
- separate explicit written approval for the specific proposed action (sale, transfer, payment collection, liquidity or trading).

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

The MIYA BEP-20 token and direct-purchase contracts are deployed and their source code is reported as verified on BscScan. The website purchase interface is live and a founder-wallet self-test succeeded. No DEX liquidity pool or open-market swap trading is active. No independent security audit has been completed. The immediate priorities are to harden the website/build pipeline, reconcile live on-chain state, pass regression and fork tests, resolve all high-severity findings, and obtain an independent review. The direct-purchase contract has no emergency stop; a frontend change cannot pause the on-chain contract itself.

**This document is a threat model and test plan, not a completed audit, legal opinion, guarantee of security or launch authorization.**
