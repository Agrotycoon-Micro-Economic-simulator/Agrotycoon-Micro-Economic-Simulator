# BSF broiler feeding trials and nutrient economics — comparative translation (2024–2026)

## Scope and method

This note translates five BSF broiler feeding trials into treatment-level differences against each study's own zero-inclusion control, and separately registers product-specific nutrient/energy assays and an international supply-chain economic model. It does not pool trials. Each study differs in strain, age, ration design, intervention definition, observation period, product form, and denominator.

For each reported numeric outcome:

- Absolute difference = treatment mean − same-study control mean.
- Percentage difference = (treatment mean − control mean) / control mean × 100.
- Negative FCR difference means a lower (better) observed feed conversion ratio; positive means a higher (worse) observed ratio.
- Differences between means are descriptive arithmetic, not new statistical tests. Statistical conclusions remain those reported by the original paper.

The machine-readable implementation is exposed through the existing `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js`, backed by the trial evidence registry in `js/livestock_cost_structure.js`. Original observations remain unchanged in the research JSON. Trial outcomes, nutrient assays and model-based economic outputs remain separate evidence classes.

## 1. Udayana 2024 — commercial ration supplemented with BSF meal

**Source:** Mahardika, Umiarti & Suarta, *Jurnal Peternakan Tropika* 12(4), 21–37 (2024), study April–May 2023, Tengkudak, Tabanan, Bali. Source PDF Tables 2 and 4.

- 64 broilers; four treatments; four replicates per treatment; four birds per replicate; four-week trial.
- Product form: BSF maggot meal. Treatment levels are final-ration shares: 0%, 3%, 6%, 9%; commercial feed shares are respectively 100%, 97%, 94%, 91%.
- Outcomes are per bird over the study period. The table reports feed intake, body-weight gain, final body weight, FCR and performance index.

Control P0: feed intake 2,770.20 g; body-weight gain 1,593.25 g; final body weight 1,622.25 g; FCR 1.740.

| Treatment | BSF inclusion | Feed intake Δ | BW gain Δ | Final weight Δ | FCR Δ |
|---|---:|---:|---:|---:|---:|
| P1 | 3% | +22.00 g (+0.79%) | +49.25 g (+3.09%) | +67.25 g (+4.15%) | −0.040 (−2.30%) |
| P2 | 6% | +34.06 g (+1.23%) | +237.00 g (+14.88%) | +255.25 g (+15.73%) | −0.208 (−11.95%) |
| P3 | 9% | +52.40 g (+1.89%) | +274.75 g (+17.24%) | +293.25 g (+18.08%) | −0.228 (−13.10%) |

**Significance preservation:** Table 4 superscript groups are outcome-specific. P0/P1 share groups for final weight, gain, FCR and performance index; P2/P3 share groups for final weight, gain and performance index. Feed-intake groups differ across all four treatments. P3 FCR has group “bc”: it overlaps P2 “b”, but not P0/P1 “a”. Therefore, the abstract's broad statement that P0 differs from every supplemented group must not be applied uniformly to all outcomes. No new p-values were calculated.

## 2. Udayana 2025 — maggot flour added to commercial feed

**Source:** Jalu, Suharsono & Sumadi, *Buletin Veteriner Udayana* 17(4), 1285–1293 (2025), Tables 1.2–1.3 and discussion.

- 96 CP 707 broilers; four treatments; six replicates per treatment; four birds per replicate.
- Birds were raised from DOC to day 34; supplementation was applied from day 14 through day 34.
- Product form: dried BSF maggot flour. Commercial BR I crumble and BR II SP pellet were used in starter/finisher phases. The source describes addition at 1%, 2%, and 3% of commercial feed quantity; this is not silently redefined as fish-meal substitution.
- Feed intake, body-weight gain and FCR are per bird over the treatment period (day 14–34).

Control P0: feed intake 2,523.88 g; body-weight gain 1,339.50 g; FCR 1.884192.

| Treatment | Added maggot flour | Feed intake Δ | BW gain Δ | FCR Δ |
|---|---:|---:|---:|---:|
| P1 | 1% | +122.66 g (+4.86%) | −53.67 g (−4.01%) | +0.174039 (+9.24%) |
| P2 | 2% | +224.04 g (+8.88%) | −57.00 g (−4.26%) | +0.258433 (+13.72%) |
| P3 | 3% | +231.45 g (+9.17%) | −112.37 g (−8.39%) | +0.361165 (+19.17%) |

The paper reports no statistically significant effect (P>0.05) on body-weight gain or FCR. The higher intake and poorer mean FCR at higher additions are descriptive trends only; they are not proof of statistically significant harm. The authors recommend further study, including fresh maggot form and self-formulated rations.

## 3. Andalas 2026 — substitution of fish meal by BSF meal

**Source:** Rahmita, Nova & Hellyward, *Andalasian Livestock* 3(2), 208–215 (2026), Table 1 and discussion.

- 100 Lohmann CP 707 broilers; five treatments; four replicates per treatment; five birds per replicate; 20 cages.
- Raised from DOC to seven weeks; treatment began at day 14.
- Product form: BSF maggot meal. Fish meal constituted 15% of the ration; substitution levels of 0%, 25%, 50%, 75%, and 100% correspond to BSF meal inclusion of 0%, 3.75%, 7.5%, 11.25%, and 15% of the ration.
- Feed intake and body-weight gain are reported per bird per week. FCR is the corresponding weekly feed/gain ratio. IOFC is reported per bird; the paper does not establish that it is a weekly value.

Control RA: feed intake 650.40 g/bird/week; body-weight gain 311.69 g/bird/week; FCR 2.09; IOFC Rp1,021/bird.

| Treatment | BSF ration inclusion | Feed intake Δ/week | BW gain Δ/week | FCR Δ | IOFC Δ/bird |
|---|---:|---:|---:|---:|---:|
| RB | 3.75% | +29.60 g (+4.55%) | +12.00 g (+3.85%) | +0.01 (+0.48%) | +Rp20 (+1.96%) |
| RC | 7.50% | +25.41 g (+3.91%) | +12.61 g (+4.05%) | 0.00 (0.00%) | −Rp349 (−34.18%) |
| RD | 11.25% | +9.31 g (+1.43%) | +17.26 g (+5.54%) | −0.07 (−3.35%) | +Rp76 (+7.44%) |
| RE | 15.00% | +44.75 g (+6.88%) | +22.37 g (+7.18%) | +0.02 (+0.96%) | +Rp46 (+4.51%) |

The paper reports no significant differences (P>0.05) for feed intake, body-weight gain or FCR. RD has the highest reported IOFC mean, Rp1,097/bird, but no separate IOFC significance test is inferred. Table values using dot-separated thousands (1.021, 1.041, 1.097) are interpreted as Rp1,021, Rp1,041 and Rp1,097 per bird in accordance with the article's abstract.

## 4. Universitas Brawijaya 2025 — microwave-dried BSF as a low-dose additive

**Source:** Sjofjan et al., *Veterinary World* 18(7), 1840–1849 (2025), DOI 10.14202/vetworld.2025.1840-1849. Trial conducted at Sumber Sekar Poultry Research Station, Malang, June–July 2023; Tables 1–5.

- 160 MB-Lohmann broilers; five treatment groups; four replicate pens per treatment; eight birds per pen; 35 days.
- Product form: microwave-dried BSF larvae meal, dried at 800 W for 14 minutes after 24-hour gut evacuation.
- Intervention: meal added on top of the basal ration at 0%, 0.25%, 0.50%, 0.75%, and 1.00%. It is an additive-level experiment, not soybean-meal or fish-meal substitution.
- Feed intake and body-weight gain are reported per bird per day; FCR is treatment-level.

Control T0: BWG 7.06 g/bird/day; final weight 2,025 g; feed intake 11.32 g/bird/day; FCR 1.60.

| Treatment | Additive level | BWG Δ/day | Final weight Δ | Feed intake Δ/day | FCR Δ |
|---|---:|---:|---:|---:|---:|
| T1 | 0.25% | +0.19 g (+2.69%) | +51 g (+2.52%) | +0.06 g (+0.53%) | −0.03 (−1.88%) |
| T2 | 0.50% | +0.31 g (+4.39%) | +87.75 g (+4.33%) | +0.12 g (+1.06%) | −0.05 (−3.13%) |
| T3 | 0.75% | +0.48 g (+6.80%) | +133.75 g (+6.60%) | +0.14 g (+1.24%) | −0.09 (−5.63%) |
| T4 | 1.00% | +0.55 g (+7.79%) | +155 g (+7.65%) | +0.17 g (+1.50%) | −0.10 (−6.25%) |

The paper reports BWG and final body weight differences at P=0.0004, FCR at P=0.001, and no significant feed-intake difference (P=0.254). Table 5 lists mortality P=0.54 but labels the result “S”; the numeric p-value and label conflict. This translation retains the p-value and does not call mortality significant.

**Critical source distinction:** Table 1 reports proximate composition of fruit waste, food waste, tofu by-product and mixtures used as larval rearing media. Those figures are substrate composition, not harvested larvae meal composition. The article reports fatty-acid profiles of the processed larvae but does not supply a complete batch-specific larvae proximate profile. Do not use Table 1 as the meal's protein/fat specification.

## 5. Lithuania 2026 — defatted meal replacing soybean meal

**Source:** Nutautaitė et al., *Frontiers in Animal Science*, published 17 December 2026, DOI 10.3389/fanim.2026.2015084. Tables 1–2.

- 360 male Ross 308 broilers; three groups; eight replicate pens per group; 15 birds per pen; 42 days.
- Product form: defatted BSF larvae meal powder from larvae harvested at approximately 2–3 weeks.
- Intervention: 3% or 5% BSF meal partially replaces soybean meal in grower and finisher rations; all groups receive the same starter diet without BSF meal.
- Full-trial outcomes: feed intake and daily gain per bird per day; FCR over days 1–42.

| Group | BSF meal | Final weight day 42 | ADG | ADFI | Whole-trial FCR |
|---|---:|---:|---:|---:|---:|
| CG | 0% | 3,137.56 g | 73.84 g/day | 122.16 g/day | 1.69 |
| HI3 | 3% | 2,917.12 g | 68.80 g/day | 116.35 g/day | 1.78 |
| HI5 | 5% | 2,909.99 g | 68.44 g/day | 117.26 g/day | 1.74 |

Compared with CG, HI3 has FCR +0.09 (+5.33%), ADG −5.04 g/day (−6.83%), ADFI −5.81 g/day (−4.76%), and final weight −220.44 g (−7.03%). HI5 has FCR +0.05 (+2.96%), ADG −5.40 g/day (−7.31%), ADFI −4.90 g/day (−4.01%), and final weight −227.57 g (−7.25%).

Whole-trial FCR differs (P=0.002): CG group “a”, HI3 “b”, HI5 “ab”. HI5 overlaps the control group and must not be described as significantly different from CG. Whole-trial ADG differs (P<0.001), ADFI differs (P=0.024), and day-42 body weight differs (P<0.001). The phase data also show a non-uniform response: FCR is better for HI5 during days 15–21 but worse for both BSF groups during days 29–35. Preserve phase and whole-trial outcomes separately.

## 6. Nutrient and metabolizable-energy evidence — product form matters

### 6.1 Lithuania 2026 laboratory analysis

The study's defatted meal sample was analyzed on a dry-matter basis:

| Nutrient | Result |
|---|---:|
| Crude protein | 39.05% |
| Crude fat | 10.24% |
| Crude ash | 14.95% |
| Crude fiber | 13.77% |
| Nitrogen-free extract | 21.99% |
| Phosphorus | 0.682% |
| NDF | 37.48% |
| ADF | 16.19% |
| ADL | 2.20% |

These values apply to the paper's tested defatted meal, not fresh larvae, full-fat meal, another substrate, or a locally produced batch. They are not a complete amino-acid digestibility matrix.

### 6.2 Chobanova et al. 2024 — broiler AME bioassay

**Source:** *Poultry* 3(3), 298–306, DOI 10.3390/poultry3030022, Table 2. The study measured apparent metabolizable energy (AME) and nitrogen-corrected AME (AMEn) for distinct BSF products.

| Product | Crude protein | Crude fat | Dry matter | AME | AMEn |
|---|---:|---:|---:|---:|---:|
| Defatted BSF meal (BSM) | 459 g/kg | 171 g/kg | 963 g/kg | 18.20 MJ/kg DM | 17.40 MJ/kg DM |
| Full-fat dried larvae meal (BSL) | 399 g/kg | 240 g/kg | 940 g/kg | 17.60 MJ/kg DM | 16.50 MJ/kg DM |
| Larvae fat (LF) | 0 g/kg | 923 g/kg | 997 g/kg | 36.50 MJ/kg DM | 35.60 MJ/kg DM |

The products were tested in a broiler substitution bioassay; values are product- and method-specific, not universal feed-table constants. The authors note that fiber can be a rough chitin proxy but did not measure chitin in this experiment. Do not infer chitin concentration from NDF/ADF.

## 7. International economic model — structural reference only

**Source:** Leipertz, Hogeveen & Saatkamp, *Poultry Science* 103(12), Article 104411 (2024), DOI 10.1016/j.psj.2024.104411. This is a model-based Dutch broiler breast-meat supply-chain analysis, not a survey of Indonesian prices or actual local farm transactions.

- At 10% processed insect inclusion, modeled conventional breast-meat price rises from €3,947/t to €6,069/t (+53.7%); the Better Life One Star scenario rises from €6,493/t to €9,662/t (+48.8%).
- Live grown larvae avoid the processing step and produce a smaller modeled cost increase (42.2%).
- Reported price-competitiveness thresholds include €618/t dry matter for defatted meal and €801/t dry matter for live larvae under specified scenarios; the required raw substrate mix price is −€109/t DM in the cited scenario.
- The paper identifies insect-product processing, substrate acquisition and broiler performance assumptions (including FCR and breast-meat yield) as important cost drivers.

These euro values must not be converted into Indonesian game prices, local HPP or CAPEX. The valid translation is structural: model substrate price/collection, larvae yield, processing energy, drying/milling, insect oil/frass co-products, feed formulation, bird performance, carcass yield and product-market premium as separate cost/revenue drivers, with scenario-specific sensitivity. The negative substrate price represents a paid/negative-cost substrate assumption, not a normal commodity purchase price.

## 8. Cross-study interpretation and limits

1. The studies do not establish one universal inclusion level. Udayana 2024 reports statistically separated outcomes at some levels; Udayana 2025 reports no significant BW gain/FCR effect and adverse mean trends; Andalas 2026 reports no significant intake/BWG/FCR effect under a fish-meal substitution design; the 2025 UB additive trial reports improved means at low additive levels; and the 2026 Lithuania trial reports a poorer whole-trial FCR for 3% meal, with the 5% group statistically overlapping control.
2. Udayana 2024 and 2025 use maggot flour/meal added to commercial rations; Andalas 2026 replaces a defined fish-meal share. These are different formulation interventions.
3. The Udayana 2024 and 2025 outcomes are per bird over their respective study/treatment periods; Andalas intake and gain are weekly per bird. They must not be directly pooled or ranked without a separately validated normalization model.
4. IOFC values are study-specific and depend on local feed cost, sale price and the study's economic boundary. They are not transferable as current game prices or profit parameters.
5. Nutrient evidence now includes study-specific defatted-meal laboratory analysis and a broiler AME assay for defatted meal, full-fat meal and larvae fat. The 2025 UB study's rearing-media composition must not be mislabeled as larvae composition. None of these sources supplies a local batch-specific, digestible amino-acid-balanced production recipe.
6. No fresh-to-dry conversion, digestibility adjustment, amino-acid balancing, Indonesian feed-price substitution, local CAPEX/OPEX, mortality adjustment, carcass yield, or runtime FCR is inferred.

**Implementation gates:** `runtimeEligible=false`, `recipeEligible=false`, `gameParameterApproved=false`, and `crossStudyPoolingAllowed=false` for all trial comparisons. Inclusion percentages are experimental evidence levels only. No runtime price, HPP, feed BOM, ingredient ratio, FCR target or owner-approved game parameter is changed.

## Primary sources

- Mahardika, I. G. A., Umiarti, A. T., & Suarta, G. (2024). *Suplementasi Tepung Maggot Black Soldier Fly (BSF) dalam Ransum Komersial terhadap Peningkatan Performa Broiler*. Jurnal Peternakan Tropika, 12(4), 21–37. https://ojs.unud.ac.id/index.php/tropika/article/download/123707/58040
- Jalu, I. S., Suharsono, H., & Sumadi, I. K. (2025). *Performance of Broiler Chicken with Addition of Maggot Flour in Feed*. Buletin Veteriner Udayana, 17(4), 1285–1293. https://doi.org/10.24843/bulvet.2025.v17.i04.p15
- Rahmita, E., Nova, T. D., & Hellyward, J. (2026). *The Effect of BSF (Hermetia illucens) Maggot Meal in Diets on Broiler Performance and IOFC*. Andalasian Livestock, 3(2), 208–215. https://doi.org/10.25077/alive.v3.n2.p208-215.2026
- Sjofjan, O., et al. (2025). *Microwave-dried black soldier fly larvae enhance growth, intestinal health, and humoral immunity in broiler chickens: A functional feed approach*. Veterinary World, 18(7), 1840–1849. https://doi.org/10.14202/vetworld.2025.1840-1849
- Nutautaitė, M., et al. (2026). *Effects of black soldier fly (Hermetia illucens) larvae meal on growth performance, serum biochemical parameters, and intestinal characteristics in broiler chickens*. Frontiers in Animal Science. https://doi.org/10.3389/fanim.2026.2015084
- Chobanova, S., et al. (2024). *Metabolizable Energy Value of Fat and Meals Obtained from Black Soldier Fly Larvae (Hermetia illucens) for Broiler Chickens*. Poultry, 3(3), 298–306. https://doi.org/10.3390/poultry3030022
- Leipertz, M., Hogeveen, H., & Saatkamp, H. (2024). *Economic impact of inclusion of black soldier fly products in broiler diets: A comparison between conventional and higher animal welfare production systems in the Netherlands*. Poultry Science, 103(12), 104411. https://doi.org/10.1016/j.psj.2024.104411
