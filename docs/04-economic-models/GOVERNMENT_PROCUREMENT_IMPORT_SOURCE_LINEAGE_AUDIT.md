# Government procurement and import source-lineage audit

**Date:** 2026-12-20  
**Branch:** feat/production-tier-taxonomy  
**Audited HEAD:** ea82f453bd92e6bff6eb81e0830edfc998c61d73

## 1. Executive finding

The national government runtime can produce domestic procurement and import movements, but it cannot currently prove who supplied the goods, which documents authorized and billed the purchase, what quantity was physically received, or what the true acquisition cost was. The transaction trace is an operational game audit trail, not a supplier subledger or fiscal source record.

| Control | Current repository/runtime evidence |
|---|---|
| Domestic procurement nominal price | Legacy game market/base price × province price index, minimum one legacy unit |
| Import nominal price | Legacy game market/base price × 1.15, minimum one legacy unit |
| Supplier identity/registry | Not found in audited data paths |
| Contract/PO source register | Not found in audited data paths |
| Supplier invoice/receipt register | Not found in audited data paths |
| Goods receipt/inspection/BAST register | Not found in audited data paths |
| PIB/import declaration register | Not found in audited data paths |
| Packing list and BL/AWB source archive | Not found in audited data paths |
| Source record ID on runtime event | Always null in expanded event; omitted from compact tuple |
| Invoice-backed acquisition cost | Not available; no cost valuation permitted |

The audited data/ tree contains administrative_regions/ and library_staging/; no supplier or import source-document dataset is present there. This finding is limited to the repository paths inspected and does not establish that no records exist in external owner files or systems.

## 2. Runtime path inspection

Files inspected: js/national_economy.js, js/government_fiscal_adapter.js, js/government_fiscal_engine.js, tests/national-economy.test.js, tests/government-fiscal-adapter.test.js, and the fiscal engine contract.

Domestic procurement calculates unitPrice = max(1, (marketPrice || basePrice || 1) × provincePriceIndex), then cashAmount = quantityIndex × unitPrice. It moves legacy demand-index quantity from regional market inventory to government reserve and reduces the legacy treasury. Its trace status explicitly says no supplier invoice/source record.

Import calculates unitPrice = max(1, (marketPrice || basePrice || 1) × 1.15), then cashAmount = actual allocated quantity index × unitPrice. It allocates imported index quantities to provinces and debits the legacy treasury. Its trace status explicitly says no import declaration/supplier invoice.

The expanded event reader explicitly returns sourceRecordId=null; the compact tuple does not persist a source-document reference. The record writer defaults the field to null, and the adapter counts missing source references. Even if a caller supplied sourceRecordId today, the compact tuple/expansion path would not retain it. This is a structural lineage gap, not merely missing data values.

The adapter's quantity × unitPrice = cashAmount check proves internal arithmetic consistency only. It cannot establish supplier identity, invoice authenticity, physical receipt, currency, freight, customs treatment or acquisition cost.

## 3. Domestic procurement — official control baseline

The consolidated LKPP text for Perpres 46/2025 defines government procurement as a process from needs identification through handover. Article 28 recognizes proof of purchase/payment, receipt, work order, agreement and order evidence with applicable value/type bands. Articles 57–58 cover inspection and formal handover. Preserve the actual document form used; do not assume every purchase requires a long-form agreement or that a market quotation proves a completed purchase.

A future domestic source record should link procurement event, applicable contract/order, supplier identity, commodity/product form/grade, quantity/unit/agreed price, billing/payment evidence, goods receipt/inspection/handover, accepted/rejected/short quantity, and advance/retention/settlement references. HPS, market quotes, public price statistics and game prices are not executed supplier transactions.

## 4. Imports — PMK 81/2026 and customs valuation

DJBC's current FAQ for PMK 81/2026 identifies invoice, packing list and bill of lading/airway bill (or other transport document) as mandatory Dokumen Pelengkap Pabean for PIB submission. Lartas fulfillment applies conditionally. Conditional/supporting evidence includes exemption/facility decisions, origin evidence, PO/sales contract, payment evidence, freight/insurance, product-identification records and excise documents where applicable. The FAQ notes AEO/MITA and specified-goods timing exceptions.

The future import source record should separately link importer/PPJK, exporter/supplier, shipment, invoice lines, packing list, BL/AWB, PIB registration/clearance, HS code, origin, exchange-rate basis, customs assessment, conditional permits/facilities, freight, insurance, port/handling, customs duties/taxes, domestic onward freight, physical receipt and payment settlement.

DJBC describes customs value for import-duty calculation as transaction value using CIF when transaction-value requirements are met; alternative valuation methods apply hierarchically otherwise. Customs value must not be conflated with commercial invoice total or accounting landed acquisition cost. Preserve those values separately. Accounting treatment of recoverable taxes and allocation of freight/insurance/handling still requires an approved accounting policy and transaction evidence.

## 5. Matching and validation gates

| Match | Required control | Failure result |
|---|---|---|
| Contract/order ↔ supplier billing | Supplier, item/specification, quantity, unit, price and currency | Unverified source |
| Billing ↔ payment | Amount, currency, date, payment/advance/credit terms | Unsettled/partial; not marked paid |
| Packing list ↔ invoice | Commodity line, package count, quantity, weight and unit | Import line mismatch |
| BL/AWB ↔ shipment | Shipment identity, route, consignee and transport quantities | Shipment lineage incomplete |
| PIB ↔ invoice/packing/transport | Declaration ID, HS classification, origin, quantity, declared value and customs outcome | Customs source unverified |
| Goods receipt ↔ purchase/shipment | Accepted quantity, product form/grade, loss/rejection and unit conversion evidence | No inventory receipt valuation |
| Cost components ↔ lot | Invoice, freight, insurance, duty/tax, handling and inland freight references | No landed-cost posting |

Document presence alone is insufficient. Validate identity, document number/date/issuer, line-item semantics, units, quantity, currency, arithmetic, status and cross-document consistency. Preserve partial deliveries, advances, deferred payment, short receipts, damaged goods and credit notes as separate linked events.

## 6. Minimum source-record structure — proposed, not runtime-approved

- Stable sourceRecordId assigned only after a real document has been received and indexed.
- documentType, documentNumber, documentDate, issuer, repositoryLocator, contentHash (where available), evidenceStatus.
- counterpartyId, transactionId, commodityId, productForm, grade, quantity, quantityUnit.
- unitPrice, currency, lineAmount, taxComponents, freight, insurance, customsValue, landedCostComponents as separate values, each with its own source and status.
- receiptId, acceptedQuantity, rejectedQuantity, warehouseLotId, paymentIds, relatedDocumentIds.
- Evidence states distinguish missing, received-unverified, reconciled, approved and rejected. Missing values remain null; they are not converted to zero or filled by proxies.

This is a design proposal, not an approved production schema. Actual fields, evidence states, retention policy, currency precision and integration point require a separate implementation review. Existing runtime events remain unchanged.

## 7. Blockers and next work

No actual supplier, invoice, PO, BAST, PIB, FX rate, freight, insurance, duty, customs value or landed cost was found in audited repository data paths. Do not invent supplier identities, document IDs, transaction dates, amounts, physical units or synthetic source records. Do not promote nominal game prices to acquisition costs, capitalize reserve index, assign lot cost, recognize HPP or enable fiscal posting. Do not change procurement/import formulas as a substitute for source evidence. Preserve owner es-kelapa benchmark unchanged.

Next: obtain actual owner-approved source records; design the source-document registry and backward-compatible trace migration; reconcile transaction lines and receipt quantities to verified physical units; establish currency/minor-unit and landed-cost policies; then define lot valuation and reserve-release posting.

## 8. Official references checked 2026-12-20

1. LKPP, consolidated Perpres 46/2025: https://jdih.lkpp.go.id/admin/uploads/documents/Konsolidasi%20Nomor%2046%20Tahun%202025_2780_1.pdf
2. DJBC, FAQ Dokumen Pelengkap Pabean under PMK 81/2026: https://www.beacukai.go.id/faq-pengeluaran-barang-impor-untuk-dipakai
3. DJBC, FAQ Nilai Pabean: https://beacukai.go.id/faq-impor-nilai-pabean-untuk-penghitungan-bea-masuk

These official sources establish document/control expectations; they do not supply actual Agrotycoon transaction records.


## 8. Compact government trace evidence-reference compatibility — 2026-12-25

The existing positional transaction trace now preserves optional `sourceRecordId`, `claimId`, `transactionDocumentIds`, `approvalStatus` and `decisionId` in appended tuple positions. Existing 13-field tuples remain readable: missing fields expand to `null` / empty document IDs / `legacy_experimental`, without fabricating provenance. New writes validate that supplied identifiers are non-empty and document IDs are unique.

The read-only fiscal adapter now reports the count of procurement/import events with no document references and the number of references present. A reference is not treated as verified evidence: the adapter still cannot validate document authenticity or reconcile amounts, currencies, receipt quantities or settlement. Current national runtime continues to emit no supplier source IDs or transaction-document IDs; those fields remain absent until real evidence is received.

Regression coverage checks legacy tuple compatibility, optional metadata round-trip, missing-document counts, and unchanged read-only behavior. No treasury, price, reserve, quantity, or procurement/import formula changed.



## 9. Evidence-reference retention implemented — 2026-12-25

The earlier finding in Section 3 that the compact tuple did not retain source-document references is now closed as a structural compatibility gap. New tuples append optional sourceRecordId, claimId, transactionDocumentIds, approvalStatus and decisionId; old 13-field tuples continue to read with null/empty/legacy defaults. The national runtime still does not supply actual supplier/source/document identifiers, so the evidence coverage gap remains open. The read-only adapter now counts missing procurement/import document references and does not mark present references verified. Exact-SHA CI run 51755004264 passed on fda52b250b0112a9b827cbd4850bb91c7a94afd9. No transaction document or supplier data was invented; formulas and fiscal activation remain unchanged.


## 10. Content-level document reconciliation foundation — 2026-12-25

A read-only reconciler now checks event/source identity, verified document status, required document classes, line arithmetic, document subtotal/tax/total, ordered/received/invoiced quantities, invoice/payment currency and payment overrun. Partial receipts and partial payments remain visible. It never compares a legacy demand-index quantity or unverified treasury amount to real document values. The test fixture is isolated under tests and does not populate the production registry. This closes only the reconciliation-code foundation; the canonical registry still contains zero real documents and no fiscal posting is enabled.


## 11. Document-content reconciliation and remaining evidence intake — 2026-12-25

Code/test SHA `7257acb7d3dc763c6a891d1f9d710dd705196b6b` passed exact-SHA GitHub Actions run `51759624394`. The read-only reconciler and its mandatory CI suite are now present.

- Procurement and import document sets must be event/source matched, verified and linked across the relevant PO, receipt, invoice, payment and customs documents.
- Monetary line arithmetic and document totals are validated. Quantity matching is exact by commodity ID and unit; no implicit conversion.
- Partial receipt and partial payment are represented. Over-invoicing relative to received quantity, overpayment, broken links and invoice/payment currency mismatch block.
- Import customs-assessment amounts remain separate from invoice currency; no FX rate or landed-cost allocation is guessed.
- Event parity is possible only after explicit physical-unit and cash-currency verification. Legacy demand-index quantities and unverified treasury values cannot be compared with source documents.
- Reversal/credit-note/return/payment reversal are deliberately blocked pending a separate accounting model.

**Still not complete:** registry contains zero actual documents and remains `staging_blocked`; no supplier, invoice, receipt, payment, PIB/customs artifact or real counterparty has been ingested. No fiscal journal, inventory valuation, runtime policy, owner grant or task percentage was promoted. The next step is real artifact intake and verifier workflow, followed by reversal/advance/FX/freight/insurance/landed-cost support and end-to-end fiscal reconciliation.
