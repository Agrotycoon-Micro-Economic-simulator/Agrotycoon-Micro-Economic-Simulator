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
assert.deepEqual(trialFcr, [1.512, 2.245357]);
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

assert.equal(preview.runtimeEligible, false);
assert.equal(preview.gameParameterApproved, false);
assert.equal(preview.recipeEligible, false);
assert.equal(broiler.translationReady, false);
console.log("PASS: focused broiler/BSF research translation preserves denominators, separate FCR populations, source conflicts and non-runtime gates.");
