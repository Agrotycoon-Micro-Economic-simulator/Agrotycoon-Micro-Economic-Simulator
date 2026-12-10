# Audit Intake DOCX Library — Harga Komoditi, Data Game, Data Peternakan dan Pertanian

Status: source-preservation audit; not approved runtime data
Audit date: 2026-12-10
Library folder: /Agrotycoon file blueprint/

## 1. Dokumen yang diperiksa

| Dokumen | Halaman | Fungsi awal | Perlakuan |
|---|---:|---|---|
| harga komoditi.docx | 45 | Rantai nilai, biaya, hasil dan margin komoditas | Pertahankan sebagai sumber desain/hipotesis; audit angka sebelum translasi. |
| data game.docx | 223 | Blueprint game lintas domain: aset/lahan, kredit, payroll, NPC/pasar, pemerintah/fiskal, stabilisasi harga/inflasi, politik/tender, rumah tangga, skill/R&D, waktu, monetisasi, backend/security/analytics | Audit terdahulu yang menyebut 17 halaman tidak sesuai dengan file Library versi 1 yang terbaca sekarang. Audit 223 halaman masih parsial; jangan menyatakan seluruh blueprint telah diperiksa. |
| data peternakan dan pertanian.docx | 17 | Data 20 kelompok komoditas pertanian, peternakan, perikanan dan produk turunan | Sudah ada audit halaman demi halaman terpisah; angka tetap memerlukan verifikasi sumber primer dan rekonsiliasi. |

## 2. Klasifikasi wajib untuk setiap angka

1. Empirical official — tabel resmi BPS/Kementan/Bapanas/KKP/ESDM dengan halaman, periode, unit, wilayah dan denominator terverifikasi.
2. Audited company — laporan keuangan auditan dan catatan laporan perusahaan yang menyebut entitas/periode/mata uang.
3. Peer-reviewed / academic case study — jurnal dengan lokasi, sampel, metode, tahun, skala usaha dan basis biaya.
4. Owner-supplied actual benchmark — hanya untuk usaha owner yang dinyatakan immutable.
5. Scenario assumption — angka asumsi/simulasi; bukan fakta empiris.
6. Unverified secondary — media/blog/kutipan tanpa tabel primer atau metodologi.
7. Derived calculation — formula dengan semua input dan unit tercatat.
8. Conflict / arithmetic exception — nilai yang tidak konsisten; jangan diselaraskan diam-diam.

## 3. Temuan kritis dari harga komoditi.docx

### 3.1 Ayam pedaging dan pemotongan

Dokumen memuat skenario peternak menjual livebird, pedagang membeli livebird lalu memotong, dan pedagang makanan menjual porsi serta produk sampingan. Ini harus menjadi entitas terpisah:
- Peternak: DOC/grower, pakan, obat/vaksin, mortalitas, bobot hidup, penjualan livebird.
- RPH/pemotong: pembelian livebird, biaya potong/handling, susut, yield karkas/fillet, by-product dan penjualan.
- Pedagang makanan: bahan baku, porsi, bahan pelengkap, tenaga kerja, energi, sewa dan penjualan makanan.

Parameter contoh seperti 25.000 ekor, mortalitas 2%, bobot 2 kg, FCR 3, yield fillet 70%, harga Rp36.000/kg livebird dan Rp90.000/kg fillet adalah parameter skenario pada contoh tersebut, bukan hasil survei yang terbukti.

Pemeriksaan aritmetika: 24.500 ekor × 2 kg × Rp36.000/kg = Rp1.764.000.000. Namun, total biaya pakan memakai 25.000 × 1,5 kg × Rp14.000 = Rp525.000.000; hubungan 1,5 kg pakan/ekor dengan FCR 3 dan bobot panen 2 kg belum dijelaskan (bobot awal dan pertambahan bobot tidak dicantumkan). Status: scenario assumption; konsistensi biologis pending.

Dalam skenario pedagang, alokasi 60% ayam utuh + 40% bahan fillet, lalu yield fillet 70%, ditambah kepala/ceker/jeroan dengan proporsi 25% berat, perlu diuji neraca massa. Produk sampingan harus berasal dari bobot yang tidak sudah dialokasikan ke produk utama; jangan menghitung massa yang sama dua kali. Pendapatan sampingan juga memerlukan biaya penanganan/pemrosesan.

### 3.2 Padi, jagung, cabai dan rantai nilai

- Padi: konversi gabah → beras → nasi harus memisahkan GKP/GKG, rendemen, kadar air, susut, mutu, dan ukuran porsi. Angka 1 liter beras ≈ 0,753 kg dan 1 liter → 8 porsi adalah asumsi skenario sampai sumber/ukuran diverifikasi.
- Jagung: contoh memakai tongkol basah, kg tongkol, tongkol per kg, dan jagung pipilan kering. Bentuk ini tidak boleh digabung. Produktivitas 15 ton/ha tongkol basah belum memiliki rujukan primer di halaman terkait.
- Cabai: rentang harga petani Rp2.500–Rp50.000/kg dan HPP Rp10.000–Rp20.000/kg tidak memiliki pasangan periode/wilayah/grade memadai. Jangan jadikan floor/ceiling nasional.
- Margin pedagang dan restoran: omzet produk olahan harus dikurangi semua input, tenaga kerja, utilitas, kemasan, susut, sewa, penyusutan, distribusi dan pajak sesuai ruang lingkup. Jika hanya biaya beras yang dikurangi, hasilnya bukan laba bersih restoran.

### 3.3 Dokumen data game.docx — 223 halaman; audit parsial

**Koreksi versi sumber:** file Library yang diperiksa adalah `data game.docx`, version 1, 337.149 byte, dengan penanda halaman 1/223. Catatan lama yang menyebut 17 halaman adalah salah hitung/salah identifikasi dokumen dan tidak boleh dipakai sebagai bukti audit lengkap. Dokumen `data peternakan dan pertanian.docx` yang berjumlah 17 halaman adalah file berbeda.

Pemeriksaan langsung pada halaman 1–17, 22–25, 39, 50, 64, 71, 102, 109–116, 123–124, 155–156, 183–187, 192, 199, 202, dan 215–218 menunjukkan bahwa dokumen bukan hanya katalog harga. Ia merupakan blueprint iteratif lintas sistem. Daftar berikut adalah inventaris temuan parsial, bukan audit penuh 223 halaman:

| Halaman | Blueprint/konsep yang ditemukan | Target engine / kontrak | Perlakuan saat ini |
|---|---|---|---|
| 1–2 | Investasi lahan pertanian/peternakan, tambang, sewa toko, harga progresif dan aset | Asset/property valuation, capex, depreciation, rent and ownership ledger | Scenario assumption; harga game dan mata uang perlu approval, bukan harga pasar empiris |
| 3–5 | Pinjaman 100 tenor, syarat minimum, biaya administrasi, grade kredit dan persentase agunan | Credit/loan engine, collateral valuation, debt ledger, cashflow trigger | Scenario assumption; konflik unit/tenor dan kemampuan bayar perlu rekonsiliasi |
| 5–7 | Gaji berdasarkan profit tier, jabatan profesional dan syarat skill | Labor market, wage formation, payroll and skill gate | Scenario assumption; basis profit, periode gaji dan relasi upah-produktivitas harus diuji |
| 7–9 | Hybrid SQL/NoSQL, 5 juta NPC, demand bulanan, raw material price, current_inflation_rate | Population aggregate, NPC representative agents, market demand, price/index schema, persistence | Desain database; 5 juta NPC adalah spesifikasi lama dan tidak otomatis sama dengan target populasi owner terkini |
| 10–12 | Anti-deflasi: pemerintah membeli surplus; floor HPP+2%; laporan penerimaan/pengeluaran; korupsi 0–5% dan baseline 2% | Market stabilizer, public inventory, fiscal budget, corruption/audit ledger | Proposal desain; floor HPP+2% dan tarif korupsi belum boleh menjadi parameter runtime tanpa keputusan/validasi |
| 13–14 | Polisi, tentara, preman, iuran keamanan, pajak, denda dan kerugian aset | Institutional/risk engine, public safety expenditure, fines and asset-loss accounting | Proposal desain; perlu batas hukum, biaya, trigger dan audit trail |
| 15–17 | Donasi Presiden, friendship points, tender nasional, proyek pabrik, ekspor pemerintah, stimulus, penalti | Political influence, procurement/tender, government projects, trade and fiscal transmission | Proposal desain; akses, biaya, reward, real-time/game-time dan fairness perlu keputusan |
| 22–25 | 25 skill, kategori pertanian/industri/keuangan/keluarga/manajemen/minigame, efek produktivitas | Skill/R&D engine, productivity modifiers, research costs and unlock graph | Proposal desain; efek persentase harus punya cap, stacking order dan test anti-double-count |
| 39 | Rewarded ads untuk percepatan tanam/ternak/R&D, pinjaman mikro, emotional ads | Ad reward configuration and monetization service | Desain monetisasi; jangan implementasikan sebelum kebijakan monetisasi owner dan platform disetujui |
| 50 | Corporate Wallet vs Personal Wallet, dividen/gaji pribadi, biaya hidup dan utang pribadi berbunga | Entity accounting, household ledger, dividend/payroll and personal credit | Konsep penting untuk pemisahan akuntansi; suku bunga 5% per 24 jam game adalah usulan, bukan parameter terverifikasi |
| 64, 71 | Satu tahun game = 90 menit real time; skala biaya/panen/riset; stamina dan reward loop | Central game clock, calendar, tick scheduler, period close | Proposal waktu perlu rekonsiliasi dengan aturan 1 hari = 3 detik di halaman 102 dan konfigurasi halaman 217 |
| 102, 109–111 | GAME_TICKS/time_service, server authority, immutable logs, payroll/tender concurrency, anti-fraud, cap korupsi | Deterministic scheduler, backend authority, fraud/security controls, audit log and queue | Desain teknis; perlu disesuaikan dengan arsitektur runtime repository, bukan copy pseudocode |
| 116 | DAU/MAU, D1/D7/D30/D90, ARPDAU, ARPPU, ad watch, fill rate dan A/B tests | Analytics/event instrumentation and experiment registry | KPI proposal; angka prediksi retensi/revenue tanpa data eksperimen bukan bukti |
| 123–124 | Event-triggered ads, reward adaptif, batas NPC visual dan optimasi background | Monetization controls, NPC virtualization, performance budgets | Proposal; reward adaptif harus punya batas untuk mencegah inflasi currency |
| 155–156 | Bank desa: deposito, kredit mikro, kredit negara, gagal bayar; korupsi hard cap Rp500 juta/coin per bulan | Banking balance sheet, deposits/loans/default, government corruption control | Proposal; deposito adalah liabilitas, pinjaman adalah aset/piutang; cap harus ditetapkan dalam unit dan periode yang konsisten |
| 183–187 | Sekolah nasional, buff produksi, pajak sekolah, maintenance dan coin sink untuk stabilisasi | Human capital/education, productivity, fiscal sink, inflation/coin-supply control | Proposal; persentase 5–10%, 10%, 5%, 3%, 2% berbeda antarbagian dan tidak boleh dijumlahkan tanpa definisi basis |
| 192, 199 | Kontrak pasokan antar pemain/NPC, harga flat, Tier 1–4 dan kuantitas harian | Contract market, supply-chain commitments, delivery, default and price transmission | Proposal; kontrak flat-price perlu risiko indeksasi, volume, mutu, keterlambatan dan settlement |
| 202 | Pajak sekolah 10%, pajak kontrak 5%, maintenance industri 5%, event sink | Fiscal/coin-sink engine and macro money-flow reconciliation | Proposal; tarif bersifat iteratif dan belum menjadi keputusan runtime |
| 215–218 | Softcap korupsi 400 juta, hardcap 500 juta, market stabilizer HPP+2%, ads config, test plan dan config JSON | Government stabilizer, anti-corruption controller, CI and economy invariants | Blueprint/pseudocode; belum menjadi implementasi repository dan belum lolos simulasi |

#### Konflik dan batas interpretasi yang ditemukan

1. **Skala populasi:** halaman 7–9 dan bagian berikutnya memakai 5 juta NPC. Ini tidak otomatis menggantikan arahan owner yang lebih baru untuk populasi agregat nasional; desain statistik penduduk dan jumlah agen aktif harus dipisahkan.
2. **Skala waktu:** halaman 64/71 menyebut 1 tahun game = 90 menit real; halaman 102 menyebut 1 hari = 3 detik; konfigurasi contoh halaman 217 juga memuat `year_minutes=90`, `day_seconds=3`, dan `month_real_minutes=7.5`. Ketiganya tidak dapat dipakai bersama sebelum definisi jumlah hari/bulan game disepakati dan diuji.
3. **Inflasi dan stabilisasi:** `current_inflation_rate` hanya muncul sebagai field rancangan tabel pada halaman 9. Halaman 10 mengaitkan permintaan > suplai dengan inflasi, sedangkan halaman 183–187/202 membahas coin sink. Belum ada definisi indeks, basket, bobot, periode dasar, atau formula transmisi yang lengkap.
4. **Pemerintah/fiskal:** halaman 11 menyebut korupsi 0–5% dengan 2% sebagai baseline; halaman 156 menyebut hard cap 500 juta; halaman 215 menyebut soft cap 400 juta dan hard cap 500 juta. Basis uang, penerimaan, periode dan urutan enforcement perlu dipastikan.
5. **Floor price:** HPP+2% muncul sebagai usulan anti-deflasi pada halaman 10–12 dan 215–218. Ini bukan bukti bahwa semua komoditas mempunyai HPP terverifikasi atau bahwa floor seragam layak diterapkan.
6. **Currency/time:** 1 Coin = Rp1.000, tenor 100 bulan game, bunga pribadi 5% per 24 jam game, dan kalender game dipakai dalam konteks berbeda; konversi dan basis periodenya belum konsisten.
7. **Iterasi dokumen:** label “final” berulang pada halaman berbeda tetapi disertai angka/aturan berbeda. Urutan halaman saja tidak membuktikan keputusan terakhir. Owner decision register dan persetujuan eksplisit mengalahkan klaim “final” di teks.

Tidak ada angka dari bagian ini yang dipromosikan menjadi runtime. Semua usulan dicatat sebagai `scenario_assumption` atau `conflict_arithmetic_exception` sampai sumber, unit, periode, keputusan dan test lengkap.

Risiko:
- Harga sapi/kg hidup tidak boleh dibandingkan dengan harga karkas/kg.
- Telur/kg/bulan harus cocok dengan hen-day production, berat telur, pakan dan jumlah ayam produktif.
- Susu/liter memerlukan mutu, kadar lemak, tingkat koperasi/pabrik dan periode.
- Biaya per 100 ekor/siklus tidak boleh dibandingkan dengan biaya per kg tanpa output saleable.
- Angka BEP dan margin tidak dapat diterima tanpa rincian biaya dan formula lengkap.

Seluruh angka tersebut dipertahankan sebagai scenario/unverified until source reconciliation; jangan dihapus dan jangan diimpor ke runtime.

## 4. Data perusahaan nyata dan akuntansi

Benchmark perusahaan harus berasal dari laporan auditan, dengan nama badan hukum, cakupan konsolidasi, tahun buku, mata uang/skala, opini auditor, segmen, eliminasi intra-grup, penjualan neto, HPP, persediaan, bahan baku, tenaga kerja, overhead, aset biologis, capex, depresiasi, utang, bunga, pajak dan arus kas.

Margin grup bukan margin satu komoditas. Laba usaha, laba bersih, arus kas, laba peternak per siklus dan laba pedagang per batch adalah metrik berbeda.

## 5. Aturan translasi ke engine

Tidak ada data dari DOCX yang boleh langsung ditulis ke data/real_economic_data.js, js/commodities.js, js/market_prices.js, js/production_tiers.js atau modul runtime lain hanya karena tabelnya lengkap.

Setiap record staging wajib menyertakan source_doc, page_or_section, record_id, actor_id, business_activity, market_stage, production_tier, commodity_id, product_form, grade, region, period, value, unit, denominator, evidence_class, formula, input_record_ids, uncertainty, validation_status, approval_status, runtime_status dan target_engine_field.

Jika data tidak ada, simpan missing status. Jangan membuat angka pengganti atau interpolasi tanpa persetujuan owner.

## 6. Sumber resmi pembanding yang ditemukan

- BPS SEP 2024 tanaman pangan/hortikultura/perkebunan: https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html
- BPS SEP 2024 peternakan: https://www.bps.go.id/id/publication/2025/01/24/52f47865afe337fd047404a8/hasil-survei-ekonomi-pertanian--sep--2024-subsektor-peternakan.html
- BPS Statistik Harga Produsen Pertanian 2025 tanaman pangan/hortikultura/perkebunan rakyat (rilis 24 Apr 2026): https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html
- BPS Statistik Harga Produsen Pertanian 2025 peternakan/perikanan (rilis 24 Apr 2026): https://www.bps.go.id/assets/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html
- BPS Statistik Perusahaan Peternakan Unggas 2024: https://www.bps.go.id/id/publication/2025/08/15/64e7d72b5b7a74cb36e02ee6/statistik-perusahaan-peternakan-unggas-2024.html
- BPS produksi padi per provinsi 2025: https://www.bps.go.id/id/statistics-table/3/WmpaNk1YbGFjR0pOUjBKYWFIQlBSU3MwVHpOVWR6MDkjMw%3D%3D/luas-panen--produktivitas--dan-produksi-padi-menurut-provinsi.html
- Bapanas panel harga produsen: https://datanonkom.pertanian.go.id/master/harga/panel?level=1

Penemuan publikasi tidak sama dengan ekstraksi seluruh tabel. Setiap angka baru harus ditautkan ke tabel/halaman dan diuji satuannya.

## 7. Status audit

- harga komoditi.docx: 45 halaman; audit semantik dan pemeriksaan aritmetika awal tersedia; ekstraksi terstruktur seluruh halaman masih belum selesai.
- data game.docx: 223 halaman; audit 2026-12-10 sebelumnya hanya mencakup ringkasan terbatas dan salah mencatat 17 halaman. Pemeriksaan baru bersifat parsial pada halaman/rentang yang disebut di atas; audit penuh 223 halaman masih terbuka.
- data peternakan dan pertanian.docx: 17 halaman; audit halaman demi halaman 20 kelompok tersedia pada `LIBRARY_DATA_PETERNAKAN_PERTANIAN_PAGE_AUDIT.md`; verifikasi sumber primer dan rekonsiliasi angka masih terbuka.
- Tidak ada isi Library yang dihapus/diubah dan tidak ada angka DOCX yang dipromosikan menjadi runtime.
