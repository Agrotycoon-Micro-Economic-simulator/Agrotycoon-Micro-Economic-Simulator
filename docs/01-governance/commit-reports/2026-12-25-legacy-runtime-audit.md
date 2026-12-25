# Commit report — legacy runtime audit

- Commit: `42be09bb4f85cf2a8316c81152f67778aee534dc`; parent: `33ede95933667b79591aa9205306848116eb43e7`.
- Scope: add `docs/04-economic-models/LEGACY_PRODUCTION_RUNTIME_ADAPTER_AUDIT.md` and synchronize STATUS/TODO/AGENT_HANDOFF/monthly handoff.
- Evidence: exact live legacy processed values read from `js/commodities.js`; transaction behavior read from `js/land.js::processCommodity()`; test fixture distinction checked in `tests/commodity-processing-runtime.test.js`.
- Findings: cabai row 0.25 kg/input, price field Rp18,000, otherCost Rp4,500; jagung row 0.25 kg/input, price field Rp10,000, otherCost Rp2,500; kelapa excluded from this executor and D-001 remains authoritative. FIFO lot preflight, separate aggregate stock/cost mutation, snapshot rollback, conversion cash capitalization and separate distribution OPEX documented. Sambal test fixture economics differ from live configuration.
- No code/runtime/parameter promotion; registry remains 9 sources / 0 recipes; AT-005 55%, AT-006 15%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active.
- CI attribution: source/test SHA `e15333b32ed0cfe46138496121f5f0c9a5312e9c` passed run `51590881074`. This documentation-only commit is not covered by that run.
- Next: design and test a versioned fail-closed registry/legacy boundary, preserving save compatibility and existing transaction behavior.
