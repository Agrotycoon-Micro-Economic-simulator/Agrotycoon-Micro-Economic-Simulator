# Agrotycoon Documentation Hub

## Mandatory entry sequence — do not skip
1. **[AGENT HANDOFF — mandatory first document](01-governance/AGENT_HANDOFF.md)**. Read the entire file before any research, code inspection, edits, or commits. It contains cross-session operating rules, project complexity, source/data gates, architecture contracts, commit-report requirements, and the domain-document reading routes.
2. [Current STATUS](01-governance/STATUS.md). Verify branch HEAD directly; STATUS is a snapshot and can lag.
3. [Owner DECISIONS](01-governance/DECISIONS.md). Treat only explicit active owner decisions as binding.
4. Read the relevant domain folder README, then every linked contract/evidence document needed for the task. Inspect current runtime code and tests before claiming implementation status.
5. Every commit must have its own report in `01-governance/commit-reports/`; no unreported commit may be left at session handoff.

## Folder map and translation destinations
| Folder | Contents | Destination |
|---|---|---|
| [01-governance](01-governance/README.md) | STATUS, handoff, decisions, owner benchmark, commit reports | Agent control, approvals, traceability |
| [02-research/commodities](02-research/commodities/README.md) | 60-commodity evidence, audit, register, master matrix and Library DOCX audit | Evidence for commodity chains, costs, yields, bounds and regional drivers |
| [02-research/official-statistics](02-research/official-statistics/README.md) | BPS/Kementan statistics and extractions | Regional production, supply and producer-price evidence |
| [02-research/market-intelligence](02-research/market-intelligence/README.md) | Competitor research and maturity gates | Design patterns, not raw game prices |
| [03-economic-translation](03-economic-translation/README.md) | Research-to-game protocol and crosswalks | Approved game parameters and existing engine mappings |
| [04-economic-models](04-economic-models/README.md) | National/regional market, unit economics, accounting and simulation contracts | Existing economy/runtime modules |
| [05-game-design](05-game-design/README.md) | Core design and production-tier contracts | Gameplay after data gates pass |
| [06-engineering-records](06-engineering-records/README.md) | Historical implementation ledgers | Engineering continuity; verify code/tests |

## Current data work
- [60-commodity raw research master matrix](02-research/commodities/60_COMMODITY_RAW_RESEARCH_MASTER_MATRIX.md): all 60 owner rows indexed; evidence coverage is incomplete.
- [Library DOCX source audit](02-research/commodities/LIBRARY_DOCX_SOURCE_AUDIT.md): source classification and arithmetic/semantic checks for Library materials.
- [Real-company accounting research and engine contract](04-economic-models/REAL_COMPANY_ACCOUNTING_RESEARCH_AND_ENGINE_CONTRACT.md): company benchmarks and accounting acceptance criteria.
- Research ≠ translated game parameters ≠ live runtime state. Raw research is permanent.

## Change control
Preserve source documents and historical evidence. Do not merge/delete overlapping documents without cross-reference audit and owner approval. Missing evidence stays missing. Never turn NULL into zero, proxy, estimate, interpolation or synthetic production value without approval.

Every work commit requires a report in 01-governance/commit-reports. If SHA is known only after creation, the immediately following commit records it. STATUS points to the latest report.