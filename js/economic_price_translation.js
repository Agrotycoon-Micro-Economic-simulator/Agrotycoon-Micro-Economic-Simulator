/* Research-to-game price translation. Empirical observations are evidence inputs, never live game prices. */
(function(root){
  "use strict";
  const approvalResolverApi=root.AgroOwnerApprovalResolver||(typeof module!=="undefined"&&module.exports?require("./owner_approval_resolver.js"):null);
  const approvalResolver=approvalResolverApi&&typeof approvalResolverApi.createResolver==="function"?approvalResolverApi.createResolver():null;
  const positive=n=>typeof n==="number"&&Number.isFinite(n)&&n>0;
  const round=n=>Math.round(n);
  function translateResearchToGamePrice(empirical, design){
    if(!empirical||empirical.ok!==true||empirical.status!=="empirical_observed_range") throw new Error("Verified empirical evidence is required.");
    const d=design||{};
    if(!positive(d.gameAnchorPrice)) throw new Error("An independently defined gameAnchorPrice is required.");
    const factors=["regionalFactor","qualityFactor","logisticsFactor","marketFactor"];
    const values={};
    for(const key of factors){
      const v=d[key]==null?1:Number(d[key]);
      if(!positive(v)) throw new Error("Invalid "+key);
      values[key]=v;
    }
    const lowFactor=d.initialLowFactor==null?0.72:Number(d.initialLowFactor);
    const highFactor=d.initialHighFactor==null?1.42:Number(d.initialHighFactor);
    if(!positive(lowFactor)||!positive(highFactor)||lowFactor>highFactor) throw new Error("Invalid initial game range factors.");
    const multiplier=factors.reduce((acc,key)=>acc*values[key],1);
    const anchor=round(d.gameAnchorPrice*multiplier);
    const floor=Math.max(1,round(anchor*lowFactor));
    const ceiling=Math.max(floor,round(anchor*highFactor));
    return Object.freeze({
      ok:true,commodityId:empirical.commodityId,gameAnchorPrice:round(d.gameAnchorPrice),
      initialPrice:Math.min(ceiling,Math.max(floor,anchor)),floor,ceiling,
      status:"game_price_translated_from_research_and_game_design",
      empiricalReference:Object.freeze({
        floor:empirical.floor,ceiling:empirical.ceiling,unit:empirical.unit,
        marketStage:empirical.marketStage,geography:empirical.geography,period:empirical.period,
        observationCount:empirical.observationCount,sourceIds:Object.freeze((empirical.sourceIds||[]).slice())
      }),
      translation:Object.freeze({
        regionalFactor:values.regionalFactor,qualityFactor:values.qualityFactor,
        logisticsFactor:values.logisticsFactor,marketFactor:values.marketFactor,
        initialLowFactor:lowFactor,initialHighFactor:highFactor,
        empiricalValuesCopiedAsGamePrice:false
      })
    });
  }
  function regionalFactor(regionalObservation,nationalObservation){
    if(!regionalObservation||!nationalObservation) throw new Error("Both regional and national observations are required.");
    const fields=["commodityId","unit","marketStage","period"];
    for(const key of fields){
      if(String(regionalObservation[key]).toLowerCase()!==String(nationalObservation[key]).toLowerCase()) throw new Error("Regional comparison mismatch: "+key);
    }
    if(regionalObservation.qualityStatus!=="verified"||nationalObservation.qualityStatus!=="verified"||
       !positive(regionalObservation.value)||!positive(nationalObservation.value)) throw new Error("Verified comparable observations are required.");
    return regionalObservation.value/nationalObservation.value;
  }
  // Generic evidence-to-game parameter translation within the existing translator.
  // Inputs must already be normalized to the same indicator/unit/denominator/comparisonKey.
  function translateEvidenceToGameParameter(evidence, design){
    const rows=Array.isArray(evidence)?evidence:[]; const d=design||{};
    if(!rows.length) throw new Error("At least one evidence input is required.");
    if(typeof d.parameterId!=="string"||!d.parameterId.trim()) throw new Error("parameterId is required.");
    if(!positive(d.gameFactor)) throw new Error("A positive gameFactor is required.");
    const low=d.lowerFactor==null?0.8:Number(d.lowerFactor), high=d.upperFactor==null?1.25:Number(d.upperFactor);
    if(!positive(low)||!positive(high)||low>high) throw new Error("Invalid game parameter bounds.");
    const first=rows[0];
    if(!first||typeof first.indicator!=="string"||!first.indicator||typeof first.unit!=="string"||!first.unit||typeof first.denominator!=="string"||!first.denominator||typeof first.comparisonKey!=="string"||!first.comparisonKey) throw new Error("Normalized indicator, unit, denominator and comparisonKey are required.");
    const allowedEvidenceClasses=new Set(["official_observation","official_statistic","empirical_observation","derived_from_source","derived_indicator","owner_business_record","owner_manual_calculation","technical_demonstration","secondary_claim"]);
    const ids=new Set(); let weightTotal=0, weightedValue=0;
    rows.forEach((row,index)=>{
      if(!row||typeof row.sourceId!=="string"||!row.sourceId.trim()||ids.has(row.sourceId)) throw new Error("Each evidence sourceId must be unique and non-empty.");
      ids.add(row.sourceId);
      if(row.indicator!==first.indicator||row.unit!==first.unit||row.denominator!==first.denominator||row.comparisonKey!==first.comparisonKey) throw new Error("Evidence comparability mismatch at index "+index+".");
      if(typeof row.value!=="number"||!Number.isFinite(row.value)||row.value<0||row.value===0&&d.allowZero!==true) throw new Error("Evidence value must be non-negative and finite at index "+index+".");
      if(typeof row.sourceLocator!=="string"||!row.sourceLocator.trim()) throw new Error("Evidence sourceLocator is required at index "+index+".");
      if(typeof row.evidenceClass!=="string"||!allowedEvidenceClasses.has(row.evidenceClass)) throw new Error("Evidence evidenceClass is unsupported or not empirical at index "+index+".");
      if(!["verified","corroborated","owner_confirmed"].includes(row.validationStatus)) throw new Error("Evidence validationStatus is not eligible at index "+index+".");
      if(typeof row.weight!=="number"||!Number.isFinite(row.weight)||row.weight<0) throw new Error("Evidence weight must be non-negative and finite at index "+index+".");
      weightTotal+=row.weight; weightedValue+=row.value*row.weight;
    });
    if(Math.abs(weightTotal-1)>1e-9) throw new Error("Evidence weights must sum to 1.");
    const referenceValue=weightedValue/weightTotal, gameValue=round(referenceValue*d.gameFactor);
    const floor=Math.max(d.allowZero===true?0:1,round(gameValue*low)), ceiling=Math.max(floor,round(gameValue*high));
    const approvalResolution=approvalResolver?approvalResolver.resolveDecision({decisionId:d.decisionId||d.approvalId,scope:{parameterId:d.parameterId,indicator:first.indicator,unit:first.unit,denominator:first.denominator,comparisonKey:first.comparisonKey},asOf:d.effectiveDate}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};
    return Object.freeze({ok:true,parameterId:d.parameterId,indicator:first.indicator,unit:first.unit,denominator:first.denominator,referenceValue,gameValue,floor,ceiling,status:"evidence_derived_game_parameter_preview",
      evidence:Object.freeze(rows.map(row=>Object.freeze({sourceId:row.sourceId,sourceLocator:row.sourceLocator,evidenceClass:row.evidenceClass,validationStatus:row.validationStatus,weight:row.weight,value:row.value}))),
      translation:Object.freeze({gameFactor:d.gameFactor,lowerFactor:low,upperFactor:high,method:"weighted_mean_of_comparable_normalized_evidence_then_game_factor",ownerApproved:d.ownerApproved===true,approvalId:typeof d.approvalId==="string"&&d.approvalId.trim()?d.approvalId:null,approvalResolution,runtimeEligible:approvalResolution.eligible===true&&d.runtimeGate==="approved_parameter",empiricalObservationMutated:false})});
  }
  const api=Object.freeze({translateResearchToGamePrice,regionalFactor,translateEvidenceToGameParameter});
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  root.AgroEconomicPriceTranslation=api;
})(typeof window!=="undefined"?window:globalThis);
