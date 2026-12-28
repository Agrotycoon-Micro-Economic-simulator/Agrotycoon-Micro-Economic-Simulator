# Commit report — BSF processing labor, organic-residue milling and water evidence (2026-12-28)

## Objective
Extend the existing BSF processing evidence crosswalk with process-specific Indonesian time-motion data and a medium-scale LCA inventory. Keep substrate pre-processing, post-harvest meal processing, cleaning water, blanching water and feed pelletizing as separate operations. No new engine or recipe is created.

## Sources and observations

### 1. Indonesia — Surabaya BSFL plant time-motion and activity-based costing
Grau, Dortmans, Egger, Virard & Zurbrügg (2023), *Journal of Insects as Food and Feed* 9(3), 303–316, DOI 10.3920/JIFF2022.0012. The study uses a Puspa Agro facility setup in Surabaya and describes process-specific time-motion, activity-based costing and mass-flow modelling.

Table 2 reports:
- Sorting and shredding organic waste: 0.003 labor-hour/kg pre-processed waste.
- Waste treatment with 5-day-old larvae: 0.010 labor-hour/kg 17-day-old larvae plus residue.
- Harvesting 17-day-old larvae: 0.115 labor-hour/kg harvested larvae.
- Residue to compost: 0.025 labor-hour/kg residue.
- Sanitising larvae: 0.025 labor-hour/kg sanitised larvae.
- Microwave drying sanitised larvae: 0.049 labor-hour/kg dried larvae.
- Screw pressing dried larvae: 0.037 labor-hour/kg defatted flakes.
- Grinding pressed larvae for meal: 0.030 labor-hour/kg larvae meal.

These denominators differ. Do not sum them into one labor coefficient or apply one row to a different product output. The study describes boiling-water sanitising but does not report the water volume per kg larvae or stage-specific electricity kWh/kg in Table 2.

The paper's model estimates equipment maintenance at 5% of equipment CAPEX, uses straight-line depreciation without salvage value, and installation/integration at 2.5% of equipment cost. Its model uses equipment lifetimes up to five years. These are case-model assumptions, not statutory accounting rules or national industry defaults. The paper's Surabaya market rates/prices refer to 2020 and are not current price observations.

### 2. Italy — medium-scale BSFL LCA inventory
Duca, Boakye-Yiadom, Foppa Pedretti & Ilari (2025), *Sustainability* 17, 9651, DOI 10.3390/su17219651. The pilot system is a 13.5 × 2.5 × 2.7 m facility and the LCA inventory is expressed per tonne of fresh BSFL produced.

Table 2 reports:
- Organic-residue mill electricity: 142–178 kWh/t fresh larvae, equivalent to 0.142–0.178 kWh/kg fresh larvae on the paper's stated functional-unit denominator.
- Table 2 labels the mill as 2.2 kWh (100 kg/h), but does not state the time basis for 2.2 kWh. Only if 2.2 kWh means one operating-hour consumption would the conditional machine-side intensity be 0.022 kWh/kg organic-residue input. The LCA inventory's 0.142–0.178 kWh/kg denominator is fresh-larvae output, not organic-residue input; these values are not comparable without a residue-to-larvae mass flow. Do not relabel the source's 2.2 kWh as a verified 2.2 kW nameplate rating.
- Cleaning water: 2.19–2.64 kg/t fresh larvae. Retain as kg/t; it is cleaning water, not blanching, substrate hydration or total process water.
- Equipment lifetime: mill 10 years and multidimensional sieve 15 years in this pilot LCA inventory.

The study methods state that residues are milled and mixed before feeding larvae. Therefore, this mill is organic-residue pre-processing, not post-harvest dried-larvae meal grinding. The inventory and machine-side observations are preserved separately because the 2.2 kWh time basis is unspecified and their mass denominators differ; no energy-intensity ratio is considered valid. Neither figure is selected as a calibration value. The pilot is in Italy and is not an Indonesian utility-cost benchmark. No Indonesian tariff conversion is applied.

### 3. Blanching and pelletizing gaps
Mungchu et al. 2026 report boiling-water blanching at approximately 100°C for 10–15 seconds before a 12 kg dryer batch. Water volume is not reported. The Surabaya study also describes boiling-water sanitising without a per-kg water quantity. The two records do not provide a defensible blanching-water coefficient.

No source reviewed in this change reports a compatible feed pelletizer electricity coefficient in kWh/kg. The Surabaya 0.030 labor-hour/kg observation is grinding pressed larvae into meal, not pelletizing feed. Pelletizing electricity remains null. Post-harvest meal-grinding electricity and stage-specific process-water costs also remain null.

## Translation and derived checks
- Duca organic-residue milling: 142/1000 = 0.142 and 178/1000 = 0.178 kWh/kg fresh larvae (LCA functional-unit normalization only).
- Conditional machine-side reference only: if 2.2 kWh denotes one operating-hour consumption at 100 kg/hour, 2.2/100 = 0.022 kWh/kg organic-residue input. The paper does not explicitly state that time basis. The separate 0.142–0.178 kWh/kg figure is per fresh-larvae output; no cross-denominator ratio is calculated.
- Do not compute an energy-intensity ratio between these values: the LCA inventory is per kg fresh-larvae output, while the machine throughput is per kg organic-residue input, and the 2.2 kWh time basis is unstated.
- Duca cleaning water remains 2.19–2.64 kg per tonne fresh larvae. No conversion to total process water or blanching water.
- Grau time-motion values remain attached to their own denominators. No labor cost is calculated because applicable contract wage, employment category, local wage mapping and payroll burden per process step are not present in that study.
- No current Indonesian energy tariff is applied to the Italian LCA inventory.

## Code, data and registry changes
- `data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json`: processing studies increased from 2 to 4 with Grau 2023 and Duca 2025.
- `js/livestock_cost_structure.js`: existing BSF academic evidence now includes both process studies and their source-specific denominators/limitations.
- `js/commodity_evidence_crosswalk.js`: translates Grau process-specific labor time, maintenance/depreciation assumptions, Duca milling intensity and ambiguous mill-energy time basis and cleaning water; adds explicit unmeasured-processing gates.
- `data/production/recipe-registry.json`: added two source records and claims; registry now contains 135 source records and remains at 0 recipes.
- Regression tests updated in `tests/broiler-academic-translation.test.js`, `tests/livestock-cost-structure.test.js`, `tests/production-recipe-registry-runtime.test.js`, and `tests/production-recipe-registry-schema.test.js`.

## Verification and gates
- Exact-SHA GitHub Actions run `52281217724` passed on code/test SHA `35b2f74720f3f3f3897d9e728399d4c0d42b45b8`, including all standalone Node suites, browser smoke and E2E.
- Registry validation: 135 source records / 0 recipes; recipe execution remains blocked.
- No HPP, CAPEX default, equipment energy runtime coefficient, pelletizing coefficient, blanching-water coefficient, game price or runtime parameter was promoted.
- BSF processing evidence remains research-only; strict commodity Tier 1–4 validation remains 0/60. TODO percentages are unchanged.
