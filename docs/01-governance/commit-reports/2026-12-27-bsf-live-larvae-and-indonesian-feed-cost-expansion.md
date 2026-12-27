# Commit report — BSF live-larvae and Indonesian feed-cost evidence expansion

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Code/test SHA:** `3adb2b447900bc207c8b0f7f9f2004e635350902`  
**GitHub Actions:** [Run 52081177212 — SUCCESS](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/52081177212)

## Scope completed

Expanded the BSF broiler evidence dataset from five to eight feeding trials and extended the existing research-only crosswalk. No new production engine or runtime feed formula was created.

### Three additional feeding trials

1. **Dörper et al. 2024 — Netherlands:** 1,728 slow-growing Hubbard JA757 broilers, nine treatment groups and eight replicate pens. Separates live larvae, meal+oil, meal-only and oil-only at 5%/10% replacement of daily dry-matter feed intake. Live larvae sample moisture was 67.6%, true protein 39.2% DM and crude fat 26.9% DM. The derived 3.086 kg fresh larvae/kg DM factor is specific to that pooled sample. Numeric FCR means remain null because the paper reports the treatment ranking graphically.
2. **Brah et al. 2025 — Niger:** 80 COBB 500 broilers, 21 days old at start, 28-day trial; 3/6/9 g live larvae per bird per day. Feed intake and FCR were not significantly affected; live body weight and ADG increased significantly. Exact treatment means are not available in the accessible article page and remain null.
3. **Permana et al. 2024 — IPB, Indonesia:** 200 Cobb broilers, four groups, 35 days. Finisher treatments used 7.5% and 15% BSF meal. R1 is the matched 0% BSF mixed-ration control; R0 is a separate all-commercial-finisher benchmark. Whole-trial FCR means are 1.66 (R1), 1.63 (R2) and 1.58 (R3), with no significant FCR difference. The study assumes BSF meal price equals soybean meal price; it is not an observed BSF market quotation.

## Economic translation and source caveats

- IPB finisher-feed cost per kg: R1 Rp5,804; R2 Rp5,721; R3 Rp5,638. Article text reductions (1.25%, 2.51%) differ from table arithmetic (1.43%, 2.86%); both are preserved.
- Total feed cost per bird: R1 Rp21,043; R2 Rp21,424; R3 Rp20,505. R2 therefore costs more per bird despite a lower finisher price/kg. Feed quantity and per-bird cost remain linked.
- IOFCC per kg live weight is stored separately from Andalas IOFC per bird. Crosswalk units and metric names do not merge them.
- Dörper fresh/dry conversion is sample-specific and not a universal coefficient.
- Brah live-larvae doses remain g/bird/day, not percent of ration.
- Udayana, Andalas, UB, Lithuania and the three added trials remain separate; no cross-study FCR pooling or universal inclusion recommendation is allowed.

## Files and integration

- Research JSON: `data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json` — eight feeding trials, one AME/nutrient assay, one international model-based economic study, three BSF business cases.
- Canonical source registry: `data/production/recipe-registry.json` — v1.4.0 now has **118 source records / 0 recipes**.
- Evidence registry: `js/livestock_cost_structure.js` — eight feeding trials and separate nutrient/economic evidence collections.
- Crosswalk: `js/commodity_evidence_crosswalk.js` — explicit `controlTreatmentId`, study-specific comparison basis, daily/weekly/trial metrics, finisher and total feed cost deltas, and separate IOFC/IOFCC.
- Research note: `docs/02-research/market-intelligence/BSF_BROILER_FEEDING_TRIAL_COMPARATIVE_TRANSLATION_2024_2026.md`.
- Regression coverage: `tests/broiler-academic-translation.test.js`, `tests/livestock-cost-structure.test.js`, `tests/production-recipe-registry-runtime.test.js`, and `tests/production-recipe-registry-schema.test.js`.

## Verification

Exact-SHA GitHub Actions run **52081177212** passed:
- source syntax checks;
- focused broiler academic translation and FCR envelope regression;
- canonical registry runtime and schema regression;
- all standalone Node regression tests;
- browser smoke and end-to-end regression tests.

The earlier broad `tests/commodity-evidence-crosswalk.test.js` historical 26/48 trial failure remains a separate unresolved task; this report does not claim that suite is clean.

## Gates retained

- `runtimeParametersPromoted=false`
- `recipesCreated=0`
- no game-price, HPP, local BSF meal price, nutrient-balanced BOM, fresh/dry universal conversion, CAPEX, feed-cost saving or runtime FCR was approved.
- 60-commodity Tier 1–4 completion remains 0/60; no progress percentage was increased by this research addition.

## Next research work

Prioritize batch-specific digestible amino acids, chitin, substrate-to-larvae yield, mortality/yield through processing, fresh-to-dry mass balance across substrates, energy and labor cost for drying/defatting/milling, and independently observed Indonesian BSF meal/live-larvae supplier prices. Preserve source-specific trial denominators and do not calibrate a game ration until the nutrient and local cost matrix is complete.
