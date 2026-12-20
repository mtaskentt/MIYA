# MIYA — Final Mainnet Preparation Checklist

This checklist reflects the reviewed code commit `8a89704ea389ee6e30b34bb22f19554149d75844`, the documented WalletConnect procedure and the founder's phone pairing test. Passing CI or connecting a wallet does not authorize deployment or sale. See [JOINT-INTERNAL-REVIEW.md](JOINT-INTERNAL-REVIEW.md).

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
- [x] Latest revalidation run 50558307673 also passed locked install, Mainnet script checks, fail-closed approval check, live read-only Mainnet RPC, compilation and all 16 local tests.
- [x] Documentation-only CI run 50554214599 passed after the report/checklist updates.
- [x] Testnet deployment intentionally skipped by founder decision; this removes an end-to-end rehearsal and increases residual risk.
- [x] Complete and document the joint internal source/configuration/deployment/test review in JOINT-INTERNAL-REVIEW.md. This is not an independent third-party audit.
- [x] Record founder-supplied public wallet addresses and verbal confirmation; final on-device comparison remains required.
- [ ] Document key custody/recovery without exposing secrets.
- [x] Documented a wallet-native route using official Remix WalletConnect and Trust Wallet; see TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md.
- [x] Trust Wallet connected to Remix and founder address matched; no transaction signed or broadcast.
- [ ] Disconnect WalletConnect, switch Trust Wallet to BNB Smart Chain Mainnet, reconnect, and verify Remix reports chain ID 56. The completed session reported Main (1)/ETH, so BNB network verification failed.
- [ ] Compile exact reviewed source in Remix with Solidity 0.8.24, optimizer enabled/200 runs and OpenZeppelin 5.6.1; compare build/bytecode before deployment.
- [ ] Run final read-only Mainnet preflight and obtain exact deployment gas estimate immediately before any separately approved deployment.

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

**Current result: NO-GO for deployment.** CI passed and the joint internal review is documented. Wallet pairing and founder-address matching succeeded, but BNB Mainnet chain ID 56 is not yet verified; Remix build/bytecode comparison, final gas estimate, final address re-check and separate explicit deployment approval remain outstanding. No private key or recovery phrase should be requested or shared.
