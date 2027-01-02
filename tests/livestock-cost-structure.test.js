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
  const academic=api.getBroilerAcademicEvidence();
  assert.equal(academic.sragen.length,2);
  assert.equal(academic.westSumatra.cases.length,4);
  assert.equal(academic.bsfBusinessCases.length,3);
  assert.equal(academic.feedingTrials.length,8);
  assert.equal(academic.nutrientStudies.length,7);
  assert.equal(academic.nutrientStudies[0].products[0].ameMJPerKgDM,18.20);
  assert.equal(academic.nutrientStudies[1].ameMJPerKgDM,18.2);
  assert.equal(academic.nutrientStudies[2].products[1].amenMJPerKgDM,24.34);
  assert.equal(academic.nutrientStudies[3].standardizedIlealDigestibilityPct.tryptophan,null);
  assert.equal(academic.substrateStudies.length,2);
  assert.equal(academic.substrateStudies[1].performance.feedConversionGFeedPerGGain[4],9.82);
  assert.equal(academic.substrateStudies[1].chitinPctDryBasis.prepupaeBySubstrate[1],7.92);
  assert.equal(academic.substrateStudies[1].frassNPKGPerKgDM.potassium[4],39.02);
  assert.equal(academic.substrateStudies[1].economicEfficiencyPct[3],256.8);
  assert.equal(academic.substrateStudies[0].reportedSubstratePotentialTonnesPerDay,16.16);
  assert.equal(academic.substrateStudies[0].cycleDays,14);
  assert.equal(academic.substrateStudies[0].reportedMassBalance.wetLarvaeTonnes,44.61);
  assert.equal(academic.substrateStudies[0].reportedMassBalance.dryFrassTonnes,20.72);
  assert.equal(academic.substrateStudies[0].economicConflict.frassPriceTablePrintedRpPerKg,32000);
  assert.equal(academic.processingStudies.length,14);
  assert.equal(academic.nutrientStudies[6].chitinPctDryBasis.table1.portuguesePupae.mean,13.05);
  assert.equal(academic.nutrientStudies[6].chitinPctDryBasis.resultsNarrative.portuguesePupae,13.80);
  assert.equal(academic.processingStudies[1].bestReportedCondition.actualCapacityKgPerBatch,4);
  assert.equal(academic.processingStudies[1].design.theoreticalCapacityKgPerBatch,22.81);
  assert.equal(academic.processingStudies[0].conditions[8].specificEnergyMJPerKgWaterRemoved,4.60);
  assert.equal(academic.processingStudies[2].sourceRecordId,"GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023");
  assert.equal(academic.processingStudies[2].timeMotionRows[7].hoursPerKg,0.030);
  assert.equal(academic.processingStudies[2].costMethod.equipmentMaintenancePctOfEquipmentCapex,5);
  assert.equal(academic.processingStudies[3].sourceRecordId,"DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025");
  assert.deepEqual(Array.from(academic.processingStudies[3].inventory.organicResidueMillEnergyKWhPerTonneFreshLarvae),[142,178]);
  assert.deepEqual(Array.from(academic.processingStudies[3].inventory.cleaningWaterKgPerTonneFreshLarvae),[2.19,2.64]);
  assert.equal(academic.processingStudies[4].sourceRecordId,"ACADEMIC-BSFL-PROTIX-LCA-FRANCIS-2025-JCLP-521-146240");
  assert.equal(academic.processingStudies[5].sourceRecordId,"ACADEMIC-BSFL-EXTRUSION-WETHTHASINGHE-NMBU-2021");
  assert.equal(academic.processingStudies[6].sourceRecordId,"RAMDANI-ETAL-JURIT-MAGGOT-FEED-PELLETIZER-2026");
  assert.equal(academic.processingStudies[7].sourceRecordId,"BSFL-WET-MODE-FRACTIONATION-ENERGY-2021-PROCESSES-9-11-1888");
  assert.equal(academic.processingStudies[8].sourceRecordId,"BSFL-BLANCHING-WATER-RATIO-ENTOMO-AGROINDUSTRIAL-2023");
  assert.equal(academic.processingStudies[9].sourceRecordId,"BUTWONG-ETAL-CASE-STUDIES-THERMAL-ENGINEERING-2025-105582");
  assert.equal(academic.processingStudies[10].sourceRecordId,"EAWAG-SANDEC-BSFL-FRACTIONATION-GUIDE-2021");
  assert.equal(academic.processingStudies[11].sourceRecordId,"AOCS-BSFL-TEMPERATURE-CONTROLLED-PRESSING-2025");
  assert.equal(academic.processingStudies[12].sourceRecordId,"SUDWISCHER-ETAL-JFS-2025-BSFL-PROCESSING");
  assert.equal(academic.processingStudies[13].sourceRecordId,"PINEM-ETAL-BSFL-OIL-PURIFICATION-2026-BIOCONF-04001");

  assert.equal(academic.economicStudies.length,1);
  assert.equal(academic.economicStudies[0].scenarios.defattedMealBreakEvenEURPerTonneDM,618);
  assert.equal(academic.runtimeEligible,false);
  assert.equal(academic.gameParameterApproved,false);
  assert.equal(academic.recipeEligible,false);
  assert.equal(api.getProfileForCommodity("domba").costSharesPct.feed,55.75);
  assert.equal(api.getProfileForCommodity("domba").conflictingNarrativeFeedSharePct,55.77);
  assert.equal(api.getProfileForCommodity("kambing").sourceShareSumPct,100.11);
  const enterprise=api.enterpriseMetrics;
  assert.deepEqual(JSON.parse(JSON.stringify(enterprise.establishments)),{active:212,inactive:15,total:227});
  assert.equal(enterprise.cultivationCompanyCounts.sapi_potong,170);
  assert.equal(enterprise.cultivationCompanyCounts.kambing,21);
  assert.equal(enterprise.beefCattlePopulationEnd2024.head,168522);
  assert.equal(enterprise.beefCattlePopulationEnd2024.yearOnYearGrowthPercent,8.76);
  assert.equal(enterprise.workforce.total,6116);
  assert.equal(enterprise.nationalCostSharesPct.feed,68.31);
  assert.equal(enterprise.reportedValueOfAnnualLiveweightGainPerHeadRp.sapi,5276000);
  assert.equal(enterprise.reportedValueOfAnnualLiveweightGainPerHeadRp.unassignedSpecies,1130000);
  const beefEnterprise=api.getEnterpriseCensusEvidenceForCommodity("sapi_potong");
  assert.equal(beefEnterprise.costProfile.sourceId,"PUSDATIN-BPS-LIVESTOCK-CENSUS-2024");
  assert.equal(beefEnterprise.costProfile.mappingStatus,"contextual_category_match");
  assert.equal(beefEnterprise.costProfile.runtimeEligible,false);
  assert.equal(api.getEnterpriseCensusEvidenceForCommodity("sapi_perah"),null);
  const goatEnterprise=api.getEnterpriseCensusEvidenceForCommodity("kambing");
  assert.equal(goatEnterprise.costProfile.costSharesPct.labor,52.18);
  assert.equal(api.getEnterpriseCensusEvidenceForCommodity("domba").costProfile,null);
  const orphan=api.enterpriseMetrics.reportedValueOfAnnualLiveweightGainPerHeadRp.unassignedSpecies;
  assert.equal(orphan,1130000);
  const census2025=api.enterpriseCensus2025;
  assert.equal(census2025.period,"2025");
  assert.equal(census2025.collectionYear,"2026");
  assert.equal(census2025.establishments.total,200);
  assert.deepEqual(JSON.parse(JSON.stringify(census2025.establishments.investmentStatus)),{foreignInvestment:10,domesticInvestment:190,other:null,total:200});
  assert.deepEqual(JSON.parse(JSON.stringify(census2025.establishments.byLegalForm)),{ptCvFirma:187,bumn:3,cooperative:2,foundation:8,individual:null,other:null});
  assert.equal(census2025.establishments.active,null);
  assert.equal(census2025.establishments.inactive,null);
  assert.equal(census2025.establishments.cultivation,null);
  assert.equal(census2025.runtimeEligible,false);
  assert.equal(census2025.gamePriceTranslationAllowed,false);
  const dairy2025=api.dairyEnterprise2025;
  assert.equal(dairy2025.period,"2025");
  assert.equal(dairy2025.collectionYear,"2026");
  assert.deepEqual(JSON.parse(JSON.stringify(dairy2025.establishments)),{active:34,inactive:1,totalEnumerated:35,byMainActivity:{breeding:1,dairyFarming:27,milkCollection:6},alsoCollectMilk:7,byLegalForm:{ptCvFirma:25,cooperative:5,foundation:4,total:34}});
  assert.equal(dairy2025.workforce.total,1816);
  assert.equal(dairy2025.workforce.permanent+dairy2025.workforce.nonPermanent,1816);
  assert.equal(dairy2025.cattleStockEnd2025.totalHeads,38060);
  assert.equal(dairy2025.cattleStockEnd2025.femaleHeads,36886);
  assert.equal(dairy2025.femaleProductivityGroupsEnd2025.notYetProducingHeads+dairy2025.femaleProductivityGroupsEnd2025.lactatingHeads+dairy2025.femaleProductivityGroupsEnd2025.dryPeriodHeads+dairy2025.femaleProductivityGroupsEnd2025.noLongerProducingHeads,36886);
  const milkUse=dairy2025.milkProduction.utilizationLitres;
  assert.equal(milkUse.sold+milkUse.processedInternally+milkUse.fedToCalves+milkUse.givenFree+milkUse.damagedOrDiscarded,dairy2025.milkProduction.totalLitres);
  assert.equal(dairy2025.milkProduction.totalLitres,169204116);
  assert.equal(dairy2025.expenditureMillionRp.reportedTotal,876060.51);
  assert.equal(dairy2025.revenueMillionRp.total,2057038.74);
  assert.equal(dairy2025.profitLossMillionRp.reported,1180978.22);
  assert.equal(dairy2025.profitLossMillionRp.roundingDifferenceMillionRp,0.01);
  assert.equal(dairy2025.runtimeEligible,false);
  assert.equal(dairy2025.gamePriceTranslationAllowed,false);
  const census2023=api.enterpriseCensus2023;
  assert.equal(census2023.period,'2023');
  assert.equal(census2023.collectionYear,'2024');
  assert.equal(census2023.provisional,true);
  assert.deepEqual(JSON.parse(JSON.stringify(census2023.workforce)),{total:5717,permanent:4499,nonPermanent:1218,malePercent:90.54,femalePercent:9.46});
  assert.equal(census2023.wageExpenditureMillionRp.total,340798.14);
  assert.equal(census2023.feedExpenditureMillionRp.total,1685527.29);
  assert.equal(census2023.feedExpenditureMillionRp.forage+census2023.feedExpenditureMillionRp.concentrate+census2023.feedExpenditureMillionRp.otherFeed,1685527.29);
  assert.equal(census2023.nationalExpenditureMillionRp.reportedTotal,2473816.46);
  assert.equal(census2023.nationalExpenditureMillionRp.componentSum,2473816.47);
  assert.equal(census2023.nationalExpenditureMillionRp.componentSumMinusReportedTotal,0.01);
  assert.equal(census2023.derivedNationalCostSharesPct.roundedComponentSumPct,100.0001);
  assert.equal(census2023.runtimeEligible,false);
  assert.equal(census2023.gamePriceTranslationAllowed,false);
  const method2024=api.enterpriseCensus2024Methodology;
  assert.equal(method2024.activityYear,'2025');
  assert.equal(method2024.referencePeriod,'2024');
  assert.equal(method2024.enumerationMethod,'complete_enumeration');
  assert.equal(method2024.collectionType,'longitudinal_panel');
  assert.equal(method2024.collectionUnit,'enterprise');
  assert.equal(method2024.analysisUnit,'enterprise');
  assert.equal(method2024.microdataPubliclyAvailable,false);
  assert.match(method2024.referenceVariables.feed,/actually used/);
  assert.equal(method2024.runtimeEligible,false);
  assert.equal(method2024.gamePriceTranslationAllowed,false);

});

test("crosswalk exposes cost structure as a separate research input, not a price or game parameter",()=>{
  const c=load(), cross=c.AgroCommodityEvidenceCrosswalk;
  assert.equal(cross.snapshot.livestockCostStructureProfileCount,8);
  assert.equal(cross.snapshot.livestockCostStructureMappedCommodityCount,6);
  assert.equal(cross.snapshot.livestockEnterpriseCensusEvidenceCommodityCount,3);
  assert.equal(cross.snapshot.livestockEnterpriseCostProfileMappedCommodityCount,2);
  assert.equal(cross.snapshot.livestockEnterpriseCensus2025.establishments.total,200);
  assert.equal(cross.snapshot.livestockEnterpriseCensus2025.runtimeEligible,false); 
  assert.equal(cross.snapshot.livestockDairyEnterprise2025.establishments.active,34);
  assert.equal(cross.snapshot.rows.find(x=>x.commodityId==="sapi_perah").livestockDairyEnterpriseEvidence.sourceId,"BPS-DAIRY-ENTERPRISE-STATISTICS-2025");
  assert.equal(cross.snapshot.rows.find(x=>x.commodityId==="sapi_potong").livestockDairyEnterpriseEvidence,null);
  assert.equal(cross.snapshot.livestockEnterpriseCensus2023.nationalExpenditureMillionRp.reportedTotal,2473816.46);
  assert.equal(cross.snapshot.livestockEnterpriseCensus2023.runtimeEligible,false);
  assert.equal(cross.snapshot.livestockEnterpriseCensus2024Methodology.referencePeriod,'2024');
  assert.equal(cross.snapshot.livestockEnterpriseCensus2024Methodology.runtimeEligible,false);
  for(const id of ["sapi_potong","kambing","domba"]){
    const row=cross.snapshot.rows.find(x=>x.commodityId===id);
    assert.ok(row.livestockEnterpriseCensusEvidence,id);
    assert.ok(row.sourceKeys.includes("livestockEnterpriseCensus2024"));
    assert.equal(row.sourceKeyIntegrity,true);
    assert.ok(row.researchEvidenceTypes.includes("enterprise_census_summary_2024"));
    assert.equal(row.livestockEnterpriseCensusEvidence.runtimeEligible,false);
  }

  for(const id of ["sapi_potong","sapi_perah","kambing","domba","ayam_pedaging","bebek"]){
    const row=cross.snapshot.rows.find(x=>x.commodityId===id);
    assert.ok(row.livestockCostStructureEvidence,id);
    assert.ok(row.sourceKeys.includes("livestockCostStructure2024"));
    assert.equal(row.sourceKeyIntegrity,true);
    assert.ok(!row.translatedGameBandPreview || row.translatedGameBandPreview.runtimePriceApplied===false);
  }
  assert.equal(cross.snapshot.rows.find(x=>x.commodityId==="ayam_petelur").livestockCostStructureEvidence,null);
  for(const id of ["sapi_potong","sapi_perah","kambing","domba","ayam_pedaging","bebek"]){
    const row=cross.snapshot.rows.find(x=>x.commodityId===id);
    assert.ok(row.livestockCostCompositionPreview,id);
    assert.equal(row.livestockCostCompositionPreview.runtimeEligible,false);
    assert.equal(row.livestockCostCompositionPreview.currency,null);
    assert.equal(row.livestockCostCompositionPreview.nominalCost,null);
    assert.equal(row.livestockCostCompositionPreview.indexBasisPoints,100);
    assert.equal(row.livestockCostCompositionPreview.normalizationApplied,false);
  }
  const beefEnterprisePreview=cross.snapshot.rows.find(x=>x.commodityId==="sapi_potong").livestockEnterpriseCostCompositionPreview;
  assert.equal(beefEnterprisePreview.lines.find(x=>x.component==="feedConcentrate").allocationIndexPoints,35.69);
  assert.equal(beefEnterprisePreview.runtimeEligible,false);
  const goatEnterprisePreview=cross.snapshot.rows.find(x=>x.commodityId==="kambing").livestockEnterpriseCostCompositionPreview;
  assert.equal(goatEnterprisePreview.lines.find(x=>x.component==="labor").allocationIndexPoints,52.18);
  const dairyEnterprisePreview=cross.snapshot.rows.find(x=>x.commodityId==="sapi_perah").dairyEnterpriseCostCompositionPreview;
  assert.equal(dairyEnterprisePreview.sourceId,"BPS-DAIRY-ENTERPRISE-STATISTICS-2025");
  assert.equal(dairyEnterprisePreview.observedShareTotalPercent,99.99);
  assert.equal(dairyEnterprisePreview.reportedTotalPercent,99.99);
  assert.equal(dairyEnterprisePreview.status,"derived_cost_share_index_preview");
  assert.equal(dairyEnterprisePreview.currency,null);
  assert.equal(dairyEnterprisePreview.nominalCost,null);
  assert.equal(dairyEnterprisePreview.runtimeEligible,false);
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
  const enterpriseBeef=api.getEnterpriseCensusEvidenceForCommodity("sapi_potong").costProfile;
  const beefAllocation=econ.allocatePublishedCostStructure(1000000,enterpriseBeef);
  assert.equal(beefAllocation.lines.find(x=>x.component==="feedConcentrate").allocatedAmount,356900);
  assert.equal(beefAllocation.lines.find(x=>x.component==="feedForage").allocatedAmount,209000);
  assert.equal(beefAllocation.lines.find(x=>x.component==="labor").allocatedAmount,140100);
  assert.equal(beefAllocation.runtimeEligible,false);
  const enterpriseGoat=api.getEnterpriseCensusEvidenceForCommodity("kambing").costProfile;
  const goatAllocation=econ.allocatePublishedCostStructure(1000000,enterpriseGoat);
  assert.equal(goatAllocation.lines.find(x=>x.component==="labor").allocatedAmount,521800);
  assert.ok(Math.abs(goatAllocation.observedShareTotalPercent-100)<1e-9);
  const broilerLater=econ.previewPublishedCostPerDenominatorHead({
    sourceId:"BPS-LIVESTOCK-IN-FIGURES-2025-UTP-BROILER",sourceLocator:"Table 8.3.10",
    referencePeriod:"2023-06-01/2024-05-31",denominator:"per 5,000 final-stock heads",
    denominatorHeads:5000,sourceMoneyUnit:"thousand IDR",
    values:{productionValue:152008.05,productionCost:126445.06,publishedIncome:25563.00,feedCost:81754.62}
  });
  assert.equal(broilerLater.perDenominatorHeadRp.productionCost,25289.012);
  assert.equal(broilerLater.perDenominatorHeadRp.feedCost,16350.924);
  assert.equal(broilerLater.arithmeticStatus,"reconciles_within_source_rounding");
  assert.equal(broilerLater.runtimeEligible,false);
  assert.equal(broilerLater.hppEligible,false);
  const broilerOriginal=econ.previewPublishedCostPerDenominatorHead({
    sourceId:"BPS-SEP-2024-UTP-BROILER-ORIGINAL-TABLE-2.10",sourceLocator:"Table 2.10",
    referencePeriod:"2023-06-01/2024-05-31",denominator:"per 5,000 final-stock heads",
    denominatorHeads:5000,sourceMoneyUnit:"thousand IDR",
    values:{productionValue:152008.05,productionCost:126445.08,publishedIncome:28639.72}
  });
  assert.equal(broilerOriginal.arithmeticStatus,"source_reported_income_mismatch_review_required");
  assert.equal(broilerOriginal.perDenominatorHeadRp.productionCost,25289.016);
  assert.throws(()=>econ.previewPublishedCostPerDenominatorHead(null),/source-backed denominator-head/);
  const indexPreview=econ.previewPublishedCostShareIndex(api.getProfileForCommodity("kambing"));
  assert.equal(indexPreview.status,"source_share_sum_mismatch_review_required");
  assert.equal(indexPreview.indexBasisPoints,100);
  assert.ok(Math.abs(indexPreview.observedShareTotalPercent-100.11)<1e-9);
  assert.ok(Math.abs(indexPreview.residualIndexPoints+0.11)<1e-9);
  assert.equal(indexPreview.currency,null);
  assert.equal(indexPreview.nominalCost,null);
  assert.equal(indexPreview.normalizationApplied,false);
  assert.equal(indexPreview.runtimeEligible,false);
  assert.equal(indexPreview.lines.find(x=>x.component==="docPurchase").allocationIndexPoints,null);
  assert.throws(()=>econ.previewPublishedCostShareIndex(null),/source-backed cost structure profile/);

});
