# Blood Workbench — first benchmark verification and lint cleanup

- Date: 2027-01-02
- Parent commit: `42ed5c8fddf4061d4a04f8f023de8161140598eb`
- Verified result: exact-SHA Actions `53294829622` passed on `42ed5c8fddf4061d4a04f8f023de8161140598eb`; Blood 0.0.30 check, 3 tests, release build, and checksum parity succeeded.
- Seven-sample median on the same Ubuntu runner: Blood 64.575 ms; Node.js v22.24.0 182.272 ms; preliminary ratio 2.823×. Compilation/build and process startup excluded.
- Limitation: synthetic test-only kernel; not the real JS crosswalk, real research-data translation, mobile device, RSS/memory, or full game.
- Cleanup: remove `std.sys.Env` from the entry function's `needs` list because `SystemEnv` is provided locally; this removes a lint advice without changing runtime behavior.
- AT-045 moves 25%→50% for POC/benchmark completion only. Production runtime, data, database, and existing engine unchanged.
- Next gates: repeat on additional runner/device classes; measure memory/RSS and variance; export representative actual crosswalk evidence and prove exact translation parity; review compatibility/portability/maintenance and obtain owner approval.
