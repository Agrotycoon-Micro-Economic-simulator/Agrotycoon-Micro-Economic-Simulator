# Commit report — BPS 2024 enterprise census methodology integration

Date: 2026-12-25
Branch: feat/production-tier-taxonomy
Code/test SHA: 9eb105818cb3ca1cb9564ca011ea27729d593a07
GitHub Actions run: 51782341363 — success on exact SHA; all configured steps passed

## Source
Official BPS SIRUSA metadata ID #79168, *Pencacahan Lengkap Perusahaan Peternakan Ternak Besar dan Kecil Tahunan Indonesia 2025*. This activity collects reference-period 2024 data; it is not the methodology metadata for the 2025 reference-period publication collected in 2026.

## Methodology integrated
- Annual complete enumeration, longitudinal-panel design.
- Nationwide coverage; enterprise collection and analysis unit; national/provincial publication levels.
- Reference variables: permanent/non-permanent workers, wages, livestock mutation/population, feedlot and breeding activities, monetary value of weight gain, other receipts, and input use.
- Feed expenditure refers to feed bought and actually used/given to livestock during the year, not simply inventory acquisition.
- Public microdata are unavailable.

## Implementation
- Added `enterpriseCensus2024Methodology` to existing `AgroLivestockCostStructure` and `REAL_ECONOMIC_DATA`.
- Exposed the metadata through the existing global commodity evidence crosswalk.
- Added a source registry record and regression assertions.
- Registry: 44 sources / 0 recipes. All claims research_only; no game parameter promotion.

## Guardrails
Do not treat 2024 methodology as 2025 methodology. Feed purchase and feed consumption timing must remain distinct. No nominal HPP, recipe, yield, FCR, price band, game anchor or runtime value is created.
