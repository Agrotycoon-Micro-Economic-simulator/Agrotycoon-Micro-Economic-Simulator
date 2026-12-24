# Commit report — BPS 2025 public-product and WebAPI access gate (2026-12-24)

## Commits and scope
- Crosswalk update: `3cfba916b8475a7e721e05c98b4a1d44f5c30ffb` (parent `059d7f179f2bd7e0414b38aa9c0be87791f63671`); adds Section 20 separating annual/monthly public products, restricted IHPI variables, WebAPI capability, commercial-use approval and portal batch-size constraints.
- TODO update: `5874747465c244a97e4e2b2e82c997d38dd1d9bd` (parent `3cfba916b8475a7e721e05c98b4a1d44f5c30ffb`); updates AT-033 evidence and records the new access gate. AT-033 remains 20%.
- Monthly handoff update: `bb8f9ac9de855b685030a097bd5616109a50d54a` (parent `5874747465c244a97e4e2b2e82c997d38dd1d9bd`); appends the BPS public-product/API checkpoint.
- STATUS update: `de09232c3d4f7d2ecc5517ba4c245dec06dcab5d` (parent `bb8f9ac9de855b685030a097bd5616109a50d54a`); points to this report and records current gate state.
- All changes are on `feat/production-tier-taxonomy`; no other branch was modified.

## Research result
- BPS 2025 annual import publication: Catalogue 8202027 / Publication 06100.26023, released 2026-08-04, 27.71 MB. Its accessible abstract reports annual national imports of USD 241,362.6 million (oil/gas USD 32,735.2 million; non-oil/gas USD 208,627.4 million). This is an annual reconciliation control only; no HS8 commodity data were extracted from the abstract.
- BPS December 2025 monthly import bulletin: Catalogue 8202040 / Publication 06100.26006, released 2026-02-27, 4.77 MB. Its accessible abstract reports December national imports USD 23,834.1 million and volume 24,662.5 thousand tonnes. This is a monthly national control only, not an HS8 observation.
- BPS PPID 2025 register confirms permanent softcopy entries for selected monthly import bulletins (verified examples: January, May, June and July 2025). The register is not the publication content and does not prove HS8 granularity.
- Current BPS WebAPI documentation lists foreign trade among its service categories. The exact current foreign-trade endpoint/parameter/response schema and 2025 HS8 availability remain unverified.
- BPS WebAPI Terms require BPS approval/agreement for commercial use; API credentials are confidential, and the Terms prohibit burdening scraping/polling or bypassing rate limits. No WebAPI call or client was implemented. The commercial-use gate must be cleared before API activation.
- BPS EXIM portal warns against selecting more than five HS codes in a query. Keep query batches at five or fewer and inspect the actual generated file before recording any observation.

## Task and data controls
- AT-033 remains **20%**; direct BPS 2025 HS8 observations remain **0**; owner-approved customs mappings remain **0/60**.
- Annual/monthly national control totals are not assigned to individual owner commodities. No HS2/HS6/annual total was converted into HS8 quantity, CIF, net weight, unit value or supplier cost.
- No game price/bounds, supplier cost, runtime stock, fiscal posting or owner es-kelapa benchmark changed.

## Verification
- Starting branch checkpoint `059d7f179f2bd7e0414b38aa9c0be87791f63671` was verified identical to `feat/production-tier-taxonomy` before edits.
- Crosswalk, TODO, monthly handoff and STATUS updated.
- Research/documentation only. No runtime tests or CI were run; no CI pass is claimed.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it does not apply to these later documentation commits.

## Official sources
- BPS annual import 2025: https://www.bps.go.id/id/publication/2026/08/04/29900d4157c9ba7ad7fc72ea/statistik-perdagangan-luar-negeri-indonesia-impor-2025
- BPS December 2025 monthly import bulletin: https://www.bps.go.id/id/publication/2026/02/27/38b35e15d88b99f68d6960d6/statistik-perdagangan-luar-negeri-bulanan-impor-desember-2025.html
- BPS PPID 2025 public-information register: https://ppid.bps.go.id/upload/doc/Daftar_Informasi_Publik_2025_1754747157.pdf
- BPS WebAPI documentation: https://webapi.bps.go.id/documentation/
- BPS WebAPI Terms of Use: https://webapi.bps.go.id/developer/
- BPS EXIM portal: https://www.bps.go.id/en/exim

## Next
1. Run a public EXIM portal query for no more than five validated candidate HS8 codes in an interactive browser session; download and inspect the actual result schema.
2. If the public portal does not expose the needed fields, obtain BPS guidance on access. Do not activate the commercial WebAPI route until BPS approval/agreement and a protected credential are in place.
3. Preserve AT-033 at 20% until direct 2025 HS8 evidence and acceptance criteria pass.
