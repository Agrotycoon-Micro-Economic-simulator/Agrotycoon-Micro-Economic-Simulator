/* Empirical market-band calibration. Keeps observed price bounds separate from game balance parameters. */
(function(root) {
  "use strict";
  const valid = n => typeof n === "number" && Number.isFinite(n) && n > 0;
  const normalize = value => String(value == null ? "" : value).trim().toLowerCase();

  function calibrate(observations, contract) {
    const c = contract || {};
    const required = ["commodityId", "unit", "marketStage", "geography", "period"];
    const missing = required.filter(k => !normalize(c[k]));
    if (missing.length) return { ok: false, status: "incomplete_contract", missing };
    if (!Array.isArray(observations)) return { ok: false, status: "invalid_observations", reason: "observations_must_be_array" };
    const eligible = observations.filter(row =>
      row && normalize(row.commodityId) === normalize(c.commodityId) &&
      normalize(row.unit) === normalize(c.unit) &&
      normalize(row.marketStage) === normalize(c.marketStage) &&
      normalize(row.geography) === normalize(c.geography) &&
      normalize(row.period) === normalize(c.period) &&
      row.qualityStatus === "verified" && valid(row.value)
    );
    if (!eligible.length) return { ok: false, status: "no_comparable_verified_observations", count: 0 };
    const values = eligible.map(row => row.value);
    return {
      ok: true,
      status: "empirical_observed_range",
      commodityId: c.commodityId,
      unit: c.unit,
      marketStage: c.marketStage,
      geography: c.geography,
      period: c.period,
      floor: Math.min(...values),
      ceiling: Math.max(...values),
      observationCount: values.length,
      sourceIds: Array.from(new Set(eligible.map(row => String(row.sourceId || "")).filter(Boolean))),
      method: "min_max_of_verified_observations_with_identical_unit_stage_geography_period",
      notARealTimeQuote: true
    };
  }

  function empiricalReference(empirical) {
    if (!empirical || empirical.ok !== true || empirical.status !== "empirical_observed_range") {
      throw new Error("A verified empirical range is required before creating a calibrated game band.");
    }
    return Object.freeze({
      floor: empirical.floor,
      ceiling: empirical.ceiling,
      status: "empirical_observed_range_reference_only",
      empiricalContract: Object.freeze({
        commodityId: empirical.commodityId, unit: empirical.unit,
        marketStage: empirical.marketStage, geography: empirical.geography,
        period: empirical.period, observationCount: empirical.observationCount,
        sourceIds: empirical.sourceIds
      })
    });
  }

  const api = Object.freeze({ calibrate, empiricalReference });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AgroMarketPriceCalibration = api;
})(typeof window !== "undefined" ? window : globalThis);
