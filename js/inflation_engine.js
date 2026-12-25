/* Inflation measurement engine.
 * Measures approved in-game price observations; it does not set or mutate market prices.
 * No default basket, weights, imputation, or research-to-runtime promotion is provided.
 */
(function(root){
  "use strict";
  const approvalResolverApi=root.AgroOwnerApprovalResolver||(typeof module!=="undefined"&&module.exports?require("./owner_approval_resolver.js"):null);
  const approvalResolver=approvalResolverApi&&typeof approvalResolverApi.createResolver==="function"?approvalResolverApi.createResolver():null;

  const INDEX_TYPES=Object.freeze({
    cpi_headline:"includedInHeadline",
    cpi_core:"includedInCore",
    ppi_input:"includedInPpi"
  });
  const round6=value=>Math.round(value*1e6)/1e6;
  const nonBlank=value=>typeof value==="string"&&value.trim().length>0;
  const positive=value=>typeof value==="number"&&Number.isFinite(value)&&value>0;

  function validateIndexInput(input){
    const errors=[];
    if(!input||typeof input!=="object"||Array.isArray(input)) return {ok:false,errors:["input must be an object"]};
    for(const key of ["regionId","basketId","basePeriod","currentPeriod"]){
      if(!nonBlank(input[key])) errors.push(key+" must be a non-empty string");
    }
    if(input.basePeriod===input.currentPeriod) errors.push("basePeriod and currentPeriod must differ");
    if(!Number.isSafeInteger(input.periodOrdinal)||input.periodOrdinal<0) errors.push("periodOrdinal must be a non-negative integer");
    if(!Object.prototype.hasOwnProperty.call(INDEX_TYPES,input.indexType)) errors.push("unsupported indexType");
    if(!["pending","owner_approved"].includes(input.basketApprovalStatus)) errors.push("basketApprovalStatus must be pending or owner_approved");
    if(!["preview","approved"].includes(input.priceObservationStatus)) errors.push("priceObservationStatus must be preview or approved");
    if(input.basketApprovalStatus==="owner_approved"&&!nonBlank(input.decisionId)) errors.push("owner_approved basket requires decisionId");
    if(!Array.isArray(input.basket)||input.basket.length===0) errors.push("basket must be a non-empty array");
    return {ok:errors.length===0,errors};
  }

  function calculateLaspeyresIndex(input){
    const validation=validateIndexInput(input);
    if(!validation.ok) throw new Error("Invalid inflation index input: "+validation.errors.join("; "));
    const flag=INDEX_TYPES[input.indexType];
    const ids=new Set();
    let baseExpenditure=0,currentExpenditure=0;
    const includedItemIds=[],excludedItemIds=[],weights={};
    input.basket.forEach((item,index)=>{
      if(!item||typeof item!=="object"||Array.isArray(item)) throw new Error("Invalid basket item at index "+index);
      if(!nonBlank(item.itemId)) throw new Error("Basket item requires itemId at index "+index);
      if(ids.has(item.itemId)) throw new Error("Duplicate basket itemId: "+item.itemId);
      ids.add(item.itemId);
      if(typeof item[flag]!=="boolean") throw new Error(item.itemId+" requires explicit "+flag+" boolean");
      if(!nonBlank(item.category)) throw new Error(item.itemId+" requires category");
      for(const key of ["unit","sourceRecordId","baseObservationId","currentObservationId"]){
        if(!nonBlank(item[key])) throw new Error(item.itemId+" requires "+key+" provenance");
      }
      if(!["preview","approved"].includes(item.priceObservationStatus)) throw new Error(item.itemId+" requires explicit priceObservationStatus");
      if(!positive(item.basePrice)||!positive(item.currentPrice)||!positive(item.baseQuantity)){
        throw new Error(item.itemId+" requires positive basePrice, currentPrice and baseQuantity");
      }
      if(item[flag]){
        const base=item.basePrice*item.baseQuantity;
        const current=item.currentPrice*item.baseQuantity;
        if(!Number.isFinite(base)||!Number.isFinite(current)||base<=0||current<=0) throw new Error(item.itemId+" expenditure overflow");
        baseExpenditure+=base;
        currentExpenditure+=current;
        includedItemIds.push(item.itemId);
      }else excludedItemIds.push(item.itemId);
    });
    if(!positive(baseExpenditure)||!positive(currentExpenditure)) throw new Error("Selected basket has no positive expenditure coverage");
    input.basket.forEach(item=>{
      if(item[flag]) weights[item.itemId]=round6((item.basePrice*item.baseQuantity)/baseExpenditure);
    });
    const index=round6((currentExpenditure/baseExpenditure)*100);
    const allPricesApproved=input.basket.every(item=>item.priceObservationStatus==="approved");
    const approvalDate=input.approvalDate||(/^\\d{4}-\\d{2}$/.test(input.currentPeriod)?input.currentPeriod+"-01":null);
    const approvalResolution=approvalResolver?approvalResolver.resolveDecision({decisionId:input.decisionId,scope:{parameterId:"inflation_basket",basketId:input.basketId,regionId:input.regionId,indexType:input.indexType},asOf:approvalDate}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};
    const runtimeEligible=input.basketApprovalStatus==="owner_approved"&&input.priceObservationStatus==="approved"&&allPricesApproved&&approvalResolution.eligible===true;
    return Object.freeze({
      regionId:input.regionId,basketId:input.basketId,indexType:input.indexType,
      basePeriod:input.basePeriod,currentPeriod:input.currentPeriod,periodOrdinal:input.periodOrdinal,
      index,baseExpenditure:round6(baseExpenditure),currentExpenditure:round6(currentExpenditure),
      includedItemIds:Object.freeze(includedItemIds),excludedItemIds:Object.freeze(excludedItemIds),
      weights:Object.freeze(weights),basketApprovalStatus:input.basketApprovalStatus,
      priceObservationStatus:input.priceObservationStatus,decisionId:input.decisionId||null,approvalResolution,
      runtimeEligible,promotionStatus:runtimeEligible?"approved_measurement":"preview_only",
      method:"laspeyres_fixed_base_quantity",imputation:"none"
    });
  }

  function calculateInflationRates(observations){
    if(!Array.isArray(observations)) throw new Error("observations must be an array");
    const groups=new Map();
    observations.forEach((item,index)=>{
      if(!item||typeof item!=="object"||!nonBlank(item.regionId)||!nonBlank(item.basketId)||
         !Object.prototype.hasOwnProperty.call(INDEX_TYPES,item.indexType)||
         !Number.isSafeInteger(item.periodOrdinal)||item.periodOrdinal<0||!positive(item.index)){
        throw new Error("Invalid index observation at index "+index);
      }
      const key=[item.regionId,item.basketId,item.indexType].join("|");
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(item);
    });
    const result=[];
    groups.forEach((rows)=>{
      rows.sort((a,b)=>a.periodOrdinal-b.periodOrdinal);
      const byPeriod=new Map();
      rows.forEach(row=>{
        if(byPeriod.has(row.periodOrdinal)) throw new Error("Duplicate index observation period: "+row.periodOrdinal);
        byPeriod.set(row.periodOrdinal,row);
      });
      rows.forEach(row=>{
        const priorMonth=byPeriod.get(row.periodOrdinal-1)||null;
        const priorYear=byPeriod.get(row.periodOrdinal-12)||null;
        const momRate=priorMonth?round6((row.index/priorMonth.index-1)*100):null;
        const yoyRate=priorYear?round6((row.index/priorYear.index-1)*100):null;
        result.push(Object.freeze({
          regionId:row.regionId,basketId:row.basketId,indexType:row.indexType,
          period:row.currentPeriod||row.period,periodOrdinal:row.periodOrdinal,index:row.index,
          monthOnMonthPercent:momRate,yearOnYearPercent:yoyRate,
          monthOnMonthStatus:priorMonth?"calculated":"insufficient_exact_prior_month",
          yearOnYearStatus:priorYear?"calculated":"insufficient_exact_prior_year",
          runtimeEligible:row.runtimeEligible===true
        }));
      });
    });
    return result.sort((a,b)=>a.regionId.localeCompare(b.regionId)||a.indexType.localeCompare(b.indexType)||a.periodOrdinal-b.periodOrdinal);
  }

  const api=Object.freeze({
    version:"1.0.0",
    indexTypes:INDEX_TYPES,
    validateIndexInput,
    calculateLaspeyresIndex,
    calculateInflationRates
  });
  root.AgroInflationEngine=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
