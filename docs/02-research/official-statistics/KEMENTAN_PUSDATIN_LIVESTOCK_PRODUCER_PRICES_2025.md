# Kementan Pusdatin — 2025 national livestock producer-price series

**Source:** *Statistik Terkini Ekonomi Pertanian — Januari 2026*, Table 49, printed page 58 (PDF page 72). The table covers December 2024 and January–December 2025. The source note attributes the data to SIMONternak, Directorate General of Livestock and Animal Health, with a download date of 19 January 2026.

This is an official Kementan Pusdatin publication and a Ditjen PKH/SIMONternak-derived series. It is **not the BPS publication** *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025*. It is registered as a separate supplemental source while AT-042 continues to require direct extraction of the BPS publication's numeric tables.

## Transcribed observations

All monthly values are in the source's literal units. For the three live-animal rows, the table prints Rp/Kg/BT; do not silently expand BT or replace it with BH. Egg prices retain their distinct units.

| Commodity | Source unit | Dec 2024 | Jan 2025 | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec 2025 | Dec/Dec |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Sapi | Rp/Kg/BT | 50,955 | 51,070 | 52,304 | 54,344 | 54,900 | 55,684 | 56,321 | 55,024 | 55,308 | 55,397 | 55,467 | 55,654 | 55,814 | +9.54% |
| Ayam broiler | Rp/Kg/BT | 22,487 | 23,639 | 22,365 | 23,101 | 20,772 | 21,175 | 20,944 | 21,379 | 21,909 | 24,579 | 24,055 | 23,641 | 25,274 | +12.39% |
| Ayam buras | Rp/Kg/BT | 52,808 | 61,713 | 66,215 | 68,575 | 68,289 | 69,042 | 73,381 | 64,998 | 61,626 | 62,499 | 57,465 | 53,927 | 54,811 | +3.79% |
| Telur ayam ras | Rp/Kg | 26,064 | 26,193 | 26,496 | 26,722 | 25,719 | 25,778 | 26,028 | 26,084 | 25,406 | 26,433 | 26,795 | 26,462 | 27,088 | +3.93% |
| Telur ayam buras | Rp/Butir | 2,564 | 2,432 | 2,861 | 2,542 | 2,383 | 2,243 | 2,542 | 2,259 | 2,415 | 2,391 | 2,440 | 2,323 | 2,479 | -3.32% |

## Arithmetic audit

| Commodity | Mean of 12 displayed months* | Minimum | Maximum |
|---|---:|---:|---:|
| Sapi | Rp54,774/Kg/BT | Rp51,070 (Jan) | Rp56,321 (Jun) |
| Ayam broiler | Rp22,736/Kg/BT | Rp20,772 (Apr) | Rp25,274 (Dec) |
| Ayam buras | Rp63,545/Kg/BT | Rp53,927 (Nov) | Rp73,381 (Jun) |
| Telur ayam ras | Rp26,267/Kg | Rp25,406 (Aug) | Rp27,088 (Dec) |
| Telur ayam buras | Rp2,443/butir | Rp2,243 (May) | Rp2,861 (Feb) |

*The mean is a computed unweighted arithmetic mean of the twelve displayed observations, not an official published annual average. It is retained as a QA statistic only.

## Translation rules and boundaries

- Geography is national; no provincial factor is inferred from this table.
- Producer stage is retained. Live animal is not meat/carcass; eggs are not processed products.
- Do not merge Rp/Kg/BT, Rp/Kg, and Rp/Butir.
- The December-on-December growth rate is copied as published; it is not recomputed from January or used as an inflation rate.
- This table is a producer-price observation series, not a farm's full realized net price, production cost, HPP, or approved game price.
- No price floor/ceiling or regional game price is derived from this national series alone.
- All records remain research-only, runtime-disabled and game-parameter-unapproved.

## Machine-readable record

data/research/kementan-pusdatin-livestock-producer-prices-2025.json

## Remaining BPS gate

AT-042 remains open until numeric tables from BPS publication 06200.26009 are extracted and verified. BPS metadata confirms monthly rural producer-price survey coverage across 38 provinces, but the BPS PDF numeric tables have not yet been obtained in this pass. Kementan national monthly data must not be misrepresented as BPS provincial data.


## Crosswalk integration checkpoint — 26 December 2026

The five national series are now also exposed through the existing `REAL_ECONOMIC_DATA` registry and `AgroCommodityEvidenceCrosswalk.buildKementanPusdatinLivestockPricePreview`. The JSON research record remains the detailed source transcription; the runtime registry mirror is a typed access layer, not a new source or a replacement dataset.

- Exact crosswalk mappings are limited to broiler live-animal observation → `ayam_pedaging`, and layer-egg producer observation → `ayam_petelur`.
- The three remaining records (generic cattle, native chicken, native-chicken eggs) remain source-only because their runtime product/species identity is not yet exact enough to bind safely.
- The `Rp/Kg/BT` label is preserved literally. No expansion, kg-liveweight inference, carcass conversion, monthly-to-annual averaging, regional factor, retail price, HPP or game price is calculated.
- Crosswalk preview returns null for a commodity without an approved exact mapping. The unfiltered preview can inspect all five source records without forcing runtime IDs.
- All preview records retain `runtimeEligible:false` and `gameParameterApproved:false`.

Regression file: `tests/kementan-pusdatin-livestock-price-2025.test.js`. The targeted workflow now executes this regression and syntax-checks the two existing source files.

## 2026-01 latest-observation supplement — official February 2026 bulletin

A separate January 2026 observation is transcribed from *Statistik Terkini Ekonomi Pertanian — Februari 2026*, Table 49, printed page 58 / PDF page 72. The source attributes the series to Ditjen PKH / SIMPONTANAK and states that January 2026 data were downloaded on 18 February 2026.

| Commodity | January 2026 | Literal source unit | Jan 2026 vs Dec 2025 | Jan 2026 vs Jan 2025 |
|---|---:|---|---:|---:|
| Sapi | 55,809 | Rp/kg/BH | -0.01% | +9.28% |
| Ayam broiler | 24,278 | Rp/kg/BH | -3.94% | +2.70% |
| Ayam buras | 54,468 | Rp/kg/BH | -0.63% | -11.74% |
| Telur ayam ras | 26,633 | Rp/Kg | -1.68% | +1.68% |
| Telur ayam buras | 2,479 | Rp/Butir | 0.00% | +1.93% |

**Unit-label conflict remains explicit:** the 2025 series in the January 2026 compilation printed live-animal units as `Rp/Kg/BT`; this February 2026 bulletin prints `Rp/kg/BH`. Both labels are preserved literally. No claim is made that BT and BH are equivalent, and no weight, carcass, retail, HPP, regional or game-price conversion is performed.

The machine-readable JSON keeps the original 2025 monthly series intact and adds a distinct `latestObservation` for `2026-01` per record. The existing read-only `REAL_ECONOMIC_DATA` mirror exposes the five supplemental observations under `latestObservations`. All remain research-only, runtime-ineligible and game-parameter-unapproved.

Official PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/Statistik_Terkini_EKonomi_Pertanian_Februari_2026_sign.pdf
