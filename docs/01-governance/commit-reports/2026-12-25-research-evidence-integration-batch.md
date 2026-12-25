# Commit reports — research evidence integration batch — 2026-12-25

## Outcome
- Expanded production evidence registry from 9 to 28 source records: three social-media cases, ten Indonesian journal studies, five international journal/meta-analysis studies and one BPS livestock/fisheries producer-price source frame.
- Schema v1.3.0 adds commodity tags and applicability scope. Runtime API `AgroProductionRecipeRegistry.getResearchEvidence(commodityId)` exposes read-only, defensive-copy evidence to the existing game runtime.
- Added `docs/02-research/commodities/ACADEMIC_RESEARCH_REGISTER.md`; updated research README, production registry contract, TODO, AGENT_HANDOFF and monthly handoff.
- Registry remains `staging_blocked`, `recipes: []`, `unconverted_simulation_market_units`. No price, FCR default, yield, BOM, HPP, CAPEX/OPEX, physical conversion, inventory, cash or journal posting was promoted.

## Per-commit records

### 1. `07d41a0eb405d579e586da7af85b7dc30e2f0ac9`
- Made schema-registry tests tolerate the staged v1.3 rollout while retaining the previous valid v1.2 state.

### 2. `630cf92157e420e64eb6bea23310f3eb3034b591`
- Made runtime source-count assertion data-driven during the staged migration.

### 3. `03d7409039722aae8825b7135b708d6c4e2c09d9`
- Added read-only `getResearchEvidence(commodityId)` to the existing production recipe registry runtime API; accepts v1.2 and v1.3 during rollout.

### 4. `11cf0cd67c369b776f4c3d25e69710fc7fa508bd`
- Updated schema identifier regression to accept the versioned schema transition.

### 5. `309472a3c7a438e841afa593bf7b3850f542b53e`
- Added v1.3.0 schema fields `commodityIds` and `applicabilityScope` for claim evidence routing.

### 6. `3a01657bf4a7982570482235dcaa6d4aa000243f`
- Added 19 source records (three social-media cases, ten Indonesian studies, five international studies/meta-analyses and one BPS publication frame); total 28 sources, zero recipes.

### 7. `9a8007d2d9c43d104824d32db5caf80a4acea8c4`
- Tightened schema tests to exact v1.3.0 and 28 source records; asserts all records are commodity-tagged.

### 8. `0c519a234d91600cf871df1fd9f733cae38b9034`
- Added runtime tests for commodity-filtered evidence lookup, species/commodity boundaries and defensive-copy behavior.

### 9. `758515449ebb55977d46643c1a9ba9628fbbb0ad`
- Added the academic research register with local/international study methods, observations, applicability and limits.

### 10. `3efe99a17320253e900c73ea10b65a439655dc65`
- Indexed the academic research register in the commodity research README.

### 11. `302899b4da07db7b2a7431a07a1c53b043b202fc`
- Documented schema v1.3.0 and the read-only commodity evidence query in the production registry contract.

### 12. `1da1fc365bd43db3e582e90a59211693ccbb4476`
- Corrected the pineapple animation source locator to the actual InsideEverything video URL and updated source metadata.

### 13. `42e41349398f4add6a1c73831c0faa12ddfa83fc`
- Added journal research and runtime evidence integration to AT-021 TODO; task percentages unchanged.

### 14. `6db93ae502185cfb5352b852cd87b2a59b20304c`
- Added the journal evidence and runtime query procedure to the mandatory handoff.

### 15. `9cf8fd9ea57636fefb7b8e722a8affe675ff407d`
- Added the research integration checkpoint to the December monthly handoff.

## Verification
- Targeted regression workflow run `51719362957` succeeded on exact SHA `03d7409039722aae8825b7135b708d6c4e2c09d9` (runtime API implementation while registry still v1.2).
- Targeted regression workflow run `51719453624` succeeded on exact SHA `3a01657bf4a7982570482235dcaa6d4aa000243f` (28-source registry and schema v1.3 data).
- Targeted regression workflow run `51719485928` succeeded on exact SHA `0c519a234d91600cf871df1fd9f733cae38b9034` (commodity query tests).
- Targeted regression workflow run `51719535697` succeeded on exact contract SHA `302899b4da07db7b2a7431a07a1c53b043b202fc`.
- Targeted regression workflow run `51719590198` succeeded on exact data/source-correction SHA `1da1fc365bd43db3e582e90a59211693ccbb4476`.
- These exact-SHA results cover Node regressions and the configured browser/E2E steps. Later documentation-only commits do not inherit a new CI verification claim.

## Unresolved gates
- Catfish–BSF Budikdamber paper identity is corroborated by SINTA's official journal profile (DOI 10.51852/bv40xe75); one ResearchGate copy has a secondary DOI typo. The study remains research-only because full commercial mass balance and HPP are unavailable.
- Full text remains to be extracted for some journal leads; BPS 2025 livestock/fisheries numeric tables are indexed but not yet ingested.
- Cross-species and cross-region results are not transferable defaults.
- AT-021 remains 65%; AT-001 65%, AT-005 55%, AT-006 15%, AT-008 50%, AT-039 20% unchanged. D-001 immutable; D-009 active; Tier 4 semantic conflict unresolved.


### 16. `2834e12ba5c52986e91fb6fbf33340affe0c0564`
- Corrected the BPS 2025 livestock/fisheries producer-price publication URL to the exact official English BPS page; run `51719965592` succeeded on this exact SHA.

### 17. `95ba159d0534f2b0ffeef55ede53b407b60862ce`
- Replaced an incomplete/truncated DOI guess for the corn import/feed-cost policy study with the official Animal Production article URL. The journal page confirms its methods and abstract estimates; run `51720016597` succeeded on this exact SHA. No invented full DOI is retained.

### 18. `05611149690e97e0aff0f56882df0d074da9be6a`
- Clarified the fermented vegetable/fish-waste broiler study's denominators: 10% fish-waste flour is within the fermented waste fraction, while that fermented fraction is 10% of basal broiler feed; added 5 kg vegetable-waste bag basis, 60–70% moisture, 4–6 cm chop, 21-day anaerobic fermentation and missing rice-bran/molasses quantities. Run `51720063614` succeeded on this exact SHA.

### 19. `bc409c470a611a661ef12844095641610216b7e9`
- Updated the academic register to remove the unverified partial DOI and preserve the corrected feed-study denominators. Documentation-only; no new runtime CI claim.


### 20. `f6ef4daa4b7904068d1744e149ef7d46758d05b7`
- Clarified the maize meta-analysis wording: 65% is reported as the urea mix ratio in the abstract; the record no longer asserts that it specifically means controlled-release urea. Documentation-only correction.


### 21. `e2a10ad6316634d78dcbb218d6a40d12815ec55e`
- Resolved the catfish–BSF Budikdamber article's canonical DOI against SINTA's official journal profile (10.51852/bv40xe75); a different DOI in a ResearchGate copy is treated as a secondary-copy typo. Source remains research-only. Targeted regression run `51720500397` succeeded on this exact SHA.

### 22. `362356af31bd32f3fce95c4f329fd93e7f3ffd95`
- Updated the academic register and handoff notes to reflect SINTA's canonical DOI and remove the incorrect statement that publisher confirmation was still pending. Documentation-only.
