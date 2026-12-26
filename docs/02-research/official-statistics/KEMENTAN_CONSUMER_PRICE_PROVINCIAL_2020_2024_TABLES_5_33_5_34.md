# Kementan provincial consumer-price observations — Tables 5.33 and 5.34

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying source: BPS.

## Extracted tables

| Table | Product form | Unit | National 2024 | Growth 2023–2024 | Mapping |
|---|---|---|---:|---:|---|
| 5.33 | Sawo | Rp/kg | 14,376 | -7.46% | Source-only; no exact catalogue ID |
| 5.34 | Semangka | Rp/kg | 11,035 | 13.33% | `semangka` |

Table 5.33 has 37 visible provincial rows, with source row numbers 1–32 and 34–38. Source row number 33 is absent; no province label or value is invented. Table 5.34 has all 38 provincial rows. Both tables preserve annual columns 2020–2024, national totals and published growth. Printed pages 135–136. Dashes are stored as `null`, never zero.

## Mapping and quality controls

- Sawo has no exact ID in the current 60-commodity catalogue and remains source-only.
- Semangka maps to exact catalogue ID `semangka`, consumer stage only.
- Table 5.33 prints -100.00% growth in several rows where the 2024 price is unavailable. The missing price remains `null`; growth is preserved as a separate source field. No zero price is inferred.
- Neither series sets producer/farmgate price, HPP, recipes, floor/ceiling or runtime quotes.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-33-5-34.json`.
