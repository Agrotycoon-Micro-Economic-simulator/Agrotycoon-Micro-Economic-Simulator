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

const upi = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "UPI_JEMBER_POULTRY_FEED");
const annur = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "ANNUR_GENERIC_LIVESTOCK_AQUACULTURE_PELLET");
const household = Array.from(preview.bsfBusinessCases).find(row => row.caseId === "UINSUSKA_HOUSEHOLD_MAGGOT");
assert.equal(upi.grossSpreadRpPerKg, 2345);
assert.ok(Math.abs(upi.markupOnCostPct - 20.12012012012012) < 1e-10);
assert.equal(annur.hppRpPerKg, 50825.76);
assert.equal(annur.sellingPriceRpPerKg, 80000);
assert.equal(annur.bepAbstractUnit, "packages");
assert.equal(annur.bepBodyUnit, "kg");
assert.equal(household.grossSpreadRpPerKg, 1600);

assert.equal(preview.runtimeEligible, false);
assert.equal(preview.gameParameterApproved, false);
assert.equal(preview.recipeEligible, false);
assert.equal(broiler.translationReady, false);
console.log("PASS: focused broiler/BSF research translation preserves denominators, separate FCR populations, source conflicts and non-runtime gates.");
