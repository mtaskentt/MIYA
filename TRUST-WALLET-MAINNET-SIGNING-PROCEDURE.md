# MIYA — Trust Wallet Mainnet Signing Procedure (Preparation Only)

**Status:** Prepared for review; no transaction is authorized by this document.
**Target:** BNB Smart Chain Mainnet (chain ID 56).
**Official Remix URL:** https://app.remix.live
**Wallet:** Trust Wallet through WalletConnect v2.

## 1. Purpose and security boundary

The current Hardhat deployment script (scripts/deploy-mainnet.js) reads BSC_MAINNET_PRIVATE_KEY from a local environment variable. It is **not** a Trust Wallet mobile signing flow. The founder must not export, copy, paste, upload, or disclose a Trust Wallet private key or recovery phrase to use that script.

The proposed mobile-wallet route is the official Remix IDE's **WalletConnect** environment. Remix documents support for mobile wallets including Trust Wallet; Trust Wallet documents WalletConnect v2 support. The private key remains inside Trust Wallet and each transaction requires approval in the wallet.

This is a documented route, not a security certification or authorization to deploy. A phone connection-only test has since succeeded and the founder address matched; however, the session reported Ethereum Mainnet (chain ID 1), not BNB Smart Chain (chain ID 56).

## 2. Fixed contract inputs to verify

- Contract: MIYA
- Solidity pragma: 0.8.24
- Token name / symbol: MIYA / MIYA
- Decimals: 8
- Fixed total supply: 100,000,000,000 MIYA
- Founder allocation: 25,000,000,000 MIYA
- Project allocation: 75,000,000,000 MIYA
- Network: BNB Smart Chain Mainnet, chain ID 56
- OpenZeppelin dependency: 5.6.1
- Optimizer: enabled, 200 runs

Constructor arguments (compare character-by-character with the receive addresses shown inside Trust Wallet immediately before any deployment):

1. Founder: 0x06cad0baEb6F844c6f1faFAfa23e3dBa2Cf68045
2. General project: 0x6996cCDAa02e0C5f5Ff89022A5B76D9918f2ABf5

The founder's earlier confirmation is a user statement, not cryptographic proof. Do not proceed if either address differs.

## 3. Prepare and compile in Remix — no wallet transaction

1. Open only https://app.remix.live. Check the address bar carefully; do not use look-alike sites or links sent by strangers.
2. Create a new Solidity file named MIYA.sol.
3. Copy the reviewed source from the official repository branch: https://github.com/mtaskentt/MIYA/blob/mainnet-only-prep/no-testnet/contracts/MIYA.sol
4. In the Remix copy only, pin the OpenZeppelin import to the exact package release: import {ERC20} from "@openzeppelin/contracts@5.6.1/token/ERC20/ERC20.sol";. This is the Remix npm-import form. Do not change the contract logic, constructor, allocations, or decimals.
5. In Solidity Compiler, select 0.8.24, enable optimization, set runs to 200, and leave other compiler settings at their defaults unless a documented comparison proves they match the repository build.
6. Compile MIYA.sol. Resolve any warning or error before continuing. Compare the source and settings with the repository; do not deploy a modified or substituted contract.

Compiling in Remix is an off-chain preparation step and does not spend BNB.

## 4. Connect Trust Wallet without signing a transaction

1. In Remix, open **Deploy & Run Transactions** and select **WalletConnect** as the environment.
2. Pair using the Trust Wallet app's WalletConnect scanner or the mobile deep-link option offered by the official Remix interface.
3. Confirm the session request is for the genuine Remix site. In Trust Wallet, confirm the selected account is one of the two approved addresses and the selected network is BNB Smart Chain Mainnet (chain ID 56).
4. A connection request is not a deployment. Do not approve any transaction request during this preparation stage.
5. If Remix only displays a QR code and the same phone cannot scan it, stop. Use a second trusted screen/device to display the QR code, or resolve a supported mobile deep-link route first. Do not install remote-access apps or give anyone control of the phone.

### Network mismatch recovery

If Remix displays `Main (1)`, `ETH`, or any chain ID other than 56:

1. Do not compile-and-deploy or press Deploy.
2. Disconnect the current WalletConnect session from Remix and/or Trust Wallet.
3. In Trust Wallet, select **BNB Smart Chain Mainnet** (not Ethereum and not BNB Beacon Chain).
4. Reconnect Remix through WalletConnect after the network has been changed.
5. Confirm Remix now reports BNB Smart Chain / BNB and chain ID 56. If it still reports chain ID 1 or ETH, stop; do not try to force a transaction.

Remix's published guidance for a network change is to disconnect WalletConnect, switch the network in the mobile wallet, then reconnect. See [Remix mobile wallet documentation](https://github.com/remix-project-org/remix-ide/blob/master/docs/run.md) and [Remix WalletConnect network-switch note](https://medium.com/remix-ide/remix-ide-now-has-a-walletconnect-plugin-cd6c5f9d70f5).

After a connection-only check, disconnect the WalletConnect session if deployment is not being performed.

## 5. Deployment is a separate, later action

Only after the founder has reviewed the final source, exact constructor addresses, chain, compiler settings, and displayed gas estimate—and has separately approved Mainnet deployment—may the deployment transaction be considered.

Before any final confirmation, the Trust Wallet transaction screen must show:
- BNB Smart Chain Mainnet;
- the correct connected deployer account (founder or project wallet);
- a contract-creation transaction initiated from the official Remix session;
- the expected network fee in BNB;
- no unexpected token approval, token transfer, or unrelated contract interaction.

If any item is unclear, reject/cancel and stop. Never approve a transaction merely because a website says it is required.

After a separately approved deployment, verify the transaction hash, contract address, chain ID, token name/symbol/decimals, total supply, and both initial balances using read-only checks and the official BNB Chain explorer. Source verification must use the exact deployed source and compiler settings.

## 6. Explicitly out of scope

This procedure does not authorize or implement:
- Mainnet deployment;
- token transfers or distributions;
- presale, public sale, or payment collection;
- liquidity creation or swap trading;
- any transfer of BNB to another person or service.

No contract address exists at this preparation stage. No private key, recovery phrase, password, or one-time code is needed or should be shared.