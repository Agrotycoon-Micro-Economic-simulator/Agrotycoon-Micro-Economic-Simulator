# BSF broiler feeding trials — comparative translation (2024–2026)

## Scope and method

This note translates the three existing BSF broiler feeding trials into treatment-level differences against each study's own zero-inclusion control. It does not pool the trials. Each study differs in strain, age, ration design, intervention definition, observation period, and denominator.

For each reported numeric outcome:

- Absolute difference = treatment mean − same-study control mean.
- Percentage difference = (treatment mean − control mean) / control mean × 100.
- Negative FCR difference means a lower (better) observed feed conversion ratio; positive means a higher (worse) observed ratio.
- Differences between means are descriptive arithmetic, not new statistical tests. Statistical conclusions remain those reported by the original paper.

The machine-readable implementation is exposed through the existing `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js`, backed by the trial evidence registry in `js/livestock_cost_structure.js`. Original observations remain unchanged in the research JSON; the JSON also now carries source-reported Udayana 2024 body-weight gain and Table 4 significance letters.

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

## 4. Cross-study interpretation and limits

1. The studies do not establish one universal inclusion level. Udayana 2024 reports statistically separated outcomes at some levels; Udayana 2025 reports no significant BW gain/FCR effect and adverse mean trends; Andalas 2026 reports no significant intake/BWG/FCR effect under a fish-meal substitution design.
2. Udayana 2024 and 2025 use maggot flour/meal added to commercial rations; Andalas 2026 replaces a defined fish-meal share. These are different formulation interventions.
3. The Udayana 2024 and 2025 outcomes are per bird over their respective study/treatment periods; Andalas intake and gain are weekly per bird. They must not be directly pooled or ranked without a separately validated normalization model.
4. IOFC values are study-specific and depend on local feed cost, sale price and the study's economic boundary. They are not transferable as current game prices or profit parameters.
5. The nutrient profiles cited by the papers are secondary literature/laboratory values, not batch-specific analysis of the trial material. They do not provide a nutrient-balanced production recipe.
6. No fresh-to-dry conversion, digestibility adjustment, amino-acid balancing, feed-cost substitution, mortality adjustment, carcass yield, or runtime FCR is inferred.

**Implementation gates:** `runtimeEligible=false`, `recipeEligible=false`, `gameParameterApproved=false`, and `crossStudyPoolingAllowed=false` for all trial comparisons. Inclusion percentages are experimental evidence levels only. No runtime price, HPP, feed BOM, ingredient ratio, FCR target or owner-approved game parameter is changed.

## Primary sources

- Mahardika, I. G. A., Umiarti, A. T., & Suarta, G. (2024). *Suplementasi Tepung Maggot Black Soldier Fly (BSF) dalam Ransum Komersial terhadap Peningkatan Performa Broiler*. Jurnal Peternakan Tropika, 12(4), 21–37. https://ojs.unud.ac.id/index.php/tropika/article/download/123707/58040
- Jalu, I. S., Suharsono, H., & Sumadi, I. K. (2025). *Performance of Broiler Chicken with Addition of Maggot Flour in Feed*. Buletin Veteriner Udayana, 17(4), 1285–1293. https://doi.org/10.24843/bulvet.2025.v17.i04.p15
- Rahmita, E., Nova, T. D., & Hellyward, J. (2026). *The Effect of BSF (Hermetia illucens) Maggot Meal in Diets on Broiler Performance and IOFC*. Andalasian Livestock, 3(2), 208–215. https://doi.org/10.25077/alive.v3.n2.p208-215.2026
