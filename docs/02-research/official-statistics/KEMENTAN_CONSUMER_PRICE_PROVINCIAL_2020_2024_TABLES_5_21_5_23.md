# Kementan provincial consumer-price observations — Tables 5.21, 2.22 (sequence 5.22), and 5.23

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying table source: BPS.

## Extracted tables

| Printed label | Product form | Unit | National 2024 | Growth 2023–2024 |
|---|---|---|---:|---:|
| 5.21 | Nangka muda | Rp/kg | 9,335 | 14.29% |
| 2.22 (sequence position 5.22) | Petai | Rp/papan | 5,725 | -7.11% |
| 5.23 | Sawi | Rp/kg | 12,906 | 12.32% |

All three tables are transcribed for all 38 provincial rows, national totals and columns 2020–2024. Printed pages 123–125. Dashes are stored as `null`, never zero.

## Source and mapping anomalies

- Table 5.21's title says 2019–2023 while its actual columns are 2020–2024. The title is preserved as printed; values follow the explicit year columns.
- The middle table is printed as `2.22`, despite appearing between Tables 5.21 and 5.23. The printed label is preserved; sequence position 5.22 is recorded separately, not silently substituted.
- Petai is in Rp/papan and has no exact ID in the current 60-commodity catalogue. Nangka muda likewise has no exact catalogue identity. Both remain source-only.
- The Maluku petai 2024 value Rp854/papan and -89.98% growth are preserved and flagged for independent cross-check.
- Sawi maps to exact catalogue ID `sawi`, consumer stage only.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-21-5-23.json`.
