# Agrotycoon — Core Design Register for Post-Data Implementation

Status: DESIGN BASELINE / IMPLEMENTATION DEFERRED UNTIL DATA MATURITY GATE
Date: 2026-12-10
Branch: feat/production-tier-taxonomy
Owner decisions: 200,000,000 statistical game-world population; data-first; preserve verified GitHub research; Library is design authority; ignore peta.html sandbox.

## 1. Authority and sequencing

1. Library DOCX, screenshots and diagrams define intended product design, feature relationships, player flows and presentation examples.
2. GitHub source code, research registers and provenance define current implementation and empirical data.
3. An illustrative Library value is never empirical evidence and must not overwrite a verified observation or runtime research value.
4. This register is a design backlog, not authorization to activate systems during the data-maturation phase.
5. The 200 million population is a game scenario parameter, not a measured Indonesian population denominator. Keep statistical aggregates separate from visible NPC instances.
6. Data must pass source, unit, denominator, period, geography, quality and reconciliation checks before being promoted into runtime economic calculations.

## 2. Product identity and design pillars

Agrotycoon is an educational micro- and macro-economic simulation. Its core differentiator is a traceable economy: physical goods, money, labor, capital, credit, government and household demand must reconcile through connected records.

Pillars:
- Real business economics: sourcing, production, processing, logistics, wholesale, retail and consumption.
- Company accounting: double-entry books, accrual recognition, inventory valuation, cost accounting, financial statements and audit trail.
- Regional and national economy: population cohorts, household demand, non-household demand, firms, labor, prices, supply chains and public finance.
- Resilience: flood, drought, disease, fire, road disruption, price shocks and recovery finance.
- Player progression: microbusiness to multi-sector company and, later, national leadership/government responsibilities.
- Performance: aggregate simulation for distant regions; spatially streamed visible NPCs only around the player.

## 3. Core design drawn from Library and existing project references

The following are design requirements to reconcile against the complete Library document set before implementation. Do not infer missing UI details from this summary.

### 3.1 Coconut-stall reference business
Use the user's coconut/ice-coconut stall as the reference unit-economics pattern:
- Separate raw coconut, ice, syrup/sugar, cup and packaging inventories.
- Separate upstream coconut cultivation/harvest from purchased inputs and retail operations.
- Distinguish inventory acquisition, inventory consumption, work-in-process, finished goods, sales, spoilage and shrinkage.
- Include direct labor, fixed overhead, variable operating costs, equipment CAPEX, depreciation, working capital and financing.
- Preserve owner-specified coconut constants and existing source-backed research; do not replace them with illustrative assumptions.
- Report contribution margin, gross profit, operating profit, pre-tax profit, net profit and cash flow separately.

### 3.2 Household and business separation
- Household cash, household inventory and personal expenses must not be mixed with company books.
- Owner contributions and withdrawals flow through equity/drawings accounts, not sales revenue or operating expense.
- Household consumption is a distinct demand channel from non-household use, industry, feed, seed, waste and government procurement.

### 3.3 Enterprise and production system
- Farms, livestock, fisheries, mines, processors, warehouses, distributors, retailers and service firms are separate economic entities.
- Each firm has its own chart of accounts, inventory, capacity, workforce, fixed assets, financing and tax profile.
- Internal transfers between commonly owned firms must be recorded at a declared transfer-pricing policy; consolidated group statements eliminate intercompany balances and unrealized profit.
- Production recipes use physical units and conversion factors with evidence. No legacy market index may be treated as kg, litre, head, tonne or unit without a verified conversion contract.

### 3.4 National and regional simulation
- Preserve the 200 million statistical population scenario and existing 38-province aggregate model.
- Separate household population, household expenditure, non-household consumption, feed, seed, processing, losses, other use and exports.
- Regional shocks must propagate through actual production, inventory, route capacity and delivered quantities; do not implement a disaster as a price multiplier alone.
- Distant regions advance through aggregate state transitions. Instantiate individual pedestrians, workers, shoppers or vehicles only when spatially relevant to the player or a required interaction.
- The visible entity budget is measured against target devices; it is not a fixed claim about proprietary GTA internals.

## 4. Accounting architecture — required standard

The replacement accounting system must be a deterministic, testable domain engine, not a report assembled from display labels.

### 4.1 Accounting basis and ledger
- Accrual basis with double-entry journal lines; every posted journal must balance exactly in the currency's smallest unit.
- Immutable posted journals. Corrections use reversing and replacement entries; never silently mutate historical postings.
- Each entry carries legal entity, branch, accounting period, source transaction ID, timestamp/game day, currency, source module, evidence reference and posting status.
- Enforce closed-period controls, idempotency keys, duplicate prevention and audit trail.
- Chart of accounts supports assets, contra-assets, liabilities, equity, revenue, contra-revenue, COGS, operating expenses, finance costs, tax and other comprehensive/exceptional items where needed.
- Separate cash movement from accounting recognition.

### 4.2 Inventory and cost accounting
- Track SKU, grade/quality, lot, physical unit, location, ownership, acquisition date, expiry, quantity, cost and provenance.
- FIFO or weighted-average valuation must be an explicit per-policy choice; never mix methods silently.
- Purchases debit inventory/input tax receivable as applicable and credit cash/payables.
- Production consumes raw material into work-in-process; labor and allocated manufacturing overhead enter WIP; completion transfers WIP to finished goods.
- Sales recognize revenue under the configured recognition rule and relieve inventory to COGS in the same atomic transaction.
- Spoilage, shrinkage, quality downgrade, by-products, returns and inventory write-downs have separate reason codes and journal treatments.
- Physical quantity conservation and value conservation are both tested.

### 4.3 Fixed assets and capital
- CAPEX is capitalized when recognition criteria are met; classify land, buildings, machinery, vehicles, biological assets and intangible assets separately.
- Depreciation/amortization method, useful life, residual value, in-service date and impairment must be explicit.
- Land is not automatically depreciated. Biological assets require their own supported measurement policy.
- Repairs and maintenance are expensed unless capitalization criteria are met.
- Distinguish paid-in capital, retained earnings, owner drawings/dividends and shareholder loans.

### 4.4 Financial statements and controls
Produce from the same posted ledger:
- General journal and general ledger.
- Trial balance and adjusted trial balance.
- Income statement by entity, business line, product, region and period.
- Balance sheet with assets = liabilities + equity.
- Cash-flow statement separating operating, investing and financing flows.
- Inventory valuation, fixed-asset roll-forward, debt schedule and tax reconciliation.
- Segment reporting and consolidated statements with elimination entries.
- Every report must reconcile to the ledger; no independent hard-coded report totals.

### 4.5 Company performance metrics
Display separately:
- Revenue, gross sales, discounts, returns and net revenue.
- COGS, gross profit and gross margin.
- Contribution margin and break-even volume.
- Operating expenses, EBITDA (where appropriate), depreciation, EBIT, finance costs, tax and net income.
- Operating cash flow, free cash flow, working capital, debt-service coverage and liquidity.
Never label revenue less incomplete recorded costs as net profit.

## 5. Financing and bank system

- Loan contract stores lender, borrower legal entity, principal, currency, disbursement date, nominal/effective rate, rate basis, compounding convention, tenor, grace period, repayment frequency, fees, collateral, covenants and default rules.
- Generate a deterministic amortization schedule. Each payment separates principal, interest, fees and penalties.
- Disbursement debits cash and credits loan liability; it is never revenue.
- Principal repayment reduces liability; interest and fees are expenses as incurred under the chosen accounting policy.
- Support annuity, equal-principal and bullet structures only when the product contract defines them.
- Track arrears, days past due, restructuring, collateral realization, impairment/expected credit loss and bankruptcy.
- Disaster-related moratoria or restructuring must be policy decisions with transparent fiscal/bank impacts, not automatic debt cancellation.

## 6. Disaster and risk accounting

Disaster simulation must connect hazard, exposure, vulnerability, physical damage, production interruption, logistics and recovery:
- Hazard: type, probability, severity, footprint, duration and time period.
- Exposure: geospatial assets, crops, livestock, inventory, roads, factories, homes and population cohorts.
- Vulnerability: asset/material-specific damage functions and crop/livestock stage sensitivity.
- Direct loss: damaged inventory, asset impairment, livestock loss, crop loss and repair cost.
- Indirect loss: downtime, output shortfall, rerouting, spoilage, lost sales opportunity and working-capital stress.
- Recovery: repair, replacement, insurance claim, grants, subsidies, emergency credit and government procurement.
- Accounting distinguishes recognized asset/inventory losses from counterfactual lost revenue. Do not book hypothetical lost sales as ordinary expense.
- Hazard maps and damage ratios require local empirical evidence; unsupported coefficients remain explicit experimental parameters and block claims of empirical profit.

## 7. Competitor and reference-game design register

These are patterns to study, not systems to copy wholesale. Revalidate current feature status and platform availability before any implementation.

| Reference | Design patterns to consider | Agrotycoon boundary |
|---|---|---|
| Sim Companies | Farm/ranch production, exchange, contracts, capacity and player-company trade | Preserve physical unit-cost traceability and full books |
| Capitalism Lab | Retail/manufacturing/farming/mining/distribution, staffing, R&D, subsidiaries, shares, city economy, taxes and public expenditure | Separate company books, group consolidation and government accounts |
| Cities: Skylines II | Household/business/service flows, jobs, consumption, taxes, subsidies and citizen lifepaths | Household demand must reconcile with population and budgets |
| OpenTTD | Multimodal freight, industry chains, transfer stations, vehicle and station capacity | Actual physical cargo, route cost and delivery reconciliation |
| X4: Foundations | Persistent autonomous production and faction trade | Aggregate off-screen simulation, deterministic and auditable |
| Grand Theft Auto V | Population-density controls and performance-aware pedestrian/vehicle presentation | Public sources support density scaling, not claims about proprietary streaming internals |
| Kota Niaga | Business report, market/banking/trade, city and policy concepts; inspect as a local Indonesian design reference | Reuse only features that add depth without duplicating existing Agrotycoon systems |
| Nusantara: Governor Simulator | APBD, local government, public policy, development and disaster governance | Government phase comes after validated national data and public-finance model |
| Indonesia Life Simulator | Household/life progression, education, assets and NPC context | Secondary reference; not a substitute for firm economics |
| Ayo Jadi Bos | Shop operations, equipment, employees and service interactions | Operational UX reference only; not an empirical economic model |

### Public reference links
- Sim Companies: https://simcompanies.atlassian.net/wiki/spaces/GUIDES/pages/196609/Guide%20for%20beginners
- Capitalism Lab: https://www.capitalismlab.com/press-kit/ ; https://www.capitalismlab.com/ces-dlc/ ; https://www.capitalismlab.com/ces-dlc/government-mode/
- Cities: Skylines II: https://www.paradoxinteractive.com/games/cities-skylines-ii/features/economy-production ; https://www.paradoxinteractive.com/games/cities-skylines-ii/features/citizen-simulation-lifepath
- OpenTTD: https://store.steampowered.com/app/1536610/OpenTTD/ ; https://wiki.openttd.org/en/Manual/Industries
- X4: Foundations: https://store.steampowered.com/app/392160/X4__Foundations/
- GTA V: https://www.rockstargames.com/newswire/article/25o2411812a31k/grand-theft-auto-v-is-now-available-for-pc ; https://www.nvidia.com/en-us/geforce/news/grand-theft-auto-v-pc-graphics-and-performance-guide/
- Kota Niaga: https://kotaniaga.com/
- Nusantara: Governor Simulator: https://kawalight-studio.itch.io/nusantara-governor-simulator
- Indonesia Life Simulator: https://penteroski.itch.io/indonesia-life-simulator
- Ayo Jadi Bos: https://arimbitech.id/portofolio/ayo-jadi-bos-game-bisnis-3d

## 8. Data-first implementation gates

### Gate 1 — Commodity master data
For all 60 owner commodities, validate identity, market form, grade, physical unit, conversion, shelf life, storage, regions, price stage, period, source and provenance.

### Gate 2 — Complete chain economics
For every enabled chain stage: input recipe, yield, co-products, waste, labor, energy, water, packaging, equipment, capacity, cycle time, fixed costs, variable costs, CAPEX, depreciation, logistics, working capital, tax and finance assumptions.

### Gate 3 — Empirical reconciliation
Reconcile source denominators and units; distinguish producer/wholesale/retail; household/non-household; wet/dry; paddy/rice; liveweight/carcass; feed/food; per-head/per-kg/per-cycle/per-ha. Retain source values and any derived normalization separately.

### Gate 4 — Accounting acceptance
All enabled sample businesses must pass journal balance, stock quantity/value roll-forward, COGS, fixed-asset roll-forward, debt schedule, tax, income statement, balance sheet and cash-flow reconciliation.

### Gate 5 — Disaster and credit acceptance
Run controlled scenarios and verify physical losses, financial postings, insurance/assistance, loan schedules and recovery do not create money or erase liabilities without a valid transaction.

Only after these gates pass should the post-data implementation backlog be activated.

## 9. Known source and implementation gaps to preserve

- 2025 BPS non-household staple-consumption publication has been located, but numeric tables must be extracted and reconciled before replacing older assumptions.
- Rice milling by-product mass denominators and province/system-specific processing costs remain unresolved; do not create inventory credits from unverified percentages.
- Toll and route data are partial; unknown tolls or freight are not zero.
- Some market quantities remain legacy indices, not physical units.
- Population scenario 200 million is not an official demographic observation.
- Government fiscal and intervention parameters remain experimental until sourced and reconciled.
- Missing evidence must be labelled **butuh riset lanjutan**; do not fabricate numbers to fill a schema.

## 10. Execution order after this register

1. Audit and replace the legacy accounting model behind js/akuntansi.js; design and test the ledger core before wiring all gameplay transactions.
2. Build chart of accounts, journal posting, trial balance, subledgers, statements and reconciliation.
3. Integrate inventory lot costing and production/WIP/COGS for all supported chains.
4. Integrate CAPEX, depreciation, working capital, owner equity and corporate taxation.
5. Integrate bank contracts, amortization and credit risk.
6. Integrate hazard/damage/recovery models with physical and accounting subledgers.
7. Complete 60 commodity chain data and enable only chains passing evidence and accounting gates.
8. Implement deferred competitor/Library design backlog, government, broader NPC and UX systems.

## 11. Change control

- Do not modify main.
- Do not create a branch, merge, cherry-pick, reset or force-push without explicit authorization.
- Work only on the confirmed existing feature branch.
- Re-fetch branch HEAD and target file SHA before every write.
- Do not modify peta.html or js/map_engine.js; peta.html is a sandbox.
- Every implementation commit records files changed, source evidence, tests executed and unresolved limitations.


## 12. Binding market-data architecture: research is not game price

The owner has explicitly defined two distinct datasets and one translation boundary:

- **Research dataset (evidence/binary layer):** source observations are preserved as immutable facts with their original unit, product form, grade, stage, geography, period, source and verification state. An observation is not automatically a player-facing price.
- **Translation dataset (game calibration layer):** a deterministic transformation maps verified evidence into game-specific starting parameters. It uses an independently specified game anchor and explicit regional, quality, logistics and market design factors. The output records its evidence lineage and all transformation parameters.
- **Live game economy (simulation layer):** supply, demand, inventory, production capacity, storage, quality, logistics, trade execution and policy determine price movement after initialization. Research observations are not fetched as live quotes during each simulation tick.

Formal contract:

`P_{game,region,0} = A_{game} \times F_{region} \times F_{quality} \times F_{logistics} \times F_{market}`

The initial game band is independently configured around the translated game anchor. Empirical minima/maxima remain evidence references and must not be copied into game floor/ceiling values. Regional factors may be calculated only from like-for-like verified observations (same commodity, physical unit, product form/grade, market stage and period). Where those comparisons do not exist, mark **butuh riset lanjutan** or use a separately declared game scenario factor; never label a scenario factor as empirical.

Implementation status: `js/economic_price_translation.js` provides the independent-anchor translation and like-for-like regional-factor functions with regression tests. Runtime catalog wiring and full 60-commodity evidence crosswalk remain pending. Existing sector-multiplier ranges remain game-balance parameters and must not be relabelled as research-backed bands.


## 2026-12-10 — Crosswalk implementation status update

The initial evidence crosswalk is now present in the runtime load order after `real_economic_data.js`. It exposes the actual 60 catalog rows and carries separate fields for empirical evidence, market transaction-unit evidence, legacy quantity-scale status, agronomy evidence, game anchor and game-balance bounds.

This is a **coverage and provenance register**, not a price-calibration approval:
- 8 rows have explicit empirical-reference entries, 9 have partial empirical references, and 43 remain `butuh_riset_lanjutan` in the current evidence map.
- Several explicit references are production/output/input-cost evidence, not directly comparable producer/wholesale/consumer price observations.
- All 60 rows remain `translationReady: false`; no research extrema are copied to game floors or ceilings.
- Existing game bands remain `game_balance_band`; physical market quantities remain `unconverted_legacy_simulation_index` until commodity-specific conversion is verified.
- Actual-catalog regression tests validate 60/60 IDs, source-key integrity, separation of unit evidence and price evidence, and the owner-defined coconut anchor. CI run 893 passed Node, browser smoke and E2E.

The next data task is to replace broad evidence labels with explicit per-series observations (product form, grade, market stage, geography, period, physical unit, source and verification state), then complete the 60-item crosswalk. Runtime price translation remains gated until a commodity has both a verified comparable price series and an independently approved game anchor.


## 2026-12-10 — Quantity evidence and canonical inventory boundary

The commodity evidence crosswalk now exposes the existing market transaction-unit reference and quantity contract from `AgroCommodityUnits`, plus separate agronomy production-unit evidence. Current runtime-catalog coverage is 58/60 transaction-unit references, 3 agronomy production-unit references, and 0/60 verified physical inventory conversions. Missing unit references remain explicit; no conversion factor is inferred.

CI run 895 passed the targeted regression workflow, all standalone Node tests, browser smoke and E2E at test commit `35d92c3e7c0728f0e83a4b52c9f19793f97b7e47`.

**Important denominator:** these 60 rows are the current runtime catalogue, not the owner's canonical 60-item inventory. The owner/runtime crosswalk continues to contain generic collisions, product-form mismatches and missing owner items. Do not claim canonical owner-inventory completion, replace owner rows with runtime-only commodities, or rename IDs before save migration is designed and tested. Research-price translation remains a separate pending gate.


## 13. Owner clarification — data translation is the current work, not gameplay design

The owner clarified on 2026-12-10 that the immediate task is to populate the existing economic data system from upstream to downstream. The engines have already been built; do not create a replacement or parallel engine. In particular, `js/commodity_evidence_crosswalk.js` is an existing module to be populated and tested, not merely a commentary/audit document.

Authority and sequencing:
- GitHub code defines existing engine contracts and runtime behavior.
- GitHub research files preserve empirical evidence and provenance.
- Library documents define the intended game design, business chains, relationships and future feature scope. They are to be implemented after the economic game data reaches its maturity gate; illustrative Library figures are not empirical source data.
- The permanent es-kelapa benchmark is owner-supplied real-world business data. It is a protected reference chain and must not be recalibrated from national coconut research or overwritten by generic game assumptions.
- Research data is translated into separate game parameters. It is never copied directly as a live game price.

Required data layers:
1. Research evidence: price, production, demand, input cost, yield, losses, stock, quality, regional, period and source metadata kept distinct.
2. Game translation: independently approved game anchor, comparable regional factor, quality/logistics/market adjustments, and translated initial game price with game lower/upper bounds. Bounds must be outputs of a documented translation, not raw research extrema.
3. Live simulation: existing engines later move prices through supply-demand, stock, inflation, disasters, government rules/interventions, taxation, shares/finance and other simulated events after the baseline is stable.

Regional price differences must be grounded in observed regional data and then explained through separately evidenced production capacity, seasonality, local supply-demand, product form/grade, freight, fuel, toll, storage/cold chain, market stage, intermediary margins, policy and market access. An observed regional ratio is a combined outcome, not proof of a single causal driver. Missing provincial cells remain explicitly derived/fallback or blocked; never describe them as direct observations.

The permanent coconut reference preserves the owner-specified Rp13,000 direct whole-coconut retail, no tengkulak in the real-stall benchmark, no coconut milk, 1 L syrup ≈50 portions, Rp500 harvest labor per coconut, example 200 coconuts at Rp3,500 each = Rp700,000 inventory, Rp50,000 harvest labor separate from inventory, and separate HPP for coconut versus ice/sugar/cup/water. These are owner data, not national research values.

The new canonical operating contract is `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`. Every new chat/agent must read it before modifying commodity, research, crosswalk, translation or price data.

2026-12-10 implementation update:
- `js/commodity_evidence_crosswalk.js` now has an explicit 60/60 runtime research mapping, typed evidence categories, source-key integrity checks, price-evidence status separate from output/cost/demand evidence, and regional price observations for the six commodities present in the 2025 Bapanas 38-province table.
- Regional ratios are marked as observed combined price differences; causal attribution is explicitly unresolved. The six mapped series are not generalized to the other 54 runtime commodities.
- Current translation readiness remains blocked. No unsupported game anchor, recipe, physical conversion or regional price is fabricated.
- Tests added for 60-item research mapping, source-key integrity, regional factor arithmetic, producer/consumer stage and permanent coconut reference. CI status must be checked on the test commit before declaring success.


## 2026-12-10 — Regional price translation preview and fallback handling

The existing `economic_price_translation.js` is now loaded before the evidence crosswalk and is called by `commodity_evidence_crosswalk.js`. This is integration of an existing translator, not a new engine.

For the six Bapanas 2025 regional price columns, the crosswalk exposes:
- exact provincial price observations and national reference;
- same-commodity/unit/market-stage/period regional factors;
- a preview game price for each observed province using the existing game `basePrice` as a legacy anchor;
- translated game floor/ceiling based on the observed provincial minimum/maximum factor;
- derived nearest-region fallbacks in a separate collection with source province and derivation status.

The preview is `runtimePriceApplied:false` and `translated_preview_pending_game_anchor_approval`. Existing live market bands and prices are unchanged. The six-column regional table is not generalized to the remaining commodities. DKI Jakarta's maize producer-stage fallback records the 30% markup cap but applies 0%, because a producer-stage JPK quote is not a retail price.

Livestock price evidence now explicitly distinguishes live broiler, broiler meat, live cattle, beef and eggs. Goat production/cost benchmarks are not misclassified as goat price observations.

CI run 48519366744 completed SUCCESS for test commit `75627584264267ee47dd5b37b4c5e0ca4991e9a8`, including all standalone Node tests, market/NPC/accounting suites, benchmark guards, browser smoke and E2E. The subsequent handoff/protocol edits are documentation-only.

Remaining data work: expand verified price series and regional driver evidence beyond these six columns; quantify causal drivers rather than assuming them; complete translated bands only when anchors and evidence pass the approval gates; fill upstream/downstream recipes, physical units, yields, costs, losses and logistics using existing modules.


## 2026-12-10 — Existing market-stage and provincial supply evidence connected to crosswalk

The existing `market_reference.js` is loaded before `commodity_evidence_crosswalk.js`. The crosswalk now reads the existing `AgroMarketReferences` API and stores market-stage observations by runtime commodity. Owner-verified prices, official observations, derived fallbacks, game parameters and missing stages remain separate.

The crosswalk now also exposes the existing provincial supply/population evidence for paddy, maize, horticulture, plantation crops, livestock, poultry and mapped aquaculture species. Annual output and standing animal population are explicitly not daily stock, daily harvest or NPC market supply. Product form, unit, source period, missing province cells and runtime-use restrictions are retained.

Regression tests protect the owner es-kelapa constants in `data.js` and verify that the crosswalk does not apply its translated price preview to live market prices. The example labor amount (Rp50,000 for 200 coconuts) does not arithmetically reconcile with Rp500/coconut (Rp100,000 for 200); both owner statements are preserved without silently adjusting either.

CI run 48520856880 completed SUCCESS for test commit `7d15054582ac25238bf91bd917552bec41bbd586`, including all standalone Node tests, market/NPC/accounting suites, benchmark guards, browser smoke and E2E. The latest protocol/handoff updates are documentation-only.


## 2026-12-10 — Crosswalk now includes historical prices and regional cost drivers

The active crosswalk now consumes the existing market-stage bridge and attaches the existing regional fuel, toll, fertilizer and feed references. It also exposes the permanent owner es-kelapa benchmark as a protected data object. No replacement engine has been created.

Historical BPS 2024 producer-price evidence is now stored for 12 runtime commodities (24 published high/low province observations): cassava, maize, shallot, tomato, papaya, tangerine, rubber, oil palm, cattle, broiler, tilapia and gourami. The source units and standard per-head weights are retained; Rp/100 kg to Rp/kg is only a currency-unit scaling. These are published regional extremes, not full provincial matrices, and remain blocked from game translation where product-form/grade/unit/anchor comparability is unresolved.

The BPS 2024 crop publication covers 37 provinces excluding DKI. The livestock/fishery publication covers livestock in 37 provinces excluding DKI and fisheries in 38 provinces. Its survey method records 2–3 respondents per commodity per province and notes that product-quality differences can explain some regional price differences; this is a candidate explanation, not causal proof.

The latest BPS 2025 producer-price publications (released 24 April 2026) are tracked in `REAL_ECONOMIC_DATA.bpsProducerPrice2025PublicationIndex`; numeric tables remain pending extraction. This prevents the 2024 series from being mislabelled as latest available.

The crosswalk now also exposes provincial supply/population evidence and regional cost-driver evidence:
- annual production and population by province, with units and periods preserved;
- fuel snapshots by region group, explicitly secondary and not live;
- partial official toll segments, with missing routes not treated as zero;
- fertilizer HET limited to eligible users/commodities;
- feed prices separated from recipe quantities/FCR.

The owner es-kelapa benchmark is immutable and tested. The stated 200-coconut inventory example (Rp700,000) is consistent; the separate Rp50,000 labor example does not reconcile with Rp500 per coconut × 200 (Rp100,000). Both are preserved without adjustment pending owner clarification.

GitHub Actions run 48522659139 completed SUCCESS for test commit `3c6f8b626475726f2d6bb68a0c7b0856347821f3`, including all Node regression suites, benchmark guards, browser smoke and E2E. Latest handoff is in `docs/AGENT_HANDOFF.md`; canonical instructions are in `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`.

Remaining: extract numeric tables from BPS 2025 publications, expand regional price coverage beyond six Bapanas columns, quantify regional drivers, and complete recipes/HPP/yields/losses/storage/logistics using existing modules only. No gameplay/UI design backlog until economic data maturity.


## 2026-12-10 — Kementan full provincial producer-price matrix expanded to 15 commodities

The existing `REAL_ECONOMIC_DATA.kementanProducerPrices2024` now preserves five-year provincial/national annual series (2020–2024) for 15 runtime commodities: jagung, bawang merah, bawang putih, bayam, cabai merah, cabai rawit, kacang panjang, kangkung, kentang, mentimun, kubis, terong panjang, tomat sayur, wortel and jeruk.

For 2024, this is 511 non-null provincial observations across the 37-province table coverage (DKI Jakarta excluded). Null cells remain null. The existing translator generates 14 producer-stage relative-price previews; long-eggplant evidence is blocked from translation because the runtime terong catalog form is generic. Every preview is separate from live market price and retains pending game-anchor/market-stage approval.

The 2025 Bapanas regional price series remain separate, preserving consumer and producer stages. Existing BPS 2024 extreme-price references remain as separate source evidence; they are not substituted for full provincial matrices.

CI run 48524712372 completed SUCCESS for test commit `9ae9834e6324ec7d2c29e43dfbb35367ab20e49e`, including Node regression, all standalone tests, browser smoke and E2E. The handoff and canonical protocol were updated after implementation.

Remaining source tables in the same Kementan publication include fruit, plantation, livestock and egg commodities (tables 2.23–2.45). Extract only rows matching actual runtime IDs and preserve product-form mismatches. Numeric 2025 BPS producer-price tables remain the next latest-source extraction priority.


## 2026-12-10 — 26 runtime regional producer-price matrices and five research-only records

The existing `kementanProducerPrices2024` source register now holds 31 full 2020–2024 annual matrices from the Pusdatin Kementan 2025 publication (tables citing BPS), each aligned to the 37-province source order and preserving nulls:
- 26 records mapped to existing runtime commodity IDs, with 838 non-null 2024 provincial observations;
- five records remain unmapped research evidence (cengkeh biji kering, pala, kemiri, telur ayam ras, telur ayam buras), with 137 observations;
- 975 non-null observations across all 31 records.

No commodity IDs were created or renamed. Egg price records are not mapped to `ayam_petelur`, because that runtime ID represents the live laying bird, not an egg product. Unmapped records are surfaced by the existing crosswalk as `unmappedResearchRecords` with `unmapped_runtime_id` status.

The existing translator produces 19 relative regional producer-stage previews. Seven runtime matrices are blocked for product-form, anchor or subtype reasons. All previews remain research-to-game translations only (`runtimePriceApplied:false`), pending independent game-anchor and market-stage approval. Coconut's source series remains Rp/butir research-only and cannot alter the permanent owner es-kelapa benchmark. Cattle/goat source values are Rp/kg liveweight; game anchors are Rp/ternak and previews use only unitless provincial/national ratios with source standard-weight notes.

CI run 48527641066 completed SUCCESS for the substantive code/test commit `cd944f2f57ab6d83f582d5ccbfa8937cac650c72`, including Node suites, benchmark guards, browser smoke and E2E. The later current HEAD `1b054294820704fc490ec4c890971fcef7690748` only removes duplicate metadata keys.


## 2026-12-10 — 28 runtime matrices and 5 unmapped Kementan research records

The existing Kementan 2025 source dataset now has 33 producer-price matrices with annual 2020–2024 history and 37 province rows per matrix:
- 28 runtime-mapped matrices: 908 non-null 2024 provincial observations;
- five research-only unmapped records: cengkeh biji kering, pala, kemiri, telur ayam ras, telur ayam buras (137 observations);
- 1,045 non-null 2024 observations across the 33 source records.

All units are item-specific and published nulls remain null. No runtime IDs were added. The existing translator generates 19 relative producer-stage previews; nine matrices are blocked for product-form, source anomaly, subtype or game-anchor mismatch. Coconut research remains separate from and cannot alter the protected owner es-kelapa benchmark. Cattle/goat liveweight ratios are applied only as dimensionless provincial factors to per-ternak anchors, with source conversion notes retained.

CI run 48528259289 completed SUCCESS for test commit `8dcae1f06355590a77f0a478eba5fb39a6c5a694`, including all Node regression, benchmark guards, browser smoke and E2E. All 33 matrices pass 37×5 dimension and value/null integrity checks.


## 2026-12-10 — five additional staple-crop producer-price matrices

The existing `kementanProducerPrices2024` registry and existing `commodity_evidence_crosswalk.js` now map tables 2.3–2.7 from the official Pusdatin Kementan 2025 publication (source tables cite BPS) to existing runtime IDs:
- Kacang hijau (`kacang_hijau`), table 2.3: national Rp20,438/kg, 30/37 direct 2024 provincial observations.
- Kacang kedelai (`kedelai`), table 2.4: national Rp12,280/kg, 19/37 observations.
- Kacang tanah (`kacang_tanah`), table 2.5: national Rp20,525/kg, 37/37 observations.
- Ketela pohon (`ubi_kayu`), table 2.6: national Rp4,826/kg, 37/37 observations.
- Ketela rambat (`ubi_jalar`), table 2.7: national Rp6,401/kg, 37/37 observations.

The records retain the 2020–2024 annual history and 37 province rows, including source nulls. Existing crosswalk and translator now produce regional evidence and provisional game translation previews without applying prices to the runtime market. No new engine, runtime ID, recipe, physical unit conversion or game price behavior was created.

Current Kementan evidence total: 39 matrices, 34 mapped runtime IDs with 1,087 direct 2024 provincial observations, plus five unmapped research-only records with 137 observations. The existing translator provides 25 previews; nine mappings remain blocked for explicit identity, product form, protected benchmark or anchor/unit reasons.

GitHub Actions run 48551175394 completed SUCCESS for code/test commit `f60725ea668e79fdf5568db15e65547a653775d6`, including Node regression, standalone tests, benchmark guards, browser smoke and E2E.


## 2026-12-10 — BPS SEP 2024 UTP crop cost/yield evidence in existing crosswalk

The existing `REAL_ECONOMIC_DATA.utpCropBenchmarks2024` now stores eight official BPS SEP 2024 table records (publication 05100.25001; Catalogue 5101026). The source's thousand-Rp figures are converted arithmetically to Rp and retain the original denominator, output form, UTP system, national geography and 2024 period.

Five records map to existing runtime IDs as research references only: padi/GKP, jagung pipilan kering, bawang merah, cabai rawit, and kelapa per 100 trees. Three unmatched product forms (cabai hijau, cabai merah besar, cabai merah keriting) remain research-only and are not collapsed into generic runtime IDs. Cost components are preserved separately from published total costs; Rp10 rounding/source differences and income arithmetic differences remain explicit. BPS's incomplete cost/subsidy imputation caveat is retained.

The existing commodity crosswalk exposes the five mapped records as `utpCropBenchmarkEvidence` and three unmatched records as `unmappedUtpCropRecords`. The data explicitly disallows runtime price application and game-price translation. No game price, game bound, recipe, physical inventory unit or owner es-kelapa value changed.

CI run 48552273383 completed SUCCESS for code/test commit `77ef10d56640a4bd2e7b15da3dc530557b27477e`, including all standalone Node regression tests, benchmark guards, browser smoke and E2E.


## 2026-12-10 — 38-province annual secondary-crop production evidence

Official Kementan/BPS *Statistik Pertanian 2025* tables 2.1.5–2.1.9 are now populated in the existing `REAL_ECONOMIC_DATA.secondaryCropProduction2024` and surfaced by the existing crosswalk. The five runtime commodities are soybean (33 numeric rows), peanut (36), mungbean (34), cassava (37) and sweet potato (37), for 177 direct 2024 province observations across 38 province rows each. National totals and province-sum differences are retained; source nulls and numeric zeros remain distinct. Soybean, cassava and sweet-potato product forms are explicit; peanut/mungbean quality form remains unresolved.

The crosswalk labels this annual production as reference-only, never daily market supply or inventory. CI run 48553416917 completed SUCCESS for commit `eb79a7bbf7d8e8c602e41097f8b11149522fb75b`, including Node regression, benchmark guards, browser smoke and E2E. No game price or physical inventory conversion changed.
