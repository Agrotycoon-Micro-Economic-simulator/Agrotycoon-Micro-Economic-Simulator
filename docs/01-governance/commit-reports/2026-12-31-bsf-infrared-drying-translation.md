# Commit report — BSF infrared drying energy translation (2026-12-31)

## Evidence
Butwong et al. (2025), *Optimizing infrared drying of black soldier fly larvae for sustainable cricket feed production*, Case Studies in Thermal Engineering 105582, DOI 10.1016/j.csite.2024.105582.
- Tested infrared drying at 50, 60 and 70 °C and air velocities 1.0, 1.5 and 2.0 m/s.
- Reported best specific energy consumption: 1.58 MJ/kg water evaporated at 60 °C.
- Unit conversion: 1.58 / 3.6 = 0.43888889 kWh/kg water evaporated.
- Reported fastest drying at 70 °C, approximately 5 hours.
- The accessible abstract does not provide batch mass, total batch energy, water removed per batch, final dried product mass or an Indonesian machine CAPEX.

## Translation
- Added processing study record `BUTWONG-ETAL-CASE-STUDIES-THERMAL-ENGINEERING-2025-105582`.
- Crosswalk exposes energy per kg water evaporated, not per kg fresh larvae or dried meal.
- Conditional Q4 2026 B-2/TR marginal tariff Rp1,444.70/kWh produces Rp634.06277938 per kg water evaporated.
- Electricity cost per kg dried larvae, batch energy and product yield remain null because batch water removal and mass balance are unavailable.
- Intended product is dried BSFL for cricket feed. No feed formula or poultry recipe transfer is permitted.
- Runtime, HPP, CAPEX default, game price and recipe remain unpromoted.

## Repository changes
- Research dataset: 10 BSF processing studies; content SHA `947bc61dbf0428edfd63b8ed8baf797a5780a65a`.
- Recipe registry: 141 source records / 0 recipes; content SHA `5b4568c149887f3d019b3cf86c41c070a73ed420`.
- Crosswalk: infrared dryer branch and conditional tariff scenario.
- Regression tests: processing-study count, registry count and new translation assertions.
- STATUS and December handoff updated.

## Verification
- Candidate code/test SHA: `e4214ab20df675c2e380a646cd16cec06a27f943`.
- GitHub Actions push workflow lookup returned no runs; combined status returned no checks. CI is unverified. No success claim is made.
