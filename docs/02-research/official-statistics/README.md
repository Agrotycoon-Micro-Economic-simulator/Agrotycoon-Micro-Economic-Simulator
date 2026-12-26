# Official Statistics and Historical Evidence

Contains official BPS/Kementan source registers, extraction notes, regional price crosswalk evidence and historical-data import contracts. Preserve publication identity, table/page, period, product form, unit, denominator, geography and extraction limitations.

Translation destination: 03-economic-translation for validated regional supply, production, producer-stage price and cost evidence; then 04-economic-models. National/producer observations are not automatically game retail prices.

- `BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`: first-pass 60-owner-row HS8/chapter mapping for BPS import research; candidate-only, with unresolved product forms and no numeric BPS extraction yet.
- `KEMENDAG_BPS_DERIVED_IMPORT_SCREENING_2025.csv`: selected 2025 HS2 chapter totals and displayed HS6 lines (USD million), explicitly secondary BPS-derived screening evidence; not a BPS HS8 extract or price dataset.
- BPS 2025 retrieval gate: Section 11 of `BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md` records activity ID 77198, 12 metadata variables, public portal filters, API-key requirements and the unresolved public-access status of CIF/quantity fields.


## 2026-12-26 — BPS historical fish producer-price series

- `BPS_FISH_LIVESTOCK_PRODUCER_PRICE_SERIES_2022_2024.md`: BPS Indikator Pertanian 2024, Tables 5.5.3 and 5.6.2; four fish series (lele, nila, patin, gurami) and livestock price categories with original units and mapping gates.
- Eight fish observations for 2022–2023 are integrated into AgroMarketReferences as `official_historical_observation`; 2024 values cross-check the existing BPS 2024 series. Default current quotes and endogenous game prices are unchanged.
- Official BPS publication metadata is verified; numeric extraction used a Scribd copy because direct official PDF download was unavailable. Direct-PDF verification remains AT-041.
- Separate pending work: AT-040 extracts 47 Kementan consumer-price tables (historical 2020–2024); AT-042 extracts numeric BPS 2025 producer-price tables.


## Kementan consumer-price table 5.1 (2020–2024)

The official Kementan 2025 price book was opened directly. Table 5.1 (printed p.103 / PDF p.129) contains 25 national average consumer-price series for 2020–2024, BPS-sourced. Numeric values and source-unit preservation: `KEMENTAN_CONSUMER_PRICE_TABLE_5_1_2020_2024.md`. Tables 5.2–5.47 remain open for provincial extraction. This is historical consumer-price evidence, not 2025 price data or runtime quote.
