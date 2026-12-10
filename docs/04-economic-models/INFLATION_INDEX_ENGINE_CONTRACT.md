# Inflation Index Engine Contract

Status: **measurement engine v1 implemented; runtime integration pending**
Owner task: AT-029
Implementation: `js/inflation_engine.js`
Regression suite: `tests/inflation-engine.test.js`

## 1. Definition and separation

The inflation index measures the change in the general price level of a defined, versioned basket over time. It is not the same as an individual commodity's relative price movement.

Agrotycoon's existing `AgroNationalEconomy` regional `priceIndex` is a stock-coverage/supply-demand pressure index. It is driven by inventory coverage, unmet demand, logistics disruption and regional aggregation. It must not be relabelled as CPI or overwritten by CPI. The new inflation engine measures a separate index from explicit price observations and a fixed base-period basket.

The engine does not:
- Set market prices or multiply all commodity prices by an inflation factor.
- Create a basket, weights, base prices, or price observations by default.
- Copy raw BPS/Bapanas prices directly into the game.
- Impute, interpolate, extrapolate or silently substitute missing prices.
- Infer headline/core eligibility from category names.
- Write to company ledgers, government treasury, market inventory or order books.

## 2. Index definition

For a fixed base-period quantity basket, the Laspeyres index is:

\[
I_t = 100 \times \frac{\sum_i p_{i,t}q_{i,0}}{\sum_i p_{i,0}q_{i,0}}
\]

where:
- \(p_{i,t}\) is the approved game price observation for item \(i\) in period \(t\);
- \(p_{i,0}\) is its base-period game price;
- \(q_{i,0}\) is its fixed base-period basket quantity.

Base expenditure weights are:

\[
w_{i,0}=\frac{p_{i,0}q_{i,0}}{\sum_j p_{j,0}q_{j,0}}
\]

The weighted index is calculated separately for each `regionId`, `basketId`, and `indexType`.

Supported index types:
- `cpi_headline`: rows explicitly marked `includedInHeadline=true`.
- `cpi_core`: rows explicitly marked `includedInCore=true`; exclusion is explicit and never inferred.
- `ppi_input`: rows explicitly marked `includedInPpi=true`.

The current implementation is Laspeyres/fixed base quantity. Alternative formulas, chain linking, quality adjustment, substitution and basket rebasing require separate decisions and tests.

## 3. Inflation rates and period identity

The rate calculation uses exact monthly period ordinals:
- Month-on-month: \((I_t/I_{t-1}-1)\times100\).
- Year-on-year: \((I_t/I_{t-12}-1)\times100\).

If the exact prior month/year is absent, the rate is `null` with an insufficient-history status. The engine does not use the nearest available month and does not fill gaps. Period ordinals must represent a stable monthly sequence for the same region, basket version and index type.

## 4. Approval and provenance gate

A computed index is `preview_only` unless both are true:
1. `basketApprovalStatus = owner_approved` with a non-empty `decisionId`;
2. `priceObservationStatus = approved`.

This is an eligibility marker, not a database write. The runtime adapter must independently verify the approved basket version and price-observation lineage before persisting a time-series observation.

Each basket item must include:
- Stable `itemId`, `category` and `unit`;
- Base price, current price and fixed base quantity in compatible units;
- Explicit inclusion flags for headline, core and PPI;
- `sourceRecordId`, `baseObservationId` and `currentObservationId`;
- Item-level `priceObservationStatus` (`preview` or `approved`), in addition to the top-level observation status;
- Region and period identity at the index-input level.

Every row must have explicit provenance. Runtime eligibility requires the basket decision to be owner-approved, the top-level price observation status to be approved, and every basket row's price observation status to be approved. A single preview row keeps the result preview-only.

All selected prices and quantities must be finite and positive. Duplicate item IDs are rejected. An empty or zero-expenditure basket is rejected.

## 5. Runtime integration contract

1. Build and approve the game basket independently from raw research data. Official CPI/PPI data can inform categories, regional variation and plausible initial structure, but game weights/anchors remain separate approved parameters.
2. Obtain price observations from the approved game market-price layer. Do not use `REAL_ECONOMIC_DATA` as a live price feed.
3. Persist immutable index observations keyed by `regionId + basketId + indexType + periodOrdinal`; reject duplicate keys.
4. Compute MoM/YoY only from exact prior periods. Retain missingness and coverage.
5. Expose index data to reporting/policy consumers. Do not mutate commodity quotes or apply a uniform inflation multiplier.
6. Any policy transmission to wages, interest, input costs, public procurement or household purchasing power belongs to separately approved policy contracts and must include a lag and accounting event.

## 6. Relationship to existing engines

| Existing surface | Role | Required separation |
|---|---|---|
| `js/national_economy.js` | Regional inventory/supply-demand price pressure, reserves, procurement, releases and imports | Its `priceIndex` is not CPI; its treasury/reserve state is not a complete fiscal ledger |
| `js/background_economy.js` | NPC buy/sell flows and experimental supply multipliers for production tax, subsidy, tariff, interest and logistics | Multipliers do not post corresponding tax/subsidy/interest cashflows |
| `js/market_engine.js` | Shared market quote bands and order-book transaction repricing | CPI observes approved game prices; it does not replace quote formation |
| `js/economic_price_translation.js` | Research evidence + independent game anchor → preview/translated price parameters | The index consumes approved game observations, not raw research observations |
| `js/accounting_core.js` | Double-entry journals and account balances | CPI is a measurement output; no journal posting is generated by index calculation |

## 7. Acceptance tests

Current v1 tests cover:
- Base period = 100 when prices are unchanged.
- Laspeyres base-expenditure weighting.
- Explicit headline/core/PPI inclusion flags.
- Preview vs owner-approved runtime eligibility.
- Rejection of missing basket, implicit inclusion, invalid price, duplicate item and invalid region.
- No mutation of source basket.
- Exact prior-month and prior-year calculations; no interpolation.
- Separation of regional, basket and index-type series.

Remaining AT-029 acceptance criteria:
- Approved CPI/PPI basket definitions and versioned regional weights.
- Approved market-price observation adapter and history persistence.
- Base-period rebasing/version migration contract.
- Coverage reporting and missing-observation diagnostics.
- Scenario tests for food/energy shocks, regional supply disruption, fiscal/monetary changes and deflation.
- Integration tests proving the CPI/PPI index does not alter commodity quote formation.

## 8. Evidence state

The 223-page `data game.docx` contains the field name `current_inflation_rate` and several inflation/coin-sink proposals. Those do not define a complete CPI basket, weight system, base period or index formula. The 34 selected staging records retain those proposals as pending/research-only. No inflation parameter or basket has been promoted from the DOCX.
