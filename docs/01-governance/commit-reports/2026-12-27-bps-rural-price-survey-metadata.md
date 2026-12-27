# BPS rural-price survey metadata 2025 — extraction and quality controls

Date: 27 December 2026  
Branch: `feat/production-tier-taxonomy`

## Scope completed

- Added structured SIRUSA metadata for activity ID 88253, `Survei Harga Perdesaan di Indonesia 2025`.
- Added a human-readable research note and a dedicated regression test.
- Added the test to `.github/workflows/targeted-regression.yml`.
- Updated the official-statistics index, AT-003/AT-042 evidence notes, STATUS and monthly handoff.

## Extracted evidence

- Declared survey scope: 38 provinces and 400 sample regencies/cities.
- Displayed geography table is numbered 1 through 401. The 400-vs-401 mismatch remains unresolved; neither value is silently corrected.
- Design: longitudinal panel; multi-stage sampling; final-stage non-probability purposive sampling.
- Sample unit: kecamatan. Observation units: farmers, farm workers, traders/service providers.
- Monthly data collection; PAPI interviews; supervision and revisit quality checks; nonresponse adjustment marked yes.
- Personnel metadata: 403 supervisors and 819 enumerators.
- Variable IDs/scopes: 269365 farm-gate production prices; 269592 BPPBM inputs/capital/transport/labor services; 272127 KRT household consumption.

## Important distinction

Activity 82527, `Survei Harga Produsen di Indonesia`, is a separate BPS metadata activity and is not joined to rural-price activity 88253. Likewise, Kementan Pusdatin Table 49 is a separate source and is not a substitute for BPS observations.

## Remaining blocker

The official BPS publication 06200.26009 catalogue page confirms its identity, release date 24 April 2026, file size 16.32 MB, and monthly rural producer-price coverage in 38 provinces. The numeric PDF/table attachment was not retrieved during this work session. Therefore no BPS 2025 price observation has been transcribed, inferred, or copied from a third-party snippet. AT-042 remains open.

## Gates

- Research metadata only; no numeric prices in this dataset.
- `runtimeEligible=false`; `gameParameterApproved=false`.
- No price corridor, HPP, recipe, yield, or runtime parameter changed.
- AT-003/AT-042 percentages remain unchanged.

## Commit sequence

- Metadata dataset: `a77b7a677faecb2cc03918bd1c79c1cb61f75b31`
- Regression test: `3b9f59dbb7e0da887bdc8beb155247833ad76870`
- Research note: `a6d06a861581b5a8dd2856e662aa39c21d94860c`
- Workflow: `0961e7940c7bb9e344e8ba110771c184fc18f096`
- Official-statistics index: `a2fcd568ac80ccfe1ff723733ddb351acfa7fdbd`
- TODO: `b520caf1a34fcc5673635c5b716ab0635f0960b4`
- STATUS: `85a7fabd0c2b0f6bdf1f59cec93dd1cd67206c7f`
- Handoff: `5d5cc0a5cc0b5ca2223b415bf536e70f451a125b`

## Verification

- Exact workflow run: `52074304371`, triggered on workflow commit `0961e7940c7bb9e344e8ba110771c184fc18f096`.
- Completed **SUCCESS**. Dedicated BPS metadata regression, all standalone Node regression suites, browser smoke and E2E passed on exact workflow/source/test SHA `0961e7940c7bb9e344e8ba110771c184fc18f096`. Subsequent commit-report/STATUS/handoff changes are documentation-only descendants.
