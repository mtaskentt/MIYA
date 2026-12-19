# MIYA — Final Mainnet Preparation Checklist

This checklist reflects the reviewed code commit `8a89704ea389ee6e30b34bb22f19554149d75844` plus the documented Trust Wallet WalletConnect procedure. Passing CI does not authorize deployment or sale.

## A. Specification
- [x] MIYA name and symbol are present in the contract source.
- [x] BNB Smart Chain Mainnet target is configured with chain ID 56.
- [x] Decimals set to 8 in the contract source.
- [x] Fixed initial supply of 100B MIYA in the contract source.
- [x] Constructor allocations: 25B founder / 75B project.
- [x] Project sub-allocations documented as 10B rewards/campaigns, 15B possible early sale, 50B possible public allocation.
- [x] Two public wallet addresses recorded after founder confirmed they belong to them; final on-device address confirmation remains required before deployment.

## B. Source, CI and deployment safeguards
- [x] OpenZeppelin ERC20 dependency pinned in the project.
- [x] Mainnet deployment script requires the exact local founder approval flag.
- [x] Deployment script requires BNB Chain Mainnet chain ID 56.
- [x] Deployment script rejects zero or identical allocation addresses.
- [x] Deployment signer must equal either the founder or project allocation wallet.
- [x] Deployment script includes gas estimation and post-deployment supply/allocation checks.
- [x] GitHub Actions run 50553121206 passed dependency installation, script/chain checks, approval-gate refusal test, read-only Mainnet RPC, compilation and local test step.
- [x] Documentation-only CI run 50554214599 passed after the report/checklist updates.
- [x] Testnet deployment intentionally skipped by founder decision; this removes an end-to-end rehearsal and increases residual risk.
- [ ] Complete documented joint internal review of all source/configuration/deployment files and resolve findings. This is not an independent third-party audit.
- [x] Record founder-supplied public wallet addresses and verbal confirmation; final on-device comparison remains required.
- [ ] Document key custody/recovery without exposing secrets.
- [x] Documented a wallet-native route using official Remix WalletConnect and Trust Wallet; see TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md.
- [ ] Test connection-only pairing on the founder's actual phone without signing/broadcasting. If a QR code requires another screen, stop and arrange a trusted second display.
- [ ] Final review of the actual Remix compilation settings and bytecode/source correspondence before any deployment decision.
- [ ] Run final local read-only Mainnet preflight immediately before any separately approved deployment.

## C. Sale and operations — not ready
- [ ] Design and review sale/payment mechanism.
- [ ] Finalize price, dates, accepted asset/network, eligibility and buyer cap.
- [ ] Finalize cancellation/refund terms and user disclosures.
- [ ] Complete relevant legal, tax, privacy and consumer-protection review.
- [ ] Document treasury custody and proceeds-use policy.
- [ ] Separately review and approve any liquidity or swap plan.

## D. Separate founder approvals
- [ ] Founder reviews the final technical report and source commit.
- [ ] Separate explicit written approval for Mainnet deployment.
- [ ] Separate explicit written approval for token transfers/distribution.
- [ ] Separate explicit written approval for presale/public sale and payment collection.
- [ ] Separate explicit written approval for liquidity creation or swap trading.

**Current result: NO-GO for deployment.** CI passed, but final on-device address confirmation, wallet-native signing method, complete documented internal review, final local preflight and separate explicit deployment approval remain outstanding. No private key or recovery phrase should be requested or shared.
