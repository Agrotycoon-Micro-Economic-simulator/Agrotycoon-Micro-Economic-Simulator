---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-28
latest_code_test_sha: 35b2f74720f3f3f3897d9e728399d4c0d42b45b8
latest_code_candidate_sha: 94e8bb01e082b674f8f175aa656e386de4e4464d
candidate_ci_run_id: 52281217724
candidate_ci_status: success_exact_sha
latest_bsf_trial_data_sha: 2c74dc5f57fec305534838bf43eb95facb07f8b2
latest_research_data_sha: dafc8a4c7fc6a6d5022c574c742c1e9d7f4b6472
latest_tariff_data_sha: 3e704816d0d490aba86ece6cae00f86fa7ce95e6
latest_dryer_market_data_sha: 13916707af3b0a5780603058fab6b603c10858e1
latest_waste_treatment_market_data_sha: 39e965a337e695149e60de89a01763e10c777633
latest_wage_data_sha: af5b36b2bf7a5c794f7e360be16cf611b237de6e
latest_payroll_overhead_data_sha: bd16fe755dc4dbc3a0b4014eecfe53e25e7a1acd
latest_registry_data_sha: 19951c76aa93b82bf8fade86222f141cfa27755d
latest_ci_run_id: 52280623545
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-28-bsf-processing-labor-milling-water-translation.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-27.md
---

# Agrotycoon — current status

## Latest verified checkpoint — 28 December 2026
- BSF post-harvest/process translation expanded with Grau et al. 2023 Surabaya time-motion (8 separate labor denominators) and Duca et al. 2025 medium-scale LCA inventory. Duca organic-residue milling reports 142–178 kWh/t fresh larvae (0.142–0.178 kWh/kg). Table 2 labels the mill 2.2 kWh at 100 kg/h but omits the time basis. The 0.022 kWh/kg figure is conditional only if 2.2 kWh means one operating-hour consumption, and refers to organic-residue input. The LCA inventory is per kg fresh-larvae output, so the denominators differ and no ratio is valid. Preserve both observations separately. Cleaning water remains 2.19–2.64 kg/t; this is not blanching or total process water. Blanching-water volume, feed pelletizing electricity and post-harvest meal-grinding electricity remain null. The Surabaya study's 5% CAPEX maintenance and straight-line depreciation are retained as case assumptions, not universal defaults. Registry now has 135 source records / 0 recipes. Exact-SHA CI run `52280623545` passed on `94e8bb01e082b674f8f175aa656e386de4e4464d`. Report: `docs/01-governance/commit-reports/2026-12-28-bsf-processing-labor-milling-water-translation.md`.
- UPI Jember BSF poultry-feed case labor intensity is now translated: 4 workers × 5.4167 reported hours/day × 240 days = 5,200.032 labor-hours/year; divided by 12,000 kg output = 0.433336 labor-hours/kg. Jember UMK 2026 (Rp3,012,197/month) and 2027 (Rp3,277,270.34/month) were added to the wage dataset and staffing preview. The 2027 qualifying micro/small agreement floor is Rp1,638,635.17/month, but only conditionally. Actual wage cost remains null because worker contract hours, employment classification, enterprise scale and payroll risk inputs are not disclosed. Exact-SHA CI run `52277179687` passed on `91f8c4c6e2f67360fa3de72716fa39d7f9b747f1`. Report: `docs/01-governance/commit-reports/2026-12-28-bsf-labor-intensity-translation.md`.
- BSF substrate translation candidate `ac2c75686a72e2fba88c9ac2d75d8f0834576149` passed exact-SHA GitHub Actions run `52268340609`. The earlier floating-point assertion failure on `d5ad290` was corrected by rounding derived mass sums and remainders to eight decimal places.
- New BSF dryer electricity-cost candidate `834d8d7d79b5ca8d44aa17be391ad85a3bad994e` adds a Q4 2026 PLN B-2/TR marginal electricity-cost scenario to the existing Mungchu rotating-tray dryer study translation. It calculates per-batch and per-estimated-final-product electricity costs across all nine conditions. Exact-SHA workflow run `52273351465` failed at an existing energy-intensity assertion because its tolerance was tighter than the eight-decimal rounded preview. The assertion tolerance was aligned in candidate `cd21b64df9d709bb4c466ade5ea02f372e4fd3bc`; exact-SHA run `52273589295` completed successfully, including focused BSF regression, standalone suites, browser smoke and E2E.
- Mungchu 12 kg wet batch at 64.83% initial moisture and 10% final moisture gives 4.2204 kg calculated dry matter, 4.689333 kg estimated final product and 7.310667 kg estimated water removal, assuming dry-matter conservation. Under the conditional B-2/TR regular rate Rp1,444.70/kWh, the 60 C / 10 rpm condition uses 9.35 kWh and translates to Rp13,507.95 per batch or Rp2,880.57 per estimated kg final product. This is marginal energy only; regular minimum billing, PPJ, fees and actual customer-class selection remain separate.
- IPB 2026 rotary dryer evidence remains separate: actual 4 kg/batch vs theoretical 22.81 kg/batch, 9.08% final moisture, reported HPP Rp26,316/kg and BEP 263 kg/year. Detailed HPP and energy components are unavailable from the accessible abstract; do not reconcile against Mungchu energy scenario.
- No runtime/game parameter, HPP, recipe, dryer capacity or tariff class is promoted. BSF recipe registry now contains 135 source records / 0 validated recipes; TODO percentages unchanged. Report: `docs/01-governance/commit-reports/2026-12-28-bsf-processing-labor-milling-water-translation.md`.

- Active branch: `feat/production-tier-taxonomy`. Latest code/test SHA `94e8bb01e082b674f8f175aa656e386de4e4464d` passed exact-SHA GitHub Actions run [`52280623545`](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/52280623545): targeted and standalone Node regression suites, browser smoke and E2E succeeded. Later documentation-only commits follow this tested SHA.
- Commodity translation progress is now reported in separate stages: 60/60 research profiles; 60/60 source-key links; 43/60 research-to-model preview artifacts; 25/60 game-price band previews (all approval-pending); 0 remaining basic research-profile gaps. Complete Tier 1–4 validation remains 0/60. This is a computed, regression-tested distinction; see `docs/01-governance/commit-reports/2026-12-28-commodity-translation-progress-accounting.md`.
- `udang_vaname` basic research gap is closed with BPS Kabupaten Sumenep 2025 Table 2.3.1 local 2024 evidence: 6,472.57 tonne, production value Rp407,772 million, weighted average Rp63,000/kg. This is a local output-valuation reference, not a national producer-price or verified transaction series; research note `docs/02-research/official-statistics/BPS_SUMENEP_VANNAMEI_AQUACULTURE_2024.md`.
- Kementan Pusdatin producer-price evidence now includes a separate January 2026 latest observation for five series from the February 2026 bulletin. Live-animal unit label remains different from the 2025 compilation (Rp/kg/BH vs Rp/Kg/BT); both are preserved without semantic normalization. No runtime/game parameter promotion. Report: `docs/01-governance/commit-reports/2026-12-28-kementan-january-2026-producer-price-supplement.md`.
- BSF research inventory: **8 feeding trials, 7 nutrient/composition studies, 2 substrate studies, 4 processing studies and 1 international model-based economic study**. Canonical production recipe registry v1.4.0: **135 source records / 0 recipes**.
- Separate Indonesia datasets cover Q4 2026 PLN business electricity tariffs; 7 dryer asking-price observations; 15 biodigester/compost/waste-processing listings; **21** monthly UMP/UMK observations for 2026–2027; **23** selected Jabar 2026 UMSK rows; **7** selected Jabar 2027 UMSK rows; and BPJS/THR/overtime payroll rules.
- UU No. 27 Tahun 2026 (effective 28 Oct 2026) is reflected in the staff wage preview: qualifying micro/small enterprises nationwide require a wage agreement with a floor of at least 50% UMP/UMK; service of 1 year or more uses wage structure and scale; UMSK must exceed UMK.
- Jabar 2027 UMSK: official PPID confirms Kepgub 561.7/Kep.749-Kesra/2026, 470 sectors across 20 localities, effective 1 Jan 2027 for medium/large enterprises. Seven Agrotycoon-relevant rows were transcribed from a secondary-hosted copy; the primary JDIH attachment remains unverified, so these rows stay blocked from payroll comparison pending primary attachment verification. Kabupaten Bekasi KBLI 10801 is additionally blocked because captured UMSK Rp6,311,284 is below UMK Rp6,427,656. Cianjur 2027 UMK Rp3,600,000 was added.
- Jabar 2026 UMSK includes poultry farming (Subang KBLI 01461), poultry breeding (01468), poultry (Sukabumi 01441), animal-feed manufacturing (Kota Bekasi 10801), processed food and chicken wholesale. Two Kabupaten Bekasi source conflicts remain blocked: duplicate KBLI 10510 values and KBLI 10801 below base UMK.
- Existing `js/staff.js` exposes read-only previews for monthly UMP/UMK and selected UMSK, employer BPJS contributions, THR entitlement/accrual and ordinary-workday overtime. The UMSK lookup is year-specific. Secondary-copy 2027 rows return a primary-attachment verification gate; below-UMK rows return a legal-conflict gate. No payroll or runtime values are changed.
- Payroll preview rates: BPJS Health 4% employer / 1% employee with Rp12m wage-base cap; BPJS TK JHT 3.7%/2%, JKK employer 0.24–1.74% by verified risk class, JKM 0.3%, JP 2%/1% with explicit capped base, and JKP no separate contribution. THR and overtime use current cited rules. PPh 21 is out of scope.
- Remaining payroll gates: JP wage ceiling, JKK risk-class mapping, BPJS Health micro/small lower wage base, PPh 21 withholding/gross-up, daily/piece-rate THR normalization, 2027 THR circular, public-holiday/rest-day overtime rates, and primary signed UMSK 2027 attachment verification.
- Seven dryer asking prices range from Rp84.23m to Rp147m displayed, with mixed VAT treatment and mostly unknown capacity/energy. Fifteen waste-treatment listings include biodigesters, bioelectric packages, compost shredders/choppers, hammer mill and organic-waste press. Seller claims remain unverified; no comparable CAPEX, gas yield/kg, compost yield or digestate value is derived.
- Existing `js/unit_economics.js` calculates source-backed electricity cost previews from optional `electricityMetersMonthly` records using Q4 2026 PLN B-1/B-2 classes. B-3 WBP/LWBP remains blocked pending actual load profile and K factor.
- No recipes, HPP, CAPEX defaults, machine kWh/batch, universal biogas yield, compost conversion factor, digestate market price, payroll default or waste-treatment runtime option were promoted. No task percentage changed.
- Project-wide strict gate: complete Tier 1–4 commodity models **0/60**. This is not a zero-translation-work claim: the measured crosswalk has 43/60 research-to-model preview artifacts and 25/60 game-price band previews awaiting owner approval. Existing accounting, staff and production engines only; no replacement engine created.
- Existing `js/livestock_cost_structure.js` now exposes read-only case-specific facility/waste economic previews for the Politala layer close-house building, Sleman integrated cattle biogas/compost design, and Pinrang group biogas installations. Preview values preserve source denominators, conflicting annual benefits, unmeasured gas yield and CAPEX/OPEX scope limits. No runtime eligibility, default CAPEX, depreciation, waste yield or game parameter is granted.
- The broader `tests/commodity-evidence-crosswalk.test.js` remains outside configured CI pending AT-005/AT-010 reconciliation; do not claim it is clean.
- Next: obtain the primary UMSK 2027 attachment and resolve Kabupaten Bekasi KBLI 10801; obtain written equipment RFQs and technical sheets; acceptance-test machines using actual BSF substrate/frass; verify JP ceiling, JKK risk class and BPJS Health micro/small base; add PPh 21 and 2027 THR only after official inputs; continue translation of remaining commodities. Unknown values remain null.
- Latest code/test candidate `736f89b9fd44a544c5492d783483c1a370069bc6` preserves an Alafif et al. 2025 BSFL AME/AMEn conflict between PubMed/ScienceDirect abstract and PMC full text in both research JSON and the existing livestock evidence registry. Exact-SHA CI run `52249300377` passed; do not promote either set to nutrient calibration.



## 2026-12-28 — BSF dryer translation checkpoint

- Added study-specific mass-balance and energy-intensity preview for Mungchu et al. 2026 rotating-tray dryer, retaining all nine temperature/rotation conditions separately.
- Added IPB rotary-dryer actual-vs-theoretical capacity ratio; energy remains null because the accessible thesis abstract does not expose kWh/batch.
- Exact-SHA workflow run 52255033340 succeeded on SHA 175d35c9c6bd260edecdc4162d39b6b9cf4fe33c. Final field-mapping correction is candidate SHA 659f7deee6c7abd33980c779f8e6684e6aa39ee1; exact-SHA CI run 52255108502 is pending at handoff.
- No HPP, CAPEX, recipe, drying coefficient, commercial benchmark, or runtime/game parameter was promoted. Mass balance uses an explicit dry-matter-conservation assumption. Translation readiness and Tier 1–4 validated counts remain unchanged.


- BSF dryer processing translation is now verified on exact SHA `659f7deee6c7abd33980c779f8e6684e6aa39ee1`; Actions run `52255108502` succeeded, including focused academic regression, all standalone Node suites, browser smoke and E2E. Report: `docs/01-governance/commit-reports/2026-12-28-bsf-dryer-processing-translation.md`.


## 2026-12-28 — Kementan Pusdatin 2025 producer-price translation

- Extended the existing `buildKementanPusdatinLivestockPricePreview` adapter to produce explicit audit statistics from the 12 monthly national producer-price observations: observed-month count, locally computed arithmetic mean, min/max month and value, month-on-month changes, December-vs-November and December-vs-baseline changes.
- Source units and product stages remain literal. Live animal `Rp/Kg/BT` is not converted to carcass/kg; layer eggs `Rp/Kg` and native-chicken eggs `Rp/Butir` remain separate. Sapi and ayam buras source records remain unmapped because the catalog/product form mapping is not exact.
- Mapped series remain only broiler live animal to `ayam_pedaging` and layer egg producer price to `ayam_petelur`. No regional factor, price floor/ceiling, game price, HPP, or runtime value is derived.
- Source: Kementan Pusdatin, Statistik Terkini Ekonomi Pertanian Januari 2026, Tabel 49, printed p.58/PDF p.72; attribution to SIMONternak Ditjen PKH. Do not relabel this series as BPS.
- Code SHA `be32b201b8a48a8d274bc33156eed5ac6460286e`; test SHA `9beae7b999985a42a5d766b2c8236d65f77a14db`. Exact-SHA Actions run `52256520000` pending at update; previous fully verified code/test SHA remains `659f7deee6c7abd33980c779f8e6684e6aa39ee1`, run `52255108502` SUCCESS.


- Kementan Pusdatin 2025 monthly livestock producer-price translation code/test SHA `9beae7b999985a42a5d766b2c8236d65f77a14db` passed exact-SHA Actions run `52256520000` (29/29 steps). Report: `docs/01-governance/commit-reports/2026-12-28-kementan-pusdatin-producer-price-translation.md`.
- Unit-label caution: the January 2026 compilation labels live-animal series `Rp/Kg/BT`; earlier 2025 monthly bulletins use `Rp/Kg/BH`. The adapter preserves the compilation's literal unit and performs no normalization; semantic equivalence requires source clarification.
