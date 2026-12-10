const test=require("node:test");
const assert=require("node:assert/strict");
const {buildCrosswalk}=require("../js/commodity_evidence_crosswalk.js");
const catalog=Array.from({length:60},(_,i)=>({id:"commodity_"+i,name:"Commodity "+i,category:"test",basePrice:100,marketBoundsStatus:"game_balance_band"}));
catalog[0].id="kelapa";
test("crosswalk preserves 60 catalog items and does not mark incomplete evidence translation-ready",()=>{
 const result=buildCrosswalk(catalog);
 assert.equal(result.commodityCount,60);
 assert.equal(result.translationReadyCount,0);
 assert.equal(result.rows[0].empiricalEvidenceStatus,"empirical_reference_available");
 assert.equal(result.rows[0].gameAnchorStatus,"owner_defined_game_parameter");
 assert.equal(result.rows[1].empiricalEvidenceStatus,"butuh_riset_lanjutan");
 assert.equal(result.rows.every(row=>row.translationReady===false),true);
});
test("crosswalk rejects duplicate or missing commodity identifiers",()=>{
 assert.throws(()=>buildCrosswalk([{id:"x"},{id:"x"}]),/duplicate/);
 assert.throws(()=>buildCrosswalk([{name:"missing"}]),/duplicate/);
});
