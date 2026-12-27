# Commit report — Indonesia minimum wage benchmark and staff preview

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Scope:** official UMP/UMK research translation into existing staff model; no automatic wage changes.

## Data added

Dataset `data/research/indonesia-minimum-wage-benchmarks-2026-2027.json` contains 12 official monthly observations for six Jabodetabek regions in 2026 and 2027:

| Region | 2026 | 2027 |
|---|---:|---:|
| DKI Jakarta | Rp5,729,876 | Rp6,136,941 |
| Kota Bekasi | Rp5,999,443 | Rp6,480,058 |
| Kabupaten Bekasi | Rp5,938,885 | Rp6,427,656 |
| Kota Tangerang | Rp5,399,405.69 | Rp5,750,389.31 |
| Kabupaten Tangerang | Rp5,210,377 | Rp5,580,783 |
| Tangerang Selatan | Rp5,247,870 | Rp5,556,970 |

2027 decisions take effect on 1 January 2027. 2026 values are retained for historical payroll dates.

## Existing staff model integration

- Added `minimumWageBenchmark(regionId, year)` and `previewMinimumWageCompliance(input)` to `js/staff.js`.
- Preview handles employee service under one year, service one year or more requiring wage structure and scale, Banten micro/small 2026 agreement exception, Banten micro/small 2027 agreement floor of at least 50% UMK, and legal-review gates where the micro/small rule is not captured.
- Existing experimental daily wage values remain unchanged. Hire, daily payroll, cash, arrears and accounting postings are not altered by this preview.
- No daily conversion from monthly minimum wage; no automatic runtime wage, HPP or business-cost default.

## Scope exclusions

- THR, BPJS employer contributions, overtime, paid leave, meal/transport allowances, recruitment, training and replacement labor.
- Sectoral minimum wages (UMSK/UMSP), pending KBLI + region + sector matching.
- Legal classification of micro/small enterprise beyond explicit regional provisions.

## Validation

- Added 12-record dataset parity assertions and compliance preview tests.
- Canonical registry v1.4.0 now contains 132 source records / 0 recipes.
- CI result is recorded in STATUS after the exact code/test SHA completes.


## Legal-scope correction — Jawa Barat

- Kepgub Jabar 2026 No. 561.7/Kep.862-Kesra/2025 expressly excepts micro/small enterprises from the UMK floor, without stating a numeric percentage in that decree. The staff preview returns a legal-review status for this case.
- Kepgub Jabar 2027 No. 561.7/Kep.749-Kesra/2026 establishes UMSK for 470 sectors across 20 regencies/cities, applicable to medium/large companies. Exact rates require KBLI + region mapping from the full attachment; it is not yet ingested.
- Separate Jabar UMSP 2027 No. 561/Kep.739-Kesra/2026 covers 12 construction KBLI codes. It is not a general farm-worker wage schedule.
- The staff preview now returns `sectoral_wage_mapping_required` for medium/large companies rather than comparing them only against base UMK. The 50% micro/small floor is national under UU 27/2026; Banten 2027 aligns with it.


## Jabar 2026 UMSK sectoral expansion

- Expanded base UMP/UMK data from 12 to 18 observations by adding Kabupaten Bandung Barat, Subang and Sukabumi for 2026 and 2027.
- Added 23 selected Jabar UMSK 2026 rows relevant to poultry, animal feed, processed food, dairy and chicken wholesale from revised Kepgub No. 561.7/Kep.675-Kesra/2026.
- Existing staff model now exposes `sectoralWageBenchmark(regionId, kbliCode, year)` and exact comparison for medium/large employees under one year where a source row is unique and not below base UMK.
- Kab. Bekasi KBLI 10510 is duplicated with two different amounts; Kab. Bekasi KBLI 10801 is below base UMK. Both are preserved and block comparison.
- Jabar 2027 UMSK covers 470 sectors across 20 localities, but its full KBLI rate attachment is not yet ingested; no 2027 sectoral amount is inferred.


## UU 27/2026 and payroll overhead

- Replaced regional micro/small exception handling with the national 50% UMP/UMK agreement floor under UU 27/2026 Pasal 144 (effective 28 October 2026).
- Added BPJS, THR and overtime data in `data/research/indonesia-employer-payroll-overhead-benchmarks-2026.json`.
- Added existing staff-model previews: `previewEmployerPayrollCost`, `previewThrEntitlement`, `previewOvertimeCost`.
- BPJS Health: 4% employer / 1% employee, wage cap Rp12m; micro/small lower base remains null pending actuarial determination.
- BPJS TK: JHT 3.7/2%, JKK employer 0.24–1.74% by risk class, JKM 0.3%, JP 2/1% with unverified 2026 cap, JKP no separate contribution.
- THR and overtime previews are separate from regular payroll. Ordinary overtime requires consent and written/digital order and applies 4h/day, 18h/week, 1.5× first hour and 2× following hours.
- No statutory payroll amount is automatically added to experimental daily wages, payroll cash, HPP or runtime. Missing risk class, JP ceiling/base, micro/small BPJS Health floor and 2027 THR circular remain gates.
