# Commit report — HS8 crosswalk coverage arithmetic correction (2026-12-23)

## Verified starting state

- Active branch: `feat/production-tier-taxonomy`.
- Verified branch HEAD before edits: `8a9f71673f0ed913207e422822dc79c16c9b7f89`.
- Compare result: branch was identical to that SHA (0 ahead / 0 behind).
- The repository-wide recent-commit search returned additional commits not present on the active feature branch. They were not treated as branch changes and were not modified.

## Research/documentation change

- Crosswalk correction commit: `d1fa8f75614973b0d80e022390a7e20fa9cc2f93`.
- File: `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`.
- Corrected Section 4 arithmetic: 60 total owner rows minus 15 candidate/partial HS8 rows = **45 rows remaining**, not 52.
- The owner crosswalk still contains exactly 60 rows.
- Added official DJBC BTKI 2022 chapter 7–12 and 15 PDF references for the next product-classification pass. No HS8 code was added from these links in this commit.
- Added Section 13 recording the correction, source links, active branch verification and scope boundaries.

## Governance synchronization

- `5c5e369ed8c5d97bf7f47d2a177421577da4f41a` — TODO evidence updated; task percentage unchanged.
- `90045d5f0e5d53ce53efe6946b6ccd1341bea0a7` — STATUS and latest report pointer updated.
- `b8a6c5fdfd20e5958444e0efd574845fe357e4f5` — AGENT_HANDOFF updated.
- `9e27c76fd5e562b50930c8642254ef8fbe9e9a2d` — monthly handoff updated.

## Task state and acceptance boundary

- AT-033 remains **20%**.
- Direct BPS 2025 HS8 observations remain **0**.
- Candidate/partial HS8 classification coverage remains **15/60**; rows without such a candidate/partial set: **45/60**.
- No owner-approved customs mapping was created.
- No runtime, game-price, price-bound, supplier-cost, inventory valuation, fiscal posting or immutable es-kelapa benchmark changed.
- Documentation-only commits; no runtime CI was run or claimed. The last verified source/test CI remains SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`.

## Next work

1. Continue exact tariff-line description checks using official DJBC BTKI 2022 chapter files, beginning with chapters 7–12 and 15.
2. Preserve the distinction between owner commodity rows and tariff products; split fresh/raw, seed, dried, processed, by-product and extract stages where the official description requires it.
3. Obtain and validate the actual BPS 2025 HS8 export; do not infer HS8 values from HS6 or HS2 aggregates.
