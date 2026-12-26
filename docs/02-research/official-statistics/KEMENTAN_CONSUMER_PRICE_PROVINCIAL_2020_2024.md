# Kementan provincial consumer-price observations — Tables 5.2 and 5.3

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*, published 29 December 2025. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf).

## Extraction scope

This tranche fully transcribes Tables 5.2 and 5.3, including all 38 provincial rows, national totals, annual averages for 2020–2024, and the published 2023–2024 growth column. Printed pages 104–105. The source identifies BPS as the data source. Missing entries printed as `-` are stored as JSON `null`, not zero.

| Table | Product form | Market stage | Unit | National 2024 | Growth 2023–2024 |
|---|---|---|---|---:|---:|
| 5.2 | Beras; grade not specified | Consumer | Rp/kg | 15,349 | 20.35% |
| 5.3 | Jagung pipilan; moisture/grade not specified | Consumer | Rp/kg | 8,941 | 12.65% |

## Interpretation and mapping controls

- These are historical annual average **consumer prices**, not producer prices, farmgate prices, wholesale quotes, current prices, or actual transactions by the owner.
- Table 5.2 is rice (beras), not paddy/gabah; it is deliberately not mapped to the runtime `padi` ID.
- Table 5.3 is consumer-stage shelled maize. It remains separate from farmgate JPK KA14, SIJAGUNG feedmill procurement, and finished animal-feed prices. The source does not state moisture or grade.
- The dataset stores all 38 province rows and the national row for each table. No missing province/year value is imputed.
- The observations may support historical consumer-stage comparisons and future translation research. They do not set a game price, floor, ceiling, HPP, recipe, or runtime quote.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024.json`.

## Source locator

- Table 5.2, printed p.104: provincial consumer price of rice, 2020–2024.
- Table 5.3, printed p.105: provincial consumer price of shelled maize, 2020–2024.
- Source PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf
