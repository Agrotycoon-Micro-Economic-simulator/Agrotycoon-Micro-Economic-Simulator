# 2026-12-25 — Commodity price evidence expansion and market-reference translation

## Coverage
- Annual production evidence: 60/60 catalogue IDs, 63 records.
- Comparable price evidence: 57/60 catalogue IDs. The three remaining IDs are `serai`, `kapas`, and `madu`; each still requires a comparable product-form/market-stage price source.
- Registry: 64 source records / 0 recipes.

## New source-backed price translations
- BPS 2024 aquaculture producer prices: lele Rp29,309/kg, nila Rp35,576/kg, gurami Rp50,700/kg, patin Rp27,227/kg; monthly national series transcribed for lele, nila and gurami, annual average only for patin.
- BPS 2024 horticulture producer prices: sawi Rp857,528/100 kg; alpukat Rp1,548,425/100 kg; durian Rp333,870/10 buah; melon Rp936,665/100 kg; nanas Rp118,907/10 buah. Original units preserved.
- Kementan Kramat Jati wholesale market: monthly 2024–Jan 2025 prices for jahe, kunyit and vanili; Rp/kg and market geography retained.
- Ponorogo 2024 local producer prices: jahe, lengkuas, kunyit, tebu, tembakau Virginia/Jawa and additional local crop price observations. These remain local, not national.
- Ditjen PKH 2025 cooperative milk purchase prices: 16 cooperative observations plus reported annual average Rp7,783/litre and volume 4,761,912 litres. Raw milk purchase price, not retail milk.
- Ditjenbun tea domestic market price 2020–2025; dried green tea, wholesale/domestic market stage, 2022 spike preserved.
- SIMPOni sheep liveweight producer price: Rp50,000/kgBH on 19–23 Dec 2026; no data for 24–25 Dec.
- Oyster mushroom local farm price cases from BRMP/Trubus, 2023–2025; strawberry supported-farmer case from BAZNAS 2025 at Rp60,000/kg.

## Translation rules
- All new observations enter the existing `AgroMarketReferences` bridge as historical observations. They are excluded from default current `getStageQuote` unless the caller explicitly opts into historical observations.
- Producer, wholesale and local-farm stages remain separate. Geography and product forms are preserved.
- No conversion of Rp/10 buah to Rp/kg; no conversion of Rp/100 kg unless explicit. No liveweight-to-carcass conversion. Raw milk remains Rp/litre. Kramat Jati prices remain wholesale, not farmgate.
- Local observations are not generalized into national averages. Tea is dried green tea, not green-leaf farmgate. Sheep is liveweight kgBH, not meat/carcass.
- No endogenous game price, floor/ceiling, HPP, recipe, yield, FCR, inventory or runtime value is overwritten.

## Files
- `js/real_economic_data.js`
- `js/market_reference.js`
- `js/commodity_evidence_crosswalk.js`
- `data/production/recipe-registry.json`
- `tests/market_reference.test.js`
- `tests/commodity-evidence-crosswalk.test.js`
- Registry tests updated to 64 sources.

## Verification
- Code/test SHA: `e1f5fc34ba8ec97ae46c1e46df3de4aed2f72bba`.
- Exact-SHA GitHub Actions run: `51803376908`.
- Node test-runner, Library staging, government/fiscal regressions, livestock cost structure, all standalone Node suites, Playwright/Chromium installation passed. Browser smoke/E2E still in progress at report creation.
- TODO percentages unchanged.
## Final three price-reference rows — 60/60 coverage

- `kapas`: local farmer producer-price case in Gumesa, Lombok Barat, 2024: Rp15.000/kg for kapas berbiji. This is a local farmer case, not a national BPS average.
- `serai`: local retail price in Panton Labu, Aceh Timur, 17 Dec 2025: usual Rp10.000/kg and post-flood event price Rp15.000/kg. Both remain retail-stage event observations, not producer prices or national baseline.
- `madu`: Aceh Besar beekeeping center producer case, 10 Aug 2025: madu linot Rp300.000/litre and madu hutan Rp250.000/kg. Product forms and units remain separate.
- Crosswalk now exposes price evidence for all 60/60 catalog IDs. This is evidence coverage only: the final three are local cases/event prices, not national comparable series. No missing IDs remain in the price-evidence map, but some rows still require better regional coverage and product-grade definitions.
- Registry now 67 source records / 0 recipes.
- Final code/test SHA `5fdfb65a737744ef3f0efe8ed718d19a996812b1`; exact-SHA Actions run `51804095476` queued. Earlier run `51803910288` exposed missing quoteType propagation in market reference normalization; fixed by preserving quoteType in normalized observations.
## Addendum — BPS SEP 2024 unmapped chili cost previews

- Existing BPS SEP 2024 records for `cabai_hijau`, `cabai_merah_besar`, and `cabai_merah_keriting` were not attached to runtime IDs because the catalogue has no exact dedicated IDs. They remain in `unmappedUtpCropRecords`; no generic chili mapping or new runtime ID was created.
- Exposed a separate research preview for each using the existing 4 m² area scale: green chili Rp16,086.76 / 2.08 kg; big red chili Rp24,310.276 / 2.36 kg; curly red chili Rp21,883.848 / 1.92 kg.
- Published cost shares were added as 100-point index previews. Green chili sums to 100.00%; big red chili 100.01%; curly red chili 99.99%. Mismatches remain flagged; no normalization.
- All three previews `runtimeCostApplied:false`, `hppEligible:false`, `gamePriceTranslationAllowed:false`, and are explicitly unmapped from runtime catalogue.
- Code/test SHA `3b640e67c2db1243fcea3d21c0b1702386f0ac1b`; exact-SHA Actions run `51804685096` in progress at addendum creation.
## Addendum — broiler annual cost per reported denominator head

- Added `AgroUnitEconomics.previewPublishedCostPerDenominatorHead(profile)` and exposed it in Crosswalk for `ayam_pedaging` using BPS UTP denominator 5,000 final-stock heads for reference period 2023-06-01/2024-05-31.
- Later BPS *Livestock in Figures 2025*, Table 8.3.10: annual production cost Rp126,445.06 thousand / 5,000 = Rp25,289.012 per reported denominator head; feed Rp16,350.924/head; reported income Rp5,112.60/head. Arithmetic reconciles within Rp0.01 thousand.
- Original SEP 2024 Table 2.10 transcription remains separately preserved: cost Rp126,445.08 thousand / 5,000 = Rp25,289.016/head; published income differs from production minus cost by Rp3,076.75 thousand. No silent selection or overwrite.
- Both are annual UTP denominator-head previews, not per production cycle, per kg, or HPP. Runtime cost/game parameter eligibility remains false.
- Previous SHA `3b640e67c2db1243fcea3d21c0b1702386f0ac1b`, run `51804685096`, passed all configured CI steps including browser smoke/E2E. New code/test SHA `401f89e3223116c7f8171ef2ec49e640c249c071`; exact-SHA run `51804979467` queued at addendum creation.