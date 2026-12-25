# Commit report — normalize corn-policy source verification enum — 2026-12-25

## Parent
`4349676c8921d48ee5b24b38746b5e6143364931` on `feat/production-tier-taxonomy`.

## Defect and correction
- Exact-SHA CI run `51736912344` failed because the source-level `verificationStatus` value `reviewed_with_limitations` is not in the registry schema enum.
- Downstream registry loader and legacy-route tests also failed because the source registry was rejected.
- Changed the source-level status to the supported `corroborated` enum. Claim-level caveats remain recorded; the unresolved pass-through interpretation claim remains `operationalEligibility=blocked`, and all numeric claims remain `research_only`.
- No schema, engine, recipe, price, HPP, FCR, physical conversion, or runtime data changed.

## Verification
- Previous run: `51736912344`, failed on exact parent SHA due to unsupported enum.
- Corrective commit requires a new exact-SHA Actions run. Do not claim success until it completes.

## Scope
- 35 source records; 0 recipes; registry stays `staging_blocked`.
- TODO IDs and percentages unchanged; D-001 preserved.
