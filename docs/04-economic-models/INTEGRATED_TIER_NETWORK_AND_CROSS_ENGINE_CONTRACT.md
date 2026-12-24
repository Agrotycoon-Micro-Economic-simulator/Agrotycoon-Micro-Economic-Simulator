# Integrated Tier Network and Cross-Engine Contract

Status: architecture contract and implementation gate; not a claim of runtime completion.
Date: 2026-12-24
Scope: connect all 60 commodities through evidence-backed Tier 1–4 value chains and integrate their events with market, accounting, government, fiscal, inflation, labor, logistics, trade and time engines.

## 1. Objective and boundary

Agrotycoon must model a connected production economy, not 60 isolated buy/sell counters. Each commodity is mapped to the real upstream/downstream processes applicable to its product form. A commodity may participate in multiple chains and have several routes to market. Tier labels describe production transformation, not retail channel or business size.

The design target is that players can create substantial value by controlling multiple stages, reducing avoidable external costs, using by-products, improving quality/yield, coordinating capacity and selling into higher-value downstream markets. This is a simulation objective, not a guarantee that every tier or commodity is profitable in every region, season or policy state. Some tiers may rationally operate at a loss, idle, exit or sell externally. Forcing positive margins at every node would undermine the educational value of costs, scarcity, competition and risk.

Do not create a parallel engine. Extend existing modules only after actual runtime callers, APIs, tests and save contracts are traced. This contract does not approve prices, yields, conversion ratios, tax rates, policy defaults or numeric runtime parameters.

## 2. Tier definitions

- Tier 1 — primary production/extraction: farming, livestock, aquaculture, forestry, mining, energy extraction and raw material production.
- Tier 2 — primary handling/semi-processing: cleaning, sorting, drying, milling, slaughter, pressing, refining, basic material conversion and bulk aggregation.
- Tier 3 — industrial/advanced processing: formulation, fabrication, component manufacture, food processing, packaging, assembly and intermediate/final industrial goods.
- Tier 4 — specialized distribution and final value realization: wholesale, retail, food service, specialist services, installation, maintenance and final customer/business delivery.

A tier is assigned to a process node, not permanently to a commodity ID. The same commodity can be a Tier 1 output in one chain, a Tier 2 input in another and a Tier 4 final sale in a third. Market channel (farmgate, collector, wholesale, retail, export) remains a separate dimension.

## 3. Universal value-chain graph

Each chain is a directed, versioned graph containing:
- chain, node, actor, commodity, product-form, tier and process identifiers;
- input/output item IDs, compatible physical units, grade/specification and moisture/dry-matter basis where relevant;
- recipe/BOM, yield, loss, co-product/by-product, rework and waste streams;
- batch size, cycle time, capacity, utilization, labor/skill hours, energy, water, land and equipment;
- inventory/WIP transitions, storage conditions, shelf-life and transport requirements;
- variable costs, shared-cost allocation drivers, fixed costs, capex, depreciation, financing and tax treatment;
- evidence lineage, source period/geography, evidence class, approval state and runtime gate.

Edges may connect different commodities and owners. By-product loops or substitute inputs are allowed only when process compatibility and physical/nutritional equivalence are established. Graph validation must reject cycles that create material from nothing; legitimate recycling loops require explicit losses, energy and time.

## 4. Profitability and value creation

For each actor and tier, report external revenue; internal transfers for segment reporting; produced, sold, internally consumed, rejected, lost and closing-inventory quantities; variable production cost, labor, utilities, logistics, storage and quality cost; fixed overhead, depreciation, financing and tax; gross/contribution margin, operating profit, cash flow, accounting profit, break-even volume and return on invested capital when inputs exist.

For the consolidated chain, eliminate internal revenue and internal purchases/costs. Consolidated external revenue is recognized only when goods/services leave the controlled chain for an external customer. Consolidated profit must equal external sales less actual external costs and recognized expenses, with inventory/WIP/capex treatment consistent with accounting policy. Internal transfer prices may support segment incentives and opportunity-cost analysis but must not inflate consolidated revenue or profit.

Measure value creation against explicit alternatives: sell raw output externally, process it, use it internally, store it or leave capacity idle. Processing can add value but also adds cost, risk, spoilage, capital intensity and demand uncertainty. A downstream tier is not inherently more profitable.

## 5. Physical conservation

Every process batch must reconcile opening input + external receipts + internal receipts = consumed input + closing input + recorded loss. Process input must reconcile to saleable outputs + co-products + by-products + waste + process loss, on compatible units and clearly defined moisture/energy/nutrient bases.

Never compare wet kg with dry kg, liveweight with carcass weight, paddy with milled rice, latex with dry rubber, fresh leaf with processed tea, or raw crop with flour without a verified conversion specification. Numeric conversion requires a source or owner-approved game parameter, period, grade/form and denominator. Unknown is NULL/blocked, not zero. No fallback, imputation, proxy or synthetic operational value without D-009 approval.

## 6. Circular inputs and own production

Own-produced inputs are not free. Record complete upstream cost once, then transfer the inventory lot to the receiving process. Segment reports may display transfer and opportunity values; consolidated statements eliminate the transfer pair while retaining actual external costs and depreciation.

Circular systems quantify both sides:
- feed/substrate substitution requires comparable output, nutrient or functional equivalence, quality and loss-adjusted quantities;
- crop-water reuse requires measured water quality, treatment, nutrient balance and fish/crop performance;
- by-product use requires safety, contamination, storage and processing costs;
- shared equipment/labor/utilities require measured allocation drivers such as hours, kWh, m3, area, batches or throughput.

The catfish–BSF maggot–kangkung–warung chain is the reference pattern, not a universal recipe. Video values remain scenario assumptions, not observed prices or yields. Maggot production costs count; pellet savings use the actual formulated ration; kangkung has its own crop ledger; internal fish/vegetable transfers are eliminated on consolidation.

## 7. Engine responsibilities and event contract

Existing engines remain authoritative in their domains. A coordinator may order events but must not duplicate domain calculations.

1. Commodity/form registry: canonical IDs, product forms, units, grades and quantity contracts.
2. Production/tier process: validated recipes, batch execution, capacity, yield, loss, co-products and WIP.
3. Unit economics: per-node and per-chain HPP, contribution, fixed cost, capex/depreciation, opportunity cost and profitability.
4. Inventory/storage: lot receipts, reservations, FIFO/valuation policy, WIP, spoilage, write-off and transfer.
5. Labor/payroll: worker identity, role, skill, hours, wage, employer cost, payroll liability/payment and labor capacity.
6. Logistics: route, mode, distance, freight, toll, fuel, handling, lead time, capacity and transit loss.
7. Market/order settlement: quotes, orders, fills, external transactions and price discovery. Internal transfers are not external market demand/supply unless an approved design explicitly says otherwise.
8. Company accounting: balanced, idempotent double-entry journals; accrual, cash, inventory, COGS, assets, depreciation, debt, tax and period close.
9. Government/fiscal: policy authority, approved tax/subsidy/tariff, procurement, reserve, imports, infrastructure, debt, budget, cash and stock journals.
10. Inflation/monetary: price-index measurement and approved transmission channels; relative commodity price movements are not automatically general inflation.
11. National/regional economy: aggregate production, consumption, household/non-household demand, population cohorts, stocks, trade and locality allocations.
12. Time/event scheduler: deterministic daily/monthly/annual ordering, lag, idempotency, replay and save migration.

Canonical event envelope fields: eventId, eventType, schemaVersion, gameTime, periodId, actorId, chainId, nodeId, commodityId, productFormId, quantity, unit, locationId, sourceRecordIds, approvalState, correlationId and idempotencyKey. Concrete schema implementation requires compatibility audit.

Events are append-only facts. Consumers validate units, approval and provenance; reject duplicates; process each event once; emit traceable derived events; and preserve causation/correlation. A policy decision is not a fiscal journal until valid cash/stock movement is posted. A planned order is not a completed transaction. A quote is not a realized sale. A scenario is not an observation.

## 8. Deterministic simulation order

Proposed sequence for engineering validation, not an approved runtime tick change:
1. Load approved state, calendar, policy version and opening balances.
2. Apply exogenous shocks and scheduled policy decisions with effective dates/lags.
3. Resolve labor, land, equipment, credit and logistics capacity.
4. Execute production batches and transformations; record inputs, outputs, losses and WIP.
5. Apply storage aging, quality changes, spoilage and write-offs.
6. Create orders, match external trades and settle inventory/cash.
7. Execute government procurement, import, reserve release and subsidy/tax only when source, authority, budget and accounting gates pass.
8. Update regional supply-demand and market prices from eligible external transactions.
9. Calculate CPI/PPI from approved baskets and observations; apply only explicitly approved transmission rules.
10. Post payroll, interest, tax and other accrual/payment events according to due dates.
11. Close period; reconcile company/government ledgers, stock-flow, national accounts and consolidated chains.
12. Persist versioned state and deterministic event cursor.

Actual ordering must be reconciled with existing daily/monthly code before implementation; do not reorder gameplay ticks based on this proposal alone.

## 9. Government and macro integrity

Government policy is an accountable actor, not a hidden multiplier. Each intervention needs authority in the game model, objective, eligibility, budget, source of funds, volume, region, lag, beneficiary, payer, price/quantity effect and double-entry fiscal treatment. Tax assessment, collection, refund, subsidy, tariff, procurement, imports, reserve release, infrastructure, debt and interest must reconcile to the government ledger and national stock-flow.

Inflation measurement uses approved representative baskets, weights, base period, region and observed/game transaction prices. CPI, PPI, commodity relative prices, asset prices and exchange rates are separate series. A CPI reading does not itself mutate every market price. Monetary/credit transmission requires explicit instruments, counterpart balance sheets, lag and tests.

No default tax rate, reserve opening balance, currency conversion, fiscal amount, CPI basket weight or monetary parameter becomes authoritative solely because a legacy module has a fallback value. Unapproved defaults remain identified as scenario/legacy behavior until approval and fiscal integration.

## 10. Educational requirements

Players must be able to inspect why each business earns or loses money at each tier; where value is added and where waste, bottlenecks, spoilage or financing costs occur; how supplier/customer relationships transmit price, quality and availability; why internal transfer revenue is not consolidated profit; how taxes, subsidies, tariffs, debt and procurement affect firms and government budgets; why inflation differs from one commodity price increase; and how policy trade-offs distribute benefits/costs across households, producers, workers and regions.

Expose causal traces and financial statements, not only a green profit number. Show uncertainty and evidence class where appropriate.

## 11. Acceptance gates for all 60 commodities

A commodity is not integrated merely because it has a Tier 1–4 label. Per commodity record:
1. applicable product forms and stages;
2. real process nodes and actor ownership;
3. upstream/downstream commodity edges;
4. input/output units, yields, losses, co-products and cycle;
5. capacity, labor, capital, energy, water and logistics;
6. inventory/storage/WIP behavior;
7. external market route and internal chain destinations;
8. unit economics per actor and consolidated chain;
9. accounting, tax and government event mappings;
10. evidence, source gaps, owner approvals and regression tests.

Report coverage as validated nodes/edges/processes over required scope, not just commodity count. Each chain passes mass balance, unit compatibility, inventory reconciliation, journal balance, idempotency, save/load and consolidated-profit reconciliation. Unknown data blocks only the affected execution path; it is never silently replaced.

## 12. Current integration gaps

- production_tiers.js is taxonomy/validation metadata, not a complete recipe/transformation engine.
- unit_economics.js supports buy/own sourcing, costs and profitability scenarios, but recipes and caller wiring must be verified.
- accounting_core.js provides double-entry primitives; full production/internal-transfer/payroll/fiscal event coverage is not established by its existence.
- market_engine.js requires catalog bounds and a host-supplied transaction feed; server-authoritative feed wiring must be proven.
- inflation_engine.js is a measurement calculator requiring approved baskets/provenance; no approved basket or market mutation adapter is established.
- government_fiscal_engine.js is standalone; national treasury/reserve operational trace integration and fiscal posting remain gated.
- background_economy.js contains default policy multipliers affecting NPC flows without corresponding fiscal journals. This is legacy/scenario behavior, not approved real fiscal policy.
- Internal transfer elimination, payroll, recipe/BOM callers, event ordering and end-to-end consolidated statements require source-level trace and exact-SHA integration tests.

## 13. Required regression suite

All-60 graph validation and product-form/unit compatibility; per-batch conservation/by-product accounting/loss; capacity/labor/equipment/input shortage; buy-vs-own sourcing and opportunity cost; inventory lot/FIFO/WIP/storage/spoilage/write-off/internal transfer; recipe/BOM consumption and finished-good yield; external orders/fills exactly once; company/government double-entry balance, payroll, debt, tax and subsidy lineage; fiscal stock/cash roll-forward tied to invoices and approved currency/units; CPI/PPI reproducibility and separation from relative price changes; deterministic tick/replay/idempotency/save migration/E2E; and segment-to-consolidated revenue/cost/inventory/profit reconciliation.

Invented test fixtures must be isolated as test_only and cannot enter production data.

## 14. References

Owner decisions: docs/01-governance/DECISIONS.md (D-001, D-002, D-003, D-009).
Progress: docs/01-governance/TODO.md (AT-005–AT-008, AT-013–AT-022, AT-027–AT-038).
Research crosswalk: docs/03-economic-translation/DOCX_TO_ENGINE_CROSSWALK.md.
Reference chain: docs/03-economic-translation/INTEGRATED_CATFISH_MAGGOT_KANGKUNG_CHAIN.md.
Government/inflation contracts: docs/04-economic-models/GOVERNMENT_FISCAL_ENGINE_CONTRACT.md and docs/04-economic-models/INFLATION_INDEX_ENGINE_CONTRACT.md.
