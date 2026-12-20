---
doc: STATUS
branch: feat/production-tier-taxonomy
baseline_head: af4832c952345fba832e66948f581ab69303fcdd
updated_at: 2026-12-20
last_ci_verified_commit: e01b11e60202f186210fd62e858a3219f01fd297
last_ci_run_id: 49816915071
last_ci_result: success_on_exact_sha_e01b11e; adapter_v1_3_source_test_changes_pending
latest_commit_report: docs/01-governance/commit-reports/2026-12-20-cb482e8.md
---

# STATUS — current work snapshot

**Mandatory reading order:** first read `AGENT_HANDOFF.md` in full; then this STATUS; then `DECISIONS.md`; then `TODO.md`; then relevant domain README/contracts/evidence. Verify live branch HEAD before every write.

latest_ci_attempt_commit: 04f439b5ae791df440403d8d1386ec80a271d7ff
latest_ci_attempt_run_id: not_available
latest_ci_attempt_result: pending_no_workflow_run_returned_for_adapter_v1_3

## Repository state
- Active branch: `feat/production-tier-taxonomy`.
- Latest inspected commit before current fiscal-refund change: `88674c7165f7aeb9144725e1bf769afb23f8eb6c`; this commit is documentation-only and its parent is `9c3c61d8dc74dbf8b5835f0bfa23ba978d38434a`.
- Live HEAD before this update: `d00aa783c2272ea74a1e4a0341453af89461b042`; all 20 source/documentation commits in the work batch have individual reports; this report commit is recorded in the next handoff commit.
- Audit coverage: 2,324 commits in this branch history, from initial commit `ec8fff03d2c653044b4fa136880ab5f52dca2926` (2026-10-15) through audit checkpoint `2026-12-10`; subsequent commits are recorded in per-commit reports. History was fetched in 24 pages (23 × 100 + 24).
- The task register was reconstructed from commit history, current handoff/status/decisions, domain contracts, source registers, runtime module/test inventory. Task percentages are a documented baseline estimate; exact-HEAD tests have not been run during this audit.
- Canonical task register: `docs/01-governance/TODO.md`. It includes AT-001–AT-026 reconstructed from repository history and AT-027–AT-038 planned engine/data-translation work. AT-001 is reopened at 65% after correcting `data game.docx` to 223 pages; AT-027 is 30% after crosswalk v2 and 34 staged blueprint records; AT-029 is 30% after the CPI/PPI measurement engine, provenance gate and contract; AT-031 is 32% after the standalone double-entry government fiscal ledger, versioned JSON serialization/restore, read-only adapter v1.2, 12 adapter tests, and a compact operational trace for procurement/release/import; fiscal posting remains disabled; AT-035 is 30% after schema, validator, regression assertion and the 34-record staging set. TODO is both historical register and forward roadmap.
- Handoff remains first-read instruction. It is not a substitute for domain documents.
- DOCX-to-engine mapping: `docs/03-economic-translation/DOCX_TO_ENGINE_CROSSWALK.md` v2; maps selected ranges of the 223-page data-game blueprint, but is not a full 223-page audit or runtime approval.
- Library source audit correction: `data game.docx` is 223 pages, not 17. The previous 100% audit claim was invalid; AT-001 has been reopened at 65%. `harga komoditi.docx` is 45 pages; `data peternakan dan pertanian.docx` is 17 pages and has its separate 20-group page audit.
- Selected source staging: `data/library_staging/data_game_blueprint_records.json` contains 34 records from inspected data-game pages. All are `pending` and `research_only`; no values were promoted to runtime. One game-time conversion conflict is retained.
- Inflation measurement: `js/inflation_engine.js` calculates Laspeyres CPI headline/core and PPI input indices plus exact-period MoM/YoY; contract: `docs/04-economic-models/INFLATION_INDEX_ENGINE_CONTRACT.md`. Every basket row requires source/observation IDs and explicit approval state. It has no default basket, no imputation and no market-price mutation. No approved basket or market adapter exists yet.
- Fiscal reconciliation adapter v1.3: `js/government_fiscal_adapter.js` is loaded after `js/national_economy.js`; it classifies legacy reserves as unverified demand-index units, summarizes the compact operational trace, and detects invalid/duplicate event records. Cash comparison requires explicit matching currency codes. The adapter is read-only and never posts or mutates. The current branch contains 15 adapter regression tests; the last verified workflow on `e01b11e` ran the earlier 12-test adapter suite. Earlier adapter v1.2 baseline SHA `42053bf8cddaf85b18e96be8d2915c09a00f780c` passed run `49808952577`, including browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery. This run does not verify adapter v1.3. Remaining blockers: opening treasury source/approval, verified currency/minor unit, reserve physical unit/lot cost basis, supplier invoice/import declaration and approved policy lineage, and fiscal release/distribution postings.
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
- Last successful full targeted workflow: run `49816915071` on exact source/test/workflow SHA `e01b11e60202f186210fd62e858a3219f01fd297`; conclusion `success`. This verifies the tax-refund lineage and contra-account sign correction, not the subsequent adapter v1.3 changes.
- All 18 reported workflow steps succeeded, including market/NPC/accounting, Library staging, inflation, government fiscal engine, 12-test adapter suite, four source/benchmark guards, standalone regressions, Playwright installation, browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery.
- The fiscal suite includes 15 tests after the JSON serialize/restore regression was added. The read-only fiscal adapter suite had 12 regression tests at the last verified SHA; the current branch has 15 after adding reserve quantity roll-forward, missing-closing-quantity, and stock-movement-integrity cases. These three additions are not yet CI-verified. The national economy suite adds four transaction-trace tests; compact tuple persistence resolved the localStorage quota failure observed on SHA `5a2eac2`.
- Earlier full successful runs: `48602905683` on `a532e657841f1d3718fc91be79abe1734f897c42` and `48603000189` on `8a048ac74433aa44186f6cf18165af8fb90ebd88`.
- The current branch HEAD after `42053bf8cddaf85b18e96be8d2915c09a00f780c` contains documentation-only descendants; the workflow path filter excludes docs-only commits. Government transaction tracing, compact persistence, adapter v1.2, all 12 adapter tests and national economy regressions are green at the exact tested SHA; later documentation-only descendants are not separately run.
- Exact-source test evidence must remain tied to its SHA. Never transfer a pass to a later code/test change without a new run. See AT-010.

## Active priority
1. AT-030/AT-031: use compact government operational trace and adapter v1.3 quantity residuals as diagnostics only; resolve opening cash approval, currency precision, supplier/import source lineage, physical reserve units and lot cost basis, and fiscal release/distribution postings before enabling a single fiscal source of truth. Adapter v1.3 has 15 tests in the branch; exact-SHA CI is pending. Do not mark the legacy opening treasury as owner-approved.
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
