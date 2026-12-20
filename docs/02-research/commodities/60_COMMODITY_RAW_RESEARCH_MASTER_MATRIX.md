# Master Matrix Riset Mentah 60 Komoditas — menuju translasi engine

Status: **working evidence matrix; NOT game-ready / NOT runtime-approved**  
Tanggal checkpoint: 2026-12-10  
Branch: `feat/production-tier-taxonomy`  
Sumber katalog: Library `harga komoditi.docx`; crosswalk runtime: `COMMODITY_INVENTORY_CROSSWALK.md`.

## 1. Aturan pembacaan

- Kolom Tier 1–4 pada katalog owner adalah **tahap transformasi produksi**. Kolom ini bukan otomatis sama dengan tahapan pasar (farmgate, pengumpul, grosir, pabrik, ritel). Keduanya wajib disimpan terpisah.
- Nilai harga riset adalah observasi pada bentuk produk, wilayah, periode, unit dan stage tertentu. Nilai itu tidak boleh langsung dipakai sebagai harga game.
- Rentang riset bawah–atas baru boleh dihitung dari observasi yang sebanding (produk, grade, unit, stage, periode, wilayah). Minimum dan maksimum nasional lintas produk/bentuk yang berbeda bukan rentang yang sah.
- Rentang harga game Tier 1–4 adalah output dokumen translasi tersendiri: membutuhkan anchor game yang disetujui, formula, faktor, sumber, dan approval. Jangan isi dengan menyalin min/max riset.
- `NULL` berarti belum ada bukti atau belum comparable; bukan nol. Status `butuh_riset_lanjutan` dipertahankan.
- Riset dan dokumen historis tidak dihapus. File ini adalah indeks ringkas menuju bukti lengkap.

## 2. Bukti resmi bersama

| Source ID | Sumber | Data yang dapat dipakai | Batas penggunaan |
|---|---|---|---|
| BPS-SEP-TAN-2024 | BPS, *Hasil Survei Ekonomi Pertanian (SEP) 2024 — Nilai dan Biaya Produksi ... Tanaman Pangan, Hortikultura, dan Perkebunan*, katalog 5101026, publikasi 05100.25001, rilis 2025-01-24. https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html | Biaya, nilai produksi, harga produsen, produktivitas untuk komoditas yang benar-benar tercantum di tabel | UTP; nasional; referensi 2024; bukan laporan korporasi; biaya belum mencakup seluruh biaya ekonomi yang diperlukan |
| BPS-HP-TAN-2025 | BPS, *Statistik Harga Produsen Pertanian Subsektor Tanaman Pangan, Hortikultura, dan Tanaman Perkebunan Rakyat 2025*, rilis 2026-04-24. https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html | Harga produsen bulanan per provinsi untuk kategori yang disurvei | Harga bukan biaya atau laba; cek varietas, grade, unit dan bentuk produk |
| BPS-HP-TERNAK-2025 | BPS, *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025*, rilis 2026-04-24. https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html | Harga produsen peternakan/perikanan bulanan di 38 provinsi | Pisahkan hidup, karkas, telur, susu, ikan tangkap dan hasil budidaya |
| BPS-SEP-TERNAK-2024 | BPS, *Hasil Survei Ekonomi Pertanian (SEP) 2024 — Subsektor Peternakan*, katalog 5301012, publikasi 05200.25001. https://www.bps.go.id/id/publication/2025/01/24/52f47865afe337fd047404a8/hasil-survei-ekonomi-pertanian-sep-2024-subsektor-peternakan.html | Struktur biaya usaha peternakan per strata usaha dan komoditas yang tercantum | Jangan campur UTP, UPB, UTL; tabel yang belum diekstrak tetap pending |
| BPS-POULTRY-COMPANY-2024 | BPS, *Statistik Perusahaan Peternakan Unggas 2024*, katalog 5304004, publikasi 05200.25009, rilis 2025-08-15. | Benchmark perusahaan unggas formal: produksi, biaya dan laba rata-rata pada basis tabel | Bukan peternak kecil; angka preliminary dan basis per ekor/tahun/siklus wajib dipertahankan |
| KEMENTAN-STATPERT-2025 | Kementan, *Statistik Pertanian 2025*. https://repository.pertanian.go.id/handle/123456789/29539 | Produksi, luas, populasi, perdagangan, konsumsi dan konteks sektoral | Produksi nasional bukan produktivitas unit usaha, biaya atau profit |
| KEMENTAN-HARGA-2025 | Kementan Pusdatin, *Statistik Harga Komoditas Pertanian Tahun 2025*. https://satudata.pertanian.go.id/ | Seri historis harga produsen nasional/provinsi; detail tabel ada di `KEMENTAN_2025_PRICE_BULK_EXTRACTION.md` dan `KEMENTAN_PROVINCE_PRICE_CROSSWALK.md` | Tabel historis sampai 2024 untuk sebagian seri; jangan dilabeli harga terkini |
| BAPANAS-PROD | Bapanas, dataset harga pangan produsen nasional dan provinsi. https://data.badanpangan.go.id/datasetpublications/3iw/rata-rata-harga-pangan-bulanan-produsen-nasional dan https://data.badanpangan.go.id/datasetpublications/u7t/rata-rata-harga-pangan-bulanan-produsen-provinsi | Observasi harga pangan per bulan dan stage yang ditetapkan metadata | Satuan khusus harus dijaga: Ayam Ras tercatat Rp/ekor hidup; sapi Rp/kg berat hidup |
| ESDM-HPM-HBA-ICP | ESDM/Ditjen Minerba/SKK Migas: HPM mineral, HBA batubara, ICP minyak, statistik produksi dan laporan perusahaan | Harga acuan/benchmark dan produksi sesuai kualitas/kontrak | Benchmark bukan otomatis realisasi mine-gate, netback, biaya atau laba |
| BPS-INDUSTRY | BPS statistik industri/manufaktur dan perdagangan luar negeri; tabel harus ditautkan per produk | Output industri, input, impor/ekspor dan struktur industri yang tercakup | Agregat industri bukan resep, yield atau HPP satu pabrik |

## 3. Snapshot bukti numerik yang sudah tercatat

Angka berikut adalah **observasi riset**. Simpan sumber, denominator dan statusnya; jangan menganggapnya harga game.

| Owner # | Komoditas/bentuk | Observasi | Biaya produsen per unit | Produktivitas / basis | Sumber persis | Status |
|---:|---|---:|---:|---|---|---|
| 3 | Padi — GKP | Rp5.760/kg | Rp3.590/kg | 46,35 ku/ha; nilai dan biaya total Rp/ha | BPS SEP 2024, Tabel 2.1, p.15 | parsial |
| 4 | Jagung — pipilan kering | Rp4.970/kg | Rp3.130/kg | 42,94 ku/ha; nilai dan biaya total Rp/ha | BPS SEP 2024, Tabel 2.2, p.16 | parsial |
| 5 | Cabai rawit — buah segar | Rp28.350/kg | Rp15.730/kg | 0,37 kg/m²; nilai dan biaya total Rp/ha | BPS SEP 2024, Tabel 2.7, p.21 | parsial |
| 6 | Bawang merah — umbi kering panen dengan daun | Rp20.630/kg | Rp11.620/kg | 0,73 kg/m²; nilai dan biaya total Rp/ha | BPS SEP 2024, Tabel 2.3, p.17 | parsial |
| 40 | Sawit — TBS/FFB | Rp2.120/kg | Rp1.060/kg | 12.437,86 kg/100 pohon; nilai dan biaya total per 100 pohon | BPS SEP 2024, Tabel 2.8, p.22 | parsial |
| 48 | Karet — lateks | Rp7.300/kg | Rp2.400/kg | 842,57 kg/100 pohon; nilai dan biaya total per 100 pohon | BPS SEP 2024, Tabel 2.9, p.23 | parsial |
| 1–2 | Kelapa segar generik | Rp2.650/kg | Rp1.110/kg | 6.072,41 kg/100 pohon; bukan per butir | BPS SEP 2024, Tabel 2.10, p.24 | parsial; tidak memisahkan Super/Biasa dan tidak mengganti benchmark owner |
| 25 | Telur ayam ras | Rp26.027/kg (Jan 2026) | belum ada padanan biaya yang cocok | harga output telur | Bapanas dataset nasional, Jan 2026 | harga parsial |
| 26 | Ayam ras hidup | Rp22.971/ekor hidup (Jan 2026) | belum ada padanan biaya yang cocok | per ekor; jangan ubah ke Rp/kg tanpa bobot hidup matching | Bapanas dataset nasional, Jan 2026 | harga parsial |
| 27 | Sapi hidup | Rp52.883/kg berat hidup (Jan 2026) | belum ada padanan biaya yang cocok | berat hidup; bukan karkas | Bapanas dataset nasional, Jan 2026 | harga parsial |
| 13 | Kedelai biji kering | Rp9.418/kg (Jan 2026) | belum ada padanan biaya yang cocok | biji kering | Bapanas dataset nasional, Jan 2026 | harga parsial |

Catatan: tabel di atas bukan seluruh observasi yang ada. Seri historis provinsi/nasional lain dipertahankan di dokumen bulk extraction dan audit. Snapshot hanya menampilkan jangkar yang telah dicocokkan secara eksplisit dalam register ini.

## 4. Matriks cakupan seluruh 60 item

Kode status:
- **PARSIAL** = ada satu atau beberapa observasi harga/produksi/biaya, belum lengkap.
- **PENDING** = belum ada bukti angka yang cukup dan cocok untuk membangun rentang stage.
- **FORM MISMATCH** = ada sumber untuk komoditas berdekatan tetapi bentuk/unit/grade belum cocok.
- **OWNER LOCK** = benchmark owner dilindungi; riset nasional hanya konteks terpisah.

| # | Komoditas owner | Fokus bukti mentah yang wajib dicari | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Status / sumber awal |
|---:|---|---|---|---|---|---|---|
| 1 | Kelapa Super | buah per butir, berat/buah, yield/pohon, grade, biaya panen | NULL | NULL | NULL | NULL | OWNER LOCK; BPS kelapa generik tidak memisahkan grade |
| 2 | Kelapa Biasa | buah per butir, berat/buah, yield/pohon, grade, biaya panen | NULL | NULL | NULL | NULL | OWNER LOCK; BPS kelapa generik tidak memisahkan grade |
| 3 | Padi | GKP/GKG, varietas, rendemen gabah-beras, biaya per ha, musim | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.1; Bapanas; Kementan |
| 4 | Jagung | pipilan kering vs jagung manis tongkol, kadar air, yield, FCR/feed | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.2; Bapanas |
| 5 | Cabai Rawit | buah segar, varietas, grade, produktivitas, susut | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.7; Bapanas |
| 6 | Bawang Merah | umbi, daun, curing, benih, susut simpan | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.3; Bapanas |
| 7 | Kentang | varietas, grade, benih, cold storage, susut | PARSIAL | NULL | NULL | NULL | BPS/Kementan historical price + BPS horti production |
| 8 | Tomat | varietas, grade, panen berulang, susut | PARSIAL | NULL | NULL | NULL | BPS horti production; producer price extraction pending |
| 9 | Ketela Rambat | varietas, umbi segar, yield dan musim | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price + production |
| 10 | Singkong | varietas, umur panen, pati, kadar air, yield | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price + production |
| 11 | Pisang | kultivar, sisir/tandan/kg, grade, pascapanen | PARSIAL | NULL | NULL | NULL | Harga generik; bukan otomatis Cavendish |
| 12 | Mangga | kultivar, musim, grade, susut | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price; cultivar split pending |
| 13 | Kedelai | biji kering, kadar air, mutu, yield, biaya | PARSIAL | NULL | NULL | NULL | Bapanas Jan 2026; Kementan/BPS historical |
| 14 | Pepaya | varietas, umur produktif, panen berulang, grade | PENDING | NULL | NULL | NULL | BPS horti source family |
| 15 | Kacang Tanah | polong vs biji kupas, kadar air, yield | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price; product form pending |
| 16 | Kubis/Kol | grade, berat kepala, altitude, susut | PARSIAL | NULL | NULL | NULL | BPS horti production |
| 17 | Wortel | washed/unwashed, grade, altitude, susut | PARSIAL | NULL | NULL | NULL | Kementan/BPS price table |
| 18 | Buncis | polong segar, grade, panen, yield | PENDING | NULL | NULL | NULL | Kementan/BPS price table; runtime ID missing |
| 19 | Timun | grade, ukuran, yield, susut | PARSIAL | NULL | NULL | NULL | BPS horti production; price extraction pending |
| 20 | Jambu Biji | varietas, grade, kg/buah, yield pohon | PENDING | NULL | NULL | NULL | BPS producer price / horti production |
| 21 | Bawang Putih | lokal/impor, umbi kering, grade, curing | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price; import split pending |
| 22 | Porang | umur/ukuran umbi, basah/chips/tepung, glucomannan | PENDING | NULL | NULL | NULL | Kementan + agronomy research; product stages separate |
| 23 | Jahe Merah | jahe merah vs jahe umum, segar/kering | PENDING | NULL | NULL | NULL | BPS/Kementan price + agronomy |
| 24 | Pisang Cavendish | kultivar Cavendish, export grade, carton/kg, reject | PENDING | NULL | NULL | NULL | Separate from generic banana #11 |
| 25 | Ayam Petelur | pullet/DOC, feed, FCR, laying rate, mortality, spent hen | PARSIAL | NULL | NULL | NULL | Bapanas egg price; BPS poultry company stats |
| 26 | Ayam Pedaging | DOC, feed/FCR, mortality, liveweight, carcass yield | PARSIAL | NULL | NULL | NULL | Bapanas per bird; BPS poultry company statistics |
| 27 | Sapi Potong | breeding/fattening, liveweight, ADG, feed, cycle | PARSIAL | NULL | NULL | NULL | Bapanas liveweight; BPS SEP UTP cattle |
| 28 | Sapi Perah | lactation, liters/day, fat/SNF, feed, culling | PARSIAL | NULL | NULL | NULL | BPS livestock/milk production; cost table pending |
| 29 | Kambing | breeding/meat, liveweight, age, feed, mortality | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical liveweight price |
| 30 | Lele | species/system, stocking, FCR, survival, harvest grade | PENDING | NULL | NULL | NULL | BPS fishery prices + aquaculture studies |
| 31 | Udang | vannamei species, size count, survival, FCR, pond system | PENDING | NULL | NULL | NULL | BPS fishery + aquaculture studies |
| 32 | Nila | pond/cage, stocking density, FCR, survival | PENDING | NULL | NULL | NULL | BPS fishery + aquaculture studies |
| 33 | Telur Bebek | telur/ekor/hari, feed, laying cycle, grade | PARSIAL | NULL | NULL | NULL | Production evidence; separate from live duck |
| 34 | Ikan Tuna | species, landed weight, grade, vessel fuel/crew/ice | PENDING | NULL | NULL | NULL | Capture fishery and BPS producer price |
| 35 | Ikan Bandeng | brackish pond, stocking, survival, feed, size | PENDING | NULL | NULL | NULL | BPS fishery + aquaculture studies |
| 36 | Ayam Kampung (Daging) | native breed, growth cycle, live/carcass yield | PARSIAL | NULL | NULL | NULL | Native chicken UTP/company evidence; not broiler proxy |
| 37 | Kopi Robusta | cherry/green bean/roasted, moisture, grade, recovery | PARSIAL | NULL | NULL | NULL | Kementan/BPS historical price; forms pending |
| 38 | Kopi Arabika | cherry/green bean/roasted, altitude, grade, recovery | PENDING | NULL | NULL | NULL | BPS plantation/trade |
| 39 | Kakao | wet/fermented dry bean, moisture, fermentation loss | PARSIAL | NULL | NULL | NULL | Kementan/BPS table 2.33; form pending |
| 40 | Sawit (TBS) | FFB grade, age, extraction rate, mill price formula | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.8; provincial pricing |
| 41 | Cengkeh | wet/dry flower, moisture, grade, tree age | PARSIAL | NULL | NULL | NULL | Kementan clove outlook; BPS producer prices |
| 42 | Pala (Biji) | fruit/seed/mace, wet/dry, moisture, recovery | PARSIAL | NULL | NULL | NULL | Kementan price/prod stats; product form pending |
| 43 | Vanili Kering | cured bean, moisture, grade, curing recovery | PENDING | NULL | NULL | NULL | BPS plantation + curing studies |
| 44 | Tebu | cane tonnage, Brix, pol, sugar recovery, mill payment | PENDING | NULL | NULL | NULL | BPS seasonal plantation + sugar industry |
| 45 | Teh Pucuk Basah | fresh leaf, plucking grade, factory recovery | PENDING | NULL | NULL | NULL | BPS plantation + factory data |
| 46 | Lada Putih | white pepper, moisture, grade, processing recovery | PENDING | NULL | NULL | NULL | BPS plantation/trade |
| 47 | Lada Hitam | black pepper, moisture, grade, processing recovery | PENDING | NULL | NULL | NULL | BPS plantation/trade |
| 48 | Karet (Lateks) | latex DRC, wet slab, dry rubber, recovery | PARSIAL | NULL | NULL | NULL | BPS SEP 2024 T2.9; latex ≠ thick rubber |
| 49 | Cokelat Olahan | cocoa liquor/powder/bar, recipe, packaging, yield | NULL | PENDING | PENDING | PENDING | BPS manufacturing + factory cost evidence |
| 50 | Gula Aren (Cair) | sap L, Brix, cooking recovery, fuel, packaging | PENDING | NULL | NULL | NULL | Kementan/technical and enterprise studies |
| 51 | Bijih Besi | ore grade, moisture, Fe content, recovery, mine gate | PENDING | PENDING | PENDING | PENDING | ESDM mineral stats/benchmark + company reports |
| 52 | Batu Bara | GAR/ADB, sulfur, ash, moisture, HBA, netback | PENDING | PENDING | PENDING | PENDING | ESDM HBA + production/company disclosures |
| 53 | Emas | ore grade, recovery, doré, refinery, bullion | PENDING | PENDING | PENDING | PENDING | ESDM + audited mining company disclosures |
| 54 | Nikel | laterite grade, moisture, HPM, ore/product route | PENDING | PENDING | PENDING | PENDING | ESDM HPM + company disclosures |
| 55 | Bauksit | Al2O3/SiO2, washed ore, recovery, freight | PENDING | PENDING | PENDING | PENDING | ESDM + refinery reports |
| 56 | Gas Alam Cair (LNG) | gas feed, liquefaction yield, energy, shipping | PENDING | PENDING | PENDING | PENDING | SKK Migas/ESDM + audited LNG disclosures |
| 57 | Minyak Mentah | API/sulfur, ICP, lifting, operating cost, netback | PENDING | PENDING | PENDING | PENDING | ESDM/SKK Migas + audited upstream disclosures |
| 58 | Plastik (Bahan Baku) | resin PE/PP/PVC/PET, grade, polymerization yield | NULL | PENDING | PENDING | PENDING | BPS industry + resin market evidence |
| 59 | Semen | clinker/cement, bag/bulk, fuel, power, freight | NULL | PENDING | PENDING | PENDING | BPS manufacturing + company reports |
| 60 | Tembaga | ore/concentrate/cathode, grade, recovery, smelting | PENDING | PENDING | PENDING | PENDING | ESDM + audited producer disclosures |

**Penting:** label PARSIAL di atas tidak menyatakan bahwa Tier 1 sudah lengkap. Label tersebut hanya menunjukkan ada bukti awal untuk satu atau beberapa variabel. Kolom Tier 2–4 tetap NULL sampai output, input, yield, biaya konversi dan harga stage yang sebanding diekstrak. Baris komoditas manufaktur/pertambangan harus dipecah menjadi node proses yang benar; jangan paksa semua item memiliki empat tingkat bila proses nyata tidak mendukungnya.

## 5. Struktur data mentah minimum untuk setiap observasi

Setiap observasi baru harus memiliki:
- `evidence_id`, `owner_commodity_id`, `process_node_id`, `source_id`;
- `publisher`, `publication_title`, `table`, `page`, `source_url`;
- `observation_date`, `publication_date`, `reference_period`;
- `geography_level`, `province`, `district`, `market_location`;
- `product_form`, `cultivar/species`, `grade`, `moisture_or_quality_basis`;
- `market_stage`, `value_raw`, `currency`, `unit`, `denominator`;
- `metric_type` (price/quantity/cost/yield/loss/capacity/consumption);
- `evidence_class`, `uncertainty_note`, `reconciliation_status`;
- `derived_formula` and `input_evidence_ids` if derived;
- `translation_status`, `approval_status`, `runtime_status`.

Raw source record must remain immutable. Derived values are separate records and must retain lineage to their inputs.

## 6. Translasi batas bawah–atas per Tier

Untuk setiap commodity/process node, translasi disusun sebagai empat keluaran terpisah:
- `research_observed_min/max`: hanya dari observasi yang comparable;
- `game_initial_anchor`: parameter game yang diputuskan/di-approve, tidak otomatis sama dengan rata-rata riset;
- `game_lower_bound/game_upper_bound`: hasil formula translasi yang eksplisit dan dapat diuji;
- `dynamic_price_state`: harga runtime yang bergerak karena supply-demand, kapasitas, stok, kualitas, logistik, kebijakan dan event.

Status awal:
- #3, #4, #5, #6, #40, #48: Tier 1 memiliki jangkar parsial dari BPS SEP 2024; belum cukup untuk mengesahkan batas bawah/atas game.
- #1–2: riset kelapa generik tidak boleh mengganti data owner; benchmark es kelapa immutable.
- #25–29, #33, #36: bukti harga/biaya berbeda-beda dan perlu dicocokkan menurut tipe usaha, output, denominator, serta siklus.
- #51–60: harga benchmark, nilai produksi, dan laporan perusahaan harus dipisah menurut node ore/feedstock/refined/manufactured; belum ada rentang Tier yang disahkan.
- Semua Tier 2–4 yang tidak memiliki input-output dan biaya konversi matching: **NULL / butuh riset lanjutan**.

Jangan memasukkan nilai NULL sebagai default runtime. Engine hanya boleh menerima record yang lolos gate translasi dan approval.

## 7. Urutan pekerjaan berikutnya

1. Ekstrak penuh tabel BPS 2025 harga produsen dan tabel Kementan provinsi per baris, dengan periode, wilayah, unit, stage, bentuk produk dan grade.
2. Lengkapi biaya/yield UTP/UPB/UTL untuk komoditas pertanian dan peternakan yang tercakup; jangan gabungkan strata.
3. Lengkapi akuakultur/tangkap, perkebunan khusus, pertambangan dan manufaktur dengan sumber primer per node.
4. Susun value chain Tier 1–4 untuk setiap owner row, termasuk conversion yield, by-product, loss, labor, capacity, capex, depreciation, freight, tax dan inventory.
5. Baru hitung observed ranges yang comparable dan ajukan translasi game per node untuk approval.
6. Jalankan audit silang dengan `COMMODITY_60_BULK_AUDIT.md`, `COMMODITY_60_BULK_DATA_REGISTER.md`, dan runtime crosswalk; tidak ada promosi runtime sebelum gate.

## 8. Dokumen rujukan

- Audit bukti: `COMMODITY_60_BULK_AUDIT.md`
- Register ekstraksi: `COMMODITY_60_BULK_DATA_REGISTER.md`
- Katalog owner ↔ runtime: `../../03-economic-translation/COMMODITY_INVENTORY_CROSSWALK.md`
- Protokol riset → harga game: `../../03-economic-translation/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md`
- Akuntansi unit usaha: `../../04-economic-models/UNIT_ECONOMICS_AND_BUSINESS_MODEL_CONTRACT.md`
- Statistik harga Kementan: `../official-statistics/KEMENTAN_2025_PRICE_BULK_EXTRACTION.md`
- Crosswalk harga provinsi Kementan: `../official-statistics/KEMENTAN_PROVINCE_PRICE_CROSSWALK.md`
