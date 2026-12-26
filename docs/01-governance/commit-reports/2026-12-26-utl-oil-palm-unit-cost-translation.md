# Commit report — UTL oil-palm unit-cost translation

Date: 2026-12-26
Source: BPS SEP 2024, Table 4.2, printed page 32
Source dataset: `utlOilPalmBenchmark2024`
Commodity: `kelapa_sawit`
Denominator: per 100 trees harvested by Other Agricultural Holdings (UTL)

## Translation

The source's reported production cost and each cost component are recorded in thousand Rp. The preview converts them to Rp, then divides each component cost per 100 trees by the source's physical output of 12,443.49 kg per 100 trees. Cost shares use the published total production cost as denominator and are not normalized.

## Preserved source distinctions

- Published production cost: Rp13,218,160 per 100 trees.
- Sum of cost components: Rp13,212,480 per 100 trees, Rp5,680 below the published cost.
- Published cost/kg: Rp1,290/kg.
- Aggregate published cost divided by physical output: a separately derived ratio; not substituted for published cost/kg.
- Published income exceeds production less published cost by Rp121,220 per 100 trees.
- Imputation gaps and incomplete economic cost scope remain open.

## Runtime boundary

This is a research-derived UTL unit-cost preview, not complete HPP. No 4 m² area scaling, price, recipe, production yield, inventory or runtime cost parameter is promoted. `runtimeCostApplied:false`, `hppEligible:false`. The separate `kelapa` D-001 owner benchmark is unchanged.

## Verification

Exact-SHA Actions result will be recorded after the source/test commit completes.
