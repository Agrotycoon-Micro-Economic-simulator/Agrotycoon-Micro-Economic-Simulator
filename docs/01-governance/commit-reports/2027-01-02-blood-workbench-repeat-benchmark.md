# Blood Workbench — repeat benchmark confirmation

- Date: 2027-01-02
- Parent commit: `5246f129f1a5afcd5054b97ffd3df2e1851440ee`
- Exact-SHA CI: run `53295071277` passed on `5246f129f1a5afcd5054b97ffd3df2e1851440ee`.
- Blood 0.0.30: check passed, lint 0 findings, 3/3 tests passed, optimized native build passed, checksum parity true.
- Seven-sample medians on GitHub ubuntu-latest: Blood 64.544 ms; Node.js v22.24.0 181.857 ms; ratio 2.818×.
- First valid run `53294829622`: 64.575 ms vs 182.272 ms = 2.823×. Preliminary repeat range: 2.818–2.823×.
- Benchmark is a synthetic test-only CPU kernel; build and process startup excluded. It does not measure the real JavaScript crosswalk, real research data, mobile hardware, memory/RSS, or full game performance.
- AT-045 remains 50%; next stage is real crosswalk export/parity and broader profiling. No production runtime or data migration.
