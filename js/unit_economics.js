/* Unit economics for production and multi-stage businesses.
 * Currency values are integer IDR unless explicitly stated otherwise.
 * Unknown inputs are never silently treated as zero.
 *
 * Input sourcingMode:
 * - "buy": external purchase price is the chain's cost.
 * - "own": own production cost is counted in the integrated chain; market
 *   opportunity price is reported separately to show the value forgone by
 *   consuming an internally produced item instead of selling it externally.
 */
(function(root) {
  "use strict";

  const finiteNonNegative = value => typeof value === "number" && Number.isFinite(value) && value >= 0;
  const evidenceKinds = new Set(["official_observation", "official_statistic", "empirical_observation", "derived_from_source", "derived_indicator", "owner_business_record", "owner_manual_calculation", "technical_demonstration", "secondary_claim", "owner_design_parameter", "game_parameter", "experimental_assumption"]);

  function evidenceStatus(evidence) {
    if (!evidence || !evidence.kind || !evidenceKinds.has(evidence.kind)) return "unknown";
    const sourceLocator = typeof evidence.sourceUrl === "string" && evidence.sourceUrl.trim() ||
      typeof evidence.sourceLocator === "string" && evidence.sourceLocator.trim();
    const periodPresent = evidence.period != null && String(evidence.period).trim() !== "";
    const ownerConfirmed = evidence.ownerConfirmed === true && sourceLocator;
    const empiricalKinds = new Set(["official_observation", "official_statistic", "empirical_observation", "derived_from_source", "derived_indicator", "owner_business_record", "owner_manual_calculation", "technical_demonstration", "secondary_claim"]);
    if (empiricalKinds.has(evidence.kind) && sourceLocator && (periodPresent || ownerConfirmed)) return "source-backed";
    if (evidence.kind === "game_parameter" || evidence.kind === "owner_design_parameter" || evidence.kind === "experimental_assumption") return "assumption";
    return "incomplete-provenance";
  }

  const electricityTariffEvidence = Object.freeze({
    kind: "official_statistic",
    sourceId: "PLN-BUSINESS-ELECTRICITY-TARIFF-Q4-2026",
    sourceUrl: "https://jdih.esdm.go.id/dokumen/download?id=Permen+ESDM+Nomor+7+Tahun+2024.pdf",
    confirmationUrl: "https://www.pln.co.id/tarif-listrik-triwulan-iv-2026-tetap",
    period: "2026-Q4",
    geography: "Indonesia; PLN business tariff classes"
  });

  const businessElectricityTariffs = Object.freeze({
    B1_450VA: Object.freeze({ plnClass: "B-1/TR", connectedPowerKva: 0.45, regularFixedChargeRpPerKvaMonth: 23500, regularBlocks: Object.freeze([{ limit: 30, rate: 254 }, { limit: Infinity, rate: 420 }]), prepaidRate: 535 }),
    B1_900VA: Object.freeze({ plnClass: "B-1/TR", connectedPowerKva: 0.9, regularFixedChargeRpPerKvaMonth: 26500, regularBlocks: Object.freeze([{ limit: 108, rate: 420 }, { limit: Infinity, rate: 465 }]), prepaidRate: 630 }),
    B1_1300VA: Object.freeze({ plnClass: "B-1/TR", connectedPowerKva: 1.3, rate: 966, minimumBilling: true }),
    B1_2200_5500VA: Object.freeze({ plnClass: "B-1/TR", minConnectedPowerKva: 2.2, maxConnectedPowerKva: 5.5, rate: 1100, minimumBilling: true }),
    B2_6600VA_200KVA: Object.freeze({ plnClass: "B-2/TR", minConnectedPowerKva: 6.6, maxConnectedPowerKva: 200, rate: 1444.70, minimumBilling: true })
  });

  function calculateElectricityBillPreview(input) {
    if (!input || typeof input !== "object") throw new Error("electricity meter input is required.");
    if (!finiteNonNegative(input.monthlyKWh)) throw new Error("monthlyKWh must be a finite number >= 0.");
    if (!["regular", "prepaid"].includes(input.billingMode)) throw new Error("billingMode must be regular or prepaid.");
    const tariff = businessElectricityTariffs[input.tariffClass];
    if (!tariff) throw new Error("Unsupported tariffClass; B-3 WBP/LWBP needs a separate load-profile calculation.");
    let connectedPowerKva = tariff.connectedPowerKva;
    if (tariff.minConnectedPowerKva != null) {
      connectedPowerKva = input.connectedPowerKva;
      if (!Number.isFinite(connectedPowerKva) || connectedPowerKva < tariff.minConnectedPowerKva || connectedPowerKva > tariff.maxConnectedPowerKva) {
        throw new Error("connectedPowerKva is required and must fit the selected PLN tariff class.");
      }
    } else if (input.connectedPowerKva != null && Math.abs(input.connectedPowerKva - connectedPowerKva) > 1e-9) {
      throw new Error("connectedPowerKva conflicts with the selected fixed PLN tariff class.");
    }

    let energyChargeRp = 0;
    let fixedLoadChargeRp = 0;
    let minimumBillRp = 0;
    if (input.billingMode === "prepaid") {
      const rate = tariff.prepaidRate != null ? tariff.prepaidRate : tariff.rate;
      if (!Number.isFinite(rate)) throw new Error("Prepaid tariff is unavailable for this class.");
      energyChargeRp = input.monthlyKWh * rate;
    } else if (tariff.regularBlocks) {
      let remaining = input.monthlyKWh;
      let previousLimit = 0;
      for (const block of tariff.regularBlocks) {
        const blockQuantity = Math.max(0, Math.min(remaining, block.limit - previousLimit));
        energyChargeRp += blockQuantity * block.rate;
        remaining -= blockQuantity;
        previousLimit = block.limit;
        if (remaining <= 0) break;
      }
      fixedLoadChargeRp = tariff.regularFixedChargeRpPerKvaMonth * connectedPowerKva;
    } else {
      energyChargeRp = input.monthlyKWh * tariff.rate;
      if (tariff.minimumBilling) minimumBillRp = 40 * connectedPowerKva * tariff.rate;
    }
    const amountBeforeLocalAdjustmentsRp = fixedLoadChargeRp + Math.max(energyChargeRp, minimumBillRp);
    return Object.freeze({
      status: "source_backed_tariff_preview",
      tariffClass: input.tariffClass,
      plnClass: tariff.plnClass,
      billingMode: input.billingMode,
      tariffPeriod: "2026-Q4",
      connectedPowerKva,
      monthlyKWh: input.monthlyKWh,
      energyChargeRp,
      fixedLoadChargeRp,
      minimumBillRp,
      minimumBillApplied: minimumBillRp > energyChargeRp,
      amountBeforeLocalAdjustmentsRp,
      currency: "IDR",
      evidence: electricityTariffEvidence,
      exclusions: Object.freeze(["PPJ/local taxes", "administration and payment fees", "connection charges", "reactive-energy excess where applicable", "other invoice-specific adjustments"]),
      runtimeEligible: false,
      hppAutoApplied: false
    });
  }

  function allocatePublishedCostStructure(totalProductionCost, profile) {
    if (!finiteNonNegative(totalProductionCost) || totalProductionCost <= 0) {
      throw new Error("totalProductionCost must be a finite number greater than zero.");
    }
    if (!profile || typeof profile !== "object" || !profile.costSharesPct ||
        typeof profile.sourceId !== "string" || !profile.sourceId.trim()) {
      throw new Error("A source-backed cost structure profile is required.");
    }
    const shares = profile.costSharesPct;
    const lines = [];
    let shareTotal = 0;
    let allocatedTotal = 0;
    for (const [component, share] of Object.entries(shares)) {
      if (share === null) {
        lines.push({ component, sharePct: null, allocatedAmount: null, status: "not_reported_or_not_applicable" });
        continue;
      }
      if (typeof share !== "number" || !Number.isFinite(share) || share < 0) {
        throw new Error("Invalid cost share for " + component);
      }
      shareTotal += share;
      const allocatedAmount = totalProductionCost * share / 100;
      allocatedTotal += allocatedAmount;
      lines.push({ component, sharePct: share, allocatedAmount, status: "derived_from_published_cost_share" });
    }
    const reportedTotal = Number.isFinite(profile.reportedTotalPercent) ? profile.reportedTotalPercent : 100;
    const shareDifference = shareTotal - reportedTotal;
    const reconciled = Math.abs(shareDifference) < 1e-9;
    return Object.freeze({
      ok: true,
      status: reconciled ? "derived_cost_allocation_preview" : "source_share_sum_mismatch_review_required",
      evidenceClass: "derived_from_source",
      sourceId: profile.sourceId,
      sourceLocator: profile.sourceLocator || null,
      totalProductionCost,
      reportedTotalPercent: reportedTotal,
      observedShareTotalPercent: shareTotal,
      shareDifferencePercent: shareDifference,
      allocatedTotal,
      residualAmount: totalProductionCost - allocatedTotal,
      lines: Object.freeze(lines.map(line => Object.freeze(line))),
      runtimeEligible: false,
      empiricalSourceValuesMutated: false,
      normalizationApplied: false
    });
  }

  function previewPublishedCostPerDenominatorHead(profile) {
    if(!profile||typeof profile!=="object"||typeof profile.sourceId!=="string"||!profile.sourceId.trim()||
       !Number.isFinite(profile.denominatorHeads)||profile.denominatorHeads<=0||
       !profile.values||typeof profile.values!=="object") {
      throw new Error("A source-backed denominator-head cost profile is required.");
    }
    const moneyScale=profile.sourceMoneyUnit==="thousand IDR"?1000:profile.sourceMoneyUnit==="IDR"?1:null;
    if(moneyScale===null)throw new Error("Unsupported source money unit for per-head preview.");
    const perHead={};
    for(const [key,value] of Object.entries(profile.values)){
      if(value===null){perHead[key]=null;continue;}
      if(typeof value!=="number"||!Number.isFinite(value)||value<0)throw new Error("Invalid source monetary value for "+key);
      perHead[key]=Number(((value*moneyScale)/profile.denominatorHeads).toFixed(6));
    }
    const production=profile.values.productionValue;
    const cost=profile.values.productionCost;
    const income=profile.values.publishedIncome;
    const arithmeticDifference=Number.isFinite(production)&&Number.isFinite(cost)&&Number.isFinite(income)
      ?Number((income-(production-cost)).toFixed(6)):null;
    return Object.freeze({
      status:"derived_cost_per_reported_denominator_head_preview",
      evidenceClass:"derived_from_source",
      sourceId:profile.sourceId,
      sourceLocator:profile.sourceLocator||null,
      referencePeriod:profile.referencePeriod||null,
      denominator:profile.denominator||null,
      denominatorHeads:profile.denominatorHeads,
      sourceMoneyUnit:profile.sourceMoneyUnit,
      currency:"IDR",
      sourceValues:Object.freeze(Object.assign({},profile.values)),
      perDenominatorHeadRp:Object.freeze(perHead),
      sourceIncomeArithmeticDifference:arithmeticDifference,
      arithmeticStatus:arithmeticDifference===null?"not_reconcilable_from_source_fields":
        Math.abs(arithmeticDifference)<=0.01?"reconciles_within_source_rounding":"source_reported_income_mismatch_review_required",
      runtimeEligible:false,
      runtimeCostApplied:false,
      hppEligible:false,
      perCycleCostEligible:false,
      physicalOutputDenominatorAvailable:false,
      note:"Derived nominal amount per reported denominator head for the source reference period. This is not per production cycle, per kg, or an approved game/HPP parameter."
    });
  }

  function previewPublishedCostShareIndex(profile) {
    if (!profile || typeof profile !== "object" || !profile.costSharesPct ||
        typeof profile.sourceId !== "string" || !profile.sourceId.trim()) {
      throw new Error("A source-backed cost structure profile is required.");
    }
    const lines = [];
    let observedShareTotalPercent = 0;
    for (const [component, share] of Object.entries(profile.costSharesPct)) {
      if (share === null) {
        lines.push(Object.freeze({ component, sharePct: null, allocationIndexPoints: null, status: "not_reported_or_not_applicable" }));
        continue;
      }
      if (typeof share !== "number" || !Number.isFinite(share) || share < 0) {
        throw new Error("Invalid cost share for " + component);
      }
      observedShareTotalPercent += share;
      lines.push(Object.freeze({
        component, sharePct: share, allocationIndexPoints: share,
        status: "derived_from_published_cost_share"
      }));
    }
    const reportedTotalPercent = Number.isFinite(profile.reportedTotalPercent) ? profile.reportedTotalPercent : 100;
    const shareDifferencePercent = observedShareTotalPercent - reportedTotalPercent;
    const reconciled = Math.abs(shareDifferencePercent) < 1e-9;
    return Object.freeze({
      ok: true,
      status: reconciled ? "derived_cost_share_index_preview" : "source_share_sum_mismatch_review_required",
      evidenceClass: "derived_from_source",
      sourceId: profile.sourceId,
      sourceLocator: profile.sourceLocator || null,
      indexBasisPoints: 100,
      indexUnit: "cost_share_index_points_per_100_reported_points",
      currency: null,
      nominalCost: null,
      reportedTotalPercent,
      observedShareTotalPercent,
      shareDifferencePercent,
      allocatedIndexPoints: observedShareTotalPercent,
      residualIndexPoints: 100 - observedShareTotalPercent,
      lines: Object.freeze(lines),
      runtimeEligible: false,
      empiricalSourceValuesMutated: false,
      normalizationApplied: false
    });
  }

  function combineEvidenceStatuses(statuses) {
    if (!statuses.length || statuses.some(status => status === "unknown" || status === "incomplete-provenance")) return "incomplete-provenance";
    if (statuses.every(status => status === "source-backed")) return "source-backed";
    return "assumption-containing";
  }

  function normalizeSourcingMode(mode) {
    return ({ buy: "buy_external", own: "make_internal" })[mode] || mode;
  }

  function inputEvidenceStatuses(input) {
    const mode = normalizeSourcingMode(input.sourcingMode);
    const statuses = [evidenceStatus(input.quantityEvidence)];
    if (mode === "buy_external") statuses.push(evidenceStatus(input.purchasePriceEvidence));
    if (mode === "make_internal") statuses.push(evidenceStatus(input.ownProductionCostEvidence), evidenceStatus(input.marketOpportunityPriceEvidence));
    if (mode === "transfer_affiliate") statuses.push(evidenceStatus(input.transferPriceEvidence), evidenceStatus(input.affiliateProductionCostEvidence));
    if (mode === "hybrid") {
      const mix = input.sourcingMix || {};
      if (mix.externalShare > 0) statuses.push(evidenceStatus(input.purchasePriceEvidence));
      if (mix.internalShare > 0) statuses.push(evidenceStatus(input.ownProductionCostEvidence), evidenceStatus(input.marketOpportunityPriceEvidence));
      if (mix.affiliateShare > 0) statuses.push(evidenceStatus(input.transferPriceEvidence), evidenceStatus(input.affiliateProductionCostEvidence));
    }
    return statuses;
  }

  function sourcingCostComponents(input) {
    const mode = normalizeSourcingMode(input.sourcingMode);
    if (mode === "buy_external") return { mode, standUnitCost: input.purchasePricePerUnit, integratedUnitCost: input.purchasePricePerUnit, opportunityUnitCost: input.purchasePricePerUnit };
    if (mode === "make_internal") return { mode, standUnitCost: 0, integratedUnitCost: input.ownProductionCostPerUnit, opportunityUnitCost: input.marketOpportunityPricePerUnit };
    if (mode === "transfer_affiliate") return { mode, standUnitCost: input.transferPricePerUnit, integratedUnitCost: input.affiliateProductionCostPerUnit, opportunityUnitCost: input.affiliateProductionCostPerUnit };
    const mix = input.sourcingMix || {};
    const external = mix.externalShare || 0, internal = mix.internalShare || 0, affiliate = mix.affiliateShare || 0;
    return {
      mode,
      standUnitCost: external * input.purchasePricePerUnit + affiliate * input.transferPricePerUnit,
      integratedUnitCost: external * input.purchasePricePerUnit + internal * input.ownProductionCostPerUnit + affiliate * input.affiliateProductionCostPerUnit,
      opportunityUnitCost: external * input.purchasePricePerUnit + internal * input.marketOpportunityPricePerUnit + affiliate * input.affiliateProductionCostPerUnit
    };
  }

  function quantityContractForInput(input) {
    const quantityUnit = input && input.quantityUnit != null
      ? String(input.quantityUnit)
      : "unconverted_simulation_market_units";
    const calibration = input && input.quantityCalibrationStatus
      ? String(input.quantityCalibrationStatus)
      : "legacy_index_to_physical_unit_conversion_pending";
    const scale = input && input.quantityScaleStatus
      ? String(input.quantityScaleStatus)
      : "unconverted_legacy_simulation_index";
    const physicalEnabled = input && input.physicalConversionEnabled === true;
    const status = physicalEnabled
      ? "verified_physical_conversion"
      : "legacy_quantity_contract";
    return Object.freeze({
      quantityBasis: input && input.quantityBasis
        ? String(input.quantityBasis)
        : "legacy_simulation_market_quantity",
      quantityUnit,
      quantityCalibrationStatus: calibration,
      quantityScaleStatus: scale,
      physicalConversionEnabled: physicalEnabled,
      status
    });
  }

  function quantityContractError(contract) {
    if (contract.physicalConversionEnabled) return null;
    if (contract.quantityUnit !== "unconverted_simulation_market_units") {
      return "physical quantity execution requires a verified conversion factor";
    }
    if (contract.quantityCalibrationStatus !== "legacy_index_to_physical_unit_conversion_pending" ||
        contract.quantityScaleStatus !== "unconverted_legacy_simulation_index") {
      return "quantity contract is incomplete or inconsistent";
    }
    return null;
  }

  function validateScenario(scenario) {
    const errors = [];
    if (!scenario || typeof scenario !== "object") return { ok: false, errors: ["scenario harus berupa objek"] };
    if (typeof scenario.id !== "string" || !scenario.id.trim()) errors.push("id wajib diisi");
    if (typeof scenario.name !== "string" || !scenario.name.trim()) errors.push("name wajib diisi");
    if (!finiteNonNegative(scenario.sellPricePerUnit)) errors.push("sellPricePerUnit wajib berupa angka >= 0");
    if (!finiteNonNegative(scenario.plannedSalesUnitsPerMonth)) errors.push("plannedSalesUnitsPerMonth wajib berupa angka >= 0");
    if (!finiteNonNegative(scenario.wasteRate) || scenario.wasteRate >= 1) errors.push("wasteRate wajib berada pada rentang 0 sampai kurang dari 1");
    if (!Array.isArray(scenario.inputs)) errors.push("inputs wajib berupa array; gunakan [] bila tidak ada input");
    if (!Array.isArray(scenario.variableCosts)) errors.push("variableCosts wajib berupa array; gunakan [] bila tidak ada biaya variabel lain");
    if (!Array.isArray(scenario.fixedCostsMonthly)) errors.push("fixedCostsMonthly wajib berupa array; gunakan [] bila tidak ada biaya tetap");
    if (!Array.isArray(scenario.capex)) errors.push("capex wajib berupa array; gunakan [] bila tidak ada aset awal");
    if (Array.isArray(scenario.inputs)) scenario.inputs.forEach((input, i) => {
      if (!input || typeof input.id !== "string" || !input.id.trim()) errors.push("inputs[" + i + "].id wajib diisi");
      if (!finiteNonNegative(input.quantityPerOutput)) errors.push("inputs[" + i + "].quantityPerOutput wajib >= 0");
      const mode = normalizeSourcingMode(input.sourcingMode);
      if (!["buy_external", "make_internal", "transfer_affiliate", "hybrid"].includes(mode)) errors.push("inputs[" + i + "].sourcingMode tidak dikenal");
      if (mode === "buy_external" && !finiteNonNegative(input.purchasePricePerUnit)) errors.push("inputs[" + i + "].purchasePricePerUnit belum diketahui");
      if (mode === "make_internal" && !finiteNonNegative(input.ownProductionCostPerUnit)) errors.push("inputs[" + i + "].ownProductionCostPerUnit belum diketahui");
      if (mode === "make_internal" && !finiteNonNegative(input.marketOpportunityPricePerUnit)) errors.push("inputs[" + i + "].marketOpportunityPricePerUnit belum diketahui");
      if (mode === "transfer_affiliate") {
        if (typeof input.affiliateBusinessId !== "string" || !input.affiliateBusinessId.trim()) errors.push("inputs[" + i + "].affiliateBusinessId wajib diisi");
        if (!finiteNonNegative(input.transferPricePerUnit)) errors.push("inputs[" + i + "].transferPricePerUnit belum diketahui");
        if (!finiteNonNegative(input.affiliateProductionCostPerUnit)) errors.push("inputs[" + i + "].affiliateProductionCostPerUnit wajib untuk konsolidasi");
      }
      if (mode === "hybrid") {
        const mix = input.sourcingMix;
        if (!mix || !["externalShare", "internalShare", "affiliateShare"].every(key => finiteNonNegative(mix[key]))) {
          errors.push("inputs[" + i + "].sourcingMix wajib memuat externalShare, internalShare, affiliateShare");
        } else {
          if (Math.abs(mix.externalShare + mix.internalShare + mix.affiliateShare - 1) > 1e-9) errors.push("inputs[" + i + "].sourcingMix harus berjumlah 1");
          if (mix.externalShare > 0 && !finiteNonNegative(input.purchasePricePerUnit)) errors.push("inputs[" + i + "].purchasePricePerUnit belum diketahui");
          if (mix.internalShare > 0 && (!finiteNonNegative(input.ownProductionCostPerUnit) || !finiteNonNegative(input.marketOpportunityPricePerUnit))) errors.push("inputs[" + i + "] biaya produksi internal dan harga peluang belum diketahui");
          if (mix.affiliateShare > 0 && (typeof input.affiliateBusinessId !== "string" || !input.affiliateBusinessId.trim())) errors.push("inputs[" + i + "].affiliateBusinessId wajib diisi untuk sourcing afiliasi");
          if (mix.affiliateShare > 0 && (!finiteNonNegative(input.transferPricePerUnit) || !finiteNonNegative(input.affiliateProductionCostPerUnit))) errors.push("inputs[" + i + "] harga transfer dan biaya produksi afiliasi wajib diketahui");
        }
      }
      const quantityContract = quantityContractForInput(input);
      const quantityContractErrorMessage = quantityContractError(quantityContract);
      if (quantityContractErrorMessage) errors.push("inputs[" + i + "] " + quantityContractErrorMessage);
      if (input.sourcingMode === "own" && !finiteNonNegative(input.marketOpportunityPricePerUnit)) errors.push("inputs[" + i + "].marketOpportunityPricePerUnit belum diketahui");
    });
    if (Array.isArray(scenario.variableCosts)) scenario.variableCosts.forEach((cost, i) => {
      if (!cost || typeof cost.id !== "string" || !cost.id.trim()) errors.push("variableCosts[" + i + "].id wajib diisi");
      if (!finiteNonNegative(cost.costPerProducedUnit)) errors.push("variableCosts[" + i + "].costPerProducedUnit belum diketahui");
    });
    if (Array.isArray(scenario.fixedCostsMonthly)) scenario.fixedCostsMonthly.forEach((cost, i) => {
      if (!cost || typeof cost.id !== "string" || !cost.id.trim()) errors.push("fixedCostsMonthly[" + i + "].id wajib diisi");
      if (!finiteNonNegative(cost.amountPerMonth)) errors.push("fixedCostsMonthly[" + i + "].amountPerMonth belum diketahui");
      if (cost.scope && !["stand", "upstream", "chain"].includes(cost.scope)) errors.push("fixedCostsMonthly[" + i + "].scope tidak dikenal");
    });
    if (Array.isArray(scenario.capex)) scenario.capex.forEach((asset, i) => {
      if (!asset || typeof asset.id !== "string" || !asset.id.trim()) errors.push("capex[" + i + "].id wajib diisi");
      if (!finiteNonNegative(asset.amount)) errors.push("capex[" + i + "].amount belum diketahui");
      if (!Number.isInteger(asset.usefulLifeMonths) || asset.usefulLifeMonths <= 0) errors.push("capex[" + i + "].usefulLifeMonths wajib integer > 0");
      if (asset.scope && !["stand", "upstream", "chain"].includes(asset.scope)) errors.push("capex[" + i + "].scope tidak dikenal");
    });
    if (scenario.electricityMetersMonthly != null && !Array.isArray(scenario.electricityMetersMonthly)) errors.push("electricityMetersMonthly wajib berupa array bila diisi");
    if (Array.isArray(scenario.electricityMetersMonthly)) scenario.electricityMetersMonthly.forEach((meter, i) => {
      if (!meter || typeof meter.id !== "string" || !meter.id.trim()) errors.push("electricityMetersMonthly[" + i + "].id wajib diisi");
      if (!["stand", "upstream", "chain"].includes(meter.scope)) errors.push("electricityMetersMonthly[" + i + "].scope wajib stand, upstream, atau chain");
      try { calculateElectricityBillPreview(meter); } catch (error) { errors.push("electricityMetersMonthly[" + i + "] " + error.message); }
    });
    if (scenario.logisticsCosts != null && !Array.isArray(scenario.logisticsCosts)) errors.push("logisticsCosts wajib berupa array bila diisi");
    if (Array.isArray(scenario.logisticsCosts)) scenario.logisticsCosts.forEach((cost, i) => {
      if (!cost || typeof cost.id !== "string" || !cost.id.trim()) errors.push("logisticsCosts[" + i + "].id wajib diisi");
      if (!finiteNonNegative(cost.costPerSaleableUnit)) errors.push("logisticsCosts[" + i + "].costPerSaleableUnit belum diketahui");
      if (!finiteNonNegative(cost.allocatedSaleableUnitsMonthly)) errors.push("logisticsCosts[" + i + "].allocatedSaleableUnitsMonthly belum diketahui");
      if (typeof cost.allocationUnit !== "string" || !cost.allocationUnit.trim()) errors.push("logisticsCosts[" + i + "].allocationUnit wajib diisi");
      if (!scenario.salesUnit || cost.allocationUnit !== scenario.salesUnit) errors.push("logisticsCosts[" + i + "] allocationUnit harus sama dengan salesUnit");
      if (!["stand", "upstream", "chain"].includes(cost.scope)) errors.push("logisticsCosts[" + i + "].scope wajib stand, upstream, atau chain");
      if (finiteNonNegative(cost.allocatedSaleableUnitsMonthly) && cost.allocatedSaleableUnitsMonthly > scenario.plannedSalesUnitsPerMonth) {
        errors.push("logisticsCosts[" + i + "] allocatedSaleableUnitsMonthly melebihi plannedSalesUnitsPerMonth");
      }
    });
    return { ok: errors.length === 0, errors };
  }

  function calculate(scenario) {
    const validation = validateScenario(scenario);
    if (!validation.ok) {
      return { ok: false, complete: false, errors: validation.errors, metrics: null };
    }

    const saleableUnits = scenario.plannedSalesUnitsPerMonth;
    const productionUnits = saleableUnits / (1 - scenario.wasteRate);
    const revenue = saleableUnits * scenario.sellPricePerUnit;
    let standInputCost = 0;
    let integratedInputCost = 0;
    let opportunityInputCost = 0;
    const inputBreakdown = [];

    for (const input of scenario.inputs) {
      const qty = input.quantityPerOutput * productionUnits;
      const components = sourcingCostComponents(input);
      const { standUnitCost, integratedUnitCost, opportunityUnitCost } = components;
      standInputCost += qty * standUnitCost;
      integratedInputCost += qty * integratedUnitCost;
      opportunityInputCost += qty * opportunityUnitCost;
      inputBreakdown.push({
        id: input.id, sourcingMode: components.mode, legacySourcingMode: input.sourcingMode, totalQuantity: qty,
        quantityContract: quantityContractForInput(input),
        standCashCost: qty * standUnitCost,
        integratedChainCost: qty * integratedUnitCost,
        opportunityValue: qty * opportunityUnitCost,
        evidenceStatus: combineEvidenceStatuses(inputEvidenceStatuses(input))
      });
    }

    const logisticsCosts = Array.isArray(scenario.logisticsCosts) ? scenario.logisticsCosts : [];
    const logisticsBreakdown = logisticsCosts.map(item => ({
      id: item.id,
      costPerSaleableUnit: item.costPerSaleableUnit,
      allocatedSaleableUnitsMonthly: item.allocatedSaleableUnitsMonthly,
      allocationUnit: item.allocationUnit,
      scope: item.scope,
      monthlyCost: item.costPerSaleableUnit * item.allocatedSaleableUnitsMonthly,
      evidenceStatus: evidenceStatus(item.evidence)
    }));
    const logisticsCost = logisticsBreakdown.reduce((sum, item) => sum + item.monthlyCost, 0);
    const standLogisticsCost = logisticsBreakdown.reduce((sum, item) => sum + (item.scope === "upstream" ? 0 : item.monthlyCost), 0);
    const variableCostPerProducedUnit = scenario.variableCosts.reduce((sum, item) => sum + item.costPerProducedUnit, 0);
    const otherVariableCost = variableCostPerProducedUnit * productionUnits;
    const electricityMeters = Array.isArray(scenario.electricityMetersMonthly) ? scenario.electricityMetersMonthly : [];
    const electricityBreakdown = electricityMeters.map(meter => {
      const bill = calculateElectricityBillPreview(meter);
      return Object.freeze({ id: meter.id, scope: meter.scope, ...bill, evidenceStatus: evidenceStatus(bill.evidence) });
    });
    const electricityCost = electricityBreakdown.reduce((sum, item) => sum + item.amountBeforeLocalAdjustmentsRp, 0);
    const standElectricityCost = electricityBreakdown.reduce((sum, item) => sum + (item.scope === "upstream" ? 0 : item.amountBeforeLocalAdjustmentsRp), 0);
    const variableCost = otherVariableCost + electricityCost;
    const standVariableCost = otherVariableCost + standElectricityCost;
    const fixedCost = scenario.fixedCostsMonthly.reduce((sum, item) => sum + item.amountPerMonth, 0);
    const standFixedCost = scenario.fixedCostsMonthly.reduce((sum, item) => sum + (item.scope === "upstream" ? 0 : item.amountPerMonth), 0);
    const depreciation = scenario.capex.reduce((sum, asset) => sum + asset.amount / asset.usefulLifeMonths, 0);
    const standDepreciation = scenario.capex.reduce((sum, asset) => sum + (asset.scope === "upstream" ? 0 : asset.amount / asset.usefulLifeMonths), 0);
    const standCashCosts = standInputCost + standVariableCost + standLogisticsCost + standFixedCost;
    const integratedCashCosts = integratedInputCost + variableCost + logisticsCost + fixedCost;
    const opportunityCosts = opportunityInputCost + variableCost + logisticsCost + fixedCost + depreciation;
    const accountingCosts = integratedInputCost + variableCost + logisticsCost + fixedCost + depreciation;
    const capexCashOutflow = scenario.capex.reduce((sum, asset) => sum + asset.amount, 0);
    const evidence = [evidenceStatus(scenario.sellPriceEvidence), evidenceStatus(scenario.salesVolumeEvidence), evidenceStatus(scenario.wasteEvidence)];
    for (const input of scenario.inputs) evidence.push(...inputEvidenceStatuses(input));
    for (const cost of scenario.variableCosts) evidence.push(evidenceStatus(cost.evidence));
    for (const cost of scenario.fixedCostsMonthly) evidence.push(evidenceStatus(cost.evidence));
    for (const asset of scenario.capex) evidence.push(evidenceStatus(asset.evidence));
    for (const cost of logisticsCosts) evidence.push(evidenceStatus(cost.evidence));
    for (const meter of electricityBreakdown) evidence.push(meter.evidenceStatus);
    const evidenceComplete = evidence.length > 0 && evidence.every(status => status === "source-backed");
    const evidenceUnknown = evidence.length === 0 || evidence.some(status => status === "unknown" || status === "incomplete-provenance");

    return {
      ok: true,
      complete: true,
      evidenceStatus: evidenceComplete ? "source-backed" : evidenceUnknown ? "incomplete-provenance" : "assumption-containing",
      metrics: {
        revenueMonthly: revenue,
        saleableUnitsMonthly: saleableUnits,
        productionUnitsNeededMonthly: productionUnits,
        wasteUnitsMonthly: productionUnits - saleableUnits,
        standOnlyCashInputCostMonthly: standInputCost,
        integratedInputCostMonthly: integratedInputCost,
        opportunityCostOfInputsMonthly: opportunityInputCost,
        otherVariableCostMonthly: otherVariableCost,
        electricityCostMonthly: electricityCost,
        standElectricityCostMonthly: standElectricityCost,
        logisticsCostMonthly: logisticsCost,
        standLogisticsCostMonthly: standLogisticsCost,
        integratedLogisticsCostMonthly: logisticsCost,
        fixedCostMonthly: fixedCost,
        standFixedCostMonthly: standFixedCost,
        depreciationMonthly: depreciation,
        standDepreciationMonthly: standDepreciation,
        capexInitialCashOutflow: capexCashOutflow,
        standCapexInitialCashOutflow: scenario.capex.reduce((sum, asset) => sum + (asset.scope === "upstream" ? 0 : asset.amount), 0),
        standOnlyOperatingCashProfitMonthly: revenue - standCashCosts,
        integratedChainOperatingCashProfitMonthly: revenue - integratedCashCosts,
        integratedChainAccountingProfitMonthly: revenue - accountingCosts,
        opportunityAdjustedProfitMonthly: revenue - opportunityCosts,
        hppPerSaleableUnit: (integratedInputCost + variableCost + logisticsCost + fixedCost + depreciation) / (saleableUnits || 1),
        grossMarginPercent: revenue === 0 ? null : ((revenue - integratedInputCost - variableCost - logisticsCost) / revenue) * 100,
        contributionPerSaleableUnit: saleableUnits === 0 ? null : (revenue - integratedInputCost - variableCost - logisticsCost) / saleableUnits,
        breakEvenSaleableUnitsMonthly: (() => {
          const contribution = scenario.sellPricePerUnit - ((integratedInputCost + variableCost + logisticsCost) / (saleableUnits || 1));
          return contribution <= 0 ? null : Math.ceil((fixedCost + depreciation) / contribution);
        })()
      },
      inputBreakdown,
      logisticsBreakdown,
      electricityBreakdown,
      assumptions: {
        currency: scenario.currency || "IDR",
        wasteRate: scenario.wasteRate,
        evidenceKinds: Array.from(evidenceKinds),
        note: "Model tidak membuktikan harga/biaya sebagai data riil. Status provenance berasal dari evidence setiap input. Biaya logistik dihitung terpisah dari variableCosts dan dijumlahkan sekali ke HPP; jangan masukkan biaya perjalanan yang sama ke kedua bagian."
      }
    };
  }

  root.AgroUnitEconomics = Object.freeze({ validateScenario, calculate, evidenceStatus, combineEvidenceStatuses, normalizeSourcingMode, sourcingCostComponents, calculateElectricityBillPreview, businessElectricityTariffs, allocatePublishedCostStructure, previewPublishedCostShareIndex, previewPublishedCostPerDenominatorHead });
  if (typeof module !== "undefined" && module.exports) module.exports = root.AgroUnitEconomics;
})(typeof window !== "undefined" ? window : globalThis);
