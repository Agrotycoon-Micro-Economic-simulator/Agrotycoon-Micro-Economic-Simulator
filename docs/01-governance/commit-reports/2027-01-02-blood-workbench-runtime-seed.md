# Blood Workbench — prevent compile-time folding of benchmark workload

- Date: 2027-01-02
- Parent commit: `c8452194ff7e47a2b20a9e19fdce71d56028d94a`
- Exact-SHA run `53294410472` passed check/lint/3 tests/release build and checksum parity, but the optimized Blood workload still reported 0 ns. The result cannot be used for speed claims.
- Diagnosis: the entire synthetic workload had compile-time-constant inputs, allowing optimization to precompute its result. The output checksum remained correct but did not prove runtime CPU work.
- Fix: feed a seed derived from a runtime process argument into both Blood and Node kernels; the Blood executable reads the argument through `std.sys.Env`/ `SystemEnv`. Keep the stateful monotonic timer and 5,000 rounds.
- Next: require non-zero timing samples and checksum parity in exact-SHA CI. No production data/runtime changes.
