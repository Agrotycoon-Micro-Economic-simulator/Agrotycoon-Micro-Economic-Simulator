const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

function loadRuntimeCrosswalk(){
  const context=vm.createContext({});
  context.window=context;
  for(const file of ["data.js","commodities.js","market_engine.js","real_economic_data.js","livestock_cost_structure.js","economic_price_translation.js","market_chain.js","market_prices.js","market_reference.js","commodity_evidence_crosswalk.js"]){
    const filename=path.join(__dirname,"..","js",file);
    vm.runInContext(fs.readFileSync(filename,"utf8"),context,{filename:file});
  }
  return {
    context,
    data:vm.runInContext("DATA",context),
    catalog:vm.runInContext("COMMODITIES",context),
    realData:context.REAL_ECONOMIC_DATA,
    api:context.AgroCommodityEvidenceCrosswalk
  };
}

test("runtime crosswalk covers the actual 60-item catalog and preserves source-key integrity",()=>{
  const {catalog,realData,api}=loadRuntimeCrosswalk();
  assert.equal(catalog.length,60);
  assert.ok(api&&api.snapshot);
  const result=api.snapshot;
  assert.equal(result.commodityCount,60);
  assert.equal(result.rows.length,60);
  assert.equal(result.translationReadyCount,0);
  assert.equal(result.evidenceAvailableCount+result.partialEvidenceCount+result.researchGapCount,60);
  assert.deepEqual(
    result.rows.map(row=>row.commodityId),
    catalog.map(item=>item.id)
  );
  for(const row of result.rows){
    assert.equal(row.translationReady,false,row.commodityId+" must remain blocked pending approval");
    assert.ok(row.gameAnchorPrice===null||Number.isFinite(row.gameAnchorPrice));
    for(const key of row.sourceKeys){
      assert.ok(Object.prototype.hasOwnProperty.call(realData,key),
        row.commodityId+" references missing research key "+key);
    }
  }
});

test("physical transaction-unit evidence is exposed separately from price evidence and game bounds",()=>{
  const {api,context}=loadRuntimeCrosswalk();
  const result=api.snapshot;
  const unitAudit=context.AgroCommodityUnits.auditQuantityContractCoverage();
  const withUnitEvidence=result.rows.filter(row=>row.marketUnitEvidence);
  assert.equal(result.marketUnitReferenceCount,58);
  assert.equal(result.missingMarketUnitReferenceCount,2);
  assert.equal(withUnitEvidence.length,unitAudit.sourceUnitReferenceCount);
  assert.deepEqual(
    result.rows.filter(row=>!row.marketUnitEvidence).map(row=>row.commodityId),
    unitAudit.missingSourceUnitReferenceIds
  );
  for(const row of withUnitEvidence){
    assert.ok(row.marketUnitEvidence.unit);
    assert.ok(row.marketUnitEvidence.productForm);
    assert.ok(row.marketUnitEvidence.status);
    assert.ok(row.quantityContract);
    assert.equal(row.quantityContract.commodityId,row.commodityId);
    assert.equal(row.translationReady,false);
  }
  assert.equal(result.agronomyProductionUnitReferenceCount,3);
  assert.equal(result.physicalInventoryConversionEnabledCount,0);
  assert.ok(result.rows.every(row=>row.quantityScaleStatus==="unconverted_legacy_simulation_index"));
  assert.ok(result.rows.every(row=>row.gameBoundsStatus==="game_balance_band"));
});
test("owner coconut anchor remains distinct from empirical price observations",()=>{
  const {api}=loadRuntimeCrosswalk();
  assert.equal(api.snapshot.utpBroilerCostPerDenominatorHeadPreviewCount,1);
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging").utpBroilerCostPerDenominatorHeadPreview;
  assert.equal(broiler.status,"source_conflict_preserved");
  assert.equal(broiler.laterPublication.perDenominatorHeadRp.productionCost,25289.012);
  assert.equal(broiler.laterPublication.perDenominatorHeadRp.feedCost,16350.924);
  assert.equal(broiler.laterPublication.arithmeticStatus,"reconciles_within_source_rounding");
  assert.equal(broiler.originalSepTranscription.perDenominatorHeadRp.productionCost,25289.016);
  assert.equal(broiler.originalSepTranscription.arithmeticStatus,"source_reported_income_mismatch_review_required");
  assert.equal(broiler.runtimeEligible,false);
  assert.equal(broiler.gameCostParameterApproved,false);
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(coconut.gameAnchorStatus,"owner_defined_game_parameter");
  assert.equal(coconut.gameAnchorPrice,3500);
  assert.equal(coconut.empiricalEvidenceStatus,"empirical_reference_available");
  assert.equal(coconut.translationReady,false);
});

test("crosswalk rejects duplicate or missing commodity identifiers",()=>{
  const {api}=loadRuntimeCrosswalk();
  assert.throws(()=>api.buildCrosswalk([{id:"x"},{id:"x"}]),/duplicate/);
  assert.throws(()=>api.buildCrosswalk([{name:"missing"}]),/duplicate/);
});

test("the crosswalk is a populated 60-item research mapping, not only a gap commentary list",()=>{
  const {catalog,realData,api}=loadRuntimeCrosswalk();
  const result=api.snapshot;
  assert.equal(result.researchProfileCount,60);
  assert.equal(result.sourceKeyIntegrityFailureCount,0);
  assert.equal(api.researchMap&&Object.keys(api.researchMap).length,60);
  for(const row of result.rows){
    assert.ok(Array.isArray(row.researchEvidenceTypes),row.commodityId+" must expose typed research evidence");
    assert.ok(typeof row.priceEvidenceStatus==="string"&&row.priceEvidenceStatus.length>0);
    assert.equal(row.sourceKeyIntegrity,true,row.commodityId+" has a research source key not present in REAL_ECONOMIC_DATA");
    assert.ok(Array.isArray(row.regionalPriceDrivers));
  }
  assert.equal(result.regionalPriceEvidenceCommodityCount,6);
  assert.ok(result.regionalPriceObservationCount>0);
  assert.ok(result.priceEvidenceCount>0);
  const maize=result.rows.find(row=>row.commodityId==="jagung");
  assert.equal(maize.regionalPriceEvidence.marketStage,"producer");
  assert.equal(maize.regionalPriceEvidence.period,"2025");
  const cornProcurement=maize.regionalCostDriverEvidence.cornFeedmillProcurement;
  assert.ok(cornProcurement);
  assert.equal(cornProcurement.sourceKey,"sijagungCornProcurement2026");
  assert.equal(cornProcurement.period,"2026-09");
  assert.equal(cornProcurement.marketStage,"feedmill_procurement");
  assert.equal(cornProcurement.national.averagePriceRpKg,7191);
  assert.equal(cornProcurement.national.volumeTon,586497.51);
  assert.equal(cornProcurement.regionGroups.length,4);
  assert.equal(cornProcurement.subregions.length,9);
  assert.equal(cornProcurement.arithmeticAudit.weightedAverageDifferenceRpKg,5.70);
  assert.equal(cornProcurement.runtimePriceApplied,false);
  assert.equal(cornProcurement.gamePriceTranslationAllowed,false);
  assert.equal(result.rows.find(row=>row.commodityId==="padi").regionalCostDriverEvidence.cornFeedmillProcurement,null);
  const feedmillQuote=maize.marketStageEvidence.find(row=>row.stage==="processorPurchase"&&row.geography==="Indonesia"&&row.period==="2026-09");
  assert.ok(feedmillQuote);
  assert.equal(feedmillQuote.value,7191);
  assert.equal(feedmillQuote.period,"2026-09");
  assert.equal(feedmillQuote.unit,"Rp/kg");
  assert.equal(feedmillQuote.evidenceStatus,"official_historical_observation");
  assert.equal(feedmillQuote.moistureContentPct,14);
  assert.equal(maize.marketStageEvidenceSummary.officialObservationCount>0,true);
  assert.equal(maize.translatedGameBandPreview.runtimePriceApplied,false);
  const aceh=maize.regionalPriceEvidence.records.find(row=>row.region==="aceh");
  assert.equal(aceh.value,7000);
  assert.equal(aceh.nationalReference,6446);
  assert.ok(Math.abs(aceh.regionalFactor-(7000/6446))<1e-12);
  assert.equal(aceh.causalAttributionStatus,"not_causally_decomposed");
  assert.equal(maize.regionalPriceTranslationStatus,"research_factor_available_game_price_translation_not_yet_approved");
  const tomato=result.rows.find(row=>row.commodityId==="tomat");
  assert.equal(tomato.priceEvidenceStatus,"no_comparable_price_observation");
  assert.ok(tomato.researchEvidenceTypes.includes("national_production"));
  assert.equal(tomato.translationReady,false);
});
test("owner es-kelapa reference is excluded from research-driven regional repricing",()=>{
  const {api}=loadRuntimeCrosswalk();
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(coconut.gameAnchorPrice,3500);
  assert.equal(coconut.gameAnchorStatus,"owner_defined_game_parameter");
  assert.equal(coconut.regionalPriceEvidence,null);
  assert.equal(coconut.translationReady,false);
});

test("regional research observations translate into a separate game-price preview with research-derived bounds",()=>{
  const {api}=loadRuntimeCrosswalk();
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  const preview=maize.translatedGameBandPreview;
  assert.ok(preview);
  assert.equal(preview.status,"translated_preview_pending_game_anchor_approval");
  assert.equal(preview.runtimePriceApplied,false);
  assert.equal(preview.gameAnchorPrice,5992);
  assert.equal(preview.empiricalValuesCopiedAsGamePrice,false);
  assert.equal(preview.boundsMethod,"game_anchor_scaled_by_observed_regional_min_max_ratio");
  const factors=preview.regionalPrices.map(row=>row.regionalFactor);
  assert.equal(preview.gameFloor,Math.round(5992*Math.min(...factors)));
  assert.equal(preview.gameCeiling,Math.round(5992*Math.max(...factors)));
  const aceh=preview.regionalPrices.find(row=>row.region==="aceh");
  assert.equal(aceh.translatedGameInitialPrice,Math.round(5992*(7000/6446)));
  assert.equal(aceh.causalAttributionStatus,"not_causally_decomposed");
  const kelapa=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(kelapa.translatedGameBandPreview,null);
});

test("nearest-region price fallbacks stay labelled derived and preserve the Jakarta markup cap",()=>{
  const {api}=loadRuntimeCrosswalk();
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  assert.equal(maize.regionalPriceEvidence.regionalCoverageCount,38);
  assert.equal(maize.regionalPriceEvidence.derivedRegionalFallbackCount,5);
  const dki=maize.translatedGameBandPreview.derivedRegionalPrices.find(row=>row.region==="dki-jakarta");
  assert.ok(dki);
  assert.equal(dki.referenceProvince,"jawa-barat");
  assert.equal(dki.sourceStatus,"derived_nearest_province_reference");
  assert.equal(dki.markupAppliedPct,0);
  assert.equal(dki.markupCapPct,30);
  assert.equal(dki.qualityStatus,"derived");
  assert.equal(dki.translatedGameInitialPrice,maize.translatedGameBandPreview.regionalPrices.find(row=>row.region==="jawa-barat").translatedGameInitialPrice);
  const soybean=api.snapshot.rows.find(row=>row.commodityId==="kedelai");
  assert.equal(soybean.regionalPriceEvidence.regionalCoverageCount,38);
  const highlands=soybean.translatedGameBandPreview.derivedRegionalPrices.find(row=>row.region==="papua-pegunungan");
  assert.equal(highlands.referenceProvince,"papua-tengah");
  assert.equal(highlands.sourceStatus,"derived_nearest_province_reference");
});

test("livestock price evidence keeps liveweight, carcass/meat and egg stages separate",()=>{
  const {api}=loadRuntimeCrosswalk();
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  assert.equal(broiler.priceEvidenceStatus,"historical_live_bird_producer_and_meat_consumer_series_separate_forms");
  assert.deepEqual(broiler.priceEvidenceStages,["producer_live_weight","consumer_meat"]);
  const cattle=api.snapshot.rows.find(row=>row.commodityId==="sapi_potong");
  assert.equal(cattle.priceEvidenceStatus,"historical_liveweight_producer_and_beef_consumer_series_separate_forms");
  const goat=api.snapshot.rows.find(row=>row.commodityId==="kambing");
  assert.equal(goat.priceEvidenceStatus,"no_comparable_price_observation");
  assert.equal(goat.empiricalEvidenceStatus,"partial_empirical_reference");
});

test("crosswalk consumes existing market-stage references and preserves owner-verified coconut prices",()=>{
  const {api,context}=loadRuntimeCrosswalk();
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(coconut.protectedOwnerBenchmark,true);
  assert.ok(coconut.marketStageEvidenceSummary.ownerVerifiedCount>=2);
  const ownerDirect=coconut.marketStageEvidence.find(row=>row.stage==="direct"&&row.evidenceStatus==="owner_verified_field_price");
  assert.ok(ownerDirect);
  assert.equal(ownerDirect.value,13000);
  assert.equal(ownerDirect.unit,"Rp/buah");
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  assert.ok(maize.marketStageEvidence.some(row=>row.evidenceStatus==="official_observation"&&row.period==="2026-01"));
  assert.ok(maize.marketStageEvidence.some(row=>row.evidenceStatus==="game_parameter"));
  assert.equal(context.MARKET_ENGINE.getPrice("jagung"),5992);
  assert.equal(maize.translatedGameBandPreview.runtimePriceApplied,false);
});

test("crosswalk exposes province-level supply evidence without converting annual output into daily stock",()=>{
  const {api}=loadRuntimeCrosswalk();
  const paddy=api.snapshot.rows.find(row=>row.commodityId==="padi");
  const paddyOutput=paddy.regionalSupplyEvidence.find(row=>row.sourceKey==="paddyProvincialProduction2025");
  assert.ok(paddyOutput);
  assert.equal(paddyOutput.observationCount,38);
  assert.equal(paddyOutput.unit,"tonne GKG/year");
  assert.equal(paddyOutput.productForm,"padi gabah kering giling (GKG)");
  assert.match(paddyOutput.runtimeUse,/annual_physical_supply_reference_only/);
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  const maizeOutput=maize.regionalSupplyEvidence.find(row=>row.sourceKey==="maizeProvincialProduction2025Provisional");
  assert.equal(maizeOutput.observationCount,37);
  assert.deepEqual(maizeOutput.missingRegions,["dki-jakarta"]);
  assert.equal(maizeOutput.unit,"tonne JPK-KA14/year");
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  const coconutOutput=coconut.regionalSupplyEvidence.find(row=>row.sourceKey==="plantationProduction2024Partial");
  assert.equal(coconutOutput.observationCount,38);
  assert.equal(coconut.protectedOwnerBenchmark,true);
  const cattle=api.snapshot.rows.find(row=>row.commodityId==="sapi_potong");
  assert.ok(cattle.regionalSupplyEvidence.some(row=>row.sourceKey==="livestockProduction2025:beef_meatyield"));
  assert.ok(cattle.regionalSupplyEvidence.some(row=>row.sourceKey==="livestockPopulation2024"));
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  assert.ok(broiler.regionalSupplyEvidence.some(row=>row.sourceKey==="livestockProduction2025:broiler_meat"));
  const catfish=api.snapshot.rows.find(row=>row.commodityId==="lele");
  assert.ok(catfish.regionalSupplyEvidence.some(row=>row.sourceKey==="aquacultureProvincialProduction2024Bps"));
  assert.ok(api.snapshot.regionalSupplyCommodityCount>0);
  assert.ok(api.snapshot.regionalSupplyObservationCount>0);
});

test("owner es-kelapa real-business reference values remain unchanged",()=>{
  const {data}=loadRuntimeCrosswalk();
  assert.equal(data.wholePrice,13000);
  assert.equal(data.laborPerFruit,500);
  assert.equal(data.buyFromFarmer,3500);
  assert.equal(data.es.price,5000);
  assert.equal(data.es.glassesPerCoconut,4);
  assert.equal(data.shop.iceKarung.price,20000);
  assert.equal(data.shop.iceKarung.portions,40);
  assert.equal(data.shop.sugarBloc.price,20000);
  assert.equal(data.shop.sugarBloc.portions,50);
  assert.equal(data.shop.cupPack.price,15000);
  assert.equal(data.shop.cupPack.pcs,50);
  assert.equal(data.shop.fridge.price,2000000);
  assert.equal(data.shop.fridge.capacity,200);
  assert.equal(200*data.buyFromFarmer,700000);
});

test("BPS 2024 producer-price extremes are preserved separately with unit normalization and comparability gates",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cassava=api.snapshot.rows.find(row=>row.commodityId==="ubi_kayu");
  const evidence=cassava.historicalRegionalPriceEvidence;
  assert.ok(evidence);
  assert.equal(evidence.marketStage,"producer");
  assert.equal(evidence.period,"2024 annual average");
  assert.equal(evidence.unit,"Rp/kg");
  assert.equal(evidence.sourceUnit,"Rp/100 kg");
  assert.equal(evidence.exactRegionalObservationCount,2);
  assert.equal(evidence.regionalCoverageCount,2);
  assert.equal(evidence.coverageStatus,"two_published_extreme_provinces_only_not_full_regional_matrix");
  assert.equal(evidence.nationalReference,4825.51);
  const high=evidence.records.find(row=>row.rank==="high");
  const low=evidence.records.find(row=>row.rank==="low");
  assert.equal(high.region,"papua-pegunungan");
  assert.equal(high.value,13437.46);
  assert.equal(low.region,"lampung");
  assert.equal(low.value,1832.24);
  assert.equal(evidence.translationEligibility,false);
  assert.equal(evidence.causalAttributionStatus,"published_extremes_do_not_decompose_causal_drivers");
  const rubber=api.snapshot.rows.find(row=>row.commodityId==="karet").historicalRegionalPriceEvidence;
  assert.equal(rubber.sourceUnit,"Rp/kg");
  assert.equal(rubber.nationalReference,9301);
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  assert.ok(maize.historicalRegionalPriceEvidence);
  assert.ok(maize.regionalPriceEvidence);
  assert.equal(api.snapshot.historicalRegionalPriceEvidenceCommodityCount,12);
  assert.equal(api.snapshot.historicalRegionalPriceObservationCount,24);
});

test("BPS 2024 livestock and aquaculture producer-price extremes preserve source trade units",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cattle=api.snapshot.rows.find(row=>row.commodityId==="sapi_potong").historicalRegionalPriceEvidence;
  assert.equal(cattle.unit,"Rp/head (standard 250 kg)");
  assert.equal(cattle.nationalReference,19009894);
  assert.equal(cattle.records.find(row=>row.rank==="high").region,"papua-tengah");
  assert.equal(cattle.records.find(row=>row.rank==="low").region,"nusa-tenggara-timur");
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging").historicalRegionalPriceEvidence;
  assert.equal(broiler.unit,"Rp/head (standard 1.5 kg)");
  assert.equal(broiler.nationalReference,52111);
  assert.equal(broiler.records.find(row=>row.rank==="high").value,121193);
  const tilapia=api.snapshot.rows.find(row=>row.commodityId==="nila").historicalRegionalPriceEvidence;
  assert.equal(tilapia.unit,"Rp/kg");
  assert.equal(tilapia.nationalReference,null);
  assert.equal(tilapia.records.find(row=>row.rank==="high").region,"papua-tengah");
  assert.equal(tilapia.records.find(row=>row.rank==="high").regionalFactor,null);
  const gourami=api.snapshot.rows.find(row=>row.commodityId==="gurami").historicalRegionalPriceEvidence;
  assert.equal(gourami.records.find(row=>row.rank==="low").region,"sumatera-selatan");
  assert.equal(gourami.translationEligibility,false);
});

test("BPS 2024 producer-price source preserves different livestock and fishery province coverage",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cattle=api.snapshot.rows.find(row=>row.commodityId==="sapi_potong").historicalRegionalPriceEvidence;
  const tilapia=api.snapshot.rows.find(row=>row.commodityId==="nila").historicalRegionalPriceEvidence;
  assert.equal(cattle.provinceCoverage.provinceCountBySubsector.livestock,37);
  assert.equal(cattle.provinceCoverage.livestockExcludes,"DKI Jakarta");
  assert.equal(tilapia.provinceCoverage.provinceCountBySubsector.fisheries,38);
  assert.equal(tilapia.surveyMethod.qualityDifferenceMayExplainRegionalVariation,true);
  assert.equal(tilapia.translationEligibility,false);
});

test("latest BPS 2025 producer-price publications are tracked without claiming numeric ingestion",()=>{
  const {realData}=loadRuntimeCrosswalk();
  const index=realData.bpsProducerPrice2025PublicationIndex;
  assert.equal(index.referenceYear,2025);
  assert.equal(index.latestPublicationDate,"2026-04-24");
  assert.equal(index.crops.publicationNumber,"06200.26010");
  assert.equal(index.crops.provinceCoverage,37);
  assert.equal(index.crops.extractionStatus,"publication_verified_tables_not_yet_ingested");
  assert.equal(index.livestockFishery.publicationNumber,"06200.26009");
  assert.equal(index.livestockFishery.provinceCoverage.livestock,37);
  assert.equal(index.livestockFishery.provinceCoverage.fisheries,38);
  assert.equal(index.livestockFishery.extractionStatus,"publication_verified_tables_not_yet_ingested");
});

test("crosswalk attaches existing regional logistics and agricultural input-cost evidence",()=>{
  const {api}=loadRuntimeCrosswalk();
  const paddy=api.snapshot.rows.find(row=>row.commodityId==="padi");
  const fuel=paddy.regionalCostDriverEvidence.fuel;
  assert.ok(fuel);
  assert.equal(fuel.sourceKey,"fuelPriceSnapshots");
  assert.equal(fuel.period,"2026-12-08");
  assert.equal(fuel.unit,"Rp/liter");
  assert.equal(fuel.coverageStatus,"secondary_report_of_official_pertamina_price_list_not_live_api");
  assert.ok(fuel.provinceRecordCount>0);
  const ntt=fuel.provinceRecords.find(row=>row.province==="Nusa Tenggara Timur");
  assert.equal(ntt.prices.biosolarNonsubsidi,23600);
  const toll=paddy.regionalCostDriverEvidence.toll;
  assert.ok(toll.segmentCount>0);
  assert.equal(toll.coverageStatus,"partial_official_segment_coverage_missing_routes_are_not_zero");
  assert.ok(toll.segments.every(row=>row.decision));
  const fertilizer=paddy.regionalCostDriverEvidence.fertilizer;
  assert.equal(fertilizer.records.length,5);
  assert.ok(fertilizer.records.every(row=>row.eligibleOnly===true));
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  assert.equal(broiler.regionalCostDriverEvidence.feed.records.length,3);
  assert.equal(broiler.regionalCostDriverEvidence.feed.unit,"Rp/kg");
  assert.equal(broiler.regionalCostDriverEvidence.causalAttributionStatus,"candidate_cost_drivers_only_not_a_causal_price_decomposition");
  assert.ok(api.snapshot.regionalFuelProvinceRecordCount>0);
  assert.ok(api.snapshot.officialTollSegmentEvidenceCount>0);
});

test("protected es-kelapa benchmark is exposed as owner data, not a research translation input",()=>{
  const {api}=loadRuntimeCrosswalk();
  const row=api.snapshot.rows.find(item=>item.commodityId==="kelapa");
  const owner=row.ownerBenchmark;
  assert.ok(owner);
  assert.equal(owner.protectedFromResearchTranslation,true);
  assert.equal(owner.wholeCoconutRetailPrice,13000);
  assert.equal(owner.farmerPurchasePrice,3500);
  assert.equal(owner.harvestLaborPerCoconut,500);
  assert.equal(owner.esKelapaPricePerGlass,5000);
  assert.equal(owner.glassesPerCoconut,4);
  assert.equal(owner.ice.price,20000);
  assert.equal(owner.ice.portions,40);
  assert.equal(owner.syrup.price,20000);
  assert.equal(owner.syrup.portions,50);
  assert.equal(owner.cupPack.price,15000);
  assert.equal(owner.cupPack.pieces,50);
  assert.equal(owner.refrigerator.price,2000000);
  assert.equal(owner.refrigerator.capacity,200);
  assert.equal(owner.ownerExample.inventoryQuantity,200);
  assert.equal(owner.ownerExample.inventoryValue,700000);
  assert.equal(owner.ownerExample.separateHarvestLaborTotal,50000);
  assert.equal(owner.ownerExample.reconciliationStatus,"not_reconciled_with_500_IDR_per_coconut_times_200_quantity");
  assert.equal(owner.noCoconutMilkInOwnerReference,true);
  assert.equal(owner.ownerRealBusinessDoesNotSellThroughTengkulak,true);
  assert.deepEqual(row.ownerBenchmark.costSeparation,["coconut inventory","harvest labor","ice","syrup","cups","water"]);
  assert.equal(row.translatedGameBandPreview,null);
  assert.equal(row.translatedProducerGameBandPreview,null);
  assert.equal(row.kementanRegionalPriceEvidence.unit,"Rp/butir");
  assert.equal(row.kementanRegionalPriceEvidence.nationalReference,3422);
  assert.equal(row.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(row.kementanRegionalPriceEvidence.translationEligibility,false);
});

test("commodity price evidence stages remain distinct when producer and consumer observations coexist",()=>{
  const {api}=loadRuntimeCrosswalk();
  const shallot=api.snapshot.rows.find(row=>row.commodityId==="bawang_merah");
  assert.deepEqual(shallot.priceEvidenceStages,["consumer","producer"]);
  assert.equal(shallot.regionalPriceEvidence.marketStage,"consumer");
  assert.equal(shallot.historicalRegionalPriceEvidence.marketStage,"producer");
  const redChili=api.snapshot.rows.find(row=>row.commodityId==="cabai_merah");
  assert.deepEqual(redChili.priceEvidenceStages,["consumer","producer"]);
  assert.equal(redChili.regionalPriceEvidence.marketStage,"consumer");
  assert.equal(redChili.commodityEconomicsEvidence,null);
});

test("full Kementan 2024 producer-price matrices translate regional factors without imputing null cells",()=>{
  const {api}=loadRuntimeCrosswalk();
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung");
  const maizeEvidence=maize.kementanRegionalPriceEvidence;
  assert.ok(maizeEvidence);
  assert.equal(maizeEvidence.sourceTable,"2.2");
  assert.equal(maizeEvidence.unit,"Rp/kg");
  assert.equal(maizeEvidence.marketStage,"producer");
  assert.equal(maizeEvidence.nationalReference,5909);
  assert.equal(maizeEvidence.exactRegionalObservationCount,33);
  assert.equal(maizeEvidence.translationEligibility,"relative_regional_preview_only");
  assert.equal(maizeEvidence.missingRegions.length,4);
  assert.deepEqual(maizeEvidence.historicalYears,[2020,2021,2022,2023,2024]);
  const acehHistory=maizeEvidence.history.find(row=>row.region==="aceh");
  assert.equal(acehHistory.valuesByYear[2020],3851);
  assert.equal(acehHistory.valuesByYear[2024],4938);
  assert.ok(maizeEvidence.missingRegions.includes("kepulauan-riau"));
  const preview=maize.translatedProducerGameBandPreview;
  assert.equal(preview.status,"translated_preview_pending_game_anchor_approval");
  assert.equal(preview.runtimePriceApplied,false);
  assert.equal(preview.marketStage,"producer");
  assert.equal(preview.gameAnchorMarketStageStatus,"legacy_base_price_market_stage_not_yet_verified");
  assert.equal(preview.regionalPrices.length,33);
  const aceh=preview.regionalPrices.find(row=>row.region==="aceh");
  assert.equal(aceh.researchPrice,4938);
  assert.equal(aceh.translatedGameInitialPrice,Math.round(maize.gameAnchorPrice*(4938/5909)));
  assert.equal(preview.empiricalValuesCopiedAsGamePrice,false);
  const shallot=api.snapshot.rows.find(row=>row.commodityId==="bawang_merah");
  assert.equal(shallot.kementanRegionalPriceEvidence.sourceTable,"2.8");
  assert.equal(shallot.kementanRegionalPriceEvidence.nationalReference,31673);
  assert.equal(shallot.kementanRegionalPriceEvidence.exactRegionalObservationCount,34);
  assert.equal(shallot.kementanRegionalPriceEvidence.missingRegions.length,3);
  assert.ok(shallot.translatedProducerGameBandPreview);
  assert.equal(shallot.translatedProducerGameBandPreview.regionalPrices.length,34);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("Kementan 2024 full producer matrices extend to garlic and spinach with nulls preserved",()=>{
  const {api}=loadRuntimeCrosswalk();
  const garlic=api.snapshot.rows.find(row=>row.commodityId==="bawang_putih");
  const garlicEvidence=garlic.kementanRegionalPriceEvidence;
  assert.equal(garlicEvidence.sourceTable,"2.9");
  assert.equal(garlicEvidence.nationalReference,37287);
  assert.equal(garlicEvidence.exactRegionalObservationCount,24);
  assert.equal(garlicEvidence.missingRegions.length,13);
  assert.equal(garlicEvidence.records.find(row=>row.region==="aceh").value,31868);
  assert.equal(garlic.translatedProducerGameBandPreview.marketStage,"producer");
  assert.equal(garlic.translatedProducerGameBandPreview.regionalPrices.length,24);
  const spinach=api.snapshot.rows.find(row=>row.commodityId==="bayam");
  const spinachEvidence=spinach.kementanRegionalPriceEvidence;
  assert.equal(spinachEvidence.sourceTable,"2.10");
  assert.equal(spinachEvidence.nationalReference,7682);
  assert.equal(spinachEvidence.exactRegionalObservationCount,37);
  assert.equal(spinachEvidence.missingRegions.length,0);
  assert.equal(spinachEvidence.records.find(row=>row.region==="papua-pegunungan").value,27745);
  assert.equal(spinach.translatedProducerGameBandPreview.regionalPrices.length,37);
  assert.deepEqual(garlic.priceEvidenceStages,["consumer","producer"]);
  assert.equal(garlic.regionalPriceEvidence.marketStage,"consumer");
  assert.equal(garlic.kementanRegionalPriceEvidence.marketStage,"producer");
});

test("Kementan 2024 red-chili producer matrices cover 36 and 37 provinces separately from Bapanas consumer prices",()=>{
  const {api}=loadRuntimeCrosswalk();
  const red=api.snapshot.rows.find(row=>row.commodityId==="cabai_merah");
  assert.equal(red.kementanRegionalPriceEvidence.sourceTable,"2.12");
  assert.equal(red.kementanRegionalPriceEvidence.nationalReference,38943);
  assert.equal(red.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.deepEqual(red.kementanRegionalPriceEvidence.missingRegions,["papua-selatan"]);
  assert.equal(red.kementanRegionalPriceEvidence.records.find(row=>row.region==="papua-pegunungan").value,78375);
  assert.equal(red.regionalPriceEvidence.marketStage,"consumer");
  assert.equal(red.translatedProducerGameBandPreview.marketStage,"producer");
  assert.equal(red.translatedProducerGameBandPreview.regionalPrices.length,36);
  const rawit=api.snapshot.rows.find(row=>row.commodityId==="cabai_rawit");
  assert.equal(rawit.kementanRegionalPriceEvidence.sourceTable,"2.13");
  assert.equal(rawit.kementanRegionalPriceEvidence.nationalReference,45698);
  assert.equal(rawit.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  assert.equal(rawit.kementanRegionalPriceEvidence.missingRegions.length,0);
  assert.equal(rawit.kementanRegionalPriceEvidence.records.find(row=>row.region==="papua-pegunungan").value,80314);
  assert.equal(rawit.regionalPriceEvidence.marketStage,"consumer");
  assert.equal(rawit.translatedProducerGameBandPreview.regionalPrices.length,37);
});

test("Kementan 2024 full provincial matrices cover long beans, water spinach, potato and cucumber",()=>{
  const {api}=loadRuntimeCrosswalk();
  const beans=api.snapshot.rows.find(row=>row.commodityId==="kacang_panjang");
  assert.equal(beans.kementanRegionalPriceEvidence.sourceTable,"2.14");
  assert.equal(beans.kementanRegionalPriceEvidence.nationalReference,7857);
  assert.equal(beans.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  assert.equal(beans.translatedProducerGameBandPreview.regionalPrices.length,37);
  const waterSpinach=api.snapshot.rows.find(row=>row.commodityId==="kangkung");
  assert.equal(waterSpinach.kementanRegionalPriceEvidence.sourceTable,"2.15");
  assert.equal(waterSpinach.kementanRegionalPriceEvidence.nationalReference,6578);
  assert.equal(waterSpinach.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(waterSpinach.kementanRegionalPriceEvidence.missingRegions.length,1);
  const potato=api.snapshot.rows.find(row=>row.commodityId==="kentang");
  assert.equal(potato.kementanRegionalPriceEvidence.sourceTable,"2.16");
  assert.equal(potato.kementanRegionalPriceEvidence.nationalReference,16790);
  assert.equal(potato.kementanRegionalPriceEvidence.exactRegionalObservationCount,31);
  assert.equal(potato.kementanRegionalPriceEvidence.missingRegions.length,6);
  const cucumber=api.snapshot.rows.find(row=>row.commodityId==="mentimun");
  assert.equal(cucumber.kementanRegionalPriceEvidence.sourceTable,"2.17");
  assert.equal(cucumber.kementanRegionalPriceEvidence.nationalReference,6411);
  assert.equal(cucumber.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(cucumber.kementanRegionalPriceEvidence.missingRegions.length,1);
});

test("Kementan 2024 matrices extend to cabbage, long eggplant, tomato, carrot and citrus",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cabbage=api.snapshot.rows.find(row=>row.commodityId==="kubis");
  assert.equal(cabbage.kementanRegionalPriceEvidence.sourceTable,"2.18");
  assert.equal(cabbage.kementanRegionalPriceEvidence.nationalReference,10372);
  assert.equal(cabbage.kementanRegionalPriceEvidence.exactRegionalObservationCount,32);
  const eggplant=api.snapshot.rows.find(row=>row.commodityId==="terong");
  assert.equal(eggplant.kementanRegionalPriceEvidence.sourceTable,"2.19");
  assert.equal(eggplant.kementanRegionalPriceEvidence.nationalReference,7701);
  assert.equal(eggplant.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  assert.equal(eggplant.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(eggplant.translatedProducerGameBandPreview,null);
  const tomato=api.snapshot.rows.find(row=>row.commodityId==="tomat");
  assert.equal(tomato.kementanRegionalPriceEvidence.sourceTable,"2.20");
  assert.equal(tomato.kementanRegionalPriceEvidence.nationalReference,11955);
  assert.equal(tomato.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  const carrot=api.snapshot.rows.find(row=>row.commodityId==="wortel");
  assert.equal(carrot.kementanRegionalPriceEvidence.sourceTable,"2.21");
  assert.equal(carrot.kementanRegionalPriceEvidence.nationalReference,13071);
  assert.equal(carrot.kementanRegionalPriceEvidence.exactRegionalObservationCount,27);
  assert.equal(carrot.kementanRegionalPriceEvidence.missingRegions.length,10);
  const citrus=api.snapshot.rows.find(row=>row.commodityId==="jeruk");
  assert.equal(citrus.kementanRegionalPriceEvidence.sourceTable,"2.22");
  assert.equal(citrus.kementanRegionalPriceEvidence.nationalReference,11802);
  assert.equal(citrus.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  assert.equal(citrus.translatedProducerGameBandPreview.regionalPrices.length,37);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("Kementan papaya, watermelon and coconut matrices preserve product and owner-reference gates",()=>{
  const {api}=loadRuntimeCrosswalk();
  const papaya=api.snapshot.rows.find(row=>row.commodityId==="pepaya");
  assert.equal(papaya.kementanRegionalPriceEvidence.sourceTable,"2.24");
  assert.equal(papaya.kementanRegionalPriceEvidence.nationalReference,5311);
  assert.equal(papaya.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(papaya.kementanRegionalPriceEvidence.records.find(row=>row.region==="papua-barat").value,11658);
  assert.equal(papaya.translatedProducerGameBandPreview.regionalPrices.length,36);
  const watermelon=api.snapshot.rows.find(row=>row.commodityId==="semangka");
  assert.equal(watermelon.kementanRegionalPriceEvidence.sourceTable,"2.28");
  assert.equal(watermelon.kementanRegionalPriceEvidence.nationalReference,8309);
  assert.equal(watermelon.kementanRegionalPriceEvidence.exactRegionalObservationCount,22);
  assert.equal(watermelon.kementanRegionalPriceEvidence.translationEligibility,"relative_regional_preview_only");
  assert.equal(watermelon.translatedProducerGameBandPreview.regionalPrices.length,22);
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(coconut.kementanRegionalPriceEvidence.sourceTable,"2.29");
  assert.equal(coconut.kementanRegionalPriceEvidence.unit,"Rp/butir");
  assert.equal(coconut.kementanRegionalPriceEvidence.nationalReference,3422);
  assert.equal(coconut.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(coconut.translatedProducerGameBandPreview,null);
  assert.equal(coconut.ownerBenchmark.protectedFromResearchTranslation,true);
  assert.equal(coconut.ownerBenchmark.wholeCoconutRetailPrice,13000);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("Kementan oil-palm and thick-rubber producer matrices preserve units and block unverified forms",()=>{
  const {api}=loadRuntimeCrosswalk();
  const palm=api.snapshot.rows.find(row=>row.commodityId==="kelapa_sawit");
  assert.equal(palm.kementanRegionalPriceEvidence.sourceTable,"2.30");
  assert.equal(palm.kementanRegionalPriceEvidence.unit,"Rp/kg");
  assert.equal(palm.kementanRegionalPriceEvidence.nationalReference,2105);
  assert.equal(palm.kementanRegionalPriceEvidence.exactRegionalObservationCount,21);
  assert.equal(palm.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(palm.translatedProducerGameBandPreview,null);
  const rubber=api.snapshot.rows.find(row=>row.commodityId==="karet");
  assert.equal(rubber.kementanRegionalPriceEvidence.sourceTable,"2.31");
  assert.equal(rubber.kementanRegionalPriceEvidence.nationalReference,9301);
  assert.equal(rubber.kementanRegionalPriceEvidence.exactRegionalObservationCount,19);
  assert.equal(rubber.kementanRegionalPriceEvidence.records.find(row=>row.region==="sulawesi-selatan").value,11053);
  assert.equal(rubber.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(rubber.translatedProducerGameBandPreview,null);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("robusta and cocoa producer matrices map to runtime while unmapped crops remain research-only",()=>{
  const {api,catalog}=loadRuntimeCrosswalk();
  const coffee=api.snapshot.rows.find(row=>row.commodityId==="kopi");
  assert.equal(coffee.kementanRegionalPriceEvidence.sourceTable,"2.32");
  assert.equal(coffee.kementanRegionalPriceEvidence.nationalReference,38789);
  assert.equal(coffee.kementanRegionalPriceEvidence.exactRegionalObservationCount,22);
  assert.equal(coffee.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(coffee.translatedProducerGameBandPreview,null);
  const cocoa=api.snapshot.rows.find(row=>row.commodityId==="kakao");
  assert.equal(cocoa.kementanRegionalPriceEvidence.sourceTable,"2.33");
  assert.equal(cocoa.kementanRegionalPriceEvidence.nationalReference,47270);
  assert.equal(cocoa.kementanRegionalPriceEvidence.exactRegionalObservationCount,30);
  assert.equal(cocoa.translatedProducerGameBandPreview.regionalPrices.length,30);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
  assert.equal(api.snapshot.unmappedResearchRecordCount,5);
  assert.equal(api.snapshot.unmappedResearchObservationCount,137);
  const unmapped=api.snapshot.unmappedResearchRecords;
  assert.deepEqual(unmapped.map(row=>row.commodityId).sort(),["cengkeh","kemiri","pala","telur_ayam_buras","telur_ayam_ras"]);
  assert.deepEqual(unmapped.map(row=>row.sourceTable).sort(),["2.35","2.36","2.37","2.44","2.45"]);
  assert.ok(unmapped.every(row=>row.runtimeMappingStatus==="unmapped_runtime_id"&&row.translationEligibility===false));
  assert.ok(!catalog.some(row=>["cengkeh","kemiri","pala"].includes(row.id)));
});

test("all Kementan 2020-2024 research matrices have 37 province rows and five annual cells",()=>{
  const {realData,api}=loadRuntimeCrosswalk();
  const dataset=realData.kementanProducerPrices2024;
  assert.equal(dataset.provinces.length,37);
  assert.equal(dataset.referenceYears.length,5);
  assert.equal(Object.keys(dataset.records).length,39);
  for(const [commodityId,record] of Object.entries(dataset.records)){
    assert.equal(record.years.length,5,commodityId+" year columns");
    assert.equal(record.national.length,5,commodityId+" national series");
    assert.equal(record.values.length,37,commodityId+" province rows");
    for(const [index,values] of record.values.entries()){
      assert.equal(values.length,5,commodityId+" row "+index+" annual cells");
      assert.ok(values.every(value=>value===null||(Number.isFinite(value)&&value>=0)),
        commodityId+" row "+index+" must preserve numeric values or nulls");
    }
    assert.ok(record.national.every(value=>Number.isFinite(value)&&value>=0),commodityId+" national values");
  }
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.unmappedResearchRecordCount,5);
});

test("Kementan liveweight cattle matrix translates regional factors while retaining per-head game anchor units",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cattle=api.snapshot.rows.find(row=>row.commodityId==="sapi_potong");
  const evidence=cattle.kementanRegionalPriceEvidence;
  assert.equal(evidence.sourceTable,"2.38");
  assert.equal(evidence.unit,"Rp/kg berat hidup");
  assert.equal(evidence.nationalReference,76040);
  assert.equal(evidence.exactRegionalObservationCount,37);
  assert.equal(evidence.gameAnchorUnit,"Rp/ternak");
  assert.ok(evidence.anchorUnitNote.includes("250 kg"));
  const preview=cattle.translatedProducerGameBandPreview;
  assert.equal(preview.marketStage,"producer");
  assert.equal(preview.unit,"Rp/kg berat hidup");
  assert.equal(preview.gameAnchorUnit,"Rp/ternak");
  assert.ok(preview.anchorUnitNote.includes("250 kg"));
  assert.equal(preview.gameAnchorStatus,"legacy_game_anchor_requires_independent_review");
  assert.equal(preview.regionalPrices.length,37);
  const aceh=preview.regionalPrices.find(row=>row.region==="aceh");
  assert.equal(aceh.researchPrice,91965);
  assert.equal(aceh.translatedGameInitialPrice,Math.round(cattle.gameAnchorPrice*(91965/76040)));
  assert.equal(preview.runtimePriceApplied,false);
  assert.equal(preview.empiricalValuesCopiedAsGamePrice,false);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("goat, generic chicken and duck producer-price matrices retain distinct liveweight contracts",()=>{
  const {api}=loadRuntimeCrosswalk();
  const goat=api.snapshot.rows.find(row=>row.commodityId==="kambing");
  assert.equal(goat.kementanRegionalPriceEvidence.sourceTable,"2.40");
  assert.equal(goat.kementanRegionalPriceEvidence.nationalReference,137258);
  assert.equal(goat.kementanRegionalPriceEvidence.exactRegionalObservationCount,33);
  assert.equal(goat.kementanRegionalPriceEvidence.unit,"Rp/kg berat hidup");
  assert.equal(goat.translatedProducerGameBandPreview.gameAnchorUnit,"Rp/ternak");
  assert.ok(goat.translatedProducerGameBandPreview.anchorUnitNote.includes("20 kg"));
  assert.equal(goat.translatedProducerGameBandPreview.regionalPrices.length,33);
  const chicken=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  assert.equal(chicken.kementanRegionalPriceEvidence.sourceTable,"2.42");
  assert.equal(chicken.kementanRegionalPriceEvidence.nationalReference,34741);
  assert.equal(chicken.kementanRegionalPriceEvidence.exactRegionalObservationCount,35);
  assert.equal(chicken.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(chicken.translatedProducerGameBandPreview,null);
  const duck=api.snapshot.rows.find(row=>row.commodityId==="bebek");
  assert.equal(duck.kementanRegionalPriceEvidence.sourceTable,"2.43");
  assert.equal(duck.kementanRegionalPriceEvidence.nationalReference,54231);
  assert.equal(duck.kementanRegionalPriceEvidence.exactRegionalObservationCount,36);
  assert.equal(duck.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(duck.translatedProducerGameBandPreview,null);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});
test("layer and native egg price matrices remain research-only without runtime egg commodity IDs",()=>{
  const {api,catalog}=loadRuntimeCrosswalk();
  const layerEggs=api.snapshot.unmappedResearchRecords.find(row=>row.commodityId==="telur_ayam_ras");
  const nativeEggs=api.snapshot.unmappedResearchRecords.find(row=>row.commodityId==="telur_ayam_buras");
  assert.equal(layerEggs.sourceTable,"2.44");
  assert.equal(layerEggs.unit,"Rp/kg");
  assert.equal(layerEggs.exactRegionalObservationCount,37);
  assert.equal(nativeEggs.sourceTable,"2.45");
  assert.equal(nativeEggs.unit,"Rp/10 butir");
  assert.equal(nativeEggs.exactRegionalObservationCount,35);
  assert.ok(!catalog.some(row=>["telur_ayam_ras","telur_ayam_buras"].includes(row.id)));
  assert.equal(api.snapshot.unmappedResearchRecordCount,5);
  assert.equal(api.snapshot.unmappedResearchObservationCount,137);
});

test("mango source anomalies and Ambon-banana product form are retained but not translated",()=>{
  const {api}=loadRuntimeCrosswalk();
  const mango=api.snapshot.rows.find(row=>row.commodityId==="mangga");
  assert.equal(mango.kementanRegionalPriceEvidence.sourceTable,"2.23");
  assert.equal(mango.kementanRegionalPriceEvidence.nationalReference,14607);
  assert.equal(mango.kementanRegionalPriceEvidence.exactRegionalObservationCount,33);
  assert.equal(mango.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(mango.translatedProducerGameBandPreview,null);
  assert.equal(mango.kementanRegionalPriceEvidence.records.find(row=>row.region==="jawa-timur").value,744);
  const banana=api.snapshot.rows.find(row=>row.commodityId==="pisang");
  assert.equal(banana.kementanRegionalPriceEvidence.sourceTable,"2.25");
  assert.equal(banana.kementanRegionalPriceEvidence.productForm,"pisang Ambon; runtime catalog form is generic pisang");
  assert.equal(banana.kementanRegionalPriceEvidence.nationalReference,10790);
  assert.equal(banana.kementanRegionalPriceEvidence.unit,"Rp/sisir");
  assert.equal(banana.kementanRegionalPriceEvidence.exactRegionalObservationCount,37);
  assert.equal(banana.kementanRegionalPriceEvidence.translationEligibility,false);
  assert.equal(banana.translatedProducerGameBandPreview,null);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("pepper producer-price matrix maps to runtime with published nulls and independent game anchor",()=>{
  const {api,realData}=loadRuntimeCrosswalk();
  const pepper=api.snapshot.rows.find(row=>row.commodityId==="lada");
  const evidence=pepper.kementanRegionalPriceEvidence;
  assert.equal(evidence.sourceTable,"2.34");
  assert.equal(evidence.productForm,"lada/merica; grade and processing form not specified");
  assert.equal(evidence.unit,"Rp/kg");
  assert.equal(evidence.nationalReference,80189);
  assert.equal(evidence.exactRegionalObservationCount,19);
  assert.equal(evidence.history.length,37);
  assert.equal(evidence.history.find(row=>row.region==="aceh").valuesByYear[2024],null);
  assert.equal(evidence.records.find(row=>row.region==="lampung").value,69380);
  assert.equal(evidence.records.find(row=>row.region==="sumatera-utara").value,91546);
  assert.equal(pepper.gameAnchorPrice,55000);
  assert.equal(pepper.gameAnchorStatus,"legacy_game_anchor_requires_independent_review");
  assert.equal(pepper.translatedProducerGameBandPreview.runtimePriceApplied,false);
  assert.equal(pepper.translatedProducerGameBandPreview.empiricalValuesCopiedAsGamePrice,false);
  assert.equal(pepper.translatedProducerGameBandPreview.regionalPrices.length,19);
  assert.equal(realData.kementanProducerPrices2024.records.lada.sourceRowNote.includes("repeats Papua Pegunungan"),true);
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("five additional primary-crop producer matrices map to existing runtime commodities",()=>{
  const {api,realData}=loadRuntimeCrosswalk();
  const cases=[
    {id:"kacang_hijau",table:"2.3",national:20438,count:30,province:"aceh",value:17594},
    {id:"kedelai",table:"2.4",national:12280,count:19,province:"lampung",value:11296},
    {id:"kacang_tanah",table:"2.5",national:20525,count:37,province:"papua-pegunungan",value:52025},
    {id:"ubi_kayu",table:"2.6",national:4826,count:37,province:"papua-pegunungan",value:13437},
    {id:"ubi_jalar",table:"2.7",national:6401,count:37,province:"papua-pegunungan",value:13880}
  ];
  for(const item of cases){
    const row=api.snapshot.rows.find(entry=>entry.commodityId===item.id);
    const evidence=row.kementanRegionalPriceEvidence;
    assert.ok(evidence,item.id+" evidence must be mapped");
    assert.equal(evidence.sourceTable,item.table);
    assert.equal(evidence.unit,"Rp/kg");
    assert.equal(evidence.marketStage,"producer");
    assert.equal(evidence.nationalReference,item.national);
    assert.equal(evidence.exactRegionalObservationCount,item.count);
    assert.equal(evidence.records.find(entry=>entry.region===item.province).value,item.value);
    assert.ok(row.translatedProducerGameBandPreview,item.id+" should receive a provisional translation preview");
    assert.equal(row.translatedProducerGameBandPreview.runtimePriceApplied,false);
    assert.equal(row.translatedProducerGameBandPreview.empiricalValuesCopiedAsGamePrice,false);
    assert.equal(row.translatedProducerGameBandPreview.gameAnchorStatus,"legacy_game_anchor_requires_independent_review");
    assert.equal(realData.kementanProducerPrices2024.records[item.id].values.length,37);
  }
  assert.equal(api.snapshot.kementanRegionalPriceCommodityCount,34);
  assert.equal(api.snapshot.kementanRegionalPriceObservationCount,1087);
});

test("BPS SEP UTP cost/yield benchmarks are exposed separately from game prices and unmatched forms",()=>{
  const {api,realData,catalog}=loadRuntimeCrosswalk();
  assert.equal(api.snapshot.utpCropBenchmarkRecordCount,8);
  assert.equal(api.snapshot.utpCropBenchmarkMappedRecordCount,5);
  assert.equal(api.snapshot.unmappedUtpCropRecordCount,3);
  const mappedIds=["padi","jagung","bawang_merah","cabai_rawit","kelapa"];
  for(const id of mappedIds){
    const row=api.snapshot.rows.find(entry=>entry.commodityId===id);
    assert.ok(row.utpCropBenchmarkEvidence,id+" UTP evidence must be exposed");
    assert.ok(row.sourceKeys.includes("utpCropBenchmarks2024"));
    assert.equal(row.sourceKeyIntegrity,true);
    assert.equal(row.utpCropBenchmarkEvidence.period,"2024");
    assert.equal(row.utpCropBenchmarkEvidence.unitType,"UTP");
    assert.equal(row.utpCropBenchmarkEvidence.runtimePriceApplied,false);
    assert.equal(row.utpCropBenchmarkEvidence.gamePriceTranslationAllowed,false);
  }
  const shallot=api.snapshot.rows.find(row=>row.commodityId==="bawang_merah").utpCropBenchmarkEvidence;
  assert.equal(shallot.table,"2.3");
  assert.equal(shallot.productionCostRp,75286090);
  assert.equal(shallot.producerPriceRpPerKg,20630);
  assert.equal(shallot.productivity.equivalentKgPerHa,7300);
  const rawit=api.snapshot.rows.find(row=>row.commodityId==="cabai_rawit").utpCropBenchmarkEvidence;
  assert.equal(rawit.table,"2.7");
  assert.equal(rawit.productionCostRp,34607540);
  const coconut=api.snapshot.rows.find(row=>row.commodityId==="kelapa");
  assert.equal(coconut.protectedOwnerBenchmark,true);
  assert.equal(coconut.ownerBenchmark.protectedFromResearchTranslation,true);
  assert.equal(coconut.utpCropBenchmarkEvidence.denominator,"per 100 pohon; UTP panen sendiri");
  const unmatched=api.snapshot.unmappedUtpCropRecords.map(row=>row.commodityId).sort();
  assert.deepEqual(unmatched,["cabai_hijau","cabai_merah_besar","cabai_merah_keriting"]);
  assert.ok(unmatched.every(id=>!catalog.some(item=>item.id===id)));
  assert.ok(api.snapshot.unmappedUtpCropRecords.every(row=>row.runtimePriceApplied===false&&row.gamePriceTranslationAllowed===false));
  const green=api.snapshot.unmappedUtpCropRecords.find(row=>row.commodityId==="cabai_hijau");
  const bigRed=api.snapshot.unmappedUtpCropRecords.find(row=>row.commodityId==="cabai_merah_besar");
  const curly=api.snapshot.unmappedUtpCropRecords.find(row=>row.commodityId==="cabai_merah_keriting");
  assert.equal(green.costScalePreview.normalizedProductionCostPerGameAreaRp,16086.76);
  assert.equal(green.costScalePreview.normalizedYieldKgPerGameArea,2.08);
  assert.equal(green.costCompositionPreview.status,"derived_cost_share_index_preview");
  assert.equal(green.costCompositionPreview.observedShareTotalPercent,100);
  assert.equal(bigRed.costScalePreview.normalizedProductionCostPerGameAreaRp,24310.276);
  assert.equal(bigRed.costScalePreview.normalizedYieldKgPerGameArea,2.36);
  assert.equal(bigRed.costCompositionPreview.status,"source_share_sum_mismatch_review_required");
  assert.equal(bigRed.costCompositionPreview.observedShareTotalPercent,100.01);
  assert.equal(curly.costScalePreview.normalizedProductionCostPerGameAreaRp,21883.848);
  assert.equal(curly.costScalePreview.normalizedYieldKgPerGameArea,1.92);
  assert.equal(curly.costCompositionPreview.status,"source_share_sum_mismatch_review_required");
  assert.equal(curly.costCompositionPreview.observedShareTotalPercent,99.99);
  for(const row of [green,bigRed,curly]){
    assert.equal(row.costScalePreview.runtimeCostApplied,false);
    assert.equal(row.costScalePreview.hppEligible,false);
    assert.equal(row.costCompositionPreview.runtimeEligible,false);
    assert.equal(row.costCompositionPreview.currency,null);
  }
  assert.equal(realData.utpCropBenchmarks2024.records.cabai_merah_besar.producerPriceRpPerKg,27810);
});

test("2024 secondary-crop production is available as 38-province regional supply evidence",()=>{
  const {api}=loadRuntimeCrosswalk();
  const cases=[
    {id:"kedelai",count:33,missing:5,national:230209,table:"2.1.5",region:"aceh",value:7101,diff:-1},
    {id:"kacang_tanah",count:36,missing:2,national:291739,table:"2.1.6",region:"jawa-timur",value:93181,diff:1},
    {id:"kacang_hijau",count:34,missing:4,national:113149,table:"2.1.7",region:"jawa-tengah",value:57189,diff:0},
    {id:"ubi_kayu",count:37,missing:1,national:16706443,table:"2.1.8",region:"lampung",value:7906179,diff:-2},
    {id:"ubi_jalar",count:37,missing:1,national:1489596,table:"2.1.9",region:"papua-pegunungan",value:84,diff:0}
  ];
  for(const item of cases){
    const row=api.snapshot.rows.find(entry=>entry.commodityId===item.id);
    const evidence=row.regionalSupplyEvidence.find(entry=>entry.sourceKey==="secondaryCropProduction2024");
    assert.ok(evidence,item.id+" supply evidence must be mapped");
    assert.equal(evidence.measure,"annual_production");
    assert.equal(evidence.unit,"tonne/year");
    assert.equal(evidence.period,2024);
    assert.equal(evidence.sourceTable,item.table);
    assert.equal(evidence.nationalReferenceTon,item.national);
    assert.equal(evidence.observationCount,item.count);
    assert.equal(evidence.missingRegions.length,item.missing);
    assert.equal(evidence.records.find(entry=>entry.region===item.region).value,item.value);
    assert.equal(evidence.provinceSumAuditTon.differenceFromPublishedNational,item.diff);
    assert.equal(evidence.runtimeUse,"reference_only_not_daily_market_supply");
    assert.ok(row.sourceKeys.includes("secondaryCropProduction2024"));
    assert.equal(row.sourceKeyIntegrity,true);
  }
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="kedelai").regionalSupplyEvidence.find(entry=>entry.sourceKey==="secondaryCropProduction2024").productFormStatus,"explicit_source_note");
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="kacang_hijau").regionalSupplyEvidence.find(entry=>entry.sourceKey==="secondaryCropProduction2024").productFormStatus,"butuh_riset_lanjutan");
});


test("crosswalk delegates multi-source game calibration to the existing translator without promoting runtime data",()=>{
 const {api}=loadRuntimeCrosswalk();
 const evidence=[
  {sourceId:"BPS-2025",sourceLocator:"https://bps.go.id/table",evidenceClass:"official_statistic",validationStatus:"verified",indicator:"unit_cost",value:1000,unit:"IDR/kg",denominator:"per_kg_output",comparisonKey:"pellet-cost-jember-2025",weight:0.5},
  {sourceId:"OWNER-2026",sourceLocator:"owner://business-record/pellet",evidenceClass:"owner_business_record",validationStatus:"owner_confirmed",indicator:"unit_cost",value:1200,unit:"IDR/kg",denominator:"per_kg_output",comparisonKey:"pellet-cost-jember-2025",weight:0.5}
 ];
 const preview=api.translateEvidenceBackedParameter(evidence,{parameterId:"pellet_hpp_game",gameFactor:1.1,lowerFactor:0.8,upperFactor:1.2});
 assert.equal(preview.referenceValue,1100);
 assert.equal(preview.gameValue,1210);
 assert.equal(preview.status,"evidence_derived_game_parameter_preview");
 assert.equal(preview.translation.runtimeEligible,false);
 assert.equal(api.snapshot.translationReadyCount,0);
});

test("price evidence coverage exposes mapped and missing commodity IDs without activating game prices",()=>{
 const {api}=loadRuntimeCrosswalk();
 const snapshot=api.snapshot;
 assert.equal(snapshot.commodityCount,60);
 assert.equal(snapshot.priceEvidenceCommodityCount,60);
 assert.equal(snapshot.priceEvidenceMissingCommodityIds.length,0);
 for(const id of ["serai","kapas","madu"]){
  const row=snapshot.rows.find(x=>x.commodityId===id);
  assert.notEqual(row.priceEvidenceStatus,"no_comparable_price_observation",id);
  assert.equal(row.translationReady,false);
 }
 for(const id of ["lele","nila","gurami","patin","durian","alpukat","melon","nanas","sawi"]){
  const row=snapshot.rows.find(x=>x.commodityId===id);
  assert.notEqual(row.priceEvidenceStatus,"no_comparable_price_observation",id);
  assert.equal(row.translationReady,false);
 }
});

test("annual production evidence is translated across crop, plantation, livestock and aquaculture catalog rows without daily-supply or farm-yield inference",()=>{
 const {api,realData}=loadRuntimeCrosswalk();
 const snapshot=api.snapshot;
 assert.equal(snapshot.annualProductionEvidenceCommodityCount,60);
 assert.equal(snapshot.annualProductionEvidenceRecordCount,63);
 const get=id=>snapshot.rows.find(row=>row.commodityId===id).annualProductionEvidence;
 const maize=get("jagung").find(x=>x.sourceKey==="maizeProduction2025");
 assert.equal(maize.referenceYear,2025);
 assert.equal(maize.sourceValue,16160000);
 assert.equal(maize.translatedValue,16160000);
 assert.equal(maize.translatedUnit,"tonne/year at 14% moisture");
 const shallot=get("bawang_merah").find(x=>x.sourceKey==="horticultureNationalProduction2025");
 assert.equal(shallot.sourceValue,21861568.44);
 assert.equal(shallot.translatedValue,2186156844);
 assert.equal(shallot.translatedUnit,"kg/year");
 const palm=get("kelapa_sawit").find(x=>x.sourceKey==="plantationProduction2024Partial");
 assert.equal(palm.sourceValue,45436.2);
 assert.equal(palm.translatedValue,45436200);
 assert.equal(palm.translatedUnit,"tonne/year");
 const cassava=get("ubi_kayu").find(x=>x.sourceKey==="secondaryCropProduction2024");
 assert.equal(cassava.translatedValue,16706443);
 const avocado=get("alpukat").find(x=>x.sourceKey==="annualFruitProduction2025");
 assert.equal(avocado.sourceValue,10696760.28);
 assert.equal(avocado.translatedValue,1069676028);
 const banana=get("pisang").find(x=>x.sourceKey==="annualFruitProduction2025");
 assert.equal(banana.translatedValue,9817421489);
 const pineapple=get("nanas").find(x=>x.sourceKey==="annualFruitProduction2025");
 assert.equal(pineapple.translatedValue,3214690518);
 const papaya=get("pepaya").find(x=>x.sourceKey==="annualFruitProduction2025");
 assert.equal(papaya.translatedValue,1281307237);
 const orange=get("jeruk").filter(x=>x.sourceKey==="annualFruitProduction2025");
 assert.equal(orange.length,2);
 assert.deepEqual(orange.map(x=>x.productForm),["Jeruk Besar/Pomelo","Jeruk Siam/Keprok/Tangerine"]);
 const pepper=get("lada").find(x=>x.sourceKey==="plantationSpicesProduction2025Provisional");
 assert.equal(pepper.translatedValue,52943);
 assert.equal(pepper.qualityStatus,"official_provisional_performance_report");
 const vanilla=get("vanili").find(x=>x.sourceKey==="plantationSpicesProduction2025Provisional");
 assert.equal(vanilla.translatedValue,1286);
 const ginger=get("jahe").find(x=>x.sourceKey==="biofarmakaProduction2025");
 assert.equal(ginger.translatedValue,168967637);
 const turmeric=get("kunyit").find(x=>x.sourceKey==="biofarmakaProduction2025");
 assert.equal(turmeric.translatedValue,147505182);
 const galangal=get("lengkuas").find(x=>x.sourceKey==="biofarmakaProduction2025");
 assert.equal(galangal.translatedValue,70885940);
 const lemongrass=get("serai").find(x=>x.sourceKey==="biofarmakaProduction2025");
 assert.equal(lemongrass.translatedValue,49205197);
 const cotton=get("kapas").find(x=>x.sourceKey==="plantationSeasonalCropProduction2025Provisional");
 assert.equal(cotton.translatedValue,73);
 const tobacco=get("tembakau").find(x=>x.sourceKey==="plantationSeasonalCropProduction2025Provisional");
 assert.equal(tobacco.translatedValue,331951);
 const draftVannamei=get("udang_vaname").find(x=>x.sourceKey==="vannameiAquacultureProductionDraft2024");
 assert.equal(draftVannamei.translatedValue,831000);
 assert.equal(draftVannamei.qualityStatus,"draft_unvalidated_planning_series");
 const honey=get("madu").filter(x=>x.sourceKey==="honeyForestOutput2024");
 assert.equal(honey.length,2);
 assert.equal(honey[0].translatedValue,18437.59);
 assert.equal(honey[0].translatedUnit,"litre/year");
 assert.equal(honey[1].translatedValue,588.57);
 assert.equal(honey[1].translatedUnit,"tonne/year");
 assert.equal(honey[0].qualityStatus,"official_bps_nontimber_forest_product_table");
 assert.equal(honey[0].runtimeEligible,false);
 assert.equal(honey[1].runtimeEligible,false);
 assert.notEqual(honey[0].translatedUnit,honey[1].translatedUnit,
   "BPS honey volume and mass rows remain separate; no conversion or summation");
 const tilapia=get("nila").find(x=>x.sourceKey==="aquacultureProduction2024Validated");
 assert.equal(tilapia.translatedValue,1563327);
 const catfish=get("lele").find(x=>x.sourceKey==="aquacultureProduction2024Validated");
 assert.equal(catfish.translatedValue,1158418);
 const gourami=get("gurami").find(x=>x.sourceKey==="aquacultureProduction2024Validated");
 assert.equal(gourami.translatedValue,161402);
 const pangasius=get("patin").find(x=>x.sourceKey==="aquacultureProduction2024Validated");
 assert.equal(pangasius.translatedValue,383209);
 assert.equal(get("udang_vaname").some(x=>x.sourceKey==="aquacultureProduction2024Validated"),false,
   "all-shrimp production cannot be assigned to vannamei without species-specific evidence");
 for(const row of snapshot.rows){
  for(const record of row.annualProductionEvidence){
   assert.equal(record.runtimeEligible,false);
   assert.equal(record.dailySupplyDerived,false);
   assert.equal(record.physicalFarmYieldDerived,false);
   assert.equal(record.evidenceClass,"derived_from_source");
  }
 }
 assert.equal(realData.aquacultureProduction2024Validated.unmappedProducts.udang_all_species.catalogCommodityId,null);
});

test("BPS UTP production costs are normalized to the existing game land module without HPP or runtime promotion",()=>{
 const {api}=loadRuntimeCrosswalk();
 const byId=id=>api.snapshot.rows.find(row=>row.commodityId===id);
 const cases=[
  {id:"padi",cost:6115.036,yieldQty:1.854,sourceYield:4635,table:"2.1"},
  {id:"jagung",cost:4594.424,yieldQty:1.7176,sourceYield:4294,table:"2.2"},
  {id:"bawang_merah",cost:30114.436,yieldQty:2.92,sourceYield:7300,table:"2.3"},
  {id:"cabai_rawit",cost:13843.016,yieldQty:1.48,sourceYield:3700,table:"2.7"}
 ];
 assert.equal(api.snapshot.utpCostScalePreviewCount,4);
 assert.deepEqual(Array.from(api.snapshot.utpCostScalePreviewCommodityIds),["jagung","padi","bawang_merah","cabai_rawit"]);
 for(const item of cases){
  const row=byId(item.id),preview=row.utpCostScalePreview;
  assert.ok(preview,item.id+" must expose normalized UTP cost preview");
  assert.equal(preview.gameAreaM2,4);
  assert.equal(preview.source.table,item.table);
  assert.equal(preview.source.sourceRecordId,"BPS-SEP-2024-UTP-CROP-COST");
  assert.ok(preview.source.sourceClaimId.startsWith("BPS-SEP-2024-UTP-CROP-COST-C"));
  assert.equal(preview.sourceYieldKgPerHa,item.sourceYield);
  assert.equal(preview.normalizedProductionCostPerGameAreaRp,item.cost);
  assert.equal(preview.normalizedYieldKgPerGameArea,item.yieldQty);
  assert.equal(preview.runtimeCostApplied,false);
  assert.equal(preview.gameCostParameterApproved,false);
  assert.equal(preview.hppEligible,false);
  assert.equal(preview.sourceObservationMutated,false);
  assert.ok(preview.costComponentsPerGameAreaRp);
 }
 assert.equal(byId("kelapa").utpCostScalePreview,null,"100-tree UTP denominator cannot be scaled as per-hectare data and owner coconut benchmark stays protected");
 assert.equal(byId("cabai_merah").utpCostScalePreview,null,"unmatched large/curly red-chili forms must not be merged into generic red chili");
});


test("broiler and BSF academic evidence is translated into denominator-preserving research previews only",()=>{
  const {api}=loadRuntimeCrosswalk();
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  const evidence=broiler.broilerAcademicEvidence;
  const preview=broiler.broilerAcademicTranslationPreview;
  assert.ok(evidence);
  assert.equal(evidence.sourceRecords.length,4);
  assert.equal(preview.status,"derived_research_translation_preview");
  assert.equal(preview.sragenPerBird.length,2);
  const sragen=preview.sragenPerBird[0].production;
  assert.equal(sragen.perDenominatorHeadRp.productionCost,35335);
  assert.equal(sragen.perDenominatorHeadRp.feedCost,undefined);
  assert.equal(sragen.perDenominatorHeadRp.fixedCost,2073);
  assert.equal(sragen.perDenominatorHeadRp.variableCost,33262);
  assert.equal(sragen.perDenominatorHeadRp.productionValue,39107);
  assert.equal(sragen.perDenominatorHeadRp.publishedIncome,3772);
  assert.equal(sragen.runtimeEligible,false);
  const west=preview.westSumatraPerKg.find(x=>x.caseId==="open_small");
  assert.equal(west.totalCostRpPerKg,86829420/4508);
  assert.equal(west.calculatedProfitRpPerCycle,3330580);
  assert.equal(west.grossProfitDifferenceRpPerCycle,0);
  const closedSmall=preview.westSumatraPerKg.find(x=>x.caseId==="closed_small");
  assert.equal(closedSmall.grossProfitDifferenceRpPerCycle,-10250);
  const upi=preview.bsfBusinessCases.find(x=>x.caseId==="UPI_JEMBER_POULTRY_FEED");
  assert.equal(upi.grossSpreadRpPerKg,2345);
  assert.ok(Math.abs(upi.markupOnCostPct-20.12012012012012)<1e-10);
  assert.ok(Math.abs(upi.grossMarginOnSalesPct-16.75)<1e-10);
  const annur=preview.bsfBusinessCases.find(x=>x.caseId==="ANNUR_GENERIC_LIVESTOCK_AQUACULTURE_PELLET");
  assert.equal(annur.hppRpPerKg,50825.76);
  assert.equal(annur.sellingPriceRpPerKg,80000);
  assert.equal(annur.bepReportedAbstract,69.35);
  assert.equal(annur.bepReportedBody,69.35);
  const household=preview.bsfBusinessCases.find(x=>x.caseId==="UINSUSKA_HOUSEHOLD_MAGGOT");
  assert.equal(household.grossSpreadRpPerKg,1600);
  assert.equal(household.laborCostRp,0);
  assert.equal(preview.feedingTrials.length,3);
  assert.equal(preview.runtimeEligible,false);
  assert.equal(preview.gameParameterApproved,false);
  assert.equal(preview.recipeEligible,false);
  assert.equal(preview.empiricalObservationsMutated,false);
  assert.equal(preview.banjarmasin.statisticalFinding.includes("No significant difference"),true);
  assert.equal(broiler.translationReady,false);
});


test("crosswalk exposes the broiler research translation without promoting it to game data",()=>{
  const {api}=loadRuntimeCrosswalk();
  const broiler=api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging");
  assert.ok(broiler.broilerAcademicEvidence);
  assert.ok(broiler.broilerAcademicTranslationPreview);
  assert.equal(broiler.broilerAcademicTranslationPreview.runtimeEligible,false);
  assert.equal(broiler.broilerAcademicTranslationPreview.gameParameterApproved,false);
  assert.equal(broiler.broilerAcademicTranslationPreview.recipeEligible,false);
  assert.equal(broiler.translationReady,false);
});


test("BPS UTP crop costs translate into per-kg component structure without normalizing source differences",()=>{
  const {api}=loadRuntimeCrosswalk();
  const paddy=api.snapshot.rows.find(row=>row.commodityId==="padi").utpCostScalePreview;
  assert.ok(paddy);
  assert.equal(paddy.costComponentsRpPerKg.seed,Number((689970/4635).toFixed(6)));
  assert.equal(paddy.costComponentSharesPct.seed,Number((689970/15287590*100).toFixed(6)));
  assert.equal(paddy.sourceCostComponentsSumRpPerKg,Number((15287590/4635).toFixed(6)));
  assert.equal(paddy.publishedCostRpPerKg,3590);
  assert.equal(paddy.aggregateCostToYieldRatioRpPerKg,Number((15287590/4635).toFixed(6)));
  assert.equal(paddy.costPerKgReconciliation.status,"different_statistical_aggregates_preserved_not_reconciled");
  assert.equal(paddy.runtimeCostApplied,false);
  assert.equal(paddy.hppEligible,false);
  const maize=api.snapshot.rows.find(row=>row.commodityId==="jagung").utpCostScalePreview;
  assert.equal(maize.sourceCostComponentsDifferenceFromReportedCostRp,10);
  assert.ok(Math.abs(maize.costComponentShareSumPct-(11486070/11486060*100))<0.000002);
  assert.equal(maize.componentCostPerKgVsAggregateRatioDifferenceRp,Number((11486070/4294-11486060/4294).toFixed(6)));
  const onion=api.snapshot.rows.find(row=>row.commodityId==="bawang_merah").utpCostScalePreview;
  assert.equal(onion.costComponentsRpPerKg.laborAndAgriculturalServices,Number((12790500/7300).toFixed(6)));
  assert.equal(onion.costComponentsRpPerKg.landRentAndImputed,Number((11644370/7300).toFixed(6)));
  const chili=api.snapshot.rows.find(row=>row.commodityId==="cabai_rawit").utpCostScalePreview;
  assert.equal(chili.costComponentsRpPerKg.pesticides,Number((4812020/3700).toFixed(6)));
  assert.equal(chili.runtimeCostApplied,false);
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="kelapa").utpCostScalePreview,null);
});


test("BPS UTL oil-palm costs translate from per-100-tree denominator to per-kg without reconciling source gaps",()=>{
  const {api}=loadRuntimeCrosswalk();
  const palm=api.snapshot.rows.find(row=>row.commodityId==="kelapa_sawit");
  const preview=palm.utlOilPalmCostTranslationPreview;
  assert.ok(preview);
  assert.equal(preview.originalDenominator,"per 100 trees harvested by Other Agricultural Holdings (UTL)");
  assert.equal(preview.sourceYieldKgPer100Trees,12443.49);
  assert.equal(preview.sourceProductionCostRp,13218160);
  assert.equal(preview.costComponentsRpPerKg.wagesAndAgriculturalServices,Number((4598780/12443.49).toFixed(6)));
  assert.equal(preview.costComponentsRpPerKg.rentAndEstimatedRent,Number((3927800/12443.49).toFixed(6)));
  assert.equal(preview.sourceCostComponentDifferenceFromReportedCostRp,-5680);
  assert.equal(preview.publishedCostRpPerKg,1290);
  assert.equal(preview.aggregateCostToYieldRatioRpPerKg,Number((13218160/12443.49).toFixed(6)));
  assert.equal(preview.publishedIncomeMinusProductionLessCostThousandRp,121.22);
  assert.equal(preview.runtimeCostApplied,false);
  assert.equal(preview.hppEligible,false);
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="kelapa").ownerBenchmark.wholeCoconutRetailPrice,13000);
});

test("Kementan livestock producer and consumer tables translate to year-matched regional factors without mixing market stages",()=>{
  const {api,realData}=loadRuntimeCrosswalk();
  const expected={sapi_potong:{producer:"3A.1",consumer:"3B.1"},ayam_pedaging:{producer:"3A.2",consumer:"3B.2"},ayam_petelur:{producer:"3A.3",consumer:"3B.3"}};
  for(const [commodityId,tables] of Object.entries(expected)){
    const row=api.snapshot.rows.find(item=>item.commodityId===commodityId),preview=row.livestockPriceTranslationPreview;
    assert.ok(preview,commodityId+" must expose full Kementan price series");
    assert.equal(preview.status,"historical_producer_consumer_series_translated_to_same_year_regional_factors");
    assert.equal(preview.runtimePriceApplied,false);assert.equal(preview.gamePriceParameterApproved,false);assert.equal(preview.translationReady,false);assert.equal(preview.crossStageMarginCalculated,false);
    const producer=preview.series.find(item=>item.table===tables.producer),consumer=preview.series.find(item=>item.table===tables.consumer);
    assert.ok(producer);assert.ok(consumer);assert.equal(producer.marketStage.startsWith("producer"),true);assert.equal(consumer.marketStage.startsWith("consumer"),true);
    assert.equal(producer.regionalRows.length,producer.sourceProvinceCoverage);assert.equal(consumer.regionalRows.length,consumer.sourceProvinceCoverage);
    assert.equal(producer.nationalReference2024,producer.nationalSeries["2024"]);assert.equal(consumer.nationalReference2024,consumer.nationalSeries["2024"]);
    for(const item of [producer,consumer])for(const province of item.regionalRows){const value=province.valuesByYear["2024"],factor=province.regionalFactorByYear["2024"];if(value===null)assert.equal(factor,null);else assert.equal(factor,Number((value/item.nationalReference2024).toFixed(8)));}
  }
  const beef=api.snapshot.rows.find(item=>item.commodityId==="sapi_potong").livestockPriceTranslationPreview;
  assert.equal(beef.series.find(item=>item.table==="3A.1").unit,"IDR/kgBH");assert.equal(beef.series.find(item=>item.table==="3B.1").unit,"IDR/kg");
  assert.equal(beef.series.find(item=>item.table==="3A.1").nationalReference2024,51625);assert.equal(beef.series.find(item=>item.table==="3B.1").nationalReference2024,135290);
  assert.equal(beef.sourceAttributionConflict.includes("PIHPS Nasional"),true);assert.equal(realData.livestockPrices2024.provincialTableBundle.tables.length,6);
  assert.equal(api.snapshot.rows.find(item=>item.commodityId==="kelapa").ownerBenchmark.wholeCoconutRetailPrice,13000);
});


test("BPS UTP tables 8.3.1-8.3.10 preserve all ten species, denominators, and audited component totals",()=>{
  const {realData,api}=loadRuntimeCrosswalk();
  const records=realData.livestockBenchmarksUtp2024.records;
  assert.equal(Object.keys(records).length,10);
  const expectedTables=["Table 8.3.1, printed p.114","Table 8.3.2, printed p.115","Table 8.3.3, printed p.116","Table 8.3.4, printed p.117","Table 8.3.5, printed p.118","Table 8.3.6, printed p.119","Table 8.3.7","Table 8.3.8, printed p.121","Table 8.3.9, printed p.122","Table 8.3.10, printed p.123"];
  for(const locator of expectedTables)assert.ok(Object.values(records).some(record=>record.table===locator),locator+" must be retained");
  const buffalo=records.meatBuffaloPerHead;
  assert.equal(buffalo.reported.productionCostThousandRp,533.97);
  assert.equal(buffalo.costComponentsThousandRp.fuelAndLubricants,59.16);
  assert.equal(buffalo.costComponentsThousandRp.electricityAndWater,4.08);
  assert.equal(buffalo.costComponentsThousandRp.land,93.09);
  assert.equal(buffalo.costComponentsThousandRp.livestockServices,7.09);
  assert.equal(buffalo.costComponentsThousandRp.other,59.67);
  assert.equal(buffalo.derived.costComponentSumThousandRp,533.98);
  assert.equal(buffalo.derived.costComponentSumMinusPublishedCostThousandRp,0.01);
  const pig=records.pigPerHead;
  assert.equal(pig.reported.productionCostThousandRp,518.55);
  assert.equal(pig.derived.costComponentSumThousandRp,518.50);
  assert.equal(pig.derived.costComponentSumMinusPublishedCostThousandRp,-0.05);
  const broiler=records.broilerPer5000Heads;
  assert.equal(broiler.denominator,"per 5,000 heads");
  assert.equal(broiler.denominatorHeads,5000);
  assert.equal(broiler.reported.productionCostThousandRp,126445.06);
  assert.equal(broiler.costComponentsThousandRp.docPurchase,32089.37);
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="domba").utpLivestockCostPerHeadPreview.reported.perDenominatorHeadRp.productionCost,242910);
  assert.equal(api.snapshot.rows.find(row=>row.commodityId==="ayam_pedaging").utpLivestockCostPerHeadPreview.denominatorHeads,5000);
  assert.equal(realData.livestockBenchmarksUtp2024.visualVerificationStatus,"full_text_tables_8_3_1_to_8_3_10_verified_against_publication_mirror_primary_pdf_images_not_visually_verified");
});

test("BPS UTP livestock cost structures normalize exact per-head records without turning period averages into per-cycle HPP",()=>{
  const {api}=loadRuntimeCrosswalk();
  const expected={sapi_potong:{cost:716120,feed:342250,componentSum:716130,delta:10},sapi_perah:{cost:5094660,feed:4074740,componentSum:5094650,delta:-10},kambing:{cost:155390,feed:57850,componentSum:155380,delta:-10},domba:{cost:242910,feed:135420,componentSum:242910,delta:0},ayam_pedaging:{cost:25289.012,feed:16350.924,componentSum:126445070,delta:10}};
  for(const [id,values] of Object.entries(expected)){
    const row=api.snapshot.rows.find(item=>item.commodityId===id),preview=row.utpLivestockCostPerHeadPreview;
    assert.ok(preview,id+" must expose an exact UTP per-head translation");
    assert.equal(preview.reported.perDenominatorHeadRp.productionCost,values.cost);
    assert.equal(preview.reported.perDenominatorHeadRp.feedCost,values.feed);
    assert.equal(preview.sourceCostComponentSumRp,values.componentSum);
    assert.equal(preview.sourceCostComponentDifferenceFromReportedCostRp,values.delta);
    if(id==="ayam_pedaging"){assert.equal(preview.denominator,"per 5,000 heads");assert.equal(preview.denominatorHeads,5000);assert.equal(preview.costComponentSumRpPerHead,25289.014);assert.equal(preview.costComponentDifferenceFromReportedCostRpPerHead,0.002);}
    else assert.equal(preview.denominator,"per head");
    assert.equal(preview.runtimeCostApplied,false);assert.equal(preview.hppEligible,false);
    assert.equal(preview.perCycleCostEligible,false);assert.equal(preview.physicalOutputDenominatorAvailable,false);
    assert.equal(preview.gameParameterApproved,false);
  }
  const beef=api.snapshot.rows.find(item=>item.commodityId==="sapi_potong").utpLivestockCostPerHeadPreview;
  assert.equal(beef.sourceVerificationStatus,"official_catalog_and_full_text_mirror_verified_primary_pdf_image_not_verified");
  assert.equal(api.snapshot.rows.find(item=>item.commodityId==="domba").utpLivestockCostPerHeadPreview.sourceRecordKey,"meatSheepPerHead");
  assert.equal(api.snapshot.rows.find(item=>item.commodityId==="bebek").utpLivestockCostPerHeadPreview,null);
  assert.equal(api.snapshot.rows.find(item=>item.commodityId==="sapi_perah").utpLivestockCostPerHeadPreview.reported.perDenominatorHeadRp.productionCost,5094660);
});


test("Kementan Pusdatin 2025 livestock producer prices expose auditable monthly translations without stage or unit conversion",()=>{
  const {api,realData}=loadRuntimeCrosswalk();
  const all=api.buildKementanPusdatinLivestockPricePreview(realData);
  assert.equal(all.sourceRecordCount,5);
  assert.equal(all.periods.length,12);
  assert.equal(all.records.length,5);
  assert.equal(all.nationalSeriesOnly,true);
  assert.equal(all.regionalFactorsCalculated,false);
  assert.equal(all.priceBoundsDerived,false);
  assert.equal(all.runtimeEligible,false);
  assert.equal(all.gameParameterApproved,false);
  const broiler=api.buildKementanPusdatinLivestockPricePreview(realData,"ayam_pedaging");
  assert.equal(broiler.records.length,1);
  assert.equal(broiler.records[0].recordKey,"ayam_broiler");
  assert.equal(broiler.records[0].marketStage,"producer_live_animal");
  assert.equal(broiler.records[0].sourceUnit,"Rp/Kg/BT");
  assert.equal(broiler.records[0].productForm,"live_animal_form_unspecified");
  assert.equal(broiler.records[0].monthlyObservations.length,12);
  assert.equal(broiler.records[0].derivedAudit.arithmeticMeanOfObservedMonths,22736);
  assert.deepEqual(
    {period:broiler.records[0].derivedAudit.minimum.period,value:broiler.records[0].derivedAudit.minimum.value},
    {period:"2025-04",value:20772}
  );
  assert.deepEqual(
    {period:broiler.records[0].derivedAudit.maximum.period,value:broiler.records[0].derivedAudit.maximum.value},
    {period:"2025-12",value:25274}
  );
  assert.equal(broiler.records[0].derivedAudit.lastMonthVsPreviousMonthPct,6.91);
  assert.equal(broiler.records[0].derivedAudit.lastMonthVsBaselinePct,12.39);
  assert.equal(broiler.records[0].unitConversionApplied,false);
  assert.equal(broiler.records[0].runtimeEligible,false);
  const eggs=api.buildKementanPusdatinLivestockPricePreview(realData,"ayam_petelur");
  assert.equal(eggs.records.length,1);
  assert.equal(eggs.records[0].recordKey,"telur_ayam_ras");
  assert.equal(eggs.records[0].marketStage,"producer_eggs");
  assert.equal(eggs.records[0].sourceUnit,"Rp/Kg");
  assert.equal(eggs.records[0].derivedAudit.arithmeticMeanOfObservedMonths,26267);
  const row=api.snapshot.rows.find(item=>item.commodityId==="ayam_pedaging");
  assert.equal(row.kementanPusdatinLivestockPricePreview.records[0].recordKey,"ayam_broiler");
  assert.equal(row.kementanPusdatinLivestockPricePreview.runtimePriceApplied,false);
  const unmatched=all.records.filter(item=>item.mappingStatus==="unmapped_source_record_preserved");
  assert.deepEqual(unmatched.map(item=>item.recordKey).sort(),["ayam_buras","sapi"]);
  assert.ok(unmatched.every(item=>item.mappedCommodityId===null&&item.translationUse==="source_only_unmapped_no_inference"));
});
