# MIYA Security Review — Initial Findings and Hardening Plan

**Review date:** 25 December 2026  
**Reviewed repository commit:** `9a702db8502ce76a283ab871465dc719607a57d2`  
**Review branch:** `security/hardening-review-2026-12`  
**Scope:** Public GitHub repository, static website delivery, direct-purchase interface, CI workflows, local and fork test assumptions, token and purchase contract source.  
**Review type:** Internal code and configuration review assisted by automated inspection. **This is not an independent audit, penetration test, formal verification or guarantee of security.**

## Executive summary

The deployed MIYA token and direct-purchase source are available in the repository. The purchase contract uses immutable token/payment/treasury addresses, an explicit reentrancy lock, exact balance-delta checks, a cumulative inventory ceiling and a minimum-output parameter. The website checks the BNB Smart Chain network and several live contract parameters before enabling purchases. A founder-wallet mainnet self-test purchase was previously completed successfully.

No confirmed critical exploit was established during this initial source review. The hardening branch now adds a bilingual purchase risk notice and required acknowledgement, aligns UI tests with the actual exact-approval flow, pins GitHub Actions, applies least-privilege workflow permissions, publishes only an explicit Pages allowlist, self-hosts ethers.js 6.18.0, and pins MetaMask Connect EVM to 2.1.1. Local contract tests, UI checks, Pages staging, high-severity npm audit gate and read-only live BSC smoke test pass. The repository has an active default-branch ruleset requiring pull requests, blocking deletion/force-push, requiring `compile-and-test` and `live-bsc-smoke`, and requiring review-thread resolution. No bypass actors are configured. The ruleset does not require an approving review. The MetaMask SDK CDN/license and independent audit remain open.

## Automated validation evidence

**Successful PR CI run:** [#51751322655](https://github.com/mtaskentt/MIYA/actions/runs/51751322655)  
**Previously validated PR head:** `25661573cf40481643b833dfc6d783bd19ec7b02`  
**Latest workflow hardening commit:** `f655cf464f52f7ca6afaa513b9945a0c90be6454`  
**Latest fully observed validation run:** [#51756412669](https://github.com/mtaskentt/MIYA/actions/runs/51756412669)  
**Current PR head:** `e3f965ace39b232d3c430a15fbad2286e573154f` — CI run [#51759419930](https://github.com/mtaskentt/MIYA/actions/runs/51759419930) completed successfully.

The following jobs completed successfully:
- Dependency install and `npm audit --audit-level=high` (no high-severity advisories; 13 low/moderate findings remain).
- Solidity compilation and local contract tests.
- Purchase-page security assertions and JavaScript syntax checks.
- Allow-listed GitHub Pages artifact build.
- Read-only live BNB Chain deployment smoke test.

The live-chain check passed at block **141,372,573** and confirmed:
- Chain ID 56; deployed MIYA, purchase and payment-token bytecode present.
- MIYA total supply: **100,000,000,000**.
- Cumulative purchases recorded by the sale contract: **19,800 MIYA**.
- Remaining purchase inventory: **59,999,980,200 MIYA**.
- Rewards reserve: **15,000,000,000 MIYA**.
- Project treasury MIYA balance: **74,999,980,200 MIYA**.
- Treasury allowance to the purchase contract: **59,999,980,200 MIYA**.

The optional archive-backed fork test was **skipped**, not passed, because no `BSC_ARCHIVE_RPC_URL` secret is configured. Public BNB RPC endpoints used by the live smoke test do not provide the historical state required by Hardhat's fork simulation. The live smoke test is read-only and does not send transactions.

## Findings

### F-01 — Purchase page lacked material risk disclosures
**Severity:** High (user transparency / informed-consent control)  
**Status:** Implemented in the security branch; CI UI checks pass.

The README described the absence of an independent audit and DEX liquidity, but the live purchase page did not present those facts next to the transaction flow. Users should see that the contract has not received an independent audit, that no DEX liquidity pool is available, and that resale, price and profit are not guaranteed before they connect or transact.

**Remediation:** Add a bilingual risk notice immediately above the purchase panel. The notice is informational and does not itself establish contract safety.

### F-02 — Purchase UI test was stale and failed against the current interface
**Severity:** Medium (quality gate failure)  
**Status:** Implemented in the security branch; local UI checks pass.

The current UI uses one Buy button. If the buyer has not approved enough USDT, the Buy handler requests an exact-amount approval, waits for confirmation and then continues to the purchase step. The test incorrectly required a separate `approve-usdt` button that no longer exists. It also required risk disclosures that were missing.

**Remediation:** Align assertions with the actual one-button flow, exact-amount allowance, approval confirmation, on-chain quote and risk notice. Do not weaken the tests by simply removing obsolete assertions.

### F-03 — Mainnet-fork test assumptions and live-state verification
**Severity:** Medium (test reliability)  
**Status:** Live BSC smoke test passes; archive-backed fork simulation remains optional because public RPC endpoints do not provide the historical state Hardhat requires.

The integration test assumed `totalSold == 0` and a full 60B treasury allowance. Those assumptions become false after any successful mainnet purchase. The project has already completed a founder-wallet self-test.

**Remediation:** Read live `totalSold`, derive remaining inventory and verify the treasury allowance against that remaining amount. The fork test must also preserve the 15B rewards reserve. A separate read-only mainnet smoke test now verifies chain ID, contract code, immutable addresses, decimals, total supply, sale inventory, treasury balance and allowance at the latest block. Archive-backed fork simulation remains a separate optional test.

### F-04 — MetaMask Connect SDK remains CDN-hosted
**Severity:** Medium (front-end software supply-chain exposure; partially mitigated)  
**Status:** Partially mitigated; SDK version pinned, ethers self-hosted; CDN and license review remain open.

The purchase page now pins `@metamask/connect-evm@2.1.1` in its `esm.sh` import URL. Ethers.js 6.18.0 is vendored from the official upstream release into the repository and served from the MIYA origin with its MIT license. The MetaMask Connect SDK remains delivered by a third-party CDN without SRI; the package version is pinned, but CDN delivery is a residual supply-chain risk.

**Remediation required:** Assess whether to vendor/bundle the exact MetaMask Connect SDK version only after reviewing its license terms (see F-10). MetaMask's current official Connect guidance identifies `wss://mm-sdk-relay.api.cx.metamask.io` in `connect-src` and `data:` in `img-src` as required for remote connections and the QR/install UI. The MIYA page currently has no CSP; map all script, image, RPC, font and wallet origins, then introduce a restrictive tested policy. Do not blindly add a CSP that breaks wallet connectivity. Re-test MetaMask mobile deep links and desktop extension behavior.

### F-05 — Default branch governance and required CI checks
**Severity:** High (repository governance / change-integrity control)  
**Status:** Implemented on 25 December 2026; active ruleset and required CI checks were re-read from GitHub. Remaining governance limitation: zero required approving reviews.

The repository owner created the active `MIYA-ANA-KORUMA` ruleset targeting the default branch (`main`). The latest GitHub API read confirms pull requests are required, deletion is blocked, force-pushes are blocked, `compile-and-test` and `live-bsc-smoke` are required status checks, review-thread resolution is required, and there are no bypass actors. The ruleset has zero required approving reviews; this is a remaining governance limitation if independent reviewer approval is desired.

The latest workflow exposes `compile-and-test`, `live-bsc-smoke`, and `bsc-fork-integration`. The first two are meaningful mandatory checks. The fork job currently reports a successful job result even when the archive RPC secret is absent and the test suite is skipped; logs explicitly show `RUN_BSC_FORK_TEST: false` and `1 pending`. Do not configure `bsc-fork-integration` as a required check until the archive-backed test actually executes.

**Completed:** `compile-and-test` and `live-bsc-smoke` are now required status checks, and review-thread resolution is enabled. Keep the fork integration job optional until `BSC_ARCHIVE_RPC_URL` is securely configured and the test actually runs.

### F-06 — GitHub Actions used mutable action tags and broad workflow permissions
**Severity:** Medium (CI supply-chain control)  
**Status:** Implemented in the security branch; deployment workflow uses pinned actions, least-privilege permissions and a Pages allowlist.

The existing workflows referenced actions by movable version tags. The Pages workflow granted deployment permissions at workflow scope and uploaded the repository root.

**Remediation:** Pin action references to verified full commit SHAs, set workflow permissions to empty by default and grant only job-level permissions, and build Pages from an explicit public-file allowlist. The allowlist prevents tests, contract sources and internal review documents from being copied into the Pages artifact.

### F-07 — Purchase contract has no emergency stop
**Severity:** Medium (operational resilience; design limitation)  
**Status:** Inherent to the deployed immutable contract.

The purchase contract has no owner, pause, upgrade or emergency-stop function. This reduces privileged-control risk but means the on-chain purchase method cannot be paused by an administrator if a vulnerability is later discovered. Hiding or disabling the website button does not disable direct calls to the contract.

**Remediation:** Document the limitation, prepare a website incident procedure and obtain an independent review. Any replacement contract would be a separate deployment requiring a new security review and explicit founder approval; do not change the current deployed contract in place.

### F-08 — Independent security audit is not complete
**Severity:** High (release assurance gap)  
**Status:** Open.

Source verification on BscScan confirms that published source matches deployed bytecode under the verification settings; it is not a security audit. Local automated tests and a successful self-test purchase do not replace an independent review.

**Remediation required:** Commission an independent smart-contract and dApp review before treating the system as professionally audited. Provide the reviewer with the exact commit, compiler settings, dependency lockfile, deployed addresses, constructor parameters, test results and this findings list. Track every finding to closure.


### F-09 — Residual low/moderate transitive dependency advisories
**Severity:** Medium (development/build toolchain hygiene; no high-severity advisories remain in the current CI audit)  
**Status:** High-severity gate passes on the refreshed lockfile; residual advisories are documented for follow-up.

The original lockfile audit reported 27 findings (17 low, 3 moderate and 7 high). The refreshed dependency tree now uses Hardhat 2.30.0, ethers 6.18.0, `tmp@0.2.7`, `cookie@0.7.0` and `serialize-javascript@7.1.6`. The current `npm audit --audit-level=high` CI step passes. The full audit still reports 13 findings (10 low and 3 moderate), including the `elliptic` advisory for which no upstream patched release is available, plus moderate `diff`, `glob` and `minimatch` findings in the development toolchain.

These are repository build/test dependencies; they do not by themselves prove that the live browser page or deployed contracts are exploitable. They still matter because vulnerable tooling can affect developer machines and generated artifacts.

**Follow-up:** A weekly Dependabot configuration has now been added on the security branch for npm packages and GitHub Actions. Keep the high-severity CI gate mandatory, review each proposed dependency update and its lockfile diff, and plan a separately tested Hardhat 3 migration to remove legacy transitive dependencies. Do not force a major toolchain migration into the live-contract hardening changes without a full regression run.
### F-10 — MetaMask Connect EVM license and usage conditions
**Severity:** Medium (third-party software compliance / future scale risk)  
**Status:** Open; license review required before bundling or scaling beyond the permitted usage threshold.

The official `MetaMask/connect-monorepo` repository currently contains a package-scoped `packages/connect-evm/LICENSE` file, separate from the repository-root `LICENCE`. The corresponding `packages/connect-evm/package.json` declares package name `@metamask/connect-evm`, version `2.1.1`, and `"license": "SEE LICENSE IN LICENSE"`. The package-scoped license text is a ConsenSys limited-use license: it restricts use of the Program to defined Non-Commercial Use, requires prominent notice when distributing a resulting program, and defines one qualifying category by a global monthly-active-user ceiling of 10,000. It directs other use cases to `metamask.license@consensys.net`. The npm page for `@metamask/connect-evm@2.1.1` displays “MIT” in its README/license section while its package sidebar says “SEE LICENSE IN LICENSE”. The exact contents of the published 2.1.1 npm tarball have not yet been independently extracted and compared with the repository package directory. This is stronger package-specific source evidence, but the published-artifact discrepancy and legal application to MIYA remain unresolved; do not treat the README display as overriding the package's `license` field or package-scoped LICENSE, and do not make a definitive commercial-use assumption. Transitive package license files have not yet been independently verified.

**Required action:** Before MIYA uses the SDK in a commercial token-sale flow or bundles/self-hosts it, obtain written confirmation from ConsenSys identifying the applicable license for the exact published package version and confirming whether the intended MIYA use is permitted. The 10,000 monthly-active-user clause must not be treated as automatic permission for a token-sale project. Keep the version pinned and retain the exact package tarball/license evidence once checked. The Ethers.js bundle is separately MIT-licensed and includes its MIT notice.

## Contract source observations

The reviewed `MIYA.sol` source has a fixed initial supply and no exposed post-deployment mint function. It mints 25B MIYA to the founder wallet and 75B to the project wallet in the constructor.

The reviewed `MIYADirectPurchase.sol` source:
- fixes MIYA, payment-token and treasury addresses as immutable constructor values;
- checks nonzero addresses, deployed code and token decimals in the constructor;
- applies a reentrancy lock to `buy`;
- checks the minimum MIYA output and cumulative 60B inventory;
- checks exact payment and MIYA balance deltas;
- reverts atomically if either transfer fails.

These are positive design properties, not proof that the contracts are free of vulnerabilities. The custom token interface and manual reentrancy guard, immutable payment-token assumptions, deployment constructor parameters, and all edge cases still require independent reviewer scrutiny.

## Additional required work before calling the system hardened

1. Resolve the MetaMask Connect SDK license/use conditions, then decide whether to self-host it; add a tested CSP only after mapping required wallet/RPC origins.
2. Keep the active main-branch ruleset under periodic review. The current ruleset requires `compile-and-test`, `live-bsc-smoke`, and review-thread resolution. Decide separately whether to require an approving human review; the current ruleset has zero required approvals. Do not require `bsc-fork-integration` until its archive-backed test executes rather than being skipped.
3. Keep the passing UI/local contract/dependency/live-BSC smoke checks mandatory; run the optional archive-backed fork simulation once a suitable archive RPC is configured. The contract workflow now runs on every pull request, including documentation-only changes, so required checks are not silently skipped by PR path filters.
4. Add property-based/fuzz tests for amount rounding, inventory exhaustion, failed token transfers and reentrancy attempts.
5. Independently reconcile live `totalSupply`, `totalSold`, treasury MIYA balance, rewards reserve, treasury allowance, payment-token address and all deployment settings.
6. Verify the compiler and source files used for each deployed contract against BscScan's verified source and constructor arguments. Never change the source or compiler configuration for the deployed token as part of a routine toolchain upgrade.
7. Review all site pages, wallet connection behavior, MetaMask prompts, transaction calldata, external links, DNS/account security and incident-response procedures.
8. Obtain an independent written audit and resolve all critical/high findings before describing MIYA as audited or risk-free.

## Safety boundary

This review branch does not modify the deployed contracts, move tokens, change wallet allowances, sign transactions, or publish to the live website. The changes here are proposals for review. Do not merge or deploy until CI passes, the remaining open findings are understood, and the founder approves the specific release.


## Latest validation update — 25 December 2026

**Latest tested branch commit:** `cc590342b6efb716db3a11fafdd71650c0a4024d`  
**CI run:** [#51760461292](https://github.com/mtaskentt/MIYA/actions/runs/51760461292)

- `compile-and-test`: passed.
- Solidity compilation: passed.
- Local contract tests: **26 passing, 1 pending**.
- Adversarial payment tests: false-returning token, no-return token, reentrant payment token and fee-on-transfer USDT all rejected as expected.
- Adversarial delivery test: MIYA token that reports success without delivering the quoted amount was rejected; the purchase reverted atomically.
- Purchase UI checks and allow-listed Pages artifact build: passed.
- Read-only live BNB Chain smoke test: passed.
- Archive-backed BSC fork test: **skipped**, not passed. The workflow log confirms `RUN_BSC_FORK_TEST=false`, empty `BSC_RPC_URL`, and `1 pending` because `BSC_ARCHIVE_RPC_URL` is not configured.
- Dependency audit still reports 13 findings (10 low, 3 moderate); no `npm audit --force` migration was performed.

The latest successful CI run validates the isolated security-branch code and build. It does not constitute an independent audit, does not validate a historical-state fork simulation, and does not change the live website or deployed contracts.


## Dependency advisory triage — 25 December 2026

The locked dependency graph was re-inspected without modifying package files. Relevant entries are development-only (`dev: true`): `diff@7.0.0`, `glob@10.5.0`, `minimatch@9.0.9`, `elliptic@6.6.1`, and `mocha@11.8.2`.

- `diff`: the installed 7.x line is affected by GHSA-73rr-hh4g-fpgx. The current Mocha 11 dependency range is `diff ^7.0.0`, so a safe fix needs a compatible Mocha/toolchain update or a carefully scoped dependency change, followed by tests.
- `glob` and `minimatch`: the locked versions are in the affected ranges reported by npm audit. They are pulled through Mocha 11.8.2, whose lockfile dependency ranges are `glob ^10.4.5` and `minimatch ^9.0.5`. Do not globally override these packages to unrelated major versions without verifying Mocha/Hardhat compatibility. Mocha 12 is available, but its documented minimum Node version is `^20.19.0 || >=22.12.0` and it is a major upgrade; it must be tested as a separate toolchain migration, not applied as an automatic audit fix.
- `elliptic@6.6.1`: GHSA-848j-6mx2-7j84 / CVE-2025-14505 currently has no upstream patched npm version. The dependency is reached through the ethers v5 compatibility packages used by Hardhat 2. Do not downgrade it, force-install an unpatched fork, or jump Hardhat major versions solely to silence the audit. Track it as an unresolved upstream issue and assess actual use/exposure.

**Decision:** no `package.json` or `package-lock.json` edits were made in this triage. No `npm audit fix --force` was run. Next safe experiment should be an isolated Hardhat/Mocha compatibility branch or CI matrix, with the current passing baseline retained; only adopt a dependency change if the complete test suite and UI/build checks pass and the remaining advisory report is re-evaluated. This triage does not change the live site or deployed contracts.


## Elliptic dependency-path review — 25 December 2026

The lockfile dependency chain was verified directly. `elliptic@6.6.1` is reached through: `hardhat@2.30.0` → `@ethersproject/abi@5.8.0` → `@ethersproject/hash@5.8.0` → `@ethersproject/abstract-signer@5.8.0` → `@ethersproject/abstract-provider@5.8.0` → `@ethersproject/transactions@5.8.0` → `@ethersproject/signing-key@5.8.0` → `elliptic@6.6.1`. Each listed package is marked `dev: true` in the lockfile.

This establishes that the flagged package is in the repository's development/test toolchain, not a direct browser dependency of the published static website. It does **not** prove the vulnerable code path is never executed: Hardhat and its Ethers v5 compatibility dependencies can perform signing in local development/test tasks. The risk is therefore bounded to the development/CI environment based on the current dependency graph, not zero.

The GitHub-reviewed advisory GHSA-848j-6mx2-7j84 (CVE-2025-14505) lists all published `elliptic` versions through 6.6.1 as affected and lists no patched npm release. It describes a rare RFC 6979 ECDSA nonce-byte-length error; under specific conditions, exposure requires both a faulty signature and a correct signature for the same inputs. No evidence was found in this review that MIYA's deployed token or purchase contracts use this JavaScript package: deployed Solidity bytecode is separate from the Node.js development dependency tree.

**Disposition:** retain Hardhat 2 for now; do not attempt a version downgrade or an unpatched package override. Keep this as an open development-toolchain advisory, avoid using production wallet keys or valuable secrets in CI/local Hardhat tasks, and reassess when upstream publishes a fixed release or when a separately tested toolchain migration removes the dependency. No source or lockfile changes were made.


## Mocha / diff / glob / minimatch compatibility review — 25 December 2026

The current lockfile was rechecked. `mocha@11.8.2` is the common parent for `diff@7.0.0`, `glob@10.5.0`, and `minimatch@9.0.9`; `glob@10.5.0` also depends on `minimatch@^9.0.4`. All four packages are marked `dev: true`.

**`diff@7.0.0`:** GHSA-73rr-hh4g-fpgx / CVE-2026-24001 affects `diff >=6.0.0, <8.0.3`; the patched release is 8.0.3. Mocha 11's declared range is `diff ^7.0.0`, so a normal compatible update cannot reach the patched 8.x line. A root override to 8.0.3 would cross Mocha's declared major range and has not been compatibility-tested. Do not apply it blindly.

**`glob@10.5.0`:** the reviewed GHSA-3g3m-2fjr-6pw4 advisory lists the 9.x–12.0.0 range as affected without a fix on those old lines; its maintained fixes are in newer major lines (13.0.7 and 14.0.2). Mocha 11 declares `glob ^10.4.5`, so reaching a fixed line requires a major override or a Mocha/toolchain migration. Neither has been tested against MIYA's Hardhat configuration. Do not force it in this branch.

**`minimatch@9.0.9`:** the current 9.x line is included in GHSA-g3hv-75wg-m249; the advisory's fixed version is 11.0.1. A separate GHSA-c859-jr93-m5j4 affects versions through 11.0.7, so the safe floor for that second issue is 11.0.8. Mocha 11 and glob 10 both declare minimatch 9.x ranges. A root override to 11.0.8 would cross both declared ranges and could change package/API behavior; no compatibility test has been run. Do not apply it blindly.

**Decision:** no `package.json` or lockfile changes in this review. The three findings are development-toolchain findings, not evidence that the static production site itself loads these packages. They remain open and must not be described as fixed. The next safe remediation route is an isolated toolchain migration experiment with a clean Node 22 install, full compile/test/UI/Pages checks, and an audit comparison; keep the existing passing baseline untouched. Until a compatible route is demonstrated, retain the current locked versions and avoid using production secrets or valuable wallet keys in local/CI development tasks.


## Isolated Mocha 12 compatibility experiment — 25 December 2026

A separate draft PR was created for a disposable CI-only compatibility experiment: [PR #17](https://github.com/mtaskentt/MIYA/pull/17), branch `experiment/toolchain-mocha12-2026-12`. It is based on the security-review branch, not `main`, and remains draft. No production dependency files are changed by the experiment.

The first experiment run [#51761576033](https://github.com/mtaskentt/MIYA/actions/runs/51761576033) completed successfully using temporary runner-only overrides for `mocha@12.0.3`, `diff@9.0.0`, `glob@13.0.7`, and `minimatch@11.0.8` on Node.js 22. The observed dependency tree printed these exact top-level versions. Solidity compilation passed; local tests reported **26 passing, 1 pending**; purchase UI checks passed; the allow-listed Pages artifact built from 13 files; and the read-only live BNB Chain smoke test passed. The run is evidence of compatibility for this temporary package tree only, not a final dependency-lock remediation or independent audit.

**Audit caveat:** the first run used `--package-lock=false` for the temporary install, so `npm audit` read the unchanged baseline lockfile and still reported 13 vulnerabilities (10 low, 3 moderate). Its high-severity threshold passed, but this did not prove that the temporary candidate versions were advisory-free. The experiment workflow was then amended to regenerate a disposable lockfile and explicitly fail if `diff`, `glob`, or `minimatch` still appear in npm's vulnerability report. That amended audit step has not yet produced a new CI result. Do not mark these three findings resolved until that rerun passes and the exact candidate lockfile is reviewed.

The candidate versions remain experimental. No `package.json` or `package-lock.json` change has been committed to the security branch or main. PR #17 must remain draft and must not be merged; even a passing experiment is not permission to replace the production lockfile. The existing PR #16 also remains draft.


## Latest isolated toolchain experiment — 25 December 2026

**Experiment PR:** [#17](https://github.com/mtaskentt/MIYA/pull/17), draft only  
**Candidate commit:** `499e46e715a71e81375cfdc6c398ed0411f312d2`  
**Successful CI run:** [#51764712889](https://github.com/mtaskentt/MIYA/actions/runs/51764712889)

The disposable Node.js 22 dependency tree resolved:
- `mocha@12.0.3`
- `diff@9.0.0`
- `glob@14.0.8`
- `minimatch@11.0.10`

The regenerated temporary lockfile audit reported no advisories for `diff`, `glob`, or `minimatch`. The remaining report contains **9 low-severity findings**, with the reported vulnerable path through Hardhat 2 / Ethers v5 compatibility packages to `elliptic`. The high/critical audit threshold passed; this is not a zero-vulnerability result.

Validation on this disposable tree:
- Solidity compilation passed (9 Solidity files).
- Local tests: **26 passing, 1 pending**. The pending test is the archive-backed deployed-contract fork test, which did not execute because no archive RPC is configured.
- Purchase UI checks passed.
- Allow-listed Pages artifact built from 13 files.
- Read-only live BNB Chain smoke test passed at block 141,386,346. It confirmed chain ID 56, total supply 100B MIYA, totalSold 19,800 MIYA, remaining sale inventory 59,999,980,200 MIYA, rewards reserve 15B, treasury balance 74,999,980,200 MIYA and allowance 59,999,980,200 MIYA.

This is compatibility evidence for a temporary CI-only dependency tree. It does not change the committed production lockfile, authorize merging PR #17, or establish an independent audit. Keep PR #17 draft.

## Wallet connection origin inventory for CSP planning — 25 December 2026

The security-branch `early-access.html` was inspected to map the currently visible browser-side origins. This is an inventory only; **no Content-Security-Policy header or meta policy has been added**.

- SDK module import: `https://esm.sh/@metamask/connect-evm@2.1.1` (`script-src` / module loading). Its transitive module imports must be enumerated before a restrictive policy can be safely deployed.
- MetaMask Connect relay: official guidance previously identified `wss://mm-sdk-relay.api.cx.metamask.io` for `connect-src`; confirm against the exact SDK version and runtime network trace before enforcement.
- BNB Chain RPC configured in the SDK: `https://bsc-dataseed.binance.org/`. The browser also uses the injected wallet provider for chain and contract requests; the exact RPC origins used by the wallet are wallet-controlled and cannot be assumed from the page source alone.
- Dapp icon: same-site `https://mtaskentt.github.io/MIYA/favicon.svg`.
- ethers.js browser bundle: same-origin local file `vendor/ethers-6.18.0.umd.min.js`; no ethers CDN import remains in the inspected page.
- Transaction explorer: `https://bscscan.com` is used as a user-clicked transaction link, not as a script source.
- One third-party image host **was identified** in the current purchase-page source: the MetaMask fox icon is loaded from `https://commons.wikimedia.org/wiki/Special:Redirect/file/MetaMask_Fox.svg` (line 116 of `early-access.html`). Add `https://commons.wikimedia.org` to the CSP image-origin inventory or, preferably, review the icon's license and move an appropriately licensed copy into the repository. The MIYA mascot and other inspected local assets are served from the site origin. No external font provider was identified.

**CSP next step:** capture a successful desktop-extension and MetaMask-mobile connection in browser network logs, enumerate every transitive `esm.sh` module and relay/RPC endpoint, then build and test a report-only policy first. Do not add a guessed restrictive CSP or self-host the MetaMask SDK until its package-specific license and redistribution terms are clarified in writing.

## Remaining governance and release blockers

The active main-branch ruleset was re-read from GitHub on 25 December 2026. It requires pull requests, blocks deletion and force-pushes, requires `compile-and-test` and `live-bsc-smoke`, and requires review-thread resolution. No bypass actors are configured. It has zero required approving reviews, so a separate human approval is not enforced by the ruleset. Do not require `bsc-fork-integration` until an archive-backed fork test actually executes.

The MetaMask Connect EVM license/use conditions remain unresolved. A written license inquiry was sent by the MIYA team to legal@consensys.com on 25 December 2026 after the previously identified metamask.license@consensys.net address was reported as unavailable. A reply has not yet been received. The exact published npm tarball still needs independent comparison with the package-scoped repository LICENSE. Obtain written clarification from ConsenSys or legal review before making commercial-use assumptions, redistributing the SDK or self-hosting it. The independent smart-contract and dApp audit remains outstanding.


## Latest PR validation — 25 December 2026 (run #51770258215)

**Commit:** `de6b7588a483fe93db646b10cfb089422d2b7a1c`  
**Run:** [#51770258215](https://github.com/mtaskentt/MIYA/actions/runs/51770258215)

- `compile-and-test`: passed.
- Solidity compilation: passed.
- Local contract tests: **26 passing, 1 pending**.
- Purchase UI checks and JavaScript syntax: passed.
- Allow-listed Pages artifact build: passed.
- `npm audit --audit-level=high`: passed; full audit still reports **13 findings (10 low, 3 moderate)**.
- Read-only live BNB Chain smoke test: passed.
- Archive-backed BSC fork job: job conclusion is success, but the test itself was **skipped**. Logs show `RUN_BSC_FORK_TEST=false`, empty `BSC_RPC_URL`, and **1 pending**. This is not a fork-test pass.
- GitHub Actions emitted Node.js 20 deprecation warnings for pinned checkout/setup-node/upload-artifact actions. These warnings are maintenance follow-up, not failed checks; review action releases and pin updated full SHAs in a separately tested change.

The PR head remains open and draft. GitHub currently reports `mergeable: true`, but this does not close the documented license/CDN, CSP runtime-validation, archive-fork, dependency-advisory, or independent-audit findings. No merge or production deployment was performed.

## Latest verification — 25 December 2026, 10:28 UTC

- Current security-branch commit: `4b39debe4e47d32b3898d4c3d262f6de09e2864a`.
- Current PR #16 state: open, draft, not merged; GitHub reports `mergeable: true`.
- Latest CI run: [#51770463326](https://github.com/mtaskentt/MIYA/actions/runs/51770463326) — `compile-and-test` and `live-bsc-smoke` succeeded.
- Solidity compilation succeeded; local tests reported **26 passing, 1 pending**. UI checks and the allow-listed Pages artifact build completed.
- Full npm audit still reports **13 findings (10 low, 3 moderate)**; the high-severity audit gate passes. Do not use `npm audit fix --force` as a blanket remediation.
- The `bsc-fork-integration` job conclusion is success, but its archive-backed test did **not** execute: logs show `RUN_BSC_FORK_TEST=false`, empty `BSC_RPC_URL`, and **1 pending**. This is not a fork-test pass.
- The source-level Wikimedia MetaMask icon finding is documented in the CSP inventory and addendum. Its redirect destination, reuse license and actual browser request still require verification.
- No code change, CSP enforcement, merge, live deployment or on-chain transaction was performed as part of this verification.

## Latest verification — 25 December 2026, 10:29 UTC (PR head cac97fac)

- PR #16 head: `cac97fac9e4e9d3bec85a5ce1d05b6210c635539`; PR remains open and draft, not merged. GitHub reports `mergeable: true`.
- Latest workflow run: [#51770679435](https://github.com/mtaskentt/MIYA/actions/runs/51770679435) — `compile-and-test` and `live-bsc-smoke` succeeded; experimental toolchain workflow was skipped as expected.
- Compile succeeded; local suite: **26 passing, 1 pending**; UI checks and Pages artifact build completed.
- Full dependency audit: **13 findings (10 low, 3 moderate)**. The configured high-severity gate passed; moderate findings remain, including the reported jsdiff advisory. No blanket forced dependency upgrade was performed.
- Live BSC read-only smoke test succeeded. Fork job conclusion is success, but logs explicitly show `RUN_BSC_FORK_TEST=false`, empty RPC variables, **0 passing / 1 pending**; archive-backed fork integration did not run.
- Wikimedia Commons file page for `MetaMask_Fox.svg` identifies MetaMask as author/source and displays the Expat/MIT license. This is evidence about that specific 2018 artwork's copyright license, not a trademark permission or endorsement.
- MetaMask now publishes official brand assets at https://metamask.com/assets. The page identifies its logos as official assets, but the page content reviewed does not itself establish detailed trademark permissions. Prefer the current official asset pack over the older Wikimedia hotlink only after checking the accompanying brand terms and preserving attribution/license evidence where required.
- The current source still needs runtime redirect/request verification. No source code, CSP, live website or deployed contract was changed in this step.


## Latest CI verification — 25 December 2026, run #51772285503

**Validated PR head:** `7ea32d957969a19ba2031bbb13f257ae0e74e383`  
**Run:** https://github.com/mtaskentt/MIYA/actions/runs/51772285503

- `compile-and-test`: passed; Solidity compilation, UI security/syntax checks and allow-listed Pages build completed.
- Local contract tests: **26 passing, 1 pending**.
- `live-bsc-smoke`: passed; read-only live BNB Chain verification completed.
- `bsc-fork-integration`: job conclusion is success, but the archive-backed test was **skipped**. Logs explicitly show `RUN_BSC_FORK_TEST=false`, empty `BSC_RPC_URL`, and **0 passing / 1 pending** because `BSC_ARCHIVE_RPC_URL` is not configured. Do not count this as a fork-test pass.
- Full npm audit: **13 findings (10 low, 3 moderate)**; the configured high-severity gate passes. Deprecated dependency notices for `lodash.isequal` and `glob@10.5.0` remain visible.
- GitHub Actions action references were migrated to newer pinned full SHAs in the current branch. No Node.js 20 deprecation warning was found in the three fetched job logs for this run; this observation is limited to those logs.

No merge, deployment, wallet signature, token transfer, allowance change or on-chain write was performed. The MetaMask Connect EVM license/use clarification, archive-backed fork test, remaining dependency advisories, runtime CSP/origin verification and independent security audit remain open.


## Founder-approved purchase-page presentation decision — 25 December 2026

The founder has explicitly directed that the public purchase page must not display a separate risk-disclosure panel or require a risk-acknowledgement checkbox before purchase. PR #16 was updated accordingly: the risk panel and checkbox were removed, and the Buy button's frontend enablement logic no longer depends on an acknowledgement state. The Buy button still starts disabled and is enabled only after the existing wallet/network, contract configuration, treasury inventory/allowance, quote and buyer USDT balance checks pass. The exact-amount USDT approval and on-chain purchase flow remain unchanged.

This is a product/UI decision, not a finding that the underlying risks have disappeared. The independent audit remains outstanding, DEX liquidity status must not be represented inaccurately, and the MetaMask Connect EVM license/use clarification remains unresolved and deferred as a tracked follow-up. The founder has approved proceeding with the release plan while those separate review items continue; this note does not claim legal clearance or an independent audit.
