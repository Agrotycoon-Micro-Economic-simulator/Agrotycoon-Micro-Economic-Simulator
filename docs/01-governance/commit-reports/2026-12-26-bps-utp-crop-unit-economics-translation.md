# Commit report — BPS UTP crop unit-economics translation

Date: 2026-12-26
Branch: feat/production-tier-taxonomy
Source: BPS SEP 2024, Tables 2.1, 2.2, 2.3 and 2.7
Source record: BPS-SEP-2024-UTP-CROP-COST
Implementation: existing `buildUtpCostScalePreview` in `js/commodity_evidence_crosswalk.js`

## Translation

For four exact runtime mappings (padi, jagung, bawang merah, cabai rawit), each reported cost component per hectare is divided by the same table's physical yield in kg/ha to derive component cost per kg. Component cost shares are calculated against the reported total production cost and are not normalized. The existing cost/yield scale to the game's 4 m² area remains.

The preview now exposes:
- `costComponentsRpPerKg`
- `costComponentSharesPct` and `costComponentShareSumPct`
- `sourceCostComponentsSumRpPerKg`
- component cost/kg vs aggregate cost/yield ratio difference
- the explicit derivation method and existing product-form gate

## Source integrity

- Published BPS cost/kg and aggregate total-cost/yield ratio remain separate; these are different statistical aggregates and are not reconciled by overwriting either.
- Padi cost components reconcile to the published total. Jagung, bawang merah and cabai rawit component sums each exceed the published total by Rp10; preserve the discrepancy.
- Component shares are not forced to 100%.
- Product forms remain exact. Cabai hijau/large/curly red-chili research forms are not merged into the generic runtime red-chili row.
- Kelapa UTP's denominator is per 100 trees and remains unscaled. The permanent owner benchmark D-001 is untouched.

## Runtime boundary

This is a derived source-based farm-gate cost structure, not a complete downstream HPP. `runtimeCostApplied:false`, `hppEligible:false`; no game price, recipe, physical yield, stock, or runtime cost is promoted. TODO percentages remain unchanged.

## Verification

Implementation SHA `1af5173bf247c051446faec355c9cf1e356da5c9` passed exact-SHA GitHub Actions run `51926426317`. A follow-up test precision adjustment is in SHA `1d3856e24eedd434a1a98186dfc23d11fffa20c3`; exact-SHA run `51926577111` also passed all configured Node regression, Library staging, government/fiscal suites, standalone tests, browser smoke and E2E.
