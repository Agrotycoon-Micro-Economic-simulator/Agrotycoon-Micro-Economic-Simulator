# Commit report — housing CAPEX and livestock waste-to-value research scope

Date: 2026-12-26  
Branch: `feat/production-tier-taxonomy`  
Pre-work HEAD: `b26ae87ad86af3f9af0484632a2e6558cc85e9f5`  
Latest verified code/test SHA: `7022e82715e583e6b29732fa21d44503d9624edd`  
Exact-SHA Actions run for that code/test SHA: `51931444090` — SUCCESS. This pass adds research data and documentation only; no runtime code changed and no new CI run is claimed.

## Research additions

Created:
- `docs/02-research/market-intelligence/LIVESTOCK_HOUSING_WASTE_BIOGAS_COMPOST_CASES_2024_2026.md`
- `data/research/livestock-housing-waste-biogas-compost-cases-2024-2026.json`

Four Indonesian case studies are recorded:
1. Close-house layer facility design: Rp5,804,164,080 building investment across 538.2 m² and 772.2 m² floors; bird capacity and full equipment scope remain missing.
2. Karawang cattle-dung biogas installation: Rp32,470,000 implementation cost; 15 participants; output/capacity and OPEX remain missing.
3. Pinrang group biogas installations: Rp82,410,000 and Rp75,375,000 CAPEX; reported year-one OPEX Rp15,300,000 and Rp18,000,000. Livestock feed-related OPEX is kept separate from waste-processing OPEX.
4. Sleman integrated biogas/compost design: estimated 9.24 m³ biogas/day, 1.42 LPG 3kg cylinders/day, annual energy savings Rp10,266,000 and bio-slurry value Rp26,980,000. These are design estimates, not realized cash revenue.

No cross-case averaging or denominator conversion was performed. The record preserves missing herd size, manure input, TS/VS, digester capacity, CAPEX breakdown, OPEX, product quality and realized sales.

## BPS producer-price locator

Located official BPS publication *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025*, catalog 7103013, publication 06200.26009, released 24 April 2026. Official metadata says monthly rural producer-price survey across 38 provinces. Numeric tables have not yet been extracted from the official PDF; AT-042 remains open. Do not replace these monthly 2025 observations with annual 2020–2024 Kementan data.

## Owner scope and TODO

Added AT-044 for:
- livestock housing CAPEX and facilities;
- player-selectable compliant disposal, raw manure sale, compost, biogas, digestate/bio-slurry and other validated routes;
- capacity, yield, quality, mass balance, environmental compliance, labor, energy, transport, OPEX/CAPEX, depreciation, BEP/NPV/IRR and accounting;
- preventing double counting between sales revenue and avoided costs.

Updated TODO, STATUS and monthly handoff. AT-044 is linked to AT-006, AT-008, AT-013, AT-020, AT-039 and AT-021. No parent-task percentages were increased.

## Runtime and verification gates

- No production/runtime engine code changed.
- No runtime CAPEX/OPEX, HPP, recipe, yield, price or game parameter was added.
- No gameplay choice or disposal/biogas feature was activated.
- Research records are `research_only`; `runtimeEligible:false`.
- Exact-SHA CI run `51931444090` remains evidence only for code/test SHA `7022e827...`; this documentation/research pass has no new CI run.
- AT-042 remains open pending numeric extraction from official BPS tables.
