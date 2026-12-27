# Commit report — Indonesian waste-treatment market scan

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Scope:** public asking prices and seller claims for composting, biodigester and waste-processing equipment.

## Evidence captured

Dataset: `data/research/indonesia-organic-waste-processing-market-listings-2026.json` (15 observations).

- Kencanaonline KPS 1000 L package: Rp21,539,950; seller claims 25 kg/day organic-waste capacity. Package includes BD1000L, FMM grinder, gas purifier, 1 m³ holder, stove and additional aquaculture/plant modules. The page's 1 m³ gas statement has no time basis.
- KPS included FMM grinder is separately claimed at 75 kg/day; do not conflate grinder throughput with digester feedstock capacity.
- Kencanaonline BD 3000/5000/7000/9000 L listings: Rp11,939,950 / Rp21,539,950 / Rp29,939,950 / Rp35,939,950; seller claims 6/9/12/18 m³ biogas per day. No feedstock mass denominator or independent test supplied.
- Kencanaonline bioelectric packages for 3000/5000/7000/9000 L: Rp39,539,950 / Rp53,939,950 / Rp69,539,950 / Rp75,539,950; electrical output kWh/day is null.
- Type 150 compost shredder/separator: Rp24,975,000 including VAT; seller claims ~800 kg/hour and diesel 8 HP or electric motor 5.5–10 HP; listing showed stock 0.
- Changdong compost chopper Rp27,750,000; hammer mill Rp25,000,000; organic-waste press Rp65,000,000. Model capacities remain null.

## Source and handling

- One canonical source record added: `INDONESIA-ORGANIC-WASTE-PROCESSING-MARKET-LISTINGS-2026`.
- Registry v1.4.0 now contains 131 source records / 0 recipes.
- Kencanaonline BD listing notes exclude 11% VAT, installation, civil works and mobilization.
- Seller claims remain research-only; no gas yield per kg, digestate nutrient value, compost yield, CAPEX, OPEX or game runtime parameter promoted.
- Added Jakarta biogas engineering RFQ leads: PT Organics, PT Prima Agri Indo, EnviTec, PT Asia Biogas Indonesia and Gree Energy. No quotations or site-fit confirmation received.

## Next evidence gate

Require written quotations and acceptance tests with actual farm feedstock: daily kg input, TS/VS, C/N, pH, retention time, measured m³ gas/day, methane fraction, H₂S, digestate analysis, auxiliary kWh, operator hours, maintenance, VAT, installation, civil works and mobilization.
