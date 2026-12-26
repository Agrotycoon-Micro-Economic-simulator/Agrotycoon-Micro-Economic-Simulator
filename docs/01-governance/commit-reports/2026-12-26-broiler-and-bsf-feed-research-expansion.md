# Research expansion report — broiler operations, economics and BSF feed — 2026-12-26

## Registry delta

- Starting registry: 98 source records / 0 recipes.
- Added 3 YouTube/vidIQ videos, 4 peer-reviewed broiler economics studies, and 6 BSF/maggot production/feeding studies.
- Current registry at tested SHA: **111 source records / 0 recipes**.

## Main evidence

1. Three video case studies: 12,000-bird self-reported farm, rental Rp1,000/bird/period with a 13-period commitment, feed phases and brooding observations, plus closed-house equipment. Contradictory mortality/cycle claims and vendor energy-savings claims are blocked.
2. Four academic broiler economics studies: Sragen per-bird costs and partnership model; Banjarmasin 180,000-bird open/closed comparison; Malang FCR/cost-share study; West Sumatra CAPEX, depreciation, BEP, R/C and sensitivity matrix.
3. Three BSF feed production cases: poultry-feed business in Jember (HPP Rp11,655/kg, investment Rp27.368m, 50 kg/day); generic pellet case (50 kg/run, total cost Rp2.541m, BEP unit conflict); household maggot cultivation (10 kg/40-day batch, Rp6,400/kg, family labor zero and product form unclear).
4. Three broiler feeding trials: Udayana 2024 (3/6/9% inclusion, FCR means 1.740/1.700/1.532/1.512); Udayana 2025 (1/2/3% supplement, non-significant adverse FCR trend); Andalas 2026 (0–15% fishmeal substitution, no significant performance effect).

## Integration and gates

- All new source records are claim-level linked and research_only or blocked.
- No recipe rows created. No complete nutrient-balanced feed BOM or batch-specific maggot nutrient analysis is available.
- No FCR, mortality, cycle, feed price, HPP, CAPEX, depreciation, rental rate, inclusion level or housing multiplier promoted to runtime.
- Conflicting table arithmetic, source units, study designs, product forms and cost-period bases are preserved rather than silently normalized.
- AT-006 remains 15%, with 0/60 fully validated Tier 1–4 economic models. AT-021 remains 65%; AT-043 remains 15% pending broader commodity and platform coverage.

## CI

- Tested code/data SHA: `9072feda06976c45b140d6e52b1745639f95a2d4`.
- Exact-SHA Actions run `51913066682`: **SUCCESS**, including standalone Node regression and browser/E2E.
