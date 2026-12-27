---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-27
latest_code_test_sha: fac388bd62debf079a6d4eb3e39bc5c9d44e8924
latest_research_data_sha: 738157247c93fb00bd596202fb87b8a682571f79
latest_bsf_trial_data_sha: 738157247c93fb00bd596202fb87b8a682571f79
latest_ci_run_id: 52088300010
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-27-bsf-live-larvae-and-indonesian-feed-cost-expansion.md
archive: docs/01-governance/archive/STATUS_HISTORY_2026-12-26.md
---

# Agrotycoon — current status

## Latest verified checkpoint — 27 December 2026

- Active branch: `feat/production-tier-taxonomy`. Latest code/test SHA `3adb2b447900bc207c8b0f7f9f2004e635350902` passed exact-SHA Actions run `52081177212` SUCCESS, including all standalone Node suites, focused BSF academic translation, browser smoke and E2E. Later TODO, STATUS, handoff and commit-report commits are documentation-only descendants.
- Eight BSF broiler feeding trials now remain separate in the research JSON and crosswalk: Udayana 2024/2025, Andalas 2026, Universitas Brawijaya 2025, Lithuania 2026, Dörper 2024 live larvae vs meal/oil, Brah 2025 live-larvae dose, and Permana-IPB 2024 performance/economics. Treatment deltas preserve each study's control, product form, time period and denominator. The crosswalk now honors explicit `controlTreatmentId`, so IPB R1 is the matched 0% BSF mixed-ration control and R0 remains a separate commercial-finisher benchmark.
- BSF research now includes one broiler AME/nutrient assay (defatted meal, full-fat meal and larvae fat) and one Dutch model-based supply-chain economic study, alongside the eight feeding trials. Dörper's 67.6% live-larvae moisture is sample-specific; its 3.086 kg fresh/kg DM conversion is derived and blocked from universal use. Permana-IPB's feed-cost comparison assumes BSF meal priced at soybean meal; table/text reduction mismatch and per-bird cost non-monotonicity remain explicit. IOFC per bird and IOFCC per kg live weight are separate metrics.
- Canonical production recipe evidence registry v1.4.0 now contains **118 source records / 0 recipes**. Research JSON SHA `4624ddd2c1e7843710a5933455a04d0cf828adb6`; canonical source-registry SHA `4d5bb8a6ef2699279ff61a677d2ac64b6131bccb`.
- BSF evidence now also includes Kaewtapee et al. 2025 substrate-specific chitin estimates and laying-hen amino-acid digestibility (cross-species only), Bonomini et al. 2024 in-vitro chitin fractionation, and Mungchu et al. 2026 rotating-tray dryer energy data for a 12 kg batch. Research JSON totals: 6 nutrient/digestibility studies, 1 substrate study, 1 processing study; canonical registry: 125 sources / 0 recipes. No chitin penalty, universal dryer kWh/kg, microbial safety, nutrient retention, HPP, CAPEX or runtime parameter promoted.
- New BSF nutrient research adds Mahmoud & Ravindran 2025 pre-pupae AME/SID, Alafif et al. 2025 full-fat larvae AME/SID by three substrate streams, and Kaewtapee et al. 2026 composition/SID. Fitriana et al. 2025 adds Surabaya-Sidoarjo organic substrate mapping; output period and denominator ambiguity explicitly block substrate-to-larvae yield and frass mass balance. Research JSON: 4 nutrient studies / 1 substrate study; source registry: 122 records / 0 recipes. Crosswalk exposes nutrient and substrate evidence separately; no nutrient BOM, drying energy, chitin, HPP, CAPEX or runtime parameter promoted.
- Broiler West Sumatra 2026 now exposes per-kg liveweight cost composition for four closed/open × small/medium cases. BSF Jember feed-business evidence now includes production run-rate, maggot mass intensity, ten-year cashflow, BEP/NPV/IRR/Net B/C/payback and sensitivity scenarios. Both remain research-only; ingredient BOM and maggot moisture basis are unresolved, and no HPP/recipe/CAPEX/finance/game parameter is approved.
- An-Nur generic BSF pellet evidence now includes per-kg/per-package cost-component previews, process/facility stages and BEP reconciliation; the fixed-cost/depreciation monthly period is not reconciled with the output period, so its derived unit HPP is blocked from comparable calibration. UIN Suska household BSF cultivation now includes 40-day/10kg batch, five-tier cage design, operating envelope, component cost per kg and avoided-purchase savings. Family labor, substrate logistics and fresh/dry mass basis remain unresolved; no game parameter is approved.
- Feed machinery supplier dataset now contains 17 options across forage preparation, milling/mixing, dry pellet press/drying, floating-feed extrusion, conveying and bag stitching. The four-machine dry-pellet subtotal remains Rp40.78m–Rp41.67m (Andaro alternative Rp49.83m); it is not complete facility CAPEX. AGR-DEX150 spec conflict, missing MSP-JK99 price and missing AGR-ROT300 capacity/power remain explicit.
- New official metadata translation: BPS SIRUSA activity 88253, *Survei Harga Perdesaan di Indonesia 2025*. It records 38 provinces, 400 sample kabupaten/kota in prose, but the displayed locality list is numbered 1–401; the mismatch is retained unresolved. Sampling is multi-stage purposive non-probability; sample unit kecamatan; observation units farmers, farm workers and traders/service providers. Three variable families are explicitly separated: farm-gate output, BPPBM inputs/capital/labor/transport, and KRT rural household consumption.
- This metadata is survey design only. It does not contain the numeric observations in BPS publication 06200.26009. The official numeric PDF/tables remain not retrieved; no 2025 BPS prices were inferred from Kementan or search snippets. Activity 82527 (general producer-price survey) is not joined to activity 88253.
- AT-044 remains 5%; AT-006 remains 15%; AT-021 remains 65%; AT-003 40%; AT-004 35%. Translation readiness remains 0/60; validated Tier 1–4 models remain 0/60. No runtime price, HPP, recipe, yield, CAPEX, depreciation, FCR, feed inclusion, waste route or other game parameter was promoted.
- Broad `tests/commodity-evidence-crosswalk.test.js` previously had 26/48 failures in a trial and remains outside CI pending AT-005/AT-010 reconciliation. Do not claim it is clean.

## 1. Verified checkpoint — 26 December 2026

- Active branch: `feat/production-tier-taxonomy`.
- Latest code/test SHA: `8e35e5d76d86f524e4b5c75ece72429eb8cb628f`. Exact-SHA GitHub Actions run `51946852929`: **SUCCESS**, including the new Kementan Pusdatin 2025 producer-price regression, all existing Node suites, source syntax checks, browser smoke and E2E. Subsequent TODO/STATUS/handoff/report commits are documentation-only descendants.
- Latest research-data commit SHA: `3e57d7cf79a77a845f87b72bb9529e69c63bf7a7`; research registry remains 111 source records / 0 recipes. Five Kementan Pusdatin national monthly 2025 livestock producer-price series are mirrored in `REAL_ECONOMIC_DATA` and exposed through the existing crosswalk; the original JSON research transcription remains separate and authoritative.
- Research registry v1.4.0: **111 source records / 0 recipes**.
- Kementan *Statistik Harga Komoditas Pertanian 2025*: **Tables 5.1–5.47 complete (47/47)**. Observations are annual averages for **2020–2024**, not current 2025 prices. Table 5.1 contains 25 national product series. Tables 5.2–5.47 contain 46 province tables: 45 have 38 visible rows; Table 5.33 has 37 visible rows because source row number 33 is absent.
- Supplementary official Kementan *Statistik Peternakan dan Kesehatan Hewan 2025* data is transcribed: producer Tables 3A.1–3A.3 (live cattle, live broiler, layer eggs; selected province coverage 16/14/15) and consumer Tables 3B.1–3B.3 (beef, broiler meat, layer eggs; 34 provinces), all historical 2020–2024.
- Additional broiler research now includes 3 timestamped YouTube/vidIQ videos, 4 peer-reviewed Indonesian production-economics studies (Sragen, Banjarmasin, Malang, West Sumatra), 3 BSF/maggot feed-production business studies and 3 broiler feeding trials. All are claim-level linked and research-only/blocked.
- Broiler study envelopes: FCR 1.51–1.63; depletion 2.4–3.95%; feed intake 2.798–3.39 kg/bird; feed cost share 65.69–74.3%; DOC share 16.47–24.19%; West Sumatra BEP price Rp17,985–19,553/kg and capital per bird Rp65,414–324,807. These are distinct study samples, not interchangeable runtime constants.
- Closed-house results are not universally significant: the Banjarmasin study found no statistically significant difference for FCR, depletion, feed intake, average body weight or harvest age. No fixed closed-house multiplier is approved.
- BSF feed production studies report distinct products/scales: poultry-feed HPP Rp11,655/kg with Rp27.368m modeled investment and 50 kg/day; generic pellet output 50 kg/run with a BEP-unit conflict; household maggot cultivation 10 kg/40-day batch at Rp6,400/kg but zero-valued family labor and unclear product form. Do not compare or average these HPP values.
- Three broiler feeding trials produce inconsistent results: Udayana 2024 3/6/9% inclusion showed improved FCR means; Udayana 2025 1/2/3% supplementation showed a non-significant adverse FCR trend; Andalas 2026 0–15% fishmeal substitution showed no significant performance effect. No universal inclusion rate or complete nutrient-balanced BOM is approved.
- AT-041 remains open: official BPS *Indikator Pertanian 2024* page metadata and exact download endpoint are verified (publication 05100.25018; catalogue 5102001; 17 October 2025; PDF 19.86 MB), but the PDF binary could not be retrieved in the current environment. Tables 5.5.3 and 5.6.2 remain secondary-copy evidence.
- AT-042 remains open: BPS *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025*, catalog 7103013/publication 06200.26009, released 24 April 2026; official metadata confirms monthly rural producer-price survey coverage in 38 provinces. Numeric tables are not yet extracted/verified from the official PDF. A separate Kementan Pusdatin January 2026 Table 49 now supplies five national monthly 2025 livestock producer-price series (SIMONternak/Ditjen PKH), stored separately; this is not BPS data and does not close AT-042.
- AT-044 added: housing CAPEX and player-selectable livestock waste routes (legal disposal, raw sale, compost, biogas, bio-slurry/digestate and validated alternatives). Four Indonesian case studies registered research-only; no standard CAPEX/OPEX or runtime value approved.
- AT-043 remains open: the three-video pilot covers broiler only; more commodities and social platforms still require timestamped evidence. vidIQ usage for the bounded pilot was 25 credits.
- Registry claims remain `research_only` or explicit `blocked`. **No game price, basePrice, floor/ceiling, HPP, recipe, yield, FCR, physical conversion, inventory value, CAPEX, depreciation, inclusion percentage or runtime quote was promoted.**
- Translation readiness remains `0/60`; fully validated Tier 1–4 economic models remain **0/60**. Completing source extraction does not complete unit economics.
- New translation pass: broiler journal evidence is now normalized by its original denominators (Sragen per bird/cycle; West Sumatra per kg liveweight/cycle) and BSF business cases have separate per-kg/per-package previews. Three feeding trials remain treatment-specific. Conflicts and incomparable forms are preserved; no game parameter, recipe, HPP runtime value or BOM is promoted.

### 1.1 Translation checkpoint — Kementan livestock producer/consumer prices

- Code/test SHA: `16b4b96b5b9c086a21ffe128bcffb2fc6b241d39`; exact-SHA GitHub Actions run `51929910692`: **SUCCESS**, including syntax checks, all standalone Node regressions, browser smoke and E2E.
- Expanded the existing `livestockPrices2024` research record with the six complete Kementan provincial tables 3A.1–3A.3 and 3B.1–3B.3: 147 province rows, each preserving annual observations for 2020–2024.
- Crosswalk preview now computes each province's factor against the national annual average from the same table and year. This yields 735 possible province-year factor calculations across the six tables, without replacing source values.
- Producer and consumer forms remain distinct: live cattle (IDR/kgBH) vs beef (IDR/kg); live broiler (IDR/kgBH) vs broiler meat (IDR/kg); layer eggs remain two separate producer/consumer tables. No liveweight-to-carcass conversion, processing yield, retail margin or cross-stage spread is inferred.
- 2024 national references: live cattle Rp51,625/kgBH; beef Rp135,290/kg; live broiler Rp22,067/kgBH; broiler meat Rp37,277/kg; layer egg producer Rp25,539/kg; layer egg consumer Rp30,275/kg. These are annual historical averages, not current quotes.
- Preserved source-specific producer coverage (16/14/15 provinces) and 34-province consumer coverage; no absent provinces are fabricated. Preserved the publication's attribution note conflict between table footnotes and technical note 6 (PIHPS Nasional download dated 22 April 2025).
- Corrected the legacy live-cattle producer page locator from printed page 33 to page 32 to align with source table 3A.1; the source table and regression now assert the corrected locator.
- All previews remain research-only: `runtimePriceApplied:false`, `gamePriceParameterApproved:false`, `translationReady:false`; no game prices, bounds, HPP, recipes, yields or runtime values were promoted. Existing D-001 coconut owner benchmark remains protected.
- No AT-004/AT-006 completion percentage was raised. Three commodities now expose additional historical producer/consumer price series; Tier 1–4 validation remains 0/60.

### 1.2 Translation checkpoint — BPS UTP livestock cost per head

- Code/test SHA: `0892e920586233f86f69990e2e6a73cecaa95e43`; exact-SHA GitHub Actions run `51930190318`: **SUCCESS**, including syntax checks, all standalone Node regressions, browser smoke and E2E.
- Added `utpLivestockCostPerHeadPreview` to the existing commodity crosswalk for three exact source/catalog matches only: beef cattle (`sapi_potong`), dairy cattle (`sapi_perah`), and meat goats (`kambing`).
- Reused the existing `AgroUnitEconomics.previewPublishedCostPerDenominatorHead` helper. Source amounts in thousand Rp are converted to nominal Rp per reported head for BPS UTP reference period 2023-06-01 through 2024-05-31. This is not a production-cycle, per-kg, or per-lot HPP.
- Per-head published production costs: beef cattle Rp716,120; dairy cattle Rp5,094,660; meat goat Rp155,390. Feed component references: Rp342,250; Rp4,074,740; Rp57,850 respectively.
- Component arithmetic remains separate: beef cattle component sum Rp716,130 (+Rp10 vs reported cost); dairy Rp5,094,650 (-Rp10); meat goat Rp155,380 (-Rp10). Shares are calculated against the published total cost and are not forced to sum to 100%.
- The BPS catalog metadata is confirmed, but the original table PDF/images are not yet visually verified; the record retains `official_catalog_confirmed_secondary_table_transcription_not_primary_pdf_verified`. No unverified source value is treated as a runtime fact.
- No proxy mapping for domba, bebek, native chicken, Muscovy duck or buffalo. They remain unmapped because the present record's species/product form or denominator does not match the catalog item.
- All previews remain `runtimeCostApplied:false`, `hppEligible:false`, `perCycleCostEligible:false`, `physicalOutputDenominatorAvailable:false`, and `gameParameterApproved:false`. AT-004/AT-006 progress unchanged; validated Tier 1–4 models remain 0/60.

### 1.3 Translation checkpoint — BPS UTP full livestock cost tables 8.3.1–8.3.10

- Code/test SHA: `7022e82715e583e6b29732fa21d44503d9624edd`; exact-SHA GitHub Actions run `51931444090`: **SUCCESS**, including syntax checks, Node regressions, Library/government/fiscal/source-integrity checks, browser smoke and E2E.
- Expanded the existing BPS UTP research registry to all ten tables 8.3.1–8.3.10: beef cattle, dairy cattle, buffalo, pig, meat goat, sheep, native chicken, laying duck, Muscovy duck, and broiler. All source values remain in thousand Rp, with original source denominator and 2024 SEP period preserved.
- Corrected buffalo Table 8.3.3 component mapping: fuel 59.16; electricity/water 4.08; land 93.09; livestock services 7.09; other 59.67 thousand Rp. Component sum is 533.98 vs reported total 533.97 (+0.01), not the prior contaminated 427.32 / -106.65 record.
- Audited remaining arithmetic without forcing reconciliation: pig components 518.50 vs total 518.55 (-0.05); beef +0.01; dairy -0.01; goat -0.01; sheep 0; native chicken +0.01; laying duck 0; Muscovy duck 0; broiler +0.01 thousand Rp. Source-reported totals and component sums remain distinct.
- Crosswalk now maps exact catalog matches for `sapi_potong`, `sapi_perah`, `kambing`, `domba`, and `ayam_pedaging`. Broiler source denominator remains per 5,000 heads; existing denominator helper converts nominal amounts to per-head preview while preserving source denominator and denominatorHeads=5000.
- 2024 published cost references: beef Rp716,120/head; dairy Rp5,094,660/head; buffalo Rp533,970/head; pig Rp518,550/head; goat Rp155,390/head; sheep Rp242,910/head; native chicken Rp15,610/head; Muscovy duck Rp20,750/head; laying duck Rp75,420,460/1,000 heads; broiler Rp126,445,060/5,000 heads. Feed components respectively: Rp342,250; Rp4,074,740; Rp143,840; Rp377,240; Rp57,850; Rp135,420; Rp10,940; Rp15,560; Rp60,009,130/1,000 heads; Rp81,754,620/5,000 heads.
- Source verification was upgraded from catalog-only/secondary snippets to full-text table checks against an accessible copy of the BPS publication (publication number 05200.26001). Official BPS catalog metadata is confirmed; original PDF page images have **not** been visually checked. Quality status: `official_catalog_and_full_text_mirror_verified_primary_pdf_image_not_verified`.
- No proxy mappings for buffalo, pig, native chicken, laying duck or Muscovy duck to unrelated catalog IDs. No production cycle, age class, physical output kg, carcass yield, feed conversion, or per-cycle HPP inferred.
- All crosswalk previews remain research-only: `runtimeCostApplied:false`, `hppEligible:false`, `perCycleCostEligible:false`, `physicalOutputDenominatorAvailable:false`, `gameParameterApproved:false`. AT-004/AT-006 percentages unchanged; validated Tier 1–4 models remain 0/60.

## 2. Active priorities and open gates

| ID | Work | Progress | State |
|---|---|---:|---|
| AT-040 | Extract and classify Kementan consumer-price Tables 5.1–5.47 | 100% | done |
| AT-041 | Direct official-PDF verification for BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 | 50% | blocked pending PDF binary |
| AT-042 | Numeric extraction of BPS 2025 producer-price tables | 25% | in progress |
| AT-043 | Timestamped YouTube/vidIQ/social-media transcript verification | 15% | in progress |
| AT-006 | Complete validated Tier 1–4 economic models for 60 commodities | 15% task progress; 0/60 validated | in progress |
| AT-021 | Cross-source evidence quality, provenance and NULL integrity | 65% | in progress |
| AT-039 | Make-or-buy, sourcing, CAPEX and asset-accounting contracts | 20% | in progress |

The authoritative task register is `docs/01-governance/TODO.md`. Detailed source locators, anomalies, commit lineage and next steps are in `docs/handoff/2026-12.md`.

## 3. Governing rules

- Research observations are source evidence; game parameters are separately translated outputs. Never copy raw research prices into game prices.
- Preserve source unit, product form, geography, period, market stage and evidence class. Unknown values remain `null`; never fabricate, interpolate, smooth or substitute without an approved method.
- Separate official observations, owner business records, derived indicators, technical demonstrations, secondary claims, scenario assumptions and game parameters.
- Runtime promotion requires owner approval, source/claim lineage, exact product identity, compatible unit and market stage, period/geography fit, translation contract and passing tests.
- Do not create a replacement engine. Extend the existing economic, production, accounting, government and market engines only after their data contracts pass.
- The immutable owner coconut benchmark remains separate from national consumer/producer statistics. Do not recalibrate owner data from national averages.
- D-009 null/proxy/fallback gate remains active. No fallback to unrelated commodity forms or market stages.
- Economic data maturation takes priority over new UI/gameplay expansion. Existing architecture and approved decisions must not be replaced or silently simplified.

## 4. Key references

- Decisions: `docs/01-governance/DECISIONS.md`
- Task register: `docs/01-governance/TODO.md`
- Monthly handoff: `docs/handoff/2026-12.md`
- Economic data translation protocol: `docs/03-economic-translation/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`
- Kementan official-statistics index: `docs/02-research/official-statistics/README.md`
- Market intelligence index: `docs/02-research/market-intelligence/README.md`
- Broiler video/vidIQ case studies: `docs/02-research/market-intelligence/YOUTUBE_VIDIQ_BROILER_FARM_CASE_STUDIES_2023_2024.md`
- Broiler production economics: `docs/02-research/market-intelligence/ACADEMIC_BROILER_PRODUCTION_ECONOMICS_2025_2026.md`
- BSF feed production and feeding trials: `docs/02-research/market-intelligence/BSF_MAGGOT_FEED_PRODUCTION_AND_BROILER_TRIALS_2024_2026.md`
- BSF broiler treatment-vs-control translation: `docs/02-research/market-intelligence/BSF_BROILER_FEEDING_TRIAL_COMPARATIVE_TRANSLATION_2024_2026.md`
- Machine-readable BSF evidence: `data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json`
- BPS/Kementan reconciliation: `docs/02-research/official-statistics/BPS_KEMENTAN_2024_PRODUCER_PRICE_CROSS_SOURCE_RECONCILIATION.md`
- Livestock-price report: `docs/01-governance/commit-reports/2026-12-26-kementan-livestock-price-tables-3a1-3b3.md`
- Broiler/BSF report: `docs/01-governance/commit-reports/2026-12-26-broiler-and-bsf-feed-research-expansion.md`


### 1.4 Owner scope addition — housing CAPEX and waste-to-value

- Added four Indonesia-specific case studies and a machine-readable research register in `data/research/livestock-housing-waste-biogas-compost-cases-2024-2026.json`.
- Housing evidence: close-house layer design reported Rp5,804,164,080 building investment over 538.2 m² + 772.2 m² floors; capacity and full equipment scope remain missing, so no per-bird conversion.
- Waste/biogas evidence: Karawang installation cost Rp32,470,000; Pinrang two installations Rp82,410,000 and Rp75,375,000 with separately reported first-year OPEX; Sleman integrated design reports 9.24 m³ biogas/day and estimated energy and bio-slurry value. These are distinct case scopes and not comparable standard costs.
- All figures remain research-only. Need full-text extraction of manure input, herd size, TS/VS, gas yield, CAPEX breakdown, OPEX, realized sales, subsidies, digestate quality and operating uptime before normalization.
- Player options are registered as future economic choices: compliant disposal, raw manure sale, compost, biogas + digestate, and other proven processes. Model costs, capacity, mass balance, compliance, avoided cost and accounting separately; do not double count sales and savings.
- AT-044 is new; AT-006/AT-008/AT-013/AT-020/AT-039 percentages unchanged. No runtime implementation or parameter promotion.


### 1.5 Translation checkpoint — Kementan national livestock producer prices 2025

- Transcribed Table 49 from *Statistik Terkini Ekonomi Pertanian — Januari 2026*, printed p.58/PDF p.72. Source attribution: SIMONternak, Ditjen PKH; data download date 19 January 2026.
- Five national monthly series January–December 2025 with December 2024 baseline: sapi, ayam broiler, ayam buras, telur ayam ras and telur ayam buras.
- Literal units retained: Rp/Kg/BT for live-animal rows, Rp/Kg for layer eggs, Rp/Butir for native-chicken eggs. No assumed expansion of BT, carcass conversion or downstream price mapping.
- Arithmetic means of the 12 monthly observations are stored only as QA statistics, not official annual averages. Published December/December growth is preserved as printed.
- Machine-readable dataset: `data/research/kementan-pusdatin-livestock-producer-prices-2025.json`. All rows are research-only, runtime disabled and game-parameter unapproved.
- AT-042 remains open: direct numeric extraction of BPS publication 06200.26009 and province-level reconciliation are still required. Kementan series is a separate supplemental source.


## 2026-12-27 — feed machinery optional-route evidence update

- Research dataset now contains 17 equipment listings/options across forage preparation, dry-ingredient milling/mixing, standard pellet pressing/drying, floating-feed extrusion, material handling and bag stitching.
- Optional conveyor and packaging assets are separate from production equipment; floating-feed extruders are not treated as interchangeable with standard/sink pellet presses.
- Unresolved supplier claims are preserved: AGR-DEX150 conflicting capacity/power; MSP-JK99 price absent; AGR-ROT300 capacity/power absent. No line throughput or complete facility CAPEX is inferred.
- Research-only gate remains active; no runtime or owner-approved parameter changed. AT-006 and AT-021 progress unchanged; 0/60 validated Tier 1–4 models.


## 2026-12-27 — optional feed machinery regression verification

- Exact code/test SHA `453999ce5b1b97d491dfb4d5c0500f6bb2901e3c`; GitHub Actions run `52071766904` completed **SUCCESS**, including the new 17-record machinery regression, all standalone Node tests, browser smoke and E2E.
- An initial run `52071687226` exposed a test-policy mismatch for the explicitly uncaptured MSP-JK99 price; corrected by allowing an empty price list only for `priceStatus=not_captured`. No price was imputed.
- Later documentation-only commits do not change the tested code/data/test SHA. No runtime parameter or task percentage changed.
