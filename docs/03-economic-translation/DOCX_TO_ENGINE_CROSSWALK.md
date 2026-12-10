# DOCX / Library → Game Engine Crosswalk

Status: **crosswalk v1 — domain mapping; not runtime approval**
Date: 2026-12-10
Branch baseline inspected: `feat/production-tier-taxonomy` at `c129881c997fb48a34f6193492fbcb421fa0671a`
Owner decisions: D-001 through D-011 in `docs/01-governance/DECISIONS.md`

## 1. Purpose and boundary

This document maps the three audited Library DOCX and their domain concepts to the existing Agrotycoon code surface, intended engine responsibilities, runtime consumers to verify, and validation gates. It is a work map for AT-027 and AT-035, not an import instruction.

The DOCX are not authoritative runtime datasets:
- `harga komoditi.docx` (45 pages): value chains, business activities, cost structures, yields, prices and margins. It has received a semantic/arithmetic intake audit, but not every numeric row has been extracted into structured evidence.
- `data game.docx` (17 pages): game-oriented price, cost, yield, BEP and profit examples. Claims with incomplete source locators/denominators remain unverified or scenario assumptions.
- `data peternakan dan pertanian.docx` (17 pages): 20 product groups. All pages were read in the page audit; the records remain secondary/unverified or scenario assumptions until source reconciliation.

The translation pipeline is:

`Library/DOCX raw` → `immutable source record` → `validated staging record` → `approved game parameter/specification` → `runtime engine input` → `runtime state/transaction` → `regression test`.

A row may stop at any gate. A source record may inform a design without supplying a numeric runtime value. Missing evidence stays missing. D-009 approval is required before any operational fallback, proxy, imputation, interpolation, estimate or synthetic value. D-001 protects the owner's coconut business benchmark.

## 2. Existing code surface inspected at baseline

| Concern | Existing file / API surface | What is established by inspection | What is not established |
|---|---|---|---|
| Research evidence mapping | `js/commodity_evidence_crosswalk.js` / `AgroCommodityEvidenceCrosswalk` | Builds 60-item evidence rows, source-key integrity, research-only unmapped rows and translation previews. Preview objects explicitly say `runtimePriceApplied:false`; snapshot says `translationReadyCount:0`. | A preview is not approval, and the full end-to-end caller chain to live market state has not been verified. |
| Research → game price calculation | `js/economic_price_translation.js` / `AgroEconomicPriceTranslation` | Requires verified empirical evidence and an independent positive game anchor; regional comparison requires matching commodity, unit, stage and period. | It does not itself approve anchors, persist approved configuration, or apply prices to runtime. |
| Official/raw economic evidence | `js/real_economic_data.js` / `REAL_ECONOMIC_DATA` | Holds curated source datasets and metadata; raw research is separated from runtime price fields. | It is not a complete DOCX staging importer or a universal approved-game-data registry. |
| Shared market pricing | `js/market_engine.js` | Requires catalog price bounds; repricing is designed around a host-supplied shared transaction feed; emergency override requires a matching national authority snapshot and disaster/war event. | Browser-local orders must not be represented as global transactions. Full server-authoritative feed wiring is not proven by this file alone. |
| Production taxonomy | `js/production_tiers.js` | Defines Tier 1–4 metadata and validation; explicitly distinguishes production tier from market channel. | Tier labels do not define recipes, conversion yields, capacity, HPP or profit by themselves. |
| Unit economics | `js/unit_economics.js` / `AgroUnitEconomics` | Validates evidence status and separates bought vs own-produced inputs, fixed costs, capex, waste and profitability views. Unknown inputs are not silently zeroed. | It does not create missing recipes or certify DOCX assumptions as empirical. |
| Logistics cost | `js/logistics_cost_engine.js` | Keeps toll, fuel, driver, loading, operating and fixed costs distinct; required physical inputs/evidence are supplied explicitly; missing references can remain unavailable. | A full route network, route capacity, toll coverage and end-to-end price pass-through still need audit. |
| Storage | `js/commodity_storage.js` | Contains category storage profiles and product/environment conditions. | Each commodity/form and its WIP/opened/processed state still needs evidence and lifecycle integration tests. |
| Double-entry accounting | `js/accounting_core.js` | Defines accounts, immutable journals, idempotency and double-entry ledger primitives. | Full tax, payroll, government, market and company-event coverage must be proven by integration tests. |

The table identifies inspected code surfaces, not a claim that every file is called by every gameplay path. AT-005 owns caller/runtime tracing.

## 3. Document-to-engine mapping

| Library source / concept group | Meaning to preserve during extraction | Target game domain / engine | Existing candidate surface | Runtime contract and required test | Gate / status |
|---|---|---|---|---|---|
| `harga komoditi.docx`: raw commodity and farm production | Actor, commodity ID, product form, grade, geography, period, unit, land/stock basis, yield, cycle, labor and capital | Commodity catalog + production capacity + harvest engine | Commodity catalog; `js/production_tiers.js`; existing harvest/quantity/transformation modules to be confirmed in AT-005 | Validate product identity and unit; production quantity = documented area/stock × compatible yield only when units and period match; conservation and cycle tests | Scenario or unverified until primary evidence and physical units reconcile |
| `harga komoditi.docx`: processing / Tier 1–4 chains | Directed input/output graph, process owner, transformation stage, yield, moisture/form, loss, byproduct, cycle time, machine and labor | Recipe/transformation engine + WIP/storage + unit economics | `js/production_tiers.js`, `js/unit_economics.js`, `js/commodity_storage.js`; transformation runtime file and caller must be verified | Mass balance per batch; no double-counted byproduct; inventory and WIP movements reconcile; recipe tests per product form | No recipe promoted from DOCX-only assumptions |
| `harga komoditi.docx`: HPP and business profit | Cost object, actor boundary, quantity denominator, cash vs accrual, direct/indirect cost, capex, depreciation, inventory change, revenue and profit definition | Unit economics + company ledger + financial statements | `js/unit_economics.js`, `js/accounting_core.js` | Recompute each cost from traceable inputs; double-entry journals balance; inventory purchases are assets until consumed/sold; stand/upstream/integrated-chain views reconcile | Missing cost or denominator blocks complete profit claim |
| `harga komoditi.docx`: poultry chain | Separate grower/livebird, slaughter/RPH, carcass/fillet, byproduct and food-service actors | Livestock production + slaughter transformation + wholesale/retail + unit economics | Tier/recipe, unit economics, storage and accounting candidates | Separate liveweight/carcass/fillet units; mortality, FCR, yield and mass balance; no transfer of retailer profit to farm tier | The example's 25,000 birds, mortality, FCR and price values are scenario assumptions, not observed facts |
| `harga komoditi.docx`: paddy/rice, maize and food processing | GKP/GKG/rice, wet cob/dry shelled corn/JPK, moisture, conversion, grade and cooking portion must remain separate forms | Commodity-form registry + transformation + price stages + storage | Crosswalk, commodity units and transformation candidates | Unit conversion and yield tests must identify input and output form; never compare unlike forms or use annual output as daily market supply | Product-form/source gaps remain open |
| `data game.docx`: game price bands and market examples | Separate research observation, owner-approved game anchor, design bounds, regional factor and live market state | Price translation + market engine | `js/economic_price_translation.js`, `js/commodity_evidence_crosswalk.js`, `js/market_engine.js` | Independent anchor and approval; like-for-like regional comparison; floor ≤ quote ≤ ceiling; transactions affect only matching commodity; shared feed deduplicated | Existing crosswalk preview is not runtime price approval |
| `data game.docx`: BEP, margin and profit examples | Revenue basis, sold volume, saleable yield, all cost components, fixed/variable cost, cycle and denominator | Unit economics + accounting | `js/unit_economics.js`, `js/accounting_core.js` | BEP recomputed from contribution and fixed cost; no incomplete net-profit result; profit actor and period explicit | All DOCX-only numbers remain unverified/scenario until source-backed |
| `data peternakan dan pertanian.docx`: crop/livestock/fish groups | Source locator, actor, scale, production cycle, units, biological yield, input use, price stage, cost basis | 60-commodity research crosswalk + sector-specific production and recipes | `js/commodity_evidence_crosswalk.js`, `js/real_economic_data.js`, `js/unit_economics.js` | One source record per metric; source page/table and arithmetic checks; no generic recipe copied across species/crops | 20 groups audited; source verification and structured extraction incomplete |
| All three DOCX: labor, wages and skills | Unique worker vs role, hours, wage period, skill, productivity, employer, payroll obligation | Labor/factor-market engine + payroll/accounting | Payroll/accounting components and population/employment data; dedicated integrated labor engine not confirmed | Worker counts cannot double count; hours × wage basis reconciles payroll; labor availability constrains capacity | AT-036; engine integration audit required |
| All three DOCX: logistics, toll and distribution | Origin/destination, route, distance, vehicle class, payload, toll segment, fuel, handling, time, loss and ownership transfer | Logistics/network + distribution + regional price transmission | `js/logistics_cost_engine.js`, official toll/fuel evidence in `REAL_ECONOMIC_DATA` | Route costs sum only once; payload/capacity/time/loss constraints; tariff source and effective date; route-to-quote integration | Missing routes/tariffs stay missing; no proxy without approval |
| `data game.docx` / business examples: market supply, demand and retail | Market stage, orders, stock, sales, demand period, capacity, outlet and consumer group | Market clearing + NPC demand/supply + inventory | `js/market_engine.js`; market/order/NPC modules and callers to be verified | Supply/demand units and time steps align; one physical good is counted once; stock-flow and settlement reconcile | AT-014/015/016; server-authoritative feed remains an explicit gate |
| National and regional data linked from Library | Population, consumption basket, regional output, stocks, losses, interregional flow and seasonality | National/regional economy + aggregate household demand | National economy and background-economy surfaces listed in existing domain docs; exact module paths/callers to be verified | National identity: opening stock + production + imports − exports − losses − closing stock = net use, only for aligned definitions/periods; regional totals reconcile | AT-007/034; missing values remain null |
| Government/policy concepts in Library and domain docs | Government as buyer, stock owner, importer, tax/subsidy authority, infrastructure investor and emergency coordinator | Government policy + fiscal budget + public inventory + trade | National economy/reserve/emergency hooks are described in contracts; dedicated fiscal engine path not yet proven | Every policy has authority, trigger, lag, volume/rate, budget entry, regional allocation, stock movement and impact test | AT-030/031/033; partial foundations only |
| Inflation / cost-of-living concepts | Fixed basket and weights, household coverage, region, base period, index formula, price observation and substitution policy | CPI/price-index engine + producer/input index + price transmission | No dedicated approved inflation runtime consumer confirmed in inspected files | Laspeyres/other index definition must be explicit; compare same basket/weights/base; separate relative price movement from general inflation; deterministic period tests | AT-029; todo until definition and runtime surface verified |
| Interest, loans and financing | Principal, rate basis, compounding, payment schedule, borrower/lender, collateral/default and period | Credit/monetary transmission + loan ledger | Accounting/loan components referenced in TODO/contracts; integrated monetary engine not confirmed | Amortization and interest accrual reconcile to ledger; no duplicate interest posting; credit conditions transmit with defined lag | AT-032; partial components only |
| Taxes, subsidies, tariffs and government expenditure | Tax base, liable actor, event, rate, exemptions, collection, transfers, subsidy beneficiary, appropriation and budget period | Fiscal engine + accounting + policy | Accounting core and policy hooks; dedicated budget execution/ledger not confirmed | Tax liability, collection and government receipt reconcile; subsidy is budget expense and beneficiary receipt; balanced journal entries | AT-031; policy values require source/owner approval |
| Imports, exports and exchange exposure | Commodity form/grade, origin, world price, currency, FX rate, port, freight, tariff, quota, arrival, stock and settlement | External trade + FX + government reserve + logistics | Import caps/reserve hooks and logistics cost surface | Import flow adds stock only on arrival; FX/cash/fiscal costs recorded; export reduces domestic stock; trade balance uses consistent valuation | AT-033; source and runtime gates remain |
| Calendar, season and settlement periods | Daily/weekly/monthly/yearly period, harvest calendar, payroll/tax/interest due dates, monthly government review and annual accounts | Deterministic economic scheduler | Daily tick/monthly review/seasonal hooks referenced by existing contracts | Event order deterministic; accrual vs cash explicit; period close idempotent; save/replay tests | AT-038; orchestration still requires full audit |
| Politics and progression | Eligibility, institutions, election cycle, public approval, campaign, policy authority and dialogue triggers | Political progression + government decision layer + narrative data | Narrative/policy concepts in handoff and TODO; exact runtime module not confirmed | Player progression cannot grant omnipotent price control; policy effects bounded by fiscal/stock/legal constraints; narrative trigger reflects actual state | AT-037 deferred until economy/government gates pass |

## 4. Mandatory staging record

The audit's minimum fields are retained and expanded only where needed to preserve actor and engine lineage. A staging row should use this logical shape; fields with unavailable values remain explicitly missing/null and are never filled by guesswork:

- Identity: `record_id`, `source_doc`, `source_version`, `page_or_section`, `source_table`, `source_row`.
- Domain: `actor_id`, `business_activity`, `commodity_id`, `product_form`, `grade`, `production_tier`, `market_stage`.
- Scope: `geography`, `period`, `unit`, `denominator`, `currency`, `time_basis`.
- Evidence: `value_raw`, `evidence_class`, `source_locator`, `formula`, `input_record_ids`, `uncertainty`, `arithmetic_status`, `validation_status`.
- Translation: `target_engine`, `target_schema`, `target_field`, `transform_id`, `proposed_game_value`, `game_parameter_status`.
- Governance: `approval_status`, `decision_id`, `runtime_status`, `gate`, `test_id`.

Do not write a proposed value into the approved-game fields until a valid translation exists and its assumptions have the required approval. The source row and the translated parameter must have different stable IDs and explicit lineage.

## 5. Engine dependency order

1. **Identity and evidence:** commodity/product-form IDs, units, actor, geography, period, source locator, missingness and evidence class.
2. **Physical economy:** recipes, harvest, transformation, capacity, storage, spoilage, byproducts and logistics.
3. **Microeconomics:** unit economics, inventory valuation, double-entry accounting, labor and business cash flow.
4. **Market formation:** independent game anchors, regional price structure, supply-demand/order settlement and shared market feed.
5. **National economy:** aggregate population/consumption, regional stock-flow, interregional trade and government reserves.
6. **Policy engines:** fiscal budget, government intervention, external trade, credit/monetary transmission and inflation indices.
7. **Macro orchestration:** deterministic tick, event ordering, lags, reconciliation and scenario testing.
8. **Gameplay/politics/UI:** only after the economic gates are stable and the owner approves the phase.

This is a dependency order, not a promise that each stage is already implemented.

## 6. Immediate implementation queue

| Priority | Task IDs | Concrete next artifact |
|---|---|---|
| P0 | AT-005, AT-010 | Trace actual module imports/callers and run exact-HEAD targeted tests/CI before changing runtime claims. |
| P1 | AT-027, AT-035 | Complete page/table-level extraction inventory for the three DOCX; implement staging schema/validator and a machine-readable source-to-target registry. |
| P2 | AT-004, AT-028 | Audit independent game anchors and every regional preview; produce approved game-parameter records separately from research. |
| P3 | AT-006, AT-013, AT-020 | Complete one evidence-backed vertical slice per commodity chain (starting with the immutable coconut owner benchmark, without altering its values), then scale to all 60. |
| P4 | AT-029–AT-034, AT-036, AT-038 | Build and test inflation, fiscal, monetary/credit, trade, labor and macro scheduling only after upstream data contracts and market integration are stable. |
| P5 | AT-037, AT-023–AT-025 | Politics, UI/gameplay, monetization and localization after owner-approved economic acceptance gate. |

## 7. Open findings that must not be silently “fixed”

- The DOCX audit identifies unverified source locators, inconsistent product forms, and arithmetic/denominator conflicts. Preserve original values and record a conflict rather than normalizing them without evidence.
- Broiler livebird, carcass, fillet and prepared-food margins belong to different actors and product stages.
- Paddy GKP/GKG/rice/cooked rice and wet cob/dry shelled maize/JPK are different product forms and units.
- Annual production is not daily market supply; annual cost per hectare is not automatically monthly unit cost.
- A reported profit is not valid until its actor, activity, period, denominator and cost completeness are known.
- BPS company-group margins are not interchangeable with household/farmer/warung profit.
- Owner coconut benchmark remains immutable under D-001; national producer/consumer coconut research remains a separate evidence series.
- No tariff, route, wage, recipe, inflation weight or policy rate is created by this crosswalk. Missing evidence remains a blocker.

## 8. Acceptance criteria for this crosswalk

This v1 crosswalk is complete only for the **domain mapping layer** when every relevant Library page/table has a stable record ID, actor/product form, target engine/schema, source locator, evidence class, approval state and test mapping. This document does not satisfy that page-level extraction gate by itself. The full AT-027/AT-035 tasks also require machine-readable staging records, runtime consumer tracing, approved game parameters and passing tests.
