# Blood Workbench — timing-resolution correction

- Date: 2027-01-02
- Parent commit: `eaedaf73acf48b5fe3f533bfd264fc5e236c0612`
- Exact-SHA workflow `53294062727` completed successfully: Blood 0.0.30 check, lint (0 findings), 3 tests, optimized build, and checksum parity passed.
- Benchmark validity issue: the first timer returned a zero-millisecond median for Blood, so its calculated speedup was invalid and must not be interpreted.
- Correction: replace the raw `std.perf.now_ns()` difference with the stateful `std.time.Timer` API and increase workload rounds from 120 to 5,000 to improve timer resolution.
- The benchmark remains synthetic/test-only; no real evidence, runtime parameter, or production engine was modified.
- Next validation: exact-SHA workflow must pass and return non-zero, stable timing samples before any performance conclusion.
