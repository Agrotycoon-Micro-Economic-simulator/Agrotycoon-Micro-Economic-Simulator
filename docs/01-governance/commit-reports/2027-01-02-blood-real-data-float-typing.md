# Blood real-data parity — typed float fixture correction

- Date: 2027-01-02
- Parent commit: `449efa0c8b9f0fc45d6a1c6c8681c5c4d3859810`
- Initial real-data parity workflow `53295576794` failed during `blood check` because three test arrays lacked a concrete float type for their first literal.
- Fix: suffix the first literal in each test vector with `f64`, as required by Blood 0.0.30 type inference.
- The JSON-driven fixture path and real crosswalk exporter are unchanged. Exact-SHA CI remains pending; no parity claim yet.
