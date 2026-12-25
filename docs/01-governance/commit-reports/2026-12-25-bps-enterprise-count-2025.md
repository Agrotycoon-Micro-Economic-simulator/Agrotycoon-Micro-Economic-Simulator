# Commit report — BPS 2025 livestock enterprise-count integration

Date: 2026-12-25
Branch: feat/production-tier-taxonomy
Commit: 808fd6de0df8706f1284523f31a794b8c21aa84c
Parent: 139e3e84824b81ebacdac8330e36f45561e58fd2
GitHub Actions: run 51779087045 — success on exact SHA 808fd6de0df8706f1284523f31a794b8c21aa84c; all configured steps passed.

## Source
BPS, *Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2025*, catalogue 5303007 / publication 05100.26017, released 15 July 2026. Official BPS statistical table: *Jumlah Perusahaan Peternakan Ternak Besar dan Ternak Kecil Menurut Badan Hukum/Usaha, 2025*.

## Integrated observation
- Total establishments: 200.
- PT/CV/Firma: 187; BUMN: 3; cooperatives: 2; foundations: 8.
- Dash categories (individual and other) remain null/not reported.
- Status active/inactive, cultivation/breeding, species-level counts, production, per-unit costs, yield and prices are not supplied by this table and remain null.

## Implementation
- Extended existing AgroLivestockCostStructure module with enterpriseCensus2025.
- Exposed the same object through REAL_ECONOMIC_DATA.livestockEnterpriseCensus2025 and the existing global commodity crosswalk snapshot.
- Extended the existing BPS source record with two claims and added regressions.
- Registry source count remains 42; recipe count remains 0.

## Guardrails
All claims remain research_only; runtimeEligible:false; gamePriceTranslationAllowed:false. No species alias, per-unit cost, HPP, yield, price, floor/ceiling, game anchor, inventory quantity, or fiscal posting is created. TODO percentages unchanged.

## Tests and CI
Exact-SHA run 51779087045 passed on 808fd6de0df8706f1284523f31a794b8c21aa84c. All configured job steps passed: market/NPC/accounting, Library staging, government document registry and integrity/reconciliation, owner approval resolver, inflation, fiscal ledger/adapter, livestock benchmark guards, livestock cost-structure regression, standalone suites, browser smoke and E2E.
