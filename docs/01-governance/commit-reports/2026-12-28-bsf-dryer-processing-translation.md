# Commit report — BSF dryer processing translation (2026-12-28)

## Scope
Translate existing BSF dryer research into denominator-preserving processing previews in the existing academic crosswalk.

## Changes
- `js/commodity_evidence_crosswalk.js`: Mungchu et al. 2026 mass-balance and nine-condition energy intensity translation; IPB Al Ghifari 2026 actual/theoretical capacity comparison. All results fail closed for runtime and calibration.
- `tests/broiler-academic-translation.test.js`: assertions for moisture mass balance, per-denominator energy, source-specific capacity ratio, and null energy.
- Canonical source registry already existed in `js/livestock_cost_structure.js`; no new research observations were fabricated.

## Derived results
- Mungchu: 12 kg wet input; 64.83% initial moisture; 10% final moisture target. Under dry-matter conservation: 4.2204 kg dry matter, 4.6893 kg estimated final product, 7.3107 kg water removed.
- At 60°C/10 rpm: 9.35 kWh per batch = 0.7792 kWh/kg wet input, 1.994 kWh/kg estimated dried output, 1.279 kWh/kg water removed.
- IPB: 4 kg actual vs 22.81 kg theoretical batch capacity = 17.54%; kWh/batch and kWh/kg remain null.

## Verification
- Run 52255033340 passed exact SHA `175d35c9c6bd260edecdc4162d39b6b9cf4fe33c`, including focused academic regression, all standalone Node suites, browser smoke and E2E.
- Final field-name correction SHA `659f7deee6c7abd33980c779f8e6684e6aa39ee1` has exact-SHA run `52255108502` pending at report creation.
- Failed intermediate runs 52254882057 and 52254941834 exposed test/mapper field mismatches and were corrected; they are retained in CI history.

## Gates
No recipe, HPP, CAPEX, universal conversion factor, commercial energy benchmark, runtime value, or game parameter promoted. No AT progress percentage changed.


## Final CI reconciliation
- Exact-SHA workflow run `52255108502` on `659f7deee6c7abd33980c779f8e6684e6aa39ee1` completed SUCCESS. All 29 steps passed, including focused academic regression, all standalone Node regression suites, browser smoke and E2E.
