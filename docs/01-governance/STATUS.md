---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: 821fb782512ff9b17705953401324cf089504892
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success_on_historical_commit_only
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-983a751.md (older documentation commits pending reports)
---

# STATUS — current work snapshot

**Mandatory reading order:** first read [AGENT_HANDOFF](AGENT_HANDOFF.md) in full; then this STATUS; then [DECISIONS](DECISIONS.md); then [TODO](TODO.md); then the relevant domain README and linked contracts/evidence. Verify live branch HEAD before every write.

## Repository state
- Branch: `feat/production-tier-taxonomy`.
- Live HEAD entering this STATUS update: `821fb782512ff9b17705953401324cf089504892`.
- Central task register: `docs/01-governance/TODO.md`; task percentages and revision history are maintained there, not copied into commit reports.
- Reporting policy: concise commit delta reports; task details and evidence remain in TODO/domain documents.
- HEAD entering this STATUS update: `29914e8a822695596c9e101cffdb8d2b7e0f6a11`.
- Mandatory first-read handoff and README order are established.
- The 60-owner-row raw research matrix, existing crosswalk and real-company accounting contract remain research/contract assets; none proves 60/60 runtime readiness.
- Library DOCX audits:
  - `harga komoditi.docx` and `data game.docx`: initial semantic/arithmetic audit recorded in `LIBRARY_DOCX_SOURCE_AUDIT.md`.
  - `data peternakan dan pertanian.docx`: all 17 pages read and audited in `LIBRARY_DATA_PETERNAKAN_PERTANIAN_PAGE_AUDIT.md`; 20 commodity/product groups indexed with page-level evidence gaps and arithmetic/definition checks.
- The 17-page audit is an evidence-quality gate, not data import. All figures remain unverified secondary/scenario assumptions until primary source locator, period, geography, stage, unit, denominator and method are reconciled.
- Raw Library sources remain intact. No numbers from this audit were promoted to runtime. Coconut owner benchmark remains untouched.

## CI and tests
- Last known CI success: run `48553416917` on `eb79a7bbf7d8e8c602e41097f8b11149522fb75b` only.
- That historical run does **not** validate later commits.
- No tests or CI were run for documentation-only commits `d519b9a`, `3d8b555`, `9270844`, `69126f8`, `29914e8`, `1330d39`, `71c845a`, `63066b7`, `983a751`, and the subsequent report/documentation commits; historical CI remains non-applicable to these SHAs.
- Runtime code/data were unchanged by these documentation/research-audit commits.

## Translation map
- `02-research/commodities/` → `03-economic-translation/` for process-node evidence, HPP, comparable observed ranges and regional drivers.
- `02-research/official-statistics/` → `03-economic-translation/` for production, supply and producer-price evidence.
- `03-economic-translation/` → approved parameters in existing engine modules.
- `04-economic-models/` → existing accounting, unit economics and national/regional simulation modules.

## Binding gates
Research ≠ game parameters ≠ runtime. Preserve all raw evidence. NULL means missing, not zero. No unapproved proxy, imputation, interpolation, estimate, fallback or synthetic production value. Coconut owner benchmark is immutable. No claim of 60/60 economic completeness or runtime integration without code/test proof.

## Active work queue
See `docs/01-governance/TODO.md` for the authoritative task register, percentages, completion criteria, dependencies, and revision logs. Current priority sequence: AT-002 primary-source locators; AT-003 official evidence extraction; AT-004 evidence-to-game crosswalk; AT-005 runtime call-path audit; AT-006 Tier 1–4 unit economics; AT-007 national/regional market; AT-008 accounting; AT-009 link audit; AT-010 exact-SHA CI.

## Reporting
Every commit has a concise dedicated report in `01-governance/commit-reports/`. Reports record full SHA/parent, file scope, task progress delta, actual tests, exact-SHA CI state, blockers, and next task IDs. `TODO.md` is the single source for task details and revision logs. If SHA is known only after creation, the immediately following commit reports it. Do not leave an unreported commit at session handoff.
