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
