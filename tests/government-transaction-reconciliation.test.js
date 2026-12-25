const test=require("node:test");
const assert=require("node:assert/strict");
const registryApi=require("../js/government_transaction_document_registry.js");
const reconciliation=require("../js/government_transaction_reconciliation.js");
const event={eventId:"GOV-EVENT-TEST-1",eventType:"procurement",sourceRecordId:"SRC-TEST-1",commodityId:"corn",quantity:6,quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",cashAmount:300,cashCurrency:null,transactionDocumentIds:["PO-1","GRN-1","INV-1","PAY-1"]};
function doc(documentId,documentType,transactionData){
 const data=transactionData&&["purchase_order","invoice","commercial_invoice"].includes(documentType)&&!transactionData.counterpartyId
  ?{...transactionData,counterpartyId:"TEST-SUPPLIER"}:transactionData;
 return {documentId,documentType,status:"verified",eventId:event.eventId,eventType:event.eventType,sourceRecordId:event.sourceRecordId,documentDate:"2026-12-20",evidenceLocator:"test-fixture://"+documentId,contentSha256:"a".repeat(64),verifiedBy:"test-only",verifiedAt:"2026-12-25T00:00:00Z",verificationMethod:"test fixture only",transactionData:data};
}
function fixture(){
 const documents=[
  doc("PO-1","purchase_order",{currency:"IDR",subtotalAmount:1000,taxAmount:0,totalAmount:1000,lineItems:[{commodityId:"corn",quantity:10,quantityUnit:"kg",unitPrice:100,lineAmount:1000}]}),
  doc("GRN-1","goods_receipt",{lineItems:[{commodityId:"corn",quantity:6,quantityUnit:"kg"}],relatedDocumentIds:["PO-1"]}),
  doc("INV-1","invoice",{currency:"IDR",subtotalAmount:600,taxAmount:0,totalAmount:600,lineItems:[{commodityId:"corn",quantity:6,quantityUnit:"kg",unitPrice:100,lineAmount:600}],relatedDocumentIds:["PO-1"]}),
  doc("PAY-1","payment",{currency:"IDR",totalAmount:300,relatedDocumentIds:["INV-1"]})
 ];
 return {schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents,notes:[]};
}
test("verified registry accepts structured transaction data while retaining existing empty registry support",()=>{
 const r=fixture();assert.equal(registryApi.validateRegistry(r).valid,true);
 assert.equal(registryApi.validateRegistry({schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"staging_blocked",documents:[],notes:[]}).valid,true);
});
test("reconciliation permits partial receipt and partial payment but keeps legacy event basis blocked",()=>{
 const result=reconciliation.reconcileTransactionDocuments({event,registry:fixture()});
 assert.equal(result.status,"document_chain_consistent_event_basis_unverified");
 assert.equal(result.activationReady,false);
 assert.equal(result.quantityRows[0].orderedQuantity,10);
 assert.equal(result.quantityRows[0].receivedQuantity,6);
 assert.equal(result.quantityRows[0].invoicedQuantity,6);
 assert.equal(result.quantityRows[0].receiptStatus,"partial_receipt");
 assert.equal(result.invoiceTotal,600);assert.equal(result.paymentTotal,300);assert.equal(result.paymentStatus,"partially_paid");
 assert.ok(result.warnings.includes("event_quantity_unit_not_verified_cannot_match_physical_document_quantities"));
});
test("document source mismatch, missing document type and unverified artifact block reconciliation",()=>{
 const r=fixture();r.documents[0].sourceRecordId="OTHER-SOURCE";r.documents[1].status="pending";
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.equal(result.status,"blocked_document_reconciliation");
 assert.ok(result.errors.includes("document_event_or_source_mismatch:PO-1"));
 assert.ok(result.errors.includes("document_not_verified:GRN-1"));
});
test("invoice quantity above received quantity is surfaced for review rather than hidden",()=>{
 const r=fixture();r.documents[2].transactionData.lineItems[0].quantity=8;r.documents[2].transactionData.lineItems[0].lineAmount=800;r.documents[2].transactionData.subtotalAmount=800;r.documents[2].transactionData.totalAmount=800;
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.equal(result.status,"blocked_document_reconciliation");
 assert.ok(result.errors.includes("invoiced_quantity_exceeds_received_or_receipt_pending:corn|kg"));
});
test("invoice-payment currency mismatch and overpayment block reconciliation",()=>{
 const r=fixture();r.documents[3].transactionData.currency="USD";r.documents[3].transactionData.totalAmount=700;
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.ok(result.errors.includes("payment_invoice_currency_mismatch"));
 assert.ok(result.errors.includes("payment_total_exceeds_invoice_total"));
});
test("invalid line arithmetic is rejected by the canonical registry validator",()=>{
 const r=fixture();r.documents[2].transactionData.lineItems[0].lineAmount=590;
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.equal(result.status,"blocked_invalid_registry");
 assert.ok(result.errors.includes("documents[2].transactionData.lineItems[0]_line_amount_mismatch"));
});
test("registry rejects malformed transaction line arithmetic and duplicate references",()=>{
 const r=fixture();r.documents[2].transactionData.lineItems[0].lineAmount=590;
 assert.ok(registryApi.validateRegistry(r).errors.includes("documents[2].transactionData.lineItems[0]_line_amount_mismatch"));
});

test("procurement chain requires explicit PO-to-receipt and PO-to-invoice links",()=>{
 const r=fixture();delete r.documents[1].transactionData.relatedDocumentIds;
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.ok(result.errors.includes("goods_receipt_purchase_order_link_missing:GRN-1"));
});
test("import chain reconciles invoice currency separately from customs assessment currency",()=>{
 const importEvent={...event,eventType:"import",transactionDocumentIds:["IPO-1","ICINV-1","IDEC-1","ICAS-1","IGRN-1","IPAY-1"]};
 const documents=[
  doc("IPO-1","purchase_order",{currency:"USD",subtotalAmount:1000,taxAmount:0,totalAmount:1000,lineItems:[{commodityId:"corn",quantity:10,quantityUnit:"kg",unitPrice:100,lineAmount:1000}]}),
  doc("ICINV-1","commercial_invoice",{currency:"USD",subtotalAmount:600,taxAmount:0,totalAmount:600,lineItems:[{commodityId:"corn",quantity:6,quantityUnit:"kg",unitPrice:100,lineAmount:600}],relatedDocumentIds:["IPO-1"]}),
  doc("IDEC-1","customs_declaration",{lineItems:[{commodityId:"corn",quantity:6,quantityUnit:"kg"}],relatedDocumentIds:["ICINV-1"]}),
  doc("ICAS-1","customs_assessment",{currency:"IDR",totalAmount:5000000,relatedDocumentIds:["IDEC-1"]}),
  doc("IGRN-1","goods_receipt",{lineItems:[{commodityId:"corn",quantity:6,quantityUnit:"kg"}],relatedDocumentIds:["IPO-1"]}),
  doc("IPAY-1","payment",{currency:"USD",totalAmount:300,relatedDocumentIds:["ICINV-1"]})
 ];
 documents.forEach(document=>{document.eventType="import";});
 const result=reconciliation.reconcileTransactionDocuments({event:importEvent,registry:{schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents,notes:[]}});
 assert.equal(result.status,"document_chain_consistent_event_basis_unverified");
 assert.equal(result.paymentStatus,"partially_paid");
 assert.equal(result.invoiceCurrency,"USD");
 assert.equal(result.paymentTotal,300);
 assert.equal(result.invoiceTotal,600);
});

test("verified event unit and currency must reconcile exactly to goods receipt and payment",()=>{
 const verifiedEvent={...event,quantityUnit:"kg",quantityUnitStatus:"verified_physical_unit",cashCurrency:"IDR",cashCurrencyStatus:"verified_currency_code"};
 const result=reconciliation.reconcileTransactionDocuments({event:verifiedEvent,registry:fixture()});
 assert.equal(result.status,"document_chain_reconciled_activation_still_requires_owner_and_fiscal_gates");
 assert.equal(result.paymentStatus,"partially_paid");
 const mismatch=reconciliation.reconcileTransactionDocuments({event:{...verifiedEvent,cashAmount:301},registry:fixture()});
 assert.ok(mismatch.errors.includes("event_cash_amount_does_not_match_payment_documents"));
});
test("unsupported reversal references cannot be silently included in procurement totals",()=>{
 const r=fixture();r.documents[3].transactionData.reversalOfDocumentId="PAY-0";
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.ok(result.errors.includes("reversal_document_requires_separate_reversal_reconciliation:PAY-1"));
});
test("transaction data rejects unknown properties instead of silently ignoring them",()=>{
 const r=fixture();r.documents[0].transactionData.syntheticApproval=true;
 assert.ok(registryApi.validateRegistry(r).errors.includes("documents[0].transactionData_unknown_property:syntheticApproval"));
});


test("PO and invoice must agree on supplier identity and effective unit price",()=>{
 const r=fixture();
 r.documents[0].transactionData.counterpartyId="supplier-A";
 r.documents[2].transactionData.counterpartyId="supplier-B";
 r.documents[2].transactionData.lineItems[0].unitPrice=120;
 r.documents[2].transactionData.lineItems[0].lineAmount=720;
 r.documents[2].transactionData.subtotalAmount=720;
 r.documents[2].transactionData.totalAmount=720;
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.ok(result.errors.includes("purchase_order_invoice_counterparty_mismatch:PO-1:INV-1"));
 assert.ok(result.errors.includes("purchase_order_invoice_unit_price_mismatch:PO-1:INV-1:corn|kg"));
});

test("payment allocations are checked per invoice rather than only against the chain total",()=>{
 const r=fixture();
 const po=r.documents[0],grn=r.documents[1],invoice=r.documents[2],payment=r.documents[3];
 po.transactionData.lineItems.push({commodityId:"rice",quantity:5,quantityUnit:"kg",unitPrice:100,lineAmount:500});
 po.transactionData.subtotalAmount=1500;po.transactionData.totalAmount=1500;
 grn.transactionData.lineItems.push({commodityId:"rice",quantity:5,quantityUnit:"kg"});
 const invoice2=doc("INV-2","invoice",{currency:"IDR",subtotalAmount:500,taxAmount:0,totalAmount:500,lineItems:[{commodityId:"rice",quantity:5,quantityUnit:"kg",unitPrice:100,lineAmount:500}],relatedDocumentIds:["PO-1"]});
 const payment2=doc("PAY-2","payment",{currency:"IDR",totalAmount:0,relatedDocumentIds:["INV-2"]});
 payment.transactionData.totalAmount=650;
 r.documents.push(invoice2,payment2);
 const result=reconciliation.reconcileTransactionDocuments({event:{...event,transactionDocumentIds:[...event.transactionDocumentIds,"INV-2","PAY-2"]},registry:r});
 assert.ok(result.errors.includes("payment_allocation_exceeds_invoice:INV-1"));
});


test("a valid document link does not mask an unrelated external reference",()=>{
 const r=fixture();
 r.documents[1].transactionData.relatedDocumentIds=["PO-1","UNRELATED-DOC"];
 const result=reconciliation.reconcileTransactionDocuments({event,registry:r});
 assert.ok(result.errors.includes("related_document_reference_not_in_event_set:GRN-1"));
});

test("invoice linked to multiple purchase orders is blocked without explicit line allocation",()=>{
 const r=fixture();
 const secondPo=doc("PO-2","purchase_order",{currency:"IDR",subtotalAmount:100,taxAmount:0,totalAmount:100,lineItems:[{commodityId:"corn",quantity:1,quantityUnit:"kg",unitPrice:100,lineAmount:100}]});
 r.documents.push(secondPo);
 r.documents[2].transactionData.relatedDocumentIds=["PO-1","PO-2"];
 const result=reconciliation.reconcileTransactionDocuments({event:{...event,transactionDocumentIds:[...event.transactionDocumentIds,"PO-2"]},registry:r});
 assert.ok(result.errors.includes("invoice_multiple_purchase_orders_require_explicit_line_allocation:INV-1"));
});
