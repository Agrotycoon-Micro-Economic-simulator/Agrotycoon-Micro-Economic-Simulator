# Blood Workbench — real crosswalk translation parity passed

- Date: 2027-01-02
- Parent commit: `f87d7382dd230f4899a45e6a2f43b3d32857398d`
- Exact-SHA CI: run `53295748503` passed on `f87d7382dd230f4899a45e6a2f43b3d32857398d`.
- Blood 0.0.30: check passed; lint 0 findings; 6/6 tests passed; optimized synthetic and real-data binaries built.
- Real-data parity: eight BSF processing studies dynamically exported from the existing `AgroCommodityEvidenceCrosswalk.snapshot`; 40 selected derived numeric metrics matched the JavaScript preview at 1e-8 tolerance.
- Fail-closed gates: null/unmeasured energy, unknown purification recovery denominator, unknown net water, and false runtime/game/recipe eligibility remained intact.
- Synthetic kernel speed sample: Blood 45.435 ms vs Node.js v22.24.0 132.744 ms; 2.922×. This is not a real-data translation throughput comparison.
- AT-045 moves 50%→75%. Remaining: wider commodity/tier parity, equivalent real-data performance, memory/RSS, variance, device classes, portability and maintenance review.
- No production runtime/data/database migration.
