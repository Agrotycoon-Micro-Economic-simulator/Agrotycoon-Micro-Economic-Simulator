/* 60-commodity research/game-price evidence crosswalk.
 * Research evidence remains immutable. This registry does not overwrite game prices.
 * A commodity is translation-ready only after a comparable observation and an
 * independently approved game anchor are both present.
 */
(function(root){
  "use strict";
  const evidenceByCommodity={
    kelapa:{status:"empirical_reference_available",sourceKeys:["coconutOutlook"],unit:"Rp/butir",marketStage:"producer_and_consumer_separate",period:"2002-2024",note:"Use 2024 producer Rp3,422/butir and consumer Rp6,061/butir as separate historical series; owner game anchor Rp3,500 is a separate game parameter."},
    jagung:{status:"empirical_reference_available",sourceKeys:["bapanas","maizeNationalDemand","regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"producer_or_consumer_by_series",period:"2025-2026",note:"Regional table labels jagung as JPK producer quote; do not merge with consumer-stage commodities or dry/wet product forms."},
    padi:{status:"empirical_reference_available",sourceKeys:["riceNationalFoodDemand"],unit:"kg gabah/modul 4 m2; national balance in tonne",marketStage:"farm_output_and_national_balance",period:"2024-2025",note:"Keep gabah GKG, rice output and household rice demand as distinct product forms and scopes."},
    cabai_merah:{status:"empirical_reference_available",sourceKeys:["bps"],unit:"Rp/kg",marketStage:"producer",period:"2024",note:"BPS SEP 2024 producer observation and cost reference exist; recipe HPP and regional price calibration remain separate."},
    cabai_rawit:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference; not a producer quote."},
    bawang_merah:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    bawang_putih:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    kedelai:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    ayam_pedaging:{status:"partial_empirical_reference",sourceKeys:["poultryPopulation2025","feedPrices"],unit:"tonne/year output; Rp/kg feed",marketStage:"annual_output_and_input_cost",period:"2025-2026",note:"Annual meat output and feed quotes are not live-bird price or per-kg carcass price; unit economics incomplete."},
    ayam_petelur:{status:"partial_empirical_reference",sourceKeys:["poultryPopulation2025","feedPrices"],unit:"tonne/year output; Rp/kg feed",marketStage:"annual_output_and_input_cost",period:"2025-2026",note:"Egg output and layer-feed quotes do not establish complete egg farm HPP."},
    sapi_potong:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price or carcass conversion."},
    kambing:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price."},
    domba:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price."},
    lele:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps"],unit:"tonne/year",marketStage:"annual_aquaculture_output",period:"2024",note:"Annual output is not daily marketable stock or a price observation."},
    nila:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps"],unit:"tonne/year",marketStage:"annual_aquaculture_output",period:"2024",note:"Annual output is not daily marketable stock or a price observation."},
    gurami:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps"],unit:"tonne/year",marketStage:"annual_aquaculture_output",period:"2024",note:"KKP/BPS series conflict is preserved; annual output is not price."},
    patin:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps"],unit:"tonne/year",marketStage:"annual_aquaculture_output",period:"2024",note:"KKP/BPS series conflict is preserved; annual output is not price."}
  };
  const defaultEvidence=Object.freeze({status:"butuh_riset_lanjutan",sourceKeys:[],unit:null,marketStage:null,period:null,note:"Belum ada observasi empiris yang lolos kontrak komoditas, satuan, tahap pasar, wilayah dan periode untuk item ini."});
  function buildCrosswalk(catalog){
    if(!Array.isArray(catalog)) throw new TypeError("Commodity catalog must be an array.");
    const seen=new Set();
    const rows=catalog.map(item=>{
      if(!item||!item.id||seen.has(item.id)) throw new Error("Missing or duplicate commodity id.");
      seen.add(item.id);
      const evidence=evidenceByCommodity[item.id]||defaultEvidence;
      const anchor=Number(item.basePrice);
      const unitReference=item.marketUnitReference&&typeof item.marketUnitReference==="object"?item.marketUnitReference:null;
      const unitEvidence=unitReference?Object.freeze({
        unit:unitReference.unit||null,
        productForm:unitReference.productForm||null,
        status:unitReference.status||item.marketUnitStatus||"unknown",
        source:unitReference.source||null,
        period:unitReference.period||null,
        evidenceLinks:Object.freeze(Array.isArray(unitReference.evidenceLinks)?unitReference.evidenceLinks.slice():[])
      }):null;
      const unitApi=root.AgroCommodityUnits||null;
      const quantityContract=unitApi&&typeof unitApi.getQuantityContract==="function"
        ?unitApi.getQuantityContract(item.id):null;
      const agronomyRegistry=unitApi&&unitApi.agronomyProductionUnitRegistry
        ?unitApi.agronomyProductionUnitRegistry:{};
      const agronomyEvidence=agronomyRegistry[item.id]||null;
      return Object.freeze({
        commodityId:item.id,name:item.name,category:item.category,
        gameAnchorPrice:Number.isFinite(anchor)&&anchor>0?anchor:null,
        gameAnchorStatus:item.id==="kelapa"?"owner_defined_game_parameter":"legacy_game_anchor_requires_independent_review",
        gameBoundsStatus:item.marketBoundsStatus||"unknown",
        empiricalEvidenceStatus:evidence.status,sourceKeys:Object.freeze(evidence.sourceKeys.slice()),
        empiricalUnit:evidence.unit,marketStage:evidence.marketStage,period:evidence.period,
        marketUnitStatus:item.marketUnitStatus||"butuh_riset_lanjutan",
        marketUnitEvidence:unitEvidence,
        quantityContract:quantityContract?Object.freeze(Object.assign({},quantityContract)):null,
        quantityScaleStatus:item.quantityScaleStatus||"unconverted_legacy_simulation_index",
        agronomyEvidenceStatus:item.agronomyEvidenceStatus||"butuh_riset_lanjutan",
        agronomyProductionEvidence:agronomyEvidence?Object.freeze(Object.assign({},agronomyEvidence)):null,
        translationReady:false,
        blockingReason:"Independent game anchor approval plus like-for-like verified price observations and unit calibration are required.",
        note:evidence.note
      });
    });
    return Object.freeze({schemaVersion:1,commodityCount:rows.length,translationReadyCount:0,
      evidenceAvailableCount:rows.filter(x=>x.empiricalEvidenceStatus==="empirical_reference_available").length,
      partialEvidenceCount:rows.filter(x=>x.empiricalEvidenceStatus==="partial_empirical_reference").length,
      researchGapCount:rows.filter(x=>x.empiricalEvidenceStatus==="butuh_riset_lanjutan").length,
      marketUnitReferenceCount:rows.filter(x=>x.marketUnitEvidence).length,
      missingMarketUnitReferenceCount:rows.filter(x=>!x.marketUnitEvidence).length,
      agronomyProductionUnitReferenceCount:rows.filter(x=>x.agronomyProductionEvidence).length,
      physicalInventoryConversionEnabledCount:rows.filter(x=>x.quantityContract&&x.quantityContract.conversionStatus==="verified"&&Number.isFinite(x.quantityContract.conversionFactor)&&x.quantityContract.conversionFactor>0).length,
      rows:Object.freeze(rows)});
  }
  const catalog=typeof COMMODITIES!=="undefined"&&Array.isArray(COMMODITIES)?COMMODITIES:[];
  const api=Object.freeze({buildCrosswalk,defaultEvidence,evidenceByCommodity:Object.freeze(evidenceByCommodity),
    snapshot:catalog.length?buildCrosswalk(catalog):null});
  root.AgroCommodityEvidenceCrosswalk=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
