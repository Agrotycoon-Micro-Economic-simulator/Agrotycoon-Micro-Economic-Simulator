# Unit Economics and Business Model Contract

Status: calculator and focused tests added on `feat/production-tier-taxonomy`. This is a foundation; it is not yet wired into every business UI or transaction path.

## Owner requirement: separate business result from household cost (2026-10-17)

The accounting UI must teach the player to distinguish the business's gross/operating result from the cash left after household living costs. Do not combine every cash outflow into a single undifferentiated business-expense figure.

Required monthly views:
1. **Business income and direct operating expenses**: report revenue by business unit/commodity, direct inputs, harvest labor (Rp500 per harvested coconut), processing consumables, business labor, transport, spoilage/losses and business utilities. Calculate the business result before household costs.
2. **Household / kitchen costs**: book food and side-dish purchases in a dedicated `DAPUR`/kitchen expense group. Show the monthly itemized total. Household electricity, water, phone credit, personal fuel and bathing/laundry items should be separately identifiable; do not silently classify household utilities as business utilities.
3. **Business utilities**: costs attributable to an operating unit should be assigned to that unit or marked as an explicit allocation, not double-counted in household costs.
4. **Monthly cash movement**: show opening cash + cash inflows − business cash outflows − household/kitchen outflows − other outflows = closing cash. Show loans, developer special-investment deposits, and operating income separately; financing/investment inflows are not sales revenue.
5. **Player-facing result**: show business gross result, business costs, household/kitchen costs, other personal costs, and resulting residual/real cash result as separate rows. Rp4,000,000 gross business result minus Rp100,000–Rp500,000 business costs and Rp1,500,000 kitchen costs is an illustrative scenario only, never current game data.
6. Preserve transaction-level details and monthly rollups; each expense is counted once in the correct category. Avoid calling revenue profit, and label whether a figure is gross, operating, or after-household cash result.

Special developer investment rule: when real-money game-currency purchases are implemented and payment-verified, classify the deposit as a distinct developer-to-player-account investment/financing event, not business sales revenue and not a loan. The owner-defined dividend rate is **0.001%** (decimal fraction `0.00001`) of the explicitly defined eligible investment base per applicable distribution period. Do not implement or calculate dividends until the eligible base, period, event timing, and rounding policy are defined and payment verification exists. Never interpret 0.001% as 0.001 (=0.1%).

Implementation caution: current `js/day.js` books household food, electricity, phone credit, fuel, and bathing/laundry items under generic `HIDUP`; `js/economy.js::spend()` directly reduces cash and aggregates costs into `dayLog.expense/cashOut`. The accounting redesign must add explicit classifications and preserve backward-compatible history. Renaming a label alone is insufficient if the ledger and monthly reports still mix household and business costs. `S.livingStock` consumption semantics also need a separate audit before claiming the household consumption simulation is complete.

## Goal

Every business is described as a reproducible unit-economics scenario, then linked to upstream and downstream businesses. A 2D presentation does not limit simulation depth: production, inventory, cash, costs, prices, and supply-chain events should be modeled as data and deterministic rules.

## Non-negotiable accounting rules

1. A missing price/cost/yield is **unknown**, never zero. The calculator rejects missing required numeric values rather than publishing a fake profit.
2. Keep these evidence classes separate:
   - `official_observation`: observed in a named official dataset, with URL and period.
   - `derived_from_source`: computed from cited observations and a documented formula.
   - `game_parameter`: current balancing/config value, not a real-world observation.
   - `experimental_assumption`: temporary parameter awaiting evidence.
3. Keep geography, date/period, quality, currency, unit, and market stage attached to every price. Producer, collector, wholesale, retail, factory, and direct-sale prices are not interchangeable.
4. For bought inputs, the purchase price is the chain's input cost.
5. For self-produced inputs, show three views:
   - **stand-only cash result** excludes upstream cash costs, useful for seeing the downstream unit's immediate cash economics;
   - **integrated-chain result** includes the upstream production cost once and eliminates internal transfer revenue/expense;
   - **opportunity-adjusted result** values an internally used input at the external-sale alternative, exposing what the business gives up by not selling it.
6. Record startup capital separately from monthly operating cash flow. Depreciation is an accounting expense, not the same as a cash payment in the current month.
7. Calculate profit only when the required cost fields are complete. Evidence can still be assumption-containing; calculation completeness is not proof that data are real.
8. Keep production transformation `productionTier` (1–4) separate from `marketStage`.

## Calculator API

File: `js/unit_economics.js`

- `AgroUnitEconomics.validateScenario(scenario)`
- `AgroUnitEconomics.calculate(scenario)`
- `AgroUnitEconomics.evidenceStatus(evidence)`

Scenario fields include:
- `sellPricePerUnit`, `plannedSalesUnitsPerMonth`, `wasteRate`
- `inputs[]`: `quantityPerOutput`, `quantityEvidence`, `sourcingMode`, and either `purchasePricePerUnit` + `purchasePriceEvidence` or both `ownProductionCostPerUnit` + `ownProductionCostEvidence` and `marketOpportunityPricePerUnit` + `marketOpportunityPriceEvidence`
- `variableCosts[]`: other cost per produced unit, such as packaging, ice, feed, fertilizer, energy, consumables, or per-unit labor
- `fixedCostsMonthly[]`: rent, wages, subscriptions, maintenance, transport contracts, and other monthly fixed costs. Optional `scope` is `stand`, `upstream`, or `chain` (default `chain`).
- `capex[]`: startup asset amount and useful life for monthly depreciation; optional `scope` uses the same values. Stand-only cash results exclude upstream fixed costs, while integrated-chain results include them.
- Selling price, planned sales volume, waste rate, recipe quantity, each relevant input price, variable cost, fixed cost, and capex/useful life must each carry provenance evidence. Use a kind and, for source-backed records, URL + period. Missing provenance is surfaced as incomplete even when a scenario is numerically calculable.

The calculation reports revenue, production volume required after waste, input costs under each sourcing view, other variable costs, fixed costs, depreciation, initial capex cash outflow, operating cash profit, integrated accounting profit, opportunity-adjusted profit, HPP per saleable unit, contribution per unit, and break-even volume.

Run tests:
```sh
node tests/unit_economics.test.js
```

## Canonical benchmark: es kelapa

The existing `js/data.js` already contains a playable es-kelapa business model. Preserve it as the first benchmark and reconcile its figures before declaring it source-validated.

Current values found in the game configuration (all are **game parameters unless independently sourced**):
- Owner benchmark: direct sale of one whole coconut to a customer is Rp13,000/butir; es kelapa sells for Rp5,000/glass; one coconut yields 4 glasses. Preserve these values and do not replace the direct-customer price with a national producer/tengkulak price.
- No milk is used. Never add milk or its cost to this recipe.
- Ice: Rp20,000 per sack / 40 portions = Rp500 per glass.
- Palm-sugar syrup: current allowance Rp20,000 per batch serving 50 glasses = Rp400/glass. Owner says one approximately 1 L Tupperware serves 50 glasses with one small ladle per glass. The online Rp20,000/kg gula merah reference is only a price benchmark; the exact mass used per batch is not yet confirmed. Water and cooking fuel are not included.
- Cups: corrected to Rp15,000 per 50 cups = Rp300/cup, aligned with the existing starter-pack configuration and within observed online 16 oz/50-piece listings of roughly Rp12,100–Rp18,246 as checked 2026-10-17. Sources: https://www.blibli.com/jual/cup-16-oz-50-pcs and https://www.blibli.com/jual/cup-plastik. These are market references, not a verified owner supplier invoice.
- The corrected listed non-coconut consumables subtotal is Rp500 + Rp400 + Rp300 = **Rp1,200/glass**. The old lesson figure Rp1,525 is not supported by the listed component arithmetic and must not remain the subtotal for these three components. Rp1,200 excludes coconut, labor, water, cooking fuel, spoilage, transport, utilities, permits, rent and other fixed costs; it is not complete HPP.
- Four glasses yield Rp20,000 revenue. Relative to direct sale of the same whole coconut for Rp13,000, processing adds Rp7,000 revenue before consumables; the four glasses use Rp4,800 of listed consumables, leaving **Rp2,200 per coconut before all omitted costs**. This is a comparative contribution subtotal, not net profit.
- For external purchase scenarios, use Rp3,500/farmer or Rp5,000/collector only where those configured sourcing channels apply. For owner-orchard fruit, show cultivation/harvest cash cost and the Rp13,000 direct-sale opportunity forgone. Do not call own fruit free. The separate direct-customer sale value Rp13,000 is not interchangeable with national producer prices.
- Existing code lists labor at Rp500 per fruit, startup packages at Rp160,000 and Rp335,000, a mini-fridge at Rp2,000,000, and different demand/rent assumptions by location. Reconcile their periods and applicability before using them in an official profit comparison.

The benchmark must eventually compare at least:
1. Buy coconuts from farmer + operate a stand.
2. Buy from collector/tengkulak + operate a stand.
3. Own orchard + own stand (include real cultivation cost and harvest labor).
4. Sell harvested coconuts externally without a stand.
5. Mixed strategy: sell some output externally and use the rest in the stand.
6. Home stand versus rented kiosk/market location, using comparable demand, opening days, sales velocity, waste, labor, utilities, rent, equipment depreciation and startup cash.

Do not mark any scenario “real-data validated” until each material cost, price, yield, sales-volume and fixed-cost assumption has traceable evidence or is explicitly left unknown.

## First official coconut-price history added

`js/real_economic_data.js` now stores 46 long-form annual observations for 2002–2024: 23 producer-price points and 23 consumer-price points for unhusked coconut, in Rp/butir, national geography. Source: Pusat Data dan Sistem Informasi Pertanian, Kementerian Pertanian, *Outlook Komoditas Perkebunan Kelapa Tahun 2025*, Lampiran 27; the publication states the price series is based on BPS/Susenas and compiled by Pusdatin. Official PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/OUTLOOK_KELAPA_2025_sign.pdf

The 2024 observations are Rp3,422/butir at producer level and Rp6,061/butir at consumer level. They are historical national annual values, not live prices and not a local price for every region. The existing game parameters (farmer Rp3,500, tengkulak Rp5,000, whole coconut direct sale Rp13,000) remain unchanged and must not be relabeled as these official observations. They represent separate game settings/market contexts.

Test: `node tests/real_economic_data.test.js` checks the 46 rows, source metadata, 2024 values, units and market-stage separation. These observations improve coconut-price calibration; they do not provide stand demand, es-coconut recipe costs, labor, rent, yields or business net profit.

## Extend to every business chain

Build recipes as a directed graph of product inputs/outputs, not as isolated tier multipliers. Examples from the owner's blueprint:
- Coconut -> fresh coconut / coconut milk / coconut oil -> es kelapa, food, soap, VCO, herbal cosmetics.
- Paddy -> rice / rice flour -> cooked rice, porridge, catering.
- Maize and other crops -> food products and animal-feed inputs.
- Feed ingredients -> homemade pellets -> poultry/fish/livestock growth, with formulation, machinery, electricity, labor, wastage, and feed conversion ratio all evidence-tagged.
- Livestock -> live animals / meat / milk / eggs -> processed goods -> retail or food service.

Every recipe needs unit conversions, yield, byproducts, losses, cycle time, labor, equipment/capex, storage, transport, and a source or explicit assumption for each relevant parameter. Tier changes the production/processing class; it must not automatically apply a profit multiplier. The actual margin must emerge from inputs, conversion yield, demand, capacity, prices, and costs.

## Real-data acquisition policy

Use official source series where available: BPS producer-price and production statistics; Bapanas producer/consumer datasets; Bank Indonesia PIHPS market-level food prices; Ministry of Agriculture fertilizer references; SPORA feed price data; SIMPONI Ternak prices; official logistics tariffs and route costs. Keep raw files, source metadata, period, geography, unit, retrieval date, quality flags, rejected rows, duplicate counts, and missing counts.

The existing registry is a small curated snapshot, not thousands of historical observations. Do not describe the game as calibrated from thousands of real records until a reproducible bulk import has actually produced and validated that volume of distinct observations.

## Acceptance criteria for the first complete vertical slice

- A single es-kelapa recipe produces traceable unit HPP and monthly P&L.
- Buy-vs-own sourcing scenarios are comparable and internal transfer sales are eliminated from consolidated accounts.
- Startup capex, depreciation, working capital, cashflow and operating profit are separate.
- Unknown required values block a complete profit result.
- Every cost/price has evidence class, source, period, geography and unit as applicable.
- Tests cover unit conversion, waste, zero sales, fixed costs, depreciation, break-even, own-vs-buy and missing-data behavior.
- No backend/Supabase work until the local frontend and simulation engine are accepted.


## 2026-12-10 — BPS SEP 2024 UTP cost/yield research register

The existing `REAL_ECONOMIC_DATA.utpCropBenchmarks2024` now carries eight BPS SEP 2024 crop benchmark records. Five are exposed in the existing commodity crosswalk for padi, jagung, bawang merah, cabai rawit and kelapa; three unmatched chili forms remain research-only. Fields include production value, production cost, BPS-reported income, producer price, unit cost, productivity where published, detailed cost components where extracted, denominator and arithmetic reconciliation.

**Do not treat these records as complete recipes or game HPP.** They are national UTP observations for 2024. They do not provide every commodity's regional cost, input quantities, exact quality, full imputed-cost coverage, fixed assets, financing, losses, packaging or logistics. Cost component sums that differ from published totals are retained as source differences. Do not force the values to balance, and do not derive missing fields by reverse calculation.

The research records are deliberately separated from `COMMODITY_ECONOMICS` game anchors and from runtime market prices. They set `runtimePriceApplied:false` and `gamePriceTranslationAllowed:false`. The kelapa record uses a per-100-tree denominator and Rp/kg producer unit; it cannot overwrite or be converted into the owner-defined es-kelapa whole-fruit benchmark. The next stage is to supply verified physical input quantities and recipe yields to the existing `AgroCommodityTransformation` and `AgroUnitEconomics` modules; unknown values remain null.


## 2026-12-25 — published livestock cost-share allocation boundary

The research dataset REAL_ECONOMIC_DATA.livestockCostStructure2024 exposes official 2024 livestock cost composition shares from Kementan Ditjen PKH Renstra 2025–2029 Table 3 (source cited by the table: BPS SEP 2024). These are percentages of the source's reported production cost; they are not nominal IDR amounts, unit costs, complete HPP, or Tier 1–4 recipes.

The existing AgroUnitEconomics.allocatePublishedCostStructure(totalProductionCost, profile) helper accepts a separately supplied total cost and derives each component as:

component amount = totalProductionCost × published sharePct / 100

Requirements:
- The total production cost must come from a separately identified source or explicitly classified scenario input. This helper does not infer it.
- The profile must carry source ID and locator. The output retains evidence lineage and is always a preview with runtimeEligible:false.
- A source dash remains null/not reported or not applicable. It is never silently converted to zero.
- Component percentages are not normalized. The output reports observed share sum, difference from the source's reported total, allocated amount and residual.
- Source discrepancies remain visible: goat component sum 100.11%, dairy 100.01%, buffalo 100.01%, pig 99.99%; sheep feed is 55.75% in Table 3 but 55.77% in the narrative.
- Only matching production categories may use a profile. The laying-duck profile is not a duck-egg per-kg cost; buffalo and pig are retained as unmapped source-only categories.

This allocation helper does not add recipes, create missing empirical quantities, calculate complete HPP without a source-backed total, or grant game/runtime eligibility. The dataset is research evidence; all downstream cost/recipe/runtime promotion gates remain in force.


## BPS enterprise livestock census 2024 — separate company-scope cost evidence

The `REAL_ECONOMIC_DATA.livestockEnterpriseCensus2024` dataset preserves Kementan Pusdatin's February 2026 summary of BPS's 2025 census of enterprise conditions during 2024. Its observation unit is incorporated livestock companies (breeding/cultivation), not household farms. It must remain separate from BPS SEP 2024 UTP/business-unit profiles and from the Kementan Renstra cost-share table.

Two source cost profiles are available:
- Cattle enterprise: concentrate 35.69%, forage 20.90%, wages 14.01%, other feed 13.06%, fuel/lubricants 1.90%, electricity/water 1.14%, medicines 4.93%, other 8.37%. Source wording is “perusahaan peternakan sapi”; category scope includes beef cattle but excludes dairy. Crosswalk mapping to `sapi_potong` is contextual and carries a warning.
- Goat enterprise: wages 52.18%, concentrate 15.32%, forage 10.10%, other feed 17.08%, fuel/lubricants 1.92%, electricity/water 1.63%, medicines 1.21%, other 0.56%.

The national large/small livestock enterprise expenditure shares are feed 68.31%, wages 16.61%, medicines 4.43%, electricity/water 1.12%, fuel/lubricants 2.08%, and other 7.44%. They are a sector-wide company-scope mix, not a species profile.

The existing `AgroUnitEconomics.allocatePublishedCostStructure` may be reused only when an independently sourced total production cost is supplied. It calculates component allocation previews; it does not establish the total cost, nominal HPP, unit cost, physical yield, or runtime eligibility. The census profile values are not automatically interchangeable with the SEP 2024 cost shares because the survey populations and cost categories differ. Preserve both series and their distinct denominators.

Additional scope cautions: species activity counts overlap because a company may raise multiple species; rounded revenue/expenditure/profit totals must not be used for precise margin calculation; the reported rupiah value of annual liveweight gain is not kg; and the source's final Rp1.13 million figure has no explicit species label and remains unassigned.


## BPS 2025 enterprise-count evidence boundary

The BPS 2025 large/small livestock establishment table reports 200 incorporated establishments by legal form (PT/CV/Firma 187, BUMN 3, cooperative 2, foundation 8). This is a market-structure/context indicator only. It is not a sample of household farms, a count of active operators in the cited table, or a production denominator. Do not divide national costs, output, or revenue by this count to fabricate per-company or per-head unit economics. Missing activity/status/species fields remain null. The integrated engine exposes the count with `runtimeEligible:false` and `gamePriceTranslationAllowed:false`.


## BPS 2023 aggregate company-cost evidence boundary

The BPS 2023 company publication provides national totals for wages, fuel, electricity/water, feed, medicines and other expenses, plus feed subcategories. These are aggregates for incorporated large/small livestock enterprises and are explicitly provisional. They may support national historical context and research-only cost composition, but not commodity-specific HPP, per-head/per-kg cost, or household-farm unit economics. Do not divide national aggregates by enterprise count to synthesize a unit cost. Preserve the published Rp0.01 million discrepancy between the sum of expense components and the reported total.


## BPS enterprise survey reference-period and input-use semantics

For the BPS 2024 enterprise census, SIRUSA metadata ID #79168 specifies complete enumeration, enterprise-level unit of collection/analysis, nationwide coverage, and reference period 2024 collected in 2025. Feed expenditure is defined as feed purchased and actually used/given to livestock during the year. This is a consumption/use basis, not automatically equal to cash purchases or stock acquisitions in the same period. Preserve this distinction in inventory valuation and cash-flow modelling. Do not apply the 2024 methodology record to the 2025 reference-period publication collected in 2026 without its own metadata.


## BPS SEP 2024 UTP — normalized land-area cost preview (2026-12-25)

The existing commodity evidence crosswalk scales BPS SEP 2024 UTP per-hectare cost and productivity observations to the existing 4 m² crop module using:

- normalizedCostPerGameArea = reportedProductionCostPerHa × (gameAreaM2 / 10,000)
- normalizedYieldPerGameArea = reportedYieldKgPerHa × (gameAreaM2 / 10,000)

| Commodity/product form | Production cost per 4 m² | Yield per 4 m² | Source basis |
|---|---:|---:|---|
| Padi GKP | Rp6,115.036 | 1.854 kg | Table 2.1; 4,635 kg/ha |
| Jagung pipilan kering | Rp4,594.424 | 1.7176 kg | Table 2.2; 4,294 kg/ha |
| Bawang merah, umbi kering panen dengan daun | Rp30,114.436 | 2.92 kg | Table 2.3; 7,300 kg/ha |
| Cabai rawit segar | Rp13,843.016 | 1.48 kg | Table 2.7; 3,700 kg/ha |

This is a source-unit normalization preview, not final HPP, not an approved game cost, and not runtime input. The BPS publication notes that some cost/subsidy imputations have not yet been estimated. Product-form and quality gates remain open for padi, maize, shallot and cayenne pepper. Cost components are scaled separately and their printed rounding differences are retained.

The publication's reported cost per production unit (Rp/kg) is a distinct statistic from the ratio of aggregate cost per hectare to aggregate yield per hectare. Both are preserved; the engine does not silently substitute one for the other. This distinction is material because the two values do not reconcile for these UTP records.

BPS UTP coconut uses a denominator of 100 trees, not hectares; it is not area-scaled. It does not change the owner's immutable coconut/es-kelapa reference. Green chili and curly red chili productivity have been completed from Tables 2.4 and 2.6, but remain unmapped because the runtime catalog has no exact product-form IDs.
