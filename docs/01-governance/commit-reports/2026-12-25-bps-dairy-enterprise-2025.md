# Commit report — BPS dairy enterprise 2025 integration

- Date: 2026-12-25
- Branch: `feat/production-tier-taxonomy`
- Code/test commit: `0134d79eb00099e73598893f3cf6cf08e91fdb8f`
- Parent: `53ada2c3e529b683c7e579052c27fc70698d8ab0`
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



## Final CI verification and correction record

- Final code/test SHA: `7169face89f00e64482731e520de76a336730627`.
- Exact-SHA GitHub Actions run: `51786256037` — **success**, all configured steps passed, including Node regression suites, source registry validation, browser smoke and E2E.
- The following intermediate failures were not treated as verified: run `51785372960` exposed escaped newline text in the test; `51785585266` exposed escaped newline text in module/crosswalk; `51785731421` exposed a literal trailing escape in registry JSON; `51785959151` and `51786038836` exposed registry loading failure while a claim identifier was duplicated; `51786126197` still ran before the duplicate claim ID was corrected. The final run followed the corrections and passed.
- Added BPS 2025 investment-status observation (190 PMDN, 10 PMA) to the existing enterprise census object and source registry. New claim ID is unique. Registry count remains 45 sources / 0 recipes.
- No runtime price/HPP/recipe/yield/FCR promoted; no TODO percentage changed.
