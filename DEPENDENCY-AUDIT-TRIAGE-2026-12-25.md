# Dependency Audit Triage — 2026-12-25

## Scope and evidence

Reviewed the `package.json`, lockfile and the completed CI `npm audit` output on `security/hardening-review-2026-12`.

The current package manifest has one runtime dependency (`@openzeppelin/contracts@5.0.2`). The listed vulnerable packages below are marked `dev: true` in `package-lock.json`; they enter the development/test toolchain through Hardhat and its test dependencies. This reduces direct browser/runtime exposure, but does not make the findings irrelevant: CI, developer machines and release tooling still install and execute these packages.

## Findings recorded by CI

| Package | Locked version | Audit finding | Dependency scope |
|---|---:|---|---|
| diff | 7.0.0 | GHSA-73rr-hh4g-fpgx (DoS in patch parsing/application) | dev |
| mocha | 11.8.2 | Pulls vulnerable diff, glob and minimatch versions | dev |
| elliptic | 6.6.1 | GHSA-848j-6mx2-7j84 (risky cryptographic primitive implementation) | dev |
| @ethersproject/signing-key | 5.8.0 | Pulls elliptic through legacy ethers v5 packages | dev |
| glob | 10.5.0 | GHSA-3g3m-2fjr-6pw4 (AbortSignal cancellation bypass) | dev |
| minimatch | 9.0.9 | GHSA-g3hv-75wg-m249 and GHSA-c859-jr93-m5j4 | dev |
| hardhat | 2.30.0 | Dependency path includes legacy ethers v5 packages | dev |

CI reported 13 findings total: 10 low and 3 moderate. The high-severity gate passed, but that is not equivalent to a clean audit.

## Safe remediation decision

- Do not run `npm audit fix --force`: CI reports that this would require a breaking Hardhat 3.25.0 upgrade for the elliptic chain.
- A non-forced `npm audit fix` may update compatible transitive versions (including diff/glob/minimatch), but must be tested in an isolated dependency-remediation branch.
- Do not use arbitrary overrides for cryptographic libraries or legacy ethers internals without compatibility tests.
- Before accepting a dependency change, run the full compile, local contract tests, UI checks, live-BSC checks and (when an archive RPC secret is configured) the fork integration test.
- Confirm the lockfile diff and audit report after each controlled update. Keep the production branch and deployed contracts untouched until review and explicit approval.

## Status

This is a documentation-only triage. No dependency versions, lockfile, application code, live website, wallet, allowance or deployed contract were changed. The dependency findings remain open; no remediation is claimed.
