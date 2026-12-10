/* Research-to-game price translation. Empirical observations are evidence inputs, never live game prices. */
(function(root){
  "use strict";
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
  const api=Object.freeze({translateResearchToGamePrice,regionalFactor});
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  root.AgroEconomicPriceTranslation=api;
})(typeof window!=="undefined"?window:globalThis);
