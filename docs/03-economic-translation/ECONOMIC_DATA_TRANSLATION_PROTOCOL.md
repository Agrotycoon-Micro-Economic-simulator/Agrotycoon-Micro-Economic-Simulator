# Agrotycoon — Economic Research-to-Game Data Translation Protocol

Status: OWNER-MANDATED WORKING CONTRACT  
Date: 2026-12-10  
Branch: `feat/production-tier-taxonomy`  
Scope: economic data completion before gameplay/design backlog activation

## 1. Owner directives — binding

1. Complete the economic data from upstream to downstream using the engines already built in this repository.
2. **Do not create a replacement engine or a new parallel engine.** Populate and connect existing modules and their existing data contracts. The evidence crosswalk is an existing module that must be filled and tested; it is not merely an audit note or a list of gaps.
3. Do not redesign the gameplay, UI, or deferred Library feature set during the data-maturation phase.
4. Preserve the user's real es-kelapa business benchmark permanently. It is an owner-supplied real-world reference, not a temporary game-balance assumption.
5. Document these instructions and every material implementation decision here and in `docs/AGENT_HANDOFF.md`, so a new chat/agent can continue without reinterpreting the project.
6. Research and game prices are separate layers. Never copy raw research prices directly into the game economy.

## 2. Authority and role of project materials

- **GitHub source code** is the authority for the currently built engine contracts, runtime behavior, IDs, script load order and tests.
- **GitHub research datasets/registers** preserve empirical observations and their provenance.
- **Library DOCX, images, videos, diagrams and owner calculations** are one source class among many. They may contain owner business records, manual calculations, design parameters, examples, hypotheses or conflicts; classify each claim by what it actually represents. They are not the sole evidence source, not automatically empirical observations, and not automatically runtime data. Triangulate with official statistics, local/international journals, field observations, market/supplier data, videos and social-media evidence where relevant.
- Implement deferred Library gameplay design only after the economic data maturity gate is satisfied, unless a specific design detail is required to correctly interpret a data record. This restriction does not prevent using Library material as one of several evidence/design inputs for economic translation.
- Never replace a verified GitHub research observation with an illustrative Library value. Never assume a Library example is a production-ready recipe or a verified market quote.

## 3. Three distinct economic-data layers

### 3.1 Research/evidence layer

Preserve source observations as facts, with at least:
- commodity identity and exact product form/grade;
- physical unit and denominator;
- market stage (farm-gate/producer, collector, wholesale, processor, retail/consumer);
- geography and geographic level;
- reference period, publication date and retrieval date where available;
- source publisher, document/table/page and URL;
- observation status (official, official projection, secondary report, derived, disputed, incomplete);
- evidence type: price, production/output, inventory/stock, demand/consumption, input cost, yield/productivity, loss, conversion, population/capacity, freight/toll, etc.

An annual production figure is not a daily stock. A production-cost observation is not a sale price. A consumer quote is not a producer quote. Liveweight is not carcass or retail meat. Gabah is not milled rice. Missing or incompatible evidence stays blocked and is labelled **butuh riset lanjutan**.

### 3.2 Translation/calibration layer

Translate evidence into game parameters using the existing `js/economic_price_translation.js` and the existing `js/commodity_evidence_crosswalk.js`. Do not create a competing translator.

For each supported commodity, the translation data must expose:
- the exact source observations and comparability contract;
- an independently defined game anchor (or an explicit unresolved-anchor status);
- a regional factor where a comparable regional observation exists;
- quality/product-form, logistics and market-stage adjustments only where evidence or a separately labelled game-design parameter supports them;
- translated game initial price and translated game lower/upper bounds;
- transformation formula, factor values, source lineage and approval status.

The game lower/upper bounds are **translated game parameters**, not copied research minima/maxima. The translation may use a game anchor and explicit conversion/design factors, but every factor must be visible and testable. Do not silently use a generic sector multiplier as empirical evidence. Do not approve a legacy `basePrice` as a final independent anchor without an explicit owner/design decision and recorded status.

If a source has only one annual observation, output, cost or an incompatible product form, do not present it as a complete empirical regional range. Preserve the observed fact and its limitation. A game-specific parameter may still be calibrated from multiple complementary evidence classes or a clearly stated game design objective if the evidence-to-parameter method is documented, the result is classified as `game_parameter` (not an empirical observation), uncertainty and sensitivity are stated, and the required owner approval gate is satisfied. If no defensible derivation exists, keep the parameter blocked rather than fabricate it.

### 3.3 Live simulation layer

After initial game data and bounds are stable, the existing simulation engines may move prices through their own mechanics: supply and demand, production capacity, consumption, inventory, quality, spoilage, trade, logistics, competition and order-book execution.

Later dynamic drivers include inflation, disaster, disease, war, government procurement/release/import/export, regulation/tax/subsidy, stock intervention, company finance and shares/equity. These are live simulation drivers, not substitutes for missing baseline evidence. Do not activate them as arbitrary price multipliers merely to make the data appear complete.

## 4. Why prices differ by region

The game must represent regional differences through traceable factors, not an unexplained province multiplier. Candidate determinants to research and quantify include:

1. Local production volume, productivity, producer density and seasonal harvest calendar.
2. Local supply-demand balance, household and non-household demand, feed/seed/processing requirements and substitution.
3. Product variety, grade, moisture, freshness, size, processing form and quality acceptance.
4. Distance from production area to collection point, processor, wholesale market and retail market.
5. Freight mode, vehicle capacity, fuel price, toll, ferry/port charges, route condition and route availability.
6. Storage, cold chain, electricity, handling, spoilage, shrinkage and time-to-market.
7. Market structure, number of intermediaries, competition, market concentration and producer/wholesale/retail margins.
8. Regional taxes, levies, subsidies, price controls, import restrictions and public stock releases.
9. Local purchasing power and the timing/composition of household and business demand.

An observed regional price ratio combines several of these factors. It is **not** a causal decomposition. Do not claim, for example, that a 20% regional price gap is caused by freight alone unless freight and other components are separately measured. Record causal attribution as unresolved until evidence supports it.

For missing provincial price cells: use an official nearest-region reference only when the existing research fallback rules permit it; label it **derived**, retain the source region and method, and never call it a direct provincial observation. The existing Jakarta fallback markup ceiling of 30% applies only under the documented nearest-region fallback condition; it is not a universal Jakarta price multiplier.

## 5. Permanent es-kelapa reference — do not modify

The user's real coconut/ice-coconut business is the permanent reference case for correct upstream-to-downstream data separation. It is not to be recalibrated from national coconut statistics or overwritten by game balancing.

Preserve the owner-specified facts:
- direct whole-coconut retail at the owner's real stall: Rp13,000;
- no tengkulak sales in this real-business reference;
- no coconut milk product;
- 1 litre syrup is approximately 50 portions, using approximately one spoon per glass;
- harvest labor is Rp500 per coconut;
- example stock: 200 coconuts valued at Rp700,000 using Rp3,500 per coconut;
- example harvest labor for those 200 coconuts: Rp50,000, separate from the inventory value;
- coconut acquisition/production HPP must remain separate from ice, sugar/syrup, cup, water and other retail inputs;
- inventory acquisition, harvest labor, processing inputs, packaging, spoilage, finished goods and sales must remain separately identifiable.

Additional owner reference constants already present in `js/data.js` and to be preserved:
- es kelapa selling price Rp5,000/glass; one coconut yields four glasses;
- one ice bag Rp20,000 for approximately 40 portions;
- approximately 1 L palm-sugar syrup batch Rp20,000 for 50 portions (Rp400/portion); water and cooking fuel are not included in this syrup reference;
- cup pack Rp15,000 for 50 cups (Rp300/cup);
- mini refrigerator Rp2,000,000 with capacity reference 200;
- existing coconut yield/cycle reference: ordinary tree 20 coconuts/month, super tree 30/month; 30-day cycle and 1,080-day maturity. These are owner/game benchmark inputs, not national empirical averages.

The example states 200 coconuts × Rp3,500 = Rp700,000 inventory and Rp50,000 harvest labor separately. There is an arithmetic reconciliation issue with the separate Rp500-per-coconut labor constant: 200 × Rp500 = Rp100,000, not Rp50,000. Preserve both owner-provided records without silently changing either. Treat the example's Rp50,000 as its own stated amount until the owner clarifies its quantity/scope. Do not force the example to reconcile by changing the per-coconut labor value.

The game has a separate tengkulak pathway in its design/data. That pathway is not evidence that the owner's real es-kelapa stall sells through tengkulak; do not apply it to the owner benchmark. Likewise, the absence of coconut milk in the owner reference does not prohibit a separately designed future game chain, but no coconut-milk recipe is authorized by this benchmark.

These values are owner-provided real-business data and must be stored with owner-defined provenance. Do not convert them into national empirical statistics. If the runtime currently has a conflicting legacy coconut chain (for example a tengkulak route or a single combined input cost), do not silently overwrite it; record the discrepancy and correct only the data mapping while preserving save compatibility and the owner benchmark.

## 6. Existing engines to populate — no replacements

Use the existing modules and contracts, including:
- `js/commodities.js`: runtime commodity catalogue, current game anchors/bands, market-unit references, agronomy and commodity-economics records;
- `js/real_economic_data.js`: empirical research/source datasets;
- `js/commodity_evidence_crosswalk.js`: per-commodity source/evidence map, typed evidence, price-evidence status, regional observations and translation gates;
- `js/economic_price_translation.js`: research-to-game transformation and comparability checks;
- `js/commodity_transformation.js`: recipes, input/output quantities, production plans, yield and byproducts;
- `js/unit_economics.js`: input cost, labor, overhead, CAPEX, depreciation and unit economics;
- `js/commodity_storage.js`: shelf life and condition-dependent loss;
- `js/logistics_cost_engine.js`, `js/market_reference.js`, `js/market_chain.js` and `js/market_engine.js`: route costs, market stages, delivered costs and live market pricing;
- `js/national_economy.js`, `js/background_economy.js` and existing demand/stock modules: aggregate supply, demand and regional flows;
- existing accounting/inventory modules and their tests.

Do not add a new price engine, recipe engine, logistics engine, regional economy engine, or parallel commodity registry. Extend existing contracts only when necessary and document why. Data-only completion is preferred when the existing contract already supports the required field.

## 7. Crosswalk completion contract

The crosswalk must cover every current runtime commodity ID and make evidence distinctions explicit:
- source keys must resolve to actual keys in `REAL_ECONOMIC_DATA`;
- evidence types must distinguish price from production, demand, costs, capacity and input evidence;
- price stage and product form must be explicit;
- regional price observations must preserve the published period, unit, stage and exact source cell;
- regional ratios must be calculated only against the same commodity, unit, stage and period;
- missing data must be visible, not filled with invented values;
- translation readiness requires comparable price evidence, valid unit/product-form contract, an approved game anchor and complete translation parameters;
- a row having any empirical evidence does not automatically mean it has usable price evidence;
- output/production coverage does not imply recipe, HPP or physical-inventory conversion approval.

The runtime 60-item catalogue and the owner's canonical 60-item Library inventory are not yet identical. Preserve owner rows, product forms and save IDs. Do not claim canonical inventory completion from 60/60 runtime coverage.

## 8. Data maturity gate and work order

A commodity chain is not complete merely because it has a name, base price or output quantity. Required completion, where applicable:
1. identity, product form, grade and transaction unit;
2. research provenance and comparable price evidence;
3. regional production, supply, demand and price observations;
4. upstream inputs and physical input quantities;
5. production capacity, cycle time, labor, yield and loss;
6. processing recipes, input/output ratios, byproducts and waste;
7. storage and quality degradation by commodity and condition;
8. route, freight, toll, fuel, handling and distribution loss;
9. game anchor, regional/quality/logistics/market translation factors and translated initial floor/ceiling;
10. inventory, HPP, revenue, margin and accounting integration;
11. regression tests for source integrity, unit consistency, arithmetic and engine integration.

Work from upstream to downstream and from evidence-rich commodity groups to less-covered groups. Do not activate unsupported physical conversion or translation. Track exact blockers per commodity and source.

## 9. Change control and handoff

- Work only on the confirmed branch `feat/production-tier-taxonomy`.
- Re-fetch current branch HEAD and target-file SHA before every write.
- Never modify `main`; no new branch, merge, cherry-pick, reset or force-push without explicit permission.
- `peta.html` is a sandbox; do not modify it or `js/map_engine.js`.
- Run targeted tests and inspect actual GitHub Actions results after commits. Do not claim CI success from an earlier commit.
- Update this protocol and `docs/AGENT_HANDOFF.md` after material owner instructions or architecture changes.
- At the end of each work segment, report files changed, exact commit/HEAD, tests and CI status, completed data, blockers and next executable task.


## 10. First regional translation implementation — 2026-12-10

The existing translator is now loaded before the existing crosswalk in `index.html`. The crosswalk calls `AgroEconomicPriceTranslation`; it does not duplicate the translator or create another price engine.

For the six columns in the official Bapanas 2025 regional table (jagung, kedelai, bawang merah, bawang putih, cabai merah and cabai rawit), the crosswalk:
- preserves each exact provincial observation and national reference;
- calculates regional factor = provincial observation / national reference, with matching commodity, unit, market stage and period;
- uses the current `COMMODITIES[].basePrice` only as a **preview anchor**, without changing that parameter or approving it;
- translates the observed provincial min/max factor into a game preview floor/ceiling around that anchor;
- translates each observed province into a separate game initial-price preview;
- labels the result `translated_preview_pending_game_anchor_approval` and `runtimePriceApplied:false`;
- retains nearest-region fallback cells separately as derived, never as official observations.

Coverage notes:
- The exact table has six commodity columns; other commodities do not inherit these price factors.
- The existing research fallback records add five derived maize cells and one derived soybean cell. These remain visibly derived.
- DKI Jakarta's maize fallback uses West Java as its reference, with 0% markup applied and a 30% cap recorded. Since this series is a producer-stage JPK quote, the consumer/retail uplift is not applied to it.
- The translated regional price factor is a combined observed outcome. It does not prove the contribution of freight, supply, demand or any other single cause.
- Existing market-engine bands are not overwritten by this preview. Runtime integration is deferred until anchor and data approval gates pass.


## 11. Existing market-stage bridge and regional supply evidence — 2026-12-10

The existing `market_reference.js` is now loaded before `commodity_evidence_crosswalk.js`. The crosswalk consumes `AgroMarketReferences.getObservations()` for each catalog ID. This reuses the already-built market-stage bridge and preserves:
- owner-verified field prices;
- official current/historical observations;
- game parameters;
- derived nearest-region fallbacks;
- null/missing stages.

These statuses are not interchangeable. In particular, an owner-verified coconut transaction is not a national research quote, and a game parameter is not an empirical price. The crosswalk stores market-stage observations and a per-commodity status summary without overwriting market prices or HPP.

The crosswalk also exposes regional supply evidence already present in `REAL_ECONOMIC_DATA`, including:
- paddy GKG annual production by all 38 provinces;
- maize JPK-KA14 provisional annual production for 37 provinces, with DKI Jakarta explicitly null;
- horticulture annual production for the three provinces currently represented in that source table;
- plantation production for seven mapped crops across 38 provinces;
- livestock annual product output and standing population by province;
- poultry standing population, preserving DKI unavailable cells;
- aquaculture annual output by province for exact mapped species.

These series are supply-side evidence, not daily available stock, daily harvest, NPC order volume or physical inventory conversion. Product form and unit remain attached to every series. Annual output must not be divided by 365 or injected into daily supply without a validated harvest calendar, post-harvest loss and marketable-stock model.

The test suite now loads the existing `data.js`, `market_engine.js`, `market_chain.js`, `market_prices.js`, `market_reference.js`, translator and crosswalk in runtime order. It protects the owner es-kelapa constants (Rp13,000 whole coconut, Rp500 harvest labor per coconut, Rp5,000 per glass, four glasses per coconut, ice/syrup/cup/fridge references) and verifies that research translation previews do not apply to live market prices.

**Owner-example arithmetic discrepancy:** 200 coconuts × Rp3,500 = Rp700,000 inventory is consistent. Rp500 per coconut × 200 = Rp100,000, while the separately stated owner example says Rp50,000 harvest labor. Both records are preserved; do not silently change either. The example's quantity/scope requires owner clarification before it is used as a calculated labor total.


## 12. Historical BPS 2024 producer-price regional extremes added

A further official source has been ingested into `REAL_ECONOMIC_DATA.bpsProducerPriceExtremes2024` and mapped through the existing crosswalk. BPS publication 06200.25011 (catalogue 7103012), released 22 April 2025, reports 2024 rural producer prices monthly by province for food crops, horticulture and smallholder estate crops. Coverage is 37 provinces, excluding DKI Jakarta.

Official publication page:
`https://www.bps.go.id/id/publication/2025/04/22/67c2e8e76bac46931c0a0f80/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2024.html`

The extracted BPS publication tables/highlights contain these published national annual averages and regional extremes (source unit normalized to Rp/kg where the publication uses Rp/100 kg):

| Commodity | National average (Rp/kg) | Highest province (Rp/kg) | Lowest province (Rp/kg) |
|---|---:|---:|---:|
| Cassava | 4,825.51 | Papua Pegunungan 13,437.46 | Lampung 1,832.24 |
| Loose maize | 5,909.36 | Maluku 9,433.49 | Lampung 3,694.49 |
| Shallot | 31,673.45 | Papua Tengah 76,072.70 | Jawa Barat 18,571.43 |
| Tomato | 11,954.63 | Papua Tengah 35,173.87 | Bali 5,753.63 |
| Papaya | 5,310.75 | Papua Barat 11,657.69 | Bengkulu 2,192.08 |
| Tangerine/siam orange | 11,802.01 | Papua Pegunungan 35,495.10 | Sulawesi Selatan 6,066.57 |
| Rubber | 9,301.00 | Sulawesi Selatan 11,053.00 | Jawa Tengah 8,041.00 |
| Oil palm | 2,104.81 | Sulawesi Tenggara 2,791.42 | Banten 1,339.69 |

Important constraints:
- Only the published high and low province observations are stored for these eight commodities; this is **not** a full 37-province matrix.
- `Rp/100 kg` to `Rp/kg` uses a monetary unit scaling factor of 0.01; this is not a physical inventory conversion.
- These are 2024 annual producer-price references, not consumer/retail prices and not current 2026 market quotes.
- Product grade, moisture, exact form or market-stage equivalence is unresolved for several rows. Therefore `translationEligibility:false` remains explicit; do not use them to set game bands until the existing comparability and anchor gates are satisfied.
- DKI is not part of this BPS rural producer-price survey. Do not infer a DKI price.
- High/low regional variation is observed; its causal decomposition into local supply, demand, logistics, quality and market structure is not contained in these highlights.
- These historical coconut-sector observations must never replace or reprice the protected owner es-kelapa benchmark. The owner reference remains the controlling game example for that chain.


## 13. BPS 2024 livestock/fishery producer-price evidence

A second BPS publication is now mapped into the same historical regional price evidence contract:
- Publication: `Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2024`, catalogue 7103013, publication 06200.25012, released 22 April 2025.
- Official source: `https://www.bps.go.id/id/publication/2025/04/22/a193ac1aa4e9cb09fbd82001/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2024.html`.
- Livestock subsector coverage: 37 provinces, excluding DKI Jakarta. Fishery coverage: 38 provinces.
- The publication states that commodity prices are collected from 2–3 respondents per commodity per province; it explicitly notes that striking inter-provincial price differences may reflect differences in product quality.

Published annual producer-price highlights now preserved:
- Cattle: national Rp19,009,894/head (standard 250 kg); high Papua Tengah Rp29,792,579/head; low Nusa Tenggara Timur Rp10,014,991/head.
- Broiler: national Rp52,111/head (standard 1.5 kg); high Papua Selatan Rp121,193/head; low DI Yogyakarta Rp26,607/head.
- Tilapia: high Papua Tengah Rp70,808/kg; low Lampung Rp25,202/kg; no national annual reference copied from the chart, so no regional factor is calculated.
- Giant gourami: high Papua Barat Rp94,026/kg; low Sumatera Selatan Rp30,225/kg; no national annual reference copied from the chart, so no regional factor is calculated.

Preserve cattle and broiler prices in their published per-head standard-weight units. Do not silently convert these into Rp/kg or compare them to carcass/meat prices. The tilapia and gourami high/low points are only two regional extremes; they are not a full provincial matrix. All four records remain blocked from game translation pending comparable product form, grade, unit and game-anchor review.

The BPS quality caveat is a documented possible explanation for regional price differences. It does not establish that quality alone caused the observed gap; local production, demand, logistics and market structure still require separate evidence.


## 14. Latest BPS 2025 producer-price publications — extraction pending

As of 2026-12-10, BPS has released newer 2025 producer-price publications on 24 April 2026:
- Food crops, horticulture and smallholder estate crops 2025, publication 06200.26010, catalogue 7103012, 37 provinces excluding DKI: `https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html`.
- Livestock and fishery 2025, publication 06200.26009, catalogue 7103013, livestock 37 provinces and fisheries 38 provinces: `https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html`.

These are the latest official annual producer-price publications identified in this work. Their publication metadata is recorded in `REAL_ECONOMIC_DATA.bpsProducerPrice2025PublicationIndex`, but numeric 2025 tables have **not** yet been ingested. Do not label 2024 observations as the latest available data and do not claim 2025 numeric price coverage until the source tables are extracted, checked for product form/unit/stage and mapped into the existing crosswalk.

Next research priority is to extract annual provincial averages from the 2025 publications for all runtime-matching commodities, preserving null cells, survey coverage, product quality, standard head weights and market stage. Then reconcile 2025 producer prices with Bapanas consumer prices and the existing market-stage references without mixing those stages.


## 15. Existing regional cost-driver references and owner benchmark exposed in crosswalk

The active crosswalk now attaches existing regional cost-driver evidence:
- `fuelPriceSnapshots`: province-to-region fuel price groups, period and source status. The current snapshot is a secondary report of official Pertamina prices, not a live API.
- `tollSegments`: exact official segment tariffs and vehicle classes already present in the data. Coverage is partial; an unlisted route is missing evidence, not a zero toll.
- `fertilizerSubsidyHET`: eligible-user/eligible-commodity prices only; not a general open-market fertilizer price.
- `feedPrices`: feed input-price references for livestock; these do not supply recipe quantities or FCR.

These values are attached as potential cost drivers. They are not automatically summed into every commodity price. Route, vehicle, distance, fuel use, toll class, handling and commodity-specific recipe quantities must be evaluated through the existing logistics and unit-economics engines. The evidence does not by itself prove the causal share of a regional price gap.

The crosswalk also exposes the permanent owner es-kelapa benchmark as a protected owner-data object, separate from national research and translated commodity prices. It includes the current real business constants, packaging/ice/syrup references, the refrigerator reference and the separately stated 200-coconut example. Regression tests protect this object and assert that no translated game band is generated for the protected coconut row.


## 16. Full provincial Kementan producer-price matrices — 2020–2024

The existing crosswalk and translator now use the 2024 column of the Pusdatin Kementerian Pertanian publication **Statistik Harga Komoditas Pertanian 2025**. The publication cites BPS as the source for provincial producer-price tables. Source PDF:
`https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf`

The runtime dataset `REAL_ECONOMIC_DATA.kementanProducerPrices2024` preserves five annual columns (2020–2024) for each extracted province and the national average. Current full provincial producer-price matrices:

| Commodity | Table | Unit | 2024 national average | Non-null provinces | Missing cells |
|---|---:|---|---:|---:|---:|
| Jagung pipilan | 2.2 | Rp/kg | 5,909 | 33/37 | 4 |
| Kacang hijau | 2.3 | Rp/kg | 20,438 | 30/37 | 7 |
| Kacang kedelai | 2.4 | Rp/kg | 12,280 | 19/37 | 18 |
| Kacang tanah | 2.5 | Rp/kg | 20,525 | 37/37 | 0 |
| Ketela pohon/ubi kayu | 2.6 | Rp/kg | 4,826 | 37/37 | 0 |
| Ketela rambat/ubi jalar | 2.7 | Rp/kg | 6,401 | 37/37 | 0 |
| Bawang merah | 2.8 | Rp/kg | 31,673 | 34/37 | 3 |
| Bawang putih | 2.9 | Rp/kg | 37,287 | 24/37 | 13 |
| Bayam | 2.10 | Rp/kg | 7,682 | 37/37 | 0 |
| Cabai merah | 2.12 | Rp/kg | 38,943 | 36/37 | 1 |
| Cabai rawit | 2.13 | Rp/kg | 45,698 | 37/37 | 0 |
| Kacang panjang | 2.14 | Rp/kg | 7,857 | 37/37 | 0 |
| Kangkung | 2.15 | Rp/kg | 6,578 | 36/37 | 1 |
| Kentang | 2.16 | Rp/kg | 16,790 | 31/37 | 6 |
| Mentimun | 2.17 | Rp/kg | 6,411 | 36/37 | 1 |
| Kubis | 2.18 | Rp/kg | 10,372 | 32/37 | 5 |
| Terong panjang | 2.19 | Rp/kg | 7,701 | 37/37 | 0 |
| Tomat sayur | 2.20 | Rp/kg | 11,955 | 37/37 | 0 |
| Wortel | 2.21 | Rp/kg | 13,071 | 27/37 | 10 |
| Jeruk | 2.22 | Rp/kg | 11,802 | 37/37 | 0 |
| Pepaya | 2.24 | Rp/kg | 5,311 | 36/37 | 1 |
| Semangka | 2.28 | Rp/kg | 8,309 | 22/37 | 15 |
| Kelapa tua belum dikupas | 2.29 | Rp/butir | 3,422 | 36/37 | 1 |
| Kelapa sawit | 2.30 | Rp/kg | 2,105 | 21/37 | 16 |
| Karet getah tebal | 2.31 | Rp/kg | 9,301 | 19/37 | 18 |
| Kopi robusta | 2.32 | Rp/kg | 38,789 | 22/37 | 15 |
| Kakao | 2.33 | Rp/kg | 47,270 | 30/37 | 7 |
| Mangga | 2.23 | Rp/kg | 14,607 | 33/37 | 4 |
| Pisang Ambon | 2.25 | Rp/sisir | 10,790 | 37/37 | 0 |
| Sapi potong hidup | 2.38 | Rp/kg berat hidup | 76,040 | 37/37 | 0 |
| Lada/merica | 2.34 | Rp/kg | 80,189 | 19/37 | 18 |
| Kambing hidup | 2.40 | Rp/kg berat hidup | 137,258 | 33/37 | 4 |
| Ayam hidup (subtype generic) | 2.42 | Rp/kg berat hidup | 34,741 | 35/37 | 2 |
| Itik/bebek hidup | 2.43 | Rp/kg | 54,231 | 36/37 | 1 |

The table coverage is 37 provinces and excludes DKI Jakarta. The 34 runtime-mapped matrices currently contain 1,087 non-null 2024 provincial observations; all 2020–2024 annual history is retained. The same source also has five records not mapped to the current runtime 60: cengkeh biji kering (table 2.35, 26 observations), pala (2.36, 18), kemiri (2.37, 21), telur ayam ras (2.44, 37), and telur ayam buras (2.45, 35). Those 137 observations are preserved in the crosswalk's `unmappedResearchRecords` with explicit `unmapped_runtime_id` status; no runtime IDs are added. All unavailable cells remain null; no nearest-province or national imputation is applied to these matrices. The source uses Rp/kg and the producer stage. Product grade/moisture details remain attached as caveats where the publication does not specify them. Table 2.19 is specifically long eggplant; it is stored for research but its translated preview is blocked because the runtime catalog ID is generic terong.

For 25 of the 34 runtime-mapped matrices, the existing `economic_price_translation.js` now generates a separate **producer-stage preview**. Nine matrices remain translation-blocked for explicit reasons: terong panjang (product-form mismatch), kelapa tua (protected owner es-kelapa benchmark), kelapa sawit (TBS/other traded form not verified), karet getah tebal (not yet matched to runtime generic karet), kopi robusta (variety not matched to runtime generic kopi), ayam hidup (source subtype not verified as broiler), bebek (game-anchor magnitude/unit not reconciled), mangga (source table contains extreme values requiring review), pisang Ambon (product form differs from generic runtime pisang). Lada/merica (table 2.34) is now mapped to the existing runtime `lada` ID; it has 19 direct 2024 provincial observations and 18 published nulls. The source prints 37 numbered rows but repeats Papua Pegunungan at rows 36–37; the repeated row is preserved as null and not interpreted as an extra province. The five unmapped research-only records are not translated. Semangka is preview-eligible using its 22 published 2024 provincial observations; its 15 null provinces remain unfilled.
- provincial factor = province's 2024 annual producer price / national 2024 annual producer price;
- translated provincial game preview = existing game `basePrice` × provincial factor;
- translated game floor/ceiling = existing game anchor × observed minimum/maximum provincial factor;
- the 2020–2024 provincial history is retained for trend analysis;
- `runtimePriceApplied:false`; game anchors and their market-stage alignment remain pending approval.

These producer-stage previews are distinct from Bapanas 2025 consumer-price observations. Where both exist (shallot, garlic, red chili, bird's-eye chili), they must not be collapsed into one price. For corn, the 2024 Kementan producer series and 2025 Bapanas JPK producer quote remain separate period/product-form observations; moisture comparability is not assumed.

The kelapa tua producer-price matrix is retained in Rp/butir as separate historical research only; it cannot recalibrate the permanent owner es-kelapa reference. Oil-palm and thick-rubber producer matrices are also retained without translation until the runtime traded forms are verified. Robusta coffee is blocked until variety alignment; cocoa, liveweight cattle and goats use separate relative regional previews. Cattle source table converts per-head observations to Rp/kg using 250 kg/head; the game anchor is Rp/ternak. Goat source uses 20 kg/head and the same per-head anchor concept. Translation uses only dimensionless province/national factors, never an absolute Rp/kg-to-Rp/ternak copy or conversion. Generic chicken source data is retained but not translated until broiler subtype is confirmed; duck is retained but blocked until its game anchor is reconciled. Egg tables 2.44 and 2.45 are research-only because the runtime catalog contains live laying hens, not separate egg-product IDs. The 2024 matrices demonstrate real regional variation but do not identify the causal contribution of production, demand, quality, freight or market structure. The source PDF contains additional producer-price tables; the next expansion should extract other runtime-matching commodities from the same publication, preserving all nulls and product forms.

## 11. Owner clarification — multi-source evidence and game calibration (2026-12-25)

This section clarifies the evidence boundary without deleting historical records or weakening source-quality controls.

1. **No single-source monopoly.** DOCX and other Library files are one input among many. Research intake must actively add current official datasets, peer-reviewed local and international studies, field/business observations, market and supplier evidence, and relevant video/social-media demonstrations. Use vidIQ or platform discovery only to find candidate material; verify the underlying claim independently where the claim warrants it.
2. **Claim-level source classification.** Classify records as applicable: `empirical_observation`, `official_statistic`, `owner_business_record`, `owner_manual_calculation`, `owner_design_parameter`, `technical_demonstration`, `secondary_claim`, `derived_indicator`, `game_parameter`, or `runtime_state`. Preserve original wording/value/formula and never relabel a target, estimate, advertisement, or demonstration as a measured fact.
3. **Triangulation.** Compare source definitions, period, geography, species/variety, process, scale, product form, actor/tier, unit, denominator, quality and market stage. Keep contradictory observations side by side; document why a record is included, excluded, or assigned lower confidence. Do not average incomparable records.
4. **Authorized game translation.** The owner explicitly permits game parameters to differ from real-world observations when they are derived from relevant evidence. The existing translator/crosswalk may derive game base/floor/ceiling, regional factors, production/cost/yield/capacity/risk parameters using explicit formulas and traceable source inputs. This is calibration, not empirical imputation. Record the game objective, formula, coefficients, source lineage, uncertainty/sensitivity, confidence, approval, version and runtime gate.
5. **NULL boundary.** A missing empirical fact remains NULL. A separately derived game parameter may be populated only when there is a defensible evidence-backed method; it must never be written back as if it were the missing empirical fact. If evidence is inadequate, leave that parameter blocked and mark `butuh riset lanjutan`.
6. **Update cadence.** Add newly published and materially updated datasets to the evidence register. Preserve historical vintages; do not overwrite source snapshots. Recompute only affected translations and tests, and record whether new evidence changes the parameter or merely strengthens confidence.
7. **Scope of indicators.** Translation is not limited to price. It includes physical input/output and mass balance, yield, mortality, FCR, quality/grade, labor, energy, water, land, capacity, equipment/CAPEX, depreciation, maintenance, logistics, losses, byproducts, fixed/variable cost, working capital, financing, margin, market stage and risk wherever relevant.
8. **Existing-engine-only rule.** Extend the current `economic_price_translation`, `commodity_evidence_crosswalk`, recipe registry, unit economics, production, inventory, accounting, market, inflation, government/fiscal and national-economy modules. Do not create a replacement translator or a parallel simulation engine.

## 12. Research update intake — 2026-12-25

The following newly located sources are research leads to register and verify at claim/table level, not automatic runtime parameters:

- BPS, *Livestock in Figures 2025*, released 9 January 2026: population, production, consumption, supply-demand, trade and livestock price series. https://www.bps.go.id/en/publication/2026/01/09/50771bc6f5761886458558ba/peternakan-dalam-angka-2025.html
- BPS, *The Large and Small Livestock Establishment Statistics 2025*, released 15 July 2026: establishment profiles, workers, livestock, production costs and revenue for 2025. https://www.bps.go.id/en/publication/2026/07/15/41554c1b1cd7c338a3caf69d/statistik-perusahaan-peternakan-ternak-besar-dan-ternak-kecil-2025.html
- BPS, *Agricultural Producer Price Statistics of Food Crops, Horticulture, and Smallholder Estate Crops Subsectors 2025*, released 24 April 2026: monthly producer prices in rural areas across 37 provinces (DKI Jakarta excluded). https://www.bps.go.id/en/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html
- BPS, *Agricultural Producer Price Statistics of Animal Husbandry and Fishery Subsector 2025*, released 24 April 2026: monthly rural producer prices across 38 provinces. https://www.bps.go.id/en/publication/2026/04/24/471c9fc5982e7c8927c362f8/agricultural-producer-price-statistics-of-animal-husbandry-and-fishery-subsector-2025.html
- Rahmita et al. (2026), BSF maggot meal substitution in broiler diets, DOI 10.25077/alive.v3.n2.p208-215.2026: experimental feed intake, weight gain, FCR and IOFC for the study's specific treatment/batch. https://alive.lppm.unand.ac.id/index.php/alive/article/view/70
- Mahardika et al. (2026), feasibility and marketing of BSF-based poultry feed, EDUFORTECH 11(1):14–26: reported 50 kg/day case, HPP, price, BEP, NPV, IRR and payback; single case study requiring full-method and cost-boundary review. https://ejournal.upi.edu/index.php/edufortech/article/view/89435

Extraction requirements: obtain the full official tables/article text; capture exact page/table, row, period, geography, unit, product/species, denominator, process and limitations. Keep publication metadata distinct from numeric observation records. No figures from these sources are promoted until that extraction and validation is complete.


## 2026-12-25 — generic calibration evidence and runtime approval hardening

The generic evidence-to-game preview accepts only empirical/source-backed classes: official observations/statistics, empirical observations, derived source/indicators, owner business records/manual calculations, technical demonstrations and secondary claims. Owner design parameters and experimental assumptions are not weighted as empirical evidence; they belong in the separately declared design/calibration inputs and remain labelled as such. Runtime eligibility requires all three: `ownerApproved === true`, a non-empty decision/approval reference (`approvalId`), and the exact runtime gate `approved_parameter`. A boolean alone or legacy boolean gate cannot promote a preview. This is a code-level guard, not proof that an approval record exists; downstream integration must resolve the approval ID against the decision/approval registry before runtime activation.


## 2026-12-25 — UTP area normalization and feedmill purchase-stage translation

The BPS SEP 2024 UTP dataset is now linked to source record BPS-SEP-2024-UTP-CROP-COST (9 table-specific claims). The existing Crosswalk produces a research-only normalized cost/yield preview for four exact runtime IDs by scaling per-hectare values to the catalogue's 4 m² crop area. This is a unit-basis translation only; it is not an empirical HPP per kg, not a game-cost factor, and not a runtime approval. BPS-published cost/kg remains independent from the ratio of national aggregate cost to aggregate yield. Preserve both because they differ and have distinct aggregation/denominator semantics.

The same dataset fills missing productivity and cost components for cabai hijau and productivity for cabai merah keriting, but does not map either into generic red-chili runtime IDs. Coconut's UTP per-100-tree denominator is not converted to hectares or 4 m², and the owner-locked D-001 coconut benchmark is untouched.

SIJAGUNG September 2026 is bridged into AgroMarketReferences at processorPurchase for jagung, preserving KA 14%, the national quote, and four source region groups. It is historical/reference-only; getStageQuote excludes historical rows by default, and no endogenous price, stock, or HPP is overwritten. SPORA dashboard feed prices with no explicit unit remain displayed raw values only (pricePerKg:null, unit:null, blocked_missing_explicit_unit).

Existing Kementan 2024 producer-price matrices (34 mapped commodity matrices, 1,087 provincial observations) continue to produce translated price previews only where product form and unit gates pass. They remain translated_preview_pending_game_anchor_approval; translationReadyCount remains zero. The legacy basePrice values are not treated as owner-approved runtime anchors.
