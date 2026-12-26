---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-26
latest_code_test_sha: b2a1413fc4abfdad2f22c3c3e80ece4e299bcb9e
latest_research_data_sha: b2a1413fc4abfdad2f22c3c3e80ece4e299bcb9e
latest_ci_run_id: 51908516289
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-47.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-26.md
---

# Agrotycoon — current status

## 1. Verified checkpoint — 26 December 2026

- Active branch: `feat/production-tier-taxonomy`.
- Latest code/test SHA: `b2a1413fc4abfdad2f22c3c3e80ece4e299bcb9e`. Exact-SHA GitHub Actions run `51908516289`: **SUCCESS**. All 23 configured steps passed, including market/NPC/inventory accounting, Library staging gates, government/fiscal regressions, standalone Node suites, Playwright/Chromium setup, browser smoke and E2E.
- Current branch HEAD is a documentation-only descendant of the latest tested code/data SHA; fetch the branch ref before any new write. No code or research values changed after the tested SHA.
- Research registry v1.4.0: **96 source records / 0 recipes**.
- Kementan *Statistik Harga Komoditas Pertanian 2025*: **Tables 5.1–5.47 complete (47/47)**. The reference observations are annual averages for **2020–2024**, not current 2025 prices. Table 5.1 contains 25 national product series. Tables 5.2–5.47 contain 46 province tables: 45 have 38 visible rows; Table 5.33 has 37 visible rows because source row number 33 is absent. National aggregates, source units, product forms, stage, geography, published growth and NULLs are retained.
- Source-quality exceptions are preserved rather than silently repaired: Table 5.26 (wortel) duplicates every province/year and national value from Table 5.9 (bawang merah); Table 5.33 skips source row 33 and prints -100% growth alongside unavailable prices; Table 5.21 has a period-title/column mismatch; the petai table is printed as 2.22 between 5.21 and 5.23; Table 5.46 labels powdered milk in Rp/10 butir; other extreme values remain flagged for independent cross-check.
- Exact catalogue mapping is used only where product identity and stage fit. Unmatched forms remain source-only; no proxy alias is introduced.
- All new Kementan claims remain `research_only`, except explicit anomaly disclaimers marked `blocked`. **No game price, basePrice, floor/ceiling, HPP, recipe, FCR, physical conversion, inventory value, or runtime quote was promoted.**
- Coverage remains distinct from model completion: 60/60 catalogue price-evidence and annual-production rows do not imply validated unit economics. `translationReady=0/60`; fully validated Tier 1–4 economic models remain **0/60** (AT-006 design/model work is still in progress).

## 2. Active priorities and open gates

| ID | Work | Progress | State |
|---|---|---:|---|
| AT-040 | Extract and classify Kementan consumer-price Tables 5.1–5.47 | 100% | done |
| AT-041 | Direct official-PDF verification for BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 | 50% | in progress |
| AT-042 | Numeric extraction of BPS 2025 producer-price tables | 25% | in progress |
| AT-043 | Timestamped YouTube/vidIQ/social-media transcript verification | 15% | in progress |
| AT-006 | Complete validated Tier 1–4 economic models for 60 commodities | 15% task progress; 0/60 validated | in progress |

The authoritative task register is `docs/01-governance/TODO.md`. Detailed source locators, anomalies, commit lineage and next steps are in `docs/handoff/2026-12.md`.

## 3. Governing rules

- Research observations are source evidence; game parameters are separately translated outputs. Never copy raw research prices into game prices.
- Preserve source unit, product form, geography, period, market stage and evidence class. Unknown values remain `null`; never fabricate, interpolate, smooth or substitute without an approved method.
- Separate official observations, owner business records, derived indicators, technical demonstrations, secondary claims, scenario assumptions and game parameters.
- Runtime promotion requires owner approval, source/claim lineage, exact product identity, compatible unit and market stage, period/geography fit, translation contract and passing tests.
- Do not create a replacement engine. Extend the existing economic, production, accounting, government and market engines only after their data contracts pass.
- The immutable owner coconut benchmark remains separate from national consumer/producer statistics. Do not recalibrate owner data from national averages.
- D-009 null/proxy/fallback gate remains active. No fallback to unrelated commodity forms or market stages.
- Economic data maturation takes priority over new UI/gameplay expansion. Existing architecture and approved decisions must not be replaced or silently simplified.

## 4. Key references

- Decisions: `docs/01-governance/DECISIONS.md`
- Task register: `docs/01-governance/TODO.md`
- Monthly handoff: `docs/handoff/2026-12.md`
- Economic data translation protocol: `docs/03-economic-translation/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`
- Kementan official-statistics index: `docs/02-research/official-statistics/README.md`
- Kementan machine-readable observations: `data/research/kementan-consumer-price-provincial-2020-2024*.json`
- Full extraction report: `docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-47.md`
- Per-commit reports: `docs/01-governance/commit-reports/2026-12-26-<sha7>.md`
