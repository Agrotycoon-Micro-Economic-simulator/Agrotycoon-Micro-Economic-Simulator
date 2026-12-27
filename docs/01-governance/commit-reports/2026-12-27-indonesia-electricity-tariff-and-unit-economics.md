# Commit report — Indonesia electricity tariff and unit economics

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Scope:** Official utility cost translation into the existing unit-economics engine.

## Evidence added

- ESDM Regulation No. 7/2024, Annex III: B-1/TR 450 VA, 900 VA, 1,300 VA, 2,200–5,500 VA; B-2/TR 6,600 VA–200 kVA; and B-3/TM/TT WBP/LWBP rules.
- PLN confirmed that Q4 2026 tariffs (October–December) remained unchanged.
- Separate dataset: `data/research/indonesia-business-electricity-tariff-benchmark-2026.json`.
- Canonical source record: `PLN-BUSINESS-ELECTRICITY-TARIFF-Q4-2026`; registry v1.4.0 now contains 129 source records and 0 recipes.

## Existing engine integration

- Extended `js/unit_economics.js`; no new engine was created.
- Added `calculateElectricityBillPreview` and optional `electricityMetersMonthly` scenario records.
- Supports B-1 450 VA/900 VA regular block billing and prepaid rates; B-1 1,300 VA and 2,200–5,500 VA; B-2 6,600 VA–200 kVA.
- Applies the 40-hour minimum-billing formula for eligible regular tariff classes only.
- Electricity bill is included once in variable cost, integrated-chain operating/accounting profit, HPP, gross margin and break-even calculations.
- Upstream meter costs remain in the integrated chain and are excluded from the stand-only view.
- Electricity details expose the tariff class, billing mode, period, kWh, energy charge, fixed load charge, minimum bill, exclusions and source-backed evidence status.

## Explicit limitations

- Q4 2026 rates are period-bound; refresh for the next tariff quarter.
- B-3 WBP/LWBP requires actual WBP/LWBP consumption and PLN K factor; not implemented as a flat rate.
- Actual machine kWh is not supplied by the tariff schedule; it must come from metering or a validated operating schedule.
- Local PPJ, administration, connection and reactive-energy charges are excluded until exact evidence is available.
- Supplier listings are procurement leads only. No supplier quotation, landed CAPEX, machine throughput, dryer energy or warranty was inferred.
- No HPP, production BOM, recipe, cost default or runtime parameter was promoted.

## Validation

- Added unit-economics regression coverage for B-1 block billing, B-2 minimum billing, unsupported B-3, tariff dataset parity and monthly electricity-cost inclusion.
- Registry schema/runtime tests updated for 129 source records.
- Exact-SHA CI result is recorded in STATUS after the run completes.
