# Business Sourcing, Make-or-Buy and Capital Investment Contract

Status: design/acceptance contract with partial runtime implementation for external procurement receipts; remaining make/internal, affiliate, asset and consolidated flows are not complete.
Date: 2026-12-24
Owner requirement: every business can choose external procurement, own production, or a mixed sourcing strategy for each input and process.

## 1. Purpose

The player must be able to operate any economically and physically valid business model: buy all raw materials and focus on downstream Tier 4 activity; buy selected intermediate goods while producing other inputs; or vertically integrate from raw production through processing, distribution and final sale. These are not separate game modes. They are sourcing and ownership choices attached to each input, process and business entity.

The same commodity may be externally purchased, internally transferred from another player-owned company, or produced by the consuming company. The choice can differ by location, period, supplier, product grade, quality, volume, capacity and available capital. Players may change strategy over time, subject to contracts, asset capacity, working capital, inventory and production lead time.

## 2. Required sourcing modes

Every recipe/BOM input supports at least:

- buy_external: purchase from NPC/player/market supplier; use delivered purchase price, freight, handling, insurance, duties/tax where applicable, quality adjustment, payment terms and supply risk.
- make_internal: produce in the same legal/accounting entity; consume actual upstream inputs, labor, utilities, equipment time, maintenance, losses, overhead and depreciation. No free input.
- transfer_affiliate: receive from another player-owned entity; record lot movement and segment transfer price, but eliminate internal revenue/purchase in consolidated accounts.
- hybrid: allocate quantity among valid sourcing routes, with explicit shares or lot-level procurement decisions. Shares must sum to required quantity and respect capacity and unit compatibility.
- buy_contract / import_external may be represented as external procurement subtypes with supplier, delivery, currency, lead time, contract and border-cost fields. Do not create duplicate economics if existing procurement/trade modules already support them.

Do not force a single sourcing mode for an entire company. Each input line can have a different source, and each production batch can consume lots from multiple sources.

## 3. Make-or-buy decision engine

For a comparable delivered quantity, grade, quality and period, expose:
- external delivered cost per usable unit;
- internal full production cost per usable unit;
- incremental cash cost and incremental accounting cost;
- opportunity cost of consuming an internally produced item instead of selling it externally;
- required working capital and capex;
- capacity utilization, minimum efficient scale, batch size and lead time;
- expected yield, reject/spoilage and quality variance;
- supplier concentration, stockout risk, price/FX exposure and logistics disruption;
- financing cost, asset depreciation, maintenance, downtime and replacement reserve;
- tax/subsidy/duty treatment, only from approved policy and fiscal interfaces.

Decision output is advisory and explainable, not a hard-coded optimizer that chooses on behalf of the player. Show assumptions and evidence. Compare like with like: identical product form, grade, delivery point, unit, moisture/dry-matter basis, timing and payment terms. If a required conversion or cost is unknown, mark the comparison incomplete rather than assuming zero.

Internal production may be cheaper at full utilization but worse at low utilization because fixed cost and depreciation are spread over fewer units. External purchase may have a higher unit price but avoid capex, idle capacity, technical risk and working-capital burden. The player must see this trade-off.

## 4. Full cost model for own production

Every own-production process must calculate or explicitly block on:
1. Direct material inputs and consumables, including upstream raw materials and by-products at a defensible valuation.
2. Direct labor by role, skill, hours, wage, employer contribution and payroll timing.
3. Utilities: electricity, fuel, water, steam, telecom and waste treatment as applicable.
4. Variable conversion costs: packaging, additives, repairs/consumables, testing, quality assurance, sanitation and process losses.
5. Logistics: inbound raw materials, inter-stage transport, storage, handling and outbound delivery.
6. Fixed operating costs: rent/land lease, insurance, licenses, administration, security and fixed maintenance.
7. Capital assets: machine/building/pond/vehicle/tool purchase, installation, commissioning, financing, useful life, residual value, depreciation method, maintenance, downtime and replacement.
8. Working capital: inventory days, receivables, supplier credit, cash conversion cycle and borrowing/interest where enabled.
9. Loss and co-product allocation: reject, spoilage, scrap, rework and by-products with explicit mass balance and valuation method.

Do not double-count. Capex is an asset/cash outflow at acquisition, not an immediate full operating expense; depreciation is allocated across useful periods. Loan principal is a balance-sheet cash/liability movement, not an expense; interest is an expense. Maintenance is expensed or capitalized according to explicit accounting policy, not both. Report cash flow separately from accrual/accounting profit.

## 5. Machinery and asset accounting

A pellet-making line or maggot-processing setup is an asset owned by an identified business entity. Acquisition flow:
- approved supplier quotation/invoice and purchase order;
- asset ID, category, location, owner, identity if applicable, purchase and installation cost;
- cash/credit/loan funding split;
- commissioning date, available-for-use date, useful life, residual value, depreciation method and maintenance plan;
- capacity and technical compatibility with recipe/process, including unit/hour, uptime and batch constraints;
- journal posting: debit fixed asset (including eligible directly attributable installation cost) and credit cash/payable/loan according to funding.

Subsequent periods:
- depreciation: debit depreciation expense, credit accumulated depreciation;
- repair/maintenance and utilities posted to relevant expense or inventory/WIP allocation;
- impairment/disposal/sale, proceeds, accumulated depreciation and gain/loss;
- downtime reduces available capacity; replacement capex is a new approved investment;
- debt drawdown and principal repayment affect cash and liability; interest is expensed separately.

The same asset cannot be depreciated in full in multiple business units. Shared equipment cost is allocated by measured machine hours, throughput or another approved causal driver. If an asset serves pellet manufacture for several fish farms, allocate depreciation and operating costs across actual output/use records, not arbitrarily.

## 6. Example: pellet, maggot and fish production choices

For a catfish business, the player can choose:
- buy 100% formulated pellet externally;
- produce pellet internally using purchased ingredients and a purchased/owned pellet machine;
- produce BSF maggot internally and use it as part of a nutritionally validated ration while buying the remaining pellet;
- buy maggot/ingredients externally if a valid market product and supplier exist;
- operate a hybrid feed plan across batches and seasons.

The model must distinguish raw substrate received by BSF; substrate processing, labor, equipment, water, energy and loss; larvae harvested, sorted, processed/dried/milled, rejected and saleable; nutrient composition and ration formulation on a consistent dry-matter basis; pellet and maggot inclusion rates, feed conversion and fish output; pellet purchase avoided only relative to a comparable validated baseline ration and fish output; opportunity value of maggot that could have been sold externally; pellet machine capex, useful life, capacity, downtime, maintenance and depreciation; fish survival, biomass gain, harvest, grade and cycle duration.

Do not assume wet maggot kg replaces pellet kg one-for-one. Do not invent inclusion rates, FCR, substrate conversion, yield, machine price or useful life. Those remain NULL/blocked until source-backed or owner-approved as game parameters. The same option architecture applies to all other commodities using their own technical recipes and conversion contracts.

## 7. Accounting and inventory treatment

External purchase:
- debit raw-material inventory (and eligible landed cost);
- credit cash, accounts payable or financing;
- on consumption, debit WIP/production cost and credit raw-material inventory.

Own production:
- debit WIP for actual direct/allocated production cost;
- credit raw-material inventory, payroll payable/cash, utilities payable/cash and applied overhead;
- on completion, debit finished/intermediate inventory and credit WIP;
- on sale, debit COGS and credit inventory; recognize external revenue separately.

Affiliate transfer:
- decrement sending entity inventory and increment receiving entity inventory with lot, quantity, unit, quality, location and ownership trail;
- segment ledgers may show transfer-out/in at declared transfer price;
- consolidated reporting eliminates internal revenue and internal purchase/COGS markup; preserve upstream actual costs, inventory and asset depreciation exactly once.

No transaction is posted twice. Event IDs/idempotency keys and source invoice/batch/asset IDs trace the full route. Inventory quantity and accounting value reconcile by lot and period.

## 8. Player experience and educational outputs

For every input and process, provide a comparison panel:
- Buy externally / Make internally / Transfer from own affiliate / Hybrid.
- Delivered unit cost, full unit cost, incremental cash requirement and opportunity cost.
- Capex and working capital required; capacity and utilization.
- Break-even utilization/volume and payback/cash recovery where inputs are sufficient.
- Profit and cash flow by business unit and consolidated chain.
- Supply risk, quality, lead time, waste, and sensitivity to price/volume/energy/wages/interest.
- Evidence class and unknown fields.

Players can start as a Tier 4 operator purchasing all inputs externally, then reinvest profits into upstream assets and production. Conversely, they can sell upstream outputs externally if internal demand is weak or downstream capacity is constrained. Vertical integration is an option, not a forced progression path.

## 9. Acceptance tests

- Same recipe calculates external-buy, own-make, affiliate-transfer and hybrid cases without double counting.
- Hybrid source allocations reconcile exactly to required recipe quantity and compatible units.
- Unknown price/yield/conversion/capacity does not silently become zero.
- Own-produced input includes all upstream material, labor, utilities, loss, fixed cost and depreciation exactly once.
- Machine purchase creates a fixed asset and balanced funding journal; depreciation starts only from approved available-for-use date and is allocated once.
- Loan principal is not expensed; interest is expensed; cash flow differs transparently from accounting profit.
- Shared machine cost allocation reconciles to total depreciation/operating costs.
- Inventory lot quantities and values reconcile across raw material, WIP, finished goods and affiliate transfer.
- Internal transfer elimination produces no artificial consolidated revenue or profit.
- Make-or-buy comparisons normalize product form, grade, unit, delivery point, period and payment terms.
- Batch mass balance, capacity, labor, downtime, stockout, spoilage and save/load tests pass.
- End-to-end report explains why the selected strategy is profitable or loss-making.

## 10. Existing engine reuse and known boundaries

js/unit_economics.js already distinguishes buy and own sourcing, counts integrated own-production cost, exposes opportunity value, variable/fixed costs, capex/depreciation and cash/accounting profit, and blocks unknown required inputs. Extend its schema/callers only if tests prove a missing capability; do not duplicate it.

js/accounting_core.js already supplies a double-entry ledger, fixed-asset and accumulated-depreciation accounts, loan liability, depreciation expense, payable and idempotent journals. This is accounting infrastructure, not proof that procurement, asset acquisition, depreciation schedules or production WIP are fully wired.

The exact caller paths for recipe/BOM, inventory valuation, payroll, asset register/depreciation schedule, procurement contracts, loan servicing and consolidated elimination must be traced before runtime changes. This document is not approval to invent default prices, asset costs, useful lives, tax rates or production ratios.

## 11. References and governing rules

- docs/04-economic-models/INTEGRATED_TIER_NETWORK_AND_CROSS_ENGINE_CONTRACT.md
- docs/03-economic-translation/INTEGRATED_CATFISH_MAGGOT_KANGKUNG_CHAIN.md
- docs/01-governance/DECISIONS.md, especially D-001, D-002, D-003 and D-009.
- js/unit_economics.js, js/accounting_core.js, inventory/storage, production and market modules.


## 12. Runtime implementation checkpoint — 2026-12-24

The first external-procurement receipt path is implemented through js/procurement_transactions.js, reusing existing js/commodity_storage.js and js/accounting_core.js owners.

- Required transaction identity: purchase ID, supplier ID, invoice/bukti reference, commodity ID. Required economics: positive quantity and integer IDR unit price, freight total and handling total. Payment mode: cash or supplier credit.
- Landed cost: quantity × purchase unit price + freight + handling. A supplier receipt creates a storage lot, updates aggregate inventory quantity and inventory cost, and persists procurement provenance. If pre-existing stock has positive quantity but unknown aggregate valuation, receipt is blocked; unknown value is not converted to zero.
- Cash purchase reduces player cash and posts Dr 1200 / Cr 1000. Supplier-credit purchase leaves cash unchanged, increases trade payable, and posts Dr 1200 / Cr 2000. Supplier payable is included in current finance debt summary.
- Existing AccountingLedger supports toSnapshot() and fromSnapshot(); procurement journals persist in state.accountingLedger, with a compatibility mirror in legacy state.ledger. Legacy historical journals are not automatically migrated. The accounting page renders the structured ledger.
- Purchase ID is the idempotency key. Replaying identical payload does not duplicate stock/journal; changing payload under the same ID is rejected. Transaction state rolls back if lot receipt or ledger posting fails.
- UI exists on stock.html and selects the 60 IDs from the storage registry. This does not imply that 60 process/BOMs or physical-unit conversions are complete.
- Quantity remains unconverted_simulation_market_units; kg/butir conversion is not enabled. Tax/VAT, import duties, supplier market settlement and fiscal posting are not yet part of this receipt slice.
- Verified exact source/test SHA: fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f; GitHub Actions run 51579152584, success, 18/18 steps.

Acceptance still outstanding: supplier registry/quotes/settlement; market/national-economy integration; make-internal batch execution and WIP; affiliate stock transfer and consolidated elimination; CAPEX/asset lifecycle/depreciation; full payroll/utilities/working-capital; persistent business-level sourcing decisions; and validated process/BOM integration for all 60 commodities.
