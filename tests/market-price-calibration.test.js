const test = require("node:test");
const assert = require("node:assert/strict");
const { calibrate, empiricalReference } = require("../js/market_price_calibration.js");

const observations = [
  { commodityId: "cabai_merah", value: 24000, unit: "Rp/kg", marketStage: "producer", geography: "Indonesia", period: "2024", qualityStatus: "verified", sourceId: "BPS-SEP-2024" },
  { commodityId: "cabai_merah", value: 27810, unit: "Rp/kg", marketStage: "producer", geography: "Indonesia", period: "2024", qualityStatus: "verified", sourceId: "BPS-SEP-2024" },
  { commodityId: "cabai_merah", value: 35000, unit: "Rp/kg", marketStage: "consumer", geography: "Indonesia", period: "2024", qualityStatus: "verified", sourceId: "OTHER" },
  { commodityId: "cabai_merah", value: 99999, unit: "Rp/karung", marketStage: "producer", geography: "Indonesia", period: "2024", qualityStatus: "verified", sourceId: "BAD-UNIT" },
  { commodityId: "cabai_merah", value: 1000, unit: "Rp/kg", marketStage: "producer", geography: "Indonesia", period: "2024", qualityStatus: "unverified", sourceId: "UNVERIFIED" }
];
const contract = { commodityId: "cabai_merah", unit: "Rp/kg", marketStage: "producer", geography: "Indonesia", period: "2024" };

test("calibrates only comparable verified observations", () => {
  const result = calibrate(observations, contract);
  assert.equal(result.ok, true);
  assert.equal(result.floor, 24000);
  assert.equal(result.ceiling, 27810);
  assert.equal(result.observationCount, 2);
  assert.deepEqual(result.sourceIds, ["BPS-SEP-2024"]);
});

test("does not mix producer, consumer, unit, geography or period series", () => {
  const result = calibrate(observations, { ...contract, marketStage: "consumer" });
  assert.equal(result.ok, true);
  assert.equal(result.floor, 35000);
  const noMatch = calibrate(observations, { ...contract, period: "2025" });
  assert.equal(noMatch.ok, false);
  assert.equal(noMatch.status, "no_comparable_verified_observations");
});

test("requires complete empirical contract and valid observations", () => {
  assert.equal(calibrate(observations, { commodityId: "cabai_merah" }).status, "incomplete_contract");
  assert.equal(calibrate(null, contract).status, "invalid_observations");
});

test("empirical reference remains empirical and is not translated into game price", () => {
  const empirical = calibrate(observations, contract);
  const reference = empiricalReference(empirical);
  assert.equal(reference.floor, 24000);
  assert.equal(reference.ceiling, 27810);
  assert.equal(reference.status, "empirical_observed_range_reference_only");
  assert.equal("gameFloor" in reference, false);
});

test("refuses to create an empirical reference from missing evidence", () => {
  assert.throws(() => empiricalReference({ ok: false }), /verified empirical range/);
  assert.throws(() => empiricalReference(calibrate([], contract)), /verified empirical range/);
});
