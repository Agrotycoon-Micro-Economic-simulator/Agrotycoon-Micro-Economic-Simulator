# Commit report — BPS UTP livestock full cost-table translation

Date: 2026-12-26  
Branch: `feat/production-tier-taxonomy`  
Implementation/test SHA: `7022e82715e583e6b29732fa21d44503d9624edd`  
GitHub Actions run: `51931444090` — **SUCCESS** (exact SHA)

## Source

BPS, *Peternakan Dalam Angka 2025*, Volume 10 (2026), publication number 05200.26001, released 9 January 2026. Tables 8.3.1–8.3.10 report 2017 and 2024 averages; the 2024 columns cite SEP 2024. Monetary observations are in thousand rupiah and are reported under different livestock denominators.

The official BPS catalog record is confirmed. Full-text tables were checked against an accessible copy of the publication; original PDF page images were not visually checked. Retained source quality: `official_catalog_and_full_text_mirror_verified_primary_pdf_image_not_verified`.

## Ten retained table records

| Table | UTP business | Source denominator | 2024 published cost | Feed component |
|---|---|---|---:|---:|
| 8.3.1 | Beef cattle | per head | Rp716,120/head | Rp342,250 |
| 8.3.2 | Dairy cattle | per head | Rp5,094,660/head | Rp4,074,740 |
| 8.3.3 | Buffalo | per head | Rp533,970/head | Rp143,840 |
| 8.3.4 | Pig | per head | Rp518,550/head | Rp377,240 |
| 8.3.5 | Meat goat | per head | Rp155,390/head | Rp57,850 |
| 8.3.6 | Meat sheep | per head | Rp242,910/head | Rp135,420 |
| 8.3.7 | Native chicken | per head | Rp15,610/head | Rp10,940 |
| 8.3.8 | Laying duck | per 1,000 heads | Rp75,420,460/1,000 heads | Rp60,009,130 |
| 8.3.9 | Muscovy duck | per head | Rp20,750/head | Rp15,560 |
| 8.3.10 | Broiler | per 5,000 heads | Rp126,445,060/5,000 heads | Rp81,754,620 |

All source values are stored as thousand Rp in the research registry. The table displays nominal Rp after scale conversion for readability.

## Arithmetic audit

Component-sum difference from published total cost, in thousand Rp:

| Table | Difference |
|---|---:|
| 8.3.1 beef cattle | +0.01 |
| 8.3.2 dairy cattle | -0.01 |
| 8.3.3 buffalo | +0.01 |
| 8.3.4 pig | -0.05 |
| 8.3.5 goat | -0.01 |
| 8.3.6 sheep | 0.00 |
| 8.3.7 native chicken | +0.01 |
| 8.3.8 laying duck | 0.00 |
| 8.3.9 Muscovy duck | 0.00 |
| 8.3.10 broiler | +0.01 |

The buffalo source component record was corrected. The earlier record had mistakenly mixed in several pig-table components, producing an erroneous component sum of 427.32 vs reported 533.97. Correct Table 8.3.3 components: feed 143.84; health 49.91; wages 117.14; fuel/lubricants 59.16; electricity/water 4.08; land 93.09; livestock services 7.09; other 59.67. Sum 533.98 vs published 533.97 (+0.01).

## Crosswalk integration

Reused the existing `AgroUnitEconomics.previewPublishedCostPerDenominatorHead` helper through `buildUtpLivestockCostPerHeadPreview`. Exact runtime catalog matches only:
- `sapi_potong` → beef cattle
- `sapi_perah` → dairy cattle
- `kambing` → meat goat
- `domba` → meat sheep
- `ayam_pedaging` → broiler (original denominator per 5,000 heads retained; normalized per-head preview is arithmetic only)

Buffalo, pig, native chicken, laying duck and Muscovy duck remain source records only; no species proxy mappings were created.

## Gates

- All records remain research-only.
- `runtimeCostApplied:false`
- `hppEligible:false`
- `perCycleCostEligible:false`
- `physicalOutputDenominatorAvailable:false`
- `gameParameterApproved:false`
- No production cycle, liveweight gain cycle, kg output, carcass yield, FCR, recipe, HPP or runtime cost is inferred.
- AT-004/AT-006 completion percentages unchanged; validated Tier 1–4 models remain 0/60.

## Verification

Exact-SHA Actions run `51931444090` passed configured Node regressions, UTP/UTL arithmetic guards, syntax checks, browser smoke and E2E.

## Next

Continue translating BPS 2025 producer-price tables and remaining official UTP/UTL research, keeping period, market stage, species/product form and denominator separate.
