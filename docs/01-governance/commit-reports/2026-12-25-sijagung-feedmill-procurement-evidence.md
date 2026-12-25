# Commit report — SIJAGUNG feedmill procurement evidence intake

Date: 2026-12-25
Branch: `feat/production-tier-taxonomy`
Parent SHA: `b4db3a2732173f94072ccf42d8e0ffeb4fd47915`

## Scope
- Added official Ditjen PKH SIJAGUNG 2.0 source record `SIJAGUNG-LOCAL-CORN-ABSORPTION-2026` to the existing production evidence registry.
- Captured only verifiable metric definitions: local corn KA 14% purchase volume (tonnes), stock (tonnes), average purchase price (Rp/kg), production-coverage days and projection.
- Recorded the linked November 2026 feedmill absorption / October 2026 BPS KSA report as an unextracted source. No numeric values were inferred.
- Added schema-registry regression assertions and updated research register, STATUS, TODO delta, handoff and monthly handoff.

## Evidence and limits
- Official page: https://simpakan.ditjenpkh.pertanian.go.id/sijagung/backend/web/site/landing
- News item date: 2026-12-21; linked PDF not yet extracted.
- All claims remain `research_only` or `blocked`. Registry remains `staging_blocked`; recipes remain empty. No game/runtime data promoted.

## TODO integrity
- AT-021/AT-030/AT-033 evidence notes updated only. IDs, percentages, scope and order unchanged.

## Tests / CI
- Added regression checks for record identity, related-input scope, explicit Rp/kg metric semantics and blocked unextracted report.
- CI must be checked on the exact resulting commit SHA; parent run `51737036885` passed on `b4db3a2732173f94072ccf42d8e0ffeb4fd47915` only.

## Next
- Extract the linked SIJAGUNG PDF and reconcile monthly KA 14% series with BPS/KSA and the corn-policy study.
- Keep farmgate corn, feedmill procurement, and finished-feed prices as distinct market stages.
