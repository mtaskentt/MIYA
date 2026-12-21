# MIYA — Early Sale Contract Design (Draft Only)

**Status:** Design notes only. No sale contract has been implemented or deployed.
**Approval boundary:** This document does not authorize a presale, payment collection, token transfer, wallet connection, or Mainnet transaction.

## 1. Confirmed planning limits

- Token: MIYA on BNB Smart Chain.
- Planned fixed supply: 100,000,000,000 MIYA.
- Decimals: 8.
- Planned early-sale allocation: 15,000,000,000 MIYA.
- Proposed maximum purchase per wallet: 1,000,000,000 MIYA cumulatively across the entire sale, not per transaction.
- Previously discussed indicative target: USD 0.00001 per MIYA. This is a planning reference only, not a finalized or guaranteed sale price.

At the indicative target price only:
- A full 15B-token allocation corresponds to USD 150,000 gross.
- A 1B-token wallet cap corresponds to USD 10,000.

These are arithmetic examples, not revenue forecasts or promises.

## 2. Intended contract behavior

Subject to final parameter approval and the documented joint internal review, a separate sale contract may be designed to:

1. Hold no more than 15B MIYA for the early sale.
2. Enforce a hard total sold-token cap of 15B MIYA.
3. Track each buyer's cumulative purchased MIYA and reject purchases that would exceed 1B MIYA for that address.
4. Calculate token amounts using integer arithmetic and the confirmed 8-decimal token precision; reject zero-value and out-of-range purchases.
5. Emit clear purchase, refund (if applicable), sale-close, and withdrawal events.
6. Prevent the sale from opening before its configured start and after its configured end.
7. Close permanently when the hard cap is reached or the approved end condition occurs.
8. Provide a narrowly scoped emergency stop only if its authority, conditions, and recovery behavior are explicitly approved and documented.
9. Have no proxy or upgrade mechanism unless separately proposed, reviewed, and approved.

A per-address cap cannot prove one-person-one-cap: one buyer may use multiple wallets. Do not describe it as Sybil-proof.

## 3. Parameters not yet approved

The sale contract must not be coded with guessed values. The following decisions remain open:

- **Payment asset:** BNB, a specific stablecoin contract address, or another explicitly selected asset.
- **Exact price rule:** fixed payment amount per MIYA, or a defined USD price conversion mechanism. If a USD reference is retained, the conversion source and stale-price protections must be specified.
- **Start and end:** exact timestamps and time zone.
- **Minimum raise / soft cap:** whether one exists.
- **Refund policy:** whether buyers can receive refunds if the soft cap is not reached, and the exact conditions and deadline.
- **Proceeds recipient:** the exact public wallet address and withdrawal rules.
- **Unsold tokens:** whether they return to the project wallet, remain reserved, or are assigned elsewhere.
- **Sale administration:** who can pause, close, or withdraw, and under what transparent constraints.
- **Eligibility and geographic restrictions:** to be resolved before any public offer or payment collection.
- **Final sale terms:** minimum and maximum purchase, fees, and disclosure text.

No wallet address, payment asset, oracle, date, refund rule, or proceeds destination is assumed in this draft.

## 4. Funding and liquidity boundary

The early sale is intended to precede any public swap/liquidity launch. Sale proceeds must not automatically create liquidity or trigger public trading. Any use of proceeds, liquidity amount, DEX, timing, and wallet destination requires a separate written plan and explicit approval.

## 5. Required review before implementation or launch

- Confirm the final token contract address and verified token source after the owner-approved deployment; none exists yet.
- Review the sale contract design, arithmetic, access control, reentrancy protections, token custody, failure cases, and refund/withdrawal paths.
- Test hard-cap boundaries, cumulative wallet cap across multiple purchases, rounding, zero values, sale timing, payment failures, refunds, emergency stop, and unsold-token handling.
- Complete and document the joint internal review of the final sale-contract source. This is not independent third-party assurance.
- Publish complete sale terms and obtain any required legal/compliance clearance before accepting funds.
- Test the exact deployed bytecode and constructor parameters before any live use.

## 6. Explicit exclusions

This draft does not implement a sale, does not accept payments, does not connect wallets, does not distribute tokens, and does not authorize deployment or trading. All unresolved parameters must be approved in writing before implementation.