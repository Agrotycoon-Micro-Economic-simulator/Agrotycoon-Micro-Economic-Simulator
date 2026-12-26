# Commodity Research Evidence

Permanent evidence layer for the owner commodity catalogue and production tiers. Preserve source observations, dates, geography, product form, unit, denominator, method, uncertainty and gaps.

Canonical documents:
- COMMODITY_60_BULK_AUDIT.md: evidence coverage audit.
- COMMODITY_60_BULK_DATA_REGISTER.md: append-only extraction register.
- 60_COMMODITY_RAW_RESEARCH_MASTER_MATRIX.md: all 60 owner rows, source map, current gaps, raw schema and Tier research gates.
- LIBRARY_DOCX_SOURCE_AUDIT.md: audit of harga komoditi.docx and data game.docx, evidence classification and arithmetic exceptions.
- LIBRARY_DATA_PETERNAKAN_PERTANIAN_PAGE_AUDIT.md: full 17-page audit of data peternakan dan pertanian.docx, with page-level claims, unit/actor/stage mismatches, arithmetic checks and runtime promotion gates.
- REAL_COMMODITY_RESEARCH_PROGRAM.md: coordinated research program.
- ACADEMIC_RESEARCH_REGISTER.md: claim-level intake of Indonesian/international agriculture and livestock journals plus BPS price-source frames; methods, geography, applicability and runtime gates are recorded.
- REAL_COMMODITY_TIER1_RESEARCH.md: Tier 1 evidence ledger.
- social-media-evidence/: structured, claim-level intake for YouTube/vidIQ and other social-media leads. Each record separates observed statements from corroborated findings, records primary-source locators and conflicts, and keeps unverified costs/yields/prices blocked. Current pilots: `SOCIAL-PINEAPPLE-001` (external Tier 1 reference case, outside the 60-item catalogue), `SOCIAL-CABAI-001` (owner commodity `cabai_rawit`, Tier 1 producer interview; financial/yield claims remain unaudited), and `SOCIAL-SAMBAL-001` (cabai merah + cabai rawit → sambal kecombrang 135 g; real business/process and listed retail prices corroborated, recipe/HPP incomplete, commercial tier assignment blocked by Tier 4 taxonomy conflict).

Translation destination: docs/03-economic-translation/, then approved parameters into existing commodity/catalogue and market-engine structures. Research prices are not copied directly as game prices. The DOCX audit is an intake/quality gate, not a claim that every page has been transcribed.

## Research intake update — 2026-12-25

New source records in the canonical production evidence registry: three BPS 2025 official publication frames and two Indonesian 2026 BSF/maggot feed studies. They expand source coverage only. The BPS numeric tables and full cost boundary of the BSF feed case study are not yet extracted; the broiler trial is study-specific. All claims remain `research_only`; no recipe, HPP, FCR default, feed substitution parameter, or runtime price is approved.


## Additional research intake — feed market and corn policy

The canonical registry now also includes `SPORA-FEED-DASHBOARD-2026` (official Ditjen PKH feed production/price monitoring) and `JOURNAL-ID-CORN-IMPORT-FEED-COST-2026` (2026 econometric study of corn import restrictions and feedmill cost transmission). The SPORA dashboard shows 2025 national feed production of 20,350,809 tonnes and November 2025/2026 price comparisons, but the visible price unit is unspecified; do not treat as Rp/kg. The journal estimates policy-related feed production cost increases of Rp78.28/kg broiler and Rp69.84/kg layer under its model; it is not a universal cost parameter. Both sources remain research-only/blocked pending detailed extraction and review.


## Research intake update — 2026-12-26

- Canonical production evidence registry: schema v1.4.0, 73 source records, 0 recipes.
- Five full-text academic sources were added for lele household economics, bioflok, round-tarpaulin density, maggot farm economics and BSF nutrition on palm-kernel meal. Existing Budikdamber mapping was corrected to lele + pakcoy, not kangkung; BSF poultry-feed feasibility was reclassified as related input.
- BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 were added as a historical producer-price frame. Four fish series are recorded; eight 2022–2023 observations are integrated into the historical market-reference bridge. 2024 values cross-check with the existing BPS 2024 source.
- Historical observations are opt-in only; no game price, HPP, recipe, yield, FCR or physical conversion was promoted. Direct official-PDF verification of the 2022–2023 values remains pending.
