# Blood Workbench — real crosswalk translation parity stage

- Date: 2027-01-02
- Parent commit: `6365d2ed6429a2e5ed9246f43e61ecce39599ae2`
- Added a Blood JSON-driven comparator and a Node exporter that loads the actual existing Agrotycoon JavaScript modules and `AgroCommodityEvidenceCrosswalk.snapshot`.
- Eight real BSF processing-study records are exported at CI time: Mungchu drying, Eawag fractionation, Sudwischer industrial processing, Pinem oil purification, Ramdani pelletizer, Duca LCA, wet-mode blanching, and Entomo immersion-water protocol.
- Blood independently recomputes selected normalized/derived metrics. Node compares against existing crosswalk outputs with 1e-8 tolerance and checks that null/missing-energy, unverified-denominator, net-water and runtime/game-approval gates remain blocked.
- Fixture is ephemeral test output, not committed data and not a runtime input.
- Validation pending exact-SHA Blood check/lint/tests/build and real-data parity workflow. AT-045 remains 50% until it passes.
