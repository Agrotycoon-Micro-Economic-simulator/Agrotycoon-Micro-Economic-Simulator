# Commit report — BPS 2025 HS8 access audit (2026-12-24)

## Commits and scope
- Crosswalk update: `3e54cf84e29f80e437147e95d072d3185f20ce4a` (parent `38714c162f2e25de8464af3f0a19c9b4e8b6cbed`); clarifies the distinction between BPS activity 77198 (2025 IHPI compilation), activity 51257 (2023 monthly import statistics), restricted metadata variables, public portal and monthly bulletin evidence.
- TODO update: `8565e64f32a76939879cf9690c70246b021238f8` (parent `3e54cf84e29f80e437147e95d072d3185f20ce4a`); updates AT-033 evidence and records the access audit; progress remains 20%.
- STATUS update: `806361390c37ca2b999bae89117fbbdf984e69cc` (parent `8565e64f32a76939879cf9690c70246b021238f8`); records the verified starting HEAD, evidence distinction and unchanged CI checkpoint.
- Monthly handoff update: `4851cc4170a0af931784e73ffa0d690b4ec5e93` (parent `806361390c37ca2b999bae89117fbbdf984e69cc`); appends research findings and next retrieval step.
- All changes are on `feat/production-tier-taxonomy`; no other branch was modified.

## Research result
- BPS SIRUSA activity 77198 is the 2025 administrative compilation for the International Trade Price Index under Directorate of Price Statistics. It documents 12 variables including HS8/BTKI 2022, month, origin, declared unit/quantity, CIF USD, net kg, unit value and KPPBC. The linked metadata variable records for HS8, origin, unit, quantity, net kg, CIF and unit value are marked access-limited; the activity's public-digital flag does not prove public access to the underlying detailed observations.
- Separate SIRUSA activity 51257 documents the 2023 monthly import-statistics compilation with HS8/HS2022 and import dimensions. It marks digital softcopy available and microdata unavailable. This is not evidence of 2025 field-level public availability.
- BPS EXIM portal exposes filters for import/export, aggregation, HS type, year, HS code, port, country and month, plus table generation/download. BPS's 2025 public-information register lists monthly import bulletin softcopies for at least April–September 2025. These are plausible public aggregate retrieval routes, but an explicit 2025 HS8 query/download has not yet been executed or schema-checked.
- Direct BPS 2025 HS8 observations remain **0**; owner-approved HS8 mappings remain **0/60**; candidate/partial tariff-line coverage remains **52/60**; unresolved complement remains **8/60**; AT-033 remains **20%**.
- The next retrieval gate is to execute explicit BPS EXIM queries in batches of no more than five validated HS8 codes, inspect the actual downloaded columns and dimensions, and preserve absent fields as NULL. Do not rely on undocumented third-party API endpoints or expose an API key.

## Verification
- Before writing, the active branch was compared with `38714c162f2e25de8464af3f0a19c9b4e8b6cbed`; GitHub returned identical (ahead 0 / behind 0).
- All four documentation files were updated sequentially on the active branch.
- Documentation/research only. No runtime tests or CI were run. No CI pass is claimed for these documentation commits.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it is not transferred to these later documentation commits.
- No runtime code, game prices/bounds, inflation parameters, government/fiscal values, supplier costs, inventory values, import observations or owner es-kelapa benchmark changed.

## Official sources
- BPS SIRUSA activity 77198: https://sirusa.bps.go.id/sirusa/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- BPS SIRUSA activity 51257: https://sirusa.bps.go.id/metadata/kegiatan/3328f241-382b-62a0-a2f8-3cc93ce825fc
- BPS restricted CIF variable: https://sirusa.bps.go.id/metadata/variabel/a06e018f-ac5a-f9bf-d6d8-498e272ae37f
- BPS restricted net-weight variable: https://sirusa.bps.go.id/metadata/variabel/393e54f0-7b68-0fd7-bf3e-61fabc3e0a03
- BPS EXIM portal: https://www.bps.go.id/en/exim
- BPS 2025 public-information register: https://ppid.bps.go.id/upload/doc/Daftar_Informasi_Publik_2025_1754747157.pdf
- BPS WebAPI documentation: https://webapi.bps.go.id/documentation/

## Next
1. Execute and inspect the explicit 2025 HS8 portal query/download; if portal output is incomplete, identify the exact public-access request or official API route.
2. Continue the remaining eight owner rows without assigning unsupported tariff codes.
3. Keep AT-033 at 20% until direct HS8 evidence and the external-trade engine acceptance gates pass.
