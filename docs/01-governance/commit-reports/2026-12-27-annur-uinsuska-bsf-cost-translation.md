# Commit report — An-Nur and UIN Suska BSF cost translation

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Code/test SHA: `0e28768e2561bbf528e41f38839cbb1eb67e638a`  
Research-data SHA: `a5259ef17f5ed43cad86186700792b464e0b01ff`  
Exact-SHA GitHub Actions run: `52077746907` — **SUCCESS**

## Scope delivered

### 1. An-Nur Ngrukem generic BSF pellet feed

- Extended existing `broilerAcademicEvidence.bsfBusinessCases` source case in `js/livestock_cost_structure.js` with fixed/variable components, detailed substrate/bran/milk-powder/packaging quantities and amounts, fixed-cost asset depreciation list, monthly depreciation basis, process stages, facility areas, two permanent workers, reported BEP revenue and R/C ratio.
- Crosswalk derives conditional arithmetic per kg and per 250g package:
  - Cost Rp50,825.76/kg and Rp12,706.44/package.
  - Revenue Rp80,000/kg and Rp20,000/package.
  - Gross surplus Rp29,174.24/kg and Rp7,293.56/package.
  - Variable cost Rp35,340/kg; fixed cost Rp15,485.76/kg.
- The arithmetic is explicitly not comparable HPP because the source says depreciation is calculated per month, but the fixed-cost period is not reconciled to the 200-package output/variable-cost observation.
- Preserved BEP abstract 69.35 packages vs body 69.35kg; BEP revenue Rp1,386,991. Package interpretation is supported by near-match to 69.35 × Rp20,000 = Rp1,387,000, but conflict remains.
- Source detail rounding differences preserved: fixed-cost total Rp774,287.90 vs rounded Rp774,288; depreciation item values sum Rp61,787.92 vs table total Rp61,787.90.

### 2. UIN Suska household BSF cultivation

- Extended the existing source case with 40-day cycle, 10kg batch, five-tier cage 70×166×200cm, 27–30°C, 60–70% RH, life-cycle process and equipment.
- Translated reported simple cost to per-kg components: maggot eggs Rp2,500/kg; variable overhead Rp3,500/kg; fixed overhead Rp400/kg; reported direct labor Rp0/kg.
- Compared own-production cost Rp6,400/kg with market-purchase reference Rp8,000/kg, yielding Rp1,600/kg or 20% avoided purchase cost. This is not sales revenue.
- Explicitly blocks annualization, labor opportunity cost omission, incomplete substrate collection/logistics, and fresh/dry product-basis ambiguity. Target remains fish feed, not broiler ration.

## Files changed

- `js/livestock_cost_structure.js`
- `js/commodity_evidence_crosswalk.js`
- `tests/broiler-academic-translation.test.js`
- `.github/workflows/targeted-regression.yml` (adds syntax check for livestock cost structure)
- `docs/02-research/market-intelligence/BSF_ANNUR_AND_UINSUSKA_COST_TRANSLATION_2025_2026.md`
- `docs/02-research/market-intelligence/README.md`
- `docs/01-governance/TODO.md`
- `docs/handoff/2026-12.md`

## Verification

Exact-SHA Actions run `52077746907` on code/test SHA `0e28768e2561bbf528e41f38839cbb1eb67e638a`: **SUCCESS**.
- Node test-runner suites and focused translation regression: passed.
- All standalone Node regressions: passed.
- Syntax checks for `real_economic_data.js`, `livestock_cost_structure.js` and `commodity_evidence_crosswalk.js`: passed.
- Livestock housing/waste and feed machinery regression: passed.
- Browser smoke and all configured E2E checks: passed.

Earlier attempts failed because the newly expanded UIN Suska branch omitted its pre-existing `grossSpreadRpPerKg` output. The field was restored and the corrected exact-SHA run passed; no source observation was modified to force a test.

## Governance

- No task progress percentage was increased.
- Translation readiness remains **0/60**; fully validated Tier 1–4 models remain **0/60**.
- No runtime HPP, game price, feed BOM, nutrient formula, fresh/dry conversion, substrate price, labor rate, CAPEX/depreciation schedule or game parameter was approved or promoted.
- Existing crosswalk and evidence registry only were extended; no replacement engine or gameplay/UI implementation was added.
