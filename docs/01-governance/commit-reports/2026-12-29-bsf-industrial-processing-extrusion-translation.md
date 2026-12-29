# Commit report — BSF industrial processing and feed extrusion translation (2026-12-29)

## Objective
Extend the existing BSF evidence crosswalk with industrial LCA process flows and a BSFL-meal experimental feed-extrusion study. Preserve product basis, stage boundary, and energy type. No engine replacement, recipe, HPP, price or runtime parameter is created.

## New research evidence

### 1. Francis, Schmitt & Smetana (2025)
*Making better Bugs: Improving black soldier fly production for a more sustainable future*, Journal of Cleaner Production 521, 146240. DOI: 10.1016/j.jclepro.2025.146240.

Table 4 compares a legacy 2019 Protix inventory with an updated 2023 system:
- Legacy 2019, per kg fresh larvae: insect separation 0.007 kWh; by-product separation 0.005 kWh; grinding 0.009 kWh; palletizing 0.024 kWh; extraction 0.139 kWh; processing utilities 0.08 kWh.
- Legacy 2019 cleaning water is shown separately for nursery/breeding/utilities/climate (16.14 L/kg fresh larvae) and processing/separation (10.76 L/kg fresh larvae).
- Updated 2023, per kg dried larvae: aggregate processing electricity 0.26 kWh; separation 0.23 kWh; cleaning water 0.0026 m3/kg dried larvae.

Critical correction: the table says **palletizing**, meaning pallet handling/logistics, not feed pelletizing/extrusion. The 0.024 kWh/kg figure is not a pellet-mill coefficient. Legacy 2019 flows and updated 2023 aggregates use different denominators and cannot be pooled. The study's industrial data are Netherlands-specific and underlying raw Protix data are confidential. Cleaning flows are not blanching water.

### 2. Weththasinghe (2021), NMBU PhD Thesis 2021:79
*Nutritional, health, and technical properties of black soldier fly (Hermetia illucens) in Atlantic salmon feeds*. Paper III, Table 3 reports experimental extruder operation for six formulations:
- Throughput: 30–40 kg/h.
- Drive power: 6.5–10.7 kW.
- Specific mechanical energy (SME): 440–771 Wh/kg (0.440–0.771 kWh/kg mechanical energy).
- Extruder process-water addition: 14–16.5 kg/h.

Per-formulation water addition divided by throughput gives 0.3875–0.46666667 kg water/kg extruder throughput. This is extruder process water, not blanching, washing, cleaning or total facility water.

The thesis defines SME from screw speed, torque and throughput. Drive power divided by throughput gives a separate proxy and does not reconcile with SME. Therefore neither SME nor drive-power proxy is promoted as metered electrical kWh/kg, and no Indonesian electricity cost is calculated. The experiment is Atlantic salmon feed, not poultry feed.

## Corrections and gates
- Explicitly distinguish palletizing from pelletizing.
- Francis legacy grinding is an industrial LCA flow per kg fresh larvae; no conversion to dried meal is attempted.
- Francis updated processing/separation figures remain aggregate per kg dried larvae; no stage-level allocation is inferred.
- Weththasinghe SME is mechanical energy, not purchased electricity.
- Water addition is kept specific to the extruder.
- Blanching water remains null; no measured volume is available.
- Feed pelletizing electricity for an Indonesian commercial plant remains null.
- Post-harvest BSF meal grinding in Indonesia remains unmeasured; the Francis legacy LCA is a foreign industrial reference only.
- No HPP, CAPEX default, recipe, game price or runtime parameter is promoted.

## Repository changes
- Added two studies to `data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json`.
- Added the same evidence to the existing `js/livestock_cost_structure.js` research interface.
- Extended `js/commodity_evidence_crosswalk.js` with separate legacy/updated industrial inventory translation, extrusion SME, and extruder water-intensity calculations.
- Registered two sources and claims in `data/production/recipe-registry.json`; registry count is now 137 source records / 0 recipes.
- Updated crosswalk and registry regression tests; expected registry source count is now 137.

## Verification
- GitHub contents API writes completed on branch `feat/production-tier-taxonomy`.
- Final test-file commit: `1da70006c5023f90192f7f6d625b69a05af8400a`.
- The Actions run lookup for this exact SHA returned no run; combined commit status returned no checks. Therefore CI is **not verified for this change**. Do not treat the previous successful run 52281217724 as verification of these new commits.
- Local Node/browser/E2E execution was not available in this workflow.
- Registry expected count updated to 137; recipes remain 0 and execution remains blocked.
- Full commodity Tier 1–4 validation remains 0/60; TODO percentages unchanged.
