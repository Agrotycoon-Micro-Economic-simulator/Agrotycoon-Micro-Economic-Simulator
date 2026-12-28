# BSF broiler feeding trials and nutrient economics — comparative translation (2024–2026)

## Scope and method

This note translates eight BSF broiler feeding trials into treatment-level differences against each study's own zero-inclusion control, and separately registers product-specific nutrient/energy assays and an international supply-chain economic model. It does not pool trials. Each study differs in strain, age, ration design, intervention definition, observation period, product form, and denominator.

For each reported numeric outcome:

- Absolute difference = treatment mean − same-study control mean.
- Percentage difference = (treatment mean − control mean) / control mean × 100.
- Negative FCR difference means a lower (better) observed feed conversion ratio; positive means a higher (worse) observed ratio.
- Differences between means are descriptive arithmetic, not new statistical tests. Statistical conclusions remain those reported by the original paper.

The machine-readable implementation is exposed through the existing `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js`, backed by the trial evidence registry in `js/livestock_cost_structure.js`. Original observations remain unchanged in the research JSON. Trial outcomes, nutrient assays and model-based economic outputs remain separate evidence classes.


## 2.1 New nutrient and digestibility evidence — 2025–2026

Three additional primary broiler assays are now represented as distinct product-specific nutrient studies. They do not modify the eight feeding-trial comparisons.

### Mahmoud & Ravindran 2025 — pre-pupae meal

- AME: 18.2 MJ/kg DM; AMEn: 16.7 MJ/kg DM.
- SID: lysine 83%, methionine 89%, threonine 82%, valine 82%, tryptophan 85%, arginine 87%; mean all amino acids 82%.
- The assay tested pre-pupae meal, not a generic larvae meal. Product life stage and assay age remain explicit.

### Alafif et al. 2025 — full-fat BSFL from three waste streams

| Stream | AME (MJ/kg DM) | AMEn (MJ/kg DM) |
|---|---:|---:|
| A | 23.14 | 22.95 |
| H | 24.54 | 24.34 |
| L | 22.53 | 22.35 |

Overall SID amino-acid range was 86.77–89.17%. SID ranges: lysine 89.14–90.15%, methionine 88.66–90.02%, threonine 81.48–84.76%, valine 87.38–90.01%. No significant AA-digestibility difference was found among the tested waste streams. AME/AMEn values remain stream-specific; do not average them into one feed value.

### Kaewtapee et al. 2026 — microwave-dried BSFL

- Composition on DM basis: crude protein 391 g/kg, ether extract 95 g/kg, ash 112 g/kg, NDF 165 g/kg and ADF 90 g/kg.
- SID crude protein 89%; essential amino-acid SID ranged 90–96% (histidine 90%; threonine 96%).
- Tryptophan was not determined and remains null.
- The assay used 90 Cobb 500 broilers; ileal digesta were collected at day 35. The tested BSFL were microwave-dried at 500 W for 10–12 minutes.

These results cannot be treated as a single common BSF nutrient matrix: product life stage, substrate stream, processing, assay design and broiler age differ.

## 2.2 Indonesian organic-substrate mapping — Surabaya and Sidoarjo

Fitriana et al. (2025), *Jurnal Presipitasi* 22(3), mapped market, bakery and rejected F&B waste streams using field observation, interviews and a four-day waste-composition sampling window. Full text Tables 6 and 8 resolve the production basis: **226.216 tonnes of wet substrate per 14-day cycle** (rounded Table 8 total 226.22 tonnes), equivalent to about 16.16 tonnes/day. Table 8 reports 44.61 tonnes wet larvae, 16.03 tonnes dry larvae, 53.85 tonnes wet frass and 20.72 tonnes dry frass. Table 9 gives more precise product quantities: 44,608 kg wet larvae, 16,025 kg dry larvae and 53,853 kg wet frass. The corresponding study-specific mass ratios are approximately 19.72%, 7.09%, 23.81% and 9.16% of wet substrate input, respectively. These are **one regional case's 14-day modelled mass outputs**, not universal BSF conversion coefficients.

The full text also exposes an internal frass-price conflict: prose says Rp3,000/kg, while Table 9's price cell prints Rp32,000/kg; the reported Rp161,557,704 revenue for 53,853 kg implies Rp3,000/kg. The printed Rp32,000 value is retained as a conflict and blocked from price calibration. Table 10 scales pilot-based investment/O&M assumptions to a full-capacity case (fresh-larvae scenario investment Rp10.633bn and O&M Rp549.546m; dried-larvae scenario investment Rp15.647bn and O&M Rp554.091m). These are extrapolated scenario outputs, not supplier quotations or audited accounts; fresh and dried scenarios also have different cost boundaries. No annual output or year-round substrate supply is inferred. The four-day waste mix is not treated as year-round municipal composition.



## 2.3 Direct chitin assay and Indonesian rotary-dryer performance

### Matsakidou et al. 2024 — direct chitin measurement by population and life stage

- *Future Foods* 9 (2024), Article 100320; DOI `10.1016/j.fufo.2024.100320`.
- Samples were late-instar larvae from Greek wild-derived and Portuguese commercial populations, plus Portuguese pupae. Both populations were reared on the same wheat-bran/cornmeal (1:1) artificial diet with 60% water; samples were freeze-dried.
- Chitin was measured directly after hexane defatting, acid/alkali treatment and gravimetric recovery of alkali-chitin.
- Table 1 reports dry-basis chitin: Greek larvae 8.40 ± 0.20%; Portuguese larvae 9.74 ± 0.66%; Portuguese pupae 13.05 ± 0.68%. The Results narrative instead reports 8.89%, 10.17% and 13.80%. Both transcriptions are retained as a source-internal discrepancy; do not choose a calibration point until the source table/image or author clarification is reconciled.
- Larval population differences were not significant (p>0.05); pupae were significantly higher than Portuguese larvae (p<0.05). The assay did not measure broiler digestibility, growth, FCR or response to organic-waste substrate. It is a direct composition assay, not a broiler chitin penalty coefficient.

### Al Ghifari 2026 — IPB indirect-heated batch rotary dryer

- Repository abstract: actual operational capacity 4 kg/batch versus theoretical 22.81 kg/batch; the reported limitation was 200 W motor torque and material friction.
- Best reported condition: 10 rpm for 60 minutes; final moisture 9.08%; HPP Rp26,316/kg; BEP 263 kg/year. The abstract states the moisture met SNI 01-2715-1996.
- Full-text endpoint redirected to repository authentication during this review. Heater energy, inlet moisture, output mass per batch and HPP component breakdown are unavailable; kWh/batch, electricity cost and comparable CAPEX remain null. The abstract's SNI moisture statement is not independent validation of microbial lethality, water activity or feed safety.

## 2.4 Asiry et al. 2026 — vegetable/fruit waste, chitin and frass co-products

**Source:** *Bulletin of Entomological Research* 116(3), 355–370; DOI `10.1017/S0007485326100777`; Saudi Arabia. Full text tables are accessible through the research copy.

- Five substrate treatments: 0%, 25%, 50%, 75%, 100% vegetable/fruit waste (VFW) replacing laying-hen feed on an as-is wet-mass basis. Each treatment had six replicates × 200 larvae, 1.5 kg substrate/replicate, treatment from day 7 to day 23, substrate moisture standardized near 65%, and a single feed event at day 7. Temperature 27 ± 0.5°C; RH 70 ± 5%; 16:8 light:dark.
- Table 4: substrate reduction increased 67.2%, 78.7%, 82.9%, 89.4%, 89.4% across 0–100% VFW, while feed conversion worsened from 4.31 to 6.06, 6.99, 9.59 and 9.82 g feed/g gain. Survival was 97–99% with no significant treatment effect (p=0.567). **Substrate reduction is not FCR**: the higher waste-reduction ratio does not mean better larval feed efficiency.
- Table 5 chitin (% dry basis) by substrate was 5.51 ± 2.11, 5.73 ± 2.26, 4.88 ± 1.47, 5.21 ± 1.72 and 5.02 ± 1.78. Stage-specific values show larvae 3.54 ± 0.102% and prepupae 7.10 ± 0.785%; substrate × stage interaction was significant (p<0.0001). The study's method and species/stage basis differ from Matsakidou et al. 2024; do not pool the percentages.
- Table 8 frass total nutrients (g/kg DM) across 0/25/50/75/100% VFW: N 14.20/14.03/14.98/15.65/16.26; P 26.59/27.26/27.26/27.38/27.27; K 33.21/37.72/37.74/37.38/39.02. These are total concentrations, not plant-available fractions or proof of field fertiliser efficacy.
- Table 9 economic efficiency: 357.4%, 276.7%, 286.1%, 256.8%, 360.6%. The study's formula is (total revenue − feeding cost)/feeding cost; breeding and other costs were held constant. This is a feed-only comparative metric, not complete farm net profit, HPP or a commercial business margin. Prices are Saudi riyal, not Indonesian market evidence.
- The authors recommend up to 75% VFW as a balance; 100% VFW raised substrate reduction but increased crude fibre to 12.96% and impaired FCR. Do not convert this into an Indonesian recipe or universal substrate rule.

## 2.5 Updated evidence inventory

The machine-readable research JSON now contains **7 nutrient/composition studies, 2 substrate studies, 2 processing studies, 8 feeding trials and 1 international model-based economic study**. The canonical evidence registry contains **128 source records / 0 recipes**. These additions remain research-only or blocked; no chitin coefficient, frass price, dryer energy rate, HPP, CAPEX, feed BOM or runtime parameter is promoted.

## 2.6 Research translation status

The machine-readable research JSON now has **7 nutrient/composition studies**, **2 substrate studies** and **2 processing studies**. The crosswalk exposes nutrient, substrate and processing studies as separate collections. The canonical evidence registry now contains **127 source records / 0 recipes**.

No amino-acid-balanced ration, digestible-protein BOM, universal AMEn coefficient, chitin coefficient, substrate conversion yield, drying energy rate, HPP, CAPEX or runtime parameter is promoted.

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

## 8. Dörper et al. 2024 — live larvae versus meal, oil and meal+oil

**Source:** Dörper et al., *Poultry Science* 103(4), Article 103481, DOI 10.1016/j.psj.2024.103481. Trial conducted in the Netherlands with slow-growing male Hubbard JA757 broilers.

- 1,728 birds; nine diet programs; eight replicate pens per treatment; 49 days; starter, grower and finisher phases.
- Treatment types: conventional control; live larvae; BSF meal+oil in a 2:1 ratio; meal-only; oil-only. Low/high inclusion replaced 5%/10% of expected daily dry-matter feed intake, not 5%/10% as-fed ration mass.
- Diets were formulated to be isoenergetic and balanced for digestible essential amino acids. Live larvae were fed separately with complementary pellets; meal and oil were incorporated into feed.
- FCR ranking reported: live larvae lowest, meal+oil next, meal-only/oil-only intermediate, control highest. Higher inclusion had lower FCR than lower inclusion. Exact treatment FCR means are not transcribed because the source reports the result graphically; all exact numeric FCR fields remain null.
- Mortality did not differ significantly by treatment (P=0.749), diet type (P=0.850), inclusion level (P=0.189), or interaction (P=0.474).

**Product-form laboratory data:** pooled live-larvae sample moisture 67.6%, true protein 39.2% of DM and crude fat 26.9% of DM. Moisture implies 32.4% DM. Derived conversion is 1 kg DM = 3.086 kg fresh larvae for this sample only. This is a sample-specific mass-balance observation, not a universal fresh-to-dry conversion. The paper reports true protein, not crude protein; do not relabel the value.

## 9. Brah et al. 2025 — live larvae dose per bird

**Source:** Brah et al., *International Journal of Poultry Science* 24 (2025), 85–90, DOI 10.3923/ijps.2025.85.90.

- 80 unsexed COBB 500 broilers starting at 21 days; 28-day trial; 20 batches of four birds; five replicate batches per treatment.
- Treatments: 0, 3, 6 or 9 g live BSF larvae per bird per day, supplied before the commercial feed.
- Feed intake and FCR were not significantly affected (P>0.05); live body weight and ADG increased significantly (P<0.05) with higher live-larvae dose. Empty gizzard weight was the only reported carcass/organ trait significantly affected.
- The accessible article page does not expose numeric treatment means for FCR, ADG or feed intake. Those values remain null. Do not convert grams/bird/day into a percentage of the ration without feed dry-matter intake.

This study is evidence for a separate live-larvae feeding method, not a meal-substitution formula or an economic saving.

## 10. Permana et al. 2024 — IPB Indonesian broiler performance and feed-cost case

**Source:** Permana et al., *Journal of Advanced Veterinary Research* 14(6) (2024), 959–963, Tables 1, 3 and 5. The study used BSF meal supplied by PT Biomagg Indonesia; larvae were harvested at 15 days, cleaned and oven-dried at 60°C for 12 hours.

- 200 Cobb broilers; four treatments; five replicates of ten birds; 35 days. Starter diet was common through day 21; treatment finisher diets ran from day 22 to 35.
- R0: 100% commercial finisher benchmark.
- R1: matched 0% BSF mixed-ration control (40% commercial finisher, 50% corn, 10% rice bran).
- R2: 7.5% BSF meal (32.5% commercial finisher, 50% corn, 10% rice bran).
- R3: 15% BSF meal (25% commercial finisher, 50% corn, 10% rice bran).

Use R1, not R0, as the matched control for the BSF substitution comparison.

| Treatment | BSF meal | FCR | Finisher feed cost | Total feed cost/bird | IOFCC |
|---|---:|---:|---:|---:|---:|
| R1 matched control | 0% | 1.66 | Rp5,804/kg | Rp21,043 | Rp4,324/kg live weight |
| R2 | 7.5% | 1.63 | Rp5,721/kg | Rp21,424 | Rp4,479/kg live weight |
| R3 | 15% | 1.58 | Rp5,638/kg | Rp20,505 | Rp4,804/kg live weight |

Relative to R1, R2 FCR is −0.03 (−1.81%) and R3 is −0.08 (−4.82%); the study reports no significant FCR effect (P>0.05). Finisher-feed cost/kg from the table is −1.43% (R2) and −2.86% (R3), while the article text reports −1.25% and −2.51%. Preserve the text/table discrepancy. Total feed cost per bird is not monotonic: R2 costs Rp381 (+1.81%) more than R1, while R3 costs Rp538 (−2.56%) less. This demonstrates why a lower finisher price/kg cannot be assumed to lower per-bird cost without including feed consumption.

IOFCC rises from Rp4,324/kg live weight at R1 to Rp4,479 (R2, +3.58%) and Rp4,804 (R3, +11.10%), but the abstract reports no significant treatment difference in IOFCC. IOFCC is income over feed and chick cost, not net farm profit.

**Critical economic assumption:** the authors assumed BSF meal price equal to soybean meal price because BSF production cost fluctuated and supply was limited. Therefore the apparent cost reduction is conditional on that assumption; it is not a verified BSF purchase price or an independent Indonesian market quotation. Do not transfer it into game HPP or a fixed BSF price.

## 11. Cross-study interpretation and limits

1. The studies do not establish one universal inclusion level. Udayana 2024 reports statistically separated outcomes at some levels; Udayana 2025 reports no significant BW gain/FCR effect and adverse mean trends; Andalas 2026 reports no significant intake/BWG/FCR effect under fish-meal substitution; the 2025 UB additive trial reports improved means at low additive levels; the 2026 Lithuania trial reports a poorer whole-trial FCR for 3% meal, with the 5% group statistically overlapping control; Dörper 2024 reports a favorable qualitative FCR ranking for live larvae and meal+oil on a DM basis; Brah 2025 reports live-larvae dose effects on BW/ADG but not FI/FCR; and Permana-IPB 2024 reports no significant FCR or IOFCC difference with a soybean-price assumption.
2. Udayana 2024 and 2025 use maggot flour/meal added to commercial rations; Andalas 2026 replaces a defined fish-meal share. These are different formulation interventions.
3. The Udayana 2024 and 2025 outcomes are per bird over their respective study/treatment periods; Andalas intake and gain are weekly per bird. They must not be directly pooled or ranked without a separately validated normalization model.
4. IOFC values are study-specific and depend on local feed cost, sale price and the study's economic boundary. They are not transferable as current game prices or profit parameters.
5. Nutrient evidence now includes study-specific defatted-meal laboratory analysis, an AME assay for defatted meal/full-fat meal/larvae fat, and a live-larvae pooled-sample moisture/protein/fat profile. Fresh larvae, meal, defatted meal, oil and meal+oil remain separate product forms. The 2025 UB study's rearing-media composition must not be mislabeled as larvae composition. None of these sources supplies a complete local batch-specific, digestible amino-acid-balanced production recipe.
6. No universal fresh-to-dry conversion, digestibility adjustment, amino-acid balancing, Indonesian BSF market price, local CAPEX/OPEX, mortality adjustment, carcass yield, or runtime FCR is inferred.

**Implementation gates:** `runtimeEligible=false`, `recipeEligible=false`, `gameParameterApproved=false`, and `crossStudyPoolingAllowed=false` for all trial comparisons. Inclusion percentages are experimental evidence levels only. No runtime price, HPP, feed BOM, ingredient ratio, FCR target or owner-approved game parameter is changed.

## Primary sources

- Mahardika, I. G. A., Umiarti, A. T., & Suarta, G. (2024). *Suplementasi Tepung Maggot Black Soldier Fly (BSF) dalam Ransum Komersial terhadap Peningkatan Performa Broiler*. Jurnal Peternakan Tropika, 12(4), 21–37. https://ojs.unud.ac.id/index.php/tropika/article/download/123707/58040
- Jalu, I. S., Suharsono, H., & Sumadi, I. K. (2025). *Performance of Broiler Chicken with Addition of Maggot Flour in Feed*. Buletin Veteriner Udayana, 17(4), 1285–1293. https://doi.org/10.24843/bulvet.2025.v17.i04.p15
- Rahmita, E., Nova, T. D., & Hellyward, J. (2026). *The Effect of BSF (Hermetia illucens) Maggot Meal in Diets on Broiler Performance and IOFC*. Andalasian Livestock, 3(2), 208–215. https://doi.org/10.25077/alive.v3.n2.p208-215.2026
- Sjofjan, O., et al. (2025). *Microwave-dried black soldier fly larvae enhance growth, intestinal health, and humoral immunity in broiler chickens: A functional feed approach*. Veterinary World, 18(7), 1840–1849. https://doi.org/10.14202/vetworld.2025.1840-1849
- Nutautaitė, M., et al. (2026). *Effects of black soldier fly (Hermetia illucens) larvae meal on growth performance, serum biochemical parameters, and intestinal characteristics in broiler chickens*. Frontiers in Animal Science. https://doi.org/10.3389/fanim.2026.2015084
- Chobanova, S., et al. (2024). *Metabolizable Energy Value of Fat and Meals Obtained from Black Soldier Fly Larvae (Hermetia illucens) for Broiler Chickens*. Poultry, 3(3), 298–306. https://doi.org/10.3390/poultry3030022
- Leipertz, M., Hogeveen, H., & Saatkamp, H. (2024). *Economic impact of inclusion of black soldier fly products in broiler diets: A comparison between conventional and higher animal welfare production systems in the Netherlands*. Poultry Science, 103(12), 104411. https://doi.org/10.1016/j.psj.2024.104411
- Dörper, A., Berman, H. M., Gort, G., van Harn, J., Dicke, M., & Veldkamp, T. (2024). *Effects of different black soldier fly larvae products on slow-growing broiler performance and carcass characteristics*. Poultry Science, 103(4), 103481. https://doi.org/10.1016/j.psj.2024.103481
- Brah, N., Moussa, H. O., Zounon, F., Abdoulaye, O., & Amadou, L. (2025). *Live Black Soldier Fly Larvae Ingestion In Broiler Chickens Growth Performance and Carcass Quality Characteristics*. International Journal of Poultry Science, 24, 85–90. https://doi.org/10.3923/ijps.2025.85.90
- Permana, I. G., Suci, D. M., Yuwono, A. S., Firdaus, Y., Mawarni, S. R., & Rosmalia, A. (2024). *Supplementing broiler diets with black soldier fly (Hermetia illucens) as a protein source: Performance, carcass traits, viscera organ, and economic perspectives*. Journal of Advanced Veterinary Research, 14(6), 959–963.

- Mahmoud, A. E., & Ravindran, V. (2025). *The apparent metabolisable energy and ileal amino digestibility of black soldier fly (Hermetia illucens) pre-pupae meal for broiler chickens*. British Poultry Science, 66(5), 695–702. https://doi.org/10.1080/00071668.2025.2467938
- Alafif, M. S., et al. (2025). *Assessment of apparent metabolizable energy, and ileal amino acid digestibility of full-fat black soldier fly larvae (Hermetia illucens) in broiler chickens*. Poultry Science, 104(10), 105506. https://doi.org/10.1016/j.psj.2025.105506
- Kaewtapee, C., et al. (2026). *Standardized Ileal Digestibility of Protein and Amino Acids in Black Soldier Fly Larvae and Duckweed in Broiler Chickens*. Animals, 16(3), 461. https://doi.org/10.3390/ani16030461
- Fitriana, A. R., et al. (2025). *Mapping the Potential of Organic Waste as a Bioconversion Substrate for Black Soldier Fly Larvae (BSFL) in Surabaya City and Sidoarjo Regency*. Jurnal Presipitasi, 22(3), 865–880. https://doi.org/10.14710/presipitasi.v22i3.865-880
- Kaewtapee, C., et al. (2025). *Evaluation of amino acid digestibility of black soldier fly larvae reared on different substrates in caecectomised laying hens*. Italian Journal of Animal Science, 24(1), 1189–1198. https://doi.org/10.1080/1828051X.2025.2505205
- Bonomini, M. G., Prandi, B., & Caligiani, A. (2024). *Black soldier fly (Hermetia illucens L.) whole and fractionated larvae: In vitro protein digestibility and effect of lipid and chitin removal*. Food Research International, 196, 115102. https://doi.org/10.1016/j.foodres.2024.115102
- Mungchu, A., et al. (2026). *Drying Kinetics, Apparent Moisture Diffusivity, and Energy Performance of Black Soldier Fly Larvae in a Rotating-Tray Hot-Air Dryer*. Insects, 17(10), 984. https://doi.org/10.3390/insects17100984

## 2.4 Chitin, substrate-dependent nutrient quality and drying-energy evidence

### Kaewtapee et al. 2025 — substrate-specific BSFL composition

A study using ten caecectomised laying hens compared BSFL reared on chicken feed, tofu residue, cassava pulp and pineapple peel. Estimated chitin was 48, 46, 42 and 59 g/kg DM respectively. Harvest ages were day 17 for chicken-feed/tofu-residue larvae, day 20 for cassava-pulp larvae and day 23 for pineapple-peel larvae. The average amino-acid digestibility difference between chicken-feed and pineapple-peel larvae was 8.2 percentage points; all amino acids except histidine differed significantly.

**Transfer restriction:** this is a laying-hen digestibility assay, not a broiler assay. Chitin is estimated rather than a direct quantitative chitin assay, and exact treatment-level amino-acid coefficients are not all present in the accessible abstract. It is evidence that substrate changes larval nutrient quality, not a direct broiler SID parameter.

### Bonomini et al. 2024 — in-vitro chitin fractionation

The INFOGEST simulated gastrointestinal digestion study reported 84.0% protein solubilization and 61.1% degree of hydrolysis for protein isolate, compared with 38.4% and 41.2% for the chitin-rich fraction. This supports treating chitin-rich fractions as a separate processing output, but it is not an in-vivo broiler digestibility coefficient and cannot be translated into a universal chitin penalty.

### Mungchu et al. 2026 — rotating-tray hot-air drying

A 12 kg batch dryer (six trays × 2 kg) was tested at 50/60/70 °C and 0/5/10 rpm, with three replicates per condition. Fresh larvae moisture was 64.83 ± 2.00% wet basis; the engineering endpoint was approximately 10% wet basis. Key comparisons:

| Condition | Drying time | Total electricity |
|---|---:|---:|
| 60 °C, 10 rpm | 10 h | 9.350 kWh |
| 70 °C, 10 rpm | 6.5 h | 9.328 kWh |

Specific energy consumption was 4.61 and 4.60 MJ/kg water removed, respectively. The 70 °C/10 rpm condition was fastest; 60 °C/10 rpm had nearly equivalent energy efficiency at a lower temperature.

**Transfer restriction:** these are equipment- and batch-specific engineering results. Microbial lethality, water activity, nutrient retention, digestibility, lipid oxidation and commercial feed suitability were not evaluated. No universal kWh/kg coefficient or safety approval is inferred.

## 2.5 Updated machine-readable research inventory

- Feeding trials: 8 (unchanged).
- Nutrient/digestibility studies: 6.
- Substrate mapping studies: 1.
- Processing-energy studies: 1.
- International model-based economic studies: 1.
- Canonical evidence registry: 125 source records / 0 recipes.

No chitin penalty coefficient, cross-species digestibility parameter, universal dryer energy rate, nutrient-balanced BOM, HPP, CAPEX or runtime parameter is promoted.


## 2.6 Source-internal AME/AMEn conflict — Alafif et al. 2025

A full-text check identified a material discrepancy not visible in the PubMed/ScienceDirect abstract transcription.

| Waste stream | Abstract AME | Abstract AMEn | Full-text AME | Full-text AMEn |
|---|---:|---:|---:|---:|
| A | 23.14 | 22.95 | 22.17 | 21.88 |
| H | 24.54 | 24.34 | 23.45 | 23.45 |
| L | 22.53 | 22.35 | 21.75 | 21.22 |

All values are MJ/kg dry matter. Sources: [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/40633322/), [publisher abstract](https://www.sciencedirect.com/science/article/pii/S0032579125007497), and [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12275109/), section “Apparent metabolizable energy”.

Full-text-minus-abstract differences are: stream A AME −0.97 / AMEn −1.07; H −1.09 / −0.89; L −0.78 / −1.13 MJ/kg DM. Both source locations are now retained separately in the research JSON and the existing AgroLivestockCostStructure nutrient evidence registry. No values are averaged, silently overwritten, or selected for feed calibration. This study's AME/AMEn calibration remains blocked pending publisher/author clarification. Reported amino-acid SID ranges remain separate; the energy discrepancy does not justify changing them.
