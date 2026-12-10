---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: 21e41b8ae0edbd2e8acbad9749aa938a3f0ecb71
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-21e41b8.md
---

# STATUS — mandatory entry point for every new chat/agent

Start: STATUS → AGENT_HANDOFF → DECISIONS → relevant folder README → domain document. Master index: ../README.md.

## Current repository state
- Branch: feat/production-tier-taxonomy; fetch HEAD before every write.
- HEAD before this status/report follow-up: 21e41b8ae0edbd2e8acbad9749aa938a3f0ecb71.
- Latest completed report: [21e41b8 documentation follow-up](commit-reports/2026-12-10-21e41b8.md), which records the preceding reorganization commit.
- CI run 48553416917 passed only on eb79a7bbf7d8e8c602e41097f8b11149522fb75b. No later commit is certified by that run.
- Documentation-only work; runtime code, production data and tests unchanged.

## Canonical folders and translation targets
- 01-governance/: agent workflow, owner decisions, immutable benchmark, monthly handoff, per-commit reports.
- 02-research/commodities/: commodity evidence → translate via 03-economic-translation into proposed commodity/production/HPP/price-bound parameters.
- 02-research/official-statistics/: BPS/Kementan evidence → translate via 03-economic-translation into regional supply/production/producer-price/cost evidence.
- 02-research/market-intelligence/: competitor patterns and maturity gates → design/validation requirements, not raw prices.
- 03-economic-translation/: evidence → traceable, owner-approved game parameters mapped to existing engine fields.
- 04-economic-models/: approved parameters → national/regional economy, unit economics and simulation runtime contracts.
- 05-game-design/: system design → gameplay implementation only after economy/data gates and owner authorization.
- 06-engineering-records/: historical implementation evidence only; verify current source/tests.

## Binding data rules
Research ≠ game parameters ≠ runtime state. Preserve all research and historical evidence. NULL is missing, not zero. No unapproved operational NULL, proxy, imputation, interpolation, assumption or synthetic production value. Coconut owner benchmark is immutable. Do not claim runtime integration or 60/60 completion without proof.

## Active queue
1. Repository-wide link/reference audit for all moved docs and repository references; repair without changing research substance.
2. Review document overlap by role and cross-references; retain distinct audit/register/program/ledger functions. Ask owner before destructive merge/deletion.
3. Continue economic data maturation and translation only after checking sources and existing runtime modules.

## Commit reporting
Every work commit must have a report under commit-reports with exact SHA/parent, scope, files, sources, translation target, tests/CI, gaps, approvals and next task. When SHA is only known after creation, the next commit reports it. STATUS must point to the latest completed report. Tests and CI must be labeled NOT RUN unless actually run.
