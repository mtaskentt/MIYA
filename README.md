# MIYA — Official Project Repository

Official source repository for the MIYA website and public project documentation.

- **Website:** https://mtaskentt.github.io/MIYA/
- **X:** https://x.com/MIYAOfficialll
- **Telegram community:** https://t.me/MIYACommunity
- **YouTube:** https://youtube.com/@MIYAOfficialll

## Current project status

MIYA is in the preparation and community-building stage. The planned token has **not** been deployed on BNB Smart Chain.

There is currently:
- no live token contract or official contract address;
- no open presale or public sale;
- no payment collection or user-facing token-sale wallet connection (a connection-only preparation test was performed);
- no token distribution, liquidity pool or swap trading.

Do not send funds to anyone claiming to sell MIYA. Official updates are shared through the links above and this website.

## Planned token outline — contract draft only

| Item | Current plan |
|---|---|
| Network | BNB Smart Chain |
| Standard | BEP-20 |
| Name / symbol | MIYA / MIYA |
| Total supply | 100,000,000,000 MIYA |
| Decimals | 8 (implemented in draft source; compile check passed) |
| Supply model | Fixed supply; no further minting intended |
| Founder allocation | 25,000,000,000 MIYA |
| General project allocation | 75,000,000,000 MIYA |

A preliminary Solidity contract draft is present at `contracts/MIYA.sol`. The reviewed preparation branch pins Solidity 0.8.24, OpenZeppelin Contracts 5.6.1 and Hardhat 2.22.5. GitHub Actions passed compilation and the repository's 16 local contract tests. These checks are not an independent security audit and do not prove production readiness or on-chain behavior.

The general project allocation is currently planned as:
- 10B MIYA for rewards, promotion and campaigns;
- 15B MIYA for a possible early sale;
- 50B MIYA for a possible public sale / market allocation, to be considered gradually according to demand.

These are planning figures only. They have not been assigned to wallets or implemented as separate on-chain allocations. The planned two-wallet structure is one founder wallet (25B) and one general project wallet (75B). Wallet addresses and final sale terms have not been published.

## Launch and approval rules

Website, documentation and community preparation may continue without deploying a token or collecting funds.

Before any mainnet deployment, token distribution, sale, payment collection, liquidity or trading:
1. Complete contract testing and documented internal technical review. An independent third-party audit is not claimed or represented as completed; whether to commission one is a separate project decision.
2. Finalize and publish the relevant terms, risks and user-protection information.
3. Prepare a written technical and launch report for founder review.
4. Obtain separate, explicit written approval for the specific on-chain or financial action.

No price, profit or return is promised. A roadmap item is not a guarantee that the activity will happen.

## Public documentation

- [Project roadmap](roadmap.html)
- [Early-access status](early-access.html)
- [Token technical draft](TOKEN-TECHNICAL-SPEC.md)
- [Draft token contract](contracts/MIYA.sol)
- [Contract build configuration](package.json)
- [Technical & launch readiness report](TECHNICAL-LAUNCH-REPORT.md)
- [Joint internal technical review](JOINT-INTERNAL-REVIEW.md)
- [Final Mainnet readiness report](FINAL-MAINNET-READINESS-REPORT.md)
- [Trust Wallet Mainnet signing procedure — preparation only](TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md)
- [Security threat model & test plan](SECURITY-THREAT-MODEL.md)
- [Developer handoff & scope of work](DEVELOPER-HANDOFF.md)
- [Pre-launch checklist](LAUNCH-CHECKLIST.md)

## Website source files

- `index.html` — official landing page
- `roadmap.html` — bilingual roadmap and transparency page
- `early-access.html` — bilingual early-access status page
- `favicon.svg` — site icon
- `robots.txt` and `sitemap.xml` — search-engine discovery

## Future concepts

Games, digital collectibles, NFTs and physical products are long-term ideas only. They are not currently launched products or guaranteed deliverables.

---

**Status:** Preparation only. No token deployment or sale is active.
