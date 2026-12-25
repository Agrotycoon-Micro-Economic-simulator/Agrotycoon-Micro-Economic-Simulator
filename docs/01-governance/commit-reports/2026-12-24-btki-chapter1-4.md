# Commit report — BTKI Chapters 1–4 crosswalk expansion (2026-12-24)

## Commits and scope
- Crosswalk: `f941db7ccc8e2a4941a5fb95442e5029d9024470` (parent `a07361c67dda51fb5d8c3c7452c059a7bdbfb804`); updates `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`.
- TODO: `0e3059316209d8121ebdba5c4450dec12db216ff` (parent crosswalk commit); AT-033 evidence synchronized, progress remains 20%.
- STATUS: `3e6fd1986a30234b005269e89e2b9ae9439a2311` (parent TODO commit); records coverage and report pointer.
- Monthly handoff: `72aafaafa65f9e364b5624439cf425cacbca3a62` (parent STATUS commit); appends evidence and blockers.

## Research result
- Checked PMK 26/PMK.010/2022 official classification annex, Chapters 1–4.
- Added candidate/partial HS8 tariff-line families to owner rows #25–#36: laying hens, broilers, cattle/beef, dairy cattle/raw milk, goats, catfish, shrimp, tilapia, duck eggs, tuna, milkfish and village-chicken meat.
- Candidate coverage: **40/60 → 52/60**; remaining rows without a directly retrieved candidate/partial set: 8/60.
- Owner-approved mappings remain 0/60. Direct BPS 2025 HS8 observations remain 0. AT-033 remains 20%; no task percentage increase from classification coverage alone.
- Critical boundaries retained: live poultry vs meat vs eggs; live cattle/goats vs meat; milk fat/form; species and temperature for fish; shrimp species/presentation; tuna species; only frozen milkfish line verified. Chicken tariff lines do not distinguish village chicken from broiler by breed.

## Verification
- Crosswalk rows #25–#36, coverage arithmetic, TODO AT-033, STATUS pointer and handoff were checked after updates.
- Documentation/research only. No runtime tests or CI were run; no CI pass is claimed.
- No import quantities, net weights, CIF, unit values, tariff rates, supplier costs, game prices, runtime data, fiscal postings or es-kelapa benchmark changed.

## Next work
1. Reconcile remaining 8 owner rows with exact product specifications and official tariff descriptions; keep unresolved rows unresolved.
2. Continue the official BPS 2025 HS8 aggregate extraction/access investigation; preserve all missing dimensions as NULL.
3. Validate 2025 HS8 codes against BTKI 2022 vintage and later nomenclature/legal amendments before any customs use.
