# Commit report — 2025 national livestock producer-price translation

Date: 2026-12-26  
Branch: feat/production-tier-taxonomy  
Pre-work HEAD: e4592f3604cbcaba7d4717fe6c6298ba8f9d6c4b  
Previous verified code/test SHA: 7022e82715e583e6b29732fa21d44503d9624edd  
This pass adds source data and documentation only. No runtime code changed and no new CI run is claimed.

## Source

Kementan Pusdatin, *Statistik Terkini Ekonomi Pertanian — Januari 2026*, Table 49, printed p.58/PDF p.72. The table presents December 2024 and January–December 2025 national livestock producer-price observations. The printed source note attributes values to SIMONternak, Ditjen PKH, downloaded 19 January 2026.

Do not mislabel this as BPS. It is a supplemental Kementan series while AT-042 remains open for BPS publication 06200.26009.

## Transcription

Five series transcribed:
- Sapi — Rp/Kg/BT
- Ayam broiler — Rp/Kg/BT
- Ayam buras — Rp/Kg/BT
- Telur ayam ras — Rp/Kg
- Telur ayam buras — Rp/Butir

Each retains 12 monthly observations, Dec-2024 baseline, exact source unit, national geography, producer stage and the table's Dec/Nov and Dec/Dec growth values.

Arithmetic QA of the twelve displayed monthly values:
- Sapi mean Rp54,774; min Rp51,070 Jan; max Rp56,321 Jun.
- Ayam broiler mean Rp22,736; min Rp20,772 Apr; max Rp25,274 Dec.
- Ayam buras mean Rp63,545; min Rp53,927 Nov; max Rp73,381 Jun.
- Telur ayam ras mean Rp26,267; min Rp25,406 Aug; max Rp27,088 Dec.
- Telur ayam buras mean Rp2,443/butir; min Rp2,243 May; max Rp2,861 Feb.

Means are locally computed unweighted arithmetic means and explicitly not official annual averages. Literal unit Rp/Kg/BT is preserved; no unsupported BT=BH expansion, carcass conversion, province factor, retail mapping or runtime price is inferred.

## Files added

- data/research/kementan-pusdatin-livestock-producer-prices-2025.json
- docs/02-research/official-statistics/KEMENTAN_PUSDATIN_LIVESTOCK_PRODUCER_PRICES_2025.md

Updated:
- docs/02-research/official-statistics/README.md
- docs/01-governance/TODO.md
- docs/01-governance/STATUS.md
- docs/handoff/2026-12.md

## Gates

- All records research_only, runtimeEligible false, gameParameterApproved false.
- No production code/test changed; previous exact-SHA CI remains associated only with SHA 7022e82715e583e6b29732fa21d44503d9624edd and run 51931444090.
- AT-042 remains open: direct numeric extraction from BPS publication 06200.26009, provincial/monthly observations, and source reconciliation remain outstanding.
- No task completion percentage raised.
