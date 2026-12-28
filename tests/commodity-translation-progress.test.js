const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

function loadCrosswalk(){
  const context=vm.createContext({});
  context.window=context;
  for(const file of ["data.js","commodities.js","market_engine.js","real_economic_data.js","livestock_cost_structure.js","economic_price_translation.js","market_chain.js","market_prices.js","market_reference.js","commodity_evidence_crosswalk.js"]){
    vm.runInContext(fs.readFileSync(path.join(__dirname,"..","js",file),"utf8"),context,{filename:file});
  }
  return context.AgroCommodityEvidenceCrosswalk.snapshot;
}

test("translation progress distinguishes translated evidence previews from fully approved Tier 1-4 models",()=>{
  const result=loadCrosswalk();
  const progress=result.translationWorkSummary;
  assert.equal(result.commodityCount,60);
  assert.equal(result.rows.length,60);
  console.log("COMMODITY_TRANSLATION_PROGRESS",JSON.stringify(progress));
  assert.equal(result.translationReadyCount,0);
  assert.equal(progress.researchProfileMappedCommodityCount,result.commodityCount);
  assert.equal(progress.sourceKeyLinkedCommodityCount,55);
  assert.equal(progress.sourceKeyUnlinkedCommodityIds.length,5);
  assert.ok(progress.researchToModelPreviewCommodityCount>0);
  assert.ok(progress.gamePricePreviewCommodityCount>0);
  assert.equal(progress.fullyValidatedTier1To4CommodityCount,0);
  assert.equal(progress.ownerApprovalPendingCommodityCount,progress.gamePricePreviewCommodityCount);
  assert.equal(result.rows.filter(row=>row.researchTranslationArtifactAvailable).length,progress.researchToModelPreviewCommodityCount);
  assert.equal(result.rows.filter(row=>row.gamePricePreviewAvailable).length,progress.gamePricePreviewCommodityCount);
  for(const row of result.rows){
    assert.equal(row.translationReady,false);
    assert.ok(["game_price_translation_preview_available","research_to_model_translation_preview_available","research_mapped_translation_pending","research_gap"].includes(row.translationWorkStatus));
  }
});
