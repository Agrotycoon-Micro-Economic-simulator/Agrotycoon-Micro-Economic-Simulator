# Integrated catfish–BSF maggot–water spinach–food-service chain

Status: design translation / research staging only; **not runtime approval**
Date: 2026-12-24
Source design: Library video `0abfe7da0cf7a141f5aed27eae5dbcf0.mp4` (110.833 seconds; uploaded 2026-12-24)
Owner clarification: maggot cultivation reduces purchased pellet demand and its own production costs must be counted; kangkung is a productive branch of the same business concept.

## 1. Purpose and model boundary

Translate the integrated business concept into the existing Agrotycoon economic model. Do not implement a parallel production engine. Extend the existing production recipe, unit-economics, inventory, and accounting contracts after caller/API integration is checked.

The business is a linked set of physical flows and legal/accounting actors:

1. Catfish hatchery/seed input → grow-out ponds → harvest.
2. Organic substrate/by-products → black soldier fly (BSF; maggot) larvae production → feed ingredient.
3. Purchased pellet + own-produced maggot feed → catfish ration.
4. Pond water/solids and controlled nutrient treatment → water spinach (kangkung) cultivation, only where the system design and water-quality evidence support it.
5. Harvested catfish → own pecel-lele kitchen/warung or external sale.
6. Harvested kangkung → own kitchen/warung or external sale.
7. Restaurant/warung sales → cash receipts, inventory depletion, payroll, operating costs, tax and reinvestment.

Maggot and kangkung are not free inputs. They are own-production nodes with their own substrate/seed, labor, water, energy, space, equipment, loss, harvest, storage and quality costs. Their output transferred to another business unit must be recorded as an internal inventory transfer, not as a second external sale.

## 2. Video evidence: preserve as scenario assumptions

The video explicitly labels its figures as illustrative, not actual data. It contains at least two financial views that must not be silently merged.

### 2.1 Grow-out and first harvest view

- Five tarpaulin ponds: displayed initial capital Rp6,000,000.
- First harvest after three months: 500 kg.
- Sale price displayed: Rp20,000/kg; gross harvest revenue Rp10,000,000.
- First-cycle deduction panel: feed Rp6,500,000 and seed Rp1,500,000; arithmetic residual Rp2,000,000 before all unlisted costs.
- Later view labels feed + seed as Rp6,500,000 in a monthly operating panel. This conflicts with the first-cycle panel and its separate seed amount; retain both as distinct scenario records until period and scope are clarified.

### 2.2 Warung and crop sales view

- Pecel lele: 50 portions × Rp16,000 = Rp800,000/day.
- Cah kangkung: 25 portions × Rp8,000 = Rp200,000/day.
- Displayed combined gross receipts: Rp1,000,000/day.
- The video displays monthly warung receipts Rp24,000,000 and kangkung receipts Rp6,000,000 over 30 days (Rp30,000,000 combined). This matches the daily panel.
- A later separate monthly panel displays turnover Rp36,000,000; wages for three workers Rp7,500,000; warung purchases Rp8,000,000; feed + seed Rp6,500,000; electricity + maintenance Rp2,000,000. The arithmetic remainder is Rp12,000,000 before omitted costs, but this panel's Rp36m turnover is inconsistent with the earlier Rp30m/month view. Do not combine or reconcile without owner/source clarification.
- The video displays initial capital Rp48,000,000 in the later integrated scenario and reinvestment into a total of 15 ponds: 5 funded from capital and 10 paid for by the warung. These are scenario claims, not validated capex or a demonstrated payback schedule.

### 2.3 Explicit evidence classification

All values above: `scenario_assumption`, source locator = video timestamp/frame, period and denominator as displayed, validation = illustrative arithmetic only, approval = pending, runtime = blocked. The video itself states “Ilustrasi, bukan data asli”. None of these values establishes real-world market prices, production yields, cost benchmarks, game anchors or runtime defaults.

## 3. Required physical and economic model

### 3.1 Catfish grow-out

Required batch variables:
- pond count, usable water volume, stocking density, fingerling count and size;
- mortality/survival, harvest count, average harvest weight, grade and saleable yield;
- ration by feed type, dry-matter basis, protein/energy profile, feeding schedule;
- FCR with explicit denominator: total dry feed consumed / net liveweight gain;
- water exchange, aeration, electricity, water, treatment, labor, health/biosecurity, transport, harvest loss and cycle duration.

Core identities:
- `harvest_kg = harvested_fish_count × mean_harvest_weight_kg`
- `net_biomass_gain_kg = harvest_biomass_kg − stocked_biomass_kg`
- `FCR = total_dry_feed_kg / net_biomass_gain_kg`

Do not infer FCR from the video's 500 kg harvest because stocked biomass and feed mass are not shown. Do not treat a feed cost amount as feed quantity.

### 3.2 BSF maggot production and pellet substitution

The maggot module must have its own batch ledger:
- substrate source, legal/food-safety eligibility, input mass, moisture and composition;
- substrate purchase or internal transfer cost, collection/sorting, contamination rejection and pre-processing;
- larvae yield by wet and dry mass, harvest date, mortality/bioconversion loss and residue/frass output;
- labor, containers/racks, breeding colony, water, energy, equipment depreciation, packaging, drying/milling and storage;
- feed formulation share, nutrient equivalence, inclusion cap, and actual ration accepted by fish.

Purchased pellet reduction is measured by the ration actually replaced, not by subtracting arbitrary percentages from the pellet bill.

`pellet_saved_kg = pellet_kg_baseline_for_same_fish_output − pellet_kg_actual`

`net_feed_savings_IDR = pellet_saved_kg × comparable_pellet_price_per_kg − incremental_BSF_feed_cost_allocated_to_fish`

For the integrated business, count BSF production costs once in the upstream maggot unit. If larvae are transferred internally to fish production, use an internal transfer valuation for segment reporting, but eliminate internal revenue/cost on consolidated chain statements. Report the external opportunity value separately if larvae could otherwise be sold.

A replacement rate must be defined on a nutritional basis (e.g. protein-equivalent or formulated diet share), not assumed to be a 1:1 wet-kg swap. Drying and processing losses must be explicit. Different experiments report different inclusion levels and outcomes; they are not a universal recipe for all catfish life stages.

### 3.3 Kangkung production and aquaponic linkage

Treat kangkung as a crop production line with:
- seed/cuttings, growing area/channel/bed, planting density and crop cycle;
- water, nutrients, substrate/media, labor, pest/disease control, electricity/pump and maintenance;
- harvested gross mass, rejected/unsaleable mass, saleable bunch/kg, post-harvest loss and grade;
- harvest destination: warung internal transfer or external market sale.

Where pond water is used as nutrient input, model a measured water-treatment/recirculation process. Fish waste does not automatically meet all plant nutrient requirements; solids handling, mineralization, nitrification, dissolved oxygen, pH, ammonia/nitrite and nutrient balance affect both fish and crop outcomes. Do not assume all fish effluent is safely or fully reusable.

`kangkung_saleable_kg = gross_harvest_kg − rejects_kg − postharvest_loss_kg`

`kangkung_warung_transfer_kg + kangkung_external_sales_kg ≤ kangkung_saleable_kg`

Allocate shared pump, water and labor costs using measured driver units (e.g. pump kWh, m³ water, labor hours, bed area or batch time), not arbitrary equal division. If the crop and fish systems are not technically coupled, retain them as linked but separate production units.

### 3.4 Warung pecel lele and kangkung dishes

A recipe/BOM per menu item is required:
- fish portion: raw fish weight, edible yield, trim/loss and cooked portion weight;
- kangkung portion: raw input mass, cleaning loss and cooked yield;
- rice, seasoning, oil, chili, garnish, cooking fuel, packaging and condiments;
- labor minutes, kitchen capacity, unsold food, spoilage and payment fees;
- menu selling price, portion count, gross sales, discounts, tax and refunds.

The 50 pecel-lele portions and 25 cah-kangkung portions in the video are scenario sales volumes, not a proven daily capacity or demand. A fish sold internally to the kitchen is a transfer; the kitchen recognizes food input consumption and menu sales. Consolidated chain revenue includes the final customer sale only.

## 4. Consolidated accounting and stock-flow rules

- External purchases: inventory/expense according to existing accounting policy; raw substrate, seed, pellet and ingredients retain separate item IDs and units.
- Internal transfers: reduce sending-unit inventory and increase receiving-unit inventory once. No consolidated external revenue or duplicated purchase expense.
- Own-produced maggot, fish and kangkung: accumulate traceable production costs by batch; inventory is recognized at the existing approved valuation policy. Do not use a market quote as cost without a declared transfer/opportunity-value policy.
- Capex: pond, pump, rack, kitchen and equipment are assets; cash outflow is not all charged as period expense. Depreciation requires useful life and commissioning dates.
- Payroll: allocate hours by production unit; avoid charging the same worker hours to both farm and warung.
- Shared costs: explicit allocation base and reconciliation to total cost.
- Waste/by-products: mass balance and ownership required. Frass, sludge, trim and kitchen waste are not automatic revenue or free substrate.
- Cash flow, accrual profit, inventory change, depreciation and owner reinvestment must remain separate.
- Consolidated statements eliminate internal sales, internal purchases and unrealized internal margin. Segment statements may show transfer values with the elimination disclosed.

## 5. Research anchors (not game parameters)

1. Syahrizal et al., Jurnal Akuakultur Indonesia (2022), BSF substrate comparison: reports treatment-dependent larvae counts and organic-substrate efficiency; the paper's economic comparison is specific to its substrate and experimental setup. DOI: https://doi.org/10.19027/jai.21.1.1-10
2. Tasikmalaya organic-waste management chapter (Springer, 2024): reports one case in which 25 kg mixed organic feedstock yielded an average 8.33 kg wet BSF larvae, harvested around 21 days. This is a case-specific wet-mass conversion, not a universal yield or dry-matter conversion. https://link.springer.com/chapter/10.1007/978-981-97-8401-1_20
3. Bartucz et al., Life (2023): African catfish fry trial tested 0%, 33%, 66%, and 100% replacement of complex fry feed with defatted BSF prepupae meal over 28 days; growth was not significantly reduced at 66% in that experimental context. This does not authorize 66% for all life stages, formulations or farms. https://pmc.ncbi.nlm.nih.gov/articles/PMC10607934/
4. African catfish grower trial (2023): a six-week study reported no negative production performance from tested BSF meal replacements in its experimental diets; species stage, formulation and experimental conditions matter. https://pmc.ncbi.nlm.nih.gov/articles/PMC10044440/
5. IPB Jurnal Akuakultur Indonesia (2023), catfish–water spinach aquaponics: fish stocking density and AB-mix affected fish and plant growth differently; plant growth improved with added nutrients while catfish performance decreased in those treatments. https://journal.ipb.ac.id/jai/article/view/45413
6. Aquaponic nutrient balancing study (2016): water spinach nitrogen utilization efficiency reported at 66.5%; system sizing must balance fish nutrient generation and plant uptake. https://www.sciencedirect.com/science/article/pii/S1944398624036750

These findings justify modelling the processes and trade-offs, not copying a study's ratios into runtime. Regional climate, fish stage, substrate, formulation, water chemistry and management can change the results.

## 6. Existing Agrotycoon integration target

Use existing modules, do not create a competing engine:
- `js/production_tiers.js`: actor and stage taxonomy.
- existing transformation/recipe path: explicit recipes, input/output forms, by-products and mass balance (exact caller path still subject to AT-005 audit).
- `js/unit_economics.js` / `AgroUnitEconomics`: bought vs own-produced inputs, stand-only vs integrated chain cost, opportunity value, fixed/variable costs, capex and depreciation. Existing API rejects unknown physical conversions; retain this gate.
- inventory/storage and `js/accounting_core.js`: batch stock, internal transfers, asset/cost recognition and consolidated eliminations.
- market engine: external sales only; internal transfer must not become public-market demand/supply.
- payroll and time-cycle engine: labor hours, batch cycle, harvest schedule and monthly settlement.

The inspected `js/unit_economics.js` already distinguishes purchased inputs from own-produced inputs and reports integrated-chain cost and opportunity value. It also blocks physical quantity execution when conversion is unverified. This integrated concept should be expressed through that existing API and linked recipe/inventory/accounting surfaces, not by introducing another calculator.

## 7. Open data and owner-approval gates

No values are supplied here for:
- maggot substrate mass/cost, larvae wet/dry yield, survival, processing loss, feed formulation or substitution rate in the owner's intended game scenario;
- pellet baseline kg, actual pellet kg after maggot, feed price and feed nutrient equivalence;
- catfish stocking count/biomass, mortality, FCR, water volume, harvest size/grade and cycle-specific costs;
- kangkung area, planting density, seed, yield, cycle, water/nutrient recipe and saleable portion mass;
- warung recipe BOM, fish grams/portion, kangkung grams/portion, ingredients, daily waste, labor hours and actual menu capacity;
- cost allocation, transfer pricing, asset useful lives and opening inventory.

Keep these fields null/blocked until supported by a source or explicit owner-approved game assumption. The video scenario figures remain isolated and must not be used to fill these gaps. The video does not supply a quantitative maggot recipe or feed-replacement ratio; owner clarification defines the system relationship but not a numeric conversion.

## 8. Acceptance criteria for AT-006 / AT-008

1. End-to-end physical flow closes for fish, BSF substrate/larvae/residue, kangkung and menu ingredients.
2. Feed substitution is based on a declared nutritional formulation and actual mass, with pellet savings reconciled against BSF production costs.
3. Each production unit has separate batch costs, fixed costs, variable costs, capex, depreciation, labor, yield, losses and cycle.
4. Internal transfers reconcile by item, quantity, unit, batch and period; consolidated statements eliminate internal revenue/cost.
5. Warung sales reconcile menu portions × price; ingredient consumption reconciles to BOM and saleable output.
6. Cash, inventory, production, accounting and profit/loss reconcile without double counting.
7. Unknowns remain null and block any unsupported profitability claim.
8. Tests cover mass balance, feed substitution, own-production cost, internal transfer, cost allocation, waste, inventory, depreciation, payroll, menu BOM and consolidation.
9. No runtime parameter is promoted from video or research without the required owner approval and evidence gates.

## 24. Full-text evidence translation preview — 2026-12-26

### 24.1 Tiga arketipe budidaya lele yang tidak boleh digabung

| Kasus | Basis teknis/operasi | Angka ekonomi yang dilaporkan | Batas penggunaan |
|---|---|---|---|
| Palembang, rumah tangga (data 2025; publikasi 2026) | 60 rumah tangga; kolam tanah/hapa; 1.385 kg per siklus; 3–4 bulan; empat siklus/tahun | Harga jual Rp17.000/kg; penerimaan Rp23.545.000; total biaya tercatat Rp9.409.472; pendapatan bersih Rp14.135.528 per siklus; biaya tercatat turunan Rp6.793,84/kg | Tenaga keluarga tidak dihargai; lahan/kolam dan opportunity cost tidak lengkap; bukan laba ekonomi penuh. Tabel biaya salah menyebut 94,30% sebagai pakan+benih; tabel menunjukkan 94,30% biaya variabel dan pakan+benih 77,58% total biaya setelah hitung ulang. |
| Cikeas Garden, bioflok (2024) | 150 ekor/m³ konvensional vs 500 ekor/m³ bioflok; FCR 1,03–1,39; produktivitas 11,4–32,8 kg/m³; model usaha 20 kolam, 4 siklus/tahun, 70 hari | BHP: biaya tahunan Rp328.845.383; penerimaan Rp353.258.640; laba tahunan Rp24.413.257; R/C 1,07; payback 1,51 tahun; harga grade Rp18.000/16.000/13.000 per kg | Model ekonomi dibangun dari data eksperimen, bukan audit 20 kolam komersial. Biaya pakan Rp11.331/kg ikan bukan total HPP. |
| Situbondo, kolam terpal bundar (data 2023; publikasi 2025) | 12 kolam; 80 hari; 250–1.000 ekor/m³; FCR 0,91–1,12; survival 92,10%–67,07% | Pada 500 ekor/m³, working capital Rp3.039.700, gross income Rp4.298.667, surplus setelah working capital Rp1.258.967 per agregat perlakuan | Tidak memasukkan tenaga kerja, listrik, aset, depresiasi dan lahan; unit produksi kg/m³ konflik dengan rumus kg/m². Angka densitas produksi diblokir. |

### 24.2 Rantai maggot dan pakan

- **Maggot Magetan (observasi 2016, publikasi 2018):** 100 kg media terdiri dari ampas tahu 60 kg, kotoran ternak 30 kg, ikan asin 10 kg; hasil 60–70 kg maggot segar sekitar 14 hari. Artikel menggunakan 60 kg untuk HPP Rp4.633/kg, tetapi total biaya item Rp278.500, bukan Rp278.000. Investasi alat dilaporkan Rp1.028.000, sementara jumlah baris alat sekitar Rp1.244.000. Dua angka ini diblokir sebagai konflik; nominal 2016 tidak dipakai sebagai harga 2026.
- **BSF pada PKM (online record 2015):** 3 kg PKM/kg maggot segar; kadar air maggot segar 63,72%. Klaim 3 kg segar = 1 kg kering tidak persis cocok dengan kadar air tersebut. Data nutrisi proksimat tidak dipakai dalam formulasi sampai basis analisis dipastikan.
- **Budikdamber 2025:** 5,2 kg media + 250 g larva awal menghasilkan 850 g maggot pada campuran residu beras, limbah sayur dan ampas kelapa setelah sekitar 15 hari. Lele diuji dengan pelet, maggot segar dan campuran 50:50 selama 19 minggu. Tidak ada biaya, FCR atau komposisi nutrisi yang cukup untuk BOM. Tanaman yang diuji pakcoy, bukan kangkung.
- **Pabrik pakan BSF 2026:** produksi rencana 50 kg/hari pada kapasitas mesin 250 kg/hari; 4 pekerja; HPP Rp11.655/kg; harga jual Rp14.000/kg; investasi awal Rp27.368.000. Bahan: maggot, azolla, bungkil kedelai dari limbah tempe dan dedak. Ini pakan unggas, bukan pakan lele; rasio resep dan rincian biaya tidak tersedia. Margin 20% adalah markup, bukan gross margin.

### 24.3 Translasi yang boleh dilakukan sekarang

1. Simpan masing-masing studi sebagai **case archetype** dengan geografi, periode, skala, product form, denominator dan batas biaya yang terpisah.
2. Turunkan hanya rasio yang dapat direkalkulasi dari tabel dan simpan formula serta flag konflik; biaya tercatat Palembang Rp6.793,84/kg adalah biaya pada batas biaya studi, bukan HPP penuh.
3. Gunakan FCR/survival/kapasitas hanya sebagai research evidence. Jangan mengubahnya menjadi recipe, physical conversion, game price, HPP runtime atau parameter semua provinsi.
4. Jangan gabungkan harga BPS nasional lele 2024 Rp29.309/kg dengan harga studi Rp13.000–20.000/kg menjadi satu rata-rata. Grade, wilayah, periode, sistem dan basis transaksi berbeda; lakukan product-form/grade reconciliation terlebih dahulu.
5. Tidak ada promosi runtime pada batch ini. Source registry 72/0; 0/60 model ekonomi Tier 1–4 tervalidasi; crosswalk price translationReady tetap false.

### 24.4 Gap berikutnya

- Ekstrak numerik publikasi harga produsen BPS 2025; metadata publikasi ada, tetapi tabel numeriknya belum tersedia/terekstrak pada checkpoint ini.
- Ekstrak 47 tabel harga konsumen dalam buku Kementan Statistik Harga Komoditas Pertanian 2025 (seri 2020–2024); jangan salah label sebagai harga tahun 2025.
- Verifikasi transkrip video usaha nyata. Video Library yang sudah diperiksa menyatakan angka ilustrasi, bukan data aktual; kandidat YouTube baru belum menjadi evidence tanpa transkrip dan validasi independen.
- Lengkapi biaya maggot segar/kering, moisture basis, BOM pelet, energi, tenaga kerja, aset, depresiasi, mortalitas, hasil ikan dan produk samping sebelum menyusun HPP penuh.

## 24.5 Studi full-text baru: lele–tepung maggot BSF–onggok (2026)

**Sumber:** Rudini, Febriyani, Saputra & Kurniawati, *Saintek Perikanan* 22(2), 160–166 (2026), DOI 10.14710/ijfst.22.2.160-166. PDF resmi jurnal: https://ejournal.undip.ac.id/index.php/saintek/article/download/82741/30752.

- Eksperimen di Trimo Harjo, Sumatera Selatan; 360 benih lele, 12 unit × 30 ekor; empat perlakuan, tiga ulangan. Tanggal 16 Desember 2024–16 Januari 2025 berhadapan dengan pernyataan durasi 30 hari; konflik dipertahankan.
- P0: pakan komersial. P1: 75% tepung maggot BSF + 25% onggok; P2: 50:50; P3: 25:75. Tiap formula menambahkan 20 g binder tapioka, 20 g premix dan 10 g minyak ikan untuk batch 1.000 g. Tepung maggot dibuat dari larva segar yang dikeringkan 60–70°C hingga berat konstan lalu digiling.
- Feeding rate 5% biomassa/hari, tiga kali/hari. FCR P0/P1/P2/P3: 1,00/1,66/2,33/3,00. Pertambahan bobot absolut: 10,66/8,66/6,00/4,33 g. P1 adalah perlakuan substitusi terbaik di antara P1–P3, tetapi kontrol P0 tetap mencatat pertumbuhan tertinggi.
- Nutrient proximate test untuk P1–P3 tidak dilakukan. Tidak ada harga bahan, biaya energi/tenaga kerja, mortalitas terukur per perlakuan, capex, depresiasi atau HPP. Ini bukti teknis komposisi uji, bukan bukti ekonomi dan bukan resep runtime.
- Konflik inferensi: abstrak menyatakan FCR tidak berbeda signifikan, sedangkan diskusi/kesimpulan menyatakan FCR dipengaruhi signifikan; superskrip DMRT Tabel 5 mengelompokkan P0/P1 dan P2/P3. Klaim signifikansi FCR diblokir.
- Implikasi translasi: masukkan sebagai case-study formulation terpisah untuk bahan pakan kering. Jangan menyamakan tepung maggot dengan maggot segar, jangan mengasumsikan kg substitusi satu banding satu, dan jangan mengubah FCR studi menjadi default seluruh usaha lele.

Registry bertambah menjadi 74 source records / 0 recipes. Semua klaim tetap research_only kecuali konflik durasi dan signifikansi yang blocked. Tidak ada harga, HPP, BOM runtime, yield maggot, konversi fisik, parameter game atau persentase TODO yang dipromosikan.