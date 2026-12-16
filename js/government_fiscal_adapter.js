/* Read-only bridge between the legacy national government state and the fiscal ledger.
 * Legacy reserve values are demand-index units, not verified physical inventory units.
 * This module deliberately does not post journals or mutate game state. */
(function(root){
  "use strict";

  function fail(code,message){const error=new Error(message);error.code=code;throw error;}
  function finiteNonNegative(value){return typeof value==="number"&&Number.isFinite(value)&&value>=0;}

  function summarizeOperationalTransactions(national){
    const government=national&&national.government||{};
    const available=Array.isArray(government.transactionEvents);
    const events=available?government.transactionEvents:[];
    const ids=new Set(),countsByType={},quantityIndexByType={},cashAmountByType={};
    let invalidCount=0,duplicateEventIds=0,missingSourceRecordCount=0,unpostedFiscalEventCount=0;
    events.forEach(event=>{
      if(!event||typeof event!=="object"||typeof event.eventId!=="string"||!event.eventId.trim()||
        !Number.isSafeInteger(event.eventDay)||event.eventDay<1||
        !["procurement","reserve_release","import"].includes(event.eventType)||
        typeof event.commodityId!=="string"||!event.commodityId||
        !finiteNonNegative(event.quantity)||event.quantity<=0||
        event.quantityUnit!=="legacy_monthly_demand_index"||
        event.quantityUnitStatus!=="unverified_game_index_unit"||
        !finiteNonNegative(event.cashAmount)||
        !finiteNonNegative(event.treasuryBefore)||!finiteNonNegative(event.treasuryAfter)||
        !Array.isArray(event.stockMovements)){
        invalidCount++;return;
      }
      if(ids.has(event.eventId))duplicateEventIds++;
      ids.add(event.eventId);
      const expectedCashDelta=event.eventType==="reserve_release"?0:event.cashAmount;
      if(Math.abs((event.treasuryBefore-event.treasuryAfter)-expectedCashDelta)>0.0001)invalidCount++;
      if(event.eventType==="import"){
        if(!Array.isArray(event.allocations)||Math.abs(event.allocations.reduce((sum,row)=>sum+(row&&finiteNonNegative(row.quantity)?row.quantity:0),0)-event.quantity)>0.000001)invalidCount++;
      }
      countsByType[event.eventType]=(countsByType[event.eventType]||0)+1;
      quantityIndexByType[event.eventType]=(quantityIndexByType[event.eventType]||0)+event.quantity;
      cashAmountByType[event.eventType]=(cashAmountByType[event.eventType]||0)+event.cashAmount;
      if(event.sourceRecordId==null)missingSourceRecordCount++;
      if(event.fiscalPostingStatus==="not_posted_read_only_audit_event")unpostedFiscalEventCount++;
    });
    return {
      available,eventCount:events.length,countsByType,quantityIndexByType,cashAmountByType,
      uniqueEventIdCount:ids.size,duplicateEventIds,invalidCount,missingSourceRecordCount,
      unpostedFiscalEventCount,
      quantityUnit:"legacy_monthly_demand_index",
      quantityUnitStatus:"unverified_game_index_unit",
      currency:null,currencyStatus:"legacy_treasury_currency_unverified",
      sourceLineageStatus:missingSourceRecordCount?"missing_supplier_invoice_import_declaration_or_source_record":"not_verified",
      integrityStatus:invalidCount||duplicateEventIds?"invalid":"structurally_valid_legacy_trace"
    };
  }

  function buildReconciliationReport(input){
    const x=input||{};
    const national=x.nationalSnapshot;
    const provinces=Array.isArray(x.provinceSnapshots)?x.provinceSnapshots:[];
    if(!national||!national.government||!finiteNonNegative(national.government.treasury)){
      fail("INVALID_NATIONAL_SNAPSHOT","A national snapshot with a non-negative legacy treasury is required.");
    }
    const quantitiesByCommodity={},provinceIds=new Set();
    provinces.forEach(province=>{
      if(!province||typeof province.id!=="string"||!province.id.trim()||!province.reserve||typeof province.reserve!=="object"||Array.isArray(province.reserve)){
        fail("INVALID_PROVINCE_SNAPSHOT","Every province snapshot must include an id and reserve map.");
      }
      if(provinceIds.has(province.id)) fail("DUPLICATE_PROVINCE_SNAPSHOT","Province snapshot IDs must be unique: "+province.id);
      provinceIds.add(province.id);
      Object.keys(province.reserve).forEach(commodityId=>{
        const quantity=province.reserve[commodityId];
        if(!finiteNonNegative(quantity)) fail("INVALID_RESERVE_QUANTITY","Legacy reserve index must be finite and non-negative: "+province.id+"/"+commodityId);
        quantitiesByCommodity[commodityId]=(quantitiesByCommodity[commodityId]||0)+quantity;
      });
    });
    const operationalTransactions=summarizeOperationalTransactions(national);
    const fiscal=x.fiscalSnapshot||null;
    const fiscalTreasury=fiscal&&finiteNonNegative(fiscal.treasury)?fiscal.treasury:null;
    const legacyCurrency=typeof x.legacyCurrency==="string"&&x.legacyCurrency.trim()?x.legacyCurrency.trim():null;
    const fiscalCurrency=fiscal&&typeof fiscal.currency==="string"&&fiscal.currency.trim()?fiscal.currency.trim():null;
    const currenciesMatch=!!legacyCurrency&&!!fiscalCurrency&&legacyCurrency===fiscalCurrency;
    const cashDelta=fiscalTreasury!==null&&currenciesMatch?fiscalTreasury-national.government.treasury:null;
    const reserveLines=Object.keys(quantitiesByCommodity).sort().map(commodityId=>({
      commodityId,legacyIndexAmount:quantitiesByCommodity[commodityId],
      physicalQuantityVerified:false,
      valuationStatus:quantitiesByCommodity[commodityId]>0?"not_valued_unit_and_cost_basis_unverified":"no_positive_legacy_reserve_index"
    }));
    const hasPositiveReserve=reserveLines.some(row=>row.legacyIndexAmount>0);
    const blockers=[
      "legacy_opening_treasury_requires_owner_source_and_approval",
      "legacy_treasury_currency_not_verified",
      "currency_minor_unit_and_fractional_cost_policy_not_approved",
      "legacy_government_transaction_source_lineage_unverified",
      "reserve_release_distribution_cost_basis_and_fiscal_postings_not_supported"
    ];
    if(hasPositiveReserve) blockers.splice(3,0,"legacy_reserve_unit_and_lot_lineage_not_defined");
    if(!operationalTransactions.available)blockers.push("legacy_government_transaction_trace_not_available");
    if(operationalTransactions.invalidCount||operationalTransactions.duplicateEventIds)blockers.push("legacy_transaction_trace_integrity_failed");
    if(fiscalTreasury!==null&&!currenciesMatch) blockers.push("cash_comparison_blocked_until_currencies_are_verified_and_match");
    const reconciliationStatus=fiscalTreasury===null?"fiscal_ledger_snapshot_not_supplied":
      !currenciesMatch?"cash_comparison_blocked_currency_unverified":
      cashDelta!==0?"cash_difference_detected":"cash_balanced_but_reserve_semantics_unreconciled";
    return Object.freeze({
      schemaVersion:2,
      mode:"read_only_reconciliation",
      activationReady:false,
      legacyTreasury:{
        amount:national.government.treasury,
        currency:legacyCurrency,
        source:"AgroNationalEconomy.snapshot().government.treasury",
        approvalStatus:"owner_approval_required",
        fractionalAmountPresent:!Number.isInteger(national.government.treasury)
      },
      fiscalTreasury:{amount:fiscalTreasury,currency:fiscalCurrency},
      cashComparison:{status:fiscalTreasury===null?"not_requested":!currenciesMatch?"blocked_currency_unverified":"comparable"},
      cashDelta,
      operationalTransactions:Object.freeze(operationalTransactions),
      reserveInventory:{
        measurementBasis:"legacy_monthly_demand_index",
        unit:"unverified_game_index_unit",
        physicalQuantityVerified:false,
        costValuationEligible:false,
        quantitiesByCommodity:Object.freeze(Object.assign({},quantitiesByCommodity)),
        lines:Object.freeze(reserveLines),
        totalQuantity:null,
        valuationStatus:hasPositiveReserve?"not_valued_unit_and_cost_basis_unverified":"no_positive_legacy_reserve_index"
      },
      reconciliationStatus,
      blockers:Object.freeze(blockers)
    });
  }

  function inspectRuntime(options){
    const api=root.AgroNationalEconomy;
    if(!api||typeof api.snapshot!=="function"||typeof api.provinceSnapshot!=="function"||!Array.isArray(api.provinces)){
      fail("NATIONAL_ECONOMY_UNAVAILABLE","AgroNationalEconomy with snapshot, provinceSnapshot and provinces must be loaded before inspection.");
    }
    const nationalSnapshot=api.snapshot();
    const provinceSnapshots=api.provinces.map(province=>province&&api.provinceSnapshot(province.id));
    return buildReconciliationReport({
      nationalSnapshot,provinceSnapshots,
      legacyCurrency:options&&options.legacyCurrency,
      fiscalSnapshot:options&&options.fiscalSnapshot||null
    });
  }

  function assertActivationReady(report){
    if(!report||report.activationReady!==true){
      const blockers=report&&Array.isArray(report.blockers)?report.blockers:["reconciliation_report_missing"];
      const error=new Error("Fiscal adapter activation is blocked: "+blockers.join(", "));
      error.code="FISCAL_ADAPTER_ACTIVATION_BLOCKED";
      error.blockers=blockers.slice();
      throw error;
    }
    return true;
  }

  const api=Object.freeze({version:"1.2.0",buildReconciliationReport,inspectRuntime,assertActivationReady});
  root.AgroGovernmentFiscalAdapter=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
