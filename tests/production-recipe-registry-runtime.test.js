const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const api=require('../js/production_recipe_registry.js');
const root=path.join(__dirname,'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'data/production/recipe-registry.json'),'utf8'));

test('read-only runtime bridge validates registry and leaves make-internal blocked',()=>{
 const result=api.validateRegistry(registry);
 assert.equal(result.ok,true,result.errors.join('; '));
 assert.equal(result.sourceCount,9);
 assert.equal(result.recipeCount,0);
 assert.equal(result.executionBlocked,true);
 assert.deepEqual(result.runtimeEligibleRecipeIds,[]);
 assert.equal(result.registryStatus,'staging_blocked');
});

test('academic shop case remains research-only evidence',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='ACADEMIC-OPS-001');
 assert.ok(source);
 assert.equal(source.sourceType,'academic_publication');
 assert.equal(source.verificationStatus,'reviewed_unverified');
 assert.ok(source.claims.every(x=>x.operationalEligibility==='research_only'));
});

test('duplicate source IDs and unresolved recipe evidence references fail closed',()=>{
 const duplicate=structuredClone(registry);
 duplicate.sourceRecords.push(structuredClone(duplicate.sourceRecords[0]));
 assert.equal(api.validateRegistry(duplicate).ok,false);
 const broken=structuredClone(registry);
 broken.recipes.push({recipeId:'TEST-RECIPE',revision:1,chainId:'chain',nodeId:'node',actorId:'actor',productionTier:2,processId:'process',productFormId:'form',status:'staging_blocked',quantityContract:'unconverted_simulation_market_units',batchBasis:{unit:'batch',quantity:null},inputs:[{commodityId:'lele',unit:'legacy_unit',qtyPerBatch:null}],outputs:[{commodityId:'lele_fried',unit:'legacy_unit',role:'primary',qtyPerBatch:null}],costLines:[],evidence:[{evidenceClass:'unverified_secondary',sourceRecordIds:['MISSING-SOURCE'],claimIds:['MISSING-CLAIM'],period:null,geography:null,status:'unverified'}],approvalStatus:'pending',decisionId:null,runtimeGate:'staging_blocked'});
 const result=api.validateRegistry(broken);
 assert.equal(result.ok,false);
 assert.ok(result.errors.some(x=>x.includes('MISSING-SOURCE')));
});

test('claim-level conflicts cannot be opened for operational use',()=>{
 const broken=structuredClone(registry);
 const source=broken.sourceRecords.find(x=>x.sourceRecordId==='LIB-VIDEO-001');
 source.claims.find(x=>x.status==='conflict').operationalEligibility='research_only';
 const result=api.validateRegistry(broken);
 assert.equal(result.ok,false);
 assert.ok(result.errors.some(x=>x.includes('conflict claims must remain blocked')));
});

test('runtime eligibility requires owner-approved claim lineage tied to the cited source',()=>{
 const candidate=structuredClone(registry);
 candidate.status='runtime_integrated';
 candidate.recipes.push({
  recipeId:'TEST-APPROVED-RECIPE',revision:1,chainId:'chain',nodeId:'node',actorId:'actor',productionTier:2,
  processId:'process',productFormId:'form',status:'runtime_integrated',quantityContract:'unconverted_simulation_market_units',
  batchBasis:{unit:'batch',quantity:1},inputs:[{commodityId:'lele',unit:'legacy_unit',qtyPerBatch:1}],
  outputs:[{commodityId:'lele_product',unit:'legacy_unit',role:'primary',qtyPerBatch:1}],costLines:[],
  evidence:[{evidenceClass:'owner_actual',sourceRecordIds:['OWNER-BIZ-001'],claimIds:['OWNER-BIZ-001-C03'],period:'owner record period',geography:'owner business',status:'owner_approved'}],
  approvalStatus:'owner_approved',runtimeGate:'runtime_integrated'
 });
 const accepted=api.validateRegistry(candidate);
 assert.equal(accepted.ok,true,accepted.errors.join('; '));
 assert.deepEqual(accepted.runtimeEligibleRecipeIds,['TEST-APPROVED-RECIPE']);
 assert.equal(accepted.executionBlocked,true,'physical quantity conversion remains blocked independently of claim approval');
 const mismatched=structuredClone(candidate);
 mismatched.recipes[0].evidence[0].sourceRecordIds=['ACADEMIC-OPS-001'];
 const rejected=api.validateRegistry(mismatched);
 assert.equal(rejected.runtimeEligibleRecipeIds.length,0);
 assert.ok(rejected.errors.some(x=>x.includes('is not owned by a referenced sourceRecordId')));
 const researchOnly=structuredClone(candidate);
 researchOnly.recipes[0].evidence[0].claimIds=['WEB-RECIPE-003-C01'];
 researchOnly.recipes[0].evidence[0].sourceRecordIds=['WEB-RECIPE-003'];
 const blocked=api.validateRegistry(researchOnly);
 assert.equal(blocked.runtimeEligibleRecipeIds.length,0,'research-only claims cannot authorize runtime eligibility');
});
