# Commit report — Kementan livestock producer/consumer price translation

Date: 2026-12-26  
Branch: `feat/production-tier-taxonomy`  
Implementation/test SHA: `16b4b96b5b9c086a21ffe128bcffb2fc6b241d39`  
GitHub Actions run: `51929910692` — **SUCCESS** (exact SHA)

## Scope

Translate already-ingested Kementan *Statistik Peternakan dan Kesehatan Hewan 2025* provincial livestock price series into a research-only regional-factor preview. Do not promote the source prices to runtime/game parameters.

## Source and coverage

- Producer tables: 3A.1 live cattle (16 provinces), 3A.2 live broiler (14 provinces), 3A.3 layer eggs (15 provinces).
- Consumer tables: 3B.1 beef (34 provinces), 3B.2 broiler meat (34 provinces), 3B.3 layer eggs (34 provinces).
- Six tables, 147 province rows, annual average series 2020–2024.
- Source attribution conflict in the publication notes is retained. Missing province coverage remains missing.

## Translation method

For each table and year:

`regionalFactor(province, year) = provincialAnnualAverage / nationalAnnualAverage`

This is a same-table, same-year relative factor only. It does not convert market stages, products, weights, yields, carcass ratios, distribution margins, or causes of price differences.

## Implementation

- `js/real_economic_data.js`: expanded `livestockPrices2024.provincialTableBundle` with full table rows and provenance.
- `js/commodity_evidence_crosswalk.js`: added `buildKementanLivestockPriceTranslationPreview`; exposed `livestockPriceTranslationPreview` on mapped commodity rows.
- `tests/commodity-evidence-crosswalk.test.js`: validates six-table mapping, factors, source stage/unit boundaries, attribution caveat, and D-001 protection.
- `tests/livestock-prices-2024.test.js`: corrected Table 3A.1 printed page locator from 33 to 32.
- `.github/workflows/targeted-regression.yml`: adds explicit syntax checks for research/crosswalk runtime sources before livestock cost regressions.

## Key 2024 national annual references

| Product form / stage | Rp per kg |
|---|---:|
| Live cattle producer (kg live body weight) | 51,625 |
| Beef consumer | 135,290 |
| Live broiler producer (kg live body weight) | 22,067 |
| Broiler meat consumer | 37,277 |
| Layer egg producer | 25,539 |
| Layer egg consumer | 30,275 |

These are historical annual averages, not current quotes. Do not infer producer-to-consumer margins from these non-like-for-like forms.

## Gates and results

- `runtimePriceApplied:false`
- `gamePriceParameterApproved:false`
- `translationReady:false`
- No HPP, recipe, yield, carcass conversion, physical inventory, floor/ceiling, or game price was promoted.
- D-001 coconut benchmark remains protected.
- AT-004/AT-006 progress unchanged; validated Tier 1–4 models remain 0/60.

## Verification

Exact-SHA Actions run `51929910692` passed: syntax checks, configured Node suites, Library staging, government/fiscal regressions, source-integrity checks, standalone Node tests, browser smoke and E2E.

## Next

Continue translating the next available source-backed research series. Prioritize official BPS 2025 numeric tables when source PDFs are retrievable; preserve each source's period, product form, market stage, unit, denominator and evidence class.
