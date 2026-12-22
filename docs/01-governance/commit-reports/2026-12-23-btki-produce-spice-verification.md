# Commit report — BTKI produce, spice and plantation tariff-line verification (2026-12-23)

## Starting state

- Active branch: `feat/production-tier-taxonomy`.
- Starting branch HEAD for this research pass: `d1fa8f75614973b0d80e022390a7e20fa9cc2f93` (coverage arithmetic correction).
- Source authority: official DJBC BTKI 2022 chapter tables, visually inspected from the DJBC BTKI index.

## Research change

- Crosswalk commit: `6af0cfdb6cae952f1f18b35b1f45433cde06815a`.
- File: `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`.
- Updated owner rows: #11–#15, #20, #23–#24, #40–#44, #46–#47.
- Candidate/partial tariff-line coverage increased from 15/60 to **30/60**; the 60 owner rows were preserved.
- Examples directly named in BTKI: Cavendish banana 08039020; fresh oil-palm fruit bunch 12079950; sugar cane 12129310/12129390; whole/crushed pepper, cloves, nutmeg and vanilla have form-specific lines.
- Generic banana and ginger cultivar remain conditional; row #45 fresh tea leaf and rows #1–#2 coconut commercial grades were not assigned codes.
- No BPS 2025 HS8 observations were extracted. No owner mapping was approved for customs use.

## Governance synchronization

- `81b105229ada7ef5a54ce38e4f8b805ae9dd6bc4` — TODO first updated for 30/60 coverage.
- `c3ea8f7d4645cd4a924dd261513b8310fba710d2` — TODO evidence wording aligned to the expanded produce/spice/plantation and mineral/energy/polymer coverage.
- `55f902dc8d4ba2b4069c49e4bd5ec468a54d34c3` — STATUS updated and latest report pointer set.
- `428ba0d8f3da3442f8cadac099b19caaea77e456` — AGENT_HANDOFF updated.
- `dfe102c13c46520081cab5e1317f90812d1f0383` — monthly handoff updated.

## Task state and limits

- AT-033 remains **20%**.
- Candidate/partial HS8 tariff-line coverage: **30/60**.
- Owner-approved customs mappings: **0/60**.
- Direct BPS 2025 HS8 observations: **0**.
- No runtime, game price, price bound, supplier cost, inventory valuation, fiscal posting or immutable es-kelapa benchmark changed.
- Documentation/research-only; no runtime CI was run or claimed. Last exact source/test CI remains SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`.

## Next work

1. Continue official BTKI chapter 7 and 10 checks for vegetables, tubers and cereals; do not infer tariff lines from chapter labels alone.
2. Continue Chapter 1–4 animal and fish product-stage classification, preserving live animal, egg, meat, fresh/frozen fish and processed outputs separately.
3. Resolve fresh tea leaf and coconut product-stage/grade specifications before classification.
4. Obtain the actual BPS 2025 HS8 export with month, origin, declared unit, quantity, net kg and CIF; keep missing fields NULL.
