# BPS KSA October corn supply and Inpres fiscal mandate detail

Date: 25 December 2026  
Branch: `feat/production-tier-taxonomy`  
Base commit: `42499a63dfbe3a5abc80652477d11692a8138acf`

## Added BPS source

Record: `BPS-KSA-CORN-OCT-2026`.

- October 2026 corn-pipilan harvest area: 195.09 thousand ha.
- October 2026 JPK KA14 production: 1.28 million tonnes; +0.58% YoY.
- Jan–Oct 2026 production: 14.43 million tonnes; +2.53% YoY.
- Nov–Dec 2026 potential production: 1.92 million tonnes; January 2027 potential: 0.71 million tonnes.

The BPS press-release index provides the national headline figures, but the full PDF/provincial tables were not retrieved. Source verification is therefore `reviewed_unverified`; claims are research-only. Forecasts are not actual production. Aggregate BPS production is not SIJAGUNG feedmill purchase volume.

## Expanded Inpres fiscal evidence

Added claims on Bapanas budget proposals, purchase-cost structure, compensation/margin responsibilities, APBN/APBD funding basis and BPS monthly KSA/conversion-survey responsibilities. They describe legal mandates only; no actual budget, compensation, payment, stock transaction or journal amount is inferred.

## Registry and validation

- Registry: 37 → 38 source records; recipes remain 0.
- Schema unchanged; existing source/claim enums used.
- Schema/runtime tests updated for 38 records and new claims.
- All new claims remain research-only or blocked; no game/runtime/ledger activation.
- TODO percentages unchanged.

## Source

https://www.bps.go.id/id/pressrelease/2026/12/01/169191/luas-panen-jagung-oktober-2026-menurun-potensi-produksi-november-desember-2026-diperkirakan-1-92-juta-ton.html

## Validation status

Pending commit and exact-SHA CI.


## CI correction — BPS KSA scope classification

- Run `51741838566` on `503aa985c6ad3f62760a23d5c162744487531a6c` failed in the standalone registry tests. Root cause: `BPS-KSA-CORN-OCT-2026.applicabilityScope` used an unsupported enum (`raw_material_supply`); the schema/runtime allowlist requires an existing scope. The broad BPS regression also requires all BPS claims to remain research-only.
- Corrected the source scope to the existing `subsector_macro` classification and changed the BPS caveat claim to `research_only` (it remains a non-runtime limitation note). No validator, schema, approval gate, or physical conversion rule was weakened.
- Corrected source/test SHA is pending exact-SHA CI.
