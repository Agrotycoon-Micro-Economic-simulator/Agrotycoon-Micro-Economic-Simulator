const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const api=require('../js/production_recipe_registry.js');
const root=path.join(__dirname,'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'data/production/recipe-registry.json'),'utf8'));
const testOnlyApprovalResolver={
 resolveDecision:request=>({eligible:request.decisionId==='TEST-ONLY-OWNER-APPROVAL'&&request.asOf==='2026-12-25'&&request.scope.parameterId==='production_recipe',status:'test_fixture'}),
 resolveEvidence:request=>({eligible:request.sourceRecordId==='OWNER-BIZ-001'&&request.claimId==='OWNER-BIZ-001-C03',status:'test_fixture'})
};

test('read-only runtime bridge validates registry and leaves make-internal blocked',()=>{
 const result=api.validateRegistry(registry);
 assert.equal(result.ok,true,result.errors.join('; '));
 assert.equal(result.sourceCount,145);
 assert.equal(result.recipeCount,0);
 assert.equal(result.executionBlocked,true);
 assert.deepEqual(result.runtimeEligibleRecipeIds,[]);
 assert.equal(result.registryStatus,'staging_blocked');
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BPS-LIVESTOCK-ESTABLISHMENTS-2025'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='FRANCIS-SCHMITT-SMETANA-PROTIX-BSFL-LCA-2025'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='WETHTHASINGHE-NMBU-BSFL-FEED-EXTRUSION-2021'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='RAMDANI-ETAL-JURIT-MAGGOT-FEED-PELLETIZER-2026'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BSFL-WET-MODE-FRACTIONATION-ENERGY-2021-PROCESSES-9-11-1888'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BSFL-BLANCHING-WATER-RATIO-ENTOMO-AGROINDUSTRIAL-2023'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BUTWONG-ETAL-CASE-STUDIES-THERMAL-ENGINEERING-2025-105582'));
 const utp=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-SEP-2024-UTP-CROP-COST');
 assert.ok(utp);
 assert.ok(utp.claims.some(x=>x.claimId.endsWith('C01')&&x.statement.includes('4.635 kg/ha')));
 assert.ok(utp.claims.some(x=>x.claimId.endsWith('C08')&&x.statement.includes('6.072,41 kg/100 pohon')));
 assert.ok(utp.claims.every(x=>x.operationalEligibility==='research_only'));

 const methodology2024=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-LIVESTOCK-ENTERPRISE-METADATA-2024');
 assert.ok(methodology2024);
 assert.ok(methodology2024.claims.some(x=>x.claimId.endsWith('C02')&&x.statement.includes('dibeli dan telah digunakan')));
 assert.ok(methodology2024.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 const census2023=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-LIVESTOCK-ENTERPRISE-STATISTICS-2023');
 assert.ok(census2023);
 assert.ok(census2023.claims.some(x=>x.claimId.endsWith('C02')&&x.statement.includes('2.473.816,46')));
 assert.ok(census2023.claims.some(x=>x.claimId.endsWith('C03')&&x.statement.includes('528.772,38')));
 assert.ok(census2023.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 const establishment2025=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-LIVESTOCK-ESTABLISHMENTS-2025');
 assert.ok(establishment2025.claims.some(x=>x.claimId.endsWith('C03')&&x.statement.includes('187')&&x.statement.includes('200')));
 assert.ok(establishment2025.claims.some(x=>x.claimId.endsWith('C04')&&x.statement.includes('status aktif')));
 assert.ok(establishment2025.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='KEMENTAN-RENSTRA-PKH-COST-2024'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='PUSDATIN-BPS-LIVESTOCK-CENSUS-2024'));
 const census=registry.sourceRecords.find(x=>x.sourceRecordId==='PUSDATIN-BPS-LIVESTOCK-CENSUS-2024');
 assert.ok(census.claims.some(x=>x.claimId.endsWith('C08')&&x.statement.includes('35,69%')));
 assert.ok(census.claims.some(x=>x.claimId.endsWith('C09')&&x.statement.includes('52,18%')));
 assert.ok(census.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 assert.deepEqual(census.commodityIds,['sapi_potong','kambing','domba']);
 const costStructure=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-RENSTRA-PKH-COST-2024');
 assert.ok(costStructure.claims.some(x=>x.claimId.endsWith('C08')&&x.statement.includes('26,94%')));
 assert.ok(costStructure.claims.some(x=>x.claimId.endsWith('C09')&&x.statement.includes('72,75%')));
 assert.ok(costStructure.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 const livestockPrice=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-LIVESTOCK-PRODUCER-PRICE-2025');
 assert.match(livestockPrice.sourceLocator,/agricultural-producer-price-statistics-of-animal-husbandry-and-fishery-subsector-2025/);
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BPS-AGRI-PRODUCER-PRICE-CROPS-2025'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='JOURNAL-ID-BSF-BROILER-IOFC-2026'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='JOURNAL-ID-BSF-FEED-FEASIBILITY-2026'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='SPORA-FEED-DASHBOARD-2026'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='SIJAGUNG-LOCAL-CORN-ABSORPTION-2026'));
 const sijagung=registry.sourceRecords.find(x=>x.sourceRecordId==='SIJAGUNG-LOCAL-CORN-ABSORPTION-2026');
 assert.ok(sijagung.claims.some(x=>x.claimId.endsWith('C05')&&x.statement.includes('Rp7.191/kg')&&x.operationalEligibility==='research_only'));
 assert.ok(sijagung.claims.some(x=>x.claimId.endsWith('C06')&&x.statement.includes('586.497,51 ton')&&x.operationalEligibility==='research_only'));
 assert.ok(sijagung.claims.some(x=>x.claimId.endsWith('C08')&&x.status==='conflict'&&x.operationalEligibility==='blocked'));
 assert.ok(sijagung.claims.every(x=>x.operationalEligibility==='research_only'||x.operationalEligibility==='blocked'));
 const governmentCorn=registry.sourceRecords.find(x=>x.sourceRecordId==='GOV-CORN-ABSORPTION-POLICY-2026');
 assert.ok(governmentCorn);
 assert.ok(governmentCorn.claims.some(c=>c.claimId.endsWith('C01')&&c.statement.includes('Rp5.500/kg')));
 assert.ok(governmentCorn.claims.some(c=>c.claimId.endsWith('C02')&&c.statement.includes('Rp6.400/kg')));
 assert.ok(governmentCorn.claims.every(c=>c.operationalEligibility==='research_only'));
 assert.ok(governmentCorn.claims.some(c=>c.claimId.endsWith('C06')&&c.statement.includes('kompensasi')));
 const bulog=registry.sourceRecords.find(x=>x.sourceRecordId==='BULOG-SPHP-CORN-REALIZATION-2026-11-30');
 assert.ok(bulog);
 assert.ok(bulog.claims.some(x=>x.claimId.endsWith('C02')&&x.statement.includes('294.046 ton')));
 assert.ok(bulog.claims.every(x=>x.operationalEligibility==='research_only'));
 const usda=registry.sourceRecords.find(x=>x.sourceRecordId==='USDA-GRAIN-FEED-UPDATE-ID2026-0049');
 assert.ok(usda);
 assert.ok(usda.claims.some(x=>x.claimId.endsWith('C02')&&x.statement.includes('35–40%')));
 assert.ok(usda.claims.some(x=>x.claimId.endsWith('C03')&&x.status==='conflict'));
 assert.ok(usda.claims.every(x=>x.status==='conflict'?x.operationalEligibility==='blocked':x.operationalEligibility==='research_only'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='BPS-KSA-CORN-OCT-2026'));
 const bpsCorn=registry.sourceRecords.find(x=>x.sourceRecordId==='BPS-KSA-CORN-OCT-2026');
 assert.ok(bpsCorn.claims.some(c=>c.claimId.endsWith('C03')&&c.statement.includes('proyeksi')));
 assert.equal(bpsCorn.applicabilityScope,'subsector_macro');
 assert.ok(bpsCorn.claims.every(c=>c.operationalEligibility==='research_only'));
 assert.ok(registry.sourceRecords.some(x=>x.sourceRecordId==='JOURNAL-ID-CORN-IMPORT-FEED-COST-2026'));
 assert.ok(registry.sourceRecords.filter(x=>['SPORA-FEED-DASHBOARD-2026','JOURNAL-ID-CORN-IMPORT-FEED-COST-2026'].includes(x.sourceRecordId)).every(x=>x.claims.every(c=>c.operationalEligibility==='research_only'||c.operationalEligibility==='blocked')));
 assert.ok(registry.sourceRecords.filter(x=>x.sourceRecordId.startsWith('BPS-')||x.sourceRecordId.startsWith('JOURNAL-ID-BSF-')).every(x=>x.claims.every(c=>c.status==='conflict'||c.status==='not_verifiable'?c.operationalEligibility==='blocked':c.operationalEligibility==='research_only')));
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
  approvalStatus:'owner_approved',decisionId:'TEST-ONLY-OWNER-APPROVAL',effectiveDate:'2026-12-25',runtimeGate:'runtime_integrated'
 });
 const accepted=api.validateRegistry(candidate,{approvalResolver:testOnlyApprovalResolver});
 assert.equal(accepted.ok,true,accepted.errors.join('; '));
 assert.deepEqual(accepted.runtimeEligibleRecipeIds,['TEST-APPROVED-RECIPE']);
 assert.equal(accepted.executionBlocked,true,'physical quantity conversion remains blocked independently of claim approval');
 const mismatched=structuredClone(candidate);
 mismatched.recipes[0].evidence[0].sourceRecordIds=['ACADEMIC-OPS-001'];
 const rejected=api.validateRegistry(mismatched,{approvalResolver:testOnlyApprovalResolver});
 assert.equal(rejected.runtimeEligibleRecipeIds.length,0);
 assert.ok(rejected.errors.some(x=>x.includes('is not owned by a referenced sourceRecordId')));
 const researchOnly=structuredClone(candidate);
 researchOnly.recipes[0].evidence[0].claimIds=['WEB-RECIPE-003-C01'];
 researchOnly.recipes[0].evidence[0].sourceRecordIds=['WEB-RECIPE-003'];
 const blocked=api.validateRegistry(researchOnly,{approvalResolver:testOnlyApprovalResolver});
 assert.equal(blocked.runtimeEligibleRecipeIds.length,0,'research-only claims cannot authorize runtime eligibility');
});


test('legacy route resolver fails closed without an explicit exact mapping and revision',()=>{
 const loaded=api.acceptRegistry(registry);
 assert.equal(loaded.status,'loaded');
 const route={routeId:'cabai-merah-to-sambal-250g',processId:'sambal-production',productFormId:'sambal-250g-pack',productionTier:4,inputCommodityId:'cabai_merah',outputCommodityId:'sambal_cabai_250g'};
 assert.deepEqual(api.resolveLegacyRoute(route,null).reasons,['explicit_legacy_mapping_required']);
 assert.deepEqual(api.resolveLegacyRoute(route,{legacyRouteId:route.routeId,recipeId:'NO-SUCH-RECIPE',revision:1}).reasons,['exact_recipe_revision_not_found']);
 assert.deepEqual(api.resolveLegacyRoute(route,{legacyRouteId:route.routeId,recipeId:'R',revision:0}).reasons,['exact_recipe_id_and_revision_required']);
});

test('legacy route resolver requires exact route identity and keeps physical execution blocked',()=>{
 const candidate=structuredClone(registry);
 candidate.status='runtime_integrated';
 candidate.recipes.push({
  recipeId:'TEST-LEGACY-RECIPE',revision:2,chainId:'chain',nodeId:'node',actorId:'actor',productionTier:4,
  processId:'sambal-production',productFormId:'sambal-250g-pack',status:'runtime_integrated',quantityContract:'unconverted_simulation_market_units',
  batchBasis:{unit:'batch',quantity:1},inputs:[{commodityId:'cabai_merah',unit:'legacy_unit',qtyPerBatch:1}],
  outputs:[{commodityId:'sambal_cabai_250g',unit:'legacy_unit',role:'primary',qtyPerBatch:1}],costLines:[],
  evidence:[{evidenceClass:'owner_actual',sourceRecordIds:['OWNER-BIZ-001'],claimIds:['OWNER-BIZ-001-C03'],period:'owner record period',geography:'owner business',status:'owner_approved'}],
  approvalStatus:'owner_approved',decisionId:'TEST-ONLY-OWNER-APPROVAL',effectiveDate:'2026-12-25',runtimeGate:'runtime_integrated'
 });
 assert.equal(api.acceptRegistry(candidate,{approvalResolver:testOnlyApprovalResolver}).status,'loaded');
 const route={routeId:'cabai-merah-to-sambal-250g',processId:'sambal-production',productFormId:'sambal-250g-pack',productionTier:4,inputCommodityId:'cabai_merah',outputCommodityId:'sambal_cabai_250g'};
 const mapping={legacyRouteId:route.routeId,recipeId:'TEST-LEGACY-RECIPE',revision:2};
 const before=JSON.stringify({inventory:{cabai_merah:12},cash:5000,ledger:[]});
 const resolved=api.resolveLegacyRoute(route,mapping);
 assert.equal(resolved.status,'blocked');
 assert.equal(resolved.executable,false);
 assert.equal(resolved.executionPerformed,false);
 assert.deepEqual(resolved.reasons,['physical_quantity_contract_unverified']);
 assert.deepEqual(api.resolveLegacyRoute({...route,processId:'different-process'},mapping).reasons,['legacy_recipe_identity_mismatch:processId']);
 assert.equal(JSON.stringify({inventory:{cabai_merah:12},cash:5000,ledger:[]}),before,'resolver must not mutate game inventory, cash or ledger');
});


test('legacy route map inventories only verified legacy identifiers and keeps every route blocked',()=>{
 const map=JSON.parse(fs.readFileSync(path.join(root,'data/production/legacy-route-map.json'),'utf8'));
 const result=api.validateLegacyRouteMap(map);
 assert.equal(result.ok,true,result.errors.join('; '));
 assert.equal(result.recordCount,2);
 assert.deepEqual(map.records.map(x=>x.legacyRouteId).sort(),['cabai-merah-to-sambal-250g','jagung-kering-to-jagung-bakar']);
 assert.ok(map.records.every(x=>x.recipeId===null&&x.recipeRevision===null&&x.processId===null&&x.productFormId===null&&x.actorId===null));
 assert.ok(map.records.every(x=>x.physicalConversionEnabled===false&&x.status==='blocked_missing_recipe_and_identity'));
 assert.equal(map.excludedLegacyItems.some(x=>x.commodityId==='kelapa'&&x.decisionId==='D-001'),true);
});

test('legacy route map rejects duplicate IDs, physical conversion, and partial recipe bindings',()=>{
 const map=JSON.parse(fs.readFileSync(path.join(root,'data/production/legacy-route-map.json'),'utf8'));
 const duplicate=structuredClone(map); duplicate.records.push(structuredClone(duplicate.records[0]));
 assert.equal(api.validateLegacyRouteMap(duplicate).ok,false);
 const physical=structuredClone(map); physical.records[0].physicalConversionEnabled=true;
 assert.equal(api.validateLegacyRouteMap(physical).ok,false);
 const partial=structuredClone(map); partial.records[0].recipeId='UNAPPROVED-RECIPE';
 assert.equal(api.validateLegacyRouteMap(partial).ok,false);
});


test('legacy route map validator checks top-level quantity contract and note integrity',()=>{
 const map=JSON.parse(fs.readFileSync(path.join(root,'data/production/legacy-route-map.json'),'utf8'));
 const wrongContract=structuredClone(map); wrongContract.quantityContract='verified_physical_quantity_contract';
 assert.equal(api.validateLegacyRouteMap(wrongContract).ok,false);
 const badNotes=structuredClone(map); badNotes.notes=null;
 assert.equal(api.validateLegacyRouteMap(badNotes).ok,false);
});


test('read-only commodity evidence query returns tagged records and defensive copies',()=>{
 const loaded=api.acceptRegistry(registry);
 assert.equal(loaded.status,'loaded');
 const lele=api.getResearchEvidence('lele');
 assert.equal(lele.status,'loaded');
 assert.ok(lele.recordCount>0);
 assert.ok(lele.sourceRecords.every(source=>source.commodityIds.includes('lele')));
 assert.ok(lele.sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-CATFISH-BSFL-BUDIKDAMBER-2025'));
 assert.ok(lele.sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-BSFL-SUBSTRATE-2024'));
 assert.ok(!lele.sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-SHRIMP-BSFL-2024'));
 const corn=api.getResearchEvidence('jagung');
 assert.ok(corn.sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-CORN-FEED-POLICY-2026'));
 assert.ok(corn.sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-SORGHUM-PELLET-2025'));
 lele.sourceRecords[0].title='mutated outside registry';
 assert.notEqual(api.getResearchEvidence('lele').sourceRecords[0].title,'mutated outside registry');
 assert.equal(api.getResearchEvidence('').status,'invalid');
 assert.equal(api.getResearchEvidence('unknown_commodity').recordCount,0);
});


test('lele and maggot full-text evidence is queryable but remains research-only or blocked',()=>{
 const loaded=api.acceptRegistry(registry);
 assert.equal(loaded.status,'loaded');
 const lele=api.getResearchEvidence('lele');
 const expected=['JOURNAL-ID-LELE-PALEMBANG-2026','JOURNAL-ID-LELE-BIOFLOC-CIKEAS-2024','JOURNAL-ID-LELE-ROUND-POND-2025','JOURNAL-ID-MAGGOT-FARM-2018','JOURNAL-ID-BSF-PALM-KERNEL-NUTRITION-2015'];
 for(const id of expected) assert.ok(lele.sourceRecords.some(source=>source.sourceRecordId===id),id+' must be available for lele evidence query');
 const budikdamber=lele.sourceRecords.find(source=>source.sourceRecordId==='JOURNAL-ID-CATFISH-BSFL-BUDIKDAMBER-2025');
 assert.deepEqual(budikdamber.commodityIds,['lele'],'pakcoy evidence must not be mapped to kangkung');
 assert.ok(!api.getResearchEvidence('kangkung').sourceRecords.some(source=>source.sourceRecordId==='JOURNAL-ID-CATFISH-BSFL-BUDIKDAMBER-2025'));
 const maggot=lele.sourceRecords.find(source=>source.sourceRecordId==='JOURNAL-ID-MAGGOT-FARM-2018');
 assert.ok(maggot.claims.some(c=>c.status==='conflict'&&c.operationalEligibility==='blocked'));
 const roundPond=lele.sourceRecords.find(source=>source.sourceRecordId==='JOURNAL-ID-LELE-ROUND-POND-2025');
 assert.ok(roundPond.claims.some(c=>c.claimId.endsWith('C06')&&c.status==='conflict'&&c.operationalEligibility==='blocked'));
 const broiler=api.getResearchEvidence('ayam_pedaging').sourceRecords.find(source=>source.sourceRecordId==='JOURNAL-ID-BSF-FEED-FEASIBILITY-2026');
 assert.equal(broiler.applicabilityScope,'related_input');
 assert.ok(broiler.claims.every(c=>c.operationalEligibility!=='owner_approved'));
 for(const id of expected){
  const source=lele.sourceRecords.find(x=>x.sourceRecordId===id);
  assert.ok(source.claims.every(c=>['research_only','blocked'].includes(c.operationalEligibility)),id+' must not promote runtime claims');
 }
});

test('Kementan provincial consumer-price tables are complete historical research evidence only',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-2-5-3');
 assert.ok(source);
 assert.equal(source.verificationStatus,'reviewed_unverified');
 assert.ok(source.claims.every(x=>x.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets){ assert.equal(table.rows.length,38); assert.deepEqual(Object.keys(table.rows[0].values),['2020','2021','2022','2023','2024']); }
 assert.equal(data.datasets[0].national.values[2024],15349);
 assert.equal(data.datasets[1].national.values[2024],8941);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='DKI Jakarta').values[2024],null);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Pegunungan').values[2023],null);
 assert.equal(source.commodityIds.includes('padi'),false,'consumer rice must not map to raw paddy');
 assert.ok(data.extractionNotes.some(x=>x.includes('not interchangeable')));
});


test('Kementan Tables 5.4 and 5.5 preserve provincial consumer series and anomalous source value',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-4-5-5');
 assert.ok(source);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 assert.ok(source.claims.filter(c=>c.claimType==='price').every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-4-5-5.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],26793);
 assert.equal(data.datasets[1].national.values[2024],16708);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Nusa Tenggara Timur').values[2024],2078);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Maluku Utara').values[2024],null);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Pegunungan').values[2024],60333);
});


test('Kementan Tables 5.6–5.8 expose exact commodity identities and complete provincial consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-6-5-8');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['kacang_tanah','ubi_kayu','ubi_jalar']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-6-5-8.json'),'utf8'));
 assert.equal(data.datasets.length,3);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],28586);
 assert.equal(data.datasets[1].national.values[2024],6893);
 assert.equal(data.datasets[2].national.values[2024],8871);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='DKI Jakarta').values[2024],null);
 assert.equal(data.datasets[2].rows.find(x=>x.province==='Papua Pegunungan').values[2024],11273);
 const mung=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-4-5-5');
 assert.ok(mung.commodityIds.includes('kacang_hijau'));
 const previous=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-4-5-5.json'),'utf8'));
 assert.equal(previous.datasets.find(x=>x.table==='5.4').commodityId,'kacang_hijau');
});


test('Kementan Tables 5.9 and 5.10 preserve provincial onion and garlic consumer-price series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-9-5-10');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['bawang_merah','bawang_putih']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-9-5-10.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],19800);
 assert.equal(data.datasets[1].national.values[2024],43881);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua').growth2023to2024Percent,null);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],78410);
 const mung=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-4-5-5');
 assert.deepEqual(mung.commodityIds,['kacang_hijau','kedelai']);
});


test('Kementan Tables 5.11 and 5.12 preserve bayam mapping and unmapped buncis series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-11-5-12');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['bayam']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-11-5-12.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],11149);
 assert.equal(data.datasets[1].national.values[2024],17509);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Pegunungan').values[2024],19853);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='DKI Jakarta').values[2024],15361);
 assert.equal(data.datasets[1].commodityId,null);
});


test('Kementan Tables 5.13 and 5.14 preserve red chili and bird-eye chili consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-13-5-14');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['cabai_merah','cabai_rawit']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-13-5-14.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],56374);
 assert.equal(data.datasets[1].national.values[2024],64201);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua').growth2023to2024Percent,null);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Selatan').values[2024],112055);
});


test('Kementan Tables 5.15 and 5.16 retain red-bean anomaly and exact long-bean identity',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-15-5-16');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['kacang_panjang']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-15-5-16.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],33049);
 assert.equal(data.datasets[1].national.values[2024],11954);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Sumatera Barat').values[2024],3214);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],17608);
 assert.equal(data.datasets[0].commodityId,null);
});


test('Kementan Tables 5.17 and 5.18 preserve kangkung and potato consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-17-5-18');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['kangkung','kentang']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-17-5-18.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],9807);
 assert.equal(data.datasets[1].national.values[2024],22121);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='DKI Jakarta').values[2024],11552);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],42423);
});


test('Kementan Tables 5.19 and 5.20 preserve cucumber and cabbage consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-19-5-20');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['mentimun','kubis']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-19-5-20.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],8939);
 assert.equal(data.datasets[1].national.values[2024],13395);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Pegunungan').values[2024],17080);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],23001);
});


test('Kementan Tables 5.21–5.23 preserve label/period conflicts, petai unit, and sawi identity',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-21-5-23');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['sawi']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-21-5-23.json'),'utf8'));
 assert.equal(data.datasets.length,3);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],9335);
 assert.equal(data.datasets[1].national.values[2024],5725);
 assert.equal(data.datasets[2].national.values[2024],12906);
 assert.equal(data.datasets[0].printedPeriodTitle,'2019–2023');
 assert.equal(data.datasets[1].table,'2.22');
 assert.equal(data.datasets[1].sequencePosition,'5.22');
 assert.equal(data.datasets[1].unit,'IDR/papan');
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Maluku').values[2024],854);
 assert.equal(data.datasets[2].commodityId,'sawi');
});


test('Kementan Tables 5.24–5.26 preserve eggplant/tomato and block duplicate carrot series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-24-5-26');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['terong','tomat','wortel']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-24-5-26.json'),'utf8'));
 assert.equal(data.datasets.length,3);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],10674);
 assert.equal(data.datasets[1].national.values[2024],18120);
 assert.equal(data.datasets[2].national.values[2024],19800);
 const earlier=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-9-5-10.json'),'utf8'));
 const onion=earlier.datasets.find(x=>x.table==='5.9');
 assert.deepEqual(data.datasets[2].rows,onion.rows,'Table 5.26 exact duplicate of Table 5.9 must remain blocked');
 assert.deepEqual(data.datasets[2].national,onion.national);
});


test('Kementan Tables 5.27 and 5.28 preserve apple source-only and orange catalogue mapping',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-27-5-28');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['jeruk']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-27-5-28.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],43487);
 assert.equal(data.datasets[1].national.values[2024],19840);
 assert.equal(data.datasets[0].commodityId,null);
 assert.equal(data.datasets[1].commodityId,'jeruk');
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],23188);
});


test('Kementan Tables 5.29 and 5.30 preserve mango and papaya consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-29-5-30');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['mangga','pepaya']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-29-5-30.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],22004);
 assert.equal(data.datasets[1].national.values[2024],10314);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Pegunungan').values[2024],null);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Pegunungan').values[2024],38599);
});


test('Kementan Tables 5.31 and 5.32 preserve banana anomalies and source-only salak',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-31-5-32');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['pisang']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-31-5-32.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],12377);
 assert.equal(data.datasets[1].national.values[2024],15139);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Sumatera Barat').values[2024],1164);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Jawa Tengah').values[2024],1501);
 assert.equal(data.datasets[1].commodityId,null);
});


test('Kementan Tables 5.33 and 5.34 preserve missing source row, sawo source-only and semangka mapping',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-33-5-34');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['semangka']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-33-5-34.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 assert.equal(data.datasets[0].rows.length,37);
 assert.equal(data.datasets[1].rows.length,38);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Papua Barat').values[2024],18365);
 assert.deepEqual(data.datasets[0].missingSourceRowNumbers,[33]);
 assert.equal(data.datasets[0].rows.some(x=>x.province==='Papua Barat'),false);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Papua Barat Daya').sourceRowNumber,34);
 assert.equal(data.datasets[0].national.values[2024],14376);
 assert.equal(data.datasets[1].national.values[2024],11035);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Sulawesi Barat').values[2024],null);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Sulawesi Barat').growth2023to2024Percent,-100);
 assert.equal(data.datasets[1].commodityId,'semangka');
});


test('Kementan Tables 5.35 and 5.36 retain ambiguous coconut and pepper forms without forced mapping',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-35-5-36');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,[]);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-35-5-36.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],6061);
 assert.equal(data.datasets[1].national.values[2024],11822);
 assert.equal(data.datasets[0].unit,'IDR/butir');
 assert.equal(data.datasets[1].unit,'IDR/ons');
 assert.equal(data.datasets.every(x=>x.commodityId===null),true);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Bangka Belitung').values[2024],7490);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Riau Kepulauan').values[2024],5374);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Kep. Bangka Belitung').values[2024],13416);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Kepulauan Riau').values[2024],12005);
});


test('Kementan Tables 5.37 and 5.38 preserve kemiri and refined sugar as source-only products',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-37-5-38');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,[]);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-37-5-38.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],57930);
 assert.equal(data.datasets[1].national.values[2024],18565);
 assert.equal(data.datasets.every(x=>x.commodityId===null),true);
});


test('Kementan Tables 5.39 and 5.40 retain unspecified tea form and tobacco shag period note',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-39-5-40');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,[]);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-39-5-40.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],4904);
 assert.equal(data.datasets[1].national.values[2024],99120);
 assert.equal(data.datasets[0].unit,'IDR/40 gram');
 assert.equal(data.datasets[1].productFormPeriodNote.includes('shag'),true);
 assert.equal(data.datasets.every(x=>x.commodityId===null),true);
});


test('Kementan Tables 5.41 and 5.42 keep beef and chicken prices at consumer-meat stage',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-41-5-42');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['sapi_potong','ayam_pedaging']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-41-5-42.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],128258);
 assert.equal(data.datasets[1].national.values[2024],42810);
 assert.equal(data.datasets[0].marketStage,'consumer_beef');
 assert.equal(data.datasets[1].marketStage,'consumer_meat');
});


test('Kementan Tables 5.43 and 5.44 preserve layer egg and native egg product forms and units',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-43-5-44');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['ayam_petelur']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-43-5-44.json'),'utf8'));
 assert.equal(data.datasets.length,2);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],32927);
 assert.equal(data.datasets[1].national.values[2024],3717);
 assert.equal(data.datasets[0].marketStage,'consumer_eggs');
 assert.equal(data.datasets[0].unit,'IDR/kg');
 assert.equal(data.datasets[1].unit,'IDR/butir');
 assert.equal(data.datasets[1].commodityId,null);
});


test('Kementan Tables 5.45–5.47 retain duck egg, powdered milk unit conflict and packaged milk anomalies',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-45-5-47');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,[]);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-consumer-price-provincial-2020-2024-tables-5-45-5-47.json'),'utf8'));
 assert.equal(data.datasets.length,3);
 for(const table of data.datasets) assert.equal(table.rows.length,38);
 assert.equal(data.datasets[0].national.values[2024],3735);
 assert.equal(data.datasets[1].national.values[2024],8053);
 assert.equal(data.datasets[2].national.values[2024],45616);
 assert.equal(data.datasets[1].unit,'IDR/10 butir');
 assert.equal(data.datasets[2].rows.find(x=>x.province==='Kalimantan Selatan').values[2024],11862);
 assert.equal(data.datasets[2].rows.find(x=>x.province==='Maluku Utara').values[2024],5054);
 assert.equal(data.datasets.every(x=>x.commodityId===null),true);
});


test('Kementan Livestock Statistics 2025 preserves selected-province producer prices and farm-gate stages',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-LIVESTOCK-PRODUCER-PRICE-2020-2024-TABLES-3A1-3A3');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['sapi_potong','ayam_pedaging','ayam_petelur']);
 assert.ok(source.claims.some(c=>c.status==='not_verifiable'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-livestock-producer-price-2020-2024-tables-3a1-3a3.json'),'utf8'));
 assert.equal(data.datasets[0].rows.length,16);
 assert.equal(data.datasets[1].rows.length,14);
 assert.equal(data.datasets[2].rows.length,15);
 assert.equal(data.datasets[0].national.values[2024],51625);
 assert.equal(data.datasets[1].national.values[2024],22067);
 assert.equal(data.datasets[2].national.values[2024],25539);
 assert.equal(data.datasets[0].rows.find(x=>x.province==='Nusa Tenggara Timur').values[2024],40800);
 assert.equal(data.datasets[1].rows.find(x=>x.province==='Kalimantan Timur').values[2024],26173);
 assert.equal(data.datasets[2].rows.find(x=>x.province==='Kalimantan Timur').values[2024],28201);
 assert.equal(data.datasets.every(x=>x.marketStage.startsWith('producer_')),true);
});


test('Kementan Livestock Statistics 2025 preserves BI consumer prices separately from BPS consumer series',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='KEMENTAN-LIVESTOCK-CONSUMER-PRICE-2020-2024-TABLES-3B1-3B3');
 assert.ok(source);
 assert.deepEqual(source.commodityIds,['sapi_potong','ayam_pedaging','ayam_petelur']);
 assert.ok(source.claims.every(c=>c.operationalEligibility==='research_only'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/kementan-livestock-consumer-price-2020-2024-tables-3b1-3b3.json'),'utf8'));
 assert.equal(data.datasets.length,3);
 for(const table of data.datasets) assert.equal(table.rows.length,34);
 assert.equal(data.datasets[0].national.values[2024],135290);
 assert.equal(data.datasets[1].national.values[2024],37277);
 assert.equal(data.datasets[2].national.values[2024],30275);
 assert.equal(data.datasets[0].marketStage,'consumer_beef');
 assert.equal(data.datasets[1].marketStage,'consumer_meat');
 assert.equal(data.datasets[2].marketStage,'consumer_eggs');
 assert.equal(data.crossSourceComparison[0].differencePercent,5.48);
 assert.equal(data.crossSourceComparison[1].differencePercent,-12.92);
 assert.equal(data.crossSourceComparison[2].differencePercent,-8.05);
});


test('vidIQ broiler case studies preserve self-reported costs, contradictions and vendor claims as non-runtime evidence',()=>{
 const ids=['YOUTUBE-VIDIQ-BROILER-FARM-CASE-2023-FKCNKnTRif0','YOUTUBE-VIDIQ-BROILER-FARM-CASE-2024-WRjOTMaxSLc','YOUTUBE-VIDIQ-BROILER-CLOSED-HOUSE-VENDOR-2024-x7uX58I2sxI'];
 for(const id of ids){const source=registry.sourceRecords.find(x=>x.sourceRecordId===id);assert.ok(source);assert.equal(source.sourceType,'online_video');assert.deepEqual(source.commodityIds,['ayam_pedaging']);assert.equal(source.applicabilityScope,'unverified_media_lead');}
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/youtube-vidiq-broiler-farm-case-studies-2023-2024.json'),'utf8'));
 assert.equal(data.videos.length,3);
 assert.equal(data.videos[0].observations.find(x=>x.type==='conflict'&&x.statement.includes('2,000 deaths')).status,'conflict');
 assert.equal(data.videos[1].observations.find(x=>x.type==='cost').statement.includes('Rp1,000 per bird per period'),true);
 assert.equal(data.derivedCalculations[0].perPeriodEstimateIDR,12000000);
 assert.equal(data.derivedCalculations[0].minimum13PeriodEstimateIDR,156000000);
 assert.equal(data.derivedCalculations[1].calculatedLossPercent,16.67);
 assert.equal(data.videos[2].observations.find(x=>x.type==='marketing_claim').status,'not_verifiable');
 assert.equal(registry.sourceRecords.filter(x=>ids.includes(x.sourceRecordId)).length,3);
});


test('peer-reviewed broiler studies preserve farm economics, statistical significance and source conflicts',()=>{
 const ids=['ACADEMIC-BROILER-SRAGEN-2025-JIPT-13-2','ACADEMIC-BROILER-BANJARMASIN-2025-JTERNAK-16-2','ACADEMIC-BROILER-MALANG-2026-BIOWEBCONF-218-04010'];
 for(const id of ids){const source=registry.sourceRecords.find(x=>x.sourceRecordId===id);assert.ok(source);assert.equal(source.sourceType,'academic_publication');assert.deepEqual(source.commodityIds,['ayam_pedaging']);}
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/academic-broiler-production-economics-indonesia-2025-2026.json'),'utf8'));
 assert.equal(data.studies.length,4);
 const sragen=data.studies.find(x=>x.studyId==='SRAGEN-JIPT-2025');
 assert.equal(sragen.production[0].fcr,1.55);assert.equal(sragen.economics[1].netIncomeIDRPerBird,2756);
 assert.equal(sragen.qualityFlags.find(x=>x.flag==='abstract_table_net_income_difference_conflict').handling,'block_net_income_difference_until_author_clarifies');
 const banjarmasin=data.studies.find(x=>x.studyId==='BANJARMASIN-JTERNAK-2025');
 assert.equal(banjarmasin.systems[0].fcr,1.555);assert.equal(banjarmasin.systems[1].harvestAgeDays,32);
 assert.ok(banjarmasin.statisticalFindings.notSignificant.includes('FCR'));
 const malang=data.studies.find(x=>x.studyId==='MALANG-BIOWEBCONF-2026');
 assert.equal(malang.systems[0].fcr,1.51);assert.equal(malang.costStructure.feedShareOfTotalCostPercent,'73.5–74.3');
 assert.equal(data.runtimeParametersPromoted,false);
});


test('West Sumatra broiler financial study preserves CAPEX, per-cycle costs and table anomalies',()=>{
 const source=registry.sourceRecords.find(x=>x.sourceRecordId==='ACADEMIC-BROILER-WESTSUMATRA-2026-JUPET-23-1');assert.ok(source);assert.equal(source.sourceType,'academic_publication');assert.equal(source.sourceContext,'academic_study');assert.ok(source.claims.some(c=>c.status==='conflict'&&c.operationalEligibility==='blocked'));
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/academic-broiler-production-economics-indonesia-2025-2026.json'),'utf8'));
 const west=data.studies.find(x=>x.studyId==='WESTSUMATRA-JUPET-2026');assert.ok(west);assert.equal(west.cases[1].totalCapitalPerBirdIDR,324807);assert.equal(west.cases[1].incomeStatement.totalCostIDRPerCycle,655678578);assert.equal(west.cases[1].feasibility.bepPriceIDRPerKg,17985);assert.equal(west.cases[1].capexIDR.total,5247000000);
 assert.equal(west.cases[0].incomeStatement.grossProfitArithmeticDifferenceIDR,-10250);assert.equal(west.cases[1].incomeStatement.grossProfitArithmeticDifferenceIDR,3960);
 assert.equal(west.cases[2].incomeStatement.annualLiveweightExpectedFrom5Cycles,22540);assert.equal(west.annualization.cyclesPerYear,5);assert.equal(west.cases[0].financingScenario.status,'scenario_assumption_not_verified_actual_farm_debt');
 assert.equal(data.crossStudySynthesis.westSumatraBepPriceRangeIDRPerKg[0],17985);assert.equal(data.runtimeParametersPromoted,false);
});


test('BSF maggot production economics and broiler feeding trials remain separate research-only evidence',()=>{
 const ids=['ACADEMIC-BSF-POULTRY-FEED-BUSINESS-UPI-2026-EDUFORTECH-11-1','ACADEMIC-BSF-PELLET-BUSINESS-ANNUR-2025-CANNARIUM-23-2','ACADEMIC-BSF-MAGGOT-CULTIVATION-UINSUSKA-2026-KAUNIA-22-1','ACADEMIC-BROILER-BSF-TRIAL-UDAYANA-2024-JPT-12-4','ACADEMIC-BROILER-BSF-TRIAL-UDAYANA-2025-BVU-17-4','ACADEMIC-BROILER-BSF-TRIAL-ANDALAS-2026-ALIVE-3-2','ACADEMIC-BROILER-BSF-TRIAL-UB-2025-VETWORLD-18-7','ACADEMIC-BROILER-BSF-TRIAL-LITHUANIA-2026-FRONTIERS-2015084','ACADEMIC-BROILER-BSF-PRODUCT-FORMS-DORPER-2024-PS-103-4','ACADEMIC-BROILER-BSF-LIVE-LARVAE-BRAH-2025-IJPS-24','ACADEMIC-BROILER-BSF-ECON-PERMANA-2024-JAVR-14-6','GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023','DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025','AOCS-BSFL-TEMPERATURE-CONTROLLED-PRESSING-2025','SUDWISCHER-ETAL-JFS-2025-BSFL-PROCESSING','PINEM-ETAL-BSFL-OIL-PURIFICATION-2026-BIOCONF-04001'];
 for(const id of ids){const source=registry.sourceRecords.find(x=>x.sourceRecordId===id);assert.ok(source);assert.equal(source.sourceType,'academic_publication');assert.equal(source.sourceContext,'academic_study');assert.ok(['direct_observation','related_input'].includes(source.applicabilityScope));}
  const grauSource=registry.sourceRecords.find(x=>x.sourceRecordId==='GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023');
  assert.ok(grauSource.claims.some(x=>x.claimId==='BSF-GRAU-TIMEMOTION-C01'&&x.operationalEligibility==='research_only'));
  assert.ok(grauSource.claims.some(x=>x.claimId==='BSF-GRAU-UTILITY-GAP-C01'&&x.operationalEligibility==='blocked'));
  const eawagSource=registry.sourceRecords.find(x=>x.sourceRecordId==='EAWAG-SANDEC-BSFL-FRACTIONATION-GUIDE-2021');
  assert.ok(eawagSource);assert.equal(eawagSource.sourceType,'other');assert.ok(eawagSource.claims.some(x=>x.claimId==='BSFL-DRY-PRESS-YIELD-2021'&&x.operationalEligibility==='research_only'));
  assert.ok(eawagSource.claims.some(x=>x.claimId==='BSFL-NAMEPLATE-ENERGY-AND-LOCAL-COST-GATE-2021'&&x.operationalEligibility==='blocked'));
  const aocsSource=registry.sourceRecords.find(x=>x.sourceRecordId==='AOCS-BSFL-TEMPERATURE-CONTROLLED-PRESSING-2025');
  assert.ok(aocsSource);assert.ok(aocsSource.claims.some(x=>x.claimId==='BSFL-PRESS-YIELD-DENOMINATOR-GATE-2025'&&x.operationalEligibility==='blocked'));
  const ducaSource=registry.sourceRecords.find(x=>x.sourceRecordId==='DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025');
  assert.ok(ducaSource.claims.some(x=>x.claimId==='BSF-DUCA-MILL-NAMEPLATE-C01'&&x.status==='conflict'));
  assert.ok(ducaSource.claims.some(x=>x.claimId==='BSF-DUCA-PELLETIZING-GAP-C01'&&x.operationalEligibility==='blocked'));
 const nutrientSource=registry.sourceRecords.find(x=>x.sourceRecordId==='ACADEMIC-BSF-AME-CHOBANOVA-2024-POULTRY-3-3');
 const economicSource=registry.sourceRecords.find(x=>x.sourceRecordId==='ACADEMIC-BSF-BROILER-ECONOMICS-LEIPERTZ-2024-PS-103-12');
 assert.ok(nutrientSource);assert.equal(nutrientSource.sourceType,'academic_publication');assert.equal(nutrientSource.sourceContext,'academic_study');assert.equal(nutrientSource.applicabilityScope,'related_input');
 assert.ok(economicSource);assert.equal(economicSource.sourceType,'academic_publication');assert.equal(economicSource.sourceContext,'academic_study');assert.equal(economicSource.applicabilityScope,'related_input');
 const data=JSON.parse(fs.readFileSync(path.join(root,'data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json'),'utf8'));
 assert.equal(data.businessCases.length,3);assert.equal(data.feedingTrials.length,8);assert.equal(data.nutrientStudies.length,7);assert.equal(data.substrateStudies.length,2);assert.equal(data.processingStudies.length,14);assert.equal(data.economicStudies.length,1);
 assert.equal(data.nutrientStudies[4].testProducts[3].estimatedChitinGPerKgDM,59);assert.equal(data.nutrientStudies[5].products[1].proteinSolubilizationPct,38.4);
 assert.equal(data.nutrientStudies[6].chitinResults.table1PctDryBasis.portuguesePupae.mean,13.05);
 assert.equal(data.nutrientStudies[6].chitinResults.narrativePctDryBasis.portuguesePupae,13.80);assert.equal(data.processingStudies[0].conditions[8].totalEnergyKWh,9.328);
 assert.equal(data.processingStudies[1].reportedBestCondition.actualOperationalCapacityKgPerBatch,4);
 assert.equal(data.processingStudies[1].reportedBestCondition.reportedHppIDRPerKg,26316);
  assert.equal(data.processingStudies[2].studyId,'GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023');
  assert.equal(data.processingStudies[2].timeMotionRows[7].hours,0.030);
  assert.equal(data.processingStudies[3].studyId,'DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025');
  assert.equal(data.processingStudies[6].studyId,'RAMDANI-ETAL-INDONESIA-MAGGOT-FEED-PELLETIZER-2026');
  assert.equal(data.processingStudies[6].measuredPerformance.reportedSpecificEnergyKWhPerKgWetPellets,0.0664);
  assert.equal(data.processingStudies[7].derivedSteamBlanchingKWhPerKgFreshLarvae,0.14);
  assert.equal(data.processingStudies[8].derivedWaterInputLitresPerKgLarvae,10);

  assert.deepEqual(data.processingStudies[3].inventory.organicResidueMillEnergyKWhPerTonneFreshLarvae,[142,178]);
 assert.equal(data.substrateStudies[0].cycleBasis.cycleDays,14);
 assert.equal(data.substrateStudies[1].performance.feedConversionGFeedPerGGain[4],9.82);
 assert.equal(data.substrateStudies[1].chitinPctDryBasis.stageBySubstrate[6].mean,7.92);
 assert.equal(data.substrateStudies[1].frassNutrients.totalKGPerKgDM[4],39.02);
 assert.equal(data.substrateStudies[0].economicScenarios.sourcePricesIDRPerKg.frassTablePrinted,32000);
 assert.equal(data.businessCases[0].finance.hppIDRPerKg,11655);assert.equal(data.businessCases[1].derivedChecks.hppIDRPerPackage,12706.44);assert.equal(data.businessCases[2].cost.hppIDRPerKg,6400);
 assert.equal(data.feedingTrials[0].treatments[2].fcr,1.532);assert.equal(data.feedingTrials[1].treatments[3].fcr,2.245357);assert.equal(data.feedingTrials[2].treatments[3].iofcIDRPerBird,1097);assert.equal(data.feedingTrials[3].treatments[4].fcr,1.50);assert.equal(data.feedingTrials[4].treatments[2].fcrWholeTrial,1.74);assert.equal(data.feedingTrials[5].derivedMetrics.dryMatterFraction,0.324);assert.equal(data.feedingTrials[6].treatments[3].fcr,null);assert.equal(data.feedingTrials[7].controlTreatmentId,'R1');
 assert.equal(data.runtimeParametersPromoted,false);assert.equal(data.recipesCreated,0);
});
