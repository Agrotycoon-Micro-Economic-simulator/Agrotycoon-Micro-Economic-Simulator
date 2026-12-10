---
doc: STATUS
branch: feat/production-tier-taxonomy
head_before_this_status_commit: d05edd811fbe684601b53bffa946b695d2160582
updated_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success
latest_commit_report: docs/01-governance/commit-reports/2026-12-10-d05edd8.md
---

# STATUS — mandatory entry point for every new chat/agent

Start sequence: this file → AGENT_HANDOFF.md → DECISIONS.md → relevant folder README → domain document. Master index: ../README.md.

## Repository state
- Branch: feat/production-tier-taxonomy. Fetch branch/HEAD before every write.
- HEAD before the current report/status follow-up: d05edd811fbe684601b53bffa946b695d2160582. The follow-up commit records the exact SHA of the documentation reorganization commit.
- Last verified CI: run 48553416917, SUCCESS on eb79a7bbf7d8e8c602e41097f8b11149522fb75b only. This does not certify later commits.
- Latest completed work commit report: [2026-12-10 documentation reorganization](commit-reports/2026-12-10-d05edd8.md).
- Scope: documentation organization and agent-workflow controls only; no runtime code/data/test changes.

## Active phase
Organize evidence and establish a traceable research → game translation → runtime workflow. Research documents are permanent evidence sources, not direct game-price tables.

## Folder map and translation destinations
- 01-governance/: STATUS, handoff, decisions, immutable owner benchmark, monthly handoff and per-commit reports. Output: work control and traceability.
- 02-research/commodities/: 60-commodity evidence audit/register, research program, Tier 1 research and chain standard. Translate into proposed commodity inputs/outputs, HPP evidence, price bounds and regional drivers via 03-economic-translation/.
- 02-research/official-statistics/: BPS/Kementan extraction, production/price evidence and historical data contract. Translate into validated regional supply, production and producer-stage price/cost evidence via 03-economic-translation/.
- 02-research/market-intelligence/: competitor patterns and data-maturation gates. Translate into design requirements and validation gates, not raw market prices.
- 03-economic-translation/: research-to-game protocol and inventory/runtime crosswalk. Output: approved game parameters mapped to existing engine fields.
- 04-economic-models/: national/regional market, national economy plan, unit economics and world simulation contracts. Output: implementation targets in existing economy/runtime modules.
- 05-game-design/: core design and production-tier contract. Output: system/gameplay specifications after economy gates pass.
- 06-engineering-records/: historical implementation ledger. Verify code/tests at current HEAD.

## Owner constraints and gates
- Research evidence ≠ translated game parameters ≠ runtime state.
- Never delete research, raw evidence or historical checkpoints as cleanup.
- NULL means missing evidence. No operational NULL, zero substitution, proxy, estimate, interpolation or synthetic production value without owner approval.
- Derived values require traceable valid inputs, units, denominator and formula; extra assumptions require approval.
- Owner es-kelapa benchmark is immutable; see ES_KELAPA_OWNER_BENCHMARK.md.
- NPC decisions are design requirements, not proof of implementation.
- Do not claim 60/60 evidence-complete or runtime-integrated without per-commodity proof.

## Current task queue
1. Finish stale internal-link audit for moved documents; repair links without changing research content.
2. Audit document purpose/overlap. Keep distinct audit/register/program/ledger roles. Ask owner before deletion or merging source documents.
3. Continue evidence maturation and translation only after inspecting source evidence and current runtime modules.
4. For implementation: inspect existing engine/API/tests, implement in existing architecture, run relevant tests and report exact results.

## Mandatory per-commit reports
Every work commit gets one report in 01-governance/commit-reports with exact SHA/parent, date, objective/scope, changed files, sources, translation/runtime destination, test commands/results, CI run/commit/result or NOT RUN, gaps/approvals and next task. If SHA is unavailable before report creation, the immediately following commit records the preceding commit. Monthly handoff is supplementary. Never infer test/CI success.
