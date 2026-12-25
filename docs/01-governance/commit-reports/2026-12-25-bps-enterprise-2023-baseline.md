# Commit report — BPS 2023 national livestock enterprise cost baseline

Date: 2026-12-25
Branch: feat/production-tier-taxonomy
Code/test SHA: 22ef680ceb105b94ddaf8f8aefe640b98887c953
GitHub Actions run: 51781557958 — success on exact SHA; all configured steps passed

## Source
BPS, *Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2023*, Volume 14 (2024), publication 05200.2307, catalogue 5303007. Accessible BPS-branded PDF mirror. Reference year 2023; collection 2024; figures marked provisional.

## Extracted national aggregates
- Total expenditure: Rp2,473,816.46 million.
- Wages: 340,798.14; fuel/lubricants: 36,195.65; electricity/water: 22,776.34; feed: 1,685,527.29; medicines: 25,892.81; other: 362,626.24 million rupiah.
- Component sum: Rp2,473,816.47 million; reported total differs by Rp0.01 million.
- Feed: forage 528,772.38; concentrate 908,761.52; other feed 247,993.39 million rupiah.
- Workforce: 5,717 (4,499 permanent, 1,218 non-permanent).
- Wages: permanent 262,250.04; non-permanent 33,334.38; daily workers 45,213.72 million rupiah.

## Implementation
- Extended existing AgroLivestockCostStructure with enterpriseCensus2023.
- Exposed it through REAL_ECONOMIC_DATA.livestockEnterpriseCensus2023 and global crosswalk snapshot.
- Added registry source record and regression tests; registry 43 sources / 0 recipes.
- No per-commodity mapping; no unit cost, HPP, recipe, yield, FCR, price band, game anchor or runtime grant.

## Guardrails
All claims research_only; values are national aggregates and provisional. Preserve the rounding discrepancy and distinguish 2023 from 2024/2025 data. TODO percentages unchanged.
