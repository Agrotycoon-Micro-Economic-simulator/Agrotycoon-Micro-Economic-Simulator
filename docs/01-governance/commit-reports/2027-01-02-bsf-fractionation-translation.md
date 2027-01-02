# Commit report — BSFL dry/wet fractionation translation (2027-01-02)

## Evidence and translation
- Eawag/Sandec fractionation guide reports dry processing yields of press cake 68 ± 7% and crude fat 29 ± 6% from dried larvae (three replicates). Wet processing reports press cake 23 ± 5% and press liquid 73 ± 5% from fresh larvae. The paths use different moisture states and denominators and are not poolable.
- Wet press liquid contains water, solids and fat; it is not saleable crude/refined oil. Crude oil may contain up to 40% solids; refined-oil recovery remains null.
- Full factsheet Tables 4–7 correct the equipment specifications: Vevor DL-ZYJ10B screw press 5 kg dried larvae/h or 3 kg fresh larvae/h at 2,200 W; AGR-GRP-180 grinder 60 kg press cake/h at 1,800 W; vacuum filter pump 300 W and filtration 5–15 h/kg crude fat. The 5 kg/h value is screw-press dry capacity, not sieve capacity. The previously captured 350 W grinder/700 W fan values were not supported by this Eawag equipment table and have been removed from the Eawag record.
- A 2025 temperature-controlled pressing abstract reports 18.83% oil yield at 110 C, but omits the denominator. Keep the reported value without normalization; product-basis yield, energy, HPP and CAPEX remain null.
- Dry mean fraction outputs sum to 97%; the remaining 3% is explicitly unallocated, not assumed evaporation or loss.

## Repository changes
- Research dataset +2 processing studies; source registry +2 source records; recipes remain empty.
- Existing crosswalk adds read-only dry/wet fractionation previews and a 2025 pressing-quality preview.
- Regression tests cover distinct dry/wet denominators, separate rated press capacities, grinder throughput, nameplate energy scenarios, pump-assisted filtration scenarios, and null metered-energy/gas-use gates.
- No recipe, runtime parameter, HPP or game parameter promoted. TODO percentages unchanged; Tier 1–4 remains 0/60.

## Verification
- Initial code/test candidate `2679b06d47722854890101b5f6362c4a1564541a` triggered Actions run `53253590080` but failed at `commodity-translation-progress.test.js` while parsing the crosswalk (`Unexpected token '{'`). The fractionation branch was rewritten using explicit `Object.assign`, and focused study-count/registry tests were updated.
- Candidate `554d9a4d1544c4988c51b6800e18e8559d767260` also failed at the same progress-test loader parse step. Added filename-specific parse diagnostics to `tests/commodity-translation-progress.test.js`.
- Diagnostic output identified a pre-existing malformed `processingStudies` array in `js/livestock_cost_structure.js`: the array closed after the Duca row, leaving Protix and NMBU rows outside it. Restored the correct array boundary and confirmed `new Function` syntax compilation succeeds for that file.
- Latest candidate `d700f806c717238a971f9ce19eadff85b3bd69d9`; GitHub Actions run `53253966958` is in progress. CI has not passed yet.


## Integration and verification follow-up
- Repaired the pre-existing malformed processing-study array in `js/livestock_cost_structure.js` and restored the full set of 12 studies into the existing broiler academic evidence API, so the crosswalk can translate every study rather than only those in the truncated embedded list.
- Registry remains 143 source records / 0 recipes. Normalized claim statuses and source classification to the existing registry validator taxonomy; updated count and evidence tests.
- Latest code/test candidate `875dbee48420d425ab21c0fb5020fb5dcddb5725`; Actions run `53254392539` is in progress. No CI success claim yet.


## Industrial downstream and oil purification update (2027-01-02)
- Added Sudwischer et al. 2025 technical-scale dry/wet processing evidence. Dry process records a 25 kg/h steady-state screw-press mass flow and 300 s residence time. Wet technical process records 25 kg larvae per batch, 8 L 0.01 M acid solution, 12 kW reactor heating capacity and 70 s decanter residence. Installed kW is not converted to kWh without measured duty cycle; no energy cost/HPP or full yield balance is inferred.
- Added Pinem et al. 2026 Indonesian BSFL oil purification study. Reported recovery: 70.6% at 5% bleaching earth and 69.9% at 7%; quality indicators (FFA, moisture, impurities, viscosity) are preserved. Recovery denominator and full material/utility/chemical balance remain unverified; no food/feed grade is inferred from renewable-fuel use.
- Crosswalk exposes process-specific fields and null guards. Dataset now 14 processing studies; registry 145 source records / 0 recipes.
- Exact code/test SHA `c71cf76a80a85d14979738049e6c234fbf2f1203` passed GitHub Actions run `53268838377`, all 30 steps successful, including standalone Node regression and browser/E2E tests.
- No runtime, recipe, HPP, or game-price promotion. AT-006 15%, AT-021 65%, Tier 1–4 validation 0/60.


## Eawag equipment specification correction (2027-01-02)
- Full factsheet Table 4 specifies screw press capacity of 5 kg dried BSFL/h or 3 kg fresh BSFL/h, rated 2,200 W. Table 6 specifies AGR-GRP-180 grinder 60 kg press cake/h, rated 1,800 W, target particle size 100–200 μm. Table 7 specifies optional 300 W vacuum pump and filtration duration 5–15 h/kg crude fat; passive filtration is also described. Wet press cake is dried below 65 C for 12–16 h, 4 kg/tray.
- Crosswalk calculates only nameplate ratios: press 0.44 kWh/kg dry input and 0.73333333 kWh/kg fresh input; grinder 0.03 kWh/kg press cake; pump-assisted filtration 1.5–4.5 kWh/kg crude fat if full rated load runs continuously. These are conditional engineering scenarios, not metered SEC or local electricity costs. Gas oven energy remains null.
- Previous record incorrectly classified 5 kg/h as sieve capacity and attached 350/700 W grinder/fan values to Eawag; those fields and assertions were corrected across API, research dataset, registry, crosswalk and tests.
- Exact code/test SHA `63ab31b3f3e1789bf538ebc31d5ec4805cc95368` passed GitHub Actions run `53269235689`; all standalone Node tests and browser/E2E passed.
