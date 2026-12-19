# MIYA — BNB Smart Chain Testnet Preparation

**Status:** Configuration plan only; no deployment or transaction has been performed.
**Target test network:** BNB Smart Chain Testnet (Chapel)
**Mainnet status:** Not configured and not authorized by this document.

## 1. Verified network parameters

Use the BNB Chain documentation as the source of truth and re-check it immediately before use:

| Setting | BSC Testnet |
|---|---|
| Network name | BNB Smart Chain Testnet |
| Chain ID | 97 |
| Native test currency | tBNB |
| RPC endpoint | https://data-seed-prebsc-1-s1.bnbchain.org:8545 |
| Explorer | https://testnet.bscscan.com |
| Faucet | https://www.bnbchain.org/en/testnet-faucet |

Official references:
- Wallet configuration: https://docs.bnbchain.org/bnb-smart-chain/developers/wallet-configuration/
- JSON-RPC endpoints: https://docs.bnbchain.org/bnb-smart-chain/developers/json_rpc/json-rpc-endpoint/
- Developer quick guide: https://docs.bnbchain.org/bnb-smart-chain/developers/quick-guide/

The public RPC may be rate-limited or temporarily unavailable. If it fails, select another endpoint only from the official BNB Chain RPC documentation. Never silently switch to mainnet.

## 2. Scope of this preparation

The existing repository is configured for local Hardhat compile/test only. A BSC Testnet-only network entry and guarded deployment script have now been added on the review branch. They have not yet been executed. The existing Hardhat 2 toolchain remains in place while a separate Hardhat 3 migration is evaluated. Any testnet configuration must:
- hard-code the expected testnet chain ID as 97 and verify the connected chain before sending a transaction;
- use a testnet RPC URL supplied through an environment variable, not a secret embedded in source;
- obtain a deployer key only from a local environment variable or a secure wallet signer;
- never store, print, commit or transmit private keys, seed phrases, passwords or OTPs;
- refuse to run if the selected network is not BSC Testnet;
- contain no mainnet deployment target, mainnet RPC, mainnet chain ID or mainnet deploy command;
- avoid automatic deployment in CI.

A public RPC URL is not a wallet secret. A private key is. The founder should never send private key material to ChatGPT, a developer, GitHub, a website or a support account. The deployment script reads the key only from the local `DEPLOYER_PRIVATE_KEY` environment variable; it does not print or store it.

## 3. Test plan after configuration

Before any testnet deployment is considered:
1. Review dependency maintenance and decide whether to migrate from the pinned Hardhat 2 toolchain and OpenZeppelin 5.0.2. Do not combine a major toolchain migration with unrelated contract changes.
2. Re-run `npm ci`, compile and the complete automated test suite on a clean environment.
3. Add tests for deployment-chain guardrails and constructor address validation.
4. Review deployment script source and verify that it cannot target chain ID 56.
5. Have the founder review the testnet-only deployment plan and addresses.
6. Obtain explicit approval for a testnet deployment transaction before any transaction is signed.

If approved and completed, record the testnet transaction hash, deployed contract address, chain ID, deployer address (public address only), constructor wallet addresses, compiler settings, source verification result and post-deployment checks. Testnet tokens have no intended monetary value.

## 4. Explicit exclusions

This preparation does not authorize:
- a BSC Testnet deployment or any other blockchain transaction;
- a BSC Mainnet deployment;
- distribution of real MIYA tokens;
- presale, public sale, payment collection or wallet connection;
- liquidity creation or swap trading.

Mainnet remains outside this workstream. A successful testnet deployment would not establish an audit, guarantee security, or authorize a mainnet launch.

## 5. Current baseline

- Token source: `contracts/MIYA.sol`\n- Testnet configuration: `hardhat.config.js` (network name `bscTestnet`, chain ID 97 only).\n- Guarded deployment script: `scripts/deploy-testnet.js` (checks network name, live chain ID and public allocation addresses).\n- Testnet deployment command: `npm run deploy:testnet` (do not run until separate explicit testnet approval).
- Planned token: MIYA / MIYA, 100,000,000,000 total supply, 8 decimals.
- Planned initial split: 25B founder wallet and 75B general project wallet.
- Local automated test suite: 12 tests passed in GitHub Actions run 50544621340.
- No contract address exists; no deployment has occurred.
- Independent security review remains pending.
