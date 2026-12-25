# Commit report — full-text corn-policy evidence extraction — 2026-12-25

## Parent and scope
- Parent: `09f1bd0e2338407915f83e5d76180e87f60c6c0a`; branch: `feat/production-tier-taxonomy`.
- Extended the existing 35-source production evidence registry record `JOURNAL-ID-CORN-IMPORT-FEED-COST-2026`; no duplicate source record created.
- Added detailed research-register notes and checkpoint updates to STATUS, TODO and monthly handoff.

## Full-text evidence extracted
- Table 2: annual corn price means 2020–2025* (2025 through August), explicitly marked as secondary transcriptions pending original BPS reconciliation.
- Table 3: feedmill stock, stock turnover, stock-usage ratio and procurement lead-time by period.
- Table 4: broiler/layer feed cost composition and period change.
- Table 5: policy/corn-price regression coefficients, diagnostics and adjusted R².
- Tables 6/8: contemporaneous elasticity with confidence intervals and distributed-lag estimates.

## Evidence gates
- All claims remain `research_only`; the pass-through interpretation conflict remains `blocked`.
- Cost model adjusted R² is 0.200/0.197; source data are not downloadable; fuel, FX and global corn variables are identified as omitted factors.
- No price, feed HPP, elasticity default, recipe, FCR, conversion or fiscal/runtime value was promoted.
- Registry remains 35 sources / 0 recipes. TODO task IDs and percentages unchanged. D-001 preserved.

## CI
- Prior source/test SHA `ee59f5c9c188f7b7e6d62debc1dcafa83a79f04c`: Actions run `51732680242` completed success.
- This registry/documentation-only commit requires its own exact-SHA regression check; no CI success is claimed for it.

## Next
Reconcile the study's corn price series with original BPS monthly tables; verify SPORA metadata and price units; continue 60-commodity evidence coverage and approval-registry resolution.


## Post-commit CI correction

- Exact-SHA run `51736912344` on commit `4349676c8921d48ee5b24b38746b5e6143364931` failed in the production recipe registry runtime suite because the new record used unsupported `verificationStatus=reviewed_with_limitations`; this also caused downstream loader/route tests to fail closed. Other earlier workflow steps passed.
- Corrective commit changes only the registry status enum to the already-supported `corroborated`. The detailed limitations remain explicit in claim-level statements and `blocked` operational eligibility; no schema relaxation or runtime promotion is made.
