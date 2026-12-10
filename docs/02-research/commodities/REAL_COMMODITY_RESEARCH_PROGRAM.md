

## 2026-10-24 — UTP/UPB/UTL separation gate and extraction queue

The official BPS technical notes confirm that SEP 2024 has three separate holding strata (UTP, UPB, UTL) and different frame/design treatment. UTP is surveyed with stratified two-stage sampling; the limited, identified UPB list frame is enumerated completely. Therefore, preserve stratum identity in every observation and do not combine the strata into a single comparable unit-economics record without explicit methodological qualification.

Current livestock work closes UTP tables 2.2–2.10 where recorded, with Table 2.10 broiler arithmetic still unresolved. The next research step is to capture UPB Tables 3.1–3.6 and UTL Table 4.1 from the official 2024 livestock publication with the original printed page, production unit/denominator, product stage, production value, cost, income and cost components. A web-indexed snippet or a table title alone is not sufficient evidence. Keep missing values null; do not infer farm cycle, FCR, mortality, liveweight or local Tier recipes from annual aggregate totals. No runtime promotion until source and model gates are met.
# Real Commodity Research Program — Master Blueprint First

Status: research specification created on 2026-10-18. No commodity prices, yields, costs, recipes, or profitability values are finalized by this document. Research proceeds in owner-requested order: all Tier 1 nodes first, then all Tier 2 nodes, then Tier 3 and Tier 4 transformation routes.

## 1. Controlling blueprint and interpretation

The controlling commercial-chain blueprint is the owner's Library file `Agrotycoon file blueprint/harga komoditi.docx`, especially its "Tabel 50 komoditi final" (pages 38–42) and the earlier commodity-by-commodity calculations. It lists 60 commodities after adding mining/energy (pages 42–45). The owner-validated coconut business model remains the reference pattern for how each chain is costed, but coconut's values are not copied to unrelated commodities.

Use the owner's commercial tier meanings from `docs/02-research/commodities/COMMODITY_CHAIN_TIER_STANDARD.md`:
- **Tier 1:** primary producer / farm, pond, livestock operation, plantation, mine or raw-material source.
- **Tier 2:** collector, tengkulak, first distributor, wholesaler, mill or intermediate market stage as appropriate to that commodity.
- **Tier 3:** retail, lapak, food service or first directly saleable processed product.
- **Tier 4:** further processed/manufactured product and verified by-product/recovery route.

This is a **commercial value-chain tier**. It is separate from the game's production-transformation taxonomy in `js/production_tiers.js` (Mentah, Semi-olahan, Industri, Spesialisasi Nasional). Every record must store both dimensions separately where relevant: `marketStage` and `productionTier`.

## 2. Blueprint inventory to research

### I. Pangan and horticulture (1–24)
1. Kelapa Super
2. Kelapa Biasa
3. Padi
4. Jagung
5. Cabai Rawit
6. Bawang Merah
7. Kentang
8. Tomat
9. Ketela Rambat / Ubi Jalar
10. Singkong
11. Pisang
12. Mangga
13. Kedelai
14. Pepaya
15. Kacang Tanah
16. Kubis / Kol
17. Wortel
18. Buncis
19. Timun
20. Jambu Biji
21. Bawang Putih
22. Porang
23. Jahe Merah
24. Pisang Cavendish

### II. Peternakan and perikanan (25–36)
25. Ayam Petelur
26. Ayam Pedaging
27. Sapi Potong
28. Sapi Perah
29. Kambing
30. Lele
31. Udang
32. Nila
33. Telur Bebek
34. Ikan Tuna
35. Ikan Bandeng
36. Ayam Kampung (Daging)

### III. Perkebunan and rempah (37–50)
37. Kopi Robusta
38. Kopi Arabika
39. Kakao
40. Sawit / TBS
41. Cengkeh
42. Pala
43. Vanili Kering
44. Tebu
45. Teh Pucuk Basah
46. Lada Putih
47. Lada Hitam
48. Karet / Lateks
49. Cokelat Olahan
50. Gula Aren Cair

### IV. Pertambangan and energy (51–60)
51. Bijih Besi
52. Batu Bara
53. Emas
54. Nikel
55. Bauksit
56. Gas Alam Cair (LNG)
57. Minyak Mentah
58. Plastik / bahan baku
59. Semen
60. Tembaga

The original blueprint includes example Coin-profit figures, crop cycles, yields and margins. Those are **hypotheses/owner game-design inputs until independently verified**, not automatically real-world facts. The existing figures must not be presented as "real data" merely because they are written in the blueprint. Retain the original values in the source document; create separate research-backed records and reconcile discrepancies explicitly.

## 3. Required research sequence

### Phase A — Tier 1 for all 60 commodities
Research farmgate/producer/source data before downstream stages:
- producer selling price and transaction basis (farmgate, live weight, wet/dry, grade, variety, quality);
- production yield and cycle duration for the stated scale, geography and method;
- input bill: seed/seedling/DOC/fingerling/stock, feed, fertilizer, pesticides/medicine, water, electricity/fuel, labor, land rent, machinery, maintenance and mortality/losses;
- production infrastructure and biological/physical constraints (soil, climate, pond/cage stocking density, feed conversion ratio, animal housing/temperature/ventilation/biosecurity, water quality, mine grade/recovery/energy and permit requirements);
- harvest, post-harvest, storage and unsold/waste rate;
- fixed capital and depreciation separately from variable cost.

### Phase B — Tier 2 for all 60 commodities
For each real intermediary node, collect actual purchase and sale price at the same period/geography/grade, plus freight, loading/unloading, sorting, drying/milling, packaging, cold chain, shrinkage, financing, fees, taxes and payment terms. A Tier 2 price is not automatically a percentage markup over Tier 1.

### Phase C — Tier 3 and Tier 4 for all viable routes
For each retail/food-service/manufacturing/by-product route:
- source-backed recipe or mass-balance / conversion yield;
- exact input quantity and grade, water, energy/heat, labor, packaging, sanitation, machinery and throughput/capacity;
- product and by-product yields, quality loss, shelf life, rejection rate, waste handling and verified market demand;
- retail/processor sale prices for comparable unit, package, quality and geography;
- capex, maintenance, depreciation, compliance, distribution and working-capital costs;
- distinguish gross revenue, contribution margin, operating profit, net profit and opportunity-adjusted profit.
Do not assume a residue has positive value or is free input. Food safety, animal-feed safety and environmental compliance must be evidenced for each recovery route.

## 4. Source hierarchy and evidence protocol

Use multiple independent evidence classes for each commodity, not just national averages:
1. **Direct primary evidence:** dated producer/farmer/farm, livestock keeper, fisher/aquaculture operator, collector, market trader, mill, processor, retailer or cooperative price sheet, invoice, field interview or publicly documented business records. Record exact source, date, location, unit and quality. If the owner supplies an invoice/receipt, keep it labeled owner-provided.
2. **Official local/sector data:** provincial/district agricultural services, market price boards, plantation price decisions, fisheries services, SPORA/Ministry of Agriculture, Bapanas, BPS, Ministry of Energy and Mineral Resources, Ministry of Industry, official procurement/auction/stock exchange data, depending on the commodity.
3. **Research and extension:** Indonesian university research, peer-reviewed agronomy/animal science/aquaculture/mining/process engineering papers, government technical guides and cost-of-production studies.
4. **Commercial corroboration:** dated trader listings, processor quotations, marketplace listings and supplier catalogues. Use as corroboration, not as proof of a completed transaction or producer cost.

For every observation preserve:
- `commodityId`, `marketStage`, `productionTier` (if applicable), product form/grade, quantity and unit;
- value, currency, price type (actual transaction, official observation, quotation, asking price, administered price);
- source URL/document and named publisher/person/business (where publicly available);
- observation date, period, geography, farm/market/processor stage;
- methods, sample size, uncertainty/range, tax/shipping inclusion and access date;
- evidence class: `official_observation`, `direct_business_observation`, `research_observation`, `derived_from_source`, `game_parameter`, or `experimental_assumption`.

Never merge incomparable units or stages. Convert only with a documented formula and source-backed yield. Keep point estimate and observed range separately. Record contradictions instead of averaging them blindly. No source or unknown cost/yield = `null`, not zero. A price source does not prove cost, yield or profit. Profit may only be calculated after the complete cost and output balance is supported.

## 5. Initial source leads verified during reconnaissance (2026-10-18)

- BPS, *Statistik Harga Produsen Pertanian Subsektor Tanaman Pangan, Hortikultura, dan Tanaman Perkebunan Rakyat 2025*, released 24 April 2026. Monthly producer prices for food crops, horticulture and smallholder plantations across 37 provinces (DKI excluded): https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html
- Bapanas, *Rata-rata Harga Pangan Bulanan Tingkat Produsen Nasional*: monthly farmgate/producers for selected crops, livestock and staples; use exact period and product stage, not as current price by default: https://data.badanpangan.go.id/datasetpublications/3iw/rata-rata-harga-pangan-bulanan-produsen-nasional
- Kementan Ditjen PKH, SPORA feed production/price system. Reconnaissance page exposes feed prices and series for broiler/layer stages; verify the exact observation period before use: https://simpakan.ditjenpkh.pertanian.go.id/spora/backend/web/site/landing
- Kementan, 6 March 2026 report of SPORA feed prices: BR1 average Rp8,010/kg, BR0 Rp8,451/kg, BR2 Rp7,967/kg, layer P3 Rp6,803/kg and layer concentrate KP3 Rp7,735/kg, with stated producer-plant samples. These are dated feed-manufacturer averages, not a universal farm-delivered price: https://ditjenpkh.pertanian.go.id/index.php/berita/harga-pakan-terpantau-turun-kementan-biaya-produksi-peternak-diharapkan-lebih-efisien
- Kementan Hortikultura field report quoting a farmer in Langensari, Bandung Barat: reported capital Rp80–100 million and production cost Rp15–18 thousand/kg for red curly chili under that local context; treat as a named/local report requiring date/season and methodology confirmation, not a national cost: https://hortikultura.pertanian.go.id/bandung-barat-penyangga-cabai-merah-keriting-jabodetabek/
- BPS producer-price annual publication should be used alongside the local farm/market/processor evidence, not as the only source. For aquaculture, mines, factories and processed foods, find sector-specific source families; do not extrapolate crop-price sources to them.

## 6. Coconut master blueprint as the reference method, not universal values

Preserve `docs/01-governance/ES_KELAPA_OWNER_BENCHMARK.md` exactly for owner-entered values: whole coconut sold direct Rp13,000/butir, es kelapa Rp5,000/glass, 4 glasses per coconut, no milk, syrup allowance Rp20,000 per approximately 1 L batch/50 servings, ice Rp20,000/40 portions, cup Rp15,000/50 pieces. The current listed non-coconut consumables subtotal is Rp1,200/glass; four glasses yield Rp20,000 revenue and a Rp7,000 uplift over direct whole-fruit sale before consumables; after the listed four-serving consumables, the comparison subtotal is Rp2,200 before coconut opportunity cost, labor, water, fuel, spoilage, transport, utilities and fixed costs. This is **not net profit**. Do not overwrite the owner price with national coconut averages.

Use the same calculation discipline for every commodity: compare like-for-like product, quantify conversion yield and loss, count all relevant costs once, include internal-input opportunity cost for integrated chains, and do not publish a profit value when required evidence is incomplete.

## 7. Research gate before any data is written as final

A commodity-stage record may be marked `verified` only when:
- at least one direct/sector primary source and one independent corroborating source are present where realistically available;
- date, geography, grade/form, stage and unit are known;
- all calculations reconcile and units/mass balance are checked;
- feed/fertilizer/energy/labor/infrastructure and losses relevant to the production method are represented;
- uncertainty and conflicting observations are recorded;
- source-backed cost/yield coverage is sufficient for the specific claim. Price-only evidence may verify a price observation, never full profitability.

Use statuses `researching`, `price_observed`, `cost_yield_partial`, `economics_reconciled`, `verified_for_game`, and `blocked_missing_evidence`. No tier is "complete" just because every row has a number.

## 8. Work log

- 2026-10-18: read the repository tier contracts and owner coconut benchmark, inspected the complete 60-commodity owner blueprint, and confirmed that many values in the blueprint are labeled assumptions or lack primary citations. Do not ingest those values as verified real data.
- 2026-10-18: initial source reconnaissance located BPS producer prices, Bapanas producer price series, Kementan SPORA feed prices and one local horticulture farmer report. This is a source map, not completed per-commodity research.
- Next: audit and source Tier 1 for commodities 1–60. Store evidence observations in a separate research registry and do not change game prices until each relevant source and calculation is reviewed. Then move to Tier 2, followed by Tier 3/4.


## Work log update — dated price extraction and livestock/feed source triangulation (2026-10-19)

- Extracted January 2026 Bapanas producer-price observations for GKP paddy, GKG at mill, medium/premium rice at mill, dry shelled maize, dry soybean, curly/big/bird's-eye red chili, shallot, live cattle and eggs. Values and stage/unit caveats are recorded in `docs/02-research/commodities/REAL_COMMODITY_TIER1_RESEARCH.md`; these are national averages from selected representative respondents, not direct invoices or full economics.
- Added the separate BPS 2025 livestock/fisheries producer-price publication (38 provinces, monthly) as a source family, and recorded Kementan's March 2026 sampled feed-mill prices by phase. Feed factory averages are not treated as delivered farm costs.
- Critical data-quality issue: Bapanas table metadata/labels for poultry may not be consistent across page views. Before importing the broiler observation into a machine-readable registry, verify the original CSV/XLSX field unit and whether the observation is per bird or per kg live weight. No silent unit conversion.
- Tier 1 remains incomplete across the 60-commodity blueprint. Direct operator/farmer/trader evidence and full input-yield-cost accounting are still missing for many rows. No game balance or owner-locked coconut values changed.


## Work log update — direct producer/operator and technical evidence (2026-10-19)

- Added commodity-specific source observations to the Tier 1 ledger: named tomato farmer Pangalengan (1 ha, reported Rp100.8m cost, 40t yield, Rp3,000/kg price; historical and incomplete ledger); Candi Mulyo/Wonosari coffee grower-group report (cherry-to-green-bean conversion and separate robusta/arabica price contexts); KKP operator testimony on catfish feed/FCR; KKP technical study for catfish FCR and cycle duration; KKP biofloc project-scale cost scope; and the official SIPASBUN provincial TBS pricing portal.
- Explicitly preserved context differences and uncertainty: none of these observations is treated as a current universal value. Tomat reported gross revenue/cost arithmetic reconciles to Rp19.2m before unreported costs, approximately the article's Rp19m claim. Coffee cherry and green-bean stages remain distinct. Catfish earthen-pond experimental data are not merged with biofloc commercial-scale costs. TBS portal did not return a stable numeric value, so none was invented.
- Tier 1 remains incomplete; no final margin or game value changed. Continue source-by-source coverage for all 60 commodities before Tier 2, then Tier 3/4.


## Work log update — additional producer and production-system evidence (2026-10-19)

- Added a second source-research tranche to the Tier 1 ledger covering a local 2025 rice budget document and a separate 2023 rice-cost study; a Kementan-quoted tomato grower; regulated broiler DOC price stages; phase-specific March 2026 feed-mill averages and a 3,500–5,000-bird layer-farm context; a Demak feed operator/buyer testimony plus KKP catfish technical and biofloc cases; an Indramayu tilapia operator and KKP biofloc planning table; 2024–2025 coffee averages plus a Central Java coffee cooperative's post-harvest case; and the oil-palm provincial TBS price portal and June 2026 policy context.
- Reconciliation safeguards: rice budgets have different year/population and are not averaged; feed mill prices are not farm-delivered prices; DOC loco-factory and farm-level regulated values remain separate; catfish earthen pond and biofloc systems remain separate; tilapia gross/cost arithmetic is shown explicitly and not promoted to verified net profit; coffee cherry and green bean are not merged; TBS current price remains blank until a stable provincial period row is extracted.
- Research-only update. No commodity price/cost/yield/recipe/margin or owner-locked coconut game parameter changed. Tier 1 remains incomplete for all 60 commodities. Continue with source-specific rows and triangulation; do not advance to Tier 2/3/4 final values until Tier 1 is reconciled.


## Work log update — horticulture source triangulation tranche (2026-10-19)

- Added commodity-specific source notes for shallot: Brebes producer price vs Jakarta wholesale-market observation and seed-grown vs bulb-seed yield comparison; red bird's-eye chili: direct farmer-reported glut/grade-sensitive farmgate price plus a distinct one-hectare rainy-season input budget and a separate PM-999 contract-budget example; potato: reported 120-day yield/cost/farmgate-price range; porang: literature-review yield/price/cost ranges with a primary-study traceability warning.
- Key quality flags: the onion prices are dated and stage-specific; the chili price crash was for mixed unsorted grade; the two chili budgets are not comparable; porang review values must be traced to original studies and its profit claims recalculated. None is treated as a current universal game price or verified net margin.
- Research-only documentation update; no game data, recipes, costs, yields or owner-locked coconut parameters changed. Tier 1 across all 60 commodities remains incomplete. Continue primary source extraction and reconcile all cost/yield/grade/stage dimensions before Tier 2/3/4.


## Work log update — soybean, cassava, ginger and animal/aquaculture dependencies (2026-10-19)

- Added a supervised soybean technology package (79 farmers/24 ha, specific variety/season, 2.7 t/ha average and Rp7.726m/ha modeled cost) and separately recorded a 2026 farmgate price policy context; they are not merged into one observed margin.
- Added cassava price/discount evidence: a 2025 industrial purchase reference alongside reported factory deductions of 15–38%, plus a September 2026 Lampung-centre price report. Added a red-ginger grower-reported cost/yield/assumed-price scenario and explicitly flagged a second repository cost table for visual verification because extracted rows are garbled.
- Added dairy-farm feed/forage/water/labor/infrastructure dependency evidence and a KKP milkfish operator cost/output case with explicit missing cycle/capex/land context.
- No game balance values or coconut benchmark changed. Tier 1 remains incomplete; do not infer current prices, complete net profit, or move to Tier 2/3/4 final values from partial evidence.


## Work log update — mining and energy benchmark mapping (2026-10-19)

- Added official March 2026 HBA coal quality-indexed reference prices; January 2026 nickel HMA benchmark with explicit warning that it is metal benchmark, not nickel-ore HPM; September 2026 ICP crude-oil benchmark; and LNG/industrial-gas source mapping distinguishing upstream gas, liquefied LNG, plant-gate gas and export/regasified routes.
- Set explicit blocked/source-needed status for iron ore, gold, bauxite, copper, generic plastics and cement until product form/grade and producer-gate transaction data are located. No mine-gate price or margin was inferred from a metal/energy benchmark.
- Research-only documentation update; no game values or coconut benchmark changed. Tier 1 remains incomplete for the full 60-commodity blueprint; all mining/manufacturing rows need product-node definitions, quality basis and complete costs before Tier 2/3/4.


## Work log update — Bapanas metadata/unit audit (2026-10-19)

- Rechecked the Bapanas producer-price page metadata and visible table. The metadata's unit description for poultry conflicts with the row label/value: chicken is shown as “Rp/Ekor Hidup” (Rp22,971/bird for January 2026), while generic metadata says Rp/kg live weight for cattle/chicken. The chicken observation is quarantined from canonical per-kg use until the original CSV/XLSX schema and calculation are verified.
- Confirmed that the currently visible series runs through January 2026; do not describe it as October 2026 current price. Documented the visible January 2026 observations and dataset method/validity date in the Tier 1 ledger.
- No game data changed. Tier 1 remains in progress; continue raw-file validation and source matching.


## Work log update — vaname shrimp farm variation and downside evidence (2026-10-19)

- Added three KKP-linked sources for vaname grow-out: a Cianjur farm observed in 2025 (99% survival, FCR 1.53; full economics still to extract), a Bangka Selatan farm cycle reporting loss/R/C 0.65 with disease, water-quality and SOP issues, and a West Sumatra company-scale financial abstract whose periods/scales/totals need reconciliation.
- Key design constraint: shrimp economics must include biosecurity, water quality, disease/mortality, aeration, FCR, seed quality and financing; a high selling price does not guarantee a positive cycle. Do not average success and failure cases or turn abstracts into a universal margin.
- No game parameters changed. Tier 1 remains incomplete for the 60-commodity blueprint.


## 2026-10-19 research checkpoint — carrots, Cavendish, tuna and goat operator evidence

- Added source-backed notes to `docs/02-research/commodities/REAL_COMMODITY_TIER1_RESEARCH.md` (ledger update commit recorded in the Git history) for: a Banjarnegara carrot-glut case with farmer-reported prices below production cost; Cavendish yield and sale-price observations from a primary-data farm study (profit figures quarantined due arithmetic inconsistencies); named tuna species landing prices and a separate Biak cooperative first-sale/cold-chain case; and a Pangandaran goat farmer's reported liveweight-price downturn with feed/housing/labor cost pressure.
- Source links are embedded per commodity in the research ledger. The evidence is deliberately kept as dated/local observations and not merged into a synthetic current price or universal margin.
- No runtime game code, commodity parameters, recipes, yield/cost/margin assumptions, or owner-locked coconut benchmark changed. Tier 1 for all 60 commodities remains incomplete; Tier 2/3/4 remain gated until Tier 1 is reconciled.
- Next: audit the original Cavendish study's cost/revenue tables; extract producer costs and cycle data for remaining food, livestock/fisheries, plantation, and mining/energy rows; then proceed through Tier 2 and Tier 3/4 in the controlling blueprint order.


## Work log update — porang farm and value-chain triangulation (2026-10-19)

- Added four distinct source records to the Tier 1 research ledger: a 2026 Caraka Tani/ITB cooperative value-chain case based on fieldwork in Garut (2024–2025), a 2025 Ponorogo farm-survey abstract, a 2024 East Lombok survey abstract, and a 2025 Rembang thesis abstract. The source URLs and reported units/periods are documented in the ledger.
- Reconciliation flags: the studies report substantially different cost/revenue outcomes and are not pooled; one cooperative paper's printed profit equation appears reversed, and its payback/IRR/NPV/initial investment require cash-flow-table reconciliation. Two journal pages were inaccessible in this pass, so their values remain abstract-level only.
- Porang status remains cost_yield_partial / not verified for game. Next evidence work is to inspect full tables, confirm planting-material type and cycle, yield/area basis, labor and input costs, and buyer grade/price terms.
- No game values changed. Tier 1 remains incomplete across the 60-item inventory.


## Work log update — source-book arithmetic and unit-scope audit (2026-10-19)

- Reviewed extracted text and tables from the full harga komoditi.docx and data peternakan dan pertanian.docx. The owner's 60-item list is retained as the controlling inventory, not as verified data.
- Flagged the table's claim that all tier values are real-world net profit divided by 1,000: some source calculations are gross contribution before omitted restaurant operating expenses. The mining/energy extension explicitly uses a universal 25% NPM assumption and revenue values adjusted to achieve desired profits; these are game-only hypotheses, not evidence-backed producer economics.
- Flagged mixed units/scales/years, inconsistent tier counts and mixed product-node types (raw commodities and manufactured products), and animal/crop profit calculations that need source-level arithmetic reconciliation.
- Do not import these values into runtime registry. No game values changed. Continue evidence-led Tier 1 source work and preserve unknowns as null/blocked.


## Work log update — runtime catalogue vs owner inventory crosswalk (2026-10-19)

- Reviewed all 60 entries in `js/commodities.js` and compared against the owner's 60-item blueprint. Lists differ: runtime has generic kelapa plus extra produce/livestock/fish; owner inventory has separate kelapa super/biasa, porang/Cavendish/tuna/bandeng, chocolate/sugar palm and mining/energy nodes. This must be reconciled before claiming all 60 owner commodities are implemented.
- Do not silently replace commodity IDs because saves/UI/transactions may depend on them. Next deliverable is a crosswalk (owner row, runtime ID, research row, transformation node, evidence status) and backward-compatible save migration plan.
- Legacy `COMMODITY_ECONOMICS.kelapa.processed` conflicts with owner benchmark (Rp13,000 price, 1 coconut per glass, Rp2,500 other costs vs Rp5,000/glass, 4 glasses/coconut, Rp1,200 listed consumables/glass). It is not used by the reviewed market page/known runtime paths; quarantine until usage is confirmed and regression-tested. No values changed.


## Work log update — canonical 60-item crosswalk (2026-10-19)

- Added `docs/03-economic-translation/COMMODITY_INVENTORY_CROSSWALK.md`, mapping every owner inventory row to runtime ID candidates and marking exact/partial/generic-collision/product-form-mismatch/missing status.
- Do not interpret the runtime catalogue's 60-row count as coverage of the owner's 60-item list. Several owner nodes are missing, while some runtime IDs are generic aliases for multiple owner rows. Stable IDs and save migrations must be designed before aligning lists.
- No runtime values changed. Crosswalk commit: `170275b7cc05c2f19eb4e8c5f06c5a29c491bfc7`.


## Work log update — Gula Aren Cair source triangulation (2026-10-19)

- Owner row #50 now has separate source records for sugar-palm sap farm economics (Riau, 2025 publication), molded-sugar yield (Lampung, 2022), liquid-sugar processor economics (Bulukumba, 2026 publication) and a local UMKM optimization model (Hariang, 2025).
- Do not pool the studies: raw sap vs molded sugar vs liquid sugar are different nodes. Two arithmetic/scope mismatches are flagged in the ledger; exact package unit, Brix, yield, energy, labor, shelf-life and sale-channel evidence remain required.
- Row remains cost_yield_partial, not verified for game. No game values changed.


## Work log update — clove source triangulation (2026-10-19)

- Added official Kementan Clove Outlook 2025 productivity context, BPS 2025 producer-price source family, 2025 Pasuruan and Gowa farm-economics studies, and an IPB 2025 East Java productivity observation.
- No single yield/margin adopted: abstract labels and period bases conflict, and East Java productivity differs materially from national estimates. Extract monthly BPS clove prices and full paper tables before clearing Tier 1.
- Cengkeh status remains cost_yield_partial; no game values changed.


## Work log update — cengkeh annual producer-price extraction (2026-10-19)

- Extracted 2014–2023 annual national and Maluku/South Sulawesi producer-price rows for dry clove flower from Kementan Pusdatin Outlook Cengkeh 2025 (BPS-derived). Values are stored in the research ledger with source URL and unit.
- Monthly 2025 BPS observations remain pending. Annual historical prices are not current quotes; farm cost/yield and harvest-season basis still require reconciliation.


## Work log update — Pala Tier 1 evidence triage (2026-10-19)

- Identified BPS 2025 monthly producer-price publication and Kementan/provincial plantation-statistics tables as official source families for nutmeg price and production context.
- Exact BPS nutmeg price rows and official production/area table values have not yet been extracted. No numerical farmgate price, yield, or cost is asserted from search snippets alone.
- Product-form reconciliation (fresh fruit vs seed in shell vs dried kernel vs mace) is required before comparing prices or calculating processing yields. Row #42 remains cost_yield_partial; no game values changed.


## Work log update — pala official historical producer prices extracted (2026-10-19)

- Extracted Kementan Pusdatin *Statistik Harga Komoditas Pertanian 2025*, Table 2.36 (BPS-sourced), annual nutmeg producer prices for 2020–2024, in Rp/kg. National averages: 41,569; 44,827; 52,093; 53,610; 56,540. Selected 2024 observations: Maluku 83,071; Maluku Utara 81,011; Papua Barat 81,988; Banten 77,083; Jawa Tengah 70,270; Sumatera Barat 63,558.
- Historical annual prices are not current 2026 quotes. Product-form/grade basis still requires verification; provincial production, area/yield and cost ledger are incomplete. Row #42 remains cost_yield_partial; no game values changed.


## Work log update — pala historical market price series (2026-10-19)

- Extracted the official Ditjenbun/SIPASBUN annual domestic-market average for dried nutmeg seed: Rp41,072/kg (2020), Rp47,132 (2021), Rp51,291 (2022), Rp53,178 (2023), Rp58,019 (2024), Rp50,852 (2025). Source: *Laporan Kinerja Ditjenbun 2025*, Table 35, https://ditjenbun.pertanian.go.id/template/uploads/2026/03/LAKIN-DITJENBUN-2025.pdf.
- This is a dried-seed domestic-market average, not a farmgate quote and not comparable to fresh-fruit or mace prices. 2025 fell 12.35% vs 2024 based on annual averages. Do not use as Tier 1 price without a source-backed market-stage reconciliation.
- Pala remains cost_yield_partial; no game parameters changed.


## Work log update — Pala official production context (2026-10-19)

- Added Ditjen Perkebunan 2025 performance report as an official production/productivity source: https://ditjenbun.pertanian.go.id/template/uploads/2026/03/LAKIN-DITJENBUN-2025.pdf. Reported production: 38,150 t (2020), 41,444 t (2023), 39,558 t (2024), 39,573 t (2025); productivity 447 kg/ha (2020) and 373 kg/ha (2025), about -16.6%.
- Official production basis is dried nutmeg seed. Productivity must use mature producing area (TM), not total planted area. This does not establish farm-level costs or prices; exact BPS nutmeg producer-price rows remain pending.
- Row #42 remains cost_yield_partial / not verified for game. No runtime values changed.


## Owner direction update — 60-commodity bulk audit (2026-10-19)

Owner correction: do not process commodities as a one-at-a-time sequence. Use a single coordinated evidence matrix covering all 60 owner-listed rows, extracting shared datasets in parallel and recording row-specific gaps without blocking the rest. The operational matrix is `docs/02-research/commodities/COMMODITY_60_BULK_AUDIT.md` (commit `026e64956ed8cff56a6e089f0c089e09016e1104`). It includes all 60 names, shared official source bundles, unit/form gates, and initial evidence status. This is a bulk coverage baseline, not a claim that all 60 rows have complete unit economics.

Bulk sources prioritized: BPS 2025 producer prices for food/horticulture/estate crops; BPS 2025 producer prices for livestock/fishery; BPS SEP 2024 costs for the subset actually surveyed; Kementan Statistik Pertanian 2025; and separate ESDM/official industry sources for mining, energy, and manufacturing. Each row must retain source, period, geography, unit, grade, product form, cost coverage and confidence. No guessed numbers and no runtime parameter changes until evidence is reconciled.

## 2026-10-20 — BPS SEP 2024 bulk extraction checkpoint

Bulk extraction progress: the BPS SEP 2024 crop/estate publication was opened and table-level values were extracted for paddy (Table 2.1, printed p.15), dry shelled maize (2.2, p.16), shallot (2.3, p.17), cayenne pepper/rawit (2.7, p.21), oil-palm fresh fruit bunches (2.8, p.22), rubber latex (2.9, p.23), and generic fresh coconut (2.10, p.24). The source supplies producer price per output unit, total production cost, cost per unit and productivity for each table. The detailed records and limitations are in docs/02-research/commodities/COMMODITY_60_BULK_AUDIT.md and docs/02-research/commodities/COMMODITY_60_BULK_DATA_REGISTER.md.

These 7 tables map to 6 directly comparable owner rows (#3, #4, #5, #6, #40, #48); generic coconut is only partial for #1/#2 because cultivar is not separated and the table's price is per kg, not the owner's direct-sale price per butir. Product-form notes: GKP paddy, dry shelled maize, shallot bulbs with leaves, fresh rawit, palm TBS/FFB, rubber latex and fresh coconut. Price and cost values remain 2024 survey averages, not 2025 market prices. BPS notes some cost/subsidy imputations are not yet estimated, so no row qualifies as a complete net-profit model.

BPS 2025 crop-price PDF (19.36 MB) could not be extracted because the download endpoint returned a cache miss; BPS 2025 livestock/fishery PDF (16.32 MB) exceeded the web extractor's >10 MiB limit. SEP livestock/fishery table-level extraction remains pending. No runtime values or IDs changed; no tests run.

Updated counts: inventory 60/60; official source families identified 7; price observations 36 (29 prior Bapanas entries + 7 SEP table-level prices); exact cost metrics 14; exact productivity metrics 7; 6 rows with directly comparable output-unit/farm-stage table evidence; 12 rows with some price evidence if generic coconut rows are included; 6 rows still lack a matched row-level cost/yield bundle; complete economic models 0; economically verified 0; runtime approvals 0.

Next bulk actions: (1) obtain a locally accessible copy of the two BPS 2025 producer-price PDFs and extract all applicable tables in one pass; (2) extract SEP livestock and fisheries tables if accessible; (3) index SEP commodity coverage before assigning cost/yield to owner rows; (4) continue Kementan production/yield evidence and row-level gap mapping. Do not claim the 60 rows are completed.


## BPS SEP livestock follow-up — reporting-period and source-access gate (2026-10-24)

- Rechecked the official BPS publication page and its download link. The publication metadata confirms catalogue 5301012, publication 05200.25001, release 24 January 2025, and the scope as livestock business-cost structure by agricultural holding type. The linked PDF request still returns a web-extractor cache-miss in this continuation, so no new UPB/UTL numeric values were transcribed from snippets.
- Official BPS fieldwork manual search result clarifies a critical period-basis distinction: UPB figures refer to calendar year 2023, while UTL figures refer to 1 June 2023–31 May 2024. Preserve those periods in the register; do not label all strata as the same 2024 reference period or compare differences as pure scale effects.
- The manual describes costs as goods/services actually purchased/paid and used during the period, with specific exceptions for imputed unpaid labor and own/free land rent. This scope matters when comparing published cost totals to a game model that separately values owner labor or land.
- UTP Table 2.10 broiler discrepancy remains unresolved. UPB Tables 3.1–3.6 and UTL Table 4.1 remain queued pending direct table extraction/visual QA. No values guessed, no runtime promotion, no owner-locked coconut benchmark changes, and no tests run (no local checkout).
- Sources: official publication page https://www.bps.go.id/id/publication/2025/01/24/52f47865afe337fd047404a8/hasil-survei-ekonomi-pertanian-sep-2024-subsektor-peternakan.html ; BPS *Pedoman Survei Ekonomi Pertanian 2024* UPB/UTL fieldwork manual (search-indexed copy; use as methodology reference, not as numeric table source).


## Cross-subsector official-source indexing — fisheries SEP 2024 (2026-10-24)

- Identified and verified the official BPS publication *Hasil Survei Ekonomi Pertanian (SEP) 2024 Subsektor Perikanan*: catalogue 5401009, publication 05200.25002, released 23 January 2025, file listed as 6.94 MB. The publication describes cost structure by commodity and agricultural holding type. Official page: https://www.bps.go.id/id/publication/2025/01/23/9d6edb0cfc82283e01d19a77/hasil-survei-ekonomi-pertanian-sep-2024-subsektor-perikanan.html.
- This is a valid additional source family for the 60-row bulk crosswalk where the owner inventory includes fisheries/aquaculture commodities. This step only indexes the source; no fisheries numeric rows were extracted, and no commodity is promoted to verified based on metadata alone.
- Next extraction must capture each table's holding stratum, period, species/product form, output unit, production value, cost, published income, feed/seed/fry and other cost categories, plus table/page reference. Keep capture fisheries distinct from aquaculture and do not infer cycle/FCR from aggregate costs.
- The official livestock PDF download remains blocked by a cache-miss in this tool pass; broiler Table 2.10 and UPB/UTL livestock tables remain unresolved. No runtime promotion; no owner-locked coconut changes; tests not run.


## 2026-10-24 — BPS aquaculture output/value batch added

Added a shared BPS 2024 aquaculture production/value crosswalk for ten categories: patin, lele, nila, ikan mas, kakap, bandeng, rumput laut, kerapu, udang, and other fish. Source tables are published separately in tonnes and thousand rupiah, with a combined province × commodity table also available. The register records national-row values and a calculated implied Rp/kg ratio, explicitly marked as a cross-check rather than a transaction price.

This is useful shared output/value evidence for matching exact owner-listed aquaculture rows, but it is not unit economics: no costs, profit, farm-stage price, seed/fry, feed quantity, FCR, survival, cycle duration, infrastructure, or tier-scale assumptions are inferred. A dash for national gurame remains unavailable, not zero. Capture fisheries and aquaculture remain separate.

Sources:
- https://www.bps.go.id/id/statistics-table/2/MTUxMyMy/produksi-perikananbudidayamenurut-komoditas-utama.html
- https://www.bps.go.id/id/statistics-table/2/MTUxNCMy/nilai-produksi-perikanan-budidaya-menurut-komoditas-utama.html
- https://www.bps.go.id/id/statistics-table/3/YUVSTWJDOUlaRFpXYWsxcmVUY3hkMWxpY0hoVFVUMDkjMyMwMDAw/volume-produksi-dan-nilai-produksi-perikanan-budidaya-menurut-provinsi-dan-komoditas-utama.html

Next: extract actual SEP 2024 fishery cost tables if the publication PDF can be reached; in parallel, retrieve the livestock PDF via an alternate official BPS endpoint and visually resolve broiler UTP Table 2.10 before adding UPB Tables 3.1–3.6 / UTL Table 4.1. Then continue the coordinated 60-row crosswalk. No runtime promotion; no tests run.


## 2026-10-24 — formal aquaculture cost source added to research queue

Added BPS *Statistik Perusahaan Budidaya Ikan 2024* as a formal-company research lane. Its official abstract confirms input/output, labor/wages, production volume/value and production-cost coverage. BPS reports 654 active legal-entity companies in 2024, comprising 444 mainly brackish-water grow-out companies, 43 marine grow-out, 99 hatcheries, and 68 freshwater grow-out.

Official source: https://www.bps.go.id/id/publication/2025/12/05/9e66e7740d8ef066adb18bfc/statistik-perusahaan-budidaya-ikan-2024.html

The PDF download route returned cache miss in this retrieval path; no numeric table data were extracted in this checkpoint. Keep this company census distinct from individual/household SEP UTP evidence and keep capture-fishery companies separate. Next step: obtain the official PDF or its searchable text through another official BPS route and extract per-commodity output, cost components, labor, and unit denominators; do not promote metadata or company counts into economic assumptions.


## 2026-10-24 — 2025 fishery producer-price transaction stage clarified

Indexed BPS *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025* (released 24 April 2026; monthly survey across 38 provinces). Official publication: https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html.

BPS's variable metadata defines producer fish price as the amount received by the fisher/aquaculture producer at the first sale to a buyer/collector, before distribution cost, levies, and intermediary margins. This gives the price evidence an explicit transaction-stage standard. The actual 2025 monthly commodity/province observations remain unextracted; do not treat the metadata itself as a numeric quote. Keep this series distinct from the 2024 production-value/volume ratios, which are calculated national output-value cross-checks.

Metadata: https://sirusa.bps.go.id/metadata/variabel/308935. Next: extract monthly producer-price observations and align exact commodity, capture/aquaculture status, province, month, unit, and product form. No runtime promotion.


## 2026-10-24 — source-scope correction for fish producer prices

Do not assume BPS variable metadata https://sirusa.bps.go.id/metadata/variabel/308935 is the metadata record for the national 38-province 2025 producer-price publication: the page identifies its related activity as “Survei Data Perikanan Kota Tangerang 2025.” Use its definition only as a transaction-stage reference unless linkage to the national publication is proven. The separate national publication page confirms monthly producer-price data across 38 provinces, but its numeric species/month/province values still need extraction: https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html.

BPS's official 2024 aquaculture establishment statistics table corroborates the 654-company count split (tambak 444, hatchery 99, freshwater 68, marine 43): https://www.bps.go.id/assets/statistics-table/2/MTEyOSMy/jumlah-perusahaan-budidaya-perikanan-menurut-jenis-budidaya.html. This is metadata/frame context only. No numeric fish prices or company cost tables extracted; no runtime promotion.


## 2026-10-24 — historical price fallback while 2025 volume is blocked

An indexed extraction of BPS 2024 producer-price publication Table 2.1.4 (“Harga Produsen Ikan Belanak Menurut Provinsi (Rp/Kg), 2024”) exposes national January–April values for ikan belanak: Rp24,226/kg, Rp24,337/kg, Rp24,372/kg, and Rp24,386/kg. Record as 2024 historical producer prices only. BPS publication page: https://www.bps.go.id/id/publication/2025/04/22/a193ac1aa4e9cb09fbd82001/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2024.html. The indexed table text was surfaced from a PDF mirror whose direct fetch returned 403; source-image QA remains required. Do not extrapolate missing months, label these as 2025 prices, or apply them to different species or production systems. Keep the national 2025 publication's actual numeric table extraction as an open priority.

## 2026-10-24 — fishery source extraction checkpoint

### Evidence newly recorded
1. BPS 2024 mullet producer-price table: national row for January–April 2024 is Rp24,226; Rp24,337; Rp24,372; and Rp24,386 per kg. Evidence is search-indexed text and requires visual verification against the original table. It is not a current local price or aquaculture cost/profit measure. Official publication: https://www.bps.go.id/id/publication/2025/04/22/a193ac1aa4e9cb09fbd82001/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2024.html .
2. BPS *Statistik Perusahaan Budidaya Ikan 2024* confirms 654 active incorporated aquaculture companies: brackish grow-out 444, hatchery 99, freshwater grow-out 68, marine grow-out 43. Its abstract says input/output, labor/wage, production volume/value and production costs are covered, but no numerical cost table was extracted here. Source: https://www.bps.go.id/id/publication/2025/12/05/9e66e7740d8ef066adb18bfc/statistik-perusahaan-budidaya-ikan-2024.html .

### Next extraction sequence
- Obtain the BPS 2025 producer-price publication's actual PDF/table data and extract named fish species, month, province/national row, unit, price stage, printed page and exact source link. Never substitute 2024 observations for 2025/2026.
- Obtain the numeric tables in *Statistik Perusahaan Budidaya Ikan 2024* and SEP 2024 subsector fisheries publication. Capture species/activity, holding stratum (UPB versus UTP/UTL), denominator, production period, output volume/value, costs, labor and feed/seed/energy components where printed.
- Visually validate table values against page images whenever only search snippets are accessible. Search-result snippets are leads, not sufficient final validation for runtime use.
- Keep producer-price series, value/volume ratios, corporate establishment cost structures, and household holding cost structures as separate evidence classes. No full unit-economics model or runtime approval until one commodity-stage row has compatible output unit, production cycle, yield, and matched cost bundle.


## 2026-10-25 — official-source access test and fallback plan

The official BPS records were opened again. *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025* metadata confirms catalogue 7103013, publication 06200.26009, release 24 April 2026, 16.32 MB and monthly rural observations across 38 provinces. Its official download failed retrieval because the response exceeded the tool's 10 MiB limit. *Statistik Perusahaan Budidaya Ikan 2024* (catalogue 5403011, publication 05200.25013, 28.05 MB) contains input/output, labor/wages, production volume/value and costs, but the official download returned a cache miss. The official SEP 2024 fishery-cost publication page also returned a cache miss. No numeric values were extracted from these failed attempts.

### Fallback extraction protocol
1. Search official BPS AllStats/search index for individual table titles and exact species/activity names, rather than repeatedly downloading the entire large PDF.
2. For each candidate, capture the numeric row, units, period, geographical level, production stage, holding type, printed page, table title and official source URL.
3. If values are exposed only in indexed text, classify them as provisional and require visual verification before runtime use.
4. For aquaculture companies, separate hatchery from grow-out and freshwater, brackish and marine activities. Do not divide aggregate costs by aggregate production unless both refer to the same activity and denominator.
5. For SEP, preserve UTP/UPB/UTL strata and their survey-design differences; do not merge holding types into a synthetic average without explicit justification.
6. Keep price-only records separate from complete unit economics. A full commodity model requires matched price/output, yield or cycle, and production costs with a clear denominator.


## 2026-10-26 — Older official BPS aquaculture cost fallback captured

The 2025 BPS SEP fishery-cost and aquaculture-company PDFs remain inaccessible through the current extraction path, so an older official provincial BPS publication was used as a bounded fallback: *Angka Provinsi Kalimantan Tengah — Hasil Survei ST2013 Subsektor Rumah Tangga Usaha Budidaya Ikan, 2014*, Tables 17.1–17.4. It provides per-cycle household cost structures for bandeng, nila, lele, and patin, including output quantity/value, total cost, seed, feed, labor (including estimated unpaid labor), depreciation, land and other expenses. Numeric records and exact denominators are now in the canonical bulk register and audit.

**Evidence classification:** regional historical benchmark only (Central Kalimantan, 2014). It is not a substitute for 2024/2025 national data and is not directly comparable across its unlike denominators: bandeng per hectare, nila/lele per 100 m², patin per m² and broodstock output. Use it to shape the required cost-component schema and to cross-check whether a future model captures imputed labor, feed, seed, energy, land, depreciation and services. Do not scale to another province/year or convert to current Tier prices without explicit assumptions and additional evidence. Keep BPS 2024 national production-value/volume ratios separate. No runtime values approved.

Official source PDF: https://web-api.bps.go.id/download.php?f=afbY+JcKhB4Q9ggMv1ZrvXlIU20wTE0wOTduVUV2Y1pLdkhEcnMzem9EOHZVWmoxS04yNEdqQ0RsVTk0OTVHN295bFVwVlVjbHlVdnpkenV4TiswTmd5NURlUWd0MzdzK0w4c3QyNW1NZkdiSGlROEtRSCtBWWFGTllTMU5neHV3QWRONjJhNTRXVytpQ0padlEyY3FpSlk1bG9obEdDaDJMU3JldzNzbC9TVzB3UTh0YmtRZUpHdDBKMFdmRjFkTXB3alVlcmEwMEpldlhXcVpNM3ZKdmc2UUY3ck5LTTZpL016RHRlbTJuOTJWcVYydnZJM2pZbUZtVVdTMzdwR0lSOC9heTZBeHBBTlQrdTVYcmJaVitjL2YvOHdPSW5SS2tIOGJtM1VLYldIL3FVc2ZoQW1kU0VnVTZGelpXK0FjSTJUMGc5OHQ3WmdOTks2bFpRbUZFdmdYdndCWFZIbXl5d041Zz09

## 2026-10-26 — Official national UTP cost structure available for ten crop/estate rows

The official BPS SEP 2024 crop/estate PDF is now accessible as indexed PDF text; the numeric rows were inspected directly rather than relying on search snippets. UTP Tables 2.1–2.10 (printed pp.15–24) provide 2024 national averages for paddy, maize, shallot, green chili, big red chili, curly red chili, cayenne pepper, oil palm, rubber and coconut. The bulk register records production value, production cost, published income, available producer-price/cost-per-unit fields, denominator and selected cost shares; the audit records income ratios and reconciliation checks.

**Interpretation gate:** these are farm-level national UTP observations, not retail or collector price series. Paddy is GKP; maize is dry shelled grain; chili products are fresh fruit; oil palm is fresh fruit bunches; rubber is latex; coconut is fresh coconut. Per-hectare and per-100-tree bases are not interchangeable. Some cost/subsidy imputations remain unestimated in the source. Green chili has a 0.01 thousand Rp rounding mismatch. Do not use these as direct values for game Tier 2/3/4 pricing or copy them into unrelated commodities; use them to anchor the farm-stage cost schema and then collect separate stage-specific market data.

Official publication page: https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan--hortikultura--dan-perkebunan.html
Official PDF: https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9
\n\n### Next research checkpoint — SEP 2024 UPB/UTL (2026-10-26)\n\n

## SEP 2024 — UPB and UTL comparison checkpoint (2026-10-26)

Official BPS publication: [Hasil Survei Ekonomi Pertanian (SEP) 2024 — Nilai dan Biaya Produksi Beberapa Komoditas Utama pada Subsektor Tanaman Pangan, Hortikultura, dan Perkebunan](https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan--hortikultura--dan-perkebunan.html), Catalogue 5101026, publication 05100.25001. The indexed table text was cross-checked against the same publication PDF. All values below are **thousand rupiah (000 Rp)** and are survey averages, not a retail price list.

| Survey stratum / table | Commodity and denominator | Production value | Production cost | Published income | Producer price (000 Rp/kg) | Unit cost (000 Rp/kg) | Productivity |
|---|---|---:|---:|---:|---:|---:|---:|
| UPB, Table 3.1 (printed p.27) | Oil palm, per 100 trees | 29,772.24 | 14,435.11 | 15,453.08 | 2.25 | 1.38 | 13,502.29 kg/100 trees |
| UTL, Table 4.1 (printed p.31) | Cayenne pepper, per hectare | 207,483.01 | 99,094.45 | 108,388.56 | 37.67 | 22.95 | 0.56 kg/m² |
| UTL, Table 4.2 (printed p.32) | Oil palm, per 100 trees | 25,143.89 | 13,218.16 | 12,046.95 | 2.07 | 1.29 | 12,443.49 kg/100 trees |

Cost structure highlights:
- **UPB oil palm:** fertilizer 3,619.73 (25.08% of costs); wages/agricultural services 5,666.89 (39.26%); fuel/lubricants 795.38 (5.51%); rent and estimated rent for own/rent-free land 2,256.19 (15.63%).
- **UTL cayenne pepper:** seeds 9,422.05 (9.51%); fertilizer 12,582.54 (12.70%); pesticides 5,653.63 (5.71%); wages/agricultural services 15,373.35 (15.51%); rent/estimated rent 44,069.58 (44.47%).
- **UTL oil palm:** fertilizer 3,026.97 (22.90%); wages/agricultural services 4,598.78 (34.79%); fuel/lubricants 175.62 (1.33%); rent/estimated rent 3,927.80 (29.72%).

Interpretation rules:
1. Do not pool UTP, UPB, and UTL averages. The oil-palm observations are a useful stratum comparison, not evidence that one stratum's costs can be substituted into another's game recipe.
2. The table's unit is **per 100 trees** for oil palm and **per hectare** for cayenne pepper. Do not compare totals without normalizing denominator and production stage.
3. UTL Table 4.2 published income (12,046.95) is preserved as printed; production value minus production cost gives 11,925.73, a 121.22 thousand Rp difference. Flag for source/table QA; do not silently replace the published figure. The other tables' displayed income should likewise be kept source-faithful.
4. These are 2024 survey estimates of production value/cost, not collector, wholesale, or retail transaction prices, and not approved runtime Tier 1–4 prices or HPP recipes.
5. BPS notes rounding differences and that some cost/subsidy imputations are not yet estimated.

Next research step: extract comparable producer/collector/wholesale/retail price observations with date, geography, unit, quality/grade, and market stage; keep the user's locked coconut/es-kelapa business anchors separate from national survey averages.


## 2026-10-26 — UTL Table 4.2 source-level QA: oil-palm income discrepancy remains open

The official BPS SEP 2024 PDF's indexed text for Table 4.2 was checked directly (printed page 32; other records had incorrectly labelled it page 31). The table reports, for other agricultural holdings (UTL), self-harvested oil palm per 100 trees: production value 25,143.89 thousand Rp; production cost 13,218.16 thousand Rp; published income 12,046.95 thousand Rp; producer price 2.07 thousand Rp/kg; unit cost 1.29 thousand Rp/kg; productivity 12,443.49 kg/100 trees. Source table text also shows income as 91.14% in its percentage column.

Arithmetic QA: 25,143.89 − 13,218.16 = 11,925.73 thousand Rp, which is 121.22 thousand Rp below the published income. This gap is too large to describe as display rounding. The indexed PDF text confirms the displayed published value but does not establish whether the source table has an arithmetic, transcription, or definition issue. Preserve all printed values, flag the discrepancy, and do not silently substitute the calculated difference or promote the income/margin to runtime.

Primary source: BPS, *Hasil Survei Ekonomi Pertanian (SEP) 2024 — Nilai dan Biaya Produksi Beberapa Komoditas Utama pada Subsektor Tanaman Pangan, Hortikultura, dan Perkebunan*, Table 4.2, printed p.32, official PDF https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9

Next verification: inspect the rendered PDF page/table image and technical notes for the definition of “income”; if the table layout still gives no explanation, seek an independent official BPS extract or clarification. Until then, mark the value as source-reported / arithmetic-unreconciled.


## 2026-10-26 follow-up — Technical definition checked against Table 4.2

Follow-up verification opened the official BPS SEP 2024 PDF and searched the technical definitions. The technical explanation states: “Pendapatan adalah selisih nilai produksi dengan biaya produksi” (income is the difference between production value and production cost), printed page 7 / PDF text page 23, lines 793–794 in the indexed extraction. Source: https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9

Therefore, Table 4.2's displayed values remain internally unreconciled under the publication's own stated definition: 25,143.89 − 13,218.16 = 11,925.73 thousand Rp, whereas the table prints income of 12,046.95 thousand Rp. Difference = 121.22 thousand Rp per 100 trees. The table's income percentage 91.14% also does not equal 12,046.95 / 25,143.89; it is approximately 91.14% of production cost (12,046.95 / 13,218.16), suggesting a possible denominator/column issue, but this is an inference, not a confirmed explanation.

Disposition: stronger evidence of an internal table inconsistency is now available, but do not silently correct the source data. Preserve the source-reported value and calculated value separately; flag the record as source-inconsistent and unsuitable for runtime calibration pending BPS clarification or an independent official correction.


### Visual table validation — BPS SEP 2024 UTL Table 4.2 (2026-10-26)

The rendered official PDF page image was inspected (zero-indexed PDF page 45; printed page number 32). The image visibly confirms Table 4.2 and the printed rows: production value 25,143.89; production cost 13,218.16; income 12,046.95; income percentage 91.14; producer price 2.07 thousand Rp/kg; cost per unit 1.29 thousand Rp/kg; productivity 12,443.49 kg/100 trees. This rules out an OCR-only misread of the displayed income value. It does **not** resolve the internal arithmetic discrepancy: under BPS's own definition, production value minus production cost equals 11,925.73, not 12,046.95. The percentage 91.14 corresponds approximately to published income divided by production cost, but that remains an inference about a possible denominator/column issue, not an official explanation. Preserve both values and block runtime calibration pending clarification.

Primary evidence: official BPS PDF, Table 4.2, printed p.32 / PDF page image P45: https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9


## 2026-10-27 — Coconut price benchmark: official producer and consumer series

### Primary-source evidence
Source: Ministry of Agriculture, Pusdatin, *Analisis Kinerja Perdagangan Komoditas Kelapa*, Volume 15 No. 1D (2025), PDF pp. 20–23 (printed pages), Tables 4.2–4.6. Official PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/Buku_Analisis_Kinerja_Perdagangan_Kelapa_2025_-_tte_sign.pdf

- Table 4.2, citing BPS *Statistik Harga Produsen Pertanian*: national monthly producer price for whole coconut, Rp/butir: annual average 2022 Rp3,283; 2023 Rp3,291; 2024 Rp3,422. In 2024 monthly values span Rp3,320 (Jan) to Rp3,692 (Dec).
- Table 4.4, citing BPS *Statistik Harga Konsumen Perdesaan Kelompok Makanan*: national monthly rural consumer price for whole coconut, Rp/butir: annual average 2022 Rp5,268; 2023 Rp5,308; 2024 Rp6,061. In 2024 monthly values span Rp5,847 (Jan) to Rp6,417 (Dec).
- Table 4.6 reports monthly marketing spread (consumer minus producer) in Rp/butir. In 2024 it ranges from Rp2,527 (Jan) to Rp2,725 (Dec); December arithmetic: Rp6,417 − Rp3,692 = Rp2,725.
- Table 4.3 also reports provincial variation among production centers in 2024: annual average producer price in East Java Rp5,122/butir, Riau Rp4,685, Central Java Rp4,162, North Sumatra Rp4,023, Central Sulawesi Rp2,025, and North Sulawesi Rp2,192. Keep provincial values separate from the national average.

### Fit and exclusions for Agrotycoon
These are valid historical macro benchmarks for whole coconut in rural price statistics, not live quotes or a universal retail price. The user's observed procurement reference of Rp3,400/butir is close to the 2024 national producer average (difference −Rp22, or −0.64%), but the comparison is contextual only; it does not establish identical location, quality, contract, or transaction stage. The user's own whole-coconut retail price Rp13,000/butir is intentionally retained as a business-specific prototype input and must not be replaced by the BPS rural consumer average Rp6,061. A premium retail outlet/product/market can differ from the survey's rural consumer price scope.

Do not infer intermediary purchase prices from the producer-consumer spread: the spread is a difference between two aggregate survey series, not an observed middleman margin net of transport, loss, labor, sorting, tax, and capital costs. Do not derive coconut-water/ice-coconut costs from whole-coconut prices without an explicit product-yield and grade model. These benchmark series are suitable for historical market calibration and scenario boundaries, not direct replacement of the user's own baseline.

### Next evidence tasks
1. Extract and verify all 12 monthly rows in Tables 4.2, 4.4 and 4.6 against the rendered PDF table image; retain original values and the source's rounding.
2. Find the 2025/2026 monthly producer series for coconut and an equivalent consumer series, with direct table/period and scope; do not present the Bapanas national staple-price dataset as a coconut source unless coconut is explicitly included. Bapanas's published national producer/consumer monthly datasets describe a restricted dataset accessed through SAPA and their metadata states Rp/kg units, so they are not currently usable for coconut-per-piece calibration without confirming commodity coverage and gaining the data.
3. Continue mapping price stages for other commodities using Ministry of Agriculture *Statistik Harga Komoditas Pertanian 2025* (published 2025-12-29) and BPS 2025 producer-price publications, verifying the exact commodity, unit, province, period and table before adding any numeric point.

References: official Ministry of Agriculture coconut report, Tables 4.2–4.6: https://satudata.pertanian.go.id/assets/docs/publikasi/Buku_Analisis_Kinerja_Perdagangan_Kelapa_2025_-_tte_sign.pdf ; publication metadata for *Statistik Harga Komoditas Pertanian 2025*: https://satudata.pertanian.go.id/details/publikasi/947 ; BPS producer price publication 2025: https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html ; Bapanas producer dataset metadata: https://data.badanpangan.go.id/datasetpublications/cig/rata-rata-harga-pangan-bulanan-produsen-nasional ; Bapanas consumer dataset metadata: https://data.badanpangan.go.id/datasetpublications/7pm/rata-rata-harga-pangan-bulanan-konsumen-nasional .


## 2026-10-28 — Provincial price spread and publication-year control for coconut

### Verified official series
The Ministry of Agriculture/Pusdatin publication *Statistik Harga Komoditas Pertanian Tahun 2025* is dated December 2025 but its rural producer and rural consumer coconut tables report annual data for 2020–2024. Do not mistake the publication year for the data year. In the PDF (https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf):

- Table 2.29, printed p.47 / PDF page 73, producer price for mature unhulled coconut, Rp/butir: national 2020 Rp3,003; 2021 Rp3,248; 2022 Rp3,283; 2023 Rp3,291; 2024 Rp3,422 (growth 2023–2024 +3.97%). Provincial 2024 examples: Riau Rp4,685 (+21.45%); North Sumatra Rp4,023 (+4.90%); West Sumatra Rp3,719 (+5.38%); Jambi Rp3,825 (+3.74%); South Sumatra Rp2,912 (−26.49%); Lampung Rp3,458 (−2.82%).
- Table 5.35, printed p.137 / PDF page 163, rural consumer price for mature coconut, Rp/butir: national 2020 Rp4,815; 2021 Rp5,139; 2022 Rp5,268; 2023 Rp5,308; 2024 Rp6,061 (growth 2023–2024 +14.19%). Provincial 2024 examples: North Sumatra Rp5,326; Riau Rp5,032; South Sumatra Rp5,930. The full province table includes large outliers (for example Papua Pegunungan Rp21,921); do not collapse province-level data to a simple national midpoint or use outliers without verifying collection context.

The producer and consumer series use different survey concepts and should be treated as macro reference series, not a transaction-level supply chain margin. Producer price refers to mature unhulled coconut; product grade and market stage must be aligned before comparing to a user's business purchase/sale price.

### Freshness status
BPS's *Statistik Harga Produsen Pertanian ... 2025* page states that the publication was released 24 April 2026 and covers monthly producer prices in 37 provinces for the 2025 data year: https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan--hortikultura--dan-tanaman-perkebunan-rakyat-2025.html. The direct PDF link returned a cache-miss error in this retrieval attempt, so no 2025 coconut numeric point is recorded yet. This is a retrieval limitation, not evidence the data do not exist. The Ministry's *Statistik Harga Komoditas Pertanian 2025* is a different publication with many tables through 2024 and selected monthly series for 2025; only use its 2025 values where the individual table explicitly covers that year.

### Data governance action
Keep the validated 2020–2024 coconut benchmark as historical/reference data. Do not label it "current 2025/2026 price." Next, retrieve the BPS 2025 PDF or an official BPS table with a direct coconut row and monthly values; then reconcile scope/unit before adding data to the 60-commodity Tier 1–4 matrix. Existing owner-specific values (whole coconut retail Rp13,000/butir, observed purchase reference Rp3,400/butir, es kelapa Rp5,000/glass and roughly four glasses per coconut) remain separate, business-specific inputs.

Sources: official Ministry of Agriculture PDF Tables 2.29 and 5.35, https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf ; BPS 2025 producer-price publication metadata, https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan--hortikultura--dan-tanaman-perkebunan-rakyat-2025.html .
