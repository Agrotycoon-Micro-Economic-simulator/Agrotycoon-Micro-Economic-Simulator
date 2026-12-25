# Commit report — BPS dairy enterprise 2025 integration

- Date: 2026-12-25
- Branch: `feat/production-tier-taxonomy`
- Code/test commit: `0134d79eb00099e73598893f3cf6cf08e91fdb8f`
- Parent: `0134d79eb00099e73598893f3cf6cf08e91fdb8f`
- Scope: integrate BPS Dairy Cattle Establishment Statistics 2025 into existing livestock evidence module, global commodity crosswalk, regression tests and production research registry.
- Source: BPS Publication 05100.26016, Catalogue 5303008, Volume 26; reference year 2025 / collection 2026. Official publication page and BPS-imprinted PDF mirror are recorded in the registry and commodity research register.
- Data added: active/inactive/legal-form denominator separation; establishment activity; workforce; herd stock and female productivity groups; milk output and utilization; national revenue, cost components, reported cost shares, profit/loss; selected provincial productivity.
- Data QA: milk utilization components sum exactly to national milk output. Revenue minus costs differs from published profit by Rp0.01 million; retained. Provincial utilization/financial rows do not reconcile to national aggregates in the extracted view; no imputation. Table 3.1 reports 34 active + 1 inactive, while legal-form table reports 34; kept separate.
- Integration: `AgroLivestockCostStructure.dairyEnterprise2025`, `REAL_ECONOMIC_DATA.livestockDairyEnterprise2025`, global crosswalk snapshot and `sapi_perah` row. No new engine.
- Registry: 45 source records, 0 recipes; all new claims `research_only`.
- Tests added for denominators, workforce, herd, milk-use conservation, financial rounding and crosswalk mapping.
- CI: GitHub Actions run `51785372960` on exact SHA `0134d79eb00099e73598893f3cf6cf08e91fdb8f` was queued/in progress at report creation. Final status must be read from GitHub; no success claim is made here.
- No TODO percentage changed. No runtime price/HPP/recipe/yield/FCR or physical conversion promoted.
- Next: verify exact-SHA CI; continue official BPS 2025 large/small enterprise extraction and reconcile regional aggregates before any translation.

