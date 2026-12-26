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