# Commit report — BSF broiler feeding-trial comparative translation

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Code/test SHA: `7da92bf43f27810119d980a6c2030836adc30967`  
Exact-SHA GitHub Actions run: `52078818248` — **SUCCESS**

## Scope completed

Translated the three existing broiler BSF feeding trials into treatment-vs-control comparisons within each study. No new engine was created; the existing `AgroLivestockCostStructure` evidence registry and `buildBroilerAcademicTranslationPreview` crosswalk were extended.

1. **Udayana 2024:** added source-reported body-weight gain for P0–P3 and transcribed the Table 4 significance superscript groups separately for final body weight, gain, feed intake, FCR and performance index. The P3 FCR group “bc” overlaps P2 “b”; it is not treated as different from P2.
2. **Udayana 2025:** retained full-precision FCR means (1.884192, 2.058231, 2.142625, 2.245357) instead of rounded display values; retained feed intake and gain per bird over the treatment period.
3. **Andalas 2026:** retained weekly per-bird feed intake and gain, FCR, per-bird IOFC, and the fish-meal substitution levels separately from final-ration BSF inclusion percentages.
4. **Crosswalk:** added same-study zero-inclusion-control deltas and percentage deltas for available metrics. Missing metrics remain null. Study source URL/locator, design, species/strain, trial duration, treatment period, product form and measurement basis are exposed alongside the comparisons.
5. **Tests:** expanded `tests/broiler-academic-translation.test.js` to verify denominators, design metadata, statistical groups, comparison arithmetic, missing IOFC in Udayana 2025, and research-only gates.
6. **Research-data integrity:** the focused regression now reads the research JSON and asserts that its source-reported 2024 gains/statistical groups, 2025 full-precision FCR values and Andalas IOFC values match the existing translated evidence registry.
7. **Research documentation:** added `docs/02-research/market-intelligence/BSF_BROILER_FEEDING_TRIAL_COMPARATIVE_TRANSLATION_2024_2026.md` and indexed it in the market-intelligence README.

## Main translated results

- Udayana 2024 P2/P3 FCR means are 1.532/1.512 against control 1.740; treatment-specific significance groups are preserved from Table 4.
- Udayana 2025 P1–P3 FCR means are 2.058231–2.245357 against control 1.884192; the source reports no significant effect on gain or FCR (P>0.05).
- Andalas 2026 FCR means are 2.02–2.11 against control 2.09; source reports no significant effect on feed intake, gain or FCR. The highest reported IOFC mean is Rp1,097/bird at 11.25% BSF meal inclusion; no IOFC significance test is inferred.
- Cross-study pooling remains prohibited because study design, intervention type, product/ration context and time denominators differ.

## Source validation

Publisher full texts and tables were checked:

- Mahardika, Umiarti & Suarta (2024), *Jurnal Peternakan Tropika* 12(4), pp.21–37; Tables 2 and 4.
- Jalu, Suharsono & Sumadi (2025), *Buletin Veteriner Udayana* 17(4), pp.1285–1293; Tables 1.2–1.3 and discussion.
- Rahmita, Nova & Hellyward (2026), *Andalasian Livestock* 3(2), pp.208–215; Table 1 and discussion.

## Validation and correction log

- First focused test run exposed a strict floating-point equality assertion: an expected delta of 34.06 was represented as 34.0600000000004. The assertion was corrected to use a numerical tolerance; source observations and calculations were not rounded or altered.
- Exact-SHA Actions run `52078818248` on `7da92bf43f27810119d980a6c2030836adc30967` completed **SUCCESS**, including syntax checks, focused broiler/BSF regression with research-JSON consistency assertions, all other configured Node regressions, standalone tests, browser smoke and E2E.
- Earlier intermediate runs failed at the same focused test during development; the final exact-SHA run passed.

## Gates and TODO

- `runtimeEligible=false`, `recipeEligible=false`, `gameParameterApproved=false` and `crossStudyPoolingAllowed=false` remain enforced.
- No FCR default, feed BOM, nutrient formula, inclusion default, HPP, feed price, CAPEX, physical conversion or runtime/game parameter was promoted.
- AT-003, AT-004, AT-006 and AT-021 percentages remain unchanged. Translation readiness remains 0/60; validated Tier 1–4 models remain 0/60.
