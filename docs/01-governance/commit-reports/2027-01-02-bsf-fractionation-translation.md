# Commit report — BSFL dry/wet fractionation translation (2027-01-02)

## Evidence and translation
- Eawag/Sandec fractionation guide reports dry processing yields of press cake 68 ± 7% and crude fat 29 ± 6% from dried larvae (three replicates). Wet processing reports press cake 23 ± 5% and press liquid 73 ± 5% from fresh larvae. The paths use different moisture states and denominators and are not poolable.
- Wet press liquid contains water, solids and fat; it is not saleable crude/refined oil. Crude oil may contain up to 40% solids; refined-oil recovery remains null.
- The 5 kg/h figure is sieve capacity, not verified screw-press throughput. Grinder motor 350 W and exhaust fan 700 W are rated power context only; no kWh/kg without operating time and throughput.
- A 2025 temperature-controlled pressing abstract reports 18.83% oil yield at 110 C, but omits the denominator. Keep the reported value without normalization; product-basis yield, energy, HPP and CAPEX remain null.
- Dry mean fraction outputs sum to 97%; the remaining 3% is explicitly unallocated, not assumed evaporation or loss.

## Repository changes
- Research dataset +2 processing studies; source registry +2 source records; recipes remain empty.
- Existing crosswalk adds read-only dry/wet fractionation previews and a 2025 pressing-quality preview.
- Regression tests cover distinct denominators, press/sieve capacity distinction and null energy/yield gates.
- No recipe, runtime parameter, HPP or game parameter promoted. TODO percentages unchanged; Tier 1–4 remains 0/60.

## Verification
- Exact code/test SHA and Actions status are recorded in STATUS after commits. If no exact-SHA workflow run/check is returned, candidate remains unverified.
