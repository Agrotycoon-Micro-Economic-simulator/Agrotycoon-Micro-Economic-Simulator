/* Runtime bridge for researched market-stage observations.
 * Reference data calibrates and explains the market; it never silently overwrites
 * endogenous prices, owner-locked prices, physical inventory, or accounting.
 */
(function(root){
  "use strict";
  const STAGES=["producer","middleman","processorPurchase","wholesale","distributionMarket","factory","direct","retailConsumer"];
  const SOURCE_STATUSES=new Set(["official_observation","official_historical_observation","official_reference","owner_verified_field_price","game_parameter","missing"]);
  const clone=value=>value==null?value:JSON.parse(JSON.stringify(value));
  const finitePrice=value=>typeof value==="number"&&Number.isFinite(value)&&value>0;
  function normalizeObservation(row,stage,commodityId){
    if(!row||typeof row!=="object")return null;
    const value=Number(row.value);
    const status=String(row.type||row.status||"missing");
    if(!SOURCE_STATUSES.has(status))return null;
    const missing=status==="missing"||row.value==null;
    if(!missing&&!finitePrice(value))return null;
    const observation={
      commodityId,stage,value:missing?null:value,unit:row.unit||null,
      period:row.period||null,geography:row.geography||row.geographicScope||null,
      source:row.source||row.sourceLabel||null,sourceUrl:row.sourceUrl||null,
      evidenceStatus:status,frequency:row.frequency||null,
      qualityStatus:row.qualityStatus||null,note:row.note||null
    };
    const units=root.AgroCommodityUnits;
    if(!missing&&stage==="producer"&&units&&typeof units.normalizeProducerQuoteToKg==="function"&&observation.unit){
      const match=String(observation.unit).match(/^Rp\/(.+)$/i);
      if(match){
        const normalized=units.normalizeProducerQuoteToKg(commodityId,value);
        if(normalized.ok&&String(match[1]).trim().toLowerCase()===String(normalized.inputUnit).trim().toLowerCase()){
          observation.normalizedPricePerKg=normalized.pricePerKg;
          observation.normalizedUnit="Rp/kg";
          observation.normalizationStatus="exact_source_transaction_unit_conversion";
          observation.productForm=normalized.productForm;
        }
      }
    }
    return Object.freeze(observation);
  }
  function collect(){
    const data=root.MARKET_CHAIN_DATA||{};
    const observations=[];
    (Array.isArray(data.rows)?data.rows:[]).forEach(row=>{
      if(!row||!row.id)return;
      STAGES.forEach(stage=>{
        const value=row[stage];
        if(!value||typeof value!=="object")return;
        const observation=normalizeObservation(value,stage,String(row.id));
        if(observation)observations.push(observation);
      });
    });
    (Array.isArray(data.officialSnapshots)?data.officialSnapshots:[]).forEach(row=>{
      if(!row||!row.commodityId||!row.stage)return;
      const observation=normalizeObservation({
        value:row.value,unit:row.unit,period:row.period,geographicScope:row.geographicScope,
        source:row.source,sourceUrl:row.sourceUrl,type:row.status,note:row.note
      },String(row.stage),String(row.commodityId));
      if(observation)observations.push(observation);
    });
    return observations;
  }
  function build(){
    const observations=collect();
    const byCommodity=Object.create(null);
    observations.forEach(row=>{
      (byCommodity[row.commodityId]||(byCommodity[row.commodityId]=[])).push(row);
    });
    Object.keys(byCommodity).forEach(id=>{
      byCommodity[id].sort((a,b)=>String(a.stage).localeCompare(String(b.stage))||String(a.period||"").localeCompare(String(b.period||"")));
      Object.freeze(byCommodity[id]);
    });
    const catalog=root.MARKET_ENGINE&&Array.isArray(root.MARKET_ENGINE.catalog)?root.MARKET_ENGINE.catalog:[];
    const mappedIds=new Set(catalog.map(item=>String(item.id)));
    const mappedCount=observations.filter(row=>mappedIds.has(row.commodityId)).length;
    const summary={
      observationCount:observations.length,
      commodityCount:Object.keys(byCommodity).length,
      mappedObservationCount:mappedCount,
      mappedCommodityCount:Object.keys(byCommodity).filter(id=>mappedIds.has(id)).length,
      catalogCount:catalog.length,
      stageCounts:Object.fromEntries(STAGES.map(stage=>[stage,observations.filter(row=>row.stage===stage).length])),
      missingStageCount:observations.filter(row=>row.value===null).length,
      gameParameterCount:observations.filter(row=>row.evidenceStatus==="game_parameter").length,
      ownerVerifiedCount:observations.filter(row=>row.evidenceStatus==="owner_verified_field_price").length,
      officialObservationCount:observations.filter(row=>row.evidenceStatus==="official_observation").length,
      historicalObservationCount:observations.filter(row=>row.evidenceStatus==="official_historical_observation").length
    };
    catalog.forEach(item=>{
      const rows=byCommodity[item.id]||[];
      item.marketReference=Object.freeze({
        observations:rows,
        stages:Object.freeze(Object.fromEntries(STAGES.map(stage=>[stage,rows.filter(row=>row.stage===stage)]))),
        hasSourceObservation:rows.some(row=>row.evidenceStatus==="official_observation"||row.evidenceStatus==="official_historical_observation"||row.evidenceStatus==="official_reference"),
        referenceOnly:true
      });
    });
    return {observations:Object.freeze(observations),byCommodity:Object.freeze(byCommodity),summary:Object.freeze(summary)};
  }
  let state=build();
  function refresh(){state=build();return clone(state.summary);}
  function getObservations(commodityId,stage){
    const rows=commodityId?(state.byCommodity[String(commodityId)]||[]):state.observations;
    return clone(stage?rows.filter(row=>row.stage===String(stage)):rows);
  }
  function getStageQuote(commodityId,stage,options){
    const opts=options||{};
    const rows=getObservations(commodityId,stage).filter(row=>row.value!==null);
    const eligible=rows.filter(row=>{
      if(opts.includeGameParameters!==true&&row.evidenceStatus==="game_parameter")return false;
      if(opts.includeHistorical!==true&&row.evidenceStatus==="official_historical_observation")return false;
      if(opts.includeOwnerVerified!==true&&row.evidenceStatus==="owner_verified_field_price")return false;
      if(opts.includeReference!==true&&row.evidenceStatus==="official_reference")return false;
      return true;
    });
    if(!eligible.length)return null;
    eligible.sort((a,b)=>String(b.period||"").localeCompare(String(a.period||"")));
    return eligible[0];
  }
  function audit(){
    const s=state.summary;
    return Object.assign({},clone(s),{
      catalogReferenceCoverage: s.catalogCount? s.mappedCommodityCount+"/"+s.catalogCount:"catalog_unavailable",
      dynamicPricesOverwritten:false,
      inventoryConverted:false,
      unknownStagesRemainNull:true,
      sourceSnapshotsAreNotLive:true
    });
  }
  const api={version:"1.0.0",stages:Object.freeze(STAGES.slice()),refresh,getObservations,getStageQuote,audit};
  root.AgroMarketReferences=api;
  if(root.MARKET_ENGINE)root.MARKET_ENGINE.references=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
