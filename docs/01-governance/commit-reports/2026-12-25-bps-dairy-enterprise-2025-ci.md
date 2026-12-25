# Commit report — BPS dairy enterprise 2025, final CI verification

- Date: 2026-12-25
- Branch: `feat/production-tier-taxonomy`
- Final code/test SHA: `7169face89f00e64482731e520de76a336730627`
- Exact-SHA GitHub Actions run: `51786256037` — success, all configured steps passed, including Node regression, library staging validation, government transaction/fiscal regressions, source registry validation, browser smoke and E2E.
- Scope: BPS dairy enterprise 2025 extraction and integration into existing livestock evidence module and `sapi_perah` crosswalk row; add BPS 2025 capital-status table to existing large/small livestock enterprise evidence.
- BPS dairy source: Publication 05100.26016, Catalogue 5303008, Volume 26; reference year 2025 / collection 2026. Integrated establishment counts/status, workers, herd and female productivity groups, milk output and use, revenue, cost and reported profit. National milk-use components reconcile exactly; profit arithmetic retains Rp0.01 million discrepancy. Provincial reconciliation gaps remain explicit and are not imputed.
- BPS large/small enterprise source: Publication 05100.26017, Catalogue 5303007; official 2025 legal-form count 200 and capital-status split 190 PMDN / 10 PMA. Dashes remain null. Full publication tables (workers, population, detailed costs and revenue) remain pending because the 14.79 MB PDF could not be retrieved from current public mirrors.
- Registry: 45 source records / 0 recipes. All added claims `research_only`; no runtime/game price/HPP/recipe/yield/FCR promotion.
- CI correction history: initial runs exposed escaped line breaks in the test/module/crosswalk, a literal trailing escape in registry JSON, source count assertions not updated, and a duplicated claim ID. These were corrected before final exact-SHA verification. Failed intermediate runs are not represented as green.
- No TODO percentage changed.
- Next: continue official BPS 2025 large/small enterprise table extraction; then translate company-level data only after scope/denominator validation. Keep company aggregates separate from household farms and per-head unit economics.
