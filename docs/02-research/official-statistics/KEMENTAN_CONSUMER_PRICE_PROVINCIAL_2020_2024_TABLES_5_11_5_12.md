# Kementan provincial consumer-price observations — Tables 5.11 and 5.12

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying table source: BPS.

## Extracted tables

| Table | Product form | Market stage | Unit | National 2024 | Growth 2023–2024 |
|---|---|---|---|---:|---:|
| 5.11 | Bayam | Consumer | Rp/kg | 11,149 | 6.41% |
| 5.12 | Buncis | Consumer | Rp/kg | 17,509 | 13.00% |

Both tables are transcribed for all 38 provincial rows, national totals, annual averages 2020–2024, and published growth. Printed pages 113–114. Dashes are stored as `null`, never zero.

## Mapping and use controls

- Bayam maps to the exact catalogue ID `bayam`; the observations remain consumer-stage historical averages.
- Buncis is not present as an exact identity in the current 60-commodity catalogue. It is retained as a source observation with `commodityId: null`; no alias is invented.
- Neither series is a producer/farmgate quote, current price, HPP, or runtime price parameter.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-11-5-12.json`.
