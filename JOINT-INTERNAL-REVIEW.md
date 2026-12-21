# MIYA — Joint Internal Technical Review

**Date:** 20 December 2026  
**Repository:** https://github.com/mtaskentt/MIYA  
**Review branch:** `mainnet-only-prep/no-testnet`  
**Reviewed contract:** `contracts/MIYA.sol`  
**Reviewed deployment/configuration files:** `hardhat.config.js`, `package.json`, `scripts/check-mainnet.js`, `scripts/deploy-mainnet.js`, `test/MIYA.test.js`  
**Review type:** Founder + ChatGPT internal review. **Not** an independent third-party audit or security certification.

## 1. Scope and evidence

The current branch source and the files listed above were inspected. The repository records GitHub Actions run [50553121206](https://github.com/mtaskentt/MIYA/actions/runs/50553121206) as passing locked dependency installation, script and chain-ID checks, refusal without the explicit deployment approval flag, read-only BNB Smart Chain Mainnet RPC checks, Solidity compilation and the 16-test local suite.

The CI run is not a wallet-signing test, a Testnet deployment, a Mainnet deployment, or proof that a transaction can be safely submitted from the founder's phone.

## 2. Contract findings

- The source inherits OpenZeppelin ERC20 and sets name/symbol to MIYA/MIYA.
- Decimals are fixed at 8.
- The constructor mints 25,000,000,000 MIYA to the supplied founder address and 75,000,000,000 MIYA to the supplied project address.
- The two allocations total exactly 100,000,000,000 MIYA.
- The constructor rejects zero addresses and identical allocation addresses.
- The source contains no post-deployment public mint function, owner role, pause, blacklist, transfer tax, confiscation or arbitrary balance-editing function.
- Standard ERC-20 transfer and allowance behavior is inherited from OpenZeppelin.

**Finding:** The reviewed token source is small and has no obvious custom privileged control path in the inspected code. This is a source-level internal finding, not a guarantee that no vulnerability exists.

## 3. Configuration and deployment findings

- Solidity is pinned to 0.8.24 with optimizer enabled and 200 runs.
- OpenZeppelin Contracts is pinned to 5.6.1.
- Hardhat is pinned to 2.22.5.
- The read-only Mainnet check requires network name `bscMainnet` and chain ID 56.
- The Hardhat deploy script has fail-closed approval, network, address, signer, balance, gas-estimate and post-deployment allocation checks.
- **Important limitation:** the Hardhat deploy script requires `BSC_MAINNET_PRIVATE_KEY` in a local environment variable. It is not a Trust Wallet WalletConnect mobile-signing flow. The founder must never export or disclose a Trust Wallet recovery phrase or private key.
- The repository documents a separate Remix WalletConnect procedure, but the exact Remix compilation output has not yet been compared against the repository's compiled artifact/bytecode.

## 4. Wallet connection test — observed result

On 20 December 2026, the founder connected the Trust Wallet founder account to Remix through WalletConnect. The address displayed by Remix matched the founder address supplied for the 25B allocation:

`0x06cad0baEb6F844c6f1faFAfa23e3dBa2Cf68045`

However, Remix displayed `Main (1)` and `0.000 ETH`. This indicates the active WalletConnect session was still reporting Ethereum Mainnet (chain ID 1), not BNB Smart Chain Mainnet (chain ID 56). The founder later selected BNB Chain in Trust Wallet, but the existing Remix session was not shown to refresh to chain ID 56.

**Result:** Wallet pairing and founder-account address matching succeeded. BNB Smart Chain chain-ID verification did not succeed. No transaction was signed or broadcast and no BNB was spent.

Remix's documented network-switch procedure is to disconnect WalletConnect, change the network in the mobile wallet, then reconnect. See [Remix mobile wallet documentation](https://github.com/remix-project-org/remix-ide/blob/master/docs/run.md) and [Remix WalletConnect network-switch note](https://medium.com/remix-ide/remix-ide-now-has-a-plugin-for-walletconnect-cd6c5f9d70f5).

## 5. Open items before any deployment decision

1. Disconnect the current WalletConnect session, ensure Trust Wallet is set to BNB Smart Chain Mainnet, reconnect, and verify chain ID 56 in Remix. The network label must show BNB/BNB Smart Chain, not ETH/Main (1).
2. Compare the founder and project destination addresses character-by-character on the signing device immediately before any deployment.
3. Compile the exact reviewed source in Remix with Solidity 0.8.24, optimizer enabled, 200 runs and the pinned OpenZeppelin 5.6.1 import; compare the compiler metadata/bytecode with the reproducible repository build before deployment.
4. Perform the final read-only Mainnet RPC preflight and obtain a current gas estimate from the exact deployment transaction.
5. Founder must review the exact source, constructor arguments, chain ID, deployer address and gas estimate and give a separate explicit written approval before deployment.

Testnet deployment was intentionally skipped at the founder's direction. This leaves no end-to-end rehearsal and increases operational risk.

## 6. Separate launch readiness

The token contract preparation is not the same as sale readiness. Sale price, dates, payment asset/route, eligibility, buyer cap, refunds/cancellations, proceeds policy and applicable legal/tax/privacy review remain unsettled. No presale, public sale, payment collection, token distribution, liquidity pool or swap trading is active. Each later on-chain or financial action requires its own explicit approval.

## 7. Final internal conclusion

**Contract source and local CI: preliminary internal review completed with no obvious custom privileged-control issue found.**  
**Wallet connection: paired and founder address matched; BNB Mainnet chain ID not yet verified.**  
**Deployment: NO-GO.** Do not deploy until every open item above is resolved and the founder separately approves the exact transaction.

No contract address or deployment transaction hash exists. This review must not be described as an independent audit or as a guarantee of security.
