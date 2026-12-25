# Agrotycoon — Active-Branch Agent Policy

This file is mandatory for every AI/coding agent working in this repository, including agents that do not run the GitHub Copilot watchdog workflow.

## 1. Authority and scope

1. The latest explicit owner instruction and approved decisions are authoritative. This policy does not grant an agent permission to reinterpret, shorten, supersede, or silently change them.
2. Work only on the owner-designated active branch. Before every write, verify the branch ref and current HEAD; never write to `main`.
3. The current active work branch is `feat/production-tier-taxonomy`, subject to live verification.
4. Read `docs/01-governance/AGENT_HANDOFF.md` in full, then `docs/01-governance/STATUS.md`, `docs/01-governance/DECISIONS.md`, and `docs/01-governance/TODO.md`. **Also read `docs/01-governance/OWNER_RULES_RESEARCH_TO_GAME_TRANSLATION.md` in full in every chat/session before domain work.** Read the relevant domain contracts and evidence before implementation.
5. TODO is the sole progress register. Do not silently change task IDs, percentages, priority, scope, or acceptance criteria. Record proposed changes separately and obtain owner approval.
6. Do not replace existing engines with parallel engines. Inspect actual runtime call paths, APIs, persistence, tests, and save compatibility before modifying code.
7. No merge, force-push, reset, history rewrite, branch deletion, or repository-settings change without explicit owner approval.

## 2. Product objective — preserve the complete direction

Build one coherent product combining:
- FarmVille-like production, farming, village, and progression experience;
- Sim Companies-like multi-tier supply chains, procurement, logistics, market, and company management;
- real-business operations and full accounting;
- a coherent government, fiscal, monetary, trade, and macroeconomic simulation;
- business/economic education, tutorials, and an offline player assistant.

The current phase prioritizes economic data, evidence, sourcing, production, unit economics, accounting, market, government/fiscal systems, and engine integration. Do not divert into gameplay/UI expansion before the relevant economic gates are satisfied. UI/product contracts may be documented without prematurely implementing deferred gameplay.

## 3. Evidence and economic-data gates

1. Keep empirical observations, derived/calibrated values, game-design parameters, runtime state, and live data distinct.
2. Research is the evidence foundation; it is not copied directly into game prices. Translate research through explicit, reviewable game-parameter rules, regional drivers, floor/ceiling, approval, and tests.
3. NULL is not zero. Never fabricate or misrepresent empirical observations. Preserve missing source facts as NULL/blocked. The latest owner instruction explicitly authorizes evidence-derived, game-specific calibration parameters; these are not empirical observations and may be derived from multiple applicable sources when the method, inputs, uncertainty, bounds, and limitations are recorded. Do not invent an unsupported proxy or promote a game parameter as observed fact. Apply D-009 to operational fallback, missing empirical data, and unsupported synthetic values; read D-012 for the authorized calibration boundary.
4. Every promoted value must retain source, locator, period, geography, commodity/product form, market stage, actor, unit, denominator, derivation, evidence class, and approval lineage as applicable.
5. Owner business records, Library DOCX/calculations, videos, recipe demonstrations, menus, supplier data, field observations, academic case studies, media, market observations, and official statistics are all eligible source classes, not exclusive or automatically authoritative datasets. Use each only for claims it supports; triangulate independent sources and record disagreements. DOCX is one source among many, not the sole source or automatic runtime authority. Do not use BPS/macroeconomic observations as a substitute for downstream recipes, yields, portion sizes, retail prices, or full shop HPP.
6. The 60-commodity target is not permission to invent coverage. Report validated coverage and blockers by commodity and claim type.
7. Preserve D-001 exactly: kelapa obat direct sale Rp13,000/butir; es kelapa Rp5,000/gelas; 1 coconut yields 4 glasses; Rp5,000 is all-in; harvest wage Rp500/butir is a separate HPP component. Keep the 200 × Rp500 versus Rp50,000 discrepancy unresolved until owner clarification. Never recalibrate this benchmark from national data.
8. Preserve approved task percentages and all other owner decisions. No percentage or scope change without approval.

## 4. Business and production-system gates

All sourcing modes must be represented where applicable: external purchase, internal production, affiliate transfer, and hybrid sourcing. Internal production requires a traceable BOM/process, inputs, quantities, yields, labor, utilities, logistics, overhead, capacity, losses/byproducts, and complete unit economics. It must account for machines/assets, CAPEX, depreciation, maintenance, working capital, and financing. Keep CAPEX distinct from OPEX; loan principal is liability repayment, interest is expense. Affiliate transfers require entity identity and consolidated elimination to prevent double-counted revenue/cost. Never fabricate empirical recipe, FCR, substitution, conversion, asset price/life, or physical-unit facts; game calibration may use evidence-derived parameters with explicit provenance and separate classification.

Preserve inventory lot lineage, FIFO/cost basis, WIP, balanced double-entry journals, idempotency, rollback, save migration, and entity separation. A successful isolated test is not proof of end-to-end runtime integration.

Government/fiscal/macro work remains a parallel workstream. Do not silently defer it while working on production. Do not activate fiscal posting or invent opening balances, tax rates, physical reserve units, or source lineage without the required evidence and owner gates.

## 5. Required execution discipline

For every task:
1. State the target task IDs and acceptance criteria from TODO.
2. Verify live branch and HEAD; inspect recent commits and the exact files/callers/tests affected.
3. Read the governing contract and relevant decisions.
4. Make the smallest coherent change inside the approved scope.
5. Add/update regression tests for changed behavior and failure/rollback paths.
6. Run the relevant tests. Run the full targeted workflow for source/test changes.
7. Inspect exact-SHA Actions result. A pass applies only to the SHA actually tested; documentation-only descendants are not thereby CI-verified.
8. Update TODO, STATUS, handoff/monthly handoff, and a per-commit report as required. Record blockers and non-changes.
9. Report exact commit SHA, parent, files, tests, exact-SHA CI, and remaining acceptance criteria. Never claim unexecuted work.

If a prerequisite is missing, stop at a fail-closed boundary and document the blocker. Do not make a speculative implementation merely to show progress.

## 6. Supervisor / watchdog protocol

Use `.github/AGENT_SUPERVISOR.md` as the mandatory review rubric on every meaningful change, whether or not the external GitHub Copilot workflow is enabled. Review the diff as a senior game economist, accounting engineer, systems designer, and UI reviewer.

The external Commit Watchdog on `main` is advisory-only. It does not authorize edits, commits, pushes, merges, or policy overrides. Its workflow run must be checked for actual status; `action_required`, queued, skipped, or absent is not a successful review. A generated checklist is not proof that the listed UI/product properties were tested.

If watchdog findings conflict with owner decisions or repository contracts, preserve the owner decisions and report the conflict. Do not hide, silently dismiss, or automatically implement a finding. Record its severity, evidence, affected task IDs, and disposition.

## 7. UI quality gates

For UI changes, review mobile and desktop layouts, consistent navigation/components, keyboard access and visible focus, Indonesian labels, units/currency, loading/empty/error/stale/success states, accessible interaction, and browser smoke coverage for the affected journey. Visual readiness requires actual browser/screenshot evidence where available. A checklist alone is not visual verification.

## 8. Severity and stop conditions

- **Blocker:** risks money, stock, journals, save data, evidence integrity, or violates a binding owner decision.
- **Critical:** security, data loss, unbounded regression, or release-breaking defect.
- **Major:** incomplete integration, misleading game behavior, or missing required acceptance criterion.
- **Minor:** bounded defect with limited impact.
- **Observation:** improvement proposal without current correctness impact.

Blocker/Critical findings stop promotion/activation and must be reported to the owner. Agents must not self-authorize a waiver.
