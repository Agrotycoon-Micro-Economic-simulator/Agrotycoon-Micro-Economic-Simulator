# Commit report — broiler and BSF evidence-to-unit-economics translation

Date: 2026-12-26
Branch: feat/production-tier-taxonomy
Translation implementation commit: 90a19b244f6ef2df536463a7c85973fef36e7238
Follow-up test correction: `8412be9c18558013721cb949d52d70461f542a56`
Research registry at source intake: v1.4.0, 111 source records, 0 recipes

## Scope

Translated existing claim-level broiler and BSF research into denominator-preserving previews exposed through the existing `AgroCommodityEvidenceCrosswalk`. The existing `AgroUnitEconomics.previewPublishedCostPerDenominatorHead` is reused for per-bird normalization. No new engine or competing translator is created.

## Derived outputs

- Sragen (two farms): fixed cost, variable cost, total cost, revenue and published income per bird per cycle; source rounding/conflict fields retained.
- Banjarmasin: closed/open production measures, with the paper's non-significance findings preserved; no universal closed-house multiplier.
- Malang: FCR and cost-share ranges exposed; nominal costs remain unnormalized because bird-count and period denominators are absent.
- West Sumatra: four housing/scale cases derive revenue, variable cost, depreciation and total cost per kg liveweight per cycle. Published gross-profit differences of -Rp10,250 and +Rp3,960 remain explicit.
- BSF poultry-feed business: 50 kg/day output, 250 kg/day machine capacity, 20% utilization, HPP Rp11,655/kg, selling price Rp14,000/kg, spread Rp2,345/kg, markup 20.12%, gross margin 16.75%, modeled investment Rp27,368,000.
- Generic An-Nur pellet: 50 kg/run, derived HPP Rp50,825.76/kg (Rp12,706.44/250 g package), selling price Rp80,000/kg (Rp20,000/package). BEP unit conflict (69.35 packages vs 69.35 kg) and unknown cost period remain.
- Household maggot: 10 kg/40-day batch, Rp64,000/batch or Rp6,400/kg; zero family labor is not economic zero, substrate logistics are incomplete, and target use is fish feed.
- Three feeding trials: treatment-specific inclusion/FCR values retained independently; no universal inclusion percentage or nutrient-balanced broiler BOM inferred.

## Boundaries

All results are derived research previews only: `runtimeEligible:false`, `gameParameterApproved:false`, `recipeEligible:false`. No game price, floor/ceiling, HPP runtime value, FCR default, recipe/BOM, physical conversion, CAPEX asset, depreciation schedule, market quote or save state is promoted. Source observations are not mutated. TODO percentages remain unchanged; AT-006 remains 0/60 complete validated Tier 1–4 models.

## Verification

The first implementation commit `90a19b244f6ef2df536463a7c85973fef36e7238` failed run `51925851632` because the test insertion contained escaped newline characters. Follow-up commit `f3a51d20e4514834d7ba2798ad14dd386b3e3929` failed run `51925971168` on the same malformed test line. Corrective commit `8412be9c18558013721cb949d52d70461f542a56` passed exact-SHA Actions run `51926022280`: all configured Node regression, Library staging, government/fiscal suites, standalone tests, browser smoke and E2E passed. The test was corrected and the crosswalk output field was added; no production acceptance gate was weakened.

## Remaining work

Continue translating already-curated research by existing crosswalk and unit-economics contracts: other livestock/commodity cost profiles, annual output and productivity, crop cost/yield normalization, downstream recipes only when full quantities and mass balance exist, and price corridors only when independent game anchors and owner approval are available.
