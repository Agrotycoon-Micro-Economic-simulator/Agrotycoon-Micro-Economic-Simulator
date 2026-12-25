# Cross-engine decision and source approval resolver audit

Date: 25 December 2026  
Branch: `feat/production-tier-taxonomy`  
Audited HEAD: `f59e31ff3aa08522353edcf69d6e16fec811443f`  
Exact-SHA CI: run `51743319451` success.

## Canonical decision source

`docs/01-governance/DECISIONS.md` is the canonical human-readable owner register, D-001 through D-012. Its header explicitly says active status means the design rule remains active, not that implementation/runtime is complete. No machine-readable decision resolver was found in the tree. D-001–D-012 do not constitute blanket authorization for runtime tax, subsidy, procurement, price, reserve, debt, interest or inflation activation.

## Audited gaps

- Fiscal ledger requires a non-empty decisionId for owner-approved events but does not resolve the ID or scope; runtimeEligible follows approvalStatus.
- Fiscal ledger requires a non-empty sourceRecordId but does not resolve it to a canonical source/claim or actual transaction documents.
- Production recipe registry checks recipe/evidence/source/claim states but does not resolve the recipe decisionId against the owner register or verify parameter/process/actor/tier scope.
- Generic price translator returns runtimeEligible when ownerApproved, approvalId is non-empty and runtimeGate is `approved_parameter`; it does not resolve the reference.
- Inflation engine requires decisionId and approved basket/price flags but does not resolve the decision ID to the canonical owner register or verify its scope.
- Commodity crosswalk regional translation remains preview-only and does not apply runtime prices.

## Required design control

Use one resolver against the canonical decision source. It must validate ID, parameter/event family, commodity, actor/tier/region, unit/denominator, evidence lineage, effective period and supersession/revocation. Do not create a parallel decision authority. A machine-readable representation is allowed only if generated from and drift-checked against `DECISIONS.md`.

Likewise, sourceRecordId and claimId must resolve to the canonical evidence registry; fiscal events must additionally match actual invoice/PO/receipt/payment or equivalent transaction evidence. Research sources cannot prove that a transaction occurred.

## Governance impact

- Added runtime-approval boundary note to DECISIONS.md.
- Expanded government fiscal contract and TODO acceptance criteria.
- Updated STATUS, AGENT_HANDOFF and monthly handoff.
- No source/runtime code changed. No task percentages changed. No data or engine gate was promoted or weakened.
- Documentation-only change; no new CI run is expected from the configured source/test path filter. Latest source/test exact-SHA CI remains run 51743319451 on f59e31ff3aa08522353edcf69d6e16fec811443f.
