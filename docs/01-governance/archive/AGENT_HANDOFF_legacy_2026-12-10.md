# LATEST UPDATE — 38-PROVINCE SECONDARY-CROP PRODUCTION EVIDENCE ADDED TO EXISTING CROSSWALK — 2026-12-10

**Branch:** `feat/production-tier-taxonomy`  
**HEAD before this handoff update:** `2da31bff5fda77c32ce7be1fb4d2ef066b30799e`  
**Latest code/test commit:** `eb79a7bbf7d8e8c602e41097f8b11149522fb75b`  
**CI:** GitHub Actions run `48553416917` — SUCCESS.

## Regional supply data populated

The existing `REAL_ECONOMIC_DATA.secondaryCropProduction2024` now contains official 2024 production output for five existing runtime commodities, sourced from Kementan/BPS *Statistik Pertanian 2025*, tables 2.1.5–2.1.9 (printed pages 113–117). Unit is tonnes/year; all 38 current provinces have a row; the crosswalk exposes the data as `regionalSupplyEvidence` with `runtimeUse:"reference_only_not_daily_market_supply"`.

| Runtime commodity | Table | Numeric province observations | Published national total (tonnes) |
|---|---:|---:|---:|
| `kedelai` | 2.1.5 | 33/38 | 230,209 |
| `kacang_tanah` | 2.1.6 | 36/38 | 291,739 |
| `kacang_hijau` | 2.1.7 | 34/38 | 113,149 |
| `ubi_kayu` | 2.1.8 | 37/38 | 16,706,443 |
| `ubi_jalar` | 2.1.9 | 37/38 | 1,489,596 |

There are **177 direct numeric provincial observations** and 13 source-null cells. Numeric zero is preserved separately from null. Province-sum reconciliation gaps are retained: soybean -1 tonne, peanut +1 tonne, mungbean 0, cassava -2 tonnes, sweet potato 0. No province values are adjusted to force national totals.

## Product-form and runtime boundaries

- Soybean source note explicitly identifies dry shelled seed.
- Cassava and sweet potato source notes explicitly identify fresh roots.
- Peanut and mungbean table quality notes repeat the soybean dry-seed note; their product-quality alignment is unresolved and marked `butuh_riset_lanjutan`.
- Annual output is not daily marketable supply, stock, or inventory. Do not convert tonnes/year into daily stock without a separate validated flow/seasonality model.
- These observations help explain regional supply differences but do not prove the causal share of price differences. Price, production, quality, demand, input costs and logistics remain separate evidence layers.

## Tests and CI

CI run `48553416917` completed SUCCESS for `eb79a7bbf7d8e8c602e41097f8b11149522fb75b`. It passed all standalone Node regression tests, benchmark guards, Playwright/Chromium setup, browser smoke and E2E. New tests validate 38 province rows, source null/zero semantics, national totals, province-sum audit gaps, product-form gates and five crosswalk supply series.

No new engine, commodity ID, recipe, game price, game bound, physical inventory conversion, or es-kelapa owner parameter was created or changed.

---
# LATEST UPDATE — BPS SEP 2024 UTP CROP COST/YIELD DATA POPULATED IN EXISTING CROSSWALK — 2026-12-10

**Branch:** `feat/production-tier-taxonomy`  
**HEAD before this handoff update:** `77ef10d56640a4bd2e7b15da3dc530557b27477e`  
**Latest code/test commit:** `77ef10d56640a4bd2e7b15da3dc530557b27477e`  
**CI:** GitHub Actions run `48552273383` — SUCCESS.

## New empirical data

The existing `REAL_ECONOMIC_DATA.utpCropBenchmarks2024` now contains eight source records from BPS SEP 2024, publication 05100.25001, Catalogue 5101026, released 2025-01-24. Source money values in thousand Rp were converted to Rp by ×1,000, while the source unit, period, geography, UTP holding type, output form and denominator are retained.

- Runtime-mapped research references: padi (GKP, per ha), jagung (dry shelled grain, per ha), bawang merah (dry harvested bulb with leaves, per ha), cabai rawit (fresh fruit, per ha), and kelapa (fresh coconut, per 100 trees).
- Research-only unmatched forms: cabai hijau, cabai merah besar, cabai merah keriting. They are not silently merged into generic runtime `cabai_merah`.
- Cost component schedules are stored where extracted: seed, fertilizer, pesticides, labor/agricultural services, fuel/lubricants, electricity/water, land rent/imputed and other expenses.
- Published total cost and component sums remain separate. Source differences of Rp10 (and coconut -Rp10) are preserved rather than forced to balance; padi reconciles exactly. Published income arithmetic differences are also retained.
- BPS notes some cost/subsidy imputations are not yet estimated. These are national UTP 2024 benchmarks, not local quotes, not complete HPP models, and not evidence of current game costs.

The existing `commodity_evidence_crosswalk.js` now exposes `utpCropBenchmarkEvidence` for five mapped runtime IDs and `unmappedUtpCropRecords` for the three unmatched chili forms. This is a data addition to the existing crosswalk; no new engine was created.

## Protected separation

The dataset explicitly sets `runtimePriceApplied:false` and `gamePriceTranslationAllowed:false`. No game price, lower/upper game bound, farmer price, recipe quantity, physical inventory conversion, production behavior or es-kelapa benchmark was changed. Coconut SEP data are per 100 trees and Rp/kg; they must not overwrite the owner-defined whole-coconut direct sale Rp13,000/butir or the separate game sourcing anchor.

## Tests and CI

CI run `48552273383` completed SUCCESS for `77ef10d56640a4bd2e7b15da3dc530557b27477e`. It passed all standalone Node regression tests, benchmark guards, Playwright/Chromium installation, browser smoke and E2E. Added tests assert:
- eight BPS UTP records and source metadata;
- converted money values, physical denominators and output forms;
- cost-component sums and unresolved differences;
- five exact/partial runtime mappings and three unmapped forms;
- no game-price application or research-price copying.

## Next work

1. Continue adding exact source-backed production-cost/yield/input evidence only where table form, holding type, period, unit and denominator match.
2. Use the existing `AgroUnitEconomics` calculator and `AgroCommodityTransformation` engine; do not invent recipes or cost values to fill blanks.
3. For downstream recipes, collect physical input quantities, outputs/byproducts, losses, cycle time, labor, capacity, energy, packaging and logistics from verified source records; unknown values stay null/blocked.
4. Keep research references separate from game anchors and runtime market prices. The permanent es-kelapa benchmark remains immutable.

---
# LATEST UPDATE — FIVE PRIMARY-CROP MATRICES ADDED TO EXISTING RESEARCH/CROSSWALK PIPELINE — 2026-12-10

**Branch:** `feat/production-tier-taxonomy`  
**Current HEAD before this handoff update:** `aff6cf1ff7b6cc2bf24f246f08a6cf0cf5b7d9a2`  
**Latest code/test commit:** `f60725ea668e79fdf5568db15e65547a653775d6`  
**CI:** GitHub Actions run `48551175394` — SUCCESS.

## New data populated

The existing `REAL_ECONOMIC_DATA.kementanProducerPrices2024.records` registry now includes five additional official Pusdatin Kementan 2025 / BPS producer-price tables, all 2020–2024, Rp/kg, producer stage, and 37 province rows:
- Kacang hijau — table 2.3 — 2024 national Rp20,438/kg — 30 direct provincial observations.
- Kacang kedelai — table 2.4 — 2024 national Rp12,280/kg — 19 direct observations.
- Kacang tanah — table 2.5 — 2024 national Rp20,525/kg — 37 direct observations.
- Ketela pohon/ubi kayu — table 2.6 — 2024 national Rp4,826/kg — 37 direct observations.
- Ketela rambat/ubi jalar — table 2.7 — 2024 national Rp6,401/kg — 37 direct observations.

These map only to the five existing runtime IDs `kacang_hijau`, `kedelai`, `kacang_tanah`, `ubi_kayu`, and `ubi_jalar`. No new commodity ID, engine, price behavior, recipe, quantity conversion or runtime price was introduced. The existing crosswalk now exposes these matrices and the existing translator generates provisional regional previews from the legacy game anchors. All remain `runtimePriceApplied:false`, `empiricalValuesCopiedAsGamePrice:false`, and `legacy_game_anchor_requires_independent_review`.

## Current source coverage

The Kementan registry now contains **39 matrices**:
- **34 mapped to existing runtime IDs**, with **1,087 direct numeric 2024 provincial observations**.
- **5 research-only unmapped records**, with **137 direct observations**: cengkeh, pala, kemiri, telur ayam ras and telur ayam buras.
- **1,224 direct numeric 2024 observations** across all 39 matrices.

The existing translator now generates **25 provisional producer-stage previews out of 34 mapped matrices**. Nine remain blocked by product-form, subtype, protected-owner-benchmark or game-anchor/unit gates. Missing cells remain null; no fabricated provincial values or inferred market-price causal shares are added.

## Tests and CI

CI run `48551175394` completed SUCCESS for code/test commit `f60725ea668e79fdf5568db15e65547a653775d6`. Node regression suites, standalone Node tests, benchmark guards, Playwright/Chromium setup, browser smoke and E2E completed successfully. The test suite validates 39 source records × 37 province rows × five annual cells, the new matrix counts and selected source values, the crosswalk's 34 mapped records/1,087 direct observations, and the translation-preview non-runtime flags.

## Source and next work

Official source: [Statistik Harga Komoditas Pertanian 2025, Pusdatin Kementerian Pertanian](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf), tables 2.3–2.7, pages 20–24 (PDF pages 48–52). The publication identifies BPS as the source below the provincial producer-price tables.

Next: continue exact product-form mapping from the same publication (including source-only items that must remain unmapped until a matching runtime ID exists), then continue source evidence for downstream processors, inputs, yields, losses, costs, capacities and logistics through the already-built modules. Keep research, translation and live simulation as three distinct layers. Never modify the permanent es-kelapa reference.

---
# LATEST UPDATE — PEPPER MATRIX MAPPED TO EXISTING RUNTIME ID — 2026-12-10

**Branch:** `feat/production-tier-taxonomy`  
**Latest code/test commit:** `02d65146b04cfabdbbed543e9e065b4b56c06c40`  
**Latest documentation commit:** `0f34753b9f729ddb5e66df68cc4bb67503f6e6df`  
**CI run:** `48550698114` (check final status before treating this commit as validated).

## What changed

The existing research registry `REAL_ECONOMIC_DATA.kementanProducerPrices2024.records` now includes the official Pusdatin Kementan 2025 table 2.34 for **lada/merica**, mapped to the existing runtime commodity ID `lada`. This is data population in existing modules, not a new engine and not a new commodity ID.

- Unit: Rp/kg; producer stage; 2020–2024 annual series.
- National annual references: 2020 Rp70,666; 2021 Rp80,527; 2022 Rp88,548; 2023 Rp88,319; 2024 Rp80,189.
- 37 published province rows; 19 direct numeric 2024 observations; 18 nulls preserved.
- The printed source table numbers both rows 36 and 37 as Papua Pegunungan. The repeated source row is preserved as null; it is not treated as a new province or imputed.
- The existing crosswalk now resolves the data to runtime `lada`; the existing translator creates a regional producer-price preview from the legacy game anchor Rp55,000. This is explicitly provisional: `runtimePriceApplied:false`, `empiricalValuesCopiedAsGamePrice:false`, and the anchor remains `legacy_game_anchor_requires_independent_review`.

The current Kementan register now has **34 research matrices**: **29 mapped to runtime IDs** (927 direct numeric 2024 province observations) and five research-only unmapped matrices (137 observations). The unmapped records remain cengkeh, pala, kemiri, telur ayam ras, and telur ayam buras. No runtime ID was added or renamed.

## Source and verification

Official source: [Statistik Harga Komoditas Pertanian 2025, Pusdatin Kementerian Pertanian](https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf), table 2.34, page 52 (PDF page 79). The table cites BPS. Numeric rows and null cells were transcribed from the source; the table's national annual series and unit are retained separately from province observations.

The test suite now asserts:
- 34 research records, each with 37 province rows × 5 year cells;
- 29 runtime-mapped producer-price matrices and 927 direct 2024 provincial observations;
- lada table ID, unit, national reference, regional count, selected regional values, null retention, source-row anomaly note and non-runtime translation flags.

Do not interpret the observed regional ratio as a causal freight/quality margin. Regional causes still require separate production, demand, grade, cost, logistics and market-structure evidence. No game base price, lower/upper bound, recipe, quantity or runtime market price was changed.

## Next continuation

1. Continue mapping only exact source product forms to existing runtime IDs; keep nonmatching fruit/spice/livestock records research-only.
2. Extract numeric tables from the newer BPS 2025 producer-price publications where the actual table cells are accessible; metadata alone is not numeric evidence.
3. Continue populating upstream-to-downstream data contracts in the existing production, unit-economics, inventory, storage, logistics and market modules. Do not create replacement engines.
4. Preserve the owner es-kelapa constants and separate the research price layer from all game price parameters.

---
# LATEST UPDATE — 28 RUNTIME PRICE MATRICES + 5 UNMAPPED RESEARCH RECORDS — 2026-12-10

This section supersedes earlier Kementan counts below. Canonical source, table coverage, units and translation gates are in `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` section 16.

**Branch:** `feat/production-tier-taxonomy`  
**Current branch HEAD:** `f98dbf55402426311ae78926904bc9a07a4ad3cd`  
**Latest CI-tested code/test commit:** `8dcae1f06355590a77f0a478eba5fb39a6c5a694`

## Current Kementan research dataset

The existing `REAL_ECONOMIC_DATA.kementanProducerPrices2024` contains **33 source records** from the Pusdatin Kementan 2025 publication (tables citing BPS), preserving annual series 2020–2024 and 37 province rows per matrix:
- **28 mapped to existing runtime IDs:** 908 non-null provincial 2024 observations;
- **5 retained as unmapped research records:** 137 observations — cengkeh biji kering, pala, kemiri, telur ayam ras, telur ayam buras;
- total: **1,045 non-null 2024 observations** across 33 source records.

No runtime commodity IDs were created or renamed. Source nulls remain null. Product forms and units are item-specific; e.g. coconut is Rp/butir, Ambon banana is Rp/sisir, liveweight livestock is Rp/kg, and egg products retain their own units.

## Translation status

The existing `economic_price_translation.js` generates **19 relative producer-stage previews** across 28 runtime-mapped matrices. Nine are blocked:
1. Terong panjang — product-form mismatch with generic runtime terong.
2. Kelapa tua — permanent owner es-kelapa benchmark is protected; research-only.
3. Kelapa sawit — TBS/other traded form not verified.
4. Karet getah tebal — not aligned with generic runtime karet.
5. Kopi robusta — not aligned with generic runtime kopi.
6. Generic ayam source — broiler subtype not verified.
7. Bebek — game anchor unit/magnitude not reconciled.
8. Mangga — source table contains extreme 2024 values (e.g. 744, 847, 946) requiring source anomaly review.
9. Pisang Ambon — source product form differs from generic runtime pisang.

Cattle and goat price evidence is Rp/kg liveweight while game anchors are Rp/ternak. The source's standard-weight notes are retained (cattle 250 kg/head; goat 20 kg/head); previews use only unitless province/national ratios, never absolute Rp/kg copied into a per-head game price. Coconut's Rp/butir research matrix never recalibrates the permanent owner es-kelapa data. Every preview remains `runtimePriceApplied:false`; game anchor and market-stage approval are pending.

The crosswalk also exposes the five unmapped records under `unmappedResearchRecords` with `unmapped_runtime_id`; eggs are not mapped to live `ayam_petelur`.

## Regression / CI

GitHub Actions run **48528259289** completed **SUCCESS** for `8dcae1f06355590a77f0a478eba5fb39a6c5a694`. It passed Node market/NPC/accounting regression suites, UTL/UTP benchmark guards, official livestock benchmark guards, all standalone Node tests, Playwright/Chromium installation, browser smoke and E2E. The test suite also checks all 33 matrices have 37 province rows × 5 annual cells, with only non-negative numbers or preserved nulls.

The current HEAD `f98dbf55402426311ae78926904bc9a07a4ad3cd` adds documentation after the tested code commit.

## Next work

1. Continue extracting other runtime-matching producer-price tables, but do not call 60/60 complete.
2. Ingest directly verifiable numeric 2025 BPS producer-price tables; keep product form, grade, unit, stage and period separate.
3. Complete regional cause evidence using existing regional production/population, fuel, toll, fertilizer, feed, quality, seasonality and demand data. Treat observed prices as combined outcomes; do not invent causal shares.
4. Complete upstream-to-downstream inputs, recipes, yield, losses, capacity, costs and byproducts through existing transformation, unit-economics, storage, logistics and market modules only.
5. Reconcile owner canonical 60 vs runtime 60 without unauthorized ID changes or save migrations.

---
# LATEST UPDATE — 26 RUNTIME PRODUCER-PRICE MATRICES + 5 UNMAPPED RESEARCH RECORDS — 2026-12-10

This section supersedes earlier Kementan matrix totals below. Canonical procedure and table coverage are in `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` section 16.

**Branch:** `feat/production-tier-taxonomy`  
**Current branch HEAD:** `1b054294820704fc490ec4c890971fcef7690748`  
**Latest CI-tested substantive code/test commit:** `cd944f2f57ab6d83f582d5ccbfa8937cac650c72`

## Data now populated

The existing `REAL_ECONOMIC_DATA.kementanProducerPrices2024` contains **31 research records** from the Pusdatin Kementerian Pertanian 2025 publication (tables citing BPS), preserving 2020–2024 annual series and 37 source province rows per matrix:
- **26 records mapped to existing runtime IDs**, containing **838 non-null 2024 provincial observations**;
- **5 records kept research-only/unmapped**, containing **137 non-null 2024 provincial observations**: cengkeh biji kering, pala, kemiri, telur ayam ras, telur ayam buras;
- total source evidence: **975 non-null 2024 observations**.

No runtime IDs were added or renamed. Egg records remain unmapped because runtime has live ayam_petelur but no separate egg-product IDs. Cengkeh, pala and kemiri remain unmapped until canonical owner inventory and runtime IDs are reconciled.

## Translation and protected boundaries

The existing `economic_price_translation.js` generates **19 relative producer-stage previews** for the 26 runtime-mapped matrices. Seven remain blocked by explicit evidence/identity gates:
- terong panjang vs generic runtime terong;
- kelapa tua research vs protected permanent owner es-kelapa benchmark;
- kelapa sawit traded form/TBS not verified;
- karet getah tebal vs generic runtime karet;
- kopi robusta vs generic runtime kopi;
- generic ayam source subtype not verified as broiler;
- bebek game-anchor magnitude/unit not reconciled.

The kelapa matrix is retained separately in Rp/butir; it never recalibrates the owner es-kelapa benchmark. Cattle and goat producer series are Rp/kg liveweight while game anchors are Rp/ternak; their preview uses only dimensionless province/national ratios and retains the source's standard-weight note (cattle 250 kg/head; goat 20 kg/head). No absolute source price is copied into game price. Every preview has `runtimePriceApplied:false`; game anchor and market-stage approvals remain pending.

The translator and crosswalk are existing project modules; no new price engine or simulation engine was created. Regional price observations are combined outcomes, not causal decompositions. Existing regional supply evidence and candidate cost drivers (fuel, toll, fertilizer, feed) must be used as explanatory evidence without claiming causal shares unsupported by data.

## Regression and CI

GitHub Actions run **48527641066** completed **SUCCESS** for `cd944f2f57ab6d83f582d5ccbfa8937cac650c72`. It passed:
- Node regression suites (market, NPC economy, inventory/accounting);
- UTL, UTP broiler and cattle benchmark guards;
- official 2024 livestock price benchmark guard;
- all standalone Node regression tests;
- Playwright/Chromium installation, browser smoke and end-to-end tests.

The current HEAD `1b054294820704fc490ec4c890971fcef7690748` subsequently removes duplicate metadata keys only; the successful CI run validates the substantive 31-record data and crosswalk tests immediately before that cleanup.

## Next work

1. Continue extracting source tables for remaining runtime-matching commodities; do not claim 60/60 complete.
2. Add 2025 numeric BPS producer-price tables when directly verifiable; keep period/product-form/stage distinct.
3. Continue translating regional price evidence into separate initial game anchors and min/max bounds; do not alter runtime prices until unit, market-stage and anchor approval.
4. Complete regional causal-driver evidence (production/supply, consumption/demand, quality, seasonality, input cost, logistics, market structure, policy) using available data. Mark unknown causal shares as unresolved.
5. Continue upstream-to-downstream recipe/input/yield/loss/capacity/cost completion through existing transformation, unit-economics, storage, logistics and market modules. No new engines.
6. Keep owner canonical 60 vs runtime 60 reconciliation explicit; no ID renames or save migrations without authorization.

---
# LATEST UPDATE — 15 FULL PROVINCIAL PRODUCER-PRICE MATRICES — 2026-12-10

This update supersedes older Kementan-matrix counts further down the handoff. Read `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` section 16 for exact table provenance and coverage.

**Branch:** `feat/production-tier-taxonomy`  
**Current branch HEAD after documentation:** `09fafa8412ca24ed38226dd9dde868ca9e6f24e3`  
**Latest tested code commit:** `9ae9834e6324ec7d2c29e43dfbb35367ab20e49e`

## Latest data population

The existing `kementanProducerPrices2024` research data now contains full provincial producer-price matrices for **15 runtime commodities**, with **511 non-null province observations for 2024** and annual provincial/national history retained for 2020–2024:
- jagung, bawang merah, bawang putih, bayam;
- cabai merah, cabai rawit;
- kacang panjang, kangkung, kentang, mentimun;
- kubis, terong panjang, tomat sayur, wortel, jeruk.

Coverage: 37 provinces excluding DKI Jakarta. Every published null remains null; no imputation. Unit: Rp/kg; market stage: producer. Kementan/Pusdatin publication cites BPS as the table source. Source: `https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf`.

The existing `economic_price_translation.js` now creates separate producer-stage regional previews for 14 matrices using the existing game anchor × province/national observed-price ratio and the observed provincial min/max ratio for game bounds. Previews remain `runtimePriceApplied:false`; base-price stage/anchor approval is pending. Terong panjang table 2.19 is stored but its preview is blocked because the source's long-eggplant product form does not match the runtime's generic terong identity.

The 2025 Bapanas regional consumer/producer series remain separate. For commodities with both consumer and producer observations, the crosswalk preserves separate market stages; do not collapse them.

Recent commits:
- `7abcdd163fb09e217a582aae67c8adb89c2f3b7a`: add five more Kementan matrices (kubis, terong panjang, tomat, wortel, jeruk).
- `0fff0b294efc720f0e4caceba3328b7e8e7d8134`: map the five matrices and block long-eggplant translation on form mismatch.
- `2d8242b498e005f7b4aabb3a487429249341a321`: honor the product-form translation gate.
- `9ae9834e6324ec7d2c29e43dfbb35367ab20e49e`: regression tests for 15 matrices, 511 observations and form gate.
- `09fafa8412ca24ed38226dd9dde868ca9e6f24e3`: update canonical protocol table and counts.

**CI:** GitHub Actions run **48524712372** completed **SUCCESS** for code commit `9ae9834e6324ec7d2c29e43dfbb35367ab20e49e`. Node suites, all standalone tests, benchmark guards, browser smoke and Playwright E2E passed.

Next: extract more runtime-matching commodity tables from the same Kementan publication (tables 2.23–2.45), then extract numeric 2025 BPS producer-price tables. Do not call regional producer-price coverage complete: 15/60 matrices are ingested; the remaining runtime commodities still require verified data. Continue with existing engines only.

---

# LATEST HANDOFF — CROSSWALK DATA POPULATION + REGIONAL DRIVER EVIDENCE — 2026-12-10

**Startup:** A new chat must read `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` before touching code or data, then this handoff and `docs/CORE_DESIGN_REGISTER_POST_DATA.md`. Confirm the current branch and SHA before every write.

Binding owner directives:
- Do not create a new or parallel engine. Populate and connect only existing modules.
- `js/commodity_evidence_crosswalk.js` is an existing active evidence/data module that must be filled, not merely commented on.
- Library documents are game design and feature specifications for implementation after economic game data is mature. GitHub research files preserve empirical evidence. Library illustrative figures are not automatically empirical data.
- Research prices must be translated into separate game parameters, never copied directly into live game prices.
- Initial translated floors/ceilings and regional factors are distinct from later dynamic market changes (inflation, disasters, government rules/stocks, tax/subsidy, shares/finance, etc.).
- Es-kelapa is a protected owner-supplied real-business reference. Never reprice or modify it from national research.
- Unsupported data remains **butuh riset lanjutan**. No fabricated price, unit, recipe, conversion, yield or causal attribution.
- Never modify `main`; no unapproved branch/merge/cherry-pick/reset/force-push. Ignore `peta.html`; do not modify `js/map_engine.js`.

## Current branch checkpoint

Branch: `feat/production-tier-taxonomy`  
HEAD: `3c6f8b626475726f2d6bb68a0c7b0856347821f3`

Latest code/data commits in this segment:
- `2cc4e96d201cd9ccbb96a1b7957954576a4379b1`: added BPS 2024 crop producer-price annual national/high/low observations for eight mapped commodities.
- `448260de7f8010da21f68b2c6a48b6df64a0c351`: corrected BPS livestock/fishery province coverage to livestock 37 (excluding DKI) and fisheries 38.
- `1a53698877df55c474534eac35a1063b720ddb3f`: tested BPS crop/livestock/fishery price evidence and coverage.
- `005d9fc87d1b589e6f37088bfa97c981d106a77d`: recorded the latest BPS 2025 producer-price publication metadata; numeric tables are not yet ingested.
- `9433b436f64635f75e3f8a8c9dfa2f20cfd3f341`: attached existing regional fuel, toll, fertilizer and feed evidence to crosswalk rows.
- `c3976430d562bb1f49e9bd63593116f9ec9bfa36`: tests existing regional cost-driver evidence.
- `5bf2ce19cdea15e61d7c9c239f25a3d1f83ca1bf`: exposes the permanent owner es-kelapa benchmark as protected crosswalk data.
- `fc572a8c8dc82b0c372be0b1e5b7ad3d8b906cc9`: tests protected owner coconut benchmark values.
- `7342d7bf990bbcd89ba7879f75975d1bdccaa823`: labels red-chili producer benchmark note as unstructured pending source record.
- `3c6f8b626475726f2d6bb68a0c7b0856347821f3`: tests producer/consumer stage separation and unstructured red-chili producer note.
- Protocol and handoff docs are updated after code validation; read the canonical protocol for full source links and value definitions.

## Crosswalk data now populated

The existing `commodity_evidence_crosswalk.js` now exposes:
1. Explicit research profiles for all 60 runtime commodity IDs and source-key integrity checks.
2. Typed evidence categories and separate price-evidence status; output/cost/demand/population evidence is not automatically price evidence.
3. Existing `AgroMarketReferences` market-stage observations for each commodity, with owner-verified, official, historical, derived, game-parameter and missing statuses separated.
4. 2025 Bapanas regional price factors for six commodities: jagung (producer JPK) and kedelai, bawang merah, bawang putih, cabai merah, cabai rawit (consumer).
5. A translated game-price preview for those six series through the existing `economic_price_translation.js`. It uses existing game `basePrice` as a legacy preview anchor, regional/national research ratio, and observed provincial min/max ratio for game band. It is pending anchor approval and `runtimePriceApplied:false`.
6. Derived nearest-region fallbacks kept separate from exact observations. Corn has five fallback cells and soybean one; DKI corn references West Java with 0% markup applied and 30% cap recorded. No retail markup is applied to the producer-stage quote.
7. BPS 2024 historical producer-price extremes for 12 runtime commodities (24 high/low observations): cassava, maize, shallot, tomato, papaya, tangerine, rubber, oil palm, cattle, broiler, tilapia and gourami. These are only published extremes, not full provincial matrices. Per-head standard weights are preserved; fish rows with no national reference have no calculated regional factor. All remain translation-blocked pending product-form/grade/unit/anchor comparability.
8. Regional annual production/standing-population evidence for paddy, maize, horticulture, plantation crops, livestock, poultry and mapped aquaculture species. Annual production is not daily market stock or NPC orders.
9. Existing regional cost-driver evidence: fuel price groups, partial official toll segments, eligible-only fertilizer HET and feed price references. These are candidate cost drivers, not a causal price decomposition.
10. A protected `ownerBenchmark` object for es-kelapa, separate from research and translated prices.

## Permanent owner es-kelapa benchmark

The crosswalk exposes and tests the current `data.js` constants:
- whole coconut retail Rp13,000;
- farmer purchase reference Rp3,500;
- harvest labor Rp500/coconut;
- es kelapa Rp5,000/glass; four glasses/coconut;
- ice Rp20,000/40 portions;
- syrup approx. 1 L Rp20,000/50 portions;
- cups Rp15,000/50 pcs;
- refrigerator Rp2,000,000/capacity 200;
- no coconut milk in owner reference; owner real stall does not sell through tengkulak;
- coconut inventory, harvest labor, ice, syrup, cups and water remain separate cost components.

The separate owner example says 200 coconuts × Rp3,500 = Rp700,000 inventory and Rp50,000 harvest labor. This does not reconcile with Rp500 × 200 = Rp100,000. Preserve both without adjustment; the quantity/scope of the Rp50,000 example needs owner clarification before it is used as a calculated total.

## Latest CI

GitHub Actions run **48522659139** for test commit `3c6f8b626475726f2d6bb68a0c7b0856347821f3` completed **SUCCESS**.
- Node regression suites for market, NPC economy and inventory accounting passed.
- UTL oil-palm, UTP broiler, UTP cattle and official 2024 livestock benchmark guards passed.
- All standalone Node tests passed, including crosswalk source integrity, BPS 2024 price evidence, regional translation/fallbacks, provincial supply, fuel/toll/fertilizer/feed evidence, market-stage separation and owner es-kelapa protection.
- Playwright/Chromium browser smoke and E2E passed: onboarding/save-load, gameplay harvest/sale/day transition, finance/payroll, legacy save migration and corrupt-save recovery.

## Latest official sources and remaining gaps

- BPS 2024 crop producer-price publication (37 provinces excluding DKI): `https://www.bps.go.id/id/publication/2025/04/22/67c2e8e76bac46931c0a0f80/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2024.html`.
- BPS 2024 livestock/fishery producer-price publication: `https://www.bps.go.id/id/publication/2025/04/22/a193ac1aa4e9cb09fbd82001/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2024.html`.
- Newer BPS 2025 producer-price publications were released 24 April 2026 (crop 06200.26010; livestock/fishery 06200.26009). Their metadata is recorded, but numeric 2025 tables are **not yet ingested**. Extract those next before treating 2024 as latest.
- Only six commodities have the current full regional Bapanas 2025 price series. The other regional prices need source-backed extraction.
- The 12 BPS 2024 historical price records are high/low only, not complete province matrices. Several product forms/grades and anchors remain blocked.
- Regional supply data is not reconciled to provincial household/non-household demand, feed/seed/processing needs, stocks, imports, losses or daily marketable availability.
- Fuel/toll/fertilizer/feed references are not yet allocated into commodity-specific per-route cost factors. Missing toll routes are not zero.
- Causal decomposition of regional price gaps remains incomplete.
- Translated bands are preview-only; existing market-engine bands are unchanged.
- Commodity recipes, physical input quantities, yields, losses, byproducts, labor, capacity, HPP, storage and full downstream costs remain incomplete for most items.
- Owner canonical Library 60 and runtime 60 still differ. No ID replacement or save migration is authorized.

Next executable task: extract and validate the 2025 BPS annual provincial price tables for every matching runtime commodity, then connect the resulting comparable evidence to existing translation inputs. Continue upstream-to-downstream data completion through existing engines only; do not start gameplay/UI design before the economic data maturity gate passes.

---

# LATEST HANDOFF — MARKET-STAGE + REGIONAL SUPPLY DATA POPULATED — 2026-12-10

**New-chat startup rule:** read `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` first, then this handoff, `docs/CORE_DESIGN_REGISTER_POST_DATA.md`, and relevant Library/GitHub files. Do not start editing from the old chronology without checking the current branch.

Owner instructions:
- Use only existing engines. Do not create new/parallel engines.
- Fill `commodity_evidence_crosswalk.js`; it is an existing active data module, not merely a report.
- Library = game design specification for implementation after economic data maturity. GitHub research = empirical evidence. Library examples are not empirical observations.
- Research prices must be translated into separate game data. Never copy raw research prices into live game prices.
- Regional price differences must be grounded in comparable regional observations. Regional price ratios are combined outcomes, not causal proof; separately evidence production, demand, quality, freight, fuel, toll, storage, market stage and policy.
- Translated initial bands are separate from later live simulation movement (inflation, disaster, policy, stocks, taxes, shares/finance, etc.).
- Permanent es-kelapa owner benchmark must not be changed. See protocol section 5.
- No invented values; use **butuh riset lanjutan** for unsupported data.
- Never modify `main`, do not create branch/merge/cherry-pick/reset/force-push without permission. Ignore `peta.html`; do not modify `js/map_engine.js`.

## Latest code/data implementation

The current crosswalk now consumes the existing market-stage reference bridge and regional production evidence. It does not add a replacement engine.

Recent commits:
- `c87a7400ee83440c87d829e946ef796bb3b5d74c`: populate crosswalk rows from existing `AgroMarketReferences` stage observations.
- `f9b2ee42545de5f98c61076bb452d4f97593c33f`: reorder existing script load so `market_chain.js`, `market_prices.js` and `market_reference.js` load before the crosswalk.
- `d06176a10e9f1769cf525bf4961c6763750dc197`: expose regional annual production and standing-population evidence from existing research datasets.
- `e305afac2f6edd667da5c4dca4370356c805ca07`: tests provincial supply/population coverage and physical-unit/product-form gates.
- `7d15054582ac25238bf91bd917552bec41bbd586`: tests load the real runtime order and lock owner es-kelapa constants from `data.js`.
- `493116f8a396bdb771eadbf6488c06ad4135ddab`: protocol documents market-stage bridge, regional supply evidence and owner arithmetic caveat.
- `4706832303a920968a81e07ed03ceb42a7c12ab3`: design register records the new evidence integration.

Earlier commits in this segment:
- `8846f8a59c8ca9f17937473e44032ca1fefc36e2`: explicit 60/60 research mapping and typed evidence.
- `af439f55c7cb8c9c9185c0b88bda4cdff171bf7b`: initial crosswalk tests.
- `f9653e6f7872fcf0b6cf35016bd792faf3f3efe0`: canonical owner protocol created.
- `1750e7f39f7fad100eb78d6781727487d9d1ab95` and `448cd70ac23c8ccde28a6c5dd066cdff475b6b94`: reuse existing translator and load it before crosswalk.
- `774a012716101644c150f1483f8bd586f050e982` / `83df7d8d348b8f1e205c06a186702f9fa0c6af5b`: derived nearest-region fallback support and tests.
- `064b425112e4b3735df79f4b7f39f4f5f2b78240` / `75627584264267ee47dd5b37b4c5e0ca4991e9a8`: livestock product-form separation and tests.

## What the crosswalk now exposes

- All 60 runtime IDs have explicit research profiles and source-key integrity checks.
- Price evidence is separate from production, demand, input cost, population and farm-cost evidence.
- Existing `AgroMarketReferences` observations are attached per commodity with distinct owner-verified, official, historical, derived, game-parameter and missing statuses.
- Six Bapanas 2025 regional price series are preserved with their correct stage: jagung = JPK producer; kedelai, bawang merah, bawang putih, cabai merah and cabai rawit = consumer.
- Translated game regional price previews use the existing `economic_price_translation.js`: game anchor × regional/national research ratio. The game band uses the observed provincial min/max ratio. Preview is pending anchor approval and `runtimePriceApplied:false`.
- Nearest-region fallbacks remain derived and separate. Corn has five documented fallback cells; soybean has one. DKI corn uses West Java with 0% markup applied and a 30% cap recorded; no retail uplift is applied to a producer-stage quote.
- Provincial supply evidence is exposed for paddy, maize, horticulture, plantation crops, livestock, poultry and mapped aquaculture species. Annual output/standing population is not converted into daily stock or NPC orders.
- Permanent owner coconut reference is attached from the existing market-stage bridge and protected. Regression tests verify the real owner values in `data.js`.

## Owner es-kelapa benchmark protection

Existing constants verified by tests:
- whole coconut retail Rp13,000;
- farmer purchase reference Rp3,500;
- harvest labor Rp500/coconut;
- es kelapa Rp5,000/glass; four glasses per coconut;
- ice Rp20,000/40 portions;
- syrup approx. 1 L Rp20,000/50 portions;
- cups Rp15,000/50 pcs;
- refrigerator Rp2,000,000/capacity 200.

The owner example 200 coconuts × Rp3,500 = Rp700,000 inventory is arithmetically consistent. Its separate Rp50,000 labor example does not reconcile with Rp500 × 200 = Rp100,000. Preserve both statements; do not silently modify the source data. The example's labor quantity/scope requires owner clarification before treating it as a calculated total. No coconut milk recipe is authorized by this benchmark. The game's tengkulak path is separate and is not evidence that the owner's real stall sells through tengkulak.

## CI validation

GitHub Actions run **48520856880** for test commit `7d15054582ac25238bf91bd917552bec41bbd586` completed **SUCCESS**. Job `node-regression` passed:
- market, NPC economy and inventory-accounting Node suites;
- UTL oil-palm, UTP broiler, UTP cattle and official livestock-price guards;
- all standalone Node regression tests, including crosswalk, regional translation, fallback, regional supply, market-stage integration and owner es-kelapa protection;
- Playwright/Chromium browser smoke and E2E.

Latest documentation commits `493116f8a396bdb771eadbf6488c06ad4135ddab` and `4706832303a920968a81e07ed03ceb42a7c12ab3` are docs-only after the tested runtime commit.

## Still incomplete — do not claim economic data maturity

1. Regional price series are currently populated for six commodities only. Other commodities require verified source observations and separate translation.
2. Regional production data is not yet reconciled with regional household/non-household demand, feed/seed/processing requirements, imports, stocks and losses. Do not infer local surplus or shortage from production alone.
3. Freight, fuel, toll, cold-chain, storage, market access and intermediary margins are not yet causally decomposed into per-region price factors.
4. Translated bands are previews; legacy game anchors still need approval before runtime price-band application.
5. Commodity recipes, physical input quantities, yields, losses, byproducts, labor, capacity, HPP and full downstream costs remain incomplete for most of the 60 items.
6. Owner's canonical Library 60 and runtime 60 are not identical. Preserve IDs and save compatibility; no unapproved renames or migrations.
7. Library gameplay/feature design remains deferred until economic data maturity.

Next: expand comparable regional producer/wholesale/consumer price series using official BPS/Bapanas/Kementan sources, then correlate those prices with provincial supply, demand and logistics evidence. Continue filling existing engines only.

---

# LATEST HANDOFF — REGIONAL RESEARCH-TO-GAME PREVIEW AND CI VERIFIED — 2026-12-10

Read `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` before any data/engine changes. Owner instructions remain binding: fill existing engines only, no replacement engines; Library is game-design authority for after data maturity; preserve the permanent es-kelapa real-business benchmark; never copy research quotes directly into live game prices.

## Latest implementation since the prior handoff entry

- `1750e7f39f7fad100eb78d6781727487d9d1ab95`: crosswalk now creates translated regional game-price previews by calling the existing `AgroEconomicPriceTranslation` API. No duplicate translator was introduced.
- `448cd70ac23c8ccde28a6c5dd066cdff475b6b94`: loaded existing `economic_price_translation.js` before `commodity_evidence_crosswalk.js` in `index.html`.
- `8b2a5880fc416d5941fdf07da8e4c31fdb5c5a76`: added tests for research-derived game floor/ceiling, province game-price previews, and non-application to runtime prices.
- `774a012716101644c150f1483f8bd586f050e982`: included documented nearest-region fallback records as a separate derived dataset; they are not mislabelled as direct provincial observations.
- `83df7d8d348b8f1e205c06a186702f9fa0c6af5b`: tested derived regional coverage and Jakarta fallback cap handling.
- `064b425112e4b3735df79f4b7f39f4f5f2b78240`: refined crosswalk evidence status so a production/cost series does not count as a price observation; kept livestock liveweight, meat and egg product forms/stages separate; corrected goat evidence to cost/output only, not a market price.
- `75627584264267ee47dd5b37b4c5e0ca4991e9a8`: added regression tests for livestock price-form separation.
- `e261d2771591f36787cfca36b21bd919449ed33b`: documented regional translation preview and fallback rules in the canonical protocol.

## Regional translation logic now present

For the six official Bapanas 2025 provincial table columns — jagung, kedelai, bawang merah, bawang putih, cabai merah and cabai rawit — the crosswalk preserves exact source cells and national reference values. Jagung remains a JPK producer-stage series; the other five remain consumer-stage series.

The existing translator generates a **preview only**:
- provincial factor = comparable provincial observation / national observation;
- game provincial initial price = existing game `basePrice` × provincial factor;
- translated game floor/ceiling = existing game anchor × minimum/maximum observed provincial factor;
- no raw research price is copied as a game price;
- the existing `basePrice` remains a legacy anchor pending approval; the preview does not apply to live market runtime.

Current official table coverage plus explicitly derived fallback cells:
- Jagung: 33 direct provincial cells plus 5 documented nearest-region fallback cells = 38 province references.
- Kedelai: 37 direct cells plus 1 documented nearest-region fallback cell = 38 province references.
- Other four mapped commodities retain direct source observations; no fallback is invented.
- DKI Jakarta jagung fallback uses West Java, 0% markup applied and 30% cap recorded. Since the source series is producer-stage JPK, no retail markup is applied.
- Derived fallback prices remain in `derivedRegionalPrices`, with reference province, source status and markup metadata. They are not included in the exact observation set.
- Regional factors show combined observed differences only. Causal drivers remain unquantified until local production/supply-demand, route/freight, fuel/toll, storage, quality and market-structure data are reconciled.

## Validation

GitHub Actions run **48519366744** for test commit `75627584264267ee47dd5b37b4c5e0ca4991e9a8` completed **SUCCESS**. Job `node-regression` passed:
- market, NPC economy and inventory-accounting Node test-runner suites;
- UTL oil-palm, UTP broiler, UTP cattle and official livestock price benchmark guards;
- all standalone Node regression tests;
- Playwright/Chromium browser smoke and E2E.

The latest documentation-only commit is `e261d2771591f36787cfca36b21bd919449ed33b`; it does not change the tested runtime code. Re-fetch branch HEAD before the next write.

## Still incomplete — do not claim data maturity

- Only six of 60 runtime commodities have the current 2025 provincial price-table regional factor set.
- No causal decomposition yet proves how much of each regional gap is due to production, demand, logistics, quality, storage or market margin.
- The translated regional bands are previews pending game-anchor approval; they are not yet applied to `market_engine.js`.
- Other 54 commodity prices and their lower/upper game bounds need source-backed translation or explicit **butuh riset lanjutan** status.
- Commodity-specific input quantities, yields, losses, recipes, byproducts, labor, capacity, HPP, storage and route costs still need completion using existing engines.
- Owner's canonical Library 60 and runtime 60 remain different; no ID replacement or save migration is authorized.

Next: expand verified price and regional-driver evidence by commodity group, then fill the existing translation and upstream/downstream data contracts. Do not start gameplay/UI design backlog until the data maturity gate passes.

---

# OWNER HANDOFF — DATA-FIRST ECONOMIC TRANSLATION, NO NEW ENGINE — 2026-12-10

## Binding instructions for the next chat/agent

Read `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` first, then this handoff, `docs/CORE_DESIGN_REGISTER_POST_DATA.md`, and the relevant commodity/research files before editing anything.

The owner clarified:
- Existing economic engines are already built. **Do not create a new engine or parallel system.** Fill data and integrate it into existing contracts.
- `js/commodity_evidence_crosswalk.js` is an existing data/evidence engine that must be populated and tested. Do not treat it as merely a commentary or audit report.
- Work now is upstream-to-downstream economic data completion and research-to-game translation. Gameplay/Library design backlog is deferred until economic game data is mature.
- Library DOCX/images/diagrams are game design authority and describe intended game chains and features. They are not automatically empirical research; illustrative values must not overwrite verified GitHub research.
- Research is a separate evidence layer. Translate it into game-specific starting prices, regional factors and game lower/upper bounds. Never copy raw research quotes directly into game prices.
- Regional price differences must be based on comparable regional observations. Explain drivers using separately evidenced local production/supply, seasonality, demand, grade/form, distance, freight, fuel, toll, storage/cold chain, market stage, intermediary margins and policy. An observed ratio is a combined difference, not causal proof.
- Initial translated bands are separate from live simulation movement. Only after baseline data is stable should the existing engines apply inflation, disasters, disease, government rules/interventions, taxes/subsidies, stocks, imports/exports, shares/finance and other dynamic events.
- Es-kelapa is the permanent owner-supplied real-business benchmark. Do not modify or reprice it from national coconut research. Preserve direct whole-coconut retail Rp13,000; no tengkulak in the real-stall benchmark; no coconut milk; 1 L syrup ≈50 portions; harvest labor Rp500/coconut; example 200 coconuts × Rp3,500 = Rp700,000 inventory; Rp50,000 harvest labor separately; coconut HPP separate from ice, sugar/syrup, cup, water and other retail inputs.
- No invented values to fill gaps. Mark unsupported fields **butuh riset lanjutan**.
- Do not modify `main`, create branches, merge/cherry-pick/reset/force-push without permission. `peta.html` is sandbox; do not modify it or `js/map_engine.js`.

## Work completed in this handoff update

Branch: `feat/production-tier-taxonomy`

Commits:
- `8846f8a59c8ca9f17937473e44032ca1fefc36e2` — populated `js/commodity_evidence_crosswalk.js` with explicit research mappings for all 60 current runtime IDs, typed evidence categories, price-evidence status, source-key integrity, and regional price observations from the six commodity columns in Bapanas 2025 regional table.
- `af439f55c7cb8c9c9185c0b88bda4cdff171bf7b` — added crosswalk regression tests for full mapping, source-key integrity, observed regional factors, market stage and owner coconut protection.
- `f9653e6f7872fcf0b6cf35016bd792faf3f3efe0` — created canonical `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`.
- `31f36b3bfc8c712ae35d55488605ad76152a42df` — recorded owner clarification in `docs/CORE_DESIGN_REGISTER_POST_DATA.md`.

Current implementation details:
- The crosswalk now maps 60/60 current runtime commodity IDs to explicit research profiles. Some profiles intentionally have no source keys because the current research registry does not contain relevant observations; this is a visible research gap, not a fabricated record.
- Evidence types separate price observations from annual output, population, demand/balance, input-cost and farm-cost evidence.
- Price evidence status is separate from generic empirical evidence status. A production-output series does not make a commodity price-ready.
- Regional price factors are exposed for the six commodity columns in `regionalConsumerPrices2025`: jagung, kedelai, bawang merah, bawang putih, cabai merah and cabai rawit. The table's stage distinction is preserved: jagung is a JPK producer-stage quote; the other five are consumer-stage references.
- The regional factor is province quote divided by the same series' national reference, preserving unit, period and market stage. It is explicitly labelled a combined observed regional difference, not a causal attribution.
- The remaining 54 runtime commodities do not inherit those six regional factors.
- Existing translation readiness remains false pending comparable price evidence, valid unit/product-form contract and approved game anchor. Do not claim translated game floors/ceilings have been completed by this crosswalk-only update.
- The permanent kelapa anchor remains Rp3,500 and the crosswalk deliberately does not apply the six-column regional price table to kelapa.

Validation still required:
- Check GitHub Actions for the test commit `af439f55c7cb8c9c9185c0b88bda4cdff171bf7b` and the latest branch HEAD after docs commits. Do not assume success.
- If tests fail, inspect the first failing assertion and fix only the actual defect; do not weaken source integrity or coconut protections.
- Re-fetch branch HEAD and each target blob SHA before every write.

Next executable tasks:
1. Validate the new crosswalk and its tests via current CI.
2. Complete price series mapping from existing `REAL_ECONOMIC_DATA` for all supported commodities, keeping source unit/form/stage/period/region distinct.
3. Expand regional translation only where comparable provincial price data exists; keep fallback-derived cells explicitly labelled.
4. Fill the translation inputs for commodities with verified prices and approved game anchors using the existing `economic_price_translation.js`; preserve separate game floor/ceiling and provenance. Do not infer missing anchors.
5. Populate existing upstream/downstream recipe and unit-economics contracts from verified data and Library design, preserving the Library's role as future game specification.
6. Integrate storage, logistics, market stage, demand, accounting and inventory using existing engines; do not create replacements.
7. Add tests for each data chain and update this handoff with exact results.

---

# Paddy post-harvest conversion model added as historical province-scoped estimator — 2026-12-10

- Added 2018 BPS SKGB provincial conversion rates for 34 provinces: GKP→GKG and GKG→rice. This is an official historical baseline, not a claim that the rates are current in 2026.
- Added explicit NBM allocation splits sourced from BPS/Bapanas Petunjuk Teknis Tata Cara Penyusunan Proyeksi Neraca Pangan 2025, Tabel 3.1: GKG allocation = 93.18% to processing, 4.92% loss/spillage, 0.44% feed, 0.56% industry, 0.90% seed. This uses the updated NBM 2018–2020 allocation; the earlier 92.70%/5.40% split from NBM 2016–2018 is superseded. milled rice allocation = 96.67% food, 2.50% loss/spillage, 0.17% feed, 0.66% industry. Each stage sums to 100%.
- Added getPaddyProcessingConversion(provinceId), calculatePaddyProcessing(inputKgGkp, provinceId), and auditPaddyProcessingCoverage() to the runtime AgroCommodityUnits API. The estimator retains distinct GKP, GKG, GKG-for-processing, milled rice, and rice-for-food stages and reports allocation losses/non-food streams separately.
- Four post-2018 Papua expansion provinces have no direct 2018 conversion observation: Papua Barat Daya, Papua Selatan, Papua Tengah and Papua Pegunungan. They are explicitly blocked; no parent-province rates are copied.
- The estimator does not authorize physical inventory or NPC order conversion. GKP moisture/quality-specific price and transaction unit, updated SKGB 2025–2026 conversion factors, and exact milling byproduct masses (bran, husk, broken rice) remain unresolved. Do not book these as sellable byproducts or HPP credits without source evidence.
- Added tests/paddy-processing-conversion.test.js covering the 34-province historical coverage, all four blocked provinces, balanced allocation arithmetic, South Sulawesi example, invalid input and physical conversion gate.
- Sources: BPS Sumatera Utara, Ringkasan Eksekutif Luas Panen dan Produksi Padi 2023 (Angka Tetap), Tabel 12, SKGB 2018; BPS Kabupaten Takalar, Luas Panen dan Produksi Beras Kabupaten Takalar 2022, Gambar 10, citing SKGB 2018 and NBM 2016–2018; BPS announcements of SKGB2025 and SKGB2026 confirm new survey coverage (2025 dry-season and planned wet-season survey, followed by 2026 fieldwork) but are not themselves published updated conversion tables. URLs: https://sumut.bps.go.id ; https://web-api.bps.go.id/download.php?f=h8z1tKxm7bUcC3NWVbc40nJEOFY2MVQrQ3BTc25pVEl1aE54QTRaS2pkM2MwdTI2U25rRjVDa2xYN0FVRW5rT2kxSU9wYktKV25ETlNEc3JGMUlBYUk3RnB1ZDNsWndzQVdlZXcxbVhvamo0U0t4bzdlQ2hqYjduOEN0YWl5YTFOMnJROHBHZVRJT1pvZUFiL2xnQUIwdXJNdHQ0cmEydmZtQjFDVUNaZ1RuUmwwT1NCV2R2OHptei9tQnk4QmtGTnljMkRjd3JzMGtQOEZ1eEErRXJUUTY4QjR4cDZwY25Kek1UMjB4TzJ3eVM2YkRETUtKNEFLSDdFWWdpMEVGYWlRbGNJdEpEYWJXenQvdzU3ZnRhZk02UVNtUVRhL3grZ3JHZ0ZDOTBHa3hZa1l1Vndid0JmVjBWN0FJTzNpajVZc3RFSTBlVC8zL1RiY0py ; https://sangihekab.bps.go.id/id/news/2025/10/09/193/2025-grain-to-rice-conversion-survey--skgb2025-.html ; https://madiunkota.bps.go.id/id/news/2026/07/10/60/survei-konversi-gabah-ke-beras-2026.html ; https://data.badanpangan.go.id/nfs_storage/public/publication/documents/1776218737.pdf#page=30 .
- Added tests/paddy-processing-conversion.test.js. CI status must be checked on the resulting commit; no test result is assumed from earlier runs.
- main, peta.html, and js/map_engine.js remain untouched.

---
# Paddy UTP benchmark integrated with quality and conversion gates — 2026-12-10

- Added BPS SEP 2024 Table 2.1 (p.15) paddy UTP self-harvested benchmark to runtime agronomy and commodity economics records.
- Official source values: production value Rp26,369.86 thousand/ha; production cost Rp15,287.59 thousand/ha; reported income Rp11,082.11 thousand/ha; producer price Rp5.76 thousand/kg; production cost Rp3.59 thousand/kg; productivity 46.35 ku/ha.
- Arithmetic normalization to the existing 4 m² model plot: yield 1.854 kg; cost Rp6,115.036; production value Rp10,547.944; reported income Rp4,432.844. Source-denominator values are retained alongside the normalized values. The separate producer price and yield observations are not forced to reconcile exactly with production value because the survey reports them as distinct measures.
- The paddy agronomy yield parameter is updated from 2.2 to 1.854 kg/4 m². This is a source-backed UTP national average, not a region/variety-specific yield promise. Crop cycle, moisture/quality and production conditions still need calibration.
- Product quality remains unresolved: the source row does not settle whether the transaction form is GKP or GKG. The existing padi market-unit gate remains unchanged; no GKP/GKG equivalence, milling recovery, rice conversion, NPC physical order conversion, or processing recipe is enabled.
- Added a padi entry to AGRONOMY_PRODUCTION_UNIT_REGISTRY and a source-evidence record in COMMODITY_ECONOMICS. Added regression coverage for source denominator, values, normalization arithmetic and blocked physical conversion.
- Source: BPS, Hasil Survei Ekonomi Pertanian (SEP) 2024, official publication https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian-sep-2024-nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html ; table extract https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9#page=29 .
- Added tests/paddy-bps-benchmark.test.js and extended the agronomy evidence registry test. CI must be checked on the resulting test commit.
- main, peta.html, and js/map_engine.js remain untouched.

---
# Paddy UTP benchmark integrated with quality and conversion gates — 2026-12-10

- Added BPS SEP 2024 Table 2.1 (p.15) paddy UTP self-harvested benchmark to runtime agronomy and commodity economics records.
- Official source values: production value Rp26,369.86 thousand/ha; production cost Rp15,287.59 thousand/ha; reported income Rp11,082.11 thousand/ha; producer price Rp5.76 thousand/kg; production cost Rp3.59 thousand/kg; productivity 46.35 ku/ha.
- Arithmetic normalization to the existing 4 m² model plot: yield 1.854 kg; cost Rp6,115.036; production value Rp10,547.944; reported income Rp4,432.844. Source-denominator values are retained alongside the normalized values. The separate producer price and yield observations are not forced to reconcile exactly with production value because the survey reports them as distinct measures.
- The paddy agronomy yield parameter is updated from 2.2 to 1.854 kg/4 m². This is a source-backed UTP national average, not a region/variety-specific yield promise. Crop cycle, moisture/quality and production conditions still need calibration.
- Product quality remains unresolved: the source row does not settle whether the transaction form is GKP or GKG. The existing padi market-unit gate remains unchanged; no GKP/GKG equivalence, milling recovery, rice conversion, NPC physical order conversion, or processing recipe is enabled.
- Added a padi entry to AGRONOMY_PRODUCTION_UNIT_REGISTRY and a source-evidence record in COMMODITY_ECONOMICS. Added regression coverage for source denominator, values, normalization arithmetic and blocked physical conversion.
- Source: BPS, Hasil Survei Ekonomi Pertanian (SEP) 2024, official publication https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian-sep-2024-nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html ; table extract https://web-api.bps.go.id/download.php?f=c8PKr3LM32mtv1hwb+JMyW1SOTRVdy9JeXpENmNBK2ozMEkzaVFyZUtHeWpRb3RQUmNPMnA3TDBoT3lWV0MySFNoRTNISlFrdmd4SEhNd2oxWXY4UU9jZEcydXBFeUV6djY2NEEyay9XSXdiQ0NZWVlOcmpESkxBV2tJUjB0T0VOd0NFOG1UZUhBSEJVekdibzZ2M2xzcTdsZ0VscERjRnZHWUtoV3JyKzZlblZXRHgrQzh6ci9BcjMzNWRYblhaeG90aGs3NzZJUHk0VGNtQlo1YlVjT2lsWG16RlJDTDE4dWJJVXk1V2QwL0lYd3M5MHpNMnRvMmcxL3dFd0tiNnFIRzJvL3VmdDVVT2ZDZTJaLzFWSEtLTWpGbTEwMjdXSkZSWElkeDlsOXhnc3NydkdTMThUVU1kS0pOQjkxV01RWHVCNUx6cmN0V1pNQTdXWTFNazE0Y0g2Q1VrOGZLRERoRytybTd4SDRNQU4zMm1XM2JsYXJKMndSazNrcGR3MlY0enpHRHc2WUZpcENucE1kczRMb0t2ZUNYUUN6cDgvaFZUL0s2anlYb01Xa042eHlIWElaWjQ1YTg9#page=29 .
- Added tests/paddy-bps-benchmark.test.js and extended the agronomy evidence registry test. CI must be checked on the resulting test commit.
- main, peta.html, and js/map_engine.js remain untouched.

---
# Agronomy profile coverage made explicit — 2026-12-10

- Added agronomyProfileKind to all 60 runtime commodity records. Static comparison of the 60 catalogue IDs against AGRONOMY_PROFILES confirms 60 explicit commodity-specific model profiles and zero generic unitType fallbacks in the current catalogue. The model-profile label is not an official evidence/validation claim.
- Every item also carries agronomyEvidenceStatus: requires_commodity_specific_source_review. A commodity-specific model profile is not automatically an official yield observation, and a generic fallback is not an agronomic benchmark.
- Added auditAgronomyProfileCoverage() to AgroCommodityUnits. It reports specific-profile IDs, generic-fallback IDs, invalid/missing agronomy parameter IDs, and explicitly states that production values do not authorize physical inventory conversion.
- No yield, area, spacing, cycle, price, recipe, NPC quantity, HPP, or conversion factor was changed. Existing market-unit evidence gates remain unchanged.
- Evidence basis for the review workflow: Kementan Statistik Pertanian 2025 contains five-year series across upstream inputs, farm production/population, downstream prices/consumption and supporting services; BPS Statistik Hortikultura 2025 reports production, harvested area and producing plants for 18 strategic horticulture commodities. Aggregate publication scope does not validate every game parameter by itself. Sources: https://repository.pertanian.go.id/items/f7dbbb60-5b4a-402a-8c23-ee4ea57c971e ; https://www.bps.go.id/assets/publication/2026/06/12/43da5ec30fc7d87985e108a5/statistik-hortikultura-2025.html .
- Added tests/agronomy-profile-coverage.test.js to assert 60/60 explicit profile coverage, zero generic fallbacks, zero malformed agronomy records, and no physical conversion enablement.
- CI status: no push or pull-request workflow run is currently associated with the prior HEAD. The new test must be run in CI before it is reported as passing.
- main, peta.html, and js/map_engine.js remain untouched.

---
# Administrative unit evidence reviewed but not admitted as producer transaction units — 2026-12-10

- Strawberry: a 2025 regional government standard-price schedule lists fresh strawberry as a procurement item with a 1 kg size. This is an administrative procurement/budget unit, not evidence of a farm-gate transaction unit or producer price denominator. It is recorded only in `UNIT_EVIDENCE_REVIEW_REGISTRY`; the quoted amount is deliberately not imported into market prices or HPP.
- Cotton: a government PNBP schedule distinguishes `kapas`, `kapas berbiji`, and `serat kapas`, with administrative tariff units stated per kilogram. The distinctions matter: seed cotton and lint are not interchangeable product forms. The tariff schedule does not establish a farm-gate trading unit or a producer market price basis.
- Added runtime `UNIT_EVIDENCE_REVIEW_REGISTRY` and exposed it through `AgroCommodityUnits.unitEvidenceReviewRegistry`. The coverage audit now reports the two reviewed-but-not-admitted IDs. Regression tests assert these records do not populate `MARKET_UNIT_REGISTRY`, enable `getProducerUnitMassKg()`, or enable physical inventory conversion.
- References: Pergub 10/2025 regional standard-price schedule, https://peraturan.bpk.go.id/Download/398896/PERGUB%2010%20TAHUN%202025%20-%20Standar%20Harga%20Satuan%20Pemerintah%20Daerah.pdf ; PP 35/2016 PNBP schedule, https://perizinan.pertanian.go.id/portal-simpel/public/webfile/panduan/Pendaftaran%20Pestisida/Biaya%20Pendaftaran%20Pestisida%20PP%20Nomor%2035%20Tahun%202016.pdf .
- Decision: both remain `butuh riset lanjutan` for producer transaction units. No candidate unit or administrative tariff is treated as a market price.
- No physical conversion, NPC order unit, price, recipe, or yield was changed. `main`, `peta.html`, and `js/map_engine.js` were not modified.

---

## Quantity audit consistency correction — 2026-12-10

- Follow-up inspection found that the agronomy evidence regression test expected agronomyProductionUnitReferenceCount and agronomyProductionUnitReferenceIds, but the runtime coverage-audit return object did not yet expose those fields. Added both values, derived directly from AGRONOMY_PRODUCTION_UNIT_REGISTRY and filtered against the active 60-item catalogue.
- Corrected two stale AgroCommodityUnits.version assertions in tests/commodity-storage.test.js from 0.3.0 to the runtime's declared 0.4.0. The mismatch would otherwise fail tests unrelated to the new evidence gate.
- No producer transaction unit was inferred for strawberry or cotton. Both remain absent from MARKET_UNIT_REGISTRY, getProducerUnitMassKg() remains blocked, and all physical inventory conversions remain disabled.
- Validation: source-level consistency and regression assertions updated. No local test runner is exposed by the GitHub file-edit connector in this session; the new branch head still requires GitHub Actions confirmation. Do not report tests as passing until CI completes.
- main and sandbox map files were not modified.

---

# Agronomy output-unit evidence separated from transaction units — 2026-12-10

- Added `AGRONOMY_PRODUCTION_UNIT_REGISTRY` to `js/commodities.js`, exposed through `AgroCommodityUnits.agronomyProductionUnitRegistry` and the coverage audit.
- `stroberi`: official Directorate General of Horticulture, *Buku ATAP Hortikultura 2023*, Table 3.93 reports strawberry productivity in kg/ha for 2019–2023. Source: https://hortikultura.pertanian.go.id/wp-content/uploads/2024/04/buku_atap_2023.pdf
- `kapas`: official Directorate General of Estate Crops, *Statistik Unggulan 2020–2022*, cotton section reports productivity in kg/ha for 2016–2022 (2022 marked estimated). The production form is cotton fibre. Source: https://ditjenbun.pertanian.go.id/template/uploads/2022/08/STATISTIK-UNGGULAN-2020-2022.pdf
- These are production-output measurement units only. They do not establish producer market transaction unit, sale grade, moisture/quality basis, or price denominator. The two producer transaction-unit gaps therefore remain open and `getProducerUnitMassKg()` continues to reject both.
- All 60 physical inventory conversions remain blocked. Do not use kg/ha productivity as a transaction conversion factor, harvest quantity, or NPC order unit. Transaction-unit evidence and commodity-specific yield/cycle data need separate validation.
- Added regression coverage asserting both official source records, their kg/ha basis, the unverified transaction-unit gate, and disabled inventory conversion.
- Implementation commit: `87294558c635c1c17e7d57fb1c91d0a0627c5ab1`; test commit: `2d516bedb429d77ce1eda2b1894ae441185e3b66`.
- The preceding CI run `48435677259` predates this change. A fresh CI run must be observed before calling the new test validated.
- `main` remains untouched; map sandbox files remain out of scope.

---

# Runtime quantity-coverage audit — 2026-12-10

- Added `auditQuantityContractCoverage()` to the runtime `AgroCommodityUnits` API (version 0.4.0). The audit reads the active 60-item catalogue and all 60 quantity contracts; it reports source-unit references, missing source-unit IDs, exact mass-denominated transaction units, non-mass units requiring item-weight evidence, and physical inventory conversion gates.
- The live coverage is 60 catalogue items / 60 quantity contracts; 58 source-unit references; 51 exact mass transaction-unit references; 7 non-mass transaction-unit references; and 2 source-unit reference gaps: `stroberi` and `kapas`.
- The two missing source-unit references now carry the explicit contract status `missing_source_unit_reference`, rather than being conflated with non-mass units. Their physical units remain unresolved; do not infer kg from the product category or harvest model. Mark as `butuh riset lanjutan` until a traceable producer transaction source is verified.
- All 60 game inventory conversions remain blocked: `physicalInventoryConversionEnabledCount=0`. The legacy quantity scale remains `unconverted_legacy_simulation_index`; source-unit normalization is not a conversion of player/NPC inventory, harvest quantities, production recipes, HPP, or logistics payloads.
- Added a regression asserting the exact 60/58/51/7/2 coverage split, both missing IDs, and zero enabled physical inventory conversions.
- Implementation commit: `cf6deffbd386d2f52f2ff0bfc253da08365d00a8`; test commit: `d64e2e375931957b5e918062fcf81d77b9cbae54`.
- GitHub Actions was not yet associated with the test commit at handoff time; rerun/verify CI before treating this change as fully validated. The preceding full run `48435677259` completed SUCCESS, but predates these changes.
- `main` remains untouched. `peta.html` and `js/map_engine.js` remain out of scope.

---


---

# Official tariff expansion and economic data-gap audit — 2026-12-07

- Rechecked the live feature branch before editing. Work remains on `feat/production-tier-taxonomy`; `main` is untouched. Latest implementation commits: `3adcc41962474ea450d3938734724b6a9c663d93` (data), `ae4f0940d9ea878f0f0e8fe9ceeec91eb3d68da5` (source-specific toll binding), and `b9e4dbea9d6024356cea94801d937789a33312b1` (test-path correction).
- Expanded `REAL_ECONOMIC_DATA.tollSegments` from 14 to 64 raw official route records by adding 44 origin/destination pairs from BPJT Trans-Jawa and Jabodetabek tariff PDFs, the 3 officially announced Betung–Tempino–Jambi Seksi 3 routes, the farthest Batang/Pasekaran–Kalikangkung pair after the 2026 adjustment, and 5 Padalarang–Cileunyi Non-Trans pairs. One Pondok Aren route record is quarantined because of an official-source scope conflict, leaving 63 active route-level references exposed to the toll calculator. Jambi tariffs are effective 2026-08-21 under KEPMEN PU 7427/KPTS/Mn/2026; Batang–Semarang farthest-pair rates are effective 2026-03-07 under KEPMEN PU 18/KPTS/M/2026.
- Added separate source metadata keys for BPJT Trans-Jawa, Jabodetabek, and Jambi. `js/market_reference.js` now resolves each toll record through its own `sourceKey`, so the route source URL and publisher are not incorrectly attributed to the Trans-Jawa PDF.
- Existing toll calculation remains bounded: exact route + vehicle class + positive trip count are required. Toll references do not automatically enter HPP, logistics, cash, or accounting.
- Added a separate `getFarthestTollTariffs()` read-only runtime reference with 32 farthest/section tariffs from PT Jasa Marga’s 30 September 2026 interim consolidated financial statement. This preserves individual vehicle classes II and III where the source reports different rates, and class VI for Bali Mandara; it is not treated as a complete origin-destination matrix and is not accepted by the route-cost calculator.
- Corrected the Sentul Selatan–Simpang Semplak/Bogor Ring Road farthest fare to the operator’s later 2026 statement: Rp16,000 / Rp24,000 / Rp31,500 for I / II–III / IV–V. The earlier BPJT Jabodetabek PDF snapshot displayed Rp15,000 / Rp22,500 / Rp30,000.
- Quarantined Pondok Aren–Bintaro Viaduct–Ulujami from toll calculation because the BPJT PDF shows Rp17,000 / Rp25,000 / Rp33,500 while Jasa Marga’s 2026 financial statement lists Rp3,500 / Rp5,000 / Rp6,500 as its farthest fare. The records may refer to different route scopes; no rate is selected until gate-to-gate scope is reconciled.
- Scope limitation is explicit in `tollDataCoverage`: this is **not yet a complete nationwide toll tariff matrix**. Current route-level records cover selected Trans-Jawa, Jabodetabek, Non-Trans (Padalarang–Cileunyi), Jambi, and the Batang–Semarang farthest pair; the separate operator farthest-fare dataset adds 32 tariff references across Jasa Marga subsidiaries. The BPJT index also lists Trans-Sumatera, Trans-Sulawesi, Trans-Kalimantan, Trans-Bali, and Non-Trans categories; those full route matrices still require extraction and verification. Do not describe the 58 rows as all Indonesian toll tariffs.
- Added two separately named derived demand estimates without changing official source observations or the semantic meaning of the original null fields: rice per-capita estimate = 26,196,813.48 tonnes/year (92.1 kg/person/year × 284,438,800 persons); maize direct household consumption estimate = 426,658.2 tonnes/year (1.5 kg/person/year × 284,438,800 persons). Both are explicitly marked as derived and scope-limited, not official national balance totals.
- Preserved `nationalAnnualConsumptionEstimateTon`, `directHouseholdConsumptionTonnage`, `nationalBalanceEstimate2025`, and `maizeNationalBalanceEstimate2025` as null because their definitions require official comprehensive or actual balance data, not a derived household-only estimate. The `missingDataRegister` records why those fields cannot be estimated from verified same-period inputs. No false balance is calculated from production alone.
- Added a separate BPS provisional 2025 provincial maize production series with 38 province keys, 37 numeric values, and DKI Jakarta null because KSA excludes DKI. The 37 rows sum to 16,501,556 tonnes at 14% moisture. This remains a provisional Jan–Dec 2025 estimate from the BPS October 2025 Monthly Socio-Economic Report and is not interchangeable with BPS final 2025 national production of 16.16 million tonnes. The separate final provincial series still has only two verified province releases (Lampung and NTB); no remaining province is inferred from a national remainder.
- Added `missingDataRegister` for six unavailable Bapanas regional cells, two DKI Jakarta poultry-stock cells, the remaining 36 provinces in the final 2025 provincial maize series, the DKI exclusion in the provisional series, non-estimable actual rice/maize balance fields, and unverified toll routes. Source ellipses/nulls remain missing, not zero; no proxy region, national-remainder allocation, or invented toll tariff is inserted.
- Added regression checks for route-specific source attribution, Jambi/Batang/Non-Trans fares, active route count, required route/source fields, operator farthest tariffs, class VI fare handling, route-scope conflict quarantine, derived-demand formulas, provisional maize provincial sum, and missing-data status. Earlier CI runs 800–815 exposed and corrected test-path, null-semantics and route-count expectations. Latest full CI run 816 on implementation commit `75ea6e7286e07e2f5396f989710d0807b8163d7a` completed successfully: Node regression suites, all standalone Node tests, four benchmark guards, Playwright/Chromium setup, browser smoke and gameplay/finance/migration/recovery E2E all passed. Latest docs-only commit follows this tested implementation.
- Official sources reviewed: BPJT tariff-category index; BPJT Trans-Jawa and Jabodetabek tariff PDFs; BPJT announcement of the Jambi tariff effective 2026-08-21; JDIH Kementerian PU Kepmen tariff records. See code source registry for exact URLs.
- Next work: ingest the full route matrices for all BPJT tariff categories and cross-check each PDF row against the latest Kepmen/operator notice. Then continue commodity/source gap audit and recipe-level HPP integration. `peta.html` and `js/map_engine.js` remain out of scope.

## Source-unit normalization contract coverage — 2026-12-07

- Extended each source-backed quantity contract with `sourceUnitMassKg` and `sourceUnitNormalizationStatus`; `getProducerUnitMassKg()` now reads this contract metadata rather than independently re-parsing source strings.
- Added exhaustive coverage for all 58 records: 51 exact mass-denominated transaction units and 7 non-mass records requiring item-weight evidence. All 60 commodity inventory contracts remain blocked from physical inventory conversion.
- Test commit: `05486bd869abf34c408d2da78865cbe04f8bd9cd`. GitHub Actions run `47715361025` (run 780) has passed the 137-test Node regression set, all four benchmark guards, and all standalone Node regression tests. Playwright/Chromium setup is still running; browser/E2E result is pending at this update.
- The normalization parser accepts only `kg` and explicit numeric `N kg` package units. It does not infer weights for fruit, animals, bundles, or bunches and does not resolve paddy moisture/form basis.

---

# Producer transaction unit normalization — 2026-12-07

- Added exact mass-unit normalization helpers to `js/commodities.js`: `getProducerUnitMassKg()`, `normalizeProducerQuantityToKg()`, and `normalizeProducerQuoteToKg()`. The API is exposed through `window.AgroCommodityUnits` version `0.3.0`.
- The helpers parse only explicit mass-denominated producer transaction units (`kg`, `10 kg`, `50 kg`, `100 kg`). For example, a quote of Rp1,250,000 per 100 kg normalizes to Rp12,500/kg; 3 producer packages of 50 kg normalize to 150 kg.
- Current registry has 58 source-unit records: 45 at kg, 2 at 10 kg, 1 at 100 kg, and 3 at 50 kg; 7 records are non-mass units (buah, ekor, sisir, ikat). Non-mass units are blocked with `non_mass_transaction_unit_requires_item_weight`; no individual weights are invented.
- Paddy remains explicitly labeled `gabah; GKP/GKG basis unresolved`. Its source quote can be expressed per kg, but that does not authorize moisture-basis, product-form, or rice-equivalent conversion.
- The helpers normalize source/producer transactions only. No legacy player/NPC inventory, harvest quantity, HPP, commodity price anchor, or physical inventory conversion was changed. All 60 quantity contracts still remain `unconverted_legacy_simulation_index`; `canConvertQuantity()` remains false for all items.
- Added regression coverage in `tests/commodity-storage.test.js` for 10/50/100 kg package normalization, per-kg quote normalization, invalid inputs, non-mass unit blocks, and paddy product-form preservation.
- Initial test commit `bffd4d2e5ee86d4aeb43ae548edf983b78d7e311` exposed a test regex syntax error; the next test commit `877e0fdb09329c1e5b8a2344593f1d2e41f24934` exposed a stale API-version expectation and duplicate top-level `const` declarations in the shared VM context. These harness issues were corrected in `b3ca1d82032fb50c2873c42e47f2c1c6cde3c055`. GitHub Actions run `47715047968` (run 776) completed **SUCCESS** at test commit `b3ca1d82032fb50c2873c42e47f2c1c6cde3c055`; Node regression, all four benchmark guards, all standalone Node regression tests, Playwright/Chromium setup, browser smoke, and browser/E2E tests passed.
- No physical conversion factor has been enabled for the game inventory. Next calibration work must distinguish exact mass transaction units from product-form and moisture basis, then source item weights for buah/ekor/sisir/ikat only where authoritative data exists.

---

# FIFO lot-cost integrity — 2026-12-07

- Continued on `feat/production-tier-taxonomy` after rechecking the visible branches; `main` remains untouched.
- Fixed `js/commodity_storage.js` so `null`, `undefined`, and empty-string lot costs are treated as missing values and use aggregate weighted-average inventory cost during FIFO valuation. Previously, JavaScript's `Number(null) === 0` and `Number('') === 0` caused a false zero-cost valuation.
- `receiveLot()` now preserves a genuinely missing unit cost as `null`, while rejecting explicitly supplied negative or non-finite unit costs with `invalid_unit_cost`. FIFO preflight rejects invalid/negative explicit lot costs with `invalid_lot_unit_cost` before any lot mutation.
- Added regression tests in `tests/commodity-storage.test.js` for null/undefined/empty fallback, missing-cost receipt, invalid receipt costs, and negative existing lot-cost rejection.
- Implementation commit: `88d294738b50e9d1de3862dfc1161a715de030c8`; test commit: `0df158b225b476f3b72abd930c8f286f68c5f590`.
- GitHub Actions run `47714510628` (run 771) for test commit `0df158b225b476f3b72abd930c8f286f68c5f590` completed **SUCCESS**. The market/NPC/inventory-accounting Node test-runner suites, all four benchmark guards, all standalone Node regression tests, Playwright/Chromium setup, browser smoke, and browser/E2E regression step all passed.
- No commodity prices, HPP constants, physical conversion factors, expiry horizons, or inventory quantities were changed. Legacy index quantity contract remains unchanged.

---

## Library data reconciliation — commodity catalogue compatibility (2026-12-07)

- Reviewed the relevant portions of Library files `harga komoditi.docx` and `data peternakan dan pertanian.docx` against the active runtime catalogue in `js/commodities.js`.
- The Library's 60-row presentation is assembled from an earlier 50-commodity table (items 1–50) plus a later 10-item mining/energy extension (items 51–60). Its first 50 rows include entries not present in the active 60-item runtime catalogue (for example porang, buncis, jambu biji, tuna, bandeng, cengkeh, pala, gula aren, and processed chocolate); it also models two coconut variants and a number of finished goods as if they were primary catalogue entries.
- The current runtime catalogue is a different 60-item agricultural, horticultural, plantation, livestock, fishery, and related-product set. Do not replace or append catalogue IDs from the old Library table without an explicit catalogue decision and mapping review.
- The Library table's Tier profits are not unit prices or HPP. Several values are scenario profit estimates, use a 1:1,000 conversion, assume 0.5 ha or equivalent livestock capacity, and the mining extension assumes 500 MT/month with a flat 25% NPM. These are game-balance assumptions, not source-backed universal operating margins. Do not load them as market prices, production costs, or physical capacity.
- `data peternakan dan pertanian.docx` contains useful case-study ranges but several source citations are broad journal/publisher labels without exact study title, table/page, geography, production system, or full unit definition. Keep those values in research review until each row is independently verified and mapped to the exact runtime product form and unit.
- The active catalogue and verified BPS/KKP source registry remain the runtime source of truth. The Library material is retained as a research input; no conflicting or untraceable estimate was injected into the live economy in this pass.

---

# Storage write-off integrity hardening — 2026-12-07

- Continued on `feat/production-tier-taxonomy`; `main` was not modified. No new branch, merge, cherry-pick, reset, or force-push was performed.
- Hardened `writeOffExpiredStorageLot()` in `js/day.js`: it now rejects a storage lot whose quantity exceeds the aggregate inventory quantity instead of silently clamping the write-off and discarding the lot remainder. The rejection returns `storage_lot_aggregate_mismatch` with the observed lot and aggregate quantities.
- A null/undefined/empty lot unit cost is now treated as missing and falls back to aggregate average cost. Explicit invalid or negative lot unit costs are rejected before inventory or accounting mutation.
- Added regressions in `tests/day-storage-writeoff.test.js` for null unit-cost fallback, aggregate quantity mismatch, negative unit cost, and mismatch diagnostics.
- First targeted workflow run `47713384777` (run 767) reached all core Node regression and four benchmark guards successfully, then failed in the standalone Node test step because the new mismatch diagnostic returned a misspelled variable (`inventoryQuantity` instead of `inventoryQty`). Corrected in commit `e024e9be29943dfccff68b53563b7ad6f0113f7e`; the test now asserts both diagnostic quantities in commit `412a3271c1c15dddcdd638d8543d83d9cc639b45`.
- Follow-up workflow run `47713440815` (run 769) for test commit `412a3271c1c15dddcdd638d8543d83d9cc639b45` completed **SUCCESS**. Node regression suites, all four benchmark guards, all standalone Node tests (including the new storage write-off integrity cases), Playwright/Chromium installation, browser smoke, and E2E tests all passed.
- No commodity shelf-life constants, base prices, HPP values, quantity scales, or market bounds were changed. No assumptions from the Library's mixed-period case-study estimates were injected into runtime. `peta.html` and `js/map_engine.js` remain untouched.

---

# Quantity-contract integration — transformation & unit economics (2026-11-10)

- Implemented the next quantity-integrity gate after the 3-layer commodity/storage contract.
- `js/commodity_transformation.js` now preserves the declared recipe unit as metadata only: `declaredUnitSemantics=recipe_label_not_physical_quantity`. A recipe saying `kg`, `buah`, `ikat`, etc. does not activate a physical conversion.
- Production plans now expose `quantityContractStatus`. Existing legacy quantities remain executable under the explicit legacy contract; an input/output carrying a physical quantity unit without a verified conversion is blocked from execution instead of guessing a factor.
- `js/unit_economics.js` now attaches the same quantity-contract state to every input breakdown. Physical execution requires an explicit verified conversion flag; otherwise the scenario remains legacy-index based.
- Numerical production quantities, prices, HPP formulas, and existing financial behavior were not rescaled.
- Regression coverage added in `tests/commodity-transformation.test.js` and `tests/unit_economics.test.js`.
- Implementation commits: `2801703903d067d9e489201e22f2c70427fcbc3b`, `c2667eb275a7e2c41901f32cdcae3639a434b2b8`; tests: `64ba66fd3003c6f77cf2af2117b6463c258f32ca`, `5cf7391092476442e98ffdc9536afaa6d34e9e52`.
- Test execution must be verified from an actual Node/CI result before claiming green.

## 2026-11-09 — NPC spread integration repaired and audit checkpoint refreshed

- Audit scope refreshed against the repository's three visible branches: `main`, `feat/production-tier-taxonomy`, and `fix/core-auto-warung-accounting-ui`. The feature branch remains the active implementation branch; no merge/cherry-pick from the older accounting/UI branch was performed.
- The GitHub commit-search endpoint returned **35 searchable commits** for this repository, not 1,000. A branch comparison simultaneously reports the active feature branch as **1,533 commits ahead of main and 11 behind**, so the connector does not expose a truthful paginated 1,000-commit history through the available search wrapper. Therefore this session records the actual searchable count and does **not** claim a completed 1,000-commit object-level audit.
- The visible 35-commit search window spans `5c4d62f5f7468b81aff554ad31709bc5dc4d9d2c` (2026-11-09) through `ec8fff03d2c653044b4fa136880ab5f52dca2926` (initial commit, 2026-10-15). The major implementation sequence in that window is: accounting/gameplay MVP → economy/data registry → world/map prototype → shared market engine → regional NPC order proposals → current fixes.
- `peta.html` and `js/map_engine.js` are explicitly excluded from implementation work as requested. No map files were modified in this continuation.
- The previous NPC spread edit contained malformed literal escape text in `js/npc_order_generator.js`. It has now been replaced with a clean syntactically valid implementation in commit `2ff5f08704ada0c4b20a54deadbaf3b2c08fedfa`. The generator now emits a bounded experimental 100 bps half-spread around the regional midpoint, with explicit pricing provenance. This remains a simulation proxy, not a claimed observed Indonesian transaction spread.
- Existing test updates cover the spread metadata, midpoint, bid/ask values and floor/ceiling behavior. GitHub Actions for the latest repair commit has **not** yet produced a retrievable completed run; CI must remain marked pending.
- The repository already implements the requested Jakarta fallback rule in `regionalConsumerPriceReference()`: exact province observation first; nearest connected province fallback when missing; **+30% only when the target is DKI Jakarta**; then national fallback if no regional observation exists. This is already encoded and should be retained, not reimplemented elsewhere.
- The current major unfinished gates remain: full 514 kabupaten/kota Bapanas 2025 numeric ingestion (only 6/514 DKI localities are complete), official locality population outside DKI, BPS Non-Rumah-Tangga 2025 numeric extraction, physical provincial supply/monthly harvest allocation, interprovincial freight settlement, and complete lot-level spoilage/write-off accounting. These remain `butuh riset lanjutan` where official machine-readable evidence is not currently retrievable.


## NPC bid-ask spread integration (2026-11-09)

- Implemented the next local order-book gate in `js/npc_order_generator.js`: NPC producer asks are now placed at a bounded local-quote midpoint plus an explicit **1.00% experimental half-spread**, while NPC buyer bids are placed at midpoint minus 1.00%.
- The midpoint remains the regional quote derived from the national price × regional price index and is still clamped to each commodity's `marketFloor`/`marketCeiling`. The spread is applied after midpoint formation and each side is independently bounded by the same corridor.
- Every generated order now records `midPrice`, `spreadBps`, `pricingBasis`, and `spreadStatus`. Status is explicitly `experimental_unresearched_transaction_cost_proxy`; this is **not** claimed to be an observed Indonesian bid-ask spread.
- Default spread is 100 bps and can be overridden by the generator input within 0–1000 bps for controlled simulation tests. No source-backed calibration exists yet; empirical regional producer/collector/wholesale transaction-cost data remains a research gate.
- Regression coverage now checks midpoint preservation, ask/bid separation, deterministic spread metadata, and corridor behavior at both the floor and ceiling.
- Code/test commits: `18b11429910d98776dbb6b41ac96413edc5b4e68` and `f6d98b18d362942f000f2bbacac6e0e7da97a2ca`. CI for these newest commits has not yet been verified; do not claim green until a completed Actions run is inspected.
- No changes to `main`, `peta.html`, or `js/map_engine.js`.
- Next implementation gates remain: source-backed NPC/province physical supply and demand calibration, BPS 2025 non-household numeric extraction, full 514 kabupaten/kota consumption/population ingestion, physical interprovincial shipment routing, and complete lot-level spoilage/write-off integration. These must not be bypassed with fabricated quantities.


## Maize physical-demand dimensional guard (2026-11-09)

- Corrected a unit-integrity defect in the maize total-demand integration: the official total-use projection is now stored as a separate physical demand reference in kg/year and kg/month. It no longer rescales legacy province demand, production, inventory, government reserve or unmet-demand index values into kilograms.
- Reason: official total maize demand is a national all-channel projection (household + feed + other uses), while the game still lacks verified province-level maize supply allocation and a validated conversion from legacy index stocks to physical kg. Mixing these units would create false physical market quantities and distort stock-cover/price calculations.
- Runtime metadata explicitly reports `physical_demand_reference_only_supply_stock_conversion_pending`; national BPS maize production remains a national reference and is not allocated across provinces.
- Regression tests verify the physical demand reference, preservation of legacy index quantities, and daily market index operation. Physical kg-based NPC order quantities remain blocked until provincial production/supply and inventory conversion are source-backed.

# Hierarchical locality demand mass-balance update (2026-11-09)

`getLocalityAggregateAsync()` now scales `monthlyDemandIndex` by the runtime hierarchical population share rather than dividing province demand equally by locality count. The allocation conserves the parent demand signal across regency/city → district → village/kelurahan levels. Population remains explicitly derived for non-DKI until official locality population observations are loaded. A regression test verifies child-demand conservation.

## Hierarchical locality consumer runtime (2026-11-09)

- The locality aggregate runtime now allocates simulation population hierarchically instead of splitting the province equally at every administrative depth: province -> regency/city -> district within its parent -> village/kelurahan/UPT within its parent district.
- The administrative master remains the official-name/code backbone: 38 provinces, 416 regencies, 98 cities, 7,285 districts, 75,252 desa, 8,496 kelurahan and 14 UPT/SPT. The hierarchy is runtime data, not a static documentation-only list.
- For DKI regency/city records where BPS 2025 population weights exist, those official BPS weights remain authoritative for the game scaling. For deeper levels and non-DKI localities without a verified official population leaf dataset, the population is explicitly marked derived_hierarchical_equal_share_pending_official_locality_population.
- Local demand is derived from the locality population ratio against the parent/province population and the province's runtime commodity demand. This preserves mass balance: the locality allocation is a decomposition of the province simulation demand, not an invented second national demand series.
- This does not mean the equal-share population is real Indonesian census data. It is a deterministic game allocation used so every administrative entity can participate in runtime demand. Official leaf population data remains butuh riset lanjutan.
- BPS released Konsumsi Bahan Pokok Nonrumah Tangga 2025 on 12 June 2026. The publication covers non-household use of rice, maize, cassava, sweet potato, soybean, peanuts, beef/buffalo, chicken, eggs, fish, shallot, garlic, chili, cooking oil, sugar, wheat flour and salt. The official publication is registered in SOURCES, but numeric ingestion remains pending because the downloadable publication data has not yet been extracted into a machine-readable source table. Do not use a fabricated non-household quantity.
- Official BPS 2025 household per-capita tables are separately available at regency/city level, including staple grain consumption, but these must not be mixed with the non-household survey.
- Next gate: extract the BPS 2025 non-household publication into a versioned source table with commodity, unit, province, business/institution category, annual quantity/value, coverage, table/page and status; then map those quantities into institutional buyer demand without double-counting household demand.

## Latest regional NPC order-book execution and settlement (2026-11-09)

- Runtime branch: `feat/production-tier-taxonomy`. Code/test checkpoint: `47bd3abf81af3ec9f99e25577d77fb3dbac34181`. GitHub Actions run [42573899842](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42573899842) completed SUCCESS: 94/94 Node test-runner tests, all four official benchmark guards, all standalone Node regressions, browser smoke, gameplay E2E, finance/payroll E2E, legacy-save migration E2E and corrupt-save recovery E2E.
- NPC sell orders now use `province.inventory[commodityId]` after the regional daily production/consumption calculation, not gross daily production. This prevents listing the same production that has already been absorbed by local demand. Government reserve inventory is separate and is not offered to the player market. NPC buy orders use the remaining `unmetDemand`.
- The daily game transition now creates the regional NPC order batch, then calls `AgroPlayerOrderBook.matchAndSettle(day)`. Matching reuses `MARKET_ENGINE.matchOrderBook()`: commodity + region + market-stage isolation, bid/ask price priority, time/sequence priority, partial fills, maker-price execution, expiry and self-trade prevention. The current NPC bid and ask are both anchored to the bounded local quote; a calibrated bid–ask spread is not yet implemented.
- Executed fills are the only source of settlement. Player buy fills debit cash by executed notional, add raw inventory and inventory cost, create a storage lot with acquisition day and unit cost, and post a balanced purchase entry. Player sell fills remove only executed quantity, consume FIFO storage lots, reduce inventory value, add cash/revenue and recognize HPP. Unfilled player orders keep only their remaining cash/inventory reservation.
- NPC aggregate fills are reconciled through `AgroNationalEconomy.applyOrderBookFills()`: NPC seller fills reduce regional marketable inventory; NPC buyer fills reduce regional unmet demand. Regional daily executed volume, notional and last execution price are exposed through `provinceSnapshot().tradeIndex`. All executed fills feed `MARKET_ENGINE.reprice()`, so transaction volume/side/VWAP affect the saved market price.
- Execution records are persisted in `S.marketOrderBook.trades` (bounded to the latest 1,000) and `lastMatch`; the day report/ledger receives a zero-cash-flow market event for aggregate execution metadata. Player fills additionally create cash and HPP/purchase accounting entries.
- Atomicity guards prevalidate player cash, inventory quantity, inventory cost, storage-lot quantity, regional stock and unmet demand before settlement. A same-commodity player buy and sell fill in the same daily batch is rejected rather than silently netted. The supported player order stage remains `producer`; finished-goods/retail-stage orders are not implemented.
- Scope limit: NPCs are still representative aggregate pools (producer pool and buyer pool per province), not individually capitalized businesses. NPC-side cash balances, debt, firm-level ledgers and independent inventory ownership are not yet modelled. NPC aggregate fill reconciliation updates regional stock/demand and trade signals; it does not create a separate double-entry cash ledger for each NPC. The 1,132 active agents continue to influence aggregate demand/supply behavior but are not each assigned an individual order wallet.
- Failure/fix record: first regression run [42573221196](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42573221196) exposed two incorrect assumptions in new tests: a leftover padi unmet-demand fixture still legitimately generated a buy order, and purchased inventory was being added before legacy storage migration, causing the new receipt to be migrated and received twice. The fixture now isolates the intended case; storage migration runs before purchase inventory mutation. Subsequent FIFO/expiry-state hardening was verified on [42573840179](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42573840179), and the final regional snapshot/volume changes passed on run 42573899842.
- Files changed for this increment: `js/player_order_book.js`, `js/npc_order_generator.js`, `js/national_economy.js`, `js/day.js`, `tests/player-order-book.test.js`, `tests/npc-order-generator.test.js`, `tests/national-economy.test.js`, and this handoff/model documentation. `main` was not written. No changes were made to `peta.html` or `js/map_engine.js`.

## Latest official monthly-demand seasonality integration (2026-11-09)

- Runtime commits: `bbde6b8ef08dcd074eeb372b52ee16effc167182` (seasonal demand integration), `44c11a8b67bca9d234e21a35feb153c9da287efd` (retain all source columns). Regression commits: `3f9db81f4c09214a64befec12ba2d667c1d0fcd7`, `137d14988e5e9f46d70f576ccc01742a68c0ea03`, and `d55ce29cdf62a5cd691599571acd91b50cd9c0e7`.
- Primary source: Bapanas *Petunjuk Teknis Tata Cara Penyusunan Proyeksi Neraca Pangan Tahun 2025*, Table 2.5: https://data.badanpangan.go.id/nfs_storage/public/publication/documents/1776218737.pdf. All 12 commodity columns and their 12 monthly coefficients are retained verbatim in runtime. Seven compatible mappings are active in `records`: padi (rice downstream index signal only), jagung, cabai_merah, cabai_rawit, bawang_merah, bawang_putih and kedelai. Five columns are retained but non-executing in `unmappedRecords`: beef, chicken meat, eggs, sugar and cooking oil, each with an explicit `research_only_*` mapping status.
- The runtime uses a 30-day game month and applies `12 × β_month` to the existing average monthly demand index. The factor affects daily demand, stock cover, unmet demand and regional price formation. Government procurement, reserve-release sizing, import caps and deficit allocation use the same adjusted monthly demand.
- Do not normalize the official coefficients to sum to 1: HBKN coefficients intentionally add demand above the normal day-count allocation. Printed padi coefficients sum to 1.0041; corn/soybean sum to 0.9998 due four-decimal source rounding. Bapanas excludes HBKN uplift for corn and soybean.
- Stage/unit guard: rice coefficients affect padi only as a downstream demand-index signal, not as a physical beras-to-gabah conversion. Beef/chicken/egg coefficients do not execute against livestock head-count items; sugar and cooking oil do not execute because compatible catalog product stages are absent. Do not map kg consumption to head-count stock.
- This is a 2025 seasonal template mapped onto 12 in-game 30-day months, not a live Gregorian calendar or a new physical-consumption quantity. Existing per-capita physical-demand anchors remain separate.
- Bapanas Juknis defines annual food need as household consumption + non-household consumption. NonRT comprises seed, animal-feed industry, food/non-food industry, and Horeka (hotel, restaurant, canteen). Where NonRT data are unavailable, the Juknis permits BPS 2017 survey/study, study-based agreement, or interagency coordination. Numeric NonRT integration remains pending; do not set it to zero or fold it into household values.
- The PDF has an internal reference-number discrepancy: cover cites Kepka Bapanas No. 27/2025, while the attachment heading cites No. 22/2025. Preserve the discrepancy and cite the title/table rather than silently choosing one number.
- Failure/fix audit: run [42555967931](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42555967931) first exposed floating-point strict-equality in a factor assertion and a stale import-cap expectation based on flat monthly demand. Commit `137d149...` rounded factor assertions and aligned the cap expectation with seasonal demand. Run [42556049774](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42556049774) passed 55/55 for the active mappings. Final run [42556163711](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42556163711) completed SUCCESS on test commit `d55ce29...`, validating all 12 retained source columns: 55/55 Node tests, all benchmark guards, all standalone Node regressions, browser smoke (onboarding/save-load and all 10 hamburger pages), gameplay E2E, finance/payroll E2E, legacy-save migration E2E and corrupt-save recovery E2E.
- Repository checkpoint: branch `feat/production-tier-taxonomy`; code/test validation SHA `d55ce29cdf62a5cd691599571acd91b50cd9c0e7`, with later commits documentation-only. The code/test sequence is nine commits ahead of checkpoint `2e6ca1f1766b45dae8cbc310be1bef9178a350a1`. Only four files changed in that range: `docs/AGENT_HANDOFF.md`, `docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md`, `js/national_economy.js`, `tests/national-economy.test.js`. `main` remains `fc2f908b309b9864e8b24737f3b5f848f32d1392`; no map files changed.
- Next gates: extract BPS *Konsumsi Bahan Pokok Nonrumah Tangga 2025* numeric tables and reconcile units/scope; obtain the full Bapanas 514-locality CSV/JSON/XLSX and official population weights outside DKI; then continue local order-book matching with NPC bids/asks, price/time priority, partial fills and executed-only ledger effects.

# Handover — National country, 200m population and regional government market (2026-11-08)

## Latest physical-demand calibration checkpoint (2026-11-09)

- Added a research-backed physical food-consumption layer without replacing the existing synthetic 60-commodity demand index.
- Source: Badan Pangan Nasional, dataset “Rata-rata Konsumsi per Jenis Pangan Penduduk Indonesia Nasional Update Tahun 2025”, unit kg/kapita/tahun, dataset created 2026-04-20 and published 2026-01-31; the dataset defines consumption as actual average quantity consumed by population and uses nine food groups. Runtime source record must remain separate from production/availability/balance series.
- Direct 2025 catalog anchors currently added: jagung 1.5 kg/capita/year, ubi_kayu 10.9 kg/capita/year, ubi_jalar 4.0 kg/capita/year, kentang 2.5 kg/capita/year, kedelai 8.8 kg/capita/year, kacang_tanah 0.4 kg/capita/year, kacang_hijau 0.3 kg/capita/year, and kelapa 1.0 kg/capita/year. These are household/food-consumption anchors, not total national requirements and not feed/industrial demand.
- For the 200,000,000-resident Arunika scenario, the jagung anchor represents 300,000,000 kg/year or 25,000,000 kg/month of the mapped consumption series. This is deliberately not substituted into the existing padi demand because the official consumption observation is for rice, while the catalog commodity is paddy/gabah; conversion and stage definition require a separate verified coefficient.
- kelapa is stored in kg with status official_consumption_anchor_conversion_pending; do not convert to game buah units until an explicit, sourced kg-per-coconut conversion is approved.
- API added: AgroNationalEconomy.physicalDemandSnapshot(provinceId) and physicalDemandAnchors2025. Province totals scale by the scenario population while retaining the source unit and provenance. The synthetic demand index remains intact for unmapped commodities.
- Test guard added in tests/national-economy.test.js for the 200m jagung annual/monthly arithmetic and anchor provenance. Static new Function syntax validation passed after correction; full Node/GitHub Actions execution for these newest commits is still NOT verified green.
- Code commits: fe2ddb5570b12b89f3d381e40d1a284459ab82cf (anchor implementation), 24f504090b26850e0f6476315f3cbcbe9f431517 (declaration fix). Test commit: 5a21cf39a95d456192caae75f46115ed43a96811.
- Research source: https://data.badanpangan.go.id/datasetpublications/hez/konsumsi_nasional. BPS 2025 weekly-consumption table corroborates several direct food observations but is a separate source series and should not be silently merged with Bapanas annual data.
## Latest demand-layer contract (2026-11-09, continuation)
- Added explicit demand-layer metadata to the national economy: household consumption (Bapanas where mapped), non-household consumption (BPS 2025 source registered; numeric extraction pending), and total demand (requires reconciliation before runtime use).
- Added physicalDemand and demandLayers to province snapshots and locality async snapshots. Locality physical demand remains an equal-share derivation from provincial population until official locality population/consumption data is available.
- BPS source: Konsumsi Bahan Pokok Non Rumah Tangga 2025, released 12 June 2026. It covers rice, dry corn, sweet corn, cassava, sweet potato, soybean, peanut, beef/buffalo, chicken, eggs, fresh fish, shallot, garlic, chili, cooking oil, sugar, wheat flour and salt. Numeric extraction is deliberately not fabricated.
- Current source evidence: BPS publication metadata confirms the scope and purpose; official provincial Bapanas dataset is at https://data.badanpangan.go.id/datasetpublications/x1y/konsumsi-provinsi and is kg/capita/year at province depth.
- Commits: 7a58d6161c4b145b88d23541c5e6d91e67f55e7d (demand-layer contract), 830086141065b3d6b20639ea3a096be2109986ad (source metadata syntax fix), a6a485e3b39ebf39df004da8cd77082fc92f5e2a (province snapshot object fix). Static syntax validation passes after the final fix. Full Node/GitHub Actions remains unverified.
## Current implementation checkpoint

- Active branch: `feat/production-tier-taxonomy`. Continue on this branch only; never write to `main`. No map files were changed.
- New in-game country: **Republik Arunika**, using 38 Indonesian province names as geographic references.
- Game population: exactly **200,000,000 statistical residents**, distributed across 38 provinces in proportion to BPS 2025 provincial population reference weights. This is a game scenario, not Indonesia's current population.
- This 200m country scenario supersedes the earlier 5m/4.9m NPC baseline in older historical notes. Those notes remain as historical audit context; do not use them as the current runtime default.
- Runtime does not instantiate 200m residents. It creates approximately **1,132 active representative agents** (formula `ceil(sqrt(200m) × 0.08)`, clamped 1,000–5,000) and stores 38 × 60 province/commodity aggregate states. Agents execute deterministic daily decisions: producer supply response, buyer demand/inventory response, logistics reroute intent and government reserve review; aggregated signals feed regional stock/price calculations.
- Administrative identity master imported under `data/administrative_regions/` from the MIT-licensed `prodhokter/dataset-wilayah-indonesia` normalized dataset, derived from Kepmendagri 300.2.2-2138/2025: 38 provinces, 416 kabupaten, 98 kota, 7,285 kecamatan, 75,252 desa, 8,496 kelurahan and 14 UPT/SPT (83,762 locality records). All 38 province-level counts match the master CSVs. Actual locality names/codes load only when the dashboard locality search is used.
- Separate BPS/Podes reference is retained: 7,281 kecamatan (2024) and 84,291 desa/kelurahan units (2025); Podes 2024 breakdown 75,753 desa, 8,486 kelurahan, 37 UPT/SPT. Do not merge these with the Kemendagri-derived master counts.
- Locality names/codes are now real master records, but per-locality population is still an equal-share estimate from the province. The population status is explicitly marked `equal_share_estimate_pending_official_locality_population`; it is not actual Dukcapil village population. The dashboard can search and display country, province, regency, city, district, desa and kelurahan.
- Commodity demand is currently a category-weighted **index**, not physical tonnes/kg. All 60 catalog commodity IDs have a province-level demand index, stock, production, reserve, import and regional price index. Per-commodity physical consumption rates remain a research gate.
- Regional price index is independent by province. Lampung supply/disaster shocks change Lampung's local quote without automatically repricing DKI Jakarta. Player province defaults to DKI Jakarta and is selectable in `dunia-simulasi.html`; `js/land.js` and coconut producer quotes use the selected province quote.
- Government reserve model: opening reserve 25% of monthly demand index; target 30 days; monthly procurement max 5% of demand when reserve is below target; release trigger below 10 days and price index >1.15; release max 15% monthly demand; import cap 10% monthly demand per commodity, treasury constrained. Opening treasury Rp1 trillion is an experimental game parameter. No modeled tax-revenue replenishment or physical interprovincial shipment routing yet.
- Deterministic disaster rolls are 0.6% per province per 30-day game month; flood, drought and logistics disruptions are experimental templates. `AgroNationalEconomy.applyDisaster()` supports explicit scenario injection.
- Tier 1–4 remains in the existing 60-commodity catalog and transformation/HPP/ledger systems. National demand indexes all catalog IDs; physical consumption/production calibration by tier remains open.
- Active agents now update `lastAction`/`lastDecisionDay` daily and aggregate producer supply intent, buyer demand/inventory intent, logistics reroute intent and government reserve review. These are deterministic heuristics; no per-agent cash/inventory/contracts yet.

## Main files and commit checkpoints

| File | Commit SHA | Change |
|---|---|---|
| `js/national_economy.js` | `ab3c88997f7d4553121e50dc7b322739337bc822` | 38 provinces, 200m aggregate population, capped agents, regional stock/price, government reserves/imports, disaster API and seeded event roll |
| `js/region_capacity.js` | `b5d4b4104e41e21347384b6ede01a00f24608863` | 200m default population and active-agent bounds |
| `js/state.js` | `bd2e02fcce1ad68d91cd29a4bc6018f42d894429` | Persist player province (default DKI Jakarta) and migrate older saves |
| `js/land.js` | `1e9f6821add88839c37f2a883c66a15a18f0f474` | Regional commodity quotes for player trade |
| `js/economy.js` | `85d2eb97f1f47967a3256b800137c3cbd7655e86` | Regional coconut producer quotes; direct retail baseline remains protected |
| `js/day.js` | `b620cb97936c684d9b6aec73812a04ec9324d04d` | Daily national economy tick and government ledger memo |
| `index.html` | `0038ce026e6280a05a0594cf77bd6d037504d495` | Load national economy engine |
| `dunia-simulasi.html` | `b41063f6a4e89c0eecb95a00870a9fc06d36f8b7` | Country/province dashboard and player-region selector |
| `tests/national-economy.test.js` | `51708b895b9ad04bdd0225279aba44ca08c6784d` | Population, locality aggregates, agent cap, disaster price and reserve tests |
| `.github/workflows/targeted-regression.yml` | `deda0462db8b7eac612ea31bb052d7e1e696316b` | Add national economy test to Node regression job |
| `docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md` | `0e7888e58dd10fefd0a7878b914dc8d238f68b60` | Full design, data provenance, formulas, policy settings and research backlog |
| `docs/NATIONAL_ECONOMY_RESEARCH_AND_IMPLEMENTATION_PLAN.md` | `396f8119a27c28803a215259ee71d06e9d609176` | Current implementation status and research gates |
| `docs/WORLD_SIMULATION_ENGINE.md` | `041bef2671f71765ae2d0060cfb9aa811df26790` | National aggregate simulation architecture and limits |
| `data/administrative_regions/*.csv` | See source blob SHAs in `data/administrative_regions/README.md` | 38 provinces, 514 kabupaten/kota, 7,285 districts, 83,762 locality records; loaded lazily |
| `data/administrative_regions/LICENSE*.txt` | See repository history | MIT attribution for normalized dataset and upstream source |

The national engine's initial implementation commit was `6385112255d088e0e5fa40f7ce0e99076b9cf6af`; later corrections added the administrative master loader, per-commodity monthly import cap and daily representative agent decisions. The regression suite validates the full locality CSVs, all province counts, actual code/name lookup and daily agent actions. The administrative CSV files and MIT license notices are stored in `data/administrative_regions/`.

## Test / CI status

- A new Node test-runner suite is present and included in the targeted workflow.
- Custom V8 runtime smoke executed against the GitHub-fetched source and imported CSV blobs: 38 provinces, exact 200m population, 1,132 active agents, 60 commodities, master totals 416/98/7,285/75,252/8,496/14, all per-province counts matching the master, actual Lampung locality code/name lookup, name search and daily agent decisions. All 12 checks passed.
- Deterministic control comparison: a Lampung paddy shock moved its quote from Rp10,000 to Rp13,960, while DKI Jakarta matched the no-shock control at Rp9,916 exactly. Government reserve release occurred.
- Separate 30-day all-province paddy drought scenario confirmed imports executed exactly up to the 10% monthly demand cap per commodity (20,000 index units in the test scenario).
- Static syntax checks passed for eight modified JS/test files and inline scripts in `index.html` and `dunia-simulasi.html` (three inline scripts total). The targeted workflow definition includes both `tests/background-economy.test.js` and `tests/national-economy.test.js`.
- **The Node test-runner suite and GitHub Actions are not yet verified as completed green.** Do not claim full CI or the full Node test file passed until a completed run is available.
- Existing historical green runs listed elsewhere in this document do not validate this new country model.

## Immediate next steps

1. Verify CI run for the latest test commit; inspect the first failing command and its logs if red.
2. Confirm all 38 population weights and administrative count totals through automated assertions; fix any mismatch before extending the feature.
3. Reconcile/import authoritative locality population and household data. Candidate `dhanyyudi/wilayah-id` documents Dukcapil Semester I 2024 population/household/density/area but has 83,529 village-level records and 7,282 districts, so its code coverage must be reconciled with the 83,762/7,285 administrative master before use. Prodeskel public page is also incomplete relative to the full master.
4. Replace equal-share locality population estimates and category demand indexes with physical per-capita monthly demand per commodity, province and household/industry/institutional segment; preserve rice-vs-paddy and feed-vs-food definitions.
5. Add physical production and interprovincial shipment flows; logistics reroute intent is not yet a freight shipment. Then reconcile government procurement, reserve storage losses, imports, tax revenue and public ledger.
6. Benchmark mobile performance with 38 × 60 aggregates and 1,000–5,000 active agents. The locality CSVs are loaded only on the dashboard, not during normal game ticks.

---



## Latest maize validation and source metadata correction (2026-10-28 15:47 UTC)

- GitHub Actions run **40719342746** passed on test commit `05220f710fa645f43b04dcb2334747ee049060b0`: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40719342746. It includes assertions for official maize balance projection values, one-tonne source arithmetic discrepancies, and the corrected feed-industry source metadata.
- The feed-industry source is now titled *Pemanfaatan Jagung Lokal oleh Industri Pakan Tahun 2024*, Vol. 6 Tahun 2025, reference data year 2024, with a 2025 projection in Table 26. The alternative ~8.25 Mt value in the Pusdatin bulletin is a different industry purchase/absorption projection series; keep the method/vintage difference explicit rather than treating these as same-method observations.
- Latest docs include the exact balance table, source arithmetic audit, BPS production moisture-basis values, and Library DOCX caveats. Current branch head should be verified from the API before the next coding session; latest code/test SHA is `05220f710fa645f43b04dcb2334747ee049060b0`, and subsequent commits are documentation-only.


## Last-100-commit audit and current branch checkpoint (2026-10-28 15:48 UTC)

- Reviewed exactly the latest **100 commits** on `feat/production-tier-taxonomy`, newest `d35d2aa11ece3f429fa9edca838ae90d2c0bbb96` and oldest `e2c70cf75c97b989d77de28c1f346c4298827dab` (2026-10-28 14:59–16:00 UTC). The history is heavily concentrated on national-data/provenance additions, documentation/audit updates, tests/CI, accounting/HPP, and market/NPC/region capacity; no map/peta-related commit appears in this 100-commit window.
- Current branch HEAD at the latest repository check: `d35d2aa11ece3f429fa9edca838ae90d2c0bbb96`. Latest code/test validation: GitHub Actions run [40721447743](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40721447743) passed after adding the UTL oil-palm test; it includes the UTP and UTL benchmark guards, 13/13 Node test-runner subtests, and standalone/browser regression commands. Latest test commit: `c0fc586ad53552a6e4b78da3ec5704d39a328558`; subsequent commits are documentation-only.
- The latest 100-commit window shows that some commits are very small follow-ups to fix test harnesses, record provenance, or reconcile a source; use the current runtime/test files and latest handoff rather than assuming every individual commit independently completes a feature.
- The current default branch HEAD is `fc2f908b309b9864e8b24737f3b5f848f32d1392` (revert accidental default-branch market-engine change). No changes were made to `main` during this session. Continue only on the feature branch and keep map files untouched.
- Open evidence gates: the two feed-industry projection series (~8.25 Mt in Kementan Pusdatin vs 8,844,096 t from Ditjen PKH/SiJagung/Table 26) remain method/vintage-distinct, and Table 26 monthly-average prose has a 9,998 t/month arithmetic discrepancy. Maize moisture-basis and official projected balance are documented; final realized balance remains null. The UTP broiler discrepancy is partially reconciled by BPS Peternakan Dalam Angka 2025 Table 8.3.10, but the original SEP Table 2.10 image is still not visually verified. UTL oil-palm Table 4.2 and exact remaining UPB/UTL rows remain open. No Tier 1–4 economic model was promoted from rough Library scenarios.


## Latest maize balance/source-metadata test verified (2026-10-28)

- GitHub Actions run [40719342746](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40719342746) passed on test commit `05220f710fa645f43b04dcb2334747ee049060b0`. It includes the three Node test-runner suites (13/13), the standalone Node/browser regression commands, maize production source metadata, the official Table 5.6 projected balance fields, and the 1-tonne arithmetic discrepancy assertions.
- Runtime source metadata now correctly names the feed-industry projection source *Pemanfaatan Jagung Lokal oleh Industri Pakan Tahun 2024* (Direktorat Pakan Ditjen PKH, Vol. 6 Tahun 2025; data/reference year 2024), not the shorthand title “Buku Jagung 2025.” Its Table 26 2025 projection is 8,844,096 t from SiJagung. The separate ~8.25 Mt figure in the Pusdatin bulletin is from the industry purchase/absorption projection series. Keep the two as distinct methodology/vintage projections; status remains unresolved until comparable definitions are confirmed.
- The official Bapanas/Kementan 2025 balance projection is now stored separately from the final BPS 2025 production observation. Published projected ending balance is 5,133,909 t; the table has three 1-tonne arithmetic differences preserved in `arithmeticAudit`. `maizeNationalBalanceEstimate2025` remains null because no final realized balance is claimed.
- Research next: resolve or formally retain the feed-industry projection conflict, then continue the queued UTP broiler Table 2.10 visual reconciliation, UTL oil-palm income definition, and remaining UPB/UTL table extraction. The BPS livestock publication page is discoverable but currently returns 403 on direct page open; do not claim Table 2.10 visually verified until the original PDF or a verifiable mirror is actually inspected.


## Maize feed-projection arithmetic discrepancy added (2026-10-28)

- Found an additional source-internal arithmetic mismatch in Ditjen PKH Direktorat Pakan's *Pemanfaatan Jagung Lokal oleh Industri Pakan Tahun 2024* (Vol. 6, 2025), Table 26: quarterly projections sum to 8,844,096 t, but the prose monthly average says 727.01 thousand t. The annual total / 12 is 737,008 t/month, a 9,998 t/month gap. Runtime `maizeNationalDemand.sources.feedIndustryDemand2025.sourceArithmeticAudit` preserves both source prose and derived average; tests assert the discrepancy.
- Source title and source scope are now exact in runtime and documented in register/audit/plan. The 8.25 Mt versus 8.844096 Mt industry-only projection conflict remains unresolved due different source series/methodology; do not sum the figures or substitute either for all-channel feed demand.
- New code commit `a807fc5cae0eb9103662f63f46b7d2759d2aaa10` and regression commit `87ce13e51b7bf147ccc13f18aa6154107311b010` are verified by GitHub Actions run [40720183267](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40720183267): success, 13/13 Node subtests and the standalone/browser regression commands green. The monthly-average audit assertions passed.


## UTP broiler benchmark corroboration added (2026-10-28)

- New source found: BPS *Peternakan Dalam Angka 2025*, Table 8.3.10, printed p.122 (official metadata release 2026-01-09: https://www.bps.go.id/id/publication/2026/01/09/50771bc6f5761886458558ba/livestock-in-figures-2025.html). A public mirror exposes the table text: https://id.scribd.com/document/1009902102/Peternakan-Dalam-Angka-2025-Menurut-Bps.
- Table reports 2024 UTP broiler per 5,000 final-stock heads: production Rp152,008.05k, cost Rp126,445.06k, published income Rp25,563.00k, feed cost Rp81,754.62k (64.66%). Production minus cost is Rp25,562.99k, just Rp0.01k below reported income. This conflicts with the earlier SEP Table 2.10 transcription (cost Rp126,445.08k, income Rp28,639.72k), strongly suggesting the earlier transcription is wrong or from a different cell/column. The original SEP PDF image has not yet been visually checked; keep that gate open.
- Added research-only `REAL_ECONOMIC_DATA.utpBroilerBenchmark2024`, with the earlier transcription conflict and original-image verification status explicit. Added `tests/utp-broiler-benchmark.test.js` and CI step `Run UTP broiler benchmark provenance and arithmetic guard`. Code commit `0edc4d65ea560dff8d5b985ab36de8e71f2722b7`; test commit `59de34416f69c2dc1231bee765856104c68a7f5c`; workflow commit `5fbde4584ce867a4e88e4eef59fa95874d0569e`.
- Verified: GitHub Actions run [40720950707](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40720950707) passed after the regex correction; the UTP benchmark test printed PASS, the 13 Node test-runner subtests passed, and the standalone/browser regression commands passed. Do not use the benchmark as a Tier 1–4 production recipe.


## UTP benchmark test harness follow-up (2026-10-28)

The first CI run for `tests/utp-broiler-benchmark.test.js` failed only at its source-URL assertion because the regex contained a double-escaped dot (`/bps\\.go\\.id/`), matching literal backslashes rather than hostname dots. Corrected to `/bps\.go\.id/` in commit `d85940ddc3ad8f864ef158420cbbf15142653ecb`. This was a test assertion escaping error; the runtime source URL itself is the official BPS publication page. Check the workflow run for the correction before claiming the new suite passes.


## Library notes review scope and precedence (2026-10-28)

- Library inventory lists three primary DOCX files: `data game.docx`, `harga komoditi.docx`, and `data peternakan dan pertanian.docx`, plus prototype screenshots. Targeted semantic queries were used to retrieve economy, prices, farm cost/yield, and gameplay assumptions; this was **not** a page-by-page audit of every long DOCX section. If future work depends on a section not covered by those queries, search/read that exact section before using it.
- `data game.docx` contains legacy ad/IAP/IAA-heavy progression and large macro-economy assumptions. Those are historical design material, not the current implementation priority or official economic evidence. `harga komoditi.docx` contains illustrative margin assumptions (e.g. 25% NPM for mining) and scenario-level Coin/Rp examples; do not treat them as validated source statistics. `data peternakan dan pertanian.docx` contains broad ranges across mixed source years and locations; use only as hypothesis/reference until each farm cost, yield, price stage and margin is backed by a specific source.
- Current owner-locked coconut benchmark values and current repo contracts take precedence over conflicting illustrative Library numbers. Keep the user's whole-coconut retail benchmark and es-kelapa economics unchanged; no coconut values were altered in this work.


## UTL oil-palm source arithmetic added to runtime (2026-10-28)

- Added `REAL_ECONOMIC_DATA.utlOilPalmBenchmark2024` from BPS SEP 2024 Table 4.2, UTL oil palm per 100 trees: production Rp25,143.89k; cost Rp13,218.16k; published income Rp12,046.95k; productivity 12,443.49 kg/100 trees. Source note mentions rounding and incomplete cost/subsidy imputation, but does not explicitly reconcile the differences.
- Listed components sum to Rp13,212.48k (Rp5.68k below published cost); production minus cost is Rp11,925.73k (Rp121.22k below published income). Values and deltas are stored separately; this is research-only and not a Tier 1–4 recipe. Original table image is still not visually verified.
- Added `tests/utl-oil-palm-benchmark.test.js` and CI step; commits will trigger a new workflow. Verify the latest run before claiming this benchmark test passes. Source mirror: https://id.scribd.com/document/1007237393/hasil-survei-ekonomi-pertanian-sep-2024-nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebun. Official publication metadata: https://www.bps.go.id/id/publication/2025/01/24/52f47865afe337fd047404a8/hasil-survei-ekonomi-pertanian-sep-2024-nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html.


## UTL benchmark CI verified (2026-10-28 16:00 UTC)

GitHub Actions run [40721447743](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40721447743) passed. `tests/utl-oil-palm-benchmark.test.js` printed PASS; the three Node test-runner suites passed 13/13, and the standalone Node/browser regression commands passed. UTL oil-palm values remain research-only with cost-component gap (Rp5.68k) and income gap (Rp121.22k) preserved; source note mentions incomplete cost/subsidy imputation but does not explicitly reconcile the figures. Original table image verification is still open.


## Official-source visual/text reconciliation update — broiler and UTL oil palm (2026-10-29)

- Re-opened the official BPS SEP 2024 crop/estate PDF from the BPS download endpoint and visually inspected printed page 32 / Table 4.2 for UTL oil palm. The image confirms production Rp25,143.89k, cost Rp13,218.16k, income Rp12,046.95k, productivity 12,443.49 kg per 100 trees and listed cost components. Mark image verification complete; the source arithmetic gaps remain open (component sum Rp13,212.48k, Rp5.68k below cost; production minus cost Rp11,925.73k, Rp121.22k below published income). Do not call these gaps “rounding only”: the note mentions rounding and unestimated cost/subsidy imputation but does not specifically reconcile the values.
- Opened the official BPS SEP 2024 livestock PDF directly and inspected its extracted text for Table 2.10 (printed p.23, PDF page labelled P40). The original PDF text confirms the earlier values exactly: production Rp152,008.05k, cost Rp126,445.08k, published income Rp28,639.72k per 5,000 final-stock heads. The arithmetic mismatch is therefore present in the official PDF's text layer, not merely a later secondary transcription. Screenshot rendering of this page timed out, so visual image verification remains open. The later BPS *Peternakan Dalam Angka 2025* values (cost Rp126,445.06k; income Rp25,563.00k) are a separate publication series that reconciles within Rp0.01k; preserve both and do not silently overwrite either source.
- Runtime provenance and regression tests updated to represent these distinct verification states. This is research-only; no Tier 1–4 recipe or game economy parameter is promoted. Latest verified regression before this metadata-only adjustment: Actions run [40721447743](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40721447743) passed the UTL benchmark test, 13/13 Node test-runner subtests and standalone/browser regression commands. A fresh workflow is required to validate these latest edits.


## BPS income-definition gate — UTL oil palm and UTP broiler (2026-10-29)

The official BPS SEP 2024 technical notes define “income” as the difference between production value and production cost (official crop/estate PDF, PDF page P23, lines 759–760 in the extracted text). Therefore the UTL Table 4.2 printed income Rp12,046.95k differs from the derived production-minus-cost Rp11,925.73k by Rp121.22k, a real unresolved source discrepancy, not something we can explain solely by rounding. The table image is now visually verified; retain the printed value and the derived value separately. The listed cost components sum to Rp13,212.48k, Rp5.68k below published cost Rp13,218.16k. BPS also notes some cost/subsidy imputations were not estimated; whether that explains either gap is not established.

For UTP broiler Table 2.10, the official PDF text layer confirms production Rp152,008.05k, cost Rp126,445.08k, income Rp28,639.72k per 5,000 final-stock heads. Under BPS's own income definition, derived income is Rp25,562.97k, leaving a Rp3,076.75k mismatch. The official table image still could not be rendered due repeated timeout. Later BPS *Peternakan Dalam Angka 2025* uses cost Rp126,445.06k and income Rp25,563.00k, which reconciles within Rp0.01k; retain both publications independently and do not silently correct the earlier table. No game/Tier parameter is changed.


## Current continuation checkpoint — 100-commit review and livestock regression (2026-10-29)

- Re-read the latest 100 commits on `feat/production-tier-taxonomy`; current HEAD at audit start was `4542f168564d6303e5983b0075cbdd77ba002adf`. The reviewed range spans 2026-10-28 to 2026-10-29 and contains no map/peta work. Other branches remain untouched; never work on `main`.
- Current verified workflow: GitHub Actions run [40792046198](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40792046198), on test commit `91a196490a005f47fc84f09819281878860db7b6`, passed. It ran 13/13 Node test-runner subtests; UTL and UTP benchmark guards; all listed standalone Node tests; browser smoke; and gameplay, finance/payroll, legacy-save and corrupt-save E2E tests. This verifies that commit, not necessarily later documentation-only HEAD commits.
- Three earlier CI failures were triaged from logs rather than inferred: (1) UTL test expected the old visual status after the official Table 4.2 image was verified; (2) UTP test expected outdated wording for the original Table 2.10 caution; (3) related UTP provenance assertion failed while source metadata was being updated. Current UTL and UTP benchmark tests now pass in run 40792046198. Preserve this audit trail; do not revert the updated source verification states.
- Source status: UTL oil-palm Table 4.2 image is verified against the official BPS PDF, but cost components still total Rp13,212.48k vs published cost Rp13,218.16k (-Rp5.68k), and published income Rp12,046.95k differs from production minus cost Rp11,925.73k (+Rp121.22k). The official BPS technical note defines income as production minus cost, so this gap remains unresolved.
- UTP broiler Table 2.10's original official PDF text layer was verified, but image verification remains open. Original published production/cost/income are Rp152,008.05k / Rp126,445.08k / Rp28,639.72k; arithmetic income is Rp25,562.97k, gap Rp3,076.75k. Later *Peternakan Dalam Angka 2025* reports cost Rp126,445.06k and income Rp25,563.00k, reconciling within Rp0.01k. Keep the publication records separate; do not silently overwrite or promote to a Tier recipe.
- Next research task: continue the queued extraction of remaining UTP livestock tables and relevant UPB/UTL tables from the official BPS SEP 2024 livestock publication, with exact printed page, product class, unit/denominator, reference period, cost components and income definition. Search snippets or a secondary mirror alone do not satisfy verification. If official PDF access/image rendering is blocked, record the blocker and leave the table out of runtime rather than inventing values. Then resolve the maize feed projection method/vintage conflict. Do not promote research-only benchmarks into the 60-commodity Tier 1–4 model without matched primary evidence.


## Continued work — 100-commit audit and UTP cattle data gate (2026-10-29)

- Rechecked the latest 100 commits on `feat/production-tier-taxonomy`; the range begins at `15a081e92bc76599e4e8682de42e7734fe1bb762` and reaches `7f64e61101e2` (100th listed commit). The newest commits update livestock source verification, BPS income-definition discrepancies, and regression status. No map work is in scope.
- Prior green workflow [40792046198](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40792046198) passed at test commit `91a196490a005f47fc84f09819281878860db7b6`; it does not include the new cattle benchmark dataset/test added in this continuation.
- Added `REAL_ECONOMIC_DATA.livestockBenchmarksUtp2024` for BPS *Peternakan Dalam Angka 2025* Tables 8.3.1–8.3.3: beef cattle, dairy cattle and meat buffalo, each per head. Official publication metadata is verified, but the PDF endpoint timed out and the numeric table transcription came from a public mirror. Data is marked research-only with `official_catalog_confirmed_secondary_table_transcription_not_primary_pdf_verified`; original table images are not verified.
- Arithmetic gates are explicit: beef cattle production minus cost differs from reported income by +Rp0.01 thousand and component sum exceeds reported cost by Rp0.01 thousand; dairy component sum is Rp0.01 thousand below reported cost; buffalo component sum is Rp106.65 thousand below reported cost. Do not smooth, overwrite or promote these values to Tier recipes.
- Added `tests/utp-livestock-benchmarks.test.js` and a CI step in `.github/workflows/targeted-regression.yml`. The GitHub Actions run triggered by the test/CI commits is now green: run [40857528843](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40857528843), commit `92fcef854c2219d1c68a51c7d3fc4b786296409f`. The UTP cattle benchmark step and all subsequent standalone Node/browser E2E steps completed successfully. This verifies that tested code commit; latest HEAD is documentation-only commit `8a7ed1716aa244d22fd150fdce653778cc9a4d7c`.
- Next task: visually verify official BPS tables 8.3.1–8.3.3, investigate the buffalo cost-component gap, then continue remaining UTP/UPB/UTL tables. If official PDF retrieval remains blocked, document that blocker and do not claim primary-source visual verification. Afterwards revisit the maize feed projection method/vintage conflict. Continue on this feature branch only; never modify `main` or map files.


## Regression result — UTP cattle benchmark guard (2026-10-29 10:27 UTC)

- Workflow [40857528843](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40857528843) completed successfully on code/test/CI commit `92fcef854c2219d1c68a51c7d3fc4b786296409f`.
- New step `Run UTP cattle benchmark provenance and arithmetic guard` passed. The full workflow also passed the market/NPC/inventory Node test-runner suite, UTL and UTP benchmark guards, all standalone Node tests, browser smoke and all listed browser E2E suites. Logs include accounting, tier-chain, transformation, double-entry, harvest, coconut benchmark, finance, household stock, payroll, real-economy data, rice, maize, unit-economics and world-simulation tests.
- Latest branch HEAD after documentation updates is `8a7ed1716aa244d22fd150fdce653778cc9a4d7c`; the latest commits after the tested SHA are documentation-only. No local test run was performed in this environment; verification is from GitHub Actions.


## UTP benchmark dataset expanded (2026-10-29; new regression pending)

- Added Table 8.3.5 meat goat and Table 8.3.7 native chicken values to `REAL_ECONOMIC_DATA.livestockBenchmarksUtp2024.records`; expanded `tests/utp-livestock-benchmarks.test.js` to assert both aggregates, feed costs, component sums and deltas.
- Goat: production/cost/income Rp660.93k/Rp155.39k/Rp505.54k per head; listed components Rp155.38k (-Rp0.01k). Native chicken: Rp34.15k/Rp15.61k/Rp18.53k per head; derived income Rp18.54k (-Rp0.01k vs published) and component sum Rp15.62k (+Rp0.01k vs published cost).
- These remain secondary-transcribed, research-only figures; primary official PDF images are not verified. The previous green run 40857528843 verifies the prior 3-record version only. Wait for and inspect a new CI run triggered by code/test changes before claiming the expanded dataset passes.


## Expanded UTP livestock regression — green (2026-10-29 10:29 UTC)

- Workflow [40857810264](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40857810264) passed on expanded test commit `91e0e1cb5baa7f712199b9e020814b19aebab329`; code dataset commit `232901abd2415c6525ac8d2a90e35a28b66ea315` also has a successful workflow [40857792651](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40857792651).
- The test now covers five records: beef cattle, dairy cattle, meat buffalo, meat goat and native chicken. The new goat/chicken values, source gate, denominators and arithmetic deltas passed, along with the full existing Node/browser regression chain.
- This green result validates implementation/test consistency only. Official PDF table images remain unverified for all five records, and the buffalo cost-component gap remains Rp106.65 thousand. Do not treat green CI as proof of source accuracy or as authorization to promote the data to Tier recipes.
- Next: resolve primary PDF visual verification and buffalo component gap; then extract remaining UTP tables, followed by matched UPB/UTL evidence. If PDF access continues to time out, leave the gate open and continue with other primary-source tables.


## UTP laying-duck benchmark added — CI pending (2026-10-29)

- Added BPS *Peternakan Dalam Angka 2025* Table 8.3.8 to `livestockBenchmarksUtp2024.records.layingDuckPer1000Heads`: per 1,000 heads, production Rp140,316.23k, cost Rp75,420.46k, income Rp64,895.77k, feed Rp60,009.13k / 79.57%; listed cost components sum to published cost and production-minus-cost matches income.
- Added assertions to `tests/utp-livestock-benchmarks.test.js`. This new code/test revision supersedes the previous green run for five records; wait for the new GitHub Actions run before claiming the six-record dataset passes.
- Original BPS PDF table image remains unverified. This is not per-egg HPP or a Tier recipe; obtain egg yield, mortality, production period and source-backed denominator before calculating per-egg economics.


## UTP Manila duck and broiler page locator correction — CI pending (2026-10-29)

- Added `manilaDuckPerHead` from BPS *Peternakan Dalam Angka 2025* Table 8.3.9 (printed p.122): production Rp39.80k, cost Rp20.75k, income Rp19.06k, feed Rp15.56k / 74.98%. Production minus cost is Rp19.05k (+Rp0.01k reported-income delta); components sum to reported cost. Source remains mirror-transcribed, primary PDF image unverified.
- The publication TOC places Table 8.3.9 at p.122; corrected the following broiler Table 8.3.10 locator from p.122 to p.123 in runtime and added a regression assertion. This is a locator correction based on the TOC, not visual verification of the original broiler table.
- Latest green run 40858229396 covered the previous six-record dataset. The Manila-duck addition and page-number correction have new code/test commits; wait for the new workflow run before claiming the expanded set passes.



## CI follow-up — seven UTP livestock records and page QA (2026-10-29 10:34 UTC)

- Green workflow runs: [40858451709](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858451709), [40858426631](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858426631), [40858399187](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858399187). The latest test commit is `f0367036cb40b7d124a0119d1e4c288c5f89f6ee`; it verifies the new Manila-duck record and corrected broiler page metadata. Full workflow passed.
- The dataset now includes seven UTP records: beef cattle, dairy cattle, meat buffalo, meat goat, native chicken, laying duck (per 1,000 heads), and Manila duck. Every record stays `research_reference_only` because the source table figures are mirror-transcribed and original PDF images are not verified.
- Two interim workflow failures after the laying-duck insertion were caused by an extra closing brace in the runtime data object; the syntax correction is commit `2e4d7ca8c7318a55403a324b1efe72ed1095206d` and its full workflow passed in run [40858229396](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858229396). Preserve the failure/fix trail; do not hide it.
- Pagination QA: TOC lists Table 8.3.9 (Manila duck) at printed p.122; broiler Table 8.3.10 follows at p.123. Runtime and test now reflect p.123. This is a table-of-contents locator check, not visual verification of the table page.
- Remaining work: primary PDF image verification; reconcile buffalo's Rp106.65k component gap; continue remaining UTP/UPB/UTL tables; then return to maize feed-projection source-vintage/method conflict. No Tier recipe promotion, no main/map edits.


## Current HEAD and renewed 100-commit audit checkpoint (2026-10-29 10:35 UTC)

- Re-fetched the current latest 100 commits after the livestock implementation. Range: HEAD `ed19a1653438ddcdedf6b7adda4aaa20d492c3d4` (2026-10-29 10:34:37 UTC) back to `97d05155cb76e423eb055f03c3bbfbb5ddcf5f33` (2026-10-28 15:45:10 UTC). Themes include national maize production/demand/source-vintage QA, NPC market/economy regression, rice balance and semantics, livestock cost benchmarks, source provenance and CI/handoff corrections. The newest five commits are documentation checkpoints following a successful code/test run.
- Branch heads: `feat/production-tier-taxonomy` = `ed19a1653438ddcdedf6b7adda4aaa20d492c3d4`; `fix/core-auto-warung-accounting-ui` = `fc951b248eea487f09c8b683c782aff1dfc6c222`; `main` = `fc2f908b309b9864e8b24737f3b5f848f32d1392`. Work remains on the feature branch only; no map files changed.
- Latest green test run for current data/test implementation: [40858451709](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858451709), test commit `f0367036cb40b7d124a0119d1e4c288c5f89f6ee`. The new seven-record UTP livestock test and all existing regression/E2E steps passed. Latest HEAD commits after the test SHA are documentation-only.
- Source evidence gate remains open: the new cattle, goat, native chicken, laying duck and Manila duck records are secondary-transcribed from a public mirror of BPS `Peternakan Dalam Angka 2025`; official catalogue metadata is verified but original table images are not. Do not promote these to Tier recipes. Buffalo component sum remains Rp106.65 thousand below the reported total cost.
- Next work item: continue official primary-source table verification and remaining UTP/UPB/UTL extraction; if the official PDF remains inaccessible, record the exact blocker and proceed to other verifiable primary tables. Then return to the unresolved maize feed-industry projection method/vintage conflict. Maintain code + register + audit + plan + handoff updates for every data addition.


## Renewed 100-commit review and primary-source access attempt (2026-10-30)

- Re-fetched the latest 100 commits on feat/production-tier-taxonomy. Current HEAD at review start: 2aae7b164db94c3169cf54d7b86dc17e69e4ea57; oldest commit in this 100-entry window: 0225185302f3... (maize balance handoff). The newest 45 commits are the livestock evidence sequence (BPS UTP cost benchmarks, source/page corrections, regression gates and handoff updates); older entries cover maize national balance/feed projection arithmetic, rice demand, NPC market/inventory regressions and their CI fixes. Do not infer 100 commits = 100 completed tasks; several are successive documentation checkpoints or corrective commits.
- Rechecked Actions: full workflow run [40858451709](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/40858451709) is green for test commit f0367036cb40b7d124a0119d1e4c288c5f89f6ee; it covers the seven-record UTP livestock regression and existing Node/browser/E2E suite. HEAD is later than that test SHA but latest commits in the inspected range are documentation-only. Do not describe the current HEAD itself as a newly tested code SHA.
- Primary-source retry: official BPS catalogue for Peternakan Dalam Angka 2025 confirms catalogue 5301008, publication 05200.26001, release 9 Jan 2026, 19.34 MB. Official BPS catalogue page is searchable, but opening it returned HTTP 403 in the browser fetch; the BPS-hosted SEP 2024 livestock download endpoint timed out (HTTP 400 timeout on retrieval). No original table image was verified in this pass. Keep the seven later-publication UTP rows as secondary-transcribed research references; do not promote them to Tier data. This access failure is recorded, not interpreted as evidence the source data are false.
- Open arithmetic issue remains: meat-buffalo cost components total Rp427.32k against published cost Rp533.97k, a -Rp106.65k gap. Preserve the discrepancy; no inferred component should be added.
- Next concrete work: return to the maize feed-industry projection conflict already in runtime (8,844,096 tonnes versus rounded ~8.25 million tonnes), compare exact source tables, period, scope and method; maintain the existing null/reconciliation guard until resolved. In parallel, retry official livestock primary-table verification through an alternate BPS official delivery route only if it yields the actual PDF/page image. No map or main edits.


## Maize feed-industry projection reconciliation — primary PDFs inspected (2026-10-30)

- Opened the official Kementan Ditjen PKH PDF, Pemanfaatan Jagung Lokal oleh Industri Pakan Tahun 2024, Vol. 6 Tahun 2025: https://ditjenpkh.pertanian.go.id/storage/master/file/8EG4sdWw_2025_Buku_Jagung_%281%29.pdf. Table 26 (printed p.44 / PDF page 53) reports 8,844,096 t as the 2025 SiJagung-reported industry-need projection; the quarterly totals sum exactly to that annual total. The prose says 727.01 thousand t/month, but annual/12 = 737,008 t/month, a preserved 9,998 t/month discrepancy.
- Opened the official Kementan Pusdatin Buletin Konsumsi Pangan Vol. 16 No. 1 Tahun 2025: https://satudata.pertanian.go.id/assets/docs/publikasi/Buletin_Konsumsi_Pangan_Smtr1-2025-Ok.pdf. Printed p.32 / PDF page 36 describes approximately 8.25 Mt for feed factories and approximately 5.36 Mt for independent/self-mixing farmers; Figure 5.4 (printed p.35 / PDF page 39) labels the factory figure as a series of industry purchases/absorption, not the same Table 26 SiJagung-reported need projection.
- Derived comparison: 8.844096 Mt - 8.25 Mt = 0.594096 Mt. Separately, 8.25 Mt + 5.36 Mt = 13.61 Mt, only 7,000 t above the bulletin's rounded 13.603 Mt feed-use total. This is a consistency check on rounded series, not proof of exact equivalence. Runtime now labels the series distinction explicitly and retains the residual/rounding status instead of treating the two factory projections as interchangeable.
- Runtime/test commits: data 5d96a3461c33a5daca26b5ec866aa71db01d162d; regression guard ceed808abbe6a0f05bfc31d5c369cb0c853497a2. Wait for the full GitHub Actions workflow before calling the new guard green. Do not change the official national total-demand projection or the separate 2025 balance values.


## CI result — maize projection-series guard (2026-10-30)

- GitHub Actions run [41009050507](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41009050507) completed successfully at test commit ceed808abbe6a0f05bfc31d5c369cb0c853497a2. The node-regression job passed, including tests/maize-national-demand.test.js and all later steps in that job.
- Preserve the preceding failure in run [41009037960](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41009037960): the data-only commit changed the runtime status before the test expectation was updated, so the old assertion correctly failed. The following test commit updated the expected status and added explicit checks for both source series and the 594,096 t / 7,000 t derived comparisons; that run is green.
- The CI pass validates code assertions and regression coverage, not the policy validity of the underlying projections. Keep both source figures, the source monthly-average arithmetic discrepancy and the 7,000 t rounded-series gap visible. Current documentation commits follow the tested code SHA; do not describe them as a separate code-test run.


## Final checkpoint after maize series fix (2026-10-30 05:35 UTC)

- Current pre-checkpoint HEAD observed after documentation updates: 24280cfb82a761ed363aa5499626ee65a472eca1. The renewed 100-commit window runs from this checkpoint window back to f2738450f48a7f01c8c281d80e9f8618b747c191; themes remain maize national balance/feed series, livestock UTP evidence, rice, NPC market/inventory/accounting regressions, and CI/handoff corrections. Branch heads at the latest branch query: feature 24280cfb82a761ed363aa5499626ee65a472eca1; accounting/UI branch fc951b248eea487f09c8b683c782aff1dfc6c222; main fc2f908b309b9864e8b24737f3b5f848f32d1392. Only feature branch was modified.
- Maize feed series source distinction is now encoded in runtime and tests: SiJagung-reported need projection 8,844,096 t versus factory purchase/absorption series about 8.25 Mt; independent/self-mixing feed about 5.36 Mt; combined rounded comparison 13.61 Mt versus rounded national feed need 13.603 Mt (7,000 t difference). Source Table 26 monthly prose remains discrepant by 9,998 t/month against annual/12. Do not erase these deltas.
- Latest relevant CI: run 41009050507 passed at test SHA ceed808abbe6a0f05bfc31d5c369cb0c853497a2. Run 41009037960 failed on the stale status assertion at the earlier data-only commit; the next test commit corrected it and the full node-regression job passed. The previous seven-record UTP livestock full regression passed in run 40858451709 at f0367036cb40b7d124a0119d1e4c288c5f89f6ee.
- No local test execution was possible in this session; GitHub Actions results above are the actual executed CI evidence. The latest code changes are tested by the relevant successful workflow; documentation-only commits after the test SHA are not separately tested as code.
- Next task: verify remaining UTP/UPB/UTL data against primary tables where access allows, preserve unresolved buffalo component gap (-Rp106.65k), then audit other unfinished source/implementation tasks from the current 100-commit window. No main or map changes.

## UTP livestock arithmetic guard expansion (2026-10-30)

- Current branch feat/production-tier-taxonomy reviewed through the latest 100 commits; the current audit window starts at 195c159b96a152f2fdf73d22bd4f6d4a1b75bbf2 and reaches back to a807fc5cae0eb9103662f63f46b7d2759d2aaa10. Themes include maize balance/feed demand, seven UTP livestock benchmark records, source-page corrections, UTL oil-palm, broiler source reconciliation, and prior rice/NPC/accounting regression work.
- Test commit 6e15b8691a88781923dcd2b798042ef297b41e22 extends tests/utp-livestock-benchmarks.test.js to check each record's component totals, component-vs-published-cost deltas, production-minus-cost, published-income deltas, and research-only status. All seven current UTP records are covered, including rounding deltas and the unresolved buffalo gap (-Rp106.65 thousand).
- CI run 41056766643 was in progress at the last check; do not report this new test as green until the run completes and its job result is inspected.
- Primary-source access was re-attempted: BPS's official catalogue confirms Hasil Survei Ekonomi Pertanian (SEP) 2024 Subsektor Peternakan, catalogue 5301012, publication 05200.25001, release 2025-01-24, file 8.14 MB. The official download endpoint timed out in retrieval, so the current UTP values remain secondary-table transcriptions from Peternakan Dalam Angka 2025; no primary-PDF visual verification is claimed. Preserve the quality gate and all reported/derived deltas.
- Next: inspect the new CI result, then continue primary-table verification only if the official PDF can be obtained. Otherwise record the access limitation and move to a source family that can be directly verified. No production runtime values, main, or map files changed in this task.
## CI result — UTP livestock arithmetic guard passed (2026-10-30)

GitHub Actions run 41056766643 completed successfully at test commit 6e15b8691a88781923dcd2b798042ef297b41e22. The node-regression job is green and has no failed steps. This verifies the new programmatic assertions across all seven UTP records; it does not resolve the buffalo -Rp106.65 thousand component gap or substitute for direct verification of the official primary tables. The official BPS SEP 2024 livestock PDF download still timed out during this retrieval. The following commits update existing documentation only; they are not separate code-test runs.
## Latest HEAD and refreshed 100-commit audit (2026-10-30 12:40 UTC)

- Actual feature HEAD: 642cb7ab39be633711c73006c34b81e7e9fa58f1. The latest 100 commits run from this HEAD back through 5fbde4584ce867a4e88e4eef59fa95874d0569e1. Branch heads verified: feat/production-tier-taxonomy = 642cb7ab39be633711c73006c34b81e7e9fa58f1; fix/core-auto-warung-accounting-ui = fc951b248eea487f09c8b683c782aff1dfc6c222; main = fc2f908b309b9864e8b24737f3b5f848f32d1392. Continue only on the feature branch; do not modify main or map files.
- Within the refreshed 100-commit window, themes are the maize national balance/feed-demand series, the UTP livestock benchmark evidence and CI fixes, BPS/UTL oil-palm and broiler source reconciliation, and the recent test/handoff commits. The older handoff checkpoint range ending at a807fc5... is historical and has now been superseded by this newer window.
- The latest test commit 6e15b8691a88781923dcd2b798042ef297b41e22 passed GitHub Actions run 41056766643 (node-regression, no failed steps). Later commits are documentation-only and have not been separately tested as code. Maize series guard passed run 41009050507. Historical failure 41009037960 was a stale expected-status assertion at the preceding data-only commit; the following test commit updated it and passed.
- Remaining evidence gate: the official BPS SEP 2024 livestock publication page is verified, but direct PDF retrieval timed out. UTP values remain secondary-table transcriptions and research-only; do not promote to Tier 1–4. Preserve the buffalo component residual of -Rp106.65 thousand and all rounding deltas. Next work should target a primary source that can be directly opened and verified, while separately retrying the BPS livestock PDF only if the access path changes.
- Work in this continuation changed one test file and four existing documentation files; no runtime data, production logic, main, or map files were changed. Do not rerun the entire broad audit immediately; use this checkpoint, inspect the next concrete source/implementation target, and update existing documentation after each work item.

## Current checkpoint — 100-commit review and next evidence gate (2026-10-31)

- Re-fetched the latest 100 commits on `feat/production-tier-taxonomy`. Actual HEAD is `80c9ddbd50e957b755ce3a89dd5fef3ac788e1a7`; the window runs back to `cf7bdffa9dae62afa409664ea75006c674ef12ce`. The previous checkpoint at `642cb7ab...` is stale and must not be used as current HEAD.
- Current branch heads observed: `feat/production-tier-taxonomy` = `80c9ddbd50e957b755ce3a89dd5fef3ac788e1a7`; `fix/core-auto-warung-accounting-ui` = `fc951b248eea487f09c8b683c782aff1dfc6c222`; `main` = `fc2f908b309b9864e8b24737f3b5f848f32d1392`. Continue only on the feature branch; do not change `main` or map files.
- The 100-commit window primarily covers the maize national balance and feed-demand scope audit; research-only UTP livestock benchmarks (cattle, buffalo, goat, native chicken, laying duck, Manila duck, broiler); BPS/UTL oil-palm and broiler income-definition/source reconciliation; and associated regression/checkpoint commits. The last ten commits are mostly handoff/audit checkpoint updates; avoid adding another checkpoint-only series without advancing a concrete task.
- Latest verified code regression remains UTP livestock arithmetic test commit `6e15b8691a88781923dcd2b798042ef297b41e22`, GitHub Actions run `41056766643` passed (node-regression job, no failed steps). Maize series regression commit `ceed808abbe6a0f05bfc31d5c369cb0c853497a2`, run `41009050507`, also passed. The current HEAD after those test commits contains documentation-only changes; do not imply those later commits ran the suite independently.
- Open primary-source gate: BPS catalogue entry for *Hasil Survei Ekonomi Pertanian (SEP) 2024 Subsektor Peternakan* is verified (catalogue 5301012, publication 05200.25001, released 2025-01-24, 8.14 MB), but direct PDF/table retrieval remains unavailable in the present path. A fresh search reconfirmed the official catalogue metadata, not the table values. Keep all seven UTP records `research_reference_only`, and preserve the buffalo component residual `-Rp106.65 thousand` plus all reported-vs-derived rounding deltas. Do not promote these to Tier 1–4 recipes.
- Next work: pursue a genuinely accessible primary table/source or switch to another official source family that can be directly inspected. Do not spend another cycle reprinting audit docs; any next commit should either advance source verification or implementation/tests. No production runtime logic, main, or map files changed in this checkpoint.


## New implementation — official 2024 livestock price series (2026-10-31)

- Added `REAL_ECONOMIC_DATA.livestockPrices2024` in `js/real_economic_data.js`, sourced from the directly accessible official PDF *Statistik Peternakan dan Kesehatan Hewan 2025*: https://ditjenpkh.pertanian.go.id/storage/master/file/DBAZgfzg_Buku_Statistik_2025_ISSN.pdf.
- Registered six 2024 national-average series with source table/page, market stage, units and regional high/low: live cattle producer Rp51,625/kg live weight; live broiler producer Rp22,067/kg live weight; producer layer egg Rp25,539/kg; consumer beef Rp135,290/kg; consumer broiler meat Rp37,277/kg; consumer layer egg Rp30,275/kg. Producer tables are 3A.1–3A.3 (printed pp.33–34); consumer tables are 3B.1–3B.3 (printed pp.35–37). These are historical annual averages, not today's prices or HPP recipes.
- Added `tests/livestock-prices-2024.test.js` and wired it into `.github/workflows/targeted-regression.yml`. The test is **not yet verified green** at the time this handoff text was written; fetch the workflow run for the latest commit, inspect logs, fix any assertion/source metadata mismatch, and only then record success.
- This new price source does not close the separate BPS UTP cost benchmark gate. Keep the seven UTP cost records research-only and preserve the buffalo -Rp106.65 thousand component gap. Do not touch `main` or map files.


## CI result — official livestock price regression green (2026-10-31)

GitHub Actions run [41184860562](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41184860562) passed for test commit `9d1e6f2f934f096d3671f0b743e6bf051bda8ef8`. The `node-regression` job completed successfully, including the Node test-runner suites, UTL/UTP benchmark guards, all standalone Node regression tests, browser smoke and E2E steps. Workflow commit `b514916441a1baf18953203769b2ea4b03087d1b` also passed run [41184868805](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41184868805). The test validates registered source metadata and six recorded values; it does not make these historical prices current market quotes or production costs.


## Final handoff checkpoint — 2026-10-31 after livestock-price CI

- Feature branch HEAD before this handoff-only update: `0e60b58582fd0a09f90858b7333981924a856264`. The refreshed 100-commit window at that point ran from `0e60b58582fd0a09f90858b7333981924a856264` back to `7ba5a8ee4b5ef1a8df4f45ad2db5b4e766c131ea`. Branch heads remain: feature branch `0e60b585...`, `fix/core-auto-warung-accounting-ui` = `fc951b248eea487f09c8b683c782aff1dfc6c222`, and `main` = `fc2f908b309b9864e8b24737f3b5f848f32d1392`. No writes to main or map files.
- Current code change: `js/real_economic_data.js` now registers six source-backed 2024 livestock producer/consumer price averages from the official Ditjen PKH PDF; `tests/livestock-prices-2024.test.js` validates all six records and provenance; `.github/workflows/targeted-regression.yml` runs the test.
- Verification: run 41184860562 passed at test commit `9d1e6f2f934f096d3671f0b743e6bf051bda8ef8`; workflow commit `b514916441a1baf18953203769b2ea4b03087d1b` passed run 41184868805. Both node-regression jobs completed successfully, including the full standalone and browser/E2E sequence. Four existing research/handoff documents record the data and test outcome. Documentation-only commits after the workflow run were not independently rerun, and no claim of local test execution is made.
- Remaining next task: primary-source verification of BPS UTP livestock cost tables is still open. Keep the seven UTP records research-only and preserve the buffalo -Rp106.65 thousand component residual. Next work should advance this source gate or a separate concrete implementation/test task; avoid another audit-only loop.


## Material-purchase recommendation cap correction (2026-11-01)

- Verified current feature-branch HEAD before editing: `b0f40e6ab00df9f61db2abe3324d4488d922ab5b`.
- Fixed `js/economy.js::materialPlan()`: the prior `Math.ceil(deficit / packageSize)` could recommend a full package that pushes ice, syrup, or cups beyond the stated 150% demand-stock target. The UI already promised to lock recommendations to zero when a whole package would exceed the cap; runtime logic now recommends only whole packages that fit, and zero when even one package would exceed the target.
- Added a regression case to `tests/accounting-inventory.test.js` for normal deficits, deficits smaller than one package, and near-cap inventory.
- Validation: GitHub Actions run [41319660049](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41319660049) passed on test commit `49fa8f605eac02c394d95b5328267e3d071bbbac`; the inventory-accounting suite and all configured standalone/browser regression commands completed successfully. No local test execution is claimed.


## External coconut purchase input validation (2026-11-02)

- Re-verified feature branch after the prior change; prior branch HEAD was `becfc127a766b5a1df45eb42a034b8821945910c`.
- Found that `buyKelapaLuar()` displayed an HTML `max="200"` limit, but `confirmBuyKelapa()` enforced only `qty > 0`. The UI limit could be bypassed by manually entering more than 200 units; `parseInt` also silently truncated fractional quantities.
- Updated `js/economy.js` to require a whole-number quantity from 1 through 200 before any cash, inventory, monthly allowance, or ledger mutation.
- Added `tests/accounting-inventory.test.js` coverage for invalid inputs (0, negative, 201, fractional, empty, nonnumeric) and both valid boundaries (1 and 200).
- Validation status for this new change: awaiting GitHub Actions run. Do not claim it passed until the workflow reports success. The previous run validates the preceding stock-cap change only, not this new quantity validation.


### CI follow-up — coconut purchase boundary regression (2026-11-02)

- The first workflow run for the quantity-validation test, [41407054903](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41407054903), failed in the new test fixture, not in the production validation logic: the valid maximum case (200 coconuts at Rp5,000 each) had only Rp100,000 cash, so the game correctly rejected the purchase for insufficient funds. The test incorrectly expected the purchase to succeed.
- Corrected tests/accounting-inventory.test.js to fund valid boundary cases with Rp1,100,000, enough to exercise both 1- and 200-unit success boundaries while retaining separate invalid-input/no-mutation checks.
- Test fixture correction commit: 11777f82d0d42fb80705412d10d4db840008b167. CI must be checked again for this commit before recording the quantity-validation regression as green. Do not interpret the failed run as a production-code failure or claim the updated test has passed before its workflow completes.


### Manual warung package validation (2026-11-02)

- Further review found buyManual() used parseInt() and clamping, so a fractional entry such as 1.5 was silently accepted as 1 package, and malformed entries were silently converted to zero. This was inconsistent with explicit package-count input semantics.
- Updated js/economy.js to reject empty, non-integer, negative, nonnumeric, and over-1,000 package counts before any cash, inventory, cost, or ledger mutation. Added regression coverage for all three package fields in tests/accounting-inventory.test.js.
- CI follow-up: the first funded-boundary correction still had a stale expected-cash assertion based on the old Rp100,000 fixture. Corrected it to use the new Rp1,100,000 fixture in commit a3b68bb4949fc1c4e77bfef511208576f0eb7dba. Check the latest Actions run for this commit and report the actual outcome; earlier failures are test-fixture assertion failures, not evidence of a runtime defect.


### Manual package parser regression follow-up (2026-11-02)

- Review of the first manual-quantity patch found the integer regex was over-escaped, which would reject valid numeric package counts. Corrected the regex in js/economy.js and added a positive-path regression test confirming one ice sack correctly deducts Rp20,000 and adds 40 portions with the corresponding inventory value.
- Code commit: 15b1fe5f176e3442a562b882cb0e2ea9ed88112d. Positive-path test commit: cda3d9457d3c3f8bd7ff6769b558c7ee6b00a4f7. Check the latest targeted-regression workflow before marking this set green. Earlier failed runs included an outdated cash expectation and must not be represented as successful verification.


### Verified CI result — purchase quantity validation (2026-11-02)

- The latest relevant GitHub Actions runs have now completed successfully: [41408456408](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41408456408) for the corrected manual package-count parser and [41408467203](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41408467203) for the positive-path test. The funded coconut boundary test also passed in [41408370039](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41408370039).
- Regression coverage now includes rejection without mutation for malformed manual warung package counts across ice, sugar, and cup fields; valid one-package purchase; invalid coconut quantities; valid coconut quantities at 1 and 200; and the 150% stock-target package recommendation rule.
- This verifies those targeted regressions only; it does not mean all economic flows or unit-economics integrations are complete.


### Coconut sale confirmation integrity (2026-11-02)

- `confirmSellTengkulak()` previously trusted the revenue value captured when the modal was opened and did not revalidate that stock still existed or remained in the young-coconut sale class at confirmation time. A stale or externally invoked confirmation could therefore credit proceeds for stock no longer available or use an outdated/inflated amount.
- The function now rechecks current stock quantity and `stockClass()` at the transaction boundary, recomputes revenue from current ordinary/super quantities and `DATA.priceTengkulak`, and rejects invalid revenue before posting HPP or sales.
- Added tests for stale modal revenue (should use current stock price) and disappeared stock (should make no ledger/cash/revenue mutation).
- Code commit: `30b79e4744f4b99b04a522983544bf9121c45483`; tests commit: `ed51535a87e7e1992ca2e36b91ca4d3bc2f80c71`. GitHub Actions validation is pending; check the newest run before treating this fix as verified.

- Follow-up during review: the daily sales-revenue accumulator still referenced the stale modal argument after revenue was recomputed. Corrected it to record `saleRevenue` in `S.dayLog.sales.tengkulakRev` in commit `463b59d1f35a05f2b9d1de915ae61d79c53c46ad`. This should be validated by the newest CI run, not only the earlier run for the initial sale-confirmation patch.


## Recommended material purchase confirmation guard (2026-11-03)

- Follow-up implementation after the coconut sale confirmation fix: `buyRecommended(k,g,c)` previously trusted package counts captured when the recommendation modal opened. A stale modal or direct call could therefore buy more whole packages than the current 150% stock target permits.
- The function now accepts only safe integer package counts in the supported 0–1,000 range, recalculates `materialPlan()` at confirmation time, and rejects the transaction if any requested count no longer matches the current allowed recommendation. Rejection occurs before cash, inventory, cost balances, or ledger mutation.
- Added regressions for a stale/over-cap ice package count (must leave all transaction state unchanged) and a valid current plan of three ice, syrup, and cup packages.
- Code commit: `f88608774d9a2b8b84fe80eb04f084b5464e005f`. Test commit: `11d290f900e72cdc488bbe7b0e8b8844e58b1c7a`.
- CI verification is pending for the new test commit. Check the targeted-regression workflow and inspect its job result before marking this guard green. No changes to `main`, `peta.html`, or `js/map_engine.js`.


### CI result — recommended material purchase guard (2026-11-03)

- GitHub Actions run [41555723532](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41555723532) passed at test commit `11d290f900e72cdc488bbe7b0e8b8844e58b1c7a`.
- The `node-regression` job completed successfully. Steps passed include Node test-runner suites for market/NPC/inventory accounting, UTL/UTP source and arithmetic guards, and all standalone Node regression tests.
- This confirms the stale recommended-package rejection and valid current-plan purchase tests pass in CI. It does not establish that all unit-economics flows are integrated or that all business costs are fully recognized.
- Handover documentation update follows the tested commit; this documentation-only commit is not a separate code-test run.


## Reject incomplete business HPP component sets (2026-11-03)

- Found an accounting-integrity defect in `recordBusinessCogs()`: it filtered malformed component amounts out and still posted the remaining valid components. That could understate HPP and overstate the margin while appearing to be a complete cost posting.
- Updated the helper to validate the entire component array before mutating daily COGS, expenses, per-account totals, or ledger. Empty arrays, missing account names, non-finite amounts, and negative amounts now reject the posting; valid zero-cost components are omitted from journal lines, while all positive components are recorded.
- Added regression tests for malformed mixed component sets (ensuring no partial posting), empty input, and a complete four-component HPP posting with balanced debit/credit totals.
- Code commit: `1f481b96c29fce83e4b583f720dff26e4863370b`. Test commit: `cdc1eb712d00eb28d201efdf6dabbe8bf9d6d586`.
- CI must be checked for the test commit before this fix is marked verified. Scope is deliberately limited to preventing partial HPP ledger entries; it does not yet make the whole sale flow atomic if a caller supplies invalid data after changing stock. Continue with transaction-level prevalidation/rollback and full unit-economics integration.


## Transaction-level HPP guards for sales (2026-11-03)

- Continued from the incomplete-HPP component validator. The previous change rejected malformed HPP inside recordBusinessCogs(), but sale functions could still consume stock or post revenue without checking whether HPP had actually been recorded.
- Added businessCogsComponents() / businessCogsTotal() as shared validation logic. trySellEs() now previews coconut cost and validates/posts all four distinct cost components (coconut, ice, sugar, cup) before changing the sale's material counts or recording revenue. The normal coconut consumption/transfer still records its separate inventory movement.
- trySellWhole() now refuses to sell if the unit HPP is non-finite or non-positive, and requires the HPP posting to succeed before reducing stock or recording revenue. The open-coconut spoilage path also aborts if its HPP posting is rejected. Tengkulak and market sales now stop if a positive stock-value HPP posting fails.
- Regression coverage added for invalid ice-cost data blocking an es-kelapa sale without changes to cash, stock, warung material quantities/costs, daily sales, or journal; and for zero-valued whole-coconut HPP blocking stock depletion and revenue.
- Code commits: f90349216370c387a1d0321a65751dc4d0f6d8ce and 474ac4914ca990cdd009ff445e503c9706727417. Test commits: 9e308cdc25d9cca000d827835d640a4e7212d277 and 27fe7e04ff327e7f2b3478e09af31fa30a6561b4.
- The early runs [41610578005](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41610578005) and [41610600604](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41610600604) failed on intermediate commits: the first test commit had not yet included the subsequent code guards and its invalid-cost fixture correction. The corrected test commit [27fe7e04](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/commit/27fe7e04ff327e7f2b3478e09af31fa30a6561b4) passed run [41610607131](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41610607131). The node-regression job completed successfully, including the accounting/market/NPC suite, all UTL/UTP source and arithmetic guards, and all standalone Node regression tests. No local test execution is claimed.
- Remaining risk: HPP is posted before takeCoconut() in the es-sale path based on a synchronous preview; this is deterministic in the current single-threaded game flow, but a future asynchronous transaction system should replace this with an explicit transaction/snapshot boundary. Continue next by verifying CI and auditing every recordBusinessCogs() call site for unchecked returns. js/unit_economics.js remains not fully integrated. No changes to main, peta.html, or js/map_engine.js.


### Verified transaction-level HPP regression and follow-up (2026-11-03)

- Run 41610607131 passed at test commit 27fe7e04ff327e7f2b3478e09af31fa30a6561b4. This run verifies the updated inventory-accounting tests and all configured source/arithmetic guards plus standalone Node tests.
- A call-site scan of js/economy.js found six occurrences of recordBusinessCogs(): the definition and five transaction/spoilage call sites. All five call sites now check the HPP posting result before proceeding with sale-state mutation; no unchecked call site remains in that file.
- Next implementation focus: harden zero/invalid inventory valuation at the remaining wholesale channels and continue wiring js/unit_economics.js into actual transaction flows. Do not claim unit-economics integration complete. Avoid map files and main.


## Reject wholesale sales with invalid inventory valuation (2026-11-03)

- Follow-up from the sale HPP call-site audit: tengkulak and market sale functions previously skipped HPP posting when the recorded coconut inventory value was zero, but still credited revenue and cleared inventory. A positive quantity with zero recorded inventory valuation is now rejected before HPP, revenue, or stock mutation.
- Added regression coverage for both young-coconut tengkulak sale and mature-coconut market sale with zero inventory value. Tests assert no cash, stock, COGS, revenue, or journal changes.
- Code commit: 13ffa189a97558c919e2db326ef88431abcf91ad. Test commit: 489b787571d12a18fb42d238589a553adeac78c0.
- GitHub Actions verification is pending for the new test commit. Check the newest workflow and inspect any failures before marking the guard green. No local test execution is claimed. No changes to main, peta.html, or js/map_engine.js.


## Reject invalid sale prices before HPP posting (2026-11-03)

- Continued transaction-boundary hardening after CI passed for the zero-inventory-valuation guard. Found that retail es-kelapa and whole-coconut sales could continue to HPP/inventory mutations with invalid or zero sale prices; `earn()` normalizes invalid amounts to zero, which could leave costs recognized without valid revenue. Mature-coconut market sales also needed explicit finite-positive proceeds validation before HPP posting.
- Added preconditions: es-kelapa price and whole-coconut price must be finite and > 0; market sale quantity must be a positive safe integer and calculated revenue finite and > 0. Invalid values reject before HPP, stock, or revenue mutation.
- Code commit: 65541d9ebc36e45749a5c0362efb502e5207142c. Regression test commit: 9f95980596c3661f872081599199e9abe65eded8. New tests cover NaN es price, zero whole-coconut price, and NaN market price, asserting no cash, inventory, COGS, sales or journal mutation.
- CI run for the test commit must be checked before marking this guard green. No local test execution is claimed. No changes to main, peta.html, or js/map_engine.js.

 
## Expense amount validation guard (2026-11-04)
 
- Fixed `spend()` in `js/economy.js` so negative, non-finite, and nonnumeric expense amounts are rejected before cash, ledger, expense totals, inventory-purchase totals, or daily cash-out values change. Previously, a negative amount could increase cash and malformed values could be silently converted to zero.
- Added regression coverage in `tests/accounting-inventory.test.js` for negative values, NaN, positive/negative infinity, and nonnumeric strings; each case asserts no accounting mutation.
- Validation status: targeted CI is pending for this code/test change. Do not claim it passes until the workflow run completes.
- Latest prior retail/market sale-price validation CI passed: run [41625233466](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41625233466).
- Next: continue auditing cash-in/cash-out and production transaction entry points for malformed values, then integrate unit-economics forecasting only where it can be connected to a real UI/transaction flow without double-counting HPP.

## Live unit-economics integration for es kelapa (2026-11-05)

- `js/unit_economics.js` is now loaded by `index.html` before `js/economy.js`, making the existing unit-economics engine available to the actual browser transaction layer.
- `js/economy.js` now runs `validateEsUnitEconomics()` during the es kelapa sale pre-posting phase. The validator uses the current sale price, coconut input cost, ice, syrup, and cup unit costs to calculate a one-unit HPP consistency result before `recordBusinessCogs()` mutates accounting state.
- The integration is deliberately a validation/consistency gate, not a second accounting posting. Actual inventory depletion and HPP remain owned by the existing transaction code, preventing double-counting.
- Added regression coverage confirming a live es kelapa sale succeeds through the unit-economics guard and that an invalid sale price remains rejected without creating an additional HPP or revenue entry.
- CI must be checked for the latest code/test commits before claiming this integration passes.


## Live unit-economics CI verification (2026-11-06)

- The three workflows for the live es-kelapa unit-economics integration completed successfully: code run [41972480008](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41972480008), index/script-loading run [41972484114](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41972484114), and regression-test run [41972489953](https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/41972489953). Each completed with conclusion `success` on the `node-regression` job.
- This verifies the current es-kelapa unit-economics integration on GitHub Actions. No local test execution is claimed.
- Next implementation target: extend the same calculation/validation layer to the next existing real transaction flow, beginning with whole-coconut sale, while preserving single-owner accounting for HPP/inventory and avoiding duplicate journal posting. Do not touch main, peta.html, or js/map_engine.js.


## Whole-coconut live unit-economics integration (2026-11-06)

- `js/economy.js` now validates the existing whole-coconut sale against `js/unit_economics.js` before any spoilage, HPP posting, inventory mutation, or revenue posting.
- The calculation uses the recorded whole-coconut unit inventory cost as the buy-side input cost and the current `DATA.wholePrice` as the sale price. It is a validation layer only; existing HPP/inventory posting remains the single accounting owner.
- If an opened coconut has remaining WIP cost, that spoilage event remains separate and is not folded into the whole-coconut unit sale calculation.
- Added regression coverage for a successful whole-coconut sale and for invalid sale price rejection with zero accounting/inventory mutation.
- Code commit: 17b3abc18244f19f2a9ff0402b80625d6c6bd9af. Test commit: 04fe922e48d30fd8d5007eb3d2d8a1bde4382a9b.
- GitHub Actions verification is required before marking this integration green. No local test execution is claimed. No changes to main, peta.html, or js/map_engine.js.


## Old-coconut market live unit-economics integration (2026-11-08)

- `js/economy.js` now validates the existing `sellPasar()` transaction against `js/unit_economics.js` before HPP, inventory, and sales posting.
- The market sale uses the recorded whole-stock unit inventory cost as the input cost and the current `DATA.pricePasarTua` as the sale price.
- Existing accounting remains the sole posting owner; unit economics is a consistency/viability guard and does not duplicate HPP entries.
- Added regression coverage for a valid two-unit old-coconut market sale and invalid sale-price rejection with no accounting or inventory mutation.
- Code commit: 68e22ed1db56eb41b0247a31ab4dd810938107ed. Test commit: 8d09bcc86392b77658f50b4cfddbd2dac81e962c.
- The previous whole-coconut unit-economics test run `42255098490` completed successfully. This new integration requires its own GitHub Actions verification.


## Young-coconut → tengkulak live unit-economics integration (2026-11-08)

- `js/economy.js` now validates the existing `confirmSellTengkulak()` transaction against `js/unit_economics.js` at the confirmation boundary, after current stock/revenue/inventory valuation validation but before HPP, cash revenue, and stock mutation.
- The validator uses the weighted current tengkulak sale price across ordinary/super young coconuts and the recorded inventory unit cost. It is a consistency/viability guard only; the existing accounting path remains the sole owner of HPP and revenue posting.
- The confirmation continues to recompute proceeds from current stock quantities rather than trusting the stale modal revenue argument.
- Added regression coverage for successful sale with a deliberately stale modal revenue and for invalid current tengkulak pricing. Both cases verify that HPP/inventory/cash mutation is blocked or correctly posted at the transaction boundary.
- Code commit: `33ca395d0df9a7797bd930b58c1aa4d4a71fd43e`.
- Test commits: `7988b56ed77956b076eb7755d95572dd39358e14` (initial regression) and `96602049d9f4322e8d2946649fd1551119e010fc` (harness correction). The latest test setup then pins the stock-class fixture in `3849b4ab557c6f06455742db4d77434fa8d59083`.
- Run `42465125512` exposed a pre-existing test-harness omission (`stockClass` undefined); run `42465207865` verified the harness correction. The latest regression run `42465291779` is still in progress at handoff time.
- GitHub Actions verification is required before marking this integration green. No local test execution is claimed.


### CI closure — coconut sales unit-economics coverage (2026-11-08)

- Young coconut → tengkulak regression run **42465291779** completed **successfully** on test commit `3849b4ab557c6f06455742db4d77434fa8d59083`.
- The earlier harness correction run **42465207865** also completed successfully.
- The old-coconut market implementation run **42423351369** completed successfully; its regression run initially exposed the same test-harness stock-class dependency and was corrected in the subsequent harness work.
- Therefore the four active coconut sales paths now have automated unit-economics coverage at the transaction boundary: es kelapa, whole coconut, old coconut → market, and young coconut → tengkulak.
- No local test execution is claimed; verification is through GitHub Actions.
- No additional sales function exists in `js/economy.js` requiring the same coconut unit-economics guard. The next implementation should therefore move to the next real production/processing transaction flow rather than duplicating validation.


## Live agricultural commodity processing accounting (2026-11-08)

- Continued from the coconut unit-economics closure by auditing the next real processing transaction: `js/land.js::processCommodity()`. This is an actual UI/runtime path for the cabai and jagung test commodities; `js/commodity_transformation.js` had previously been only a planning/calculation library.
- Found a material accounting gap: cultivated commodity stock had quantity but no carrying-cost ledger, and `processCommodity()` consumed raw stock and posted product revenue without recognizing the raw inventory cost as HPP. Distribution cost was also recorded in the day log without reducing cash.
- `js/state.js` now initializes `S.landSystem.inventoryCost` as the carrying-value map for interchangeable agricultural inventory.
- `js/land.js::plantCommodity()` now records cultivation cash as work-in-progress/business purchase rather than immediately expensing it. Each new agricultural plot stores `wipCost`.
- `js/land.js::harvestCommodity()` transfers the plot WIP cost into finished agricultural inventory carrying value using the shared weighted-average valuation helpers. Existing legacy inventory without valuation remains explicitly valued at zero rather than receiving an invented cost.
- `js/commodity_transformation.js` now exposes pure weighted-average helpers for unit cost, inventory consumption, and inventory receipts. These helpers validate before mutation and are reusable for future Tier 1–4 processing.
- `js/land.js::processCommodity()` now:
  1. validates recipe/input/output/cost values;
  2. computes raw-input carrying cost with weighted-average valuation;
  3. runs the existing unit-economics engine as a pre-posting consistency/viability guard;
  4. validates HPP components before mutation;
  5. records conversion cash as a business purchase;
  6. posts HPP exactly once for raw inventory + conversion cost;
  7. charges distribution as an actual cash outflow;
  8. consumes raw inventory carrying value and records finished-product revenue.
- The implementation intentionally does not invent a real-world price. The processing prices remain game parameters in `js/commodities.js`. BPS SEP 2024 provides empirical context for production-cost structure, including separate production-cost components for coconut, while the BPS producer-price series is a distinct source for producer prices. citeturn308297search12turn308297search0
- Accounting design follows the inventory principle that inventory cost includes purchase/conversion costs and that carrying cost is recognized as expense when the related inventory is sold/consumed. IAS 2 also supports weighted-average costing for interchangeable inventory. citeturn799436search0turn799436search12
- The transaction boundary also follows the project's existing rule that invalid/insufficient values must be rejected before state mutation. This is consistent with the Qur'anic principle of accurate measurement and the Sahih Muslim requirement for truthfulness and disclosure in transactions. citeturn319491search1turn871515search0
- New tests:
  - `tests/commodity_transformation.test.js`: weighted-average unit cost, consumption, receipt, and invalid-input guards.
  - `tests/commodity-processing-runtime.test.js`: actual `processCommodity()` execution with HPP, cash, inventory carrying value, conversion cost, distribution cash, and insufficient-cash atomicity checks.
- GitHub Actions verification is required before this work is marked green. No local test execution is claimed.
- Important limitation: legacy agricultural inventory created before the new carrying-value ledger may have quantity but zero recorded cost. The runtime deliberately does not invent historical cost. Such stock must be re-harvested/rebuilt under the new valuation path or receive a documented migration rule later. Butuh riset lanjutan untuk a defensible historical-cost migration policy.
- No changes to `main`, `peta.html`, or `js/map_engine.js`.


## Finished-goods inventory boundary (2026-11-08)

- Continued the live processing work by correcting a deeper accounting boundary in `js/land.js::processCommodity()`: processing must create finished goods inventory, not automatically sell the output.
- `js/commodities.js` now gives the active test outputs stable IDs and output units: `sambal_cabai_250g` and `jagung_bakar`.
- `js/state.js` now maintains `finishedInventory` and `finishedInventoryCost` separately from raw agricultural inventory.
- `processCommodity()` now:
  - consumes raw agricultural quantity and carrying value;
  - pays conversion cash;
  - capitalizes raw carrying value + conversion cost into finished-goods carrying value;
  - records distribution as an actual cash outflow;
  - does NOT recognize COGS;
  - does NOT create revenue;
  - leaves finished goods available for a later sale/distribution transaction.
- This establishes the intended accounting chain: raw inventory -> processing/conversion -> finished-goods inventory -> later sale -> COGS + revenue.
- The existing `AgroUnitEconomics.calculate()` call remains a pre-posting economic consistency/viability guard. It does not itself post accounting entries.
- The test fixture was updated so `tests/commodity-processing-runtime.test.js` verifies 10 sambal packages with Rp105,000 carrying value after consuming 2.5 kg of cabai with Rp5,000 raw carrying value plus Rp100,000 conversion cost; no COGS or revenue is recognized at production time.
- CI verification is required before declaring this checkpoint green. No local test execution is claimed.
- Next implementation target: build the finished-goods sale transaction against `finishedInventory`/ `finishedInventoryCost`, with weighted-average COGS, revenue validation, and no stale-price mutation. Do not bypass this inventory boundary by restoring auto-sale behavior.


## Finished-goods sale transaction (2026-11-08)

- Implemented js/land.js::sellFinishedCommodity() against finishedInventory and finishedInventoryCost.
- The transaction validates product identity, positive integer quantity, current sale price, weighted-average carrying value, and AgroUnitEconomics.calculate() before mutation; the sale price is read from current product configuration rather than trusted from stale UI state.
- Successful sales reduce finished quantity/value by weighted-average HPP, post HPP exactly once through recordBusinessCogs(), post revenue exactly once through earn(), and calculate gross profit as revenue minus HPP.
- Added a minimal sale button in the existing commodity-economics UI. No map files were touched.
- Regression coverage verifies 2 sambal packages sold from 10: carrying value Rp105,000 -> Rp84,000, HPP Rp21,000, revenue Rp36,000, gross revenue Rp36,000, plus zero-mutation rejection for invalid price and non-integer quantity.
- CI verification is required before marking this checkpoint green. No local test execution is claimed.
- Next target after CI closure: extend the same finished-goods transaction model to the next real Tier 1–4 production route.


## Raw agricultural commodity sale HPP boundary (2026-11-08)

- Hardened js/land.js::sellCommodity() so raw agricultural sales now consume the recorded weighted-average carrying value and recognize HPP exactly once before revenue/distribution posting.
- The sale rejects missing/zero inventory valuation, invalid current prices, invalid logistics, and insufficient cash for the distribution outflow before accounting mutation. The unit-economics engine validates the current sale price against the actual inventory unit cost.
- Gross profit is now explicit as revenue minus recognized HPP; distribution remains a separate operating cash expense rather than being folded into HPP.
- Added regression coverage for a 10 kg cabai B2B sale: inventory value Rp5,000 becomes HPP Rp5,000, revenue Rp250,000, distribution Rp100, and cash Rp1,249,900; invalid current price leaves all accounting/inventory state unchanged.
- This follows IAS 2's inventory principle that carrying amount is recognized as expense when the related inventory is sold, with weighted-average cost permitted for interchangeable inventory. citeturn576509search0turn576509search13
- CI verification is required before marking this checkpoint green. No local test execution is claimed.


## Transaction-order hardening after finished/raw commodity sale CI (2026-11-08)

- Current branch HEAD before this follow-up: `89642ef0784374a11687c76f203e04b745a29cf2`; the latest raw-sale regression workflow **42487589712** on `6edbe0ad8a39327a3cd3de2031218530ec606703` completed successfully. Finished-goods sale workflow **42487394236** also completed successfully.
- Hardened `js/land.js` sale ordering so HPP validation/posting succeeds **before** finished-goods or raw agricultural inventory/market state is mutated. This removes the previous rollback-dependent ordering at the transaction boundary.
- Added a regression that forces `recordBusinessCogs()` to fail and verifies a finished-goods sale leaves cash, quantity, carrying value, COGS and gross revenue unchanged.
- No map files, `main`, or unrelated economy paths were changed.
- Next target: extend this transaction-atomicity test pattern to raw agricultural sale and processing receipt, then continue to the next real Tier 1–4 production route.
## Transaction atomicity hardening — raw sale and processing receipt (2026-11-08)

- Verified the previous transaction-order hardening on the actual branch: HEAD advanced to 7e37128d870113aaec07f75eada4bc6f984539c0; targeted regression runs 42488720700 (sale ordering) and 42488722934 (HPP-failure regression) both completed successfully.
- js/economy.js::spend() now rejects insufficient cash before ledger/day-log/cash mutation. This closes a broader invariant used by the production and sale transaction paths.
- js/land.js::processCommodity() now validates the finished-goods receipt (addInventoryCost) before any cash or inventory mutation. Raw inventory and finished-goods state are committed only after the conversion/distribution cash steps have passed.
- js/land.js::sellCommodity() now completes the distribution cash step before raw inventory/market/revenue mutation. The transaction no longer intentionally leaves revenue/inventory changes behind when the distribution spend itself rejects.
- tests/commodity-processing-runtime.test.js now covers finished-goods sale HPP failure with zero mutation; raw agricultural sale HPP failure with zero mutation; and processing receipt failure with zero cash/raw-inventory/finished-inventory/ledger mutation.
- Code commits: deddf4a10a961b8a8bac2ff9dbf1af263b7cf065, d48e5340803a4dfbc31a4ada01aaab5f31ba7fa7.
- Test commit: b63bf533498aded0fde27c00373d48d8b47f6052.
- GitHub Actions for these new commits must be checked before marking the checkpoint green. No local test execution is claimed.
- Next implementation target after CI closure: move from transaction-atomicity hardening to the next real Tier 1–4 production route, while preserving weighted-average inventory valuation, unit-economics preconditions, and single-owner HPP/revenue posting.

## Finished-goods HPP ordering correction — 2026-11-08

- Re-inspection of the actual `js/land.js` exposed a residual ordering defect in `sellFinishedCommodity()`: finished inventory was being mutated before `recordBusinessCogs()` even though the failure regression expected zero mutation.
- Corrected the order so HPP posting succeeds before finished-inventory quantity/carrying-value mutation.
- Strengthened the regression to also assert the ledger length is unchanged when HPP posting fails.
- Code commit: e1a3f31ebb1468772d2a9b692120b9bd8c2152b7.
- Test commit: 2a3e15798bd20fdd710d14b1d921e142352ca864.
- New GitHub Actions run must complete successfully before this checkpoint is considered green.


## Active Tier 1 → Tier 4 processing routes (2026-11-08)

- The live processing boundary now requires each active processed-product definition to declare `inputTier`, `outputTier`, and a stable `routeId`. `js/land.js::processCommodity()` rejects incomplete, out-of-range, non-forward, or unnamed routes before any cash/inventory mutation.
- The two currently executable test routes are:
  - Tier 1 `cabai_merah` → Tier 4 `sambal_cabai_250g` (`cabai-merah-to-sambal-250g`).
  - Tier 1 `jagung` → Tier 4 `jagung_bakar` (`jagung-kering-to-jagung-bakar`).
- `js/commodities.js` now carries the route metadata. This is a gameplay contract, not a claim that all real-world processing chains are only Tier 1 → Tier 4; additional Tier 2/Tier 3 intermediate routes still require explicit recipes, quantities, cost evidence, and tests before activation.
- Added regression coverage for the complete jagung route: raw weighted-average carrying value → conversion/distribution cash → finished-goods inventory → later sale → weighted-average HPP + revenue. The test also proves an invalid Tier route is rejected without mutation.
- Code commits: `844dfb1f2adb900d2a41a60ade10c47c686b7b9f` and `6e36b9c48d83c773ba87960e68f99de0bfa9c097`.
- Test commit: `5cd77d2deb37d1f257b6f9dc1a46eba96a2db9b3`.
- GitHub Actions verification is required before marking this route green. No local test execution is claimed.
- Next implementation target after CI: add the next evidence-backed intermediate Tier 2/Tier 3 route rather than adding more generic hard-coded Tier 1 → Tier 4 shortcuts.


## Tier 2 price-stage evidence contract (2026-11-08)

- Continued the Tier 2/Tier 3 route investigation without inventing distributor prices. `js/market_chain.js` now has an explicit `distributionMarket` stage for coconut, red chili, and corn; its value remains `null` with `type:"missing"` because no source currently in the repository verifies the relevant distributor/wholesale buyer-seller transaction.
- Added a separate `officialSnapshots` series for Bapanas January 2026 producer observations: dry shelled corn Rp5,810/kg and curly red chili Rp24,578/kg. These are explicitly tagged `stage:"producer"` and must not be copied into Tier 2.
- Source: Bapanas national monthly producer-price dataset, https://data.badanpangan.go.id/datasetpublications/3iw/rata-rata-harga-pangan-bulanan-produsen-nasional. The dataset records January 2026 producer observations; it does not establish distributor purchase prices.
- Preserved existing game parameters and owner-verified coconut prices. The new official snapshot is a separate historical observation and does not overwrite current game balancing values or owner-protected coconut Rp13,000.
- `tests/market_chain_contract.test.js` now asserts exact January 2026 values, producer-stage labels, and null Tier 2 distributor prices for all three market-chain rows.
- Code/data commit: `f484c947ac5bb573855e33814ac3c52c45406f47`.
- Test commit: `66518f9110f59a04caba154eeabfe3678649085d`.
- CI verification is pending. No local test execution is claimed.
- Next: obtain a matched Tier 2 transaction series (commodity grade, region, unit, month, seller/buyer stage) before activating distributor stock transfers. Candidate sources include PIHPS market-type observations and official market/distribution datasets, but their market type must be checked rather than assumed to be wholesale.


## Tier 2 contract regression correction (2026-11-08)

- Follow-up CI inspection: data commit `f484c947ac5bb573855e33814ac3c52c45406f47` passed workflow run `42495883611`; test commit `66518f9110f59a04caba154eeabfe3678649085d` failed run `42495889997`.
- The failed job completed the focused market/NPC/inventory Node test step successfully and failed only at the final standalone Node regression step. Inspection of the checked-in fixture showed the corn row lacked the newly required `distributionMarket` object, while the contract test iterates every row and dereferences that field. Coconut and chili already had it.
- Corrected `js/market_chain.js` by adding the same evidence-gated null Tier 2 distributor stage to corn. No price was invented and no producer/consumer observation was substituted.
- Fix commit: `46b66447fd075c7a46f06c5b789b6b8f6bad2d03`.
- CI for the fix must complete before this checkpoint is green. No local test execution is claimed.
- Research clarification: PIHPS FAQ defines its daily traditional-market survey as retail transactions between retailers and final consumers, and explicitly says sampled merchants sell for self-consumption rather than resale/grosir. Bapanas Panel Harga FAQ's listed wholesale-monitoring item is premium rice; it does not establish a matching wholesale series for red chili or dry corn. Thus the Tier 2 price fields for coconut, chili, and corn remain null. References: https://www.bi.go.id/hargapangan/Informasi/FAQ and https://dev-panelharga.badanpangan.go.id/faq.
- Next: verify the corrected commit's full standalone Node suite in CI, then search official provincial/market-induction datasets for commodity-grade- and transaction-stage-matched distributor prices. Keep Tier 2 disabled for a commodity until source metadata proves the buyer/seller stage, grade/moisture, region, unit, and period.


## Correction: official Bapanas wholesale-panel coverage (2026-11-08)

- Correction to the preceding Tier 2 note: the initial interpretation of the Panel Harga FAQ was incomplete. The full official FAQ does list **Cabai Merah Keriting at Pedagang Grosir** (Rp/kg) in its provincial-capital wholesale panel. It also lists **Jagung (Peternak Mandiri)** in the special out-of-capital wholesale monitoring table for Central Java and East Java. The FAQ additionally lists several other wholesale commodities. Source: https://dev-panelharga.badanpangan.go.id/faq (sections B and C; wholesale coverage and monitored locations).
- Therefore, Bapanas Panel Harga is a valid candidate primary source for a regional wholesale observation for curly red chili and for the specifically scoped independent-farmer corn channel in Central/East Java. It is not yet a valid numeric observation in the repository: the public `/harga-grosir` page returned a maintenance notice during this check (2026-11-08), so no dated price values could be retrieved or verified.
- PIHPS traditional-market observations remain retail/final-consumer prices according to the BI FAQ and must not be substituted for wholesale transactions.
- Existing Tier 2 `distributionMarket.value` fields remain null until the Bapanas data page/API yields an observation with commodity, panel type, region, date, unit, and product/quality definition. For corn, retain the scope distinction: the documented wholesale panel is a special independent-farmer channel in Central and East Java, not a national distributor average.
- This correction supersedes the earlier sentence in this handoff claiming that the Bapanas wholesale panel only lists premium rice. That sentence was based on an incomplete FAQ snippet and was incorrect.
- Next: retry the official wholesale panel when service is restored; capture regional observations for cabai merah keriting and corn (Central/East Java only where listed), then separately assess whether the observed wholesale seller/buyer stage matches the game's Tier 2 distributor purchase. Do not infer a national value from the limited regional sample.


## Tier 2 wholesale panel scope encoded (2026-11-08)

- CI follow-up: the corrective corn fixture commit `46b66447fd075c7a46f06c5b789b6b8f6bad2d03` completed successfully in run `42496097582`. The earlier test-only commit `66518f9110f59a04caba154eeabfe3678649085d` remains failed; its failure is superseded by the corrected follow-up commit and successful run, not retroactively relabeled.
- Re-read the full Bapanas FAQ. It explicitly defines three panels (producer, wholesaler, retailer). The wholesaler list includes curly red chili at wholesale (Rp/kg), but does not include corn in the general provincial-capital wholesaler list. The separate out-of-capital special wholesale table lists corn (independent livestock farmer channel) only in Central Java and East Java. It lists chili in additional wholesale-market/STA/auction locations in West Java, Central Java, East Java, DI Yogyakarta, Banten and South Sulawesi. The FAQ says wholesale sites are selected large-volume wholesale sellers and do not sell retail. Source: https://dev-panelharga.badanpangan.go.id/faq, lines 35-48, 128-147.
- Added `MARKET_CHAIN_DATA.officialCoverage` in `js/market_chain.js`. These are coverage metadata only, not price observations. The numeric `observationValue` remains null. The chili coverage and special corn channel are separately scoped; corn must not be interpreted as a national general-distributor series.
- Added regression assertions in `tests/market_chain_contract.test.js` to distinguish official panel coverage from a numeric observation and preserve null prices until the actual data is retrieved.
- The official data page `https://panelharga.badanpangan.go.id/harga-grosir` displayed a maintenance notice when checked on 2026-11-08. No wholesale price values, dates, or regional observations were available to record. Thus Tier 2 prices remain null and the next data action is to retry the official panel or identify a documented downloadable/API export.
- New commits: market coverage metadata `0c54bfd87c983c24866f728908d80b4f44b42681`; test `5b1ba0c25322cc5c5b66cfd7a3cc0ac739d5acb5`. CI for these commits must be checked before marking this change green.


## Historical Bapanas wholesale observations captured (2026-11-08)

- New source discovery: Bapanas monthly report for November 2024, Figure 2, explicitly shows the national wholesale-panel average for the period 1–31 October 2024. The extracted report text records Cabai Merah Keriting at Rp23,900/kg and Jagung Tk Peternak at Rp5,850/kg. Source: https://badanpangan.go.id/storage/app/media/2024/Laporan%20Bulanan/11.%20FINAL%20LAPORAN%20NOVEMBER%202024.pdf (Figure 2; page 10 in the report extraction).
- Added both values to `MARKET_CHAIN_DATA.officialSnapshots` as `stage:"wholesale"`, period `2024-10`, `status:"official_historical_observation"`, with national-panel scope and the exact source label/channel.
- Chili is labeled `marketChannel:"pedagang_grosir"`. This is a historical national panel average, not a current regional distributor quote; it does not activate a live Tier 2 purchase price.
- Corn retains the exact label `Jagung Tk Peternak` and channel `jagung_tingkat_peternak`. Although the figure is headed Panel Pedagang Grosir, the commodity label is not equivalent to a generic wholesaler quote. Do not merge it into a general distributor series without a documented definition.
- Existing `distributionMarket.value` fields for coconut, chili, and corn remain null. Historical panel observations must not be treated as current runtime market prices or overwrite owner-protected coconut prices.
- Added regression assertions for exact values, period, stage, source label, and market channel in `tests/market_chain_contract.test.js`.
- Source cross-check: Bapanas FAQ defines separate producer, wholesaler, and retailer panels and the wholesaler as large-volume wholesale sellers who do not sell retail: https://dev-panelharga.badanpangan.go.id/faq. Kementan's linked wholesale dashboard currently renders zero values for the displayed 2026 national onion table, so it is not used as a numeric observation in this change: https://datanonkom.pertanian.go.id/master/harga/panel?level=grosir.
- Code and test commits are recorded in the current GitHub branch history. The new targeted regression workflow must complete successfully before this checkpoint is marked green. No local test execution is claimed.
- Next: expand the historical Bapanas wholesale series across adjacent months and commodities only where report figures explicitly identify the wholesale panel; then seek current regional observations. Keep runtime Tier 2 prices null until current, region/grade/unit-matched transaction evidence is available.


## Internal market price bands and sector volatility (2026-11-08)

- Owner clarified that historical price data may be used as internal game calibration; the player-facing market does not need to display source years. Historical provenance remains in research/handoff records for audit, while runtime prices are presented as simulated market values.
- Replaced the generic 50%-200% range applied to every commodity with differentiated sector price bands for all 60 catalog items. Existing `basePrice` remains the starting equilibrium/anchor; each item receives a floor, ceiling, elasticity, daily move limit, and volatility label.
- Initial internal balancing profiles: staple food 0.72–1.42× anchor; horticulture 0.52–1.82×; plantations 0.68–1.48×; fruit 0.58–1.68×; spices 0.62–1.62×; livestock 0.76–1.38×; fishery 0.55–1.72×; industrial crops 0.78–1.36×. Daily move limits and elasticity are also sector-specific. These are game calibration parameters, not claims that each individual commodity has a measured historical min/max series.
- `js/market_engine.js` now uses each commodity's own elasticity and daily movement cap when applying net buy/sell pressure and executed-price signals. All prices remain clamped within the commodity's floor/ceiling.
- Existing NPC background economy already generates demand and supply flows for all 60 items; its transactions now move each item according to its own volatility profile. Cross-player global pricing still requires a verified server-authoritative shared feed; browser-local NPC/player transactions are not represented as globally shared.
- Historical Bapanas wholesale observations remain in the internal reference series, but do not override the current producer/base anchors or become player-facing dated prices. Source series can be used to refine the profile factors as more comparable periods are collected.
- Added market-engine regression assertions for all 60 lower/upper bounds, positive bounded elasticity, differentiated volatility classes, and higher movement tolerance for perishable categories versus stable categories.
- Code commits: `50a6d719e1648b154153cb430ae847dfc3b185c5`, `2b40931496f27f2ce3e26d13fdd7785609657150`; test commit: `f73e67a15c6d714a92483e16ff455e7c0c24bbf9`.
- CI runs must complete successfully before marking the feature green. No local test execution is claimed.
- Next: build explicit producer/collector/wholesale/retail stage price bands where matching reference data exists, then connect actual player offers and NPC orders to a transaction/order-book contract. Do not silently collapse the market stages into one universal price.


## Player offers now participate in the daily producer-market price (2026-11-08)

- The owner clarified that price observations are internal simulation calibration; player-facing prices need not display source years. Research provenance remains in handoff/source notes, while the live game presents the current simulated quote.
- Added `S.marketTransactions` as a save-persistent, bounded queue (maximum 500 records) and `queueMarketTransaction()` validation in `js/state.js`. Only positive-quantity, positive-price buy/sell records at the producer stage are accepted.
- `js/day.js` now passes queued player transactions into `BACKGROUND_ECONOMY.tick()` before clearing the queue. NPC demand/supply and player trade flow therefore both affect the next daily price update. The save records player transaction count in `S.marketLastTick` for inspection. The market remains a local single-save simulation; no global cross-player market is claimed.
- `js/land.js` now derives raw-commodity B2B and retail quotes from the current market engine price, preserving each commodity's configured B2B/retail markup ratio relative to its base anchor. Confirmed B2B raw sales enter the producer-stage player flow; direct retail sales do not contaminate the producer market.
- `js/economy.js` now adjusts coconut farmer/collector quotes and collector/market sale prices relative to the kelapa producer-market anchor. Direct whole-coconut owner retail Rp13,000 and processed es-kelapa retail price remain outside the producer market feed; owner-locked retail semantics are preserved. The sale confirmation recomputes the dynamic quote and validates unit economics against that same quote.
- Player-side purchases from farmers create producer-stage buy pressure; purchases from collectors are not misclassified as producer transactions. Player sales to tengkulak/market create producer-stage sell pressure.
- Added regression coverage for queue validation, player buy/sell flow in price discovery, and the daily tick's queue handoff/clear contract.
- Implementation commits: state queue `3004c4be9dd5ae66ded038ec315ee037f9d18867`; daily integration `8ad57e099babb27dbc98b47f974dfafc44b94be6`, audit count `5ad04cac8034ccb7108bd960c8ee8a4d1c108a15`; land dynamic B2B/retail quote `4cf109c32ce9a465250d986e8423ab401ef435ed`; coconut quote/transaction integration `75828a4bf4a1a3e63431eaa5863a472c088d32bb`, validation correction `dbc5eed2c760bfbcf977b5337005c4c2bd44aeaa`; regression commits `48da6009edda42a092aa197db8d83eb898016931` and `98d31738f5c939801f4ca1808d5684f1726acd44`.
- CI must complete successfully before this checkpoint is green. No local test execution is claimed.

## Historical price snapshot syntax correction

- The first commits adding the historical Bapanas wholesale observations (`ee5aad7caa677145734463b7ba9d5f598f6f29a3`, `2536defd81af0bf33096275c90de19bd582d6707`) failed the final standalone Node step because a comma was missing between two entries in `officialSnapshots`. The earlier focused tests passed; the failure was a JavaScript parse error in `js/market_chain.js`, not a price assertion failure.
- Corrected the array separator in `2fd9e0f689458e99feeccb38f93f1147799fca9b`; CI run `42497230450` completed successfully. The failed historical runs remain recorded as failures and are not relabeled.


## Market profile parser correction and CI closure (2026-11-08)

- The first category-profile mapper used a block-bodied arrow callback but retained the old expression-bodied mapper's closing token (` })); `), causing `SyntaxError: Unexpected token ')'` in both `tests/background-economy.test.js` and `tests/market-engine.test.js`. The failure was in `js/commodities.js` line 74; all earlier test-runner suites preceding those files had passed.
- Corrected the map callback terminator to `});` in commit `ddaa8c500121e3a26ec5b9ad2b9d8a9ddd61e141`. GitHub Actions run `42497597448` completed successfully, including the full standalone regression step. This validates the price-band catalog, market engine sensitivity, persistent player transaction queue, dynamic raw B2B/retail quotes, coconut producer-market quote integration, and queue regression coverage as of that commit.
- Follow-up adjustment: raised the engine-wide hard ceiling for one daily price step to 25% so per-commodity daily movement caps (5%–15%) can actually govern. Previously a 10% global cap unintentionally limited the highest-volatility profiles. New engine/test commits: `eac3f00915f4edc6a12c8d1c60618c2d9a3bda36` and `ea416a403fa677653fba841f9a5e79776addce64`; CI is pending.

- Follow-up CI closure: engine max-step correction `eac3f00915f4edc6a12c8d1c60618c2d9a3bda36` passed run `42497656076`; the explicit per-commodity movement-limit regression `ea416a403fa677653fba841f9a5e79776addce64` passed run `42497660352`. Both workflows completed successfully. The last full regression after player-flow integration also passed run `42497597448`.


## Household-consumption source expansion (2026-11-09, continuation)

- Verified the official Badan Pangan Nasional 2025 provincial household-consumption dataset: “Rata-rata Konsumsi per Jenis Pangan Penduduk Indonesia Provinsi Update Tahun 2025”. It is province-depth, unit kg/kap/tahun, and describes average quantities actually consumed per capita. Source URL: https://data.badanpangan.go.id/datasetpublications/x1y/konsumsi-provinsi.
- Verified a second official Bapanas dataset at kabupaten/kota depth: “Rata-rata Konsumsi per Jenis Pangan Penduduk Indonesia Kabupaten Kota Tahun 2025”, also kg/kap/tahun. Source URL: https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota. This is the correct next source for replacing equal-share estimates at regency/city level where population mapping is available.
- The provincial page exposes 2025 observations for 38 provinces and commodity-level records; examples include Aceh 2025 rice 93.9 kg/capita/year, corn 0.6, cassava 4.9, sweet potato 1.5, potato 3.8, coconut 2.7, soybean 5.2, peanut 0.2 and mung bean 0.4. These values are source observations and must not be converted to game paddy/whole-coconut units without an explicit stage/unit conversion contract.
- The kabupaten/kota dataset similarly exposes 2025 observations. Its first records include Kepulauan Seribu and the Jakarta administrative cities, demonstrating that locality-level consumption can be sourced directly rather than inferred from provincial equal-split. Do not treat every administrative village/district as having an official consumption observation; the verified dataset depth is kabupaten/kota.
- Runtime source metadata was added to js/national_economy.js for both official Bapanas datasets. No synthetic values were inserted from these sources yet; existing synthetic demand and physical anchors remain unchanged until the numeric master is imported and reconciled.
- BPS non-household consumption remains metadata-only. The official 2025 publication covers rice, dry corn, sweet corn, cassava, sweet potato, soybean, peanut, beef/buffalo, chicken, eggs, fresh fish, shallot, garlic, chili, cooking oil, sugar, wheat flour and salt, but numeric extraction is still pending. Do not fabricate non-household quantities.
- Test guard added in tests/national-economy.test.js for source depth/unit/status. Static syntax should be rerun; full Node/GitHub Actions is still not claimed green until an actual workflow result is observed.

### Next implementation gate
1. Import the complete 2025 Bapanas provincial rows into a versioned CSV/JSON research master, preserving province code, source commodity, food group, value, unit, year and source URL.
2. Import the complete 2025 Bapanas kabupaten/kota rows into a second master; validate unique (region_code, commodity, year) keys.
3. Create an explicit game-commodity mapping table. Rice remains distinct from padi/gabah; coconut remains kg until a sourced kg-to-whole-coconut conversion is approved; broad categories such as “daging ruminansia” must not be split into sapi/kambing without a separate allocation source.
4. Extract BPS non-household numeric tables and reconcile household + non-household demand before using it as physical national requirements.
5. Only after those gates, connect physical demand to regional production, stock, reserve procurement/import and price formation.


## Bapanas 2025 consumption connected to runtime (2026-11-09)

- Official Bapanas national 2025 consumption data was no longer left as source metadata. The 28 leaf consumption observations from the national dataset are registered in `js/national_economy.js` as `bapanasNationalConsumption2025` and transformed by `bapanasConsumptionModel2025`.
- Runtime mapping modes are explicit: `physical` for game commodities with the same kg unit; `downstream_signal` for a downstream source such as rice feeding the paddy demand signal without pretending rice kg equals paddy/gabah kg; `category_signal` for broad source commodities that cannot legitimately be split into a specific game commodity; and `unit_conversion_pending` for coconut because Bapanas reports kg while the game commodity is whole fruit.
- Every one of the 28 source leaf records has a mapping mode and is applied to a runtime demand signal. Category-level observations influence all game commodities in that category; exact physical observations also create annual/monthly physical demand quantities.
- Daily national-economy demand now multiplies the existing behavioral demand by the Bapanas consumption-pressure signal. Therefore the data changes inventory depletion, unmet demand, reserve need and regional price formation; it is not merely stored for display.
- Tests added to `tests/national-economy.test.js`: all 28 source rows must exist with matching values/unit/year/source commodity and a non-inert mapping mode; runtime demand must show a Bapanas-derived pressure and physical demand must be positive.
- The national dataset is verified directly from Bapanas Open Data: 2025 values include rice 87.3, corn 1.5, cassava 10.9, sweet potato 4.0, potato 2.5, ruminant meat 5.1, poultry 10.5, eggs 7.7, milk 2.3, fish 23.1, coconut oil 0.2, palm oil 10.0, coconut 1.0, soybean 8.8, peanut 0.4, mung bean 0.3, sugar 8.4, vegetables 56.5 and fruit 39.1 kg/capita/year, plus the remaining leaf records in the runtime table. (https://data.badanpangan.go.id/datasetpublications/hez/konsumsi_nasional)
- Source definition: Bapanas states this dataset represents average quantities of main foods actually consumed per capita and uses kg/capita/year; it is not itself a production requirement dataset. (https://data.badanpangan.go.id/datasetpublications/hez/konsumsi_nasional)
- Provincial and kabupaten/kota Bapanas datasets remain the next localization layer. Their numeric observations are verified as official source pages but have not yet all been imported into the runtime; do not mark locality consumption as complete until those rows are connected and tested. (https://data.badanpangan.go.id/datasetpublications/x1y/konsumsi-provinsi ; https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota)

### Required next gate
1. Import the complete Bapanas 2025 provincial rows and apply the same runtime mapping contract per province.
2. Import the complete kabupaten/kota rows and use them to replace equal-share locality consumption where an official observation exists.
3. Extract BPS non-household numeric values and connect them to the same demand engine. BPS confirms its 2025 publication estimates consumption/use outside households for 18 staple commodities. (https://www.bps.go.id/id/publication/2026/06/12/162a342d33ebfe0f41a75487/konsumsi-bahan-pokok-nonrumah-tangga-2025.html)
4. Add regression tests proving a province-specific consumption shock changes only its local demand/price path and government reserve response.


## Bapanas runtime regression repair (2026-11-09)

- GitHub Actions run 42547663283 for test commit 5fb69e8f5b2961025557356056b7871bcf95c80a failed while loading `tests/national-economy.test.js`: 35 preceding tests passed, then Node VM raised `SyntaxError: Invalid or unexpected token` at `js/national_economy.js:110`. The root cause was a literal escaped newline (`\\n`) inserted between the physical-demand initialization and Bapanas row mapping, so the runtime script could not parse.
- Inspection also found two runtime initialization defects in the same province-state constructor: `consumptionPressure` and `consumptionCategoryPressure` were not initialized on the state object, and the category-pressure object was reset inside the commodity loop. Corrected the constructor to initialize both maps once and removed the per-item reset.
- Repair commit: `21de12ba199ec289400584de31b9daeb93e522f6` (`fix: initialize national consumption pressure runtime safely`). The repair only changes `js/national_economy.js`; no map files or default branch were changed.
- Workflow run `42547955803` for the repair commit was observed in progress at handoff time. Do not mark this integration green until its final conclusion is successful and all targeted Node suites complete. If it fails, inspect the first failing step/log rather than inferring from later skipped steps.


### Follow-up correction and regression isolation (2026-11-09)

- The first runtime repair commit `21de12ba199ec289400584de31b9daeb93e522f6` did not remove the literal backslash+n token. Run `42547955803` therefore still failed at parse time. This was corrected in `00660b63d8ae1c5a6b3711ca1cd4d28e38a42a6f`; its workflow loaded the national economy suite and reached 46 assertions, confirming the syntax error was gone.
- That run then exposed one test-isolation failure: `government reserve policy is bounded...` expected the default procurement share 0.05, but inherited the prior Lampung test's mutated shared game state where procurementShare had been set to 0. The test now resets `S` to a fresh named game before checking defaults.
- Test isolation fix commit: `904990dbfd0ea23ebd035408a333fe00e4d5b237` (`test: isolate government reserve policy defaults`). Workflow run `42548283611` is the verification gate; do not mark green until it completes successfully.


### Verified green national-consumption regression gate (2026-11-09)

- Final workflow run `42548283611` for test-isolation fix `904990dbfd0ea23ebd035408a333fe00e4d5b237` completed with conclusion `success`.
- The run completed the Node regression suites, UTL oil-palm benchmark source/arithmetic guard, UTP broiler and cattle benchmark provenance/arithmetic guards, official 2024 livestock price benchmark guard, and all standalone Node regression tests. This is the first verified green gate after the Bapanas runtime integration regression.
- Source review reconfirmed Bapanas provincial dataset metadata: 2025 release, province depth, unit kg/capita/year, annual update; page currently exposes 2018–2025 observations. Example 2025 Lampung leaf rows include rice 84.3, maize 1.0, cassava 12.4, sweet potato 3.5, potato 1.2, ruminant meat 4.2, poultry 8.0, eggs 7.6, fish 22.5 and coconut 1.2 kg/capita/year. These are per-capita actual-consumption observations, not production needs.
- The Bapanas kabupaten/kota 2025 dataset page exposes locality-depth observations and the same kg/capita/year unit. Full numeric extraction/import for all provinces and kabupaten/kota is still pending; do not describe either regional dataset as fully integrated into runtime yet. Source pages: https://data.badanpangan.go.id/datasetpublications/x1y/konsumsi-provinsi and https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota.
- Important data modeling constraint: preserve the source's 9-group hierarchy and distinguish aggregate group rows from leaf commodity rows. Never sum a group aggregate and its children together; doing so double-counts consumption. Use only leaf commodity rows for commodity-level demand, with aggregate group rows retained for reconciliation checks.

### Provincial Bapanas 2025 runtime ingestion (2026-11-09)

- Added a verified partial Lampung (province code 18) 2025 extract of 11 leaf observations. It is explicitly partial; no claim that all 38 provinces have been imported.
- Added applyProvincialConsumptionRecords(records) with validation for year, unit, non-negative values, province ID/code, known commodity keys and duplicate province/commodity keys.
- Regional observations adjust local NPC demand pressure by the ratio of provincial per-capita consumption to the national per-capita anchor. Physical quantities are stored separately in regionalPhysicalDemand; national physicalDemand anchors remain intact.
- Category-level pressure changes only when all mapped leaf commodities for that category are present, preventing partial sums from being misapplied.
- Source: Bapanas provincial 2025 dataset, https://data.badanpangan.go.id/datasetpublications/x1y/konsumsi-provinsi. The rendered page confirms Lampung rows (e.g. rice 84.3, maize 1.0, cassava 12.4, sweet potato 3.5, potato 1.2, ruminant meat 4.2, poultry 8.0, eggs 7.6, fish 22.5, coconut 1.2 kg/capita/year).
- Data/model documentation: docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md section 11.
- Important: Bapanas group totals and leaf rows coexist. Do not ingest group totals as commodity rows or sum group totals with leaves. Complete provincial file extraction and BPS non-household numeric extraction remain pending.
- Test gate: runs 42548591399, 42548605653, 42548615507 initially exposed that the first integration overwrote national physical-demand anchors and changed a legacy national-only test expectation. Corrected by separating national and regional physical demand layers. Verify the latest workflow after commits c6b8157facaa00e0b86b2be3932a1f2d9f59fb01 and 1d37728b7cb5ad87d11e4f688b63400e02f4de02 before proceeding.
### Final green gate — provincial consumption runtime (2026-11-09)

- Corrected test VM catalog access: COMMODITIES is evaluated inside the VM context, not read as a host property.
- Kept national official physical-demand anchors immutable in province.physicalDemand and stored observed provincial quantities separately in province.regionalPhysicalDemand.
- Added backward-compatible save migration: legacy same-version nationalEconomy saves gain baseConsumptionPressure and regionalPhysicalDemand, then receive the verified partial Lampung seed once. No version bump or destructive state reset.
- Final tested code/test commit: 05a313bd5fa0ce108a38aea9d719ae786b959ff9. GitHub Actions run 42548767064 completed SUCCESS; Node test-runner: 49 passed, 0 failed; UTL oil-palm, UTP broiler, UTP cattle, official livestock price benchmark guards and all standalone Node regression tests succeeded.
- The 11 Lampung observations are an explicitly partial verified extract. Full 38-province import and all 514 kabupaten/kota numeric observations remain pending. Do not treat one province's data as national coverage.
- The prior failing runs (42548591399, 42548605653, 42548615507, 42548668639, 42548677118) exposed and resolved: national-vs-regional physical layer overwrite, old national-only assertion mismatch, and host-vs-VM catalog lookup. The final run above is the verified green result.
- Latest follow-up docs should retain this exact distinction: national anchor != regional observation; household consumption != non-household demand; consumption != production requirement.
### Kabupaten/kota Bapanas 2025 runtime overlay (2026-11-09)

- Verified data.go.id catalogue for Bapanas 2025 kabupaten/kota consumption: dataset ID 3cb84f31-ed74-4a71-b083-1eb4fa49c968; open dataset; fields include year, four-digit locality code, province, locality name, food group, commodity, kg/capita/year; three downloadable resources are listed. Bapanas source page: https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota.
- Integrated five exact leaf observations for code 3101 Administrasi Kepulauan Seribu: beras 88.6, jagung 0.2, singkong 7.1, ubi jalar 0.8, kentang 0.8 kg/capita/year. The sample is explicitly partial; no full 514-locality import is claimed.
- Added applyKabupatenKotaConsumptionRecords, localityConsumptionSnapshot and quoteLocality. Quote overlay applies a bounded experimental local-demand adjustment to province market price index. This is not an order book or cleared transaction.
- Local population remains an equal-share estimate, so local annual physical totals are estimated, not official observed totals. Keep the status explicit.
- Added regression tests for local quote behavior, physical demand snapshot, duplicate rejection, invalid locality code/unit and province-code mismatch.
- Full resource file retrieval is still pending. Next step: acquire CSV/JSON/XLSX, reconcile every locality code and leaf/group row, import all locality observations, then obtain official locality population weights. Do not upgrade coverage status until all 514 kabupaten/kota are validated.
- Model details: docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md section 12.
### Green regression gate — kabupaten/kota local quote overlay (2026-11-09)

- Initial implementation run 42549230170 failed because the locality-code validation regex was double escaped and rejected valid four-digit codes. Corrected to the four-digit numeric regex in commit a89759c2e6307c19d230384dc00dedd815abaa6f.
- Final code/test workflow run 42549296642 completed SUCCESS on commit a89759c2e6307c19d230384dc00dedd815abaa6f. Node regression output: 51 tests, 51 passed, 0 failed. UTL oil-palm, UTP broiler, UTP cattle, official livestock price benchmark guards and all standalone Node regression tests succeeded.
- The verified 3101 Kepulauan Seribu sample and quoteLocality overlay are partial data and an experimental local quote factor. They do not constitute a full 514-locality dataset, official locality population estimates, or a local order book.
- Keep the next gate unchanged: acquire actual CSV/JSON/XLSX resource, import and reconcile all locality leaf observations, then source locality population weights and connect local quote/transactions to the order execution model.

### Expanded Bapanas locality extract — Kepulauan Seribu (2026-11-09)

- Revisited the rendered official Bapanas 2025 kabupaten/kota table. It exposes the full 3101 Administrasi Kepulauan Seribu leaf set, including rows omitted from the earlier five-row sample. Imported all 26 leaf observations into `BAPANAS_KABKOTA_CONSUMPTION_2025_PARTIAL`; retained zero values and excluded group aggregates to prevent double counting.
- The data is now available to `localityConsumptionSnapshot('3101')` and `quoteLocality(...)`; the locality quote regression checks representative leaf/category behavior. This does not yet connect the locality overlay to order-book execution or daily stock-flow simulation.
- Bumped `kabkotaConsumptionSeedVersion` to 2 so existing saves that already received the original five-row seed are migrated by merging the expanded 26-row seed. Existing national and provincial layers remain separate.
- Source: Bapanas rendered table https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota; data.go.id catalogue ID `3cb84f31-ed74-4a71-b083-1eb4fa49c968`. Catalogue lists CSV/JSON/XLSX resources, but the actual bulk resource download is still not retrieved. Full 514-locality ingestion and official locality population remain pending.


### Additional official locality publication route and test status (2026-11-09)

- Identified Bapanas's three 2025 kabupaten/kota consumption directory volumes: Sumatera (`https://data.badanpangan.go.id/statisticpublications/t2c`), Jawa/Bali/Kalimantan/Nusa Tenggara (`https://data.badanpangan.go.id/statisticpublications/xz8`), and Sulawesi/Maluku/Papua (`https://data.badanpangan.go.id/statisticpublications/rey`). Bapanas describes these as covering all 514 kabupaten/kota and presenting energy, protein, PPH food-group consumption and PPH scores. These are a separate evidence layer and must not be substituted for the kg/capita/year leaf commodity data.
- Download links lead to Google Drive; the web retrieval session exposes the files but does not return their PDF contents without completing the file access. Full PDF extraction remains pending.
- First CI run after the code-only seed expansion, run 42550858148, failed only because the workflow started before the separate test-file commit had landed: the old assertion still expected five rows while the code already returned 26. The subsequent test commit 98f140c1620c3798679db932bc64fcd283023dee completed run 42550863774 SUCCESS with 51/51 Node regression tests passing. A follow-up test commit 1abb802186ea106abfc8c039bb3ce06aa0cce260 adds an exact 26-key assertion; its workflow run 42550969640 was still in progress at the time of this handoff update and must be checked before claiming that stronger assertion passed.


### Final green gate — exact 26-leaf locality regression (2026-11-09)

- Follow-up commit `1abb802186ea106abfc8c039bb3ce06aa0cce260` asserts the exact 26 locality leaf keys, not only the record count and selected sample values. Group aggregates are absent from the runtime row set.
- GitHub Actions run `42550969640` completed SUCCESS on the test commit. Node regression summary: 51 tests, 51 passed, 0 failed. The UTL oil-palm, UTP broiler, UTP cattle, official livestock price guards and all standalone Node regression steps also completed successfully.
- The earlier code-only run `42550858148` failure is a commit-order race: it tested the code expansion before the subsequent test commit updated the old expected count. The corrected test commit and exact-key follow-up both pass; do not report the transient run as an unresolved product defect.
- Current limitation remains: the 26 rows cover one locality only; the full 514-locality resource is not yet ingested, and `quoteLocality` remains a bounded local quote API rather than order-book clearing or daily local stock-flow execution.


### DKI Jakarta locality consumption expansion (2026-11-09)

- Expanded Bapanas 2025 locality leaf ingestion from one to four DKI localities: 3101 Administrasi Kepulauan Seribu, 3171 Kota Administrasi Jakarta Pusat, 3173 Kota Administrasi Jakarta Barat and 3174 Kota Administrasi Jakarta Selatan.
- Each locality has 26 leaf observations (104 records total). Values include rice, maize, wheat flour, tubers, animal foods, oils, coconut/candlenut, legumes, sugar, vegetables and fruit. Group totals are excluded; zero leaf values are retained.
- Bumped `kabkotaConsumptionSeedVersion` from 2 to 3. Existing saves already seeded with 3101 merge the three additional locality profiles on next `ensure()` without discarding previous rows.
- Added regression checks for all three new locality snapshots, 26-row completeness per locality, representative source values, 4-locality/104-row coverage, and differentiated fish-category local quote behavior.
- Source is the Bapanas 2025 rendered table. The complete CSV/JSON/XLSX resource and the remaining 510 localities are still pending; 4/514 is partial coverage only.


### Jakarta locality seed validation correction (2026-11-09)

- The first 3-locality code commit omitted the comma separating the final 3101 record from the first 3171 record. GitHub Actions runs `42551115807` and `42551127483` exposed `SyntaxError: Unexpected token '{'`; these runs are failures and must not be counted as green.
- Corrected the array separator in commit `832c558a0117ac5ebaeac88a6a1b97656354afc9`. The corrected code is now queued for full targeted regression run `42551236544`. Wait for its conclusion and inspect logs before claiming the 4-locality expansion is validated.


### Full DKI Jakarta kabupaten/kota household-consumption layer (2026-11-09)

- Expanded the Bapanas 2025 leaf-observation set to all six DKI Jakarta administrative localities: 3101 Kepulauan Seribu, 3171 Jakarta Pusat, 3172 Jakarta Utara, 3173 Jakarta Barat, 3174 Jakarta Selatan and 3175 Jakarta Timur.
- Each locality has 26 leaf records, total 156 observations. Group totals are excluded and zero leaf values retained. Source remains kg/capita/year.
- Bumped `kabkotaConsumptionSeedVersion` from 3 to 4 to migrate existing saves and merge the two newly verified locality profiles.
- Added tests for 3172/3175 values, all five non-3101 locality snapshots, six-locality/156-row coverage and the locality quote spread. Full 514-locality coverage remains pending.
- Source evidence is the Bapanas 2025 rendered table at https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota. The complete bulk resource file remains inaccessible through the current retrieval path; only directly rendered rows were ingested.


### Final green gate — all six DKI locality profiles (2026-11-09)

- Corrected seed commit `9d73c28612bca9aa94ef55800c111418de6a1adc` and test commit `613c71227b2c6f3d1ef29e1993b012f768390573` cover six DKI locality profiles (156 leaf records).
- GitHub Actions run `42551355735` completed SUCCESS: 52 tests, 52 passed, 0 failed. All benchmark guards and all standalone regression tests also completed successfully.
- This validates the six DKI locality sample only. It does not validate the remaining 508 of 514 localities, official locality population weights, BPS non-household demand, or local order-book settlement.


### Locality explorer runtime visibility (2026-11-09)

- `getLocalityAggregateAsync()` now returns `householdConsumption2025` for kabupaten/kota rows with a verified Bapanas 2025 extract. The existing `dunia-simulasi.html` locality explorer displays this object through its JSON result panel.
- At district/desa/kelurahan depth, the API explicitly returns `not_available_at_this_administrative_depth`; it does not fabricate village consumption by equal-splitting kabupaten/kota leaf observations.
- The output also marks `localMarketQuoteStatus` as a bounded experimental overlay, not order-book clearing. Added regression coverage by resolving Kota Administrasi Jakarta Selatan (3174) through the administrative master and checking its 26 source leaf rows appear in the locality explorer payload.


### Locality explorer collection mapping fix — green gate (2026-11-09)

- The locality explorer's master lookup used singular `regency`/`city`/`district` keys against plural master collections (`regencies`/`cities`/`districts`), so city/regency/district searches returned empty arrays. Fixed `getLocalityRows()` to map levels to the correct master collection keys in commit `f6994a4a47e697bfc696420ccdf1bb380ca9ed6c`.
- The locality explorer now resolves Jakarta Selatan code 3174, attaches its 26 verified Bapanas leaf observations to the JSON output, and marks desa/kelurahan-level household records unavailable rather than fabricating a downscaled value.
- GitHub Actions run `42551675711` completed SUCCESS: 52 tests, 52 passed, 0 failed; benchmark guards and all standalone regression tests passed.
- Next demographic gate: replace equal-split locality population for the six DKI kabupaten/kota with the official BPS 2025 population table, then source official locality-level population weights outside DKI. Do not claim the six-city population anchor has been integrated until code/tests are committed.


### Official BPS DKI 2025 locality population weights (2026-11-09)

- Added `BPS_KABKOTA_POPULATION_2025` for all six DKI localities using BPS DKI Jakarta Table 3.1.1 (2025). Source unit is thousand persons and runtime stores persons after ×1,000 conversion.
- Population values: 3101 Kepulauan Seribu 29,090; 3171 Jakarta Pusat 1,038,400; 3172 Jakarta Utara 1,819,010; 3173 Jakarta Barat 2,487,200; 3174 Jakarta Selatan 2,219,220; 3175 Jakarta Timur 3,085,060. Sum 10,677,980, matching BPS DKI total.
- `localityConsumptionSnapshot()` and `getLocalityAggregateAsync()` now use official BPS population for these six localities, with source/status metadata. Per-capita Bapanas values are multiplied by these population weights for absolute annual/monthly physical demand. Other localities still use clearly marked equal-share estimates.
- Added regression assertions for all six values, sum reconciliation, Jakarta Selatan population and its maize annual demand calculation. CI is pending for commits containing this change; verify before claiming green.
- Source: https://jakarta.bps.go.id/en/statistics-table/2/MTI0IzI%3D/3-1-1-penduduk-laju-pertumbuhan-penduduk-distribusi-persentase-penduduk-


### Population weight scaling correction (2026-11-09)

- Important model correction: the 200m Arunika population is a scaled game population, not Indonesia's full 2025 projected population. Therefore raw BPS DKI locality counts must be used as relative weights, not copied directly as in-game population counts.
- Added `BPS_DKI_LOCALITY_GAME_POPULATION_2025`, allocated by largest remainder from the six raw BPS 2025 locality weights against the game's DKI province population. The six allocated locality counts reconcile exactly to `provinceSnapshot('dki-jakarta').population`.
- `localityConsumptionSnapshot()` and `getLocalityAggregateAsync()` return game-scale `population`, preserve raw BPS count in `sourcePopulation`, and mark `official_bps_2025_weights_scaled_to_game_population`. Per-capita Bapanas annual totals use game-scale population, not raw Indonesia counts.
- Regression tests assert raw source values sum to 10,677,980 and scaled locality values sum exactly to the DKI game province population. Latest test run is pending.


### Final green gate — BPS population scaling and locality consumption (2026-11-09)

- `BPS_KABKOTA_POPULATION_2025` stores the six official raw source counts. These are relative weights only because the game population is fixed at 200m and provincial populations are scaled. `getBpsDkiLocalityGamePopulation2025()` lazily allocates the DKI game population across the six locality codes using largest remainder; this avoids a top-level initialization-order ReferenceError and preserves the province total exactly.
- `localityConsumptionSnapshot()` now reports game-scale `population`, raw BPS count as `sourcePopulation`, source metadata and `official_bps_2025_weights_scaled_to_game_population`. Bapanas per-capita values convert to absolute annual/monthly demand using the scaled game population, not raw Indonesia population.
- The earlier eager-allocation attempt failed with `ReferenceError: Cannot access 'provinceRecords' before initialization`; commit `e8e33bc4dc44322d9891fbd21e8dd59b0c5e631b` defers allocation until after initialization. Test expectations were corrected to validate game-scale population, raw source population, and exact DKI province reconciliation.
- GitHub Actions run `42552100891` completed SUCCESS: 53 tests, 53 passed, 0 failed. All targeted Node suites, official benchmark guards, and standalone regression/E2E tests passed. Browser smoke test covered all 10 hamburger-menu pages; E2E covered harvest/sale/ledger, payroll/credit, legacy migration and corrupt-save recovery.
- Remaining limitations: only six DKI locality consumption records have full leaf coverage (156 observations); the other 508/514 kabupaten/kota are not imported. Official population weights outside DKI, village/district population data, BPS non-household numeric extraction and actual local order-book settlement remain pending.


### Complete DKI Jakarta consumption table coverage (2026-11-09)

- Expanded locality 2025 Bapanas consumption profiles to all six DKI Jakarta administrative localities: 3101 Kepulauan Seribu, 3171 Jakarta Pusat, 3172 Jakarta Utara, 3173 Jakarta Barat, 3174 Jakarta Selatan and 3175 Jakarta Timur.
- Each locality contributes 26 leaf commodities; total 156 rows. All values in this expansion were checked against the rendered Bapanas dataset table; source rows include per-capita kg/year, and zero-valued leaf observations are retained. Group aggregates are intentionally excluded.
- Bumped `kabkotaConsumptionSeedVersion` to 4. Tests now assert 6 localities, 156 records, 26 leaf keys per locality and representative locality-specific values. Source: https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota.
- This completes DKI Jakarta's six locality profiles only (6/514). The other 508 localities remain pending. Official BPS 2025 population counts for the six DKI localities are already integrated as relative weights and scaled to the Arunika game population; official locality weights outside DKI and the full downloadable Bapanas resource ingestion remain pending.


### Final green gate — six DKI localities plus population-scaled demand (2026-11-09)

- GitHub Actions run `42554038068` completed SUCCESS on test commit `12cc0b5f1b18496d0c0c112057326a67dceda3e8`: 53 tests, 53 passed, 0 failed. The targeted market/NPC/inventory Node suites, all four official benchmark guards, and all standalone Node regression tests passed.
- This gate validates the six DKI Bapanas profiles (156 leaf observations), six BPS population weights, scaled game population reconciliation, and locality-level consumption snapshots/quotes. It does not imply full national locality coverage or the order-book execution layer.
- Bapanas page source `https://data.badanpangan.go.id/datasetpublications/4wx/rata-rata-konsumsi-kab-kota` remains rendered and searchable but its 16MB+ page body exceeds the web retrieval size limit. Data.go.id catalogue lists CSV/JSON/XLSX download resources, but direct resource URLs/bytes have not been recovered. The full 514-locality raw import remains the next data gate.


### Locality household-consumption runtime integration (2026-11-09)

- Root-cause finding: before this change, the six DKI Bapanas locality profiles were persisted and exposed by localityConsumptionSnapshot() / quoteLocality(), but were not aggregated into the province's daily consumptionPressure. Consequently the data could be inspected and quoted but did not yet change the DKI daily demand/inventory simulation.
- Added applyCompleteKabkotaConsumptionToProvince() in js/national_economy.js. It only activates when every kabupaten/kota in a province has the same verified leaf-key coverage and every locality has an official BPS population weight. Incomplete coverage or missing population weights remains explicitly partial_not_applied_to_daily_province_demand.
- DKI is currently the only province meeting the gate: six localities × 26 leaf observations = 156 records, with six BPS 2025 locality population weights scaled to the Arunika DKI game population. It now calculates population-weighted per-capita leaf values, updates DKI consumptionPressure, and writes physical-demand totals into regionalPhysicalDemand; runDaily() consumes that pressure when calculating daily demand and inventory.
- The locality schema gate deliberately uses the 26 verified locality leaf keys, not the national 28-row list: two national-level leaf rows are not present in the locality dataset extract. Parent food-group aggregates remain excluded.
- Existing saves re-run the deterministic aggregation during ensure(); the base pressure is retained separately so repeated loads do not compound the locality ratio.
- Added test: complete DKI locality consumption and BPS weights feed province daily demand and inventory. It asserts the complete-coverage gate, 6 localities, 26 keys, 156 records, changed maize pressure, population-weighted physical demand, and a daily inventory update.
- Commits: 47cf1fe689d97b5b9f0cb4742acdb2c35577db0d (runtime integration), 92ae83d0c0b64cbf045e98b255c8fd8888b2b6cd (save migration reapplication), 4fd92ee5a1c68bd1d452d641292ce16d5db20c10 (26-leaf schema gate), b7189ba182842513fa3c3fce3037a580ba1efd37 (runtime regression test).
- GitHub Actions run 42555141202 completed SUCCESS on test commit b7189ba182842513fa3c3fce3037a580ba1efd37: Node regression 54 tests, 54 passed, 0 failed; market/NPC/inventory suites, all four official benchmark guards, all standalone regression tests, browser smoke test (10 hamburger pages), gameplay E2E, finance/payroll E2E, legacy migration E2E and corrupt-save recovery E2E passed. Run 42555130528 (schema gate) and 42555118456 (save migration reapplication) also completed SUCCESS. Run 42555087894 validated the runtime code commit and completed SUCCESS. Review logs before reclassifying any future regression.
- Data access investigation: the data.go.id catalogue confirms the Bapanas dataset is open and lists three downloadable resources, but its page does not expose resource IDs/URLs in the rendered content. The attempted CKAN package_show URL is inaccessible through the current web retrieval path; the model container also cannot resolve external DNS. No source data was fabricated or imported from incomplete snippets. Full 514-locality CSV/JSON/XLSX ingestion remains blocked pending a recoverable official download or user-provided source file.
- Coverage remains 6/514 localities. Official BPS population weights outside DKI, BPS non-household numeric extraction, district/village population and consumption, and local order-book settlement remain pending.


### Final green gate — strict 26-leaf coverage contract (2026-11-09)

- Tightened the DKI daily-demand activation gate to require the exact 26 leaf commodity keys present in the Bapanas 2025 kabupaten/kota table, with all six DKI localities carrying every key and all six official BPS locality weights. Equal or identically incomplete subsets can no longer be mistaken for complete source coverage.
- Commit: be354222701845560145f5bc70c539888eaa046b.
- GitHub Actions run 42555294636 completed SUCCESS: 54 Node regression tests, 54 passed, 0 failed; all four official benchmark guards and all standalone Node regression/browser smoke/E2E tests passed.
- Current data coverage is unchanged at 6/514 localities. The stricter gate improves data-integrity protection; it does not expand the source dataset.


### Local order-book matching primitive — initial implementation (2026-11-09)

- Added `MARKET_ENGINE.matchOrderBook(orders, {now})` in `js/market_engine.js` as a deterministic local matching primitive. It groups by commodity, region and market stage; orders must carry actor type, owner, integer quantity, bounded limit price and creation time.
- Matching priority: best price first (highest bid / lowest ask), then time, sequence and order ID. Crossed orders execute at the resting maker order's limit price. Partial fills decrement both sides; residual quantities remain open.
- Expired and malformed orders are returned separately. Self-trading by the same owner is prevented by cancelling the newer order. The function returns fill records, open orders, expired/rejected/prevented orders, executed quantity and executed notional.
- This is intentionally an engine primitive only: it does not yet persist orders, mutate player/NPC cash or inventory, write HPP/ledger entries, or call the market repricer. No claim of full in-game order-book settlement is made until those integrations are implemented and tested.
- Code commit: `780f6d82ad81b6a408c506682da244ed02d00026`. Regression commits: `a539d1051848f23347422f6383fc320a7e590125`, deterministic fixture correction `26b08f712dee590cdbbae746a5dc07bbd749208c`, and cross-realm assertion correction `0ae3174ceeb0183bfabae00fad2405394f81aa66`.
- Added tests for maker-price execution, partial fills, price priority, regional/stage isolation, invalid/out-of-bound orders, expiry, self-trade prevention and residual open orders.
- GitHub Actions is configured to run on pushes to this branch for `js/**` and `tests/**`. At handoff time, no completed run/status has yet been retrieved for latest test commit `0ae3174...`; validation remains pending and must not be described as green.
- Next integration gate: persist a bounded daily order queue in save state; submit actual player and NPC bids/asks; settle fills atomically into cash, inventory, weighted-average HPP and double-entry ledger; only then pass executed fills to the price engine. Add rollback/atomicity and save-migration tests.


#### Fractional commodity quantity correction (2026-11-09)

- Code review found the initial matcher rejected every non-integer quantity. This is too restrictive for physical commodities whose trade units can be fractional (for example kg or liters).
- Removed the integer-only quantity constraint while retaining finite-positive validation. Zero, negative, NaN and infinite quantities remain invalid.
- Added a regression case: buy 2.75 units against sell 1.25 units, execute 1.25 and leave 1.50 open; notional is checked exactly.
- Code commit: `3fba31364f0c46e612737900dbaf3dbee0c25c4a`; test commit: `974a92ac33d9390039cd586cfc6c7cb47d6ed644`.
- GitHub Actions result for the latest test commit has not yet been retrieved. Do not claim this new test passed until a completed run is inspected.


#### Executed-fill price-flow adapter (2026-11-09)

- Each matched fill now records the incoming aggressor side and actor type. A resting bid hit by an incoming sell is a sell-side price event; a resting ask lifted by an incoming buy is a buy-side price event.
- `matchOrderBook()` returns `priceTransactions` derived exclusively from fills. Each row carries commodity, aggressor side, executed quantity, maker execution price, actor type, region, stage and fill ID. Unfilled/open orders are never converted into price transactions.
- This is an adapter output only. The daily game loop does not yet call it, and no cash, inventory, HPP or ledger settlement is implied.
- Code commit: `8f3db601e91549bc00896e07c48783db962ac82a`; test commit: `90e4d04d895d532c45e1d59f9b8b8c7e5dea6504`. CI for this latest test commit remains unverified.


## Player order persistence and reservation slice (2026-11-09)

- Added `js/player_order_book.js` and loaded it immediately after `js/state.js` in `index.html`. API: `AgroPlayerOrderBook.submit()`, `cancel()`, and `snapshot()`.
- Player orders are stored in the existing save payload under `S.marketOrderBook`; old saves lazily receive an empty version-1 order book when the API is first used. Open-order cap is 200; default expiry is 7 in-game days, configurable from 1 to 365.
- Buy orders reserve buying power at `quantity × limitPrice`; sell orders reserve raw producer-stage stock by commodity. Multiple orders cannot reserve the same cash or stock twice. Reservations are recomputed from open orders, so cancel releases the remaining reservation. The saved player region is used unless an explicit region is supplied.
- Current scope is deliberately limited to producer-stage orders because the player inventory model for other stages is not yet integrated. Fractional physical quantities are accepted. Price bounds come from the 60-item market catalog.
- Critical boundary: submitting/cancelling an order does **not** debit cash, mutate inventory/inventory cost, recognize HPP/revenue, post ledger entries, or move market prices. This slice only reserves assets. Matching and settlement are not yet wired; do not describe this as a functioning trading market yet.
- Regression coverage added in `tests/player-order-book.test.js` for buying-power reservation, inventory reservation/double-sell prevention, cancellation, invalid scope/price/expiry, save-payload persistence, immutable snapshots, player-region binding, and default expiry. The targeted workflow now includes this suite.
- Commits: module `e81a052826e6527d2beb80760c7b1f06466399ca`, lexical state binding correction `f76f963e30e031a8f389a39759e8c642c55ca080`, subsequent reference corrections `cce0704a12706f9fd7b7f35af79e99cdf82242c1` and `45cba184b5556090d3fdf4762f5ecfb9777030b4`; script load `c72f905d0f188a6a2066e371a57a867c0ee9035e`; tests `0fa2df6d2043d6f752d28aa532b1cebbe0424aaa`; workflow inclusion `26178630836d20973471733e4698a929293817a8`.
- Local execution was unavailable in the current environment (GitHub clone failed because network DNS was unavailable). Wait for the workflow run and inspect its result before claiming the tests pass.
- Next required gate: connect the now-persisted regional NPC proposal batch and player open orders to `matchOrderBook()` with fill provenance and idempotent fill storage; then implement atomic settlement for both sides (cash, stock, weighted-average inventory cost/HPP, revenue/COGS ledger) with rollback and save/load/idempotency tests. Do not treat provisional `SUPPLY_PROFILE` quantities as official production data.


## Player order-book expiry and reservation release (2026-11-09)

- Added `AgroPlayerOrderBook.expire(targetDay)`. It expires only open orders whose `expiresAt` is less than or equal to the supplied in-game day, sets remaining quantity to zero, records `expiredAt`, and recomputes reserved cash/inventory from the remaining open orders.
- The daily rollover calls expiry for `S.day + 1` immediately before advancing the game clock. An order with `expiresAt = 12` remains eligible during day 11 and is expired as day 12 begins.
- Expiry is idempotent: already expired/cancelled orders are not processed again. Invalid target days are rejected without changing open orders. The operation writes a ledger informational event only when at least one order expires; it does not post a cash or inventory transaction.
- Added regression coverage for buy-cash release, sell-stock release, day-boundary behavior, repeated expiry and invalid day input. GitHub Actions validation for the latest test commit must be inspected before declaring this slice green.
- Commits: `0fc10895d3149441752ec46f1a40f7a42f67815e` (expiry API), `aa0818b7d849086bdd0d7fe7d27cc24b5a2d4e7f` (daily rollover hook), `9c71791796940558b618e86d6cecd9ea05c9726a` (regression tests).
- Remaining next gate: create NPC orders only from explicit regional producer/inventory and consumption/capacity evidence; then connect the pure matcher. Do not infer NPC limit quantities from the aggregate background-economy price tick. Settlement remains unimplemented: no fill yet mutates cash, inventory, weighted-average cost/HPP, or double-entry ledger.


## Regional NPC order proposal engine (2026-11-09)

- Added `js/npc_order_generator.js`, loaded by `index.html` after `national_economy.js`. API: `AgroNpcOrderGenerator.buildDailyOrders({day, provinces, catalog, getPrice})`.
- `national_economy.js` now records the actual daily runtime flow per province/commodity as `dailyProduction`, `dailyDemand`, and existing `unmetDemand`; these are included in `provinceSnapshot()`. Legacy province states lazily receive the new daily maps.
- NPC supply proposals use only `dailyProduction`; NPC demand proposals use only `unmetDemand`. Aggregate `inventory` and government `reserve` are deliberately not used to invent producer-stage stock. Missing/zero flow or missing market price produces no order.
- Proposals are region-scoped, deterministic by game day/region/commodity, expire at the next in-game day, and use separate aggregate buyer/seller pool identities to avoid treating the same NPC pool as both sides.
- Critical calibration boundary: these are **aggregate simulated NPC pools**, not individually stocked agents. The quantity source `dailyProduction` is currently generated by the existing provisional `SUPPLY_PROFILE` and demand model; it is not official provincial production statistics. Demand flow is shaped by Bapanas 2025 records where mapped but is not yet a fully reconciled household + non-household demand series. Every generated order is tagged `experimental_regional_simulation_aggregate`. Do not describe these quantities as official or calibrated real-world NPC capacities.
- Daily rollover now generates and persists one validated NPC proposal batch in `S.marketOrderBook.npcOrders` via `AgroPlayerOrderBook.replaceNpcOrders()`. The operation is idempotent per game day, validates actor/region/stage/price/quantity/expiry contracts, and replaces the prior day's NPC batch without touching player reservations.
- This slice still does not call `matchOrderBook()`, settle cash/stock, update inventory cost/HPP, post transaction ledger entries, or reprice from NPC order fills.
- Regression coverage: `tests/npc-order-generator.test.js`, daily-flow snapshot coverage in `tests/national-economy.test.js`, and idempotent batch persistence/contract tests in `tests/player-order-book.test.js`; targeted workflow includes the NPC generator suite. GitHub CI status for the latest changes remains unverified.
- Next gate: calibrate producer capacity and regional demand using official province-level data with compatible commodity, unit, stage, year and source; then connect persisted NPC/player orders to matching. Settlement remains blocked until atomic ledger/inventory contracts are proven.


## Condition-based commodity storage and spoilage assessment (2026-11-09)

- Added `js/commodity_storage.js` and loaded it in `index.html` immediately after the commodity catalog. Public API: `AgroCommodityStorage.profiles` and `AgroCommodityStorage.assessLot(lot)`.
- The assessment is condition-based, not a daily countdown. It accepts commodity, lot age, moisture percentage, temperature, relative humidity, flood exposure/duration, whether drying occurred after flood, product form, physical damage, observed pests and observed mold/rot.
- Initial source-backed profiles cover only paddy (`padi`), dry shelled maize (`jagung`) and coconut (`kelapa`). All other commodities explicitly return `research_required`; they do not inherit a fabricated shelf life.
- Paddy references distinguish moisture and temperature. FAO's storage table reports sharply different storage durations at 18% moisture across temperatures; e.g. about 2 days at 30°C. Other FAO/Indonesian references discuss longer storage under lower moisture and controlled containers. These are conditional reference points, not a universal expiry date. Sources: https://www.fao.org/4/t0522e/T0522E09.htm ; https://pustaka.bppsdmp.pertanian.go.id/info-literasi/info-teknologi-pascapanen-padi-teknologi-pengeringan-dan-penyimpanan
- Maize references distinguish dry shelled grain from wet maize. Indonesian agricultural guidance recommends about 12% moisture for storage; 14% may remain storable for a long period depending on temperature and initial fungal infection. Sources: https://tanamanpangan.bsip.pertanian.go.id/storage/assets/uploads/publikasi/hWTgjjZIWenPLFk4Furv2cybMDDQ8GW39TtHKpbW.pdf ; https://babel.brmp.pertanian.go.id/berita/penanganan-pasca-panen-yang-baik-good-handling-practices-pada-jagung
- Coconut profile distinguishes mature husked, mature dehusked, young intact and young partially dehusked forms. USDA reference: mature husked coconut can remain at ambient conditions around 3–5 months; young tender coconut studies show storage behavior depends strongly on intact perianth/husk and temperature. Sources: https://www.ars.usda.gov/arsuserfiles/oc/np/commercialstorage/commercialstorage.pdf ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3551135/
- Flood exposure that remains wet and undried for 3 or more days escalates to `critical` risk in this first simulation contract. This does not automatically mark a lot spoiled: only observed mold/rot confirms spoilage. This is an explicit game risk rule based on the requested scenario and must be calibrated against local field evidence before it becomes a deterministic loss rule.
- Important boundary: the new assessor is loaded and testable, but the current national economy inventory remains aggregate (not age-cohort lots) and does not yet run automatic stock write-offs through this assessor. Do not claim commodity spoilage has been fully integrated into NPC or player inventory. The next required implementation is a lot/cohort inventory contract with source/harvest day, moisture, product form, storage conditions and flood event, then FIFO assessment, quantity/quality loss, valuation and ledger posting with idempotent tests.
- The legacy player coconut freshness bands remain separate: `DATA.degrade.muda=14`, `DATA.degrade.tua=25`; this is the existing young-to-old-to-rotten game quality rule, not a generic shelf-life rule for all coconut forms or commodities. Do not replace it without explicit approval and field calibration.
- Regression suite: `tests/commodity-storage.test.js`; targeted workflow now runs it. CI must be inspected before claiming the new suite passed.


### Storage-model CI validation and VM fixture correction (2026-11-09)

- First CI run 42570632024 failed 82/83 in the existing NPC-order persistence test, not in the new storage tests. Root cause: the test read top-level lexical S as context.S; lexical bindings in the VM context are not exposed as object properties. The storage tests all passed in that run (6/6); the one failure was "daily NPC order batches persist once...".
- Corrected the fixture to read state through vm.runInContext('S.gold', context) and vm.runInContext('S.landSystem.inventory.jagung', context). Commit: ee5596bd6a1e1a88041fc6c28565d5bd484ecfc6.
- GitHub Actions run 42570692777 (run 358) completed SUCCESS on the correction commit: 83/83 Node test-runner tests passed, all four official benchmark guards passed, and all standalone regression/browser smoke/E2E suites completed successfully. Run: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42570692777
- Validation proves the assessor's unit contracts and the repository regression suite; it does not prove real inventory write-off integration. Actual age-cohort inventory, FIFO quality loss, flood event propagation and accounting write-off remain the next implementation gate.


## Full-catalog condition-based storage and spoilage (2026-11-09)

- Replaced the three-item-only storage prototype with `js/commodity_storage.js` profiles covering every actual ID in the 60-item `COMMODITIES` catalog. Regression explicitly loads `js/commodities.js` and asserts all 60 IDs have a matching profile.
- Profile groups are not a claim that all 60 have been individually measured. Each item receives a commodity-specific override where available and otherwise a transparent category reference. Confidence is recorded as `conditional_reference`, `category_reference`, `provisional_research_required`, `state_dependent` or `conservative_game_horizon`. Exact local calibration for several plantation crops and product forms remains **butuh riset lanjutan**.
- Main classes: dry grain, cured bulbs, root/tubers, leafy vegetables, fresh vegetables, rhizomes, fruits, plantation harvests, live livestock, live aquaculture, honey and mushrooms. Whole/live stock is not assigned a food expiry clock. Slaughtered meat and harvested fish are handled through separate `raw_meat`, `raw_beef_cut`, and `raw_fish` forms.
- Important form overrides: mature husked coconut (USDA ambient reference around 3–5 months), young partially dehusked coconut, opened/cut/peeled flesh (shorter horizon), raw poultry (USDA 1–2 refrigerated days), whole beef cuts (3–5 refrigerated days), raw fish (FAO temperature/species-dependent), frozen products, and ice. Ice is modeled as melting, not microbial spoilage; the existing warung's one-day ambient ice loss remains, while freezer storage protects it.
- Thermal model separates ambient tropical baseline from refrigerated reference conditions. Temperature changes equivalent age with a Q10-style multiplier; relative humidity, moisture, physical damage, opening/cutting and undried flood exposure modify deterioration. This is a simulation approximation, not a validated predictive microbiology model. Do not describe the coefficients as universal physical laws.
- The three-day undried flood case raises wet grain/tuber risk to critical without forcing automatic loss. Confirmed mold/rot or shelf-life exhaustion is distinct from critical risk.
- New player agricultural harvests create persistent storage lots with receipt day, quantity, unit cost, product form and environmental conditions. Daily transition ages known lots; expired lots are written off from aggregate raw inventory and inventory value, with a COGS/loss posting and `dayLog.storageWriteoffs`. FIFO consumption is connected to raw-commodity sale and processing. Old aggregate saves migrate to age-unknown lots and are preserved rather than assigned fabricated age or discarded.
- The game has an in-game warehouse control in the commodity-economics panel: ambient / refrigerated / freezer, temperature and relative humidity. It updates existing player storage lots; new receipts inherit the configured conditions. Whole legacy coconut stock classification now uses the condition model instead of the fixed 14/25-day thresholds. Opened coconut work-in-process records `quarterOpenedDay`; it is assessed separately and spoiled opened flesh is written off. The warung fridge can protect the opened coconut.
- Important integration boundary: livestock slaughter, fish harvest-to-chilled-meat transitions, and a complete age-cohort model for the legacy `S.stock` whole-coconut pool still need dedicated gameplay integration. The raw-meat/raw-fish assessment API exists, but the game does not yet expose a complete slaughter/processing workflow for every livestock/fish type. Do not claim those flows are complete.
- Sources: FAO grain storage https://www.fao.org/4/t0522e/T0522E09.htm ; FAO horticultural storage/perishability https://www.fao.org/4/x5403e/x5403e09.htm and https://www.fao.org/4/y4358e/y4358e08.htm ; FAO chilled fish https://www.fao.org/4/v7180e/v7180e07.htm ; USDA raw meat https://ask.fsis.usda.gov/article/How-long-can-I-keep-meat-in-the-refrigerator ; USDA coconut storage https://www.ars.usda.gov/arsuserfiles/oc/np/commercialstorage/commercialstorage.pdf ; tender coconut study https://pmc.ncbi.nlm.nih.gov/articles/PMC3551135/
- Tests: `tests/commodity-storage.test.js` covers full catalog matching, whole vs opened coconut, ice melting/freezer, poultry/beef/fish chilled forms, live animals/aquaculture, temperature/humidity response, damage, legacy stock migration, FIFO, flood escalation and mold/rot. Inspect the latest Actions run before claiming final green status.


### Full-catalog storage regression verification (2026-11-09)

- GitHub Actions run **42571729040** completed SUCCESS on code commit `f2d0cd6e1530fcf1174b43f0617a02341ce936c1`: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42571729040
- Node test-runner: **91 passed, 0 failed**. All four existing official benchmark guards passed. Standalone Node regression suite passed. Browser smoke, legacy-save E2E and corrupt-save E2E passed.
- The run includes the final 60-ID profile coverage fix, ambient/refrigerated baseline correction, FIFO lot-array synchronization, and expired-lot inventory/value write-off path.
- Earlier push runs during incremental development failed on intermediate commits because the catalog registry omitted `kelapa`, flood-risk escalation was being overridden by expiry classification, and FIFO filtering was not written back to `state.landSystem.storageLots`. Those root causes were corrected before the successful run; do not report the intermediate failed runs as current state.
- The subsequent documentation-only commits update this handoff and national model description; code tested by run 42571729040 is unchanged by those documentation commits.


## Runtime data-binding guard — 2026-11-09

- Latest feature-branch HEAD at this checkpoint: `af141267b45b61dbf96934b94c876efd7dfd5733`.
- Verified numeric datasets are not merely exposed through `runtimeDataRegistry()`; `js/national_economy.js` now exposes `runtimeDataUsageAudit()`, which checks that each verified dataset reaches a live runtime calculation/state: Bapanas national consumption model, Bapanas monthly seasonal demand, verified Lampung provincial consumption, verified Kepulauan Seribu kab/kota consumption, BPS DKI kab/kota population weights, physical demand anchors, and the administrative master.
- `tests/national-economy.test.js` now requires every verified dataset to report runtime application. This is a binding/usage guard, not a claim that pending datasets are complete.
- BPS Non-Rumah Tangga 2025 remains pending because numeric extraction has not been verified; it is intentionally excluded from runtime demand totals.
- No changes to `main`, `peta.html`, or `js/map_engine.js`.
- CI for this newest checkpoint has not yet been observed as completed green; do not report it as passed until GitHub Actions provides a completed result.


### Runtime dataset audit correction — 2026-11-09

- The monthly Bapanas registry previously counted the two wrapper properties (`source` and `records`) instead of the actual commodity records. This was corrected: `runtimeDataRegistry()` now reports `Object.keys(BAPANAS_MONTHLY_DEMAND_2025.records).length`.
- `runtimeDataUsageAudit()` now checks that all monthly coefficients have 12 finite values and that a game-day calculation has produced daily regional demand. The regression test initializes a clean game state, runs day 1, and verifies the Bapanas rice-to-paddy seasonal coefficient plus a positive daily demand signal for the mapped runtime commodity `padi`.
- The first new test attempt failed because its assertion checked `beras` instead of the mapped runtime ID `padi`. The failure was confirmed from the Actions log and corrected; this was a test assertion error, not a game-engine runtime failure.
- Corrected code/test checkpoint: `9816daac0576047dbe166257ad6e3fb93d9b5daf`.
- GitHub Actions run **42580552205** completed **SUCCESS**: Node regression suite, UTL oil-palm benchmark guard, UTP broiler and cattle benchmark guards, official 2024 livestock price benchmark guard, and all standalone Node regression tests completed successfully. https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42580552205
- The run is evidence for this branch checkpoint only. It does not imply that all BPS/Bapanas non-household data or every Indonesian locality has been imported. BPS non-household 2025 numeric extraction remains pending; the six DKI kab/kota population weights and one Kepulauan Seribu consumption extract remain explicitly scoped partial datasets.
- No changes to `main`, `peta.html`, or `js/map_engine.js`.


### Maize all-channel demand enters NPC market runtime — 2026-11-09

- `js/national_economy.js` now consumes `REAL_ECONOMIC_DATA.maizeNationalDemand.nationalBalanceProjection2025.totalNeedTon` and the BPS 2025 mid-year population denominator. The denominator is explicitly recorded in `js/real_economic_data.js` as 284,438,800 persons.
- Formula: game-scale annual maize demand (kg) = official projected total need (tonnes) × 1,000 × (game population / official population). Provincial monthly demand is allocated by each game's province population and divided by 12. Bapanas monthly coefficients continue to distribute the annual quantity seasonally in `runDaily()`.
- The source total is the exact Table 5.6 balance projection value 14,720,163 t. The separate rounded Pusdatin summary is 14,720,000 t, leaving a 163 t display-precision difference. The runtime preserves both values and does not silently reconcile them.
- This is **all-channel total need** (feed and other uses included), not household-only consumption. Bapanas direct-food consumption (national 1.5 kg/person/year; Lampung 1.0) remains a separate household signal. The direct-food pressure ratio is retained in `consumptionPressure`, but is deliberately not multiplied into the all-channel maize market-demand volume.
- Existing NPC maize demand, production, inventory, reserve and unmet-demand quantities are scaled once to the new physical-demand basis. Migration marker: `maizeTotalDemandRuntimeVersion: 1`. The migration preserves each province's prior stock-cover and supply/demand ratios; it does not touch player-owned business inventory or transaction history.
- BPS final 2025 maize production (16.16 Mt at 14% moisture) is loaded into `s.national.marketSupplyReference2025.jagung` as an official supply reference. It is **not yet allocated to provinces or substituted into NPC production** because official provincial production distribution and source-scope/moisture reconciliation remain open. The runtime explicitly records that it is not a directly compared balance against projected demand.
- Mass-unit conversion from tonnes to kg is applied, but the demand source's moisture basis is not explicit. This is flagged in runtime as `tonne_to_kg_mass_conversion_only_moisture_basis_not_explicit_in_demand_source`; moisture adjustment is not invented.
- Registry entries: `kementan_maize_total_demand_projection_2025` and `bps_maize_production_2025`. Runtime audit checks actual per-province demand, national production reference storage and the migration version.
- Regression coverage includes national demand conservation across 38 provinces, separate household-vs-all-channel signals, source precision discrepancy, runtime daily demand, registry/audit, and one-time legacy-save migration preserving stock-cover ratios.
- Code/test checkpoint: `4d7bbadac10b84876232347b1da388d3383b50fd`. GitHub Actions run **42585406367** completed **SUCCESS**, with **100/100 Node tests** and the benchmark guards, browser smoke setup and standalone regression suite all successful: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42585406367
- Open work: do not allocate BPS national final production across provinces without a verified provincial distribution. Do not treat 14.72 Mt total demand as household consumption. More crop-specific physical-demand runtime integration requires verified demand scope, unit, product form and population denominators.


## Physical daily-demand ledger (2026-11-09)

- `runDaily()` now calculates a separate `dailyPhysicalDemand` ledger in kg/day from verified physical demand records. Province-level verified records take precedence over national per-capita anchors; the official all-channel maize projection takes precedence over the household-only maize anchor.
- Records explicitly marked `conversion_pending` (including the coconut mass-form anchor) are excluded from the physical ledger. Bapanas monthly coefficients are applied to the corresponding commodity physical-demand ledger using the 30-day simulation month. Commodities without a verified monthly coefficient use an even 1/12 annual allocation per 30-day game month.
- The aggregate is exposed as `national.dailyPhysicalDemandKg` with unit `kg/day`; province snapshots expose `dailyPhysicalDemand`.
- This ledger is deliberately not fed into the legacy synthetic inventory, production, unmet-demand index, NPC order-book quantities, or price index. Those quantities do not yet share a verified physical kg basis. Order-book settlement remains blocked pending provincial physical supply, conversion/yield/loss factors, and stock-unit reconciliation.
- The former maize special-case that suppressed consumption pressure was removed; legacy index demand continues to use the validated consumption-pressure signal, independently of the physical kg ledger.
- Tests assert daily kg demand, monthly coefficient application, national aggregation, snapshot exposure, and preservation of the dimensional boundary.

## Provincial maize production references (2026-11-09)

- `js/real_economic_data.js` now contains `maizeProvincialProduction2025Partial`: official final BPS 2025 provincial production references for Lampung and Nusa Tenggara Barat (NTB), both dry shelled maize at 14% moisture.
- Lampung: 1.26 million tonnes; harvested area 194.49 thousand ha; BPS Lampung release 2026-02-05: https://lampung.bps.go.id/id/pressrelease/2026/02/05/1636/pada-2025--luas-panen-jagung-pipilan-mencapai-194-49-ribu-hektare-dengan-produksi-jagung-pipilan-kering-kadar-air-14-persen-sebanyak-1-26-juta-ton-.html
- NTB: 1.18 million tonnes; harvested area 173.09 thousand ha; BPS NTB release 2026-02-02: https://ntb.bps.go.id/id/pressrelease/2026/02/02/1115/corn-harvest-area-and-production-in-west-nusa-tenggara-province-in-2025--fixed-figures-.html
- Both figures are rounded abstract values, not exact tonnes. Runtime metadata records their precision and provenance. The dataset is partial (2/38 provinces), not a complete supply distribution.
- `js/national_economy.js` attaches these observations to `national.marketSupplyReference2025.jagung.provincialProduction2025Partial`, registers them, and includes them in `runtimeDataUsageAudit()`.
- **Not used as daily NPC production, inventory, order-book stock, or price input.** Rounded annual totals are reference-only. No residual national production is distributed to the remaining 36 provinces.
- Test coverage checks source coverage, unit/moisture basis, values, registry binding, audit consumption, and the explicit no-daily-supply boundary.
- Next: ingest the complete BPS 2025 provincial table with exact monthly tonnage for all 38 provinces (or another official exact table), verify monthly totals against national totals, then model harvest timing and post-harvest loss before converting output into NPC physical stock.
- CI status for this change set must be read from the latest branch workflow result; an empty commit status is not a passing test result.

- Canonical runtime province key for NTB is `nusa-tenggara-barat` (not the shorthand `ntb`); the dataset and regression test use the canonical game identifier.

## All-60 commodity physical coverage and paddy supply integration (2026-11-09)

- Scope is the full 60-ID catalog in `js/commodities.js`, not maize-only. `js/national_economy.js` now builds `commodityPhysicalCoverage` for every catalog ID in all 38 provinces and exposes `commodityPhysicalCoverageSnapshot(provinceId)`.
- Each commodity coverage record carries catalog/market status, storage-profile status, growth cycle, unit and unit-quality status, physical-demand evidence status, physical-supply evidence status, annual supply reference where available, and daily-supply readiness. Missing official quantities remain pending/null; no fake physical quantities are generated.
- Daily physical supply is explicitly separated from the legacy index market. Every commodity receives a `dailyPhysicalSupply` slot, but it remains null until source-backed monthly/harvest timing and product-form conversion are validated.
- `js/real_economic_data.js` now contains `paddyProvincialProduction2025`: all 38 BPS province rows for 2025, both GKG paddy tonnes and BPS rice-equivalent tonnes, with source URL, method, units, year, and definition.
- BPS source: Produksi Padi dan Beras Menurut Provinsi, 2025; last updated 2026-02-12; KSA and crop-cutting survey; paddy production is GKG, not rice: https://www.bps.go.id/id/statistics-table/3/ZDNaak0yODBUVTlGYW5sa2REUkVUVVY1YVZkbmR6MDkjMw%3D%3D/produksi-padisup1-sup-dan-beras-menurut-provinsi--2022.html
- Published national GKG production is 60,207,101 tonnes. The 38 provincial GKG rows sum to 60,207,098 tonnes, a 3-tonne discrepancy. The dataset and engine preserve this difference rather than silently forcing equality. Provincial rice-equivalent rows sum to 34,690,959 tonnes.
- Engine stores the paddy annual supply reference in `national.marketSupplyReference2025.padi` and each province's `marketSupplyReference2025.padi`. It does not divide annual production into daily production. Monthly harvest distribution, losses, moisture adjustment, milling yield and inventory conversion remain pending.
- `runtimeDataRegistry()` now reports the all-60 commodity coverage separately from official-source verified datasets. `runtimeDataUsageAudit()` checks the paddy reference and that all 60 catalog IDs have active market and storage coverage.
- Tests cover 38 paddy rows, source arithmetic, provincial runtime binding, 60 commodity coverage records, and the null daily physical supply boundary.
- Coverage is not the same as complete official physical calibration: official per-commodity demand/supply, locality breakdown, monthly seasonality, price series, unit normalization, production inputs/HPP, livestock output and aquaculture harvest still require commodity-specific ingestion. For each of the remaining commodities, status remains pending until evidence is sourced and tested.
- Next work must continue across all 60 IDs by commodity family: staple crops; horticulture and roots; plantation and spices; fruit; livestock and animal products; aquaculture and fisheries; then connect source-backed physical supply/demand to NPC transactions only after unit and timing validation.

## National horticulture production references (2026-11-09)

- `js/real_economic_data.js` adds `horticultureNationalProduction2025`, 18 mapped game commodities from BPS 2025 national annual production: bawang merah, bawang putih, bayam, cabai rawit, kacang panjang, kangkung, kentang, mentimun, kubis, melon, sawi, semangka, stroberi, terong, tomat, wortel, cabai merah, and jamur tiram.
- Official source: BPS, *Produksi Tanaman Sayuran dan Buah-Buahan Semusim Menurut Jenis Tanaman, 2025*, last updated 2026-05-25: https://www.bps.go.id/id/statistics-table/3/VFV4MmQxaG9kakZrVUdWeEx6aDFUMnN6WmpocVp6MDkjMw%3D%3D/produksi-tanaman-sayuran-dan-buah---buahan-semusim-menurut-jenis-tanaman--2022.html
- Source unit is kuintal (kw/qui); conversion stored explicitly at 100 kg per kuintal. Original quintal and normalized kg values are both retained.
- Game `cabai_merah` is mapped as the sum of BPS `Cabai Besar/TW/Teropong` and `Cabai Keriting`; component rows are retained so the aggregation is auditable.
- National annual production is available for all 18 mapped commodity rows; province-level annual observations are available for Lampung, Sumatera Utara, and Jambi (3/38 provinces). Provinces without a verified row fall back only to the national reference in the coverage display; no national remainder is allocated. None of these annual values is injected into monthly or daily NPC stock.
- Runtime binding is in `applyHorticultureProductionReference()` and `commodityPhysicalCoverage`; registry and usage audit check all 18 records.
- This adds supply references for 18 more catalog items. It does not mean all 60 have complete physical production data; remaining catalog items stay explicitly pending.

- Follow-up: the same BPS 2025 horticulture series is now loaded at province depth for Lampung, Sumatera Utara, and Jambi (3/38 provinces) across the mapped commodity rows. Source tables: Lampung https://lampung.bps.go.id/id/statistics-table/3/VFV4MmQxaG9kakZrVUdWeEx6aDFUMnN6WmpocVp6MDkjMyMxODAw/produksi-tanaman-sayuran-dan-buah-buahan-semusim-menurut-jenis-tanaman-di-provinsi-lampung.html; Sumatera Utara https://sumut.bps.go.id/id/statistics-table/3/VFV4MmQxaG9kakZrVUdWeEx6aDFUMnN6WmpocVp6MDkjMw%3D%3D/produksi-tanaman-sayuran-dan-buah-buahan-semusim-menurut-jenis-tanaman-di-provinsi-sumatera-utara--2020.html; Jambi https://jambi.bps.go.id/id/statistics-table/3/VFV4MmQxaG9kakZrVUdWeEx6aDFUMnN6WmpocVp6MDkjMw%3D%3D/produksi-tanaman-sayuran-dan-buahbuahan-semusim-menurut-jenis-tanaman-di-provinsi-jambi--2021.html.
- Provincial horticulture values remain in source quintals and are converted to kg only in the runtime coverage view. BPS dash values are stored as zero because the table's data legend defines dash as none or zero. Cabai Merah province totals aggregate the two BPS rows Cabai Besar/TW/Teropong and Cabai Keriting.
- Engine priority is province observation first, national annual reference second. Neither is yet injected into daily NPC stock; all 3-province observations remain annual references pending monthly harvest curves.


## BPS plantation production 2024 — complete 38-province runtime binding (2026-11-09)

- `js/real_economic_data.js` contains `plantationProduction2024Partial`, ingested from the BPS table *Produksi Tanaman Perkebunan Menurut Provinsi dan Jenis Tanaman (Ribu Ton), 2024*, last updated 27 August 2026: https://www.bps.go.id/id/statistics-table/2/MjU2NiMy/produksi-tanaman-perkebunan-menurut-provinsi-dan-jenis-tanaman--ribu-ton-.html
- Coverage is now **38/38 provinces × 7 mapped commodities = 266 source observations**: kelapa sawit, kelapa, karet, kopi, kakao, teh, tebu. The source search result exposes all 38 rows and the seven national totals.
- Source unit is thousand tonnes/year. Runtime conversion is explicit: 1 thousand tonne = 1,000,000 kg. Original source values remain in `productionThousandTon`; normalized annual kilograms are stored separately in `productionKg`.
- `applyPlantationProductionReference()` binds all 266 observations into `state.provinces[provinceId].marketSupplyReference2024.plantation`. `applyCommodityPhysicalCoverage()` consumes these records in the all-60 commodity coverage snapshot. Registry ID: `bps_plantation_production_2024_partial`, record count 266, depth province.
- Published national totals (thousand tonnes): kelapa sawit 45,436.20; kelapa 2,792.23; karet 2,132.09; kopi 813.35; kakao 617.11; teh 118.90; tebu 2,465.51.
- Sums of the displayed rounded provincial rows differ slightly from the published national totals. Differences (provincial sum minus national total, thousand tonnes): kelapa sawit +0.02; kelapa −0.01; karet +0.04; kopi +0.02; kakao −0.01; teh +0.01; tebu +0.01. These are preserved explicitly; do not silently redistribute or force reconciliation.
- Annual references do not populate daily supply, regional market inventory, NPC order-book stock, or monthly harvest timing. Every province has an annual reference row, but `dailyPhysicalSupply` remains `null` until a commodity-specific harvest calendar and unit conversion are verified.
- BPS table values of `0.00` are retained as published numeric zero for observed province rows. This does not mean unobserved values are inferred.
- Regression test: `tests/national-economy.test.js` verifies all 266 conversions and bindings, 38 province rows, seven commodity IDs, national-total discrepancies, explicit null daily supply, registry count, and the dataset-specific `runtimeDataUsageAudit().audit.plantationProduction2024Partial.runtimeApplied` result. The broader `allVerifiedDatasetsRuntimeBound` aggregate is not asserted by this test because it includes unrelated pre-existing audit signals.
- Product-form caveat: BPS estate-crop production is an aggregate plantation statistic. Oil-palm output form, coconut product form, processing losses, and crop-specific harvest calendars must be resolved before annual production is converted into physical marketable stock or daily NPC transactions. This stage adds seven commodities to 38-province annual coverage; it does not complete physical production data for all 60 catalog commodities.

## Price corridor and national-emergency override contract (2026-11-09)

- All 60 commodities retain internal game-balance `marketFloor`, `marketCeiling`, `marketElasticity`, and `marketDailyMoveLimit`. These are simulation parameters derived from the catalog base-price anchor and sector volatility profiles; they are **not** represented as official real-time market quotes.
- Normal market transactions are bounded by the commodity floor/ceiling and ordinary daily movement limit. Local disasters continue to affect the affected province's production, logistics, inventory cover, and regional price index; they do not authorize the national market engine to breach the commodity price corridor.
- Only a current national-scope event with exact type `national_disaster` or `war`, an active flag, a non-empty event ID, and the commodity included in the event's commodity scope can authorize a corridor breach. The market engine revalidates this contract at both order matching and price repricing; an arbitrary boolean, local event, other event type, expired event, or unaffected commodity cannot bypass bounds.
- `AgroNationalEconomy.applyNationalEmergency({type,durationDays,commodityIds?,productionLossFraction?,logisticsLossFraction?,eventId?})` applies a national production/logistics shock to all 38 provinces for the selected commodities and creates a persisted, time-bounded national event. Defaults are experimental simulation parameters (national disaster: production loss 25%, logistics disruption 18%; war: production loss 18%, logistics disruption 28%); callers can pass explicit scenario values. These are not empirical forecasts.
- `marketEmergencySnapshot()` is the sole runtime authorization source used by player order submission, NPC order ingestion, order matching, and executed-trade repricing. `endNationalEmergency(eventId?)` ends the event. A local `applyDisaster()` does not activate this override.
- Emergency mode permits prices and orders outside normal price bands and relaxes the normal daily move limit to at least 75% for a market-clearing transaction. It retains a numeric safety envelope of Rp0.01–Rp1,000,000,000,000 to avoid invalid or non-finite values; this is a technical safety envelope, not a market ceiling.
- Regression tests cover normal/local rejection, national-disaster and war authorization, commodity scoping, out-of-band player-order submission and order matching, expiry, and explicit event termination.
- Follow-up design constraint: after an emergency, prices must re-enter the ordinary corridor through market transactions and recovery supply, rather than by silently rewriting source observations or reconciling rounded statistical differences. The current implementation bounds normal repricing; gradual post-event recovery kinetics require dedicated tests and further tuning.
- Browser smoke regression previously found `REAL_ECONOMIC_DATA is not defined` on `dunia-simulasi.html`. The page now loads `js/real_economic_data.js` before `js/national_economy.js`, matching the engine's runtime dependency order.

- Statistical reconciliation rule: preserve every source-reported provincial/national difference (including rounding and administrative-sum discrepancies) as a separate observation. Never redistribute a difference, modify an official production row, or force a zero reconciliation merely to make the game price or market balance look tidy. The price corridor is an independent simulation-control parameter; the game market responds to supply, demand, inventories, logistics, and event state without rewriting source statistics.

- CI verification checkpoint: GitHub Actions run `42609239833` on code commit `c03c0ca2a49c00f0f29575dc533663f00e7e6762` completed successfully on 2026-11-09. The `node-regression` job reported 105 tests, 105 passed, 0 failed; market/NPC/inventory accounting regression suites, UTL oil-palm guard, UTP broiler/cattle guards, and official 2024 livestock price benchmark guard all succeeded. A later documentation-only commit records the discrepancy policy; the tested code tree is unchanged by that docs-only commit. Run: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42609239833

## BPS livestock population 2024 — 38 provinces (2026-11-09)

- Official source: BPS table *Populasi Ternak Menurut Provinsi dan Jenis Ternak (ekor), 2024*, last updated 12 February 2026. Source agency shown by BPS: Kementerian Pertanian, Direktorat Jenderal Peternakan dan Kesehatan Hewan. https://www.bps.go.id/id/statistics-table/3/UzJWaVUxZHdWVGxwU1hSd1UxTXZlbmRITjA1Q2R6MDkjMw%3D%3D/populasi-ternak-menurut-provinsi-dan-jenis-ternak--ekor---2024.html?year=2024
- `js/real_economic_data.js` now contains all 38 provincial rows × 7 species = 266 observations: dairy cattle, beef cattle, buffalo, horses, goats, sheep, and pigs. Unit is head (`ekor`). BPS dash (–) is defined as none or zero and is retained as numeric zero. The 266 provincial observations reconcile exactly to the published national totals for all seven species; no statistical adjustment was applied.
- `applyLivestockPopulationReference(s)` binds the data to each province's `livestockPopulationReference2024` and the national state `national.livestockPopulationReference2024`. Four species map to existing fixed catalog items: `sapi_perah`, `sapi_potong`, `kambing`, `domba`. Buffalo, horses, and pigs remain in the source reference without adding catalog IDs or changing the fixed 60-item catalog.
- Runtime registry ID `bps_livestock_population_2024`, record count 266, depth province. Runtime usage audit `audit.livestockPopulation2024` verifies all 38 × 7 values were bound.
- Crucial unit distinction: these figures are standing animal population, not slaughter, carcass weight, meat production, egg production, or daily market supply. They are not added to physical supply, inventory, NPC orders, or food-demand balances. Daily supply remains null until official slaughter/output data, age-sex structure, mortality/replacement, liveweight, carcass yield, and species-specific production systems are validated.
- The 2024 population table does not cover the poultry IDs `ayam_pedaging`, `ayam_petelur`, or `bebek`; separate official poultry population/production references remain pending. Fishery production references also remain a separate task.
- Regression test `tests/national-economy.test.js` checks 266 observations, all 38 provincial bindings, exact national totals, the four catalog mappings, runtime registry, and that livestock population is not fabricated into daily meat supply.

- Regional quote enforcement follow-up: `AgroNationalEconomy.quote()` and `quoteLocality()` now route through `boundedMarketQuote()`. A local province/locality index spike cannot breach the commodity corridor by itself; only the live, nationally scoped `national_disaster` or `war` event and its affected commodity list can authorize a quote outside the normal band. The national-event authorization is revalidated against the live `AgroNationalEconomy.marketEmergencySnapshot()`, so a caller cannot bypass the band by passing a fabricated emergency object directly to the market engine.

- CI verification after the livestock population and price-corridor quote tests: GitHub Actions run `42610333310` on code commit `4970c13a336fa2dd1b247aaa584d53f5e09164fe` completed successfully on 2026-11-09. `node-regression` reported 106 tests, 106 passed, 0 failed. Market/NPC/inventory accounting suites, UTL oil-palm benchmark, UTP broiler/cattle benchmark guards, official 2024 livestock price benchmark, and all standalone Node regression tests succeeded. Run: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42610333310

## BPS poultry population 2025 — all 38 provinces (2026-11-09)

- Official source: BPS table *Populasi Unggas Menurut Provinsi dan Jenis Unggas (ekor), 2025*, last updated 12 February 2026; source agency Kementerian Pertanian, Ditjen Peternakan dan Kesehatan Hewan. https://www.bps.go.id/id/statistics-table/3/Y2tKeVZYUk1UMDVNV1ROcGFXOW1kblZzZUZrMFp6MDkjMyMwMDAw/populasi-unggas-menurut-provinsi-dan-jenis-unggas-ekor-.html
- `js/real_economic_data.js` contains 38 provinces × 4 species = 152 cells: ayam buras, itik/itik manila, ayam ras petelur, and ayam ras pedaging. BPS marks all values provisional (`*`). 150 cells are numeric; DKI Jakarta has two unavailable cells (`...`) for laying hens and broilers. These are stored as `null`, not zero. The one dash for DKI native chicken is stored as zero per BPS legend.
- The 150 available provincial observations reconcile exactly to the four published national totals. No imputation or adjustment was applied.
- Runtime binding: `applyPoultryPopulationReference(s)` stores source counts in `poultryPopulationReference2025` at province and national levels. Catalog mapping: itik/itik manila → `bebek`; ayam ras petelur → `ayam_petelur`; ayam ras pedaging → `ayam_pedaging`. Ayam buras remains a source reference because the fixed 60-item catalog has no distinct ayam buras item.
- Registry ID `bps_poultry_population_2025`, 152 cells, depth province. Audit `audit.poultryPopulation2025` checks 150 available cells and two unavailable cells remain intact.
- These are standing poultry population estimates, not slaughter, meat, egg, or daily supply. No output volume, inventory, NPC sell order, or daily supply is derived from the counts. Provisional marker and missing cells are preserved in runtime.
- Regression test verifies all 152 province/species cells, published national totals, provisional/null semantics, catalog mappings, registry, and null daily physical supply. Poultry output conversion remains pending official flock turnover, laying rates, mortality, slaughter, carcass yield, and production-system data.

- CI verification after poultry population binding: GitHub Actions run `42610773939` on code commit `b075292d582fb17ec5308e6eb3649d9f331d32ee` completed successfully on 2026-11-09. `node-regression` reported 107 tests, 107 passed, 0 failed. The run included market/NPC/inventory accounting suites, UTL oil-palm benchmark, UTP broiler/cattle benchmark guards, official 2024 livestock price benchmark, and all standalone Node regression tests. Run: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42610773939

## KKP national aquaculture production 2024 — species reference (2026-11-09)

- Official source: KKP, *Rencana Strategis Direktorat Jenderal Perikanan Budidaya 2025–2029*, validated aquaculture production for 2024, sourced from KKP Portal Data (October 2025): https://kkp.go.id/storage/AkuntabilitasKinerja/4791/document-akuntabilitas-kinerja-6a2a4a3ea48c32025-2029_Kepdirjen%20No%20473%20Th%202025%20Rencana%20Strategis.pdf
- National annual production in tonnes: gurami 161,402; patin 383,209; lele 1,158,418; nila 1,563,327; udang 958,463; rumput laut 9,853,604; bandeng 792,864; kerapu 16,063; kakap 10,563; ikan mas 524,781; ikan lainnya 331,918.
- Exact catalog mappings are limited to gurami, patin, lele, and nila. Aggregate `udang` is not mapped to `udang_vaname`, because the KKP aggregate does not identify vannamei species. Other categories remain national-sector reference values without forced catalog mapping.
- Runtime state: `national.marketSupplyReference2024.aquaculture`, with source tonnes and normalized kilograms. Four mapped commodities expose `aquacultureNationalProductionTon` in the provincial coverage record as a **national reference only**, not provincial production. No provincial split, daily supply, NPC inventory, or sell orders are created.
- Registry ID `kkp_aquaculture_national_production_2024`, 11 records, country depth. Regression test verifies all 11 values, kg conversion, four exact mappings, unmapped shrimp aggregate, national-only scope, and null daily supply.
- Next required work: extract the BPS 2024 provincial × species aquaculture table for the 38 provinces, reconcile it transparently to KKP national totals, and only then build province-level harvest curves. The KKP and BPS source scopes/rounding may differ; preserve differences rather than forcing equality.

## BPS 2024 aquaculture production — 38 provinces × 11 species (2026-11-09)

- Official source: BPS table *Produksi Perikanan Budidaya Menurut Komoditas Utama (Ton), 2024*, updated 3 March 2026; source agency Kementerian Kelautan dan Perikanan. https://www.bps.go.id/assets/statistics-table/2/MTUxMyMy/produksi-perikanan-budidaya-menurut-komoditas-utama.html
- `js/real_economic_data.js` contains all 38 provincial rows × 11 species = 418 observations: gurame, patin, lele, nila, ikan mas, kakap, bandeng, rumput laut, kerapu, udang, ikan lainnya. Unit is tonnes/year. The BPS dash cells are stored as numeric zero.
- Provincial row sums are retained separately from BPS national totals. Differences (provincial displayed-row sum minus national row, tonnes): gurame 0; patin +4; lele −2; nila +3; ikan mas −1; kakap +2; bandeng +2; rumput laut +2; kerapu −1; udang +2; ikan lainnya +2. These are not redistributed or normalized.
- Four species map to existing catalog IDs: gurame → `gurami`, patin → `patin`, lele → `lele`, nila → `nila`. Other BPS species remain in the province reference without forcing them into a different catalog item.
- BPS vs KKP national source series are intentionally kept separate. BPS national row minus KKP validated 2024 national total (tonnes): gurame −161,402; patin −1,240; lele −663; nila 0; udang 0. The BPS provincial table reports gurame as dash/zero while KKP's validated national series reports 161,402 tonnes. Do not choose one silently, overwrite either source, or force reconciliation. The separate KKP national dataset remains at `national.marketSupplyReference2024.aquaculture`.
- Runtime binding: `applyAquacultureProvincialProductionReference(s)` writes all 418 observations to each province's `aquacultureProductionReference2024Bps` and the national state `national.marketSupplyReference2024.aquacultureBps`. Four catalog items expose provincial annual output references and `supplyAnnualTon`; daily physical supply remains null until harvest-cycle, post-harvest loss, storage, and marketable-product conversions are validated.
- Registry ID `bps_aquaculture_production_2024_provincial`, 418 records, province depth. Audit `audit.aquacultureProvincialProduction2024Bps` verifies all rows are bound. Regression tests check 418 cells, all province snapshots, annual supply references, daily supply null, BPS rounding differences, and BPS-vs-KKP discrepancies.

- CI verification after the BPS provincial aquaculture binding and source-series tests: GitHub Actions run `42611614106` on code commit `f7072cca386a839cf4bc6995660ecfcb142f52fb` completed successfully on 2026-11-09. `node-regression` reported 109 tests, 109 passed, 0 failed. The workflow also completed the market/NPC/inventory accounting suites, UTL oil-palm benchmark guard, UTP broiler/cattle benchmark guards, official 2024 livestock price benchmark guard, and standalone regression suite. Run: https://github.com/Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator/actions/runs/42611614106


## Regional consumer-price fallback — Bapanas 2025 (2026-11-09)

- Official source added to js/real_economic_data.js: Badan Pangan Nasional, Laporan Kinerja Deputi Bidang Ketersediaan dan Stabilisasi Pangan Tahun 2025, Tabel 27 “Harga Pangan Tingkat Konsumen Tahun 2025”. The table covers all 38 provinces and 25 food-price columns. Source PDF: https://badanpangan.go.id/storage/app/media/2026/PPID/Dep.%201/Lakin%20Deputi%20KSP%20Tahun%202025.pdf
- Runtime-mapped catalog commodities: jagung, kedelai, bawang_merah, bawang_putih, cabai_merah (CMK), and cabai_rawit (CRM). Product-stage caveat is preserved: the Bapanas table labels JPK as producer-stage even though it is printed inside the consumer-price table; it is therefore not treated as a retail quote.
- The 38-province source rows are preserved as annual reference data. Printed blanks remain null; they are never converted to zero.
- Price lookup hierarchy is now: exact province → nearest connected province with a verified value → national reference. The nearest-region layer uses an explicit provincial adjacency graph rather than arbitrary random substitution.
- Jakarta rule: when DKI has no exact value, the nearest-region reference is multiplied by 1.30 maximum before normal game-market bounds are applied. This implements the requested downstream distribution/market handling without allowing an arbitrary regional markup.
- Example encoded by test: DKI jagung is blank in the official 2025 table, so the engine uses Jawa Barat's Rp5,707/kg and applies the Jakarta fallback cap to Rp7,419/kg before the ordinary game price-index and corridor logic.
- This source is a 2025 annual reference, not a live 2026 quote. Live/periodic prices may later replace the reference when a verified current source is available; the fallback hierarchy remains.
- The normal market floor/ceiling contract remains independent. Regional fallback does not authorize a corridor breach. Only the existing national national_disaster / war emergency contract can break the normal corridor.


## NPC quantity-unit integrity gate (2026-11-09)

- The regional NPC order generator consumes the national economy's legacy inventory and unmetDemand simulation indexes. These values are NOT calibrated to kg, tonnes, litres, pieces, or another physical commodity unit. They must not be presented as official physical supply/demand.
- NPC orders now carry quantityUnit: unconverted_simulation_market_units and quantityCalibrationStatus: legacy_index_to_physical_unit_conversion_pending, in addition to the existing quantity basis. Generator version is 0.3.0.
- js/market_engine.js preserves quantity basis/unit/calibration metadata when it validates orders, matches them, emits open orders, and creates fills. Fills retain separate buyer-side and seller-side unit/calibration fields; a mixed or unverified aggregate unit is explicitly labelled rather than silently treated as physical.
- Regression coverage: tests/npc-order-generator.test.js, tests/market-engine.test.js, and tests/player-order-book.test.js check the unit marker and verify it survives player/NPC matching and settlement records.
- This is a provenance correction, not a physical conversion. Physical NPC kg/day orders remain blocked until source-backed province/commodity production, inventory conversion, demand reconciliation, harvest timing, loss, and shipment allocation are implemented. Status: butuh riset lanjutan.

- Validation status for this quantity-unit patch: source files and test fixtures were updated on the feature branch, but no local repository test run was available in this session. GitHub connector did not return a workflow run for the new code/test commits; therefore these new regression assertions are added but NOT YET VERIFIED by execution. The earlier 109/109 successful Actions run (42611614106) predates this patch and is not evidence for it.

- Follow-up correction (2026-11-09): static source inspection found the first quantity-unit patch had placed the calibration marker on NPC sell orders only. The marker is now part of the shared order metadata, so both NPC buy-demand and sell-supply orders carry the same explicit unconverted simulation unit. `tests/npc-order-generator.test.js` now asserts both demand-side unit and calibration status. Static anchor checks across generator, market fill metadata, and tests passed; this is NOT a Node test execution and remains pending CI.


## Physical market-unit reference registry (2026-11-09)

- `js/commodities.js` now attaches `marketUnitReference`, `marketUnitStatus`, and `quantityScaleStatus` to every one of the 60 runtime commodities. Seven items have explicit reference-unit records: kelapa (buah; owner-locked whole-coconut benchmark), padi (kg; GKP/GKG form basis unresolved), jagung (kg pipilan kering; moisture/quality gate), sapi potong (kg bobot hidup), ayam pedaging (ekor ayam ras hidup; Bapanas metadata explicitly per bird), kelapa sawit (kg TBS; BPS SEP cost/yield reference only), and karet (kg lateks; BPS SEP cost/yield reference only). The other 53 remain `butuh_riset_lanjutan`.
- These are **reference units**, not conversion factors. All 60 items retain `quantityScaleStatus: unconverted_legacy_simulation_index`; no NPC quantity is re-labelled as physical kg/ekor/buah. Price stage, quality, moisture, liveweight, and product-form gates remain attached to the reference record.
- `js/npc_order_generator.js` carries reference unit/form/status into both NPC buy and sell orders. `js/market_engine.js` preserves them through accepted orders, open orders, and buyer/seller-specific fill metadata. Tests were added in `tests/market-engine.test.js` and `tests/npc-order-generator.test.js`.
- Static source/anchor checks confirm all 60 commodity objects receive an explicit unit-status field, seven references are registered, both NPC order sides carry unit provenance, and market fills retain buyer-side reference metadata. This is static inspection only; Node regression execution and CI remain pending.

- Final propagation coverage for this patch: `tests/player-order-book.test.js` now verifies that the buyer-side physical-unit reference survives `matchAndSettle()` into persisted `snapshot.trades`; `tests/npc-order-generator.test.js` checks both NPC supply and demand reference metadata. `js/player_order_book.js` persists matched fill records by copying the complete fill object, so the new buyer/seller metadata is retained without a lossy field whitelist. No production code change was required there.

## 2026-11-10 — official source-link provenance for physical unit registry

- Extended the seven existing `MARKET_UNIT_REGISTRY` records with `evidenceLinks` arrays in `js/commodities.js`. The links point to the owner-controlled coconut contract, Bapanas data portal, BPS 2025 producer-price publications for crops and livestock/fisheries, and the relevant BPS SEP 2024 cost/yield publications.
- This is a provenance improvement only. It does not upgrade the seven reference statuses, does not add any of the remaining 53 commodities, and does not convert legacy simulation indexes into physical quantities.
- `tests/market-engine.test.js` now asserts that all seven registered reference units carry at least one valid evidence link. The test has been authored but not executed in this environment; CI must be checked before calling it passed.
- Official BPS 2025 producer-price publications: crops/horticulture/people's plantations cover monthly rural producer prices in 37 provinces; livestock/fisheries cover monthly rural producer prices in 38 provinces. These publication-level descriptions establish dataset coverage, not a blanket unit or product-stage mapping for every game commodity. Each row still requires exact table/form/grade/unit validation.
- Research next: extract exact commodity rows from both BPS 2025 PDFs, record printed table/page, Rp denominator, product form and grade, then promote only verified rows. Do not infer kg, ekor, butir, liter or liveweight solely from broad commodity category.

## 2026-11-10 — expanded physical-unit registry from official Kementan annual producer-price series

- Expanded `MARKET_UNIT_REGISTRY` from 7 to **24 unique commodity IDs** with evidence-backed physical unit/product-form references.
- The new references are based on Kementan Pusdatin, *Statistik Harga Komoditas Pertanian 2025*, including the consolidated national annual producer-price series and specific tables already recorded in `docs/COMMODITY_60_BULK_DATA_REGISTER.md`.
- Added references: kedelai, kacang hijau, kacang tanah, bawang merah, bawang putih, cabai merah, cabai rawit, ubi kayu, ubi jalar, tomat, wortel, mangga, jeruk, kopi, lada, pisang, kambing, plus retained the existing seven references.
- `pisang` is intentionally represented as `sisir`, because that is the unit printed in the cited Kementan annual producer-price series. It must not be silently converted to kg or buah.
- `ayam_pedaging` remains the earlier Bapanas `ekor` / ayam ras hidup reference; a conflicting annual-series row was not allowed to overwrite the stage-specific registry. `sapi_potong` likewise retains its existing Bapanas stage reference.
- No transaction quantity conversion has been enabled. Every catalog item still carries `quantityScaleStatus = unconverted_legacy_simulation_index`.
- Test coverage now checks evidence links for the expanded registry and validates selected newly mapped units.
- Node execution and CI remain pending; source/static verification is not a test pass.
- Remaining catalog IDs without a physical reference remain `butuh_riset_lanjutan`; they must be filled only after exact unit/form evidence is verified.

## 2026-11-10 — second official Kementan producer-unit expansion

- Expanded the physical-unit registry from **24 to 33 unique commodity IDs** using exact tables in Kementan Pusdatin, *Statistik Harga Komoditas Pertanian 2025*.
- Added: kacang panjang (Table 2.14), kangkung (2.15), kentang (2.16), ketimun/mentimun (2.17), kol/kubis (2.18), terong (2.19), pepaya (2.24), semangka (2.28), and kakao (2.33). The cited producer-price tables state **Rp/Kg**.
- Product-form labels follow the printed commodity names where relevant: ketimun/mentimun and kol/kubis. No kg conversion factor was introduced; these are unit references only.
- Corrected a contradictory regression assertion that previously expected `kedelai.marketUnitReference` to be null immediately before asserting it was `kg`. The test now consistently requires the verified reference.
- Remaining catalog entries are still `butuh_riset_lanjutan` and must not be assigned units by inference. In particular, tea is not promoted from the consumer-price table because that would be the wrong price stage for the current producer-unit registry.
- Static source/test inspection completed. Node execution and CI remain pending; no test pass is claimed.

## 2026-11-10 — livestock unit-stage research gate

- Added two verified livestock references: `ayam_petelur` = kg, product form telur ayam ras, based on BPS producer-price publication; `bebek` = ekor, product form itik/bebek hidup, with BPS explicit 1 ekor = 1.5 kg stage-weight reference.
- BPS 2025 covers producer prices for livestock and fisheries monthly across 38 provinces. BPS/Kementan data also explicitly distinguish telur ayam ras as Rp/kg from liveweight livestock references. citeturn897645search0turn897645search21
- `sapi_perah` and `domba` remain `butuh_riset_lanjutan`; no exact 2025 producer-unit row was sufficiently verified, so no unit was guessed.
- This batch is provenance-only; legacy NPC quantities remain unconverted.


## 2026-11-10 — freshwater fish producer-unit expansion

- Expanded `MARKET_UNIT_REGISTRY` from **35 to 39 unique commodity IDs**.
- Added verified physical-unit references for `lele`, `nila`, `gurami`, and `patin`: all are **kg** at the producer-stage fish reference.
- The unit basis is consistent with BPS producer-price fisheries methodology: producer fish prices are represented per kilogram, before downstream distribution/retail margins. BPS metadata for 2025 explicitly defines producer fish price in Rp/Kg and lists Nila, Lele, and Patin among the classified fish; the BPS 2025 annual producer-price publication covers fisheries producer prices across 38 provinces. citeturn248630search0turn532683search0
- Historical BPS producer-price tables also report Gurami, Lele, Nila, and Patin in Rp/kg; these historical tables were used only to corroborate the unit convention, not to invent a 2025 price. Current runtime price remains the game's existing `basePrice` until a dedicated price-series integration is authorized.
- `udang_vaname` is **not** promoted yet because an exact official national producer-unit row could not be verified from accessible 2025 evidence. It remains `butuh_riset_lanjutan`.
- Added regression coverage in `tests/commodity-storage.test.js`: registry count = 39, all registry records require unit/product form, the four new fish references require kg and stage-locked status, and all 60 commodities must retain `unconverted_legacy_simulation_index`.
- No physical quantity conversion has been enabled. These are provenance/reference units only.
- Runtime Node execution and CI have **not** been executed in this environment; do not report these tests as passed until actual output is available.
- Research next: verify `udang_vaname`, `sapi_perah`, `domba`, and remaining horticulture/plantation commodities from exact official table rows before promotion.


## 2026-11-10 — additional verified physical-unit references

- Expanded `MARKET_UNIT_REGISTRY` from **39 to 41 unique commodity IDs**.
- `bayam` is now registered as **kg**, based on Kementan Pusdatin *Statistik Harga Komoditas Pertanian 2025*, Table 2.10, which explicitly labels the producer-price table **Rp/Kg**. citeturn438733view1
- `udang_vaname` is now registered as **kg**, but deliberately with a different provenance status: `official_aquaculture_production_value_unit`. BPS Sumenep reports KKP 2024 aquaculture production for Udang Vaname with a weighted-average value explicitly expressed in **Rp/kg**. This verifies the physical unit and production-value stage, but it is **not** treated as a national BPS producer-price series. citeturn484234search7
- `sawi` remains unpromoted because the accessible Kementan 2025 publication result is a **consumer-price** table (Table 5.23), not an exact producer-price row; therefore no producer-stage unit was inferred from it. citeturn438733view2
- `teh` also remains unpromoted. The publication contains a consumer-price row in **Rp/40 gram**, while the game's current registry is intended to preserve producer-stage/product-form semantics; no silent conversion to kg is allowed. citeturn438733view5
- `sapi_perah` and `domba` remain `butuh_riset_lanjutan`; current producer dashboards expose prices but the exact unit/stage definition needed for the registry was not sufficiently verified from the accessible official documentation.
- Regression coverage updated from 39 to **41 registry records**. Runtime Node/CI execution remains pending.


## 2026-11-10 — registry reconciliation and oyster mushroom reference

- Re-inspected the actual `feat/production-tier-taxonomy` branch files rather than relying on the prior handoff count. The source registry contained **39** entries while the regression test and previous handoff claimed **41**. This was a real source/test/documentation mismatch.
- Restored the two previously documented entries that were absent from the source object: `bayam` (kg; Kementan Pusdatin *Statistik Harga Komoditas Pertanian 2025*, Table 2.10, producer-price table explicitly Rp/Kg) and `udang_vaname` (kg; BPS Sumenep citing KKP 2024 aquaculture production volume/value; production-value unit only, not a national producer-price series).
- Added `jamur_tiram` as kg with status `government_extension_farmer_sale_reference`. Ditjen Hortikultura Kementan's 2023 farmer case reports harvest volume and direct farmer sale price per kilogram. This supports the product's physical sale unit, but is a local enterprise example, not a national producer-price series: https://hortikultura.pertanian.go.id/meraup-rupiah-dari-usaha-tani-jamur-tiram/.
- Registry now contains **42 unique commodity IDs**. `tests/commodity-storage.test.js` now expects 42 and asserts the distinct evidence statuses for `bayam`, `udang_vaname`, and `jamur_tiram`.
- The 18 still-unregistered IDs remain: `sawi`, `jahe`, `kunyit`, `lengkuas`, `serai`, `tebu`, `teh`, `durian`, `alpukat`, `nanas`, `melon`, `stroberi`, `vanili`, `kapas`, `tembakau`, `sapi_perah`, `domba`, and `madu`. Do not infer units from retail prices or generic product knowledge where the registry requires a verified producer/product-stage reference.
- No physical quantity conversion was enabled; all 60 commodities retain `unconverted_legacy_simulation_index`. Runtime Node tests and CI have not been executed in this environment.


## 2026-11-10 — avocado producer-unit evidence

- Added `alpukat` to `MARKET_UNIT_REGISTRY` as **kg**, status `official_producer_price_unit_provincial_reference`.
- Evidence: BPS *Statistik Harga Produsen Sektor Pertanian Provinsi Sumatera Selatan 2024*, Table 24, explicitly titled **Harga Produsen Alpukat (Rp/kg), 2010–2024**. This verifies physical producer-stage unit in a provincial BPS series; it does not establish a national average price. Source: https://web-api.bps.go.id/download.php?f=W1VPevck%2FRcp3rWCf6MfKUtMV01JeCtkZzRuOTQ0ZHF0WXhXY1Viejk1R1R3bUdSQ09UcWFLcnluY1h5cEV4bWxhbm5EbWRwZkdvWUpoL3NNVllSUm9BaGU3SDdTUThVYmVmNzlmQjRwajdyTjN5emdycWtSZ0YxMit3U2NvM05ZOEgxelZLRC90eEgrSjlrV0Z3d3pEbURDVHFhQkc1blJxZUlaYkh2WTR2b3RnQU1uNWk2RlI3TlBsZzduWEluTWVXTVNTQkJXRCsxNmNRd0orb2lHdEVHcmxlV3VhbFQ1T0NBbEJLMm5pdUNiQVNiZ0FPRW02QjEyS2xvdjNoSFNPL2cyOE1iWC8zWERwYXJRYU82UXRqS1pJaTJnRjhGR3VUckdzL05XZXhHK0YrMXFKSk5PR3hBcnA2V2ZSRlZpNGJyZDk1Vmo4SkEyYk1M.
- Registry now has **43 unique entries**. Regression test expects 43 and asserts the provincial-reference status for avocado.
- Remaining 17 IDs without a sufficiently verified producer/product-stage unit reference: `sawi`, `jahe`, `kunyit`, `lengkuas`, `serai`, `tebu`, `teh`, `durian`, `nanas`, `melon`, `stroberi`, `vanili`, `kapas`, `tembakau`, `sapi_perah`, `domba`, `madu`.
- Kementan's April 2025 Kramat Jati table reports several herbs/fruits in Rp/kg at a wholesale-market stage. Those are not promoted into producer-unit evidence because the transaction stage is different. BPS 2025 producer-price publication covers monthly rural producer prices in 37 provinces, but PDF table extraction still needs item-level verification.
- All 60 commodities remain on `unconverted_legacy_simulation_index`; no physical quantity conversion was enabled. Node tests/CI remain unexecuted for this change set.

## 2026-11-10 — second pass on remaining 17 physical-unit references

- Rechecked the active branch before making changes: `feat/production-tier-taxonomy`, HEAD `06d2dd407d14b5c748588dbdfdfdd862f76d8c98`. Current `js/commodities.js` registry contains 43 unique IDs and `tests/commodity-storage.test.js` expects 43; all 60 commodity quantities remain `unconverted_legacy_simulation_index`.
- BPS *Statistik Harga Produsen Pertanian Subsektor Tanaman Pangan, Hortikultura, dan Tanaman Perkebunan Rakyat 2025* (catalog 7103012, released 24 April 2026) confirms monthly rural producer-price coverage for 37 provinces, excluding DKI. This is publication-level coverage only; the download endpoint returned a cache miss during this pass, so no individual commodity row, product form, or printed unit was verified from that PDF.
- Kementan Pusdatin *Statistik Terkini Ekonomi Pertanian Oktober 2025*, Table 48 (printed p.57), lists producer-price rows for Jahe, Teh, Teh Hijau Kering, Teh Pucuk Basah, Tembakau Daun Kering, Tembakau Rajang Kering, and Vanili Kering. However, the accessible table extraction does **not** print a unit denominator in its header or footnote. Values alone are not sufficient evidence to assign kg, even though a secondary mirror presents an Rp/kg label. Therefore none of these rows has been promoted to `MARKET_UNIT_REGISTRY`.
- The same publication separates producer tables (Tables 47–49) from Kramat Jati wholesale-market data (Table 63). Wholesale-market units must not be reused as producer-stage references.
- No new runtime registry entry or test assertion was added in this pass because the source-unit gate was not met. This is intentional evidence control, not an implementation omission. The registry remains 43/60; remaining 17 remain `butuh_riset_lanjutan`: `sawi`, `jahe`, `kunyit`, `lengkuas`, `serai`, `tebu`, `teh`, `durian`, `nanas`, `melon`, `stroberi`, `vanili`, `kapas`, `tembakau`, `sapi_perah`, `domba`, `madu`.
- Next evidence targets: obtain a retrievable copy of the BPS 2025 producer-price PDF or provincial producer-price tables with item-level unit denominators; inspect the official source behind Kementan Table 48 to verify its denominator and distinguish fresh/processed forms; then research horticulture and livestock entries with explicit producer-stage units. Do not infer kg from ordinary commercial convention.
- No production code or tests were changed. No local Node test execution was available; no CI result is claimed for this documentation-only update. `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — verified plantation producer-unit expansion (43 → 47)

- New primary-source evidence supersedes the earlier conservative checkpoint that had held four plantation commodities outside the registry because the October 2025 extraction lacked a visible unit header. The November 2025 official Pusdatin PDF is directly readable and prints the Table 48 unit explicitly as **Rp/Kg** (printed page 57; PDF page 70).
- Added four registry records to `js/commodities.js`:
  - `tebu`: kg, harvested sugarcane stalks; Table 48 has a producer-price row. October 2025 itself is blank, so the reference period records January–September 2025 observations and does not invent an October quote.
  - `teh`: kg, fresh tea shoots at producer stage. Table 48 separately lists `Teh Pucuk Basah` and `Teh Hijau Kering`; the dry tea is a processed form and is not silently substituted for the catalog's harvested crop.
  - `tembakau`: kg, dried tobacco leaf. The source separates `Tembakau Daun Kering` from `Tembakau Rajang Kering`; the latter remains a distinct processed form.
  - `vanili`: kg, dried vanilla pods, matching the explicit `Vanili Kering` row.
- Source: Kementerian Pertanian Pusdatin, *Statistik Terkini Ekonomi Pertanian — November 2025*, Table 48, printed p.57, PDF p.70, official PDF: https://satudata.pertanian.go.id/assets/docs/publikasi/Terkini_Ekonomi_Pertanian_November_2025_sign.pdf. Table 48's heading explicitly prints (Rp/Kg), and the source lists the four named product forms. The publication states it compiles producer prices from relevant official systems; Table 48 is separate from the Kramat Jati wholesale-market table.
- Regression test updated from 43 to **47** unique registry entries and checks all four units plus product-form distinctions. Source commit: `a05ae9d904655e9b51459e91684e505c6531a2d0`; test commit: `cc278a6daeffdc13140f5496e1982c62312c00d5`.
- Remaining **13/60** without sufficiently verified producer/product-stage unit references: `sawi`, `jahe`, `kunyit`, `lengkuas`, `serai`, `durian`, `nanas`, `melon`, `stroberi`, `kapas`, `sapi_perah`, `domba`, `madu`. Do not infer physical unit from common trade convention.
- All 60 catalog commodities remain `unconverted_legacy_simulation_index`; this work only establishes reference units and product forms, not quantity conversion factors or scale. No local Node test execution was available. CI for the new test commit has not yet been confirmed.
- `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — provincial horticulture producer-unit expansion (47 → 50)

- Added three further verified physical producer transaction units:
  - `sawi`: **kg**, product form `petsai/sawi segar`. BPS Kabupaten Jeneponto, *Statistik Tanaman Hortikultura Kabupaten Jeneponto 2021*, Lampiran 4, explicitly labels the average producer-price table `Rp/Kg` and includes Petsai/sawi for 2018–2021. This is a district/provincial reference, not a national price series.
  - `nanas`: **10 kg** transaction lot, not silently normalized to 1 kg. BPS Provinsi Sumatera Selatan, *Statistik Harga Produsen Sektor Pertanian 2021*, Table 2.2.4 is explicitly titled `Harga Produsen Nanas (Rp./10 kg)`.
  - `durian`: **10 kg** transaction lot, not silently normalized to 1 kg. The same BPS Sumatera Selatan publication, Table 2.2.5 is explicitly titled `Harga Produsen Durian (Rp./10 kg)`.
- The BPS Sumsel publication defines producer price as the transaction between the farmer/producer and buyer and explains that units are converted to explicit wholesale-trade standards (kg, 100 kg, 10 fruit, bunch, etc.). This supports preserving `10 kg` as the source-defined unit basis rather than assuming one kg.
- Official sources: BPS Jeneponto 2021 PDF (Lampiran 4, producer table in Rp/Kg): https://web-api.bps.go.id/download.php?f=Nb%2FFKKybTQa7SaWiLdjH9ndtYWFrQ3czbVBSbDdROTg0bVFVYUF3bkJXZy94bTB5dS9vZnFWS2U5b21GaC9vRTFSZC9sVW9Fajl1eXFZQS9UeDNzY3kxR3lkZTNnVVFlaEZzWTZ4aFdpSlFEZDQvOWZaa05PWWQralVBSVJiSFdGQ3lDeTRqcnpydnNZcUs2SVQ3TkNHWDR4Rks4dlhMam13SjJ6bjcyR2tGMFRqdW5pRGR0b1RvNWpOS1R2SDVXczluOU94RUx5ZkxMbExXUEU3QjBEWFNGbTNDR1dKSEo1L3pZNXNhU2p3VmY2T0VGS0tSYzAzd0pHc1lDeUM3cEoxejIvZGZObmM4M1U4VjYwcEwwdk5kR3I5YlFMcjQwSkozRkR3PT0%3D. BPS Sumsel 2021 PDF (Table 2.2.4–2.2.5, contents pp.52–54): https://web-api.bps.go.id/download.php?f=+2oVyr3e9pVdwBbSpnOTXGVKQmRYM01nNHA1YmdQNUwyZllqaVR6VnJCR0RXNlRVRlpKTW9xOVJGWWhia2twLzBLc1pJYXB0Wlpwc21uMktPT0M5c0x6MThUQWhwODZmMkxtL0prZnZ6cWM1bnNYUkVsa1k5bG4vUjdhRStWZzJMdDBuSG1COWVTM28wYSt0dzJ4bTBycUxoTnptY3JsRUtiSWFQUmlYR0dYYWpVZERzWVcrZ3dEL1dJRTU5WE1FYXd1L0VOUXdRbE9mVkxRL3VoU0dJRHVxeWlha2tBL3c2MTBhSWxENmxHdWlYcXAvR2hpTnBqVWpVUlJiZDhTR0MwWFFlM09tRXNsNTF4WjRQMkVpS3FUYUxFUHZvU3p1bnRBOThkRUFWSE5GT3JPdVVIdlN5NzRScHMybUYvdTU3V0Nxa3lzVGFWRkJNNzRO.
- Regression expectation increased to **50/60** and checks `sawi=kg`, `nanas=10 kg`, and `durian=10 kg`. Source commit `3c263266bfb6cbaac1d97252f22a3de7216c7a95`; test commit `764aded04fec3cc6055f0e9b688469846da04cbb`.
- Remaining **10/60** without sufficiently verified producer/product-stage unit references: `jahe`, `kunyit`, `lengkuas`, `serai`, `melon`, `stroberi`, `kapas`, `sapi_perah`, `domba`, `madu`. Note: separate BPS evidence for melon may use a 100 kg lot; do not convert that transaction unit without preserving its source basis.
- All 60 catalog quantities remain `unconverted_legacy_simulation_index`; no conversion factors or physical stock arithmetic were activated by these registry additions. Node tests were not run locally; CI remains unconfirmed. `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — BPS Central Java producer-unit expansion (50 → 55)

- Added five physical producer transaction-unit records from BPS *Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023*, Volume 5 (2024), catalogue 7103017.33, publication 33000.24104. The publication states the survey covers monthly rural producer prices across 29 regencies in Jawa Tengah and defines producer price as farm-gate transaction price; its standard wholesale units include kg, 100 kg, and other explicit lot units.
  - `melon`: **100 kg**, Figure 8, printed p.28; explicitly `Rp/100 Kg`.
  - `jahe`: **50 kg**, Appendix 11, printed p.62; table column header explicitly `(50 Kg)`.
  - `kunyit`: **50 kg**, same Appendix 11 and header.
  - `lengkuas`: **50 kg**, same Appendix 11 and header.
  - `serai`: **1 ikat**, continued Appendix 11, printed p.63; table header explicitly `(1 Ikat)`, source spells the commodity `Sereh`.
- Source PDF: https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D
- Regression expectation increased to **55/60** and now checks `melon=100 kg`, `jahe=50 kg`, `kunyit=50 kg`, `lengkuas=50 kg`, and `serai=ikat`. Source commit `69526321f296db4bace40c46606c500d6b8ecf19`; test commit `d9cbf8d85197eb623e66ffb1810c5c8f4b33528a`.
- Remaining **5/60** without sufficiently verified producer/product-stage unit references: `stroberi`, `kapas`, `sapi_perah`, `domba`, `madu`. Do not infer kg/liter/head from common trade convention.
- All 60 catalog quantities remain `unconverted_legacy_simulation_index`; registry units are source transaction units and are not yet scale conversion factors. In particular, 50 kg, 100 kg, 10 kg, and bundle units must not be treated as kg until explicit conversion factors are introduced and tested.
- Node tests were not run locally. CI has not yet been confirmed for this change set. `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — BPS livestock producer-unit expansion (55 → 57)

- Added two livestock asset references from BPS *Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023*, Volume 5 (2024), catalogue 7103017.33, publication 33000.24104:
  - `sapi_perah`: **ekor**, product form live dairy cow with a source-defined reference weight of **250 kg/head**. Appendix 15 header explicitly states `Rp/Ekor (250 Kg)`.
  - `domba`: **ekor**, product form live sheep with a source-defined reference weight of **30 kg/head**. Appendix 16 header explicitly states `1 Ekor (30 Kg)`.
- This source is a provincial producer-price reference across 29 Jawa Tengah regencies for 2023. The weight reference is a classification denominator, not a universal biological weight distribution and not a conversion factor for all game animals.
- Source PDF: https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D
- Regression expectation increased to **57/60** and checks both IDs, transaction units, and reference weights. Source commit `08abc6bbf22e2674a52bdfbfc5f29980b1c5bc8c`; test commit `908db18bc7086cd8f7a9e5d5ca137c22cf796b33`.
- Remaining **3/60** without sufficiently verified producer/product-stage unit references: `stroberi`, `kapas`, and `madu`. Do not infer units from common commercial convention.
- All 60 catalog quantities remain `unconverted_legacy_simulation_index`. No conversion factors have been inferred from the 250 kg/head or 30 kg/head reference categories.
- Node tests were not run locally. CI has not yet been confirmed for this change set. `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — forest honey unit evidence (57 → 58)

- Added `madu` as **kg**, but with a deliberately restricted product scope: `madu hutan` (forest honey). BPS Kabupaten Melawi, *Statistik Harga Produsen Perdesaan Kabupaten Melawi 2023*, Table 4.2 explicitly lists commodity `Madu Hutan` and unit `KG` in the forestry subsector. The survey's farm-gate price definition and direct producer interviews are documented in the same publication.
- This evidence does **not** establish that managed apiary honey and forest honey have identical producer-price behavior, quality, moisture, or supply costs. Registry status is `official_forest_honey_producer_unit_scope_limited`; do not use this source to calibrate apiary prices or honey quality.
- Source: https://web-api.bps.go.id/download.php?f=7tlwHt%2F6ImJPo8ETIdREK0kyNzJGdlhYK05ndklvakJkcGJ3SmtxcXZBem95Q1NzQW9SOFhGb3FBMVoxby9UQTd6T3FpeVkvRTV1Zm1tOFIwdWw5S2RWYk94SVRrY1l1RHF0TGcrSkFGOHRBeG1ERnZTRTRBMnQreEp5eDNXMzJvM3lvckE1Vm5nblc2K3QyRHFwZ1UzSFVvMXhxd01nWG1SOCs0VUEwVDZOTE8yS2h1dUQxWHdYbzhhOGFPSW9aUTYrUmtTQUdEL0pETXJwMW80djlWaThwdDJObERGays4TVdPc3hoRkpORU1tdVJNY3FHdFYybFdnNklFQlJXMTM5eElUaUF2YW5hRWY4RGxXMjNwNHdLb2R2TTh0TVlRNXJEMjF3PT0%3D
- Regression expectation increased to **58/60**, and the test asserts the restricted status string. Source commit `68349ec7673579c29b24bf463f447107e09cfc62`; test commit `187c1b59685c46e5c8f9dd8eee499084fc32aabb`.
- Remaining **2/60** without sufficiently verified producer/product-stage unit references: `stroberi` and `kapas`. Current evidence searches did not yield an accessible official producer-price table with an explicit unit for these two catalog products. Mark them `butuh_riset_lanjutan`; do not infer kg.
- All 60 catalog quantities remain `unconverted_legacy_simulation_index`; source transaction units are references only, not conversion factors. Node tests were not run locally and CI is unconfirmed. `main`, `peta.html`, and `js/map_engine.js` remain untouched.

- Follow-up test hardening: `tests/commodity-storage.test.js` explicitly asserts that `registry.stroberi` and `registry.kapas` remain undefined until evidence is available. Test-only commit: `e55fc72e4c23aac76ea9b021deea68fe1957d5fb`.


## 2026-11-10 — re-audit evidence gaps: strawberry and cotton (58/60 unchanged)

- Rechecked the remaining two unregistered commodity IDs against official-source search results. No new entry was added to `MARKET_UNIT_REGISTRY`; the evidence threshold remains an explicit producer/product-stage physical transaction unit, not a plausible household or retail unit.
- **Stroberi:** BPS Kabupaten Jeneponto, *Statistik Hortikultura Kabupaten Jeneponto 2017*, Table 4 reports the producer-price table in Rp/kg but the strawberry row is blank for 2014–2017. The later Jeneponto 2014–2017 table likewise shows dashes for strawberry. A blank row does not establish a locally observed strawberry producer-price transaction. The BPS 2025 national producer-price publication covers horticulture in 37 provinces, but its accessible landing-page metadata does not identify a strawberry unit or a specific strawberry price table. Keep `stroberi` outside the unit registry.
- **Kapas:** Kementan's Satu Data catalogue lists provincial cotton production and productivity datasets for 2014–2021. Those are production/productivity series, not an explicit producer-price transaction-unit definition for the game commodity's product stage (seed cotton vs. lint vs. cottonseed). Do not assume that the commodity called `kapas` means lint cotton or that a production unit automatically proves the producer-price unit. Keep `kapas` outside the unit registry.
- Official source references:
  - BPS producer-price publication 2025 (catalogue 7103012; released 24 April 2026; monthly rural producer prices across 37 provinces excluding DKI Jakarta): https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan--hortikultura--dan-tanaman-perkebunan-rakyat-2025.html
  - BPS Jeneponto horticulture producer-price table showing strawberry dashes: https://web-api.bps.go.id/download.php?f=sGdOXRpq8N4LM+S%2Fo5IZjlFzVU1CL082VXhUdkNTSFRobW55bTZXY3pVNFdrUW85YXlyeGhGeTltcWwxY3JyOTk4VGVLelZrSURmcEpDM3FyZnlZNmNvVXRkaHNweEVWZGluOElUNWtZbEFRbWUreklPQmNFMzdiU1lxQW5OZVZiMjZ2cXJOOUE3cmtlOWgzS0NMQWhlUnlWcUM3ZlhnR2psUFFzTGtGTHVESDZVc280RWRidXJjUzhQUVpIemsxN3cyeElqSFo2b2VucjVscTFJbGw0YXVZN3oxL2t2aHY4d2JHTGtsczEyTitlMjIyeTJUdSs2K3lTaGUxamN6dlpmYmdaNnhleWNsUm5VLzBQbjM4NTA2akJiK2J0dGh0TzhhN0JnPT0%3D
  - Kementan Satu Data catalogue listing cotton production/productivity datasets: https://satudata.pertanian.go.id/datasets/
- Research limitation: the BPS 2025 PDF download endpoint was listed on the official publication page but was not retrievable in this research session (cache miss). Therefore this review does not claim that the complete PDF contains no strawberry or cotton records; it only records that the accessible official evidence did not establish the required units. Further primary-source inspection is still required.
- Regression target remains **58/60**. Existing tests should continue to assert `registry.stroberi === undefined` and `registry.kapas === undefined`.
- No physical quantity conversion is authorized by this research. All 60 catalogue quantities remain `unconverted_legacy_simulation_index`; a production tonnage series, price unit, and game inventory base unit are separate data contracts.
- Node tests were not executed in this session. No CI run/status was verified. No changes to `main`, `peta.html`, or `js/map_engine.js`.


## 2026-11-10 — player order quantity provenance alignment (legacy scale retained)

- Official methodology check: Kementan Pusdatin *Statistik Harga Komoditas Pertanian 2025* explains that producer-price units can be kg, quintal (100 kg), 10 pieces, bundles, etc.; local units are converted to standard units for statistical reporting. The printed transaction basis, the statistical standardized basis, and Agrotycoon's inventory base unit are therefore separate data layers. Do not assume that a displayed statistical unit is already the game's physical inventory unit.
- Source: https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf (methodology section, producer prices); supporting BPS methodology text: https://web-api.bps.go.id/download.php?f=RudLOKdWED+bcBwvwic1unB4MG5vdnUyOUJEQUNITmQvb3FFRXdXZkpqS1g0ckowYW5LU0EyY3IrMGpKRFFFK09ScVllNURsL0lEQXVINHVZVnplQm5lYzg3Z3l4Zi9NMWZkbURyWkpycWgxNnFHUFhwTEdRK2xpWmFVNzB0TDNuMXhrWHlBZ0dEK1RtRUtLUWFITHpXYmsrWTU4TTV0L3RnQmdZS3VReFhYaU5NdmNXZ29MVkU1UCtUR0xJdUV0eGtzRzZmM3BLVTdlRTJHWWx5YVpaS041blU5eDRSMEJaRlY1VlhvYVhLSlZHeVRiN1A2dmhFdnp3S2dSOWJ5cVoxd2pXRDZvR0dJZEZPbzAwZWNjdVZaNmZLVTBMaFZpd3JVWFhRPT0%3D
- Code change: `js/player_order_book.js` now attaches explicit quantity provenance to every newly submitted player order:
  - `quantityUnit: unconverted_simulation_market_units`
  - `quantityCalibrationStatus: legacy_index_to_physical_unit_conversion_pending`
  - `quantityScaleStatus: unconverted_legacy_simulation_index`
  - the verified `referencePhysicalUnit`, `referenceProductForm`, and `referenceUnitStatus` are copied from the commodity registry when available; unresolved references remain null / `butuh_riset_lanjutan`.
  - `quantityBasis` identifies player inventory's legacy simulation-unit basis. This is metadata only; it does not convert, round, rescale, or change any inventory quantity.
- Regression tests in `tests/player-order-book.test.js` now check player-order provenance, fill-side provenance on player/NPC trades, and metadata consistency across all 60 catalog commodities. The two commodities without a verified physical reference (`stroberi`, `kapas`) retain null reference physical unit while their quantities remain explicitly legacy simulation units.
- Commits: implementation `21d120307fbe1e9775b181d9c24731d2322b6144`; initial provenance tests `d33c9f7c3f968ac68913288b5719d66a37531bd7`; NPC/player fill fixture alignment `d3646825febaea768807bdf84516ae894c5ce1bd`; all-60 coverage `72da0fd91b8bcfed366f1c9b33876a79c081ab39`.
- Important remaining control: `market_engine.js` still permits matching orders with different or missing quantity metadata and only labels the fill as mixed/unverified. A subsequent change should add a compatibility gate that prevents unlike quantity contracts from matching, while preserving/migrating pre-existing legacy save orders safely. Do not activate physical conversion as part of that gate.
- All 60 catalog quantities remain `unconverted_legacy_simulation_index`. No conversion factor is introduced. No test execution or CI result is claimed for this commit set.
- `main`, `peta.html`, and `js/map_engine.js` remain untouched.


## 2026-11-10 — quantity-contract matching gate and legacy-save migration

- `js/market_engine.js` now partitions order matching by the complete quantity-scale contract: `quantityUnit`, `quantityCalibrationStatus`, and `quantityScaleStatus`. Buy and sell orders can only fill when all three fields agree. A price-crossing pair with incompatible contracts is not executed and is returned in `quantityMismatches` with reason `quantity_contract_mismatch`.
- Mismatched orders remain visible/open and reserved; the engine does not silently discard either order. The player order book stores mismatch details in `lastMatch.quantityMismatches` and returns them to callers. They can expire or be cancelled through existing flows.
- `js/player_order_book.js` now migrates legacy saved player/NPC orders that have **none** of the quantity-contract fields. Since the game has not enabled physical quantity conversion, these old records are explicitly tagged as `unconverted_simulation_market_units` with `legacy_index_to_physical_unit_conversion_pending` and `unconverted_legacy_simulation_index`. Product reference metadata is copied from the current registry where available. Partially populated contracts are not overwritten; this avoids guessing whether a partially upgraded record was intended to represent another scale.
- Regression coverage added:
  - market engine refuses a price-crossing physical-kg vs legacy-index fill and reports the mismatch;
  - player/NPC integration preserves both open orders and leaves cash/inventory unchanged on a mismatch;
  - legacy saved player and NPC orders migrate to the common legacy contract;
  - existing all-60 player order metadata coverage remains in place.
- Commits: matcher gate `7a12f24f2400cb3f248c3e0d9815c72a58e935a4`; player-book mismatch reporting `2b5b82516d4f3cbc70b35bcaac4de174a2c4bb7e`; market matcher regression `ad6450c23ee5bf48ca09d428e8bccf2aad80bb90`; player/NPC mismatch regression `96d31adecb3c85222d0feee47d04f97d5ada7070`; legacy save migration `d21f81bbf7a16bc4b8d5df11a1cd59385d7156fc`; migration regression `d67cd660a173bf64e63f1a913afd95eb40ce9380`.
- The compatibility gate compares the simulation scale, not the producer reference unit: `kg`, `100 kg`, `10 kg`, `50 kg`, `ikat`, and `ekor` remain reference labels only until physical conversion is explicitly designed and validated.
- No physical quantity conversion, unit normalization, rounding, inventory rescaling, or price rescaling was introduced. All 60 catalog quantities remain `unconverted_legacy_simulation_index`.
- Tests were added/updated but not executed in this session; no CI pass/fail is claimed.
- `main`, `peta.html`, and `js/map_engine.js` remain untouched.


- Follow-up test hardening: all-60 player-order coverage now obtains each order price through `MARKET_ENGINE.getPrice(item.id)` rather than assuming `item.marketPrice` is initialized in the test harness. Test commit: `cb94c8f55bea9c0962876cea77d6dc9a619a551c`.

## 2026-11-10 — three-layer commodity quantity contract and storage guard

- Added QUANTITY_CONTRACT_REGISTRY to js/commodities.js for all 60 catalogue commodities. The schema separates:
  - sourceUnit: exact source-statistic/producer-price unit when verified;
  - transactionUnit: source-defined producer transaction lot (preserving kg, 100 kg, 50 kg, 10 kg, ikat, sisir, ekor, and buah without normalization);
  - inventoryBaseUnit: explicitly remains legacy_simulation_index;
  - physicalInventoryBaseUnit: null until a physical storage basis is established;
  - conversionFactor: null for all 60;
  - conversionStatus, conversionTest, sourceRef, sourceUnitStatus, and quantityScaleStatus.
- window.AgroCommodityUnits version advanced to 0.2.0; it now exposes quantityContracts, getQuantityContract(id), and canConvertQuantity(id). canConvertQuantity returns false unless a verified positive factor and physical inventory base unit both exist.
- Registry coverage remains 58/60 source transaction units. stroberi and kapas remain null with butuh_riset_lanjutan; no conventional unit was inferred.
- js/commodity_storage.js now tags newly received lots and legacy migrated lots with the legacy quantity contract. A receipt explicitly declaring physical kg or another non-legacy scale is rejected with quantity_contract_not_enabled. FIFO consumption refuses to mix multiple or incomplete quantity contracts for the same commodity and returns quantity_contract_mismatch rather than consuming ambiguous quantities.
- Added tests/commodity-storage.test.js coverage for all 60 quantity contracts, preserved source lot units, unresolved strawberry/cotton references, blocked conversion, physical receipt rejection, mixed-lot consumption protection, and legacy lot migration.
- Commits: quantity registry bb0b26d2a8ac809d0886a03651c62da42427ecb9; storage guard 9a16ef43fd3a6dc778fe0a1492527d5f4de2c274; regression tests b654a5d881774b46ba0523c9f7c1227345d1813f.
- No physical conversion factor, inventory rescaling, unit normalization, or price rescaling was introduced. Existing gameplay quantities remain legacy indices. Test files were updated but tests were not executed in this session; no CI result is claimed.
- Next required work: map production/harvest yield, transformation recipes, inventory accounting, HPP, and player/NPC order interfaces to explicit quantity contracts. Physical conversion must remain blocked until each commodity/form has a measured or official conversion factor and a regression fixture.
- main, peta.html, and js/map_engine.js remain untouched.

## 2026-11-10 — production, harvest, and finished-goods quantity provenance

- js/commodities.js quantity contracts now expose transactionProductForm separately from the source citation. This is the product-form reference, not a conversion rule.
- js/commodity_transformation.js now propagates quantity provenance into each planned recipe input/output. Every planned quantity remains unconverted_simulation_market_units / unconverted_legacy_simulation_index; the source producer transaction unit is exposed only as a reference label. Synthetic/unregistered recipe IDs remain pending and are not assigned an invented physical unit.
- js/land.js harvest now attempts to record the storage lot before changing aggregate inventory or clearing plot WIP. If lot receipt fails, harvest stops with aggregate inventory, carrying cost, and plot WIP unchanged. Successful harvest logs carry agronomy_yield_model quantity basis and the legacy scale contract, plus the verified reference unit/product form when available.
- Processing now writes a separate finishedInventoryQuantityMeta record for finished goods and adds input/output quantity-scale provenance to production logs. Existing finished stock without metadata is treated as legacy scale; a finished-stock record with an incompatible explicit contract blocks additional processing and sale. Recipe display units such as kg, porsi, or unit remain declared labels and do not imply physical conversion.
- Added regression coverage: tests/commodity_transformation.test.js checks recipe input/output quantity metadata and that producer reference units do not change the actual legacy quantity scale; tests/commodity-processing-runtime.test.js checks finished inventory and processing logs retain legacy scale metadata; new tests/commodity-harvest-quantity.test.js checks harvest receipt failure is atomic and successful harvest logs provenance.
- Commits: product-form field 41ec4411bcac617ab3561c35e1c96f75817e946c; recipe plan provenance d3d397f797255969a37d3eb2380dc4728a001179; product-form binding correction 7680bab4b2e47306930df4e3641023a5f559253a; harvest/processing integration ddbdfd5a0b03f67a61459491b356b45a1ed7f5c0; recipe tests 22f387a69d24e12f11b7df7f51046836aa87ff3b; processing tests faac7ff3b363224f9afc5aca98e29a6ba18d2263; harvest regression ccee6eeb9873d3fc49b0fb62df3031bcc1586057; finished-goods sale guard d370827f8fb89b590ac3fd7fa46d48d9a3c96e74.
- No conversion factor, physical yield calibration, unit normalization, stock rescaling, or price rescaling was introduced. Existing recipe unit labels and agronomy yield values remain game-model parameters, not independently validated physical calibration. Butuh riset lanjutan for yield calibration and processing output ratios by commodity/form.
- Tests were added/updated but not executed in this session. No CI pass/fail is claimed.
- main, peta.html, and js/map_engine.js remain untouched.

- CI wiring: `.github/workflows/targeted-regression.yml` now explicitly runs `tests/commodity-processing-runtime.test.js` and `tests/commodity-harvest-quantity.test.js` in the standalone Node regression step. Workflow commit: `1f7a0889cb841c7613b886532c607fc1e1e1ace2`. The latest commit has no reported status checks yet; workflow execution is not claimed.

## Quantity-contract correction — explicit physical declaration guard (2026-11-10)

- Corrected `js/commodity_transformation.js` so an explicit `quantityUnit` on a recipe input/output is no longer ignored. Declaring `kg`, `buah`, etc. still does not prove a conversion; if no verified conversion exists, execution is blocked with `physical quantity execution is not enabled`.
- This preserves the separation between a recipe's human-readable unit label and the actual legacy simulation quantity scale.
- Correction commit: `c497bdfb22189e4de397f4ae2630022488e7b0d4`.
- CI execution remains unverified because no workflow run is currently retrievable for the new branch commits.


## Storage / harvest / processing quantity-integrity continuation (2026-11-11)

- `js/commodity_storage.js`: added non-mutating `planLotConsumption()`. `consumeLots()` now plans the complete FIFO consumption before mutating any lot, so a shortfall cannot partially consume stock.
- Quantity-contract checks remain mandatory for storage consumption. Mixed/incomplete contracts are rejected before mutation.
- Added regression coverage in `tests/commodity-storage.test.js` for non-mutating preflight and atomic shortfall behavior.
- `js/land.js`: processing unit-economics inputs and finished-goods metadata now explicitly carry the legacy quantity contract. Recipe units remain labels; they do not activate physical conversion.
- Added runtime source regression coverage in `tests/commodity-processing-runtime.test.js`.
- No numerical harvest yield, conversion quantity, HPP, price, or accounting amount was rescaled.
- Commits: `284ba938962d1a216e9e09f85fa73f265e685d3b`, `4f29150d08e2294a382bf76ac64c03a312e7be52`, `0fed23ce0a7a217dab0b9f777c462c6958921f36`, `cdef9a504df5c56153706d816523fb41c2c090d3`.
- Test execution is still not claimed; latest branch workflow result is not available through the current GitHub workflow-run connector.



## 2026-11-11 — agriculture transaction lot preflight / atomicity continuation

- js/land.js now preflights AgroCommodityStorage.planLotConsumption() before any HPP/cash mutation for raw agricultural sales and before conversion/distribution cash mutations for processing.
- A lot shortfall or quantity-contract failure therefore aborts before recordBusinessCogs() or spend() can change accounting/cash. The existing consumeLots() remains the final FIFO mutation step after the preflight.
- Added regression coverage in tests/commodity-processing-runtime.test.js with a storage stub: successful processing must call plan before consume, while failed lot preflight must leave cash, accounting, and inventory unchanged. Raw-sale lot preflight failure is covered as well.
- Commits: implementation 9ea8f571b5574a0ed7b356a64d1ed2fd464c3cad; regression 1c36bdd27198f583c91cb1819bc693ecc89320a3.
- This is a preflight/atomicity guard, not a rollback mechanism. Because spend() checks cash synchronously and the total cash requirement is validated before mutation, the expected second-spend cash failure is prevented; unexpected runtime exceptions still require broader transaction rollback infrastructure.
- No commodity quantity, physical conversion factor, price, HPP, or map code was changed. main, peta.html, and js/map_engine.js remain untouched.
- Tests were not executed in this session; no CI pass/fail is claimed.


## 2026-11-11 — aggregate inventory vs storage-lot invariant

- js/commodity_storage.js planLotConsumption() now returns the total available quantity in eligible storage lots during preflight. The value is informational for callers and is computed without mutation.
- js/land.js raw agricultural sale and commodity processing now require the preflight lot quantity to equal the aggregate inventory quantity for that commodity within a small floating-point tolerance. Divergence blocks the transaction before HPP, cash, revenue, or inventory mutation.
- This closes a consistency gap where aggregate inventory could previously disagree with the lot book while the requested quantity itself was still satisfiable from lots.
- Regression coverage: tests/commodity-processing-runtime.test.js blocks aggregate/lot divergence; tests/commodity-storage.test.js verifies the preflight available quantity and non-mutating behavior.
- Commits: storage availability de754c09d6d37f94846455126d7cc830acf35b64; land invariant b98d51c3f45e508e230b444c8adc2d9ac9a46a79; processing/runtime regression abed6ae5b0d2f39bebd3da9db92cb0e26923b8fe; storage regression be3fca36f297a66b34fbdd77f94597471fef4c14.
- No physical conversion, quantity rescaling, price change, HPP formula change, or map change was made. Tests were not executed in this session; no CI pass/fail is claimed.


## 2026-11-11 — spoilage consumption gate and lot-cost write-off correction

- `js/commodity_storage.js`: `planLotConsumption()` now reassesses every age-known lot before it can be consumed. Lots assessed as `expired` or `spoiled` are excluded from FIFO eligibility and are surfaced as `unusableLots`; they are never silently sold or processed.
- The preflight `available` quantity now means **eligible, non-expired/non-spoiled lot quantity**. If requested quantity cannot be met because spoiled/expired lots are the only remaining stock, the result is `lot_quantity_unavailable_due_to_spoilage`. The preflight remains non-mutating.
- `js/day.js` already owns the daily write-off path for expired/spoiled storage lots. It now values each lot's write-off using that lot's `unitCost` when available, rather than applying the aggregate average inventory cost to every expired lot. This preserves lot-level HPP/cost provenance when batches have different acquisition costs.
- Existing daily write-off behavior remains: aggregate inventory and `inventoryCost` are reduced, the expired/spoiled lot is zeroed and removed, `recordBusinessCogs()` posts the loss to the agricultural inventory-susutan account, and `dayLog.storageWriteoffs` records day/lot/commodity/quantity/value/reason.
- Regression coverage in `tests/commodity-storage.test.js` verifies that an expired lot is excluded while a later good lot remains consumable, and that a spoilage-only shortfall leaves storage lots unchanged.
- Commits: storage gate `cc667fecf805d3aa1b43efe159c65b608cf5f651`; storage regression `22b1ff4a77b24257a55debf5f56294fbfedd6345`; lot-cost write-off correction `f8b21b40ec2d2818398965bbc4c45774d403c43e`.
- Important invariant: an expired/spoiled lot that has not yet gone through the daily write-off still causes the land transaction aggregate-vs-eligible-lot check to fail; the transaction is blocked rather than consuming unusable stock. The daily cycle must perform the write-off to restore aggregate inventory/lot consistency.
- No physical conversion, quantity rescaling, price change, HPP formula change, or map change was made. `main`, `peta.html`, and `js/map_engine.js` remain untouched.
- Node tests were **not executed in this session** and no CI pass/fail status is claimed.

- Follow-up regression `f61e4312456cedd3cfa6a98b5f7bd4640efca8f5` additionally verifies `consumeLots()` itself remains atomic when all available stock is explicitly mold/spoiled.


## 2026-11-11 — lot-level storage write-off regression hardening

- js/day.js: extracted the existing expired-storage write-off calculation into writeOffExpiredStorageLot(state, result, lot). The daily cycle still owns the write-off timing and dayLog.storageWriteoffs; the helper isolates valuation/mutation so different lot acquisition costs can be tested directly without changing the gameplay rule.
- Write-off valuation remains lot-specific: lot.unitCost is used when finite; aggregate average inventory cost is only the fallback for legacy lots without a unit cost. Aggregate quantity and inventoryCost are reduced by the same write-off value, and the lot is marked/removed exactly as before.
- Added tests/day-storage-writeoff.test.js covering: (1) expired cheap lot beside higher-cost remaining stock, (2) multiple expired lots with distinct unit costs, and (3) legacy fallback to aggregate average cost when lot unit cost is absent.
- .github/workflows/targeted-regression.yml now includes tests/day-storage-writeoff.test.js in the standalone Node regression sequence.
- Commits: helper integration 070555bd073a08782699941eb6c2636fd972ef28; regression 92c257a92a17b24af72d86c32bf50cb1e3929d33; CI wiring 51960b2d716893ba5c3b3426958801825d30f809.
- Tests were added but not executed in this session; no CI pass/fail is claimed. No physical conversion, quantity rescaling, price/HPP formula change, or map change. main, peta.html, and js/map_engine.js remain untouched.


## 2026-11-11 — FIFO HPP aligned with storage lots

- js/commodity_storage.js: planLotConsumption() now returns lot-level consumedCost and remainingCostValue. HPP is derived from the actual FIFO lots selected for consumption, using each lot.unitCost; aggregate average cost remains only a fallback for legacy lots without unitCost.
- js/land.js: raw commodity sales and commodity processing now use the storage lot plan for HPP valuation when the lot engine is available. The old weighted-average valuation is retained only as the compatibility fallback when the storage engine is unavailable.
- This closes the specific inconsistency where, for example, 2 units at Rp100 plus 3 units at Rp300 could previously be sold using aggregate weighted-average HPP (Rp220/unit) while FIFO removed the Rp100 lots, leaving aggregate inventory cost inconsistent with the surviving lots.
- Added regression coverage in tests/commodity-storage.test.js for FIFO HPP and for HPP after an expired cheap lot is removed while a higher-cost survivor remains.
- Updated tests/commodity-processing-runtime.test.js storage stubs to expose consumedCost required by the new HPP preflight.
- Commits: 8592c92e16d1c8b2870d74140a71374e215d6656; 9ce392101e180d196f773bdaedb48c7b5b1bf492; f270cc23a8c58483e2b776600136c66805617083; 68e64c25944584c06f36262dd2d626a31f331273; 1965633d51b985474793b9eadcca7cab081d71f1.
- The latest commit has no workflow run visible yet. Tests were not executed locally in this session; no pass/green claim is made.
- No quantity rescaling, physical conversion activation, price formula change, or map change. main, peta.html, and js/map_engine.js remain untouched.

## 2026-11-11 — finished-goods FIFO HPP provenance

- js/land.js: finished-goods production now records a separate finishedInventoryLots lot ledger with quantity, unit cost, cost value, and the same legacy quantity contract used by the aggregate finished inventory.
- sellFinishedCommodity() now uses FIFO lot valuation when a finished-goods lot book exists. The aggregate finishedInventoryCost is reduced by the actual cost of the lots consumed, rather than weighted-average HPP. Existing saves without a finished-goods lot book retain the weighted-average compatibility fallback.
- Finished-goods lot consumption is preflighted before the COGS posting and aggregate inventory mutation; the final lot mutation is verified against the planned lot references.
- tests/commodity-processing-runtime.test.js now verifies a two-lot case (2 units at Rp100 + 3 units at Rp300): selling the first 2 units posts Rp200 HPP and leaves Rp900 carrying cost on the remaining 3 units.
- Commits: implementation 922716cbccaf45287a96cd8593bcd422bb3a19d8; regression 444e9f40a8a3a7a0e5f76f015fc00a56e487572c.
- No physical conversion, quantity rescaling, price rescaling, or map change was introduced. main, peta.html, and js/map_engine.js remain untouched.
- Tests were updated but not executed in this session; no CI pass/fail is claimed.

- Follow-up fix: 112b03e800aa9366eb2c23df3c034e9575b76ec7 defers finished-goods lot creation until cash/lot input mutation is ready, preventing an insufficient-cash processing attempt from creating a phantom finished-goods lot.

## 2026-11-11 — finished-goods expiry/write-off accounting

- js/day.js now has a finished-goods expiry/write-off path independent from raw-material storageLots.
- A finished-goods lot is eligible for automatic write-off only when the lot explicitly carries shelfLifeDays and reaches that age, or is explicitly marked expired/spoiled. No unsupported shelf-life duration is invented for existing recipes.
- Write-off uses the lot unitCost, checks the lot quantity against aggregate finishedInventory before mutation, reduces finishedInventory and finishedInventoryCost atomically, and posts loss to Persediaan Produk Jadi (susut).
- js/land.js preserves an optional processed.shelfLifeDays value into each finished-goods lot for future evidence-backed product-specific shelf-life rules.
- tests/day-storage-writeoff.test.js adds a finished-goods lot valuation regression.
- Commits: 1d53c1f2ba90bdc0204d2d964a6cd6d0dccbd450, 914e82ca4516cf1f52061e4c64cc7fcd254cba3c, e05a013d17e8be6b1dac10f4e6e3c5f0ad793379.
- Current recipes without verified finished-product shelf-life remain unclassified for automatic expiry; this is intentional and requires further research rather than inventing a number.
- Tests were updated but not executed in this session; no CI pass/fail is claimed.

### 2026-11-11 — Finished-goods lot provenance + accounting-atomic write-off + lot reconciliation
- js/land.js: fixed a runtime gap where addFinishedGoodsLot() existed and FIFO sale logic consumed finished-goods lots, but processCommodity() did not actually create a finished-goods lot after successful production. Successful processing now records one finished-goods lot with the produced quantity and capitalized finished cost after input/cash mutations complete.
- tests/commodity-processing-runtime.test.js: production regression now asserts finished-goods lot creation, quantity, and unit cost; added reconcileInventoryLotBooks() coverage for raw storage lots and finished-goods lots, including deliberate cost mismatch detection.
- js/day.js: raw and finished-goods expiry write-off now posts the corresponding COGS/loss entry before mutating inventory/lot state. If recordBusinessCogs() does not post the exact expected loss value, the write-off aborts without changing the lot or aggregate inventory.
- tests/day-storage-writeoff.test.js: cleaned the finished-write-off helper path and added regression proving a failed finished-goods loss posting leaves quantity, carrying value, and lot metadata unchanged.
- js/land.js: added reconcileInventoryLotBooks(state), a diagnostic invariant checker for aggregate raw inventory vs storageLots and aggregate finished inventory vs finishedInventoryLots. It reports quantity_mismatch, cost_mismatch, lot_cost_unverified, and lot_book_missing rather than silently repairing state. lot_book_missing remains a compatibility status for legacy aggregate-only saves.
- Current branch remains feat/production-tier-taxonomy; no main, peta.html, or js/map_engine.js changes.
- Latest implementation commits in this continuation:
  - ca13751dd67128dc8c3cafb4a920a803d1687d18 — finished-goods production lot creation
  - 39f02f2af691ff2e63c438db30c9f36dd975b2b4 — production lot regression
  - 5403ebdb0ab9f84de0af039f4597b12de23dc55b — accounting-atomic storage write-offs
  - 6f13c346693a72fe086da37fd49277e3e92af11d — write-off atomicity regression
  - 671a1311fd894cf02634d947ada3cb7112ff10e4 — inventory/lot reconciliation diagnostics
  - 10095f3687a357628020048bd0a7b3594816ac48 — reconciliation regression
  - 269e9a80607bc4de6b74fd1456230c0e3e1ca430 — reconciliation fixture isolation
- Tests/CI for these newest commits have not been executed through an available runner in this session; do not treat them as passing until actual output is obtained.
- Next implementation target: wire reconciliation into transaction/day-end integrity checks without breaking legacy aggregate-only saves, then audit COGS/ledger consistency across raw sale, processing, finished-goods sale, and write-off paths.

### 2026-11-11 continuation — transaction/day-end lot integrity boundary
- js/land.js: commodity raw sale, commodity processing, and finished-goods sale now call inventoryLotBooksHealthy() before transaction work. Active lot books therefore become a hard integrity boundary; detected quantity/cost divergence blocks the transaction instead of allowing HPP/COGS to proceed from inconsistent state.
- js/land.js: reconcileInventoryLotBooks() now distinguishes legacy aggregate-only saves from active lot books. lot_book_missing is tolerated only when the corresponding lot book is not active; a partial active lot book is an integrity error.
- js/day.js: end-of-day reconciliation is recorded in dayLog.inventoryReconciliation. A failed reconciliation also emits an INTEGRITAS ledger event with the detected errors. No automatic repair is performed.
- tests/commodity-processing-runtime.test.js: added a regression proving a raw commodity transaction is blocked when aggregate inventory and active storage lots disagree, with no inventory/ledger mutation.
- Latest continuation commits: 41d3feffc2f6ca8cf5164bd441db4e5846a5c538, 1e1341ace2898bddb390e69fe201588f7f4cb117, 47f57933a686e7b9192c7a5d27117053ba0c13e8, 64ab06344a17de34accfb3a9f77ad94773944192, 8ce2256ff2c13b7cd2462ee234eeb53d437a9a45.
- Test execution remains unverified: no workflow run is available for the latest commits in GitHub. Do not report these regressions as passing until an actual runner output exists.
- Next audit target: eliminate the remaining mutation-after-COGS failure window in raw and finished sales by ensuring lot mutation cannot fail after COGS posting; then reconcile ledger totals against dayLog COGS/revenue and inventory carrying-value deltas.


## 2026-11-11 — raw and finished-goods sale rollback atomicity

- `js/land.js`: added a serializable full-game-state snapshot/restore boundary for commodity sale commits. The snapshot is taken only after validation, logistics calculation, and user confirmation, immediately before the first state mutation.
- Raw commodity sale now consumes the planned FIFO storage lots before posting HPP. If lot consumption, exact COGS posting, or distribution posting fails/throws, the full state snapshot is restored. Market sold quantity, aggregate inventory, revenue, and sale log are applied only after the required lot/COGS/distribution operations succeed.
- Finished-goods sale now consumes the preflighted FIFO finished-goods lots before HPP posting. A failed lot commit or non-exact COGS posting restores the full state, including finished lots, carrying value, cash, dayLog, and ledger.
- Exact COGS equality is checked (within Rp0.000001) rather than accepting any positive partial posting.
- `tests/commodity-processing-runtime.test.js`: added failure injection where raw and finished lot consumers mutate lot quantities and then return failure. The regression asserts byte-for-byte JSON state equality before/after the failed transaction.
- Commits: implementation `07a3ef46a5e9e423b49d9d3b3e6772338a448d6c`; failure-injection regression `d0c9e82bc2cfb9cdaa3f2a3ec203ae280cd10b44`.
- Scope unchanged: no physical-unit conversion, stock/price/HPP rescaling, commodity rule change, map change, or main-branch write.
- Tests have not been executed in this session; no test pass or CI pass is claimed.
- Remaining audit: validate whether all transaction-side effects are contained in serializable `S` state (especially any external side-effect in market queue/save/render hooks), then reconcile transaction ledger debit/credit totals against dayLog COGS, revenue, distribution expense, cash flow, and inventory carrying-value deltas.


## 2026-11-11 — CI root-cause isolation: browser setup blocked core regressions

- Inspected GitHub Actions run `43046094064` (commit `671a1311fd894cf02634d947ada3cb7112ff10e4`). The job failed at step 4, `Install Playwright and Chromium for browser smoke test`; `apt` could not resolve Ubuntu archive/security hosts (`Temporary failure resolving`). All Node and benchmark steps were skipped. This is an environment/dependency-install failure, not evidence of a failing application test.
- `.github/workflows/targeted-regression.yml`: moved the Node test-runner suites and standalone core Node/benchmark regressions ahead of Playwright/Chromium installation. Browser smoke and E2E tests now run in a later dedicated step. This preserves core regression evidence even if browser OS-dependency installation fails.
- Workflow change commit: `6977189902f93b7f2dc52f1e05fb682bb4fc06d0`.
- The new workflow execution has not yet been observed to completion. Do not claim core tests or browser tests pass until their step output is available.


## 2026-11-11 — first executable core CI result and cross-realm assertion correction

- After reordering CI, workflow run `43058219849` reached the Node test-runner step instead of failing during browser setup.
- Result: 129 tests, 125 passed, 4 failed. All four failures were in `tests/commodity-storage.test.js` and shared one test-harness cause: strict deep equality compared arrays created inside the `vm` context against arrays from the Node host realm. The reported values had identical contents but different realm prototypes. The four affected cases covered expired-lot eligibility, non-mutating preflight, FIFO valuation, and surviving-lot valuation after expiry.
- Corrected those assertions by materializing VM arrays in the host realm (or JSON-normalizing the returned consumed structure); no storage runtime behavior, FIFO ordering, expiry rule, HPP, or inventory data was changed.
- Test correction commit: `98a21a7fb32c33a94c4daa718ef43bd5648a8fda`.
- The corrected test commit is awaiting a fresh workflow result. Do not infer a pass from the source correction alone.


- Follow-up CI run `43058406656`: the 129-test Node test-runner suite passed; all four commodity benchmark guard steps also passed. The standalone sequence then stopped at `tests/commodity-processing-runtime.test.js` with `ReferenceError: test is not defined`, because this directly invoked file declared `test(...)` cases without importing `node:test`.
- Added `const { test } = require("node:test")` to the standalone runtime regression file. Fix commit: `6dc3ab6e318e9078b09bd096ebd511078f0e3a63`.
- Await a fresh workflow result for this fix; the previous run did not execute the rest of the standalone sequence or browser/E2E tests.


- Follow-up run `43058519879` passed the Node test-runner suites and all four benchmark guards, then failed inside the standalone commodity runtime test. Importing `node:test` caused the file's test callbacks to be scheduled separately from its existing top-level stateful regression sequence; the shared mutable fixture was then observed in the wrong order (expected raw inventory 0, observed 10).
- Replaced that import with a synchronous local `test(name, run)` wrapper. This preserves the file's existing direct `node tests/commodity-processing-runtime.test.js` execution model and guarantees fixture assertions run in source order. Fix commit: `3b9c65c49ccca3d425c5b95cf9a70c871fc23f5e`.
- Await the next workflow result. No pass is claimed for this adjustment until the standalone suite executes again.


- Run `43058772046` confirmed the synchronous wrapper resolved the test execution ordering issue but exposed a separate pre-existing fixture defect: the cabai processed-product fixture omitted `processed.id`, while production code correctly uses that identifier to index finished inventory. The observed failure was raw inventory remaining at 10 because production exited before committing the expected finished-goods record.
- Added the explicit fixture ID `sambal_cabai_250g`; no production runtime behavior was changed. Fix commit: `96a217e8fcdc7208ead799013754aa635c60d1f9`.
- Await the next workflow result to validate the complete runtime regression and downstream standalone suites.


- Diagnostic run `43059064145` showed the previous fixture correction was incomplete: processing aborted with `Rute Tier komoditas belum lengkap/valid` because the cabai processed-product fixture also lacked `inputTier`, `outputTier`, and `routeId`. Added Tier 1 → Tier 4 and an explicit test route ID to the fixture, and removed temporary diagnostic output. Commit: `a0bf15331095cbd78cb35874a507142cf453c665`.
- This is fixture completion only; production route rules were not relaxed. Await CI to verify the corrected fixture and transaction rollback regressions.


- Diagnostic run `43059249910` confirmed Tier-route fixture fields were now valid and lot preflight was reached, but the test still aborted at logistics validation. Root cause: `js/land.js` declares its own `logisticsPrompt()`, overriding the test stub passed into the VM sandbox before source evaluation. The test now replaces `sandbox.logisticsPrompt` after `vm.runInNewContext()`, ensuring the intended deterministic logistics fixture is active. Temporary debug output was removed. Commit: `1fdeeb408e2fcbf0dba29d8f15988dd442d6e8c4`.
- Await a fresh workflow result. This corrects the test harness only; production logistics calculations remain unchanged.


- Run `43059368174` progressed through production and then exposed another test-harness override: `processCommodity()` calls the real `showCommodityEconomics()` after committing, but the function declaration in `js/land.js` replaced the earlier VM stub and attempted to read absent `DATA`. The test now stubs `sandbox.showCommodityEconomics` after VM source evaluation, alongside the logistics stub. Commit: `442ed8033c4f6bd70ef15a793ee2fca2941a71c9`.
- This prevents UI rendering from leaking into the headless transaction regression. No production UI or economic logic was changed.


- Run `43059463540` reached the full processing path and then exposed stale expected quantities in the cabai runtime fixture: `inputKg=0.25`, raw stock 10, and default `outputQty=1` imply 40 production batches/packs, not 10. The existing finished carrying value Rp105,000 already reflected 40 × Rp2,500 conversion cost plus Rp5,000 raw HPP. Updated expected finished quantity to 40 and FIFO sale of 2 packs to HPP Rp5,250, remaining quantity 38 and carrying value Rp99,750. Commit: `2523ade671c63ae61de28dd1e295e66f003168e2`.
- This aligns assertions with the existing recipe arithmetic; no game recipe, price, quantity conversion, or HPP formula was modified.


- Run `43059623025` passed the processing quantity and carrying-value assertions, then failed only because the cabai fixture omitted `outputUnit`; runtime correctly logged the recipe label as `unspecified`, while the test expected `unit`. Added the explicit `outputUnit: "unit"` fixture declaration. Commit: `f96a067f1f745f9c8b70bedd3066dc4872662ad9`.
- This is test metadata completion; the runtime default remains unchanged.


- Run `43059707510` confirmed the initial processing fixture arithmetic after the prior correction, then failed in the later finished-sale subcase: that subcase explicitly resets finished stock to 10 units at Rp105,000, so its original post-sale expectations (8 units, Rp84,000 remaining cost, Rp21,000 COGS) must remain distinct from the 40-pack production output assertion. Restored those expectations only in the explicit 10-unit sale fixture. Commit: `acb2af206e938b6009cf9221af8ed3b00bc82e23`.


- Run `43059823538` confirmed the finished sale test's explicit 10-unit reset conflicted with the 40-unit finished lot book created by the preceding production test. The reconciliation guard correctly blocked sale. Removed the inconsistent aggregate-only override and kept the actual 40-unit aggregate aligned with its production lot; expected sale result is 38 units, Rp99,750 remaining carrying value, and Rp5,250 FIFO HPP for 2 units. Commit: `c936697f2061dbe38884b78d29594a4865d38c17`.
- This is an integrity-correct test fixture; production reconciliation remains strict and unchanged.


- Run `43060061382` showed inventory-lot reconciliation was healthy (finished aggregate 40 / Rp105,000 matched one finished lot 40 / Rp105,000), but `sellFinishedCommodity()` stopped at `Unit economics produk jadi belum lengkap/valid`. Root cause: its `AgroUnitEconomics.calculate()` input omitted the explicit legacy quantity contract even though finished inventory uses that contract. Added `quantityBasis`, `quantityUnit`, `quantityCalibrationStatus`, `quantityScaleStatus`, and `physicalConversionEnabled:false` to the finished-sale input. Runtime fix commit: `67a4f7c1940ae75817fd448fb05e7383dcfb78d4`. Removed temporary diagnostic logging from the test in commit `80000690587f81170b10017cf25b1777f98961b9`.
- Await CI to verify the finished-goods sale and rollback-injection regressions. The 129 Node test-runner tests and all four commodity benchmark guards were passing in the preceding workflow runs.


- Finished-sale follow-up CI `43060194977` still failed unit-economics completeness after adding the legacy quantity contract. Inspection of `js/unit_economics.js` identified a second required field for `sourcingMode:"own"`: `marketOpportunityPricePerUnit` plus its evidence. Raw-sale scenarios already supply these fields; finished-sale scenarios did not. Added the current configured finished-product sale price and game-parameter provenance as the opportunity-price input. Commit: `6611592fba5e24423cbb45b43ea4f26b1d2044a5`.
- This keeps the unit-economics validator strict and makes the finished product's external sale price explicit as the opportunity value.


- Run `43060321638` reached the finished sale successfully after the unit-economics inputs were completed. It then failed because the headless test stubs for `recordBusinessCogs`, `spend`, and `earn` updated totals but did not emit their corresponding ledger rows. The finished-sale regression expected two rows (HPP + revenue); raw sale additionally requires a distribution-expense row. Updated the stubs to emit ledger entries and corrected raw sale expectation to three postings. Commits: runtime test stubs `213b78e0ebb82779390ef15fb34f2ebff40a63a4`; raw sale ledger assertion `619631e2ea117328f70df848b06021d0dcb0ddca`.
- The production runtime's real accounting functions were not changed by this test-only correction.


- Run `43060548437` passed finished sale and ledger posting assertions, then failed the processing-receipt failure injection. The test attempted to overwrite `transformation.addInventoryCost` directly, but the imported transformation API is immutable/frozen; the override silently did not replace the runtime method, so processing succeeded and mutated state. The test now swaps `sandbox.AgroCommodityTransformation` for a shallow API copy with a failing `addInventoryCost`, then restores the original API. Commit: `930fbc44c9084a7ecd8df5e1770624e0f4b3dfdc`.
- No production code change was made for this test-harness correction.


- Run `43060827536` exposed the remaining raw-sale fixture omission: `getCommodityPrice()` uses `COMMODITY_BY_ID[id].basePrice` as the market anchor, but the cabai fixture omitted `basePrice`, producing `NaN` and correctly blocking the sale. Added a test-only base price of Rp25,000 and removed temporary debug output. Commit: `d66c4cb20b21ab23f7e79ee95314788fbc04e25f`.


- Run `43060969229` exposed a production defect on the raw sale FIFO path: `sellCommodity()` computed `remainingQuantity` using an undeclared `stock` identifier (`qty - lotPlan.requested + stock - qty`), throwing `ReferenceError: stock is not defined` whenever a lot plan existed. Replaced it with the correct `Math.max(0, qty - lotPlan.requested)` calculation. Commit: `764a9b5fe2e75ddbbd96abd289617ee9af26ea68`.
- This is a runtime bug fix; it does not alter HPP, lot selection, sale quantity, or any price parameter.


- Raw-sale diagnostics after the undefined-variable fix showed the next guard was unit-economics completeness. Inspection found the raw-sale own-input omitted mandatory `marketOpportunityPricePerUnit` and `marketOpportunityPriceEvidence` fields, unlike the processing and finished-sale scenarios. Added the configured B2B/farmer reference price with game-parameter provenance. Runtime fix commit: `54c5ac2dfa566ac2698354cccc6a1c68f76f2bed`; temporary debug output removed in `2232aefa18500d3b25de2a82ad4eac52f2b5b51f`.
- This keeps the unit-economics requirement intact and explicitly values the raw commodity's external-sale opportunity cost.


- Raw-sale CI after adding opportunity-price evidence progressed past unit economics but failed with `NaN` remaining inventory quantity. The test's replacement `planLotConsumption()` fixture supplied `plannedQuantity` but omitted the actual contract field `requested` used by `sellCommodity()`. Added `requested: quantity` to that fixture. Commit: `0803b6817e038fbff8b82b6c4599eb2e4e6b3ad6`.


- Raw rollback injection in run `43061667711` reached the failure path and restored cash, inventory, lot book, journal, and ledger. The only whole-state difference was `getCommodityPrice()` refreshing the market quote to Rp25,000 before the transaction snapshot/confirmation boundary. This quote refresh is pre-transaction market state, not a sale posting. The regression fixture now seeds that same quote before taking its baseline snapshot. Commit: `51c221a780cd8cbfdb46ebfadc59b7397d0b4268`.


- Run `43061807099` passed raw sale success and the injected lot rollback equality check after the market quote baseline was corrected. It then failed the invalid-price regression because setting only `tengkulakPrice=NaN` still allowed the intended fallback to `farmerPrice` and commodity `basePrice`. The test now sets all three anchors to `NaN` for the invalid-price case and restores their valid values afterward. Commit: `eafd1355b227ae9425e31f77b69863d56abc29a6`.
- The fallback behavior itself is intentional and unchanged.


- Run `43061945063` passed the invalid-price guard after all fallback anchors were disabled, then reached the jagung production regression and found its lot-plan stub valued 5 units at Rp2,500 while aggregate inventory carrying value was Rp5,000. The test expected all raw inventory cost to transfer into finished goods (Rp55,000 including Rp50,000 conversion). Set the jagung fixture's lot unit cost to Rp1,000 per simulation unit (Rp5,000 total) so lot HPP and aggregate inventory cost agree. Commit: `1fe53d1869c6647b1fcd5120214c8839f1f06261`.
- No commodity price or recipe configuration was changed; this aligns the test lot valuation fixture with its stated aggregate HPP.


- Run `43062105511` reached the jagung runtime fixture but processing was blocked by the strict reconciliation guard: the fixture reset aggregate finished inventory to empty while leaving the previous cabai finished-goods lot book active. Reset the finished-goods lot book and quantity metadata when switching the test state to jagung. Commit: `d06ed1e8ba60d808a8f697175a4d398836e731e2`.
- No reconciliation rule was weakened; the test now resets all related aggregate and lot-book state consistently.


- Run `43062265434` passed jagung production and finished-sale inventory/HPP assertions. It then failed an absolute ledger count: production correctly posted two cash-out ledger entries (conversion and distribution), followed by two finished-sale entries (HPP and revenue), so the cumulative count was 4 rather than 2. The regression now captures the ledger baseline immediately before finished sale and asserts a +2 delta. Commit: `7109419d9917e9b2ae123d02d5a17a42cf8ecef9`.


- Run `43062394104` passed the jagung production and sale ledger-delta assertions, then reached a final source-contract test that referenced `path.join()` without importing Node's `path` module. Added `const path = require("node:path")`. Commit: `e1cb77059b92024fc41ed74ddb5126f8d8427bb8`.


- After the runtime suite advanced, workflow `43062497211` failed in `tests/commodity-harvest-quantity.test.js`: the harvest test's pre-VM `showCommodityEconomics` stub was replaced by the real function declaration from `land.js`, which references absent UI global `DATA`. Added a post-`vm.runInNewContext` UI stub, matching the headless runtime test pattern. Commit: `4461c8c61975c3c341cd379637b9dc8cecec40fa`.


- Workflow `43062601562` passed the commodity harvest quantity tests and reached `tests/day-storage-writeoff.test.js`. Its finished-goods write-off test destructured `writeOff` instead of the helper's exported `finishedWriteOff`, causing `ReferenceError: finishedWriteOff is not defined`. Corrected the test destructuring. Commit: `89c573671658c1764077bc5b4cbe98efcc4a7971`.


## 2026-11-11 — first complete core regression pass for atomic sales

- Workflow run `43062704982`, tested code commit `89c573671658c1764077bc5b4cbe98efcc4a7971`:
  - Node test-runner suites: success.
  - UTL oil-palm benchmark guard: success.
  - UTP broiler benchmark guard: success.
  - UTP cattle benchmark guard: success.
  - Official 2024 livestock price benchmark guard: success.
  - All standalone Node regression tests: success.
  - Playwright/Chromium installation: still in progress at last inspection; browser smoke and E2E tests pending. Do not claim full workflow green.
- Core regressions now cover raw and finished-goods sale rollback after injected partial lot mutation, COGS failure, FIFO carrying value, raw distribution posting, finished sale unit-economics quantity contracts, and the prior storage/write-off/reconciliation paths.
- Latest known branch HEAD before this handoff append: `581dbdb66fdc9c34a5242d62148c2940ed98f267`; this document update does not change runtime code.
- Next technical target after browser workflow: reconcile ledger debits/credits, COGS, revenue, distribution expense, cash-flow deltas, and inventory carrying-value deltas across raw sale, finished sale, production capitalization, and daily spoilage write-off. Verify external side effects beyond serializable `S` state before describing rollback as globally atomic.


## Browser/E2E status — 2026-11-11

- In workflow `43062704982`, Playwright/Chromium installation succeeded and `tests/browser_smoke.test.js` passed.
- `tests/gameplay_e2e.test.js` then timed out after 15 seconds waiting for persisted `day === 2` after the sleep action. The test executes the full daily pipeline (living costs, agriculture, NPC/world simulation, national economy, background market and order generation) before the day increment/save point. The timeout does not establish whether the transition is broken or merely slower than the previous 15-second allowance.
- Increased only the E2E wait allowance to 60 seconds to measure/allow the complete aggregate daily pipeline under CI. No game timing, simulation cadence, or day-transition logic was changed. Commit: `55fa3e2b2c25e95ab1f5a39f247d086def233e64`.
- Await the new workflow before declaring gameplay E2E green; if it still times out, inspect `finishDay()` performance and browser console errors rather than extending the timeout again without evidence.


## 2026-11-12 — NPC order persistence quota fix

- Browser E2E exposed `localStorage` quota exhaustion during day transition: `Setting the value of 'agrotycoon_save_v15' exceeded the quota`.
- Root cause: the daily regional NPC order generator can create a large province × commodity batch (up to two orders per active commodity/province) and `player_order_book` was persisting the full transient `npcOrders` batch before and after matching.
- Fix: `replaceNpcOrders()` keeps the generated batch in memory until settlement; `matchAndSettle()` clears transient NPC orders before persistence and stores only player-relevant fills plus aggregate match counters in `lastMatch`. Persistent `trades` is also restricted to player-involved executions.
- Regression test added to `tests/player-order-book.test.js`: 5,000 NPC orders must not be persisted as the save payload and post-settlement save remains bounded.
- Gameplay diagnostic commit `264424b...` proved the exact failure was browser localStorage quota, not a day-transition logic timeout.
- Commits: `71fd65956a2ec2ea11d7bbcf9caa230789e3f276`, `965504320540af354d0b17c140581abf24b8bd26`, `bd8646791da226d2141e7437db00ac733af51bbc`.


## 2026-11-17 — processing transaction atomicity

- Branch HEAD verified before implementation: `9e7bb1c5a77e106f2ca9ac713a3cf6e7eec49706` on `feat/production-tier-taxonomy`.
- Targeted Regression workflow `43241184759` completed `success` for that HEAD before the next change.
- Raw and finished-goods sales already used a serializable `S` snapshot/restore boundary. Commodity processing did not: conversion spend could succeed before a later distribution/lot/finished-lot failure, leaving partial state.
- `js/land.js` now wraps the processing mutation phase in the same snapshot/restore transaction boundary: conversion cash posting → distribution cash posting → raw lot consumption → aggregate inventory/carrying value mutation → finished-goods lot creation → production log. Any failure restores cash, lot book, inventories, day log, ledger, and related state.
- `tests/commodity-processing-runtime.test.js` adds regressions for (1) storage lot mutation followed by failure and (2) second distribution posting failure after the first conversion cash posting. Both must restore the complete serialized state.
- Implementation commits: `9ee5e3ee50a22c25009f369fcb1d02734bb7defc` and `a1b734143d2da90b7403636ee10eb11a9f5c40bb`.
- Next verification: targeted CI for these commits. Do not claim the new processing-atomicity tests pass until workflow output confirms it.


## 2026-11-17 — persistence boundary for atomic transactions

- Regression workflow runs `43979454724` (processing atomicity code) and `43979489661` (processing rollback tests) both completed `success`.
- Extended the transaction boundary so `save()` does not persist intermediate state while an atomic agricultural transaction is active. `AGRO_TRANSACTION_DEPTH` is incremented by transaction snapshot, decremented on commit/rollback, and rollback explicitly persists only the restored state.
- Applied to raw commodity sale, commodity processing, and finished-goods sale transaction boundaries.
- Added a regression assertion that an injected processing failure after a mutation does not persist an intermediate save payload.
- Commits: `de2b8e55d914cb7d5ae1925aa680cd3858ec7c34`, `dd5c69b92dbada3a551eb886279a07167da16875`, `8f5abee452acb3bdb4f7fc13ea496ee997df29a8`, `a017a024a8e5f60c6dca2b8885a17e5d4e49910a8`.
- Current post-change CI must be treated as pending until the new workflow completes.


- CI follow-up: runs `44017764923`, `44017797694`, and `44017810990` failed while validating the persistence-boundary change. The first two failures exposed the transaction-depth initialization/persistence harness; the `a017...` run log still showed the pre-fix lexical initializer, while the current branch now contains `let AGRO_TRANSACTION_DEPTH=0`. The final regression harness was corrected so its `save()` function is created inside the VM context and therefore observes the VM transaction depth. Commit: `1edc07a444e4f8ad7abd3aa7668757575712b43c`.


## 2026-11-18 — finished-goods transaction boundary correction

- Branch `feat/production-tier-taxonomy` remains the implementation branch; map files are untouched.
- Verified current HEAD before this change was `c6a4e72c22b966489e0411685a55f9d38d1786a9`; no workflow run was yet attached to the prior regression-harness fix `1edc07a444e4f8ad7abd3aa7668757575712b43c` at verification time.
- Audit of `sellFinishedCommodity()` found a transaction-depth bug: it created `snapshotAgriTransactionState()` but did not call `commitAgriTransactionState()` after success. Because `save()` suppresses persistence while `AGRO_TRANSACTION_DEPTH > 0`, a successful finished-goods sale could leave the transaction depth elevated and suppress later saves.
- Corrected `js/land.js` so finished-goods sales commit the transaction boundary after successful mutation and before the final `save()`.
- Reordered finished-goods sale mutation so HPP/COGS posting is validated before lot mutation, while the snapshot/restore boundary still guarantees rollback if lot mutation or later revenue posting fails.
- Added regression in `tests/commodity-processing-runtime.test.js`: a successful finished-goods sale must persist exactly one final state, proving the transaction depth is released.
- Implementation commits: `c4e863134bf26373eef8212fe3f6826cbf1f4867` and `e25d6643e6cf0e15eaa5fa88b0b9a3ff853b586`.
- Verification status: `e25d6643e6cf0e15eaa5fa88b0b9a3ff853b586` had no associated workflow run at the time of this handoff check. Therefore CI is **pending**, not green.
- Next target after CI: apply the same invariant-driven failure injection to raw sales for distribution/revenue side effects, then verify accounting equation, COGS, revenue, cash, inventory carrying value, and ledger deltas across raw sale, finished sale, production, and spoilage write-off.


## 2026-11-19 — raw-sale transaction invariant hardening

- Audited the raw commodity sale path after the finished-goods transaction correction.
- `sellCommodity()` previously consumed storage lots before posting COGS. The transaction snapshot made rollback safe, but the mutation order did not match the intended invariant sequence.
- Corrected the raw-sale order to: validated preflight → COGS posting → lot consumption → distribution expense → market/inventory mutation → revenue → transaction commit → persistence.
- Added regression coverage for a distribution-posting failure after COGS/lot mutation. The complete raw-sale state must be restored, including lot book, aggregate inventory, carrying cost, cash, COGS, expense, and ledger.
- Implementation commit: `57be3860bb67dc5e3d582664931197d1e6f67116`.
- Regression commit: `a69ccab77fc22c3ffe29ee5f798a91a2cbbd3dae`.
- CI status for these commits: pending; GitHub currently reports no workflow run associated with the new commits. Do not claim green CI.
- Next invariant target: verify the revenue-posting failure path and enforce that `earn()` either returns/throws a verifiable success result or is wrapped by an explicit postcondition, so a partial revenue mutation cannot escape the transaction boundary.


## 2026-11-19 — revenue-posting transaction invariant

- Re-checked branch feat/production-tier-taxonomy; current implementation work remains isolated from main and the map sandbox.
- Hardened js/economy.js::earn() with an explicit success contract: invalid revenue/state returns false; successful posting returns true only after cash, gross revenue, and cash-in deltas match the requested amount.
- Hardened both sellCommodity() and sellFinishedCommodity() in js/land.js to treat a false revenue-posting result as a transaction failure and restore the complete snapshot.
- Added regression injection in tests/commodity-processing-runtime.test.js for raw-sale revenue failure after COGS/lot mutation and finished-goods revenue failure after FIFO/HPP mutation.
- Implementation commits: 6a415666c3ad607bb4ae7c5cb04299c879e62b5d, 95894fd376cf43813f68388139545f5147166cb4.
- Regression commit: 699baa559a39f3995bd5241983d4f9e891b27132.
- Verification: GitHub Actions status must be checked against the resulting HEAD; do not infer CI success from commit creation.
- Next target: verify the new regression suite in GitHub Actions, then audit transaction-depth/persistence invariants across raw sale, finished sale, production, and spoilage write-off before moving to the next accounting subsystem.


## 2026-11-19 — transaction-depth audit continuation

- Audited transaction-depth/save boundaries in js/land.js, js/state.js, js/day.js, and js/economy.js.
- Confirmed state.save() is suppressed while AGRO_TRANSACTION_DEPTH > 0, while rollback restores the snapshot and persists the restored state after decrementing depth.
- Found two legacy coconut sale paths (confirmSellTengkulak and sellPasar) that still used the older non-atomic sequence. Both are now wrapped in the same transaction boundary and treat earn() failure as fatal.
- The coconut transaction snapshot now starts before HPP posting, so HPP mutations are also rolled back if revenue posting or later market/state mutation fails.
- Fixed the commodity-processing test harness to return true from its earn stub, matching the production earn() success contract.
- Commits: acc919c7a2df970e2b762d08e1572009cf66f8ce, 79caa375b2b692fc574c318d043cb38405f9d8eb, 881534a1b9433b9186d2e85239d60d65d1f5b53b.
- CI verification remains pending/no workflow run observed for the recent commits.
- Day-end spoilage/write-off audit found individual write-off functions post COGS before mutation and therefore reject failed COGS without mutating the lot. A broader multi-lot day-end rollback is not yet introduced; this remains the next integrity target if a write-off batch failure injection is warranted.


## 2026-11-19 — day-end spoilage batch atomicity

- Verified branch `feat/production-tier-taxonomy` at `0fc595b8e7fc75bd7bea22d6e85390138a1a8873` before continuing; implementation remained isolated from `main`. `peta.html` and `js/map_engine.js` were not changed.
- Wrapped the day-end opened-coconut, finished-goods expiry, and raw-storage expiry/write-off phase in `runDayEndWriteoffTransaction()`. The snapshot is taken after the day counter advances and after the earlier daily simulation steps, so a failed spoilage batch rolls back only the expiry/write-off phase rather than undoing the rest of the completed day.
- A failed HPP posting, failed finished-goods write-off, or failed storage expiry tick now aborts the complete expiry batch. Previously completed lot write-offs, lot quantities/costs, expiry markers, storage alerts, and write-off log entries are restored together. The existing day-log object identity is preserved because `finishDay()` holds a reference to it.
- Successful batches retain all write-offs. The failed batch is recorded as an `INTEGRITAS` event after rollback; the day itself can still complete and be saved.
- Added failure-injection tests in `tests/day-storage-writeoff.test.js` for multi-lot rollback after the first lot succeeds and the second HPP posting fails, plus successful multi-lot commit.
- Commits: `48d2d8527fc703ffaf4d3a11a9bb9655b30767e7`, `7c9bd1916d59b084cf2aad032fa5c6ee3ac8d733`, `701046be1a489720080bd0031de729a213f589f6`, `635d8a5aae8e8226a0101bf1efaed04bcabe4858`.
- Verification status at handoff update: GitHub reports no workflow runs associated with the latest code commit `701046be1a489720080bd0031de729a213f589f6`; the later storage-tick guard is `635d8a5aae8e8226a0101bf1efaed04bcabe4858`. CI is pending/unobserved, not green. The test file has been added but has not yet been executed in this environment.
- Next target: inspect the full day-end pipeline for other non-atomic inventory/accounting effects (especially ice melt, opened-coconut write-off, and rotten whole-coconut write-off), then verify the new batch tests in Actions before claiming regression coverage passes.


- CI follow-up: workflow `44551854067` (HEAD `635d8a5...`) failed in the early targeted regression step: 124/130 passed, with six failures in legacy coconut-sale assertions. The first failure showed cash remained at the pre-sale value (e.g. expected Rp105,000, actual Rp100,000). Root cause was test-fixture drift: `accounting-inventory.test.js` loaded `economy.js` without the new transaction-boundary helpers, so the guarded coconut sale correctly aborted when it could not obtain a transaction snapshot. Added snapshot/commit/restore test-harness helpers in commit `71bfabc7bee28c97e83a03289a6e5ab7743d930d`. This is a harness compatibility correction, not a relaxation of runtime transaction validation. A workflow run for `71bfabc...` has not yet appeared; rerun/verification remains pending.


- CI follow-up correction: workflow `44552039732` repeated the six coconut-sale failures after transaction helper stubs were added. The precise remaining cause was the test fixture's missing `S.ledger` array, which the hardened `earn()` contract requires before it can post revenue. Added `ledger: []` to the accounting-inventory fixture in commit `800fc20e16d920661139e7d1d90bd2e544ff2058`. The previous bullet's statement that transaction-helper absence was the complete root cause was incomplete; both transaction helpers and the ledger state are required by this harness.


## 2026-11-19 — expanded day-end spoilage transaction boundary and revenue wrapper regression

- Expanded `finishDay()`'s atomic expiry/write-off batch to include ice melt and rotten whole-coconut inventory, in addition to opened coconut, finished goods, and raw storage lots. These paths now require successful HPP posting before clearing stock/quantity/cost state. If any write-off posting fails, the batch restores the spoilage-related state together.
- Added regression coverage for rollback of ice portions/cost, whole coconut stock/value, opened coconut WIP, rotten statistics, and the original day-log object when the batch fails.
- CI exposed a separate pre-existing wrapper contract bug: a later `earn = function(...)` achievement wrapper discarded the boolean result returned by the hardened revenue poster. As a result, coconut sale callers interpreted successful revenue postings as failures and rolled them back. The wrapper now returns the original result and triggers achievements only after successful posting.
- The accounting-inventory fixture now separates user-facing message capture from the accounting journal so invalid-input assertions continue to test that no accounting entries were posted.
- Added diagnostic reason text to the two legacy coconut-sale rollback messages and console diagnostics to aid future failure analysis.
- Commits in this continuation: `6d53553e2462695a422800f06b7b328bf456e1bd`, `6b8d344086ffe4f0db62382761ae0e8ea0573451`, `bba9c87efc76021f235ed2a5f9d8bb1298fa6143`, `ac5cdb17810a40dc07e6ef93c416e7cd4b8b876d`, `e990516e105358c89f223f3e735278a0f3d3f9b3`, `20f523ce8907c74226c6400cba65676d18560073`, `ae458bba05604320589afccde1cf38fe4a27fe86`.
- CI on `20f523c...` still failed because the fixture captured validation messages inside the journal array, invalidating “no journal mutation” assertions. This was corrected by separating message capture in `ae458bb...`. Workflow `44554210024` for `ae458bb...` is queued at the time of this handoff update; no pass is claimed.
- Next: verify workflow `44554210024`, then audit all daily economic side effects for atomicity and reconcile the end-of-day write-off batch with inventory-lot reconciliation.


- Further CI diagnosis/fixes after the previous note:
  - `accounting-inventory.test.js` initially captured user-facing validation messages in the accounting journal, falsely failing “no accounting mutation” assertions; separated `messages` from `journal` and corrected fixture destructuring.
  - `commodity-processing-runtime.test.js` had a host-scope `save()` call inside its mocked `spend()`; removed it. The test now asserts that rollback persists exactly one restored pre-transaction snapshot, consistent with `restoreAgriTransactionState()` decrementing transaction depth before saving.
  - `day-storage-writeoff.test.js` failure injection now succeeds on the first lot HPP posting and fails on the second; assertions avoid cross-VM-realm deep equality.
  - Write-off functions now fail closed when `recordBusinessCogs` is unavailable, rather than clearing inventory after a non-HPP fallback. Raw-storage and finished-goods failure reasons are distinct.
- Latest code/test commits: `23f390a4ae67c6b986ce1cbf379cdd4e833f321c`, `09b82f03c67772ffef655f48a89009fef9f859a3`, `2b4a32c1fd3b1f7984a806e84066495c380fec2b`, `a6e65834f247061bdc17a68c2b48a9f1fabb4e01`, `d8ec0a4ca0a20e5b97fce13645e40481b89334a7`, `ff95db8b04e8792bd950b592e791949a3b1af11c`.
- CI run `44555870538` is currently in progress for `ff95db8...`; the preceding runs failed on test-fixture assertions now corrected. Do not treat the latest workflow as green until it completes.


## 2026-11-20 — day-end write-off commit now requires lot reconciliation

- Re-audited the day-end expiry/write-off boundary after workflow '44555870538' completed successfully for the prior code/test checkpoint 'ff95db8b04e8792bd950b592e791949a3b1af11c'. The workflow job 'node-regression' passed its targeted accounting/NPC/market suites, all benchmark guards, standalone Node regressions, browser smoke, and browser/E2E regression tests.
- Found an integrity gap in `runDayEndWriteoffTransaction()`: a write-off batch could pass all HPP postings and still be committed before the subsequent `reconcileInventoryLotBooks()` check detected a quantity/carrying-value mismatch.
- Hardened `js/day.js` so the batch is committed only after `reconcileInventoryLotBooks(state)` returns `ok === true` when a land-system lot book is present. A reconciliation failure now throws `writeoff_inventory_reconciliation_failed`, restores the complete pre-batch state, and prevents the write-off from being retained.
- Added `tests/day-storage-writeoff.test.js` regression coverage that injects a post-write-off reconciliation failure and verifies restoration of aggregate quantity, carrying cost, lot quantity/writeoff marker, day-log write-off entries, and day-log object identity.
- Runtime commit: '943216e02d26d24ca9b4792219af981b1dfc0cab'; test commits: '8f213b3d18e1f3b4332f8f25af4796aae1c9b424', 'd15454feab91f7005e3073a725a4a0277bc5ed25'.
- The new commits have not yet produced a completed GitHub Actions run at this handoff update. CI is therefore **pending**, not green.
- Next target remains the P0 economic runtime gate after this verification: strengthen source-backed national/regional demand and capacity integration without inventing physical quantities, with BPS 2025 Non-Rumah-Tangga numeric extraction still marked **butuh riset lanjutan** until the machine-readable tables are actually retrievable.


## 2026-11-23 — CI verification

- Workflow `44671651117` (run 712, head `d15454feab91f7005e3073a725a4a0277bc5ed25`) completed **success**. Node regression, benchmark guards, standalone regressions, browser smoke and E2E completed successfully.
- Prior runs `44671637508` (run 711) and `44671624410` (run 710) also completed **success**.
- The day-end write-off reconciliation hardening is therefore CI-verified at the targeted regression workflow level.
- Continue to P0 national/regional demand-capacity runtime only after preserving the legacy/physical quantity contract boundary.


## 2026-11-23 — P0 physical demand/supply reference boundary

- Added `AgroNationalEconomy.physicalDemandCapacityReference(commodityId, provinceId?)` to expose a strict physical-unit reference ledger without converting legacy market-index quantities.
- The ledger separates: physical annual demand, verified annual supply references, and executable capacity. Daily/monthly capacity remains `null` until source-backed production-capacity/harvest curves exist.
- Maize is explicitly classified as annual supply reference versus all-channel projected need; no stock, inventory, reserve, or order-book quantity is mutated by this API.
- Paddy/rice and horticulture references retain scope/compatibility warnings rather than being forced into a false demand-minus-supply balance.
- Added regression coverage in `tests/national-economy.test.js` for country/province references, physical-unit contracts, pending capacity, and unknown commodities.
- Latest implementation commit: `2c207a8bdb2f15e54c3977e8eef39446c137e951`.
- Targeted workflow `45158678837` is currently **in_progress**; no green claim yet.
- Non-household BPS 2025 numeric extraction remains **butuh riset lanjutan**. It is still metadata-only and therefore does not enter runtime quantities.


## 2026-11-25 — annual supply references bound into P0 demand-capacity API

- Re-verified the previous P0 checkpoint: workflow 45158678837 completed successfully for commit 2c207a8bdb2f15e54c3977e8eef39446c137e951. The targeted regression job passed market/NPC/accounting suites, benchmark guards, standalone regressions, browser smoke, and browser/E2E tests.
- Continued implementation rather than leaving the annual production datasets as documentation-only references. Extended `AgroNationalEconomy.physicalDemandCapacityReference()` so verified annual plantation output (BPS 2024) and aquaculture output (KKP/BPS 2024) are exposed as physical tonne/year supply references at country/province scope when the runtime data is available.
- The API still does not fabricate daily capacity, stock, reserve, or order-book quantities. `dailyCapacity` and `monthlyCapacity` remain null; annual output is explicitly marked as a reference with comparability warnings.
- Added regression coverage for Lampung coconut plantation output and Lampung patin aquaculture output. Coconut now correctly reports its verified 2024 annual provincial supply reference instead of incorrectly returning zero supply references.
- Implementation commit: `f6590ca2609e56276467e7dcfa831fef49712ec2`.
- Regression commit: `6f5a9ab05e451da5e597fe7145bd1f5e2ec587cb`.
- No workflow run is currently attached to the new test commit, so this continuation is **not CI-verified yet**. Do not claim the new regression is green until Actions produces a completed run.
- Non-household BPS 2025 numeric extraction remains **butuh riset lanjutan** and is still excluded from runtime quantities until the numeric table is machine-verifiable.
- Map sandbox remains untouched: `peta.html` and `js/map_engine.js` were not modified.


## 2026-11-25 — national plantation supply aggregation

- Continued P0 physical demand/supply integration by aggregating the verified BPS plantation 2024 provincial observations into national annual totals inside `s.national.marketSupplyReference2024.plantation`.
- `physicalDemandCapacityReference()` can now expose both national and province annual plantation supply for mapped commodities, while retaining `dailyCapacity=null` and the explicit annual-reference-only boundary.
- Added regression assertion that the Lampung coconut reference includes a positive national annual supply total in addition to the verified provincial value.
- Implementation commits: `eb85f372ce2c388f3058a67668a41746086d75a4`, `947a6708a30f5bb0b98e55afbd382a265e7d3c59`.
- Regression commit: `425ea870bff63e06c5743b46935e6d7ede106745`.
- New commits are not yet CI-verified; no success claim is made until Actions returns a completed run.


## 2026-12-01 — fix annual supply scope binding

- Found and corrected a runtime scope bug in `physicalDemandCapacityReference()`: plantation and aquaculture annual production references are stored under `s.national.marketSupplyReference2024`, but the API had been reading them from the 2025 object. This could expose provincial references while silently omitting national annual supply.
- Added an explicit `annualSupply2024` scope and bound BPS plantation 2024, KKP aquaculture 2024, and BPS aquaculture 2024 national references to it.
- Regression now verifies that the Lampung coconut reference has a positive national annual supply, uses `tonne/year`, and retains its BPS source marker.
- Runtime commit: `9d42308e6e12e83e9b0f438d4823d791d529d171`.
- Regression commit: `42272019d6f91128159023579d6ab221657ad607`.
- GitHub reports no workflow run attached to the new regression commit yet; therefore this change is **not CI-verified**.
- No map files were modified.


## 2026-12-02 — aquaculture catalog mapping hardening

- Found and corrected a runtime boundary bug in `physicalDemandCapacityReference()`: KKP aquaculture annual records are keyed by source species IDs, while the public API is queried by game commodity IDs. The previous lookup could therefore miss national aquaculture supply even when `catalogMapping` existed.
- Runtime now resolves KKP national aquaculture records through `catalogMapping`, and resolves the BPS aquaculture national total through the same mapping when necessary. Provincial BPS output already uses catalog commodity IDs and remains directly addressable.
- Regression now verifies Lampung patin exposes both provincial and national annual supply references and remains non-executable for daily capacity.
- Implementation commit: `d2e868db314a365aef4ec6f7eef9c208f1dc7671`.
- Regression commit: `6b683ecd393730bec09cde223e4a73837e8f9769`.
- New changes are not CI-verified yet; no green claim is made.
- `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-02 — regression fixture cleanup after aquaculture mapping

- Re-checked the current branch after the aquaculture catalog-mapping hardening.
- Found a duplicate `const patin` declaration in `tests/national-economy.test.js` introduced in the latest regression continuation. This is a test-source defect, not a runtime economic-model issue, and would prevent the Node test file from parsing.
- Removed the duplicate declaration while preserving the aquaculture assertions for Lampung patin: provincial annual supply 22,359 tonnes, national KKP-mapped annual supply 22,359 tonnes, and `dailyCapacity === null`.
- Test cleanup commit: `37389aa06db37497992614be92dbcaa3809b8e37`.
- GitHub reports no workflow run attached to this commit yet. CI is therefore **not verified**; no green claim is made.
- Runtime mapping changes remain unchanged. `peta.html` and `js/map_engine.js` remain untouched.
- Next target: continue auditing source-to-game commodity mappings across the remaining physical production references, with explicit regression coverage for every mapping boundary before introducing any executable daily capacity.


## 2026-12-04 — horticulture provincial supply mapping

- Re-checked the current `feat/production-tier-taxonomy` branch before continuing. The national economy API was exposing 2025 horticulture national annual output, but `physicalDemandCapacityReference(commodityId, provinceId)` returned `provinceAnnualSupply: null` even for the three provinces with actual BPS provincial observations.
- Fixed `js/national_economy.js` to read `marketSupplyReference2025.horticulture.provincialRecords[provinceId][commodityId]`, then convert the source unit quintal/year to tonne/year using the dataset's declared `tonnePerQuintal` (0.1; 100 kg/quintal). It does not allocate national production to provinces outside the three observed provinces.
- National output is exposed in tonne/year from the stored `productionKg` value (kg ÷ 1,000). The provincial value remains null when the requested province is outside the source coverage. Annual output remains a reference only; daily/monthly capacity and order-book injection remain null/disabled.
- Regression tests added for Lampung bawang merah: national 2,186,156.844 tonne/year; provincial 1,289.78 tonne/year; also verifies Aceh has national reference but no fabricated provincial value.
- Runtime commit: `b1305f16e983c98254833cc016ba7651c2105a9a`.
- Test commit: `626ffff62100d6d1a3efa107e46731ce6c4a2079`.
- GitHub Actions push runs and combined status were queried for the test commit; no runs or status checks were returned. CI is **not verified**, and the targeted Node test was not executed in this environment.
- `peta.html` and `js/map_engine.js` remain untouched.
- Next audit: check the remaining production-source boundaries and coverage semantics, especially whether national versus provincial data are kept distinct for maize, paddy, plantation, aquaculture, livestock, and poultry; do not infer meat/egg output from standing animal populations.


## 2026-12-04 — partial provincial maize supply mapping

- Continued the source-to-game mapping audit after horticulture. The 2025 maize runtime already retained two official provincial fixed-figure observations (Lampung and Nusa Tenggara Barat), but `physicalDemandCapacityReference('jagung', provinceId)` exposed only the national total and returned no provincial annual value.
- Fixed the API to surface the matching provincial `productionTon` observation, preserving the source's 14% moisture basis and rounded-release quality. National production is not apportioned to provinces without source rows; other provinces return `provinceAnnualSupply: null` with an explicit no-allocation comparability note.
- Regression coverage now asserts Lampung 1,260,000 tonnes, NTB 1,180,000 tonnes, and Aceh null; daily capacity remains null.
- Runtime commit: `82a00988bac547452905d845049b27335cabcb9a`.
- Test commit: `d75ef24ac28a25d7627d5be4f258b4064ba153e9`.
- GitHub Actions runs and combined status queried for the test commit: 1 workflow runs, 0 status checks returned. CI is **not verified**; tests were not executed locally in this connector-only environment.
- Horticulture mapping commits in this continuation: runtime `b1305f16e983c98254833cc016ba7651c2105a9a`; tests `626ffff62100d6d1a3efa107e46731ce6c4a2079`.
- Next: continue verifying mapping semantics and source-unit conversions for paddy, plantation, aquaculture, livestock, and poultry. Standing animal counts must not be interpreted as annual meat/egg production. `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-04 — targeted regression failure analysis and assertion repair

- Rechecked workflow run `47274648947` (Targeted Regression Tests, run 729) for test commit `d75ef24ac28a25d7627d5be4f258b4064ba153e9`. The `node-regression` job failed in the combined market/NPC/inventory test step.
- Exact failure: `tests/national-economy.test.js:1021`, subtest `physical demand and annual supply references stay separate from legacy market quantities`. 130/131 assertions passed. The maize assertion expected the old exact comparability string, but the new provincial-reference behavior correctly adds `no verified provincial row for requested province; do not allocate national remainder` for the country-level reference. This was a stale test expectation, not a production-value mismatch.
- Updated the test to assert the stable semantic fragments (`national_annual_supply_reference_vs_all_channel_need` and `no stock or daily allocation`) rather than the full mutable explanation string. Commit: `3a2b64bd7b7c43468c781302e57a187a6fc5bf96`.
- No workflow run was returned yet for the assertion-repair commit at the time of this handoff update. The prior run remains failed; the fix is **not yet CI-verified**.
- The previous horticulture and maize runtime/test changes remain in place. Daily/monthly capacity remains null; source observations remain annual references only. No data is injected into order books or inventory.
- Next: recheck the workflow for `3a2b64bd7b7c43468c781302e57a187a6fc5bf96`; if green, continue paddy GKG/rice-equivalent reconciliation and then plantation/aquaculture mappings. Do not infer meat or egg output from standing livestock/poultry populations.
- `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-04 — second CI failure exposed stale plantation test fixture

- Rechecked run `47274784592` (Targeted Regression Tests, run 730) after the maize comparability assertion repair. The previous stale-string assertion was cleared, but the same national-economy test then failed at `tests/national-economy.test.js:1041` on the Lampung coconut plantation annual reference.
- Actual runtime value was `83,760 tonne/year`; the test expected `103.64 tonne/year`, which is not the Lampung source observation. The BPS table records Lampung coconut production as `83.76 thousand tonnes`; conversion to tonnes is `83.76 × 1,000 = 83,760`. The `103.64` value belongs to the North Sumatra row, not Lampung. This is a stale/misassigned test fixture, not a runtime conversion defect.
- Corrected the Lampung expected value to `83.76 * 1000`. Test commit: `d22443731452dfdbf6e2a60f194cebd8f89a9618`.
- Workflow run 730 remains failed on the pre-correction test commit; no push run had been returned yet for the correction commit at the time of this update. The correction is **not CI-verified**.
- The maize comparability assertion repair is commit `3a2b64bd7b7c43468c781302e57a187a6fc5bf96`; handoff record for that repair: `e264040d7ec697013e8aa50ff181b3467c5474d3`.
- Continue only after checking the next workflow run. Keep annual reference data separate from daily capacity, market inventory, and NPC order quantities. `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-04 — plantation source metadata assertion repair

- Workflow run `47274839767` (Targeted Regression Tests, run 731) progressed past the stale Lampung production fixture after commit `d22443731452dfdbf6e2a60f194cebd8f89a9618`, then exposed a further stale test assumption at `tests/national-economy.test.js:1044`: the plantation source is a structured provenance object, not a string, so calling `.includes('BPS')` raised a TypeError.
- Updated the assertion to inspect `source.publisher` and match the publisher name. Test commit: `f123ec44780dc62d5834570110c42850ddb17f10`.
- The corrected Lampung coconut reference remains 83.76 thousand tonnes × 1,000 = 83,760 tonnes/year. Runtime source object and conversion are unchanged.
- No workflow run was returned yet for commit `f123ec44780dc62d5834570110c42850ddb17f10`; the previous run 731 is failed and the latest assertion repair remains **not CI-verified**.
- The sequence of failures has been in the same test block and has revealed outdated assertions in the old plantation fixture. Do not treat this as a runtime regression until the corrected targeted workflow finishes.
- `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-04 — aquaculture provincial catalog mapping defect fixed

- Workflow run `47274899474` (run 732) progressed beyond the maize and plantation fixture assertions and exposed a real runtime defect at the BPS aquaculture boundary: `physicalDemandCapacityReference` read `p.aquacultureProductionReference2024Bps[id]`, but the province object stores commodity totals under `p.aquacultureProductionReference2024Bps.catalogProductionTon[id]`.
- Corrected the lookup to use `catalogProductionTon?.[id]`. This makes BPS provincial species output available under game commodity IDs while retaining the existing explicit species-to-catalog mapping. Runtime commit: `ee6dfe90e6e4c6c3ac576532407cf8b54dc05bd0`.
- Existing regression assertion checks Lampung patin = 22,359 tonnes/year. The same API path also returns the BPS national total for patin (381,969 tonnes/year) through the source-species/catalog mapping; this is a BPS series and is deliberately not forced to reconcile with the separate KKP national series.
- The previous workflow run 732 failed before this runtime correction. A new targeted workflow was detected for commit `ee6dfe90e6e4c6c3ac576532407cf8b54dc05bd0` (run `47274974423`, number 733), initially queued. CI remains **not verified** until that run completes.
- Test fixture repairs leading to this diagnosis: maize comparability semantics (`3a2b64bd7b7c43468c781302e57a187a6fc5bf96`), Lampung coconut source value (`d22443731452dfdbf6e2a60f194cebd8f89a9618`), and structured publisher assertion (`f123ec44780dc62d5834570110c42850ddb17f10`).
- `peta.html` and `js/map_engine.js` remain untouched. Daily/monthly capacity remains null; annual output references are not injected into inventories or order books.


## 2026-12-04 — preserve separate KKP and BPS patin annual series

- Workflow run `47274974423` (run 733) confirmed the provincial aquaculture lookup now resolves Lampung patin, but exposed a stale expectation for the KKP national series: actual KKP national patin output is 383,209 tonnes/year, not 22,359. The latter is Lampung's BPS provincial observation.
- The runtime intentionally exposes two distinct source series: KKP national patin = 383,209 tonnes/year; BPS national patin = 381,969 tonnes/year; BPS Lampung patin = 22,359 tonnes/year. Their small national difference is retained, not forcibly reconciled. The provincial BPS row is not substituted into KKP national output.
- Updated regression coverage to assert both source series and the BPS provincial observation separately. Test commit: `45205af1ce9098bf82efcacd6fb1bc5a9f632341`.
- Aquaculture runtime mapping fix remains commit `ee6dfe90e6e4c6c3ac576532407cf8b54dc05bd0`. Workflow run 733 failed only because the test expected the BPS Lampung number to equal the KKP national number; the correction is not yet CI-verified.
- Keep the source-series distinction in any future comparisons; do not overwrite, average, or force equality between KKP and BPS. Daily capacity remains null.


## 2026-12-04 — targeted regression run 734 progress

- Run `47275058115` (Targeted Regression Tests, run 734) for test commit `45205af1ce9098bf82efcacd6fb1bc5a9f632341` has completed successfully through: combined Node regression suites (market/NPC/inventory), UTL oil-palm benchmark guard, UTP broiler benchmark guard, UTP cattle benchmark guard, official 2024 livestock price benchmark guard, and all standalone Node regression tests.
- Browser/E2E phase is still running: Playwright/Chromium installation in progress at last check; browser/E2E tests have not yet run. Overall workflow is therefore **in progress**, not green yet.
- The separate KKP/BPS patin assertions passed in the completed Node regression step, including BPS Lampung patin 22,359 tonnes/year and separate KKP/BPS national totals.


## 2026-12-05 — paddy GKG and rice-equivalent API separation

- Confirmed targeted workflow run `47275058115` (run 734) completed with conclusion `success`. The combined Node regression, all benchmark guards, standalone Node tests, and browser/E2E phase completed successfully for test commit `45205af1ce9098bf82efcacd6fb1bc5a9f632341`.
- Continued the national supply audit and found that the paddy source correctly stores two product forms but the public `physicalDemandCapacityReference('padi')` only exposed rice-equivalent totals. Expanded its supply reference to expose both product forms explicitly: national rice-equivalent production (34,690,959 tonnes/year), national paddy GKG production (60,207,101 tonnes/year), and province-level rice-equivalent plus GKG production (Lampung: 1,869,782 and 3,252,627 tonnes/year respectively).
- Preserved the source arithmetic discrepancy: provincial GKG rows sum to 60,207,098 tonnes, 3 tonnes below the published national GKG total. Rice-equivalent provincial rows sum exactly to 34,690,959 tonnes. No artificial balancing adjustment was made.
- API also labels the rice-equivalent product separately and warns that GKG paddy and rice are distinct products, household demand scope is not automatically comparable to total supply, and the values are annual references only. Daily/monthly capacity remains null; no stock or order-book injection.
- Runtime commit: `1e03513aac3378a281c53516b7ba8203ef6eda04`. Regression test commit: `73b2622eab138ee05dbc5374388ff1cfd8aa7519`. The new paddy assertions have not yet been confirmed by a workflow run.
- Next: verify the new workflow; then inspect livestock/poultry references to ensure standing population is not represented as meat/egg output, and continue validating plantation product/unit mappings.
- `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-05 — livestock/poultry population exposed separately from annual output

- The paddy regression run `47480660935` (run 736) has passed the combined Node regression suites, UTL oil-palm guard, UTP broiler guard, UTP cattle guard, official 2024 livestock price guard, and all standalone Node tests. At last check Playwright/Chromium installation was still in progress; browser/E2E phase and overall workflow are not yet verified.
- Added explicit product-form fields to `physicalDemandCapacityReference('padi')`: rice-equivalent output and paddy GKG output are separate. Source arithmetic is preserved: national GKG 60,207,101 tonnes; provincial GKG sum 60,207,098 tonnes (−3 tonnes); rice-equivalent sum 34,690,959 tonnes. Lampung references: 3,252,627 tonnes GKG and 1,869,782 tonnes rice equivalent. Runtime commit `1e03513aac3378a281c53516b7ba8203ef6eda04`; test commit `73b2622eab138ee05dbc5374388ff1cfd8aa7519`.
- Extended the same API with a separate `populationReferences` array for livestock/poultry standing population. It reports unit `head`, reference year, source, and explicit non-output comparability warning. It does not add population stock to annual supply references, market inventory, or NPC orders.
- Regression coverage added for Lampung beef cattle population and broiler population, asserting that both have empty `supplyReferences` and distinct `populationReferences`. National totals tested: beef cattle 13,268,492 head (2024); broiler 3,323,003,798 head (2025 provisional); Lampung broiler 94,814,874 head. Runtime commit `53e0ded1052b29d9fcd94955a330aeeb6769e677`; test commit `e46a7a3088c9961c5de258aebe2e3fa1fac7b551`.
- New livestock/poultry test commit has not yet returned a workflow run. The paddy test commit's Node and benchmark steps passed, but full workflow remains pending until browser/E2E completes.
- Important: standing livestock/poultry counts are not annual meat, milk, or egg output. Output modelling still requires verified slaughter/laying rates, flock/herd age/sex structure, mortality, replacement, liveweight, carcass/milk yield, and production-system assumptions. These conversions remain **butuh riset lanjutan**.
- `peta.html` and `js/map_engine.js` remain untouched.


## 2026-12-05 — unavailable poultry population cells remain null

- Added a fail-safe for source cells that are explicitly unavailable: population API fields now preserve null instead of coercing it to numeric zero. Applied to both livestock and poultry national population lookups.
- Added regression coverage for DKI Jakarta layer hens: national reference 426,122,209 head, but the DKI provincial cell is unavailable and must remain `provincePopulation: null`, not zero.
- Runtime null-preservation commits: `fe0c0ac59fc563526edc8328ba20d3fadef91a17` and `aa1c22c9676c22b7936f6a432e5fcbeb99ab3361`. Regression test commit: `3f4f461c6b2f5db6ec97800c24352a98a3212df8`.
- Workflow run `47480718762` (run 738) for the population-reference test commit has passed all Node regression and benchmark steps, including the new standing-population assertions. At last check browser/E2E tests were running; full workflow conclusion pending.
- The earlier paddy test workflow `47480660935` (run 736) completed successfully, including browser/E2E.



## 2026-12-05 — plantation product-form and game-market equivalence guard

- Audited the BPS 2024 plantation series and its runtime mapping. The source table reports seven plantation crop categories for all 38 provinces in thousand tonnes/year, but the current table metadata does not establish that each crop's recorded mass is directly equivalent to the game's raw or processed market commodity. This is material for oil palm: crop tonnes must not be silently treated as either TBS or CPO.
- Updated `physicalDemandCapacityReference()` to expose explicit `productFormStatus`, `catalogEquivalenceStatus`, and `marketExecutionStatus`. All seven mapped plantation commodities are now marked `source_product_form_not_resolved`, `not_verified_for_market_goods`, and `blocked_pending_product_form_and_harvest_curve`. The annual source observation remains visible for reference, but it is not executable inventory or daily supply.
- Added the same product-form boundary metadata to province-level plantation coverage records.
- Runtime commit: `0145d8bbb410b661afd3cf9089f782c1ab072f17`.
- Regression commit: `5959f705ea34759879953f611e00f5f5ee83c5de`; coverage asserts the boundary for kelapa sawit, kelapa, karet, kopi, kakao, teh, and tebu.
- Workflow run `47505083721` (run 742) was triggered by the runtime commit and is in progress. The regression-test commit followed that trigger; do not claim the new assertions are CI-verified until a workflow checks a commit containing both runtime and test changes.
- BPS source: `Produksi Tanaman Perkebunan Menurut Provinsi dan Jenis Tanaman (Ribu Ton), 2024`, 38 provinces, seven crops; source page updated 27 August 2026. Product-form conversion and crop-specific harvest curves remain **butuh riset lanjutan** before market execution.
- Livestock/poultry standing population remains separate from meat, milk, and egg production. No output conversion or order-book injection was added.
- `peta.html` and `js/map_engine.js` remain untouched.


- CI failure analysis: run `47505083721` (run 742) checked runtime commit `0145d8bbb410b661afd3cf9089f782c1ab072f17` and failed in the national-economy regression because the existing test still expected the old comparability token `annual_supply_reference_only`. The new runtime explanation is intentionally more specific; all 130 other assertions in that Node step passed.
- Updated the stale assertion to expect `BPS_annual_estate_crop_production_reference_only`. Assertion repair commit: `906ac52f69cf0e80df3f519fd7fa833bf6970a87`. The repair has not yet been CI-verified.

## 2026-12-05 — BPS 2025 annual livestock product output integrated

- Added four distinct 2025 BPS provincial product-output series for all 38 provinces: beef (meatyield), broiler chicken meat, layer eggs, and fresh cow milk. Each product keeps its own source title, source URL, product form, tonne/year unit, and provisional status.
- Bound the 152 source observations into js/national_economy.js as livestockProductionReference2025; the runtime validates all 38 province rows, four product mappings, row sums, and published national/provincial differences.
- physicalDemandCapacityReference() now exposes productionReferences separately from supplyReferences and populationReferences. Species lookups return their annual output product while standing animal population remains in head; no output is inferred from animal counts.
- Lampung annual output references: beef meatyield 18,398.54 t; broiler meat 115,877.01 t; layer eggs 220,029.48 t; fresh milk 4,051.88 t. National references: beef 499,149.96 t; broiler meat 4,061,174.27 t; layer eggs 6,313,544.84 t; fresh milk 820,874.80 t.
- Source arithmetic differences are retained: beef provincial row sum 499,149.97 t (+0.01 t); fresh milk provincial row sum 820,874.90 t (+0.10 t). These are not forced to equal the published national totals.
- Annual output references do not create daily capacity, inventory, market stock, or NPC order quantities. Daily/monthly capacity remains null.
- Data commit: c1878b2bfc13b49391cb920c5fded4eddc258cc3. Runtime commit: 88a36415cb993600e7f30226c16c520a6d6c3883. Initial regression commit: 345b9fa78559aa1ad2bdcc0f18c0c17d8d1bf50e.
- Initial regression run 47505366607 failed only on strict floating-point equality for the summed beef row value (actual 499149.96999999986, expected 499149.97). Runtime data checks and separate product-reference assertions passed. Changed sum assertions to a 1e-6 tolerance; correction commit 760a6ddf4ab98a34bcec018627ad44794938e65c.
- Workflow run 47505401056 for the tolerance-corrected test commit is in progress. Do not report the new livestock output integration as CI-verified until it completes.
- Source datasets are BPS 2025 preliminary provincial tables; source values and definitions are recorded in js/real_economic_data.js. peta.html and js/map_engine.js remain untouched.

### Livestock output coverage extension and audit registration

- Extended the 2025 BPS livestock output dataset from four to seven mapped products: beef meatyield, broiler meat, layer eggs, fresh milk, goat meatyield, sheep meatyield, and duck/itik-manila eggs. Coverage is now 38 provinces × 7 products = 266 observations.
- Added Lampung outputs: goat meat 5,404.19 t/year; sheep meat 194.39 t/year; duck/itik eggs 8,457.72 t/year. National totals: goat meat 60,986.59 t/year; sheep meat 29,681.91 t/year; duck/itik eggs 290,002.09 t/year.
- Added dataset registration to runtimeDataRegistry() and a row-by-row runtimeDataUsageAudit() check for all 266 values. Regression tests verify 38 province rows, seven product rows, all mapped species IDs, source totals/differences, and audit runtimeApplied=true.
- Runtime registry commit: 61fee3196dc4bd9b756cd1e84e7d2db26d723845. Regression commit: 72b0ee80a8e1b80aa7fbb68813f364251625d94e. Seven-product output commit: 122a6e96a2618b365a5bd72d0420c1d5997247ed; runtime expansion commit: e99f9ec676e163d4dc2af11c65ed2de904a4fd3f; regression expansion commit: c86b3f0c83666660456ff5898d51fd96e991d1e9; floating tolerance correction: 3a0512f9b7b6924a4da3512fbe65fc7c1fdefa85.
- Workflow run 47505596845 (run 752) for the seven-product output integration completed successfully: Node regression, benchmark guards, standalone Node tests, Playwright/Chromium installation, and browser/E2E tests all passed.
- Workflow runs 47505647135 and 47505660520 include the registry/audit change and latest test assertions. Their Node regression, benchmark guards, and standalone Node tests have passed; browser/E2E execution is still in progress at this handoff update.
- Earlier intermediate failures were sequencing/test precision issues: one run tested the seven-product source before the runtime validator was expanded; another caught strict floating-point equality in a provincial sum. The final seven-product integration passed in run 752; the latest registry/audit additions are pending final browser/E2E completion.
- Honey output (catalog item madu) still lacks a verified provincial annual production series; butuh riset lanjutan. Buffalo meat and native-chicken egg series were found in BPS sources but remain unmapped because the fixed 60-item catalog has no kerbau or ayam_buras commodity IDs; do not mis-map them to other species.

### 2026-12-05 continuation — duck meat series and output coverage

- Added the eighth BPS 2025 provisional product series: duck/itik-manila meat, kept separate from duck/itik-manila eggs while both correctly map to the duck species catalog entry. The public BPS table reports 38 provinces and national total 44,562.82 tonnes; Lampung is 711.50 tonnes.
- Runtime `physicalDemandCapacityReference('bebek', province)` now returns both `duck_eggs` and `duck_meat` in `productionReferences`; it no longer silently selects only the first product associated with the species.
- Livestock product output coverage is 38 provinces × 8 products = 304 observations. Runtime data registry and usage audit require all 304 source observations, eight product mappings, and the row-by-row province values.
- Duck meat source: BPS, Produksi Daging Itik/Itik Manila menurut Provinsi (Ton), 2025, data provisional, updated 26 February 2026: https://www.bps.go.id/assets/statistics-table/2/NDg5IzI%3D/produksi-daging-itik-itik-manila-menurut-provinsi.html
- Duck meat national and provincial row sums reconcile to 44,562.82 tonnes within floating-point tolerance. Duck meat is not merged into the duck egg output series.
- BPS metadata confirms honey is a recognized livestock product category, but the accessible sources in this pass do not provide a harmonized, verified 38-province annual honey-output table with consistent unit and production scope. A Kementerian UMKM statement gives an approximate national production estimate, not a province dataset or a clearly specified survey series. Therefore honey remains **butuh riset lanjutan** and is not injected into runtime production or NPC stock.
- BPS metadata on livestock product categories: https://sirusa.web.bps.go.id/metadata/variabel/c0ad708b-35ef-9727-4964-f80a8e3e55b1. Kementerian UMKM national estimate context: https://umkm.go.id/news/ctmvyxha3fx4oxga9vp64ih1.
- The first three duck-meat attempts exposed sequential issues and are not passing evidence: the initial edit truncated the large data file, then the restored data lacked a provincial row-sum metadata key, then the registry-count test still expected 266. The source file has since been restored from the intact seven-product commit and amended with all 38 duck-meat rows; row-sum metadata and registry test expectation are corrected.
- Current regression run 47519328586 checks commit ac9264847f58c1f68d6e633f31691362b9f32b1e. At this handoff update the Node regression step is running; do not report the eight-product extension as CI-verified until the complete workflow succeeds.
- Prior seven-product and runtime audit runs 47505647135 and 47505660520 completed successfully, including browser/E2E. `peta.html` and `js/map_engine.js` remain untouched.

### Eight-product livestock output — CI closure

- Corrected three independent regression expectations without changing the verified source values: (1) livestock output registry records = 304; (2) livestock population registry remains 266; (3) plantation registry remains 266. Earlier broad replacements briefly altered the unrelated population and plantation expectations; both are restored to their own source counts.
- Added the eighth product's 38 province observations and corrected the corresponding provincial row-sum metadata to 44,562.82 tonnes. Source values and national total remain as published; the floating sum is checked with tolerance.
- Runtime registry status label now explicitly says eight-product output.
- Final passing workflow: run 47519536375 (run 765), commit 272b9c22827abd937e92318402e9d60b017b0e84. Completed successfully: Node regression suites; UTL oil-palm guard; UTP broiler guard; UTP cattle guard; official 2024 livestock price guard; all standalone Node regression tests; Playwright/Chromium install; browser/E2E tests.
- Eight product outputs in the runtime API: beef meatyield, broiler meat, layer eggs, fresh milk, goat meatyield, sheep meatyield, duck eggs, duck meat. The duck species query returns both duck product forms. Total coverage: 304 annual observations across 38 provinces. None are auto-converted into daily market stock or NPC orders.
- Honey is intentionally not integrated: BPS classifies honey as a livestock product, but a harmonized and verifiable 38-province annual output dataset with unit/scope metadata was not obtained. National estimates found in secondary/government statements are not enough to infer provincial allocation; butuh riset lanjutan.
- Data recovery note: the malformed intermediate livestock-data edit was replaced from intact seven-product source commit `3a0512f9b7b6924a4da3512fbe65fc7c1fdefa85`, then the duck-meat observations were reapplied and all 38 rows verified in CI. Current source file is back to its normal ~94 KB size; the earlier malformed intermediate commits are superseded by the passing branch head.
- `peta.html` and `js/map_engine.js` remain untouched.


### 2026-12-07 continuation — runtime market-reference integration

- Added `js/market_reference.js` as the runtime bridge between `js/market_chain.js`, `js/market_prices.js`, the 60-item commodity catalog, and `MARKET_ENGINE`.
- Loaded both researched reference datasets and the bridge in `index.html`; reference data is now available in the actual game runtime rather than remaining an unreferenced source file.
- The bridge binds producer, middleman, processor-purchase, wholesale, distributor, factory, direct-sale, and retail-consumer observations to matching commodity IDs, retaining period, unit, geography, source URL, evidence status, and notes.
- Null stage observations remain null. Historical snapshots remain historical, game parameters remain assumptions, owner-verified prices remain separately labeled, and official current observations are not conflated with historical prices.
- Exact producer transaction-unit normalization is attempted only when the source price denomination exactly matches the registered transaction unit and the existing `AgroCommodityUnits` helper confirms the mass conversion. No product-form, moisture-basis, or inventory conversion is inferred.
- The bridge does not overwrite endogenous `marketPrice`, price bounds, player/NPC inventory, HPP, or accounting. It exposes `AgroMarketReferences.getObservations()`, `getStageQuote()`, `refresh()`, and `audit()`, and attaches reference-only stage metadata to catalog items.
- Added `tests/market_reference.test.js` and included it in the targeted CI standalone test sequence. Coverage checks runtime catalog binding, stage separation, null gaps, historical/game-parameter exclusion from current quotes, and non-mutation of live prices.
- CI run 47716005718 (run 784) exposed one test-expectation issue: a BPS `official_reference` was being selected as a current quote. The bridge was corrected to exclude undated/unspecified `official_reference` rows unless explicitly requested with `includeReference`; historical rows and owner/game-only rows also remain opt-in.
- Follow-up CI run 47716077010 (run 785), commit 94376c14f94c5f2e4bca491b5f87401c5395b138, completed successfully. Node regression suites, all four benchmark guards, all standalone Node tests including the new market-reference suite, Playwright/Chromium installation, browser smoke, gameplay E2E, payroll/finance E2E, legacy-save migration E2E, and corrupt-save recovery E2E all passed.
- Current implementation branch remains `feat/production-tier-taxonomy`; `main` is unchanged. `peta.html` remains excluded from this work.


### 2026-12-07 continuation — expanded official market and input-cost references

- Extended `js/market_reference.js` to ingest the previously loaded but unconnected official reference tables from `REAL_ECONOMIC_DATA`: Bapanas food-price observations, 2025 provincial/national consumer-price rows, the annual coconut producer/consumer price series, and dated fertilizer/feed price references.
- Bound the 2025 Bapanas regional consumer-price table by exact catalog mapping only. The special corn row remains a producer-stage observation as specified by the source note; the other mapped rows remain retail-consumer references. Province-level null cells remain null.
- Added 17 province-level SIMPONI live-cattle producer observations (snapshot 2026-10-14) against the `sapi_potong` commodity. These are explicitly historical snapshots, not live API quotes. Regional quote retrieval requires an explicit geography, preventing an arbitrary province from becoming the national quote.
- Preserved external source identifiers such as `kelapa_belum_dikupas`, `cabai_merah_keriting`, `ayam_ras`, and `telur_ayam_ras` as external observations where no exact catalog identity exists. No silent aliasing to a different product form/species.
- Exposed dated input-cost reference rows for fertilizer HET and feed prices through `getInputCostReferences()`; subsidy eligibility remains explicit and these references are not yet applied automatically to HPP.
- Added APIs `getRegionalObservations()` and `getExternalObservations()`, plus geographic filtering for `getObservations()` and `getStageQuote()`. Stage quote selection defaults to national/unscoped rows; province-specific data requires an explicit province.
- Expanded `tests/market_reference.test.js` for 38 province corn observations, SIMPONI Lampung quote retrieval, national consumer-price references, unresolved product identity, and HPP input reference separation.
- CI for the expanded reference integration is pending at handoff. No changes to endogenous market prices, inventory quantities, HPP, player accounting, or the owner-locked coconut benchmarks.


### 2026-12-07 continuation — official market, input and logistics reference integration

- Expanded `js/market_reference.js` to version `1.1.0`. It now reads `MARKET_CHAIN_DATA`, `REAL_ECONOMIC_DATA`, and `MARKET_PRICE_DATA` after their scripts load in `index.html`.
- Mapped exact catalog identities from Bapanas `foodPrices` and `regionalConsumerPrices2025`; ingested the 2025 provincial/national table with stage semantics retained. The corn JPK row remains producer-stage because the source explicitly labels it that way; other mapped rows remain retail-consumer references.
- Added 38 province-level price rows for each of the six regional table columns, retaining null cells as missing observations. Regional queries require geography; unscoped quote selection does not choose a random province.
- Added the 17 SIMPONI live-cattle producer snapshot rows for `sapi_potong`, with province and 2026-10-14 snapshot date. They remain historical snapshots, not live prices.
- Added Bapanas monthly food-price references and the annual coconut producer/consumer series. Source IDs that do not exactly match catalog product identity remain external/unmatched (for example `kelapa_belum_dikupas`, `cabai_merah_keriting`, `ayam_ras`, and `telur_ayam_ras`); do not merge these into a different product form or species without a reviewed identity mapping.
- Exposed eight dated input-cost references (five subsidized fertilizer HET rows and three feed-price rows) through `getInputCostReferences()`. Fertilizer recipient eligibility is retained. These are references only and are not automatically charged to HPP.
- Added route-specific BPJT toll tariff references through `getTransportCostReferences()`, preserving road, entry/exit, vehicle classes, ministerial decision and source metadata. These tariffs are not yet applied to logistics costs because the game still needs verified route-distance, vehicle-class, trip-load and fuel-cost contracts.
- Public APIs: `getObservations()`, `getRegionalObservations()`, `getExternalObservations()`, `getInputCostReferences()`, `getTransportCostReferences()`, `getStageQuote()`, `refresh()`, and `audit()`.
- Geographic behavior: `getStageQuote()` defaults to national/unscoped observations (including explicitly national panel averages); province rows require an explicit `geography`. Historical observations, owner-verified prices, game parameters and official references remain opt-in. Source snapshots are never treated as live.
- No automatic changes to endogenous market prices, floor/ceiling bands, physical inventory, commodity quantities, HPP, cash, or accounting. The owner-locked coconut benchmarks remain unchanged.
- Added tests for regional price coverage and geographic isolation, SIMPONI Lampung cattle quote, source identity gaps, fertilizer/feed HPP-reference separation, and exact BPJT toll tariff lookup.
- CI run 47717074651 (run 795), commit `009d9ccac7afb75182f3c41275ed7bbb2ff79fb9`, completed SUCCESS: Node regression suites, four benchmark guards, all standalone Node tests, Playwright/Chromium setup, browser smoke, gameplay E2E, finance/payroll E2E, legacy-save migration E2E, and corrupt-save recovery E2E all passed.
- Remaining integration work: route-specific tolls must be joined to a verified logistics route/vehicle/load model before being included in HPP; input-cost references must be joined to recipe-specific input identity and eligible purchase rules before being applied. Do not treat these reference feeds as already-calibrated cost schedules.
- All implementation in this continuation targeted `feat/production-tier-taxonomy`. `main` was not targeted by these writes. `peta.html` remains excluded.


### 2026-12-07 continuation — bounded toll-cost calculation

- Added `AgroMarketReferences.calculateTollCost(segments, vehicleClass, trips)`. It accepts explicit ordered route-segment selectors and a supported vehicle class (I–V), then calculates only the sourced toll amount for the supplied trip count.
- Class II/III and IV/V use the exact grouped tariff columns published by the source. Unknown or ambiguous segments, unsupported vehicle classes, and non-positive/non-integer trip counts fail closed.
- Result line items retain the road, entry/exit, vehicle class, per-trip tariff, trip count, subtotal, ministerial decision, and source URL. The returned scope explicitly excludes fuel, driver, loading, route distance and other logistics costs.
- Added tests for Rp31,000 (class I, two trips) and Rp48,000 (class II, two trips) on the sourced Cilegon Barat–Serang Barat segment, plus invalid route/class/trip rejection.
- CI run 47717297135 (run 797), commit `20b7e7af6b7dc5df3bd0936b659e075af599b8ac`, completed SUCCESS: Node regression, four benchmark guards, all standalone tests, browser smoke, gameplay E2E, finance/payroll E2E, legacy-save migration E2E, and corrupt-save recovery E2E all passed.
- This is a toll-only cost calculator. It does not claim to calculate complete logistics HPP and does not automatically post costs to player accounts.


### 2026-12-07 continuation — BPJT Trans Sulawesi and Trans Kalimantan route ingestion

- Rechecked live feature branch before editing; the starting HEAD was `53af8c486fd5f91a23af4dc28ca3d9c65b9134a2`. All writes remain on `feat/production-tier-taxonomy`; no changes to `main`, `peta.html`, or `js/map_engine.js`.
- Added two BPJT official source records to `js/real_economic_data.js`: Trans Sulawesi tariff PDF and Trans Kalimantan tariff PDF, both accessed 2026-12-07.
- Added 12 explicit origin-destination tariff records from BPJT Trans Sulawesi: 5 Makassar Seksi IV pairs and 7 Manado–Bitung pairs. Ujung Pandang Seksi 1–3 tariff rows that do not provide separate origin/destination endpoints are not inserted into the route calculator.
- Added 18 explicit origin-destination tariff records for Balikpapan–Samarinda from BPJT Trans Kalimantan. Every route retains Golongan I, II/III, IV/V, ministerial decision, and source key.
- Active route reference coverage increases from 63 to 93 records (30 added); raw toll route rows increase from 64 to 94 including the quarantined conflicting Pondok Aren record. This is still a partial national matrix, not all toll roads or every gate pair in Indonesia.
- Fixed route source attribution in `AgroMarketReferences`: each route now exposes `sourceKey`, source URL, access date, and effective date; the legacy `getRealTollFare()` helper now returns the route's actual source rather than always attributing the fare to the Trans-Jawa BPJT PDF.
- Added tests for the 12 Sulawesi and 18 Kalimantan routes, exact fare values, source attribution, and a calculated Balikpapan–Karang Joang class-I two-trip toll total of Rp32,000.
- Official BPJT sources: `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransSulawesi.pdf` and `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransKalimantan.pdf`. Trans Sulawesi includes KEPMEN PUPR 457/KPTS/M/2024 (Makassar Seksi IV) and 3035/KPTS/M/2024 (Manado–Bitung); Trans Kalimantan rows cite KEPMEN PUPR 398/KPTS/M/2023.
- Next verification gate: compare the BPJT PDF tables with later tariff-adjustment decrees/operator notices before describing any entry as current on the date of gameplay. No missing tariff is imputed, and no toll charge is automatically posted to HPP or accounting.


### 2026-12-07 continuation — expanded Sumatera toll pairs and regional fallback references

- Added BPJT Trans Sumatera source metadata and 37 explicit origin-destination route rows: Palembang-Indralaya (7), Medan-Binjai (18), and Pekanbaru-Dumai (12). Each row retains Golongan I, II/III, IV/V, the source ministerial decision, and the BPJT Trans Sumatera PDF source key.
- Active route-specific toll references now total 130, excluding one quarantined Pondok Aren source-scope conflict. Raw toll rows total 131. This remains a partial national matrix: only selected origin-destination pairs are ingested for the three Sumatera routes, not every route or gate pair in the Trans Sumatera PDF.
- Added six explicit nearest-region fallback references for the six null cells in Bapanas 2025 provincial price table: South Sumatra corn from Lampung; Bangka Belitung corn from Jambi; DKI Jakarta corn from West Java; North Kalimantan corn from East Kalimantan; Papua Pegunungan corn and soybean from Papua Tengah.
- Original source null cells remain intact. Fallback rows are labelled `derived_regional_fallback`, include `referenceProvince`, derivation note, period, source URL, and are opt-in for `getStageQuote()` using `includeDerived:true`. They are not official observations for the receiving province and do not overwrite the raw Bapanas table.
- DKI corn fallback uses West Java's published Rp5,707/kg as the base; no markup is applied to the stored reference. The separate 30% Jakarta markup is a ceiling for downstream price modelling, not a silently applied multiplier.
- `AgroMarketReferences.audit()` now reports `derivedRegionalFallbackCount`; `getStageQuote()` excludes derived fallbacks unless explicitly requested. The original null observation is preserved alongside the derived value.
- Added tests for all 37 Sumatera route rows, exact sample tariffs, source and decision metadata, route cost arithmetic, six fallback records, province-level isolation, and the DKI 30% ceiling.
- Official BPJT source: `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransSumatera.pdf`. Relevant source table decisions include KEPMEN PUPR 414/KPTS/M/2024 (Palembang-Indralaya), 684/KPTS/M/2025 (Medan-Binjai), and 415/KPTS/M/2024 (Pekanbaru-Dumai).
- CI run 47783640273 (run 829) has passed Node regression suites, all four benchmark guards, and all standalone Node tests; browser/E2E checks were still running at the time of this handoff update. Do not claim the full workflow passed until its final conclusion is SUCCESS.


### 2026-12-07 continuation — BPJT Jabodetabek and Non-Trans Jawa expansion

- Added 53 additional exact origin-destination tariff rows to `js/real_economic_data.js`, each with the BPJT source key, source PDF and ministerial decision.
- Jabodetabek additions cover selected Kunciran–Serpong, Cengkareng–Batu Ceper–Kunciran, Cibitung–Cilincing Seksi 1, and Cibitung–Cilincing Seksi 2–3 pairs.
- Non-Trans Jawa additions cover Surabaya–Gresik, Cikampek–Padalarang, Simpang Susun Waru–Bandara Juanda, Soreang–Pasir Koja, and Ciawi–Sukabumi.
- The active route reference count is expected to increase from 130 to 183; source-scope-conflict rows remain excluded from the route calculator. This is still a selected-pair matrix, not a complete transcription of every origin/destination pair in the BPJT PDFs.
- New regression coverage checks the Cengkareng–Batu Ceper–Kunciran tariff, Cibitung–Cilincing, Surabaya–Gresik, Cikampek–Padalarang, Waru–Juanda and calculator arithmetic.
- Official sources: `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Jabodetabek.pdf` and `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Non-Trans.pdf`. Source rows cite the relevant decisions including KEPMEN PUPR 1982/KPTS/M/2023, 2112/KPTS/M/2024, 750/KPTS/M/2022, 149/KPTS/M/2024, 496/KPTS/M/2023, 642/KPTS/M/2025, 43/KPTS/M/2025, and 1661/KPTS/M/2024.
- CI run 832 (`47822556709`), commit `e4ba33944bf91af0100a920ecb654d92a1bcace4`, completed SUCCESS: Node regression suites, four benchmark guards, all standalone Node tests, Playwright/Chromium setup, browser smoke and end-to-end regression all passed.


### 2026-12-10 continuation — two additional official Jabodetabek toll pairs

- Rechecked the live feature branch and current BPJT Jabodetabek tariff PDF on 2026-12-10. Added two exact origin-destination references to `js/real_economic_data.js`: Kelapa Gading–Pulogebang on 6 Ruas Dalam Kota Jakarta Seksi A (Rp22,000 / Rp33,000 / Rp44,000 for Golongan I / II–III / IV–V; KEPMEN PUPR 544/KPTS/M/2024) and Serpong–SS CBD on Serpong–Balaraja Seksi 1 (Rp6,000 / Rp9,000 / Rp12,500; KEPMEN PUPR 2808/KPTS/M/2024).
- Both records bind to the official BPJT Jabodetabek PDF source key. The source access date was refreshed to 2026-12-10. These are two additional verified pairs, not a complete tariff table for either toll road.
- Added regression assertions for exact gate names, all three grouped vehicle-class fares, ministerial decision numbers, and the total active route-reference count, now 185 (previously 183).
- Official source: `https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Jabodetabek.pdf`. The current BPJT table lists both entries and their three grouped tariff columns.
- The new data and test changes were committed to `feat/production-tier-taxonomy`; run CI for the resulting head before treating the changes as validated. Toll values remain reference-only and are not yet automatically applied to logistics HPP or accounting.


### 2026-12-10 continuation — Serpong–Balaraja Section 1B operator tariff

- Added the official toll-operator tariff for Serpong–Balaraja Seksi 1B, SS CBD → SS Legok: Rp7,000 (Golongan I), Rp11,000 (Golongan II/III), Rp14,500 (Golongan IV/V). This complements the BPJT-listed Seksi 1A Serpong → SS CBD pair and keeps the two gate-to-gate sections separate.
- Added source metadata for PT Trans Bumi Serbaraja (`https://serbaraja.sinarmasland.com/`), access date 2026-12-10, and regression assertions for exact gate names, fares, source attribution and KEPMEN PUPR 2808/KPTS/M/2024.
- Active route-specific toll references now total 186. The national matrix remains partial and selected-pair only; no rates are extrapolated to unlisted gate pairs.
- CI run 834 failed because two total-count assertions still expected 183 after the preceding two-row BPJT addition. The assertions were corrected. CI run 836 was also triggered by the data commit before its paired test-update commit landed, so its old expected-count assertion failed as an intermediate commit state. CI run 837 is the first run for the final Section 1B data + tests commit `e845a930971b56013d49437bf47a266a705de791`; it must complete successfully before marking this continuation validated.
- Official tariff evidence: BPJT's Jabodetabek table lists the Seksi 1A pair and tariff decision; the toll operator's current tariff page lists Seksi 1A and Seksi 1B separately. Do not combine both sections into a single tariff or treat the Section 1B operator source as a BPJT table entry.
- Toll references remain read-only inputs. No integration to route distance, vehicle payload, fuel, driver, cold-chain losses, HPP or accounting has been claimed.


### 2026-12-10 continuation — freight operating-cost engine and HPP allocation

- Added `js/logistics_cost_engine.js` and loaded it in `index.html` before the unit-economics module. Public API: `AgroLogisticsCost.validate`, `evidenceQuality`, `getFuelPriceReference`, and `calculateTripCost`.
- The trip model requires explicit distance for one completed journey (including any return leg), actual loaded payload and vehicle payload capacity, fuel efficiency, fuel price, maintenance/oil/tyre cost per km, variable driver allowance, loading and non-toll trip costs, monthly fixed vehicle costs, trips per month, operating scope, and evidence metadata. Missing numeric components are rejected; no fuel-efficiency, fuel-price, or running-cost defaults are invented.
- Toll is calculated only through `AgroMarketReferences.calculateTollCost`, using explicit toll segments, vehicle class and toll passes per journey. Toll remains a separate line from fuel, driver, loading, oil, tyres, maintenance and fixed costs. The model rejects payload above declared capacity.
- Fixed vehicle costs (depreciation, financing, permits/admin, insurance and monthly driver salary) are allocated per completed journey by dividing the monthly fixed-cost total by trips per month. The result reports cost per journey, monthly freight cost, actual shipped kg, cost/kg and cost/tonne, plus a ready-to-use `unitEconomicsCost` allocation object.
- Extended `js/unit_economics.js` with optional `logisticsCosts`. Each line requires an explicit cost per saleable unit, allocated monthly quantity, matching `allocationUnit === salesUnit`, and scope (`stand`, `upstream`, or `chain`). Freight is included once in HPP, contribution and margin calculations; upstream freight is excluded from the stand-only view. It is deliberately separate from `variableCosts` to avoid double counting.
- Added the 2026-12-08 Pertamina fuel-price snapshot in `REAL_ECONOMIC_DATA.fuelPriceSnapshots`: 38 provinces grouped exactly as reported, with separate Sabang and Batam FTZ records and the NTT non-subsidized Bio Solar override. The snapshot includes Pertalite, Bio Solar, Pertamax, Pertamax Turbo, Pertamax Green 95 where listed, Dexlite and Pertamina Dex. DKI Jakarta references include Bio Solar Rp6,800/L, Dexlite Rp23,700/L and Pertamina Dex Rp25,200/L.
- Fuel-price provenance is explicitly **secondary reporting of the official Pertamina Patra Niaga price list**, not a direct API or a live feed. The official primary page URL is recorded for future verification; the current snapshot is dated 2026-12-08 and must not be treated as a timeless price. `getFuelPriceReference(product, geography)` returns the date, source URL, quality status and evidence object; callers must pass the selected price explicitly into trip costing.
- Test coverage added/extended in `tests/logistics_cost_engine.test.js`, `tests/unit_economics.test.js`, and `tests/market_reference.test.js`: trip arithmetic, toll separation, payload-capacity rejection, missing-input rejection, no-toll path, province/FTZ fuel lookups, 38-province uniqueness, HPP allocation, unit mismatch rejection and upstream/stand cost separation.
- CI run 843 failed only because a fractional HPP assertion used strict floating-point equality. The test now uses a 1e-9 tolerance. CI run 847 completed SUCCESS for Node suites, all four benchmark guards, standalone regression tests, Playwright/Chromium, browser smoke and E2E. The additional regional fuel-price data and final test coverage are included in the subsequent branch commits; CI run 852 is queued for that newer head and must complete before this latest data addition is marked fully validated.
- Methodology sources: PM Perhubungan 60/2019 Annex IV sets freight-rate components across fixed and variable vehicle costs; Bina Marga Pd T-15-2005-B is the current listed running-cost technical guideline. This implementation follows the component structure but does not claim its scenario inputs are empirically calibrated fleet coefficients.
- Known limitations: no actual fuel-efficiency model by truck type, route distance graph, fleet utilization schedule, cold-chain energy/loss, warehouse handling or commodity-specific load factor has been populated from verified datasets yet. These require further official/empirical research. The freight engine is available to the runtime and unit-economics calculator, but no existing gameplay transaction automatically creates a freight charge until its route, vehicle, payload and cost inputs are supplied.


# Fuel product-name lookup correction — 2026-12-10

- Rechecked the live feature branch after CI run 852 completed successfully and confirmed `main` remained at `5c4d62f5f7468b81aff554ad31709bc5dc4d9d2c`.
- Found a runtime lookup mismatch in `AgroLogisticsCost.getFuelPriceReference()`: stored product keys use normalized identifiers such as `pertamaxTurbo` and `pertaminaDex`, while callers may reasonably supply display names such as `Pertamax Turbo` and `Pertamina Dex`. Exact-key lookup silently returned no reference for those display names.
- Updated the lookup to compare product keys after removing spaces and punctuation and applying lowercase normalization. It still requires an exact normalized key match; it does not invent aliases or substitute another fuel grade.
- Extended `tests/logistics_cost_engine.test.js` to cover `Pertamina Dex`, `Pertamax Turbo`, and `Bio Solar` display-name lookups against the dated DKI Jakarta test fixture.
- This is a lookup compatibility correction only. It does not change any recorded fuel price, source period, evidence quality, or the non-live status of the snapshot.
- Commits: `9bab714d779cb22d30f38851cb652bf2c31b4d0c` (runtime fix), `80d71efafda282a9dc92a04ca58771cec9dae0ac` (regression tests), and the current handoff documentation update.
- Validation status: CI run 852 completed with all jobs successful before this correction. The correction and its new assertions require a fresh CI run; do not treat run 852 as validation of these latest commits.


# Fuel lookup regression expansion — 2026-12-10

- Expanded the fuel lookup regression fixture to include Pertamax Green 95 and assertions for:
  - `Pertamax Green 95` display-name lookup;
  - whitespace and uppercase normalization for `PERTAMAX TURBO`;
  - NTT province override lookup via `Bio Solar Nonsubsidi`.
- This verifies product-key normalization across spaces, case, and the province-specific override. It does not change runtime prices or the source-quality classification.
- Distribution integration remains deliberately blocked from automatic freight charging: NPC order quantities still carry `unconverted_simulation_market_units` and `legacy_index_to_physical_unit_conversion_pending`; the regional order book matches only within the same province and market stage; no verified interprovincial route-distance dataset or vehicle/payload contract is yet wired into settlement. Treating province adjacency or price-reference fallback as a transport route would be incorrect. Freight must remain a separately calculated, explicitly evidenced cost until physical quantity conversion and route data are available.
- Validation: CI run 854 completed successfully for the preceding normalization fix. The additional regression assertions require the new CI run triggered by commit `95916a136a68989366d6436dcc66e192e847f147`.


# Paddy milling evidence audit and regression repair — 2026-12-10

- Repaired `tests/paddy-processing-conversion.test.js`: the previous file contained literal backslash-n text in several assertion lines, which made the test source syntactically invalid. Rewrote the test as ordinary newline-delimited JavaScript and retained the existing assertions for 34 historical provincial conversion entries, four unavailable Papua provinces, balanced NBM allocations, GKP → GKG → milled-rice arithmetic, and the explicit block on physical inventory conversion.
- Repair commit: `934e16e24fe084548555ffc2728a2795e1251a13`. A fresh CI run is required; no passing test is claimed for this repair until the new run executes on this commit or a descendant.
- Audited new Indonesian rice-milling evidence. A study published 2026-10-27 evaluated 26 Rice Milling Units in Tabanan, Bali and reported head-rice, broken-rice and brewers fractions separately for husker and polisher stages. The abstract reports 73.07% / 23.74% / 3.12% for husker and 72.86% / 23.97% / 3.09% for polisher; it also reports a roughly 5.4% head-rice-yield improvement from mechanical drying and milling losses of 2–3%. These are a local sample and machine-stage observations, not a national conversion factor. They are not wired as a universal game coefficient. Source: Muna, Setiyo & Wirawan (2026), Jurnal Teknik Pertanian Lampung 15(5), DOI 10.23960/jtepl.v15i5.1779-1789; article page https://jurnal.fp.unila.ac.id/index.php/JTP/article/view/12652.
- The UNIDO/RECP Indonesia Rice Mill Sector manual documents that by-product streams include husk, bran, brewers rice and impurities, and describes village-mill recovery around 53% with the remaining 47% as meal/bran/husk. It also cites electrical-use benchmarks of 17.5–23 kWh per tonne and comparative 1 TPH/2 TPH examples of 38 / 23.09 kWh per tonne, but the manual explicitly frames some values as external studies or illustrative benchmarks. They are not accepted as Indonesian province-specific coefficients or directly inserted into runtime HPP. Source: RECP Indonesia, *RECP Manual Rice Mill Sector*, sections 3.1, 5.0, 8.2 and 9.1; https://recpindonesia.org/sites/default/files/download/Guideline-Manual-Toolkit/Manual%20Book%20-%20RECP%20Manual%20Rice%20Mill%20Sector.pdf.
- Decision: keep bran, husk, broken-rice and brewers-rice mass outputs blocked from inventory and HPP credits until the underlying study provides a consistent input/output mass denominator and the model distinguishes milling system, grain moisture, variety, machine stage and quality grade. Do not treat the Tabanan fractions as mass shares of GKG without checking the full paper's denominator. Machine electricity, drying energy, labor, capacity utilization and tolling fees also remain uncalibrated for runtime.
- BPS SKGB 2018 remains the official 34-province historical source for GKP→GKG and GKG→rice conversion. It describes drying and milling operations but is not a current 2026 operating-cost schedule. Source: https://www.bps.go.id/id/publication/2018/12/21/029eabe94ce2660ca5ade63a/konversi-gabah-ke-beras--skgb--tahun-2018.html.
- Status: evidence audit completed; no unsupported by-product yields or processing cost coefficients added. Further official/field data collection is required before activating by-product inventory or automatic milling HPP. Marked as **butuh riset lanjutan**.


---

# Continuation checkpoint — retain 200m population; data-first work — 2026-12-10

## Owner decision
- The temporary 250,000,000 population proposal is cancelled.
- Retain the established 200,000,000 statistical-resident game scenario already documented in `docs/WORLD_SIMULATION_ENGINE.md` and `docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md`.
- Do not migrate runtime population weights, province allocations, or regional economic baselines to 250 million.
- This 200m scenario remains distinct from official BPS/Dukcapil demographic observations.
- Keep the performance principle: statistical residents/cohorts represent the background population; only visible or locally relevant pedestrians/NPCs are instantiated as individual world entities. Unexplored regions continue through aggregate economic state.

## Current branch and latest documentation change
- Branch: `feat/production-tier-taxonomy`.
- Latest population decision/documentation commit: `f9d273ca97d46a1785e4ad547f7ff7518cf812fe`.
- Updated `docs/DATA_MATURATION_AND_COMPETITOR_RESEARCH.md` to cancel 250m and reaffirm 200m.
- No empirical runtime data, gameplay systems, `main`, `peta.html`, or `js/map_engine.js` were changed by this decision update.

## Data-first findings to carry forward
- The 60-commodity owner inventory is listed, but the research register reports zero rows with a complete validated price + cost + yield + loss + fixed-cost model at its recorded checkpoint. This is a research-coverage status, not a claim that runtime has no commodity data.
- Existing BPS SEP livestock records include source arithmetic discrepancies and secondary-transcription/primary-PDF verification gates. Preserve original values and residuals; do not estimate missing components.
- Producer prices, wholesale prices, retail prices, input costs, physical yield, and HPP are separate measures. Never promote a producer-price observation into a retail quote or full profit model.
- Non-household food demand remains a required national-balance input; do not silently set it to zero.
- Government reserve percentages/opening treasury in the current national model are experimental scenario parameters, not official fiscal or food-policy observations.
- Toll coverage remains partial and source-scope conflicts remain quarantined. Unknown route/toll charges must not be treated as zero.
- `js/logistics_cost_engine.js` requires explicit route distance, payload, fuel, vehicle, driver, loading, fixed-cost, and evidence inputs; it calls the toll reference calculator when toll segments exist. Continue data coverage work before expanding runtime behavior.

## Next action order
1. Crosswalk the Library design to all existing GitHub data/runtime fields; preserve empirical source-backed data.
2. Complete commodity source extraction and denominator/unit reconciliation for all 60 catalog rows.
3. Resolve livestock primary-PDF verification and source arithmetic exceptions.
4. Extract and reconcile non-household food demand separately from household demand.
5. Complete government fiscal/reserve/import data dictionaries and distinguish sourced facts from experimental policy parameters.
6. Complete toll route/vehicle-class coverage using official operator/regulator tariff sources and effective dates.
7. Produce a readiness matrix and tests for conservation, accounting, and source provenance.
8. Only after data readiness, implement the remaining government/NPC/world behavior.

## Validation discipline
- Re-fetch branch HEAD before each write.
- Do not assume CI status from a previous commit. Verify the workflow run attached to the exact test commit.
- If no local test runner is available through the GitHub connector, state that limitation; do not claim tests passed.
- Do not create branches, merge, cherry-pick, reset, force-push, or edit `main` without explicit authorization.


## 2026-12-10 — New BPS non-household demand source found; extraction pending

- Identified BPS *Konsumsi Bahan Pokok Nonrumah Tangga 2025*, Catalogue 3201039 / Publication 06300.26006, released 2026-06-12. Official page: https://www.bps.go.id/id/publication/2026/06/12/162a342d33ebfe0f41a75487/konsumsi-bahan-pokok-nonrumah-tangga-2025.html
- Its abstract covers 18 staple-food forms and reports estimated non-household use/consumption during 2025. The landing page metadata is verified; exact numeric tables have not yet been extracted. Do not count this as numeric coverage or promote runtime values.
- Cross-check source identified: Bapanas/BPS *Neraca Bahan Makanan Indonesia 2023–2025*, https://data.badanpangan.go.id/nfs_storage/public/publication/documents/1780908657.pdf. NBM utilization separates feed, seed, food processing, waste, other uses and food available for consumption; 2025 values are very provisional.
- NBM 2023 per-capita denominator is 284,438,782 empirical residents. Keep separate from Agrotycoon game scenario population 200,000,000.
- Next: obtain BPS publication body/tables, extract exact page/row/unit/geography/coverage, map exact product forms, and cross-check NBM without double counting household consumption or feed/seed/industrial use.
- No runtime or empirical price/yield/cost values changed; no gameplay system activated.


## 2026-12-10 — Core design register created; accounting rebuild audit opened

- Added `docs/CORE_DESIGN_REGISTER_POST_DATA.md` as the new consolidated post-data design register. It records the product pillars, Library-vs-GitHub authority, coconut-stall reference economics, company/household separation, 200m aggregate population, competitor patterns (Sim Companies, Capitalism Lab, Cities: Skylines II, OpenTTD, X4, GTA V) and Indonesian references (Kota Niaga, Nusantara: Governor Simulator, Indonesia Life Simulator, Ayo Jadi Bos).
- The new register defines the deferred accounting architecture: accrual double-entry, immutable/idempotent journals, chart of accounts, inventory lots and costing, WIP, COGS, CAPEX/depreciation, trial balance, income statement, balance sheet, cash-flow statement, consolidation, tax, loans and disaster accounting. It is a specification/backlog, not a claim that these systems are already implemented.
- Audit finding: existing `js/akuntansi.js` is a presentation/report script that infers some legacy transactions from categories/descriptions and contains explicit notes that COGS, depreciation and other commodity costs are incomplete. It includes hard-coded/estimated asset values (including inherited land value) and does not yet provide a full company-grade ledger/reporting engine. Do not label its current margin as net profit.
- Existing `js/unit_economics.js` has useful validation/provenance and fixed/variable/CAPEX/logistics calculation foundations, but its quantity contract deliberately blocks unverified conversion from legacy market indices to physical units. Preserve this guard.
- Existing `tests/accounting_ledger.test.js`, `tests/accounting-inventory.test.js`, and `tests/unit_economics.test.js` provide regression coverage. No tests were run in this connector-only documentation step. No runtime code, empirical observations, `main`, `peta.html`, or `js/map_engine.js` were changed.
- Next implementation work: design a separate accounting domain core with balanced journal validation, chart of accounts, trial balance and statement reconciliation; then wire existing sales/purchase/production/inventory/asset/loan transactions into it incrementally with regression tests. Do not replace all of `js/akuntansi.js` in one unverified edit.
- Current documentation commit: `d04a251e189811f22a5e6dcfa29a340552474a93`.


## 2026-12-10 — Accounting domain core v0.1 added

- Added `js/accounting_core.js`: independent deterministic double-entry ledger core with a starter chart of accounts, integer-IDR debit/credit validation, balanced posting, immutable journal records, period-close guard, idempotency keys, reversal entries, account balances, trial balance, income statement, balance sheet and audit checks.
- Added `tests/accounting-core.test.js` covering balanced/unbalanced journals, accrual purchase/sale/COGS/expense postings, loan disbursement vs principal vs interest, idempotency, duplicate IDs, period closure, reversals and invalid account/amount inputs.
- Corrected posting order so a retry with the same idempotency key and journal ID returns the already-posted journal rather than failing the duplicate-ID check.
- Commit sequence: core `fb8c5e0b4a6788c8b2e6b77cacd360bce32b465e`; tests `f32697af7875f2a13413b134a2bcd96e4cd73d90`; idempotency correction `e99efd729dc6e15b7ac85aefb3d12f5140b059f6`.
- GitHub Actions targeted regression run 882 for commit `e99efd729dc6e15b7ac85aefb3d12f5140b059f6` was still `in_progress` at handoff update time. Do not report pass/fail until it completes.
- Important scope limit: this is an isolated domain core and is not yet wired into legacy gameplay transactions or `js/akuntansi.js`. It does not yet implement inventory lot costing/FIFO-average valuation, WIP allocation, fixed-asset depreciation schedule, cash-flow statement, tax engine, consolidation, loan amortization schedule, disaster loss posting, or 60-commodity runtime recipes. Do not call the accounting overhaul complete.
- Next: verify run 882; fix any failures; then build inventory/costing and subledger modules; migrate transactions one domain at a time; remove legacy estimated balance-sheet totals only after source balances and opening balances can be reconciled.


---
# Empirical market price-band calibration contract — 2026-12-10

- Added `js/market_price_calibration.js` and `tests/market-price-calibration.test.js`.
- The calibration function accepts only verified observations with an identical commodity ID, physical unit, market stage (producer/wholesale/consumer), geography and period. It computes the observed minimum and maximum; it does not combine producer and retail prices, unlike units, or unlike periods.
- Game bands may be explicitly adjusted from an empirical range, while retaining the original observed floor/ceiling and provenance contract. Missing or incomparable evidence is rejected, not imputed.
- This is a standalone evidence gate and is not yet wired into the 60-item runtime catalog. Existing `js/commodities.js` bounds are currently tagged `game_balance_band` and derive from sector multipliers around `basePrice`; they must not be described as fully empirical ranges.
- Current evidence in `js/real_economic_data.js` covers only subsets of the 60 catalog and includes distinct data types (e.g. annual producer, consumer, and regional references). The complete 60-commodity empirical low/high matrix remains unfinished. Existing verified research values are preserved.
- Next work: map each existing source observation to catalog IDs without changing source values; extract additional official price observations for uncovered commodities; then wire only validated ranges into the game catalog and add 60/60 coverage gates.
- Validation tests added for stage/unit/period/geography isolation, min/max, missing evidence rejection and explicit game-band adjustment. No local test execution is claimed; check CI on commit `0db5f2e621b0b4f7fdfc01bee7de10ae433a9a5b`.


## 2026-12-10 — Research evidence and game-price translation are separate layers

- Owner clarification is binding: empirical research is the evidence layer; game prices are a separate translated dataset. Do not copy research minima/maxima directly into game floors, ceilings, or live prices.
- Architecture contract:
  1. **Research evidence:** immutable source observations with source ID, publisher, URL, observation date/period, geography, product form, grade, physical unit, market stage, and quality status.
  2. **Normalization and comparison:** validate like-for-like units, quality, geography, period and stage; retain original values and any normalized values separately. Regional comparisons must use comparable observations.
  3. **Economic translation:** combine empirical reference signals with independently specified game design anchors and explicit regional, quality, logistics and market factors. The output is a game initial price model, not a copied quote.
  4. **Live game economy:** the market engine moves game prices through in-game supply, demand, inventory, production capacity, transactions, logistics, quality and policy. Research is not queried as a real-time quote on every tick.
- Added `js/economic_price_translation.js`: requires an independent `gameAnchorPrice`; accepts explicit regional/quality/logistics/market factors; emits game initial price and separate empirical provenance. Includes a regional-factor comparator that rejects mismatched commodity, unit, market stage or period and unverified observations.
- Added `tests/economic-price-translation.test.js`: verifies independent anchor translation, non-copying of empirical bounds, missing-anchor rejection and like-for-like regional comparison.
- Revised `js/market_price_calibration.js`: its output is now explicitly an empirical observed-range reference only. Removed the prior helper that could be misread as converting empirical extrema directly into game bounds.
- Revised `tests/market-price-calibration.test.js` to assert that empirical references remain separate from game price settings.
- Important remaining integration gate: the new translator is a tested domain module but is not yet wired into the runtime catalog/market-engine boot sequence. Do not claim 60/60 commodity translation coverage. Existing catalog bounds still use sector game-balance multipliers around `basePrice`; they remain simulation parameters, not empirical price bands.
- Data coverage must be reported per commodity as: verified empirical observations, derived normalization, independent game design parameters, regional calibration coverage, and unresolved gaps. Missing empirical coverage is **butuh riset lanjutan**, not a reason to fabricate a price.
- Validation: no local test execution is available from the GitHub file connector. Trigger and inspect GitHub Actions for the latest test commits before marking the tests passed.
- Commits: translation engine `30e2974e4debec02f73af2d7f6f66f45e8b4c9bf`; translation tests `a739b06fca96919e195e1d1085dbf1e7c49f2a74`; empirical isolation correction `8d281cfe18d43d203b2c6dc95699091b53f5dad6`; calibration regression update `77c1e758d5b2e6a3cac7c791240c999efb7f3147`.


## Validation follow-up — price translation tests and CI

- GitHub Actions run 886 for translation-test commit `a739b06fca96919e195e1d1085dbf1e7c49f2a74`: completed SUCCESS. Node regression suites, standalone tests, benchmark guards, browser smoke and E2E all completed successfully.
- GitHub Actions run 888 for calibration-test commit `77c1e758d5b2e6a3cac7c791240c999efb7f3147`: completed SUCCESS. Node regression suites, standalone tests, benchmark guards, browser smoke and E2E all completed successfully.
- These CI runs validate the commits named above and their code at those points. The later documentation-only commits do not alter runtime or tests.
- Runtime translation integration and 60-commodity evidence crosswalk remain open; passing CI does not imply those unfinished tasks are complete.


## 2026-12-10 — Crosswalk catalog integrity and physical-unit evidence

- Extended `js/commodity_evidence_crosswalk.js` to expose `marketUnitEvidence` separately from empirical price evidence. The separate unit record retains unit, product form, evidence status, source, period and evidence links when present; it does not promote a unit-only record into a price observation.
- The crosswalk also exposes `marketUnitStatus`, `quantityScaleStatus` and `agronomyEvidenceStatus` for each actual catalog row. Existing game bounds remain tagged `game_balance_band`; legacy quantity indices remain unconverted.
- Replaced the synthetic 60-row fixture in `tests/commodity-evidence-crosswalk.test.js` with a VM-loaded integration check of the actual `commodities.js`, `real_economic_data.js` and crosswalk scripts. It verifies all 60 catalog IDs, source-key existence, blocked translation status, unit-evidence separation and the owner-defined coconut anchor.
- Coverage interpretation at this crosswalk revision: 8 catalog rows have explicit empirical-reference entries, 9 have partial empirical references, and 43 are marked `butuh_riset_lanjutan`. These are evidence-register classifications, not 17 price-ready commodities: several references describe production, output or input costs rather than a comparable market-price series. Translation-ready remains 0/60.
- No game price, floor, ceiling, market transaction, recipe, or physical quantity conversion was changed. The translator remains unconnected to runtime market initialization.
- GitHub Actions run 893 for test commit `332f7e160261d3f16a946db67b4d8c13f45a959b`: Node regression suites and standalone Node tests completed successfully; Playwright/Chromium installation was still in progress at this handoff update. Browser smoke/E2E are not yet certified for this commit.


- Validation completion update: GitHub Actions run 893 for `332f7e160261d3f16a946db67b4d8c13f45a959b` completed **SUCCESS**. All Node regression and standalone suites passed; Playwright/Chromium installation, browser smoke and E2E also completed successfully. This validates the crosswalk implementation and tests at that code commit. The later handoff-only documentation commit does not change runtime code or tests.


## 2026-12-10 — Quantity-contract evidence surfaced in the 60-commodity crosswalk

- The crosswalk now reads the existing `AgroCommodityUnits` API from the already-loaded commodity catalog and exposes each commodity's `quantityContract` independently from price evidence.
- It also exposes the official agronomy production-unit record, when present. Production measurement (for example kg/ha) is explicitly not treated as a producer transaction unit or a physical inventory conversion.
- Current catalog audit: 60 quantity contracts; 58 have a documented producer transaction-unit reference and 2 remain without a verified market transaction unit. The missing references are not filled with guessed units.
- Three separate agronomy production-unit records are exposed for the catalog. These are evidence references, not authorization to convert the game's legacy quantity index.
- Physical inventory conversion remains enabled for 0/60 commodities. Every quantity contract retains a null conversion factor and a blocked conversion status pending a commodity-specific verified factor and fixture.
- The new regression assertions require 58/60 unit references, exactly 2 explicit gaps, 3 agronomy production-unit references and 0 physical inventory conversions. They also verify that all source keys remain valid and the game price bands remain game-balance bands.
- No live game price, game bounds, market orders, inventory quantity or recipe values were changed. Runtime market-price translation remains deliberately separate and gated.
- Validation status at initial handoff: workflow had not yet returned. **Superseded by the completion record below:** CI run 895 subsequently passed for test commit `35d92c3`.


- CI completion: GitHub Actions run **895** (run ID `48513480204`) completed **SUCCESS** for test commit `35d92c3e7c0728f0e83a4b52c9f19793f97b7e47`. Node regression, all standalone Node tests, Playwright/Chromium installation, browser smoke and E2E all completed successfully.
- Scope caveat: the 60/60 crosswalk refers to the current runtime `COMMODITIES` array only. It is **not** proof that the runtime catalog matches the owner's canonical 60-row inventory. `docs/COMMODITY_INVENTORY_CROSSWALK.md` still records generic collisions, product-form mismatches and missing owner rows (including Buncis, Jambu Biji, Porang, Tuna, Bandeng, village chicken, cloves, nutmeg and industrial/mineral nodes). Do not silently treat runtime-only items as replacements for owner rows or migrate IDs without a save-compatibility plan.
- The 58/60 transaction-unit coverage is also runtime-catalog coverage. It must not be reported as 58/60 owner-inventory coverage.
