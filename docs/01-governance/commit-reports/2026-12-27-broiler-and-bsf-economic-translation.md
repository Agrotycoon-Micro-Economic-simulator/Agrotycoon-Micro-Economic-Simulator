# Commit report — broiler and BSF economic translation

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Code/test SHA: `5efd1f1df975f3d44016406ae72e4a2c6bd5725f`  
Research-data SHA: `a5259ef17f5ed43cad86186700792b464e0b01ff`  
Exact-SHA GitHub Actions run: `52077171078` — **SUCCESS**

## Scope delivered

### 1. Broiler West Sumatra per-kg cost composition

- Extended `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js`.
- Four closed/open × small/medium cases now expose source cost shares and derived cost contribution per kg liveweight for feed, DOC, electricity, labor and depreciation.
- Formula: total cost per kg = total cycle cost / liveweight kg per cycle; each category per kg = total cost per kg × published share / 100.
- Rounded total cost/kg: closed-small Rp19,551; closed-medium Rp17,985; open-small Rp19,261; open-medium Rp19,237.
- Source share totals remain 100.00%, 99.99%, 99.99% and 100.01%; the raw sum/delta is preserved. The source notes cost/kg excludes finance costs.
- Added regression assertions for all four cases, share totals, component arithmetic and research-only status.
- Research note: `docs/02-research/market-intelligence/BROILER_WEST_SUMATRA_COST_COMPOSITION_TRANSLATION_2026.md`.

### 2. BSF poultry-feed production and financial model

- Expanded the existing Jember case in `js/livestock_cost_structure.js` with 50 kg/day output, 250 kg/day machine capacity, 240 working days, 4 workers, two batches/day, 90-minute grinding, 6,000 kg/year maggot use and 12,000 kg/year maggot production.
- Crosswalk derives 20% capacity utilization, 12,000 kg/year feed output, Rp2,345/kg gross spread, 20.12% markup on cost, 16.75% gross margin on sales and 0.5 kg reported maggot mass/kg feed output. Maggot moisture basis remains unspecified; the mass ratio is explicitly not a recipe or inclusion rate.
- Added the source's ten-year cashflow table, BEP, NPV, IRR, Net B/C, payback and sales/cost sensitivity scenarios.
- Preserved conflicts between run-rate arithmetic, narrative annual revenue, first-year sales volume and cost values. Preserved the mixed 28% cost-shock indicators (negative NPV but IRR 8% and Net B/C 1.04).
- Research note: `docs/02-research/market-intelligence/BSF_POULTRY_FEED_FINANCIAL_TRANSLATION_2026.md`.

## Verification

- Exact-SHA run `52077171078` on `5efd1f1df975f3d44016406ae72e4a2c6bd5725f`: **SUCCESS**.
- Passed: Node test-runner suites, library staging, government/fiscal regressions, source integrity checks, BPS/Kementan regressions, syntax checks, livestock cost structure, focused broiler/BSF translation regression, housing/waste case studies, machinery snapshot, all standalone Node regression tests, browser smoke and E2E.
- Previous broiler-only code/test checkpoint `f1f601e4e231b0c6d129d6380fd31dcd0915973d` also passed exact-SHA run `52076980123`.
- Earlier test attempt `52076892511` failed only because a strict array comparison treated binary floating-point 99.99000000000001 as different from 99.99. The test was corrected to compare rounded two-decimal display precision; source values and preview arithmetic were not rounded or modified.

## Governance and non-promotion

- No AT-003, AT-004, AT-006 or AT-021 percentage was raised.
- Translation readiness remains **0/60**; fully validated Tier 1–4 models remain **0/60**.
- No runtime price, HPP, recipe/BOM, yield, physical conversion, CAPEX, depreciation schedule, finance/loan contract, maggot inclusion percentage or other game parameter was promoted.
- Existing engines only were extended. No replacement engine or gameplay/UI implementation was introduced.
