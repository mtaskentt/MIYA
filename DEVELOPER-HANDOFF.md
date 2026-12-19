# MIYA — Developer Handoff & Scope of Work

**Document type:** Developer brief / request for technical proposal  
**Project status:** Pre-development; planning only  
**Target chain:** BNB Smart Chain  
**Target token standard:** BEP-20 compatible ERC-20 implementation  
**Approval boundary:** This brief does not authorize coding against mainnet, deployment, token transfers, sale, payment collection, liquidity or trading.

## 1. What exists today

The repository currently contains project pages and planning documents. It does **not** contain a token smart-contract implementation.

There is currently:
- no deployed MIYA contract;
- no contract address;
- no finalized wallet addresses for the planned allocations;
- no approved sale contract or payment flow;
- no completed independent security audit.

A developer must not describe the token as launched, audited, verified or available to buy.

## 2. Project intent

The intended token plan is:

| Parameter | Current position |
|---|---|
| Name | MIYA (planned) |
| Symbol | MIYA (planned) |
| Network | BNB Smart Chain (planned) |
| Standard | BEP-20 compatible |
| Total supply | 100,000,000,000 MIYA (planned) |
| Decimals | 18 proposed; not finalized |
| Further minting | Not intended after initial creation |
| Wallet model | Two wallets planned; addresses not yet supplied |

Planned initial allocation:
- Founder wallet: 25,000,000,000 MIYA.
- General project wallet: 75,000,000,000 MIYA.

The 75B general project allocation has proposed internal uses:
- 10B rewards, promotion and campaigns;
- 15B possible early sale;
- 50B possible public sale / market allocation.

These three figures are sub-allocations within the single 75B general project wallet. They are not three more wallets and must not be added on top of the 100B total.

The decimals value, wallet addresses and sale terms are unresolved. Do not silently choose final values for them.

## 3. Requested development scope — token contract only

The developer should first provide a written technical proposal and fixed-scope estimate. The initial contract scope, if separately approved, should be limited to:

1. A conventional, standards-compliant BEP-20 token.
2. One-time initial issuance with exactly the approved total supply.
3. Initial allocation to the two founder-approved wallet addresses, once supplied and independently verified.
4. No post-deployment mint function.
5. No hidden tax, blacklist, confiscation, arbitrary balance editing, anti-sell mechanism, hidden owner allocation or undisclosed transfer restriction.
6. No proxy or upgrade mechanism unless the founder explicitly approves a separately explained design.
7. No privileged pause, freeze or emergency transfer function unless specifically proposed, disclosed and approved before implementation.
8. Minimal or no continuing administrator privileges. The developer must explain any unavoidable role and why it exists.
9. Standard transfer, balance, allowance and transferFrom behavior.
10. Clear, reproducible build and deployment instructions, with pinned compiler and dependency versions.

Prefer a small, easy-to-review contract over a complex custom token. Use a reputable, maintained standard implementation and state the exact library version. Do not add features merely because they are common in meme-token templates.

## 4. Explicit exclusions from this assignment

Unless a separate written scope and approval are provided, do not build or activate:
- presale / early-sale contract;
- public-sale contract;
- payment gateway or payment collection;
- wallet-connect website functionality;
- liquidity pool or DEX integration;
- swap/trading launch;
- staking, rewards distributor or airdrop automation;
- bridge, cross-chain functionality or custom blockchain;
- game, NFT or marketplace smart contracts;
- token listing submissions or exchange arrangements.

The website must remain informational and must not collect wallet credentials, seed phrases or private keys.

## 5. Required developer deliverables

Before implementation:
- written architecture proposal;
- explanation of contract behavior and every privileged function;
- exact library, compiler and build-tool versions;
- explanation of how the two initial allocations will be assigned;
- estimate of development, testnet and independent-review costs;
- clear list of what is excluded and what could create additional costs.

After implementation on a local environment / test framework:
- complete human-readable source code;
- source repository commit and file list;
- reproducible build instructions;
- automated test suite and readable test results;
- static-analysis output and compiler warnings;
- dependency list and pinned versions;
- gas estimate for deployment and ordinary transfers;
- list of all functions, events, state variables and permissions;
- testnet deployment instructions and transaction references only after separate testnet approval;
- known limitations and unresolved risks.

Before any mainnet deployment consideration:
- independent security review by a party not responsible for writing the contract;
- evidence that review findings have been fixed or explicitly accepted;
- independently checked final wallet addresses and allocation arithmetic;
- source-verification procedure and post-deployment verification checklist;
- final technical/launch report for founder review.

A developer's own statement that the code is secure is not an independent audit.

## 6. Minimum acceptance criteria

The implementation is not accepted until all applicable checks pass:

### Supply and allocation
- Exact total supply equals 100,000,000,000 MIYA after final decimals are approved.
- Initial balances match exactly 25B and 75B at the two approved addresses.
- The internal 10B + 15B + 50B breakdown is documented as accounting/planning within the 75B wallet; it does not create additional tokens.
- No further minting path exists in the code or deployed behavior.

### Standard token behavior
- Transfers update balances correctly.
- Transfers above available balance fail safely.
- Allowance and transferFrom behavior follows the chosen standard.
- Expected Transfer and Approval events are emitted.
- Boundary values, repeated transfers and allowance changes are tested.
- No unexpected fee, blacklist, freeze, confiscation or transfer restriction is present.

### Build and review
- Compiler and dependency versions are pinned.
- No unexplained compiler warnings remain.
- Build can be reproduced from documented instructions.
- Deployed bytecode, if deployment is later approved, can be matched to reviewed source and settings.
- Independent review is completed and material findings are resolved before mainnet consideration.

## 7. Security and custody expectations

- The developer must never request the founder's seed phrase, private key, wallet password or one-time code.
- The founder signs any transaction from their own wallet/device.
- Do not ask the founder to paste secret recovery material into chat, email, website or repository.
- Wallet addresses must be verified through an independent confirmation step before being embedded in deployment parameters.
- Do not store secrets in source code, repository files, browser code or build logs.
- Do not deploy from a developer-controlled wallet and transfer ownership later unless that exact custody path is separately reviewed and approved.
- Do not use a third-party deployment service that requires handing over wallet secrets.

The current plan uses two wallets and no multisig. The developer must explain the custody risks without unilaterally changing the agreed wallet model.

## 8. Work sequence and approval gates

1. **Proposal only:** developer submits architecture, risks, cost estimate and exclusions. No wallet secrets or funds are needed.
2. **Implementation approval:** founder approves the written scope and budget before paid development begins.
3. **Local implementation:** code and tests are produced; no mainnet activity.
4. **Testnet stage:** requires separate approval before any testnet transaction or test-token distribution.
5. **Independent review:** reviewer checks source, tests, build and permissions; findings are resolved.
6. **Founder review:** final technical and launch report is provided in writing.
7. **Mainnet deployment:** requires a separate, explicit written approval for this specific deployment.
8. **Token distribution, sale/payment collection, liquidity and trading:** each is a separate decision and requires its own separate review and explicit written approval.

Approval of one stage does not authorize the next stage.

## 9. Developer response format

Please provide a response containing:
1. Your proposed minimal contract architecture.
2. Any privileged functions or dependencies and why they are needed.
3. Your proposed testing approach.
4. Deliverables you will provide.
5. Estimated timeline and itemized cost.
6. Work you will not perform under the quoted scope.
7. Whether you can support an independent reviewer with reproducible source and build materials.

Do not promise price performance, exchange listings, wallet logo visibility or guaranteed security.

## 10. Current instruction

At this stage, the desired output is a technical proposal and estimate only. Do not deploy, request funds, request wallet credentials, publish a contract address, open a sale or initiate any blockchain transaction.

**This brief is not a contract, audit, legal opinion, sale offer or authorization to launch.**
