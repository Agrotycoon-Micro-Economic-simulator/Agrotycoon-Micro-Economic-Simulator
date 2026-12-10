# Agrotycoon — Data Maturation & Competitor Research Register

Status: DATA-FIRST / RESEARCH AND RECONCILIATION PHASE  
Branch reviewed: `feat/production-tier-taxonomy`  
Reviewed HEAD: `84690e2bc47120bfd7b28caca9a254bd8ef6785d`  
Date: 2026-12-10

## 1. Authority and source-of-truth contract

This register implements the project owner's instruction:

1. Library documents and images are the DESIGN reference: intended features, relationships, flows, and player-facing behavior.
2. GitHub is the IMPLEMENTATION and empirical-data reference. Existing official-source observations, research extracts, provenance, and verified runtime values must not be replaced by example numbers in Library DOCX files.
3. The owner's explicit decisions govern conflicts in design and scope.
4. A DOCX example is not empirical evidence. It can define a mechanic, interface example, or illustrative scenario, but it must not overwrite an official observation or a source-backed runtime value.
5. This phase matures and reconciles data before new gameplay/government/NPC systems are implemented or activated. Existing empirical data files are protected from speculative rewrites.

## 2. Population scenario decision

**Required game-world population: 200,000,000 statistical residents.**

This is a game scenario parameter, not a claim about Indonesia's measured population. It must never overwrite BPS/Dukcapil observations or their source periods.

The existing GitHub architecture contract already documents the 200,000,000-resident scenario in:
- `docs/WORLD_SIMULATION_ENGINE.md`
- `docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md`

The owner has confirmed that this existing 200 million scenario must remain. The previously proposed 200 million target is cancelled because changing the established model would add unnecessary migration and reconciliation work. The national model also describes 38 province aggregates and approximately 1,000–5,000 representative agents. Preserve the 200 million statistical population while separating it from rendered/individually simulated characters.

Target architecture to specify after data readiness:
- Population cohorts and economic aggregates represent all 200 million residents.
- Background regions not currently explored remain data/state aggregates; they do not instantiate per-resident game objects.
- Individual pedestrian/vehicle/NPC entities are streamed only where spatially relevant to the player camera, nearby gameplay, or a required local interaction.
- When an area unloads, its visible entities are despawned; durable economic consequences are committed to regional aggregate state.
- The visible-NPC budget is a performance setting to be measured on target devices, not a fixed population claim.
- The aggregate economic clock must continue outside the player's explored area without running individual navigation, animation, collision, or per-agent decision loops for every resident.

This register records the required 200 million scenario. It does not silently change existing runtime behavior in this data-maturation phase.

## 3. Current GitHub evidence inspected

The reviewed branch already contains:
- `js/national_economy.js`
- `js/background_economy.js`
- `js/world_simulation.js`
- `js/real_economic_data.js`
- `js/logistics_cost_engine.js`
- `js/market_engine.js`, `js/market_chain.js`, and player/NPC order-book modules
- `data/administrative_regions/` with 2025 administrative-code datasets
- 60-commodity audit and data-register documentation
- national/regional market, historical-data, unit-economics, and commodity-tier contracts
- regression tests for background economy, accounting/inventory, commodity processing/storage, finance, and market systems.

Important current limitations explicitly documented in the model:
- Some commodity demand weights are game-balance indices, not physical kg/tonne measurements.
- Locality population outside authoritative detailed datasets is derived through allocation rules, not verified resident counts.
- Government reserve targets and intervention thresholds are experimental game parameters.
- Regional logistics rerouting is not yet a complete physical interprovincial shipment network.
- NPC aggregate pools are not yet individual firms with separate cash, debt, inventory, and accounting ledgers.
- Producer-stage order-book matching does not yet cover every processing/wholesale/retail stage.
- Toll coverage is partial and conflicting route-scope observations are quarantined; unknown tolls must not be treated as zero.
- DOCX example values must not be promoted into empirical data without independent source verification.

## 4. Competitor research — transferable design patterns

### Sim Companies
Official beginner guide describes producing goods in farms/ranches and trading with other companies through an exchange or contracts. Its economy is not fixed and can change over time.
Transferable design questions:
- How do input costs, production capacity, inventory, and order execution constrain output?
- How do player companies and NPC market demand interact without guaranteed sales?
- How are contracts, partial fulfillment, and market prices reconciled?
Source: https://simcompanies.atlassian.net/wiki/spaces/GUIDES/pages/196609/Guide%20for%20beginners

### Capitalism Lab
Official product material describes retail, manufacturing, farming, mining, distribution, staffing, R&D, advertising, brand/quality/price competition, subsidiaries, and stock markets. Its City Economic Simulation material adds GDP components, taxes, public expenditure, imports/exports, political parties, and government mode.
Transferable design questions:
- Separate corporate books from government treasury and public-service budgets.
- Make tax and public expenditure feed back into household welfare, labor, demand, and business profitability.
- Treat production, wholesale, retail, warehousing, and distribution as connected but separately measurable stages.
Sources:
- https://www.capitalismlab.com/press-kit/
- https://www.capitalismlab.com/ces-dlc/
- https://www.capitalismlab.com/ces-dlc/government-mode/
- https://www.capitalismlab.com/economic-schools-thought/

### Cities: Skylines II
Official feature material describes households, businesses, services, employment, consumption, taxes, subsidies, resources, and connected economic flows. Citizen lifepaths connect residence, work, education, shopping, and public services.
Transferable design questions:
- Household income and budget constraints must connect to demand.
- Firms should respond to labor, resource access, market opportunities, and expected profit.
- Government support and public services must have explicit fiscal sources and costs.
Sources:
- https://www.paradoxinteractive.com/games/cities-skylines-ii/features/economy-production
- https://www.paradoxinteractive.com/games/cities-skylines-ii/features/citizen-simulation-lifepath

### OpenTTD
Official game and manual material describe multimodal passenger/cargo transport, industry chains, transfer stations, production inputs/outputs, and capacity expansion.
Transferable design questions:
- Physical shipment quantities must be bounded by vehicle, route, station, warehouse, and handling capacity.
- Transport delays and route bottlenecks must affect actual delivered inventory, not only a price multiplier.
- Cargo units, distance, loading, transfer, and delivery must reconcile end to end.
Sources:
- https://store.steampowered.com/app/1536610/OpenTTD/
- https://wiki.openttd.org/en/Manual/Industries

### X4: Foundations
Official product material describes a persistent simulated universe where factions trade and build independently, with stations and production chains continuing without direct player control.
Transferable design questions:
- Background economic progress can be simulated in aggregate.
- The player's local view should be a presentation/interaction layer, not the only place where the economy exists.
Source: https://store.steampowered.com/app/392160/X4__Foundations/

### Grand Theft Auto V — spatial population presentation
Rockstar's public PC material confirms a population-density setting affecting pedestrian and vehicle traffic. NVIDIA's technical performance guide documents how pedestrian density changes with that setting. These public sources support density/performance scaling, but do not disclose Rockstar's proprietary streaming implementation.
Transferable design questions:
- Separate world population statistics from currently instantiated pedestrians.
- Bound visible traffic/pedestrians and scale local density to hardware.
- Stream visual entities as the player moves; persist durable world/economic state separately.
Sources:
- https://www.rockstargames.com/newswire/article/25o2411812a31k/grand-theft-auto-v-is-now-available-for-pc
- https://www.nvidia.com/en-us/geforce/news/grand-theft-auto-v-pc-graphics-and-performance-guide/

## 5. Data-maturation gates — must pass before system implementation

### Gate A — Canonical identity and units
- Every commodity has a stable ID, canonical name, category, raw/processed stage, and tier.
- Every observation declares quantity unit, price unit, currency, packaging/basis, moisture/quality basis where relevant, geography, market level, and period.
- Rupiah, Coin, kg, tonne, liter, piece, bunch, sack, and package conversions are explicit and tested.
- Gabah vs rice, dry maize vs wet/feed maize, whole coconut vs coconut flesh, producer vs wholesale vs retail prices remain distinct.

### Gate B — Evidence and provenance
- Every empirical value has publisher, source title, source URL, reference period/effective date, geography, market level, unit, retrieval date, and quality status.
- Keep raw source observation immutable; normalization and derived values are separate.
- Distinguish official observations, calculations derived from official observations, third-party secondary reports, owner-provided business benchmarks, and experimental game assumptions.
- No unsupported value is silently filled with zero or described as official.
- Conflicting source scopes are quarantined until reconciled.

### Gate C — Commodity and production chain
- Reconcile all 60 commodities and every input/output link.
- Validate conversion yield, by-products, moisture loss, spoilage, shelf life, storage conditions, labor, capacity, production time, capital, and inventory valuation.
- Every HPP calculation must declare included and excluded cost components.
- Verify mass balance: opening stock + production + inbound - sales/consumption - outbound - loss = closing stock.
- Verify value balance and avoid double-counting harvest labor, inventory acquisition, operating expense, and CAPEX.

### Gate D — Regional supply, demand, and prices
- Separate household demand, non-household/institutional demand, intermediate industrial demand, government procurement, and exports.
- Convert physical demand into regional requirements only where official consumption and population coverage supports it.
- Derived local allocation must be labeled and must conserve parent/province totals.
- Keep producer, wholesale, retail, and executed transaction prices separate.
- Price movement must be causally explainable by available supply, demand, stock cover, substitution, logistics, seasonality, quality, and policy.
- Price floors/ceilings are game rules only when explicitly defined; they are not automatically HPP or observed market prices.

### Gate E — Government fiscal and policy data
Before implementing the government design, mature the data dictionary for:
- government tiers and authority (national, province, regency/city, district/locality);
- revenue accounts (tax types, rates, tax bases, collection frequency, arrears, non-tax revenue, dividends, customs);
- expenditure accounts (public services, infrastructure, salaries, procurement, subsidies, transfers, debt service);
- treasury, debt, bonds/borrowing, budget balance, reserve funds, and audit trail;
- food reserves (commodity, physical quantity, quality, storage location, age, target cover, procurement/release price, rotation/loss);
- imports/exports (origin/destination, tariff, quotas, port/customs, freight, FX, lead time);
- policy effects and lag structures, with experimental parameters separated from empirical data.
No government budget, reserve, tax, import, or subsidy amount may be invented from an illustrative DOCX example.

### Gate F — Logistics and tolls
- Every route is an origin-destination pair, not a generic road-name price.
- Toll entries retain vehicle class, entry gate, exit gate, effective date, official decision/source, and route scope.
- Freight costs include fuel, distance, payload, vehicle efficiency, driver, maintenance, loading/unloading, toll, permits, insurance, depreciation/financing, spoilage, and time where applicable.
- Unknown route/toll data remains unknown; it must not become a zero-cost route.
- Physical capacity and delivery lead time must reconcile with inventory movement.

### Gate G — NPC demographic and economic aggregates
- Required scenario population is 200,000,000, explicitly separate from empirical reference population.
- Define cohort dimensions: locality, age band, household size, income class, occupation, employment status, sector, and consumption profile.
- Ensure all cohort counts sum exactly to 200 million and no population is duplicated between localities.
- Define household income, disposable income, consumption budget, savings, labor supply, unemployment, migration, and lifecycle transitions.
- Keep active visual NPC count separate from representative economic-agent count and statistical resident count.
- Do not create 200 million per-resident game objects.

### Gate H — Cross-domain reconciliation and tests
- Reconcile commodity mass balances, financial double-entry, stock valuation, HPP, production capacity, household demand, regional flows, government accounts, and transport charges.
- Add deterministic fixture scenarios: normal market, local crop failure, route closure, input-price shock, import delay, government reserve release, and recovery.
- Test conservation and invariants, not only expected hard-coded output values.
- Record test command, first failure, full exit status, and branch/commit for every verification.

## 6. Explicit implementation hold

Until the data-maturation gates are reviewed and accepted:
- Do not replace verified source-backed values with DOCX examples.
- Do not activate a new government, political, tax, reserve, or NPC behavior system based only on illustrative figures.
- Do not convert experimental indices into physical quantities without evidence.
- Do not treat the 200 million scenario as a BPS observation.
- Do not change `main`, create a new branch, merge, cherry-pick, reset, or force-push without explicit authorization.
- Continue auditing, source reconciliation, data dictionaries, calculation validation, and tests first.

## 7. Next data-first work sequence

1. Build a complete inventory of all runtime datasets and source registries.
2. Crosswalk each Library design requirement to its GitHub implementation/data field.
3. Audit the 60-commodity catalog and production chains against raw source observations.
4. Audit regional demand, population allocation, and household/non-household demand separation.
5. Audit government fiscal/reserve/import policy inputs and classify every parameter as sourced, derived, or experimental.
6. Complete toll route coverage and resolve quarantined scope conflicts.
7. Publish a data-readiness matrix with blockers and test evidence.
8. Only after these gates are ready, implement the approved government, demographic, background economy, and spatial streaming systems.

## 8. Research source note

Competitor descriptions above are based on official developer/publisher pages or official game guides where available. They are design references, not proof of internal engine implementation. GTA's exact pedestrian streaming internals are not publicly verified here; any detailed claim about its proprietary code requires further research.


## 9. First-pass readiness findings from the existing 60-commodity research register

The existing `docs/COMMODITY_60_BULK_DATA_REGISTER.md` explicitly reports:
- 60/60 owner commodity inventory rows are listed.
- 8 owner rows have directly relevant producer-price observations; one poultry observation is per bird and is not yet comparable per kg.
- 0 rows have a complete validated price + cost + yield + loss + fixed-cost model.
- 0 runtime approvals are recorded by that research-register checkpoint.

Interpretation: the catalog inventory is complete as a list, but the full unit-economics evidence package is not complete. This does not mean every existing runtime commodity record is empty; it means the research register does not authorize a complete empirical business model for any of the 60 owner rows at that checkpoint. Keep these two statuses separate.

The same register records unresolved or partial evidence, including:
- BPS livestock SEP 2024 table extraction/access blockers and pending primary-PDF visual reconciliation.
- Aquaculture/fishery cost evidence that remains pending or incomplete.
- Producer-price records that cannot be promoted to retail prices or complete HPP/profit models.
- Source arithmetic discrepancies that must be preserved as source-reported and calculated values, not silently corrected.
- Missing yield, mortality, feed conversion, storage loss, conversion, fixed capital, and cycle-time evidence for multiple sectors.

### First data-maturation acceptance table

| Domain | Current verified state | Required disposition |
|---|---|---|
| 60 commodity inventory | 60/60 listed | Keep catalog IDs; finish evidence coverage per commodity |
| Complete empirical unit economics | 0/60 approved at register checkpoint | Block full HPP/profit claims until price, cost, yield, loss, fixed cost, and unit basis reconcile |
| Producer prices | 8 owner rows with directly relevant observations at register checkpoint | Preserve producer stage; do not infer retail/processed stage |
| Livestock economics | Several partial tables; unresolved extraction/reconciliation remains | Extract source tables and visually reconcile printed pages |
| Aquaculture/fishery | Partial output references; cost model incomplete | Obtain and reconcile official cost/yield evidence |
| Government fiscal model | Policy architecture exists; key intervention values experimental | Build source-backed fiscal/accounting inputs before activating policy behavior |
| Population scenario | Prior design contract says 200m | Confirmed: retain 200m statistical residents; keep distinct from observed demographic series |
| Locality population | Some authoritative weights; many derived equal-share estimates | Mark derived allocations; do not present as official locality population |
| Non-household demand | Official source identified; numeric extraction pending | Extract separately from household consumption and reconcile |
| Toll/logistics | Partial verified route matrix; source scope conflicts quarantined | Complete origin-destination and vehicle-class coverage; unknown remains unknown |

## 10. Government-model data status — no activation authorization yet

The current national design document describes a government reserve prototype with a starting reserve at 25% of monthly demand index, a 30-day target, procurement up to 5% of monthly demand, release up to 15% of monthly demand under a low-cover/high-price condition, and imports up to 10% of monthly demand subject to treasury. These are explicitly experimental game parameters, not empirical Indonesian policy values.

Before these controls can be treated as mature inputs, the model needs:
- a government budget baseline and accounting period;
- revenue bases and tax collection assumptions;
- reserve inventory in physical units by commodity and location;
- storage capacity, quality, aging, rotation, shrinkage, and spoilage;
- procurement and release mechanisms with actual budget/cash constraints;
- import origin, landed cost, FX, lead time, port capacity, tariff, and domestic substitution;
- policy trigger thresholds with sensitivity analysis and scenario tests.

Do not copy government amounts or percentages from Library illustrations into runtime. A design feature can be specified now while its empirical and balance parameters remain blocked.



## 11. Owner decision update — population scenario confirmed at 200 million

Date: 2026-12-10.

The temporary 250,000,000 proposal is cancelled. Retain the existing 200,000,000 statistical-resident scenario already used by the GitHub architecture contract. Do not migrate runtime population allocations or regional weights to 250 million. This avoids unnecessary rebalancing and preserves continuity with the established model.

The 200 million figure is a game simulation scenario parameter, not a substitute for empirical BPS/Dukcapil population observations. Keep official demographic datasets, dates, and geographic coverage unchanged.

The performance architecture remains unchanged: population exists as statistical cohorts/aggregates; only locally relevant visible NPCs are instantiated as individual world entities. Unexplored regions continue through aggregate economic state, not per-resident GameObjects.
