// Run with: node tests/bps-rural-price-survey-metadata-2025.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const data = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "research", "bps-rural-price-survey-metadata-2025.json"), "utf8"));
assert.equal(data.datasetId, "BPS-RURAL-PRICE-SURVEY-METADATA-2025");
assert.equal(data.source.publisher, "Badan Pusat Statistik (BPS), Direktorat Statistik Harga");
assert.equal(data.source.relatedPublication.publicationNumber, "06200.26009");
assert.equal(data.source.relatedPublication.statedCoverage, "Monthly rural producer-price survey in 38 provinces");
assert.equal(data.survey.activityId, 88253);
assert.equal(data.survey.frequency, "monthly");
assert.equal(data.survey.declaredProvinceCoverage, 38);
assert.equal(data.survey.declaredSampleRegencyCityCount, 400);
assert.equal(data.survey.listedGeographyRows, 401);
assert.equal(data.survey.geographyCountDiscrepancy.status, "unresolved");
assert.equal(data.survey.declaredSampleUnit, "kecamatan");
assert.equal(data.survey.samplingDesign, "multi_stage_phase");
assert.equal(data.survey.finalStageSampling, "non_probability");
assert.equal(data.survey.selectionMethod, "purposive_sampling");
assert.equal(data.survey.personnel.supervisors, 403);
assert.equal(data.survey.personnel.enumerators, 819);
assert.deepEqual(data.variables.map(v => v.id), [269365, 269592, 272127]);
assert.deepEqual(data.variables.map(v => v.scope), ["farm_gate_producer_output", "production_cost_and_capital_goods_inputs", "rural_household_consumption"]);
assert.equal(data.source.numericPriceTablesRetrieved, false);
assert.equal(data.status.runtimeEligible, false);
assert.equal(data.status.gameParameterApproved, false);
assert.ok(data.interpretationControls.some(x => x.includes("82527")));
console.log("PASS: BPS 2025 rural-price survey metadata preserves source design, 400-vs-401 geography discrepancy, variable scopes, and non-runtime gates.");
