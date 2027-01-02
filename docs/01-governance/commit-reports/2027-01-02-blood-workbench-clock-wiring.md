# Blood Workbench — clock service wiring correction

- Date: 2027-01-02
- Parent commit: `243cfc65c8ceb6a7b0f34d12176835c452e108e5`
- Trigger: workflow `53294206103` failed at `blood check` because `std.time.Timer.start()` requires `std.sys.Clock`.
- Fix: wire `std.sys.Clock.Live` explicitly around warm-up and timed execution in the benchmark binary.
- Workload remains 5,000 rounds; synthetic-only fixture, no production data or runtime modifications.
- Next: rerun exact-SHA Blood check/lint/tests/build and verify non-zero timer values plus checksum parity.
