# Kementan Pusdatin 2025 livestock producer-price crosswalk integration

Date: 2026-12-26  
Branch: `feat/production-tier-taxonomy`  
Implementation SHA: `8e35e5d76d86f524e4b5c75ece72429eb8cb628f`  
Exact-SHA Actions run: `51946852929` — SUCCESS

## Scope delivered

1. Added five national monthly 2025 producer-price series (60 monthly observations) to the existing `REAL_ECONOMIC_DATA` source registry, preserving original units and baseline December 2024.
2. Added `buildKementanPusdatinLivestockPricePreview` to the existing `AgroCommodityEvidenceCrosswalk`.
3. Added exact mapping only for broiler → `ayam_pedaging` and layer eggs → `ayam_petelur`. Generic cattle, native chicken and native-chicken eggs remain source-only and unassigned.
4. Added regression `tests/kementan-pusdatin-livestock-price-2025.test.js` and a workflow step in `.github/workflows/targeted-regression.yml`.
5. Updated the official-statistics research note, TODO register, STATUS and monthly handoff.

## Source and data boundaries

- Source: Kementan Pusdatin, *Statistik Terkini Ekonomi Pertanian — Januari 2026*, Table 49, printed p.58/PDF p.72; underlying attribution SIMONternak/Ditjen PKH.
- National geography only. Not a BPS series.
- Preserve literal units: `Rp/Kg/BT`, `Rp/Kg`, `Rp/Butir`.
- No inferred BT expansion, liveweight/carcass conversion, regional factors, retail prices, HPP, annual average or game-price bands.
- All records remain `runtimeEligible:false` and `gameParameterApproved:false`.

## Validation

- Initial regressions detected a malformed evidence-map object and an unmapped-commodity empty-preview return. Both were corrected.
- Final exact-SHA workflow `51946852929` succeeded, including all Node regression suites, source syntax checks, browser smoke and E2E.
- Research registry count remains 111 source records / 0 recipes.
- AT-003 remains 40%; AT-006 15%; AT-021 65%; AT-042 25%. No progress inflation.
- No runtime/game price, HPP, yield, BOM/recipe, inventory or fiscal value changed.

## Next gates

1. Retrieve and extract numeric tables from BPS publication 06200.26009; Kementan Table 49 is not a substitute.
2. Continue Tier 1–4 unit-economics translation with exact product form, stage, denominator and source lineage.
3. Keep all unmapped source records available for research without inventing runtime IDs.
