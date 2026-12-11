/* Read-only bridge between the legacy national government state and the fiscal ledger.
 * This module deliberately does not post journals or mutate game state. */
(function(root){
  "use strict";

  function fail(code,message){const error=new Error(message);error.code=code;throw error;}
  function finiteNonNegative(value){return typeof value==="number"&&Number.isFinite(value)&&value>=0;}

  function buildReconciliationReport(input){
    const x=input||{};
    const national=x.nationalSnapshot;
    const provinces=Array.isArray(x.provinceSnapshots)?x.provinceSnapshots:[];
    if(!national||!national.government||!finiteNonNegative(national.government.treasury)){
      fail("INVALID_NATIONAL_SNAPSHOT","A national snapshot with a non-negative legacy treasury is required.");
    }
    const quantitiesByCommodity={};
    provinces.forEach(province=>{
      if(!province||typeof province.id!=="string"||!province.reserve||typeof province.reserve!=="object"){
        fail("INVALID_PROVINCE_SNAPSHOT","Every province snapshot must include an id and reserve map.");
      }
      Object.keys(province.reserve).forEach(commodityId=>{
        const quantity=province.reserve[commodityId];
        if(!finiteNonNegative(quantity)) fail("INVALID_RESERVE_QUANTITY","Reserve quantity must be finite and non-negative: "+province.id+"/"+commodityId);
        quantitiesByCommodity[commodityId]=(quantitiesByCommodity[commodityId]||0)+quantity;
      });
    });
    const fiscal=x.fiscalSnapshot||null;
    const fiscalTreasury=fiscal&&finiteNonNegative(fiscal.treasury)?fiscal.treasury:null;
    const reserveLines=Object.keys(quantitiesByCommodity).sort().map(commodityId=>({
      commodityId,quantity:quantitiesByCommodity[commodityId],
      valuationStatus:quantitiesByCommodity[commodityId]>0?"missing_cost_basis":"no_opening_stock"
    }));
    const hasOpeningStock=reserveLines.some(row=>row.quantity>0);
    const cashDelta=fiscalTreasury===null?null:fiscalTreasury-national.government.treasury;
    const blockers=[
      "legacy_opening_treasury_requires_owner_source_and_approval",
      "currency_minor_unit_and_fractional_cost_policy_not_approved",
      "legacy_procurement_and_import_events_not_yet_eventized",
      "reserve_release_and_distribution_postings_not_supported"
    ];
    if(hasOpeningStock) blockers.splice(1,0,"opening_reserve_lots_have_no_verified_cost_basis");
    return Object.freeze({
      schemaVersion:1,
      mode:"read_only_reconciliation",
      activationReady:false,
      legacyTreasury:{
        amount:national.government.treasury,
        source:"AgroNationalEconomy.snapshot().government.treasury",
        approvalStatus:"owner_approval_required",
        fractionalAmountPresent:!Number.isInteger(national.government.treasury)
      },
      fiscalTreasury:{amount:fiscalTreasury,currency:fiscal&&fiscal.currency||null},
      cashDelta,
      reserveInventory:{
        quantitiesByCommodity:Object.freeze(Object.assign({},quantitiesByCommodity)),
        lines:Object.freeze(reserveLines),
        totalQuantity:null,
        valuationStatus:hasOpeningStock?"missing_cost_basis":"no_opening_stock"
      },
      reconciliationStatus:fiscalTreasury===null?"fiscal_ledger_snapshot_not_supplied":cashDelta===0?"cash_balanced_but_inventory_unreconciled":"cash_difference_detected",
      blockers:Object.freeze(blockers)
    });
  }

  function inspectRuntime(options){
    const api=root.AgroNationalEconomy;
    if(!api||typeof api.snapshot!=="function"||typeof api.provinceSnapshot!=="function"){
      fail("NATIONAL_ECONOMY_UNAVAILABLE","AgroNationalEconomy must be loaded before inspecting fiscal reconciliation.");
    }
    const nationalSnapshot=api.snapshot();
    const provinceSnapshots=api.provinces.map(province=>api.provinceSnapshot(province.id));
    return buildReconciliationReport({
      nationalSnapshot,provinceSnapshots,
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

  const api=Object.freeze({version:"1.0.0",buildReconciliationReport,inspectRuntime,assertActivationReady});
  root.AgroGovernmentFiscalAdapter=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
