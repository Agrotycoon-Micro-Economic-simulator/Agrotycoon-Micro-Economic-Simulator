// Run with: node --test tests/kementan-pusdatin-livestock-price-2025.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "real_economic_data.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window, Number, String, Object, Array, Math });
const data = window.REAL_ECONOMIC_DATA;
const crosswalk = require("../js/commodity_evidence_crosswalk.js");

test("Kementan Pusdatin 2025 national livestock price series preserve source and units", () => {
  const dataset = data.kementanPusdatinLivestockProducerPrices2025;
  assert.equal(dataset.source.publisher, "Pusdatin Kementerian Pertanian");
  assert.equal(dataset.source.table, "Tabel 49");
  assert.equal(dataset.source.geography, "Indonesia_national");
  assert.equal(dataset.records.length, 5);
  assert.equal(Array.from(dataset.periods).join(","), Array.from({ length: 12 }, (_, i) => "2025-" + String(i + 1).padStart(2, "0")).join(","));
  const expected = {
    sapi: ["Rp/Kg/BT", 50955, 51070, 55814],
    ayam_broiler: ["Rp/Kg/BT", 22487, 23639, 25274],
    ayam_buras: ["Rp/Kg/BT", 52808, 61713, 54811],
    telur_ayam_ras: ["Rp/Kg", 26064, 26193, 27088],
    telur_ayam_buras: ["Rp/Butir", 2564, 2432, 2479]
  };
  for (const record of dataset.records) {
    const [unit, baseline, first, last] = expected[record.key];
    assert.equal(record.unit, unit, record.key + " source unit");
    assert.equal(record.baseline.value, baseline, record.key + " baseline");
    assert.equal(record.values.length, 12, record.key + " monthly coverage");
    assert.equal(record.values[0], first, record.key + " January value");
    assert.equal(record.values[11], last, record.key + " December value");
    assert.equal(record.runtimeEligible, false);
    assert.equal(record.gameParameterApproved, false);
  }
});

test("crosswalk exposes only exact commodity mappings and leaves other records source-only", () => {
  const all = crosswalk.buildKementanPusdatinLivestockPricePreview(data, null);
  assert.equal(all.sourceRecordCount, 5);
  assert.equal(all.regionalFactorsCalculated, false);
  assert.equal(all.runtimeEligible, false);
  assert.equal(all.gameParameterApproved, false);
  const broiler = crosswalk.buildKementanPusdatinLivestockPricePreview(data, "ayam_pedaging");
  assert.equal(broiler.sourceRecordCount, 1);
  assert.equal(broiler.records[0].recordKey, "ayam_broiler");
  assert.equal(broiler.records[0].mappedCommodityId, "ayam_pedaging");
  assert.equal(broiler.records[0].sourceUnit, "Rp/Kg/BT");
  assert.equal(broiler.records[0].monthlyObservations[0].value, 23639);
  assert.equal(broiler.records[0].unitConversionApplied, false);
  assert.equal(broiler.records[0].regionalFactorCalculated, false);
  const eggs = crosswalk.buildKementanPusdatinLivestockPricePreview(data, "ayam_petelur");
  assert.equal(eggs.sourceRecordCount, 1);
  assert.equal(eggs.records[0].recordKey, "telur_ayam_ras");
  assert.equal(eggs.records[0].sourceUnit, "Rp/Kg");
  assert.equal(crosswalk.buildKementanPusdatinLivestockPricePreview(data, "sapi_potong"), null);
  for (const row of all.records.filter(x => !x.mappedCommodityId)) {
    assert.equal(row.translationUse, "source_only_unmapped_no_inference");
    assert.equal(row.runtimeEligible, false);
  }
});

console.log("PASS: Kementan Pusdatin 2025 monthly series preserve provenance, exact source units, safe mappings and non-runtime gates.");

test("February 2026 Kementan bulletin adds a separate January 2026 producer observation and preserves the unit-label conflict", () => {
  const dataset = data.kementanPusdatinLivestockProducerPrices2025;
  assert.equal(dataset.latestObservationSource.period, "2026-01");
  assert.match(dataset.latestObservationSource.unitDiscrepancy, /BT.*BH/);
  const expected = {
    sapi: [55809, "Rp/kg/BH"],
    ayam_broiler: [24278, "Rp/kg/BH"],
    ayam_buras: [54468, "Rp/kg/BH"],
    telur_ayam_ras: [26633, "Rp/Kg"],
    telur_ayam_buras: [2479, "Rp/Butir"]
  };
  assert.equal(dataset.latestObservations.length, 5);
  for (const row of dataset.latestObservations) {
    assert.equal(row.period, "2026-01");
    assert.deepEqual([row.value, row.unit], expected[row.key]);
    assert.equal(row.runtimeEligible, false);
    assert.equal(row.gameParameterApproved, false);
  }
});
