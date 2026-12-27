# Commit report — Indonesian dryer market asking-price scan

**Date:** 27 December 2026  
**Branch:** `feat/production-tier-taxonomy`  
**Scope:** collect public asking-price observations; no CAPEX promotion.

## Evidence captured

Seven public listings were recorded in `data/research/indonesia-industrial-dryer-market-listings-2026.json`:

- Changdong CDI-MRD06: Rp98,000,000; VAT not stated; listing updated 17 February 2026.
- Changdong CDI-RD06: Rp108,780,000; VAT included; listing updated 1 March 2026.
- Hinoka HJmM 100 MDR: Rp140,000,000; VAT excluded; listing updated 15 December 2025; captured dimensions 6,000 × 1,000 mm.
- Raja Ampat Indotim RAI-RD700: Rp97,117,118; VAT excluded.
- Raja Ampat Indotim RAI-BD 750 D: Rp84,234,235; VAT excluded.
- Raja Ampat Indotim RAI-PTB 1500: Rp123,873,874; VAT excluded.
- Hinoka HAT 309 RD: Rp147,000,000; VAT excluded; listing updated 13 July 2026.

## Evidence handling

- These are publicly displayed asking prices, not supplier quotations, purchase invoices or accepted offers.
- VAT status and model classes differ; rotary and flat-bed models are not comparable without technical normalization.
- Capacity, wet-larvae throughput, inlet/outlet moisture, kWh/batch, thermal fuel, installation, freight, warranty and spare-parts costs remain null where not disclosed.
- No price average, price-per-capacity ratio, HPP, landed CAPEX or runtime default is derived.
- Canonical registry now has 130 source records / 0 recipes.
- Regression tests assert seven observations, key prices, VAT status and null technical fields.

## Next evidence gate

Obtain dated written quotations, technical sheets and a witnessed acceptance test using actual BSF wet larvae. Record delivered price, tax, installation, throughput by moisture basis, kWh/batch or fuel, operating labor, cleaning, maintenance, warranty and spare parts separately.
