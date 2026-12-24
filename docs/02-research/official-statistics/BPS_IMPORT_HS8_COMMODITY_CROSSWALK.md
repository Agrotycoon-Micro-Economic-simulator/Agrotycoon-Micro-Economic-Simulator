# BPS Import HS8 Crosswalk — Owner 60 Commodities

Status: **classification intake v0.1; research-only; not an approved tariff classification, price dataset, or runtime input.**  
Branch: `feat/production-tier-taxonomy`  
Checkpoint: 2026-12-24

## 1. Purpose and boundary

This crosswalk connects the owner-defined 60 commodity rows to Indonesia's import-statistics classification so that BPS import evidence can later be extracted without conflating different product forms, production stages, or units.

It is a research-index layer only:

- It does not create supplier identities, invoices, PIB transaction records, purchase costs, or landed-cost lots.
- It does not turn CIF unit values into domestic market prices or game prices.
- It does not change any commodity catalogue ID, quantity contract, engine formula, price band, or the immutable owner coconut/es-kelapa benchmark.
- An HS8 code is not assigned merely because its description contains a similar word. Product form, processing, live/processed status, species, grade, composition, and intended use may change classification.
- Multiple HS8 codes can legitimately map to one owner commodity when the owner row covers a multi-stage chain. Those stages must remain separate evidence records.

## 2. Source and classification rules

### 2.1 BPS import evidence

1. BPS, *Statistik Perdagangan Luar Negeri Indonesia Impor 2025*, catalogue 8202027, publication 06100.26023, released 2026-08-04. BPS reports total 2025 imports of USD 241,362.6 million. This is a national aggregate only; it is not a 60-commodity extraction.
   - https://www.bps.go.id/id/publication/2026/08/04/29900d4157c9ba7ad7fc72ea/statistik-perdagangan-luar-negeri-indonesia-impor-2025
2. BPS SIRUSA, *Statistik Perdagangan Luar Negeri*, metadata:
   - https://sirusa.web.bps.go.id/metadata/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
   - Declared dimensions include transaction year/month, HS code, country of origin, unit type, quantity per unit, total CIF USD for imports, net weight kg, and customs office.
   - BPS defines the unit value as aggregated CIF value converted using the monthly mid-rate divided by aggregated quantity, grouped by HS8, unit, origin and month. It is therefore a statistical unit value, not a supplier invoice price.
   - Source records originate from customs PIB declarations, but public aggregate tables do not expose the underlying supplier-level invoice/document lineage.
3. BPS National Export-Import Data portal:
   - https://www.bps.go.id/id/exim
   - Portal provides filters for import/export, aggregation, HS type/code, year, port, origin country and month. Current portal period is time-dependent; every extraction must record the actual selected year/month and retrieval timestamp.
4. BPS *Statistik Perdagangan Luar Negeri Indonesia Impor 2025* must be used for the 2025 annual series where its table granularity supports the selected code. The publication headline total is not a substitute for a commodity-level table.

### 2.2 HS/AHTN/BTKI classification

1. DJBC, BTKI 2022 reference:
   - https://www.beacukai.go.id/btki-dan-tarif
   - BTKI applies HS 2022 and AHTN 2022; the Indonesian/AHTN tariff line extends to 8 digits. The HS international structure is harmonized to 6 digits.
   - Official Chapter 11 tariff-line table (milling products, tuber flours and starches): https://repository.beacukai.go.id/download/2022/03/6e0e3730d4753db460e9553536ca2597-chapter-11-%28converted%29.pdf
   - PMK 26/PMK.010/2022 official classification/tariff annex (Chapter 10 cereal and rice lines): https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf
2. Legal base: PMK 26/PMK.010/2022 and its subsequent amendments. JDIH Kemenkeu records a fourth amendment, PMK 68/2026, dated 2026-10-09. The current tariff line and legal vintage must be rechecked before customs use:
   - https://jdih.kemenkeu.go.id/dok/26-pmk-010-2022/view
3. This research crosswalk uses chapter/heading candidates to guide retrieval. It does not determine a binding customs classification. Final HS8 confirmation requires the current BTKI/INSW tariff-line description and the actual item specification.

### 2.3 Evidence and extraction schema

For each BPS observation, retain at minimum:

`source_id, publisher, publication_id, table/page, source_url, retrieval_timestamp, reference_year, reference_month, hs_vintage, hs8, hs_description, commodity_owner_id, product_form, market_stage, origin_country, customs_office, unit_type, quantity, net_weight_kg, cif_usd, unit_value_basis, reconciliation_status, evidence_class`.

Keep `quantity`, `unit_type`, `net_weight_kg`, `cif_usd`, and derived unit value as separate fields. Never divide CIF by net kg and then overwrite the declared-unit price. A unit-value calculation is valid only when denominator, quantity and unit match and are non-zero. Preserve NULL where BPS does not publish a field or the mapping is unresolved.

## 3. Owner 60-row classification crosswalk

Status meanings:
- `HS8_CANDIDATE`: one or more 8-digit candidates are directly supported by a retrieved official classification/source description, but owner-product matching and BPS extraction still require validation.
- `CHAPTER_ONLY`: likely HS chapter(s) are identified; no HS8 line is approved.
- `MULTI_STAGE_UNRESOLVED`: the owner row spans live/raw/processed outputs; split nodes before assigning HS8.
- `SPECIFICATION_REQUIRED`: product form, cultivar/species, grade, moisture, composition or processing is too vague for safe HS8 mapping.

| # | Owner commodity | Likely HS chapter(s) | HS8 candidate(s) from verified description | Classification issue / next action | Status |
|---:|---|---|---|---|---|
| 1 | Kelapa Super | 08; 15 for derived coconut oil | 08011100 (desiccated coconut); 08011200 (in inner shell/endocarp); 08011910 (young coconut); 08011990 (other coconut) | BTKI 2022 explicitly separates desiccated coconut, coconut in inner shell, young coconut and other coconut. “Super” is an owner/commercial grade, not a tariff line. Select only after maturity, shell state and processing form are specified; keep kernel/copra/oil as separate stages. Owner es-kelapa benchmark remains untouched. | SPECIFICATION_REQUIRED |
| 2 | Kelapa Biasa | 08; 15 for derived coconut oil | 08011100 (desiccated coconut); 08011200 (in inner shell/endocarp); 08011910 (young coconut); 08011990 (other coconut) | Same BTKI product-form set as #1. “Biasa” is an owner/commercial grade, not a tariff distinction. Require maturity, shell state and processing form before selecting a line; do not merge raw nut, copra, kernel or oil. | SPECIFICATION_REQUIRED |
| 3 | Padi | 10; 11 for milled products | 10061010 (paddy suitable for sowing); 10061090 (other paddy in husk) | PMK 26/PMK.010/2022 Chapter 10 explicitly separates paddy suitable for sowing from other paddy under 1006.10. Owner farm-stage paddy can use 10061090 only when the imported product is paddy in husk and not seed. Husked/brown rice, milled rice, parboiled rice and broken rice remain separate 1006 tariff lines; rice flour is a Chapter 11 downstream product. | MULTI_STAGE_UNRESOLVED |
| 4 | Jagung | 10; 11/23 for processed/feed products | 10051000 (seed); 10059010 (popcorn); 10059091 (other, fit for human consumption); 10059099 (other) | PMK 26/PMK.010/2022 Chapter 10 distinguishes seed, popcorn, maize fit for human consumption and other maize. Sweet corn is excluded from heading 1005 and belongs to Chapter 7. Maize flour, groats/meal, worked grains and starch are separate Chapter 11 outputs (11020020; 11031300; 11041910/11042300; 11081200). Owner mapping remains conditional on grain form and intended use. | SPECIFICATION_REQUIRED |
| 5 | Cabai Rawit | 07; 09/20 for dried or prepared forms | 07096010 (fresh chillies, genus Capsicum) | BTKI Chapter 7 lists chillies of genus Capsicum under 0709.60.10. Candidate applies only to fresh/chilled chilli; confirm botanical identity of the owner’s rawit variety and keep dried/crushed products in their separate headings. | SPECIFICATION_REQUIRED |
| 6 | Bawang Merah | 07; 20 for prepared/pickled forms | 07031021; 07031029 | Bapanas NBM HS2022 guide distinguishes shallot bulbs for cultivation (07031021) and other shallots (07031029). Keep seed/planting material separate from marketable fresh bulbs. | HS8_CANDIDATE |
| 7 | Kentang | 07; 20 for prepared products | 07011000 (seed); 07019010 (chipping potatoes); 07019090 (other fresh/chilled potatoes); 07101000 (frozen) | BTKI Chapter 7 explicitly separates seed, chipping, other fresh/chilled and frozen potatoes. Owner farm-stage commodity must select the matching marketable product form; processed potato products remain separate. | SPECIFICATION_REQUIRED |
| 8 | Tomat | 07; 20 for prepared products | 07020000 | Bapanas NBM HS2022 guide identifies fresh or chilled tomatoes. Processed tomato/paste/powder codes must remain separate from fresh tomatoes. | HS8_CANDIDATE |
| 9 | Ketela Rambat | 07; 11/20 for flour/prepared forms | 07142010 (frozen sweet potatoes); 07142090 (other sweet potatoes) | BTKI Chapter 7 names sweet potatoes under 0714.20 and separates frozen from other forms. Keep starch/flour and prepared products in downstream headings; confirm whether owner row is specifically Ipomoea batatas. | SPECIFICATION_REQUIRED |
| 10 | Singkong | 07; 11/19/20 for starch/flour/prepared forms | 07141011; 07141019; 07141091; 07141099 (cassava, form-specific lines); 11062010 (cassava flour/meal/powder); 11081400 (cassava starch) | BTKI Chapter 7 identifies cassava under 0714.10 and separates physical forms. Chapter 11 explicitly identifies cassava flour/meal/powder at 1106.20.10 and cassava starch at 1108.14.00. These are downstream products, not interchangeable with raw tubers or chips. Select the line only when the actual processed product and stage match. | SPECIFICATION_REQUIRED |
| 11 | Pisang | 08; 20 for prepared forms | Partial family: 08031010; 08031020; 08039010; 08039020; 08039030; 08039090 | BTKI Chapter 8 distinguishes plantains (fresh/dried) and other bananas, including Lady's finger, Cavendish, chestnut banana and other. Owner row is generic; choose code only after product/cultivar and fresh/dried form are stated. Do not combine tariff lines by default. | SPECIFICATION_REQUIRED |
| 12 | Mangga | 08; 20 for prepared forms | 08045021 (fresh mango); 08045022 (dried mango) | BTKI Chapter 8 lists guavas, mangoes and mangosteens in the 0804.50 family; fresh and dried mango are separately identified. Owner node requires fresh/dried form; do not include guava or mangosteen. | SPECIFICATION_REQUIRED |
| 13 | Kedelai | 12; 23 for oilcake/feed; 11 for flour | 12011000 (seed); 12019000 (other soybeans) | BTKI Chapter 12 separates soybean seed from other soybeans. The selected BPS-derived HS6 120190 line maps to the 12019000 tariff family, but the displayed value remains value-only screening evidence without quantity/weight. Keep soybean meal/oilcake and flour as separate downstream nodes. | SPECIFICATION_REQUIRED |
| 14 | Pepaya | 08; 20 for prepared forms | 08072000 (fresh papayas) | BTKI Chapter 8 lists fresh melons and papayas under 0807.20. Keep dried, frozen and prepared papaya outside this fresh-fruit line. | HS8_CANDIDATE |
| 15 | Kacang Tanah | 12; 20 for prepared forms | 12023000 (seed); 12024100 (in shell); 12024200 (shelled) | BTKI Chapter 12 separates groundnut seed from other groundnuts, then distinguishes in-shell and shelled forms. Roasted/cooked or prepared peanuts require separate classification. | SPECIFICATION_REQUIRED |
| 16 | Kubis/Kol | 07; 20 for prepared forms | 07049010 (round/drumhead cabbage); 07049030 (other cabbage) | BTKI Chapter 7 distinguishes round/drumhead cabbage from other cabbage under 0704.90. Confirm cultivar/type; Chinese mustard is separately classified and must not be merged into the owner cabbage row. | SPECIFICATION_REQUIRED |
| 17 | Wortel | 07; 20 for prepared forms | 07061010 (fresh/chilled carrots) | BTKI Chapter 7 expressly identifies carrots under 0706.10.10. Candidate is limited to fresh/chilled carrots; dried, frozen and prepared products remain separate. | HS8_CANDIDATE |
| 18 | Buncis | 07 if fresh; 07/12 if dried legume | Partial: 07082010 (French beans); 07082020 (long beans); 07082090 (other fresh leguminous vegetables) | BTKI Chapter 7 lists fresh leguminous vegetables under 0708.20 and separates French beans, long beans and other. “Buncis” ordinarily refers to French bean, but the owner’s botanical species and market form must be confirmed; dried shelled beans belong to Chapter 7.13 and are not interchangeable. | SPECIFICATION_REQUIRED |
| 19 | Timun | 07; 20 for prepared forms | 07070000 (fresh/chilled cucumbers and gherkins) | BTKI Chapter 7 expressly identifies cucumbers and gherkins under 0707.00.00. Provisionally preserved cucumbers and prepared pickles must be classified separately. | HS8_CANDIDATE |
| 20 | Jambu Biji | 08; 20 for prepared forms | 08045010 (guavas) | BTKI Chapter 8 identifies guavas within the 0804.50 family, separately from mangoes/mangosteens. This candidate is for fresh/dried guava in the tariff description; owner market stage and physical form still need to be fixed. | HS8_CANDIDATE |
| 21 | Bawang Putih | 07; 20 for prepared forms | 07032010; 07032090; 07129010 | Bapanas NBM HS2022 guide identifies garlic bulbs for cultivation (07032010), other fresh/chilled garlic (07032090), and dried garlic (07129010). Keep planting, fresh and dried forms separate. | HS8_CANDIDATE |
| 22 | Porang | 06; 07; 11/13 for flour or extract stages (conditional) | 07149099 (ex: porang tubers, fresh/chilled); 07149091 (ex: porang tubers, frozen) | Permendag 8/2025 explicitly lists Amorphophallus muelleri tubers and their condition-specific tariff lines. The ex qualifier means only the described porang subset within a broader tariff line. Dried corm chips, flour and extracted glucomannan remain separate unresolved stages; generic 11062090 or 13023990 must not be promoted without product composition/process and a specific classification basis. | PARTIAL_STAGE_MAPPING |
| 23 | Jahe Merah | 09; 12/13 for other forms/extracts | 09101100 (neither crushed nor ground); 09101200 (crushed/ground) | BTKI Chapter 9 identifies ginger under 0910.11/0910.12 by physical form, but does not distinguish the owner cultivar label “jahe merah” in the tariff description. Confirm species/product identity and fresh/dried condition; extracts remain separate. | SPECIFICATION_REQUIRED |
| 24 | Pisang Cavendish | 08; 20 for prepared forms | 08039020 (Cavendish banana, Musa acuminata) | BTKI Chapter 8 explicitly names Cavendish banana under 0803.90.20. Keep this owner row distinct from generic banana row #11; fresh/dried product form must still match the tariff description. | HS8_CANDIDATE |
| 25 | Ayam Petelur | 01 live birds; 04 eggs; 02 meat | 01051190; 01059491; 01059499 (live fowls, weight/stage-specific); 04072100 (fresh hen eggs) | PMK 26/PMK.010/2022 distinguishes live Gallus domesticus chicks up to 185 g and other live fowls by weight, and fresh eggs of Gallus domesticus. Layer hens, table eggs and spent-hen meat are separate outputs; spent-hen meat follows poultry-meat headings only when that product is traded. | MULTI_STAGE_UNRESOLVED |
| 26 | Ayam Pedaging | 01 live birds; 02 meat; 04 eggs if relevant | 01051190; 01059491; 01059499 (live fowls); 02071100; 02071200; 02071300; 02071410; 02071420; 02071430; 02071491; 02071499 (chicken meat/offal) | BTKI separates live fowls by weight/breeding status and chicken meat by whole fresh/chilled, whole frozen, cuts fresh/chilled and frozen cuts/offal. Broiler livebird and meat are different market stages; tariff lines do not distinguish broiler from layer by production purpose. | MULTI_STAGE_UNRESOLVED |
| 27 | Sapi Potong | 01 live bovine; 02 beef | 01022100; 01022911; 01022919; 01022990 (live cattle); 02011000; 02012000; 02013000 (fresh/chilled beef); 02021000; 02022000; 02023000 (frozen beef) | PMK 26/PMK.010/2022 separates pure-bred breeding cattle from other live cattle and beef by carcass, bone-in cuts and boneless, fresh/chilled or frozen. The owner production chain must keep live feeder/fattening cattle separate from slaughtered meat. | MULTI_STAGE_UNRESOLVED |
| 28 | Sapi Perah | 01 live bovine; 04 milk/dairy | 01022100; 01022911; 01022919; 01022990 (live cattle); 04011010/90; 04012010/90; 04014010/20/90; 04015010/90 (milk/cream, un-concentrated, fat/form dependent) | Live cattle lines do not distinguish dairy purpose except the breeding class. Raw milk/cream lines depend on fat percentage and physical form; actual fat and liquid/frozen/other state are required. Concentrated, sweetened, fermented and other dairy products are separate. | MULTI_STAGE_UNRESOLVED |
| 29 | Kambing | 01 live goats; 02 goat meat | 01042010 (breeding goats); 01042090 (other live goats); 02045000 (goat meat) | BTKI Chapter 1 distinguishes breeding and other live goats; Chapter 2 identifies goat meat under 0204.50. Keep live animal and meat records separate; fresh/chilled/frozen condition should remain an explicit product attribute even where the tariff line is shared. | MULTI_STAGE_UNRESOLVED |
| 30 | Lele | 03; 16 for prepared fish | 03027210; 03027290 (fresh/chilled catfish family); 03032400 (frozen catfish) | BTKI identifies catfish under Pangasius, Silurus, Clarias and Ictalurus families. Fresh/chilled code 03027210 is Pangasius pangasius specifically; 03027290 is other catfish. Frozen catfish is 03032400. Confirm owner species (e.g. Clarias) and form; fillets/prepared fish remain separate. | SPECIFICATION_REQUIRED |
| 31 | Udang | 03; 16 for prepared products | 03061711/19; 03061721/22/29; 03061730; 03061790 (frozen shrimp by species/form); 03063611–19; 03063621–39 (live/fresh/chilled shrimp families) | BTKI distinguishes giant tiger prawn (Penaeus monodon), whiteleg/vannamei (Litopenaeus vannamei), giant river prawn (Macrobrachium rosenbergii) and other shrimp, with product-state and presentation splits. Owner row remains generic; species, live/fresh/frozen state, head/tail presentation and preparation must be confirmed before selecting a tariff line. | SPECIFICATION_REQUIRED |
| 32 | Nila | 03; 16 for prepared fish | 03027100 (fresh/chilled tilapia); 03032300 (frozen tilapia) | BTKI identifies tilapia (Oreochromis spp.) separately in fresh/chilled and frozen fish headings. Confirm species and whole-fish vs fillet/prepared form; do not combine fresh and frozen trade lines. | SPECIFICATION_REQUIRED |
| 33 | Telur Bebek | 04; 01/02 for live duck/meat nodes | 04072910 (fresh eggs of ducks) | PMK 26/PMK.010/2022 lists fresh duck eggs under 0407.29.10. Preserved, cooked, incubated/hatching or processed egg products require separate classification; confirm eggs-in-shell and fresh condition. | HS8_CANDIDATE |
| 34 | Ikan Tuna | 03; 16 for prepared tuna | 03023100; 03023200; 03023300; 03023400; 03023500; 03023600; 03023900 (fresh/chilled species families); 03034100; 03034200; 03034300; 03034400; 03034500; 03034600; 03034900 (frozen species families); 03048700 (frozen tuna/skipjack fillets) | BTKI separates tuna by species and physical form, including albacore, yellowfin, skipjack, bigeye and bluefin; frozen fillets have a separate line. Owner label “tuna” is too broad for a single code. Confirm species, whole/fillet form and fresh/chilled/frozen state; canned tuna is a downstream prepared product. | SPECIFICATION_REQUIRED |
| 35 | Ikan Bandeng | 03; 16 for prepared fish | 03038923 (frozen milkfish, Chanos chanos) | BTKI explicitly identifies frozen milkfish under 0303.89.23. The corresponding fresh/chilled line was not confirmed as a dedicated milkfish tariff line in this pass; do not infer it from the frozen code. Keep fresh/chilled, frozen, fillet and prepared products separate. | SPECIFICATION_REQUIRED |
| 36 | Ayam Kampung (Daging) | 01 live poultry; 02 poultry meat | 02071100; 02071200; 02071300; 02071410; 02071420; 02071430; 02071491; 02071499 (Gallus domesticus meat/offal) | BTKI chicken-meat tariff lines classify by whole/cut and fresh/chilled/frozen state, not village vs broiler breed. Owner node remains village-chicken meat; do not infer a separate tariff line or merge its production economics with broiler without evidence. Live birds, if modelled upstream, belong to Chapter 1. | MULTI_STAGE_UNRESOLVED |
| 37 | Kopi Robusta | 09 | 09011130 (Robusta, unroasted and not decaffeinated) | BTKI 2022 explicitly names Robusta at 0901.11.30. This candidate is limited to green/unroasted, non-decaffeinated coffee. Roasted, decaffeinated, ground and extract products are separate tariff stages; confirm product form before retrieval. | SPECIFICATION_REQUIRED |
| 38 | Kopi Arabika | 09 | 09011120 (Arabica, unroasted and not decaffeinated) | BTKI 2022 explicitly names Arabica at 0901.11.20. This candidate is limited to green/unroasted, non-decaffeinated coffee. Roasted, decaffeinated, ground and extract products are separate tariff stages; confirm product form before retrieval. | SPECIFICATION_REQUIRED |
| 39 | Kakao | 18; 18/19 for downstream preparations | 18010010; 18010090 | BTKI Chapter 18 identifies fermented cocoa beans (1801.00.10) and other cocoa beans (1801.00.90). Wet beans, fermented/dried beans, cocoa paste and powder require separate nodes. | HS8_CANDIDATE |
| 40 | Sawit (TBS) | 12 for oil-palm seed/fruit headings; 15 for extracted oils | 12079950 (fresh fruit bunches of oil palm) | BTKI Chapter 12 explicitly lists fresh oil-palm fruit bunches under 1207.99.50. This is the closest exact tariff description for owner TBS; keep palm kernel, CPO and other processed oil products in separate nodes. | HS8_CANDIDATE |
| 41 | Cengkeh | 09; 33 for essential oil | 09071000 (whole); 09072000 (crushed/ground) | BTKI Chapter 9 separates cloves by whole vs crushed/ground form. Clove essential oil remains a separate downstream product. | SPECIFICATION_REQUIRED |
| 42 | Pala (Biji) | 09; 33 for essential oil | 09081100 (nutmeg, neither crushed nor ground); 09081200 (crushed/ground) | BTKI Chapter 9 separates nutmeg by whole vs crushed/ground form. Mace is separately classified under the same heading family and must not be included in the owner’s nutmeg-seed series. | SPECIFICATION_REQUIRED |
| 43 | Vanili Kering | 09; 33 for extracts | 09051000 (neither crushed nor ground); 09052000 (crushed/ground) | BTKI Chapter 9 separates vanilla by whole vs crushed/ground form. The owner label says dried vanilla; confirm cured/dried whole pods before selecting 09051000. Vanilla extracts remain separate. | SPECIFICATION_REQUIRED |
| 44 | Tebu | 12; 17 for sugar; 23 for bagasse/feed | 12129310 (sugar cane suitable for planting); 12129390 (other sugar cane) | BTKI Chapter 12 explicitly classifies sugar cane in 1212.93 and distinguishes planting-suitable from other cane. Owner farm-stage cane should map to the non-planting line only when its declared product matches; sugar and bagasse remain downstream co-products. | SPECIFICATION_REQUIRED |
| 45 | Teh Pucuk Basah | 09 only for processed tea stages; fresh leaf unresolved | — | ISO 20715:2023 distinguishes fresh tea leaf (plucked tender leaves/buds/shoots) from tea products made by characteristic processing. BPS SIRUSA 2025 separately records tea production as pucuk teh basah or teh kering. BTKI 0902 describes tea products; do not map fresh leaf to 0902.10/0902.20 leaves without a customs basis. | FRESH_LEAF_CLASSIFICATION_UNRESOLVED |
| 46 | Lada Putih | 09 | 09041110 (whole white pepper); 09041210 (crushed/ground white pepper) | BTKI Chapter 9 explicitly distinguishes white pepper from black pepper and separates whole from crushed/ground forms. Confirm owner commodity is Piper white pepper, not other pepper species. | SPECIFICATION_REQUIRED |
| 47 | Lada Hitam | 09 | 09041120 (whole black pepper); 09041220 (crushed/ground black pepper) | BTKI Chapter 9 explicitly distinguishes black pepper from white pepper and separates whole from crushed/ground forms. Confirm owner commodity is Piper black pepper; extracts remain separate. | SPECIFICATION_REQUIRED |
| 48 | Karet (Lateks) | 40 | 40011011; 40011019; 40011021; 40011029 (natural rubber latex, by ammonia concentration and centrifuged-concentrate status) | BTKI 2022 explicitly classifies natural rubber latex under 4001.10 and separates ammonia content above/below 0.5% by volume and centrifuged concentrate vs other latex. Require both attributes; do not substitute smoked sheets (4001.21), TSNR (4001.22), cup lump or crumb rubber. | SPECIFICATION_REQUIRED |
| 49 | Cokelat Olahan | 18 | 18061000; 18062010; 18062090; 18063100; 18063200; 18069010; 18069030; 18069040; 18069090 | BTKI Chapter 18 separates sweetened cocoa powder and chocolate/other cocoa food preparations by form, filling, pack size and composition. Owner product needs recipe/composition and package-size specification before selecting a single code. | HS8_CANDIDATE |
| 50 | Gula Aren (Cair) | 17 | 17029059 (other palm sugar); 17029091 (sugar syrups) | BTKI 2022 lists palm sugar at 1702.90.51 for coconut sap sugar and 1702.90.59 for other palm sugar; sugar syrups appear at 1702.90.91. For owner gula aren, do not use the coconut-sap line by analogy. Confirm sap botanical source, concentration/composition and whether the traded form is classified as palm sugar or sugar syrup before selecting one code. | SPECIFICATION_REQUIRED |
| 51 | Bijih Besi | 26; 72 for downstream iron/steel | 26011110; 26011190; 26011210; 26011290 | BTKI Chapter 26: non-agglomerated ore is split into hematite (26011110) and other (26011190); agglomerated ore is split the same way (26011210/26011290). The selected BPS-derived HS6 line 260111 covers only non-agglomerated ore. Require agglomeration and mineral-grade evidence; do not mix direct-reduced iron, pig iron or steel. | SPECIFICATION_REQUIRED |
| 52 | Batu Bara | 27 | 27011100; 27011210; 27011290; 27011900; 27012000 | BTKI Chapter 27 separates anthracite (27011100), bituminous coal (coking 27011210; other 27011290), other coal (27011900) and coal briquettes (27012000). The selected HS6 screening line 270112 is only bituminous coal, not all coal. Require rank, coking status and agglomeration; keep coke/lignite separate. | SPECIFICATION_REQUIRED |
| 53 | Emas | 26 for ores/concentrates; 71 for bullion/refined gold | 26169000 (precious-metal ore, residual heading); 71081210; 71081290 | BTKI Chapter 26 places non-silver precious-metal ores in 26169000, a residual class that is not gold-exclusive. Chapter 71 separates unwrought gold into lumps/ingots/cast bars (71081210) and other unwrought forms (71081290). The selected HS6 710812 line is bullion-stage only. Split ore, doré and refined bullion; owner product specification remains mandatory. | MULTI_STAGE_UNRESOLVED |
| 54 | Nikel | 26 for ores/concentrates; 75 for nickel metal/intermediates | 26040000 (ore); 75011000; 75012000; 75021000; 75022000 | BTKI Chapter 26 identifies nickel ores/concentrates at 26040000. Chapter 75 separately identifies nickel mattes (75011000), nickel oxide sinters/other intermediates (75012000), unwrought non-alloy nickel (75021000) and nickel alloys (75022000). These are distinct physical stages and must not be combined as one supply series. | MULTI_STAGE_UNRESOLVED |
| 55 | Bauksit | 26; 28 for alumina/chemical intermediates; 76 for aluminium | 26060000 (aluminium ores/concentrates) | BTKI Chapter 26 identifies aluminium ores/concentrates at 26060000; this tariff description is broader than bauxite alone. Owner node is bauxite ore, so mineralogical identity, grade, moisture and alumina/silica ratio must be checked. Keep alumina and aluminium metal in separate downstream nodes. | SPECIFICATION_REQUIRED |
| 56 | Gas Alam Cair (LNG) | 27 | 27111100 (natural gas, liquefied subheading) | BTKI Chapter 27 places natural gas in the 2711.11 line under petroleum gases and other gaseous hydrocarbons. Confirm the physical state and declaration description are liquefied natural gas; do not mix with pipeline natural gas or LPG. | SPECIFICATION_REQUIRED |
| 57 | Minyak Mentah | 27 | 27090010 (crude petroleum oils); 27090020 (condensates) | BTKI Chapter 27 separates crude petroleum oils (27090010) from condensates (27090020). Owner row must exclude condensate, refined petroleum products and bituminous materials unless separately modelled; record API gravity and sulfur as product specifications. | SPECIFICATION_REQUIRED |
| 58 | Plastik (Bahan Baku) | 39 | Partial: 39021030; 39021040; 39021090 (polypropylene only) | BTKI Chapter 39 splits polypropylene in primary forms into dispersion (39021030), granules/pellets/beads/flakes/chips (39021040) and other forms (39021090). The selected HS6 390210 import line is therefore a family, not a single BTKI 8-digit tariff line. This does not classify PE, PVC, PET, PS or other polymers; split each polymer chemistry and primary form before owner mapping. | SPECIFICATION_REQUIRED |
| 59 | Semen | 25 | 25231010; 25231090; 25232100; 25232910; 25232990; 25233000; 25239000 | BTKI Chapter 25 distinguishes clinker, white/other Portland cement, aluminous cement and other hydraulic cement. Product specification is needed to choose the matching line. | HS8_CANDIDATE |
| 60 | Tembaga | 26 for ores/concentrates; 74 for copper metal | 26030000 (ore/concentrates); 74010010; 74010020; 74020010; 74020090; 74031100; 74031200; 74031300; 74031900 | BTKI Chapter 26 identifies copper ores/concentrates at 26030000. Chapter 74 separately identifies copper mattes/cement copper, blister/unrefined copper/anodes and refined unwrought copper/cathodes. Keep ore, matte, anode and cathode as separate physical stages. | MULTI_STAGE_UNRESOLVED |

## 4. Coverage snapshot — current verified crosswalk

- Owner rows indexed: **60/60**.
- Rows with a directly retrieved BTKI 8-digit candidate or partial product-stage set: **59/60** (#1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12, #13, #14, #15, #16, #17, #18, #19, #20, #21, #22, #23, #24, #25, #26, #27, #28, #29, #30, #31, #32, #33, #34, #35, #36, #37, #38, #39, #40, #41, #42, #43, #44, #46, #47, #48, #49, #50, #51, #52, #53, #54, #55, #56, #57, #58, #59, #60). This is classification coverage only, not owner approval or BPS extraction coverage.
- Rows without a directly retrieved HS8 candidate/partial tariff-line set: **1/60** (#45 Teh Pucuk Basah). Fresh plucked leaves remain distinct from manufactured green/black tea; no HS8 code is assigned.
- BPS 2025 commodity-level import observations extracted: **0/60**.
- HS8 code-to-owner match approved for customs use: **0/60**.
- Game price, game bounds, runtime stock, fiscal value or supplier acquisition cost promoted from this crosswalk: **0**.

The 59 candidate/partial rows are not validated one-code-per-commodity matches. Several contain conditional product-form, species, composition or multi-stage alternatives; #22 covers only the explicitly described fresh/chilled and frozen porang tuber subsets, not dried chips or glucomannan; #53 has a residual precious-metal ore code, #54 and #60 span upstream ore and downstream metal, #58 covers polypropylene only, and coconut/coffee/latex/palm-sugar candidates require the exact form stated in the row. Owner specifications and product-stage splits remain required.

The table is intentionally incomplete at HS8 rather than filled with unsupported guesses. This is the correct state under the no-imputation rule.

## 5. Extraction protocol for BPS 2025

For each candidate HS8 code, retrieve import observations for reference year 2025 and retain:

1. All months January–December where available; do not combine monthly records before checking code/unit/origin consistency.
2. Origin country and customs office as separate dimensions.
3. Declared quantity and declared unit, plus net weight kg.
4. CIF USD as the published import value; do not label it FOB or domestic purchase price.
5. Unit value only when the published denominator matches; independently recompute as a QA field, never overwrite the source field.
6. Missing months, zero denominators, confidential/suppressed values, code-vintage breaks and revision flags.
7. HS8 description and source vintage from the current BTKI/INSW reference.

Aggregation must be performed only after product form, HS vintage, unit, origin and period are reconciled. If multiple HS8 codes represent one owner commodity, report each code separately first and aggregate only under an explicit, documented inclusion rule. Do not count both raw input and processed output as the same physical supply.

## 6. Reconciliation and promotion gates

A row can move from candidate to validated only after:
- current BTKI/INSW tariff description has been checked;
- owner commodity product form and stage are explicit;
- code/unit/description are consistent with the BPS 2025 table;
- HS vintage and any tariff-line amendments are documented;
- multi-stage outputs are separated into process nodes;
- monthly totals reconcile with BPS annual/table totals where both exist;
- the BPS aggregate evidence is stored separately from supplier-level source documents.

BPS aggregate trade observations may inform import dependence, external supply exposure, origin concentration, trade seasonality and research-level import unit-value ranges. They do **not** establish the landed acquisition cost of an individual company. Customs valuation, freight, insurance, import duties/taxes and transaction-specific supporting documents remain separate evidence requirements.

No game price or game import-cost parameter is approved by this file. Any later research-to-game translation must follow the existing economic data translation protocol and owner approval gates.

## 7. Official references

- BPS, *Statistik Perdagangan Luar Negeri Indonesia Impor 2025*: https://www.bps.go.id/id/publication/2026/08/04/29900d4157c9ba7ad7fc72ea/statistik-perdagangan-luar-negeri-indonesia-impor-2025
- BPS SIRUSA metadata, *Statistik Perdagangan Luar Negeri*: https://sirusa.web.bps.go.id/metadata/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- BPS National Export-Import Data: https://www.bps.go.id/id/exim
- DJBC, BTKI 2022 overview and tariff-line chapters: https://www.beacukai.go.id/btki-dan-tarif
- DJBC repository, official BTKI 2022 Chapter 7 table (vegetables, roots and tubers): https://repository.beacukai.go.id/download/2022/03/2a3a7583178b15d5830bf605d4955a43-chapter-7-%28converted%29.pdf
- JDIH Kemenkeu, PMK 26/PMK.010/2022 and amendment history: https://jdih.kemenkeu.go.id/dok/26-pmk-010-2022/view
- Bapanas, *Panduan NBM Nasional 2023*, HS2022 mapping for tomato, shallot and garlic: https://data.badanpangan.go.id/nfs_storage/public/publication/documents/1726675143.pdf

## 8. Next actions

1. Obtain the full current BTKI/INSW HS8 descriptions for chapters 1–4, 7–12, 15, 17–18, 25–27, 39–40, 71–72, 74–76 and validate all candidate lines.
2. Split owner rows that span multiple physical product stages into explicit research nodes without changing owner catalogue IDs.
3. Query BPS import 2025 for each validated HS8 code; capture the actual table/query export, unit and origin dimensions.
4. Reconcile BPS annual book totals against monthly portal extracts before publishing any commodity totals.
5. Keep unresolved mappings as NULL / `butuh_riset_lanjutan`; do not use chapter-level totals as if they were commodity-specific.
6. Only after aggregate import evidence is stable, connect it to AT-033's external-trade research model; no supplier cost or fiscal posting until transaction documents exist.


## 9. 2025 import-value screening layer — Kemendag Satu Data (BPS-derived)

A second, separate screening layer was added after the first-pass HS8 crosswalk. The source is the Ministry of Trade's *Perkembangan Impor Non Migas (Komoditi)* page, whose source note states: Badan Pusat Statistik, processed by Pusdatin Kemendag. Values are displayed in **USD million**. The HS2 table marks 2025 as revised (`2025^r`); the page also displays selected HS6 lines. Source page:

- https://satudata.kemendag.go.id/data-informasi/perdagangan-luar-negeri/impor-non-migas-komoditi
- Table scope: HS2 annual non-oil-and-gas import value for 2021–2025; selected HS6 commodity lines for 2021–2025. The HS6 table is a selected/ranked display, not a complete HS6 census.
- Machine-readable transcription: `KEMENDAG_BPS_DERIVED_IMPORT_SCREENING_2025.csv`.

### 9.1 Chapter-level screening values

The page reports 2025 non-oil-and-gas imports of **USD 208,627.4 million**. Selected chapter totals relevant to the 60-owner commodity domain are below. Values are USD million; share is the page's share of total non-oil-and-gas imports.

| HS2 | Description as displayed | 2025 value (USD mn) | Share (%) | Coverage limitation |
|---:|---|---:|---:|---|
| 01 | Live animals | 665.2 | 0.32 | All species |
| 02 | Edible meat/offal | 1,073.4 | 0.51 | All species and forms |
| 03 | Fish/crustaceans/molluscs | 480.3 | 0.23 | All aquatic species/forms |
| 04 | Dairy products | 1,629.4 | 0.78 | Dairy and eggs combined |
| 07 | Vegetables and roots | 970.0 | 0.46 | Multiple vegetables |
| 08 | Edible fruits/nuts | 2,029.1 | 0.97 | Multiple fruits |
| 09 | Coffee, tea, mate and spices | 391.1 | 0.19 | Several owner commodities combined |
| 10 | Cereals | 3,748.9 | 1.80 | Wheat is not paddy/rice |
| 11 | Milling products | 258.9 | 0.12 | Multiple grain/root products |
| 12 | Oilseeds/oil fruits | 1,612.2 | 0.77 | Multiple oilseeds |
| 15 | Animal/vegetable/microbial fats and oils | 305.4 | 0.15 | Processed oils, not raw TBS |
| 17 | Sugars and confectionery | 2,365.7 | 1.13 | Not equivalent to sugarcane stalk |
| 18 | Cocoa and cocoa preparations | 2,153.7 | 1.03 | Beans and processed cocoa combined |
| 20 | Prepared vegetables/fruits/nuts | 330.9 | 0.16 | Processed products |
| 23 | Food-industry residues | 3,427.0 | 1.64 | Includes several feed/by-product streams |
| 25 | Source label: Salt | 2,679.2 | 1.28 | HS25 is broader than salt; includes mineral/stone/cement headings |
| 26 | Ores, slag and ash | 2,982.3 | 1.43 | Multiple ore types |
| 27 | Mineral fuels/oils/distillation products | 4,034.6 | 1.93 | Coal, petroleum products and other fuels mixed |
| 39 | Plastics and articles | 10,426.5 | 5.00 | Resin and finished articles mixed |
| 40 | Rubber and articles | 2,713.3 | 1.30 | Multiple rubber forms |
| 71 | Precious stones/metals and articles | 5,161.2 | 2.47 | Gold is only a subset |
| 72 | Iron and steel | 9,527.3 | 4.57 | Not iron ore |
| 74 | Copper and articles | 1,896.3 | 0.91 | Multiple copper forms |
| 75 | Nickel and articles | 104.5 | 0.05 | Nickel products; ore is HS26 |
| 76 | Aluminium and articles | 2,531.4 | 1.21 | Not bauxite ore |

The complete screening extract also retains HS2 chapters 05, 13 and 16, and selected HS6 observations in the CSV. No HS2 aggregate is treated as a commodity-specific owner value. The table is useful for screening which trade families deserve deeper HS6/HS8 extraction, not for estimating an individual commodity's import volume or price.

### 9.2 Selected HS6 observations and owner mapping

| HS6 | Product line | 2025 value (USD mn) | Owner relation |
|---:|---|---:|---|
| 710812 | Unwrought non-monetary gold | 4,875.6 | Emas; refined-metal node only, not ore |
| 270112 | Bituminous coal, non-agglomerated | 2,627.1 | Batu Bara; one coal type |
| 260111 | Iron ore/concentrate, non-agglomerated | 1,278.7 | Bijih Besi; upstream ore node |
| 260400 | Nickel ores and concentrates | 746.6 | Nikel; upstream ore node |
| 120190 | Soybeans other than seed | 1,187.1 | Kedelai; non-seed beans |
| 230400 | Soybean oilcake/residues | 2,236.9 | Related downstream co-product/feed input, not raw soybeans |
| 170114 | Raw cane sugar, solid | 1,843.7 | Related processed output of Tebu, not sugarcane stalk |
| 180100 | Cocoa beans, whole/broken, raw/roasted | 1,729.0 | Kakao; bean stage |
| 740311 | Refined copper cathodes | 1,044.5 | Tembaga; refined-metal downstream node |
| 390210 | Polypropylene in primary forms | 913.6 | Plastik; PP resin only |
| 020230 | Frozen boneless bovine meat | 761.7 | Sapi Potong; meat output, not live cattle |
| 100199 | Non-durum wheat/meslin, not seed | 3,281.9 | Negative control: not Padi/rice |

The HS6 source table also displays a `Peran (%)` field, but the denominator cannot be reconciled to the page's stated 2025 non-migas total from the published page metadata. Therefore, HS6 share values are deliberately omitted from the CSV and this crosswalk. The HS6 table is a selected ranked list; absence of a commodity from this list does not mean zero imports. HS6 values are not HS8 data, and the source does not publish quantity/weight alongside these displayed value lines. Do not derive a unit price from them.

### 9.3 Reconciliation boundaries

- This is **Kemendag's BPS-derived secondary presentation**, not a direct BPS HS8 extract. The source attribution is explicitly recorded in the source note.
- The HS2 2025 total is **non-migas only** and must not be compared as if it were the same scope as the BPS annual all-import total (which includes migas). Reconcile publication vintage, revision, commodity scope and period before any totals comparison.
- The page marks the HS2 2025 series as revised. Preserve this vintage and retrieval date; do not silently overwrite earlier BPS totals.
- HS2 chapter totals overlap multiple owner rows and product stages. HS6 selected lines are more specific but still not exhaustive and do not provide physical quantity/weight on this page.
- The CSV is a screening dataset only. It does not authorize a supplier-cost estimate, CIF unit value, domestic price, game price, import cap, reserve valuation, or fiscal posting.

## 10. Next extraction gate

1. Use the selected HS6 lines to prioritize current BTKI/INSW HS8 validation for iron ore, nickel ore, coal, soybeans, cocoa beans, copper cathodes, PP resin, frozen beef and unwrought gold.
2. Extract complete BPS HS8 observations by 2025 month/origin/unit/quantity/net kg/CIF; the selected HS6 page is only a screening reference.
3. Reconcile the HS8 annual aggregation against the BPS annual publication and the Kemendag HS2/HS6 values, allowing for scope and revision differences.
4. Keep raw commodity, intermediate product, co-product and processed output in separate physical-flow nodes. Never sum them as if they were identical supply.
5. AT-033 remains unchanged until commodity-level observations and external-trade model evidence have been extracted and validated.


## 11. BPS 2025 activity metadata and extraction-access gate

The 2025 BPS activity record is now the controlling metadata reference for the import extraction design:

- BPS SIRUSA activity: **Kompilasi Produk Administrasi Ekspor dan Impor 2025**, activity ID **77198**, Directorate of Price Statistics:
  https://sirusa.web.bps.go.id/sirusa/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- BPS identifies the activity as an administrative-data compilation sourced from customs export/import declarations (PEB/PIB), with national coverage and quarterly dissemination/collection design.
- The 12 declared variables include transaction year/month, HS code, import origin, unit type, quantity per declared unit, CIF USD, net weight kg, unit value in rupiah, and customs office (KPPBC). HS code is described as 8 digits under BTKI 2022.
- The BPS metadata defines import unit value as monthly CIF converted using the monthly mid-rate and divided by aggregate quantity, grouped by HS8, declared unit, origin and month. Preserve the original CIF USD, FX basis, declared quantity/unit, net kg and derived rupiah unit value separately.
- The activity metadata marks a public digital output as available and microdata as unavailable. However, the separate metadata page for the CIF variable marks that variable as not publicly accessible. Therefore, do **not** assume all 12 raw variables or transaction-level aggregates can be downloaded publicly. Access must be verified field by field and at the actual output level.

### 11.1 Public portal route

BPS National Export-Import Data portal:
- https://www.bps.go.id/en/exim
- The visible query form provides Import/Export selection, aggregation, HS type, year, HS code, port, country/territory and month, plus a table-generation and download action.
- For this project, the intended query is Import → full HS code/HS8 → year 2025 → validated candidate HS8 codes; retain all months and origin countries. Add port only as a separate dimension, not as a substitute for origin.
- The portal currently publishes national HS2 monthly summary as a default view. That default view is not the requested HS8 result. A downloadable HS8 table must be generated from explicit filters and inspected before claiming extraction.

### 11.2 API route and credential boundary

- BPS WebAPI documentation: https://webapi.bps.go.id/documentation/
- The official WebAPI documentation requires an API key for programmatic requests. Do not place a key in source files, commits, issue comments, or chat messages.
- A legacy third-party API reference describes a `dataexim` endpoint with import/export, monthly/annual period, HS type, year, HS code, country and port fields. It is useful as a discovery clue only; its current endpoint contract, 2025 availability, returned dimensions and compatibility with activity 77198 have **not** been independently verified against the current official OpenAPI specification.
- No API client or extraction script is approved until the current official endpoint schema and access level are verified. If API access is used, the key must be supplied through a protected secret (e.g. `BPS_API_KEY`) and never committed.

### 11.3 Extraction acceptance checklist

An extraction is accepted only if its downloaded/API payload contains and validates:
1. HS8 code and source description with BTKI 2022 vintage;
2. transaction year and month;
3. import origin country;
4. declared unit and quantity per unit;
5. CIF USD;
6. net weight kg;
7. unit-value currency and FX method, if supplied;
8. customs office when supplied;
9. source retrieval timestamp, query filters, table/file identity and completeness status.

If the public export omits declared quantity/unit or CIF, retain only the fields actually supplied and mark the missing variables NULL. Do not substitute HS2 totals, HS6 selected values, net weight alone, or a third-party API schema for missing BPS 2025 variables. No unit price is calculated unless the exact denominator/unit and source FX basis are present.

### 11.4 Current extraction status

- BPS 2025 activity metadata verified: **yes**.
- 2025 public portal query for all approved HS8 codes executed: **no**.
- Direct BPS 2025 HS8 observations stored: **0**.
- Public access to the full raw CIF/quantity/unit variable set verified: **no**.
- BPS API key or protected credential supplied: **no**.
- AT-033 progress remains **20%**. The access and endpoint gate is a blocker, not a reason to fabricate values or promote secondary HS2/HS6 screening data.


### 11.5 Distinguish the 2025 IHPI compilation from the monthly import-statistics product

A second metadata check shows that activity 77198 must not be treated as proof that the full raw 2025 import table is publicly downloadable:

- Activity **77198** is administered by BPS Directorate of Price Statistics and is designed to produce the International Trade Price Index (IHPI), not simply the monthly import-statistics dissemination product. Its metadata describes an internal/webconsole source and quarterly dissemination design, national presentation, 12 variables, public digital output marked available, and microdata marked unavailable.
- The metadata lists HS8/BTKI 2022, year/month, import origin, declared unit, quantity, CIF USD, net kg, unit value in rupiah and KPPBC. However, the linked variable records for the HS code (#279282), origin (#294198), declared unit (#294201), quantity (#294202), net weight (#294204), CIF (#294205) and unit value (#294207) are individually marked **Akses Terbatas**. Their presence in the schema is not evidence that their observation values are open data.
- The activity page also states the source is customs PEB/PIB administration and the acquisition system is internal/webconsole. Therefore, the public-digital flag must not be interpreted as public access to the underlying HS8-origin-month-unit-CIF dataset.

A separate BPS SIRUSA record provides useful context but is not a substitute for 2025 access verification:

- Activity **51257**, *Kompilasi Produk Administrasi Data Statistik Impor 2023*, belongs to Directorate of Distribution Statistics. It describes monthly import compilation from PIB/related customs declarations, HS 2022 eight-digit classification, CIF, net weight, origin, port, currency and transport dimensions; its result is marked digital softcopy available and microdata unavailable.
- This 2023 metadata establishes that BPS's monthly import-statistics process has an HS8 data model. It does **not** establish that the same public fields, granularity, or download route are available for reference year 2025.

BPS public dissemination evidence for 2025:

- The BPS National Export-Import Data portal exposes Import/Export, aggregation, HS type, year, HS code, port, country/territory and month filters, with a table-generation and download action. The portal's default displayed monthly summary is HS2; it is not an HS8 extraction.
- BPS's 2025 public-information register lists monthly import bulletins as permanent softcopy records for at least April, May, June, July, August and September 2025. This confirms that public monthly bulletin products exist, but the register alone does not prove that they contain a complete HS8-by-origin dataset or the 12 IHPI variables.
- The 2025 annual import publication released 4 August 2026 reports national totals and country-level context. Its public abstract is not a substitute for commodity-level HS8 records.

### 11.6 Updated access conclusion and next test

Current evidence supports three distinct access classes:

1. **Publicly visible aggregate products:** BPS EXIM portal and monthly/annual publication records exist. Explicit HS8 query/download output has not yet been captured and schema-checked.
2. **Public metadata, restricted observation variables:** activity 77198 documents the required 2025 IHPI fields, but the linked HS8, origin, unit, quantity, net-weight, CIF and unit-value variables are marked access-limited in SIRUSA.
3. **Credentialed API route:** official BPS WebAPI documentation is JSON/GET based and requires an API key. The current official import endpoint/schema and its ability to return the requested 2025 HS8 dimensions have not been verified. Do not use an undocumented third-party `dataexim` endpoint as a production source.

Next controlled retrieval attempt:
- Use the BPS EXIM portal with **Import → HS type/HS8 → year 2025**, then query validated candidate HS8 codes in batches of no more than five codes, retaining all available months and origins. Keep port as a separate dimension.
- Download and inspect the actual result, recording query filters, timestamp, file/table identity, HS vintage, columns, suppression markers and completeness. Do not claim the 12-variable set unless the downloaded output contains it.
- If the portal omits declared quantity/unit, CIF or origin, preserve those fields as NULL and separately request the relevant public aggregate or access route from BPS. The WebAPI route requires a protected credential; never place an API key in source, commit, issue or chat.
- Only after an actual file or API payload is obtained should any row enter the raw BPS observation store. No unit-value derivation is permitted without matching quantity/unit and currency/FX basis.

Official references:
- BPS SIRUSA activity 77198 (2025 IHPI compilation): https://sirusa.bps.go.id/sirusa/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- BPS restricted CIF variable #294205: https://sirusa.bps.go.id/metadata/variabel/a06e018f-ac5a-f9bf-d6d8-498e272ae37f
- BPS restricted net-weight variable #294204: https://sirusa.bps.go.id/metadata/variabel/393e54f0-7b68-0fd7-bf3e-61fabc3e0a03
- BPS SIRUSA activity 51257 (2023 monthly import-statistics compilation): https://sirusa.bps.go.id/metadata/kegiatan/3328f241-382b-62a0-a2f8-3cc93ce825fc
- BPS National Export-Import Data: https://www.bps.go.id/en/exim
- BPS 2025 public-information register (monthly import bulletins): https://ppid.bps.go.id/upload/doc/Daftar_Informasi_Publik_2025_1754747157.pdf
- BPS 2025 annual import publication: https://www.bps.go.id/id/publication/2026/08/04/29900d4157c9ba7ad7fc72ea/statistik-perdagangan-luar-negeri-indonesia-impor-2025
- BPS WebAPI documentation: https://webapi.bps.go.id/documentation/

### 11.7 Updated extraction status

- BPS 2025 HS8 classification metadata verified: **yes** (BTKI 2022, eight-digit HS).
- Public 2025 monthly import bulletin products listed by BPS: **yes** (at least April–September 2025 in the public-information register).
- Public EXIM portal HS8 query/download executed and inspected: **no**.
- Direct BPS 2025 HS8 observations stored: **0**.
- Public access to the full HS8 + origin + declared unit/quantity + net kg + CIF variable set: **not verified; linked IHPI variables are access-limited**.
- Official API key supplied or current import endpoint schema verified: **no**.
- Customs-approved owner mappings: **0/60**. AT-033 remains **20%**. No runtime, game-price, supplier-cost or fiscal promotion.

## 12. Direct BTKI 2022 tariff-line verification — 2026-12-21

This pass checked the official DJBC BTKI 2022 chapter files linked from the DJBC BTKI index. It expands the candidate set for the mineral/energy and polymer rows and corrects a false assumption that HS6 polypropylene 390210 is one complete HS8 line.

### 12.1 Verified tariff-line descriptions

| Owner row | BTKI 2022 code(s) | Official description boundary | Mapping decision |
|---:|---|---|---|
| 51 Bijih Besi | 26011110 / 26011190; 26011210 / 26011290 | Non-agglomerated and agglomerated iron ores/concentrates, each split into hematite and other | Candidate set only; grade and agglomeration must be known. HS6 260111 is only non-agglomerated ore. |
| 52 Batu Bara | 27011100; 27011210 / 27011290; 27011900; 27012000 | Anthracite; bituminous coking/other coal; other coal; coal briquettes | Candidate set only; coal rank, coking status and physical form must be known. HS6 270112 covers bituminous coal only. |
| 53 Emas | 26169000; 71081210 / 71081290 | Residual non-silver precious-metal ores; unwrought gold in lumps/ingots/cast bars vs other unwrought forms | Multi-stage candidate only. 26169000 is not gold-exclusive; HS6 710812 is bullion-stage only. |
| 54 Nikel | 26040000; 75011000; 75012000; 75021000; 75022000 | Nickel ore/concentrates; nickel matte; oxide sinter/other intermediates; unwrought non-alloy/alloy nickel | Distinct stages; never combine as a single physical commodity observation. |
| 55 Bauksit | 26060000 | Aluminium ores and concentrates | Broader than bauxite alone; require mineralogical confirmation. |
| 56 Gas Alam Cair (LNG) | 27111100 | Natural gas in the liquefied-gas tariff subheading | Verify the declaration is LNG; exclude pipeline gas and LPG. |
| 57 Minyak Mentah | 27090010; 27090020 | Crude petroleum oils vs condensates | Keep condensate separate from crude oil. |
| 58 Plastik (Bahan Baku) | 39021030; 39021040; 39021090 | Polypropylene dispersion; granules/pellets/beads/flakes/chips; other primary forms | Partial PP-only mapping; not a mapping for all plastic resins. |
| 60 Tembaga | 26030000; 74010010 / 74010020; 74020010 / 74020090; 74031100 / 74031200 / 74031300 / 74031900 | Copper ores/concentrates; matte/cement copper; blister/unrefined copper/anodes; refined unwrought copper/cathodes and related forms | Distinct stages; do not aggregate as one physical commodity. |

### 12.2 Official chapter references used

- DJBC BTKI 2022 index and legal/vintage overview: https://www.beacukai.go.id/btki-dan-tarif
- Chapter 18 (cocoa beans and cocoa preparations): https://repository.beacukai.go.id/download/2022/03/8d7f8ea7c4bf75b2f414dc852c040263-chapter-18.pdf
- Chapter 25 (cement and mineral products): https://repository.beacukai.go.id/download/2022/03/69abce74ef82333f866e8e571612a9a4-chapter-25.pdf
- Chapter 26 (ores, slag and ash): https://repository.beacukai.go.id/download/2022/03/d658a04397029b16695b3e224c19e6ac-chapter-26.pdf
- Chapter 27 (coal, crude petroleum and natural gas): https://repository.beacukai.go.id/download/2022/03/7a6705be33e256967f1ac1e42195500f-chapter-27.pdf
- Chapter 39 (plastics and articles): https://repository.beacukai.go.id/download/2022/03/fe0d53bc4778251a1a3d590151a51eed-chapter-39.pdf
- Chapter 71 (precious metals and gold): https://repository.beacukai.go.id/download/2022/03/390ad1738903f52e5e803f606449e957-chapter-71.pdf
- Chapter 74 (copper and articles): https://repository.beacukai.go.id/download/2022/03/7c000e46067caeddd4ab8b24f6af96b3-chapter-74.pdf
- Chapter 75 (nickel and articles): https://repository.beacukai.go.id/download/2022/03/f909310e2fea220aa6468cb6f5fef1da-chapter-75.pdf

### 12.3 Interpretation and remaining gates

- These files establish tariff descriptions, not the owner commodity's actual grade, composition, product form or customs declaration. A tariff-line candidate is not a customs ruling.
- The HS6 screening rows for iron ore (260111), bituminous coal (270112), nickel ore (260400), gold (710812), copper cathodes (740311) and polypropylene (390210) must be expanded to their valid BTKI 8-digit descendants before BPS HS8 extraction. Do not copy HS6 amounts into every child code.
- The selected HS6 import values remain aggregate screening evidence only. They cannot be split among HS8 children without a source HS8 table.
- No BPS 2025 HS8 records were extracted in this verification pass. No supplier cost, CIF unit value, domestic price, game price, price bound, runtime data or fiscal value was created.
- Rows #1–#50 and the remaining owner catalogue still require specification and tariff-line work; this is a targeted mineral/energy/polymer verification pass, not a completed 60-row classification.


## 13. Coverage arithmetic and branch-state verification — 2026-12-23

### 13.1 Coverage arithmetic correction

The Section 4 first-pass coverage line previously stated that 52/60 rows remained after reporting 15/60 candidate/partial rows. That was an arithmetic inconsistency. The correct complement is:

- Owner catalogue rows: 60.
- Rows with directly checked HS8 candidate or partial stage set: 15.
- Rows without such a candidate/partial set: **45**.
- Owner-approved customs mappings: 0.
- Direct BPS 2025 HS8 observations: 0.

The corrected 45/60 complement does not mean all 45 are merely chapter-only; some still require product-stage separation or owner specification. The row-level table remains authoritative.

### 13.2 Current official BTKI source index

The current DJBC BTKI page links the official BTKI 2022 chapter files. The following chapter files were opened as official classification references for the next pass; no additional HS8 owner mapping is claimed from a file unless its tariff-line text is explicitly transcribed and checked:

- Chapter 7 — edible vegetables and certain roots/tubers: https://repository.beacukai.go.id/download/2022/03/2a3a7583178b15d5830bf605d4955a43-chapter-7-(converted).pdf
- Chapter 8 — edible fruit and nuts: https://repository.beacukai.go.id/download/2022/03/50b27c9d70bb6199637193f22bd480dc-chapter-8-(converted).pdf
- Chapter 9 — coffee, tea and spices: https://repository.beacukai.go.id/download/2022/03/e9e7bdb771c932d68ac3c2aaa665b8a7-chapter-9-(converted).pdf
- Chapter 10 — cereals: https://repository.beacukai.go.id/download/2022/03/550b2e47a2e3e77e6aa4ee643d723a30-chapter-10-(converted).pdf
- Chapter 11 — milling products, starches and gluten: https://repository.beacukai.go.id/download/2022/03/6e0e3730d4753db460e9553536ca2597-chapter-11-(converted).pdf
- Chapter 12 — oil seeds and oleaginous fruits: https://repository.beacukai.go.id/download/2022/03/92d403524ee502a33a6fcb49f9df6491-chapter-12-(converted).pdf
- Chapter 15 — animal/vegetable/microbial fats and oils: https://repository.beacukai.go.id/download/2022/03/f4a8bb00cddbcdb9635466f4c0be05d7-chapter-15-(converted).pdf

The current DJBC BTKI index states BTKI 2022 is the classification system effective from 1 April 2022 and points to PMK 26/PMK.010/2022 and later amendments. For the 2025 BPS extraction, retain the BTKI 2022 classification vintage; do not silently replace it with a later tariff-rate schedule. Any post-2022 nomenclature amendment must be checked against the applicable legal text and the HS vintage actually used by BPS.

### 13.3 Branch verification

- Active branch: `feat/production-tier-taxonomy`.
- Branch HEAD before this documentation correction: `8a9f71673f0ed913207e422822dc79c16c9b7f89`.
- The branch compared identical to that SHA; no unseen commits were present on the active branch at verification time.
- The repository-wide recent-commit search also returned changes outside this feature-branch tip, including transient deletion/restoration commits for NPC-order files. Those were not treated as active-branch changes and were not modified in this pass.

### 13.4 Work boundary

No HS8 code was added by arithmetic correction. No BPS observation, unit value, import quantity, supplier cost, domestic/game price, price bound, inventory value, fiscal posting, runtime code or es-kelapa benchmark was changed. AT-033 remains 20%.


## 14. BTKI Chapter 8, 9 and 12 owner-row verification — 2026-12-23

This pass visually checked the tariff-line tables in the official DJBC BTKI 2022 Chapter 8, Chapter 9 and Chapter 12 PDFs linked from the DJBC BTKI index. The following are candidate/partial mappings only; the tariff description does not replace owner product specifications or customs review.

| Owner row | BTKI 2022 code(s) | Description checked | Mapping boundary |
|---:|---|---|---|
| 11 Pisang | 08031010; 08031020; 08039010; 08039020; 08039030; 08039090 | Plantains fresh/dried; other bananas including Lady's finger, Cavendish, chestnut and other | Generic owner row; require cultivar and fresh/dried form. |
| 12 Mangga | 08045021; 08045022 | Mango fresh; mango dried | Exclude guava and mangosteen, which share the broader 0804.50 family. |
| 13 Kedelai | 12011000; 12019000 | Soybean seed; other soybeans | Selected BPS-derived HS6 120190 is the other-soybean family; value-only screening remains non-unit evidence. |
| 14 Pepaya | 08072000 | Papayas, fresh | Dried/frozen/prepared papaya is separate. |
| 15 Kacang Tanah | 12023000; 12024100; 12024200 | Groundnut seed; other groundnuts in-shell/shelled | Roasted/cooked/prepared peanut is separate. |
| 20 Jambu Biji | 08045010 | Guavas | Shared broader heading with mango/mangosteen; guava tariff line separately identified. |
| 23 Jahe Merah | 09101100; 09101200 | Ginger, neither crushed/ground; crushed/ground | BTKI does not distinguish the red-ginger cultivar label. |
| 24 Pisang Cavendish | 08039020 | Cavendish banana (Musa acuminata) | Explicit named tariff line; keep separate from generic banana owner row. |
| 40 Sawit (TBS) | 12079950 | Fresh fruit bunches of oil palm | Exact TBS description; do not substitute CPO or palm kernel. |
| 41 Cengkeh | 09071000; 09072000 | Cloves, whole; crushed/ground | Clove oil is a separate downstream product. |
| 42 Pala (Biji) | 09081100; 09081200 | Nutmeg, neither crushed/ground; crushed/ground | Mace is separate and excluded from the owner nutmeg-seed node. |
| 43 Vanili Kering | 09051000; 09052000 | Vanilla, neither crushed/ground; crushed/ground | Confirm cured/dried pod condition; extracts separate. |
| 44 Tebu | 12129310; 12129390 | Sugar cane suitable for planting; other sugar cane | Owner farm-stage cane must not be replaced with sugar or bagasse. |
| 46 Lada Putih | 09041110; 09041210 | White pepper, whole; crushed/ground | Confirm Piper white pepper. |
| 47 Lada Hitam | 09041120; 09041220 | Black pepper, whole; crushed/ground | Confirm Piper black pepper. |

### 14.1 Official sources

- DJBC BTKI 2022 index: https://www.beacukai.go.id/btki-dan-tarif
- Chapter 8 — fruit and nuts: https://repository.beacukai.go.id/download/2022/03/50b27c9d70bb6199637193f22bd480dc-chapter-8-(converted).pdf
- Chapter 9 — coffee, tea and spices: https://repository.beacukai.go.id/download/2022/03/e9e7bdb771c932d68ac3c2aaa665b8a7-chapter-9-(converted).pdf
- Chapter 12 — oil seeds, oleaginous fruits and other plant products: https://repository.beacukai.go.id/download/2022/03/92d403524ee502a33a6fcb49f9df6491-chapter-12-(converted).pdf

### 14.2 Limits and exclusions

- Codes are transcribed from BTKI 2022 tariff descriptions; they are not binding customs rulings or owner-approved product mappings.
- No code was assigned to row #45 (Teh Pucuk Basah): fresh plucked leaf is not automatically equivalent to manufactured tea under heading 0902. Classification of fresh leaf requires further research.
- Rows #1–#2 (Kelapa Super/Biasa) remain unresolved because commercial grade labels do not themselves establish the tariff's fresh/young/dried/shelled form.
- No new BPS import observation, quantity, weight, CIF, unit value, supplier cost or game price was generated.
- Coverage after this pass: **30/60** rows have candidate/partial HS8 tariff-line sets; **30/60** do not. Customs-approved owner mappings remain 0/60; direct BPS 2025 HS8 observations remain 0.



## 15. Direct BTKI 2022 tariff-line verification — Chapters 10–11 (2026-12-24)

This pass checked Chapter 10 in the official PMK 26/PMK.010/2022 classification annex and Chapter 11 in the DJBC-hosted BTKI 2022 tariff-line table. The HS8 lines below are research retrieval candidates, not approved owner mappings. The tariff-rate column in PMK is not imported into the trade dataset; rates must be checked against the effective legal amendment and preferential regime for the actual transaction.

| Owner row | BTKI 2022 code(s) | Official description boundary | Mapping decision |
|---|---|---|---|
| #3 Padi | 10061010; 10061090 | Paddy in husk: suitable for sowing; other | The farm-stage paddy node is closest to 10061090 only when it is non-seed paddy in husk. Seed paddy remains separate. Husked/brown rice (10062010/10062090), semi/wholly milled rice (10063030/40/50/60/70/91/99) and broken rice (10064010/90) are separate trade records, not substitutes for paddy. Rice flour is downstream Chapter 11 (11029010). |
| #4 Jagung | 10051000; 10059010; 10059091; 10059099 | Maize seed; popcorn; other maize fit for human consumption; other maize | The row spans seed, grain and use-specific lines. Sweet corn is explicitly excluded from heading 1005 and belongs to Chapter 7. Processed maize outputs are separate: flour 11020020; groats 11031300; rolled/other worked maize 11041910/11042300; maize starch 11081200. Do not combine these as one raw-grain observation. |
| #10 Singkong | 07141011/19/91/99; 11062010; 11081400 | Cassava forms in Chapter 7; cassava flour/meal/powder; cassava starch | Chapter 11 explicitly names cassava flour/meal/powder at 11062010 and cassava starch at 11081400. These are downstream products, not interchangeable with raw roots, dried chips or frozen cassava. |
| #22 Porang | No owner-specific HS8 assigned | Generic Chapter 11 headings include 11062090 (other root/tuber flour/meal/powder) and 11081990 (other starches) | These residual descriptions do not prove porang corm, chips, glucomannan flour or purified glucomannan classification. Require composition, processing/extraction specification and a binding/current tariff interpretation; do not assign cassava/sago codes by analogy. |

### 15.1 Classification controls

- PMK 26/PMK.010/2022 states that HS6 structure derives from WCO and 8-digit tariff lines from AHTN; Chapter headings alone do not determine legal classification. Apply heading text, Section/Chapter Notes and the General Rules for Interpretation.
- Chapter 10 note excludes sweet corn from heading 1005. Rice remains in heading 1006 across husked, milled, parboiled and broken forms; do not shift rice merely because it has undergone milling.
- Chapter 11 distinguishes cereal flour, groats/meal, worked grains, root/tuber flour and starch. Product chemistry and processing stage are required; “flour” or “starch” in a commercial name alone is insufficient.
- Coverage after this pass: **40/60** owner rows have candidate/partial HS8 sets; **20/60** do not. This is a retrieval coverage count only. Owner-approved mappings remain **0/60** and direct BPS 2025 HS8 observations remain **0**.
- No tariff rates, import quantities, net weights, CIF values, unit values, supplier costs, game prices or runtime values were generated in this pass.

Sources:
- PMK 26/PMK.010/2022, official BPK legal repository, Chapter 10 classification annex and Chapter 11 tariff annex: https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf
- DJBC BTKI 2022 Chapter 11 table: https://repository.beacukai.go.id/download/2022/03/6e0e3730d4753db460e9553536ca2597-chapter-11-%28converted%29.pdf
- DJBC BTKI 2022 index and legal/vintage overview: https://www.beacukai.go.id/btki-dan-tarif


## 16. Direct BTKI 2022 tariff-line verification — Chapters 1–4 (2026-12-24)

This pass checked the animal-product tariff lines in the official PMK 26/PMK.010/2022 classification annex. These HS8 families are research retrieval candidates only. The codes classify live animal/product form, species, temperature state, cut/presentation, composition or fat content; they do not automatically distinguish the owner's business tier or production purpose.

| Owner row | BTKI 2022 code(s) | Official description boundary | Mapping decision |
|---|---|---|---|
| #25 Ayam Petelur | 01051190; 01059491; 01059499; 04072100 | Live Gallus domesticus by weight/stage; fresh hen eggs | Layer hens, table eggs and spent-hen meat are separate outputs. The tariff line does not identify layer purpose. |
| #26 Ayam Pedaging | 01051190; 01059491; 01059499; 02071100; 02071200; 02071300; 02071410/20/30/91/99 | Live fowls; whole or cut chicken meat/offal, fresh/chilled/frozen | Live broiler and meat are separate stages. The tariff line does not identify broiler production purpose. |
| #27 Sapi Potong | 01022100; 01022911/19/90; 02011000; 02012000; 02013000; 02021000; 02022000; 02023000 | Live bovine; fresh/chilled and frozen beef by carcass, bone-in and boneless | Keep live feeder/fattening cattle separate from slaughtered meat. |
| #28 Sapi Perah | 01022100; 01022911/19/90; 04011010/90; 04012010/90; 04014010/20/90; 04015010/90 | Live bovine; non-concentrated milk/cream by fat band and physical form | Milk tariff selection requires measured fat percentage and liquid/frozen/other form; no single raw-milk code assigned. |
| #29 Kambing | 01042010; 01042090; 02045000 | Breeding/other live goats; goat meat | Keep live animal and meat records separate. |
| #30 Lele | 03027210; 03027290; 03032400 | Fresh/chilled catfish (Pangasius-specific and other catfish); frozen catfish | Confirm species; Clarias cannot be treated as Pangasius. Fillets/prepared products remain separate. |
| #31 Udang | 03061711/19; 03061721/22/29; 03061730/90; 03063611–19; 03063621–39 | Frozen shrimp and live/fresh/chilled shrimp families by species/presentation | Confirm vannamei, tiger, giant river or other species, temperature and head/tail presentation. |
| #32 Nila | 03027100; 03032300 | Fresh/chilled and frozen tilapia (Oreochromis spp.) | Species and whole/fillet/prepared form must match. |
| #33 Telur Bebek | 04072910 | Fresh duck eggs | Preserved/cooked/hatching eggs require separate review. |
| #34 Ikan Tuna | 03023100–03023900; 03034100–03034900; 03048700 | Tuna/skipjack by species in fresh/chilled or frozen form; frozen fillets | Owner row must be split by species and product form; canned/prepared tuna is downstream. |
| #35 Ikan Bandeng | 03038923 | Frozen milkfish (Chanos chanos) | Dedicated fresh/chilled milkfish line not confirmed in this pass; keep that field unresolved. |
| #36 Ayam Kampung (Daging) | 02071100; 02071200; 02071300; 02071410/20/30/91/99 | Gallus domesticus meat/offal by whole/cut and fresh/chilled/frozen state | BTKI does not distinguish village chicken from broiler by breed; do not invent a separate tariff code. |

### 16.1 Classification controls

- Live poultry, poultry meat and eggs are distinct headings (01.05, 02.07 and 04.07). A layer/broiler farm's production model must not collapse those stages into one customs observation.
- Live cattle, beef, live goats and goat meat are separate product groups. Breeding-purpose tariff distinctions exist only where the tariff line explicitly says breeding; do not infer production purpose from the owner's game commodity name.
- Fish lines require species and temperature state. Catfish and tilapia have explicit fresh/chilled and frozen lines; shrimp has species/presentation-specific tariff lines. Tuna requires species-specific selection. Milkfish was verified only for the frozen line in this pass.
- Raw milk under heading 04.01 depends on fat content and physical form. Do not assign an exact line without the underlying milk specification.
- Coverage after this pass: **52/60** owner rows have candidate/partial HS8 sets; **8/60** do not. Owner-approved mappings remain **0/60** and direct BPS 2025 HS8 observations remain **0**.
- No tariff rates, import quantities, net weights, CIF values, unit values, supplier costs, game prices or runtime values were generated.

Source: PMK 26/PMK.010/2022, official BPK legal repository, classification and tariff annex, Chapters 1–4: https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf


## 17. Direct BTKI 2022 tariff-line verification — Chapters 8, 9, 17 and 40 (2026-12-24)

This pass checked the coconut, coffee, palm-sugar and natural-rubber-latex lines in the official PMK 26/PMK.010/2022 classification annex and the DJBC-hosted BTKI 2022 Chapter 40 table. These are conditional HS8 retrieval candidates, not owner-approved customs mappings.

| Owner row | BTKI 2022 code(s) | Official description boundary | Mapping decision |
|---|---|---|---|
| #1 Kelapa Super | 08011100; 08011200; 08011910; 08011990 | Desiccated coconut; coconut in inner shell/endocarp; young coconut; other coconut | “Super” is not a tariff attribute. Require age/maturity, shell state and processing form; keep coconut oil and other downstream products separate. |
| #2 Kelapa Biasa | 08011100; 08011200; 08011910; 08011990 | Same physical-form family as #1 | “Biasa” is not a tariff attribute. Do not infer a code from owner grade; use the matching physical form only. |
| #37 Kopi Robusta | 09011130 | Coffee, not roasted, not decaffeinated — Robusta | Direct cultivar-specific tariff line for green Robusta. Roasted, decaffeinated, ground and extracts are separate outputs. |
| #38 Kopi Arabika | 09011120 | Coffee, not roasted, not decaffeinated — Arabica | Direct cultivar-specific tariff line for green Arabica. Roasted, decaffeinated, ground and extracts are separate outputs. |
| #48 Karet (Lateks) | 40011011; 40011019; 40011021; 40011029 | Natural rubber latex by ammonia concentration (>0.5% / ≤0.5% by volume) and centrifuged concentrate vs other | Require ammonia content and centrifuged-concentrate status. Smoked sheet, TSNR, cup lump and crumb rubber are not latex substitutes. |
| #50 Gula Aren (Cair) | 17029059; 17029091 | Other palm sugar; sugar syrups | 17029051 is explicitly coconut-sap sugar and must not be applied to aren sugar by analogy. Confirm sap source, composition/concentration and whether the imported product is classified as palm sugar or syrup. |

### 17.1 Classification controls

- BTKI 2022 Chapter 8 identifies coconut by desiccation, inner shell/endocarp, young coconut and other forms; the owner commercial labels “super” and “biasa” do not create separate tariff lines.
- BTKI 2022 Chapter 9 explicitly separates unroasted, non-decaffeinated Arabica (09011120) and Robusta (09011130). The candidates apply to green coffee only.
- BTKI 2022 Chapter 17 separates coconut-sap palm sugar (17029051), other palm sugar (17029059) and sugar syrups (17029091). Do not misclassify aren sugar as coconut-sap sugar.
- BTKI 2022 Chapter 40 separates natural rubber latex by ammonia content and centrifuged-concentrate status. Do not merge latex with smoked sheets or TSNR.
- Candidate/partial coverage increases from **52/60 to 58/60**. The only rows without a directly checked HS8 candidate/partial set are #22 Porang and #45 Teh Pucuk Basah. Owner-approved mappings remain **0/60**; direct BPS 2025 HS8 observations remain **0**; AT-033 remains **20%**.
- No tariff rate, import quantity, net weight, CIF, unit value, supplier cost, game price, runtime data, fiscal posting or owner es-kelapa benchmark was created or changed.

Sources:
- PMK 26/PMK.010/2022, official BPK legal repository, Chapters 8, 9, 17 and 40: https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf
- DJBC BTKI 2022 Chapter 40 table: https://repository.beacukai.go.id/download/2022/03/a81ee0ea78c86940cd23317d089976d1-chapter-40.pdf
- DJBC BTKI 2022 index and legal/vintage overview: https://www.beacukai.go.id/btki-dan-tarif



## 18. Porang tuber-specific regulatory classification evidence (2026-12-24)

A specific official product list was found in **Permendag Nomor 8 Tahun 2025**, Annex II, Agriculture sector, which explicitly identifies *Tanaman Porang (Amorphophallus muelleri)* and separately enumerates plant parts and conditions. Relevant entries:

| Product form explicitly named | Tariff line in the regulation | Scope and limitation |
|---|---|---|
| Dormant porang tuber | ex 0601.10.00 | Dormant tuber; not the harvested non-growing commodity stage. |
| Sprouting porang tuber with/without roots | ex 0601.20.90 | Growing tuber; separate biological state. |
| Porang tuber, not growing/flowering, with skin, sliced or not, frozen | ex 0714.90.91 | Specific porang subset within the broader tariff line. |
| Porang tuber, not growing/flowering, with skin, sliced or not, fresh/chilled | ex 0714.90.99 | Specific porang subset within the broader tariff line. |
| Porang root | ex 1404.90.99 | Root is not interchangeable with the tuber/corm. |
| Porang plant, whole | ex 0602.90.90 | Whole live plant; separate from harvested tuber. |

This is stronger than a generic residual-heading inference: the regulation names the species and product form beside the ex code. It supports a **partial-stage candidate set** for the owner row #22 at the raw tuber stage. The ex qualifier is essential: it means the named porang goods are a subset of the tariff line, not that every item reported under 0714.90.99 or 0714.90.91 is porang. BPS HS8 trade totals at those codes may therefore include other roots/tubers and cannot be attributed wholly to porang.

The regulation does **not** establish a specific code for the owner's downstream dried corm chips or glucomannan flour/extract. BTKI 2022 1106.20.90 is a broad residual for flour/meal/powder of sago or roots/tubers of 0714; 1302.39.90 is a broad residual under vegetable mucilages/thickeners. Neither is assigned to porang glucomannan in this crosswalk without composition, extraction process, product function and a product-specific classification basis. Retain those downstream nodes as unresolved.

### 18.1 Updated coverage and controls

- Candidate/partial tariff-line coverage increases **58/60 → 59/60**. The sole owner row without a directly checked candidate/partial HS8 line is #45 Teh Pucuk Basah.
- #22 status changes only from wholly unresolved to **partial raw-tuber-stage mapping**. Dried chips and glucomannan remain open.
- Owner-approved mappings remain **0/60**; direct BPS 2025 HS8 observations remain **0**; AT-033 remains **20%**.
- No porang code is promoted to runtime, import valuation, game price or supplier cost. No BPS aggregate under 0714.90.91/99 is labelled as porang-specific without a product-specific split.

Official source:
- Permendag Nomor 8 Tahun 2025, Annex II, pages 12–13, Agriculture sector, Amorphophallus muelleri product list: https://repository.beacukai.go.id/peraturan/2025/03/3a050e9d8da9be6556312c154cd0986d-permendag-8-tahun-2025.pdf
- BTKI 2022 Chapter 11 (general tuber flour residuals): https://repository.beacukai.go.id/download/2022/03/6e0e3730d4753db460e9553536ca2597-chapter-11-%28converted%29.pdf


## 19. Fresh tea leaf (#45) remains distinct from manufactured tea

The owner row is **Teh Pucuk Basah**, not dried/processed green tea or black tea. The distinction is supported by two independent product-stage sources:

- **ISO 20715:2023, Tea — Classification of tea types**, defines “fresh tea leaf” as material plucked from tender leaves, buds and shoots of *Camellia sinensis*. It separately defines “tea” as products processed by characteristic techniques using fresh tea leaves. This establishes a product-stage boundary; it is not itself a customs tariff ruling.
- **BPS SIRUSA 2025** activity metadata for plantation statistics describes tea production output in two forms: “pucuk teh basah” or “teh kering”. This confirms that BPS agricultural-production statistics treat fresh plucked shoots and dried tea as distinct output forms.
- **BTKI 2022 heading 09.02** describes “tea, whether or not flavoured”. The specific lines include green tea not fermented in immediate packings (0902.10) and other green tea (0902.20), with leaf/other splits. These are descriptions of tea products; they do not explicitly identify raw fresh plucked leaves as a separate tariff line.

Therefore, no HS8 code is assigned to #45 in this crosswalk. Do not force 0902.10.10, 0902.20.10 or another 0902 descendant onto fresh tea shoots solely because the row contains the word “tea”. A customs classification ruling or an explicit Indonesian tariff description for raw fresh tea leaves is still required.

BPS's fresh-tea production indicator may support domestic production/yield research, but it does not resolve import HS8 classification or make 0902 trade data a proxy for fresh leaf production.

### 19.1 Coverage remains unchanged

- Candidate/partial HS8 coverage remains **59/60**.
- The sole row without a directly checked candidate/partial HS8 set remains **#45 Teh Pucuk Basah**.
- Owner-approved mappings remain **0/60**; direct BPS 2025 HS8 observations remain **0**; AT-033 remains **20%**.
- No tea production values, HS8 trade observations, game prices, supplier costs or runtime parameters were added.

Sources:
- ISO 20715:2023, Tea — Classification of tea types: https://www.iso.org/obp/ui?_escaped_fragment_=iso%3Astd%3Aiso%3A20715%3Aed-1%3Av1%3Aen
- BPS SIRUSA 2025, plantation company monthly data collection, tea production indicator: https://sirusa.web.bps.go.id/metadata/kegiatan/3116d320-4e66-7212-67a3-6d93e9d9ed68
- PMK 26/PMK.010/2022, BTKI 2022 heading 09.02: https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf


## 20. BPS 2025 public products and WebAPI commercial-use gate (2026-12-24)

This update separates the public annual/monthly dissemination products from the restricted 2025 IHPI administrative-variable records and from the credentialed WebAPI route.

### 20.1 Public annual and monthly products located

| Product | Official metadata | What it can establish | What it does not establish from the accessible abstract/metadata |
|---|---|---|---|
| *Statistik Perdagangan Luar Negeri Indonesia Impor 2025* | Catalogue 8202027; Publication 06100.26023; released/revised 4 Aug 2026; 27.71 MB | Annual national import control total: USD 241,362.6 million, comprising oil/gas USD 32,735.2 million and non-oil/gas USD 208,627.4 million. | The accessible abstract does not expose the HS8-by-origin/month/unit/quantity/CIF rows or a machine-readable table schema. Do not count this as HS8 extraction. |
| *Statistik Perdagangan Luar Negeri Bulanan Impor Desember 2025* | Catalogue 8202040; Publication 06100.26006; released 27 Feb 2026; 4.77 MB | December 2025 national monthly control: import value USD 23,834.1 million and volume 24,662.5 thousand tonnes; headline origin/port context. | The accessible abstract does not expose commodity HS8 lines or the declared-unit/quantity/CIF field set. Do not infer HS8 data from headline aggregates. |
| BPS PPID 2025 public-information register | Permanent softcopy entries include monthly import bulletins (verified examples: Jan, May, Jun and Jul 2025) | Confirms the existence of public monthly import bulletin products. | The register is an inventory of publications, not a data extract or proof of HS8 granularity. The complete set of monthly bulletins and their exact table contents still requires retrieval and inspection. |

The 2025 annual import publication is suitable as a **national annual reconciliation control**, not as a substitute for commodity-level observations. The December 2025 bulletin is a **monthly national control**, not a commodity-level observation. The source's public abstract and the metadata record are insufficient to populate owner commodity HS8 rows.

### 20.2 Official WebAPI capability and legal-use gate

- Current BPS WebAPI documentation describes read-only JSON/GET services and explicitly lists foreign trade among the available service categories. This establishes that a foreign-trade API service exists in the current WebAPI product description; it does **not** establish the current endpoint path, exact parameters, 2025 availability, returned HS granularity or access to the activity-77198 restricted variables.
- BPS requires user/application registration and an API credential. Tokens are unique and confidential; they must not be pasted into chat, source files, public repository content, issue comments or documentation.
- BPS's current WebAPI Terms state that commercial use is allowed only after BPS approval or under a cooperation agreement/other BPS-determined terms. WebAPI access is described as free only for use that complies with its terms; this is not blanket permission for a commercial game.
- The Terms also prohibit scraping/harvesting/polling patterns that burden the service and prohibit circumventing rate limits or access controls. Do not reverse-engineer or automate an undocumented endpoint as a workaround.
- Therefore, **do not implement or call the WebAPI for Agrotycoon until the owner confirms the commercial-use approval/agreement requirement with BPS and supplies an approved credential through a protected execution secret**. Never request the key in chat. If BPS does not approve the API use, continue with public portal/publication routes or an explicit BPS data-access request.

### 20.3 Controlled public-portal query constraint

The current public BPS EXIM page warns that selecting more than five HS codes can cause the browser to crash or fail due to processing load. The controlled query plan therefore remains batches of at most five candidate HS8 codes, with year 2025, import direction, all available months and origins, and port as a separate optional dimension. This is a portal stability constraint, not a guarantee that every filter combination or variable is available.

The public portal's currently indexed default view is national HS2 monthly summary. That default view is not an HS8 query result. An actual explicit query, generated table, downloaded file and schema inspection are still required before storing observations.

### 20.4 Updated gate state

- 2025 annual import publication metadata: **verified**; annual national total available in the abstract.
- December 2025 monthly import bulletin metadata: **verified**; monthly national headline total available in the abstract.
- Monthly import bulletin public softcopy entries: **verified for selected months only**; complete month coverage and HS8 table scope not yet inspected.
- Official WebAPI foreign-trade service category: **verified as a current service category**.
- Exact current official foreign-trade endpoint schema and 2025 HS8 response: **not verified**.
- WebAPI commercial-use approval/agreement for Agrotycoon: **not obtained / not confirmed**.
- Public EXIM HS8 query/download and downloaded schema: **not executed/inspected in this environment**.
- Direct BPS 2025 HS8 observations stored: **0**; owner-approved customs mappings: **0/60**; AT-033 remains **20%**.
- No BPS annual/monthly national control total is assigned to an individual owner commodity. No HS2/HS6 or annual total is converted into HS8 quantity, CIF, unit value or supplier cost.

Official sources:
- BPS, *Statistik Perdagangan Luar Negeri Indonesia Impor 2025*: https://www.bps.go.id/id/publication/2026/08/04/29900d4157c9ba7ad7fc72ea/statistik-perdagangan-luar-negeri-indonesia-impor-2025
- BPS, *Statistik Perdagangan Luar Negeri Bulanan Impor Desember 2025*: https://www.bps.go.id/id/publication/2026/02/27/38b35e15d88b99f68d6960d6/statistik-perdagangan-luar-negeri-bulanan-impor-desember-2025.html
- BPS PPID, *Daftar Informasi Publik 2025*: https://ppid.bps.go.id/upload/doc/Daftar_Informasi_Publik_2025_1754747157.pdf
- BPS WebAPI documentation: https://webapi.bps.go.id/documentation/
- BPS WebAPI developer and Terms of Use: https://webapi.bps.go.id/developer/
- BPS National Export-Import Data portal: https://www.bps.go.id/en/exim


## 21. Public BPS EXIM page surface check (2026-12-24)

A fresh read of the official BPS EXIM page through its publicly indexed page content confirms the currently displayed surface is a **July 2026** period snapshot, not a 2025 query result. The page displays:

- National monthly totals for January–July 2026, with export/import value (USD) and weight (kg).
- A national **HS 2-digit** table for July 2026, with chapter description, export/import value (USD) and weight (kg).
- Query controls for direction, aggregation, HS type, year, HS code, port, origin country and month.
- A warning that selecting more than five HS codes may cause browser failure/crash.

This observation is a check of the page's publicly indexed rendered content. It is **not** an execution of the query form for year 2025, is not a generated HS8 result, and does not expose a downloadable result schema. The portal's indexed July 2026 HS2 table must not be copied into 2025 records or used to populate individual owner commodities.

### 21.1 Data-use boundary

- The visible HS2 table can serve only as a page-surface capability/example and a chapter-level aggregate for its stated period (July 2026); it is outside the current 2025 target series.
- Its chapter totals cannot be allocated to any of the 60 owner commodities.
- The displayed chapter-level values/weights do not provide declared HS8 product units, origin-level observations, monthly 2025 series, CIF-by-unit rows, or supplier invoice evidence.
- No numeric observation is added to the 2025 BPS HS8 staging set. Direct BPS 2025 HS8 observations remain **0**.
- The public query form still requires an interactive browser session to select the 2025 period and a batch of no more than five candidate HS8 codes, generate the table, and inspect the actual result schema. If the interactive form cannot be used in this environment, retain the blocker and do not simulate a successful query.

Source:
- BPS, Data Ekspor Impor: https://www.bps.go.id/assets/exim (publicly indexed page content checked 2026-12-24).


## 22. BPS SIRUSA 2025 IHPI: public methodology, restricted micro-variables, and aggregate controls

A direct read of the current BPS SIRUSA metadata pages adds a stronger methodological description for the 2025 import-price source family. This section distinguishes **public indicator methodology** from **restricted underlying HS8 micro-variables**.

### 22.1 What BPS publicly documents

BPS SIRUSA activity **77198**, *Kompilasi Produk Administrasi Ekspor dan Impor 2025*, identifies a 2025 administrative compilation managed by Direktorat Statistik Harga. The metadata states:

- The source records are secondary administrative data from PEB/PIB customs declarations obtained through DJBC and accessed through an internal/webconsole channel.
- The declared dimensions include transaction year and month, BTKI 2022 HS8, import origin, declared unit, quantity by declared unit, CIF in USD, net weight in kg, rupiah unit value, and KPPBC.
- CIF is aggregated by HS code, declared unit, origin and transaction month. Net weight is aggregated by HS code, unit, origin and month.
- BPS defines unit value for each HS8 as the aggregated CIF value converted using the transaction-month middle exchange rate and divided by the aggregated declared-unit quantity, grouped by HS8, declared unit, origin and month.
- Activity frequency is quarterly, the coverage is national, and the public-product inventory marks digital softcopy as available but microdata as unavailable.

The public metadata does **not** make the underlying fields public. Directly opened SIRUSA variable pages mark all of the following as **Akses Terbatas**: HS8 code (#279282), declared unit (#294201), quantity per unit (#294202), CIF USD (#294205), net weight kg (#294204), and rupiah unit value (#294207). Therefore, “digital softcopy available” must not be interpreted as public access to the HS8-origin-month micro-variable table or to the raw PEB/PIB records.

### 22.2 Official BPS import-price methodology

BPS's public indicator metadata for **Indeks Harga Impor (IHM)** (indicator #139255) documents a multi-stage method:

1. Calculate monthly unit prices for each HS8 commodity by declared unit and origin using a geometric mean.
2. Aggregate monthly unit prices by HS8 and declared unit, also using a geometric mean.
3. Calculate quarterly average prices by HS8 and declared unit using a geometric mean.
4. Calculate quarterly price relatives for each HS8/unit series.
5. Aggregate price relatives at commodity level.
6. Aggregate CIF weights hierarchically from HS8 to HS2.
7. Calculate the quarterly IHM.

The documented monthly import unit-value concept is:

`unit_value_Rp_per_declared_unit = (CIF_USD × transaction_month_middle_exchange_rate_Rp_per_USD) / quantity_in_the_same_declared_unit`

This is a **statistical unit value**, not an observed retail price, domestic producer price, supplier invoice price, landed acquisition lot cost, or game price. It must not be converted into Rp/kg unless the declared unit is kg or an independently sourced, valid conversion is available. Do not combine incompatible units, origins, grades, or tariff vintages without the official aggregation method and evidence.

### 22.3 Public 2025 aggregate controls found

- The public SIRUSA indicator metadata states that the general IHM (2023=100) in **2025 Q1 was 111.31**, meaning the aggregate import-price index stood 11.31 index points above the 2023 base.
- BPS's 2025 Q2 press release reports general IHM growth of **+0.11% quarter-on-quarter** and **+4.30% year-on-year**; non-oil/gas IHM grew **+0.54% q-o-q** and **+7.94% y-o-y**.
- BPS's 2025 Q4 release reports general IHM **−0.11% q-o-q** and **+3.65% y-o-y**; non-oil/gas IHM **+2.08% q-o-q** and **+6.22% y-o-y**.

These are national aggregate controls only. The publicly listed IHM breakdown is national and by oil/gas, non-oil/gas and HS2 groups; it is not a direct 60-owner-commodity HS8 dataset. The published Q2/Q4 rates cannot be distributed to owner rows, regions, declared units or supplier costs. No per-commodity observation is created from these aggregate indices.

### 22.4 Crosswalk and game-data implications

- Keep the 2025 IHM series as a **macro-level import-price validation/control source**, separate from HS8 trade quantity/value records.
- If public EXIM or a separately authorized BPS product later supplies HS8 rows, preserve each observation's HS8 vintage, transaction month, origin, declared unit, quantity, CIF, net kg and currency conversion basis.
- Keep declared-unit unit value and net-kg unit value as distinct metrics. Do not silently substitute one for the other.
- Do not infer supplier acquisition costs, domestic wholesale/retail prices, transport/customs charges, regional price spreads, or game floor/ceiling from IHM.
- No 2025 BPS HS8 observation is added by this methodology pass. Direct BPS 2025 HS8 observations remain **0**; owner-approved customs mappings remain **0/60**; AT-033 remains **20%**.

Official BPS sources:
- SIRUSA activity 77198: https://sirusa.bps.go.id/metadata/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- SIRUSA IHM indicator #139255: https://sirusa.bps.go.id/metadata/indikator/f742a761-2b8b-968e-9d6e-bd969b910066
- SIRUSA variable #294207 (unit value, restricted): https://sirusa.bps.go.id/metadata/variabel/a84d3c29-7b8d-48ac-8fdf-b369bbff5502
- SIRUSA variable #294205 (CIF, restricted): https://sirusa.bps.go.id/metadata/variabel/a06e018f-ac5a-f9bf-d6d8-498e272ae37f
- SIRUSA variable #294204 (net weight, restricted): https://sirusa.bps.go.id/metadata/variabel/393e54f0-7b68-0fd7-bf3e-61fabc3e0a03
- BPS, IHM Q2-2025 press release: https://www.bps.go.id/id/pressrelease/2025/09/01/2490/indeks-harga-ekspor-dan-impor-indonesia-triwulan-ii-2025-masing-masing-naik-sebesar-0-96-persen-dan-0-11-persen-dari-triwulan-sebelumnya-.html
- BPS, IHM Q4-2025 press release: https://www.bps.go.id/id/pressrelease/2026/03/02/2555/perkembangan-indeks-harga-perdagangan-internasional.html
