---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-26
current_branch_head: f4404ba4741a2b3c6703aef8fa46bb416f272e97
latest_code_test_sha: 0968f761edabc496fa1ab61bd2d22df5366f1f25
latest_research_data_sha: 0968f761edabc496fa1ab61bd2d22df5366f1f25
latest_ci_run_id: 51905829116
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-5.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-26.md
---

# Agrotycoon — current status

## 1. Verified checkpoint — 26 December 2026

- Active branch: `feat/production-tier-taxonomy`. Current branch HEAD `f4404ba4741a2b3c6703aef8fa46bb416f272e97` is documentation-only after the tested data/test commit.
- Latest exact-SHA code/test: `0968f761edabc496fa1ab61bd2d22df5366f1f25`. GitHub Actions run `51905829116`: SUCCESS; all 20 configured steps passed, including registry/schema/runtime, standalone suites, browser smoke and E2E.
- Research registry v1.4.0: **77 source records / 0 recipes**.
- Kementan *Statistik Harga Komoditas Pertanian 2025*: Tables 5.1–5.5 extracted for historical 2020–2024 data. Table 5.1 has 25 national product series; Tables 5.2–5.5 have 38 province rows each plus national aggregates. All product forms, stages, units and NULLs are retained. AT-040 progress: **11% (5/47 tables)**.
- Kementan prices are historical consumer-stage observations, not producer/farmgate prices, current quotes, owner transactions, or automatic game prices. Beras is not mapped to raw padi; kacang hijau remains unmapped; jagung pipilan and kedelai remain consumer-stage only. NTT soybean 2024 Rp2.078/kg (-88,94%) is retained as printed and flagged for independent cross-check.
- All new Kementan claims remain `research_only`, except the NTT anomaly disclaimer (`blocked`). No game price, basePrice, floor/ceiling, HPP, recipe, FCR, physical conversion, or runtime quote was promoted.
- Coverage: 60/60 price-evidence rows and 60/60 annual-production rows. This is not completion: `translationReady=0/60`; complete validated Tier 1–4 economic models = **0/60**.

## 2. Active priorities and open gates

| ID | Work | Progress | State |
|---|---|---:|---|
| AT-040 | Extract Kementan consumer-price Tables 5.6–5.47 and map product form/stage/geography | 11% | in progress |
| AT-041 | Direct official-PDF verification for BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 | 50% | in progress |
| AT-042 | Numeric extraction of BPS 2025 producer-price tables | 25% | in progress |
| AT-043 | Timestamped YouTube/vidIQ/social-media transcript verification | 15% | in progress |
| AT-006 | Complete validated Tier 1–4 economic models for 60 commodities | 0/60 | blocked by evidence/translation gates |

The authoritative task register is `docs/01-governance/TODO.md`. Detailed daily work, source locators, prior CI outcomes and historical checkpoints are in `docs/handoff/2026-12.md` and the archive referenced above.

## 3. Governing rules

- Research observations are source evidence; game parameters are separately translated outputs. Never copy research prices directly into game prices.
- Preserve source unit, product form, geography, period, market stage and evidence class. Unknown values remain `null`; never fabricate, interpolate, smooth or substitute without an approved method.
- Separate official observations, owner business records, derived indicators, technical demonstrations, secondary claims, scenario assumptions and game parameters.
- Runtime promotion requires owner approval, source/claim lineage, exact product identity, compatible unit and market stage, period/geography fit, translation contract and passing tests.
- Do not create a replacement engine. Extend the existing economic, production, accounting, government and market engines only after their data contracts pass.
- D-001 coconut benchmark is immutable: coconut obat Rp13.000/butir direct consumer; 1 coconut → 4 glasses; es kelapa Rp5.000/glass all-in including cup/plastic, palm sugar, ice and labor; harvest labor Rp500/coconut is a separate HPP component. Do not recalibrate this anchor from national averages.
- D-009 null/proxy/fallback gate remains active. No fallback to unrelated commodity forms or market stages.
- Economic data maturation takes priority over new UI/gameplay expansion. Existing architecture and approved decisions must not be replaced or silently simplified.

## 4. Key references

- Decisions: `docs/01-governance/DECISIONS.md`
- Task register: `docs/01-governance/TODO.md`
- Monthly handoff: `docs/handoff/2026-12.md`
- Economic data translation protocol: `docs/contracts/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`
- Game system translation contract: `docs/contracts/GAME_SYSTEM_TRANSLATION_CONTRACT.md`
- Latest commit report: `docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-5.md`
- Kementan provincial consumer-price data: `data/research/kementan-consumer-price-provincial-2020-2024.json` and `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-4-5-5.json`

