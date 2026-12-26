const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const schema = JSON.parse(fs.readFileSync(path.join(root, 'data/production/recipe-registry.schema.json'), 'utf8'));
const registry = JSON.parse(fs.readFileSync(path.join(root, 'data/production/recipe-registry.json'), 'utf8'));

test('production recipe registry is versioned and keeps physical conversion blocked', () => {
  assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(schema.$id, 'urn:agrotycoon:production-recipe-bom-registry:v1.4');
  assert.equal(registry.schemaVersion, '1.4.0');
  assert.equal(registry.status, 'staging_blocked');
  assert.equal(registry.quantityContract, 'unconverted_simulation_market_units');
  assert.deepEqual(registry.recipes, []);
  assert.equal(registry.sourceRecords.length, 81);
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'BPS-LIVESTOCK-FIGURES-2025'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'KEMENTAN-RENSTRA-PKH-COST-2024'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'PUSDATIN-BPS-LIVESTOCK-CENSUS-2024'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'BPS-LIVESTOCK-ESTABLISHMENTS-2025'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'BPS-AGRI-PRODUCER-PRICE-CROPS-2025'));
  const kementanConsumer=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-2-5-3');
  assert.ok(kementanConsumer);
  assert.equal(kementanConsumer.verificationStatus,'reviewed_unverified');
  assert.ok(kementanConsumer.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const kementanConsumer45=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-4-5-5');
  assert.ok(kementanConsumer45);
  assert.ok(kementanConsumer45.claims.some(claim=>claim.status==='not_verifiable'&&claim.operationalEligibility==='blocked'));
  assert.ok(kementanConsumer45.claims.filter(claim=>claim.claimType==='price').every(claim=>claim.operationalEligibility==='research_only'));
  assert.deepEqual(kementanConsumer45.commodityIds,['kacang_hijau','kedelai']);
  const kementanConsumer68=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-6-5-8');
  assert.ok(kementanConsumer68);
  assert.deepEqual(kementanConsumer68.commodityIds,['kacang_tanah','ubi_kayu','ubi_jalar']);
  assert.ok(kementanConsumer68.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const kementanConsumer910=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-9-5-10');
  assert.ok(kementanConsumer910);
  assert.deepEqual(kementanConsumer910.commodityIds,['bawang_merah','bawang_putih']);
  assert.ok(kementanConsumer910.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const kementanConsumer1112=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-11-5-12');
  assert.ok(kementanConsumer1112);
  assert.deepEqual(kementanConsumer1112.commodityIds,['bayam']);
  assert.ok(kementanConsumer1112.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const kementanConsumer1314=registry.sourceRecords.find(source=>source.sourceRecordId==='KEMENTAN-CONSUMER-PRICE-2020-2024-TABLES-5-13-5-14');
  assert.ok(kementanConsumer1314);
  assert.deepEqual(kementanConsumer1314.commodityIds,['cabai_merah','cabai_rawit']);
  assert.ok(kementanConsumer1314.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const utp=registry.sourceRecords.find(source=>source.sourceRecordId==='BPS-SEP-2024-UTP-CROP-COST');
  assert.ok(utp);
  assert.equal(utp.applicabilityScope,'individual_agricultural_holding_utp_own_harvest');
  assert.ok(utp.claims.some(claim=>claim.claimId.endsWith('C02')&&claim.statement.includes('Rp11.486.060/ha')&&claim.operationalEligibility==='research_only'));
  assert.ok(utp.claims.some(claim=>claim.claimId.endsWith('C06')&&claim.statement.includes('0,48 kg/m²')&&claim.operationalEligibility==='research_only'));
  assert.ok(utp.claims.some(claim=>claim.claimId.endsWith('C09')&&claim.statement.includes('imputasi biaya/subsidi')&&claim.operationalEligibility==='research_only'));
  assert.ok(utp.claims.every(claim=>claim.operationalEligibility==='research_only'));

  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'JOURNAL-ID-BSF-BROILER-IOFC-2026'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'JOURNAL-ID-BSF-FEED-FEASIBILITY-2026'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'SPORA-FEED-DASHBOARD-2026'));
  assert.ok(registry.sourceRecords.some(source => source.sourceRecordId === 'JOURNAL-ID-CORN-IMPORT-FEED-COST-2026'));
  const sijagung=registry.sourceRecords.find(source=>source.sourceRecordId==='SIJAGUNG-LOCAL-CORN-ABSORPTION-2026');
  assert.ok(sijagung);
  assert.equal(sijagung.applicabilityScope,'related_input');
  assert.ok(sijagung.claims.some(claim=>claim.claimId.endsWith('C01')&&claim.statement.includes('Rp/kg')&&claim.operationalEligibility==='research_only'));
  assert.ok(sijagung.claims.some(claim=>claim.claimId.endsWith('C04')&&claim.operationalEligibility==='blocked'));
  assert.ok(sijagung.claims.some(claim=>claim.claimId.endsWith('C05')&&claim.statement.includes('Rp7.191/kg')));
  assert.ok(sijagung.claims.some(claim=>claim.claimId.endsWith('C08')&&claim.status==='conflict'&&claim.operationalEligibility==='blocked'));
  assert.ok(sijagung.claims.every(claim=>claim.operationalEligibility==='research_only'||claim.operationalEligibility==='blocked'));
  const policy=registry.sourceRecords.find(source=>source.sourceRecordId==='GOV-CORN-ABSORPTION-POLICY-2026');
  assert.ok(policy);
  assert.equal(policy.verificationStatus,'corroborated');
  assert.equal(policy.applicabilityScope,'related_input');
  assert.ok(policy.claims.some(claim=>claim.claimId.endsWith('C01')&&claim.statement.includes('Rp5.500/kg')&&claim.operationalEligibility==='research_only'));
  assert.ok(policy.claims.some(claim=>claim.claimId.endsWith('C02')&&claim.statement.includes('Rp6.400/kg')&&claim.operationalEligibility==='research_only'));
  assert.ok(policy.claims.every(claim=>claim.operationalEligibility==='research_only'));
  assert.ok(policy.claims.some(claim=>claim.claimId.endsWith('C06')&&claim.statement.includes('kompensasi')&&claim.operationalEligibility==='research_only'));
  assert.ok(policy.claims.some(claim=>claim.claimId.endsWith('C07')&&claim.statement.includes('APBN, APBD')&&claim.operationalEligibility==='research_only'));
  const bulog=registry.sourceRecords.find(source=>source.sourceRecordId==='BULOG-SPHP-CORN-REALIZATION-2026-11-30');
  assert.ok(bulog);
  assert.equal(bulog.verificationStatus,'corroborated');
  assert.ok(bulog.claims.some(claim=>claim.claimId.endsWith('C02')&&claim.statement.includes('294.046 ton')&&claim.operationalEligibility==='research_only'));
  assert.ok(bulog.claims.some(claim=>claim.claimId.endsWith('C03')&&claim.statement.includes('Rp5.000/kg')&&claim.operationalEligibility==='research_only'));
  assert.ok(bulog.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const usda=registry.sourceRecords.find(source=>source.sourceRecordId==='USDA-GRAIN-FEED-UPDATE-ID2026-0049');
  assert.ok(usda);
  assert.equal(usda.verificationStatus,'reviewed_unverified');
  assert.ok(usda.claims.some(claim=>claim.claimId.endsWith('C02')&&claim.statement.includes('35–40%')&&claim.operationalEligibility==='research_only'));
  assert.ok(usda.claims.some(claim=>claim.claimId.endsWith('C03')&&claim.status==='conflict'&&claim.operationalEligibility==='blocked'));
  assert.ok(usda.claims.every(claim=>claim.status==='conflict'?claim.operationalEligibility==='blocked':claim.operationalEligibility==='research_only'));
  const bpsCorn=registry.sourceRecords.find(source=>source.sourceRecordId==='BPS-KSA-CORN-OCT-2026');
  assert.ok(bpsCorn);
  assert.equal(bpsCorn.verificationStatus,'reviewed_unverified');
  assert.ok(bpsCorn.claims.some(claim=>claim.claimId.endsWith('C01')&&claim.statement.includes('1,28 juta ton')&&claim.operationalEligibility==='research_only'));
  assert.ok(bpsCorn.claims.some(claim=>claim.claimId.endsWith('C03')&&claim.statement.includes('proyeksi')&&claim.operationalEligibility==='research_only'));
  assert.equal(bpsCorn.applicabilityScope,'subsector_macro');
  assert.ok(bpsCorn.claims.every(claim=>claim.operationalEligibility==='research_only'));
  const spora=registry.sourceRecords.find(source=>source.sourceRecordId==='SPORA-FEED-DASHBOARD-2026');
  assert.ok(spora.claims.some(claim=>claim.claimId.endsWith('C03')&&claim.operationalEligibility==='research_only'&&claim.statement.includes('tidak menyebut satuan')));
  assert.ok(spora.claims.some(claim=>claim.operationalEligibility==='blocked'));
  const corn=registry.sourceRecords.find(source=>source.sourceRecordId==='JOURNAL-ID-CORN-IMPORT-FEED-COST-2026');
  assert.ok(corn.claims.every(claim=>claim.operationalEligibility==='research_only'||claim.operationalEligibility==='blocked'));
  assert.ok(registry.sourceRecords.filter(source => source.sourceRecordId.startsWith('BPS-') || source.sourceRecordId.startsWith('JOURNAL-ID-BSF-')).every(source => source.claims.every(claim => claim.status === 'conflict' || claim.status === 'not_verifiable' ? claim.operationalEligibility === 'blocked' : claim.operationalEligibility === 'research_only')));
  assert.ok(registry.sourceRecords.some((source) => source.sourceRecordId === 'ACADEMIC-OPS-001' && source.sourceType === 'academic_publication'));
  assert.ok(registry.sourceRecords.every(source => Array.isArray(source.commodityIds) && source.applicabilityScope));
  assert.ok(schema.$defs.sourceRecord.properties.commodityIds);
  assert.ok(schema.$defs.sourceRecord.properties.applicabilityScope);
  assert.equal(registry.sourceRecords[0].sourceType, 'video_library');
  assert.equal(registry.sourceRecords[0].sourceContext, 'gameplay_reference');
  assert.equal(registry.sourceRecords[0].verificationStatus, 'reviewed_unverified');
  assert.ok(registry.sourceRecords[0].claims.some((claim) => claim.claimType === 'disclaimer' && claim.operationalEligibility === 'blocked'));
  assert.ok(registry.sourceRecords[0].claims.filter((claim) => claim.claimType !== 'disclaimer' && claim.status !== 'conflict').every((claim) => claim.operationalEligibility === 'research_only'));
  assert.ok(registry.sourceRecords[0].claims.some((claim) => claim.status === 'conflict' && claim.operationalEligibility === 'blocked'));
  assert.equal(registry.sourceRecords[1].sourceRecordId, 'OWNER-BIZ-001');
  assert.equal(registry.sourceRecords[1].sourceType, 'owner_business_record');
  assert.equal(registry.sourceRecords[1].verificationStatus, 'owner_confirmed');
  assert.ok(registry.sourceRecords[1].claims.some((claim) => claim.claimId === 'OWNER-BIZ-001-C03' && claim.operationalEligibility === 'owner_approved'));
  assert.ok(registry.sourceRecords[1].claims.some((claim) => claim.status === 'conflict' && claim.operationalEligibility === 'blocked'));
  assert.ok(registry.sourceRecords.some((source) => source.sourceType === 'online_video'));
  assert.ok(registry.sourceRecords.some((source) => source.sourceType === 'recipe_website'));
  assert.ok(registry.sourceRecords.some((source) => source.sourceType === 'online_media'));
  assert.ok(registry.sourceRecords.filter((source) => source.sourceRecordId.startsWith('WEB-RECIPE-')).every((source) => source.verificationStatus === 'reviewed_unverified' && source.claims.every((claim) => claim.operationalEligibility === 'research_only')));
});

test('recipe schema requires chain, actor, product form, process, inputs, outputs, costs and evidence', () => {
  const recipe = schema.$defs.recipe;
  for (const key of ['recipeId', 'revision', 'chainId', 'nodeId', 'actorId', 'productionTier', 'processId', 'productFormId', 'quantityContract', 'inputs', 'outputs', 'costLines', 'evidence']) {
    assert.ok(recipe.required.includes(key), 'missing required recipe field: ' + key);
  }
  assert.deepEqual(schema.$defs.input.properties.sourcingMode.enum, ['buy_external', 'make_internal', 'transfer_affiliate', 'hybrid']);
  assert.deepEqual(schema.$defs.output.properties.role.enum, ['primary', 'byproduct', 'waste']);
  assert.equal(schema.$defs.input.properties.quantityContract.const, 'unconverted_simulation_market_units');
  assert.equal(schema.$defs.output.properties.quantityContract.const, 'unconverted_simulation_market_units');
});

test('schema makes unknown quantities and cost values explicit nulls and requires evidence lineage', () => {
  assert.ok(schema.$defs.input.properties.qtyPerBatch.type.includes('null'));
  assert.ok(schema.$defs.output.properties.qtyPerBatch.type.includes('null'));
  assert.ok(schema.$defs.costLine.properties.amountPerBatch.type.includes('null'));
  for (const key of ['evidenceClass', 'sourceRecordIds', 'claimIds', 'period', 'geography', 'status']) assert.ok(schema.$defs.evidence.required.includes(key));
  assert.equal(schema.required.includes('sourceRecords'), true);
  for (const sourceType of ['video_library', 'owner_business_record', 'online_video', 'recipe_website', 'online_media', 'commercial_menu', 'supplier_quote', 'field_observation']) assert.ok(schema.$defs.sourceRecord.properties.sourceType.enum.includes(sourceType));
});

const legacyRouteSchema = JSON.parse(fs.readFileSync(path.join(root, 'data/production/legacy-route-map.schema.json'), 'utf8'));
const legacyRouteMap = JSON.parse(fs.readFileSync(path.join(root, 'data/production/legacy-route-map.json'), 'utf8'));

test('legacy route map schema and data preserve the staging-only fail-closed contract', () => {
  assert.equal(legacyRouteSchema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(legacyRouteSchema.$id, 'urn:agrotycoon:legacy-production-route-map:v1.0');
  assert.equal(legacyRouteMap.schemaVersion, '1.0.0');
  assert.equal(legacyRouteMap.status, 'staging_blocked');
  assert.equal(legacyRouteMap.quantityContract, 'unconverted_simulation_market_units');
  assert.equal(legacyRouteSchema.properties.status.const, 'staging_blocked');
  assert.equal(legacyRouteSchema.properties.quantityContract.const, 'unconverted_simulation_market_units');
  assert.equal(legacyRouteSchema.$defs.record.properties.physicalConversionEnabled.const, false);
  assert.ok(legacyRouteSchema.$defs.record.properties.recipeId.type.includes('null'));
  assert.ok(legacyRouteSchema.$defs.record.properties.productFormId.type.includes('null'));
  assert.equal(legacyRouteMap.records.length, 2);
  assert.ok(legacyRouteMap.records.every(route => route.status === 'blocked_missing_recipe_and_identity' && route.physicalConversionEnabled === false));
});


test('registry schema version and claim taxonomy match all current source records',()=>{
  assert.equal(schema.properties.schemaVersion.const,registry.schemaVersion);
  const allowed=new Set(schema.$defs.sourceClaim.properties.claimType.enum);
  const used=new Set(registry.sourceRecords.flatMap(source=>source.claims.map(claim=>claim.claimType)));
  for(const claimType of used) assert.ok(allowed.has(claimType),'schema missing claim type: '+claimType);
});