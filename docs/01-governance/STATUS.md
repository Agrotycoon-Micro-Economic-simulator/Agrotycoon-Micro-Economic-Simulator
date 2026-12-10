---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: 69126f8a28cb1e7133c1b4a052338044e521e86d
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success_on_historical_commit_only
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-69126f8.md
---

# STATUS — current work snapshot

**Mandatory reading order:** first read [AGENT_HANDOFF](AGENT_HANDOFF.md) in full; then this STATUS; then [DECISIONS](DECISIONS.md); then the relevant domain README and its linked contracts/evidence. Verify the live branch HEAD before every write.

## Repository state
- Branch: `feat/production-tier-taxonomy`.
- HEAD entering this status update: `3d8b555ec8f168de63603b15187737f1204a9137`.
- The first-read handoff is now explicitly `docs/01-governance/AGENT_HANDOFF.md`; `docs/README.md` points to it before STATUS.
- The handoff defines project complexity, owner constraints, evidence/data gates, intake/translating rules, NPC/population and streaming contracts, implementation order, new-session reading path, and per-commit reporting.
- STATUS and the monthly handoff log are synchronized with the governance change.
- A report was added for previously unreported checkpoint `d519b9a3077913c22c1b0d4324c996328316ff1c`.
- Earlier research assets remain: 60-owner-row raw research matrix, Library DOCX source audit, and real-company accounting research contract. These are research/documentation assets, not proof that 60 commodities or runtime are complete.
- Library DOCX audit: `harga komoditi.docx` and `data game.docx` were read for initial semantic/arithmetic checks; `data peternakan dan pertanian.docx` and full page-level structured extraction remain pending.
- Raw Library sources remain intact. No source data was deleted or promoted to runtime by this documentation checkpoint.

## CI and tests
- Last known CI success: run `48553416917` on commit `eb79a7bbf7d8e8c602e41097f8b11149522fb75b` only.
- That historical run does **not** validate commits after that SHA.
- No tests or CI were run for the documentation-only commits `d519b9a`, `3d8b555`, and `9270844`.
- Runtime code/data were not changed in those commits.

## Translation map
- `02-research/commodities/` → `03-economic-translation/` for process-node evidence, HPP, comparable observed ranges and regional drivers.
- `02-research/official-statistics/` → `03-economic-translation/` for production, supply and producer-price evidence.
- `03-economic-translation/` → approved parameters in existing engine modules.
- `04-economic-models/` → existing accounting, unit economics and national/regional simulation modules.

## Binding gates
Research ≠ game parameters ≠ runtime. Preserve all raw evidence. NULL means missing, not zero. No unapproved proxy, imputation, interpolation, estimate, fallback or synthetic production value. Coconut owner benchmark is immutable. No claim of 60/60 economic completeness or runtime integration without code/test proof.

## Active work queue
1. Complete page-by-page Library intake, including `data peternakan dan pertanian.docx`; retain raw values, source page, units, denominator, actor, process node and evidence class.
2. Extract official BPS/Kementan/Bapanas prices, yields, costs and production by row and province; maintain comparability by product form, grade, period, unit and market stage.
3. Complete Tier 1–4 process-node economics and conversion/mass-balance checks before proposing game bounds.
4. Audit accounting, inventory, unit-economics, market and crosswalk runtime paths; integrate only through existing modules after approval gates.
5. Add regression tests and verify CI on the exact resulting commit.
6. Continue repository-wide Markdown link audit; do not claim it complete until all relevant paths are checked.

## Reporting
Every commit must have its own report in `01-governance/commit-reports/` with full SHA, parent, scope, files, sources, translation target, actual tests, CI SHA/run, gaps and next task. If SHA is known only after creation, the immediately following commit reports it. Do not leave an unreported commit at session handoff.
