const assert = require("node:assert/strict");
const data = require("../data/research/livestock-housing-waste-biogas-compost-cases-2024-2026.json");

const records = new Map(data.records.map(record => [record.recordId, record]));
assert.equal(data.curatedAt, "2026-12-27");
assert.equal(data.status, "research_only");
assert.equal(data.runtimeEligible, false);
assert.equal(data.gameParameterApproved, false);
assert.equal(records.size, 4);

const sleman = records.get("UNY-LEDOK-MAKMUR-INTEGRATED-BIOGAS-COMPOST");
assert.ok(sleman);
const metric = name => sleman.values.find(item => item.metric === name).value;
assert.equal(metric("household_energy_saving"), 10266000);
assert.equal(metric("bio_slurry_economic_value"), 26980000);
assert.equal(metric("combined_economic_potential"), 37246800);
assert.equal(sleman.derivedChecks.physicalDesign.fecesMassCheckKgPerDay, 231);
assert.ok(Math.abs(sleman.derivedChecks.physicalDesign.digesterCapacityCheckM3 - 13.86) < 1e-9);
assert.ok(Math.abs(sleman.derivedChecks.physicalDesign.biogasOutputCheckM3PerDay - 9.24) < 1e-9);
assert.ok(Math.abs(sleman.derivedChecks.physicalDesign.slurryValueMassCheckKgPerDay - 92.4) < 1e-9);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.abstractComponentSumIDRPerYear, 37246000);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.abstractCombinedMinusPrintedComponentSumIDRPerYear, 800);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.detailedLPGDailyValueFromRoundedCylinderCountIDR, 28400);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.printedLPGDailyValueIDR, 28000);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.detailedLPGAnnualFromRoundedCylinderCountIDR, 10366000);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.detailedSlurryAnnualFromDailyValueIDR, 26980800);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.detailedCombinedAnnualFromReportedComponentsIDR, 37346800);
assert.equal(sleman.derivedChecks.annualBenefitReconciliation.status, "source_contains_multiple_annual_value_conflicts_preserve_all_locators");
assert.equal(sleman.derivedChecks.firstYearCostReconciliation.fixedDomeFirstYearTotalReportedIDR, 68026283);
assert.equal(sleman.derivedChecks.firstYearCostReconciliation.coveredLagoonFirstYearTotalReportedIDR, 69806817);
assert.equal(sleman.derivedChecks.caseSpecificNormalizationPreview.annualFecesInputKg, 84315);
assert.ok(sleman.missing.includes("urine_mass_per_day"));
assert.ok(!sleman.missing.includes("livestock_headcount"));
assert.ok(!sleman.missing.includes("manure_mass_per_day"));
assert.equal(sleman.runtimeEligible, false);


const layer = records.get("POLITALA-LAYER-CLOSEHOUSE-CAPEX-2024");
assert.ok(layer);
assert.equal(layer.derivedChecks.totalFloorAreaM2, 1310.4);
assert.equal(layer.derivedChecks.roundedInvestmentPerM2IDR, 4429307);
assert.equal(layer.derivedChecks.reportedAverageBuildingCostPerM2IDR, 4429307);
assert.equal(layer.derivedChecks.reportedMinusRoundedCalculatedPerM2IDR, 0);
assert.equal(layer.runtimeEligible, false);
assert.ok(layer.missing.includes("effective_bird_capacity"));
assert.ok(layer.missing.includes("full_equipment_CAPEX"));

const pinrang = records.get("DUAMPANUA-PINRANG-BIOGAS-INVESTMENT-2024");
assert.ok(pinrang);
assert.ok(pinrang.qualityNotes.some(note => /OPEX includes livestock-feed-related items/i.test(note)));
const pinMetric = name => pinrang.values.find(item => item.metric === name).value;
assert.equal(pinMetric("installation_1_herd_size"), 8);
assert.equal(pinMetric("installation_1_manure_input"), 170);
assert.equal(pinMetric("installation_2_herd_size"), 12);
assert.equal(pinMetric("installation_2_manure_input"), 225);
assert.ok(Math.abs(pinrang.derivedChecks.physicalAndCapacity.installation1GasPotentialFromCitedFactorM3Day - 6.8) < 1e-9);
assert.equal(pinrang.derivedChecks.physicalAndCapacity.installation2GasPotentialFromCitedFactorM3Day, 9);
assert.equal(pinrang.derivedChecks.physicalAndCapacity.status, "reported_capacity_and_reference_factor_output_not_reconciled");
assert.equal(pinrang.derivedChecks.revenueArithmetic.installation1Year1BiogasRevenueCheckIDR, 8278200);
assert.equal(pinrang.derivedChecks.revenueArithmetic.installation2Year2FertilizerRevenueCheckIDR, 48000000);
assert.equal(pinrang.derivedChecks.costArithmetic.installation1Year1OPEXCheckIDR, 15300000);
assert.equal(pinrang.derivedChecks.costArithmetic.installation2Year1OPEXCheckIDR, 18000000);
assert.equal(pinrang.derivedChecks.financialCriteria.installation1AbstractNetBC, 1.12);
assert.equal(pinrang.derivedChecks.financialCriteria.installation1Table5NetBC, 1.13);
assert.ok(pinrang.missing.includes("actual_site_biogas_yield_measurement"));
assert.ok(pinrang.missing.includes("fertilizer_bag_mass"));

for (const record of data.records) assert.equal(record.runtimeEligible, false, record.recordId);
console.log("PASS: housing/waste case arithmetic, denominator gaps and research-only gates.");
