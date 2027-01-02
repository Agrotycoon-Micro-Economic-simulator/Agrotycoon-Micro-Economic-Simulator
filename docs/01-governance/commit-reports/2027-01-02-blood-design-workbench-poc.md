# Blood Design Workbench — initial proof of concept

- Date: 2027-01-02
- Branch: `feat/production-tier-taxonomy`
- Parent HEAD before change: `65f38eacc26a9bf990e32217e03bd39091930bab`
- Scope: isolated experiment only; no runtime engine, existing JavaScript module, research dataset, database, save format, or production parameter changed.
- Files: `experiments/blood-design-workbench/package.blood`, `design_workbench.blood`, `benchmark.mjs`, `README.md`, and `.github/workflows/blood-design-workbench.yml`.
- Compiler: Blood 0.0.30 pinned. The project is pre-alpha; adoption remains blocked pending compatibility and maintenance review.
- Workload: synthetic test-only evidence translation and scenario-cost kernel for 60 commodity IDs, 64 evidence rows each, and 48 sourcing/waste/process configurations per commodity per round.
- Baseline: equivalent JavaScript implementation with checksum parity requirement and seven timed samples per implementation.
- Validation: pending exact-commit GitHub Actions run at commit creation. Local compilation was not available in the current container because the Blood compiler was not installed and outbound DNS/network access was unavailable.
- Data classification: all benchmark values are synthetic and isolated; no empirical observation or game parameter was created or promoted.
- Task: add AT-045 as a separate experimental engineering task at 25%; no existing task percentage changed.
- Next: inspect exact-SHA CI logs and benchmark output. If Blood compiles and parity passes, add a second-stage benchmark that reads an exported, representative fixture from the existing crosswalk and compares against the actual JavaScript translator. No production integration until owner-approved adoption gates pass.
