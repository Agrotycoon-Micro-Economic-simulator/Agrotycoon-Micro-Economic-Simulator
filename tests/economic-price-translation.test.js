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


test("existing translator derives a distinct game parameter from multiple comparable evidence classes",()=>{
 const evidence=[
  {sourceId:"BPS-001",sourceLocator:"https://bps.go.id/table",evidenceClass:"official_statistic",validationStatus:"verified",indicator:"farmgate_cost",value:100,unit:"IDR/kg",denominator:"per_kg_saleable",comparisonKey:"feed-cost-jember-2025",weight:0.6},
  {sourceId:"OWNER-001",sourceLocator:"owner://business-record/feed-cost",evidenceClass:"owner_business_record",validationStatus:"owner_confirmed",indicator:"farmgate_cost",value:120,unit:"IDR/kg",denominator:"per_kg_saleable",comparisonKey:"feed-cost-jember-2025",weight:0.4}
 ];
 const out=require("../js/economic_price_translation.js").translateEvidenceToGameParameter(evidence,{parameterId:"feed_cost_game",gameFactor:1.2,lowerFactor:0.8,upperFactor:1.25,ownerApproved:true,approvalId:"D-012/owner-approval/001",runtimeGate:"approved_parameter"});
 assert.equal(out.referenceValue,108); assert.equal(out.gameValue,130); assert.equal(out.floor,104); assert.equal(out.ceiling,163);
 assert.equal(out.status,"evidence_derived_game_parameter_preview"); assert.equal(out.translation.runtimeEligible,false,"D-012 is not a scoped runtime grant"); assert.equal(out.translation.empiricalObservationMutated,false);
});

test("generic translator rejects incomparable, untraceable or unweighted evidence",()=>{
 const base={sourceId:"S1",sourceLocator:"https://example.test",evidenceClass:"official_statistic",validationStatus:"verified",indicator:"yield",value:10,unit:"kg/ha",denominator:"per_hectare",comparisonKey:"rice-2025",weight:1};
 const api=require("../js/economic_price_translation.js");
 assert.throws(()=>api.translateEvidenceToGameParameter([base,{...base,sourceId:"S2",unit:"tonne/ha"}],{parameterId:"yield",gameFactor:1}),/comparability mismatch/);
 assert.throws(()=>api.translateEvidenceToGameParameter([{...base,sourceLocator:""}],{parameterId:"yield",gameFactor:1}),/sourceLocator/);
 assert.throws(()=>api.translateEvidenceToGameParameter([{...base,weight:0.5}],{parameterId:"yield",gameFactor:1}),/sum to 1/);
 assert.throws(()=>api.translateEvidenceToGameParameter([{...base,validationStatus:"research_only"}],{parameterId:"yield",gameFactor:1}),/not eligible/);
});


test("generic translator rejects non-empirical design labels and requires an approval reference for runtime eligibility",()=>{
 const base={sourceId:"S1",sourceLocator:"https://example.test",evidenceClass:"official_statistic",validationStatus:"verified",indicator:"yield",value:10,unit:"kg/ha",denominator:"per_hectare",comparisonKey:"rice-2025",weight:1};
 const api=require("../js/economic_price_translation.js");
 assert.throws(()=>api.translateEvidenceToGameParameter([{...base,evidenceClass:"owner_design_parameter"}],{parameterId:"yield",gameFactor:1}),/unsupported or not empirical/);
 const preview=api.translateEvidenceToGameParameter([base],{parameterId:"yield",gameFactor:1,ownerApproved:true,runtimeGate:"approved_parameter"});
 assert.equal(preview.translation.runtimeEligible,false,"boolean approval without a decision reference must not promote");
 assert.equal(preview.translation.approvalId,null);
 const approved=api.translateEvidenceToGameParameter([base],{parameterId:"yield",gameFactor:1,ownerApproved:true,approvalId:"D-012/owner-approval/002",runtimeGate:"approved_parameter"});
 assert.equal(approved.translation.runtimeEligible,false,"a non-empty approval string must not bypass the canonical decision resolver");
 assert.equal(approved.translation.approvalResolution.code,"decision_id_not_in_canonical_register");
 assert.equal(approved.translation.approvalId,"D-012/owner-approval/002");
 const blocked=api.translateEvidenceToGameParameter([base],{parameterId:"yield",gameFactor:1,ownerApproved:true,approvalId:"D-012/owner-approval/002",runtimeGate:true});
 assert.equal(blocked.translation.runtimeEligible,false,"legacy boolean gate must not promote");
});
