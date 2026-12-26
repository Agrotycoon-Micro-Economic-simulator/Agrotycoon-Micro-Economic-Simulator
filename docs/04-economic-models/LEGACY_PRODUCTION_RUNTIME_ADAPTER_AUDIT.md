# Legacy production runtime and registry adapter audit

Date: 2026-12-25  
Branch: `feat/production-tier-taxonomy`  
Audited files: `js/commodities.js`, `js/land.js`, `tests/commodity-processing-runtime.test.js`, `js/production_recipe_registry.js`

## 1. Purpose and boundary

This audit records the exact legacy processed configuration and transaction behavior before any registry-to-runtime adapter is implemented. It is an inventory and compatibility contract, not an approval of recipe quantities, selling prices, HPP, or physical conversions. The registry remains the evidence-governed source of approved process definitions; legacy configuration remains a separate compatibility path until provenance and owner approval are established.

## 2. Existing processed configuration

Current `COMMODITY_ECONOMICS` entries in `js/commodities.js`:

| Input commodity | Legacy output | Input per output | Legacy sell-price field | Legacy otherCost | Output unit | Tier route | Runtime status |
|---|---|---:|---:|---:|---|---|---|
| kelapa | Es kelapa | 1 (legacy field `inputPerUnit`) | Rp13,000 | Rp2,500 | gelas | no active route in `processCommodity()` | excluded; D-001 controls the owner benchmark |
| cabai_merah | Sambal kemasan 250 g | 0.25 kg | Rp18,000 | Rp4,500 | kemasan | Tier 1 → Tier 4; `cabai-merah-to-sambal-250g` | active legacy route |
| jagung | Jagung bakar | 0.25 kg | Rp10,000 | Rp2,500 | porsi | Tier 1 → Tier 4; `jagung-kering-to-jagung-bakar` | active legacy route |

The table transcribes game configuration fields. It does not assert that the input quantity is a calibrated physical recipe, that `otherCost` is a complete cost schedule, or that the sell-price field is an approved market parameter. `processCommodity()` explicitly rejects `kelapa`; never use its legacy object to replace, reinterpret, or recalculate D-001.

## 3. Existing transaction sequence

The current `js/land.js::processCommodity(id)` performs these operations:

1. Ensures agriculture state and rejects inconsistent inventory-lot books.
2. Reads `COMMODITY_ECONOMICS[id].processed`; validates Tier direction and route ID; requires transformation valuation APIs.
3. Reads aggregate raw stock and `inventoryCost`; computes batch count using `Math.floor(stock / inputKg)`, then derives input, output and conversion-cash totals.
4. Preflights FIFO lot quantity and cost using `planLotConsumption()`; requires planned available quantity to equal requested input. If no lot planner exists, uses weighted-average inventory valuation.
5. Prompts for delivery distance, vehicle and cold-box requirement; calculates distribution cost.
6. Calls `AgroUnitEconomics.calculate()` with the raw input as an internally sourced input, a market opportunity price, conversion cost and distribution cost. The transaction is blocked unless the result is complete and has a finite HPP metric.
7. Calculates finished-goods carrying value as raw-input consumed cost plus conversion cash. Distribution is not included in finished-goods inventory value; it is posted separately as OPEX.
8. Checks cash, prepares the finished inventory valuation and asks for confirmation.
9. Takes a transaction snapshot; posts conversion spending with `capitalizedInventory:true`, posts distribution as OPEX, consumes FIFO lots, updates aggregate raw quantity/cost, receives finished quantity/cost, creates finished-goods lots and writes production metadata/log.
10. On any mutation failure, restores the snapshot; on success, commits, saves and refreshes the UI.

The sequence has a meaningful transaction/rollback boundary, but it is a single-input legacy transformation, not a complete manufacturing/WIP lifecycle. It does not issue multiple BOM inputs, track WIP stages, allocate joint costs across co-products, or represent machine CAPEX/depreciation and affiliate sourcing/consolidation through the recipe registry.

## 4. Accounting and quantity cautions

- Raw material value is derived from FIFO lot valuation when available; the aggregate raw stock and cost are then updated separately inside the transaction snapshot.
- Finished-goods value includes raw-input carrying value plus the configured conversion cash. Distribution is a separate OPEX posting and is not capitalized into finished inventory in this route.
- The `otherCost` field is currently treated as cash conversion per output batch. Its semantic decomposition (labor, fuel, packaging, utilities, overhead, losses, etc.) is not represented in this legacy row.
- The code writes `unconverted_simulation_market_units` and `legacy_index_to_physical_unit_conversion_pending` metadata. These labels explicitly prevent interpreting the old input/output arithmetic as an authorized physical conversion.
- The sell-price field is supplied to the unit-economics calculator; it is not evidence that the resulting recipe is owner-approved or that all recurring/fixed costs are complete.
- The test suite uses isolated fixtures. For example, the sambal fixture's `otherCost` differs from the live `js/commodities.js` value. A passing fixture test proves transaction behavior for the fixture, not that every live economic parameter is correct or approved.

## 5. Registry adapter requirements

A future adapter must:

1. Keep the legacy route untouched and identify its source as `legacy_compatibility`, never silently synthesize an approved registry recipe from it.
2. Resolve an exact registry `recipeId` + revision and exact claim-level evidence. No match means blocked, not fallback to legacy fields.
3. Require source/claim approval, product form, process identity, tier route, sourcing mode, all input/output/cost evidence and owner decision.
4. Enforce the quantity contract and reject physical execution while unit calibration is pending.
5. Support buy-external, make-internal, affiliate transfer and hybrid sourcing as distinct audited flows; avoid double-counting intercompany revenue/cost on consolidation.
6. Separate raw-material issue, WIP, conversion-cost settlement, finished-goods receipt, byproduct/waste allocation, asset depreciation and distribution expense.
7. Preserve save compatibility, idempotency, balanced journals, aggregate/lot reconciliation, transaction rollback and regression coverage.

## 6. Explicitly unresolved

- Provenance and owner approval for live cabai and jagung processed values.
- Whether legacy `otherCost` values contain labor, energy, packaging or other costs, and whether those costs are per input batch or saleable output.
- Valid physical batch basis, measured yields, waste/byproducts, product specification and packaging basis.
- Fixed overhead, capacity utilization, equipment CAPEX, useful life, maintenance, financing and payroll.
- Evidence-backed supplier/buy-external, make-internal and affiliate/hybrid sourcing alternatives.
- Full multi-input recipe and WIP accounting semantics.

No values are imputed for these gaps. D-009 remains active; NULL/blocked stays distinct from zero. No task percentage changes result from this audit.


## 7. Machine-readable legacy route inventory — 2026-12-25

A staging-only map now inventories the two active legacy transformations from `js/commodities.js` in `data/production/legacy-route-map.json`, with strict schema `legacy-route-map.schema.json`. It records only source-backed route IDs, commodity IDs, tier direction, names and declared unit labels. `processId`, `productFormId`, `actorId`, `recipeId` and `recipeRevision` remain null because no approved identity mapping exists. Both records remain `blocked_missing_recipe_and_identity`; physical conversion is false. Kelapa is recorded only in `excludedLegacyItems` under D-001 and is not an active route. This map is not a recipe registry and is not wired to the executor.

The runtime API exposes `validateLegacyRouteMap()` to reject duplicate route IDs, unsupported quantity contracts, physical-conversion enablement, partial recipe bindings, or attempts to promote staging records. Regression tests validate the map and fail-closed conditions. No legacy transaction behavior is changed.


## Source-registry count correction — 2026-12-26

The source count shown in this historical audit is a snapshot from its original audit date. The current canonical registry is schema v1.4.0 with 73 source records and 0 recipes. This does not change the audit result: both legacy route identities remain blocked, no approved recipe identity exists, and no runtime physical conversion is enabled.