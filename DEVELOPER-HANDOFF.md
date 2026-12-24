# MIYA — Developer Handoff & Current Project Status

**Document type:** Developer handoff / technical status and controlled next steps  
**Project status:** Token contract deployed on BNB Smart Chain; BscScan source-code verification completed. Independent security audit remains outstanding.  
**Network:** BNB Smart Chain (BSC)  
**Token standard:** BEP-20  
**Token:** MIYA (MIYA)  
**Contract:** `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`  
**Approval boundary:** This document does not authorize any new deployment, token transfer, sale, payment collection, liquidity addition, DEX integration or trading launch.

## 1. What exists today

- The MIYA BEP-20 token contract is deployed on BNB Smart Chain.
- Contract source code is verified on BscScan as an exact match.
- Contract address: `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`.
- Token name / symbol: MIYA / MIYA.
- Total supply: 100,000,000,000 MIYA.
- Decimals: 8.
- The verified contract ABI has no post-deployment mint function.
- The official project website is https://mtaskentt.github.io/MIYA/.
- BscScan contract page: https://bscscan.com/address/0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC
- BscScan source page: https://bscscan.com/address/0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC#code

Important distinction: BscScan source verification confirms that published source matches the deployed contract under the stated compiler/build settings. It is not an independent security audit. Do not describe MIYA as independently audited unless a separate audit has been completed and published.

## 2. Approved token parameters and allocation plan

| Parameter | Current position |
|---|---|
| Name / symbol | MIYA / MIYA |
| Network | BNB Smart Chain |
| Standard | BEP-20 |
| Total supply | 100,000,000,000 MIYA (fixed) |
| Decimals | 8 |
| Post-deployment minting | No mint function in the verified contract ABI |
| Main allocation structure | Founder 25B; general project allocation 75B |
| Wallet model | Two main wallets; no multisig |

The 75B general project allocation has the following planned uses:

- 10B: rewards, promotion and campaigns.
- 15B: early-sale allocation.
- 50B: gradual public-sale / market allocation according to demand.

These are sub-allocations within the 75B general project allocation. They are not additional supply or three extra wallets. This table records the approved allocation plan; verify current on-chain wallet balances and allocation getter values directly before asserting exact live balances.

## 3. Current sale and liquidity status

- No early sale / presale is currently open.
- No public sale is currently open.
- No active swap-trading launch is announced.
- No payment collection should be activated without a separate approved implementation and written authorization.
- Do not promise a token price, return, liquidity level, exchange listing or price increase.

The project's stated sequencing is to prepare and review the early-sale process first. Public swap trading and liquidity actions must not be started before the founder's separate written approval.

## 4. Current technical review priorities

1. Independently read and record the live `TOTAL_SUPPLY`, `decimals`, allocation getter values and `balanceOf` values for the relevant wallets.
2. Reconfirm the deployed bytecode/source match and compiler settings from BscScan.
3. Arrange an independent security audit. Source verification is not an audit.
4. Review wallet custody, key backup and recovery procedures without requesting or handling seed phrases or private keys.
5. Keep all sale, payment, liquidity and DEX work disabled until its own written scope and approval are provided.

## 5. Strict security and custody requirements

- Never request or accept a seed phrase, private key, wallet password or one-time code.
- The founder signs any wallet transaction personally on their own device.
- Never store secrets in source code, repository files, browser code, email or build logs.
- Verify wallet addresses independently before any transaction.
- Do not change the agreed two-wallet / no-multisig model without explicit written approval.
- Do not add hidden tax, blacklist, confiscation, arbitrary balance editing, anti-sell or undisclosed transfer restrictions.
- Do not claim an independent audit has been completed unless there is a verifiable audit report.

## 6. Work requiring separate written approval

The following are not currently authorized merely by this handoff:

- Early-sale / presale contract or sale page.
- Public-sale contract or sale page.
- Payment gateway or payment collection.
- DEX integration, liquidity pool creation or liquidity addition.
- Swap/trading launch.
- Staking, automated rewards distribution or airdrop execution.
- Any additional token transfer or distribution.
- Any new contract deployment or contract interaction that moves funds or tokens.
- Game, NFT, marketplace or other additional smart contracts.

Each item requires a separate written scope, risk review, cost estimate where relevant, and explicit approval before implementation or activation.

## 7. Website and BscScan information

The website should accurately state that the token contract is deployed and source-verified, while clearly stating that sales and swap trading are not open. Do not describe the token network or fixed supply as merely planned.

BscScan token-information update request has already been submitted. Do not submit a duplicate request for the same token. Wait for BscScan's response and provide any additional evidence only if requested.

The official project website may retain its existing official social links. Do not remove or change social links unless the project owner explicitly requests it.

## 8. Developer deliverables for any separately approved work

Before work begins:
- written technical proposal and exact scope;
- explanation of all contract interactions and privileged functions;
- itemized cost, timeline and exclusions;
- security implications and rollback / recovery plan.

After approved work:
- complete source code and repository commit;
- reproducible build instructions and pinned dependencies;
- automated test results and static-analysis output;
- transaction references for any explicitly approved on-chain action;
- updated technical documentation;
- known limitations and unresolved risks.

**This handoff is a status and scope document. It is not an independent audit, legal opinion, sale offer or authorization for additional blockchain activity.**
