# Commit report — 2026-12-26 — Kementan consumer-price Tables 5.1–5.47 complete

## Scope and result

- Official source: Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying source tables are BPS-sourced.
- Completed AT-040: all 47 tables (5.1–5.47) transcribed as annual-average historical observations for 2020–2024. The publication year is not the observation year; do not describe these as current 2025 prices.
- Table 5.1 contains 25 national product series. Tables 5.2–5.47 contain 46 province tables: 45 tables have 38 visible province rows; Table 5.33 has 37 visible rows because source row number 33 is absent. The missing source row was not assigned a province or value.
- Machine-readable files: `data/research/kementan-consumer-price-provincial-2020-2024*.json`. Table-level source notes are under `docs/02-research/official-statistics/` and indexed by that directory's README.
- Registry v1.4.0: 96 source records / 0 recipes. AT-040: 100%, done.

## Evidence and mapping controls

- All observations retain source table, geography, product form, stage, unit, year columns, national aggregate, published growth and printed missing values. Dashes are `null`, never zero. No province/year values are imputed.
- Consumer prices are not producer/farmgate prices, liveweight prices, current market quotes, owner transactions, HPP or game prices. Exact identity and market-stage matching is mandatory; unmatched or ambiguous product forms remain source-only.
- Quality findings retained: (1) Table 5.26 wortel is an exact duplicate of Table 5.9 bawang merah across all province rows, annual values and national aggregate; it is blocked as independent carrot evidence. (2) Table 5.33 omits source row 33 and contains -100% growth where 2024 price is unavailable. (3) Table 5.21 title period conflicts with its 2020–2024 columns. (4) Petai is printed as Table 2.22 between Tables 5.21 and 5.23. (5) Table 5.46 prints Rp/10 butir for susu bubuk instan; unit conflict preserved. (6) extreme source values in several series are retained and flagged for independent cross-check; no smoothing/correction.
- All Kementan claims remain `research_only`, except explicit anomaly disclaimers `blocked`. No price, basePrice, floor/ceiling, HPP, recipe, yield, FCR, physical conversion, inventory valuation or runtime quote was promoted.

## Commit and CI lineage

- Data/test commits are documented individually in `docs/01-governance/commit-reports/2026-12-26-<sha7>.md`. The initial failed regression attempts and their corrections are explicitly recorded; failed SHAs are not accepted checkpoints.
- Latest code/test SHA: `b2a1413fc4abfdad2f22c3c3e80ece4e299bcb9e`. Exact-SHA GitHub Actions run `51908516289`: **SUCCESS**, all 23 configured steps passed, including standalone Node regression suites and browser/E2E.
- Current branch HEAD after report/status/handoff documentation commits: `f6548b9ab3ea0f1800735d843e0f13a1e7a07803`; these are documentation-only descendants of the tested code/data SHA.

## Next work and non-completion gates

- AT-041: direct official-PDF verification for BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2.
- AT-042: numeric extraction of BPS 2025 producer-price tables.
- AT-043: timestamped YouTube/vidIQ/social-media transcript verification.
- AT-006 remains in progress: 0/60 fully validated Tier 1–4 economic models; translationReady remains 0/60. Completing a consumer-price extraction task does not complete unit economics or authorize runtime changes.
