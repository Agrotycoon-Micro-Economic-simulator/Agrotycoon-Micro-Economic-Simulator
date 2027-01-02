# Agrotycoon Blood Design Workbench — isolated proof of concept

## Purpose

This directory is an experimental developer workbench to evaluate Blood for:
- design/parameter exploration;
- CPU-intensive economic scenario calculations;
- evidence-to-game-parameter translation kernels.

It is **not** a second production engine, a runtime replacement, or an authorization to migrate Agrotycoon. Existing JavaScript engines, data contracts, persistence, accounting, and runtime paths remain authoritative and unchanged.

## Benchmark contract

- Blood toolchain is pinned to **0.0.30** for reproducibility.
- The same deterministic numerical kernel is implemented in Blood and JavaScript.
- Workload shape per round: 60 commodity IDs × 64 synthetic evidence rows, plus 60 × (4 sourcing × 3 waste-treatment × 4 processing configurations).
- The workload calculates weighted evidence normalization, a separate game-parameter preview with low/base/high values, and make-or-buy / processing / waste-treatment cost scenarios with a depreciation term.
- All fixture values are **synthetic test-only numbers**. They are not empirical evidence, game prices, HPP, recipes, CAPEX, or runtime parameters.
- Seven timed samples are collected after warm-up. Checksum parity is mandatory before comparing median execution time.
- Reported speed excludes compiler/build and process startup. It does not claim end-to-end translation throughput.

## CI

The dedicated workflow installs Blood 0.0.30, runs `blood check`, `blood lint`, `blood test`, builds a release binary, and compares it with the Node baseline.

## Adoption gates

Do not adopt Blood as a production component until:
1. exact output parity is proven against an exported, representative real Agrotycoon evidence dataset and the existing JavaScript translator;
2. speed and memory are measured on the same pinned runner/device class, with repeated runs and variance;
3. integration, JSON/data interchange, error behavior, determinism, portability, build time, toolchain pinning, maintenance, and security are reviewed;
4. Blood's pre-alpha compatibility risk is accepted explicitly.

A faster synthetic kernel alone is insufficient. No production code or data is imported from this workbench.
