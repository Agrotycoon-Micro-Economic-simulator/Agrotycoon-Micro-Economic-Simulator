# Kementan provincial consumer-price observations — Tables 5.41 and 5.42

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying source: BPS.

## Extracted tables

| Table | Product form | Unit | National 2024 | Growth 2023–2024 | Market stage |
|---|---|---|---:|---:|---|
| 5.41 | Daging sapi | Rp/kg | 128,258 | 6.52% | Consumer beef |
| 5.42 | Daging ayam | Rp/kg | 42,810 | 6.17% | Consumer meat |

Both tables are transcribed for all 38 provincial rows, national totals, annual averages 2020–2024 and published growth. Printed pages 143–144. Dashes are stored as `null`, never zero.

## Mapping and use controls

- Daging sapi maps to `sapi_potong` only at the `consumer_beef` stage; it is not a liveweight cattle price.
- Daging ayam maps to `ayam_pedaging` only at the `consumer_meat` stage; it is not a live-bird price.
- Do not mix consumer-meat prices with Tier 1 live-animal prices, feed costs, or farm HPP. These are historical consumer observations only.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-41-5-42.json`.
