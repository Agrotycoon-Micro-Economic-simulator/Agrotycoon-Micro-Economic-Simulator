# Commit report — feed-market evidence and translator promotion guard — 2026-12-25

## Work delivered

1. Added two new source records to the existing production evidence registry:
   - `SPORA-FEED-DASHBOARD-2026`: official Ditjen PKH/Direktorat Pakan dashboard. It displays national feed production of 18,408,208 tonnes (2024) and 20,350,809 tonnes (2025), +10.6% displayed growth, 150 producers and 14 provinces. The dashboard's displayed feed-price values do not show an explicit unit on the accessible page; no Rp/kg inference is allowed. Chart load errors and missing methodology are recorded.
   - `JOURNAL-ID-CORN-IMPORT-FEED-COST-2026`: Melviana et al., *Animal Production* 28(2), 2026, pp. 96–107. Abstract reports 68 monthly observations (Jan 2020–Aug 2025), five stakeholder interviews, estimated policy-related feed cost increases of Rp78.28/kg broiler and Rp69.84/kg layer, and elasticities 0.030 and 0.064. These are model-specific estimates, not universal parameters; full PDF review remains pending.
2. Registry regression tests now expect 35 sources and assert the new records remain research-only/blocked. Registry remains `staging_blocked`, recipes `[]`, quantity contract `unconverted_simulation_market_units`.
3. Hardened `translateEvidenceToGameParameter()` in the existing `economic_price_translation.js`: allowlisted source-backed empirical classes; excludes design parameters/assumptions from evidence-weighted inputs; requires owner approval boolean, non-empty approval reference and exact `approved_parameter` gate before reporting runtime eligibility.
4. Added regression tests for unsupported evidence class, missing approval reference, legacy boolean gate and explicit approval reference. Documented that approval reference still needs resolution against the authoritative decision registry before live activation.
5. Corrected the corn-policy source locator to the verified journal article URL instead of relying on an abbreviated/malformed DOI string.

## Commits and CI

| SHA | Change | CI state at report time |
|---|---|---|
| `9765d8501bcbabbf6114adb93016fd02ddb6972d` | Added SPORA and corn-policy research records, schema/runtime tests and research/TODO notes. | Run `51732531036`: standalone Node regression passed; browser/E2E still running. |
| `da84c692bdc98cc855ad775248d7e764a497e0ea` | Hardened evidence class and runtime approval gate in translator. | Run `51732614948`: standalone Node regression passed; browser/E2E still running. |
| `ee59f5c9c188f7b7e6d62debc1dcafa83a79f04c` | Corrected corn-policy locator to verified article page URL. | Run `51732680242`: queued/in progress; no full pass claim. |

## Scope protection

- No runtime price, feed cost, elasticity, recipe, yield/FCR default, BOM, physical conversion, inventory or fiscal posting was promoted.
- D-001 es-kelapa benchmark remains untouched.
- TODO IDs and percentages remain unchanged. New evidence is recorded as research intake, not task completion.
- Existing engines are extended; no parallel translator or replacement engine is created.

## Outstanding

- Inspect the full corn-policy PDF model, variable definitions, regression tables and robustness; abstract claims alone do not authorize calibration.
- Extract SPORA dashboard data definitions, explicit price units, regional scope, series and revision metadata.
- Continue BPS numeric table extraction and all-60 commodity evidence matrix.
- Resolve approval IDs against the actual decision registry before any translator preview can be runtime eligible.
- Complete runtime consumer integration, physical conversion, production recipes, accounting and government/fiscal end-to-end acceptance tests.

## Next

Continue from branch `feat/production-tier-taxonomy` and exact latest SHA. First confirm all queued CI runs. Then inspect full-text policy paper and dashboard metadata, before adding numeric claim records. Do not promote research-only data.
