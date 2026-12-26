# Kementan consumer-price national table — Table 5.1 (2020–2024)

## Source verification
- Publisher: Pusdatin, Sekretariat Jenderal Kementerian Pertanian.
- Publication: *Statistik Harga Komoditas Pertanian 2025*, released 29 December 2025; official 185-page PDF.
- Source URL: https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf
- Printed table page 103; PDF page 129; source of table values: BPS.
- Values are 2020–2024 national average consumer prices, not observations for the 2025 calendar year.

## Table 5.1 extraction

| Product label (source) | Unit | 2020 | 2021 | 2022 | 2023 | 2024 | Growth 2023–24 |
|---|---|---:|---:|---:|---:|---:|---:|
| beras | Rp/kg | 11.536 | 11.348 | 11.554 | 12.754 | 15.349 | 20,35% |
| jagung pipilan | Rp/kg | 7.223 | 7.410 | 7.694 | 7.937 | 8.941 | 12,65% |
| kacang hijau | Rp/kg | 22.370 | 23.852 | 24.808 | 25.434 | 26.793 | 5,34% |
| kacang kedelai | Rp/kg | 14.159 | 14.910 | 15.510 | 16.229 | 16.708 | 2,95% |
| kacang tanah | Rp/kg | 23.957 | 24.427 | 25.478 | 26.181 | 28.586 | 9,19% |
| ketela pohon | Rp/kg | 5.219 | 5.164 | 5.520 | 5.847 | 6.893 | 17,89% |
| ketela rambat | Rp/kg | 7.344 | 7.206 | 7.687 | 7.949 | 8.871 | 11,6% |
| kentang | Rp/kg | 16.311 | 16.125 | 16.449 | 18.002 | 22.121 | 22,88% |
| cabe merah | Rp/kg | 36.542 | 42.194 | 51.104 | 47.630 | 56.374 | 18,36% |
| cabe rawit | Rp/kg | 38.754 | 54.952 | 58.367 | 54.705 | 64.201 | 17,36% |
| bawang merah | Rp/kg | 37.494 | 30.641 | 36.345 | 34.864 | 39.746 | 14% |
| bawang putih | Rp/kg | 34.636 | 30.271 | 30.713 | 35.173 | 43.881 | 24,76% |
| mangga | Rp/kg | 17.988 | 19.161 | 20.083 | 20.577 | 22.004 | 6,93% |
| pisang | Rp/kg | 10.694 | 10.617 | 10.780 | 11.065 | 12.377 | 11,86% |
| jeruk | Rp/kg | 16.658 | 17.585 | 18.162 | 18.806 | 19.840 | 5,5% |
| salak | Rp/kg | 13.445 | 13.612 | 14.109 | 14.315 | 15.139 | 5,76% |
| apel | Rp/kg | 39.314 | 38.988 | 39.302 | 40.249 | 43.487 | 8,04% |
| gula pasir | Rp/kg | 15.844 | 14.937 | 15.393 | 15.828 | 18.565 | 17,29% |
| tembakau | Rp/butir | 88.990 | 90.930 | 94.270 | 97.800 | 99.120 | 1,35% |
| kemiri | Rp/kg | 49.390 | 48.720 | 48.630 | 52.270 | 57.930 | 10,83% |
| teh | Rp/40 gram | 4.184 | 4.184 | 4.169 | 4.790 | 4.904 | 2,38% |
| lada/merica | Rp/kg | 11.247 | 10.999 | 11.441 | 11.405 | 11.822 | 3,66% |
| daging sapi | Rp/kg | 109.640 | 112.870 | 117.218 | 120.411 | 128.258 | 6,52% |
| daging ayam | Rp/kg | 36.419 | 37.809 | 40.008 | 40.323 | 42.810 | 6,17% |
| telur ayam ras | Rp/kg | 26.626 | 27.196 | 29.051 | 31.498 | 32.927 | 4,54% |

## Interpretation and translation gates
- This is the first numeric extraction tranche for AT-040. It contains 25 national consumer-price rows; the remaining provincial consumer-price tables 5.2–5.47 have not yet been fully extracted.
- Source values retain the source's unit exactly. Tea is per 40 g; tobacco is per piece. Do not normalize to kg without verified package/weight definitions.
- Product-form matching remains separate: consumer rice is not automatically the same as GKP/GKG; retail beef/chicken meat is not liveweight; egg prices are output prices, not live-layer prices; sugar, tea and tobacco labels require exact catalog/product-form matching.
- The table is BPS-sourced via Kementan publication, but it is not a direct BPS PDF extraction. Keep the Kementan publication as the accessed source and BPS as the cited statistical origin.
- No current price, regional price, margin, producer-to-consumer spread, game floor/ceiling, HPP or runtime quote is inferred. All 25 claims remain research_only.
- `commodityIds` is intentionally empty at this source-intake stage. Exact ID/product-form mapping is a separate crosswalk task; no forced matching or conversion is allowed.
- Next: extract Tables 5.2–5.47, preserve province-level nulls, then reconcile the national series with Table 5.1 before market-reference integration.