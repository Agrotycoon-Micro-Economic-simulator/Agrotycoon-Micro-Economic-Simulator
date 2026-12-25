# Commit report — BPS livestock enterprise census translation

Date: 2026-12-25
Branch: feat/production-tier-taxonomy
Code/test SHA: fbf459ac99811adc1fbb471d03f0a328474dea36
Parent: 5451069a03ba12b715264846b853a05786d815bf
GitHub Actions: run 51777314371 — success on exact SHA

## Source

Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, Newsletter Pusdatin Edisi Februari 2026, printed pages 6–7, summarizing BPS's 2025 census for enterprise conditions in 2024. Primary BPS publication metadata: Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2024 (released 15 July 2025).

## Implementation

- Extended `js/livestock_cost_structure.js` with `livestockEnterpriseCensus2024` evidence, source metadata, national/company metrics, and two species cost profiles.
- Reused existing `AgroUnitEconomics.allocatePublishedCostStructure`; no replacement engine or new price/recipe engine.
- Extended existing `js/commodity_evidence_crosswalk.js` to expose the census evidence on sapi_potong, kambing and domba. Only cattle and goat receive cost profiles; domba has activity counts only. Cattle is a contextual mapping to sapi_potong, not dairy.
- Added source record `PUSDATIN-BPS-LIVESTOCK-CENSUS-2024` with 10 claims. Registry now has 42 source records; recipes remain 0.
- Added regression coverage for source lineage, enterprise scope, mapping constraints, cost-share allocation, source counts and non-runtime status.

## Data integrity

- Enterprise counts by species overlap; they are not unique establishment totals.
- Cost share values are not nominal HPP and are kept separate from SEP 2024 and Renstra 2024 cost profiles.
- Cattle source category mapping is contextual.
- The last Rp1.13 million annual liveweight-gain value has no explicit species label and remains unassigned.
- Rupiah annual liveweight-gain values are not kg of gain.
- Rounded national financial aggregates are not used for precise margin calculation.
- All new claims remain research_only; no recipe, yield, FCR, physical conversion, price, game parameter, or runtime value is promoted.

## Tests and CI

Exact-SHA run 51777314371 passed on fbf459ac99811adc1fbb471d03f0a328474dea36. All configured steps passed, including the new livestock census/cost-structure regression, all standalone tests, browser smoke and E2E.

Intermediate attempts:
- 2181bfbe8c75d1f01b1415932a75d4d202196632 — failed new regression due missing crosswalk source-key association and exact floating-point comparison.
- 5451069a03ba12b715264846b853a05786d815bf — failed new regression due exact floating-point comparison.
These were test expectation issues; the source/runtime validation rules were not weakened. Final exact-SHA verification is run 51777314371.

## Non-changes

- TODO percentages unchanged.
- No owner decisions changed.
- No recipe or nominal HPP created.
- No physical yield, FCR, conversion, price floor/ceiling, game anchor, or runtime market parameter changed.
- No government/fiscal, stock, cash, or accounting posting changed.

## Next

Continue extracting per-unit costs, production inputs, cycle duration, physical yield, losses, capacities, machine CAPEX, maintenance, and downstream product/retail economics from sources whose species, process, scale, geography and denominator match. Keep the parallel government/fiscal workstream active.