# Commit report — BTKI 2022 crosswalk verification and governance sync

## Research commit

- Commit SHA: `385d6beea0b3fa3a12f77416eba895376a68a2fb`.
- Parent: `2c573a29a22b8ed9765d527e7e5e592311bba7db`.
- Scope: direct official DJBC BTKI 2022 tariff-line verification for owner commodity rows #51–#58 and #60; corrected polypropylene HS6-to-HS8 interpretation in `BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md`.
- QA: 60 owner rows retained; candidate/partial tariff-line coverage 15/60; obsolete `39021000` reference absent; PP primary-form descendants are `39021030`, `39021040`, `39021090`.
- Tests/CI: documentation-only; no runtime tests/CI. Last exact source/test CI: `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`.

## Reporting and governance commits

- `eafb1feaa779386e5cbc4e20b5e87d84e8419c21` — parent `385d6beea0b3fa3a12f77416eba895376a68a2fb`; created the research commit report.
- `3d3d66859833f4ee7982f18b071a5ae7921cea02` — parent `eafb1feaa779386e5cbc4e20b5e87d84e8419c21`; updated AT-033 evidence in TODO without changing progress.
- `16997395049b94fe10a233129e0e082f722fbf7c` — parent `3d3d66859833f4ee7982f18b071a5ae7921cea02`; synchronized STATUS and report pointer.
- `992d22ed14000abb26a90ba03e53711bd0c29525` — parent `16997395049b94fe10a233129e0e082f722fbf7c`; appended the current research checkpoint to AGENT_HANDOFF.
- `763b978aeea41b47cfd4a1c68f210f3a74b4c765` — parent `992d22ed14000abb26a90ba03e53711bd0c29525`; appended the monthly handoff.

## Task state and next gate

- AT-033 remains **20%**; no task percentage was increased because no BPS HS8 observations were extracted and no owner mapping was approved.
- 15/60 rows now have candidate/partial tariff-line sets. The codes are not a customs ruling and must not be used to distribute HS6 values across child codes.
- Next: continue exact BTKI/INSW description checks for remaining owner rows and obtain the 2025 BPS HS8 export with month, origin, declared unit, quantity, net kg and CIF. Preserve missing fields as NULL.
- No runtime engine, game price, price band, supplier cost, inventory valuation, fiscal posting or immutable es-kelapa benchmark changed.
