# Commit report — Alafif et al. 2025 BSFL AME/AMEn full-text conflict

Date: 2026-12-28  
Branch: feat/production-tier-taxonomy  
Candidate code/test SHA: 736f89b9fd44a544c5492d783483c1a370069bc6  
Exact-SHA CI run: 52249300377 — queued at report time. Last verified code/test SHA: 1e6e44cf1c655a18d417b514bf8ad80a882cbd7c, run 52138703944 SUCCESS.

## Finding

The Alafif et al. 2025 full-fat BSFL broiler nutrient study has inconsistent AME/AMEn values across publication locations. PubMed and ScienceDirect abstracts report one set; the accessible PMC full-text “Apparent metabolizable energy” section reports another. Values are all MJ/kg dry matter.

| Waste stream | Abstract AME | Abstract AMEn | PMC full-text AME | PMC full-text AMEn |
|---|---:|---:|---:|---:|
| A | 23.14 | 22.95 | 22.17 | 21.88 |
| H | 24.54 | 24.34 | 23.45 | 23.45 |
| L | 22.53 | 22.35 | 21.75 | 21.22 |

Sources: https://pubmed.ncbi.nlm.nih.gov/40633322/ ; https://www.sciencedirect.com/science/article/pii/S0032579125007497 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12275109/.

## Changes

- Preserved original abstract values in each product record.
- Added separate full-text values and source locator in the BSF research JSON.
- Added full-text values, per-stream deltas, and explicit calibrationEligible=false conflict gate to the existing nutrient evidence registry.
- Added assertions for both source value sets and the non-promotion gate in the broiler academic translation test.
- Updated the BSF broiler feeding-trial research note with the conflict table and reconciliation method.

## Interpretation and gates

- Full-text-minus-abstract deltas: A AME −0.97 / AMEn −1.07; H −1.09 / −0.89; L −0.78 / −1.13 MJ/kg DM.
- Do not average, silently overwrite, or select a value for feed formulation. Await author/publisher clarification.
- Amino-acid SID ranges are a separate result set and were not altered.
- No nutrient matrix, recipe/BOM, inclusion rate, HPP, feed price, runtime or game parameter was promoted.
- AT-003, AT-004 and AT-006 progress percentages were not changed.
