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
- Real-data parity also recomputes each available existing JavaScript commodity price-band preview from its game anchor and observed regional-factor bounds. These remain non-runtime previews pending independent anchor approval.
- Workload shape per round: 60 commodity IDs × 64 synthetic evidence rows, plus 60 × (4 sourcing × 3 waste-treatment × 4 processing configurations).
- The workload calculates weighted evidence normalization, a separate game-parameter preview with low/base/high values, and make-or-buy / processing / waste-treatment cost scenarios with a depreciation term.
- All fixture values are **synthetic test-only numbers**. They are not empirical evidence, game prices, HPP, recipes, CAPEX, or runtime parameters.
- Seven timed samples are collected after warm-up. Checksum parity is mandatory before comparing median execution time.
- Reported speed excludes compiler/build and process startup. It does not claim end-to-end translation throughput. The price-band parity check validates arithmetic against outputs already produced by the existing JavaScript crosswalk; it does not independently validate the underlying empirical observations or approve game anchors.

## CI

The dedicated workflow installs Blood 0.0.30, runs `blood check`, `blood lint`, `blood test`, builds a release binary, and compares it with the Node baseline.

## Adoption gates

Do not adopt Blood as a production component until:
1. exact output parity is proven against an exported, representative real Agrotycoon evidence dataset and the existing JavaScript translator;
2. speed and memory are measured on the same pinned runner/device class, with repeated runs and variance;
3. integration, JSON/data interchange, error behavior, determinism, portability, build time, toolchain pinning, maintenance, and security are reviewed;
4. Blood's pre-alpha compatibility risk is accepted explicitly.

A faster synthetic kernel alone is insufficient. No production code or data is imported from this workbench.

## First synthetic benchmark result — 2027-01-02

Exact-SHA GitHub Actions run `53294829622` on commit `42ed5c8fddf4061d4a04f8f023de8161140598eb` passed Blood check, lint, 3 tests, optimized build, and checksum parity. On the same Ubuntu runner, 7-sample medians were Blood 64.575 ms and Node.js v22.24.0 182.272 ms (2.823× preliminary speedup). Timing excludes compilation/build and process startup. This result is synthetic-kernel-only; it is not a benchmark of the actual crosswalk, real research records, Android devices, memory use, or full application performance. The initial lint advice about unused `std.sys.Env` in the main needs list is removed in the follow-up cleanup.


## Repeat benchmark and clean lint verification — 2027-01-02

Exact-SHA commit `5246f129f1a5afcd5054b97ffd3df2e1851440ee`, Actions run `53295071277`, passed with Blood 0.0.30 check, **0 lint findings**, 3/3 tests, optimized build and checksum parity. Seven-sample medians: Blood 64.544 ms; Node.js v22.24.0 181.857 ms; ratio 2.818×. Combined with the first successful run (2.823×), this gives a preliminary 2.818–2.823× range on the same Ubuntu runner class. This remains synthetic-kernel-only and excludes build/startup; no actual crosswalk, research-data, Android, memory or full-game conclusion is supported.


## Real crosswalk translation parity stage

The dedicated workflow also exports eight actual BSF processing-study records from the existing `AgroCommodityEvidenceCrosswalk.snapshot` at CI time. The Blood comparator reads that generated JSON fixture and independently recomputes selected translated values (mass balance, energy intensity, nameplate ratios, acid-solution intensity, process throughput, oil-recovery differences, milling/water normalization, and blanching/water ratios). Node compares Blood output against the existing JavaScript crosswalk preview at tolerance `1e-8`. The test also asserts that missing measured energy, unknown purification denominator, net water consumption, and runtime/game-approval gates remain blocked. The generated fixture is ephemeral and is not committed or promoted into runtime data.

### Existing BPS UTP cost translation parity — added 2027-01-02

The parity comparator now also recomputes the existing BPS SEP 2024 UTP crop-cost previews for the four commodity mappings that currently have exact source records and existing game-area previews. Blood independently checks:
- per-hectare production cost and yield scaled by the existing game area;
- aggregate cost/yield ratio per kg;
- each published cost component scaled to the game area;
- each component divided by the same source yield denominator;
- each component's percentage of the reported per-hectare production cost.

The latest successful comparator report (Actions run `53316865051`, commit `be070032d49e458b103cd6705e7536ee4f012a6a`) recorded 4 UTP cost-scale previews, 4 component previews and 100 component-derived numeric metrics, with numeric parity at tolerance `1e-8`. The full report contained 1,071 derived numeric metrics across eight BSF studies, the 60-row catalog audit, price-band previews and UTP cost previews.

The same comparator now covers the existing BPS UTL oil-palm preview separately, using its original denominator of per 100 trees harvested. It recomputes each published component in rupiah, per-kg component cost, component share, share total and aggregate cost/yield ratio. It does not merge UTL with UTP crop costs or treat the oil-palm record as a hectare-based crop recipe. The exact-SHA Actions run `53317154996` on commit `3fb85308a9d7542a421ee41b0b89188bb9d5d92f` passed and reported 1 UTL preview with 26 numeric metrics. Across the complete parity run: 1,097 derived numeric metrics, 25 price-band previews, four UTP cost-scale previews, four UTP component previews and one UTL oil-palm preview; numeric tolerance was `1e-8`.

These four mapped BPS observations do **not** mean that 60 commodities have completed economic translation. The source's imputed/unestimated costs, product-form and quality gates, and downstream processing/retail costs remain unresolved. Component shares are statistical allocations from the published BPS aggregate, not a complete HPP. Runtime cost remains unapplied; game-cost approval and HPP eligibility remain false.



## 60-commodity crosswalk catalog audit — added 2027-01-02

The real-data parity comparator now also exports every row from the active 60-commodity `AgroCommodityEvidenceCrosswalk.snapshot`. Blood independently derives catalog coverage indicators from the actual row metadata: linked source-key presence, price-observation presence, annual-production evidence presence, preview availability, evidence-coverage component count, source-to-research-type ratio, and a fail-closed gate indicator. Node compares every numeric output with the JavaScript-side derivation at tolerance `1e-8`.

This catalog audit is deliberately distinct from commodity-level economic translation. It does not invent missing prices, HPP, yields, recipes, CAPEX, or runtime eligibility. Existing eight BSF processing-study numeric parity checks remain in place. A passing CI will demonstrate 60-row catalog audit parity plus the eight-study numeric parity; it will **not** mean all 60 commodities are economically complete or approved for runtime.

## Real crosswalk parity result — 2027-01-02

Exact-SHA commit `f87d7382dd230f4899a45e6a2f43b3d32857398d`, Actions run `53295748503`, passed: Blood 0.0.30 check, lint (0 findings), 6/6 tests, optimized build of both binaries, real-data crosswalk parity, and synthetic checksum parity. The real-data comparator exported eight BSF processing studies from the existing `AgroCommodityEvidenceCrosswalk.snapshot` and matched **40 derived numeric metrics** against the existing JavaScript crosswalk at tolerance `1e-8`. It also preserved null/unmeasured values, the unverified oil-recovery denominator, and false runtime/game/recipe eligibility gates. Synthetic speed sample on this run: Blood 45.435 ms vs Node v22.24.0 132.744 ms (2.922×); still synthetic-only and not a speed benchmark of the real-data translation path.
