# MIYA — MetaMask Mainnet Connection Procedure (Connection-Only)

**Purpose:** Check whether the official Remix interface can connect to the founder's MetaMask account and correctly report BNB Smart Chain Mainnet (chain ID 56). This procedure does not authorize deployment.

## Current public constructor addresses

- Founder allocation: `0x73bd0b58020fa9ae0cd01057e7b8125621fe691d`
- General project allocation: `0x0e3336559279168e6942bc44783cd137f64b5f9b`

Confirm these directly in MetaMask before any future deployment. Do not rely only on this copied document.

## Safety rules

- Use only the official Remix URL: https://remix.ethereum.org/
- Use only the official MetaMask app and its built-in browser, if available and supported.
- Never share or export a recovery phrase or private key. Never enter it into Remix, a website, chat, GitHub, or a file.
- Do not approve a transaction, signature request, token approval, or deployment during this connection-only check.
- If the app does not offer a clear MetaMask/injected-provider connection, stop. Do not improvise a WalletConnect route or install remote-access software.

## Connection-only check

1. Open MetaMask and confirm the selected account is the intended account. Check the public address on the account screen.
2. In MetaMask's built-in browser, if available, enter the official Remix URL above. Check the domain carefully.
3. In Remix, open **Deploy & Run Transactions**.
4. Look for the browser-injected wallet/provider option (often labelled **Injected Provider - MetaMask**). Select it only if Remix presents it through the official interface.
5. MetaMask should display a site-connection request. Verify the requesting site is the official Remix domain and connect only the intended public account. A site connection is not permission to sign a transaction.
6. Back in Remix, inspect the environment/network details. Proceed only if Remix explicitly reports BNB Smart Chain Mainnet and chain ID **56**.
7. Record which public account address Remix displays and compare it character-by-character with the relevant address above.
8. Stop without pressing **Deploy**, without signing anything, and without sending BNB. Disconnect the site when finished if no further review is taking place.

## Stop conditions

Stop immediately if:
- Remix reports chain ID 1, Ethereum Mainnet, an unknown network, or anything other than 56;
- Remix displays a different account address;
- MetaMask shows an unexpected signature or transaction request;
- the provider option is missing, ambiguous, or fails to connect;
- the site domain is not exactly the official Remix domain.

Do not try to fix a mismatch by approving a transaction. A network label inside MetaMask alone does not prove Remix is connected to chain ID 56.

## Not a deployment procedure

The repository's Hardhat deployment script uses a locally configured private-key signer and is not a MetaMask mobile signing flow. Do not export MetaMask keys to make that script work. A verified connection is only one readiness check; exact Remix source/compiler/bytecode comparison, a live read-only gas estimate, final address checks, the founder's full report review, and a separate explicit written deployment approval are still required.

No contract has been deployed. No contract address or transaction hash exists. This document does not authorize any blockchain transaction, token distribution, sale, payment collection, liquidity creation, or swap trading.
