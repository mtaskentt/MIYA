# MIYA Security Addendum — MetaMask Connect package-scoped license evidence

**Date:** 25 December 2026  
**Package reviewed:** `@metamask/connect-evm`  
**Version declared in repository package metadata:** `2.1.1`

## New evidence found

The current official MetaMask repository directory `packages/connect-evm/` contains its own package-scoped `LICENSE` file. This is distinct from the repository-root `LICENCE` file previously noted.

The package's own `package.json` declares:
- `"name": "@metamask/connect-evm"`
- `"version": "2.1.1"`
- `"license": "SEE LICENSE IN LICENSE"`

The package-scoped `LICENSE` text is a ConsenSys limited-use license. It grants a non-exclusive, non-transferable, non-sublicensable license for defined Non-Commercial Use, requires prominent notice in resulting distributed programs, and defines one Non-Commercial Use category as global monthly active users not exceeding 10,000. It directs other use cases to `metamask.license@consensys.net`.

This is stronger and more package-specific evidence than the previously inspected repository-root license alone. It means the package source directory currently associated with version 2.1.1 does not declare a simple MIT license in its own package metadata.

## What remains unverified

The exact contents of the published npm tarball `@metamask/connect-evm@2.1.1` have still not been independently extracted and compared with the repository package directory. The npm page renders “MIT” in its README/license display while its package sidebar and package metadata identify `SEE LICENSE IN LICENSE`. The discrepancy therefore remains documented; do not treat the README display as overriding the package's `license` field or its package-scoped LICENSE file.

The license clause's application to MIYA's specific token-sale business model must be confirmed by ConsenSys or qualified legal counsel. The 10,000 monthly-active-user clause must not be treated as automatic permission for a commercial token sale.

## Required action

Keep `@metamask/connect-evm@2.1.1` pinned. Do not bundle, self-host, redistribute or make a definitive commercial-use assumption until ConsenSys provides written clarification for the exact published package version and MIYA's intended use.

## Sources

- Package-scoped license: https://github.com/MetaMask/connect-monorepo/blob/main/packages/connect-evm/LICENSE
- Package metadata: https://github.com/MetaMask/connect-monorepo/blob/main/packages/connect-evm/package.json
- npm package page: https://www.npmjs.com/package/@metamask/connect-evm
- ConsenSys license contact named in the license: metamask.license@consensys.net

No MIYA application code, deployed contract, wallet balance, allowance or live website was changed. This addendum is not legal advice or an independent security audit.
