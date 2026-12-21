# Commit report — Kemendag/BPS-derived 2025 screening layer

- Commit SHA: pending until Git object is created; report is added in the follow-up documentation commit.
- Parent: `1d192eab58f6f78ceaa106cd85bb3c6afe5f05cd`.
- Scope: transcribed the Kemendag Satu Data 2025 non-migas HS2 values and selected HS6 values into `KEMENDAG_BPS_DERIVED_IMPORT_SCREENING_2025.csv`; appended scope-aware interpretation and next gates to the 60-row import crosswalk; synchronized README, TODO, STATUS, AGENT_HANDOFF and monthly handoff.
- Evidence: source page attributes values to BPS, processed by Pusdatin Kemendag. 28 relevant HS2 rows and 12 selected HS6 lines are recorded in the CSV. Values are USD million; HS2 is non-migas and HS6 is a selected/ranked display, not exhaustive.
- Task delta: none. AT-033 remains 20%. No BPS HS8/month/origin/quantity/net-weight observations extracted; no owner HS8 match approved; no price, supplier cost, landed cost, runtime or fiscal value promoted.
- Tests/CI: documentation/research-only; no runtime tests or CI run. Last source/test checkpoint remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; not applicable to this documentation commit.
- Next: validate BTKI/INSW HS8 lines and retrieve complete BPS 2025 HS8 observations with monthly/origin/unit/quantity/net kg/CIF dimensions; reconcile scopes and vintages before any aggregation.
