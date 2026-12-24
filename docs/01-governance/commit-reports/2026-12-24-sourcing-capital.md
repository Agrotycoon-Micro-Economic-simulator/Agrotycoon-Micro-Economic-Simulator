# Commit report — business sourcing and capital investment options (2026-12-24)

## Commits
- Design contract: 918e01c7025b434f47cb76f14654cc127898f69e — added BUSINESS_SOURCING_MAKE_OR_BUY_AND_CAPITAL_CONTRACT.md.
- TODO: 07a02de4def407b16e93da2f62e0575d2d98731c — expanded AT-006 acceptance and added AT-039.
- AGENT_HANDOFF: 143fcfe109ab0427e292ef6f14fa6835f838b878.
- Monthly handoff: d13655a605f0cca2fa4166538df3fcea231569eb.
- STATUS: 5457fd8430b530add5d0e3332eb54328510e5017.

## Scope
- Added per-input/process sourcing choices: external purchase, own production, affiliate transfer and hybrid.
- Explicitly supports a Tier 4 operator buying all inputs externally and gradual/reversible vertical integration.
- Requires full own-production cost, opportunity cost, working capital, capacity/utilization, labor/payroll, utilities, loss, logistics, maintenance, machine capex, fixed-asset accounting, depreciation, debt principal/interest separation and shared-asset allocation.
- Uses existing unit economics and accounting primitives; no parallel engine.
- Internal affiliate transfer is inventory movement and segment reporting only; consolidated revenue/cost eliminates internal transfer pair.

## Progress and gates
- AT-006 remains 15%.
- AT-039 (sourcing, make-or-buy, vertical integration and capital asset lifecycle) added at 0%.
- No runtime code or numeric game parameters changed. No new price, machine cost, useful life, yield, FCR, maggot substitution rate, tax or financing default approved.
- D-001 coconut benchmark remains unchanged; D-009 remains active for all unknown operational values.

## Verification
- Documentation-only changes; no tests or CI run.
- Last known exact source/test CI remains run 50611334272 on SHA 1807447f555f83a49d01c39334f40b71d854d53e. It does not verify these documentation commits.
- Branch head and STATUS pointer must be rechecked after final report/pointer commits.

## Next implementation work
1. Trace existing procurement and recipe/BOM callers.
2. Trace inventory lot/WIP and affiliate transfer lifecycle.
3. Trace asset register, capex acquisition, commissioning, depreciation, maintenance, disposal and loan servicing.
4. Trace payroll, utility allocation and shared asset usage.
5. Implement compatible sourcing modes using existing unit economics/accounting APIs; add tests for comparable-unit make-or-buy, hybrid quantity reconciliation, asset journals, depreciation, cash-vs-profit, inventory reconciliation, idempotency, save/load and consolidated profit.
