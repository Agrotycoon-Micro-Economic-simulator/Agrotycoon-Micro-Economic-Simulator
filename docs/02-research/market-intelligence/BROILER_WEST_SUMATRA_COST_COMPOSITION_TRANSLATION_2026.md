# Broiler West Sumatra — per-kg cost composition translation (2026)

## Status and scope

- Dataset source: Henggi Apedro and Afiza Wulandari, “Financial Efficiency of Closed House and Open House Systems in Small and Medium Scale Broiler Production in West Sumatra,” *Jurnal Peternakan* 23(1), 26–35, February 2026, DOI [10.24014/jupet.v23i1.38871](https://doi.org/10.24014/jupet.v23i1.38871).
- Primary source locations used: Table 1 (capital allocation/financing), Table 2 (cycle income statement and cost composition), and Table 5 (CAPEX allocation). The publisher PDF is available at https://ejournal.uin-suska.ac.id/index.php/peternakan/article/download/38871/13720.
- Scope: four study cases in a 2×2 design: closed/open house × small/medium scale. The translation is an arithmetic preview only.
- Status: `derived_research_translation_preview`; `runtimeEligible=false`; `gameParameterApproved=false`; no recipe, feed BOM, HPP runtime, game price or CAPEX parameter is approved.

## Translation method

The paper reports cycle-level total cost, liveweight output and five cost-composition shares (feed, DOC, electricity, labor and depreciation). It states that cost per kg excludes finance costs.

For each case:

\[
C_{kg} = \frac{C_{cycle}}{W_{live,cycle}}
\]

\[
C_{i,kg} = C_{kg} \times \frac{s_i}{100}
\]

where (C_{kg}) is reported-total-cost-derived cost per kg liveweight, (C_{i,kg}) is the share-derived cost contribution for category (i), and (s_i) is the paper's published percentage for that category.

This preserves the source denominator and does not assume a carcass yield, retail yield, birds-placed denominator, or physical conversion beyond the paper's reported liveweight. It does not recalculate the paper's cost shares from incomplete line items. Small deviations from 100% are retained as source rounding.

## Translated cycle cost per kg liveweight

All amounts below are derived from the published cycle cost and liveweight, rounded to the nearest rupiah. The five component amounts are derived from the published cost shares, not separately observed invoice totals.

| Study case | Total cost/kg | Feed/kg | DOC/kg | Electricity/kg | Labor/kg | Depreciation/kg | Share sum |
|---|---:|---:|---:|---:|---:|---:|---:|
| Closed house — small | Rp19,551 | Rp14,012 | Rp3,715 | Rp954 | Rp442 | Rp428 | 100.00% |
| Closed house — medium | Rp17,985 | Rp12,284 | Rp2,962 | Rp869 | Rp329 | Rp1,540 | 99.99% |
| Open house — small | Rp19,261 | Rp13,361 | Rp4,659 | Rp435 | Rp555 | Rp248 | 99.99% |
| Open house — medium | Rp19,237 | Rp12,637 | Rp4,255 | Rp454 | Rp306 | Rp1,587 | 100.01% |

### Source inputs retained

| Case | Liveweight (kg/cycle) | Total cost (Rp/cycle) | Feed share | DOC share | Electricity share | Labor share | Depreciation share |
|---|---:|---:|---:|---:|---:|---:|---:|
| Closed house — small | 5,653 | 110,521,913 | 71.67% | 19.00% | 4.88% | 2.26% | 2.19% |
| Closed house — medium | 36,457 | 655,678,578 | 68.30% | 16.47% | 4.83% | 1.83% | 8.56% |
| Open house — small | 4,508 | 86,829,420 | 69.37% | 24.19% | 2.26% | 2.88% | 1.29% |
| Open house — medium | 24,534 | 471,958,735 | 65.69% | 22.12% | 2.36% | 1.59% | 8.25% |

## Interpretation boundaries

1. **Feed and DOC dominate the reported cost structure.** Their combined share is 90.67%, 84.77%, 93.56%, and 87.81% respectively. These are case-specific shares, not universal broiler coefficients.
2. **Scale and housing remain separate dimensions.** The study reports the lowest total cost/kg for its closed-house medium case. This does not establish that closed-house technology always reduces costs; the study is a four-farm comparative case study.
3. **Depreciation is included in total cost.** The derived depreciation/kg is a share allocation of the source total cost. Do not add it again to total cost/kg.
4. **Finance costs are excluded by the paper's note.** Interest, loan fees, and financing cashflows must be separately modelled if a game business takes a loan.
5. **CAPEX is not annualized again here.** Table 5 lists buildings, equipment, generators and licensing, but a reusable game depreciation schedule still needs asset-level useful lives, residual values, maintenance and replacement cycles.
6. **Published arithmetic conflicts remain intact.** Existing research data retains the source's published gross-profit values and the independently calculated revenue-minus-cost differences; no silent balancing is applied.
7. **Five cycles/year is the study's annualization assumption.** This translation uses one cycle only and does not promote five cycles as a universal production frequency.
8. **No carcass or retail conversion is inferred.** The denominator is kg liveweight. Slaughter yield, carcass weight, cutting loss, processed-product yield, packaging and downstream retail costs require their own evidence.

## Integration

- Extended the existing `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js`.
- Added `costCompositionSharesPct`, `costCompositionPerKg`, `costShareSumPct`, `costShareDeltaPct`, and `costPerKgExcludesFinanceCosts` to each West Sumatra case preview.
- Extended `tests/broiler-academic-translation.test.js` to check all four cases, source-share totals, per-kg component arithmetic and the non-runtime gate.
- No source observations in `js/livestock_cost_structure.js` were changed. No engine execution, inventory, accounting journal, game price, HPP, recipe, feed inclusion or depreciation parameter was activated.

## Remaining evidence gaps

- Verify asset useful life, salvage value, maintenance and replacement schedule for each CAPEX class.
- Obtain source-backed quantities and unit prices for feed formulations, DOC, medication/vaccination, litter, fuel/heating and water.
- Verify exact farm-specific bird placement, survival, harvest count and liveweight basis before any per-bird conversion.
- Obtain a complete physical feed formulation and nutrient specifications before translating feed inputs into a recipe.
- Validate loan terms and finance costs separately; the paper's 60% equity / 40% debt is a scenario, not an observed loan contract.

Until these gaps and the project approval gates are closed, this translation remains research-only.
