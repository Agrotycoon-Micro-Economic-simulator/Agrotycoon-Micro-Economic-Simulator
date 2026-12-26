# Kementan provincial consumer-price observations — Tables 5.31 and 5.32

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying table source: BPS.

## Extracted tables

| Table | Product form | Unit | National 2024 | Growth 2023–2024 | Mapping |
|---|---|---|---:|---:|---|
| 5.31 | Pisang | Rp/kg | 12,377 | 11.86% | `pisang` |
| 5.32 | Salak | Rp/kg | 15,139 | 5.76% | Source-only; no exact catalogue ID |

Both tables are transcribed for all 38 provincial rows, national totals, annual averages 2020–2024 and published growth. Printed pages 133–134. Dashes are stored as `null`, never zero.

## Mapping and quality controls

- Pisang maps to exact catalogue ID `pisang`; the source does not specify variety.
- Salak is retained source-only because there is no exact ID in the current 60-commodity catalogue.
- Table 5.31 reports Sumatera Barat Rp1,164/kg (-89.81%) and Jawa Tengah Rp1,501/kg (-89.56%) for 2024. Both source values are preserved and flagged for independent cross-check; no correction or smoothing.
- These are consumer-stage historical observations, not producer/farmgate prices, HPP, or runtime parameters.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-31-5-32.json`.
