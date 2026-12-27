# Commit report — Indonesian employer payroll overhead previews

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Scope:** translate current BPJS, THR and overtime rules into preview functions on the existing staff model; no automatic payroll posting.

## Data source

`data/research/indonesia-employer-payroll-overhead-benchmarks-2026.json`

- Perpres 117/2026: BPJS Kesehatan PPU 4% employer / 1% employee; monthly wage ceiling Rp12,000,000; micro/small lower wage base remains null pending actuarial determination.
- BPJS Ketenagakerjaan: JHT 3.7% employer / 2% employee; JKK employer 0.24–1.74% by risk class; JKM 0.3% employer; JP 2% employer / 1% employee; JKP has no additional employer/employee contribution.
- Kemnaker 2026 THR circular: minimum one month continuous service; 12+ months one month wage; 1–11 months pro-rata; full payment at least seven days before religious holiday.
- UU 27/2026: ordinary workweek 40 hours; 7 hours/day for six-day schedules or 8 hours/day for five-day schedules; overtime consent and written/digital employer order; ordinary limits 4 hours/day and 18 hours/week; first hour 1.5×, following hours 2×; hourly wage = (basic wage + fixed allowance)/173.

## Existing staff-model functions added

- `previewEmployerPayrollCost(input)`: calculates known employer and employee contribution components. Returns a partial total if JKK risk class, JP applicability/base or BPJS Health base is unresolved.
- `previewThrEntitlement(input)`: separates THR entitlement from monthly accrual; does not create cash payment.
- `previewOvertimeCost(input)`: ordinary workdays only; requires consent and written/digital order; blocks ordinary limits above 4h/day or 18h/week.

## Legal and evidence gates

- BPJS Health micro/small lower wage base remains null; explicit base is required for a preview.
- JP ceiling not verified from an official 2026 source; JP contribution base must be supplied explicitly.
- JKK risk class must be verified from actual workplace risk classification; not inferred from commodity or KBLI.
- PPh 21 withholding/gross-up is excluded and requires PTKP, taxpayer status, TER, payroll period and gross/net scheme.
- 2027 THR circular not yet published as of 27 December 2026.
- Daily/piece-rate THR normalization and public-holiday/rest-day overtime multipliers are not implemented.
- No statutory amount is automatically added to experimental daily wages, payroll cash, HPP or runtime.

## Registry

Canonical recipe evidence registry v1.4.0: 133 source records / 0 recipes. The payroll source record is `INDONESIA-EMPLOYER-PAYROLL-OVERHEAD-2026`.


## Validation

- Exact code/test SHA: `68337e6a1baf7ce76b091d0e4e348b180979d5f3`.
- GitHub Actions run: [`52114106046`](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52114106046) — **SUCCESS**.
- All standalone Node regression suites, browser smoke and E2E passed.
- Canonical registry: 133 source records / 0 recipes.
