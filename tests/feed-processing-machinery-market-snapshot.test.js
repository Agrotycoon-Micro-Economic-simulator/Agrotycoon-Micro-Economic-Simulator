const assert = require("node:assert/strict");
const data = require("../data/research/feed-processing-machinery-market-snapshot-2026-12.json");
const records = new Map(data.records.map(record => [record.recordId, record]));
assert.equal(data.curatedAt, "2026-12-27");
assert.equal(data.status, "research_only");
assert.equal(data.runtimeEligible, false);
assert.equal(data.gameParameterApproved, false);
assert.equal(records.size, 17);
assert.equal(records.get("MAKSINDO-AGR-HMR120-2026").capacity.min, 400);
assert.equal(records.get("MAKSINDO-AGR-HMR120-2026").capacity.max, 600);
assert.equal(records.get("MAKSINDO-AGR-MH50-2026").capacity.value, 50);
assert.equal(records.get("MAKSINDO-AGR-LET150B-2026").priceOptions[1].amount, 5900000);
assert.equal(records.get("MAKSINDO-AGR-LET150B-2026").priceOptions[2].amount, 6490000);
assert.equal(records.get("MAKSINDO-AGR-PDR15-2026").priceOptions[0].amount, 16990000);
assert.equal(data.linePreviews[0].machineSubtotalIDR, 40780000);
assert.equal(data.linePreviews[1].machineSubtotalIDR, 41670000);
assert.equal(data.linePreviews[2].machineSubtotalIDR, 49830000);
assert.equal(records.get("MAKSINDO-AGR-FS02-2026").priceOptions[0].amount, 7990000);
assert.equal(records.get("MAKSINDO-AGR-FS10-2026").capacity.max, 6000);
assert.equal(records.get("MAKSINDO-MSP-JK99-2026").priceStatus, "not_captured");
assert.equal(records.get("MAKSINDO-MSP-JK99-2026").priceOptions.length, 0);
assert.equal(records.get("MAKSINDO-AGR-LPA35-2026").capacity.min, 20);
assert.equal(records.get("MAKSINDO-AGR-DEX150-2026").capacity.max, 150);
assert.ok(records.get("MAKSINDO-AGR-DEX150-2026").notes[0].includes("conflicting"));
assert.equal(records.get("MAKSINDO-AGR-PL200-2026").capacity.min, 60);
assert.equal(records.get("MAKSINDO-AGR-ROT300-2026").capacity, null);
for (const line of data.linePreviews) {
  assert.equal(line.runtimeEligible, false);
  assert.ok(line.excludes.includes("installation and commissioning"));
  assert.ok(line.excludes.includes("building and storage"));
}
for (const record of data.records) {
  if (record.priceStatus === "not_captured") assert.equal(record.priceOptions.length, 0, record.recordId);
  else assert.ok(record.priceOptions.length > 0, record.recordId);
}
console.log("PASS: feed-processing machine listing snapshot and incomplete-line CAPEX guards.");
