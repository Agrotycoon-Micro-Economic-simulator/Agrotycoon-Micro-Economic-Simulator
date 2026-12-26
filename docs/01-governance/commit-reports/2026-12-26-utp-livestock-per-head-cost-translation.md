# Commit report — BPS UTP livestock per-head cost translation

Date: 2026-12-26  
Branch: `feat/production-tier-taxonomy`  
Implementation/test SHA: `0892e920586233f86f69990e2e6a73cecaa95e43`  
GitHub Actions run: `51930190318` — **SUCCESS** (exact SHA)

## Scope and method

Add a research-only translation preview for BPS UTP livestock cost records with exact source/catalog identity. Reuse the existing `AgroUnitEconomics.previewPublishedCostPerDenominatorHead`; no new engine.

The source period is 2023-06-01 through 2024-05-31. Source values in thousand IDR are converted to nominal IDR per reported head. The denominator does not establish production cycles, output kg, age class, or per-lot HPP.

## Exact mappings and translated cost values

| Runtime commodity | BPS source record | Published cost/head | Feed component/head |
|---|---|---:|---:|
| `sapi_potong` | Beef cattle, Table 8.3.1 | Rp716,120 | Rp342,250 |
| `sapi_perah` | Dairy cattle, Table 8.3.2 | Rp5,094,660 | Rp4,074,740 |
| `kambing` | Meat goat, Table 8.3.5 | Rp155,390 | Rp57,850 |

## Source arithmetic preserved

| Source record | Component sum | Reported total cost | Difference |
|---|---:|---:|---:|
| Beef cattle | Rp716,130 | Rp716,120 | +Rp10 |
| Dairy cattle | Rp5,094,650 | Rp5,094,660 | -Rp10 |
| Meat goat | Rp155,380 | Rp155,390 | -Rp10 |

Cost component shares are calculated against the published reported cost and are not forced to 100%.

## Source-quality gate

The BPS publication catalog is confirmed, but primary PDF/table-image verification is not complete. The data retains `official_catalog_confirmed_secondary_table_transcription_not_primary_pdf_verified`. No buffalo, sheep, native chicken, Muscovy duck or generic duck proxy mapping is created.

## Runtime gates

- `runtimeCostApplied:false`
- `hppEligible:false`
- `perCycleCostEligible:false`
- `physicalOutputDenominatorAvailable:false`
- `gameParameterApproved:false`
- AT-004/AT-006 completion unchanged; validated Tier 1–4 models remain 0/60.

## Verification

Exact-SHA Actions run `51930190318` passed syntax checks, configured Node suites, Library staging, government/fiscal/source-integrity checks, standalone Node tests, browser smoke and E2E.

## Next

Verify the original BPS *Peternakan Dalam Angka 2025* PDF tables before considering any further use of these UTP records. Then translate only source records whose species, product form, denominator and period align with the existing runtime catalog.
