# Agrotycoon Agent Supervision Policy

## Role

This repository is developed before gameplay by specialist agents and the owning
human agent. Agents may implement, test, and commit work only on their assigned
feature branch. The commit watchdog is advisory; it must not rewrite or merge
the repository.

## Product objective

Build one coherent game with these qualities:

1. A polished FarmVille-like production and village experience.
2. A Sim Companies-like economic chain, logistics, market, and company management
   system.
3. A strict government and fiscal system based only on verified rules or clearly
   labeled game scenarios.
4. Business education comparable to a university-level curriculum:
   accounting, cash flow, P&L, balance sheet, inventory, COGS, unit economics,
   payroll, credit, procurement, operations, logistics, and fiscal policy.
5. Tutorials and an offline player assistant that explain calculations, evidence,
   assumptions, and alternative decisions.

Do not merge a feature branch only because it contains code or documentation.
The runtime, evidence, tests, UI, save migration, and acceptance criteria must
agree.

## Mandatory design gates

- Separate facts, derived/calibrated values, game assumptions, and live data.
- Never present synthetic values as historical observations.
- Never present a stale or simulated price as live.
- Preserve source, period, geography, commodity, market stage, unit, retrieval
  metadata, quality, and approval state.
- Keep missing values missing. Do not silently replace null with zero.
- Keep private household finances separate from company entities.
- Preserve balanced journals, inventory quantities, FIFO lots, cost basis,
  idempotency, reversals, and save compatibility.
- Keep the player assistant offline: no required private API or account.

## UI quality gates

No UI commit is acceptable merely because it "works." Before completion:

- Use one navigation model and one visual system across pages.
- Build mobile-first, keyboard-accessible, and responsive layouts.
- State loading, empty, error, success, and stale-data states explicitly.
- Use clear Indonesian terminology and consistent units/currency.
- Do not invent labels or values to fill an incomplete UI.
- Separate authoritative facts, model output, assumption, and unknown state.
- Add browser smoke coverage for the user journey affected by the change.
- Run desktop and mobile visual checks before claiming UI readiness.
- If assets are missing, retain a visible fallback and report the blocker.

## Commit report contract

Every commit report must include:

- SHA and base branch.
- Files and implementation scope.
- Evidence and source changes.
- Tests and exact-SHA CI status actually run.
- Browser/UI checks, if applicable.
- Regressions or unresolved blockers.
- Remaining acceptance criteria.
- Explicit non-change list.

Never claim a test passes unless it was executed on that exact source/test SHA.

## Merge discipline

Advisory-only by default:

- Blocker findings are reported to the owner.
- The workflow must not merge, rewrite, or auto-fix.
- The owner decides whether to merge or continue development.
- All source/test changes require exact-SHA regression verification.
