# Kementan provincial consumer-price observations — Tables 5.43 and 5.44

**Source:** Kementerian Pertanian, Pusat Data dan Sistem Informasi Pertanian, *Statistik Harga Komoditas Pertanian 2025*. [Official PDF](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf). Underlying source: BPS.

## Extracted tables

| Table | Product form | Unit | National 2024 | Growth 2023–2024 | Mapping |
|---|---|---|---:|---:|---|
| 5.43 | Telur ayam negeri/ras | Rp/kg | 32,927 | 4.54% | `ayam_petelur`, consumer eggs |
| 5.44 | Telur ayam buras | Rp/butir | 3,717 | 12.13% | Source-only; distinct egg type |

Both tables are transcribed for all 38 provincial rows, national totals, annual averages 2020–2024 and published growth. Printed pages 145–146. Dashes are stored as `null`, never zero.

## Mapping and use controls

- Telur ayam negeri/ras maps to `ayam_petelur` only at the consumer-egg stage.
- Telur ayam buras is a distinct native-chicken egg product measured per piece. It is not aliased to layer eggs or the chicken-meat commodity.
- Preserve the different units (Rp/kg versus Rp/butir); no conversion is inferred.
- Both are historical consumer observations, not producer egg prices or runtime HPP values.

Machine-readable transcription: `data/research/kementan-consumer-price-provincial-2020-2024-tables-5-43-5-44.json`.
