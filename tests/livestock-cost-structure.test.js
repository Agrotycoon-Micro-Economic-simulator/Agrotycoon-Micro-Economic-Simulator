const test=require("node:test");
const assert=require("node:assert/strict");
const path=require("node:path");
const vm=require("node:vm");
const fs=require("node:fs");

function load(){
  const context=vm.createContext({});
  context.window=context;
  for(const file of ["real_economic_data.js","livestock_cost_structure.js","unit_economics.js","data.js","commodities.js","market_engine.js","economic_price_translation.js","market_chain.js","market_prices.js","market_reference.js","commodity_evidence_crosswalk.js"]){
    vm.runInContext(fs.readFileSync(path.join(__dirname,"..","js",file),"utf8"),context,{filename:file});
  }
  return context;
}

test("official 2024 livestock cost profiles are mapped only to compatible catalogue forms",()=>{
  const c=load(), api=c.AgroLivestockCostStructure;
  assert.ok(api);
  assert.equal(Object.keys(api.profiles).length,8);
  for(const id of ["sapi_potong","sapi_perah","kambing","domba","ayam_pedaging","bebek"]){
    const p=api.getProfileForCommodity(id);
    assert.ok(p,id);
    assert.equal(p.period,"2024");
    assert.equal(p.evidenceClass,"official_statistic");
    assert.equal(p.runtimeEligible,false);
    assert.equal(p.sourceId,"KEMENTAN-RENSTRA-PKH-COST-2024");
  }
  assert.equal(api.getProfileForCommodity("ayam_petelur"),null);
  assert.equal(api.getProfileForCommodity("lele"),null);
  assert.equal(api.getProfileForCommodity("kerbau").mappingStatus,"unmapped_source_category");
  assert.equal(api.getProfileForCommodity("babi").mappingStatus,"unmapped_source_category");
  assert.equal(api.getProfileForCommodity("bebek").mappingStatus,"product_form_and_production_system_variant");
  assert.equal(api.getProfileForCommodity("domba").costSharesPct.feed,55.75);
  assert.equal(api.getProfileForCommodity("domba").conflictingNarrativeFeedSharePct,55.77);
  assert.equal(api.getProfileForCommodity("kambing").sourceShareSumPct,100.11);
});

test("crosswalk exposes cost structure as a separate research input, not a price or game parameter",()=>{
  const c=load(), cross=c.AgroCommodityEvidenceCrosswalk;
  assert.equal(cross.snapshot.livestockCostStructureProfileCount,8);
  assert.equal(cross.snapshot.livestockCostStructureMappedCommodityCount,6);
  for(const id of ["sapi_potong","sapi_perah","kambing","domba","ayam_pedaging","bebek"]){
    const row=cross.snapshot.rows.find(x=>x.commodityId===id);
    assert.ok(row.livestockCostStructureEvidence,id);
    assert.ok(row.sourceKeys.includes("livestockCostStructure2024"));
    assert.equal(row.sourceKeyIntegrity,true);
    assert.ok(!row.translatedGameBandPreview || row.translatedGameBandPreview.runtimePriceApplied===false);
  }
  assert.equal(cross.snapshot.rows.find(x=>x.commodityId==="ayam_petelur").livestockCostStructureEvidence,null);
});

test("cost-share allocator derives a transparent breakdown without normalizing or granting runtime",()=>{
  const c=load(), api=c.AgroLivestockCostStructure, econ=c.AgroUnitEconomics;
  const profile=api.getProfileForCommodity("ayam_pedaging");
  const result=econ.allocatePublishedCostStructure(1000000,profile);
  assert.equal(result.status,"derived_cost_allocation_preview");
  assert.equal(result.runtimeEligible,false);
  assert.equal(result.normalizationApplied,false);
  assert.equal(result.lines.find(x=>x.component==="feed").allocatedAmount,646600);
  assert.equal(result.lines.find(x=>x.component==="docPurchase").allocatedAmount,253800);
  assert.equal(result.lines.find(x=>x.component==="otherExpenses").allocatedAmount,13100);
  assert.equal(result.observedShareTotalPercent,100);
  const goat=econ.allocatePublishedCostStructure(1000000,api.getProfileForCommodity("kambing"));
  assert.equal(goat.status,"source_share_sum_mismatch_review_required");
  assert.ok(Math.abs(goat.observedShareTotalPercent-100.11)<1e-9);
  assert.equal(goat.normalizationApplied,false);
  assert.equal(api.getProfileForCommodity("sapi_potong").costSharesPct.docPurchase,null);
  assert.throws(()=>econ.allocatePublishedCostStructure(0,profile),/greater than zero/);
});
