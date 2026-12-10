# Agrotycoon Documentation Hub

## Mandatory entry sequence
1. [Current status](01-governance/STATUS.md)
2. [Agent handoff](01-governance/AGENT_HANDOFF.md)
3. [Owner decisions](01-governance/DECISIONS.md)
4. Read the relevant domain folder README before editing.

## Folder map and translation destinations
| Folder | Contents | Destination |
|---|---|---|
| [01-governance](01-governance/README.md) | STATUS, handoff, decisions, owner benchmark, commit reports | Agent control, approvals, traceability |
| [02-research/commodities](02-research/commodities/README.md) | 60-commodity research, evidence audits/registers, Tier research | Evidence for commodity chains, costs, yields, price bounds and regional drivers |
| [02-research/official-statistics](02-research/official-statistics/README.md) | BPS/Kementan statistics, extraction and historical contracts | Calibrate regional production, supply and producer-price evidence |
| [02-research/market-intelligence](02-research/market-intelligence/README.md) | Competitor research and data-maturation gates | Design patterns and validation requirements, not raw game prices |
| [03-economic-translation](03-economic-translation/README.md) | Research-to-game protocol and crosswalks | Approved game parameters and existing engine mappings |
| [04-economic-models](04-economic-models/README.md) | National/regional market, unit economics and simulation contracts | Existing economy/runtime modules |
| [05-game-design](05-game-design/README.md) | Core design and production-tier contracts | Gameplay/system implementation after data gates pass |
| [06-engineering-records](06-engineering-records/README.md) | Historical implementation ledgers | Engineering continuity; verify current code/tests |

## Non-negotiable separation
Research evidence ≠ translated game parameters ≠ live runtime state. Research documents are permanent evidence sources. Do not delete, overwrite with balancing values, or treat them as direct game prices. Translation must preserve source, period, geography, product form, unit, denominator, formula, approval and target engine field.

## Change control
Keep source documents and historical evidence. Do not merge/delete overlapping documents without purpose and cross-reference audit plus owner approval. Missing evidence stays missing. Never turn NULL into zero, proxy, estimate, interpolation or synthetic production value without approval.

Every work commit requires a Markdown report in 01-governance/commit-reports. If the SHA is unavailable before report creation, the immediately following commit records the preceding commit. STATUS points to the latest report. Monthly handoff does not replace per-commit reports.
