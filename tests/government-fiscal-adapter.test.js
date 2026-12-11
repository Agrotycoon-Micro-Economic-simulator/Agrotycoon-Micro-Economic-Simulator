const test=require("node:test");
const assert=require("node:assert/strict");
const {
  buildReconciliationReport,
  assertActivationReady
}=require("../js/government_fiscal_adapter.js");

function input(overrides={}){
  return {
    nationalSnapshot:{government:{treasury:100000}},
    provinceSnapshots:[
      {id:"lampung",reserve:{padi:125.5,jagung:40}},
      {id:"aceh",reserve:{padi:74.5,jagung:10}}
    ],
    ...overrides
  };
}

test("legacy reserve quantities aggregate by commodity without cross-unit total",()=>{
  const report=buildReconciliationReport(input());
  assert.deepEqual({...report.reserveInventory.quantitiesByCommodity},{padi:200,jagung:50});
  assert.equal(report.reserveInventory.totalQuantity,null);
  assert.equal(report.reserveInventory.valuationStatus,"missing_cost_basis");
  assert.equal(report.activationReady,false);
});

test("legacy opening treasury remains explicitly unapproved and fractional cash is surfaced",()=>{
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:100000.25}},
    provinceSnapshots:[]
  }));
  assert.equal(report.legacyTreasury.amount,100000.25);
  assert.equal(report.legacyTreasury.approvalStatus,"owner_approval_required");
  assert.equal(report.legacyTreasury.fractionalAmountPresent,true);
  assert.ok(report.blockers.includes("legacy_opening_treasury_requires_owner_source_and_approval"));
  assert.ok(report.blockers.includes("currency_minor_unit_and_fractional_cost_policy_not_approved"));
});

test("cash comparison is diagnostic only and does not authorize activation",()=>{
  const report=buildReconciliationReport(input({
    fiscalSnapshot:{treasury:99000,currency:"COIN"}
  }));
  assert.equal(report.cashDelta,-1000);
  assert.equal(report.reconciliationStatus,"cash_difference_detected");
  assert.equal(report.activationReady,false);
});

test("cash-balanced ledgers still cannot activate while reserve valuation is missing",()=>{
  const report=buildReconciliationReport(input({
    fiscalSnapshot:{treasury:100000,currency:"COIN"}
  }));
  assert.equal(report.cashDelta,0);
  assert.equal(report.reconciliationStatus,"cash_balanced_but_inventory_unreconciled");
  assert.throws(()=>assertActivationReady(report),error=>
    error.code==="FISCAL_ADAPTER_ACTIVATION_BLOCKED"&&
    error.blockers.includes("opening_reserve_lots_have_no_verified_cost_basis")
  );
});

test("invalid reserve quantities are rejected rather than coerced to zero",()=>{
  assert.throws(()=>buildReconciliationReport(input({
    provinceSnapshots:[{id:"lampung",reserve:{padi:null}}]
  })),error=>error.code==="INVALID_RESERVE_QUANTITY");
});

test("reconciliation inspection does not mutate supplied snapshots",()=>{
  const source=input();
  const before=JSON.stringify(source);
  buildReconciliationReport(source);
  assert.equal(JSON.stringify(source),before);
});

test("missing national or province snapshot is rejected",()=>{
  assert.throws(()=>buildReconciliationReport({provinceSnapshots:[]}),error=>error.code==="INVALID_NATIONAL_SNAPSHOT");
  assert.throws(()=>buildReconciliationReport({
    nationalSnapshot:{government:{treasury:1}},
    provinceSnapshots:[{id:"lampung"}]
  }),error=>error.code==="INVALID_PROVINCE_SNAPSHOT");
});
