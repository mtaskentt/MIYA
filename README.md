# MIYA — Official Project Repository

Official website and source repository for MIYA.

- **Website:** https://mtaskentt.github.io/MIYA/
- **Founder profile:** https://mtaskentt.github.io/MIYA/founder.html
- **Roadmap:** https://mtaskentt.github.io/MIYA/roadmap.html
- **Technical token document:** [TOKEN-TECHNICAL-SPEC.md](TOKEN-TECHNICAL-SPEC.md)
- **X:** https://x.com/MIYAOfficialll
- **Telegram channel:** https://t.me/miyaofficiall
- **YouTube:** https://youtube.com/@MIYAOfficialll
- **Contact:** miya.contactt@gmail.com

## Token status

MIYA is deployed on BNB Smart Chain (chain ID 56) as a BEP-20 token.

- **MIYA contract:** [0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC](https://bscscan.com/address/0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC)
- **Token source:** Verified on BscScan, exact match.
- **Decimals:** 8
- **Fixed total supply:** 100,000,000,000 MIYA
- **Minting:** No future mint function.

## Allocation

| Wallet allocation | MIYA |
|---|---:|
| Founder wallet | 25,000,000,000 |
| General project wallet | 75,000,000,000 |
| **Total** | **100,000,000,000** |

The 75B MIYA in the general project wallet is allocated as follows. Both allocations remain in the same project wallet:

- **60B MIYA:** ongoing direct public purchases (Buy & Hold), with no sale end date and no per-wallet purchase cap.
- **15B MIYA:** reserved for rewards distributions.

## Direct-purchase contract

The direct-purchase contract is deployed on BNB Smart Chain mainnet.

- **Contract:** [0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e](https://bscscan.com/address/0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e)
- **Deployment transaction:** [0x381eebf86fae6955d07d9a05eddfb04e9773500ecf1c5c29f231509afe93c8f0](https://bscscan.com/tx/0x381eebf86fae6955d07d9a05eddfb04e9773500ecf1c5c29f231509afe93c8f0)
- **Verified source:** BscScan exact match, Solidity 0.8.24, optimizer 200 runs, EVM Paris.
- **Payment token:** Binance-Peg BSC-USD on BNB Smart Chain, 18 decimals: `0x55d398326f99059fF775485246999027B3197955`.
- **Treasury:** `0x0e3336559279168e6942bc44783cd137f64b5f9b`.
- **Price encoded in contract:** 1 MIYA = 0.00001 BSC-USD.
- **Purchase inventory:** 60B MIYA.
- **Treasury allowance:** 60B MIYA approved to the purchase contract; transaction [0xcbd8cdb3fe87bf8c435ce833e0f1d5f4df0d16e54cfb350618e66e97569d354d](https://bscscan.com/tx/0xcbd8cdb3fe87bf8c435ce833e0f1d5f4df0d16e54cfb350618e66e97569d354d).

A buyer approves the exact BSC-USD payment amount, then calls the purchase function. In the same transaction, BSC-USD goes directly to the project treasury and MIYA goes directly from the treasury to the buyer. The contract tracks the 60B cumulative purchase inventory. The 15B rewards allocation is not included in the sale allowance.

**Important limitations:** The purchase contract has no owner, pause, upgrade, or emergency-stop function. It has not received an independent security audit. The source being verified on BscScan proves source-to-bytecode matching, not that the contract is audited or risk-free. The website must show the risk disclosure before a buyer confirms a transaction.

## Security and reporting

- **Security policy:** [SECURITY.md](SECURITY.md)
- **Threat model and test plan:** [SECURITY-THREAT-MODEL.md](SECURITY-THREAT-MODEL.md)
- **Initial internal review findings:** [SECURITY-REVIEW-STATUS.md](SECURITY-REVIEW-STATUS.md)

The internal review is not an independent security audit. Do not describe MIYA as audited or risk-free. The direct-purchase contract has no owner, pause, upgrade or emergency-stop function. Report suspected vulnerabilities privately using the process in `SECURITY.md`.

## Website

- `index.html` — official landing page
- `early-access.html` — direct-purchase interface
- `roadmap.html` — project roadmap and transparency status
- `founder.html` — founder profile
- `TOKEN-TECHNICAL-SPEC.md` — public technical token document
- `favicon.svg` — site icon

Never ask anyone for seed phrases or private keys. Never ask buyers to send BSC-USD manually to a wallet address. Use only the official website and verify the contract addresses before signing transactions.

## Market and risk disclosure

There is currently no MIYA DEX liquidity pool. Buyers may be unable to resell MIYA on an open market. Future liquidity, market price, price increases, or profit are not guaranteed. Digital assets are risky and buyers should only spend amounts they can afford to lose.
