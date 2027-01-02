# Blood Workbench — lint and output-parser correction

- Date: 2027-01-02
- Parent commit: `99b2f74df1e5995dd9c69801be802df5c1ece178`
- Trigger: initial POC workflow `53293918865` installed Blood 0.0.30 and passed `blood check`, but `blood lint` stopped on two intentionally discarded warm-up bindings.
- Fix: prefix discarded warm-up locals with underscores; correct the Node output parser to match literal whitespace and digits rather than escaped backslash characters.
- Scope remains isolated to the experimental workbench; no production runtime/data/engine changes.
- Next validation: new exact-SHA workflow must pass check, lint, Blood tests, optimized build, checksum parity, and seven-sample benchmark.
