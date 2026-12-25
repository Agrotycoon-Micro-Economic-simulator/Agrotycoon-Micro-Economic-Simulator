---
doc: STATUS
branch: feat/production-tier-taxonomy
baseline_head: f0440531619fd8c7054f2607a120365a2d81fd33
updated_at: 2026-12-25
last_ci_verified_commit: 0d67d12930d445759caaa261dc6506598156aec4
last_ci_run_id: 51730418615
last_ci_result: success_on_exact_sha_0d67d12; 33_sources_0_recipes; unit_economics_multi_source_evidence; generic_translator_and_crosswalk_preview; browser_E2E_success
latest_commit_report: docs/01-governance/commit-reports/2026-12-25-multisource-research-calibration-and-ci.md
---

## 2026-12-25 — owner clarification and governance reconciliation in progress

- Owner clarified that DOCX/Library files are one evidence source among many, not the sole source. The research plan must add and triangulate current official statistics, local/international journals, market/supplier/field data, videos and social-media cases.
- D-012 and the translation protocol now explicitly distinguish missing empirical facts (remain NULL) from evidence-derived game calibration parameters (permitted with formula, lineage, uncertainty, confidence, bounds, approval and runtime gate).
- TODO acceptance criteria are expanded across evidence, translation, 60-commodity chains, sourcing, accounting, runtime integration and parallel government/fiscal work. Existing task IDs and percentages are preserved; no task is marked 100% by this clarification alone.
- Newly found 2026 BPS and BSF/maggot journal sources are intake leads pending full numeric/table extraction; no source figure is promoted to runtime in this governance-only batch.

## 2026-12-25 — academic research and runtime evidence integration

- Expanded the production evidence registry from 9 to **28 source records / 0 recipes**: three social-media cases, ten Indonesian journal studies, five international journal/meta-analysis studies and one BPS 2025 livestock/fisheries producer-price source frame.
- Schema v1.3.0 adds `commodityIds` and `applicabilityScope`. Runtime API `AgroProductionRecipeRegistry.getResearchEvidence(commodityId)` exposes matching evidence as read-only defensive copies; the existing `index.html` registry loader loads the same evidence file when the game runs.
- Added `docs/02-research/commodities/ACADEMIC_RESEARCH_REGISTER.md` and updated research README, registry contract, TODO and handoffs.
- Local research includes sorghum pellet processing, fermented vegetable/fish waste broiler feed, infertile egg powder, village chicken feed efficiency, corn import policy/feed cost, livestock NTP/NTUP, catfish–maggot–pakcoy Budikdamber, BSF substrate yield, vannamei BSF meal and maggot oil for saline tilapia. International comparisons include BSFL tilapia, BSF fish meta-analysis, rice irrigation, maize nitrogen and malted sorghum broiler studies.
- BPS 2025 livestock/fisheries producer-price publication is indexed as a source frame; numerical tables remain unextracted. SINTA's official journal profile confirms DOI 10.51852/bv40xe75 for the catfish–BSF Budikdamber paper; one ResearchGate copy has a secondary DOI typo, now resolved to the official SINTA/publisher metadata. The paper remains research-only pending full mass balance and HPP.
- Latest targeted regression: run `51720500397` succeeded on exact data SHA `e2a10ad6316634d78dcbb218d6a40d12815ec55e` after correcting the catfish–maggot journal metadata to SINTA's canonical DOI. Earlier source correction runs remain listed below; documentation-only descendants are not covered.
- All new claims remain `research_only` or `blocked`. Registry remains `staging_blocked`, `recipes: []`, quantity contract `unconverted_simulation_market_units`. No game prices, FCR defaults, yield parameters, BOM/HPP, CAPEX/OPEX, physical conversion, inventory, cash or journal posting was promoted.
- Exact-SHA CI: run `51719590198` succeeded on `1da1fc365bd43db3e582e90a59211693ccbb4476`; run `51719485928` succeeded on `0c519a234d91600cf871df1fd9f733cae38b9034`; run `51719535697` succeeded on contract SHA `302899b4da07db7b2a7431a07c1a53b043b202fc`. Later documentation-only descendants are not covered by those exact-SHA runs.
- Subsequent source corrections: BPS publication URL is now the exact official BPS page; corn policy study uses its official article URL because the journal page displays a truncated DOI; fermented-feed FCR denominators and process basis were clarified from the full paper. Runs `51719965592`, `51720016597`, and `51720063614` passed on exact SHAs `2834e12`, `95ba159`, and `0561114` respectively.
- AT-021 remains 65%; AT-001 65%, AT-005 55%, AT-006 15%, AT-008 50%, AT-039 20% unchanged. D-001/D-009 unchanged; Tier 4 taxonomy conflict remains open.

# STATUS — current work snapshot

## 2026-12-25 — social-media evidence intake pilot

- Added structured research-only evidence records under `docs/02-research/commodities/social-media-evidence/`.
- `SOCIAL-PINEAPPLE-001`: vidIQ-discovered, source-linked 3D animation used only as a discovery lead. The historical smoke/ethylene flowering principle is corroborated by USDA's 2023 technical report and academic literature; Kementan's 2020 pineapple guide and Indonesian studies add local context. Smoke burning is not accepted as a modern outdoor commercial protocol. Nanas is outside the current owner 60-item catalogue and is not counted toward 60/60.
- `SOCIAL-CABAI-001`: a recent Agrotek farmer interview is recorded for owner commodity `cabai_rawit`, commercial Tier 1. Bed preparation claims are partially corroborated by BBPP Lembang GAP guidance. The interview's Rp10m budget is incomplete/self-reported, 500 g/plant is a target scenario rather than measured yield, Rp20k/kg is undated, and the claimed Rp10m residual is not net profit. Fixed pesticide intervals and unsupported causal claims remain blocked.
- `SOCIAL-SAMBAL-001`: a SanRah Food owner interview and Kemenperin/ISEF/Pertamina/Tangsel profiles document a real multi-input sambal business using cabai merah, cabai rawit, kecombrang and other inputs. The 135 g sambal kecombrang listing is Rp30,000; related 135 g variants list Rp30,000–Rp40,000. The video describes grinding and machine cooking for nearly three hours, but does not disclose exact BOM weights, net batch yield, labor/energy use, CAPEX/OPEX or audited HPP. This 135 g product does not validate the legacy 250 g route. Commercial tier assignment remains blocked by the Tier 4 semantic conflict.
- Social-media metrics/popularity are discovery metadata only, not evidence quality. Every media claim must be checked against primary technical guidance, peer-reviewed research, actual invoices/records or independent observations according to the claim.
- No recipe/BOM, HPP, price, yield, cost, machine, conversion or runtime parameter was promoted. No change to existing commodity configuration, D-001, D-009, task percentages or government/fiscal workstreams.
- No tests or CI were run for these research-only JSON/documentation changes. Last source/test CI checkpoint remains exact SHA `d679267badfa1a860552d92209dc438475fc2afb`, run `51712517501`; later documentation descendants are not CI-verified by that run.

## Latest verified checkpoint — 2026-12-24

- Live branch HEAD at source/test verification: `0f5dfc96c2bcfefba96f3b398878c26946aaffcf`.
- GitHub Actions run `51589488239` completed `success` on that exact SHA; all workflow steps passed, including registry schema/runtime tests, standalone Node regressions, browser smoke and E2E. URL: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/51589488239.
- The preceding source/test commit `a3a7b7d3f213c642483fd169dca205ea33709511` had run `51589323535` fail because the source-count assertion was stale (expected 8 rather than 9). Correction commit `0f5dfc9` updates the assertion and is the exact SHA verified by the successful run.
- Registry contains 9 source records and 0 recipes. Runtime bridge is read-only/fail-closed; production execution and physical conversion remain blocked. No task percentage or owner design decision changed.
- Docs-only commits after `0f5dfc9`, if any, are not covered by this source/test run.


## 2026-12-24 — recipe/BOM registry foundation

- Base HEAD for this change: 0f36282a5f4f7989242a2d4011a159d04c15cc67. Added versioned schema and empty blocked registry; contract documents process identity, evidence, sourcing, output allocation, cost and D-009 gates.
- No recipe rows, numeric process assumptions or runtime production executor were added. AT-039 remains 20%.
- Added targeted Node schema-guard test to CI. Verify its result against the exact source/test SHA; this commit is not yet CI-verified.
- Quantity contract remains unconverted simulation units. Existing transformation planner excludes FIFO material cost from `totalCost`; storage lot mutation does not reconcile aggregate inventory/cost.


## Verified state and execution boundary — 2026-12-24

- Base HEAD for this audit batch: `4c24d551f03f62ca51bf1448b36a7779cf764888`; subsequent documentation commits are individually reported below. The individual report for the preceding docs-only commit `e6a5eb9f3fad5633cb1b6d92414f9f45017dbd9f` is `docs/01-governance/commit-reports/2026-12-24-e6a5eb9.md`.
- Latest source/test checkpoint remains `fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f`; Actions run `51579152584` passed on that exact SHA (18/18 steps). Neither `e6a5eb9` nor the report commit `4c24d551f03f62ca51bf1448b36a7779cf764888` is source/test CI-verified; both are documentation-only.
- Production readiness audit: `js/commodity_transformation.js` exposes recipe validation/planning, not a production executor. The plan's `totalCost` currently covers recipe cost lines only and excludes material consumption valuation. `js/commodity_storage.js` exposes FIFO lot-consumption planning and mutation, but `consumeLots()` does not reconcile aggregate `landSystem.inventory` or `inventoryCost`; callers must do so transactionally.
- No canonical production-recipe/BOM registry or production batch executor was found in the audited repository tree. The 60-item storage catalogue is not proof of recipe coverage; intermediate products must have explicit inventory identity/profile before they can be produced or stored. Do not invent maggot/pellet recipes, yields, conversion ratios, FCR, prices, or machine assumptions.
- Therefore make-internal production is still blocked at the data/contract integration boundary. Next step is to define and validate the recipe registry contract against existing tier/network documents, then implement an idempotent material-issue-to-WIP transaction only after output identities, quantities, valuation and conversion-cost treatment are explicit. Keep external purchase, affiliate transfer/consolidation, fixed assets, payroll and government/fiscal/macro tasks in AT-039 and their existing task IDs.


**Mandatory reading order:** first read `docs/01-governance/AGENT_HANDOFF.md` in full; then this STATUS; then `docs/01-governance/DECISIONS.md`; then `docs/01-governance/TODO.md`; then relevant domain README/contracts/evidence. Verify live branch HEAD before every write.

latest_ci_attempt_commit: fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f
latest_ci_attempt_run_id: 51579152584
latest_ci_attempt_result: success_exact_sha_fdf94fb

## Repository state
- Active branch: `feat/production-tier-taxonomy`.
- Current verified source/test checkpoint: `fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f`; targeted workflow run `51579152584` succeeded on this exact SHA (18/18 steps). It includes supplier procurement/receipt, lot and aggregate inventory valuation, cash/supplier-credit journals, persistent Accounting Core snapshot/restore, stock and accounting-page UI, Node regressions, browser smoke and E2E. Later governance-only commits are not covered by this run.
- Live branch HEAD before the current tier-network documentation pass was `9f3c3d1e0a7217c420e72af92f26a674ac5b1265`; the feature branch matched that SHA. Current docs commits are recorded in the latest commit report.
- Audit coverage: 2,324 commits in this branch history, from initial commit `ec8fff03d2c653044b4fa136880ab5f52dca2926` (2026-10-15) through audit checkpoint `2026-12-10`; subsequent commits are recorded in per-commit reports. History was fetched in 24 pages (23 × 100 + 24).
- The task register was reconstructed from commit history, current handoff/status/decisions, domain contracts, source registers, runtime module/test inventory. Task percentages are a documented baseline estimate; exact-HEAD tests have not been run during this audit.
- Canonical task register: `docs/01-governance/TODO.md`. It includes AT-001–AT-026 reconstructed from repository history and AT-027–AT-038 planned engine/data-translation work. AT-001 is reopened at 65% after correcting `data game.docx` to 223 pages; AT-027 is 30% after crosswalk v2 and 34 staged blueprint records; AT-029 is 30% after the CPI/PPI measurement engine, provenance gate and contract; AT-031 is 32% after the standalone double-entry government fiscal ledger, versioned JSON serialization/restore, read-only adapter v1.2, 12 adapter tests, and a compact operational trace for procurement/release/import; fiscal posting remains disabled; AT-035 is 30% after schema, validator, regression assertion and the 34-record staging set. TODO is both historical register and forward roadmap.
- Handoff remains first-read instruction. It is not a substitute for domain documents.
- DOCX-to-engine mapping: `docs/03-economic-translation/DOCX_TO_ENGINE_CROSSWALK.md` v2; maps selected ranges of the 223-page data-game blueprint, but is not a full 223-page audit or runtime approval.
- Library source audit correction: `data game.docx` is 223 pages, not 17. The previous 100% audit claim was invalid; AT-001 has been reopened at 65%. `harga komoditi.docx` is 45 pages; `data peternakan dan pertanian.docx` is 17 pages and has its separate 20-group page audit.
- Selected source staging: `data/library_staging/data_game_blueprint_records.json` contains 34 records from inspected data-game pages. All are `pending` and `research_only`; no values were promoted to runtime. One game-time conversion conflict is retained.
- Inflation measurement: `js/inflation_engine.js` calculates Laspeyres CPI headline/core and PPI input indices plus exact-period MoM/YoY; contract: `docs/04-economic-models/INFLATION_INDEX_ENGINE_CONTRACT.md`. Every basket row requires source/observation IDs and explicit approval state. It has no default basket, no imputation and no market-price mutation. No approved basket or market adapter exists yet.
- Fiscal reconciliation adapter v1.3: `js/government_fiscal_adapter.js` is loaded after `js/national_economy.js`; it classifies legacy reserves as unverified demand-index units, summarizes the compact operational trace, and detects invalid/duplicate event records. Cash comparison requires explicit matching currency codes. The adapter is read-only and never posts or mutates. The current branch contains 16 adapter regression tests; exact source/test SHA `e3fbe8b68aeb78a1a2235563898da9d2614469e3` passed run `50610423456`. Earlier adapter v1.2 baseline SHA `42053bf8cddaf85b18e96be8d2915c09a00f780c` passed run `49808952577`, including browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery. This run does not verify adapter v1.3. Remaining blockers: opening treasury source/approval, verified currency/minor unit, reserve physical unit/lot cost basis, supplier invoice/import declaration and approved policy lineage, and fiscal release/distribution postings.
- Accounting core: contra-account statement signs are corrected and verified on exact SHA `e01b11e60202f186210fd62e858a3219f01fd297`, run `49816915071`; contra-revenue reduces revenue and contra-assets reduce assets while `accountBalance()` remains a positive magnitude API.
- Fiscal ledger: `js/government_fiscal_engine.js` uses the shared `AccountingLedger` for tax assessment/collection, tariff/non-tax revenue, subsidy, procurement/import inventory, infrastructure, transfer, interest, debt and inventory loss. It now has versioned `serialize()`/`restore()` that replays journals and closed periods. Contract: `docs/04-economic-models/GOVERNMENT_FISCAL_ENGINE_CONTRACT.md`. It remains standalone and is not integrated with `national_economy.js` treasury/reserve flows; no default tax rate or opening balance is invented. Tax refund posting now requires a related assessment and is capped by collected tax less prior refunds; this is ledger-level control only, not activation of a real tax-refund policy.
- Existing national price state: `js/national_economy.js` priceIndex is driven by inventory coverage/supply-demand and regional population weighting; it is not CPI. Government reserve/procurement/release/import logic exists, but a full fiscal revenue/tax/subsidy/deficit/debt ledger is not yet proven.
- Existing policy layer: `js/background_economy.js` applies default tax/subsidy/tariff/interest/logistics/reserve values as supply multipliers for NPC flows; it does not post corresponding fiscal cashflows or journals. These defaults are not evidence-backed approved fiscal rates.
- Staging gate: `data/library_staging/record.schema.json` + `js/library_staging_validator.js` + `tests/library-staging-validator.test.js`, wired into `.github/workflows/targeted-regression.yml`. It requires provenance/approval for promotion and rejects runtime nulls and unresolved arithmetic conflicts. All 34 live staging records were structurally checked against required fields/enums with zero structural errors; they remain `pending` + `research_only`. The earlier failure `48601911301` on SHA `671f3c72` was caused by a fixture whose row-level observations remained `preview`; fixture correction is in `a532e657`. Earlier full runs `48602905683` on `a532e657` and `48603000189` on `8a048ac` succeeded. The latest full run before the current source/test change is `49808952577` on exact source/test/workflow SHA `42053bf8cddaf85b18e96be8d2915c09a00f780c`; it passed all 15 workflow steps, including adapter v1.2 (12 tests), national economy transaction trace tests, browser smoke, gameplay/finance E2E and save migration/recovery. Later commits are documentation/report-only and were not rerun due workflow path filters; do not claim exact current-HEAD CI.

## Major workstreams discovered in commit history
- 60-item commodity catalogue, production-tier taxonomy, physical data, storage/spoilage, harvest and processing.
- Official research intake: BPS, Kementan, Bapanas, Ditjen PKH, ESDM and company reports; source provenance, unit/form/stage separation and reconciliation.
- Evidence crosswalk and research-to-game price translation; regional price corridors and market clearing.
- National population (200m aggregate), administrative hierarchy/locality consumption, regional production/supply/demand and disaster shocks.
- NPC representative agents, persistent orders, local order-book matching, player reservations, FIFO settlement and transaction-to-price flow.
- Government reserves, imports, emergency override, logistics/freight/toll and regional distribution.
- Player/company accounting, inventory/COGS/WIP, payroll, loans, cashflow, unit economics and coconut owner benchmark.
- UI/onboarding/progression/staff/land/market/accounting views; monetization/competitor research; localization and release readiness.
- Governance, handoff, status, source audit, link repair and commit-report trail.

## CI and tests
- Last successful full targeted workflow: run `50610423456` on exact source/test/workflow SHA `e3fbe8b68aeb78a1a2235563898da9d2614469e3`; conclusion `success`. This verifies adapter v1.3 nominal arithmetic integrity in addition to prior fiscal-ledger regressions.
- All 18 reported workflow steps succeeded, including market/NPC/accounting, Library staging, inflation, government fiscal engine, 12-test adapter suite, four source/benchmark guards, standalone regressions, Playwright installation, browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery.
- The fiscal suite includes 15 tests after the JSON serialize/restore regression was added. The read-only fiscal adapter suite had 12 regression tests at the last verified SHA; the current branch has 15 after adding reserve quantity roll-forward, missing-closing-quantity, and stock-movement-integrity cases. These three additions are not yet CI-verified. The national economy suite adds four transaction-trace tests; compact tuple persistence resolved the localStorage quota failure observed on SHA `5a2eac2`.
- Earlier full successful runs: `48602905683` on `a532e657841f1d3718fc91be79abe1734f897c42` and `48603000189` on `8a048ac74433aa44186f6cf18165af8fb90ebd88`.
- The current implementation checkpoint `e3fbe8b68aeb78a1a2235563898da9d2614469e3` passed the full targeted workflow `50610423456`. Later governance/documentation commits are docs-only descendants and are not separately run; the exact tested source/test SHA remains explicitly recorded.
- Exact-source test evidence must remain tied to its SHA. Never transfer a pass to a later code/test change without a new run. See AT-010.

## Active priority
1. AT-030/AT-031: use compact government operational trace and adapter v1.3 quantity residuals as diagnostics only; resolve opening cash approval, currency precision, supplier/import source lineage, physical reserve units and lot cost basis, and fiscal release/distribution postings before enabling a single fiscal source of truth. Adapter v1.3 has 16 tests; exact-SHA CI passed on `e3fbe8b68aeb78a1a2235563898da9d2614469e3` (run `50610423456`). Procurement/import nominal amount consistency is checked, but unit price remains a legacy game value without supplier/invoice provenance. Do not mark the legacy opening treasury as owner-approved.
2. AT-029: build approved regional CPI/PPI baskets and a price-observation adapter; connect index history without overwriting the national economy commodity coverage index.
3. AT-005/AT-014/AT-015: trace runtime call paths from source data to quote, order execution, stock movement, settlement and save/load.
4. AT-002/AT-003/AT-004/AT-006: finish primary-source extraction and translate research into approved game parameters and Tier 1–4 economics; preserve NULL and owner approval gates.
5. AT-001/AT-027/AT-035: audit all 223 pages of data game, 45 pages of harga komoditi and 17 pages of agriculture/livestock; stage source-row records and build the importer/compiler/approval pipeline.
6. AT-028–AT-034 and AT-036/AT-038: complete price, inflation, government, fiscal, monetary, trade, macro, labor and economic-calendar engines in dependency order.
7. AT-007/AT-016/AT-017/AT-018/AT-019/AT-020/AT-021/AT-022: close national/regional, NPC, reserve, logistics, accounting, unit economics, evidence and persistence gates.
8. AT-010: run full workflow again on the next source/test change; current last-tested source/test SHA is green, latest docs-only HEAD is not separately run.
9. AT-037 and AT-023–AT-025 remain deferred until economic gates pass; AT-009/AT-026 remain governance follow-ups.

## Binding gates
Research ≠ game parameters ≠ runtime. Preserve raw evidence. NULL ≠ zero. D-009 requires owner approval before operational fallback/proxy/imputation/interpolation/estimate/synthetic values. Es-kelapa benchmark is immutable under D-001. `peta.html` and `js/map_engine.js` are out of active scope. Do not claim 60/60 complete economic models or runtime approval without code/test proof.

## Reporting
- TODO is the only progress register.
- Each commit report is concise: full SHA/parent, scope, task delta, tests, exact-SHA CI, blocker and next task IDs.
- If SHA is only known after commit creation, the next commit adds its report.
- Every revision to a completed task adds a permanent revision log in TODO.


## Physical-unit and lot-cost audit — 2026-12-20

- Live branch HEAD before this documentation checkpoint: `1807447f555f83a49d01c39334f40b71d854d53e`. This source/test checkpoint is not CI-verified; no workflow run was returned for the exact SHA.
- Commodity-unit audit: 60 catalogue IDs and 60 quantity contracts; 58 market-unit references; missing transaction-unit references are `stroberi` and `kapas`; 51 mass-unit notations normalize exactly to kg and seven are non-mass. These are reference/notation results only. Physical inventory conversion remains disabled for all 60.
- National reserve remains a demand-index stock (`monthlyDemand × 0.25` opening seed); no physical unit, source-backed opening stock, or cost-lot lineage is available. Fiscal posting remains disabled.
- Storage-lot audit found missing unit cost could fall back to zero when aggregate quantity/cost was unavailable. The source/test checkpoint adds a guard (`lot_unit_cost_unavailable`) and preserves null cost during legacy migration when no positive aggregate basis exists. Two tests added; exact-SHA CI passed on `1807447f555f83a49d01c39334f40b71d854d53e` (run `50611334272`).
- Audit detail: `docs/04-economic-models/PHYSICAL_INVENTORY_UNIT_AND_LOT_COST_AUDIT.md`. TODO percentages unchanged: AT-006 15%, AT-030 40%, AT-031 32%.
- The first API-created code commit `9b014707d070905cbb2e50c2d672b241c4dd768c` was mistakenly created without the existing base tree. The complete repository tree was restored in `1807447f555f83a49d01c39334f40b71d854d53e`; root/docs/js/tests/index files were rechecked. No force-push or history rewrite was performed. The incident and correction are recorded in commit reports.


## Exact-SHA CI follow-up — 2026-12-20

- GitHub Actions run `50611334272` completed successfully on exact complete-tree source/test SHA `1807447f555f83a49d01c39334f40b71d854d53e` (event: push; conclusion: success).
- All 18 workflow steps succeeded: Node market/NPC/inventory accounting suites, Library staging, inflation, government fiscal ledger and adapter, commodity benchmark guards, standalone Node regressions, Playwright installation, browser smoke and E2E.
- This run verifies the storage missing-cost guard and its two new regression cases. It does not apply to the earlier incomplete-tree SHA `9b014707d070905cbb2e50c2d672b241c4dd768c` or to later documentation-only descendants.
- Latest full source/test CI checkpoint is now `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. Fiscal posting remains disabled.


## Supplier procurement and import source-lineage audit — 2026-12-20

- Repository data tree contains administrative_regions/ and library_staging/; no supplier invoice, purchase-order/contract, goods-receipt, PIB/import declaration, or source-document register was found in audited paths. This is a repository coverage finding only; it does not establish that external owner records do not exist.
- Runtime trace uses legacy nominal game-price formulas for domestic procurement and imports. Expanded events set sourceRecordId=null; compact persisted tuples omit the source-document reference. No source evidence is currently linked to these transactions.
- Official controls and matching requirements are recorded in GOVERNMENT_PROCUREMENT_IMPORT_SOURCE_LINEAGE_AUDIT.md using LKPP Perpres 46/2025 consolidated text, DJBC PMK 81/2026 supporting-document guidance, and DJBC customs-value guidance.
- No supplier identity, invoice, PIB, FX rate, freight, customs charge or landed cost was invented. Runtime formulas, stock movement and fiscal posting remain unchanged. Exact code/test CI remains 1807447f555f83a49d01c39334f40b71d854d53e / run 50611334272; this documentation audit is not a new runtime CI claim.


## BPS import HS8 crosswalk — first pass — 2026-12-20

- Added `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`, indexing all 60 owner commodity rows against likely BTKI/HS chapters and recording HS8 candidates only where a directly retrieved official description supports them.
- Eight rows have candidate HS8 sets; the remaining rows are chapter-only, multi-stage or specification-required. This is not an approved customs classification and does not yet provide commodity-level BPS import statistics.
- BPS 2025 publication metadata and BPS SIRUSA variable definitions were verified. The BPS aggregate unit value remains distinct from supplier invoice cost; quantity, declared unit, net kg, CIF USD, origin and period must be retained separately.
- No engine, runtime dataset, game price, owner coconut benchmark, supplier source record or fiscal posting changed. AT-033 remains 20%; AT-002/AT-003 unchanged.
- Exact source links and the next extraction protocol are in the crosswalk. No runtime CI is claimed for this documentation-only research pass.


## Documentation commit checkpoint — 2026-12-20

- Current branch HEAD at this status update: `99e94114724e7f647c810434e7ddbf1b9e917ac5` (documentation-only; includes the 60-row BPS import HS8 crosswalk, TODO/README/handoff updates, and the report for its preceding crosswalk-creation commit).
- Current task progress is unchanged: AT-033 20%; AT-030 40%; AT-031 32%. The BPS crosswalk has 60 owner rows, eight HS8 candidate rows, zero commodity-level BPS 2025 observations extracted, and zero customs-approved owner mappings.
- Last source/test CI checkpoint remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; this does not test documentation changes. No runtime changes were made.


## Reported documentation checkpoint — 2026-12-20

- Reported documentation HEAD: `f030ab6396460571c8c6ed588e61e3043cde33f1` (parent `99e94114724e7f647c810434e7ddbf1b9e917ac5`); commit report: `docs/01-governance/commit-reports/2026-12-20-f030ab6.md`.
- Crosswalk coverage: 60 owner rows; eight rows contain directly retrieved HS8 candidate sets (six candidate-only rows and two multi-stage rows with partial downstream candidates); zero BPS 2025 commodity-level observations extracted; zero customs-approved owner mappings.
- AT-033 remains 20%. No runtime data or code changed. Last source/test CI remains `1807447f555f83a49d01c39334f40b71d854d53e` / run `50611334272`; documentation commits are not covered by that run.


## 2025 trade screening evidence — 2026-12-21

- Added `KEMENDAG_BPS_DERIVED_IMPORT_SCREENING_2025.csv` and sections 9–10 of the BPS import crosswalk. Source is Kemendag Satu Data, whose page attributes the series to BPS processed by Pusdatin Kemendag.
- Transcribed 28 relevant HS2 annual non-migas values plus 12 selected HS6 lines (including negative control wheat) for 2025. HS2 non-migas total on the source page: USD 208,627.4 million; values are USD million. HS6 is a selected/ranked display, not an exhaustive HS6 dataset and contains no quantity/weight.
- Specific screening lines include HS6 270112 bituminous coal USD 2,627.1m; 260111 iron ore USD 1,278.7m; 260400 nickel ore USD 746.6m; 740311 copper cathodes USD 1,044.5m; 180100 cocoa beans USD 1,729.0m; and 390210 PP resin USD 913.6m.
- No BPS HS8/month/origin/quantity/net-weight extraction yet; no unit values or game/supplier prices derived. AT-033 remains 20%; no runtime, fiscal, price, stock or es-kelapa data changed.


## 2025 trade-screening provenance correction — 2026-12-21

- Verified source dataset: 28 HS2 chapter values from the revised 2025 non-migas table and 12 selected HS6 values from the separate ranked HS6 table. CSV vintage fields now distinguish the two table scopes correctly.
- Documentation/reporting commit `557c4e850f9a16017ca3b5797856a268af56e2da` finalized the first screening extract; it is documentation-only. The next commit adds its report and validates the CSV vintage labels.
- No direct BPS HS8 observations, quantity/weight or unit prices are present. AT-033 remains 20%; last source/test CI remains `1807447f555f83a49d01c39334f40b71d854d53e` / `50611334272`.


## CSV integrity correction — 2026-12-21

- A validation pass found the HS6 share-suppression edit had unintentionally blanked adjacent CSV mapping/vintage fields. The follow-up rebuild restores the 40-row extract: 28 HS2 rows with reconciled shares and 12 selected HS6 rows with NULL share, complete owner notes, mapping status and correct source vintage.
- No numeric import values changed. This is a documentation data-integrity correction; no runtime or fiscal code changed. AT-033 remains 20%.


## Final CSV schema validation — 2026-12-21

- Screening CSV schema is now verified at 10 columns per row: 28 HS2 records and 12 selected HS6 records. HS2 rows carry level `2` and the revised 2025^r source vintage; HS6 rows carry level `6`, complete owner notes/status/vintage, and NULL source-reported share.
- Full row validation found 0 malformed rows, 0 missing HS2 shares/notes/vintage labels, and 0 HS6 rows with a non-NULL share or missing metadata. No numeric values changed.


## BPS 2025 extraction-access gate — 2026-12-21

- Verified BPS SIRUSA activity ID 77198, *Kompilasi Produk Administrasi Ekspor dan Impor 2025*: 12 variables include year/month, HS8 (BTKI 2022), origin, unit, quantity, CIF USD, net kg, unit value (Rupiah) and KPPBC. The activity describes customs PEB/PIB administrative compilation and national scope.
- Access caveat: activity metadata marks a public digital product available and microdata unavailable; the separate CIF variable metadata marks that variable not publicly accessible. Full raw field access is therefore not confirmed.
- BPS public EXIM portal exposes filters for import/export, aggregation, HS type, year, HS code, port, country and month, but no filtered HS8 2025 query has been executed in this pass. Official WebAPI requires an API key; no credential supplied. Legacy third-party `dataexim` schema is discovery-only, not approved.
- No BPS HS8 observations extracted. AT-033 remains 20%; no runtime, prices, supplier costs, fiscal posting or es-kelapa benchmark changed. See crosswalk Section 11.


## Current BPS access-gate checkpoint — 2026-12-21

- Current branch HEAD before this report-sync commit: `d1eab8d1876dc5f582c518b15cb9f9d156eabc49` (documentation/research only).
- Latest commit report: `docs/01-governance/commit-reports/2026-12-21-bps-access-gate.md`.
- Crosswalk now includes 60 owner commodity rows, 28 HS2 screening rows and 12 selected HS6 screening rows, plus BPS 2025 activity 77198 metadata/access rules. Direct BPS HS8 observations remain 0; AT-033 remains 20%.
- Latest source/test CI remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; documentation commits are not separately tested.


## BTKI 2022 tariff-line verification checkpoint — 2026-12-21

- Branch work started from verified HEAD `2c573a29a22b8ed9765d527e7e5e592311bba7db`; branch was identical to that SHA before this pass.
- Crosswalk update: `385d6beea0b3fa3a12f77416eba895376a68a2fb`; report-sync commit: `eafb1feaa779386e5cbc4e20b5e87d84e8419c21`.
- Direct DJBC BTKI 2022 checks expanded tariff-line candidate/partial sets for owner rows #51–#58 and #60; crosswalk candidate/partial row coverage is 15/60. This is not owner-approved classification.
- AT-033 remains 20%; BPS 2025 HS8 observations remain 0; no runtime, game-price, supplier-cost, fiscal or es-kelapa change.
- Last source/test CI remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. Documentation changes have no new runtime CI.


## HS8 crosswalk coverage arithmetic correction — 2026-12-23

- Verified active branch `feat/production-tier-taxonomy` was at `8a9f71673f0ed913207e422822dc79c16c9b7f89` before this pass; branch compared identical to that SHA.
- Corrected crosswalk Section 4: 15/60 rows have candidate/partial HS8 tariff-line sets; the complement is 45/60, not 52/60. The 60-row owner table is unchanged.
- Added official DJBC BTKI chapter 7–12 and 15 file links as sources for the next classification pass; no new HS8 mapping claimed from those links.
- AT-033 remains 20%; BPS HS8 observations remain 0. No runtime, game-price, supplier-cost, fiscal or es-kelapa change.
- Crosswalk correction commit: `d1fa8f75614973b0d80e022390a7e20fa9cc2f93`. Documentation-only; no new runtime CI.


## BTKI produce, spice and plantation tariff-line verification — 2026-12-23

- Starting branch HEAD for this research pass: `d1fa8f75614973b0d80e022390a7e20fa9cc2f93` after the crosswalk coverage arithmetic correction; active branch remained `feat/production-tier-taxonomy`.
- Direct visual transcription from DJBC BTKI 2022 Chapter 8, 9 and 12 expanded candidate/partial HS8 coverage to 30/60 owner rows. Newly detailed rows: #11–#15, #20, #23–#24, #40–#44, #46–#47.
- Exact stage boundaries preserved: Cavendish 08039020; fresh oil-palm fruit bunch 12079950; sugar cane 12129310/12129390; whole/crushed pepper and spices split by tariff lines. Generic banana, ginger cultivar and other product-stage gates remain unresolved where necessary.
- Row #45 fresh tea leaf and rows #1–#2 coconut commercial grades were not assigned HS8 codes. Customs-approved owner mappings remain 0/60; BPS 2025 HS8 observations remain 0.
- AT-033 remains 20%; no runtime, game-price, supplier-cost, fiscal or es-kelapa change. Crosswalk commit: `6af0cfdb6cae952f1f18b35b1f45433cde06815a`. Documentation-only; no runtime CI.


## BTKI Chapter 7 crosswalk expansion — 2026-12-24

- DJBC-hosted BTKI 2022 Chapter 7 tariff table was checked directly. Crosswalk candidate/partial HS8 coverage increased from 30/60 to **38/60** owner rows through additional form-specific candidates for chilli, potato, sweet potato, cassava, cabbage, carrot, beans and cucumber.
- Rows requiring botanical/product-form confirmation remain `SPECIFICATION_REQUIRED`; candidate codes are research retrieval keys, not customs approvals. Fresh/chilled, frozen, preserved, dried and processed products remain separate.
- No BPS 2025 HS8/month/origin/quantity/net-weight observations were extracted; owner-approved customs mappings remain 0/60. AT-033 remains 20%.
- No runtime code, game price/bounds, supplier cost, inventory valuation, fiscal posting or immutable es-kelapa benchmark changed. Documentation-only; no runtime CI run or claim.
- Latest research report: `docs/01-governance/commit-reports/2026-12-24-btki-chapter7-crosswalk.md`.


## BTKI Chapters 10–11 crosswalk expansion — 2026-12-24

- Official PMK 26/PMK.010/2022 Chapter 10 and DJBC BTKI 2022 Chapter 11 tables were checked. Candidate/partial HS8 coverage increased from 38/60 to **40/60** owner rows: paddy (#3) and maize (#4) gained tariff-line sets; cassava (#10) gained explicit downstream flour and starch lines.
- Padi remains multi-stage unresolved; maize requires seed/use/form confirmation; cassava raw tubers, flour and starch remain separate stages. Porang (#22) is not mapped to residual starch/flour headings without composition and process evidence.
- Owner-approved mappings remain 0/60; direct BPS 2025 HS8 observations remain 0. AT-033 remains 20%.
- No tariff rate, import quantity, net weight, CIF, unit value, supplier cost, game price, runtime state, fiscal posting or es-kelapa benchmark was changed. Documentation/research only; no CI run is claimed.
- Latest report: `docs/01-governance/commit-reports/2026-12-24-btki-chapter10-11.md`.


## BTKI Chapters 1–4 crosswalk expansion — 2026-12-24

- Official PMK 26/PMK.010/2022 classification annex checked for live animals, meat, fish, eggs and milk. Candidate/partial HS8 coverage increased from 40/60 to **52/60** owner rows (#25–#36 added).
- Species and product-stage boundaries retained: live poultry vs meat vs eggs; live cattle/goats vs meat; raw milk by fat/form; catfish/tilapia by species and temperature; shrimp by species/presentation; tuna by species; milkfish frozen line only. Owner mappings remain unapproved pending exact item specification.
- Owner-approved mappings remain 0/60; direct BPS 2025 HS8 observations remain 0. AT-033 remains 20%.
- No import quantities, net weights, CIF, unit values, tariff rates, supplier costs, game prices, runtime state, fiscal postings or es-kelapa benchmark changed. Research/documentation only; no CI run is claimed.
- Latest report: `docs/01-governance/commit-reports/2026-12-24-btki-chapter1-4.md`.


## BPS 2025 HS8 access follow-up — 2026-12-24

- Branch checkpoint before this documentation follow-up: `38714c162f2e25de8464af3f0a19c9b4e8b6cbed`; GitHub compare against `feat/production-tier-taxonomy` returned identical (ahead 0 / behind 0).
- Refined BPS metadata interpretation: activity 77198 is the 2025 IHPI compilation; its HS8, origin, unit, quantity, net-weight, CIF and unit-value variable pages are access-limited. Activity 51257 is a separate 2023 monthly import-statistics metadata record with HS8/BTKI 2022 and public digital softcopy but no microdata.
- BPS EXIM portal filters and public 2025 monthly import bulletin records establish a plausible public retrieval route, but no explicit 2025 HS8 query/download has been executed or inspected. Full HS8 + origin + declared unit/quantity + net kg + CIF access remains unverified.
- Direct BPS 2025 HS8 observations: 0. Owner-approved mappings: 0/60. Candidate/partial tariff-line coverage remains 52/60; remaining rows 8/60. AT-033 remains 20%.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. The docs-only follow-up has no CI run and does not inherit that pass.
- No runtime, game-price/floor-ceiling, inflation, government, supplier-cost, inventory, fiscal or es-kelapa values changed.


## BTKI Chapters 8, 9, 17 and 40 follow-up — 2026-12-24

- Branch checkpoint before this pass: `2c71976b446cdb563173f35ccf2b0786a6b69311`, the BPS access-audit report commit; active branch was verified against that checkpoint.
- Official PMK 26/PMK.010/2022 and DJBC BTKI 2022 tariff descriptions were checked for coconut, coffee, palm sugar and natural rubber latex. Candidate/partial coverage increased from 52/60 to **58/60**.
- Newly covered owner rows: #1–#2 coconut (conditional physical-form alternatives, not grade-specific); #37 Robusta green coffee 09011130; #38 Arabica green coffee 09011120; #48 natural rubber latex 40011011/19/21/29 conditional on ammonia content and centrifuged status; #50 palm sugar 17029059 / sugar syrup 17029091, with coconut-sap sugar 17029051 excluded from aren by analogy.
- Remaining rows without a directly checked HS8 candidate/partial set: **2/60** (#22 Porang; #45 Teh Pucuk Basah). Owner-approved mappings remain 0/60; direct BPS 2025 HS8 observations remain 0; AT-033 remains 20%.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. This documentation-only pass has no CI run and does not inherit that pass.
- No tariff rates, BPS observations, game prices/bounds, runtime values, supplier costs, inventory valuation, fiscal postings or es-kelapa benchmark changed.


## Porang-specific classification follow-up — 2026-12-24

- Branch checkpoint before this pass: `20b49e278c573370a08e38d48617b777ff3f4354`, the Chapter 8/9/17/40 report commit; the feature branch was verified against it before this follow-up.
- Permendag Nomor 8 Tahun 2025 Annex II explicitly names Amorphophallus muelleri and enumerates porang tuber forms. Row #22 now has a partial raw-tuber candidate set: ex 07149099 (fresh/chilled) and ex 07149091 (frozen). The ex qualifier is a subset marker; BPS HS8 totals under those lines cannot be attributed entirely to porang.
- Dried corm chips and glucomannan flour/extract remain unresolved; no generic 11062090/13023990 assignment. Fresh tea leaf #45 remains without a directly checked candidate/partial HS8 set.
- Candidate/partial tariff-line coverage: **59/60**. Owner-approved mappings: 0/60. Direct BPS 2025 HS8 observations: 0. AT-033 remains 20%.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. This research/documentation-only pass has no CI run and does not inherit that pass.
- No runtime, game-price/bounds, supplier-cost, inventory, fiscal or es-kelapa values changed.


## Fresh tea leaf classification gate — 2026-12-24

- ISO 20715:2023 defines fresh tea leaf as plucked tender leaves, buds and shoots and defines tea as products processed from those leaves. BPS SIRUSA 2025 separately records tea production as pucuk teh basah or teh kering.
- BTKI 2022 heading 09.02 describes tea products, including green tea lines split by leaf/other presentation. No specific Indonesian HS8 line for raw fresh plucked tea shoots has been established. Do not assign 0902 descendants by analogy.
- Crosswalk Section 19 records the distinction and evidence. #45 Teh Pucuk Basah remains the only owner row without a directly checked candidate/partial HS8 set.
- Candidate/partial tariff-line coverage remains 59/60. Owner-approved mappings 0/60; direct BPS 2025 HS8 observations 0; AT-033 20%.
- No production value, HS8 trade observation, game price, supplier cost, runtime or fiscal value changed. Research/documentation only; no CI run.


## BPS 2025 public-product and WebAPI access refinement — 2026-12-24

- Feature branch checkpoint before this STATUS/report sync: `bb8f9ac9de855b685030a097bd5616109a50d54a`; branch was verified identical to the prior report HEAD `059d7f179f2bd7e0414b38aa9c0be87791f63671` before the work.
- BPS 2025 annual import publication metadata and December 2025 monthly import bulletin metadata are now documented as national reconciliation controls only; their accessible abstracts do not provide owner-commodity HS8 rows or the required data schema.
- BPS PPID 2025 register confirms selected monthly import bulletin softcopy entries. It does not prove the content of the underlying tables or HS8 coverage.
- Current official BPS WebAPI documentation lists foreign trade as a service category, but the exact current endpoint/response schema and 2025 HS8 availability remain unverified. BPS Terms require approval/agreement for commercial use; no API call or client is implemented. API keys remain protected credentials and must never be placed in chat or repository files.
- BPS EXIM portal warns against selecting more than five HS codes per query. The next public-portal test must use batches of at most five candidate HS8 codes and inspect the downloaded output.
- Crosswalk Section 20 and TODO AT-033 record the new evidence and gate. AT-033 remains **20%**; direct BPS 2025 HS8 observations **0**; owner-approved HS8 mappings **0/60**.
- No price bounds, game prices, supplier costs, runtime stock, fiscal postings or es-kelapa benchmark changed. Documentation/research only; no CI run.


## BPS EXIM page-surface check — 2026-12-24

- Latest verified branch HEAD before this documentation update: e6e9fe4a817a236f0fa4d6199d4917452b50c379; active branch feat/production-tier-taxonomy.
- The publicly indexed BPS EXIM page currently renders a July 2026 national monthly table and a July 2026 HS2 chapter table. Query controls exist for year, HS type/code, origin, port and month; the page warns against selecting more than five HS codes. This is not an executed 2025 HS8 query and does not expose the generated result schema.
- Crosswalk Section 21 and TODO AT-033 record this result. Direct BPS 2025 HS8 observations remain 0; AT-033 remains 20%; no HS2 values were assigned to owner commodities.
- No game price/bounds, supplier cost, runtime stock, fiscal posting or es-kelapa benchmark changed. Documentation/research only; no CI run.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it does not verify this documentation update.

- Latest research follow-up report: `docs/01-governance/commit-reports/2026-12-24-bps-exim-page-surface-check.md`; this page-surface audit is documentation-only and does not change the exact-SHA CI checkpoint.

- Latest research follow-up report: `docs/01-governance/commit-reports/2026-12-24-bps-sirusa-unit-value-methodology.md`; methodology documentation only, no new source/test CI claim.

- Latest governance correction report: `docs/01-governance/commit-reports/2026-12-24-status-head-correction.md`; no task progress or runtime state changed.


- Latest integrated-chain design checkpoint: `docs/03-economic-translation/INTEGRATED_CATFISH_MAGGOT_KANGKUNG_CHAIN.md`; Library video is illustrative only. Crosswalk Section 23 and AT-006/AT-008 now include maggot pellet substitution, maggot production cost, kangkung production, warung BOM, internal transfers and consolidated eliminations. AT-006 remains 15%; AT-008 remains 50%. No runtime values changed.

- Latest governance report records the integrated-chain STATUS/handoff synchronization: `docs/01-governance/commit-reports/2026-12-24-integrated-chain-status-handoff.md`.


## 2026-12-24 — integrated tier network contract

- Added `docs/04-economic-models/INTEGRATED_TIER_NETWORK_AND_CROSS_ENGINE_CONTRACT.md` for all 60 commodity value chains and cross-engine event integration.
- Tier belongs to process nodes; commodities may participate in multiple chains. Internal transfer prices are segment-only and eliminated from consolidated statements. High profitability is pursued through value-add and coordination, not forced positive margins at every node.
- TODO AT-006 remains 15%; AT-034 remains 10%. No runtime code, data, prices, yields, substitution ratios, taxes, fiscal posting or scheduler behavior changed. Documentation-only; no CI run.
- Next: trace actual recipe/transformation callers, inventory transfer, payroll, company accounting, national market feed, government fiscal posting and inflation transmission before minimal compatible implementation.


## 2026-12-24 — sourcing and capital ownership options

- Added `docs/04-economic-models/BUSINESS_SOURCING_MAKE_OR_BUY_AND_CAPITAL_CONTRACT.md` for per-input external purchase, own production, affiliate transfer and hybrid sourcing across all applicable commodity chains.
- Explicitly supports Tier 4-only external procurement businesses and gradual/reversible vertical integration. Own production must include full upstream costs, opportunity cost, working capital, fixed assets, machinery capex, depreciation, maintenance, labor, utilities, losses and logistics.
- Existing `js/unit_economics.js` has buy/own, opportunity cost, fixed/variable costs, capex and depreciation calculations; `js/accounting_core.js` has fixed-asset, accumulated-depreciation, loan and double-entry primitives. Their complete runtime caller wiring remains unverified.
- TODO AT-006 remains 15%; new AT-039 starts at 0%. No runtime code or numeric game parameters changed. Documentation-only; no CI run.
- Next: trace procurement/recipe, asset register/depreciation schedule, payroll, inventory/WIP and consolidation call paths before compatible implementation.


## Master system-to-game integration pass — 2026-12-24

- Governance checkpoint: TODO integration sequence synchronized in commit `37e6855bdb53a3dbc36c9510692c9c6497d8ab3a`; existing task IDs and percentages retained. This is a documentation/dependency pass, not runtime completion.
- Integration order is AT-034: commodity identity/evidence/units → process recipes/mass balance → sourcing/procurement/inventory/WIP → labor/payroll/logistics → unit economics/assets/company accounting → market settlement → government/trade/fiscal → CPI/PPI/monetary transmission → macro reconciliation → scheduler/save/replay → existing UI read models.
- Government boundary: national reserve/procurement/import remains in `national_economy.js`; `government_fiscal_engine.js` remains standalone; `government_fiscal_adapter.js` remains read-only; `background_economy.js` policy multipliers do not post fiscal journals. Fiscal activation remains blocked by opening treasury approval, currency/minor unit, physical reserve units and lot cost, supplier/import lineage, policy approval and double-posting reconciliation.
- Other integration gaps: inflation has no approved CPI/PPI basket/market adapter; sourcing has buy/own foundations but affiliate/hybrid callers are unproven; accounting primitives do not prove asset register, depreciation schedule, WIP and consolidated elimination are wired.
- No runtime code/data/price/tax/yield/ratio changes. No tests or CI run in this docs-only pass. Exact source/test CI remains `50611334272` on `1807447f555f83a49d01c39334f40b71d854d53e`; later docs-only commits are not covered by that run.


- Master system-to-game integration pass (2026-12-24): TODO/STATUS/AGENT_HANDOFF/monthly handoff synchronized; see `docs/01-governance/commit-reports/2026-12-24-master-integration-pass.md`. Runtime unchanged; AT-034 remains 10%, AT-030 40%, AT-031 32%, AT-039 0%. Government/fiscal integration is still gated; adapter remains read-only. No CI run for documentation-only commits.


## 2026-12-24 — runtime sourcing checkpoint

- Code/test HEAD verified by CI: `88fc5b5a783615637ae115344f59583c3bce6bc1`, run `51576168607`, success. This is the source/test checkpoint, not a claim that the later documentation commits are CI-verified.
- Added canonical sourcing modes to existing `js/unit_economics.js`: `buy_external`, `make_internal`, `transfer_affiliate`, `hybrid`; legacy `buy`/`own` remain aliases. Affiliate transfer price is separated from actual affiliate production cost for integrated-chain economics. Hybrid shares must sum to 1; missing cost/evidence blocks calculation.
- Extended existing `js/commodity_transformation.js` to expose per-input sourcing mode, affiliate identity and external/internal/affiliate quantity allocation in the production plan. Execution still requires received stock. This is not yet supplier PO/receipt, own-production batch posting, intercompany inventory transfer or accounting posting.
- Tests added: `tests/unit_economics.test.js`, `tests/commodity_transformation.test.js`. All standalone Node tests and all browser/E2E steps passed in run `51576168607`.
- Four code/test commits have individual reports. TODO AT-039 is 10% (narrow calculation/planning slice only); AT-006 remains 15%; AT-034 remains 10%; AT-030 remains 40%; AT-031 remains 32%. No 60/60 commodity chain is complete.
- Not yet proven: UI sourcing editor/save path, supplier and purchase order lifecycle, stock lot receipts, WIP, maggot/pellet/kangkung production batches, asset register/depreciation, payroll allocation, affiliate journals and consolidated elimination. See AGENT_HANDOFF sourcing checkpoint and TODO AT-039 for next actions.
- No numeric supplier price, machine price/useful life, FCR, maggot yield/substitution, pellet recipe, tax rate or other unapproved game parameter was added. NULL remains blocked. D-001 coconut benchmark unchanged.
- Governance updates after the tested source SHA: TODO commit `9f94f0f4f69ff7c9518238ba9debaf846f9d83d3`; AGENT_HANDOFF commit `6019ef427046bbcd81d1666f699e352f7d6e6f49`; monthly handoff commit `67e363603669f728b1cbb56b2a52dc61280a8ab1`. These are documentation-only; the branch must be fetched live for current HEAD.


## 2026-12-24 — hybrid affiliate identity guard

- Follow-up QA requires `affiliateBusinessId` whenever hybrid sourcing has a positive affiliate share. The requirement is enforced in both the unit-economics validator and recipe validator.
- Added missing-identity regressions to both existing test suites. Exact source/test SHA `02ee7c9cc04173bfec72566fd962efd9dbcbf7e5` passed run `51576858895`, including all Node and browser/E2E steps.
- AT-039 remains 10%. No runtime supplier procurement, inventory transfer, WIP, asset lifecycle, consolidation, UI or all-60 model integration is claimed. The full next-agent execution sequence remains in AGENT_HANDOFF.


## 2026-12-24 — procurement and persistent Accounting Core runtime checkpoint

- Exact source/test HEAD fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f; GitHub Actions run 51579152584; conclusion success; 18/18 steps passed. Workflow: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/51579152584.
- Procurement flow is live on stock.html: supplier ID and invoice reference, commodity, quantity, integer IDR unit price, freight and handling, cash or supplier credit. It calculates landed cost, receives a storage lot, updates aggregate inventory/valuation, writes idempotent purchase history and journals, and persists via the existing save flow.
- Existing AccountingLedger now supports toSnapshot() and fromSnapshot(); procurement posts a balanced journal into persistent S.accountingLedger (Dr 1200; Cr 1000 cash or 2000 trade payable). Legacy S.ledger is a compatibility/reporting mirror. akuntansi.html renders the structured ledger; finance.totalDebt() includes payablesTrade.
- Quantity remains unconverted_simulation_market_units; no physical unit conversion or real-world price was invented. Positive legacy inventory quantity with unknown cost blocks procurement valuation.
- Tests: procurement-transactions.test.js, accounting-core.test.js, browser smoke coverage for 60 selector options, cash/credit receipts, save/load, AP and accounting report. Intermediate failures were fixed before final passing SHA.
- AT-039 is 20%; AT-006 remains 15%; AT-008 remains 50%. Still open: supplier settlement/market linkage, internal production batches, affiliate stock transfer/consolidation, WIP, asset lifecycle and all-60 process model completion. See TODO AT-039 and AGENT_HANDOFF.


- Governance synchronization commit: ebdea374f3a67149a3a7ed992b669905cc16d32e. It updates TODO/STATUS/AGENT_HANDOFF/monthly handoff and the sourcing contract, and adds individual reports for eight procurement/accounting implementation and QA commits. Documentation-only; source/test checkpoint remains fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f, run 51579152584 success.


## 2026-12-24 — multi-source recipe evidence registry

- Exact source/test SHA '08d4be6828e06e06dac30eb3da8354efe3067ff6'; GitHub Actions run '51585242493'; success, 18/18 steps. This is the exact SHA verified by CI before the current documentation/data follow-up.
- Recipe registry schema upgraded to v1.1.0 with source records and claim-level provenance. Accepted source families include owner business records, Library/public videos, recipe websites, online media, menus, marketplace listings, supplier quotations, field observations, academic work and official statistics.
- Inspected Library MP4 'LIB-VIDEO-001'. It is a gameplay/design reference, not empirical business data: visible panels explicitly state 'Ilustrasi, bukan data asli'. Its figures remain research-only; an arithmetic inconsistency between the daily warung panel and monthly warung omzet is recorded as a blocked conflict.
- No recipe rows or operational numeric parameters were promoted. AT-001 remains 65%, AT-021 remains 65%, AT-039 remains 20%. D-001 and D-009 unchanged.


## 2026-12-24 — owner business data admitted as first-class evidence

- Exact source/test SHA 'bfa69dcab799148059761e61615e2d2310eeb4b7'; GitHub Actions run '51585631901'; success, 18/18 steps.
- Library gameplay video claims are stored separately from empirical sources. Added OWNER-BIZ-001 for the owner-confirmed D-001 coconut/warung benchmark, including kelapa obat Rp13,000/butir, es kelapa Rp5,000/gelas, one coconut to four glasses, all-in selling-price boundary and Rp500/butir harvest wage.
- The 200 × Rp500 = Rp100,000 versus Rp50,000 document example remains a blocked arithmetic conflict. No benchmark was recalibrated or altered.
- Recipe registry remains empty; no new production recipe or runtime value was promoted. AT-001 65%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active.


## 2026-12-24 — downstream pecel lele source research

- Exact source/test SHA 'dfbe6c787f672eb01f6f8b305e9d7b025f8a8010'; Actions run '51585960452'; success, 18/18 steps.
- Added owner-confirmed D-001 source record OWNER-BIZ-001 without changing its values. Added six non-government recipe/video/media sources for pecel lele and sambal (YouTube, Cookpad and online media) with source-specific claims, dates, locators and research-only eligibility.
- Source variation is preserved rather than averaged: recipes differ in catfish batch size, spice formulation, sambal quantity and stated yield. One household cost example is explicitly not treated as current commercial unit cost. No recipe row or runtime parameter was promoted.
- Current registry: 8 source records, 0 recipe records. AT-001 65%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active.


## 2026-12-24 — pecel lele recipe/video source intake verified

- Exact source/test SHA '99b079446b1457c1c73f62c2763b1abac9d21fcd'; GitHub Actions run '51586288939'; success, 18/18 steps.
- Recipe evidence registry now contains 8 source records: Library gameplay video, owner-confirmed D-001 business record, and six public non-government recipe/video/media sources. Source families represented: video_library, owner_business_record, online_video, recipe_website and online_media.
- Pecel lele source records cover 1 kg, 500 g and 5 kg catfish batch contexts, ingredient/marinade/process claims, a 30–40-portion sambal claim, and one six-portion household cost report. All web recipe claims remain research-only; household costs are not commercial HPP. Variants are not averaged or promoted to one canonical BOM.
- Registry contains 0 recipe rows. AT-001 65%, AT-021 65%, AT-039 20%; AT-006 remains 15%. D-001 immutable; D-009 active. Latest source/test SHA is CI-verified; subsequent documentation-only commits are not.


## 2026-12-24 — read-only recipe registry runtime bridge

- Added `js/production_recipe_registry.js` and loaded it after `commodity_transformation.js` in `index.html`. It fetches the versioned registry, validates provenance/source IDs/claim eligibility/recipe evidence references, and fails closed. It is deliberately read-only; it does not execute batches or translate recipe quantities into physical units.
- Added `ACADEMIC-OPS-001`, an ITERA Industrial Engineering final project on Pecel Lele Berkah. The thesis reports a December 2024 lele throughput baseline of 10 kg / 100 fish / 50 portions per day, plus 31-day revenue and a separate 28-day 2024-vs-2025 revenue comparison after location change. All source claims remain `research_only`; no universal recipe, current price or HPP is inferred.
- Added runtime tests for valid loading, academic source classification, duplicate IDs, broken evidence references and conflict-claim blocking. Exact-SHA CI is pending.
- Registry now has 9 source records and 0 recipes. No production runtime values promoted. AT-005 55%; AT-006 15%; AT-021 65%; AT-039 20%; D-001 immutable; D-009 active.


## Runtime caller audit correction — 2026-12-24

- The generic `js/commodity_transformation.js` planner is not a production executor, but the repository does contain a limited legacy production transaction: `js/land.js::processCommodity()`. It preflights FIFO input valuation, posts conversion/distribution costs, consumes lots, updates aggregate raw stock/cost, creates finished-goods inventory and lots, and rolls back from a snapshot on failure. `tests/commodity-processing-runtime.test.js` covers these paths.
- This legacy executor is not connected to the new recipe registry. It reads `COMMODITY_ECONOMICS[*].processed` fields (`inputKg`, `outputQty`, `price`, `otherCost`) and does not meet the new evidence-approved BOM, multi-input sourcing, full cost schedule, WIP lifecycle, co-product allocation, CAPEX/depreciation, affiliate consolidation or registry approval requirements. The registry remains 9 source records / 0 recipes and read-only/fail-closed.
- `AgroCommodityStorage.consumeLots()` mutates lot quantities only. Existing callers in `land.js` separately update aggregate inventory and inventoryCost inside their transaction boundary; standalone callers must not assume aggregate reconciliation. This is a caller contract, not a defect in the current callers.
- No code/runtime promotion was made during this audit. Preserve legacy save/runtime behavior while designing a versioned, gated registry adapter. AT-005 55%, AT-006 15%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active. Source/test CI remains verified on exact SHA `0f5dfc96c2bcfefba96f3b398878c26946aaffcf`, run `51589488239`; this documentation-only audit correction is not covered by that run.


## Legacy processed configuration inventory — 2026-12-24

- `js/commodities.js` currently defines three `processed` configuration entries: kelapa, cabai_merah and jagung. `js/land.js::processCommodity()` explicitly excludes kelapa, so the two non-coconut legacy routes are sambal cabai kemasan 250 g and jagung bakar. The kelapa `processed` object is not a route through this executor and must not override D-001.
- The two active legacy rows encode `inputKg`, `outputQty`, `price`, `otherCost`, product form/tier and route ID. They are legacy game configuration, not claim-level evidence records in the new registry. Preserve their current behavior while tracing provenance and seeking owner approval; do not silently copy them into recipe-registry.json.
- Next adapter must distinguish a legacy compatibility path from an evidence-approved registry recipe, and must reject unsupported units, missing process evidence, unresolved conflicts, unapproved costs and any attempt to activate physical conversions while quantity calibration remains pending.


## Latest verified checkpoint — registry schema v1.2.0 — 2026-12-25

- Exact source/test SHA `e15333b32ed0cfe46138496121f5f0c9a5312e9c` passed GitHub Actions run `51590881074`: conclusion `success`; all 17 workflow steps passed, including registry schema/runtime tests, standalone Node regressions, Playwright/Chromium installation, browser smoke and E2E. URL: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/51590881074.
- Registry schema v1.2.0 now requires exact `claimIds` in every evidence object and validates that each claim belongs to one of the cited source records. Runtime eligibility additionally requires owner-approved claim eligibility and a corroborated/owner-confirmed source. Quantity calibration remains an independent execution block.
- Current registry: 9 source records / 0 recipes. Loader remains read-only/fail-closed. No production parameter or physical conversion promoted.
- Task baselines unchanged: AT-005 55%; AT-006 15%; AT-021 65%; AT-039 20%. D-001 immutable; D-009 active. This checkpoint verifies source/test SHA `e15333b`; subsequent documentation-only commits are not covered by this run.

## Production legacy boundary — active next work

- `js/land.js::processCommodity()` remains a narrow legacy transaction and is not the registry adapter. Legacy processed configuration includes three records (kelapa, cabai_merah, jagung); kelapa is explicitly excluded from this executor. Do not override D-001 or promote the two active legacy routes into evidence-approved BOMs without provenance and owner approval.
- Next: map exact legacy configuration values and every caller/transaction side effect; design adapter contract and compatibility tests before wiring registry records to runtime. Preserve save behavior and existing transaction rollback. Keep government/fiscal/macro tasks parallel.


## 2026-12-25 — legacy route transaction audit

- Added `docs/04-economic-models/LEGACY_PRODUCTION_RUNTIME_ADAPTER_AUDIT.md` with the exact three legacy processed rows, active/excluded routes, `processCommodity()` transaction sequence, FIFO/aggregate/rollback behavior, cost capitalization boundary, unit warnings, and requirements for a future registry adapter.
- Live configuration: sambal cabai 0.25 kg/input, Rp18,000 sell-price field, Rp4,500 `otherCost`; jagung bakar 0.25 kg/input, Rp10,000 sell-price field, Rp2,500 `otherCost`; kelapa is excluded from this executor and remains governed by D-001. These are legacy config values, not approved BOMs.
- Important test distinction: existing sambal test fixtures use their own `otherCost` value, which differs from the live config. Passing transaction fixtures do not verify live parameter provenance/economic correctness.
- No runtime changes, no parameter promotion, no task percentage change. Exact source/test CI checkpoint remains `e15333b32ed0cfe46138496121f5f0c9a5312e9c` / run `51590881074`; this documentation-only commit is not covered by that run.


## Latest runtime adapter checkpoint — 2026-12-25

- Current code commit: `08cd40b5b05663f73a513c385a4426ab58ead4c8` (parent `86533857ec7d025464ba22ee10d5b4b9430bb22a`). Added a read-only legacy route resolver in `js/production_recipe_registry.js` and regressions in `tests/production-recipe-registry-runtime.test.js`.
- Resolver requires an explicit legacy mapping with exact `recipeId` + `revision`, and verifies route/process/product-form/tier/input/output identity. It rejects missing registry/mapping/recipe, identity mismatch, non-owner-approved claim lineage, and unverified physical quantity contracts. It never executes or mutates game state.
- Registry remains 9 source records / 0 recipes. No legacy route mapping is approved or activated; kelapa remains excluded from `processCommodity()` and D-001 remains authoritative.
- No GitHub Actions run is associated with `08cd40b` at inspection. Latest exact CI-verified source/test SHA remains `e15333b32ed0cfe46138496121f5f0c9a5312e9c`, run `51590881074`; this new code commit is NOT CI-verified.
- Watchdog audit: no watchdog-specific workflow/file was found in the repository. The only workflow under `.github/workflows` is `targeted-regression.yml`; no commit comment/PR review feedback was found for the previous documentation commits. No watchdog suggestion is evidenced. An external watchdog service/agent cannot be verified through repository data.
- Task baselines unchanged: AT-005 55%, AT-006 15%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active. Government/fiscal/macro work remains parallel.


## Exact CI verification — legacy route resolver — 2026-12-25

- Code/test SHA `08cd40b5b05663f73a513c385a4426ab58ead4c8` passed GitHub Actions run `51711211589` (workflow `Targeted Regression Tests`, event `push`, branch `feat/production-tier-taxonomy`). Run conclusion: `success`; job `node-regression` completed successfully. All market/NPC/inventory, Library staging, inflation, government fiscal ledger/adapter, benchmark guards, standalone Node regressions, Playwright/Chromium installation, browser smoke and E2E steps passed.
- Exact run URL: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/51711211589.
- This verifies the code/test commit `08cd40b`, not later documentation-only commits. Latest branch HEAD after governance sync is tracked separately below; do not call a docs-only descendant CI-tested.
- Resolver remains inspection-only. Registry remains 9 sources / 0 recipes; no legacy route mapping, recipe, physical conversion or game parameter was promoted. Task percentages unchanged.


## Latest source/test checkpoint — 2026-12-25

- Code/test SHA `1853a06d3b86055998a2d5d2b0fb75ba7071877e` passed Actions run `51711995572` (`Targeted Regression Tests`, push event, conclusion `success`). The full Node regression stack, registry runtime tests, benchmark/provenance guards, Playwright/Chromium setup, browser smoke and E2E all passed.
- Added a staging-only legacy route inventory/schema and `validateLegacyRouteMap()`; the two live legacy routes are catalogued with unresolved process/product-form/actor/recipe identities explicitly null. No executor integration or physical conversion enabled. Kelapa remains excluded by D-001.
- Registry remains 9 source records / 0 recipes. AT-039 remains 20%; AT-005 55%; AT-006 15%; AT-021 65%. D-009 remains active.
- Watchdog: owner confirms a read-only GitHub Copilot watchdog exists. Its agent/config file was not found in the active feature branch, main, or the other visible project branch; no `AGENT.md`, `agent.md`, `.github/agents/`, or Copilot instruction file surfaced. `AGENT_HANDOFF.md` is a separate project handoff contract, not the watchdog definition. Exact watchdog location and activity remain to be verified; do not treat it as absent.
- Current HEAD after governance sync will be a documentation-only descendant of `1853a06`; the exact CI run above verifies only `1853a06`.


## Exact CI checkpoint — route map validator hardening — 2026-12-25

- Source/test SHA `d679267badfa1a860552d92209dc438475fc2afb` passed GitHub Actions run `51712517501` (`Targeted Regression Tests`, push event, success). Node regression suites, registry schema/runtime tests, government/fiscal and benchmark guards, Playwright/Chromium, browser smoke and E2E all passed.
- The follow-up adds runtime validation of the route map's top-level quantity contract and notes, plus schema regressions. It does not alter production transaction behavior.
- Latest branch HEAD after governance sync is a documentation-only descendant of `d679267`; exact CI evidence applies to `d679267`.


## Active-branch agent supervision — 2026-12-25

- Root `AGENTS.md` and `.github/AGENT_SUPERVISOR.md` now carry the mandatory supervision policy on `feat/production-tier-taxonomy`. Handoff and TODO require every agent to apply them before and during work.
- Main watchdog policy was read from commit `19f2ece2001dae52d21e70f5275cab59421eaf20`. Its Actions run `51709666257` has conclusion `action_required`; it is not a successful review. No claim of successful watchdog execution is made.
- The active-branch supervisor is advisory-only and does not modify owner decisions, source, data, task progress, merge state, or repository settings. It requires exact-SHA test/CI evidence and explicitly tracks unverified/checklist-only items.
- This governance change does not modify runtime, economic data, task percentages, or owner decisions. Latest code/test CI remains exact SHA `d679267badfa1a860552d92209dc438475fc2afb`, run `51712517501`; this documentation work is not CI-verified by that run.


## Governance report index correction — 2026-12-25

- Individual commit reports have been added for the active-branch supervision policy integration commits: `60dd902`, `c318147`, `f70eed2`, `40a1641`, `de71147`, and `b94fde0`.
- Latest policy report: `docs/01-governance/commit-reports/2026-12-25-b94fde0.md`.
- No runtime, economic data, owner decision, or task percentage changed. Exact code/test CI remains `d679267` / run `51712517501`; watchdog run `51709666257` remains `action_required`.


## 2026-12-25 — AT-039 legacy route identity audit

- Audit baseline HEAD: `9a775d7ff817cefeb0cd21cceb2e584a3cfb57fa`; branch `feat/production-tier-taxonomy`.
- Added `docs/04-economic-models/LEGACY_PRODUCTION_ROUTE_IDENTITY_AUDIT.md`. Two legacy routes remain blocked with process/product-form/actor/recipe IDs null and physical conversion disabled; registry 9 sources / 0 recipes.
- Identified Tier 4 semantic conflict between `js/production_tiers.js` and the integrated tier contract; no owner decision inferred. The old `processCommodity()` executor is not gated by the route resolver. Quantity labels remain unconverted simulation units.
- Cabai regression fixture uses otherCost 2.500 / outputUnit unit, unlike live config 4.500 / kemasan; fixture pass does not verify live cost. No jagung case was found in the inspected runtime test file.
- No runtime code, recipe, physical conversion, price, yield, task percentage or owner decision changed. AT-039 remains 20%; AT-005 55%; AT-006 15%; AT-008 50%; AT-021 65%.
- Last source/test CI remains exact SHA `d679267badfa1a860552d92209dc438475fc2afb`, run `51712517501`, success. The audit/governance commits are documentation-only and are not covered by that CI run.


## 2026-12-25 — additional BPS and BSF/maggot evidence indexed

- Added five claim-level source records to the existing production evidence registry: three BPS 2025 publication frames (livestock figures, livestock establishments, crop producer prices) and two Indonesian 2026 BSF/maggot feed studies.
- Registry source count increases from 28 to 33; recipe count remains 0. All new claims remain `research_only`; no game parameter, BOM, HPP, yield, FCR default, physical conversion or runtime behavior was promoted.
- Exact verified metadata: BPS livestock establishment survey includes 2025 workers, livestock, production costs and revenue; BPS crop producer prices cover 37 provinces excluding DKI Jakarta; livestock/fisheries producer prices cover 38 provinces. The Rahmita et al. broiler experiment and Mahardika et al. BSF-feed feasibility study provide study-specific evidence only.
- Full numeric BPS table extraction and the full BSF case-study cost-boundary audit remain open. No TODO percentages changed. Source/data changes require exact-SHA CI before being described as validated.


## 2026-12-25 — unit-economics evidence-class compatibility patch

- `js/unit_economics.js` now recognizes owner business records, owner manual calculations, official statistics/observations, derived indicators, technical demonstrations and secondary claims as distinct source-backed evidence classes when a locator and period/owner-confirmed basis are present. Owner design parameters, game parameters and experimental assumptions remain explicitly classified as assumptions.
- Added regression assertions for accepted source classes and missing provenance. Updated production registry runtime test expected source count to 33 and checks that newly added BPS/BSF claims remain research-only.
- This patch does not alter any game prices, recipes, HPP, yield/FCR defaults, physical conversion, or D-001 benchmark. Exact-SHA CI is pending.


## 2026-12-25 — generic evidence-derived game parameter translator

- Extended the existing `js/economic_price_translation.js` with `translateEvidenceToGameParameter()`. It accepts multiple normalized, comparable evidence records with source locator, evidence class, validation status, explicit weights summing to 1, indicator, unit, denominator and comparison key; applies an explicit game factor and separate lower/upper game bounds; and returns a preview with source lineage, approval/runtime gate, and `empiricalObservationMutated: false`.
- Added regression tests for mixed official-statistic + owner-business evidence, game-parameter separation, comparability mismatch, missing source locator, invalid weights and unvalidated claims. Legacy price API remains unchanged.
- Corrected the BPS livestock/fisheries producer-price source locator to the verified official BPS publication URL. Numeric table extraction remains pending; no price or game parameter is promoted.
- Exact-SHA CI is pending.


## 2026-12-25 — CI coverage correction for economic translator

- Added `node --test tests/economic-price-translation.test.js` to the active targeted-regression workflow. The translator regression file existed but was not in the workflow's standalone test command list, so the new generic evidence-derived calibration tests would otherwise not run in CI.
- Workflow source/test SHA will be checked after the push; no engine/data promotion beyond the calibration preview.


## 2026-12-25 — crosswalk-to-translator connection

- `js/commodity_evidence_crosswalk.js` now exposes `translateEvidenceBackedParameter()` as a delegating entry point to the existing `AgroEconomicPriceTranslation.translateEvidenceToGameParameter()` function. It does not create another translator and does not alter the 60-item crosswalk snapshot or auto-promote any parameter.
- Added regression coverage using normalized BPS + owner-business evidence; verifies the resulting game parameter preview is separate from empirical evidence and remains non-runtime without explicit approval/gate flags. Exact-SHA CI pending.


## 2026-12-25 — multi-source research, calibration and exact-SHA CI

- Active branch HEAD before this documentation report: `0d67d12930d445759caaa261dc6506598156aec4`; repository tree contains 527 entries.
- Evidence registry: 33 source records / 0 recipes. Five new claim-level sources cover BPS livestock figures, livestock establishment costs/revenue, crop producer prices, and two Indonesian 2026 BSF/maggot studies. All new claims remain `research_only`.
- Existing `unit_economics.js` recognizes the expanded evidence classes; existing `economic_price_translation.js` now offers normalized multi-source game-parameter preview; `commodity_evidence_crosswalk.js` delegates to that translator. No game data, recipe, physical conversion or live price was promoted.
- Targeted regression CI run `51730180480` passed on exact SHA `07a2d460f97d05a13cca82c564a31518ae97daa5`; run `51730418615` passed on exact SHA `0d67d12930d445759caaa261dc6506598156aec4`, including all Node regressions and browser/E2E steps. This report commit is documentation-only and does not claim a new code/test SHA verification.
- TODO IDs and percentages are unchanged. AT-001, AT-002, AT-003, AT-004, AT-005, AT-006, AT-008, AT-010, AT-020, AT-021, AT-027, AT-029, AT-030, AT-035 and AT-039 remain open at their recorded percentages until their complete acceptance criteria are met.
- Outstanding: BPS table-level numeric extraction; full Mahardika case-study cost boundary; data game.docx pages 41–223 page-level review; complete all-60 commodity × indicator × tier × region research; non-price parameter families; runtime consumer integration; production recipes and physical conversions; government/fiscal end-to-end integration.


## 2026-12-25 — additional feed-market/policy research intake

- Registry expanded from 33 to 35 source records; recipes remain 0 and physical conversion remains blocked.
- Added official Ditjen PKH SPORA feed dashboard: 2025 aggregate production 20,350,809 tonnes, 150 producers and 14 provinces; price comparisons are visible but unit is not explicit, so no Rp/kg inference is permitted.
- Added Melviana et al. (2026) corn import restriction/feedmill cost paper: 68 monthly observations Jan 2020–Aug 2025, five interviews, model-estimated cost effect Rp78.28/kg broiler and Rp69.84/kg layer, elasticity 0.030/0.064. All claims remain research-only; full PDF model review pending.
- Updated registry schema/runtime regression assertions for 35 sources and fail-closed claim status. No game price, feed cost, elasticity, policy coefficient, recipe or runtime parameter was promoted.


## 2026-12-25 — calibration promotion guard

- Hardened the existing generic translator: evidence classes are allowlisted to empirical/source-backed classes; owner design parameters and experimental assumptions cannot masquerade as observations. Runtime eligibility now requires `ownerApproved`, a non-empty `approvalId`, and exact `runtimeGate: approved_parameter`. A boolean alone is insufficient.
- Added regression coverage for unsupported evidence classes, missing approval reference, legacy boolean gate and valid explicit approval reference. This remains a preview-level guard; downstream approval-registry lookup is still required before any live runtime activation.


- Source locator correction: the corn-policy journal page exposes a malformed/abbreviated DOI string in its page metadata. The registry now uses the verified canonical journal article URL rather than guessing a DOI resolver. Article metadata (Vol. 28 No. 2, 2026, pp. 96–107; published 14 July 2026) remains unchanged.


## 2026-12-25 — feed-market research and translator gate hardening

- Active code/data commits: `9765d8501bcbabbf6114adb93016fd02ddb6972d` (35-source registry intake), `da84c692bdc98cc855ad775248d7e764a497e0ea` (translator evidence-class/approval hardening), and `ee59f5c9c188f7b7e6d62debc1dcafa83a79f04c` (verified corn-policy article locator).
- Registry is 35 sources / 0 recipes. New records: official Ditjen PKH SPORA feed dashboard and Melviana et al. 2026 corn import/feedmill cost study. SPORA price units are not explicit on the visible page; the dashboard price values remain non-interpretable and research-only. Journal cost-effect estimates are study-specific and remain research-only; full PDF model review is pending.
- Existing translator now allowlists empirical evidence classes and requires explicit approval reference plus exact `approved_parameter` runtime gate. This is not yet approval-registry resolution and no runtime values are promoted.
- Exact-SHA CI runs: `51732531036` on `9765d850...` and `51732614948` on `da84c692...` have passed standalone Node regression tests; browser/E2E was still running at last check. Run `51732680242` on `ee59f5c...` was queued/in progress; no full pass claim yet.
- No TODO percentage changed. Recipes remain empty; physical conversion and production execution remain blocked.


## 2026-12-25 — full-PDF review: corn policy and feedmill economics

- Full 12-page PDF for `JOURNAL-ID-CORN-IMPORT-FEED-COST-2026` reviewed. Registry record expanded with historical corn-price means, feedmill stock/coverage/lead-time series, feed cost composition, regression diagnostics, confidence intervals and distributed-lag estimates. All claims remain `research_only`; reporting ambiguity is separately `blocked`.
- Study reports 68 monthly observations (Jan 2020–Aug 2025), GPMT/BPS series and five interviews. Cost model adjusted R² is only 0.200/0.197; underlying data are not downloadable. The study's own omissions (fuel, FX, global corn) and Table 7/Table 8 interpretation mismatch prevent universal coefficient use.
- Historical values transcribed from the paper are secondary evidence; original BPS table reconciliation remains required. No runtime parameter, feed price, HPP, elasticity default or policy multiplier activated. Registry remains 35 sources / 0 recipes.
- CI status for prior source/test commit `ee59f5c9...`: run `51732680242` completed success. This documentation/registry update has not yet been CI-tested.


## 2026-12-25 — SIJAGUNG feedmill procurement evidence intake

- Added `SIJAGUNG-LOCAL-CORN-ABSORPTION-2026` to the existing production evidence registry. Official Ditjen PKH page defines KA 14% local-corn purchase volume (tonnes), stock (tonnes), average purchase price (Rp/kg), production-coverage days and projections; it links a November 2026 feedmill absorption report and October 2026 BPS KSA report dated 21 December 2026.
- The linked PDF has not yet been extracted. No numeric series has been inferred from metric labels or the news headline. All claims remain research-only/blocked; registry remains staging-blocked with 0 recipes and no runtime promotion.
- Added a registry regression protecting the source classification, unit semantics and blocked unextracted report. Existing TODO IDs and percentages are unchanged.
- Branch HEAD before this batch: `b4db3a2732173f94072ccf42d8e0ffeb4fd47915`; exact-SHA CI on that parent passed run `51737036885`. This new source/test commit requires its own CI result.


## 2026-12-25 — SIJAGUNG September 2026 extraction and CI correction

- Extracted SIJAGUNG national feedmill purchase table: 586,497.51 tonnes of local corn KA 14%, national average Rp7,191/kg. Region groups: Sumatera 121,107.36 t / Rp7,064; Jawa 372,846.44 t / Rp7,229; Kalimantan 16,326.55 t / Rp7,098; Sulawesi 76,217.16 t / Rp7,183.
- Feedmill purchase observations, not farmgate or finished-feed prices; regional grouping preserved. Claims research_only; no runtime calibration.
- Prior run 51737867276 failed because runtime test expected 35 while registry held 36. Corrected stale expectation and added SIJAGUNG source assertion; no runtime gate weakened.


## 2026-12-25 — kebijakan HPP jagung dan SPHP (riset saja)

- Ditambahkan record resmi `GOV-CORN-ABSORPTION-POLICY-2026`; registry menjadi 37 source records / 0 recipes.
- Inpres 3/2026: HPP Rp5.500/kg di tingkat petani pada kadar air 18–20%, target pengadaan domestik minimum 1 juta ton. Kepbadan Bapanas 216/2025: HPP Rp6.400/kg di gudang Bulog pada kadar air maksimum 14% dan aflatoksin maksimum 50 ppb.
- Publikasi Ditjen PKH 28 Oktober 2026 melaporkan alokasi SPHP 391.900 ton dan realisasi 216.800 ton sampai 27 Oktober 2026, dengan cakupan 11.646 peternak melalui 151 koperasi/asosiasi di 29 provinsi.
- HPP petani dan HPP gudang Bulog merupakan basis mutu/titik serah berbeda. Selisih nominal tidak dianggap margin atau biaya proses. Semua klaim `research_only`; registry tetap `staging_blocked`, recipes kosong. Tidak ada harga game, subsidi, biaya pengeringan, parameter produksi atau jurnal fiskal yang diaktifkan.
- Dokumen hukum primer diverifikasi; integrasi ke adapter government/fiscal belum dilakukan dan memerlukan data realisasi transaksi, biaya, stok, penyaluran, serta rekonsiliasi akuntansi.


**Tambahan mandat fiskal dan data (Inpres 3/2026):** Inpres juga menugaskan Bapanas mengusulkan kebutuhan anggaran, menetapkan struktur biaya harga pembelian setelah koordinasi Kementerian Keuangan, dan mengatur kompensasi/margin penugasan berdasarkan reviu pengawasan; sumber pendanaan mencakup APBN, APBD, serta sumber sah lainnya. BPS ditugaskan menyediakan data produksi KSA bulanan kepada Bulog dan survei konversi jagung minimal dua kali setahun per provinsi. Ini adalah mandat dan struktur kebijakan, bukan bukti nominal anggaran, pembayaran kompensasi, margin aktual, atau jurnal transaksi. Semua tetap research-only.

**Tambahan pasokan BPS KSA:** rilis 1 Desember 2026 melaporkan Oktober 2026 195,09 ribu ha panen dan 1,28 juta ton JPK KA14; Jan–Okt 14,43 juta ton; potensi Nov–Des 1,92 juta ton dan Januari 2027 0,71 juta ton. Data agregat dan proyeksi dipisahkan dari realisasi pembelian feedmill SIJAGUNG. Record baru berstatus reviewed_unverified karena tabel lengkap/PDF belum berhasil diaudit.


## CI correction — BPS KSA scope classification

- Run `51741838566` on `503aa985c6ad3f62760a23d5c162744487531a6c` failed in the standalone registry tests. Root cause: `BPS-KSA-CORN-OCT-2026.applicabilityScope` used an unsupported enum (`raw_material_supply`); the schema/runtime allowlist requires an existing scope. The broad BPS regression also requires all BPS claims to remain research-only.
- Corrected the source scope to the existing `subsector_macro` classification and changed the BPS caveat claim to `research_only` (it remains a non-runtime limitation note). No validator, schema, approval gate, or physical conversion rule was weakened.
- Corrected source/test SHA is pending exact-SHA CI.



## 2026-12-25 — BULOG SPHP dan USDA FAS feed-market evidence

- Registry menjadi 40 source records / 0 recipes. Ditambahkan siaran pers primer BULOG 30 November 2026: alokasi SPHP 391.680 ton (241.688 tahap I + 149.992 tahap II), realisasi penyaluran 294.046 ton (228.580 + 65.466), harga Rp5.000/kg di gudang dan maksimal Rp5.500/kg sampai peternak melalui koperasi/mitra.
- Ditambahkan USDA FAS GAIN ID2026-0049 (11 Desember 2026): serapan feedmill Jan–Okt 6,64 juta ton; jagung rata-rata 35–40% pada formulasi broiler/layer; bahan baku 80–85% biaya pakan majemuk; pakan broiler Rp8.833/kg Sep vs Rp8.550/kg Jun; pengadaan BULOG 270.000 ton dan penyaluran 285.940 ton s.d. 26 Nov; proyeksi konsumsi jagung pakan 9,4 juta ton dan impor 1,0 juta ton 2026/27.
- USDA report memiliki konflik internal: pembanding serapan 2025 6,6 vs 6,58 juta ton; harga jagung farmgate Oktober disebut Rp7.799/kg pada satu bagian namun Rp7.680/kg pada bagian lain dengan Rp7.799/kg untuk feedmill. Harga tersebut ditandai conflict dan tidak digunakan sebagai benchmark. Semua klaim USDA research-only.
- BULOG allocation 391.680 ton is the exact sum of two phase allocations; Ditjen PKH's earlier 391.9k figure is rounded. SPHP distribution price is distinct from upstream HPP and from feedmill purchase prices.
- No runtime/game price, feed formula, FCR, cost ratio, fiscal payment, stock quantity, or demand forecast is activated. TODO percentages unchanged.


## CI correction — conflict claims must remain blocked

- Run `51743013003` on `1e4b1e70ee97edf10a4a7861627e174818c58860` failed in standalone registry validation because USDA FAS claims C01 and C03 have `status: conflict` but were tagged `research_only`. The existing registry contract requires every conflict claim to remain `blocked`.
- Corrected only those two claim eligibility tags to `blocked`; all other USDA claims remain `research_only`. Tests now assert the exact status-to-eligibility rule. No schema, validator, approval gate, or engine code was weakened.
- Corrected exact-SHA CI is pending.


## CI correction — schema test conflict expectation

- Run `51743163850` on `bf6a72dc41b62cbf2bb0e85309e13d58b5ada2eb` failed only in the schema test's explicit C03 assertion, which still expected `research_only` despite the record being corrected to `blocked`. Runtime test and the registry's general conflict gate already enforce the correct rule.
- Updated the stale assertion to expect `blocked`. No data rule or validator changed. New exact-SHA CI pending.


## 2026-12-25 — cross-engine approval integrity audit

- Verified CI run `51743319451` passed exact source/test SHA `f59e31ff3aa08522353edcf69d6e16fec811443f`; all configured Node, staging, inflation, fiscal ledger/adapter, standalone, browser and E2E steps succeeded.
- Broader gate audit: `DECISIONS.md` contains D-001–D-012 as the canonical owner decision register, but its `active` state is design status, not runtime authorization. No machine-readable resolver was found.
- Fiscal engine, recipe registry, generic price translator and inflation engine each accept decision/approval reference strings or status flags without resolving the reference and its scope against the canonical owner register. Generic translator can return runtimeEligible from `ownerApproved` + non-empty `approvalId` + `approved_parameter`; fiscal engine derives runtimeEligible from `approvalStatus`. These are unresolved approval-integrity gaps; crosswalk currently remains preview-only.
- Added explicit acceptance requirements to the fiscal contract, TODO and DECISIONS governance note. No code/runtime behavior or task percentage changed. Do not create a parallel decision authority; a machine-readable representation must be verifiably derived from the canonical register.


## 2026-12-25 — resolver integration and verified checkpoint

- Branch `feat/production-tier-taxonomy`; exact code/test HEAD `6c8ac750c6441702ad6bef88f9632c3ca3e59205`.
- Added the shared fail-closed owner approval resolver, a generated decision index derived from canonical `DECISIONS.md`, source/claim resolver and fiscal transaction-document resolver.
- Integrated runtime eligibility checks into `economic_price_translation.js`, `inflation_engine.js`, `government_fiscal_engine.js`, and `production_recipe_registry.js`. `index.html` loads the generated index and resolver before the dependent registry/translator scripts.
- Exact CI run `51747410743` passed on SHA `6c8ac750c6441702ad6bef88f9632c3ca3e59205`: Node regression, staging validation, resolver tests, inflation, fiscal ledger/adapter, all standalone tests, browser smoke and E2E.
- No production runtime grants exist in D-001–D-012. No price, recipe, yield, fiscal posting, inflation basket, physical conversion or game parameter was promoted. Government adapter remains read-only; transaction-document registry remains a blocker.
- The file `/undefined` was inspected. It contains only a duplicated two-line CSV QA note; Git history shows it was introduced with the 21 December HS6 CSV integrity correction. It is not a research dataset or engine input. It remains untouched pending owner approval under D-010.
- Task IDs, percentages and scope remain unchanged. See the individual commit reports under `docs/01-governance/commit-reports/`.



## 2026-12-25 — commit-report reconciliation

- Documentation checkpoint recorded: `a5af8ea2962bac6159b2d654abbe4135d56d6964` (documentation-only report batch; parent `35c5050d577f6279c35755699b12976728d276a9`).
- Added 25 individual commit reports covering the resolver code/test sequence and governance/contract/handoff updates. Each report distinguishes exact-SHA verification from the cumulative successful code/test SHA.
- Last code/test SHA remains `6c8ac750c6441702ad6bef88f9632c3ca3e59205`, verified by run `51747410743`. This report-only HEAD is not itself a code/test CI target.



## Documentation report closure — 2026-12-25

- The report-batch checkpoint `a5af8ea2962bac6159b2d654abbe4135d56d6964` is documented in `commit-reports/2026-12-25-a5af8ea2962b.md`.
- Its follow-up documentation commit `57198f74c576539585a46374a6c78b43c56247d0` (parent `a5af8ea2962bac6159b2d654abbe4135d56d6964`) records the checkpoint in STATUS/handoff and adds the preceding commit report. It is documentation-only; the code/test verification remains run `51747410743` on SHA `6c8ac750c6441702ad6bef88f9632c3ca3e59205`.


## 2026-12-25 — government transaction-document registry checkpoint

- **Branch:** `feat/production-tier-taxonomy`.
- **Verified code/test SHA:** `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`.
- **GitHub Actions:** run `51754209930` succeeded on that exact SHA. Node regression, Library staging, transaction-document registry tests, owner approval resolver tests, inflation, fiscal ledger/adapter, benchmark guards, all standalone tests, browser smoke and E2E all passed.
- Added `data/government/transaction-document-registry.json` and its JSON Schema, plus `js/government_transaction_document_registry.js`. The canonical registry contains **0 documents** and remains `staging_blocked`; this is intentional because no original transaction artifacts were available for verification.
- A verified document requires event ID/type, source record ID, document type/date, original-artifact locator, SHA-256, verifier, verification timestamp and verification method. Calendar dates/timestamps, duplicate document IDs, mismatched event/source/type and missing provenance are rejected.
- `owner_approval_resolver.js` now validates the registry before accepting transaction evidence. `index.html` loads the validator before the resolver. CI explicitly runs the new registry suite.
- First CI attempts exposed malformed test-source line breaks and incomplete fixtures. They were corrected without weakening resolver or registry requirements. The final exact-SHA run passed.
- No PO, invoice, BAST/GRN, payment proof, PIB, customs assessment or treasury opening statement was invented or entered. No production transaction is runtime-eligible; fiscal adapter remains read-only. No owner decision, game price, recipe, physical conversion, tax rate or TODO percentage was promoted.
- **Next:** controlled evidence intake from original artifacts; map existing national procurement/import trace IDs to PO/invoice/receipt/payment/customs documents; model partial receipts/payments, amount/currency matching, reversals and idempotency; only then revisit fiscal adapter activation gates.


## 2026-12-25 — documentation checkpoint for transaction evidence registry

- Documentation commit `13176d8ad9f5b56db46e6f85f166f58ea4c8cb8b` (parent `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`) records the transaction-document registry foundation, the 0-document staging block and exact CI result.
- Added 11 individual commit reports for the implementation/fix sequence and report `commit-reports/2026-12-25-13176d8ad9f5.md`.
- Code/test SHA remains `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`, verified by Actions run `51754209930`. Documentation descendants are not separately CI-verified.



## 2026-12-25 — government transaction trace evidence-reference integration

- **Code/test SHA:** `fda52b250b0112a9b827cbd4850bb91c7a94afd9`.
- **GitHub Actions:** run `51755004264` passed on that exact SHA. Node regression, Library staging, transaction-document registry, owner approval resolver, inflation, fiscal ledger/adapter, benchmark guards, all standalone tests, browser smoke and E2E passed.
- Existing compact government transaction tuples now append optional `sourceRecordId`, `claimId`, `transactionDocumentIds`, `approvalStatus` and `decisionId`. Old 13-field tuples still expand with null/empty/legacy defaults; no forced migration or invented lineage.
- New event writes reject blank identifiers and duplicate document references. Current gameplay-generated procurement/import events still contain no source or document references; their source remains explicitly unverified.
- Fiscal adapter reports missing procurement/import document references separately from structural trace integrity. Present references are counted but explicitly remain `references_present_not_verified`; adapter remains read-only.
- Regression covers old tuple compatibility, new metadata round-trip, document-reference counts, and no change to treasury/stock/price formulas. No actual supplier or customs documents were added.
- No TODO percentage, owner decision, fiscal posting, runtime policy, price, reserve value, unit conversion or game behavior formula changed.
- Next: implement controlled evidence intake and reconcile source/PO/invoice/receipt/payment/customs line items to event quantities and currency; preserve partial receipt/payment and reversals; then design a non-posting fiscal reconciliation preview. Do not activate adapter.



## 2026-12-25 — documentation report closure for trace evidence linkage

- Documentation commit `405772e35b2dbd56608bc759b59b5983f6ccc9b3` records the compact government trace evidence-reference changes and exact-SHA CI result.
- Added individual reports for the transaction-registry documentation checkpoint and the compact trace integration/fix commits.
- Code/test SHA remains `fda52b250b0112a9b827cbd4850bb91c7a94afd9`, verified by Actions run `51755004264`. This documentation-only descendant is not separately CI-verified.
