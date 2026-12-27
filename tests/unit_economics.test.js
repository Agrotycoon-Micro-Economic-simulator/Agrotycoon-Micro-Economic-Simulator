// Run with: node tests/unit_economics.test.js
const assert = require("node:assert/strict");
const economics = require("../js/unit_economics.js");
const tariffDataset = require("../data/research/indonesia-business-electricity-tariff-benchmark-2026.json");
const dryerListings = require("../data/research/indonesia-industrial-dryer-market-listings-2026.json");
const wasteEquipmentListings = require("../data/research/indonesia-organic-waste-processing-market-listings-2026.json");

const gameEvidence = { kind: "game_parameter", sourceUrl: "js/data.js", period: "current game config", geography: "game scenario" };
const scenario = {
  id: "coconut-ice-buy-from-farmer",
  name: "Stand es kelapa membeli kelapa",
  currency: "IDR",
  sellPricePerUnit: 5000,
  sellPriceEvidence: gameEvidence,
  plannedSalesUnitsPerMonth: 1000,
  salesVolumeEvidence: gameEvidence,
  wasteRate: 0,
  wasteEvidence: gameEvidence,
  inputs: [{
    id: "coconut",
    quantityPerOutput: 0.25,
    sourcingMode: "buy",
    purchasePricePerUnit: 3500,
    quantityEvidence: gameEvidence,
    purchasePriceEvidence: gameEvidence
  }],
  variableCosts: [{ id: "ice-sugar-cup", costPerProducedUnit: 1300, evidence: gameEvidence }],
  fixedCostsMonthly: [{ id: "home-stand", amountPerMonth: 0, evidence: gameEvidence }],
  capex: [{ id: "economical-stand-kit", amount: 160000, usefulLifeMonths: 24, evidence: gameEvidence }]
};

{
  const result = economics.calculate(scenario);
  assert.equal(result.ok, true);
  assert.equal(result.complete, true);
  assert.equal(result.evidenceStatus, "assumption-containing", "game parameters are not mistaken for official data");
  assert.equal(result.metrics.revenueMonthly, 5000000);
  assert.equal(result.metrics.integratedInputCostMonthly, 875000);
  assert.equal(result.metrics.otherVariableCostMonthly, 1300000);
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 2825000);
  assert.equal(result.metrics.integratedChainAccountingProfitMonthly, 2818333.3333333335);
  assert.equal(result.metrics.capexInitialCashOutflow, 160000);
  assert.equal(result.inputBreakdown[0].standCashCost, 875000);
}

{
  const own = structuredClone(scenario);
  own.id = "coconut-ice-integrated";
  own.name = "Stand es kelapa terintegrasi dengan kebun";
  own.inputs[0] = {
    id: "coconut",
    quantityPerOutput: 0.25,
    sourcingMode: "own",
    ownProductionCostPerUnit: 1000,
    marketOpportunityPricePerUnit: 3500,
    quantityEvidence: { kind: "experimental_assumption", sourceUrl: "test fixture", period: "test only" },
    ownProductionCostEvidence: { kind: "experimental_assumption", sourceUrl: "test fixture", period: "test only" },
    marketOpportunityPriceEvidence: { kind: "experimental_assumption", sourceUrl: "test fixture", period: "test only" }
  };
  const result = economics.calculate(own);
  assert.equal(result.ok, true);
  assert.equal(result.metrics.standOnlyOperatingCashProfitMonthly, 3700000,
    "stand-only view excludes upstream cash cost");
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 3450000,
    "integrated chain counts the upstream production cost exactly once");
  assert.equal(result.metrics.opportunityAdjustedProfitMonthly, 2818333.3333333335,
    "opportunity-adjusted result values own fruit at its external sale alternative");
  assert.equal(result.inputBreakdown[0].standCashCost, 0);
  assert.equal(result.inputBreakdown[0].integratedChainCost, 250000);
  assert.equal(result.inputBreakdown[0].opportunityValue, 875000);
}

{
  const integrated = structuredClone(scenario);
  integrated.id = "coconut-chain-scope-test";
  integrated.inputs[0] = {
    id: "coconut", quantityPerOutput: 0.25, sourcingMode: "own",
    ownProductionCostPerUnit: 1000, marketOpportunityPricePerUnit: 3500, quantityEvidence: gameEvidence, ownProductionCostEvidence: gameEvidence, marketOpportunityPriceEvidence: gameEvidence
  };
  integrated.fixedCostsMonthly.push({ id: "orchard-maintenance", amountPerMonth: 100000, scope: "upstream", evidence: gameEvidence });
  integrated.capex.push({ id: "orchard-assets", amount: 1200000, usefulLifeMonths: 12, scope: "upstream", evidence: gameEvidence });
  const result = economics.calculate(integrated);
  assert.equal(result.metrics.standOnlyOperatingCashProfitMonthly, 3700000, "stand-only cash result excludes upstream fixed costs");
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 3350000, "integrated result includes upstream fixed costs");
  assert.equal(result.metrics.fixedCostMonthly, 100000);
  assert.equal(result.metrics.standFixedCostMonthly, 0);
  assert.equal(result.metrics.depreciationMonthly, 106666.66666666667);
  assert.equal(result.metrics.standDepreciationMonthly, 6666.666666666667);
  assert.equal(result.metrics.standCapexInitialCashOutflow, 160000);
  assert.equal(result.metrics.capexInitialCashOutflow, 1360000);
}

{
  const incomplete = structuredClone(scenario);
  incomplete.inputs[0].purchasePricePerUnit = null;
  const result = economics.calculate(incomplete);
  assert.equal(result.ok, false);
  assert.equal(result.complete, false);
  assert.equal(result.metrics, null, "unknown costs are not silently treated as zero");
  assert.ok(result.errors.some(error => error.includes("purchasePricePerUnit")));
}

{
  const missingProvenance = structuredClone(scenario);
  delete missingProvenance.sellPriceEvidence;
  const result = economics.calculate(missingProvenance);
  assert.equal(result.ok, true, "complete numeric inputs can be calculated");
  assert.equal(result.evidenceStatus, "incomplete-provenance", "missing price provenance must be visible");
}

{
  const invalid = structuredClone(scenario);
  invalid.wasteRate = 1;
  assert.equal(economics.validateScenario(invalid).ok, false);
}

{
  assert.equal(economics.evidenceStatus({ kind: "official_observation", sourceUrl: "https://example.test/data", period: "2025-01" }), "source-backed");
  assert.equal(economics.evidenceStatus(gameEvidence), "assumption");
  assert.equal(economics.evidenceStatus(null), "unknown");
}



{
  const legacy = structuredClone(scenario);
  legacy.inputs[0].quantityUnit = "unconverted_simulation_market_units";
  legacy.inputs[0].quantityCalibrationStatus = "legacy_index_to_physical_unit_conversion_pending";
  legacy.inputs[0].quantityScaleStatus = "unconverted_legacy_simulation_index";
  const result = economics.calculate(legacy);
  assert.equal(result.ok, true);
  assert.equal(result.inputBreakdown[0].quantityContract.status, "legacy_quantity_contract");
  assert.equal(result.inputBreakdown[0].quantityContract.physicalConversionEnabled, false);
}

{
  const physicalWithoutFactor = structuredClone(scenario);
  physicalWithoutFactor.inputs[0].quantityUnit = "kg";
  physicalWithoutFactor.inputs[0].quantityCalibrationStatus = "verified_candidate";
  physicalWithoutFactor.inputs[0].quantityScaleStatus = "physical";
  const result = economics.calculate(physicalWithoutFactor);
  assert.equal(result.ok, false);
  assert.equal(result.complete, false);
  assert.ok(result.errors.some(error => error.includes("physical quantity execution requires a verified conversion factor")));
}


{
  const freight = structuredClone(scenario);
  freight.id = "freight-cost-integrated-into-hpp";
  freight.salesUnit = "kg";
  freight.logisticsCosts = [{
    id: "farm-to-wholesale-freight",
    costPerSaleableUnit: 115.2,
    allocatedSaleableUnitsMonthly: 1000,
    allocationUnit: "kg",
    scope: "stand",
    evidence: gameEvidence
  }];
  const result = economics.calculate(freight);
  assert.equal(result.ok, true);
  assert.equal(result.metrics.logisticsCostMonthly, 115200);
  assert.equal(result.metrics.standLogisticsCostMonthly, 115200);
  assert.ok(Math.abs(result.metrics.hppPerSaleableUnit - 2296.866666666667) < 1e-9);
  assert.equal(result.metrics.standOnlyOperatingCashProfitMonthly, 2709800);
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 2709800);
  assert.equal(result.logisticsBreakdown[0].monthlyCost, 115200);

  const mismatchedUnit = structuredClone(freight);
  mismatchedUnit.salesUnit = "butir";
  assert.equal(economics.validateScenario(mismatchedUnit).ok, false);

  const overAllocated = structuredClone(freight);
  overAllocated.logisticsCosts[0].allocatedSaleableUnitsMonthly = 1001;
  assert.equal(economics.validateScenario(overAllocated).ok, false);
}

{
  const upstreamFreight = structuredClone(scenario);
  upstreamFreight.salesUnit = "kg";
  upstreamFreight.logisticsCosts = [{
    id: "farm-input-delivery",
    costPerSaleableUnit: 50,
    allocatedSaleableUnitsMonthly: 1000,
    allocationUnit: "kg",
    scope: "upstream",
    evidence: gameEvidence
  }];
  const result = economics.calculate(upstreamFreight);
  assert.equal(result.metrics.logisticsCostMonthly, 50000);
  assert.equal(result.metrics.standLogisticsCostMonthly, 0);
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 2775000);
  assert.equal(result.metrics.standOnlyOperatingCashProfitMonthly, 2825000);
}

console.log("PASS: unit economics quantity-contract guard prevents unverified physical conversion.");


// Sourcing modes used by the business chain: affiliate transfers are priced
// in the receiving unit P&L but consolidated at the affiliate's production cost.
{
  const affiliate = structuredClone(scenario);
  affiliate.id = "affiliate-transfer-input";
  affiliate.inputs[0] = {
    id: "pellet", quantityPerOutput: 0.25, sourcingMode: "transfer_affiliate",
    affiliateBusinessId: "group-feed-mill", transferPricePerUnit: 1200,
    affiliateProductionCostPerUnit: 900, quantityEvidence: gameEvidence,
    transferPriceEvidence: gameEvidence, affiliateProductionCostEvidence: gameEvidence
  };
  const result = economics.calculate(affiliate);
  assert.equal(result.ok, true);
  assert.equal(result.inputBreakdown[0].sourcingMode, "transfer_affiliate");
  assert.equal(result.inputBreakdown[0].standCashCost, 300000);
  assert.equal(result.inputBreakdown[0].integratedChainCost, 225000,
    "consolidated chain uses actual affiliate production cost, not internal transfer revenue");
}

{
  const hybrid = structuredClone(scenario);
  hybrid.id = "hybrid-pellet-maggot-feed";
  hybrid.inputs[0] = {
    id: "feed", quantityPerOutput: 0.25, sourcingMode: "hybrid",
    sourcingMix: { externalShare: 0.4, internalShare: 0.4, affiliateShare: 0.2 },
    purchasePricePerUnit: 2000, ownProductionCostPerUnit: 900,
    marketOpportunityPricePerUnit: 1800, transferPricePerUnit: 1500,
    affiliateProductionCostPerUnit: 1000, affiliateBusinessId: "group-feed-mill",
    quantityEvidence: gameEvidence, purchasePriceEvidence: gameEvidence,
    ownProductionCostEvidence: gameEvidence, marketOpportunityPriceEvidence: gameEvidence,
    transferPriceEvidence: gameEvidence, affiliateProductionCostEvidence: gameEvidence
  };
  const result = economics.calculate(hybrid);
  assert.equal(result.ok, true);
  assert.equal(result.inputBreakdown[0].standCashCost, 275000);
  assert.equal(result.inputBreakdown[0].integratedChainCost, 340000);
  assert.equal(result.inputBreakdown[0].opportunityValue, 430000);
  const invalidMix = structuredClone(hybrid);
  invalidMix.inputs[0].sourcingMix.affiliateShare = 0.3;
  assert.equal(economics.validateScenario(invalidMix).ok, false, "hybrid sourcing shares must sum to one");
}

{
  const unknownAffiliate = structuredClone(scenario);
  unknownAffiliate.inputs[0] = {
    id: "internal-feed", quantityPerOutput: 1, sourcingMode: "transfer_affiliate",
    affiliateBusinessId: "feed-mill", transferPricePerUnit: 1000,
    affiliateProductionCostPerUnit: null, quantityEvidence: gameEvidence,
    transferPriceEvidence: gameEvidence, affiliateProductionCostEvidence: gameEvidence
  };
  const result = economics.calculate(unknownAffiliate);
  assert.equal(result.ok, false, "missing affiliate production cost blocks consolidated economics");
  assert.equal(result.metrics, null);
}

{
  const missingAffiliateIdentity = structuredClone(scenario);
  missingAffiliateIdentity.inputs[0] = {
    id: "hybrid-feed", quantityPerOutput: 1, sourcingMode: "hybrid",
    sourcingMix: { externalShare: 0.5, internalShare: 0, affiliateShare: 0.5 },
    purchasePricePerUnit: 1000, transferPricePerUnit: 1100,
    affiliateProductionCostPerUnit: 900, quantityEvidence: gameEvidence,
    purchasePriceEvidence: gameEvidence, transferPriceEvidence: gameEvidence,
    affiliateProductionCostEvidence: gameEvidence
  };
  assert.equal(economics.validateScenario(missingAffiliateIdentity).ok, false,
    "affiliate share requires an explicit source business identity");
}


// Multi-source evidence classes accepted by the economics engine. A source-backed
// owner record/manual calculation is not downgraded to an unsupported assumption;
// a game design parameter remains explicitly classified as an assumption.
{
  const locator = { kind: "owner_business_record", sourceLocator: "owner://business-record/001", period: "owner-confirmed" };
  assert.equal(economics.evidenceStatus(locator), "source-backed");
  assert.equal(economics.evidenceStatus({ kind: "owner_manual_calculation", sourceLocator: "owner://calculation/001", period: "2026" }), "source-backed");
  assert.equal(economics.evidenceStatus({ kind: "official_statistic", sourceUrl: "https://bps.go.id/table", period: "2025" }), "source-backed");
  assert.equal(economics.evidenceStatus({ kind: "technical_demonstration", sourceUrl: "https://youtube.com/watch?v=example", period: "published-2025" }), "source-backed");
  assert.equal(economics.evidenceStatus({ kind: "owner_design_parameter", sourceLocator: "D-012", period: "2026" }), "assumption");
  assert.equal(economics.evidenceStatus({ kind: "owner_business_record", sourceLocator: "owner://missing-period" }), "incomplete-provenance");
}


{
  const electricity = structuredClone(scenario);
  electricity.id = "electricity-tariff-b1-1300va";
  electricity.electricityMetersMonthly = [{
    id: "production-dryer-meter",
    tariffClass: "B1_1300VA",
    billingMode: "regular",
    monthlyKWh: 100,
    scope: "stand"
  }];
  const result = economics.calculate(electricity);
  assert.equal(result.ok, true);
  assert.equal(result.metrics.electricityCostMonthly, 96600);
  assert.equal(result.metrics.standElectricityCostMonthly, 96600);
  assert.equal(result.metrics.otherVariableCostMonthly, 1300000);
  assert.equal(result.metrics.integratedChainOperatingCashProfitMonthly, 2728400);
  assert.equal(result.electricityBreakdown[0].evidenceStatus, "source-backed");
  assert.equal(result.electricityBreakdown[0].runtimeEligible, false);
}

{
  const regular450 = economics.calculateElectricityBillPreview({
    tariffClass: "B1_450VA", billingMode: "regular", monthlyKWh: 40
  });
  assert.equal(regular450.fixedLoadChargeRp, 10575);
  assert.equal(regular450.energyChargeRp, 11820);
  assert.equal(regular450.amountBeforeLocalAdjustmentsRp, 22395);

  const b2Minimum = economics.calculateElectricityBillPreview({
    tariffClass: "B2_6600VA_200KVA", billingMode: "regular", monthlyKWh: 0, connectedPowerKva: 6.6
  });
  assert.equal(b2Minimum.minimumBillRp, 381400.8);
  assert.equal(b2Minimum.minimumBillApplied, true);
  assert.equal(b2Minimum.amountBeforeLocalAdjustmentsRp, 381400.8);
}

{
  assert.throws(() => economics.calculateElectricityBillPreview({
    tariffClass: "B3_ABOVE_200KVA", billingMode: "regular", monthlyKWh: 100, connectedPowerKva: 250
  }), /load-profile calculation/);
  const invalid = structuredClone(scenario);
  invalid.electricityMetersMonthly = [{
    id: "missing-connected-power", tariffClass: "B2_6600VA_200KVA",
    billingMode: "regular", monthlyKWh: 100, scope: "stand"
  }];
  const result = economics.calculate(invalid);
  assert.equal(result.ok, false);
  assert.equal(result.metrics, null);
  assert.ok(result.errors.some(error => error.includes("connectedPowerKva")));
}


{
  const benchmark = tariffDataset.utilityCostBenchmarks[0];
  assert.equal(benchmark.effectivePeriod, "2026-10-01/2026-12-31");
  assert.equal(benchmark.classes.find(item => item.tariffClass === "B1_1300VA").regular.rateRpPerKWh, 966);
  assert.equal(benchmark.classes.find(item => item.tariffClass === "B2_6600VA_200KVA").regular.rateRpPerKWh, 1444.70);
  assert.equal(benchmark.classes.find(item => item.tariffClass === "B3_ABOVE_200KVA").calculationStatus, "not_implemented_requires_load_profile_and_K");
  assert.equal(economics.businessElectricityTariffs.B1_1300VA.rate, 966);
  assert.equal(economics.businessElectricityTariffs.B2_6600VA_200KVA.rate, 1444.70);
}


{
  assert.equal(dryerListings.observations.length, 7);
  const changdong = dryerListings.observations.find(item => item.observationId === "DRYER-CHANGDONG-CDI-MRD06-INDONETWORK-2026-02");
  assert.equal(changdong.listedPriceIDR, 98000000);
  assert.equal(changdong.capacityKgPerBatch, null);
  assert.equal(changdong.powerKwhPerBatch, null);
  assert.equal(changdong.operationalEligibility, "research_only");
  const hinoka = dryerListings.observations.find(item => item.observationId === "DRYER-HINOKA-HJMM100MDR-INDOTRADING-2025-12");
  assert.equal(hinoka.vatStatus, "excluded");
  assert.equal(hinoka.dimensionsMm.length, 6000);
}


{
  assert.equal(wasteEquipmentListings.observations.length, 15);
  const kps = wasteEquipmentListings.observations.find(item => item.observationId === "KPS-1000L-BIODIGESTER-PACKAGE-KENCANA-2026");
  assert.equal(kps.listedPriceIDR, 21539950);
  assert.equal(kps.organicWasteCapacityKgPerDay, 25);
  assert.equal(kps.claimedBiogasOutputM3PerDay, null);
  assert.equal(kps.grinder.capacityClaimKgPerDay, 75);
  const bd3000 = wasteEquipmentListings.observations.find(item => item.observationId === "BD-3000L-KENCANA-2026");
  assert.equal(bd3000.listedPriceIDR, 11939950);
  assert.equal(bd3000.biogasOutputM3PerDaySellerClaim, 6);
  assert.equal(bd3000.installationIncluded, false);
  const shredder = wasteEquipmentListings.observations.find(item => item.observationId === "COMPOST-SHREDDER-TYPE150-ASTRO-2026");
  assert.equal(shredder.capacityKgPerHourSellerClaim, 800);
  assert.equal(shredder.stockAtListing, 0);
}
