# BULOG SPHP and USDA feed-market evidence; government fiscal approval audit

Date: 25 December 2026  
Branch: `feat/production-tier-taxonomy`  
Base SHA: `27c47358a48d630c78d8d26798b74b87b02b3ab9`

## Research intake

### Perum BULOG, 30 November 2026

- SPHP allocation: 391,680 tonnes (phase I 241,688 + phase II 149,992).
- SPHP distribution realized: 294,046 tonnes (phase I 228,580 + phase II 65,466).
- SPHP distribution price: Rp5,000/kg at BULOG warehouse and maximum Rp5,500/kg delivered to farmer through cooperative/partner channel.
- Upstream HPP repeated in the release: Rp5,500/kg farmer level at moisture 18–20%; Rp6,400/kg at BULOG warehouse at moisture max14% and aflatoxin max50ppb.

Primary source: https://www.bulog.co.id/2026/11/30/bulog-perkuat-ekosistem-peternakan-rakyat-hampir-300-ribu-ton-jagung-sphp-dukung-stabilitas-harga-telur-nasional/

### USDA FAS GAIN ID2026-0049, 11 December 2026

- Feedmill corn use Jan–Oct 2026: 6.64 MMT; prior-year comparator differs internally (6.6 vs 6.58 MMT).
- Corn inclusion in average broiler/layer formula: 35–40%, GPMT source processed by U.S. Grains and Bioproducts Council.
- Raw materials: 80–85% of compound-feed production cost.
- Complete broiler feed: Rp8,833/kg in Sep vs Rp8,550/kg in Jun 2026.
- By 26 Nov, BULOG procurement 270,000 t and distribution 285,940 t; distribution is distinct from procurement and is later updated to 294,046 t in BULOG's 30 Nov release.
- 2026/27 feed-corn consumption 9.4 MMT and corn imports 1.0 MMT are forecasts.
- Internal price conflict: report gives Oct farmgate Rp7,799/kg in one passage, but another passage gives farmer-level Rp7,680/kg and feedmill-level Rp7,799/kg. Price claim is explicitly marked conflict and not used as a benchmark.

Source: https://apps.fas.usda.gov/newgainapi/api/Report/DownloadReportByFileName?fileName=Grain+and+Feed+Update_Jakarta_Indonesia_ID2026-0049.pdf

## Registry / tests / governance

- Registry 38 → 40 source records; recipes remain 0.
- Added BULOG primary source as corroborated and USDA FAS as reviewed_unverified.
- Updated schema/runtime regression expectations and assertions; no schema enums changed.
- Research register, STATUS, TODO evidence delta, AGENT_HANDOFF, monthly handoff and government fiscal contract updated.
- All non-conflicting claims research-only; USDA conflict claims C01/C03 are blocked under the existing conflict rule. No game prices, recipes, cost ratios, formula parameters, physical conversions or fiscal journals activated.
- TODO task IDs and percentages unchanged.

## Fiscal engine audit

The adapter remains read-only with `activationReady:false`. The fiscal ledger can post balanced journals but does not resolve a supplied decisionId against an authoritative decision registry; it sets runtimeEligible from the approvalStatus string. It also only requires a non-empty sourceRecordId, not a canonical source-record/document-chain match. These are explicit blockers to runtime fiscal activation. No code gate was weakened and no runtime integration was claimed.

## SIJAGUNG November report access

The official SIJAGUNG landing page links the November 2026 report dated 21 December 2026. Its Google Drive viewer currently exposes only a loading/sign-in shell in the available retrieval path. No November numeric values are transcribed or inferred; September 2026 remains the latest extracted monthly SIJAGUNG purchase table.

## Validation status

Pending commit and exact-SHA GitHub Actions run.


## CI correction — schema test conflict expectation

- Run `51743163850` on `bf6a72dc41b62cbf2bb0e85309e13d58b5ada2eb` failed only in the schema test's explicit C03 assertion, which still expected `research_only` despite the record being corrected to `blocked`. Runtime test and the registry's general conflict gate already enforce the correct rule.
- Updated the stale assertion to expect `blocked`. No data rule or validator changed. New exact-SHA CI pending.
