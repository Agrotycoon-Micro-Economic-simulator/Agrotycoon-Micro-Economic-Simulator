# BPS historical producer-price series — Indikator Pertanian 2024

## Source identity and provenance

- Publisher: Badan Pusat Statistik Republik Indonesia.
- Publication: Indikator Pertanian 2024 / Agricultural Indicators 2024.
- Official page: https://www.bps.go.id/id/publication/2025/10/17/24c441e577645ae2699d242e/indikator-pertanian-2024.html
- Release date: 17 October 2025; catalogue 5102001; publication number 05100.25018.
- Relevant tables: Table 5.5.3, Average Producer Price of Livestock, 2022–2024; Table 5.6.2, Average Producer Price of Fisheries, 2022–2024.
- Provenance caveat: official BPS publication metadata is verified. Numeric extraction in this pass used a Scribd-hosted copy of the BPS publication because the official PDF download was inaccessible. The four 2024 fish values cross-match the already integrated BPS 2024 producer-price publication. The 2022–2023 series remains research-only pending direct official-PDF verification.

## Fishery producer prices

All values are national annual producer-price averages in Rp/kg. Product size/grade is not specified in the table.

| Commodity | Game ID | 2022 | 2023 | 2024 |
|---|---|---:|---:|---:|
| Lele | lele | 25.470 | 27.794 | 29.309 |
| Nila | nila | 33.475 | 33.775 | 35.576 |
| Patin | patin | 31.786 | 28.635 | 27.227 |
| Gurami | gurami | 48.482 | 52.032 | 50.700 |

2024 cross-check: all four values match the BPS 2024 producer-price annual averages already held in REAL_ECONOMIC_DATA and AgroMarketReferences. The 2022–2023 values are newly added as official_historical_observation records, queryable only when includeHistorical is explicitly enabled.

## Livestock producer prices and mapping gates

| BPS label | Unit / reference weight | 2022 | 2023 | 2024 | Mapping decision |
|---|---|---:|---:|---:|---|
| Sapi | Rp/ekor, 250 kg | 16.935.428 | 17.402.663 | 19.009.894 | Candidate sapi_potong; blocked until exact source definition is confirmed. No conversion to Rp/kg. |
| Ayam Ras | Rp/ekor, 1,5 kg | 49.099 | 50.061 | 52.111 | Candidate ayam_pedaging; blocked because table label does not explicitly distinguish pedaging/petelur. |
| Itik | Rp/ekor, 1,5 kg | 73.516 | 78.392 | 81.346 | Exact species mapping to bebek; price remains per ekor. Not inserted into market bridge in this pass because a dedicated bebek unit contract is not yet present. |
| Kambing/Domba | Rp/ekor, 20 kg | 2.477.297 | 2.720.802 | 2.745.164 | Combined series; cannot be split into kambing and domba. Blocked. |
| Telur Ayam Buras | Rp/10 butir | 27.937 | 29.549 | 31.522 | Egg product; no dedicated egg commodity ID. Not mapped to live ayam_petelur. |
| Telur Ayam Ras | Rp/kg | 26.920 | 30.408 | 34.045 | Egg product; no dedicated egg commodity ID. Not mapped to live ayam_petelur. |

## Runtime and translation policy

1. Preserve each observation's year, geography, producer stage, original unit and product form.
2. Do not average annual BPS values with farm-level study prices, retail prices, or game parameters.
3. Do not normalize per-head prices to Rp/kg unless the source weight basis and transaction unit are explicit and the existing unit contract supports the conversion.
4. Historical fish observations are stored as official_historical_observation and excluded from default current quotes. They are not runtime prices and do not alter MARKET_ENGINE.getPrice.
5. Candidate livestock mappings remain blocked until the source definitions and commodity identity are reconciled.

## Source references

- Official BPS publication page: https://www.bps.go.id/id/publication/2025/10/17/24c441e577645ae2699d242e/indikator-pertanian-2024.html
- Numeric table copy used for transcription: https://id.scribd.com/document/960510098/indikator-pertanian-2024
- Existing cross-check source: BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2024, already recorded in the repository.

## 2026-12-26 — official BPS endpoint and independent Kementan cross-check

The official BPS English publication page for *Agricultural Indicators 2024* is:

- [BPS publication page](https://www.bps.go.id/en/publication/2025/10/17/24c441e577645ae2699d242e/agricultural-indicators-2024.html)
- Publication number: `05100.25018`; catalogue: `5102001`; release date: 17 October 2025; PDF size shown by BPS: 19.86 MB.
- The official page's **Download Publication** anchor resolves to the BPS API endpoint: [official BPS PDF endpoint](https://web-api.bps.go.id/download.php?f=LbS9K6yqGpCZveFsYcYhKG16aXJkSWZ1bzVhUEZ0V0JZQnJIWFNwVkdOM3pVWTFPWU1vWHlVS3VmbXo3cW1LSU1tbFFJUlNYMDFxbTlnS3dCdVhISlp3TkZ6elg2cCsyRGZmTUdER2M1Zm1iSHlmbm9KOVZVK2xQMUoyYk5pV3ZrODNDWDlNVVZEb0ZyNjdsYkQyOHdGTWZVYWdmUnh2RDlKaVlmT2hpS1gvUjFjRDhaeTRJeFVlY3RnMXBJbmxnWmRGdXcxZUJsMnUwTE5JSVhERnlTbWxoeExqQnl3eXZRekxyTHRtV0F5Mzdvd3pGemhxOEZDQW9RWU5tUGxGdkJFMWwvWmFLVG5EQ1cxQ0g%3D).
- Retrieval limitation: the official page metadata and exact download endpoint were confirmed, but the PDF binary could not be retrieved by the current tool environment. Therefore Tables 5.5.3 and 5.6.2 have **not** been directly inspected from the official BPS PDF. The existing numeric transcription remains secondary-copy evidence and must not be marked official-PDF-verified. AT-041 remains open.

### Independent official Kementan series now added

The official Kementan *Statistik Peternakan dan Kesehatan Hewan 2025* book provides producer-price Tables 3A.1–3A.3 (Ditjen PKH attribution) and consumer-price Tables 3B.1–3B.3 (Bank Indonesia attribution), all for 2020–2024. See:

- `docs/02-research/official-statistics/KEMENTAN_LIVESTOCK_PRODUCER_PRICE_2020_2024_TABLES_3A1_3A3.md`
- `docs/02-research/official-statistics/KEMENTAN_LIVESTOCK_CONSUMER_PRICE_2020_2024_TABLES_3B1_3B3.md`

### Provisional cross-source differences — 2024

| Product | BPS secondary-copy value | BPS unit basis | Kementan official 3A value | Normalized BPS indicator | Difference |
|---|---:|---|---:|---:|---:|
| Sapi | Rp19,009,894 | per head, 250 kg reference | Rp51,625/kg liveweight | Rp76,039.58/kg | +47.30% |
| Ayam ras | Rp52,111 | per bird, 1.5 kg reference | Rp22,067/kg livebird | Rp34,740.67/kg | +57.43% |
| Telur ayam ras | Rp34,045 | per kg | Rp25,539/kg | Rp34,045/kg | +33.30% |

These are diagnostic comparisons only. The BPS values above are not yet verified from the official PDF; the cattle and broiler normalizations use the printed reference weights; product definitions and survey coverage may differ. Do not average, substitute or translate these differences into game prices. Direct BPS PDF inspection is still required.
