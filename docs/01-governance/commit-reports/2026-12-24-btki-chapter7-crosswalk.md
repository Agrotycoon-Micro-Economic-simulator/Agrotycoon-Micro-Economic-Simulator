# Commit report — BTKI Chapter 7 commodity crosswalk expansion (2026-12-24)

## Starting state
- Active branch: `feat/production-tier-taxonomy`.
- Starting HEAD: `dc9e9ef303ea3be678d34de1fb8a0bfadeb124dd`.
- Source: DJBC-hosted official BTKI 2022 Chapter 7 tariff-line table.
- Existing crosswalk: `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`.

## Research change
- Commit: `857dbb8b2f26ff18e4c39f9a788c101e01fba4a8`.
- Added/expanded candidate tariff-line families for owner rows #5 chilli, #7 potato, #9 sweet potato, #10 cassava, #16 cabbage, #17 carrot, #18 beans and #19 cucumber.
- Candidate/partial HS8 coverage: **30/60 → 38/60**.
- New candidates remain conditional on actual product form, cultivar/species and market stage. Rows #5, #7, #9, #10, #16 and #18 remain `SPECIFICATION_REQUIRED`; this is not owner approval.
- Fresh/chilled and frozen/preserved/dried/processed products remain separate. No code was assigned to a commodity merely from a chapter heading.

## Evidence and tests
- Official tariff descriptions were checked in DJBC Chapter 7: potatoes 0701; tomatoes 0702; shallots/onions 0703; cabbage 0704; carrots 0706; cucumber 0707; fresh legumes 0708; fresh chilli 0709; tubers/cassava/sweet potato 0714.
- Documentation-only change. No runtime tests or CI were run; no CI pass is claimed.
- No BPS 2025 HS8 observation was extracted; no owner-approved customs mapping exists.
- AT-033 remains 20%; no progress percentage was raised from classification candidates alone.
- No game price, floor/ceiling, supplier cost, inventory valuation, fiscal posting, runtime code or immutable es-kelapa benchmark changed.

## Next work
1. Continue Chapters 10–11 for paddy/maize and milling/processed outputs, separating physical stages.
2. Continue Chapters 1–4 for livestock, meat, fish, eggs and dairy.
3. Obtain actual BPS 2025 HS8 aggregate export and preserve month, origin, declared unit, quantity, net kg and CIF fields; missing fields remain NULL.
4. Keep owner mappings and AT-033 gated until product specifications and BPS evidence pass reconciliation.
