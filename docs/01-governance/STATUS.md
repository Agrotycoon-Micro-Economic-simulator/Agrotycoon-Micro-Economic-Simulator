---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-27
latest_code_test_sha: 2295145c962e24c229d9c1eea16b87b4ea0d8929
latest_code_candidate_sha: 1e6e44cf1c655a18d417b514bf8ad80a882cbd7c
candidate_ci_run_id: 52138703944
candidate_ci_status: in_progress_exact_sha_node_pass_browser_pending
latest_bsf_trial_data_sha: 1cb86e2b761c931fa54e35bec7115438c137db11
latest_research_data_sha: bd16fe755dc4dbc3a0b4014eecfe53e25e7a1acd
latest_tariff_data_sha: 3e704816d0d490aba86ece6cae00f86fa7ce95e6
latest_dryer_market_data_sha: 13916707af3b0a5780603058fab6b603c10858e1
latest_waste_treatment_market_data_sha: 39e965a337e695149e60de89a01763e10c777633
latest_wage_data_sha: 8f4d697fc76b3bb430daa149648483490639c234
latest_payroll_overhead_data_sha: bd16fe755dc4dbc3a0b4014eecfe53e25e7a1acd
latest_registry_data_sha: 35f48430b5422f50be5259570d6edd161e4827ac
latest_ci_run_id: 52126581038
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-27-jabar-umsk-2027-targeted-extraction.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-27.md
---

# Agrotycoon — current status

## Latest verified checkpoint — 27 December 2026

- Active branch: `feat/production-tier-taxonomy`. Code/test SHA `2295145c962e24c229d9c1eea16b87b4ea0d8929` passed exact-SHA GitHub Actions run [`52126581038`](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52126581038): standalone Node regression, browser smoke and E2E all succeeded. Later documentation-only commits do not alter this tested SHA.
- BSF research inventory: **8 feeding trials, 7 nutrient/composition studies, 2 substrate studies, 2 processing studies and 1 international model-based economic study**. Canonical production recipe registry v1.4.0: **133 source records / 0 recipes**.
- Separate Indonesia datasets cover Q4 2026 PLN business electricity tariffs; 7 dryer asking-price observations; 15 biodigester/compost/waste-processing listings; **19** monthly UMP/UMK observations for 2026–2027; **23** selected Jabar 2026 UMSK rows; **7** selected Jabar 2027 UMSK rows; and BPJS/THR/overtime payroll rules.
- UU No. 27 Tahun 2026 (effective 28 Oct 2026) is reflected in the staff wage preview: qualifying micro/small enterprises nationwide require a wage agreement with a floor of at least 50% UMP/UMK; service of 1 year or more uses wage structure and scale; UMSK must exceed UMK.
- Jabar 2027 UMSK: official PPID confirms Kepgub 561.7/Kep.749-Kesra/2026, 470 sectors across 20 localities, effective 1 Jan 2027 for medium/large enterprises. Seven Agrotycoon-relevant rows were transcribed from a secondary-hosted copy; the primary JDIH attachment remains unverified, so these rows stay blocked from payroll comparison pending primary attachment verification. Kabupaten Bekasi KBLI 10801 is additionally blocked because captured UMSK Rp6,311,284 is below UMK Rp6,427,656. Cianjur 2027 UMK Rp3,600,000 was added.
- Jabar 2026 UMSK includes poultry farming (Subang KBLI 01461), poultry breeding (01468), poultry (Sukabumi 01441), animal-feed manufacturing (Kota Bekasi 10801), processed food and chicken wholesale. Two Kabupaten Bekasi source conflicts remain blocked: duplicate KBLI 10510 values and KBLI 10801 below base UMK.
- Existing `js/staff.js` exposes read-only previews for monthly UMP/UMK and selected UMSK, employer BPJS contributions, THR entitlement/accrual and ordinary-workday overtime. The UMSK lookup is year-specific. Secondary-copy 2027 rows return a primary-attachment verification gate; below-UMK rows return a legal-conflict gate. No payroll or runtime values are changed.
- Payroll preview rates: BPJS Health 4% employer / 1% employee with Rp12m wage-base cap; BPJS TK JHT 3.7%/2%, JKK employer 0.24–1.74% by verified risk class, JKM 0.3%, JP 2%/1% with explicit capped base, and JKP no separate contribution. THR and overtime use current cited rules. PPh 21 is out of scope.
- Remaining payroll gates: JP wage ceiling, JKK risk-class mapping, BPJS Health micro/small lower wage base, PPh 21 withholding/gross-up, daily/piece-rate THR normalization, 2027 THR circular, public-holiday/rest-day overtime rates, and primary signed UMSK 2027 attachment verification.
- Seven dryer asking prices range from Rp84.23m to Rp147m displayed, with mixed VAT treatment and mostly unknown capacity/energy. Fifteen waste-treatment listings include biodigesters, bioelectric packages, compost shredders/choppers, hammer mill and organic-waste press. Seller claims remain unverified; no comparable CAPEX, gas yield/kg, compost yield or digestate value is derived.
- Existing `js/unit_economics.js` calculates source-backed electricity cost previews from optional `electricityMetersMonthly` records using Q4 2026 PLN B-1/B-2 classes. B-3 WBP/LWBP remains blocked pending actual load profile and K factor.
- No recipes, HPP, CAPEX defaults, machine kWh/batch, universal biogas yield, compost conversion factor, digestate market price, payroll default or waste-treatment runtime option were promoted. No task percentage changed.
- Project-wide gates remain: translation readiness **0/60**; validated Tier 1–4 commodity models **0/60**. Existing accounting, staff and production engines only; no replacement engine created.
- Existing `js/livestock_cost_structure.js` now exposes read-only case-specific facility/waste economic previews for the Politala layer close-house building, Sleman integrated cattle biogas/compost design, and Pinrang group biogas installations. Preview values preserve source denominators, conflicting annual benefits, unmeasured gas yield and CAPEX/OPEX scope limits. No runtime eligibility, default CAPEX, depreciation, waste yield or game parameter is granted.
- The broader `tests/commodity-evidence-crosswalk.test.js` remains outside configured CI pending AT-005/AT-010 reconciliation; do not claim it is clean.
- Next: obtain the primary UMSK 2027 attachment and resolve Kabupaten Bekasi KBLI 10801; obtain written equipment RFQs and technical sheets; acceptance-test machines using actual BSF substrate/frass; verify JP ceiling, JKK risk class and BPJS Health micro/small base; add PPh 21 and 2027 THR only after official inputs; continue translation of remaining commodities. Unknown values remain null.
- Latest code candidate `bab3fbfeda807b51732ad858acf5fa977e75a61c` extends the existing livestock cost-structure module with case-specific facility/waste previews and regression assertions. Exact-SHA candidate CI run `52138703944` is in progress on `1e6e44cf1c655a18d417b514bf8ad80a882cbd7c`; all Node regression stages passed, browser smoke/E2E are pending.

