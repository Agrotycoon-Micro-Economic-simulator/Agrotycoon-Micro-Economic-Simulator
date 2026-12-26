---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-26
latest_code_test_sha: 461213124346ad5cbe26172301245db55b5dc396
latest_research_data_sha: 461213124346ad5cbe26172301245db55b5dc396
latest_ci_run_id: 51910469687
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-26-kementan-livestock-price-tables-3a1-3b3.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-26.md
---

# Agrotycoon — current status

## 1. Verified checkpoint — 26 December 2026

- Active branch: `feat/production-tier-taxonomy`.
- Latest code/test SHA: `461213124346ad5cbe26172301245db55b5dc396`. Exact-SHA GitHub Actions run `51910469687`: **SUCCESS**, including standalone Node regression and browser/E2E.
- Current branch HEAD is a documentation-only descendant of the latest tested code/data SHA; fetch the branch ref before any new write. No code or research values changed after the tested SHA.
- Research registry v1.4.0: **98 source records / 0 recipes**.
- Kementan *Statistik Harga Komoditas Pertanian 2025*: **Tables 5.1–5.47 complete (47/47)**. Observations are annual averages for **2020–2024**, not current 2025 prices. Table 5.1 contains 25 national product series. Tables 5.2–5.47 contain 46 province tables: 45 have 38 visible rows; Table 5.33 has 37 visible rows because source row number 33 is absent.
- Supplementary official Kementan *Statistik Peternakan dan Kesehatan Hewan 2025* data is now transcribed: producer Tables 3A.1–3A.3 (live cattle, live broiler, layer eggs; selected province coverage 16/14/15) and consumer Tables 3B.1–3B.3 (beef, broiler meat, layer eggs; 34 provinces). These are also 2020–2024 historical averages, not 2025 observations.
- Producer-price footnotes attribute Tables 3A.1–3A.3 to Ditjen PKH; technical note 6 additionally mentions PIHPS download. This attribution nuance is preserved and blocked from exclusive interpretation. Consumer Tables 3B.1–3B.3 are attributed to Bank Indonesia and describe final retail transactions.
- 2024 BI consumer values differ from BPS-attributed Tables 5.41–5.43: beef +5.48%, broiler meat -12.92%, layer eggs -8.05%. Preserve both sources and their 34- versus 38-province frames; do not average or substitute.
- AT-041 remains open: official BPS *Indikator Pertanian 2024* page metadata and exact download endpoint are verified (publication 05100.25018; catalogue 5102001; 17 October 2025; PDF 19.86 MB), but the PDF binary could not be retrieved in the current environment. Tables 5.5.3 and 5.6.2 have not been directly checked against the official PDF; the current numeric copy remains secondary-copy evidence.
- AT-042 remains open: BPS 2025 producer-price publication metadata identified, but numeric tables have not been extracted from the official PDF. Kementan 2025 book observations are 2020–2024 and do not replace 2025 data.
- AT-043 remains open: timestamped video/vidIQ/social-media evidence has not yet passed verification.
- Registry claims remain `research_only` or explicit `blocked`. **No game price, basePrice, floor/ceiling, HPP, recipe, yield, FCR, physical conversion, inventory value or runtime quote was promoted.**
- Translation readiness remains `0/60`; fully validated Tier 1–4 economic models remain **0/60**. Completing official-statistics extraction does not complete unit economics.

## 2. Active priorities and open gates

| ID | Work | Progress | State |
|---|---|---:|---|
| AT-040 | Extract and classify Kementan consumer-price Tables 5.1–5.47 | 100% | done |
| AT-041 | Direct official-PDF verification for BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 | 50% | blocked pending PDF binary |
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
- Kementan consumer observations: `data/research/kementan-consumer-price-provincial-2020-2024*.json`
- Kementan livestock producer observations: `data/research/kementan-livestock-producer-price-2020-2024-tables-3a1-3a3.json`
- Kementan livestock consumer observations: `data/research/kementan-livestock-consumer-price-2020-2024-tables-3b1-3b3.json`
- BPS/Kementan reconciliation: `docs/02-research/official-statistics/BPS_KEMENTAN_2024_PRODUCER_PRICE_CROSS_SOURCE_RECONCILIATION.md`
- Full AT-040 report: `docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-47.md`
- Livestock-price report: `docs/01-governance/commit-reports/2026-12-26-kementan-livestock-price-tables-3a1-3b3.md`
