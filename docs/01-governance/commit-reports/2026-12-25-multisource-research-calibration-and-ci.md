# Commit report — multi-source research, calibration and exact-SHA CI — 2026-12-25

## Scope and outcome

- Clarified the owner instruction: DOCX/Library is one source family, not the only source. Added D-012 and reconciled D-003/D-009, `AGENTS.md`, the economic translation protocol, TODO, STATUS and handoff.
- Added five source records to the existing production evidence registry: BPS 2025 livestock figures, livestock establishment statistics, crop producer prices, and two Indonesian 2026 BSF/maggot studies. Registry: 33 sources, 0 recipes; all new claims `research_only`.
- Extended `unit_economics.js` evidence classification for owner business records/manual calculations, official statistics, derived indicators, technical demonstrations and secondary claims. Design/game parameters remain assumption-classified.
- Extended the existing `economic_price_translation.js` with a generic multi-source normalized evidence calibration preview, and connected the existing commodity crosswalk to that function. This is not a new engine and is not yet a full runtime consumer.
- Added translator tests to the targeted CI workflow and corrected the registry source-count regression from 28 to 33.
- No game price, recipe, HPP, FCR default, yield, BOM, physical conversion, inventory, cash or fiscal posting was promoted. D-001 es-kelapa benchmark remains untouched. TODO task IDs and percentages were not changed.

## Per-commit record

| Commit | Change | CI/result context |
|---|---|---|
| `949737740dcb141153f1f1084fe8c8f4dd27dcc1` | D-012 governance, multi-source rules, TODO acceptance expansion, 2026 research leads. | Docs/governance; no runtime test claim. |
| `7f8596930103b43b81088118f309c8a5f2531d55` | Added five BPS/BSF source records and updated research register. | Initial CI failure exposed stale `28` source assertion; corrected later. |
| `58e186c385d0d96d9600e6ff9df01896e4fff629` | Expanded unit-economics evidence classes and tests. | Initial CI failure still exposed stale `28` registry assertion. |
| `5908d74cbebf673960c4fb89ce2dcf2bc1596bef` | Transient invalid tree-base operation created an incomplete tree. | Repository deletion diff detected immediately; not accepted as final state. |
| `01e1b2d6e202edde46d0d7983e9941a59ed1ef15` | Restored the complete 527-entry tree from the preceding valid tree. | Intermediate CI remained red due stale source-count assertion; final tree was rechecked. |
| `3abd87b0d3acbac5bd14ed748267cf826462b979` | Added generic evidence-derived parameter preview to existing translator; corrected BPS locator. | Initial CI failure still exposed stale source-count assertion. |
| `8de01a3902e3536607d30836264436c50982af50` | Corrected translator comparability test fixture. | CI still failed on stale schema test count. |
| `64e802c997df0afdea81ac203b881c7d08339b98` | Added translator test file to targeted CI workflow. | CI still failed because schema test expected 28. |
| `07a2d460f97d05a13cca82c564a31518ae97daa5` | Updated schema test to assert 33 sources and research-only status. | **PASS** run `51730180480` on exact SHA. |
| `0d67d12930d445759caaa261dc6506598156aec4` | Connected commodity crosswalk to existing generic translator preview. | **PASS** run `51730418615` on exact SHA. |

## Verification

- Repository tree after restoration and final code/test commit: 527 entries; branch remained `feat/production-tier-taxonomy`.
- Exact SHA `07a2d460f97d05a13cca82c564a31518ae97daa5`: Actions run `51730180480` succeeded.
- Exact SHA `0d67d12930d445759caaa261dc6506598156aec4`: Actions run `51730418615` succeeded, including configured Node regression suites and browser/E2E steps.
- `tests/economic-price-translation.test.js` is now part of the targeted CI workflow; unit-economics and recipe-registry tests were run by the workflow.
- This report commit and the following STATUS/TODO/handoff documentation changes are documentation-only; no new CI claim is made for their resulting SHA.

## Remaining work and blockers

- BPS 2025 publications are indexed, but numeric table extraction by commodity, unit, month and province remains incomplete.
- The Mahardika BSF-feed case study needs full-text cost-boundary extraction; abstract HPP is not a full production BOM.
- `data game.docx` page-level review is complete only through page 40 of 223 in this audit; pages 41–223 remain. `harga komoditi.docx` pages 1–45 and the 17-page livestock/agriculture DOCX have been reviewed in prior audit passes, but every claim still needs external triangulation.
- Complete research matrix remains open for all 60 commodities × relevant indicators × actor/production tiers × regions; no blanket evidence coverage claim is made.
- Generic calibration is a preview primitive. Non-price parameter families, full crosswalk mappings, actual runtime consumers, production recipes, physical conversion, inventory/WIP/accounting end-to-end and government/fiscal links remain incomplete.
- Existing TODO percentages remain unchanged; no task is 100% because the relevant end-to-end acceptance conditions are not yet met.

## Next

Continue from the exact verified branch state. Extract official BPS tables and full journal cost details, then extend existing engines and tests in bounded increments. Do not activate any research-only claim or alter D-001.
