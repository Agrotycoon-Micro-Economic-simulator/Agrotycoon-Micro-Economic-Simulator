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
    let stockMovementMismatchCount=0,nominalValueMismatchCount=0,missingTransactionDocumentCount=0,transactionDocumentReferenceCount=0;
    let invalidCount=0,duplicateEventIds=0,missingSourceRecordCount=0,unpostedFiscalEventCount=0;
    events.forEach(event=>{
      if(!event||typeof event!=="object"||typeof event.eventId!=="string"||!event.eventId.trim()||
        !Number.isSafeInteger(event.eventDay)||event.eventDay<1||
        !["procurement","reserve_release","import"].includes(event.eventType)||
        typeof event.commodityId!=="string"||!event.commodityId||
        (["procurement","reserve_release"].includes(event.eventType)&&(typeof event.provinceId!=="string"||!event.provinceId))||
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
      if(["procurement","import"].includes(event.eventType)){
        const expectedNominal=event.quantity*event.unitPrice;
        const tolerance=Math.max(0.000001,Math.abs(expectedNominal)*1e-9);
        if(!finiteNonNegative(event.unitPrice)||event.unitPrice<=0||!Number.isFinite(expectedNominal)||
          Math.abs(event.cashAmount-expectedNominal)>tolerance){invalidCount++;nominalValueMismatchCount++;}
      }
      const expectedMovement={
        procurement:["regional_market_inventory","government_reserve"],
        reserve_release:["government_reserve","regional_market_inventory"],
        import:["external_import_source_unverified","regional_market_inventory"]
      }[event.eventType];
      const movement=event.stockMovements.length===1?event.stockMovements[0]:null;
      if(!movement||movement.from!==expectedMovement[0]||movement.to!==expectedMovement[1]||
        !finiteNonNegative(movement.quantity)||Math.abs(movement.quantity-event.quantity)>0.000001||
        movement.quantityUnit!==event.quantityUnit){invalidCount++;stockMovementMismatchCount++;}
      if(event.eventType==="import"){
        if(!Array.isArray(event.allocations)||Math.abs(event.allocations.reduce((sum,row)=>sum+(row&&finiteNonNegative(row.quantity)?row.quantity:0),0)-event.quantity)>0.000001)invalidCount++;
      }
      countsByType[event.eventType]=(countsByType[event.eventType]||0)+1;
      quantityIndexByType[event.eventType]=(quantityIndexByType[event.eventType]||0)+event.quantity;
      cashAmountByType[event.eventType]=(cashAmountByType[event.eventType]||0)+event.cashAmount;
      if(event.sourceRecordId==null)missingSourceRecordCount++;
      if(["procurement","import"].includes(event.eventType)){
        const documentIds=Array.isArray(event.transactionDocumentIds)?event.transactionDocumentIds:[];
        if(!documentIds.length)missingTransactionDocumentCount++;
        else transactionDocumentReferenceCount+=documentIds.length;
      }
      if(event.fiscalPostingStatus==="not_posted_read_only_audit_event")unpostedFiscalEventCount++;
    });
    return {
      available,eventCount:events.length,countsByType,quantityIndexByType,cashAmountByType,
      uniqueEventIdCount:ids.size,duplicateEventIds,invalidCount,stockMovementMismatchCount,nominalValueMismatchCount,missingSourceRecordCount,
      unpostedFiscalEventCount,missingTransactionDocumentCount,transactionDocumentReferenceCount,
      transactionDocumentCoverageStatus:missingTransactionDocumentCount?"missing_for_procurement_or_import":"references_present_not_verified",
      quantityUnit:"legacy_monthly_demand_index",
      quantityUnitStatus:"unverified_game_index_unit",
      currency:null,currencyStatus:"legacy_treasury_currency_unverified",
      sourceLineageStatus:missingSourceRecordCount||missingTransactionDocumentCount?"missing_supplier_invoice_import_declaration_or_source_record":"references_present_not_verified",
      integrityStatus:invalidCount||duplicateEventIds?"invalid":"structurally_valid_legacy_trace"
    };
  }

  function buildReserveQuantityRollForward(national,provinces,operationalTransactions){
    const events=national&&national.government&&Array.isArray(national.government.transactionEvents)
      ?national.government.transactionEvents:[];
    const rows=new Map();
    const keyOf=(provinceId,commodityId)=>String(provinceId)+"|"+String(commodityId);
    const ensureRow=(provinceId,commodityId)=>{
      const key=keyOf(provinceId,commodityId);
      if(!rows.has(key))rows.set(key,{
        provinceId:String(provinceId),commodityId:String(commodityId),
        tracedProcurementIndex:0,tracedReleaseIndex:0,closingReserveIndex:null,
        traceEventCount:0,unattributedQuantityResidual:null,status:"closing_reserve_snapshot_missing"
      });
      return rows.get(key);
    };
    events.forEach(event=>{
      if(!event||!["procurement","reserve_release"].includes(event.eventType))return;
      if(typeof event.provinceId!=="string"||!event.provinceId||typeof event.commodityId!=="string"||!event.commodityId)return;
      const row=ensureRow(event.provinceId,event.commodityId);
      if(event.eventType==="procurement")row.tracedProcurementIndex+=event.quantity;
      else row.tracedReleaseIndex+=event.quantity;
      row.traceEventCount++;
    });
    (Array.isArray(provinces)?provinces:[]).forEach(province=>{
      if(!province||typeof province.id!=="string"||!province.reserve||typeof province.reserve!=="object")return;
      Object.keys(province.reserve).forEach(commodityId=>{
        ensureRow(province.id,commodityId).closingReserveIndex=province.reserve[commodityId];
      });
    });
    const traceBlocked=!!(operationalTransactions&&(
      operationalTransactions.invalidCount||operationalTransactions.duplicateEventIds
    ));
    const output=Array.from(rows.values()).sort((a,b)=>
      a.provinceId.localeCompare(b.provinceId)||a.commodityId.localeCompare(b.commodityId)
    );
    let negativeResidualCount=0,missingClosingCount=0,unattributedResidualCount=0;
    output.forEach(row=>{
      if(traceBlocked){row.status="blocked_invalid_or_duplicate_trace";return;}
      if(row.closingReserveIndex===null){missingClosingCount++;row.status="closing_reserve_snapshot_missing";return;}
      const residual=row.closingReserveIndex-row.tracedProcurementIndex+row.tracedReleaseIndex;
      row.unattributedQuantityResidual=Math.abs(residual)<0.000001?0:residual;
      if(residual < -0.000001){
        negativeResidualCount++;
        row.status="negative_residual_trace_or_history_incomplete";
      }else if(row.traceEventCount===0){
        unattributedResidualCount++;
        row.status="no_reserve_trace_for_current_balance";
      }else{
        unattributedResidualCount++;
        row.status="unattributed_residual_not_source_verified";
      }
    });
    return {
      measurementBasis:"legacy_monthly_demand_index",
      unit:"unverified_game_index_unit",
      physicalQuantityVerified:false,
      costValuationEligible:false,
      formula:"closing_reserve_index - traced_procurement_index + traced_release_index",
      rows:output,
      rowCount:output.length,
      negativeResidualCount,
      missingClosingCount,
      unattributedResidualCount,
      integrityStatus:traceBlocked?"blocked_invalid_or_duplicate_trace":"read_only_quantity_residuals_only",
      interpretation:"Residual is an unattributed quantity in the legacy index scale. It is not proof of opening stock, physical quantity, a source lot, FIFO cost, or an asset value. Historical transactions before trace coverage may be included."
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
    const reserveQuantityRollForward=buildReserveQuantityRollForward(national,provinces,operationalTransactions);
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
    if(reserveQuantityRollForward.negativeResidualCount)blockers.push("reserve_quantity_roll_forward_negative_residual_trace_or_history_incomplete");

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
      reserveQuantityRollForward:Object.freeze(reserveQuantityRollForward),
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

  const api=Object.freeze({version:"1.3.0",buildReconciliationReport,inspectRuntime,assertActivationReady});
  root.AgroGovernmentFiscalAdapter=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
