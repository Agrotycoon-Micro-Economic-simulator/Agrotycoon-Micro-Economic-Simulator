# Commit report — BSF nutrient, chitin, substrate and drying evidence expansion

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Code/test SHA:** `fac388bd62debf079a6d4eb3e39bc5c9d44e8924`  
**Exact-SHA GitHub Actions:** [Run 52088300010 — SUCCESS](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-simulator/actions/runs/52088300010)

## Work completed

Continued the existing BSF broiler research pipeline. No new production engine was created and no recipe or runtime parameter was approved.

### 1. Three new nutrient/digestibility studies

- **Mahmoud & Ravindran 2025 — pre-pupae meal:** AME 18.2 MJ/kg DM; AMEn 16.7 MJ/kg DM. SID coefficients: lysine 83%, methionine 89%, threonine 82%, valine 82%, tryptophan 85%, arginine 87%, mean AA 82%. Pre-pupae remains a distinct product/life-stage class.
- **Alafif et al. 2025 — full-fat BSFL from three waste streams:** AME/AMEn (MJ/kg DM): A 23.14/22.95; H 24.54/24.34; L 22.53/22.35. Overall SID AA range 86.77–89.17%; lysine 89.14–90.15%, methionine 88.66–90.02%, threonine 81.48–84.76%, valine 87.38–90.01%. Stream-specific energy values remain separate; digestibility differences among streams were not significant.
- **Kaewtapee et al. 2026 — microwave-dried BSFL:** CP 391 g/kg DM, ether extract 95 g/kg DM, ash 112 g/kg DM, NDF 165 g/kg DM, ADF 90 g/kg DM; SID CP 89%, essential-AA SID range 90–96%. Tryptophan was not determined and remains null. Assay used 90 broilers and ileal collection at day 35.

### 2. Chitin and substrate-dependent feed quality

- **Kaewtapee et al. 2025:** estimated chitin 48, 46, 42 and 59 g/kg DM for larvae reared on chicken feed, tofu residue, cassava pulp and pineapple peel respectively. Mean AA digestibility difference between chicken-feed and pineapple-peel larvae was 8.2 percentage points. This was a caecectomised laying-hen assay, not a broiler assay; chitin is estimated, not a direct broiler coefficient.
- **Bonomini et al. 2024:** INFOGEST in-vitro protein solubilization was 84.0% for protein isolate versus 38.4% for chitin-rich fraction; degree of hydrolysis 61.1% versus 41.2%. This supports separate fraction identity, not an in-vivo broiler SID penalty.

### 3. Indonesian substrate mapping

Fitriana et al. 2025 mapped organic-waste streams in Surabaya and Sidoarjo. The accessible abstract reports substrate potential of 16.16 tonnes/day, fresh larvae output 44.61 tonnes and frass 53.85 tonnes, but the output periods/denominators are not aligned clearly. The research record preserves reported values while blocking any substrate-to-larvae conversion, frass yield, annualized output or normalized profit calculation.

### 4. Drying energy and process engineering

Mungchu et al. 2026 tested a rotating-tray hot-air dryer using a 12 kg BSFL batch, six trays × 2 kg, initial moisture 64.83 ± 2.00% wet basis and an approximately 10% wet-basis engineering endpoint.

| Condition | Drying time | Total energy |
|---|---:|---:|
| 60 °C, 10 rpm | 10 h | 9.350 kWh |
| 70 °C, 10 rpm | 6.5 h | 9.328 kWh |

Specific energy was 4.61 and 4.60 MJ/kg water removed, respectively. These values remain equipment- and batch-specific. Microbial lethality, water activity, nutrient retention, digestibility and lipid oxidation were not evaluated.

## Repository integration

- Research JSON `data/research/bsf-maggot-feed-production-and-broiler-feeding-trials-2024-2026.json`: **8 feeding trials, 6 nutrient/digestibility studies, 1 substrate study, 1 processing-energy study, 1 international model-based economic study**.
- Canonical registry `data/production/recipe-registry.json`: v1.4.0, **125 source records / 0 recipes**.
- Existing livestock evidence registry `js/livestock_cost_structure.js`: exposes separate nutrient, substrate and processing collections.
- Existing crosswalk `js/commodity_evidence_crosswalk.js`: returns `nutrientStudies`, `substrateStudies` and `processingStudies` as separate research evidence classes.
- Regressions updated: `tests/broiler-academic-translation.test.js`, `tests/livestock-cost-structure.test.js`, `tests/production-recipe-registry-runtime.test.js`, `tests/production-recipe-registry-schema.test.js`.
- Research note, STATUS, TODO and December handoff updated.

## Verification

Exact-SHA Actions run **52088300010** passed on code/test SHA `fac388bd62debf079a6d4eb3e39bc5c9d44e8924`:
- Node regression suites;
- Library staging validation and promotion gates;
- official price/cost provenance and arithmetic guards;
- syntax checks;
- focused broiler academic and feeding-trial envelope regression;
- livestock housing/waste and feed-processing machinery regressions;
- all standalone Node tests;
- browser smoke and E2E.

## Gates retained

- `runtimeParametersPromoted=false`
- `recipesCreated=0`
- No chitin penalty coefficient, cross-species SID coefficient, universal AMEn value, universal dryer kWh/kg, microbial-safety claim, nutrient-balanced broiler BOM, local BSF market price, HPP, CAPEX or runtime FCR was promoted.
- All eight feeding trials remain study-specific; no cross-study FCR pooling.
- 60-commodity Tier 1–4 completion remains 0/60; project progress percentages were not increased by this research addition.

## Next research priorities

1. Obtain exact substrate-specific amino-acid composition and digestibility tables from full texts, while keeping laying-hen and broiler evidence separate.
2. Find direct analytical chitin assays across larval stage, substrate and processing methods.
3. Reconcile Surabaya/Sidoarjo substrate and output periods from full paper tables before any mass balance.
4. Collect Indonesia-specific measured electricity tariffs, dryer batch capacities, labor time, machine CAPEX and maintenance evidence.
5. Find observed Indonesian supplier quotations for fresh larvae, dried larvae, defatted meal and larvae oil, with moisture and product-grade basis.


## Addendum — 27 December 2026 full-text and Indonesian process follow-up

### Fitriana et al. 2025 — full-text period reconciliation

- Full text Tables 6/8/9/10 resolve the cycle: 226.216 tonnes wet substrate per 14-day cycle (rounded table total 226.22 t), corresponding to approximately 16.16 t/day.
- Table 8 output: 44.61 t wet larvae, 16.03 t dry larvae, 53.85 t wet frass and 20.72 t dry frass. Table 9 uses more precise quantities 44,608 kg, 16,025 kg and 53,853 kg for wet larvae, dry larvae and wet frass. Derived study-specific ratios are 19.72%, 7.09%, 23.81% and 9.16% of wet substrate; these are not universal yields.
- Table 9 frass price conflict: narrative says Rp3,000/kg; printed cell says Rp32,000/kg; reported revenue implies Rp3,000/kg. Conflict is retained and price calibration blocked.
- Table 10 full-scale investment/O&M values are pilot-cost extrapolations, not verified supplier quotes or audited accounts. Fresh and dried product scenarios have different cost boundaries; no annualization or HPP promotion.

### Matsakidou et al. 2024 — direct chitin assay

- Future Foods 9, Article 100320, DOI `10.1016/j.fufo.2024.100320`; direct gravimetric alkali-chitin assay after hexane defatting and acid/alkali treatment.
- Table 1 dry-basis chitin: Greek larvae 8.40±0.20%, Portuguese larvae 9.74±0.66%, Portuguese pupae 13.05±0.68%. Results narrative reports 8.89%, 10.17% and 13.80%; source-internal conflict is preserved.
- Both populations were reared on wheat bran/cornmeal artificial diet. This is not a waste-substrate comparison or broiler digestibility trial.

### Al Ghifari 2026 — IPB rotary dryer

- Repository abstract reports 4 kg/batch actual capacity versus 22.81 kg/batch theoretical capacity, attributed to a 200 W motor torque limitation and material friction.
- Best reported setting: 10 rpm, 60 minutes, final moisture 9.08%, HPP Rp26,316/kg, BEP 263 kg/year. Full text redirected to authentication; energy use, heater power and HPP breakdown remain unavailable.

### Updated integration and gate

- Research JSON: 8 feeding trials, 7 nutrient/composition studies, 2 substrate studies, 2 processing studies and 1 international economic model.
- Canonical evidence registry: v1.4.0, 128 source records / 0 recipes.
- Existing livestock evidence API exposes the new chitin and IPB dryer studies and the resolved Fitriana 14-day mass balance. Regression coverage now asserts these values and preserves the source conflicts.
- No recipe, chitin penalty, frass price, universal conversion yield, dryer kWh/batch, HPP, CAPEX, feed BOM or runtime parameter was promoted.


### Asiry et al. 2026 — VFW substrate, chitin, frass and feed economics

- *Bulletin of Entomological Research* 116(3), 355–370; DOI `10.1017/S0007485326100777`; Saudi laboratory trial.
- Compared 0/25/50/75/100% vegetable-and-fruit waste replacing laying-hen feed; six replicates × 200 larvae; 1.5 kg wet substrate per replicate; day 7–23; substrate moisture standardized to ~65%.
- Table 4: substrate reduction 67.2/78.7/82.9/89.4/89.4%, while FCR worsened 4.31/6.06/6.99/9.59/9.82 g feed/g gain; survival 97–99%. Higher substrate reduction is not better FCR.
- Table 5: substrate-level chitin 5.51/5.73/4.88/5.21/5.02% DM; larvae 3.54% and prepupae 7.10%; substrate-stage interaction p<0.0001. Retain assay-specific values; do not pool with other chitin studies.
- Table 8 frass total N/P/K ranges: N 14.03–16.26, P 26.59–27.38, K 33.21–39.02 g/kg DM. No plant-available fraction or field fertiliser efficacy measured.
- Table 9 feed-only economic efficiency 256.8–360.6%; other costs were held constant. Saudi riyal values and feeding-cost-only formula are not Indonesian HPP or complete farm profit.
- Added to the existing substrate evidence collection, canonical source registry and regression tests. No Indonesian price, recipe, HPP, chitin penalty, frass sales price or runtime parameter promoted.
