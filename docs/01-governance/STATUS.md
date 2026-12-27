---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-27
latest_code_test_sha: dd04d4404d6e64c9da6bc857aa09ceb6bba6d394
latest_bsf_trial_data_sha: 1cb86e2b761c931fa54e35bec7115438c137db11
latest_research_data_sha: 374e1a434dbba6e8461dcd3c46aee84413f5440e
latest_tariff_data_sha: 3e704816d0d490aba86ece6cae00f86fa7ce95e6
latest_dryer_market_data_sha: 13916707af3b0a5780603058fab6b603c10858e1
latest_registry_data_sha: 1e03d4cdf38067bbcb34a664e217b38ce0b41e2c
latest_wage_data_sha: 374e1a434dbba6e8461dcd3c46aee84413f5440e
latest_ci_run_id: 52111702018
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-27-indonesia-minimum-wage-staff-preview.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-27.md
---

# Agrotycoon — current status

## Latest verified checkpoint — 27 December 2026

- Active branch: `feat/production-tier-taxonomy`. Code/test SHA `dd04d4404d6e64c9da6bc857aa09ceb6bba6d394` passed exact-SHA GitHub Actions run [`52111702018`](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52111702018): all standalone Node regression suites, browser smoke and E2E. Documentation-only descendants do not alter the tested code SHA. Documentation-only descendants do not alter the tested code SHA.
- BSF research inventory: **8 feeding trials, 7 nutrient/composition studies, 2 substrate studies, 2 processing studies and 1 international model-based economic study**. Canonical production recipe registry v1.4.0: **132 source records / 0 recipes**.
- Added separate Indonesia research datasets for PLN business electricity tariffs (Q4 2026), seven dryer asking-price observations, 15 biodigester/compost/waste-processing listings and 12 official monthly UMP/UMK observations for six Jabodetabek regions in 2026 and 2027. These are separate from BSF trial data.
- Existing `js/unit_economics.js` now calculates electricity cost from optional `electricityMetersMonthly` records using Q4 2026 PLN B-1/B-2 tariff classes. It applies regular minimum billing only where specified, distinguishes prepaid billing and excludes upstream meter cost from stand-only view while retaining it in the integrated chain. The result is a source-backed preview, not a runtime price default. B-3 WBP/LWBP remains blocked pending actual load profile and K factor.
- Seven dryer asking prices range from Rp84.23m to Rp147m displayed, with mixed VAT treatment and mostly unknown capacity/energy. These are not formal quotations or comparable CAPEX.
- Fifteen waste-treatment listings cover biodigesters, bioelectric packages, compost shredders/choppers, hammer mill and organic-waste press. Seller claims include KPS 1000L 25 kg/day organic waste, BD 3000–9000L claimed 6–18 m³ biogas/day and Type 150 shredder ~800 kg/hour. These remain unverified marketplace claims; no gas yield per kg, compost yield or digestate value is derived.
- Jakarta RFQ leads documented for equipment and biogas engineering include PT Buat Agrovatio Indotama, PT Surya Agro Mandiri, PT Agro Tunas Teknik, PT Organics, PT Prima Agri Indo, EnviTec, PT Asia Biogas Indonesia and Gree Energy. They are leads only; no written quotations or site acceptance tests recorded.
- No recipes, HPP, CAPEX defaults, machine kWh/batch, universal biogas yield, compost conversion factor, digestate market price or waste-treatment runtime option were promoted. No task percentage changed.
- Project-wide gates remain: translation readiness **0/60**; validated Tier 1–4 commodity models **0/60**. Existing accounting and production engines only; no replacement engine created.
- The broader `tests/commodity-evidence-crosswalk.test.js` remains outside configured CI pending AT-005/AT-010 reconciliation; do not claim it is clean.
- Next: obtain written RFQs and technical sheets; run acceptance tests with actual BSF substrate/frass; record kWh/batch, labor, cleaning, maintenance, VAT, installation, civil works, warranty, biogas feedstock basis, methane fraction and digestate analysis. Continue translation of the remaining commodity evidence. Unknown values remain null.

