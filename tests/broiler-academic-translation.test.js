const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = vm.createContext({});
context.window = context;
for (const file of [
  "data.js",
  "commodities.js",
  "market_engine.js",
  "real_economic_data.js",
  "unit_economics.js",
  "livestock_cost_structure.js",
  "economic_price_translation.js",
  "market_chain.js",
  "market_prices.js",
  "market_reference.js",
  "staff.js",
  "commodity_evidence_crosswalk.js"
]) {
  const filename = path.join(__dirname, "..", "js", file);
  vm.runInContext(fs.readFileSync(filename, "utf8"), context, { filename: file });
}

const broiler = context.AgroCommodityEvidenceCrosswalk.snapshot.rows.find(row => row.commodityId === "ayam_pedaging");
assert.ok(broiler, "broiler catalog row must exist");
const preview = broiler.broilerAcademicTranslationPreview;
assert.ok(preview, "existing unit-economics helper must produce the research translation preview");

const commercialFcr = Array.from(preview.observedEnvelope.commercialFarmPerformance.fcr);
const trialFcr = Array.from(preview.observedEnvelope.feedingTrialTreatments.fcr);
assert.deepEqual(commercialFcr, [1.51, 1.63]);
assert.deepEqual(trialFcr, [1.50, 2.245357]);
assert.notDeepEqual(commercialFcr, trialFcr);
assert.deepEqual(Array.from(preview.observedEnvelope.broilerFeedSharePct.range), [65.69, 74.3]);

const sragen = Array.from(preview.sragenPerBird);
assert.equal(sragen.length, 2);
assert.equal(sragen[0].production.perDenominatorHeadRp.productionCost, 35335);
assert.equal(sragen[0].production.perDenominatorHeadRp.productionValue, 39107);
assert.equal(sragen[0].production.perDenominatorHeadRp.publishedIncome, 3772);
assert.equal(sragen[1].componentTotalDifferenceRpPerBird, 1);

const westSumatra = Array.from(preview.westSumatraPerKg);
assert.equal(westSumatra.length, 4);
assert.deepEqual(westSumatra.map(row => Number(row.costShareSumPct.toFixed(2))), [100, 99.99, 99.99, 100.01]);
for (const row of westSumatra) {
  assert.equal(row.costCompositionBasis, "published_cost_composition_percent_of_total_cycle_cost");
  assert.equal(row.costPerKgExcludesFinanceCosts, true);
  const componentTotal = Object.values(row.costCompositionPerKg).reduce((sum, value) => sum + value, 0);
  assert.ok(Math.abs(componentTotal - row.totalCostRpPerKg) <= row.totalCostRpPerKg * 0.00011);
  assert.equal(row.costCompositionPerKg.feed, row.totalCostRpPerKg * row.costCompositionSharesPct.feed / 100);
  assert.equal(row.costCompositionPerKg.doc, row.totalCostRpPerKg * row.costCompositionSharesPct.doc / 100);
  assert.equal(row.runtimeEligible, false);
}
assert.ok(Math.abs(westSumatra[0].costCompositionPerKg.feed - westSumatra[0].totalCostRpPerKg * 0.7167) < 1e-8);
assert.ok(Math.abs(westSumatra[1].costCompositionPerKg.depreciation - westSumatra[1].totalCostRpPerKg * 0.0856) < 1e-8);

const upi = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "UPI_JEMBER_POULTRY_FEED");
const annur = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "ANNUR_GENERIC_LIVESTOCK_AQUACULTURE_PELLET");
const household = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "UINSUSKA_HOUSEHOLD_MAGGOT");
assert.equal(upi.grossSpreadRpPerKg, 2345);
assert.ok(Math.abs(upi.markupOnCostPct - 20.12012012012012) < 1e-10);
assert.equal(upi.annualRunRate.outputKg, 12000);
assert.equal(upi.annualRunRate.revenueRp, 168000000);
assert.equal(upi.annualRunRate.productionCostAtReportedHppRp, 139860000);
assert.equal(upi.annualRunRate.grossSpreadRp, 28140000);
assert.equal(upi.annualRunRate.outputMatchesPublishedAnnualOutput, true);
assert.equal(upi.productionInputIntensity.maggotKgPerKgFeedOutput, 0.5);
assert.equal(upi.productionInputIntensity.maggotMassBasis, "not_specified_fresh_or_dried");
assert.equal(upi.productionInputIntensity.recipeEligible, false);
assert.equal(upi.laborIntensity.reportedWorkers, 4);
assert.equal(upi.laborIntensity.totalLaborHoursPerDay, 21.6668);
assert.equal(upi.laborIntensity.laborHoursPerBatch, 10.8334);
assert.equal(upi.laborIntensity.totalLaborHoursPerYear, 5200.032);
assert.equal(upi.laborIntensity.laborHoursPerKgFeed, 0.433336);
assert.equal(upi.laborIntensity.wageBenchmark2027.amountRp, 3277270.34);
assert.equal(upi.laborIntensity.conditionalMonthlyWageReferences.microSmallAgreementFloorPerWorkerRp, 1638635.17);
assert.equal(upi.laborIntensity.conditionalMonthlyWageReferences.nonMicroSmallUmkPerWorkerRp, 3277270.34);
assert.equal(upi.laborIntensity.wageCostRpPerKg, null);
assert.equal(upi.laborIntensity.wageCostStatus, "blocked_worker_contract_hours_and_business_scale_not_reported");
assert.equal(upi.laborIntensity.runtimeEligible, false);
assert.equal(upi.financialModel.annualCashFlow.length, 11);
assert.equal(upi.financialModel.annualCashFlow[1].revenueRp, 142800000);
assert.equal(upi.financialModel.annualCashFlow[1].costRp, 139858896);
assert.equal(upi.financialModel.reportedBepPackages, 8135);
assert.equal(upi.financialModel.reportedNpvRp, 134895741);
assert.equal(upi.financialModel.reportedIrrPct, 43.79);
assert.equal(upi.financialModel.sensitivity.salesDecline[2].npvRp, -12351661.67);
assert.equal(upi.financialModel.sensitivity.variableCostIncrease[2].npvRp, -1527974.18);
assert.equal(upi.financialModel.sourceConflicts.length, 5);
assert.equal(upi.runtimeEligible, false);
assert.equal(upi.recipeEligible, false);
assert.equal(annur.hppRpPerKg, 50825.76);
assert.equal(annur.sellingPriceRpPerKg, 80000);
assert.equal(annur.hppRpPerPackage, 12706.44);
assert.equal(annur.sellingPriceRpPerPackage, 20000);
assert.equal(annur.costCompositionPerKg.fixed, 15485.76);
assert.equal(annur.costCompositionPerKg.variable, 35340);
assert.equal(annur.costCompositionPerKg.total, 50825.76);
assert.equal(annur.costCompositionPerKg.variableBreakdown.substrate, 24000);
assert.equal(annur.costCompositionPerKg.variableBreakdown.riceBran, 2600);
assert.equal(annur.costCompositionPerKg.variableBreakdown.milkPowder, 6000);
assert.equal(annur.costCompositionPerKg.variableBreakdown.packaging, 2740);
assert.equal(annur.grossSurplusRpPerRun, 1458712);
assert.equal(annur.bepAbstractUnit, "packages");
assert.equal(annur.bepBodyUnit, "kg");
assert.equal(annur.bepReconciliation.unitConflict, true);
assert.equal(annur.fixedCostPeriodAlignmentVerified, false);
assert.equal(annur.comparableUnitCostEligible, false);
assert.equal(annur.runtimeEligible, false);
assert.equal(household.grossSpreadRpPerKg, 1600);
assert.equal(household.costComponentSumPerKg, 6400);
assert.equal(household.costComponentsPerKg.maggotEggs, 2500);
assert.equal(household.costComponentsPerKg.variableOverhead, 3500);
assert.equal(household.costComponentsPerKg.fixedOverhead, 400);
assert.equal(household.avoidedPurchaseCostRpPerKg, 1600);
assert.equal(household.avoidedPurchaseSavingPct, 20);
assert.equal(household.avoidedPurchaseSavingIsCashRevenue, false);
assert.equal(household.cycleOutputKgPerDayEquivalent, 0.25);
assert.equal(household.annualizationAllowed, false);
assert.equal(household.laborOpportunityCostIncluded, false);
assert.equal(household.substrateLogisticsFullyCosted, false);
assert.equal(household.productMassBasisVerified, false);
assert.equal(household.facilityDesign.tierCount, 5);
assert.equal(household.facilityDesign.temperatureRangeC[0], 27);
assert.equal(household.runtimeEligible, false);

const mungchu = Array.from(preview.processingStudies).find(row => row.sourceRecordId === "ACADEMIC-BSFL-DRYING-ENERGY-MUNGCHU-2026-INSECTS-17-10");
assert.ok(Math.abs(mungchu.derivedMassBalance.dryMatterKg - 4.2204) < 1e-10);
assert.ok(Math.abs(mungchu.derivedMassBalance.estimatedFinalProductKg - 4.689333333333333) < 1e-10);
assert.ok(Math.abs(mungchu.derivedMassBalance.estimatedWaterRemovedKg - 7.310666666666667) < 1e-10);
assert.equal(mungchu.derivedEnergyConditions.length, 9);
assert.ok(Math.abs(mungchu.derivedEnergyConditions.find(row => row.temperatureC === 60 && row.rotationRpm === 10).kWhPerKgInitialWetInput - (9.35 / 12)) < 1e-8);
assert.ok(Math.abs(mungchu.derivedEnergyConditions.find(row => row.temperatureC === 60 && row.rotationRpm === 10).kWhPerKgWaterRemoved - (9.35 / 7.310666666666667)) < 1e-8);
assert.equal(mungchu.comparableCommercialEnergyEligible, false);
assert.equal(mungchu.electricityCostScenario.rateRpPerKWh, 1444.7);
assert.equal(mungchu.electricityCostScenario.effectivePeriod, "2026-10-01/2026-12-31");
assert.equal(mungchu.electricityCostScenario.customerClassAssumption, "B-2/TR regular tariff scenario only; do not infer the player's actual PLN class");
assert.equal(mungchu.electricityCostScenario.tariffClassSelectionRequired, true);
assert.match(mungchu.electricityCostScenario.billTreatment, /minimum billing/);
const mungchu60x10 = mungchu.derivedEnergyConditions.find(row => row.temperatureC === 60 && row.rotationRpm === 10);
assert.equal(mungchu60x10.electricityCostRpPer12KgWetBatch, 13507.945);
assert.ok(Math.abs(mungchu60x10.electricityCostRpPerKgEstimatedDryProduct - 2880.56831106) < 1e-7);
const mungchu70x10 = mungchu.derivedEnergyConditions.find(row => row.temperatureC === 70 && row.rotationRpm === 10);
assert.equal(mungchu70x10.electricityCostRpPer12KgWetBatch, 13476.1616);
assert.ok(Math.abs(mungchu70x10.electricityCostRpPerKgEstimatedDryProduct - 2873.79050327) < 1e-7);
assert.equal(mungchu.electricityCostScenario.runtimeEligible, false);
assert.equal(mungchu.runtimeEligible, false);
const ipbDryer = Array.from(preview.processingStudies).find(row => row.sourceRecordId === "ACADEMIC-IPB-BSFL-ROTARY-DRYER-ALGHIFARI-2026");
assert.ok(Math.abs(ipbDryer.derivedCapacity.actualToTheoreticalCapacityPct - (4 / 22.81 * 100)) < 1e-12);
assert.equal(ipbDryer.derivedCapacity.energyPerBatchKWh, null);
assert.equal(ipbDryer.runtimeEligible, false);

const bsfResearch = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json"), "utf8"));
const source2024 = bsfResearch.feedingTrials.find(row => row.studyId === "UDAYANA-BROILER-BSF-2024");
const source2025 = bsfResearch.feedingTrials.find(row => row.studyId === "UDAYANA-BROILER-BSF-2025");
const sourceAndalas = bsfResearch.feedingTrials.find(row => row.studyId === "ANDALAS-BROILER-BSF-2026");
const sourceUB = bsfResearch.feedingTrials.find(row => row.studyId === "UB-BROILER-MDBSFM-2025");
const sourceLithuania = bsfResearch.feedingTrials.find(row => row.studyId === "LITHUANIA-BROILER-BSF-2026");
const sourceDorper = bsfResearch.feedingTrials.find(row => row.studyId === "DORPER-SLOW-BROILER-BSF-PRODUCTS-2024");
const sourceBrah = bsfResearch.feedingTrials.find(row => row.studyId === "BRAH-LIVE-BSF-BROILER-2025");
const sourcePermana = bsfResearch.feedingTrials.find(row => row.studyId === "PERMANA-IPB-BROILER-BSF-ECONOMIC-2024");
assert.deepEqual(source2024.treatments.map(row => row.bodyWeightGainGPerBird), [1593.25, 1642.5, 1830.25, 1868]);
assert.deepEqual(source2024.treatments.map(row => row.statisticalGroups.fcr), ["a", "a", "b", "bc"]);
assert.deepEqual(source2025.treatments.map(row => row.fcr), [1.884192, 2.058231, 2.142625, 2.245357]);
assert.deepEqual(sourceAndalas.treatments.map(row => row.iofcIDRPerBird), [1021, 1041, 672, 1097, 1067]);
assert.deepEqual(sourceUB.treatments.map(row => row.fcr), [1.60, 1.57, 1.55, 1.51, 1.50]);
assert.equal(sourceUB.qualityFlags.find(row => row.flag === "substrate_nutrients_not_larvae_nutrients").handling, "do_not_use_table_1_as_maggot_meal_nutrient_specification");
assert.deepEqual(sourceLithuania.treatments.map(row => row.fcrWholeTrial), [1.69, 1.78, 1.74]);
assert.equal(sourceLithuania.nutrientProfileSource.crudeProteinPercent, 39.05);
assert.equal(sourceDorper.nutrientProfileSource.liveLarvaeMoisturePercent, 67.6);
assert.equal(sourceDorper.derivedMetrics.dryMatterFraction, 0.324);
assert.equal(sourceBrah.treatments[3].fcr, null);
assert.equal(sourcePermana.controlTreatmentId, "R1");
assert.equal(sourcePermana.treatments[2].finisherFeedCostIDRPerKg, 5721);
assert.equal(sourcePermana.qualityFlags.find(row => row.flag === "feed_cost_text_vs_table_conflict").handling, "retain_source_text_and_table_calculation_separately");
assert.equal(bsfResearch.nutrientStudies[0].testProducts[0].amenMJPerKgDM, 17.40);
const alafifResearch = bsfResearch.nutrientStudies.find(row => row.studyId === "ALAFIF-ETAL-FULLFAT-BSFL-AME-SID-2025");
assert.equal(alafifResearch.testProducts[0].ameMJPerKgDM, 23.14);
assert.equal(alafifResearch.fullTextReportedValues.ameMJPerKgDM.BSFL_A, 22.17);
assert.equal(alafifResearch.fullTextReportedValues.amenMJPerKgDM.BSFL_L, 21.22);
assert.equal(alafifResearch.fullTextReportedValues.reconciliationStatus, "conflict_with_abstract_values_preserve_both_no_selection");
assert.equal(alafifResearch.qualityFlags.find(row => row.flag === "abstract_vs_full_text_ame_value_conflict").handling, "retain_abstract_and_full_text_values_separately_block_nutrient_calibration");
assert.equal(bsfResearch.economicStudies[0].scenarios.breakEvenPriceEURPerTonneDryMatter.defattedMeal, 618);

const trialRows = Array.from(preview.feedingTrials);
assert.equal(trialRows.length, 8, "each feeding trial must remain a separate study");
assert.deepEqual(trialRows.map(row => row.study), ["Udayana 2024", "Udayana 2025", "Andalas 2026", "Universitas Brawijaya microwave-dried BSF 2025", "Lithuania defatted BSF meal 2026", "Dörper et al. 2024 — live larvae vs meal/oil products", "Brah et al. 2025 — live larvae dose trial", "Permana et al. 2024 — IPB broiler BSF performance and economics"]);
assert.equal(trialRows.every(row => row.crossStudyPoolingAllowed === false && row.runtimeEligible === false && row.recipeEligible === false), true);
assert.equal(trialRows[0].design.birds, 64);
assert.equal(trialRows[0].design.durationWeeks, 4);
assert.equal(trialRows[0].design.productForm, "dried BSF maggot meal");
assert.equal(trialRows[1].design.treatmentStartDay, 14);
assert.equal(trialRows[1].design.harvestAgeDays, 34);
assert.equal(trialRows[2].design.harvestAgeWeeks, 7);
assert.equal(trialRows[2].design.measurementPeriod, "feed intake and body-weight gain per bird per week; IOFC per bird");
assert.equal(trialRows[3].design.durationDays, 35);
assert.equal(trialRows[3].design.replicatesPerTreatment, 4);
assert.equal(trialRows[3].treatments[4].comparisonToControl.feedIntake.unit, "g_per_bird_per_day");
assert.ok(Math.abs(trialRows[3].treatments[4].comparisonToControl.fcr.absoluteDelta - (-0.10)) < 1e-12);
assert.ok(Math.abs(trialRows[3].treatments[4].comparisonToControl.bodyWeightGain.absoluteDelta - 0.55) < 1e-12);
assert.equal(trialRows[4].design.durationDays, 42);
assert.equal(trialRows[4].design.productForm, "defatted BSF larvae meal powder");
assert.equal(trialRows[4].treatments[0].comparisonToControl.fcr.absoluteDelta, 0);
assert.ok(Math.abs(trialRows[4].treatments[1].comparisonToControl.fcr.absoluteDelta - 0.09) < 1e-12);
assert.equal(trialRows[4].treatments[2].statisticalGroups.fcr, "ab");
assert.equal(trialRows[5].treatments[1].comparisonToControl.fcr, null);
assert.equal(trialRows[5].treatments[1].comparisonToControl.controlTreatmentId, "CONTROL");
assert.equal(trialRows[6].treatments[3].comparisonToControl.fcr, null);
assert.equal(trialRows[7].treatments[2].comparisonToControl.controlTreatmentId, "R1");
assert.ok(Math.abs(trialRows[7].treatments[2].comparisonToControl.fcr.absoluteDelta - (-0.03)) < 1e-12);
assert.equal(trialRows[7].treatments[2].comparisonToControl.finisherFeedCost.absoluteDelta, -83);
assert.equal(trialRows[7].treatments[2].comparisonToControl.totalFeedCost.absoluteDelta, 381);
assert.equal(trialRows[7].treatments[2].comparisonToControl.iofcc.absoluteDelta, 155);
assert.equal(trialRows[2].treatments[3].comparisonToControl.iofc.unit, "IDR_per_bird");
assert.equal(trialRows[7].treatments[2].comparisonToControl.iofcc.unit, "IDR_per_kg_live_weight");
assert.match(trialRows[7].comparisonBasis, /R1 is the 0% BSF mixed-ration control/);
assert.equal(trialRows[0].treatments[0].comparisonToControl.controlTreatmentId, "P0");
assert.equal(trialRows[2].treatments[0].comparisonToControl.controlTreatmentId, "RA");

const udayana2024 = trialRows[0];
const u2024P2 = udayana2024.treatments[2];
assert.equal(udayana2024.treatments[0].bodyWeightGainGramPerBird, 1593.25);
assert.equal(u2024P2.bodyWeightGainGramPerBird, 1830.25);
assert.equal(u2024P2.statisticalGroups.fcr, "b");
assert.equal(udayana2024.treatments[3].statisticalGroups.fcr, "bc");
assert.ok(Math.abs(u2024P2.comparisonToControl.feedIntake.absoluteDelta - 34.06) < 1e-8);
assert.ok(Math.abs(u2024P2.comparisonToControl.bodyWeightGain.absoluteDelta - 237) < 1e-8);
assert.ok(Math.abs(u2024P2.comparisonToControl.fcr.absoluteDelta - (-0.208)) < 1e-12);
assert.ok(Math.abs(u2024P2.comparisonToControl.bodyWeightGain.percentDelta - ((237 / 1593.25) * 100)) < 1e-12);

const udayana2025 = trialRows[1];
const u2025P3 = udayana2025.treatments[3];
assert.ok(Math.abs(u2025P3.comparisonToControl.bodyWeightGain.absoluteDelta - (-112.37)) < 1e-8);
assert.ok(Math.abs(u2025P3.comparisonToControl.fcr.absoluteDelta - 0.361165) < 1e-12);
assert.equal(u2025P3.comparisonToControl.iofc, null);

const andalas2026 = trialRows[2];
const andalasRD = andalas2026.treatments[3];
assert.equal(andalasRD.comparisonToControl.feedIntake.unit, "g_per_bird_per_week");
assert.ok(Math.abs(andalasRD.comparisonToControl.bodyWeightGain.absoluteDelta - 17.26) < 1e-12);
assert.ok(Math.abs(andalasRD.comparisonToControl.iofc.absoluteDelta - 76) < 1e-8);
assert.ok(Math.abs(andalasRD.comparisonToControl.iofc.percentDelta - (76 / 1021 * 100)) < 1e-12);
assert.equal(andalas2026.treatments[0].comparisonToControl.iofc.absoluteDelta, 0);

assert.equal(preview.runtimeEligible, false);
assert.equal(preview.gameParameterApproved, false);
assert.equal(preview.recipeEligible, false);
assert.equal(preview.nutrientStudies.length, 7);
assert.equal(preview.nutrientStudies[6].chitinPctDryBasis.table1.portuguesePupae.mean, 13.05);
assert.equal(preview.nutrientStudies[6].chitinPctDryBasis.resultsNarrative.portuguesePupae, 13.80);
assert.equal(preview.nutrientStudies[0].products[0].ameMJPerKgDM, 18.20);
assert.equal(preview.nutrientStudies[1].ameMJPerKgDM, 18.2);
assert.equal(preview.nutrientStudies[1].standardizedIlealDigestibilityPct.methionine, 89);
assert.equal(preview.nutrientStudies[2].products[1].amenMJPerKgDM, 24.34);
assert.equal(preview.nutrientStudies[2].sidPctRange.threonine[0], 81.48);
const alafif = preview.nutrientStudies[2];
assert.equal(alafif.products[0].ameMJPerKgDM, 23.14);
assert.equal(alafif.products[0].amenMJPerKgDM, 22.95);
assert.equal(alafif.fullTextReportedValues.ameMJPerKgDM.BSFL_A, 22.17);
assert.equal(alafif.fullTextReportedValues.amenMJPerKgDM.BSFL_A, 21.88);
assert.equal(alafif.fullTextReportedValues.ameMJPerKgDM.BSFL_H, 23.45);
assert.equal(alafif.valueConflict.status, "abstract_vs_full_text_conflict");
assert.equal(alafif.valueConflict.calibrationEligible, false);
assert.equal(alafif.valueConflict.streamDeltasFullTextMinusAbstract.BSFL_A.ame, -0.97);
assert.equal(alafif.valueConflict.streamDeltasFullTextMinusAbstract.BSFL_L.amen, -1.13);
assert.equal(preview.nutrientStudies[3].standardizedIlealDigestibilityPct.tryptophan, null);
assert.equal(preview.substrateStudies.length, 2);
assert.equal(preview.substrateStudies[0].reportedSubstratePotentialTonnesPerDay, 16.16);
assert.equal(preview.substrateStudies[0].cycleDays, 14);
const fitrianaBalance = preview.substrateStudies[0].derivedMassBalance;
assert.equal(fitrianaBalance.substrateWetInputTonnesPerCycle, 226.216);
assert.equal(fitrianaBalance.totalMeasuredWetOutputsTonnes, 98.46);
assert.equal(fitrianaBalance.totalMeasuredDryOutputsTonnes, 36.75);
assert.ok(Math.abs(fitrianaBalance.larvaeDryMatterPctOfWetOutput - (16.03 / 44.61 * 100)) < 1e-12);
assert.ok(Math.abs(fitrianaBalance.frassDryMatterPctOfWetOutput - (20.72 / 53.85 * 100)) < 1e-12);
assert.ok(Math.abs(fitrianaBalance.measuredWetOutputsPctOfWetSubstrate - (98.46 / 226.216 * 100)) < 1e-12);
assert.ok(Math.abs(fitrianaBalance.unallocatedWetInputMinusMeasuredOutputsTonnes - 127.756) < 1e-12);
assert.match(fitrianaBalance.unallocatedMassInterpretation, /not a measured residue/);
assert.equal(fitrianaBalance.runtimeEligible, false);
assert.equal(preview.substrateStudies[1].performance.feedConversionGFeedPerGGain[4], 9.82);
const asiryRows = Array.from(preview.substrateStudies[1].derivedTreatmentRows);
assert.deepEqual(asiryRows.map(row => row.vfwPct), [0, 25, 50, 75, 100]);
assert.deepEqual(asiryRows.map(row => row.substrateRemainingPct), [32.8, 21.3, 17.1, 10.6, 10.6]);
assert.deepEqual(asiryRows.map(row => row.feedConversionGFeedPerGGain), [4.31, 6.06, 6.99, 9.59, 9.82]);
assert.match(preview.substrateStudies[1].metricSeparation, /not interchangeable/);
assert.equal(preview.substrateStudies[1].recipeEligible, false);
assert.equal(preview.nutrientStudies[4].products[3].estimatedChitinGPerKgDM, 59);
assert.equal(preview.nutrientStudies[5].products[1].proteinSolubilizationPct, 38.4);
assert.equal(preview.processingStudies.length, 2);
assert.equal(preview.processingStudies[1].bestReportedCondition.actualCapacityKgPerBatch, 4);
assert.equal(preview.processingStudies[0].design.batchMassKg, 12);
assert.equal(preview.processingStudies[0].conditions[8].totalEnergyKWh, 9.328);
assert.equal(preview.economicStudies.length, 1);
assert.equal(preview.economicStudies[0].scenarios.defattedMealBreakEvenEURPerTonneDM, 618);
assert.equal(broiler.translationReady, false);
console.log("PASS: focused broiler/BSF research translation preserves denominators, separate FCR populations, source conflicts and non-runtime gates.");
