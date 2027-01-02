import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { performance } from "node:perf_hooks";

const COMMODITIES = 60;
const EVIDENCE_ROWS = 64;
const ROUNDS = 5000;
const REPEATS = 7;

function evidenceTranslationKernel(commodity, round, seed) {
  let weightedValue = 0;
  let totalWeight = 0;
  for (let i = 0; i < EVIDENCE_ROWS; i++) {
    const rawValue = ((commodity * 7919 + i * 104729 + round * 17 + seed * 23) % 100000) + 1;
    const weight = ((i * 13 + commodity * 7) % 19) + 1;
    weightedValue += rawValue * weight;
    totalWeight += weight;
  }
  const normalized = weightedValue / totalWeight;
  const anchor = 15000 + (commodity % 13) * 250;
  const gameBase = normalized * (anchor / 50000) * 1.07;
  const gameLow = gameBase * 0.82;
  const gameHigh = gameBase * 1.23;
  return gameLow + gameBase + gameHigh;
}

function sourcingScenarioKernel(commodity, round, seed) {
  let totalCost = 0;
  for (let sourcing = 0; sourcing < 4; sourcing++) {
    for (let waste = 0; waste < 3; waste++) {
      for (let process = 0; process < 4; process++) {
        const rawCost = 7000 + ((commodity * 31 + sourcing * 113 + round * 3 + seed * 7) % 5000);
        const inputCost = 3000 + ((commodity * 17 + process * 71 + round * 5 + seed * 11) % 2500);
        const laborCost = 1200 + ((commodity * 19 + waste * 37 + round + seed * 5) % 900);
        const energyCost = 400 + ((process * 83 + commodity * 11 + round * 2 + seed * 3) % 600);
        const capex = 150000 + ((process * 12000 + sourcing * 5000 + commodity * 250) % 100000);
        const depreciation = capex / (5 * 365 * 100);
        const wasteCost = waste === 0 ? 500 : waste === 1 ? 350 : -100;
        totalCost += rawCost + inputCost + laborCost + energyCost + depreciation + wasteCost;
      }
    }
  }
  return totalCost;
}

function runWorkload(rounds, seed) {
  let checksum = 0;
  for (let round = 0; round < rounds; round++) {
    for (let commodity = 0; commodity < COMMODITIES; commodity++) {
      checksum += evidenceTranslationKernel(commodity, round, seed);
      checksum += sourcingScenarioKernel(commodity, round, seed) * 0.001;
    }
  }
  return checksum;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function summarizeSamples(values) {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
  return {
    min_ms: Number(Math.min(...values).toFixed(3)),
    median_ms: Number(median(values).toFixed(3)),
    max_ms: Number(Math.max(...values).toFixed(3)),
    mean_ms: Number(mean.toFixed(3)),
    population_sd_ms: Number(Math.sqrt(variance).toFixed(3)),
    coefficient_of_variation_pct: Number((Math.sqrt(variance) / mean * 100).toFixed(2)),
    samples_ms: values.map(value => Number(value.toFixed(3)))
  };
}

const bloodBinary = process.argv[2];
if (!bloodBinary) throw new Error("Usage: node benchmark.mjs /path/to/agrotycoon-blood-workbench");
const bloodTimes = [];
let bloodChecksum;
for (let i = 0; i < REPEATS; i++) {
  const run = spawnSync(bloodBinary, ["123"], { encoding: "utf8" });
  if (run.status !== 0) throw new Error(`Blood executable failed: ${run.stderr || run.stdout}`);
  const match = /checksum=([^\s]+)\s+elapsed_ns=(\d+)/.exec(run.stdout);
  if (!match) throw new Error(`Cannot parse Blood benchmark output: ${run.stdout}`);
  const checksum = Number(match[1]);
  if (bloodChecksum === undefined) bloodChecksum = checksum;
  else assert.equal(checksum, bloodChecksum, "Blood checksum must be stable across runs");
  bloodTimes.push(Number(match[2]) / 1e6);
}

runWorkload(ROUNDS, 3);
runWorkload(ROUNDS, 3);
const nodeTimes = [];
let nodeChecksum;
for (let i = 0; i < REPEATS; i++) {
  const start = performance.now();
  const checksum = runWorkload(ROUNDS, 3);
  nodeTimes.push(performance.now() - start);
  if (nodeChecksum === undefined) nodeChecksum = checksum;
  else assert.equal(checksum, nodeChecksum, "Node checksum must be stable across runs");
}

assert.ok(bloodTimes.every(ms => ms > 0), `Blood timer returned a zero-duration sample: ${bloodTimes}`);
assert.ok(nodeTimes.every(ms => ms > 0), `Node timer returned a zero-duration sample: ${nodeTimes}`);
const tolerance = 1e-9 * Math.max(1, Math.abs(nodeChecksum));
assert.ok(Math.abs(bloodChecksum - nodeChecksum) <= tolerance,
  `Blood/Node result mismatch: Blood=${bloodChecksum}, Node=${nodeChecksum}, tolerance=${tolerance}`);

const bloodSummary = summarizeSamples(bloodTimes);
const nodeSummary = summarizeSamples(nodeTimes);
const report = {
  benchmark: "agrotycoon-design-translation-scenario-kernel",
  fixture: "synthetic_test_only_not_empirical_or_runtime_data",
  compiler: "Blood 0.0.30",
  node: process.version,
  platform: process.platform,
  architecture: process.arch,
  rounds: ROUNDS,
  commodities_per_round: COMMODITIES,
  evidence_rows_per_commodity: EVIDENCE_ROWS,
  sourcing_waste_processing_combinations_per_commodity: 4 * 3 * 4,
  repeats: REPEATS,
  checksum_parity: true,
  checksum: nodeChecksum,
  blood: bloodSummary,
  node: nodeSummary,
  median_speedup_blood_vs_node: Number((nodeSummary.median_ms / bloodSummary.median_ms).toFixed(3)),
  timing_scope: "kernel_only; excludes compiler/build and process startup; Blood includes in-process warm-up",
  interpretation_limit: "sample dispersion is reported; one runner class does not establish cross-device or end-to-end application performance"
};
console.log(JSON.stringify(report, null, 2));
