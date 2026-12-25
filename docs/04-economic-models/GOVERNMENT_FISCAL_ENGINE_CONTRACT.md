# Government Fiscal Ledger Contract

Status: **standalone double-entry ledger v1 implemented; integration with national treasury pending**
Owner task: AT-031
Implementation: `js/government_fiscal_engine.js`
Regression suite: `tests/government-fiscal-engine.test.js`

## 1. Purpose and ownership boundary

The fiscal ledger records government financial events using the shared `AccountingLedger`. It is a bookkeeping layer for public revenue, receivables, treasury cash, inventory assets, infrastructure, subsidies, transfers, interest and debt.

It does not replace the government procurement/reserve logic in `js/national_economy.js`, and it is not yet wired to that module's legacy treasury. The two balances must not be combined or displayed as one source of truth until an explicit migration/adapter is implemented and tested.

## 2. No invented fiscal parameters

The module defines no default:
- Tax, tariff, subsidy, interest or spending rates.
- Government opening treasury.
- Debt ceiling, deficit target or reserve target.
- Procurement volume, import share or public-sector wage.
- Regional tax distribution or intergovernmental transfer rate.

A tax calculation requires explicit `baseAmount`, `rate`, `policyId`, and approval status. An owner-approved policy requires a `decisionId`. The rate is not read from a DOCX, research table or `background_economy.js` default automatically.

## 3. Approval states

- `owner_approved`: requires a decision ID and may be marked runtime eligible.
- `experimental`: may be journaled for simulation/testing but always returns `runtimeEligible=false`.
- Pending/rejected policies cannot be posted.

The approval marker is retained in the event record. Every event also requires a stable event ID, period, date, policy ID and source record ID.

## 4. Double-entry event map

| Event | Debit | Credit | Accounting meaning |
|---|---|---|---|
| `opening_treasury` | Government cash | Opening government fund | Explicitly approved/experimental opening balance; never defaulted |
| `tax_assessed` | Tax receivable | Tax revenue | Accrual assessment, not cash receipt |
| `tax_collected` | Government cash | Tax receivable | Settles an existing assessment; cannot exceed outstanding receivable |
| `tariff_collected` | Government cash | Tariff revenue | Import tariff receipt |
| `non_tax_revenue` | Government cash | Non-tax revenue | Other public revenue |
| `tax_refunded` | Tax refund contra-revenue | Government cash | Cash refund; must reference an existing assessment and cannot exceed tax actually collected less prior refunds |
| `subsidy_paid` | Subsidy expense | Government cash | Transfer/subsidy outflow |
| `procurement_paid` | Food reserve inventory | Government cash | Procurement capitalizes stock; it is not immediately an expense |
| `import_paid` | Imported inventory | Government cash | Imported stock is recorded as an asset |
| `infrastructure_acquired` | Public infrastructure asset | Government cash | Capital expenditure asset acquisition |
| `infrastructure_expense_paid` | Infrastructure expense | Government cash | Operating/maintenance expenditure |
| `transfer_paid` | Government transfer expense | Government cash | Public transfer |
| `interest_accrued` | Interest expense | Interest payable | Accrual before payment |
| `interest_paid` | Interest expense | Government cash | Direct cash interest payment when not previously accrued |
| `interest_settled` | Interest payable | Government cash | Settlement of accrued interest |
| `debt_issued` | Government cash | Government debt | Borrowing increases cash and liability |
| `debt_principal_repaid` | Government debt | Government cash | Principal repayment; cannot exceed outstanding debt |
| `inventory_loss` | Reserve loss expense | Food reserve inventory | Loss/write-off; cannot exceed stock |

Procurement and imports increase inventory assets. A later reserve release, sale, distribution, spoilage, valuation loss and cost-of-goods recognition require separate event contracts; they are not silently treated as expenses here.

## 5. Invariants

- Currency amounts are positive safe integers in the ledger's configured currency.
- Every posted journal balances debit and credit.\n- Contra accounts retain a negative statement balance relative to their account type: contra-revenue reduces revenue, and contra-assets reduce assets. The `accountBalance()` accessor remains a positive magnitude API for contra accounts; statement rows from `trialBalance()` carry the signed presentation balance.
- Cash outflows cannot exceed treasury cash.
- Tax collection must reference an existing tax assessment and cannot exceed its outstanding balance.\n- Tax refunds must reference an existing assessment and cannot exceed cash tax collections already settled against that assessment, net of prior refunds. Assessment alone is not refund authority; refunds cannot exceed cash actually received.
- Debt principal repayment cannot exceed outstanding debt.
- Interest settlement cannot exceed accrued interest payable.
- Inventory loss cannot exceed government reserve stock.
- Event IDs are idempotent: same ID/same payload returns the prior event; same ID/different payload is rejected.
- `serialize()` emits versioned JSON state containing currency, posted events and closed periods; `GovernmentFiscalLedger.restore(state)` replays journals in order and reapplies period closures. Restore rejects unsupported schema versions or malformed event collections.
- Closed accounting periods reject new postings.
- Revenue is recognized at tax assessment; collection settles receivable and does not recognize revenue a second time.
- Tax, tariff and subsidy receipts/transfers are not automatically treated as money destruction. A coin sink is a separate monetary event and requires a distinct contract.

## 6. Existing engine integration gaps

- `js/national_economy.js` has a legacy treasury and procurement/import/reserve operations. Its purchase/import debits are not yet posted to this fiscal ledger.
- `js/background_economy.js` has experimental production tax, input subsidy, tariff and interest multipliers that affect NPC supply flow. Those multipliers do not currently generate tax receivables, cash receipts, subsidy payments, tariff receipts or credit journals.
- The fiscal adapter must map each existing government/NPC event to exactly one fiscal event ID and prevent duplicate cash debits. No second treasury may be introduced into gameplay.
- The adapter must reconcile reserve inventory quantities/value with `national_economy.js` stock before this ledger becomes the government accounting source of truth.

## 7. Acceptance tests

The current test suite covers:
- Explicit opening treasury and balanced balance sheet.
- Explicit tax base/rate/policy/approval and decision ID.
- Tax assessment vs tax collection without double-counting revenue.\n- Tax refund lineage, collected-cash ceiling, contra-revenue journal, and save/restore replay.
- Receivable bounds and source lineage.
- Experimental vs owner-approved runtime eligibility.
- Procurement/import inventory capitalization.
- Debt issuance/principal repayment and interest accrual/settlement.
- Cash, debt, payable and inventory bounds.
- Event idempotency and conflict rejection.
- Period closing and integer currency amounts.
- Save/restore round-trip for opening balance, tax receivable, partial collection, reserve asset, journals, and closed-period enforcement.

Remaining work:
1. Verify the standalone tests on exact branch SHA and CI; the current 15-test suite includes a JSON save/restore round-trip.
2. Add reserve-release sale/distribution events only after physical quantity and lot cost-basis contracts are verified.
3. Build the approved-policy registry and tax-base calculators by actor/transaction/profit/income.
4. Integrate fiscal event posting into the existing national government treasury without double posting.
5. Add consolidated government balance sheet, revenue/expenditure report, budget balance, deficit/debt and regional transfers.
6. Add stress tests for food shock, disaster, war, import surge, subsidy expansion, reserve intervention and fiscal insolvency.

## 8. Data-source boundary

The 223-page `data game.docx` contains draft tax, corruption, tender, coin-sink and reserve proposals with conflicting bases/rates. Those remain staging-only. The 34 selected records are pending/research-only; no rate is imported as a default. Owner decisions and explicit policy approval are required before a proposal can affect runtime.

## 9. Read-only national treasury reconciliation adapter

js/government_fiscal_adapter.js is loaded after js/national_economy.js in index.html. It exposes buildReconciliationReport(), inspectRuntime() and assertActivationReady().

The adapter is deliberately read-only:
- It reads the legacy treasury amount and province reserve fields; it never posts journals, debits cash, moves stock or alters save state.
- **The legacy reserve field is not a verified physical inventory quantity.** In national_economy.js it is initialized from monthlyDemand × 0.25 and is updated by procurement/release formulas using the same demand-index scale. Its physical unit, conversion to kg/ton/other units, and cost-lot provenance are not established. The adapter therefore labels it legacy_monthly_demand_index / unverified_game_index_unit, reports physicalQuantityVerified=false and costValuationEligible=false, and never sums across commodities into a total.
- Reserve index values must not be capitalized as inventory assets or treated as a physical lot balance until a versioned unit/stock contract and conversion lineage exist.
- The legacy treasury source and currency are not owner-approved/verified. Cash comparison is disabled unless both legacyCurrency and fiscalSnapshot.currency are explicitly supplied and equal. A currency mismatch or missing currency yields cashDelta=null.
- Opening cash remains owner_approval_required. The adapter does not create an opening ledger event.
- Activation remains blocked by opening treasury approval, currency/minor-unit policy, supplier invoice/import declaration and approved policy lineage, reserve physical unit/lot cost basis, and fiscal release/distribution postings. The operational transaction trace exists but is not source evidence or fiscal posting.

Regression coverage: tests/government-fiscal-adapter.test.js verifies index-only reserve classification, currency-safe cash comparison, duplicate province rejection, invalid-value rejection, runtime inspection, non-mutation and activation blockers. The adapter v1.3 summarizes the operational transaction trace, validates stock-movement direction/quantity/unit, and reports a read-only reserve quantity roll-forward; it remains diagnostic only and is not a fiscal source of truth.

## 10. Legacy government operational transaction trace

`js/national_economy.js` now records operational audit events in `nationalEconomy.government.transactionEvents` and exposes a defensive-copy reader through `AgroNationalEconomy.governmentTransactionSnapshot()`.

Event types:
- `procurement`: regional market inventory → government reserve; records province, commodity, quantity index, unit price, nominal cash amount and treasury before/after.
- `reserve_release`: government reserve → regional market inventory; records quantity index and zero cash movement.
- `import`: unverified external import source → regional market inventory; records actual quantity allocated by province, nominal cash amount and treasury before/after.

Measurement and accounting boundary:
- Quantity is `legacy_monthly_demand_index`; `quantityUnitStatus=unverified_game_index_unit`. It is not kg, tonne, or a verified physical stock unit.
- Cash amount is the nominal legacy treasury movement; `cashCurrency=null` and `cashUnit=legacy_treasury_unit_unverified` until owner approval and currency/minor-unit policy exist.
- Supplier invoice, import declaration, source record, approved policy and decision ID are not available in the legacy runtime. `sourceRecordId=null` and `sourceStatus` explain the missing provenance.
- Every record is marked `fiscalPostingStatus=not_posted_read_only_audit_event`. These events do not post to `GovernmentFiscalLedger`, do not create inventory asset values and do not alter existing cash/stock calculations.
- IDs are deterministic by operation/day/commodity/province. Repeated IDs with changed payloads are rejected; identical payloads return the prior event. `updateDay` day guard prevents normal daily replay from producing duplicate operations.
- The event trace is persisted inside the existing game state as compact positional tuples to limit localStorage growth; `governmentTransactionSnapshot()` and the national snapshot expand it into named fields and return defensive copies. This compact representation does not change the unverified unit/currency status or make events fiscal postings.

Regression coverage in `tests/national-economy.test.js` verifies procurement, reserve release, import allocations, explicit unverified units/currency, zero-cash stock transfers, treasury deltas, defensive snapshots and duplicate-free daily replay.

This is an operational trace only. It is not a fiscal ledger, verified inventory subledger, supplier registry, import customs record, or approved transaction source. Do not activate fiscal posting until the source documents, physical stock units, cost basis, currency policy and owner approvals are established.


## 11. Read-only reserve quantity roll-forward (adapter v1.3)

The adapter now exposes `reserveQuantityRollForward`, grouped by province and commodity. It compares the current reserve index with the procurement and release events present in the operational trace:

```
unattributed residual
  = closing reserve index
  - traced procurement index
  + traced reserve-release index
```

Interpretation and limits:

- Every quantity remains in `legacy_monthly_demand_index` / `unverified_game_index_unit`. This is not kg, tonnes, or another physical unit.
- The residual is **unattributed**, not a verified opening balance. It may contain initial seeded reserve, transactions from before trace coverage, or other legacy history not represented in the trace.
- Missing closing reserve snapshots remain unknown; they are never coerced to zero.
- Invalid/duplicate transaction traces or mismatched stock-movement direction, quantity, or unit block the roll-forward.
- A negative residual is surfaced as a trace/history-incomplete condition; it is not repaired or imputed.
- Results are per province and commodity. The adapter does not sum unlike commodity indices into a total.
- No procurement lot is assigned to a release. No FIFO, weighted-average, or other cost formula is inferred.
- No inventory asset, HPP, expense, sale, distribution, or fiscal journal is created. Fiscal activation remains blocked until physical units, source lineage, cost basis, currency policy, and owner approvals are verified.

The roll-forward is an audit diagnostic only. It does not mutate `national_economy.js`, alter reserve quantities, or change gameplay cash/stock formulas.

Regression coverage in `tests/government-fiscal-adapter.test.js` covers the unattributed residual calculation, missing closing quantity preservation, and blocking on an invalid stock-movement direction. Exact source/test SHA 1807447f555f83a49d01c39334f40b71d854d53e passed GitHub Actions run 50611334272 (18/18 workflow steps), including the adapter regression suite; this later run also verifies the storage missing-cost guard. Documentation-only descendants are not separately tested.


## 12. Nominal procurement/import amount integrity (adapter v1.3 follow-up)

The operational trace now has an additional arithmetic integrity check for `procurement` and `import` events:

```text
nominal cash amount = quantity index × recorded unitPrice
```

The adapter requires a positive finite `unitPrice` and checks that `cashAmount` matches the product within a small floating-point tolerance. Mismatches (including missing/invalid unit price) increment `nominalValueMismatchCount`, increment overall `invalidCount`, and block trace-dependent reserve quantity reconciliation. This complements the existing treasury-before/after delta and stock-movement direction/quantity/unit checks.

This check validates only internal arithmetic consistency. It does **not** validate the economic reasonableness or real-world provenance of `unitPrice`:

- Domestic procurement derives its nominal unit price from the legacy game market/base price multiplied by the province price index, with a floor of one legacy treasury unit.
- Import derives its nominal unit price from the legacy game market/base price multiplied by 1.15, with the same floor.
- The initial reserve is seeded from `monthlyDemand × 0.25`; it is not a documented supplier purchase.
- Reserve release moves stock from government reserve to regional market inventory without cash settlement or an assigned acquisition lot.
- Operational events retain `sourceRecordId=null`; the source status explicitly identifies missing supplier invoices or import declarations. Currency and minor-unit policy remain unverified.

Therefore the validated product is a **nominal legacy game amount**, not an invoice-backed acquisition cost, inventory asset value, FIFO/weighted-average cost, or HPP. No fiscal posting is enabled. Regression suite: 16 adapter tests; exact source/test SHA `e3fbe8b68aeb78a1a2235563898da9d2614469e3` passed workflow run `50610423456`. The immediately preceding source-only commit's run `50610411581` failed because the pre-existing fixtures did not yet include the newly checked unit price; the follow-up test commit corrected the fixtures and verified the final combined SHA.


## 13. Supplier procurement and import source-document lineage gate

The operational transaction trace is not a supplier subledger. It must not be promoted to invoice-backed inventory or fiscal posting while source documents and stock receipt evidence are absent.

### 13.1 Domestic government procurement

The consolidated Perpres 46/2025 text defines procurement as running from needs identification through handover. Article 28 recognizes multiple applicable contract forms: proof of purchase/payment, receipt, work order, agreement, and order evidence, with value/type bands. Articles 57–58 cover inspection and formal handover. Preserve the actual applicable document form; do not require a long-form agreement for every purchase.

A future domestic purchase record must link the government event and source IDs; procurement method and applicable contract/order; supplier identity; commodity/product form/grade; transaction unit, quantity and unit price; invoice/receipt/payment evidence with dates, currency and amounts; goods receipt/inspection and handover evidence; accepted/rejected/short quantities; and advance, retention, payment and settlement references. Payment is not proof of physical receipt. HPS, market quotes, public statistics and game prices are not executed supplier transactions.

### 13.2 Imports

DJBC's current FAQ for PMK 81/2026 identifies invoice, packing list and bill of lading/airway bill (or other transport document) as mandatory Dokumen Pelengkap Pabean for PIB submission. Lartas documents apply conditionally. Conditional/supporting evidence includes exemption/facility decisions, origin evidence (SKA/COO or DAB), purchase order/sales contract, payment evidence, freight/insurance, product-identification records and excise documents where applicable. The FAQ notes AEO/MITA and specified-goods timing exceptions.

A future import record must separately link importer/PPJK, exporter/supplier, shipment, invoice lines, packing list, BL/AWB, PIB registration/clearance, HS code, origin, exchange-rate basis, customs assessment, conditional permits/facilities, freight, insurance, port/handling, customs duties/taxes, domestic onward freight, physical receipt/inspection and payment settlement.

DJBC describes customs value for import-duty calculation as transaction value using CIF when the transaction-value requirements are met; alternative valuation methods apply hierarchically when transaction value cannot be used. Customs value is not the same field as commercial invoice total or accounting landed acquisition cost. Preserve them separately. Accounting treatment of recoverable taxes and cost allocation still requires an approved accounting policy and transaction evidence.

### 13.3 Matching controls

Domestic chain: contract/order → supplier billing/receipt → goods receipt/inspection/handover → payment/settlement.

Import chain: PO/sales contract → invoice → packing list → BL/AWB → PIB/customs assessment/clearance → freight/insurance/other cost evidence → physical receipt/inspection → payment/settlement.

Match document ID/date/issuer, counterparty, product form/grade, quantity/unit, currency, amount, date and delivery/receipt state. Missing mandatory documents, duplicate references, inconsistent line items or unsupported unit conversions leave the source unverified and block acquisition-cost posting. Preserve partial payments, advances, credit terms, partial shipments and short receipts as separate linked events.

### 13.4 Current runtime boundary

As of the 2026-12-20 audit, no supplier procurement/invoice/receiving register or PIB/import-document register was found in the audited repository data tree. In national_economy.js, expanded events assign sourceRecordId=null and compact event tuples omit a source-document reference. Current procurement/import prices are legacy nominal game formulas; the adapter's quantity × unitPrice = cashAmount check validates arithmetic only.

No actual supplier, invoice, PIB, FX rate, freight, customs charge or landed cost was supplied. Do not create placeholder source records, synthetic suppliers or guessed amounts. Do not value reserve inventory, assign HPP or enable fiscal posting until verified documents, physical units, cost provenance, currency/minor-unit policy and owner approvals are available. The owner es-kelapa benchmark remains immutable.

### 13.5 Official references checked 2026-12-20

- LKPP, consolidated Perpres 46/2025: https://jdih.lkpp.go.id/admin/uploads/documents/Konsolidasi%20Nomor%2046%20Tahun%202025_2780_1.pdf
- DJBC, FAQ Dokumen Pelengkap Pabean under PMK 81/2026: https://www.beacukai.go.id/faq-pengeluaran-barang-impor-untuk-dipakai
- DJBC, FAQ Nilai Pabean: https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk

These sources establish document/control expectations; they do not supply actual transaction records for Agrotycoon.


## 13.6 Runtime boundary and approval-integrity audit — 2026-12-25

The existing implementation was inspected at `js/government_fiscal_adapter.js` v1.3.0, `js/government_fiscal_engine.js` v1.0.0, and their regression suites.

1. **Adapter is deliberately read-only.** `buildReconciliationReport` returns `activationReady:false`; `assertActivationReady` therefore rejects activation. This is the current safe boundary, not a completed integration. The adapter reports legacy monthly-demand-index quantities, unverified currency, missing supplier/source lineage and unvalued reserve balances. Quantity residuals cannot establish physical inventory, opening stock, lot identity, FIFO cost or asset value.
2. **Ledger has double-entry primitives, not an approved live policy bridge.** It supports tax assessment/collection/refund, procurement/import inventory, subsidies, transfers, debt, interest, infrastructure and inventory loss. This does not establish that any policy rate, budget, transaction, physical stock or opening balance is valid for the game.
3. **Decision lookup is a critical unresolved gate.** In the inspected `postEvent` path, `approvalStatus === "owner_approved"` requires a non-empty `decisionId`, but the engine does not resolve that ID against the authoritative decision/approval register. It then derives `runtimeEligible` directly from the status string. The fiscal engine must not be treated as runtime-safe until this reference is validated against the existing canonical decision source, including decision scope, parameter/event family, effective period, revocation/supersession and provenance. Do not create a parallel decision registry or weaken the current gates.
4. **Source-record lookup is also incomplete.** A non-empty `sourceRecordId` is required, but the ledger does not itself prove that the ID resolves to a valid source record and supports the exact event amount, period, unit, counterparty and document chain. Procurement/import/reserve postings require transaction-level documents and physical-unit reconciliation before activation.
5. **Required next engineering slice:** locate and wire the existing canonical decision source; add source-record resolution and event-family constraints; then extend tests for invalid/missing/revoked decisions, mismatched source claim, duplicate documents, partial receipts/payments, idempotent retries, rollback and save/restore. Preserve the read-only adapter until every blocker is demonstrably closed.

No live fiscal posting, tax rate, subsidy, HPP, procurement price, reserve valuation, debt, interest or budget parameter is activated by this audit.


## 13.7 Cross-engine decision/source resolver audit — 2026-12-25

A broader audit checked the existing canonical owner decision register and the runtime gates in the fiscal, recipe-registry, price-translation and inflation modules.

- `docs/01-governance/DECISIONS.md` is the canonical human-readable owner decision register. It contains D-001 through D-012 and explicitly states that `active` means the design rule remains active, not that implementation/runtime activation is complete. No machine-readable decision resolver or parameter/event-scoped runtime approval register was found in the repository tree.
- `js/government_fiscal_engine.js`: owner-approved posting requires a non-empty `decisionId`, but no lookup or scope validation is performed; `runtimeEligible` is derived directly from `approvalStatus`. A non-empty `sourceRecordId` is required but is not resolved to a canonical source record or supporting transaction documents.
- `js/production_recipe_registry.js`: the runtime recipe predicate checks recipe status, approval status, runtime gate, evidence status, source verification and claim eligibility, but does not resolve the recipe's decision ID against the owner register or verify that the decision authorizes that recipe/process/actor/tier and effective period.
- `js/economic_price_translation.js`: the generic calibration preview can return `runtimeEligible:true` from `ownerApproved`, a non-empty `approvalId`, and the `approved_parameter` string alone. It does not resolve the approval reference. The current commodity crosswalk still labels its regional translation as preview and does not apply runtime prices.
- `js/inflation_engine.js`: the Laspeyres calculator requires a decision ID for an owner-approved basket and approved price observations, but does not resolve the ID to the canonical owner decision register or validate its scope.

**Required control:** all four paths must consume one resolver that checks the canonical owner decision source and validates decision ID, exact parameter/event family, commodity/actor/tier/region scope, unit/denominator, evidence lineage, effective period and supersession/revocation. Do not create an independent parallel decision registry. A machine-readable artifact is acceptable only as a verifiable generated representation of `DECISIONS.md`, with drift detection and fail-closed behavior. Current D-001–D-012 are not blanket fiscal/runtime authorizations.

**Required source control:** source IDs and claim IDs must resolve to the canonical evidence registry, and transaction postings must additionally match actual documents/receipts/payments. A source locator or research observation alone is not proof that a purchase, stock movement, cash payment or fiscal liability occurred.

**Current state:** recipe registry remains 40 source records / 0 recipes; fiscal adapter remains read-only; no price, tax, subsidy, reserve, debt, interest or inflation basket has been promoted. Do not increase AT-004/AT-005/AT-029/AT-030/AT-031/AT-035 percentages until resolver, source matching, tests and end-to-end consumers are implemented and verified.


## 13.8 Shared owner approval and evidence resolver — implementation checkpoint 2026-12-25

The first shared resolver implementation is now present in the existing system:

- Canonical human-readable authority remains `docs/01-governance/DECISIONS.md`.
- `scripts/generate-owner-decision-index.js` generates `js/owner_decision_index.generated.js` from the decision rows and any explicitly owner-authored runtime grant comments in DECISIONS.md. The generated artifact stores the source Git blob SHA; `tests/owner-approval-resolver.test.js` runs the generator in check mode to detect drift. The generated index is not a second decision authority.
- Runtime grant syntax, if and only if explicitly authorized by the owner, is a single-line comment placed under the relevant decision: `<!-- runtime-approval: {"decisionId":"D-013","status":"approved","scope":{"parameterId":"...","unit":"..."},"effectiveFrom":"YYYY-MM-DD","effectiveTo":null} -->`. A revocation uses the same exact scope with `"status":"revoked"`; the latest matching grant in canonical document order controls. Agents must not create or infer grants. Scope key/value matching is exact; missing scope, unknown decision, inactive/superseded decision, invalid date, out-of-period grant or revoked grant fails closed.
- `js/owner_approval_resolver.js` provides decision, source-claim and fiscal transaction-document resolution. Source IDs and claim IDs must match the same canonical source record; conflicts, research-only claims and gameplay-only references are not operational evidence. Transaction documents must resolve to verified records matching event ID and source record, with event-specific document types.
- The existing price translator, inflation engine, fiscal ledger and recipe registry now consume the resolver for runtime eligibility. The crosswalk continues to use the existing translator; no replacement engine was introduced.
- The current canonical register has no explicit runtime grants. Therefore D-001–D-012 remain design decisions, not blanket runtime permissions. Legacy non-empty approval strings and status flags no longer promote these four paths.
- The fiscal transaction-document registry is not yet populated or wired from an authoritative operational document store. Fiscal event runtime eligibility therefore remains blocked even when a journal can be recorded for audit/testing. The government adapter remains read-only and `activationReady:false`.
- Test-only approval fixtures are injected only into isolated registry tests. They do not enter the generated production decision index.

Exact verification: Actions run `51747410743` passed on source/test SHA `6c8ac750c6441702ad6bef88f9632c3ca3e59205`. This includes resolver, inflation, fiscal ledger/adapter, registry, standalone, browser smoke and E2E steps. Later documentation-only commits are not covered by that exact-SHA run.

Remaining: populate and validate an authoritative transaction-document registry; wire canonical evidence and transaction registries into the existing fiscal integration path; validate every runtime caller and persistence path; add end-to-end tests for revoked/superseded approvals and transaction-document failures. No task percentage or runtime data was promoted.


## 13.9 Transaction-document registry foundation — 2026-12-25

A dedicated evidence index has been added at `data/government/transaction-document-registry.json`, governed by `data/government/transaction-document-registry.schema.json` and checked by `js/government_transaction_document_registry.js`.

- Canonical registry currently contains zero documents and remains `staging_blocked`. This is an explicit evidence-coverage result, not a missing value to fill with an estimate.
- A verified document record must identify document type, fiscal event ID/type, canonical source record, document date, original-artifact locator, SHA-256 of the original artifact, verifier, verification timestamp and verification method.
- The resolver rejects missing registry metadata, duplicate IDs, invalid statuses, event-type mismatch, event/source mismatch, missing required document classes, missing artifact hash/locator and unverified documents.
- The validator does not authenticate a supplier, government agency, signature, or source system by itself. A verifier must inspect the original artifact and record the method; a hash proves file identity/integrity, not legal authenticity.
- No supplier PO, invoice, goods receipt/BAST, payment proof, PIB, customs assessment, debt contract or treasury opening statement was fabricated or ingested. Public research and legacy gameplay transaction traces are not transaction documents.
- The existing fiscal ledger remains auditable but non-runtime eligible when evidence is absent. The adapter remains read-only and no posting was activated.
- Next: define a controlled evidence intake/verification workflow and connect the authoritative document store to national government transaction IDs; reconcile quantity, currency, amount, partial receipt/payment, reversals and duplicate prevention before considering activation.


### Verification update — 2026-12-25

- The transaction-document registry validator and schema are now present. Its canonical data file remains empty and `staging_blocked`; the resolver refuses to treat an absent or structurally weak registry as transaction evidence.
- Exact Actions run `51754209930` passed on `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`. This validates the registry/resolver tests and full configured regression workflow. It does not mean transaction evidence has been ingested or fiscal posting activated.
- Previous sentence in section 13.8 saying the registry was “not yet present” is historical at the time of that checkpoint; the new foundation is present, but contains zero verified documents.



### 13.10 Compact government event trace linkage — 2026-12-25

The legacy positional event trace now preserves optional evidence references in appended positions. Legacy 13-field tuples remain backward-compatible. The fiscal adapter counts missing document references for procurement/import events and reports present references as not verified; it does not infer that a referenced ID is a valid or authentic document. The national economy runtime still emits no actual supplier source or document references. This is a lineage-preservation and observability improvement only; it does not authorize posting or activation.

Exact verification: Actions run `51755004264` passed on code/test SHA `fda52b250b0112a9b827cbd4850bb91c7a94afd9`. The run includes national economy, adapter, registry, resolver, fiscal, inflation, standalone, browser and E2E suites. No fiscal adapter activation or runtime posting occurred.


## 13.11 Read-only document-content reconciliation — 2026-12-25

The supporting module `js/government_transaction_reconciliation.js` reconciles verified document references without posting or mutating runtime state. Procurement chains require PO, invoice, goods receipt and payment; import chains additionally require commercial invoice, customs declaration and customs assessment. Each document must resolve to the same event ID/type and source record and be verified in the canonical registry.

Optional `transactionData` captures document number/counterparty, ISO-4217 currency code, subtotal, tax, total, item quantities/units/prices/line amounts and related/reversal references. The registry validator checks line arithmetic and basic shape. The reconciliation report checks document totals, PO/receipt/invoice quantity relationships, invoice/payment currency and overpayment. Partial receipt and partial payment are reported, not automatically treated as completion. Invoiced quantity exceeding received quantity is surfaced as a blocker/warning for review.

Legacy government events still use an unverified demand-index unit and unverified treasury currency. Therefore even a structurally consistent document chain cannot be compared to the event's physical quantity or cash amount; `activationReady` remains false. No synthetic document was added to the canonical registry.


## 13.12 Document-chain reconciliation controls — 2026-12-25

The content reconciler is read-only. In addition to event/source/document identity and required document types, the document graph must preserve explicit relationships: goods receipt and invoice reference the purchase order; payment references the invoice; import customs declaration references the commercial invoice; customs assessment references the declaration. A relationship outside the event's document set is not accepted as a resolved link.

Line arithmetic requires quantity × unit price = line amount within a narrow numeric tolerance. For monetary purchase orders/invoices, line amounts must sum to subtotal and subtotal + tax must equal total. Goods receipt, invoice and customs declaration quantities are compared by exact commodity ID and quantity unit. No implicit unit conversion is performed.

Partial receipts are reported as partial; invoices exceeding received quantities block reconciliation for review. Partial payments are reported as partially paid; payment totals exceeding invoice totals or invoice/payment currency mismatches block. Customs assessment currency remains a separate amount basis from commercial invoice currency; no FX is inferred. When event quantity unit and event cash currency have explicit verified statuses, receipt quantity and payment total are compared with the event. Legacy demand-index/cash values remain unmatchable.

Any reversal reference currently blocks aggregation. Credit notes, returns, payment reversals, refunds, advances, foreign-exchange conversion, freight/insurance and landed-cost allocation require explicit event and accounting treatment before inclusion. Even a fully reconciled document chain does not itself authorize a fiscal journal or runtime posting.


## 10. Original artifact byte-integrity intake boundary

`js/government_artifact_integrity.js` provides a byte-level SHA-256 inspection helper for original transaction artifacts.

- Input must be the original file bytes as a `Uint8Array`/Node `Buffer`; empty and non-byte inputs are blocked.
- When an expected SHA-256 is supplied, the helper computes SHA-256 from the supplied bytes and returns either `hash_match_only` or `blocked_hash_mismatch`.
- When no expected digest is supplied, it returns `hash_computed_unverified`; computing a digest alone is not evidence that the artifact is authentic or unchanged relative to an authoritative source.
- The helper deliberately leaves issuer and counterparty identity statuses as `pending`. A matching hash proves byte equality against the supplied expected digest only; it does not authenticate the issuer, supplier, signature, document number, date, transaction, or legal validity.
- This utility does not persist files, create registry records, assign document IDs, verify digital signatures, update transaction data, approve evidence, or mutate stock/cash/ledger/runtime state.
- Registry promotion still requires independent source/issuer/counterparty verification, event/source lineage, document relationship checks, verifier metadata, and successful content reconciliation. The canonical production registry remains empty and `staging_blocked` until actual source artifacts are provided and verified.

Acceptance coverage: exact digest match, digest mismatch, missing expected digest, empty/non-byte input, and malformed expected digest. The CI workflow runs `tests/government-artifact-integrity.test.js` as a dedicated regression step.
