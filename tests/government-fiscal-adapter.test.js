const test=require("node:test");
const assert=require("node:assert/strict");
const {
  buildReconciliationReport,
  inspectRuntime,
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

test("legacy reserve state is explicitly classified as an unverified demand index, not physical stock",()=>{
  const report=buildReconciliationReport(input());
  assert.deepEqual({...report.reserveInventory.quantitiesByCommodity},{padi:200,jagung:50});
  assert.equal(report.reserveInventory.measurementBasis,"legacy_monthly_demand_index");
  assert.equal(report.reserveInventory.unit,"unverified_game_index_unit");
  assert.equal(report.reserveInventory.physicalQuantityVerified,false);
  assert.equal(report.reserveInventory.costValuationEligible,false);
  assert.equal(report.reserveInventory.totalQuantity,null);
  assert.equal(report.reserveInventory.valuationStatus,"not_valued_unit_and_cost_basis_unverified");
  assert.equal(report.activationReady,false);
  assert.ok(report.blockers.includes("legacy_reserve_unit_and_lot_lineage_not_defined"));
});

test("legacy opening treasury remains unapproved and fractional cash is surfaced",()=>{
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:100000.25}},
    provinceSnapshots:[]
  }));
  assert.equal(report.legacyTreasury.amount,100000.25);
  assert.equal(report.legacyTreasury.currency,null);
  assert.equal(report.legacyTreasury.approvalStatus,"owner_approval_required");
  assert.equal(report.legacyTreasury.fractionalAmountPresent,true);
  assert.ok(report.blockers.includes("legacy_opening_treasury_requires_owner_source_and_approval"));
  assert.ok(report.blockers.includes("legacy_treasury_currency_not_verified"));
  assert.ok(report.blockers.includes("currency_minor_unit_and_fractional_cost_policy_not_approved"));
});

test("cash comparison is performed only when both currencies are explicitly verified and equal",()=>{
  const comparable=buildReconciliationReport(input({
    legacyCurrency:"IDR",
    fiscalSnapshot:{treasury:99000,currency:"IDR"}
  }));
  assert.equal(comparable.cashDelta,-1000);
  assert.equal(comparable.cashComparison.status,"comparable");
  assert.equal(comparable.reconciliationStatus,"cash_difference_detected");

  const mismatch=buildReconciliationReport(input({
    legacyCurrency:"IDR",
    fiscalSnapshot:{treasury:100000,currency:"COIN"}
  }));
  assert.equal(mismatch.cashDelta,null);
  assert.equal(mismatch.cashComparison.status,"blocked_currency_unverified");
  assert.equal(mismatch.reconciliationStatus,"cash_comparison_blocked_currency_unverified");
  assert.ok(mismatch.blockers.includes("cash_comparison_blocked_until_currencies_are_verified_and_match"));
});

test("matching cash balances still cannot activate while reserve units and lots are unresolved",()=>{
  const report=buildReconciliationReport(input({
    legacyCurrency:"IDR",
    fiscalSnapshot:{treasury:100000,currency:"IDR"}
  }));
  assert.equal(report.cashDelta,0);
  assert.equal(report.reconciliationStatus,"cash_balanced_but_reserve_semantics_unreconciled");
  assert.throws(()=>assertActivationReady(report),error=>
    error.code==="FISCAL_ADAPTER_ACTIVATION_BLOCKED"&&
    error.blockers.includes("legacy_reserve_unit_and_lot_lineage_not_defined")
  );
});

test("invalid reserve index values are rejected rather than coerced to zero",()=>{
  assert.throws(()=>buildReconciliationReport(input({
    provinceSnapshots:[{id:"lampung",reserve:{padi:null}}]
  })),error=>error.code==="INVALID_RESERVE_QUANTITY");
});

test("duplicate province snapshots are rejected to prevent double aggregation",()=>{
  assert.throws(()=>buildReconciliationReport(input({
    provinceSnapshots:[
      {id:"lampung",reserve:{padi:10}},
      {id:"lampung",reserve:{padi:10}}
    ]
  })),error=>error.code==="DUPLICATE_PROVINCE_SNAPSHOT");
});

test("reconciliation inspection does not mutate supplied snapshots",()=>{
  const source=input();
  const before=JSON.stringify(source);
  buildReconciliationReport(source);
  assert.equal(JSON.stringify(source),before);
});

test("runtime inspection reads the existing national economy API without posting or mutation",()=>{
  const prior=globalThis.AgroNationalEconomy;
  const state={government:{treasury:5000}};
  globalThis.AgroNationalEconomy={
    snapshot:()=>({government:{treasury:state.government.treasury}}),
    provinces:[{id:"lampung"},{id:"aceh"}],
    provinceSnapshot:id=>({id,reserve:{padi:id==="lampung"?25:15}})
  };
  try{
    const report=inspectRuntime();
    assert.equal(report.legacyTreasury.amount,5000);
    assert.deepEqual({...report.reserveInventory.quantitiesByCommodity},{padi:40});
    assert.equal(report.reserveInventory.physicalQuantityVerified,false);
    assert.equal(state.government.treasury,5000);
  }finally{
    if(prior===undefined) delete globalThis.AgroNationalEconomy;
    else globalThis.AgroNationalEconomy=prior;
  }
});

test("missing national or malformed province snapshots are rejected",()=>{
  assert.throws(()=>buildReconciliationReport({provinceSnapshots:[]}),error=>error.code==="INVALID_NATIONAL_SNAPSHOT");
  assert.throws(()=>buildReconciliationReport({
    nationalSnapshot:{government:{treasury:1}},
    provinceSnapshots:[{id:"lampung"}]
  }),error=>error.code==="INVALID_PROVINCE_SNAPSHOT");
});

test("missing runtime economy API is rejected with a specific error",()=>{
  const prior=globalThis.AgroNationalEconomy;
  try{
    delete globalThis.AgroNationalEconomy;
    assert.throws(()=>inspectRuntime(),error=>error.code==="NATIONAL_ECONOMY_UNAVAILABLE");
  }finally{
    if(prior!==undefined) globalThis.AgroNationalEconomy=prior;
  }
});

test("operational transaction trace is summarized without treating legacy values as verified cash or stock",()=>{
  const procurement={
    eventId:"government:procurement:1:lampung:padi",eventType:"procurement",eventDay:1,
    provinceId:"lampung",commodityId:"padi",quantity:12.5,quantityUnit:"legacy_monthly_demand_index",
    quantityUnitStatus:"unverified_game_index_unit",unitPrice:100,cashAmount:1250,
    cashCurrency:null,cashUnit:"legacy_treasury_unit_unverified",treasuryBefore:100000,treasuryAfter:98750,
    stockMovements:[{from:"regional_market_inventory",to:"government_reserve",quantity:12.5,quantityUnit:"legacy_monthly_demand_index"}],
    sourceRecordId:null,fiscalPostingStatus:"not_posted_read_only_audit_event"
  };
  const release={
    eventId:"government:reserve-release:2:lampung:padi",eventType:"reserve_release",eventDay:2,
    provinceId:"lampung",commodityId:"padi",quantity:3,quantityUnit:"legacy_monthly_demand_index",
    quantityUnitStatus:"unverified_game_index_unit",cashAmount:0,cashCurrency:null,
    treasuryBefore:98750,treasuryAfter:98750,
    stockMovements:[{from:"government_reserve",to:"regional_market_inventory",quantity:3,quantityUnit:"legacy_monthly_demand_index"}],
    sourceRecordId:null,fiscalPostingStatus:"not_posted_read_only_audit_event"
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:98750,transactionEvents:[procurement,release]}},
    provinceSnapshots:[]
  }));
  assert.deepEqual({...report.operationalTransactions.countsByType},{procurement:1,reserve_release:1});
  assert.equal(report.operationalTransactions.eventCount,2);
  assert.equal(report.operationalTransactions.quantityUnitStatus,"unverified_game_index_unit");
  assert.equal(report.operationalTransactions.currency,null);
  assert.equal(report.operationalTransactions.missingSourceRecordCount,2);
  assert.equal(report.operationalTransactions.missingTransactionDocumentCount,1);
  assert.equal(report.operationalTransactions.transactionDocumentCoverageStatus,"missing_for_procurement_or_import");
  assert.equal(report.operationalTransactions.unpostedFiscalEventCount,2);
  assert.equal(report.operationalTransactions.integrityStatus,"structurally_valid_legacy_trace");
  assert.ok(report.blockers.includes("legacy_government_transaction_source_lineage_unverified"));
});

test("duplicate or arithmetically inconsistent operational transaction events block trace integrity",()=>{
  const event={
    eventId:"government:import:1:padi",eventType:"import",eventDay:1,commodityId:"padi",
    quantity:10,quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",unitPrice:10,
    cashAmount:100,cashCurrency:null,treasuryBefore:1000,treasuryAfter:850,
    allocations:[{provinceId:"lampung",quantity:10}],
    stockMovements:[{from:"external_import_source_unverified",to:"regional_market_inventory",quantity:10,quantityUnit:"legacy_monthly_demand_index"}],
    sourceRecordId:null,fiscalPostingStatus:"not_posted_read_only_audit_event"
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:850,transactionEvents:[event,event]}},
    provinceSnapshots:[]
  }));
  assert.equal(report.operationalTransactions.duplicateEventIds,1);
  assert.equal(report.operationalTransactions.invalidCount,2);
  assert.equal(report.operationalTransactions.integrityStatus,"invalid");
  assert.ok(report.blockers.includes("legacy_transaction_trace_integrity_failed"));
});



test("reserve quantity roll-forward exposes only an unattributed legacy-index residual",()=>{
  const procurement={
    eventId:"government:procurement:10:lampung:padi",eventType:"procurement",eventDay:10,
    provinceId:"lampung",commodityId:"padi",quantity:12.5,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",unitPrice:100,
    cashAmount:1250,treasuryBefore:100000,treasuryAfter:98750,
    stockMovements:[{from:"regional_market_inventory",to:"government_reserve",quantity:12.5,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const release={
    eventId:"government:reserve-release:11:lampung:padi",eventType:"reserve_release",eventDay:11,
    provinceId:"lampung",commodityId:"padi",quantity:3,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",
    cashAmount:0,treasuryBefore:98750,treasuryAfter:98750,
    stockMovements:[{from:"government_reserve",to:"regional_market_inventory",quantity:3,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:98750,transactionEvents:[procurement,release]}},
    provinceSnapshots:[{id:"lampung",reserve:{padi:109.5}}]
  }));
  const row=report.reserveQuantityRollForward.rows.find(item=>item.provinceId==="lampung"&&item.commodityId==="padi");
  assert.ok(row);
  assert.equal(row.tracedProcurementIndex,12.5);
  assert.equal(row.tracedReleaseIndex,3);
  assert.equal(row.closingReserveIndex,109.5);
  assert.equal(row.unattributedQuantityResidual,100);
  assert.equal(row.status,"unattributed_residual_not_source_verified");
  assert.equal(report.reserveQuantityRollForward.unit,"unverified_game_index_unit");
  assert.equal(report.reserveQuantityRollForward.physicalQuantityVerified,false);
  assert.equal(report.reserveQuantityRollForward.costValuationEligible,false);
  assert.equal(report.reserveQuantityRollForward.rows.length,1);
});

test("reserve quantity roll-forward preserves missing closing stock as unknown",()=>{
  const event={
    eventId:"government:reserve-release:12:lampung:padi",eventType:"reserve_release",eventDay:12,
    provinceId:"lampung",commodityId:"padi",quantity:2,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",
    cashAmount:0,treasuryBefore:1000,treasuryAfter:1000,
    stockMovements:[{from:"government_reserve",to:"regional_market_inventory",quantity:2,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:1000,transactionEvents:[event]}},
    provinceSnapshots:[{id:"lampung",reserve:{}}]
  }));
  const row=report.reserveQuantityRollForward.rows[0];
  assert.equal(row.closingReserveIndex,null);
  assert.equal(row.unattributedQuantityResidual,null);
  assert.equal(row.status,"closing_reserve_snapshot_missing");
  assert.equal(report.reserveQuantityRollForward.missingClosingCount,1);
});

test("invalid stock movement direction blocks reserve quantity roll-forward",()=>{
  const event={
    eventId:"government:reserve-release:13:lampung:padi",eventType:"reserve_release",eventDay:13,
    provinceId:"lampung",commodityId:"padi",quantity:2,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",
    cashAmount:0,treasuryBefore:1000,treasuryAfter:1000,
    stockMovements:[{from:"regional_market_inventory",to:"government_reserve",quantity:2,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:1000,transactionEvents:[event]}},
    provinceSnapshots:[{id:"lampung",reserve:{padi:5}}]
  }));
  assert.equal(report.operationalTransactions.stockMovementMismatchCount,1);
  assert.equal(report.operationalTransactions.integrityStatus,"invalid");
  assert.equal(report.reserveQuantityRollForward.integrityStatus,"blocked_invalid_or_duplicate_trace");
  assert.equal(report.reserveQuantityRollForward.rows[0].unattributedQuantityResidual,null);
  assert.ok(report.blockers.includes("legacy_transaction_trace_integrity_failed"));
});


test("procurement and import traces require nominal cash to equal quantity times unit price",()=>{
  const procurement={
    eventId:"government:procurement:20:lampung:padi",eventType:"procurement",eventDay:20,
    provinceId:"lampung",commodityId:"padi",quantity:2,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",
    unitPrice:50,cashAmount:99,treasuryBefore:1000,treasuryAfter:901,
    stockMovements:[{from:"regional_market_inventory",to:"government_reserve",quantity:2,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const imported={
    eventId:"government:import:20:padi",eventType:"import",eventDay:20,
    commodityId:"padi",quantity:3,
    quantityUnit:"legacy_monthly_demand_index",quantityUnitStatus:"unverified_game_index_unit",
    cashAmount:30,treasuryBefore:901,treasuryAfter:871,
    allocations:[{provinceId:"lampung",quantity:3}],
    stockMovements:[{from:"external_import_source_unverified",to:"regional_market_inventory",quantity:3,quantityUnit:"legacy_monthly_demand_index"}]
  };
  const report=buildReconciliationReport(input({
    nationalSnapshot:{government:{treasury:871,transactionEvents:[procurement,imported]}},
    provinceSnapshots:[{id:"lampung",reserve:{padi:10}}]
  }));
  assert.equal(report.operationalTransactions.nominalValueMismatchCount,2);
  assert.equal(report.operationalTransactions.invalidCount,2);
  assert.equal(report.operationalTransactions.integrityStatus,"invalid");
  assert.ok(report.blockers.includes("legacy_transaction_trace_integrity_failed"));
});

test("transaction document IDs are counted as references but never assumed verified",()=>{
  const procurement={
    eventId:"government:procurement:reference-only",eventType:"procurement",eventDay:1,
    provinceId:"lampung",commodityId:"padi",quantity:2,quantityUnit:"legacy_monthly_demand_index",
    quantityUnitStatus:"unverified_game_index_unit",unitPrice:3,cashAmount:6,treasuryBefore:100,treasuryAfter:94,
    stockMovements:[{from:"regional_market_inventory",to:"government_reserve",quantity:2,quantityUnit:"legacy_monthly_demand_index"}],
    sourceRecordId:"SRC-REF-ONLY",transactionDocumentIds:["PO-REF-ONLY"],fiscalPostingStatus:"not_posted_read_only_audit_event"
  };
  const report=api.buildReconciliationReport({
    nationalSnapshot:{government:{treasury:94,transactionEvents:[procurement]}},
    provinceSnapshots:[{id:"lampung",reserve:{padi:2}}]
  });
  assert.equal(report.operationalTransactions.transactionDocumentReferenceCount,1);
  assert.equal(report.operationalTransactions.missingTransactionDocumentCount,0);
  assert.equal(report.operationalTransactions.transactionDocumentCoverageStatus,"references_present_not_verified");
  assert.equal(report.operationalTransactions.sourceLineageStatus,"references_present_not_verified");
});
