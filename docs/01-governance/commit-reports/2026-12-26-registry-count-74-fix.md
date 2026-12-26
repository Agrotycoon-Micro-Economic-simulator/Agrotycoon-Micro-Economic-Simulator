# Commit report — 2026-12-26 — registry count regression correction

- Exact-SHA Actions run `51904304682` on research commit `9fb95f07d886431ab2d0589974aedb5d6ced8a5b` failed in standalone registry tests only.
- Root cause: two existing test assertions still expected 73 source records after the new journal intake correctly raised the registry to 74.
- All preceding workflow stages passed; browser/E2E were skipped because standalone tests failed.
- Corrective change: update only the two source-count assertions from 73 to 74. No evidence claims, recipe rows, runtime values or promotion gates changed.
- New exact-SHA CI is required after this test-only correction; do not claim success until it completes.