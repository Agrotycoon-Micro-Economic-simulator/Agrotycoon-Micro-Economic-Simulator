# Production Recipe/BOM Registry Contract

Status: schema and empty registry foundation; no recipe is approved for production execution.
Date: 2026-12-24
Schema: `data/production/recipe-registry.schema.json` (v1.3.0)
Registry: `data/production/recipe-registry.json`

## 1. Purpose and ownership

This contract defines a canonical, versioned data boundary for process recipes and bills of material. It does not create a parallel production engine. Existing module ownership remains:
- `js/production_tiers.js`: tier taxonomy.
- `js/commodity_transformation.js`: recipe validation, sourcing split and production planning.
- `js/commodity_storage.js`: registered commodity storage profiles, lots, FIFO and spoilage.
- `js/unit_economics.js`: buy/make/affiliate/hybrid cost comparison and full-cost economics.
- `js/accounting_core.js`: persistent double-entry journals and account balances.
- Existing payroll, logistics, asset, market and government/fiscal modules retain their domain ownership.

The registry is data/configuration, not a batch executor, cost engine, inventory engine or accounting ledger.

## 2. Identity and revision

Each recipe has a stable recipeId, positive revision, chainId, nodeId, actorId, optional businessId, productionTier, processId and exact productFormId. A recipe belongs to a process node and actor, not merely to a commodity ID. New revisions supersede old definitions; posted batches must retain the exact recipe ID and revision used.

Product form, grade and quantity contract must match across graph edges. A commodity may be an input in one recipe and output in another.

## 3. Input and sourcing contract

Every input records commodity ID, product-form ID, declared unit, quantity contract, quantity per batch, sourcing mode and evidence. Supported modes are buy_external, make_internal, transfer_affiliate and hybrid. Affiliate mode requires a sending business identity. Hybrid requires explicit external/internal/affiliate shares.

Shares must be non-negative and sum to exactly one within a defined numeric tolerance; positive affiliate share requires affiliate identity. Runtime validation must reconcile split quantities to required quantity and verify source capacity, inventory, product form and compatible units. JSON Schema cannot validate cross-array arithmetic; a runtime validator must do so.

## 4. Output, co-product and waste contract

Every output has commodity and product-form identity, unit, quantity, role (primary, byproduct, waste), saleability, evidence and cost-allocation metadata. Waste is not a saleable by-product. Recoverable residuals are explicitly registered as by-products.

If a recipe has multiple cost-bearing outputs, allocation method and shares must be explicit and reconcile to 1. No arbitrary equal split or implicit assignment to the primary output. Physical mass/energy/nutrient balance must be validated on compatible bases; wet and dry mass, liveweight and processed weight are never interchangeable without an approved conversion record.

## 5. Cost and asset boundary

Cost lines distinguish direct materials, labor, utilities, variable conversion, logistics, fixed overhead, depreciation, maintenance, financing interest, quality and waste treatment. Amounts are integer IDR per batch when populated; unknown amounts remain null and block full-cost completion. Cost line evidence must identify source records, period, geography and formula where derived.

CAPEX acquisition is not production OPEX. Asset acquisition, installation, commissioning, available-for-use date, useful life, residual value, depreciation method, downtime, maintenance, impairment and disposal belong to the asset lifecycle contract and accounting adapter. Depreciation is allocated once by a measured causal driver. Loan principal is a balance-sheet movement; interest is expense.

## 6. Evidence, approval and D-009

Each input, output, cost line and recipe has evidence lineage. Every evidence object must identify both `sourceRecordIds` and exact `claimIds`; each claim ID must belong to one of the referenced source records. Runtime eligibility additionally requires each cited claim to be `owner_approved` and its source record to be `corroborated` or `owner_confirmed`. Official, audited and peer-reviewed evidence requires a source locator. Derived values require source record IDs and formula. Scenario assumptions and unverified secondary data may be retained for research/scenario analysis but cannot be silently promoted to operational production values.

Unknown quantities/costs are null, not zero. A schema-valid record is not automatically approved. Operational promotion requires explicit owner approval and decision ID under D-009, all required evidence and compatible product forms/units, complete cost and allocation schedules, storage identity, regression coverage and a separate runtime integration gate. No interpolation, proxy, synthetic data or assumed production ratios are allowed without approval.

### 6.1 Source diversity and source-record governance

Government publication is not a prerequisite for evidence validity. The registry accepts official statistics, owner business records, Library videos, public online videos, recipe websites, online media, commercial menus, marketplace listings, supplier quotations, field observations, academic publications and derived records. Each source is classified by both its source type and its context; these are not interchangeable with evidence quality or approval status.

Use the source according to the claim it can actually support:
- Official statistics are useful for raw-material, farmgate, wholesale, trade, regional and macro observations where their unit, coverage and period match.
- Owner business records and direct shop observations can support actual retail prices, portions, recipes, packaging, labor, operating costs, sales volumes and margins for the observed business and period.
- Recipe demonstrations and food-business videos can support observed ingredient lists, preparation sequence, equipment, batch basis and displayed yield. A demonstration is not automatically a standardized commercial recipe; quantities, finished yield and portion size must be checked.
- Menus and marketplace listings can support advertised product/price observations, not realized sales or profitability unless transaction evidence exists.
- Media and secondary websites may support claims within their scope, with provenance and corroboration recorded.
- Gameplay/reference videos can inform design and mechanics, but figures explicitly labelled illustrative are not empirical business observations and cannot become runtime economics.

Each source record stores source type, title, creator/publisher, source locator or Library file ID, publication/access dates, context, verification status and claim-level locators. Each claim has a claim type, faithful statement, locator, review status and operational eligibility. Recipe evidence must cite the exact claim IDs, not merely the source record, and the runtime validator checks that each claim belongs to a cited source. Preserve unknown dates and metadata as null; do not fabricate URLs, authors or publication dates.

A source can be valid for one claim and invalid for another. A recipe video may substantiate a visible ingredient sequence but not actual purchase cost, labor cost, monthly profit or a stable yield. A menu price is an asking/advertised price, not proof of realized revenue. Corroboration should compare independent sources and matching product forms, units, portion sizes, regions and periods. Reposts of the same source are not independent corroboration.

Owner business records are first-class evidence. Preserve the original transaction/observation, date, location, product form, quantity/portion, included costs and whether the amount is purchase price, selling price, revenue, cost or profit. Do not replace an owner benchmark with national averages. D-001 coconut benchmark remains immutable.

The initial Library video `LIB-VIDEO-001` is explicitly classified as `gameplay_reference`: its visible panels say “Ilustrasi, bukan data asli”. Its figures are retained as observed design claims only, with runtime eligibility blocked/research-only. This classification does not impose the same restriction on other videos that document real recipes or actual business operations.

## 7. Quantity contract

The initial registry only permits `unconverted_simulation_market_units`. A displayed unit such as kg, butir, liter or porsi is descriptive metadata until a verified conversion contract is approved. The schema intentionally does not enable physical conversion. No wet maggot-to-pellet 1:1 conversion, FCR, substrate yield, crop yield, machine capacity or similar number is preloaded.

## 8. Mapping to existing transformation planner

- recipeId maps to planner id; inputs/outputs and costLines map to planner inputs/outputs/costs.
- qtyPerBatch, commodityId, unit, sourcingMode, affiliateBusinessId and sourcingMix retain planner semantics.
- Evidence objects must be adapted to the planner's current evidence shape (kind, source, period, geography) only through a reviewed adapter; do not silently discard record IDs or approval lineage.
- Existing planProduction() is a planner only. Its totalCost currently covers declared recipe cost lines and excludes FIFO material-consumption valuation. It is not safe to use as a production journal amount.

Before adding a loader/adapter, audit exact runtime import and save paths. Preserve evidence lineage in every derived batch.

## 9. Preconditions for a production executor

1. Load a schema-valid, approved recipe revision and verify referenced commodity/product-form identities and storage profiles.
2. Validate batch count, capacity, sourcing shares, unit contracts, input/output quantities and evidence.
3. Aggregate repeated input commodity IDs before FIFO planning.
4. Precompute every FIFO plan before mutation; reject shortfall, spoilage, unknown cost or aggregate/lot valuation mismatch.
5. Snapshot all touched state and ledger; consume lots and reconcile aggregate inventory quantity and cost exactly once.
6. Post balanced, idempotent material issue journals: Dr WIP / Cr raw-material inventory, preserving batch, recipe revision, entity and source IDs.
7. Keep batch in WIP until labor, utilities, overhead, depreciation and other applicable costs are settled.
8. Validate output conservation and explicit co-product allocation before creating finished/intermediate lots.
9. Post Dr finished/intermediate inventory / Cr WIP; persist batch and idempotency state; rollback all state on any failure.
10. Pass save/load, replay, duplicate, rollback, FIFO, mass-balance, lot-value and ledger reconciliation tests.

`consumeLots()` currently mutates lots but does not reconcile aggregate inventory or cost. A coordinator must not call it piecemeal before all input plans are validated.

## 10. Empty registry is intentional

The initial `recipes` array is empty. No production recipe is implied by the presence of 60 storage IDs, tier labels, illustrative video values or sample code. First candidates may be the catfish/BSF maggot/pellet/kangkung/warung chain, but each node remains blocked until its own evidence, identities, physical quantities, costs and owner approvals exist. The immutable coconut benchmark D-001 remains separate and must not be altered.

## 11. Acceptance and follow-on

Schema tests verify versioned structure, current quantity gate, empty staging state and mandatory fields. Future registry rows must add dedicated evidence and recipe tests. AT-039 remains 20% until actual runtime production functionality passes exact-SHA CI; schema design alone does not increase implementation percentage.

Next runtime slice after approved recipe rows: idempotent material issue to WIP with FIFO preflight, aggregate inventory/cost reconciliation, persistent double-entry journals and atomic rollback. Continue supplier settlement, affiliate transfer/consolidation, asset lifecycle and government/fiscal/macro integration in parallel under their existing TODO tasks.


## 12. Registry schema v1.2.0 — exact claim lineage

- Every recipe/input/output/cost evidence item carries both `sourceRecordIds` and `claimIds`.
- A claim reference must exist and be owned by one of the same evidence item's cited source records. A source-only citation is insufficient for recipe runtime eligibility.
- A recipe can be marked runtime-eligible only when each cited claim is `owner_approved`, each source record is `corroborated` or `owner_confirmed`, recipe approval/status/gate are owner-approved/runtime-integrated, and evidence status is verified/owner-approved.
- This claim gate is independent of quantity calibration. Even a fully owner-approved recipe remains non-executable while the registry quantity contract is `unconverted_simulation_market_units`.


## 7. Legacy compatibility route inventory

`data/production/legacy-route-map.json` is a separate, staging-only inventory of existing legacy routes; its schema is `data/production/legacy-route-map.schema.json`. It does not create recipes, approve quantities, or enable execution. Route IDs and commodity IDs are transcribed from live legacy configuration. Unverified process, product-form, actor, recipe ID and revision fields remain null. The registry API validates the map and the resolver remains read-only/fail-closed. Kelapa is explicitly excluded under D-001. Do not wire this map into `processCommodity()` until exact route identity, owner-approved recipe revision, claim lineage, compatible units and all operational gates are established.


## 13. Schema v1.3.0 — commodity-tagged research evidence query

- Source records may carry `commodityIds` and an `applicabilityScope`: direct observation, recipe candidate, related input, cross-species, cross-region, subsector macro, national price frame, unverified media lead or unmapped.
- The runtime registry exposes read-only `getResearchEvidence(commodityId)`, returning matching tagged source records and claim locators as defensive copies.
- The existing browser loader fetches `data/production/recipe-registry.json`; the expanded evidence registry is therefore loaded by the existing game runtime. This is evidence access, not a recipe executor or automatic parameter promotion.
- Cross-species and cross-region findings are reference evidence only. Do not transfer them to another species, region, cultivar, season or production system without validation.
- Registry remains `staging_blocked`, `recipes: []`, and `unconverted_simulation_market_units`. All new research claims remain `research_only` or `blocked`; no price, FCR, yield, BOM, HPP or physical conversion is activated.
