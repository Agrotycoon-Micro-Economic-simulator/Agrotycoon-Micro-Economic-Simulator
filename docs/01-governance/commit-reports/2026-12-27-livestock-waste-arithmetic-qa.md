# Commit report — livestock housing and waste case arithmetic QA

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Pre-work HEAD: `7e4e067a4ec9d202deb0f94bea769d9ebf41cbbc`  
Previous exact-SHA CI: `52069356383` — SUCCESS on `8a4fbe22b1663c8f8ffa7c2d6e1a458b274c6c74`.

## Findings and data changes

- Sleman integrated biogas/compost design: Rp10,266,000/year reported energy savings plus Rp26,980,000/year reported bio-slurry value sum to Rp37,246,000/year. The source separately reports Rp37,246,800/year combined potential. Difference: Rp800/year. Both source values are preserved; the discrepancy is explicitly flagged for review.
- Politala layer close-house design: floor areas 538.2 m² + 772.2 m² = 1,310.4 m². Rp5,804,164,080 / 1,310.4 = Rp4,429,307.14/m², which rounds to the published Rp4,429,307/m².
- Pinrang year-one OPEX remains non-comparable as waste-treatment OPEX because the source includes livestock-feed-related costs.
- Added structured derived checks to the research JSON and expanded the research note with arithmetic and scope caveats. Source-reported values were not overwritten.
- Added regression coverage for the two calculations, research-only flags, preserved source values and unresolved denominators.

## Scope and gates

- AT-044 remains 5%; no progress percentage was increased.
- No per-bird CAPEX, per-kg manure cost, biogas yield, bio-slurry sale revenue, standardized OPEX, runtime value, or game parameter was inferred.
- No gameplay implementation or runtime engine behavior changed.
- Exact-SHA CI for the new regression must be checked after the workflow update; no result is claimed here until available.


## 2026-12-27 follow-up — UNY Ledok Makmur full-text extraction

- Publisher full text retrieved for CENTER 3(1), 2026, DOI 10.21831/center.v3i1.2857. Physical input chain and design dimensions now recorded with page locators: 33 cattle; 7 kg feces/head/day; 231 kg/day; 1:1 water; 0.462 m³/day slurry input; 30-day HRT; 13.86 m³ digester; 35 m² site; fixed dome 3 m × 2 m; covered lagoon 3 m × 2.5 m × 1.85 m; planned biogas 9.24 m³/day.
- Table 4 first-year cost values were transcribed for both designs and component totals reconciled after rounding. Fixed dome Rp68,026,283; covered lagoon Rp69,806,817. These totals include initial capital, maintenance and OPEX, not recurring OPEX.
- Benefit values have multiple source conflicts between abstract and detailed page 11. Both sets, the page's daily arithmetic mismatch and derived annual totals are preserved in JSON and documentation. No source number was overwritten.
- Added case-specific normalizations for capital/head and first-year integrated cost/head and per kg annual feces input. Explicitly not HPP or runtime parameters.
- Remaining technical evidence gaps and runtime gates unchanged. AT-044 remains 5%.
