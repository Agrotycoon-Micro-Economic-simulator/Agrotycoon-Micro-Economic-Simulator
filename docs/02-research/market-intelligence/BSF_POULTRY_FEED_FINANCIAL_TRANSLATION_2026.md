# BSF poultry-feed business — production and financial translation (Jember, 2026)

## Source and status

Mahardika, Nidya Shara; Andrew Setiawan Rusdianto; Nurul Aisyah. “Analisis Kelayakan Usaha dan Strategi Pemasaran Produk Pakan Unggas Berbasis Maggot BSF.” *EDUFORTECH* 11(1), March 2026, pp. 14–26. DOI [10.17509/edufortech.v11i1.89435](https://doi.org/10.17509/edufortech.v11i1.89435). Publisher full text: https://vm36.upi.edu/index.php/edufortech/article/viewFile/89435/35933.

Primary locators used:
- Production process, capacity, workers and inputs: pp. 17–18.
- Financial assumptions and HPP: p. 19, Table 1.
- NPV cashflows: pp. 20–21, Table 2.
- IRR, Net B/C and payback: pp. 20–21.
- Sensitivity analysis: pp. 21–22, Tables 4 (sales decline and production-cost increase).

This is a Jember farmer-group case study for poultry feed made with BSF maggot, not a broiler-farm recipe. The data remain `research_only`; `runtimeEligible=false`; `recipeEligible=false`; `gameParameterApproved=false`.

## Production and process translation

| Variable | Source value | Translation / qualification |
|---|---:|---|
| Actual feed output | 50 kg/day | Reported operating output |
| Machine capacity | 250 kg/day | Source-reported nominal capacity |
| Utilization | 20% | 50 / 250 × 100 |
| Working days | 240 days/year | Financial-model assumption |
| Annual feed output | 12,000 kg/year | 50 × 240; matches source assumption |
| Packaging | 1 kg/package | Source financial assumption |
| Active workers | 4 people | Source-reported |
| Work time | approx. 5 h 25 min/day | 5.4167 h/day |
| Grinding | 90 min/batch | Source describes two batches |
| BSF maggot use | 6,000 kg/year | Source-reported mass; fresh/dried basis not specified |
| BSF maggot production | up to 12,000 kg/year | Source says some larvae are retained for population regeneration and POC; do not classify the remainder as free surplus |

Derived input intensity is 0.5 kg of *reported maggot mass* per kg of feed output (6,000 / 12,000). Because the source does not specify whether the maggot mass is fresh or dried, this is a mass-basis indicator only. It is not a valid recipe inclusion rate or a nutrient-balanced BOM.

Other inputs reported: azolla, rice bran/dedak, and soybean meal. The soybean meal is described as a by-product from local tempeh production. Ingredient ratios, moisture basis, nutrient specifications, and detailed sourcing costs are not published in the extracted evidence. No missing ratio or input price is inferred.

## Unit economics and operating run-rate

| Metric | Value |
|---|---:|
| HPP / cost of production | Rp11,655/kg |
| Selling price | Rp14,000/kg |
| Gross spread | Rp2,345/kg |
| Markup on cost | 20.12% |
| Gross margin on sales | 16.75% |
| Investment | Rp27,368,000 |
| Capital source | 100% own capital |
| Project life | 10 years |
| Discount rate | 5.75% |

The crosswalk derives an operating run-rate from 50 kg/day × 240 days:
- Output: 12,000 kg/year.
- Revenue at Rp14,000/kg: Rp168,000,000/year.
- Production cost at Rp11,655/kg: Rp139,860,000/year.
- Gross spread before any additional unreported items: Rp28,140,000/year.

This run-rate is an arithmetic translation, not reported realized revenue or net profit. It does not add financing cost, depreciation, tax, or asset replacement separately because the paper does not provide a complete cost ledger for that decomposition.

## Published project-finance model — preserved separately

| Indicator | Source-reported value |
|---|---:|
| BEP | 8,135 packages |
| BEP sales value | Rp113,776,972.71 |
| NPV | Rp134,895,741 |
| IRR | 43.79% |
| Net B/C | 1.16 |
| Payback period | 1.356 years |
| Initial investment | Rp27,368,000 |
| Project period | 10 years |
| Discount rate | 5.75% |

The source reports 100% own capital. Do not turn these indicators into universal finance assumptions, a generic loan contract, or an automatic game business template.

### Sensitivity thresholds

| Scenario | Change | NPV | IRR | Net B/C | Payback |
|---|---:|---:|---:|---:|---:|
| Sales decline | −5% | Rp52,294,058.69 | 63% | 1.96 | 1.726 years |
| Sales decline | −10% | Rp16,882,108.55 | 26% | 1.86 | 3.647 years |
| Sales decline | −11% | −Rp12,351,661.67 | −10% | 0.14 | 13.259 years |
| Variable cost + production expense | +15% | Rp34,228,513.46 | 36% | 1.108 | 2.025 years |
| Variable cost + production expense | +20% | Rp20,476,018.22 | 36% | 1.08 | 2.77 years |
| Variable cost + production expense | +28% | −Rp1,527,974.18 | 8% | 1.04 | 6.71 years |

The final cost-increase case has mixed indicators: NPV is negative while IRR remains above 5.75% and Net B/C remains above 1.0. The paper describes the case as becoming financially infeasible; preserve both the narrative conclusion and the reported metrics rather than forcing them to agree.

## Source inconsistencies and reconciliation gates

1. The narrative reports annual revenue Rp166,991,522 including a 0.5% PPh deduction. A simple 12,000 kg × Rp14,000/kg run-rate is Rp168,000,000. These are not the same basis.
2. NPV Table 2 year-1 revenue is Rp142,800,000, equivalent to 10,200 one-kilogram packages at Rp14,000. The financial assumptions separately list 12,000 kg annual production.
3. Narrative first-year cost is Rp143,115,074, while NPV Table 2 year-1 cost is Rp139,858,896.
4. HPP Rp11,655 × 12,000 kg equals Rp139,860,000, Rp1,104 above the NPV Table 2 year-1 cost.
5. The source reports BEP in packages and also gives its revenue value. One package is 1 kg in the assumptions; the crosswalk preserves package count and does not convert it into a different product unit.
6. Some larvae are retained for regeneration and POC. The difference between 12,000 kg maggot production and 6,000 kg feed use is not automatically saleable surplus.
7. Rotary drying is described as part of the process, but the Rp27,368,000 investment is not broken into machine-level CAPEX. Do not bind it to the separate supplier machinery snapshot or infer depreciation life.

## Integration and gates

- Expanded the existing `broilerAcademicEvidence.bsfBusinessCases` record in `js/livestock_cost_structure.js` with the published cashflow table, financial indicators, sensitivity scenarios and production-process details.
- Extended `buildBroilerAcademicTranslationPreview` in `js/commodity_evidence_crosswalk.js` with annual operating run-rate arithmetic and the reported maggot/feed mass-intensity indicator.
- Added regression checks in `tests/broiler-academic-translation.test.js`.
- Source formulation ratios and nutrient specification remain `null`; no recipe is created.
- No HPP, price, CAPEX, depreciation, finance, ingredient inclusion, feed recipe or runtime business parameter is promoted.

## Remaining work

- Obtain the full ingredient BOM with moisture basis, nutrient profile and actual purchase/transfer prices.
- Split fixed and variable costs with primary ledger support; identify labor, energy, packaging, maintenance and waste treatment.
- Obtain asset-level machine CAPEX, included equipment, useful life, residual value, maintenance and replacement cost.
- Reconcile first-year production, sales, revenue and cost denominators from the original calculation workbook or author clarification.
- Verify BSF substrate collection, processing yield, larval moisture/dry matter, frass/POC allocation and any actual sale quantities.
