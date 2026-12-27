# Commit report — targeted Jawa Barat UMSK 2027 extraction

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Tested code/data SHA:** `2295145c962e24c229d9c1eea16b87b4ea0d8929`  
**GitHub Actions:** [Run 52126581038 — SUCCESS](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52126581038)

## Scope

Targeted UMSK extraction for Agrotycoon-relevant poultry, animal-feed and processed-food KBLI sectors. This is not a full transcription of all 470 sectors.

## Source verification

- Official PPID West Java confirms Kepgub No. 561.7/Kep.749-Kesra/2026, adopted 27 November 2026, covering 470 sectors across 20 regencies/cities, effective 1 January 2027 and applying to medium/large enterprises: https://ppid.jabarprov.go.id/pages/berita/1033
- The full 20-page attachment was transcribed from a secondary-hosted copy of the signed decision: https://id.scribd.com/document/1102193790/KeputusanGubernur-Upah-Miinimum-Sektoral-Kabupat-281126-2026-11-28-09-14-44-392804-pdf
- The primary JDIH-hosted attachment for Kepgub 749 was not located. Exact 2027 UMSK rows are therefore marked `secondary_copy_pending_primary_attachment`, not confirmed.
- Official 2027 UMK table: https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf

## Captured Agrotycoon-relevant rows

| Locality | KBLI | Sector | UMSK/month | UMK/month | Status |
|---|---:|---|---:|---:|---|
| Kota Bekasi | 10801 | Animal-feed manufacturing | Rp6,515,698 | Rp6,480,058 | Primary attachment verification pending |
| Kota Bekasi | 10750 | Processed food manufacturing | Rp6,515,698 | Rp6,480,058 | Primary attachment verification pending |
| Kabupaten Bekasi | 10801 | Animal-feed manufacturing | Rp6,311,284 | Rp6,427,656 | Blocked: below UMK |
| Kabupaten Subang | 01461 | Broiler farming | Rp4,103,147 | Rp4,005,385 | Primary attachment verification pending |
| Kabupaten Subang | 01468 | Broiler breeding | Rp4,103,147 | Rp4,005,385 | Primary attachment verification pending |
| Kabupaten Sukabumi | 01468 | Broiler breeding | Rp4,240,038 | Rp4,116,542 | Primary attachment verification pending |
| Kabupaten Cianjur | 01468 | Broiler breeding | Rp3,783,000 | Rp3,600,000 | Primary attachment verification pending |

The Kabupaten Bekasi KBLI 10801 row is blocked because the captured value is Rp116,372 below UMK. It is not adjusted upward or treated as a valid UMSK. This remains a source/legal discrepancy.

## Implementation

- Added Kabupaten Cianjur 2027 UMK Rp3,600,000 to the official wage dataset and staff preview.
- Wage dataset now contains 19 UMP/UMK observations and 30 selected UMSK rows (23 for 2026, 7 for 2027).
- `sectoralWageBenchmark(regionId, kbliCode, year)` now filters by year.
- 2027 secondary-copy UMSK rows return `sectoral_primary_attachment_verification_required`; no minimum wage amount is calculated for payroll comparison.
- Kabupaten Bekasi KBLI 10801 returns `sectoral_below_umk_conflict`; no direct comparison is allowed.
- Added regression coverage for Subang broiler farming/breeding, Kota Bekasi feed manufacturing, Kabupaten Bekasi legal conflict and Cianjur breeder base UMK.
- Canonical production registry remains v1.4.0, 133 source records / 0 recipes.
- No statutory wage was written into payroll cash, HPP, daily experimental wages or runtime defaults.

## Validation

Exact code/test SHA `2295145c962e24c229d9c1eea16b87b4ea0d8929` passed GitHub Actions run `52126581038`:
- standalone Node regression suite: success
- browser smoke and E2E: success

## Closure requirements

1. Obtain or verify the primary JDIH signed UMSK attachment for Kepgub 749.
2. Reconcile Kabupaten Bekasi KBLI 10801 against UMK and UU No. 27 Tahun 2026 Pasal 142.
3. Confirm grouped-row rate assignment before any row is marked confirmed.
4. Keep all wage previews read-only; owner approval and payroll integration gates remain separate.
