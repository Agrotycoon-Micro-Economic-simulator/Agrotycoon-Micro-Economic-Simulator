# 2026-12-25 — Batch 3 annual production evidence translation

## Research integration
- BPS 2025 biofarmaka output: jahe 168,967,637 kg; kunyit 147,505,182 kg; lengkuas 70,885,940 kg; serai 49,205,197 kg.
- Ditjenbun LAKIN 2025 provisional output: kapas 73 t; tembakau 331,951 t. Area and yield observations are stored as source context, not converted to game yield.
- KKP draft Renstra 2025–2029: vannamei 2024 831,000 t, unvalidated draft planning series. Kept separate from validated all-shrimp output 958,463 t.
- 59/60 catalog IDs now have annual production references, 61 source-backed output records. Honey is the sole remaining row without exact annual output evidence; forest-harvest honey litres are not equated with apiary production or converted to kg.

## Code/data
- `js/real_economic_data.js`: added biofarmaka, seasonal plantation crop, and draft vannamei datasets.
- `js/commodity_evidence_crosswalk.js`: added their source-preserving annual production previews.
- `data/production/recipe-registry.json`: 52 source records, 0 recipes.
- Regression tests assert exact 59 commodity / 61 record coverage and the unvalidated status of draft vannamei.

## Verification history
- First candidate SHA `3eaf581b11b4f670c8dc1a6e622a8ba51fb67249`, run `51800952803`, failed because the registry runtime test still expected 49 source records while the registry had advanced to 52. The code/data were not at fault; the stale test expectation was corrected.
- Final code/test SHA `f13edaeb145b813f8693965ccc93b22f93195334`; exact-SHA run `51800959921` was in progress when this report was written. Do not claim success until exact-SHA run concludes.
- Batch 2 exact-SHA run `51800747111` on `a7f3cf478d059a56684fe766ae4526a06e8af73a` passed all configured steps including browser smoke and E2E.

## Runtime boundaries
No price, HPP, recipe, farm-level yield, FCR, daily supply, stock, cash, or runtime parameter is promoted. TODO percentages unchanged.

## Addendum — honey secondary output candidate and 60/60 evidence coverage

- Government UMKM portal article (27 Jan 2026) attributes national 2024 honey production of 18.43 thousand litres to BPS *Statistik Produksi Kehutanan*. Added as `honeyForestOutput2024Secondary`, retaining 18,430 litre/year.
- This is not yet primary-source-verified. Whether the series covers forest-collected honey, managed apiary production, or both remains unresolved. No litre-to-kg conversion is allowed. Crosswalk marks `secondary_government_citation_scope_unresolved` and `runtimeEligible:false`.
- Evidence coverage now 60/60 catalogue IDs, 62 annual production records; registry 53 sources / 0 recipes.
- Honey extension code/test SHA `913bc6b5f6c3cef7c87d564f2a87de7753183689`; exact-SHA run `51801213078` was in progress at addendum creation.
- Batch 3 prior SHA `f13edaeb145b813f8693965ccc93b22f93195334`, run `51800959921`, passed all 20 configured CI steps.
## Primary-source correction — BPS forestry honey

- Replaced the secondary UMKM portal reference with BPS *Statistik Produksi Kehutanan 2024*, catalogue 5601005 / publication 05200.25008, released 31 July 2025. Appendix 7 and Appendix 9 report separate national honey rows: 18,437.59 litres and 588.57 tonnes.
- These rows remain separate: no summation and no litre↔tonne conversion. BPS classifies them as non-timber forest product output, not managed apiary production per hive/colony.
- Crosswalk annual output coverage: 60/60 catalog IDs, 63 records. Registry: 53 source records / 0 recipes.
- Updated candidate code/test SHA `69d9c605f895ad90da0d31b37543e29a658b2931`; exact-SHA run `51801393902` in progress at addendum time. Previous SHA `913bc6b5f6c3cef7c87d564f2a87de7753183689`, run `51801213078`, passed all configured steps.