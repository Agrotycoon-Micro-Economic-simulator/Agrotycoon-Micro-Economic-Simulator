# Commit report — BSF dryer electricity cost translation (2026-12-28)

## Objective
Translate existing BSF drying engineering evidence into a conditional Indonesian electricity-cost preview by joining the Mungchu et al. 2026 dryer experiment with the official Q4 2026 PLN B-2/TR tariff benchmark. This extends the existing research crosswalk; it does not establish a universal dryer cost or runtime parameter.

## Source evidence
1. Mungchu et al. (2026), *Insects* 17(10), 984. A 12 kg initial wet-larvae batch at 64.83% wet-basis moisture was dried toward 10% final moisture. Nine temperature/rotation conditions report 9.328–17.05 kWh per batch. Engineering values are specific to the study's rotating-tray dryer, 3 m/s airflow, six trays, blanching pretreatment and tested batch.
2. Al Ghifari (2026), IPB University thesis repository record. Best reported rotary-dryer condition: 10 rpm, 60 minutes, 4 kg actual operating capacity vs 22.81 kg theoretical, final moisture 9.08%, reported HPP Rp26,316/kg, BEP 263 kg/year. Full text and HPP component detail were not accessible in the captured repository abstract; energy per batch and cost breakdown remain null.
3. PLN / ESDM Q4 2026 tariff schedule. B-2/TR regular marginal energy rate is stored as Rp1,444.70/kWh, effective 1 Oct–31 Dec 2026. The published B-2/TR class applies at 6.6 kVA–200 kVA and regular billing has a 40-hour minimum billing formula. This is a conditional class scenario only; actual class and connected power must be supplied from the player's PLN account. CNBC Indonesia reports the rounded public tariff as Rp1,445/kWh.

## Derived engineering basis
- Dry matter in initial batch: 12 × (1 − 0.6483) = 4.2204 kg.
- Estimated final product at 10% moisture, assuming dry matter conservation: 4.2204 / 0.90 = 4.68933333 kg.
- Estimated water removed: 12 − 4.68933333 = 7.31066667 kg.
- These are calculated mass-balance estimates, not observed final mass; no allowance is made for solids loss, sampling loss or process carry-over.

## Conditional B-2/TR electricity cost
Formula: reported study kWh/batch × Rp1,444.70/kWh. Estimated per-kg dry product cost divides by the estimated 4.68933333 kg output.

| Temperature | Rotation | Study energy (kWh/batch) | Marginal electricity (Rp/batch) | Estimated electricity (Rp/kg final product) |
|---:|---:|---:|---:|---:|
| 50 C | 0 rpm | 17.050 | 24,632.14 | 5,252.80 |
| 50 C | 5 rpm | 15.675 | 22,645.67 | 4,829.19 |
| 50 C | 10 rpm | 15.503 | 22,397.18 | 4,776.20 |
| 60 C | 0 rpm | 14.400 | 20,803.68 | 4,436.38 |
| 60 C | 5 rpm | 10.120 | 14,620.36 | 3,117.79 |
| 60 C | 10 rpm | 9.350 | 13,507.95 | 2,880.57 |
| 70 C | 0 rpm | 11.200 | 16,180.64 | 3,450.52 |
| 70 C | 5 rpm | 9.940 | 14,360.32 | 3,062.34 |
| 70 C | 10 rpm | 9.328 | 13,476.16 | 2,873.79 |

The 70 C / 10 rpm condition has the lowest measured electricity use in this experiment, but the 60 C / 10 rpm condition is close. The study did not measure nutrient retention, microbial lethality, water activity, lipid oxidation or feed safety; therefore this is not an operating recommendation or product-quality selection.

## Code changes
- `js/real_economic_data.js`: added a dated Q4 2026 B-2/TR utility benchmark with class, rate, minimum-billing and excluded-charge rules.
- `js/commodity_evidence_crosswalk.js`: BSF drying preview now computes conditional marginal electricity cost per batch, per kg wet input and per kg estimated final dry product for each of the nine study conditions. The B-2/TR class is explicitly an assumption and requires player tariff-class selection.
- `tests/broiler-academic-translation.test.js`: regression assertions cover tariff period, rate, class gate, minimum-billing caveat and representative 60 C / 10 rpm and 70 C / 10 rpm cost calculations.

## Commits
- PLN benchmark in existing real-economic-data registry: `63eeea31973b45b3d7018ad656aa06ee763e1902`.
- Crosswalk translation: `13c9eda076465c66f716aad2b9d8a6b40d6dbd28`.
- Focused regression: `834d8d7d79b5ca8d44aa17be391ad85a3bad994e` (first test candidate); assertion-tolerance correction: `cd21b64df9d709bb4c466ade5ea02f372e4fd3bc`.

## Verification
- The prior BSF mass-balance correction candidate `ac2c75686a72e2fba88c9ac2d75d8f0834576149` passed exact-SHA GitHub Actions run `52268340609`.
- - Exact-SHA run `52273351465` failed in an existing energy-intensity assertion because the preview now rounds ratios to eight decimal places while the assertion retained a 1e-12 tolerance. The calculated values were not shown to be wrong; the assertion tolerance is widened to 1e-8 in candidate `cd21b64df9d709bb4c466ade5ea02f372e4fd3bc`. Exact-SHA GitHub Actions run `52273589295` completed successfully. Focused broiler/BSF academic translation, housing/waste arithmetic, feed-processing machinery snapshot, all standalone Node suites, browser smoke and E2E passed.

## Boundaries and open cost gaps
- No automatic game HPP, price, runtime or tariff selection is promoted.
- No commercial equipment throughput, installation, civil works, freight, warranty, maintenance, spare parts or financing cost is inferred from asking-price listings.
- IPB rotary-dryer HPP Rp26,316/kg remains a separate reported benchmark; it is not decomposed or reconciled against the Mungchu electricity scenario.
- Still missing: actual wet-to-dry yield on the IPB machine, measured kWh/batch, labor hours, blanching/water cost, packaging, grinding/pelletizing energy, maintenance, depreciation basis, and facility utilization.
- UPI Jember, An-Nur and UINSUSKA case-study cost structures remain as already translated, with their existing formula, time-period, labor-opportunity-cost and product-form gates.
