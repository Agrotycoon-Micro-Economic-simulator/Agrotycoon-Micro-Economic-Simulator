---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-27
latest_code_test_sha: 68337e6a1baf7ce76b091d0e4e348b180979d5f3
latest_bsf_trial_data_sha: 1cb86e2b761c931fa54e35bec7115438c137db11
latest_research_data_sha: bd16fe755dc4dbc3a0b4014eecfe53e25e7a1acd
latest_tariff_data_sha: 3e704816d0d490aba86ece6cae00f86fa7ce95e6
latest_dryer_market_data_sha: 13916707af3b0a5780603058fab6b603c10858e1
latest_waste_treatment_market_data_sha: 39e965a337e695149e60de89a01763e10c777633
latest_wage_data_sha: 68337e6a1baf7ce76b091d0e4e348b180979d5f3
latest_payroll_overhead_data_sha: bd16fe755dc4dbc3a0b4014eecfe53e25e7a1acd
latest_registry_data_sha: b2306ae07a8397cfa285b6659098c284efdc4289
latest_ci_run_id: 52114106046
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-27-indonesia-employer-payroll-overhead.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-27.md
---

# Agrotycoon — current status

## Latest verified checkpoint — 27 December 2026

- Active branch: `feat/production-tier-taxonomy`. Code/test SHA `68337e6a1baf7ce76b091d0e4e348b180979d5f3` passed exact-SHA GitHub Actions run [`52114106046`](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52114106046): all standalone Node regression suites, browser smoke and E2E. Later documentation-only commits do not alter the tested code SHA.
- BSF research inventory: **8 feeding trials, 7 nutrient/composition studies, 2 substrate studies, 2 processing studies and 1 international model-based economic study**. Canonical production recipe registry v1.4.0: **133 source records / 0 recipes**.
- Separate Indonesia datasets now cover Q4 2026 PLN business electricity tariffs; 7 dryer asking-price observations; 15 biodigester/compost/waste-processing listings; 18 monthly UMP/UMK values across 9 Jabodetabek/Jawa Barat regions for 2026–2027; 23 selected Jabar 2026 UMSK KBLI rows; and BPJS/THR/overtime payroll rules.
- UU No. 27 Tahun 2026 (effective 28 Oct 2026) is reflected in the staff wage preview: qualifying micro/small enterprises nationwide require an agreement with a wage floor of at least 50% UMP/UMK; service of 1 year or more uses wage structure and scale; UMSK must exceed UMK. Do not use historical regional micro/small wording where inconsistent.
- Jabar UMSK 2026 includes poultry farming (Subang KBLI 01461), poultry breeding (01468), poultry farming (Sukabumi 01441), animal-feed manufacturing (Kota Bekasi 10801), processed food and chicken wholesale. Two Kab. Bekasi conflicts are blocked: duplicate KBLI 10510 values and KBLI 10801 UMSK below base UMK. Jabar 2027 UMSK covers 470 sectors in 20 localities, but full KBLI rate attachment is not yet ingested.
- Existing `js/staff.js` now exposes read-only previews for monthly UMP/UMK and selected UMSK, employer BPJS contributions, THR entitlement/accrual and ordinary-workday overtime. It does not alter experimental daily wages, hiring, payroll cash, HPP or runtime.
- Payroll preview rates: BPJS Health 4% employer / 1% employee with Rp12m wage-base cap; BPJS TK JHT 3.7%/2%, JKK employer 0.24–1.74% by verified risk class, JKM 0.3%, JP 2%/1% with explicit capped base, and JKP no separate contribution. THR and overtime use current cited rules. PPh 21 is out of scope.
- Remaining payroll gates: JP wage ceiling, JKK risk-class mapping, BPJS Health micro/small lower wage base, PPh 21 withholding/gross-up, daily/piece-rate THR normalization, 2027 THR circular, and public-holiday/rest-day overtime rates.
- Seven dryer asking prices range from Rp84.23m to Rp147m displayed, with mixed VAT treatment and mostly unknown capacity/energy. Fifteen waste-treatment listings include biodigesters, bioelectric packages, compost shredders/choppers, hammer mill and organic-waste press. Seller claims remain unverified; no comparable CAPEX, gas yield/kg, compost yield or digestate value is derived.
- Existing `js/unit_economics.js` calculates source-backed electricity cost previews from optional `electricityMetersMonthly` records using Q4 2026 PLN B-1/B-2 classes. B-3 WBP/LWBP remains blocked pending actual load profile and K factor.
- No recipes, HPP, CAPEX defaults, machine kWh/batch, universal biogas yield, compost conversion factor, digestate market price, payroll default or waste-treatment runtime option were promoted. No task percentage changed.
- Project-wide gates remain: translation readiness **0/60**; validated Tier 1–4 commodity models **0/60**. Existing accounting, staff and production engines only; no replacement engine created.
- The broader `tests/commodity-evidence-crosswalk.test.js` remains outside configured CI pending AT-005/AT-010 reconciliation; do not claim it is clean.
- Next: obtain written RFQs and technical sheets; acceptance-test machines using actual BSF substrate/frass; resolve UMSK 2027 KBLI tables; verify JP ceiling, JKK risk class and BPJS Health micro/small base; add PPh 21 and 2027 THR only after official inputs; continue translation of remaining commodities. Unknown values remain null.

