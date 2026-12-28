# Commit report — January 2026 Kementan livestock producer-price supplement

## Scope
Extend the existing Kementan Pusdatin producer-price evidence with the January 2026 observation from the official February 2026 bulletin. Preserve the original 2025 series and its source identity.

## Source
Pusdatin Kementerian Pertanian, *Statistik Terkini Ekonomi Pertanian — Februari 2026*, Table 49, printed p.58 / PDF p.72. Attribution: Ditjen PKH / SIMPONTANAK. January 2026 values downloaded 18 February 2026.
Official PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/Statistik_Terkini_EKonomi_Pertanian_Februari_2026_sign.pdf

## Added observation (2026-01)
- Sapi: Rp55,809/kg/BH
- Ayam broiler: Rp24,278/kg/BH
- Ayam buras: Rp54,468/kg/BH
- Telur ayam ras: Rp26,633/kg
- Telur ayam buras: Rp2,479/butir

Printed changes vs Dec 2025 / Jan 2025 respectively: sapi -0.01% / +9.28%; broiler -3.94% / +2.70%; ayam buras -0.63% / -11.74%; telur ras -1.68% / +1.68%; telur buras 0.00% / +1.93%.

## Translation and safety gates
- Original 2025 twelve-month data remain unchanged.
- January 2026 is represented as a separate latest observation, not appended as a 13th month to the 2025 reference period.
- Live-animal unit discrepancy is preserved literally: 2025 compilation `Rp/Kg/BT` vs February 2026 bulletin `Rp/kg/BH`. No equivalence assumed.
- No liveweight/carcass, unit, regional, retail, HPP, price corridor or game-price conversion.
- All five supplement records remain `runtimeEligible:false` and `gameParameterApproved:false`.
- BPS publication 06200.26009 remains a separate unresolved extraction task; these observations are Kementan, not BPS.

## Code and test
- Research JSON updated with provenance and five 2026-01 observations.
- Existing `REAL_ECONOMIC_DATA` mirror exposes `latestObservationSource` and `latestObservations`.
- Regression covers all five values, exact unit strings, period, explicit non-runtime gates and BT/BH warning.
- Initial CI run 52260332626 failed because the mirror omitted two explicit false gate fields; correction added both fields. Do not treat the failed run as verification.
- Corrected exact-SHA GitHub Actions run `52260446118` passed on `30c6ad29e8ddd2e6cdabeb0f733ab8b18e414a80`; all 29 workflow steps succeeded, including the focused Kementan regression, standalone Node suites, browser smoke and E2E. The initial failed run remains recorded as a corrected test defect, not hidden.
