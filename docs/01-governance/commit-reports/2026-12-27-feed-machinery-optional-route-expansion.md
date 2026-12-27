# Feed machinery optional-route evidence expansion

Date: 27 December 2026  
Branch: `feat/production-tier-taxonomy`  
Starting HEAD: `c04e9c5981f47820868546ad622cac96599c664d`

## Changes

- Expanded supplier listing dataset from 10 to 17 records.
- Added AGR-FS02 and AGR-FS10 screw conveyors; MSP-JK99 bag sewing machine; AGR-LPA35 and AGR-DEX150 floating-feed extruders; AGR-PL200 standard/sink pellet press; and AGR-ROT300 industrial rotary roller listing.
- Updated documentation and regression assertions. The existing targeted workflow already runs `tests/feed-processing-machinery-market-snapshot.test.js`.
- Updated AT-006 evidence notes, STATUS and monthly handoff. Progress percentages were not raised.

## Evidence and unresolved fields

| Model | Listed price | Key specification / limitation |
|---|---:|---|
| AGR-FS02 | Rp7,990,000 | 2 m, 1.7 kW, 220 V; throughput not stated |
| AGR-FS10 | Rp12,990,000 | 10 m, 4–6 t/hour supplier claim, 4.5 kW |
| MSP-JK99 | Not captured | 195 W, 220 V, 1,500–1,700 stitches/min from supplier video |
| AGR-LPA35 | Rp27,990,000 | Floating-feed extruder, 20–35 kg/hour, 6 kW, 380 V 3-phase |
| AGR-DEX150 | Rp49,900,000 | Detailed spec 100–150 kg/hour and 22 HP; summary conflicts at up to 180 kg/hour and 35 HP |
| AGR-PL200 | Rp9,615,000 | Standard/sink pellet press, 60–80 kg/hour, 3 kW, 220 V |
| AGR-ROT300 | Rp53,990,000 | Capacity and power not captured |

## Model controls

- Conveyor and bag stitching are optional assets, not mandatory for every player or facility.
- Floating-feed extrusion remains a distinct process route from standard/sink pellet pressing.
- No new machine-set subtotal was calculated; no line throughput, complete facility CAPEX, depreciation, recipe, HPP or runtime economics were inferred.
- MSP-JK99 price and AGR-ROT300 capacity/power remain unknown. AGR-DEX150 conflict requires supplier confirmation.
- All records remain `research_only`, runtime-ineligible and unapproved.

## Verification

- Dataset: 17 records; test asserts new records, missing-price semantics and conflict preservation.
- Workflow: `.github/workflows/targeted-regression.yml` already includes the machinery regression.
- Initial exact-SHA run `52071687226` failed at the machinery test because the legacy assertion required a non-empty price list for every record, conflicting with the explicit unknown-price state for MSP-JK99. The test was corrected to allow an empty list only when `priceStatus=not_captured`. Exact-SHA rerun `52071766904` on `453999ce5b1b97d491dfb4d5c0500f6bb2901e3c` completed **SUCCESS**, including the machinery regression, all standalone Node suites, browser smoke and E2E.
- AT-006 and AT-021 progress unchanged; Tier 1–4 validated models remain 0/60.

## Commit sequence

- Dataset: `4a0bfa46a36787882f75a77cf1e52bbaa0276cbf`
- Regression: `5bd9be98394dfeb86437f73bbca4d374239bf7d8`
- Research doc: `6c84f63aa3470c3909b7dc8429cf1b0b4f59d7c3`
- TODO: `08e63bf0900876cb85d2c99f9e677ab9df9f693f`
- Handoff: `be0b220a5f7e40b13b687f07ffdf9b1bb172e3ad`
- STATUS: `180a41935f97f5413713baa375996b01586f0d07`


CI verification update: run `52071766904` completed **SUCCESS** on exact code/test SHA `453999ce5b1b97d491dfb4d5c0500f6bb2901e3c`. Later documentation-only commits do not change the tested code/data SHA.
