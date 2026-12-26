# Commit report — 2026-12-26 — Kementan consumer-price Tables 5.1–5.5

## Research and data

- Official source: Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). The underlying statistical source for these tables is BPS.
- Tables 5.1–5.5 are now extracted for historical 2020–2024 observations. Table 5.1 contains 25 national product series. Tables 5.2–5.5 each contain 38 province rows plus the national aggregate, annual values, and published 2023–2024 growth.
- New machine-readable files:
  - `data/research/kementan-consumer-price-provincial-2020-2024.json` — Tables 5.2 and 5.3.
  - `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-4-5-5.json` — Tables 5.4 and 5.5.
- Source notes:
  - `docs/02-research/official-statistics/KEMENTAN_CONSUMER_PRICE_PROVINCIAL_2020_2024.md`
  - `docs/02-research/official-statistics/KEMENTAN_CONSUMER_PRICE_PROVINCIAL_2020_2024_TABLES_5_4_5_5.md`
- Registry v1.4.0: 77 source records / 0 recipes. AT-040 coverage is 5/47 tables (11%). Tables 5.6–5.47 remain pending.

## Quality and mapping controls

- Annual average consumer prices are not producer/farmgate prices, current quotes, owner transactions, or game prices.
- Original product forms and units are retained. Beras is not aliased to raw padi; kacang hijau remains unmapped; jagung pipilan and kedelai remain consumer-stage observations.
- All unavailable values printed as dashes are represented as `null`, not zero. No regional/year values are imputed.
- Nusa Tenggara Timur soybean 2024 Rp2.078/kg with -88,94% growth is retained exactly as printed and flagged for independent cross-check; no smoothing or correction.
- All claims remain `research_only` except the anomaly disclaimer, which is `blocked`. No game price, basePrice, floor/ceiling, HPP, recipe, FCR, physical conversion, or runtime market quote was changed.

## CI and commit lineage

- Tables 5.2–5.3 data commit: `c2eceb13a735e550cc324922376147e29bc41d50`. Its first Actions run `51905620564` failed because the registry schema test still expected 75 sources. This stale test assertion was corrected in `5f3ef3c68e63b3e2f4c0c29093cbc8fd63d0349d`; exact-SHA run `51905669629` succeeded.
- Tables 5.4–5.5 data/test commit: `0968f761edabc496fa1ab61bd2d22df5366f1f25`. Exact-SHA GitHub Actions run `51905829116`: SUCCESS. All 20 configured steps passed, including Node regression, registry schema/runtime tests, standalone suites, browser smoke and E2E.
- This report and status/handoff updates are documentation-only descendants; the verified code/test SHA remains `0968f761edabc496fa1ab61bd2d22df5366f1f25`.
