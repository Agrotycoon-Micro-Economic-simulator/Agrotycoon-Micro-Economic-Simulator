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
