# Commit report — BSF substrate-to-output translation (2026-12-28)

## Scope
Extend the existing broiler/BSF academic crosswalk with denominator-preserving translations of the Indonesia Surabaya–Sidoarjo substrate case and the separate Saudi VFW laboratory trial. No new engine or recipe registry was created.

## Translation
- Fitriana et al. 2025, 14-day cycle: 226.216 t wet substrate; 44.61 t wet larvae / 16.03 t dry larvae; 53.85 t wet frass / 20.72 t dry frass.
- Derived larvae dry matter is 35.94% of wet larvae (64.06% moisture, wet basis); frass dry matter is 38.48% of wet frass (61.52% moisture, wet basis).
- Combined measured outputs: 98.46 t wet and 36.75 t dry. Measured wet outputs are 43.53% of wet substrate input. The arithmetic remainder is 127.756 t; it is explicitly labelled unallocated and is NOT attributed to residue, evaporation, gas, respiration, or process loss.
- Asiry et al. 2026: treatment rows now expose VFW share, substrate reduction, remaining substrate, feed conversion and survival under the reported 1.5 kg substrate / replicate, 200 larvae, 16-day design. At 0/25/50/75/100% VFW, substrate reduction is 67.2/78.7/82.9/89.4/89.4%, while feed conversion is 4.31/6.06/6.99/9.59/9.82 g feed/g gain. These metrics remain separate; substrate reduction is not larval feed conversion.

## Files
- `js/commodity_evidence_crosswalk.js`: derived mass-balance and treatment-level previews; all fail closed for runtime/game-parameter use.
- `tests/broiler-academic-translation.test.js`: regressions for mass balance, wet/dry denominators, arithmetic remainder semantics, treatment rows and metric separation.

## Commits
- Crosswalk implementation: `24e2db8c2d92e043559c715efc80299589e71864`.
- Focused tests: `936d63ebf6d4611ad5a2128412b2f3c836c51cb4`.
- Floating-point output normalization: `d5ad290aa44f5d97666e708d276f6ccb8f100133` (failed CI candidate); normalization correction: `ac2c75686a72e2fba88c9ac2d75d8f0834576149` (current candidate).

## Verification status
- - Exact-SHA GitHub Actions run `52268158338` on `d5ad290aa44f5d97666e708d276f6ccb8f100133` failed at the focused test's strict equality check: JavaScript summed rounded wet output as `98.46000000000001` instead of `98.46`. Syntax checks and all prior workflow steps passed; downstream steps were skipped.
- Corrected derived mass sums and arithmetic remainder by rounding to eight decimal places in candidate `ac2c75686a72e2fba88c9ac2d75d8f0834576149`. Exact-SHA workflow run `52268340609` is in progress. Do not claim success until it completes.
- No task percentage changed. BSF recipe registry remains 133 source records / 0 validated recipes.

## Explicit non-changes
No feed formulation, FCR default, substrate conversion factor, frass selling price, fertilizer credit, HPP, CAPEX, dryer energy coefficient, runtime value, game price, or approved game parameter was created or promoted. The Fitriana frass-price conflict and scaled CAPEX/OPEX limitations remain unchanged.
