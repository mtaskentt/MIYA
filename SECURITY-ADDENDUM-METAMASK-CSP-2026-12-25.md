# MIYA Security Addendum — MetaMask Connect CSP confirmation

**Date:** 25 December 2026  
**Applies to:** `security/hardening-review-2026-12` review only  
**Scope:** Official MetaMask Connect Content Security Policy guidance for the currently reviewed `@metamask/connect-evm@2.1.1` integration.

## Confirmed official requirements

The official MetaMask Connect troubleshooting documentation states that the following CSP sources are required for current Connect package versions, including EVM integrations:

- `connect-src wss://mm-sdk-relay.api.cx.metamask.io` — permits the MetaMask relay WebSocket used for remote connections.
- `img-src data:` — permits the embedded MetaMask fox SVG used by the install/QR modal.

The documentation says a restrictive policy omitting these sources can break remote connections, the install modal, or QR rendering. This confirms the required relay and data-image sources; it does not provide a complete MIYA CSP policy.

## MIYA-specific status and safe next steps

- The purchase page currently imports the pinned SDK from `https://esm.sh/@metamask/connect-evm@2.1.1`.
- The page's configured BNB Chain RPC is `https://bsc-dataseed.binance.org/`.
- The SDK's transitive module origins and any wallet-controlled RPC origins still need to be observed in successful desktop-extension and mobile connection sessions.
- No CSP header or meta policy has been added.
- Do not copy a generic CSP into production. First enumerate actual script, connect, image, style, font and frame origins; then test a report-only policy against desktop extension and MetaMask mobile flows before enforcing it.
- Do not bundle or self-host the SDK until the license applicable to the exact published npm tarball has been confirmed in writing. The npm listing for version 2.1.1 displays MIT in its readme/license section and also shows `SEE LICENSE IN LICENSE` in package metadata. This remains a discrepancy, not a legal conclusion.

## Evidence

Official MetaMask Connect troubleshooting documentation: https://github.com/MetaMask/metamask-docs/blob/main/metamask-connect/troubleshooting/index.md

NPM package page for `@metamask/connect-evm@2.1.1`: https://www.npmjs.com/package/@metamask/connect-evm

This addendum does not modify application code, deployed contracts, wallet balances, allowances, or the live website. It is not an independent security audit.


## Additional MIYA image-origin finding

A subsequent source inspection of `early-access.html` found that the MetaMask fox button icon is loaded from Wikimedia's redirect endpoint:

`https://commons.wikimedia.org/wiki/Special:Redirect/file/MetaMask_Fox.svg`

This origin was missing from the initial page-origin inventory. Include `https://commons.wikimedia.org` in the image-origin review, verify the specific asset's reuse/license terms, and preferably serve a properly licensed local copy to reduce third-party runtime dependency. This is a source-level observation; actual browser requests and redirect destinations still need runtime confirmation. No CSP policy or application code was changed.

## Wikimedia artwork license and current official asset source — 25 December 2026

The Wikimedia Commons description page for [MetaMask Fox.svg](https://commons.wikimedia.org/wiki/File:MetaMask_Fox.svg) identifies MetaMask as the author and links the work to the MetaMask brand-resources repository. The page displays the Expat/MIT license and a 2018 copyright notice. This supports the copyright-license status of that specific artwork; it does not grant trademark rights, imply MetaMask endorsement, or establish that this older design is the preferred current logo.

MetaMask's current official brand-assets page is https://metamask.com/assets and presents the official logos and symbol. The current source page should be preferred as the starting point for any replacement asset, but detailed trademark/brand-use conditions still need to be checked before adopting the artwork. Do not infer commercial endorsement or permission solely from an image's MIT copyright license.

The MIYA page currently hotlinks the older Wikimedia file through a redirect endpoint. Before changing it, confirm the final media URL and browser request in a real runtime session, choose an approved current asset, and retain any required license/attribution notice. No source-code or CSP change was made during this review.

Evidence: Wikimedia file page https://commons.wikimedia.org/wiki/File:MetaMask_Fox.svg ; official MetaMask assets https://metamask.com/assets .
