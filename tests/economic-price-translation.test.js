const test=require("node:test");
const assert=require("node:assert/strict");
const {translateResearchToGamePrice,regionalFactor}=require("../js/economic_price_translation.js");
const empirical={ok:true,status:"empirical_observed_range",commodityId:"cabai_merah",floor:24000,ceiling:27810,unit:"Rp/kg",marketStage:"producer",geography:"Indonesia",period:"2024",observationCount:2,sourceIds:["BPS-SEP-2024"]};
test("game price is translated from an independent game anchor, not copied from empirical min/max",()=>{
 const out=translateResearchToGamePrice(empirical,{gameAnchorPrice:30000,regionalFactor:1.1,qualityFactor:1,logisticsFactor:1.05,marketFactor:1,initialLowFactor:.8,initialHighFactor:1.3});
 assert.equal(out.gameAnchorPrice,30000);
 assert.equal(out.initialPrice,34650);
 assert.equal(out.floor,27720);
 assert.equal(out.ceiling,45045);
 assert.equal(out.empiricalReference.floor,24000);
 assert.equal(out.empiricalReference.ceiling,27810);
 assert.equal(out.translation.empiricalValuesCopiedAsGamePrice,false);
});
test("missing evidence or independent game anchor is rejected",()=>{
 assert.throws(()=>translateResearchToGamePrice(null,{gameAnchorPrice:1000}),/Verified empirical/);
 assert.throws(()=>translateResearchToGamePrice(empirical,{}),/gameAnchorPrice/);
});
test("regional factor compares only same commodity, unit, stage and period",()=>{
 const national={commodityId:"jagung",unit:"Rp/kg",marketStage:"producer",period:"2024",value:5000,qualityStatus:"verified"};
 const region={...national,value:6000};
 assert.equal(regionalFactor(region,national),1.2);
 assert.throws(()=>regionalFactor({...region,marketStage:"consumer"},national),/marketStage/);
 assert.throws(()=>regionalFactor({...region,qualityStatus:"estimated"},national),/Verified comparable/);
});
