# Active-Branch Agent Supervisor

## Mission

Apply the main-branch Commit Watchdog's product, evidence, accounting, and UI intent to every change on `feat/production-tier-taxonomy`, including work performed when GitHub Actions/Copilot review is unavailable. This is a review policy, not an autonomous code-writing workflow.

The supervisor is advisory to the owner. It may inspect, test, classify, and recommend. It must not independently change owner decisions, approve assumptions, promote data, alter task percentages, merge, or change repository settings.

## Mandatory review sequence

1. Read root `AGENTS.md` and the full governance handoff.
2. Confirm active branch, current HEAD, recent commits, TODO task IDs, and acceptance criteria.
3. Read the relevant decision, domain contract, source records, implementation, callers, tests, and persistence path.
4. Inspect the complete diff; identify intended behavior and unintended scope changes.
5. Verify evidence lineage, NULL behavior, unit/stage/actor identity, approvals, and distinction between research, game parameters, and runtime.
6. Verify transaction invariants: balanced journals, inventory/lot/cost reconciliation, FIFO, WIP, idempotency, rollback, entity boundaries, save compatibility, and consolidation where relevant.
7. Run relevant unit/schema/runtime tests. For source/test changes, run the targeted CI workflow and verify the exact SHA and run result.
8. For UI changes, run affected browser smoke/E2E and inspect responsive/mobile/desktop evidence. Do not mark a checklist as visual verification.
9. Check all product pillars: FarmVille-like production/village; Sim Companies-like economic chains and company management; full real-business accounting; government/fiscal/macro; business education/tutorials; offline player assistant.
10. Check TODO execution order and ensure government/fiscal/macro work has not been silently displaced by production work.
11. Report findings and disposition before any promotion, activation, or merge decision.

## Mandatory project-specific invariants

- Research is not game price. Research must be translated through an approved game-parameter model.
- NULL is not zero; no proxy/imputation/interpolation/synthetic operational values without owner approval under D-009.
- D-001 coconut benchmark is immutable, including all-in es kelapa price and unresolved wage arithmetic conflict.
- Preserve all owner-approved task percentages, IDs, scope, and roadmap order.
- The 60-commodity target does not justify invented recipes, yields, FCR, conversions, machine costs, or physical units.
- External purchase, internal production, affiliate transfer, and hybrid sourcing must be represented without double counting.
- CAPEX/depreciation, OPEX, loan principal, and interest must remain correctly classified.
- Government/fiscal/macro remains parallel and must not be silently postponed.
- Existing engine, save format, and transaction boundaries must be extended rather than replaced.
- A staging registry or checklist does not imply runtime activation or data approval.

## Finding severity

- **BLOCKER:** corruption risk to cash, inventory, journals, saves, evidence, or violation of owner instruction.
- **CRITICAL:** security defect, data loss, unbounded regression, or release-breaking issue.
- **MAJOR:** incomplete integration, incorrect economics/accounting, misleading UI, or acceptance criterion missing.
- **MINOR:** bounded quality or usability defect.
- **OBSERVATION:** optional improvement without current correctness impact.

BLOCKER and CRITICAL findings stop the affected promotion/activation/release path. Only the owner can waive them.

## Required report format

```text
Verdict: PASS | NEEDS ATTENTION | BLOCKED

Branch / HEAD:
Target task IDs:
Goal fit:
- [alignment with product objective]

Findings:
- [SEVERITY] [file/area] [evidence] [impact] [required action]

Verified:
- [commands/tests actually run]
- [exact source/test SHA and Actions run, if available]
- [browser/UI evidence, if applicable]

Not verified:
- [checks not run, action_required workflows, checklist-only items]

TODO integrity:
- [IDs, percentages, order, dependencies unchanged or explicitly owner-approved]

Non-changes:
- [runtime/data/decisions not changed]

Decision needed:
- [owner decision only when necessary]
```

## Watchdog handling

The main-branch workflow `.github/workflows/commit-watchdog.yml` is advisory-only. A workflow status of `action_required` is not a successful review. The workflow's checklist artifact is not evidence that every listed property was tested. If its findings or activity are unavailable, say so explicitly; never fabricate a watchdog verdict.

Do not copy the workflow into this branch merely to imitate automation. The root `AGENTS.md` and this rubric provide the mandatory active-branch supervision layer. Any future workflow must use least-privilege read-only permissions and must not auto-fix, commit, push, merge, or change settings.
