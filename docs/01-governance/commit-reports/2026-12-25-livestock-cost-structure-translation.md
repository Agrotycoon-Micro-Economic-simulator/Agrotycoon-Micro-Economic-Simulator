# Commit report — official livestock cost-structure translation

Date: 2026-12-25
Branch: feat/production-tier-taxonomy
Code/test SHA: 6284894039dec4354a31e31f11a3b752da03b973
GitHub Actions: run 51775594447 — success on exact SHA

## Research source and extracted data

Added Kementan Ditjen PKH Rencana Strategis 2025–2029, Table 3, printed page 30. The table attributes its data to BPS SEP 2024 livestock subsector. It reports percentage composition of production costs for eight categories: beef cattle, dairy cattle, buffalo, pig, meat goat, meat sheep, laying duck and broiler chicken.

The eight profiles are stored in js/livestock_cost_structure.js and attached to the existing REAL_ECONOMIC_DATA registry. Six profiles are crosswalked to compatible 60-catalogue entries: beef cattle, dairy cattle, goat, sheep, broiler chicken and duck. Duck is explicitly a production-system/product-form variant. Buffalo and pig are preserved as source-only categories because no exact owner/runtime catalogue item exists.

Source discrepancies are preserved:
- Meat sheep feed: 55.75% in Table 3 vs 55.77% in the narrative.
- Goat components sum to 100.11%; dairy and buffalo to 100.01%; pig to 99.99%. No normalization or silent correction.
- DOC purchase dashes remain null/not reported or not applicable.

## Existing engine integration

- Extended AgroUnitEconomics with allocatePublishedCostStructure(totalProductionCost, profile).
- The helper derives a component breakdown only when a separate total production cost is supplied. Formula: total cost × published share / 100.
- It returns source lineage, component allocations, observed share sum, residual and discrepancy status.
- It does not infer a total cost, create nominal empirical HPP, normalize the source, mutate evidence, or grant runtime eligibility.
- Extended the existing commodity evidence crosswalk and loaded the dataset in index.html.
- Added the source as KEMENTAN-RENSTRA-PKH-COST-2024; research registry now has 41 source records and 0 recipes.

## Tests and CI

Added tests/livestock-cost-structure.test.js and a dedicated workflow step. Updated recipe-registry schema/runtime regression expectations from 40 to 41 sources and asserted the new source record. Final exact-SHA run 51775594447 passed all configured Node, standalone, browser smoke and E2E checks.

Intermediate runs 51775016409, 51775060426, 51775197878, 51775314789 and 51775415370 exposed test expectation/provenance issues (profile metadata exposure, floating-point tolerance, dash interpretation, and source-count assertions). Those were corrected in follow-up commits; production validation rules were not weakened. Final verification is the exact-SHA successful run above.

## Scope and gates

- No recipes were added; recipe registry remains 0 recipes and staging_blocked.
- No nominal HPP, price floor/ceiling, game anchor, yield, FCR, physical conversion, or runtime market value was changed.
- No government/fiscal transaction, stock or cash value changed.
- All cost-share profiles remain research evidence; allocator output is preview-only and runtimeEligible:false.
- TODO percentages remain unchanged.

## Next work

Continue extracting and translating source-backed per-unit input quantities, cycle/yield, cost, stage prices, capacity, loss, processing and downstream retail/food-service economics across the remaining 60 commodities and relevant tiers. Keep product form, actor, denominator, period and geography aligned; do not fill unknown empirical values with guesses.
