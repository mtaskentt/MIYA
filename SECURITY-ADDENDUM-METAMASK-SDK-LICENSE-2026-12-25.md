# MIYA Security Addendum — MetaMask Connect EVM package license evidence

**Date:** 25 December 2026  
**Reviewed package:** `@metamask/connect-evm@2.1.1`  
**MIYA integration:** `early-access.html` imports the package from `https://esm.sh/@metamask/connect-evm@2.1.1`.

## Evidence checked

1. The official MetaMask Connect monorepo package manifest at the version tag `@metamask/connect-evm@2.1.1`, path `packages/connect-evm/package.json`, reports version `2.1.1` and declares `"license": "SEE LICENSE IN LICENSE"`.
2. The matching package-scoped `packages/connect-evm/LICENSE` at that same version tag identifies ConsenSys Software Inc. as rights holder and grants a limited license for defined Non-Commercial Use. The text includes a condition that the number of monthly active users of the Resulting Program across all versions and platforms globally must not exceed 10,000, as well as notice and non-commercial-use restrictions. It also prohibits confusing trademark use and directs other use cases to ConsenSys.
3. The npm page for version 2.1.1 displays “MIT” in its README/license presentation while its package sidebar metadata says `SEE LICENSE IN LICENSE`. These two displays are inconsistent and must not be treated as proof of an unrestricted MIT license.
4. The official version-tagged manifest and LICENSE were both fetched and compared at the same tag. The exact npm registry tarball bytes have not yet been downloaded and independently hashed/compared; therefore archive-level identity remains unverified.

## MIYA risk and disposition

MIYA's page facilitates direct token purchases. Whether this use qualifies under the package's Non-Commercial Use definition is not established by this technical review. The package is loaded at runtime from esm.sh; MIYA has not bundled or self-hosted it in this review branch.

A written inquiry was sent to ConsenSys at `legal@consensys.com` on 25 December 2026 after the previously identified `metamask.license@consensys.net` address was reported unavailable. No written response is available in the review record as of this addendum.

**Open finding:** obtain written clarification from ConsenSys or legal review before assuming commercial-use permission, redistributing the package, or self-hosting it. Separately, verify the exact npm 2.1.1 tarball's LICENSE and package metadata against the matching repository tag before closing the archive-integrity discrepancy.

## References

- Official version-tagged package manifest: https://github.com/MetaMask/connect-monorepo/blob/%40metamask/connect-evm%402.1.1/packages/connect-evm/package.json
- Official version-tagged package-scoped license: https://github.com/MetaMask/connect-monorepo/blob/%40metamask/connect-evm%402.1.1/packages/connect-evm/LICENSE
- npm package page: https://www.npmjs.com/package/@metamask/connect-evm
- MIYA integration source: https://github.com/mtaskentt/MIYA/blob/security/hardening-review-2026-12/early-access.html

This addendum is documentation only. It does not change application code, package files, the live website, deployed contracts, wallet balances, allowances, or deployment state. It is not legal advice or an independent security audit.
