# Physical inventory unit and lot-cost audit

**Checkpoint:** 2026-12-20  
**Branch:** `feat/production-tier-taxonomy`  
**Audited source state:** pre-change HEAD `aa96d8d30de5017d64ade0c5ffd61b62a2c14fb8`  
**Follow-up source/test state:** `1807447f555f83a49d01c39334f40b71d854d53e` (CI passed; run `50611334272`)

## 1. Scope and result

This audit checks whether the commodity catalogue and government reserve quantities can be interpreted as physical inventory, and whether storage-lot HPP can be calculated without turning missing cost into zero.

| Control | Verified state |
|---|---:|
| Runtime commodity catalogue | 60 IDs |
| Per-commodity quantity contracts | 60 |
| Market-unit reference records | 58 |
| Missing market-unit references | 2: `stroberi`, `kapas` |
| Exact mass-unit notation normalizable to kg | 51 |
| Non-mass transaction units | 7 |
| Physical inventory conversions enabled | **0 / 60** |
| Contracts still blocked from physical conversion | **60 / 60** |

The 58 records are reference metadata, not 58 fully approved physical inventory contracts. Their evidence scope differs by commodity: national or provincial producer-price series, production-value references, local farmer-sale evidence, and scope-limited forestry or administrative references. Product form, grade, market stage, period and denominator remain binding constraints.

## 2. Source-unit registry findings

Implementation: `js/commodities.js` — `MARKET_UNIT_REGISTRY`, `QUANTITY_CONTRACT_REGISTRY`, `AGRONOMY_PRODUCTION_UNIT_REGISTRY`, and `UNIT_EVIDENCE_REVIEW_REGISTRY`.

- The 60-item catalogue has a quantity contract for every runtime commodity.
- 58 IDs have a market-unit reference. `stroberi` and `kapas` do not.
- 51 references use exact mass notation that can be normalized arithmetically to kg. This is unit-notation normalization only; it does not convert legacy game inventory.
- Seven references are non-mass units, including buah, ekor, sisir and ikat. Conversion to kg requires a verified item-specific weight or packing factor; none is inferred.
- `stroberi` and `kapas` have agronomic productivity references in kg/ha, but kg/ha is an output-per-area measurement, not a producer transaction unit.
- The candidate kg entries for stroberi (government procurement standard) and kapas (administrative PNBP tariff) are retained in `UNIT_EVIDENCE_REVIEW_REGISTRY`; their role does not establish producer transaction or market-price units. They remain excluded from `MARKET_UNIT_REGISTRY`.
- Exact mass normalization is deliberately separate from inventory conversion. Each quantity contract still has `inventoryBaseUnit=legacy_simulation_index`, `physicalInventoryBaseUnit=null`, `conversionFactor=null`, and `conversionStatus=pending_verified_factor_and_product_form`.

The existing regression suite `tests/commodity-storage.test.js` asserts 60 contracts, 58 source-unit references, the two missing IDs, 51 mass-normalizable units, seven non-mass units, and zero enabled inventory conversions. It also checks that administrative kg candidates are not promoted as market units.

## 3. Government reserve is still an index, not a physical stock balance

Implementation: `js/national_economy.js` and `js/government_fiscal_adapter.js`.

- Initial reserve is seeded as `monthlyDemand × 0.25`; it is not a supplier purchase or a documented opening physical stock receipt.
- Procurement, reserve release and import quantities remain in `legacy_monthly_demand_index`; the adapter identifies the unit as `unverified_game_index_unit`.
- Domestic procurement and import nominal prices are legacy game formulas. The operational trace has no supplier invoice/import declaration lineage and `sourceRecordId=null`.
- Reserve release transfers the same index quantity from government reserve to regional market inventory with zero cash movement. No procurement lot is assigned to a release.
- The v1.3 adapter's roll-forward residual is an unattributed index residual. It is not an opening balance, kg/tonne quantity, acquisition lot, inventory asset, FIFO cost or HPP.

Therefore government reserve inventory must not be capitalized or valued in the fiscal ledger. Fiscal posting remains disabled.

## 4. Player storage lots and cost-basis defect

Implementation: `js/commodity_storage.js`, called by `js/land.js` for raw commodity sale and processing.

All legacy storage lots retain `unconverted_simulation_market_units` and `unconverted_legacy_simulation_index`. A physical `kg` receipt is rejected until the commodity-specific conversion contract is verified. This is correct and remains unchanged.

The audit found that a lot with missing `unitCost` could use an aggregate fallback of zero when aggregate quantity or aggregate cost was unavailable. The raw-sale caller rejects non-positive HPP, but the processing caller accepts zero input cost; that created a path where missing cost could be treated as free raw material.

### Corrective guard

The follow-up change in `js/commodity_storage.js` now:

1. Preserves legacy opening-stock `unitCost` as null when there is no positive aggregate cost basis; it no longer writes a derived zero cost from missing/zero aggregate value.
2. Allows aggregate-average fallback for a missing lot unit cost only when both aggregate quantity and aggregate cost are positive.
3. Returns `lot_unit_cost_unavailable` when a missing lot cost has no positive aggregate basis, before lot mutation.
4. Preserves explicitly supplied lot costs, including an explicit zero; explicit zero still needs separate source/provenance policy before it can be treated as an evidenced economic cost.

Two regression cases were added to `tests/commodity-storage.test.js`: unavailable aggregate cost blocks FIFO consumption without mutation; legacy opening stock with missing/zero aggregate cost retains null unit cost. Existing positive aggregate fallback coverage remains in place.

## 5. Decisions and hard gates

- Do not infer kg/tonne/buah/ekor weights from agronomy yield, livestock reference weights, administrative procurement standards, or adjacent commodity data.
- Do not convert the reserve index or storage-lot legacy index to physical quantity until each commodity/product form has a verified factor and regression fixture.
- Do not value government reserve until opening-stock lineage, procurement/import source documents, lot identity, quantity reconciliation and acquisition-cost policy are established.
- Do not treat nominal legacy `unitPrice` or `cashAmount` as supplier acquisition cost.
- Do not enable fiscal posting, reserve release valuation or HPP from missing cost.
- Preserve the owner coconut/es-kelapa benchmark unchanged.

## 6. Next work

1. Obtain/verify commodity-specific producer transaction units for stroberi and kapas; keep administrative candidates excluded unless a matching producer-market source is found.
2. Audit all seven non-mass units for source-backed item weight or keep them as non-convertible transaction units.
3. Build conversion factors only where product form, grade, measurement basis and source period match; add physical-inventory tests before enabling any ID.
4. Continue supplier invoice/import declaration and source-record lineage audit for government procurement/import.
5. Define lot cost provenance and opening-stock treatment, including explicit zero-cost cases, before inventory asset/HPP posting.
6. Reconcile government reserve stock movements with physical units and acquisition lots before reserve release/distribution accounting.

**Verification status:** the source/test change is present on complete branch tree `1807447f555f83a49d01c39334f40b71d854d53e`. GitHub Actions run `50611334272` passed on this exact SHA. All 18 workflow steps succeeded, including storage/market/NPC/accounting, government fiscal ledger and adapter, standalone regressions, browser smoke and E2E. The earlier run `50610423456` remains scoped to `e3fbe8b68aeb78a1a2235563898da9d2614469e3`.
