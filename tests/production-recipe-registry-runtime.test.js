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
 broken.recipes.push({recipeId:'TEST-RECIPE',revision:1,chainId:'chain',nodeId:'node',actorId:'actor',productionTier:2,processId:'process',productFormId:'form',status:'staging_blocked',quantityContract:'unconverted_simulation_market_units',batchBasis:{unit:'batch',quantity:null},inputs:[{commodityId:'lele',unit:'legacy_unit',qtyPerBatch:null}],outputs:[{commodityId:'lele_fried',unit:'legacy_unit',role:'primary',qtyPerBatch:null}],costLines:[],evidence:[{evidenceClass:'unverified_secondary',sourceRecordIds:['MISSING-SOURCE'],period:null,geography:null,status:'unverified'}],approvalStatus:'pending',decisionId:null,runtimeGate:'staging_blocked'});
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
