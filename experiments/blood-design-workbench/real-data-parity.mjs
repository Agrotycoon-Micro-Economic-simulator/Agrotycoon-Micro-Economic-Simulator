import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const binary = process.argv[2];
if (!binary) throw new Error("Usage: node real-data-parity.mjs /path/to/agrotycoon-blood-real-translator");

const root = path.resolve(process.cwd(), "../..");
const context = vm.createContext({});
context.window = context;
for (const file of [
  "data.js", "commodities.js", "market_engine.js", "real_economic_data.js",
  "unit_economics.js", "livestock_cost_structure.js", "economic_price_translation.js",
  "market_chain.js", "market_prices.js", "market_reference.js", "staff.js",
  "commodity_evidence_crosswalk.js"
]) {
  vm.runInContext(fs.readFileSync(path.join(root, "js", file), "utf8"), context, { filename: file });
}
const broiler = context.AgroCommodityEvidenceCrosswalk.snapshot.rows.find(row => row.commodityId === "ayam_pedaging");
assert.ok(broiler?.broilerAcademicTranslationPreview, "existing crosswalk broiler preview must exist");
const studies = broiler.broilerAcademicTranslationPreview.processingStudies;
const find = id => {
  const row = studies.find(study => study.sourceRecordId === id);
  assert.ok(row, `missing translated study ${id}`);
  return row;
};
const records = [];
const expected = [];
const add = (id, kind, values, expectedValues, study) => {
  assert.ok(values.every(Number.isFinite), `${id}: fixture inputs must be finite`);
  assert.ok(expectedValues.every(Number.isFinite), `${id}: translated outputs must be finite`);
  assert.equal(study.runtimeEligible, false, `${id}: runtime must remain blocked`);
  assert.equal(study.gameParameterApproved, false, `${id}: game parameter approval must remain blocked`);
  records.push({ id, kind, values });
  expected.push({ id, values: expectedValues });
};

const mungchu = find("ACADEMIC-BSFL-DRYING-ENERGY-MUNGCHU-2026-INSECTS-17-10");
const mungchuCondition = mungchu.derivedEnergyConditions[8];
add("MUNGCHU-2026", "mungchu", [
  mungchu.design.batchMassKg,
  mungchu.design.initialMoistureWetBasisPct,
  mungchu.design.finalMoistureTargetWetBasisPct,
  mungchuCondition.totalEnergyKWh,
  mungchu.electricityCostScenario.rateRpPerKWh
], [
  mungchu.derivedMassBalance.dryMatterKg,
  mungchu.derivedMassBalance.estimatedFinalProductKg,
  mungchu.derivedMassBalance.estimatedWaterRemovedKg,
  mungchuCondition.kWhPerKgInitialWetInput,
  mungchuCondition.kWhPerKgFinalDryProduct,
  mungchuCondition.kWhPerKgWaterRemoved,
  mungchuCondition.electricityCostRpPer12KgWetBatch,
  mungchuCondition.electricityCostRpPerKgInitialWetLarvae,
  mungchuCondition.electricityCostRpPerKgEstimatedDryProduct
], mungchu);

const eawag = find("EAWAG-SANDEC-BSFL-FRACTIONATION-GUIDE-2021");
const eawagDry = eawag.reportedYields.dry;
const eawagWet = eawag.reportedYields.wet;
const eawagFractionation = eawag.translatedFractionation;
add("EAWAG-FRACTIONATION-2021", "eawag", [
  eawag.equipment.screwPressPowerW,
  eawag.equipment.dryScrewPressCapacityKgPerHour,
  eawag.equipment.wetScrewPressCapacityKgPerHour,
  eawag.equipment.grinderPowerW,
  eawag.equipment.grinderCapacityKgPressCakePerHour,
  eawag.refining.vacuumPumpRatedPowerW,
  eawag.refining.filtrationTimeHoursPerKgCrudeFatRange[0],
  eawag.refining.filtrationTimeHoursPerKgCrudeFatRange[1],
  eawagDry.pressCakeFromDriedInputPct.mean,
  eawagDry.crudeFatFromDriedInputPct.mean,
  eawagDry.mealFromFreshLarvaePct.mean,
  eawagDry.fatFromFreshLarvaePct.mean,
  eawagWet.pressCakeFromFreshInputPct.mean,
  eawagWet.pressLiquidFromFreshInputPct.mean,
  eawagWet.mealFromFreshLarvaePct.mean
], [
  eawagFractionation.screwPressRatedCapacity.dryNameplateEnergyScenarioKWhPerKgInput,
  eawagFractionation.screwPressRatedCapacity.wetNameplateEnergyScenarioKWhPerKgInput,
  eawagFractionation.grinderRatedCapacity.nameplateEnergyScenarioKWhPerKgPressCake,
  ...eawagFractionation.crudeFatFiltration.conditionalNameplateElectricityKWhPerKgCrudeFatRange,
  eawagFractionation.dryProcessing.meanOutputClosurePct,
  eawagFractionation.dryProcessing.unallocatedMeanPct,
  eawagFractionation.dryProcessing.mealYieldFromFreshLarvaePct,
  eawagFractionation.dryProcessing.fatYieldFromFreshLarvaePct,
  eawagFractionation.wetProcessing.pressCakeYieldMeanPct,
  eawagFractionation.wetProcessing.pressLiquidYieldMeanPct,
  eawagFractionation.wetProcessing.mealYieldFromFreshLarvaePct
], eawag);

const sudwischer = find("SUDWISCHER-ETAL-JFS-2025-BSFL-PROCESSING");
const dryPath = sudwischer.design.dryProcess;
const wetPath = sudwischer.design.wetTechnicalProcess;
add("SUDWISCHER-INDUSTRIAL-2025", "sudwischer", [
  wetPath.larvaeBatchKg, wetPath.acidSolutionVolumeLitres,
  dryPath.dryingDurationMinutes, dryPath.steadyStateMassFlowKgPerHour,
  wetPath.heatingCapacityKW, wetPath.decanterResidenceTimeSeconds
], [
  sudwischer.translatedIndustrialProcessing.wetPathway.acidSolutionLitresPerKgLarvae,
  sudwischer.translatedIndustrialProcessing.dryPathway.dryingDurationHours,
  sudwischer.translatedIndustrialProcessing.dryPathway.screwPressSteadyStateMassFlowKgPerHour,
  sudwischer.translatedIndustrialProcessing.wetPathway.reactorHeatingCapacityKW,
  sudwischer.translatedIndustrialProcessing.wetPathway.decanterResidenceTimeSeconds
], sudwischer);

const pinem = find("PINEM-ETAL-BSFL-OIL-PURIFICATION-2026-BIOCONF-04001");
const pinemReported = pinem.reportedResults.crudeOilRecoveryPctByBleachingEarth;
const pinemRows = pinem.translatedOilPurification.bleachingEarthScenarios;
add("PINEM-OIL-PURIFICATION-2026", "pinem", [
  pinemReported.fivePct, pinemReported.sevenPct
], [
  pinemRows[0].reportedOilRecoveryPct,
  pinemRows[1].reportedOilRecoveryPct,
  pinemRows[1].reportedOilRecoveryPct - pinemRows[0].reportedOilRecoveryPct
], pinem);

const ramdani = find("RAMDANI-ETAL-JURIT-MAGGOT-FEED-PELLETIZER-2026");
add("RAMDANI-PELLETIZER-2026", "ramdani", [
  ramdani.measuredPerformance.averageWetPelletOutputGramsPerMinute,
  ramdani.measuredPerformance.reportedSpecificEnergyKWhPerKgWetPellets
], [
  ramdani.translatedPelletizing.independentlyRecalculatedOutputKgPerHour,
  ramdani.translatedPelletizing.reportedSpecificEnergyEstimateKWhPerKgWetPellets,
  ramdani.translatedPelletizing.impliedEnergyKWhPerHourAtReportedOutput
], ramdani);

const duca = find("DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025");
const ducaInventory = duca.inventory;
add("DUCA-LCA-2025", "duca", [
  ducaInventory.organicResidueMillEnergyKWhPerTonneFreshLarvae[0],
  ducaInventory.organicResidueMillEnergyKWhPerTonneFreshLarvae[1],
  ducaInventory.cleaningWaterKgPerTonneFreshLarvae[0],
  ducaInventory.cleaningWaterKgPerTonneFreshLarvae[1],
  ducaInventory.millReportedEnergyKWh,
  ducaInventory.millRatedCapacityKgPerHour
], [
  duca.derivedInventory.organicResidueMillingKWhPerKgFreshLarvae[0],
  duca.derivedInventory.organicResidueMillingKWhPerKgFreshLarvae[1],
  duca.derivedInventory.cleaningWaterKgPerKgFreshLarvae[0],
  duca.derivedInventory.cleaningWaterKgPerKgFreshLarvae[1],
  duca.energyConflict.conditionalKWhPerKgResidueInputIf2_2KWhIsPerOperatingHour
], duca);

const wetMode = find("BSFL-WET-MODE-FRACTIONATION-ENERGY-2021-PROCESSES-9-11-1888");
add("WET-MODE-BLANCHING-2021", "wet_blanching", [
  wetMode.energyInventory.steamBlanching500gFreshLarvaeKWh,
  wetMode.energyInventory.boilingOneKgWaterKWh
], [
  wetMode.translatedBlanching.steamBlanchingKWhPerKgFreshLarvae,
  wetMode.translatedBlanching.boilingWaterHeatingKWhPerKgWater
], wetMode);

const entomo = find("BSFL-BLANCHING-WATER-RATIO-ENTOMO-AGROINDUSTRIAL-2023");
add("ENTOMO-IMMERSION-WATER-2023", "entomo_water", [
  entomo.derivedWaterInputLitresPerKgLarvae
], [
  entomo.translatedBlanchingWater.grossImmersionWaterInputRatioLitresPerKgLarvae
], entomo);

// Audit all 60 catalog rows using the existing crosswalk snapshot. These are
// source-coverage and approval-gate metrics, not invented commodity prices or HPP.
const catalogRows = context.AgroCommodityEvidenceCrosswalk.snapshot.rows;
assert.equal(catalogRows.length, 60, "the active game catalog must contain exactly 60 commodities");
assert.equal(new Set(catalogRows.map(row => row.commodityId)).size, 60, "commodity IDs must be unique");
let catalogMetricCount = 0;
for (const row of catalogRows) {
  const inputs = [
    row.sourceKeys.length,
    row.researchEvidenceTypes.length,
    row.regionalPriceFactorCount,
    row.annualProductionEvidence.length,
    row.gamePricePreviewAvailable ? 1 : 0,
    row.researchTranslationArtifactAvailable ? 1 : 0,
    row.translationReady ? 1 : 0,
    row.sourceKeyIntegrity ? 1 : 0
  ];
  const hasSources = inputs[0] > 0 ? 1 : 0;
  const hasPrice = inputs[2] > 0 ? 1 : 0;
  const hasAnnual = inputs[3] > 0 ? 1 : 0;
  const evidenceCoverageComponents = hasSources + hasPrice + hasAnnual + inputs[4] + inputs[5];
  const sourceToResearchRatio = inputs[0] / Math.max(inputs[1], 1);
  const gateOpen = inputs[6] === 1 && inputs[7] === 1 && inputs[4] === 1 ? 1 : 0;
  const translated = [
    ...inputs,
    hasSources, hasPrice, hasAnnual,
    sourceToResearchRatio,
    evidenceCoverageComponents,
    gateOpen
  ];
  assert.ok(translated.every(Number.isFinite), `${row.commodityId}: catalog audit values must be finite`);
  records.push({ id: `CATALOG-${row.commodityId}`, kind: "catalog", values: inputs });
  expected.push({ id: `CATALOG-${row.commodityId}`, values: translated });
  catalogMetricCount += translated.length;
}

// Recompute existing JS price-band previews in Blood. These are previews only:
 // the legacy game anchor remains independently gated and runtime prices stay unchanged.
let pricePreviewCount = 0;
for (const row of catalogRows) {
  for (const [label, preview] of [
    ["producer", row.translatedProducerGameBandPreview],
    ["market", row.translatedGameBandPreview]
  ]) {
    if (!preview) continue;
    const values = [
      preview.gameAnchorPrice,
      preview.regionalFactorRange?.min,
      preview.regionalFactorRange?.max
    ];
    const expectedValues = [preview.gameFloor, preview.initialGamePrice, preview.gameCeiling];
    if (!values.every(Number.isFinite) || !expectedValues.every(Number.isFinite)) continue;
    assert.equal(preview.runtimePriceApplied, false, `${row.commodityId}/${label}: preview must not change runtime price`);
    assert.equal(preview.gameAnchorStatus, "legacy_game_anchor_requires_independent_review");
    records.push({ id: `PRICE-BAND-${label}-${row.commodityId}`, kind: "price_preview", values });
    expected.push({ id: `PRICE-BAND-${label}-${row.commodityId}`, values: expectedValues });
    pricePreviewCount++;
  }
}

// Recompute existing BPS UTP per-hectare cost/yield normalization in Blood.
// This is a unit-scale preview only; it is not final HPP or an approved game cost.
let utpCostPreviewCount = 0;
for (const row of catalogRows) {
  const preview = row.utpCostScalePreview;
  if (!preview) continue;
  const values = [
    preview.gameAreaM2,
    preview.sourceProductionCostPerHaRp,
    preview.sourceYieldKgPerHa
  ];
  const expectedValues = [
    preview.areaScaleFactor,
    preview.normalizedProductionCostPerGameAreaRp,
    preview.normalizedYieldKgPerGameArea,
    preview.aggregateCostToYieldRatioRpPerKg
  ];
  if (!values.every(Number.isFinite) || !expectedValues.every(Number.isFinite)) continue;
  assert.equal(preview.runtimeCostApplied, false, `${row.commodityId}: UTP cost preview must not change runtime cost`);
  assert.equal(preview.gameCostParameterApproved, false);
  assert.equal(preview.hppEligible, false);
  records.push({ id: `UTP-COST-SCALE-${row.commodityId}`, kind: "utp_cost_scale", values });
  expected.push({ id: `UTP-COST-SCALE-${row.commodityId}`, values: expectedValues });
  utpCostPreviewCount++;
}

// Recompute every published BPS UTP cost component using the source record,
// preserving the source's distinct per-hectare, per-kg and cost-share denominators.
const utpSourceRecords = context.REAL_ECONOMIC_DATA.utpCropBenchmarks2024.records;
let utpComponentPreviewCount = 0;
let utpComponentMetricCount = 0;
for (const row of catalogRows) {
  const preview = row.utpCostScalePreview;
  if (!preview) continue;
  const sourceClaimId = preview.source?.sourceClaimId;
  const sourceRecord = Object.values(utpSourceRecords).find(record => record.sourceClaimId === sourceClaimId);
  assert.ok(sourceRecord, `${row.commodityId}: exact BPS source claim must resolve`);
  const componentEntries = Object.entries(sourceRecord.costComponentsRp || {}).filter(([, value]) => Number.isFinite(value));
  if (!componentEntries.length) continue;
  const values = [
    preview.areaScaleFactor,
    preview.sourceProductionCostPerHaRp,
    preview.sourceYieldKgPerHa,
    ...componentEntries.map(([, value]) => value)
  ];
  const expectedValues = [];
  for (const [key] of componentEntries) {
    expectedValues.push(
      preview.costComponentsPerGameAreaRp[key],
      preview.costComponentsRpPerKg[key],
      preview.costComponentSharesPct[key]
    );
  }
  expectedValues.push(preview.costComponentShareSumPct);
  assert.ok(values.every(Number.isFinite), `${row.commodityId}: component inputs must be finite`);
  assert.ok(expectedValues.every(Number.isFinite), `${row.commodityId}: component outputs must be finite`);
  assert.equal(preview.runtimeCostApplied, false);
  assert.equal(preview.gameCostParameterApproved, false);
  assert.equal(preview.hppEligible, false);
  records.push({ id: `UTP-COMPONENTS-${row.commodityId}`, kind: "utp_cost_components", values });
  expected.push({ id: `UTP-COMPONENTS-${row.commodityId}`, values: expectedValues });
  utpComponentPreviewCount++;
  utpComponentMetricCount += expectedValues.length;
}

// Recompute the existing BPS UTL oil-palm per-100-tree cost translation.
const oilPalmRow = catalogRows.find(row => row.commodityId === "kelapa_sawit");
const oilPalmPreview = oilPalmRow?.utlOilPalmCostTranslationPreview;
assert.ok(oilPalmPreview, "existing UTL oil-palm translation preview must exist");
const oilPalmSource = context.REAL_ECONOMIC_DATA.utlOilPalmBenchmark2024;
const oilPalmComponents = Object.entries(oilPalmSource.costComponentsThousandRp).filter(([, value]) => Number.isFinite(value));
const oilPalmValues = [
  oilPalmSource.reported.productionCostThousandRp,
  oilPalmSource.reported.productivityKgPer100Trees,
  ...oilPalmComponents.map(([, value]) => value)
];
const oilPalmExpected = [];
for (const [key] of oilPalmComponents) {
  oilPalmExpected.push(
    oilPalmPreview.costComponentsRp[key],
    oilPalmPreview.costComponentsRpPerKg[key],
    oilPalmPreview.costComponentSharesPct[key]
  );
}
oilPalmExpected.push(
  oilPalmPreview.costComponentShareSumPct,
  oilPalmPreview.aggregateCostToYieldRatioRpPerKg
);
assert.ok(oilPalmValues.every(Number.isFinite));
assert.ok(oilPalmExpected.every(Number.isFinite));
assert.equal(oilPalmPreview.runtimeCostApplied, false);
assert.equal(oilPalmPreview.gameCostParameterApproved, false);
assert.equal(oilPalmPreview.hppEligible, false);
records.push({ id: "UTL-OIL-PALM-COST-2024", kind: "utl_oil_palm_cost", values: oilPalmValues });
expected.push({ id: "UTL-OIL-PALM-COST-2024", values: oilPalmExpected });

// Fail closed if the existing crosswalk's missing-data and non-runtime guards drift.
assert.equal(eawagFractionation.screwPressRatedCapacity.actualMeteredEnergyKWhPerKgInput, null);
assert.equal(eawagFractionation.wetProcessing.pressLiquidSaleableOil, false);
assert.equal(pinem.translatedOilPurification.recoveryDenominatorVerified, false);
assert.equal(pinem.translatedOilPurification.refinedOilMassBalancePerKgCrudeOil, null);
assert.equal(sudwischer.translatedIndustrialProcessing.wetPathway.reactorElectricityKWhPerBatch, null);
assert.equal(ramdani.translatedPelletizing.electricityOnlyCostRpPerKg, null);
assert.equal(duca.derivedInventory.pelletizingElectricityKWhPerKg, null);
assert.equal(wetMode.translatedBlanching.processWaterLitresPerKg, null);
assert.equal(entomo.translatedBlanchingWater.netFreshWaterConsumptionLitresPerKg, null);

fs.writeFileSync("evidence-fixture.json", JSON.stringify({ records }, null, 2));
const run = spawnSync(binary, [], { encoding: "utf8" });
if (run.status !== 0) throw new Error(`Blood real-data translator failed: ${run.stderr || run.stdout}`);
const actual = JSON.parse(run.stdout.trim());
assert.equal(actual.length, expected.length, "Blood must return one result per real study");
let metricCount = 0;
for (let i = 0; i < expected.length; i++) {
  assert.equal(actual[i].id, expected[i].id);
  assert.equal(actual[i].values.length, expected[i].values.length);
  for (let j = 0; j < expected[i].values.length; j++) {
    const delta = Math.abs(actual[i].values[j] - expected[i].values[j]);
    assert.ok(delta <= 1e-8, `${expected[i].id} metric ${j}: Blood=${actual[i].values[j]} JS=${expected[i].values[j]} delta=${delta}`);
    metricCount++;
  }
  assert.equal(actual[i].runtime_eligible, false);
  assert.equal(actual[i].game_parameter_approved, false);
  assert.equal(actual[i].recipe_eligible, false);
}
console.log(JSON.stringify({
  benchmark: "blood-real-crosswalk-translation-parity",
  compiler: "Blood 0.0.30",
  source: "existing AgroCommodityEvidenceCrosswalk.snapshot.rows[ayam_pedaging].broilerAcademicTranslationPreview.processingStudies",
  study_count: 8,
  derived_numeric_metric_count: metricCount - catalogMetricCount,
  commodity_catalog_count: catalogRows.length,
  commodity_catalog_derived_metric_count: catalogMetricCount,
  total_record_count: actual.length,
  total_derived_numeric_metric_count: metricCount,
  existing_js_price_band_preview_count: pricePreviewCount,
  price_band_derived_numeric_metric_count: pricePreviewCount * 3,
  existing_utp_cost_scale_preview_count: utpCostPreviewCount,
  utp_cost_scale_derived_numeric_metric_count: utpCostPreviewCount * 4,
  existing_utp_component_preview_count: utpComponentPreviewCount,
  utp_component_derived_numeric_metric_count: utpComponentMetricCount,
  existing_utl_oil_palm_cost_preview_count: 1,
  utl_oil_palm_derived_numeric_metric_count: oilPalmExpected.length,
  tolerance: 1e-8,
  exact_numeric_parity: true,
  null_and_runtime_gates_preserved: true,
  source_ids: actual.map(row => row.id)
}, null, 2));
