# Commit report — Kementan Pusdatin 2025 producer-price translation

## Scope
Complete the existing national monthly livestock producer-price preview adapter using the 5 source rows in Kementan Pusdatin Table 49, preserving units and stage boundaries.

## Translation added
- Auditable monthly observation count and expected period count.
- Locally computed arithmetic mean, explicitly not an official published annual mean.
- Minimum and maximum observation with period.
- Month-on-month percent-change series.
- Last month vs previous month and last month vs 2024-12 baseline comparisons.
- Exact catalog mappings only: broiler live animal to `ayam_pedaging`; layer egg producer price to `ayam_petelur`.
- Sapi and ayam buras remain available in the unfiltered preview as unmapped source records.

## Verified source data
Kementan Pusdatin, *Statistik Terkini Ekonomi Pertanian — Januari 2026*, Table 49, printed page 58 / PDF page 72; source attribution SIMONternak, Ditjen PKH. December 2025 table reports:
- Broiler live-animal source series: Rp/Kg/BT; local mean Rp22,736; min Rp20,772 (April); max Rp25,274 (December); December vs November +6.91%; December vs December 2024 +12.39%.
- Layer eggs: Rp/Kg; local mean Rp26,267.
- Native-chicken eggs: Rp/Butir; no conversion to kg.
- Cattle and native chicken live-animal series: preserved, not forced into the catalog where exact product mapping is uncertain.

## Gates
No conversion from live animal to carcass/meat, no per-egg conversion, no regional factor, no game price floor/ceiling, HPP, or runtime value. Do not call this BPS data. All values remain research-only.

## Verification
Code SHA `be32b201b8a48a8d274bc33156eed5ac6460286e`; test SHA `9beae7b999985a42a5d766b2c8236d65f77a14db`. Exact-SHA workflow run `52256520000` pending at report creation.


## Source-unit discrepancy discovered during cross-check
The January 2026 consolidated Table 49 labels live-animal prices as `Rp/Kg/BT`. Earlier 2025 monthly bulletins label the same series as `Rp/Kg/BH` (e.g. January and March 2025 releases). The code preserves the final compilation's literal `Rp/Kg/BT` and does not infer that BT and BH are semantically equivalent. Unit interpretation/normalization remains blocked pending clarification.

## Final CI
Exact-SHA GitHub Actions run `52256520000` passed on `9beae7b999985a42a5d766b2c8236d65f77a14db`; all 29 steps succeeded.
