# OWNER RULES — Research-to-Game Translation and Economic Scenario Engine

> **MANDATORY OWNER DIRECTIVE — READ IN EVERY CHAT AND EVERY AGENT SESSION.**
> This document operationalizes the owner's instruction that all research and design materials are evidence inputs to the translation system, not game values to be copied directly. It applies to every commodity, production tier, business, economic subsystem, AI agent, and future chat working on Agrotycoon.
>
> Authority: the latest explicit owner instruction remains supreme. This document does not authorize an agent to override another explicit owner decision, alter approved task scope, or claim implementation that has not been verified.

## 1. Core principle

All documents, Library files, research papers, videos, social-media content, market observations, business records, and owner calculations are **source material for translation**.

They are not automatically runtime data and are not automatically game prices.

The required direction is:

`Source evidence → normalized research records → validated indicators → game-parameter translation → existing engine → scenario calculation → game/runtime output`

The research layer describes observed real-world conditions and their drivers. The translation layer converts the complete relevant evidence into game-specific parameters. Game values are allowed—and expected—to differ from real-world observations when the game model requires it. The difference must be explicit, explainable, reproducible, and traceable.

Do not merely collect or summarize research. Find missing indicators, fill evidence gaps through research, translate existing and new evidence, and integrate the resulting parameters into the existing engine after the required audit and gates.

## 2. Evidence intake and update policy

### 2.1 Existing evidence

For data already present:
1. Preserve the original source record, owner calculation, provenance, units, denominator, scope, period, geography, product form, actor, and tier.
2. Check whether relevant indicators are missing.
3. Search for newer evidence or changed conditions.
4. Add new evidence as a new traceable record; do not overwrite historical observations.
5. Reconcile contradictions and differences in technology, species/variety, scale, region, period, quality, and process.
6. Re-run the translation when a newer indicator materially changes the evidence base or its applicable range.
7. Version the resulting game parameters and preserve the previous version and reason for change.

A source update does not automatically require a game-parameter update. The translation must determine whether the new evidence materially changes the parameter, its bounds, confidence, or applicability.

### 2.2 Missing evidence

Research effort must prioritize indicators required to calculate complete economics and scenario behavior, not merely increase the number of citations.

Search across:
- Indonesian and international academic journals, theses, technical papers, and documented field studies;
- YouTube, Instagram, TikTok, Facebook, and other relevant social platforms, including comparable demonstrations and source-channel context;
- the owner's Library videos, images, DOCX files, manual calculations, business/trading records, and field observations;
- production demonstrations, farm and livestock operations, processing methods, recipes, menus, retail businesses, supplier and marketplace listings, and trade/distribution evidence;
- official statistics and government publications where their definitions and market stages actually fit the claim.

Use BPS and other official statistics as appropriate evidence, not as the default or exclusive research basis. Macro or farmgate statistics must not be substituted for processing recipes, yields, retail portions, shop costs, or downstream margins.

For every material record, retain a source locator, publication/observation date, region, commodity and product form, actor/tier, process/technology, scale/batch, unit and denominator, quantity/yield/loss, price/cost and included/excluded components, evidence class, confidence, and validation status where available.

A video, social post, listing, or journal abstract is evidence only for what it actually establishes. A listing is not proof of a completed transaction; revenue is not profit; an omitted cost is not zero; and unlike species, processes, units, or batch bases must not be averaged together.

### 2.3 Owner-provided calculations and Library documents

Owner-provided DOCX files and manual calculations are owner-originated calculated inputs, not random assumptions. Preserve their values, formulas, context, and provenance. Do not dismiss them, silently replace them, or relabel them as arbitrary assumptions.

Research is used to corroborate, challenge with explicit evidence, calibrate, and establish applicability and bounds. If a conflict is found, retain both records and document the reconciliation; do not silently overwrite the owner's calculation.

The immutable owner coconut benchmark D-001 remains unchanged and must not be recalibrated from national data.

## 3. Research-to-game translation engine

Use and extend the existing engine and contracts. Do not create a parallel or replacement engine.

The translation system must, for every applicable commodity, product form, actor, tier, and region:
1. Identify the economic indicator being translated (e.g. acquisition price, sale price, yield, mortality, feed conversion, labor, energy, capacity, loss, fixed cost, variable cost, margin, or risk).
2. Identify the supporting evidence and applicability scope.
3. Normalize units, denominators, time basis, currency, market stage, and batch basis without destroying source values.
4. Determine the evidence-supported variation and its causal drivers.
5. Calculate a game-specific base value and lower/upper bounds.
6. Record formula, weights or selection rule, assumptions, evidence lineage, confidence, limitations, version, and approval/runtime status.
7. Run economic consistency and regression checks before promotion.

### 3.1 Game-specific bounds

The game lower and upper bounds are not required to equal the minimum and maximum observed real-world values. They are translated game parameters derived from the total relevant evidence, economic relationships, regional differences, and simulation design.

For each parameter, preserve at minimum:
- `game_value_low`
- `game_value_base`
- `game_value_high`
- unit and denominator
- applicable commodity/product/actor/tier/region/configuration
- source-record references
- translation formula or method
- evidence confidence and unresolved limitations
- parameter version and effective status

Do not claim that a game-calibrated value is a real-world observation. Do not fabricate empirical source records. A game parameter may be purpose-built, but its derivation and calibration status must be transparent.

If a required empirical input is absent, retain the source gap as NULL/unknown. Do not convert source NULL into zero or falsely label an invented number as observed data. Where owner authorization permits a game-calibration parameter to be generated from available evidence, label it as a game parameter, expose its method and uncertainty, and keep it distinct from empirical facts. If no defensible derivation is possible, leave the parameter blocked and identify the missing research.

### 3.2 Re-translation and versioning

Re-translate when new evidence changes a relevant driver, range, technology, process, cost component, regional condition, or market structure. Record:
- previous and new parameter versions;
- source records added or superseded;
- changed indicators and affected configurations;
- old and new lower/base/upper values;
- formula and reason for the delta;
- tests and downstream systems affected.

Do not erase prior evidence or parameter history.

## 4. Business configuration and sourcing engine

A commodity or business must not be represented by one universal cost or price when materially different sourcing and production configurations exist.

For every physically applicable input and production stage, the engine must support:
- external purchase from a tengkulak/collector;
- direct purchase from a farmer, farmer group, breeder, producer, manufacturer, or supplier;
- own production;
- affiliate/internal transfer between separately identified businesses;
- hybrid sourcing with configurable shares/quantities.

The selected sourcing route must change the generated economic result. It is not a cosmetic option.

### 4.1 Feed and intermediate-input configurations

For livestock, aquaculture, and other relevant production, explicitly distinguish:
- buying finished commercial feed;
- buying raw feed ingredients and mixing/formulating internally;
- producing pellets internally;
- producing maggot/BSF or other biological inputs internally;
- producing crops/by-products for feed internally;
- mixed strategies using purchased and self-produced inputs.

Self-produced feed or intermediate goods are never free. Include all applicable upstream raw materials, seed/stock, labor, utilities, water, energy, processing loss, quality, transport, packaging, storage, maintenance, depreciation, capacity utilization, financing, working capital, and waste/by-product treatment.

For an internal production chain, calculate its own BOM/process, yield, loss, capacity, unit cost, and opportunity cost. Compare that cost with external purchase on a consistent unit, quality, delivery, and time basis.

### 4.2 Assets and capital

Machinery, buildings, ponds, cages, vehicles, and other productive assets require explicit CAPEX and operating treatment:
- acquisition and installation cost;
- useful life and depreciation method;
- capacity and utilization;
- maintenance and repair;
- energy and labor;
- downtime and replacement;
- financing and working capital.

Keep CAPEX separate from OPEX. Do not expense full asset purchase immediately when accounting treatment requires capitalization. Loan principal is liability repayment, not operating expense; interest is expense. Use the existing accounting and fixed-asset engine.

### 4.3 Business-level outputs

Calculate, as applicable, acquisition cost, landed cost, BOM, HPP, output volume, quality, loss, inventory/WIP, selling price, gross margin, operating profit, cash flow, capital requirement, payback/return metrics, and risk.

Show business-segment economics separately from consolidated economics. Affiliate transfers must preserve traceability and be eliminated in consolidated revenue/cost so that internal trade does not create artificial group profit.

## 5. Scenario and disruption engine

The existing economic engine must generate different outputs for different production configurations and changing conditions. Scenario modifiers must affect the relevant physical and financial mechanisms, not merely apply an arbitrary price multiplier.

Support at least the following event families where applicable:

| Event family | Required modeled mechanisms |
|---|---|
| Pest and crop disease | incidence/severity, affected area or stock, yield/quality loss, mortality, treatment cost, downtime, spread and recovery |
| Livestock/fish disease | morbidity/mortality, growth and conversion changes, treatment, biosecurity, culling, downtime and replacement |
| Crop failure | failed area/cycle, lost inputs, salvage, replanting, yield and supply reduction |
| Small-to-large natural disasters | severity, footprint, duration, asset/inventory damage, production interruption, logistics disruption, recovery and reconstruction cost |
| Inflation | input, wage, energy, logistics, asset, financing and selling-price changes; do not assume all components inflate equally |
| Demonstrations/social unrest | labor availability, access, operating hours, transport routes, distribution interruption, demand and recovery |
| Government subsidy/incentive | eligibility, rate/amount, cap, timing, claim/receipt, fiscal source, cash-flow and accounting treatment |
| Tax/regulatory change | applicable base, rate, effective date, compliance cost, liabilities and cash flow |
| Supplier/logistics disruption | lead time, availability, procurement price, freight, stockout, substitution and safety stock |
| Demand/market shock | demand volume, willingness to pay, inventory, capacity utilization, price and substitution |

### 5.1 Event dimensions

Every event type must define, where relevant:
- event ID/type and triggering conditions;
- affected commodity, product, business, region, asset, and supply-chain nodes;
- severity/intensity and probability model;
- start, duration, persistence, and recovery curve;
- physical impact and financial transmission channels;
- mitigation, insurance, adaptation, and government response;
- stacking/interaction rules with other events;
- source or game-calibration basis;
- audit trail and deterministic replay/test behavior.

A localized event must not affect the entire country unless its footprint says so. A large event may propagate through connected supply chains, but the propagation must follow stocks, flows, substitution, logistics, and market response.

### 5.2 Interaction and feedback

Model causal chains. For example, crop failure may reduce raw-material supply; this may change procurement availability and cost, processor utilization, wholesale supply, retail price, substitution, household demand, and tax/subsidy expenditure.

The final effect depends on inventories, imports, alternate suppliers, contracts, regional connections, capacity, demand elasticity, and policy response. Do not assume a fixed direction or magnitude without modeling those conditions.

## 6. Government, fiscal, monetary, and social systems

Government/fiscal/macro is a parallel core workstream and must not be dropped while production data is being completed.

Integrate applicable subsidies, taxes, grants, procurement, imports/exports, tariffs, price interventions, reserve operations, inflation, monetary/financing conditions, public spending, disaster response, labor disruption, demonstrations, and regulatory changes with the existing government and accounting systems.

Every fiscal event must have eligibility, basis, rate/amount, budget/source, timing, payable/receivable or cash treatment, journal lineage, and auditability. Do not invent tax rates, opening balances, physical reserve units, or fiscal postings. Preserve existing activation gates and accounting invariants.

## 7. Required coverage and research priorities

The research and translation scope covers all 60 target commodities and all applicable links from upstream to downstream, including:
- primary agriculture, livestock, fisheries and aquaculture;
- aggregation, collectors/tengkulak, wholesale, distribution, storage and logistics;
- processing, manufacturing, recipes, by-products and waste utilization;
- retail, food service, menus, portions, final products and consumer-facing businesses;
- make-or-buy, internal production, feed, pellets, maggot/BSF, machinery and capital;
- business accounting, government, fiscal, inflation, market and scenario systems.

Do not force every commodity through four tiers if its real chain does not contain all four. Use the repository's approved taxonomy and preserve the distinction between process nodes, actors, product forms, and market stages.

Report coverage by commodity, tier/process, indicator, source class, translation status, and runtime integration status. A catalogue ID, citation, or staging record alone is not proof of a complete validated model.

## 8. Existing-engine integration and safeguards

Before implementation:
1. Audit the current engine, runtime call paths, contracts, schemas, tests, persistence, and save compatibility.
2. Map each required capability to existing modules and identify exact gaps.
3. Extend the existing owner-approved engine/module where possible.
4. Do not create duplicate pricing, production, sourcing, scenario, accounting, market, government, or fiscal engines.
5. Keep research registry, translated parameters, configuration state, scenario state, and runtime outputs separate but connected through explicit contracts.
6. Add regression tests for calculation, configuration differences, event effects, accounting, failure paths, rollback, idempotency, and save/load compatibility.
7. Promote only values and behaviors that satisfy evidence, approval, and runtime gates.

Preserve all existing owner decisions, task IDs, percentages, acceptance criteria, immutable benchmarks, and deferred implementation boundaries unless the owner explicitly changes them.

## 9. Mandatory workflow for every chat and agent

Every new chat/agent session must:
1. Read this document in full after `AGENTS.md` and before beginning domain work.
2. Read the full mandatory handoff, STATUS, DECISIONS, and TODO.
3. Verify the live active branch, current HEAD, recent commits, and relevant diffs.
4. Read all applicable domain contracts and evidence records before changing that domain.
5. Determine which indicators already exist, which are missing, which are stale, and which require re-translation.
6. State the target TODO IDs and acceptance criteria; preserve existing progress values unless verified evidence justifies an owner-approved update.
7. Research missing indicators and validate sources before translating.
8. Map each translated parameter to the existing engine and prove the actual runtime caller path.
9. Run the appropriate tests and verify CI only for the exact tested SHA.
10. Update TODO, STATUS, handoff, domain records, and a per-commit report as required by repository policy.
11. Report exact files, source coverage, parameter versions, integration status, tests, CI SHA, blockers, and non-changes.

No chat may treat a previous chat summary as a substitute for the repository's current instructions, source documents, code, or live branch state.

## 10. Non-negotiable prohibitions

- Do not copy real-world research prices directly into game prices.
- Do not treat research files as runtime game data.
- Do not dismiss or silently overwrite owner-calculated DOCX/Library values.
- Do not use BPS as the sole or default evidence source for all tiers and claims.
- Do not invent empirical observations, recipes, yields, feed conversion, machine costs, tax rates, physical quantities, or supplier transactions.
- Do not convert NULL to zero or silently fill unknown source facts.
- Do not model own production or own feed as free.
- Do not omit CAPEX, depreciation, maintenance, labor, utilities, losses, working capital, or financing when applicable.
- Do not double-count affiliate transfers in consolidated results.
- Do not implement events as unexplained blanket price multipliers.
- Do not replace existing engines or bypass accounting, evidence, approval, or save-compatibility gates.
- Do not silently defer government/fiscal/macro work.
- Do not change owner-approved scope, task IDs, percentages, or immutable benchmarks without authorization.

## 11. Acceptance standard

This directive is operationally satisfied only when the repository can demonstrate, with source lineage, tests, and runtime call paths, that:
- relevant research is collected and updated for missing/stale indicators;
- evidence is translated into game-specific low/base/high parameters;
- sourcing and production configurations generate distinct, explainable results;
- own-feed and internal production include complete costs and assets;
- scenario events affect physical production, supply, demand, prices, finance, and government through traceable mechanisms;
- government/fiscal and accounting remain integrated and auditable;
- all applicable commodity chains are measured and coverage gaps are explicit;
- the existing engine is extended rather than duplicated.

**This document defines required behavior and target architecture. Its existence does not prove that any engine feature, commodity model, parameter, event, or runtime integration is already implemented.**
