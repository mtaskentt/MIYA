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

The Hardhat configuration includes a Mainnet RPC connection and an explicit chain ID of 56. It contains no signer account, private key, deployment script, or deploy command. Any future transaction tool must independently read the live chain ID and refuse to proceed unless it equals 56. A network name alone is not sufficient.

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

The review branch now pins Solidity 0.8.24, optimizer enabled with 200 runs, OpenZeppelin Contracts 5.6.1, Hardhat 2.22.5 and ethers 6.13.4. The package manifest and npm lockfile both specify OpenZeppelin 5.6.1; the lockfile refresh workflow completed successfully. The new dependency set has NOT yet been confirmed by a clean npm ci, compile, and full test run: the GitHub Actions compile/test run is currently marked action_required and has not executed its job. The earlier 12-test success (run 50544621340) applies to the previous dependency baseline and must not be treated as validation of 5.6.1. Hardhat 2 lifecycle/support must also be reviewed before production. Do not merge or treat this dependency upgrade as production-validated until the new clean install, compile, and full test run succeed.

## 4. Sale allocation and buyer cap — design assessment

The planned general project wallet allocation is 75B MIYA, with this intended internal budget:
- 10B: rewards, advertising and campaigns.
- 15B: early sale / presale.
- 50B: gradual public sale / market allocation.

**Important implementation gap:** the current token contract only transfers the full 75B project allocation to one project wallet. It does not create separate on-chain buckets, run a sale, collect payments, or enforce a buyer limit.

The proposed 15B early-sale allocation and maximum 1B MIYA per buyer require a separate presale contract or an independently reviewed sale mechanism. The sale contract should enforce a cumulative per-wallet token cap (not merely a per-transaction cap), sale start/end conditions, a hard supply cap, payment asset and price rules, pause/emergency behavior, refund handling if applicable, and transparent event records. A per-wallet cap cannot prevent one person from using multiple wallets (Sybil behavior); it is not proof of one-human-one-limit.

Planning arithmetic only, not an approved offer:
- At the previously discussed target of $0.00001 per MIYA, a full 15B sale would gross $150,000 before fees, refunds, taxes, or other costs.
- A 1B buyer cap corresponds to $10,000 at that same indicative price.
- Price, payment asset, eligibility, sale dates, minimum raise, refunds, and all sale terms remain unfinalized. Do not collect payments or advertise a guaranteed return.

The 50B public allocation should not be opened automatically by this token contract. Its release schedule and liquidity handling require a separate written plan and explicit approval.

## 5. Security and verification gates

The existing automated suite passed 12 local Hardhat tests in GitHub Actions run 50544621340 against the previous dependency baseline. Validation against OpenZeppelin 5.6.1 is pending because the current compile/test workflow run is action_required and its job has not started. Any future successful run is useful regression evidence only; it is not an independent audit, formal verification, fuzzing, or proof of production safety.

Before any Mainnet deployment:
1. Review and update the pinned OpenZeppelin dependency and lockfile; assess the Hardhat toolchain lifecycle.
2. Run a clean locked install, compile, all unit tests, and additional edge-case/property tests.
3. Obtain an independent smart-contract security review. Record reviewer, scope, commit hash, findings, remediation, and retest status.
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
| Independent security review | Pending |

A deployment report can only fill these fields after an explicitly approved transaction. Never invent an address, transaction hash, or fee estimate.

## 7. Explicit exclusions

This preparation does not authorize:
- Mainnet deployment or any other blockchain transaction;
- real-token distribution;
- presale, public sale, payment collection, or wallet connection;
- liquidity creation or swap trading.

The owner must review the final technical report and separately approve any Mainnet deployment. Sale launch and liquidity each require their own explicit approval.
