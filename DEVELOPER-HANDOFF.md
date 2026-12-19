# MIYA — Developer Handoff & Scope of Work

**Document type:** Developer brief / request for technical proposal  
**Project status:** Pre-development; planning only  
**Target chain:** BNB Smart Chain  
**Target token standard:** BEP-20 compatible ERC-20 implementation  
**Approval boundary:** This brief does not authorize coding against mainnet, deployment, token transfers, sale, payment collection, liquidity or trading.

## 1. What exists today

The repository contains project pages, planning documents and a preliminary token source draft at `contracts/MIYA.sol`. The draft compiled successfully in GitHub Actions. A twelve-case local test suite covers token identity/decimals, exact supply and allocations, transfers, approvals, transferFrom, insufficient balance, insufficient allowance, supply invariance, zero-value transfer, constructor address validation, infinite-allowance behavior, and absence of a mint function. The expanded twelve-case suite passed in GitHub Actions run 50544621340; independent audit and deployment approval remain outstanding. Independent audit and deployment approval remain outstanding.

There is currently:
- no deployed MIYA contract;
- no contract address;
- no finalized wallet addresses for the planned allocations;
- no approved sale contract or payment flow;
- no completed independent security audit.

A developer must not describe the token as launched, audited, verified or available to buy.

## 2. Project intent

| Parameter | Current position |
|---|---|
| Name / symbol | MIYA / MIYA (planned) |
| Network | BNB Smart Chain (planned) |
| Standard | BEP-20 compatible |
| Total supply | 100,000,000,000 MIYA (planned) |
| Decimals | 8; founder-approved and implemented in the draft source |
| Further minting | None intended after initial creation |
| Wallet model | Two wallets planned; addresses not yet supplied |

Planned initial allocation:
- Founder wallet: 25,000,000,000 MIYA.
- General project wallet: 75,000,000,000 MIYA.

The 75B general project allocation has proposed internal uses: 10B rewards/promotion/campaigns, 15B possible early sale, and 50B possible public sale/market allocation. These are sub-allocations within the single 75B project wallet, not extra wallets or additional supply.

The 8-decimal setting has been confirmed by the founder. Wallet addresses and sale terms remain unresolved. A developer must not silently choose any other parameter.

## 3. Requested development scope — token contract only

The developer should first provide a written technical proposal and itemized estimate. If separately approved, the initial contract scope should be limited to:

1. A conventional, standards-compliant BEP-20 token.
2. One-time initial issuance with exactly the approved total supply.
3. Initial allocation to the two founder-approved wallet addresses, once supplied and independently verified.
4. No post-deployment mint function.
5. No hidden tax, blacklist, confiscation, arbitrary balance editing, anti-sell mechanism, hidden owner allocation or undisclosed transfer restriction.
6. No proxy or upgrade mechanism unless the founder explicitly approves a separately explained design.
7. No privileged pause, freeze or emergency transfer function unless proposed, disclosed and approved before implementation.
8. Minimal or no continuing administrator privileges. Explain any role that is proposed and why it is necessary.
9. Standard transfer, balance, allowance and transferFrom behavior.
10. Reproducible build and deployment instructions, with pinned compiler and dependency versions.

Prefer a small, easy-to-review contract over a complex custom token. Use a reputable, maintained standard implementation and state the exact library version. Do not add features merely because they are common in meme-token templates.

## 4. Explicit exclusions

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

### Before implementation
- written architecture proposal;
- explanation of contract behavior and every privileged function;
- exact library, compiler and build-tool versions;
- explanation of how the two initial allocations will be assigned;
- estimate of development, testnet and independent-review costs;
- clear list of exclusions and possible additional costs.

### After implementation in a local development/test environment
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

### Before any mainnet deployment consideration
- independent security review by a party not responsible for writing the contract;
- evidence that review findings have been fixed or explicitly accepted;
- independently checked final wallet addresses and allocation arithmetic;
- source-verification procedure and post-deployment verification checklist;
- final technical/launch report for founder review.

A developer's own statement that the code is secure is not an independent audit.

## 6. Minimum acceptance criteria

### Supply and allocation
- Exact total supply equals 100,000,000,000 MIYA with 8 decimals (10^8 base units per MIYA).
- Initial balances match exactly 25B and 75B at the two approved addresses.
- The internal 10B + 15B + 50B breakdown is documented within the 75B wallet and is not double-counted.
- No further minting path exists in code or deployed behavior.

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
- Never paste recovery material into chat, email, website or repository.
- Wallet addresses must be verified through an independent confirmation step before use.
- Do not store secrets in source code, repository files, browser code or build logs.
- Do not deploy from a developer-controlled wallet and transfer ownership later unless that exact custody path is separately reviewed and approved.
- Do not use a deployment service that requires handing over wallet secrets.

The current plan uses two wallets and no multisig. Explain the custody risks without unilaterally changing the agreed wallet model.

## 8. Work sequence and approval gates

1. **Proposal only:** submit architecture, risks, estimate and exclusions. No wallet secrets or funds are needed.
2. **Implementation approval:** founder approves the written scope and budget before paid development begins.
3. **Local implementation:** code and tests are produced; no mainnet activity.
4. **Testnet stage:** separate approval is required before any testnet transaction or test-token distribution.
5. **Independent review:** reviewer checks source, tests, build and permissions; findings are resolved.
6. **Founder review:** final technical and launch report is provided in writing.
7. **Mainnet deployment:** requires separate, explicit written approval for this specific deployment.
8. **Token distribution, sale/payment collection, liquidity and trading:** each is a separate decision requiring its own review and explicit written approval.

Approval of one stage does not authorize the next stage.

## 9. Developer response format

Please provide:
1. Proposed minimal contract architecture.
2. Privileged functions or dependencies and why they are needed.
3. Proposed testing approach.
4. Deliverables.
5. Estimated timeline and itemized cost.
6. Work excluded from the quoted scope.
7. Whether you can support an independent reviewer with reproducible source and build materials.

Do not promise price performance, exchange listings, wallet logo visibility or guaranteed security.

## 10. Current instruction

At this stage, continue source review and preparation only. The npm v3 package-lock.json has been generated on the isolated review branch, and GitHub Actions run 50544211697 successfully used npm ci and compiled the contract with the earlier ten-case suite. The expanded twelve-case suite is awaiting CI verification. PR #4 contains the lockfile and the CI update, but it has not yet been merged into main. Once merged, the committed lockfile will pin the transitive dependency tree for npm ci installs. Independent security review remains pending. Do not deploy, request funds, request wallet credentials, publish a contract address, open a sale or initiate any blockchain transaction.

**This brief is not a contract, audit, legal opinion, sale offer or authorization to launch.**
