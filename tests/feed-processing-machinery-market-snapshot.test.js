const assert = require("node:assert/strict");
const data = require("../data/research/feed-processing-machinery-market-snapshot-2026-12.json");
const records = new Map(data.records.map(record => [record.recordId, record]));
assert.equal(data.curatedAt, "2026-12-27");
assert.equal(data.status, "research_only");
assert.equal(data.runtimeEligible, false);
assert.equal(data.gameParameterApproved, false);
assert.equal(records.size, 10);
assert.equal(records.get("MAKSINDO-AGR-HMR120-2026").capacity.min, 400);
assert.equal(records.get("MAKSINDO-AGR-HMR120-2026").capacity.max, 600);
assert.equal(records.get("MAKSINDO-AGR-MH50-2026").capacity.value, 50);
assert.equal(records.get("MAKSINDO-AGR-LET150B-2026").priceOptions[1].amount, 5900000);
assert.equal(records.get("MAKSINDO-AGR-LET150B-2026").priceOptions[2].amount, 6490000);
assert.equal(records.get("MAKSINDO-AGR-PDR15-2026").priceOptions[0].amount, 16990000);
assert.equal(data.linePreviews[0].machineSubtotalIDR, 40780000);
assert.equal(data.linePreviews[1].machineSubtotalIDR, 41670000);
assert.equal(data.linePreviews[2].machineSubtotalIDR, 49830000);
for (const line of data.linePreviews) {
  assert.equal(line.runtimeEligible, false);
  assert.ok(line.excludes.includes("installation and commissioning"));
  assert.ok(line.excludes.includes("building and storage"));
}
for (const record of data.records) assert.ok(record.priceOptions.length > 0, record.recordId);
console.log("PASS: feed-processing machine listing snapshot and incomplete-line CAPEX guards.");
