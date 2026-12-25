# Commit report — porang-specific classification (2026-12-24)

## Commits and scope
- Crosswalk update: `cc6d8ea008110e0809617078cf4d78e55f5ac15f` (parent `20b49e278c573370a08e38d48617b777ff3f4354`); adds Permendag 8/2025 product-specific porang evidence, partial codes for fresh/chilled and frozen tubers, and updates the current 60-row coverage snapshot.
- TODO update: `ffa0b7ecd13fab921cf2b90e25f2d28326a6a51d` (parent `cc6d8ea008110e0809617078cf4d78e55f5ac15f`); updates AT-033 evidence and records the 58/60 → 59/60 delta.
- STATUS update: `e156520829089241485d33e1ece68ceeeba64468` (parent `ffa0b7ecd13fab921cf2b90e25f2d28326a6a51d`); records current coverage and the remaining fresh-tea blocker.
- Monthly handoff update: `d34a44a2f37281888543d55a3b946798e082d356` (parent `e156520829089241485d33e1ece68ceeeba64468`); appends the porang research checkpoint.
- TODO blocker-count correction: `3f2cfac77457d7185e08b87b32f944064bcc429f` (parent `f93f9e25cedca28fe1f9a0d72cb88e251849cda7`); corrects the AT-033 narrative so #22 is partial at raw-tuber stage and only #45 remains without a directly checked candidate/partial HS8 set.
- All commits are on `feat/production-tier-taxonomy`; no other branch was modified.

## Research result
- Permendag Nomor 8 Tahun 2025 Annex II, Agriculture sector, explicitly identifies *Amorphophallus muelleri* and separates porang plant parts and product conditions.
- For #22, the regulation explicitly lists porang tubers not growing/flowering, with skin, sliced or not: ex 0714.90.99 when fresh/chilled and ex 0714.90.91 when frozen. This supports a partial raw-tuber-stage candidate set.
- The ex qualifier is material: it identifies only the described porang subset within broader tariff lines. Aggregate BPS HS8 observations at those codes cannot be attributed wholly to porang.
- Dried corm chips and glucomannan flour/extract remain unresolved. No generic 1106.20.90 or 1302.39.90 code is assigned without composition/process and product-specific classification evidence.
- Candidate/partial coverage increased **58/60 → 59/60**. The only row without a directly checked candidate/partial HS8 set is #45 Teh Pucuk Basah. Owner-approved mappings remain 0/60; direct BPS 2025 HS8 observations remain 0; AT-033 remains 20%.

## Verification
- Starting branch checkpoint `20b49e278c573370a08e38d48617b777ff3f4354` was the verified Chapter 8/9/17/40 report commit.
- Crosswalk row #22, current coverage snapshot, TODO AT-033, STATUS and monthly handoff were updated.
- Research/documentation only. No runtime tests or CI were run; no CI pass is claimed.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it does not apply to these later documentation commits.
- No game price/bounds, BPS observation, supplier cost, inventory, fiscal posting or es-kelapa benchmark changed.

## Source
- Permendag Nomor 8 Tahun 2025, Annex II, pages 12–13: https://repository.beacukai.go.id/peraturan/2025/03/3a050e9d8da9be6556312c154cd0986d-permendag-8-tahun-2025.pdf
- BTKI 2022 Chapter 11, general tuber flour lines: https://repository.beacukai.go.id/download/2022/03/6e0e3730d4753db460e9553536ca2597-chapter-11-%28converted%29.pdf

## Next
1. Determine whether any official binding ruling or specific classification exists for fresh plucked tea leaf (#45); otherwise keep it unresolved.
2. Execute BPS EXIM year-2025 HS8 query in batches of no more than five codes and inspect the actual downloaded schema.
3. Keep all ex-code limitations and product-stage distinctions in any downstream crosswalk.
