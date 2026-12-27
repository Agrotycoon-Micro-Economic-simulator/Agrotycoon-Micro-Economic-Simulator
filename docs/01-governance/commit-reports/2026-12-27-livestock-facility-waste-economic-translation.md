# Commit report — livestock facility and waste-treatment economic translation preview

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Code candidate SHA: `bab3fbfeda807b51732ad858acf5fa977e75a61c`  
CI: run `52138575537` is in progress on preceding candidate SHA `1fea1aef33a75217aa3c2bf89c297abe479fa6e9`; latest candidate is not yet CI-verified.

## Scope delivered

Extended the existing `js/livestock_cost_structure.js` research-preview module. No parallel engine was introduced.

### 1. Politala layer close-house facility

- Primary source: https://jrk.politala.ac.id/index.php/JRK/article/download/2/2/246
- Building investment Rp5,804,164,080; combined floor area 1,310.4 m².
- Derived building cost: Rp5,804,164,080 / 1,310.4 = Rp4,429,307.14/m²; rounded to Rp4,429,307/m², matching the reported amount.
- Planned project life: 15 years. Effective bird capacity, full equipment CAPEX, actual build cost and maintenance series remain unavailable. No per-bird cost or depreciation is derived.

### 2. UNY Sleman integrated cattle biogas and bio-slurry

- Source: https://journal.uny.ac.id/publications/center/article/view/2857
- Reported 33 cattle and 7 kg manure/head/day imply 231 kg manure/day. With 1:1 dilution water, design slurry input is 0.462 m³/day. At 30-day HRT, design digester capacity is 13.86 m³.
- Cited reference yield 0.04 m³/kg implies 9.24 m³/day design gas, or 0.28 m³/head/day. This is not measured site yield.
- Fixed dome: initial capital Rp61,597,092; maintenance Rp597,790.92/year; reported first-year OPEX Rp5,831,400; first-year total Rp68,026,283.
- Covered lagoon: initial capital Rp63,359,997; maintenance Rp615,420/year; reported first-year OPEX Rp5,831,400; first-year total Rp69,806,817.
- First-year totals include capital, maintenance and OPEX. They are not recurring OPEX or HPP. Annual economic value conflicts remain preserved: abstract combined Rp37,246,800 vs detailed Rp37,346,800. Benefits are modeled avoided cost/value, not verified cash revenue.

### 3. Pinrang group biogas installations

- Source: https://jurnal.unigal.ac.id/mimbaragribisnis/article/view/12671
- Installation 1: 8 cattle, 170 kg manure/day, reported capacity 10 m³/day; cited factor implies 6.8 m³/day; CAPEX Rp82,410,000.
- Installation 2: 12 cattle, 225 kg manure/day, reported capacity 13 m³/day; cited factor implies 9.0 m³/day; CAPEX Rp75,375,000.
- Capacity vs cited-factor potential remains unreconciled. Year-one OPEX includes cattle feed, so it is not wholly attributable to the digester. Government assistance, unpaid group labor, missing fertilizer bag mass and unmeasured output remain explicit limitations.

## Regression and governance

- Extended `tests/livestock-housing-waste-case-studies.test.js` to validate the existing module preview, arithmetic, source URL, source conflicts and runtime-disabled gates.
- No runtime option, game CAPEX default, depreciation schedule, universal manure/gas conversion, compost yield, digestate price, HPP, or waste-treatment revenue is promoted.
- Latest candidate head is `bab3fbfeda807b51732ad858acf5fa977e75a61c`; candidate CI run `52138575537` was queued/in progress on the immediately preceding code/test SHA and must not be reported as exact-SHA success for the latest head.
