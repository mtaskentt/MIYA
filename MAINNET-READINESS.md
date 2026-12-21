# MIYA — BNB Smart Chain Mainnet Readiness

**Status:** Mainnet preparation only. No blockchain transaction has been sent.
**Target:** BNB Smart Chain (BSC) Mainnet.
**Deployment status:** NOT deployed. No contract address or transaction hash exists.
**Approval boundary:** This document does not authorize deployment, token distribution, presale, public sale, payment collection, liquidity creation, or swap trading.

## 1. Network identity and connection

The official BNB Chain wallet configuration identifies these Mainnet values:

| Setting | Value |
|---|---|
| Network | BNB Smart Chain Mainnet |
| Chain ID | 56 (hex 0x38) |
| Native gas currency | BNB |
| Official public RPC | https://bsc-dataseed.bnbchain.org |
| Explorer | https://bscscan.com |

Official references:
- https://docs.bnbchain.org/bnb-smart-chain/developers/wallet-configuration/
- https://docs.bnbchain.org/bnb-smart-chain/developers/json_rpc/json-rpc-endpoint/

The Hardhat configuration includes separate BSC Testnet (chain ID 97) and Mainnet (chain ID 56) RPC definitions. The testnet-only deployment script checks both the selected Hardhat network name and the live RPC chain ID and refuses any chain other than 97. It reads its testnet signer key only from the local BSC_TESTNET_PRIVATE_KEY environment variable; that secret must never be committed or sent in chat. The Mainnet network has no signer account, private key, or deployment script/command. Any future Mainnet transaction tooling must independently check live chain ID 56 and require separate written approval.

The public RPC is suitable for basic connection checks, not a guaranteed production service. Before any eventual deployment, confirm the RPC's live chain ID and compare it with a second trusted endpoint. Never silently switch networks.

## 2. Wallet signing and key handling

- The founder and project allocation addresses are not yet entered; both must be public BSC addresses, distinct, verified by the owner, and checked character-by-character before deployment.
- Do not send a seed phrase, private key, wallet password, or OTP to ChatGPT, GitHub, a developer, or any website.
- Prefer signing from the owner's own wallet interface or a hardware wallet. The owner must review the network, contract creation data, constructor addresses, and estimated fee on the wallet screen before signing.
- A public RPC URL and public wallet address are not private keys.
- No key is stored in this repository or GitHub Actions. No signing credentials are configured in CI.

## 3. Token contract baseline

Planned token specification:
- Name: MIYA
- Symbol: MIYA
- Standard: BEP-20 / ERC-20 compatible
- Fixed total supply: 100,000,000,000 MIYA
- Decimals: 8
- Initial constructor allocation: 25,000,000,000 MIYA to the founder wallet and 75,000,000,000 MIYA to the general project wallet.
- No post-deployment mint function is intended.

Current source: `contracts/MIYA.sol`.

The review branch currently pins Solidity 0.8.24, optimizer enabled with 200 runs, OpenZeppelin Contracts 5.6.1, Hardhat 2.22.5 and ethers 6.13.4. GitHub Actions run 50550208821 completed successfully: clean locked dependency installation, testnet-script syntax checks, contract compilation and all 16 local tests passed. OpenZeppelin Contracts 5.7.0 is now the latest stable release; this branch has not yet been upgraded from 5.6.1, so dependency upgrade and full retest are required before Mainnet. Hardhat 3 is stable and production-ready; Hardhat 2 will reach end of life no later than 1 June 2027. Migration to Hardhat 3 is also a production-readiness gate. These are maintenance gates, not evidence of a known vulnerability in MIYA's source.

## 4. Sale allocation and buyer cap — design assessment

The planned general project wallet allocation is 75B MIYA, with this intended internal budget:
- 10B: rewards, advertising and campaigns.
- 15B: early sale / presale.
- 50B: gradual public sale / market allocation.

**Important implementation gap:** the current token contract only transfers the full 75B project allocation to one project wallet. It does not create separate on-chain buckets, run a sale, collect payments, or enforce a buyer limit.

The proposed 15B early-sale allocation and maximum 1B MIYA per buyer require a separate presale contract or a separately reviewed sale mechanism. The sale contract should enforce a cumulative per-wallet token cap (not merely a per-transaction cap), sale start/end conditions, a hard supply cap, payment asset and price rules, pause/emergency behavior, refund handling if applicable, and transparent event records. A per-wallet cap cannot prevent one person from using multiple wallets (Sybil behavior); it is not proof of one-human-one-limit.

Planning arithmetic only, not an approved offer:
- At the previously discussed target of $0.00001 per MIYA, a full 15B sale would gross $150,000 before fees, refunds, taxes, or other costs.
- A 1B buyer cap corresponds to $10,000 at that same indicative price.
- Price, payment asset, eligibility, sale dates, minimum raise, refunds, and all sale terms remain unfinalized. Do not collect payments or advertise a guaranteed return.

The 50B public allocation should not be opened automatically by this token contract. Its release schedule and liquidity handling require a separate written plan and explicit approval.

## 5. Security and verification gates

GitHub Actions run 50549870247 successfully completed a clean locked install, compilation, and all 16 local Hardhat tests against OpenZeppelin 5.6.1. This is useful regression evidence only; it is not an independent audit, formal verification, fuzzing, or proof of production safety.

Before any Mainnet deployment:
1. Upgrade OpenZeppelin Contracts to the latest stable audited release (currently 5.7.0), regenerate the lockfile and rerun the full suite.
2. Migrate the build and deployment workflow to supported Hardhat 3, then rerun compilation, tests and deployment-script checks.
2. Run a clean locked install, compile, all unit tests, and additional edge-case/property tests.
3. Complete the documented joint internal code review with the founder. Record scope, commit hash, findings, remediation and retest status. This is not independent third-party assurance.
4. Confirm the exact source commit, compiler version, optimizer settings, bytecode, and constructor arguments.
5. Verify both public allocation addresses and ensure they are different and controlled by the intended owner.
6. Estimate deployment gas using the final bytecode and a live Mainnet RPC immediately before signing. Record gas limit, gas price, and estimated BNB cost; no fixed fee is promised here.
7. Verify the deployed source on BscScan and perform post-deployment checks for name, symbol, decimals, total supply, and both balances.

## 6. Deployment record — intentionally empty

| Field | Status |
|---|---|
| Contract address | Not deployed |
| Deployment transaction | None |
| Deployer public address | Not supplied |
| Founder allocation address | Not supplied |
| Project allocation address | Not supplied |
| Live gas estimate / BNB cost | Not calculated |
| BscScan source verification | Not applicable |
| Testnet configuration | Added; testnet deployment and on-chain verification pending |
| Hardhat 3 migration | Pending before production |
| Joint internal security review | In progress; not an independent audit |

A deployment report can only fill these fields after an explicitly approved transaction. Never invent an address, transaction hash, or fee estimate.

## 7. Explicit exclusions

This preparation does not authorize:
- Mainnet deployment or any other blockchain transaction;
- real-token distribution;
- presale, public sale, payment collection, or wallet connection;
- liquidity creation or swap trading.

The owner must review the final technical report and separately approve any Mainnet deployment. Sale launch and liquidity each require their own explicit approval.
