---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: 0e5f22858ad09a35c0dac2a65f69061720e91e7d
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-0e5f228.md
---

# STATUS — mandatory entry point

Start: STATUS → AGENT_HANDOFF → DECISIONS → relevant folder README → domain document. Master index: ../README.md.

## Repository state
- Branch: `feat/production-tier-taxonomy`; HEAD before this bookkeeping commit: `0e5f22858ad09a35c0dac2a65f69061720e91e7d`.
- Added 60-row raw research matrix; all 60 rows indexed, but most Tier 1–4 economic evidence remains partial or pending.
- Added real-company accounting research contract using IAI, Japfa audited 2025, CPIN 2025 and BPS poultry company benchmarks.
- Reports: [matrix](commit-reports/2026-12-10-27c6536.md), [accounting](commit-reports/2026-12-10-0e5f228.md).
- Last verified CI: run 48553416917 passed on `eb79a7bbf7d8e8c602e41097f8b11149522fb75b` only; not these later commits.
- Docs-only changes; no runtime data/code or tests changed.

## Translation map
- `02-research/commodities/` → `03-economic-translation/` for evidence-backed process nodes, HPP, comparable observed ranges and regional drivers.
- `02-research/official-statistics/` → `03-economic-translation/` for production, supply and producer-price evidence.
- `03-economic-translation/` → approved parameters in existing engine modules.
- `04-economic-models/` → existing accounting, unit economics and national/regional simulation modules.

## Binding gates
Research ≠ game parameters ≠ runtime. Preserve all raw evidence. NULL means missing, not zero. No unapproved proxy, imputation, interpolation, estimate or synthetic production value. Coconut owner benchmark is immutable. No claim of 60/60 economic completeness or runtime integration without proof.

## Active queue
1. Extract all remaining row-level prices, yields, costs, losses, capacity and fixed costs across the 60 owner commodities.
2. Complete Tier 1–4 process-node economics and comparable observed min/max before proposing game bounds.
3. Expand audited company financial extraction across agriculture, fishery, plantations, mining, energy and manufacturing.
4. Audit existing accounting, inventory, unit-economics and crosswalk runtime paths; integrate only through existing modules.
5. Add regression tests and verify CI on exact resulting commit.

## Reporting
Every work commit needs exact SHA/parent, scope, changed files, sources, translation destination, test/CI result, gaps and next task. If SHA is known only after commit creation, next commit reports it.
