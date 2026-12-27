# Commit report — feed-processing machinery market snapshot

Date: 2026-12-27  
Branch: `feat/production-tier-taxonomy`  
Evidence type: supplier web-catalog listings, not formal quotations.

## Captured listings

- Choppers: Agrowindo AGR-CH65 Rp2.29m; AGR-CH200B Rp4.99m (capacities not present in captured listing).
- Hammer mills: AGR-HMR120 400–600 kg/hour, 3.5 kW, Rp7.99m Malang / Rp8.29m Jabodetabek; AGR-HMR95 up to 1,000 kg/hour, 4 kW, Rp8.49m / Rp8.79m.
- Mixers: AGR-MH50 50 kg/batch, 3 kW, Rp9.9m; AGR-MPT350 350 kg/batch, Rp16.99m Malang / Rp17.89m Jakarta.
- Pelletizers: AGR-LET150B approx. 150 kg/hour, 4 kW, Rp5.9m Malang / Rp6.49m Jabodetabek (page price Rp6.1m); ANDARO MPP-100 100–150 kg/hour, diesel 12 HP, Rp14.95m; AGR-CTKP500 300–500 kg/hour, diesel 24 HP, Rp26.989m.
- Dryer: AGR-PDR15 50 kg/batch, 3 kW, Rp16.99m live page price. A search snippet showed stale Rp15.99m; live page used.

## Machine-set arithmetic

- Four-machine dry-pellet listed subtotal: HMR120 + MH50 + LET150B + PDR15 = Rp40.78m Malang and Rp41.67m Jabodetabek.
- Andaro pelletizer alternative subtotal: Rp49.83m using Malang HMR120 price.
- Subtotals exclude cooler, conveyor/elevator, bagging, scales, testing, electrical upgrade, building/storage, freight, installation, commissioning, taxes, spares and working capital. They are not complete facility CAPEX.
- Capacity cannot be inferred from highest machine rating; 50 kg/batch mixer/dryer and unknown batch cycle times are bottlenecks. Forage chopper is a separate optional process stage.

## Gates

- All prices remain dated supplier-listing evidence, research-only and runtime-ineligible.
- No standard CAPEX, depreciation, utilization, line throughput, HPP or game price was promoted.
- AT-021 progress percentage unchanged.


## Verification

Exact-SHA GitHub Actions run `52070806829` on `cbc53bb83c19c2694cc8c1b2c7ca42dbc288e272`: **SUCCESS**, including the new machinery snapshot regression, focused broiler/BSF regression, housing/waste arithmetic regression, other configured Node regressions, syntax checks, browser smoke and E2E.
