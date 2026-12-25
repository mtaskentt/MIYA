# MIYA Security Addendum — MetaMask Connect EVM package license evidence

**Date:** 25 December 2026  
**Reviewed package:** `@metamask/connect-evm@2.1.1`  
**MIYA integration:** `early-access.html` imports the package from `https://esm.sh/@metamask/connect-evm@2.1.1`.

## Evidence checked

1. The official MetaMask Connect monorepo package manifest at `packages/connect-evm/package.json` reports version `2.1.1` and declares `"license": "SEE LICENSE IN LICENSE"`.
2. The package-scoped `packages/connect-evm/LICENSE` file identifies ConsenSys Software Inc. as rights holder and grants a limited license for defined Non-Commercial Use. It also prohibits confusing trademark use and directs other use cases to ConsenSys.
3. The npm page for version 2.1.1 displays “MIT” in its README/license presentation while its package sidebar metadata says `SEE LICENSE IN LICENSE`. These two displays are inconsistent and must not be treated as proof of an unrestricted MIT license.

## MIYA risk and disposition

MIYA's page facilitates direct token purchases. Whether this use qualifies under the package's Non-Commercial Use definition is not established by this technical review. The package is loaded at runtime from esm.sh; MIYA has not bundled or self-hosted it in this review branch.

A written inquiry was sent to ConsenSys at `legal@consensys.com` on 25 December 2026 after the previously identified `metamask.license@consensys.net` address was reported unavailable. No written response is available in the review record as of this addendum.

**Open finding:** obtain written clarification from ConsenSys or legal review before assuming commercial-use permission, redistributing the package, or self-hosting it. Independently download and compare the exact npm 2.1.1 tarball's LICENSE and package metadata against the repository copy before closing the package-integrity/license discrepancy.

## References

- Official package manifest: https://github.com/MetaMask/connect-monorepo/blob/main/packages/connect-evm/package.json
- Official package-scoped license: https://github.com/MetaMask/connect-monorepo/blob/main/packages/connect-evm/LICENSE
- npm package page: https://www.npmjs.com/package/@metamask/connect-evm
- MIYA integration source: https://github.com/mtaskentt/MIYA/blob/security/hardening-review-2026-12/early-access.html

This addendum is documentation only. It does not change application code, package files, the live website, deployed contracts, wallet balances, allowances, or deployment state. It is not legal advice or an independent security audit.
