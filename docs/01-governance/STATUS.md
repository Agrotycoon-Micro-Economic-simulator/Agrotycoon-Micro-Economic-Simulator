---
doc: STATUS
branch: feat/production-tier-taxonomy
baseline_head: 700ab2214c90cb8e000689da4c2fec4b0e9b75b0
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success_on_historical_commit_only
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-104cba7.md
---

# STATUS — current work snapshot

**Mandatory reading order:** first read `AGENT_HANDOFF.md` in full; then this STATUS; then `DECISIONS.md`; then `TODO.md`; then relevant domain README/contracts/evidence. Verify live branch HEAD before every write.

## Repository state
- Active branch: `feat/production-tier-taxonomy`.
- Live HEAD before this update: `700ab2214c90cb8e000689da4c2fec4b0e9b75b0`.
- Audit coverage: 2,324 commits in this branch history, from initial commit `ec8fff03d2c653044b4fa136880ab5f52dca2926` (2026-10-15) through current HEAD (2026-12-10). History was fetched in 24 pages (23 × 100 + 24).
- The task register was reconstructed from commit history, current handoff/status/decisions, domain contracts, source registers, runtime module/test inventory. Task percentages are a documented baseline estimate; exact-HEAD tests have not been run during this audit.
- Canonical task register: `docs/01-governance/TODO.md`. It includes AT-001–AT-026 reconstructed from repository history and AT-027–AT-038 planned engine/data-translation work. AT-001 is reopened at 65% after correcting `data game.docx` to 223 pages; AT-027 is 30% after crosswalk v2 and 34 staged blueprint records; AT-029 is 25% after the first inflation measurement engine and its measurement contract; AT-031 is 20% after the standalone double-entry government fiscal ledger and contract; AT-035 is 30% after schema, validator, regression assertion and the 34-record staging set. TODO is both historical register and forward roadmap.
- Handoff remains first-read instruction. It is not a substitute for domain documents.
- DOCX-to-engine mapping: `docs/03-economic-translation/DOCX_TO_ENGINE_CROSSWALK.md` v2; maps selected ranges of the 223-page data-game blueprint, but is not a full 223-page audit or runtime approval.
- Library source audit correction: `data game.docx` is 223 pages, not 17. The previous 100% audit claim was invalid; AT-001 has been reopened at 65%. `harga komoditi.docx` is 45 pages; `data peternakan dan pertanian.docx` is 17 pages and has its separate 20-group page audit.
- Selected source staging: `data/library_staging/data_game_blueprint_records.json` contains 34 records from inspected data-game pages. All are `pending` and `research_only`; no values were promoted to runtime. One game-time conversion conflict is retained.
- Inflation measurement: `js/inflation_engine.js` calculates Laspeyres CPI headline/core and PPI input indices plus exact-period MoM/YoY; contract: `docs/04-economic-models/INFLATION_INDEX_ENGINE_CONTRACT.md`. Every basket row requires source/observation IDs and explicit approval state. It has no default basket, no imputation and no market-price mutation. No approved basket or market adapter exists yet.
- Fiscal ledger: `js/government_fiscal_engine.js` uses the shared `AccountingLedger` for tax assessment/collection, tariff/non-tax revenue, subsidy, procurement/import inventory, infrastructure, transfer, interest, debt and inventory loss. Contract: `docs/04-economic-models/GOVERNMENT_FISCAL_ENGINE_CONTRACT.md`. It is standalone and not integrated with `national_economy.js` treasury; no default tax rate or opening balance exists.
- Existing national price state: `js/national_economy.js` priceIndex is driven by inventory coverage/supply-demand and regional population weighting; it is not CPI. Government reserve/procurement/release/import logic exists, but a full fiscal revenue/tax/subsidy/deficit/debt ledger is not yet proven.
- Existing policy layer: `js/background_economy.js` applies default tax/subsidy/tariff/interest/logistics/reserve values as supply multipliers for NPC flows; it does not post corresponding fiscal cashflows or journals. These defaults are not evidence-backed approved fiscal rates.
- Staging gate: `data/library_staging/record.schema.json` + `js/library_staging_validator.js` + `tests/library-staging-validator.test.js`, wired into `.github/workflows/targeted-regression.yml`. It requires provenance/approval for promotion and rejects runtime nulls and unresolved arithmetic conflicts. Ten staging assertions and 12 inflation assertions passed only in scratch Node 22 harnesses using mirrored file contents; the 34 live staging records were separately parsed and checked against required fields/enums in the orchestration runtime with zero structural errors. These are not repository checkout test runs. GitHub Actions run `48601911301` for SHA `671f3c72e87dee01f9f83e1ca101dd74d29d2c4d` failed at inflation test 5; the library staging suite passed and fiscal suite was skipped. Root cause was a test fixture that did not mark each price row approved after item-level provenance was enforced; corrected in `a532e657`. A workflow metadata update in `8a048ac` returned no new run at last lookup. The local scratch suite now passes 13 inflation tests and 14 fiscal tests with a local AccountingLedger stub; neither substitutes for exact repository CI. Do not claim CI green.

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
- Last CI success known to this audit is run `48553416917` on historical commit `eb79a7bbf7d8e8c602e41097f8b11149522fb75b` only.
- This does not validate current HEAD or later code/data/documentation.
- Exact-HEAD test/CI status: **not verified**. Push-run lookup and combined status for the staging workflow commit `0af13a9d0718affe43d610f41096e184bad64e3e` returned no run/check. Ten staging assertions passed only in a scratch Node 22 harness with mirrored validator/test content and a schema contract fixture; this is not a repository checkout or CI pass. See AT-010.
- Previous historical green CI runs remain evidence only for their exact test SHAs; do not transfer their pass status to later commits.

## Active priority
1. AT-010: run relevant tests/CI on current exact HEAD and resolve first failure before changing progress claims.
2. AT-005: audit real runtime call paths for all economic data and systems.
3. AT-002/AT-003: continue primary source locator, extraction and reconciliation; preserve raw evidence and NULL.
4. AT-004/AT-006: finish approved research-to-game translation and Tier 1–4 economics, no synthetic inputs.
5. AT-001/AT-027/AT-035: complete all 223 pages of data game, all 45 pages of harga komoditi, and source verification for the 17-page agriculture/livestock audit; add source-row staging for every relevant table, full schema validation, importer/compiler and approval workflow. Current crosswalk/schema/validator and 34 selected records are partial only.
6. AT-029: create an approved regional CPI/PPI basket and price-observation adapter; integrate index history without overwriting the national economy's commodity coverage index. Measurement v1 and contract exist; basket/adapter/history/transmission remain open.
7. AT-030/AT-031: integrate the standalone fiscal ledger with the existing national treasury without double posting; add the real shared AccountingLedger test run, reserve release/sale/distribution events, tax-base calculators, approved tax/subsidy policy registry, budget/deficit/debt and regional transfers.
6. AT-028–AT-034 and AT-036/AT-038: build approved price, inflation, government, fiscal, monetary, trade, macro, labor and time engines in dependency order.
7. AT-037 and AT-023–AT-025 remain deferred until economic gates pass.
8. AT-007/AT-014–AT-022: close national/regional, NPC, government, market, logistics, accounting and persistence gates.
9. AT-009/AT-026: full Markdown link audit and governance consistency.

## Binding gates
Research ≠ game parameters ≠ runtime. Preserve raw evidence. NULL ≠ zero. D-009 requires owner approval before operational fallback/proxy/imputation/interpolation/estimate/synthetic values. Es-kelapa benchmark is immutable under D-001. `peta.html` and `js/map_engine.js` are out of active scope. Do not claim 60/60 complete economic models or runtime approval without code/test proof.

## Reporting
- TODO is the only progress register.
- Each commit report is concise: full SHA/parent, scope, task delta, tests, exact-SHA CI, blocker and next task IDs.
- If SHA is only known after commit creation, the next commit adds its report.
- Every revision to a completed task adds a permanent revision log in TODO.
