---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: dfd8bfe48eab37d48e4e1703ef1ca8ebebd35928
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-dfd8bfe.md
---

# STATUS — mandatory entry point for every new chat/agent

Start sequence: STATUS → AGENT_HANDOFF → DECISIONS → relevant folder README → domain document. Master index: ../README.md.

## Current repository state
- Branch: feat/production-tier-taxonomy. Fetch HEAD before every write.
- HEAD before this status/report follow-up: dfd8bfe48eab37d48e4e1703ef1ca8ebebd35928.
- Latest completed report: [dfd8bfe documentation follow-up](commit-reports/2026-12-10-dfd8bfe.md).
- Last verified CI: run 48553416917 passed on eb79a7bbf7d8e8c602e41097f8b11149522fb75b only; it does not certify later commits.
- Documentation-only changes; no runtime code, production data or tests changed.

## Folder and translation map
- 01-governance/: agent control, decisions, owner benchmark, monthly handoff and commit reports.
- 02-research/commodities/: commodity evidence → 03-economic-translation for proposed production, HPP, price-bound and regional-driver parameters.
- 02-research/official-statistics/: BPS/Kementan evidence → 03-economic-translation for regional supply, production and producer-stage cost/price evidence.
- 02-research/market-intelligence/: competitor patterns and maturity gates → design/validation requirements, not raw game prices.
- 03-economic-translation/: traceable research → owner-approved game parameters mapped to existing engine fields.
- 04-economic-models/: approved parameters → national/regional economy, unit economics and simulation runtime contracts.
- 05-game-design/: system design → gameplay implementation after data/economy gates and owner authorization.
- 06-engineering-records/: historical engineering records; verify current code/tests.

## Binding data rules
Research ≠ game parameters ≠ runtime state. Preserve all research and historical evidence. NULL means missing, not zero. No unapproved operational NULL, proxy, imputation, interpolation, assumption or synthetic production value. Coconut owner benchmark is immutable. Never claim runtime integration or 60/60 completion without proof.

## Active queue
1. Repository-wide link/reference audit for all moved docs and repository-level references; repair without changing research substance.
2. Review document overlap by role and cross-reference. Retain distinct audit/register/program/ledger functions; ask owner before destructive merge/deletion.
3. Continue data maturation and translation only after checking source evidence and existing runtime modules.

## Commit reporting
Every work commit requires a report in commit-reports: exact SHA/parent, objective/scope, changed files, sources, translation target, tests/CI, gaps, approvals and next task. If SHA is only known after creation, the immediately following commit records it. STATUS points to the latest completed report. Never infer test/CI success.
