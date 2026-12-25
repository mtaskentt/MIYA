# MIYA Direct Purchase — Source Review Notes

**Review status:** Internal source-level review only. This is not an independent audit, formal verification, or a certification of safety. The contract is not deployed and must not accept payments yet.

## Confirmed allocation and economics

- Fixed MIYA supply: 100,000,000,000 tokens, 8 decimals.
- Founder wallet allocation: 25,000,000,000 MIYA.
- General project wallet allocation: 75,000,000,000 MIYA.
- Of the general project wallet allocation, 60,000,000,000 MIYA are reserved for continuous direct public purchases and 15,000,000,000 MIYA remain reserved for rewards distributions.
- Purchase inventory cap in this contract: 60,000,000,000 MIYA total across all buyers. There is no time window and no per-wallet cap.
- Fixed reference price in the code: 1 MIYA = 0.00001 BSC-USD (18-decimal payment token).
- Examples: 2 BSC-USD = 200,000 MIYA; 20 = 2,000,000 MIYA; 200 = 20,000,000 MIYA; 2,000 = 200,000,000 MIYA.
- Selling the entire 60B MIYA inventory at the programmed price would correspond to 600,000 BSC-USD in gross payments, before network fees and any applicable costs. This is arithmetic only, not a sales forecast or guarantee.

## Positive controls found in source

- No mint, owner, admin, pause, upgrade, time-window, or per-wallet-cap function is present in the purchase contract.
- The payment asset is transferred from the buyer directly to the treasury; MIYA is transferred from the treasury directly to the buyer in the same transaction.
- If either transfer fails, the whole transaction reverts atomically.
- OpenZeppelin SafeERC20 and ReentrancyGuard are used.
- The contract checks token decimals (MIYA 8, payment token 18), checks token code exists, checks exact payment receipt and exact MIYA delivery, and enforces the 60B cumulative inventory ceiling.
- The buyer supplies a minimum MIYA output to guard against an unexpected quote.
- Treasury approval is required; the contract does not custody or pull MIYA before a purchase.

## Deployment and operational risks still open

1. The constructor accepts token, payment-token, and treasury addresses. The deployment process must enforce these exact BSC mainnet values:
   - MIYA: 0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC
   - BSC-USD: 0x55d398326f99059fF775485246999027B3197955
   - General project treasury: 0x0e3336559279168e6942bc44783cd137f64b5f9b
   - Chain ID: 56
2. Before deployment, verify the deployed MIYA contract code and the treasury's live MIYA balance on BSC. The intended split requires 75B MIYA in that wallet; 60B may be approved for purchases and 15B must remain reserved for rewards.
3. After deployment, the treasury must approve exactly 60B MIYA to the purchase contract. Never use an unlimited allowance.
4. Buyers need BSC-USD in their wallet and must approve the exact payment amount before buying. The buy is a separate transaction.
5. The current tests use local mock tokens. They do not prove behavior against the live BSC-USD token or a BSC fork.
6. No independent smart-contract audit has been completed. A qualified independent review and BSC-fork integration test are still recommended before mainnet deployment.
7. The website purchase controls must remain disabled until the deployed contract address is checked against the verified source, treasury allowance is confirmed, and a small-value end-to-end purchase test succeeds.
8. No DEX pool exists at this stage. Buyers may be unable to resell; no future liquidity, market price, return, or price increase is promised.

## BSC mainnet-fork integration test added

A separate Hardhat fork test now targets the deployed BSC addresses above and is designed to:

- Confirm the fork reports chain ID 56 and both token contracts have deployed code.
- Confirm MIYA has 8 decimals and BSC-USD has 18 decimals.
- Confirm the general project treasury holds at least 75B MIYA before any simulated purchase.
- Deploy the purchase contract on the fork using the exact MIYA, BSC-USD, and treasury addresses.
- Impersonate the treasury only inside the disposable fork and approve exactly 60B MIYA.
- Use a funded BSC-USD liquidity-pair address as the simulated buyer, approve 20 BSC-USD, and execute a 20 BSC-USD purchase.
- Verify 2,000,000 MIYA reaches the buyer, 20 BSC-USD reaches the treasury, the purchase allowance falls by the exact MIYA amount, and at least 15B MIYA remains in the treasury.

The test is deliberately skipped in ordinary local runs unless `BSC_RPC_URL` is configured. GitHub Actions has a separate fork-test job that uses the official public BNB Chain endpoint `https://bsc-dataseed.bnbchain.org` by default; an optional repository Actions secret named `BSC_RPC_URL` can override it with a preferred BSC mainnet read RPC endpoint. The fork test has been added to source, but it has **not yet run** against live BSC state. The simulated impersonation and approvals occur only on the local fork and do not send mainnet transactions.

## Release decision

**NO-GO for opening purchases at this review stage.** Compilation and the local automated test suite passed in GitHub Actions for the contract build, but this does not replace independent review, live-address checks, deployment verification, treasury allowance checks, or the end-to-end test.
