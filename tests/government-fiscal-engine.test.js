const test=require("node:test");
const assert=require("node:assert/strict");
const {
  GovernmentFiscalLedger,
  FiscalError,
  calculateTax
}=require("../js/government_fiscal_engine.js");

function ledger(){
  return new GovernmentFiscalLedger({
    currency:"COIN",
    openingTreasury:100000,
    openingPeriod:"2026-12",
    openingDate:"2026-12-01",
    openingSourceRecordId:"SRC-GOV-OPEN",
    openingApprovalStatus:"owner_approved",
    openingDecisionId:"D-GOV-OPEN-001"
  });
}
function event(overrides={}){
  return {
    eventId:"fiscal-event-001",
    eventType:"subsidy_paid",
    period:"2026-12",
    date:"2026-12-05",
    amount:1000,
    policyId:"POL-SUBSIDY-001",
    sourceRecordId:"SRC-SUBSIDY-001",
    approvalStatus:"owner_approved",
    decisionId:"D-FISCAL-001",
    ...overrides
  };
}

test("government ledger starts with explicit approved opening treasury and balanced books",()=>{
  const gov=ledger();
  const snap=gov.snapshot();
  assert.equal(snap.treasury,100000);
  assert.equal(snap.governmentDebt,0);
  assert.equal(snap.balanceSheet.balanced,true);
  assert.equal(snap.audit.journalsBalanced,true);
});

test("tax calculation requires explicit base, rate, policy and approval",()=>{
  const tax=calculateTax({baseAmount:10000,rate:0.1,policyId:"POL-TAX-1",approvalStatus:"owner_approved",decisionId:"D-TAX-1"});
  assert.equal(tax.taxAmount,1000);
  assert.equal(tax.runtimeEligible,false,"D-TAX-1 is not present in the canonical owner decision register");
  assert.equal(tax.approvalResolution.code,"decision_id_not_in_canonical_register");
  assert.throws(()=>calculateTax({baseAmount:10000,policyId:"POL-TAX-1",approvalStatus:"experimental"}),/rate/);
  assert.throws(()=>calculateTax({baseAmount:10000,rate:0.1,policyId:"POL-TAX-1",approvalStatus:"owner_approved"}),/decisionId/);
});

test("tax assessment creates receivable and revenue; collection settles receivable without double revenue",()=>{
  const gov=ledger();
  const assessed=gov.assessTax({
    eventId:"tax-assess-001",period:"2026-12",date:"2026-12-06",
    baseAmount:10000,rate:0.1,policyId:"POL-TAX-1",sourceRecordId:"SRC-TAX-BASE",
    approvalStatus:"owner_approved",decisionId:"D-TAX-1"
  });
  assert.equal(assessed.amount,1000);
  assert.equal(gov.snapshot().taxReceivable,1000);
  assert.equal(gov.snapshot().taxRevenue,1000);
  gov.collectTax({
    eventId:"tax-collect-001",period:"2026-12",date:"2026-12-07",
    amount:600,relatedEventId:"tax-assess-001",policyId:"POL-TAX-COLLECT-1",
    sourceRecordId:"SRC-TAX-RECEIPT",approvalStatus:"owner_approved",decisionId:"D-TAX-COLLECT-1"
  });
  const snap=gov.snapshot();
  assert.equal(snap.treasury,100600);
  assert.equal(snap.taxReceivable,400);
  assert.equal(snap.taxRevenue,1000);
  assert.equal(snap.balanceSheet.balanced,true);
});

test("tax collection cannot exceed an assessment or collect without lineage",()=>{
  const gov=ledger();
  assert.throws(()=>gov.collectTax(event({eventType:"tax_collected",amount:1,relatedEventId:"missing"})),error=>error instanceof FiscalError&&error.code==="TAX_RECEIVABLE_EXCEEDED");
  gov.assessTax({eventId:"tax-assess-002",period:"2026-12",date:"2026-12-06",baseAmount:1000,rate:0.1,policyId:"POL-TAX-1",sourceRecordId:"SRC-TAX-BASE-2",approvalStatus:"experimental"});
  assert.throws(()=>gov.collectTax({eventId:"tax-collect-002",eventType:"tax_collected",period:"2026-12",date:"2026-12-07",amount:101,relatedEventId:"tax-assess-002",policyId:"POL-TAX-COLLECT-1",sourceRecordId:"SRC-TAX-RECEIPT-2",approvalStatus:"experimental"}),error=>error.code==="TAX_RECEIVABLE_EXCEEDED");
});

test("experimental policy events are recorded but never runtime eligible",()=>{
  const gov=ledger();
  const posted=gov.postEvent(event({approvalStatus:"experimental",decisionId:null}));
  assert.equal(posted.runtimeEligible,false);
  assert.equal(gov.snapshot().subsidyExpense,1000);
  assert.equal(gov.snapshot().treasury,99000);
  assert.equal(gov.snapshot().balanceSheet.balanced,true);
});

test("owner-approved fiscal events require a decision identifier",()=>{
  const gov=ledger();
  assert.throws(()=>gov.postEvent(event({decisionId:null})),error=>error instanceof FiscalError&&error.code==="MISSING_DECISION_ID");
});

test("procurement and import payments create inventory assets, not immediate expenses",()=>{
  const gov=ledger();
  gov.postEvent(event({eventId:"procure-001",eventType:"procurement_paid",amount:5000,sourceRecordId:"SRC-PROCURE"}));
  gov.postEvent(event({eventId:"import-001",eventType:"import_paid",amount:7000,sourceRecordId:"SRC-IMPORT"}));
  const snap=gov.snapshot();
  assert.equal(snap.foodReserveInventory,5000);
  assert.equal(snap.importedInventory,7000);
  assert.equal(snap.subsidyExpense,0);
  assert.equal(snap.treasury,88000);
  assert.equal(snap.balanceSheet.balanced,true);
});

test("debt issuance, principal repayment and interest expense remain separate",()=>{
  const gov=ledger();
  gov.postEvent(event({eventId:"debt-issue-001",eventType:"debt_issued",amount:20000,sourceRecordId:"SRC-DEBT-ISSUE"}));
  gov.postEvent(event({eventId:"debt-repay-001",eventType:"debt_principal_repaid",amount:5000,sourceRecordId:"SRC-DEBT-REPAY"}));
  gov.postEvent(event({eventId:"interest-001",eventType:"interest_paid",amount:500,sourceRecordId:"SRC-INTEREST"}));
  const snap=gov.snapshot();
  assert.equal(snap.governmentDebt,15000);
  assert.equal(snap.interestExpense,500);
  assert.equal(snap.treasury,114500);
  assert.equal(snap.balanceSheet.balanced,true);
});

test("interest accrual and settlement use a payable liability",()=>{
  const gov=ledger();
  gov.postEvent(event({eventId:"interest-accrue-001",eventType:"interest_accrued",amount:300,sourceRecordId:"SRC-INT-ACCRUE"}));
  assert.equal(gov.snapshot().interestPayable,300);
  gov.postEvent(event({eventId:"interest-settle-001",eventType:"interest_settled",amount:300,sourceRecordId:"SRC-INT-SETTLE"}));
  assert.equal(gov.snapshot().interestPayable,0);
  assert.equal(gov.snapshot().interestExpense,300);
  assert.equal(gov.snapshot().balanceSheet.balanced,true);
});

test("insufficient treasury and excess debt repayment are rejected without posting",()=>{
  const gov=ledger();
  assert.throws(()=>gov.postEvent(event({eventId:"too-large",amount:100001})),error=>error.code==="INSUFFICIENT_TREASURY");
  assert.throws(()=>gov.postEvent(event({eventId:"debt-too-large",eventType:"debt_principal_repaid",amount:1})),error=>error.code==="DEBT_REPAYMENT_EXCEEDED");
  assert.equal(gov.snapshot().treasury,100000);
  assert.equal(gov.snapshot().eventCount,1);
});

test("event idempotency returns the original event and rejects changed payload",()=>{
  const gov=ledger();
  const first=gov.postEvent(event());
  const duplicate=gov.postEvent(event());
  assert.deepEqual(duplicate,first);
  assert.throws(()=>gov.postEvent(event({amount:2000})),error=>error.code==="IDEMPOTENCY_CONFLICT");
  assert.equal(gov.snapshot().eventCount,2);
});

test("closed accounting periods reject subsequent government postings",()=>{
  const gov=ledger();
  gov.closePeriod("2026-12");
  assert.throws(()=>gov.postEvent(event()),error=>error.code==="PERIOD_CLOSED");
});

test("invalid fractional amounts and unmatched tax assessment amounts are rejected",()=>{
  const gov=ledger();
  assert.throws(()=>gov.postEvent(event({amount:1.5})),error=>error.code==="INVALID_AMOUNT");
  assert.throws(()=>gov.postEvent(event({eventType:"tax_assessed",baseAmount:10000,rate:0.1,amount:999,sourceRecordId:"SRC-TAX"})),error=>error.code==="TAX_AMOUNT_MISMATCH");
});

test("inventory losses cannot exceed government reserve stock",()=>{
  const gov=ledger();
  assert.throws(()=>gov.postEvent(event({eventType:"inventory_loss",amount:1})),error=>error.code==="RESERVE_LOSS_EXCEEDED");
  gov.postEvent(event({eventId:"procure-stock",eventType:"procurement_paid",amount:1000,sourceRecordId:"SRC-STOCK"}));
  gov.postEvent(event({eventId:"stock-loss",eventType:"inventory_loss",amount:250,sourceRecordId:"SRC-LOSS"}));
  assert.equal(gov.snapshot().foodReserveInventory,750);
  assert.equal(gov.snapshot().inventoryLossExpense,250);
  assert.equal(gov.snapshot().balanceSheet.balanced,true);
});


test("tax refunds require collected-tax lineage and cannot exceed net collections",()=>{
  const gov=ledger();
  gov.assessTax({
    eventId:"tax-refund-assess-001",period:"2026-12",date:"2026-12-06",
    baseAmount:10000,rate:0.1,policyId:"POL-TAX-REFUND",sourceRecordId:"SRC-TAX-REFUND-BASE",
    approvalStatus:"owner_approved",decisionId:"D-TAX-REFUND"
  });
  assert.throws(()=>gov.refundTax({
    eventId:"tax-refund-before-collection",period:"2026-12",date:"2026-12-07",
    amount:1,relatedEventId:"tax-refund-assess-001",policyId:"POL-TAX-REFUND",
    sourceRecordId:"SRC-TAX-REFUND-1",approvalStatus:"owner_approved",decisionId:"D-TAX-REFUND"
  }),error=>error.code==="TAX_REFUND_EXCEEDS_COLLECTED");
  gov.collectTax({
    eventId:"tax-refund-collect-001",period:"2026-12",date:"2026-12-07",
    amount:600,relatedEventId:"tax-refund-assess-001",policyId:"POL-TAX-COLLECT",
    sourceRecordId:"SRC-TAX-REFUND-RECEIPT",approvalStatus:"owner_approved",decisionId:"D-TAX-COLLECT"
  });
  gov.refundTax({
    eventId:"tax-refund-post-001",period:"2026-12",date:"2026-12-08",
    amount:400,relatedEventId:"tax-refund-assess-001",policyId:"POL-TAX-REFUND",
    sourceRecordId:"SRC-TAX-REFUND-PAYMENT",approvalStatus:"owner_approved",decisionId:"D-TAX-REFUND"
  });
  assert.equal(gov.snapshot().treasury,100200);
  assert.equal(gov.snapshot().taxReceivable,400);
  assert.equal(gov.snapshot().taxRevenue,1000);
  assert.equal(gov.snapshot().taxRefunds,400);
  assert.equal(gov.snapshot().balanceSheet.balanced,true);
  assert.throws(()=>gov.refundTax({
    eventId:"tax-refund-over-001",period:"2026-12",date:"2026-12-09",
    amount:201,relatedEventId:"tax-refund-assess-001",policyId:"POL-TAX-REFUND",
    sourceRecordId:"SRC-TAX-REFUND-OVER",approvalStatus:"owner_approved",decisionId:"D-TAX-REFUND"
  }),error=>error.code==="TAX_REFUND_EXCEEDS_COLLECTED");
});

test("serialized fiscal ledger restores journals, tax receivables and closed periods",()=>{
  const gov=ledger();
  gov.assessTax({
    eventId:"persist-tax-assess-001",period:"2026-12",date:"2026-12-06",
    baseAmount:10000,rate:0.1,policyId:"POL-TAX-PERSIST",sourceRecordId:"SRC-TAX-PERSIST",
    approvalStatus:"owner_approved",decisionId:"D-TAX-PERSIST"
  });
  gov.collectTax({
    eventId:"persist-tax-collect-001",period:"2026-12",date:"2026-12-07",
    amount:400,relatedEventId:"persist-tax-assess-001",policyId:"POL-TAX-COLLECT-PERSIST",
    sourceRecordId:"SRC-TAX-RECEIPT-PERSIST",approvalStatus:"owner_approved",decisionId:"D-TAX-COLLECT-PERSIST"
  });
  gov.refundTax({
    eventId:"persist-tax-refund-001",period:"2026-12",date:"2026-12-08",
    amount:100,relatedEventId:"persist-tax-assess-001",policyId:"POL-TAX-REFUND-PERSIST",
    sourceRecordId:"SRC-TAX-REFUND-PERSIST",approvalStatus:"owner_approved",decisionId:"D-TAX-REFUND-PERSIST"
  });
  gov.postEvent(event({
    eventId:"persist-procurement-001",eventType:"procurement_paid",amount:2500,
    sourceRecordId:"SRC-PROCUREMENT-PERSIST"
  }));
  gov.closePeriod("2026-12");

  const serialized=gov.serialize();
  const restored=GovernmentFiscalLedger.restore(JSON.parse(JSON.stringify(serialized)));
  assert.deepEqual(restored.snapshot(),gov.snapshot());
  assert.deepEqual(restored.listEvents(),gov.listEvents());
  assert.throws(()=>restored.postEvent(event({
    eventId:"persist-after-close",period:"2026-12",sourceRecordId:"SRC-AFTER-CLOSE"
  })),error=>error.code==="PERIOD_CLOSED");
  assert.throws(()=>GovernmentFiscalLedger.restore({schemaVersion:1,events:[],closedPeriods:"2026-12"}),error=>error.code==="INVALID_SERIALIZED_STATE");
});
