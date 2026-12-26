# Kementan provincial consumer-price observations — Tables 5.4 and 5.5

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying table source: BPS.

## Extracted tables

| Table | Product form | Market stage | Unit | National 2024 | Growth 2023–2024 |
|---|---|---|---|---:|---:|
| 5.4 | Kacang hijau; grade not specified | Consumer | Rp/kg | 26,793 | 5.34% |
| 5.5 | Kacang kedelai; grade not specified | Consumer | Rp/kg | 16,708 | 2.95% |

Both tables are fully transcribed for all 38 provincial rows, national totals, annual averages 2020–2024, and the published 2023–2024 growth field. Printed pages 106–107. Source dashes are stored as JSON `null`, never zero.

## Quality and mapping controls

- Kacang hijau maps to the exact catalog identity `kacang_hijau`, but remains a consumer-stage historical observation only; it is not a producer/farmgate quote.
- Kacang kedelai is associated with `kedelai` only as a consumer-stage observation; it is not a farmgate or feed-procurement quote.
- The Nusa Tenggara Timur soybean value for 2024 is reproduced exactly as printed: Rp2,078/kg, with reported growth of -88.94%. This is an extreme break and is flagged for independent cross-check. It is not corrected, smoothed, or imputed.
- These historical consumer prices do not define current market prices, HPP, recipes, floor/ceiling, or runtime parameters.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-4-5-5.json`.
