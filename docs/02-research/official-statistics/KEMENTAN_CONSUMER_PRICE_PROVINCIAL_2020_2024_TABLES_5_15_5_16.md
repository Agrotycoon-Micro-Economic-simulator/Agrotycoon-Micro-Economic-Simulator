# Kementan provincial consumer-price observations — Tables 5.15 and 5.16

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying table source: BPS.

## Extracted tables

| Table | Product form | Market stage | Unit | National 2024 | Growth 2023–2024 |
|---|---|---|---|---:|---:|
| 5.15 | Kacang merah | Consumer | Rp/kg | 33,049 | 11.42% |
| 5.16 | Kacang panjang | Consumer | Rp/kg | 11,954 | 9.48% |

Both tables are transcribed for all 38 provincial rows, national totals, annual averages 2020–2024, and published growth. Printed pages 117–118. Dashes are stored as `null`, never zero.

## Mapping and quality controls

- Kacang panjang maps to exact catalogue ID `kacang_panjang`, consumer stage only.
- Kacang merah has no exact ID in the current 60-commodity catalogue and remains source-only/unmapped.
- The Sumatera Barat kacang merah 2024 value is Rp3,214/kg with -87.37% growth, exactly as printed. It is flagged as an extreme break for independent cross-check; it is not corrected, smoothed or imputed.
- Neither series sets producer/farmgate price, HPP, recipes, floors/ceilings or runtime prices.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-15-5-16.json`.
