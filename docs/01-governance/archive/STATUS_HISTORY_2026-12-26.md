# Archived status snapshot — 2026-12-26

This file preserves the full pre-compaction content of `docs/01-governance/STATUS.md` before it was reduced to the single-entry status contract. No historical checkpoint or detail is discarded.

---

---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-26
latest_code_test_sha: 0968f761edabc496fa1ab61bd2d22df5366f1f25
latest_research_data_sha: 0968f761edabc496fa1ab61bd2d22df5366f1f25
latest_ci_run_id: 51905829116
latest_ci_result: success_exact_sha
latest_commit_report: docs/01-governance/commit-reports/2026-12-26-kementan-consumer-price-tables-5-1-to-5-5.md
---

# Agrotycoon — status snapshot

## 0. Latest verified checkpoint — 2026-12-26

- Active branch: `feat/production-tier-taxonomy`. Current branch HEAD and exact-SHA-tested code/test SHA: `0968f761edabc496fa1ab61bd2d22df5366f1f25`.
- Exact-SHA GitHub Actions run `51905829116`: SUCCESS. All 20 configured workflow steps passed, including Node regression, registry schema/runtime tests, standalone suites, browser smoke and E2E.
- Research registry: schema v1.4.0, 77 source records / 0 recipes. Kementan consumer-price Tables 5.1–5.5 are transcribed for historical 2020–2024 observations; Tables 5.2–5.5 retain 38 provincial rows per table, national totals, original product forms, units and NULLs.
- Kementan observations are consumer-stage historical prices sourced from BPS, not producer/farmgate prices, current quotes, owner transactions, or automatic game-price inputs. Kacang hijau remains unmapped; beras is not aliased to raw padi; jagung pipilan and kedelai remain consumer-stage observations. NTT soybean 2024 Rp2.078/kg / -88,94% is preserved and flagged for independent cross-check.
- All Kementan claims remain `research_only`, except the NTT soybean anomaly disclaimer (`blocked`). No price anchor, HPP, floor/ceiling, recipe, physical conversion, or runtime market quote was changed.
- Evidence coverage remains 60/60 price rows and 60/60 annual production rows. This is not 60/60 completed economic models: translationReady remains 0/60 and complete validated Tier 1–4 models remain 0/60.
- Current data gaps: AT-040 remaining Kementan consumer-price Tables 5.6–5.47; AT-041 direct official-PDF verification for BPS Indikator Pertanian 2024; AT-042 numeric extraction of BPS 2025 producer-price tables; AT-043 timestamped video/social transcript verification.
- D-001 coconut benchmark remains immutable; D-009 null/proxy/fallback gate remains active. The 2020–2024 Kementan tables are historical observations, not "2025 prices"; BPS 2025 producer-price extraction is a separate task.

## 1. Prioritas dan aturan kerja

Prioritas aktif adalah mematangkan data ekonomi, kontrak, dan integrasi engine yang sudah ada sebelum memperluas gameplay/UI. Tidak membuat engine tandingan atau mengganti arsitektur tanpa persetujuan owner.

- Riset adalah bukti dasar; parameter game adalah hasil translasi terpisah, bukan salinan harga riset.
- Fakta empiris yang tidak diketahui tetap `null`. Jangan mengarang angka, supplier, dokumen transaksi, konversi fisik, resep, yield, FCR, HPP, biaya mesin, atau harga.
- Pisahkan official observation, owner business record, derived indicator, technical demonstration, secondary claim, scenario assumption, dan game parameter.
- Semua promosi runtime wajib melalui approval, decision-scope, source/claim lineage, unit, periode, dan test yang tepat. `active` pada DECISIONS bukan izin runtime.
- Jangan mengubah ID, acceptance criteria, atau persentase TODO tanpa bukti penyelesaian. TODO.md adalah satu-satunya register progres.
- Es kelapa D-001 permanen: kelapa obat Rp13.000/butir; 1 kelapa menjadi 4 gelas; es kelapa Rp5.000/gelas all-in termasuk cup/plastik, gula merah, es, dan tenaga kerja; upah panen Rp500/butir komponen HPP terpisah. Jangan kalibrasi ulang dengan harga nasional.
- `peta.html` dan `js/map_engine.js` di luar scope aktif.

## 2. Checkpoint source/test terverifikasi



- Branch: feat/production-tier-taxonomy.

- Latest verified code/test SHA: dc34155e9bd0b1653d190703cb55ae6d05e5b281.

- Exact-SHA GitHub Actions run: 51892929450, conclusion success; all 20 configured steps passed, including market/NPC/accounting, Library staging, government document registry/integrity/reconciliation, approval resolver, inflation, fiscal ledger/adapter, benchmark guards, standalone Node suites, browser smoke and E2E.

- Registry v1.4.0: 73 source records / 0 recipes. No recipe or runtime price promotion.

- The historical sections below preserve earlier checkpoints; their old source counts and CI run IDs are not the current state.

## 2A. Translasi riset struktur biaya peternakan 2024

- Sumber: Kementan Ditjen PKH Renstra 2025–2029, Tabel 3 halaman tercetak 30, dengan sumber tabel BPS SEP 2024.
- Delapan profil sumber dipertahankan: sapi potong, sapi perah, kerbau, babi, kambing, domba, itik petelur, ayam ras pedaging.
- Enam profil terhubung ke katalog 60 komoditas: sapi potong, sapi perah, kambing, domba, ayam pedaging, dan bebek (dengan peringatan bentuk produk: itik petelur bukan harga telur per kg atau biaya itik hidup). Kerbau dan babi tetap profil sumber tanpa alias runtime.
- AgroUnitEconomics.allocatePublishedCostStructure membagi total biaya yang diberikan menjadi komponen sesuai persentase sumber. Output adalah preview turunan, bukan biaya nominal empiris baru dan bukan izin runtime.
- Selisih jumlah komponen kambing (100,11%), sapi perah (100,01%), kerbau (100,01%), dan babi (99,99%) tidak dinormalisasi. Konflik pakan domba 55,75% pada tabel vs 55,77% pada narasi dipertahankan.
- Registry riset bertambah menjadi 41 source records; recipe tetap 0. Tidak ada harga, HPP, resep, yield, atau nilai runtime yang dipromosikan.

## 2B. Translasi sensus perusahaan peternakan BPS 2024

- Sumber angka rinci: Newsletter Pusdatin Kementan Edisi Februari 2026, halaman tercetak 6–7, yang merangkum sensus BPS 2025 untuk kondisi usaha tahun 2024. Publikasi primer BPS: Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2024.
- Data tersimpan terpisah dari SEP 2024 karena populasi observasinya adalah perusahaan peternakan berbadan hukum, bukan peternak rumah tangga.
- Ringkasan: 212 perusahaan aktif, 15 tidak aktif, 227 total; 209 usaha budidaya; 6.116 pekerja. Jumlah fokus budidaya per spesies adalah aktivitas perusahaan dan tidak mutually exclusive.
- Data struktur biaya tersedia untuk kategori perusahaan sapi dan kambing; profil sapi dipetakan secara kontekstual ke sapi potong karena kategori sensus mencakup sapi potong dan tidak mencakup sapi perah. Profil kambing dipetakan langsung.
- Profil sapi: konsentrat 35,69%; hijauan 20,90%; upah 14,01%; pakan lain 13,06%; BBM 1,90%; listrik/air 1,14%; obat 4,93%; lainnya 8,37%.
- Profil kambing: upah 52,18%; konsentrat 15,32%; hijauan 10,10%; pakan lain 17,08%; BBM 1,92%; listrik/air 1,63%; obat 1,21%; lainnya 0,56%.
- Nilai rupiah pertambahan bobot per ekor/tahun tidak diperlakukan sebagai pertambahan bobot fisik kg. Nilai Rp1,13 juta yang tidak diberi label spesies tetap unassigned.
- Registry bertambah menjadi 42 source records; recipe tetap 0. Semua klaim tetap research_only. Allocator hanya menghasilkan preview turunan dan runtimeEligible:false.
## 2C. Pembaruan jumlah perusahaan peternakan BPS tahun data 2025

- Publikasi primer: BPS, *Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2025*, rilis 15 Juli 2026; tabel resmi jumlah perusahaan menurut badan hukum/usaha.
- Tabel mencatat 200 perusahaan: PT/CV/Firma 187, BUMN 3, koperasi 2, yayasan 8. Tanda pisah pada perorangan/lainnya dipertahankan sebagai null/tidak dilaporkan, bukan nol.
- Dataset terpisah dari sensus 2024. Modul `AgroLivestockCostStructure.enterpriseCensus2025` dan `REAL_ECONOMIC_DATA.livestockEnterpriseCensus2025` mengekspose indikator konteks; crosswalk menyediakan ringkasan global.
- Tabel ini tidak menyediakan status aktif, kegiatan budidaya/pembibitan, spesies, output, biaya per unit, yield atau harga. Field tersebut tetap null; tidak ada pembagian biaya/produksi dengan 200 untuk membuat unit economics.
- Semua klaim tetap research_only; runtimeEligible:false; gamePriceTranslationAllowed:false. Tidak ada parameter harga/HPP/recipe/runtime yang dipromosikan.
- Exact-SHA CI run 51779087045 pada 808fd6de0df8706f1284523f31a794b8c21aa84c sukses; seluruh 20 langkah utama (termasuk suite standalone, browser smoke dan E2E) serta langkah setup/cleanup lulus.


## 2D. BPS company-level livestock cost baseline 2023

- Publikasi BPS *Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2023*, Volume 14 (2024), Nomor Publikasi 05200.2307, Katalog 5303007. Observasi tahun 2023, pengumpulan 2024; tabel biaya diberi status angka sementara/provisional.
- Tabel 3.9: total pengeluaran nasional Rp2.473.816,46 juta. Komponen: upah 340.798,14; BBM/pelumas 36.195,65; listrik/air 22.776,34; pakan 1.685.527,29; obat 25.892,81; lainnya 362.626,24 (semua juta rupiah). Jumlah komponen Rp2.473.816,47 juta; selisih Rp0,01 juta terhadap total terbitan dipertahankan.
- Tabel 3.8: pakan hijauan 528.772,38; konsentrat 908.761,52; pakan lain 247.993,39 juta rupiah.
- Tabel 3.6–3.7: 5.717 pekerja (4.499 tetap, 1.218 honorer); upah total 340.798,14 juta rupiah.
- Diintegrasikan sebagai konteks agregat nasional ke modul livestock existing dan global crosswalk; tidak dipetakan ke komoditas karena tidak ada unit cost spesifik komoditas. Semua klaim research_only; tidak ada HPP/recipe/yield/harga/runtime.
- Data 2023 provisional, ringkasan 2024, dan legal-form count 2025 tidak dijadikan satu tren pertumbuhan tanpa rekonsiliasi denominator/cakupan. Ekstraksi publikasi penuh ternak besar/kecil 2025 masih terbuka; perpustakaan digital BPS menyatakan akses softcopy melalui akun PST/SSO BPS, sedangkan mirror publik yang ditemukan belum dapat dibuka. Jangan mengisi tabel biaya, tenaga kerja, atau populasi dari tabel jumlah perusahaan.

## 2E. Metadata metodologi BPS untuk sensus perusahaan tahun referensi 2024

- Metadata primer SIRUSA BPS ID #79168 menjelaskan kegiatan tahun 2025 dengan periode referensi 2024; jangan salah menganggapnya metadata untuk publikasi tahun data 2025 yang dikumpulkan 2026.
- Metode pencacahan lengkap, tahunan, longitudinal panel; cakupan seluruh Indonesia; unit pengumpulan dan analisis usaha/perusahaan; tingkat penyajian nasional dan provinsi.
- Variabel meliputi pekerja tetap/honorer, upah, mutasi ternak, populasi, penggemukan, pembibitan, nilai pertambahan bobot, penerimaan lain, dan penggunaan input produksi.
- Definisi pengeluaran pakan mengacu pada nilai pakan yang dibeli dan benar-benar digunakan/diberikan ke ternak selama tahun referensi, bukan sekadar pembelian stok. Data mikro tercatat tidak tersedia untuk publik.
- Diintegrasikan sebagai metadata metodologi pada modul livestock dan global crosswalk. Semua klaim research_only; tidak ada promosi harga/HPP/runtime.

## 2F. BPS enterprise sapi perah — tahun referensi 2025

- Publikasi primer BPS *Statistik Perusahaan Peternakan Sapi Perah 2025*, Volume 26, Publikasi 05100.26016, Katalog 5303008; observasi 2025, dikumpulkan 2026. PDF lengkap berhasil diakses melalui salinan mirror yang memuat imprint/hak cipta BPS dan dicocokkan dengan halaman publikasi resmi BPS.
- Tabel 3.1 membedakan 34 perusahaan aktif dan 1 tidak aktif (35 tercacah); tabel badan hukum mencatat 34 perusahaan. Jangan menyamakan jumlah pada tabel ini dengan 35 perusahaan yang tercacah pada Tabel 3.1. Jangan menyamakan kedua denominator. Kegiatan utama: 1 pembibitan, 27 budidaya, 6 pengumpulan; 7 perusahaan juga mengumpulkan susu.
- 1.816 pekerja; stok 38.060 ekor (36.886 betina); produksi susu 169.204.116 liter; produktivitas 26,53 liter/betina produktif/hari; durasi 280,65 hari. Alokasi produksi: 127.162.953 L dijual, 31.792.388 L diolah sendiri, sisanya untuk anak ternak, gratis, rusak/dibuang.
- Penerimaan Rp2.057.038,74 juta; biaya Rp876.060,51 juta; laba terbitan Rp1.180.978,22 juta. Biaya pakan Rp606.160,24 juta (69,19%); upah Rp92.707,77 juta (10,58%). Selisih aritmetika laba Rp0,01 juta dan gap rekonsiliasi agregat-provinsi dipertahankan.
- Modul existing dan crosswalk global diperbarui; bukti ditempelkan pada baris `sapi_perah`. Registry menjadi 45 sumber / 0 resep. Semua klaim research_only; tidak ada harga susu, HPP, resep, yield, FCR, atau runtime yang dipromosikan.
- Exact-SHA workflow run `51786256037` lulus pada code/test SHA `7169face89f00e64482731e520de76a336730627`; semua langkah terkonfigurasi lulus, termasuk seluruh Node regression, registry validation, browser smoke dan E2E.

## 2G. BPS perusahaan ternak besar/kecil — tabel status permodalan 2025

- Tabel Statistik BPS *Jumlah Perusahaan Peternakan Ternak Besar dan Kecil Menurut Status Permodalan, 2025* mencatat 190 perusahaan PMDN dan 10 PMA, total 200. Tabel badan hukum terpisah juga berjumlah 200: 187 PT/CV/Firma, 3 BUMN, 2 koperasi, dan 8 yayasan.
- Ini adalah hitungan perusahaan ternak besar/kecil, bukan data khusus perusahaan sapi perah. Jangan gabungkan dengan jumlah perusahaan pada publikasi sapi perah 2025.
- Kategori "lainnya" yang ditampilkan sebagai dash tetap null. Tabel ini tidak membuktikan status aktif/tidak aktif, jumlah pekerja, populasi ternak, biaya, penerimaan, atau komposisi spesies.
- Model dan registry existing diperbarui; seluruh klaim research_only. Registry 45 sumber / 0 resep. Publikasi lengkap 14,79 MB belum dapat diekstrak melalui mirror publik; akses softcopy perpustakaan BPS tercantum melalui akun PST/SSO.
 
## 2H. SIJAGUNG — pembelian jagung pabrik pakan September 2026

- Sumber: SIJAGUNG 2.0, laporan *Data Pembelian Pakan Jagung Nasional*, periode September 2026. Basis produk adalah jagung lokal pada kadar air 14%; tahap pasar adalah pembelian oleh pabrik pakan/feedmill, bukan harga farmgate, harga konsumen, atau harga pakan jadi.
- Nasional: volume 586.497,51 ton; harga rata-rata yang dilaporkan Rp7.191/kg.
- Kelompok wilayah: Sumatera 121.107,36 ton/Rp7.064 per kg; Jawa 372.846,44 ton/Rp7.229 per kg; Kalimantan 16.326,55 ton/Rp7.098 per kg; Sulawesi 76.217,16 ton/Rp7.183 per kg. Sembilan subkelompok sumber juga dicatat pada dataset; label gabungan provinsi tidak dipecah menjadi provinsi individual.
- Audit volume: jumlah empat kelompok wilayah dan sembilan subkelompok sama dengan total nasional 586.497,51 ton.
- Audit harga: rata-rata tertimbang sederhana dari empat kelompok wilayah sekitar Rp7.185,30/kg, berbeda sekitar Rp5,70/kg dari rata-rata nasional yang dilaporkan Rp7.191/kg. Perbedaan ditandai konflik; kedua angka dipertahankan tanpa imputasi atau koreksi.
- Dataset dimasukkan sebagai `REAL_ECONOMIC_DATA.sijagungCornProcurement2026` dan diekspos pada Crosswalk jagung melalui `regionalCostDriverEvidence.cornFeedmillProcurement`. Source record SIJAGUNG yang sudah ada diperluas dengan klaim C05–C08; registry sekarang 46 sumber / 0 resep setelah penambahan source record BPS SEP 2024 UTP.
- C05–C07 research_only; C08 conflict/blocked. SIJAGUNG dijembatani ke market reference sebagai processorPurchase (1 nasional + 4 kelompok wilayah), historical/reference-only; quote historical tetap opt-in. Tidak ada perubahan marketPrice, harga produsen, HPP, formula pakan atau parameter runtime. Harga pembelian feedmill tidak boleh dipakai sebagai harga petani.
- Laporan SIJAGUNG untuk November 2026 yang ditautkan pada halaman landing masih belum dapat diekstrak; tidak ada angka yang diambil dari judul atau diasumsikan.

## 2I. Translasi biaya dan produktivitas BPS SEP 2024 ke skala lahan game (preview)

- Source record baru: BPS-SEP-2024-UTP-CROP-COST, 9 klaim C01–C09, seluruhnya research_only; registry schema 1.4.0, total 46 sumber / 0 resep.
- Crosswalk menormalisasi biaya per hektare dan produktivitas ke luas lahan katalog 4 m² dengan faktor areaM2 / 10.000. Ini normalisasi satuan ke modul lahan game, bukan HPP final, bukan biaya runtime, dan bukan pengganti nilai game.

| Komoditas | Biaya BPS per ha | Biaya ternormalisasi per 4 m² | Produktivitas BPS per ha | Produktivitas per 4 m² |
|---|---:|---:|---:|---:|
| Padi GKP | Rp15.287.590 | Rp6.115,036 | 4.635 kg | 1,854 kg |
| Jagung pipilan kering | Rp11.486.060 | Rp4.594,424 | 4.294 kg | 1,7176 kg |
| Bawang merah (umbi kering panen dengan daun) | Rp75.286.090 | Rp30.114,436 | 7.300 kg | 2,92 kg |
| Cabai rawit segar | Rp34.607.540 | Rp13.843,016 | 3.700 kg | 1,48 kg |

- Komponen biaya ikut dinormalisasi dan selisih aritmetika komponen terhadap total terbitan tetap dipertahankan (padi Rp0; jagung/bawang merah/cabai rawit +Rp10 per ha, atau +Rp0,004 pada skala 4 m²). Biaya per kg terbitan BPS tetap terpisah dari rasio biaya agregat/yield agregat; keduanya tidak direkonsiliasi paksa.
- Produktivitas cabai hijau 5.200 kg/ha dan cabai merah keriting 4.800 kg/ha serta komponen biaya cabai hijau kini terisi dari tabel 2.4 dan 2.6, tetapi kedua bentuk tetap unmapped karena belum ada ID runtime yang tepat.
- Kelapa UTP BPS memakai denominator per 100 pohon, sehingga tidak diskalakan sebagai per hektare atau per 4 m². Benchmark owner kelapa/es kelapa D-001 tidak disentuh.
- BPS menyebut beberapa imputasi biaya/subsidi belum diperkirakan. Keempat preview tetap runtimeCostApplied=false, gameCostParameterApproved=false, hppEligible=false.
- Harga SPORA dashboard disimpan sebagai displayedValue; karena unit harga tidak dinyatakan eksplisit pada halaman yang diakses, pricePerKg=null, unit=null, dan runtimeUse=blocked_missing_explicit_unit. HET pupuk yang eksplisit Rp/kg tetap tersedia sebagai referensi.
- Existing Kementan 2024 producer-price matrices mencakup 34 matriks komoditas / 1.087 observasi provinsi. Preview harga hanya dibuat pada baris yang lolos bentuk/unit; seluruhnya tetap menunggu review jangkar game lama. translationReadyCount tetap 0.


## 2J. Translasi indeks komposisi biaya peternakan

- `AgroUnitEconomics.previewPublishedCostShareIndex(profile)` menerjemahkan persentase biaya sumber menjadi indeks komposisi 100 poin; output tidak menyatakan nominal biaya, currency, HPP atau biaya per unit (`currency:null`, `nominalCost:null`).
- Crosswalk menyediakan preview untuk enam komoditas: sapi potong, sapi perah, kambing, domba, ayam pedaging, dan bebek (profil sumber itik petelur dengan batas bentuk produk).
- Preview terpisah tersedia untuk profil perusahaan sapi potong/kambing dari sensus BPS 2024 dan struktur biaya perusahaan sapi perah BPS 2025. Denominator/populasi sumber tidak digabung.
- Komponen null tetap null; selisih share total tidak dinormalisasi. Kambing SEP 2024 tetap 100,11%; struktur biaya perusahaan sapi perah 2025 tetap 99,99%.
- Semua preview `runtimeEligible:false`, `normalizationApplied:false`; tidak ada harga/HPP/resep/yield/FCR/parameter runtime yang dipromosikan.
- Exact-SHA CI run `51795999344` pada `945d65d54e1e44def889ec3f832c4fdeb56271e8` lulus seluruh 20 langkah terkonfigurasi, termasuk browser smoke dan E2E. Run awal `51795877599` gagal hanya karena assertion floating-point eksak (`100.11000000000001` vs `100.11`); assertion diperbaiki menggunakan toleransi `1e-9`, tanpa membulatkan data sumber.


## 2K. Translasi output produksi tahunan lintas komoditas

- Crosswalk existing membangun `annualProductionEvidence` dari dataset resmi yang sudah tersedia, dipisah menurut bentuk produk, periode, satuan, dan cakupan. Kelompok sumber: padi GKG 2024; jagung KA14 2025; 18 hortikultura 2025; 5 palawija sekunder 2024; 7 perkebunan 2024; 8 seri output peternakan 2025; dan 4 spesies ikan budidaya 2024.
- KKP Ditjen Perikanan Budidaya, Renstra 2025–2029 Tabel 1 (data tervalidasi Oktober 2025): nila 1.563.327 ton; lele 1.158.418 ton; patin 383.209 ton; gurami 161.402 ton. Agregat udang 958.463 ton disimpan tanpa pemetaan ke udang vaname karena bukan data spesifik Litopenaeus vannamei.
- Translasi satuan hanya memakai faktor sumber eksplisit: kuintal→kg (×100), ribu ton→ton (×1.000). Tidak ada konversi output nasional menjadi hasil per lahan/ekor/kolam, siklus, pasokan harian, atau stok NPC.
- Registry 47 source records / 0 recipes. Semua preview `runtimeEligible:false`, `dailySupplyDerived:false`, `physicalFarmYieldDerived:false`. Tidak ada HPP, harga, resep, FCR, atau parameter Tier 1–4 runtime yang diaktifkan.
- Candidate code/test SHA `5527ec0dc4ac0b3f608b35139f713dd6d2bbc4df`; exact-SHA Actions run `51800579092` queued saat pembaruan ini. Run sebelumnya `51800433446` gagal karena source record baru memakai applicabilityScope dan claimType di luar enum schema; diperbaiki sesuai schema (`subsector_macro`, `other`) tanpa mengubah observasi.


## 2L. Produksi buah tahunan dan rempah perkebunan

- BPS national perennial-fruit production table 2025 now maps seven catalogue rows: alpukat, durian, mangga, nanas, pepaya, pisang and jeruk. Pomelo and siam/keprok oranges remain separate source-form records under the generic `jeruk` catalogue row. Source unit quintal/year is translated to kg/year using ×100.
- Ditjenbun LAKIN 2025 Table 9 adds provisional output for lada 52.943 tonnes and vanili 1.286 tonnes. Product grade/cure basis is unspecified and source values remain provisional.
- Together with the previous output sources, the Crosswalk now exposes annual output evidence for 52/60 catalogue IDs, 54 records. Eight IDs remain without exact annual output evidence; no zero values are invented.
- Registry 49 sources / 0 recipes. Exact-SHA run `51800747111` on candidate `a7f3cf478d059a56684fe766ae4526a06e8af73a`: Node regression and all standalone suites passed; browser smoke/E2E still pending at this update.
- No per-tree yield, per-cycle output, daily supply, inventory, price, HPP, FCR or runtime parameter is derived.


## 2M. Biofarmaka, kapas/tembakau, dan udang vaname

- BPS Biofarmaka 2025 menambah output jahe 168.967.637 kg; kunyit 147.505.182 kg; lengkuas 70.885.940 kg; serai 49.205.197 kg.
- Ditjenbun LAKIN 2025 menambah kapas 73 ton dan tembakau 331.951 ton; keduanya ditandai angka sementara. Luas panen dan produktivitas tabel turut disimpan pada source dataset.
- KKP Draft Renstra 2025–2029 Table 1.2 mencantumkan udang vaname 831.000 ton pada 2024. Status draft/unvalidated; tetap terpisah dari total udang tervalidasi 958.463 ton yang mencakup semua spesies.
- Annual production evidence kini mencakup 60/60 komoditas katalog dengan 63 records. `madu` memiliki dua baris primer BPS Statistik Produksi Kehutanan 2024: 18.437,59 litre dan 588,57 tonne. Kedua unit dipertahankan terpisah tanpa konversi atau penjumlahan; sumber adalah hasil hutan bukan kayu, bukan output apiari terkelola per koloni. Preview tetap research-only/non-runtime.
- Registry 52 sumber / 0 resep. Final candidate SHA `f13edaeb145b813f8693965ccc93b22f93195334`; exact-SHA run `51800959921` in progress. Earlier SHA `3eaf581b11b4f670c8dc1a6e622a8ba51fb67249` failed only because the runtime test still expected 49 sources after registry reached 52; test expectation corrected. Batch 2 SHA `a7f3cf478d059a56684fe766ae4526a06e8af73a`, run `51800747111`, lulus seluruh suite termasuk browser smoke/E2E.
- Tidak ada HPP, harga, daily supply, farm-level yield, resep, FCR, stok atau runtime parameter yang dipromosikan.


## 2N. Translasi harga produsen, grosir, dan koperasi

- Crosswalk now exposes price evidence for 60/60 catalog IDs. The final three price references are local/event cases: cotton farmer in Gumesa Lombok Barat; culinary lemongrass retail in Panton Labu Aceh Timur during flood disruption; and Aceh Besar beekeeping producer prices for madu linot and forest honey. These are not national comparable series.
- Added BPS 2024 aquaculture producer price references: lele Rp29.309/kg, nila Rp35.576/kg, gurami Rp50.700/kg, patin Rp27.227/kg. Monthly national rows were transcribed for lele, nila, gurami; patin annual average only.
- Added BPS 2024 horticulture producer prices: sawi Rp857.528/100 kg, alpukat Rp1.548.425/100 kg, durian Rp333.870/10 buah, melon Rp936.665/100 kg, nanas Rp118.907/10 buah. Original unit retained.
- Added Kramat Jati wholesale monthly series for jahe, kunyit and vanili; Ponorogo local producer prices for jahe, lengkuas, kunyit, tebu and Virginia/Javanese tobacco; Ditjen PKH cooperative raw-milk purchase prices (16 coops; reported annual average Rp7.783/litre); Ditjenbun dried green tea domestic-market price series 2020–2025; SIMPOni sheep liveweight producer price Rp50.000/kgBH for 19–23 Dec 2026; local oyster mushroom farm cases and BAZNAS strawberry farmer case.
- All observations are added to the existing `AgroMarketReferences` bridge as historical observations. Default current quote does not consume them unless historical access is explicitly enabled. Stage/geography/product form remain separate; no conversion from Rp/10 fruit, Rp/100 kg, Rp/litre, or kgBH unless a validated denominator exists.
- Registry 64 sources / 0 recipes. Annual production evidence remains 60/60 IDs and 63 records. No game price, HPP, floor/ceiling, recipe, yield, FCR, stock or runtime value is overwritten.
- Code/test SHA `6a1e1e46b657868fa9faab7186505e8212341482`; exact-SHA run `51803910288` in progress. Previous price batch SHA `e1f5fc34ba8ec97ae46c1e46df3de4aed2f72bba`, run `51803376908`, passed all configured steps.


## 2O. BPS SEP 2024 cost previews for three unmatched chili product forms

- Existing BPS SEP 2024 UTP cost records for `cabai_hijau`, `cabai_merah_besar`, and `cabai_merah_keriting` are now exposed under `unmappedUtpCropRecords` with per-4 m² cost/yield preview and published cost-share index preview.
- Per 4 m²: cabai hijau Rp16.086,76 / 2,08 kg; cabai merah besar Rp24.310,276 / 2,36 kg; cabai merah keriting Rp21.883,848 / 1,92 kg.
- Cost-share source totals preserved: green chili 100,00%; big red 100,01%; curly red 99,99%. Non-100 totals remain review-required; no normalization.
- No new runtime ID was created and no forms were merged into generic `cabai_merah`; all three previews are unmapped, research-only, `runtimeCostApplied:false`, `hppEligible:false`.
- Code/test SHA `3b640e67c2db1243fcea3d21c0b1702386f0ac1b`; exact-SHA run `51804685096` in progress.


## 2P. Translasi biaya tahunan ayam pedaging per denominator head

- Added `AgroUnitEconomics.previewPublishedCostPerDenominatorHead(profile)` and exposed it for BPS UTP broiler benchmark, denominator 5,000 final-stock heads, reference period 2023-06-01/2024-05-31.
- Later BPS Livestock in Figures 2025 Table 8.3.10: annual production cost Rp25.289,012 per reported denominator head; feed Rp16.350,924/head; published income Rp5.112,60/head. Source arithmetic reconciles within Rp0,01 thousand.
- Original SEP 2024 Table 2.10 transcription remains separate: cost Rp25.289,016/head, published income differs from production minus cost by Rp3.076,75 thousand. Conflict preserved, not silently resolved.
- This is annual UTP cost per reported denominator head, not per cycle, per kg or HPP. Runtime eligibility and game cost approval false.
- Prior SHA `3b640e67c2db1243fcea3d21c0b1702386f0ac1b`, run `51804685096`, passed all configured CI including browser smoke/E2E. Current SHA `401f89e3223116c7f8171ef2ec49e640c249c071`, run `51804979467` queued.

## 3. Kondisi data dan engine

| Area | Kondisi terakhir |
|---|---|
| Research evidence registry | 67 source records; 0 recipes |
| Production recipe registry | 0 recipe; tetap blocked sampai proses/produk/aktor/evidence/approval lengkap |
| Government transaction-document registry | 0 dokumen nyata; `staging_blocked` |
| Government compact trace | Referensi source/claim/document/approval/decision dapat dipertahankan; event runtime saat ini belum membawa bukti transaksi nyata |
| Government fiscal adapter | v1.3, read-only; `activationReady:false` |
| Owner approval resolver | Shared resolver terhubung pada jalur harga, inflasi, fiscal, dan recipe; tidak ada grant runtime blanket |
| Physical quantity conversion | Tidak diaktifkan dari legacy demand-index units |
| Fiscal posting | Tidak diaktifkan |
| SIJAGUNG Nov 2026 PDF | Link ditemukan, isi angka belum berhasil diekstrak; jangan mengisi dari perkiraan |

### Intake artefak asli — fondasi integritas byte

Ditambahkan `js/government_artifact_integrity.js` dan test `tests/government-artifact-integrity.test.js`. Helper menghitung SHA-256 dari byte file asli (`Uint8Array`/Buffer), membandingkan digest yang diharapkan, dan memblokir mismatch. Jika expected digest tidak tersedia, hasil hanya `hash_computed_unverified`. Hash match tidak membuktikan penerbit, tanda tangan, pemasok, counterparty, tanggal, nomor dokumen, atau keabsahan transaksi; status identitas issuer/counterparty tetap `pending`. Helper tidak menyimpan file, menulis registry, mempromosikan bukti, atau mengubah ledger/stok/kas.

Workflow targeted regression sekarang menjalankan suite integritas tersebut. Exact-SHA run `51773833915` pada `464ff6d4df0faf9115e97e2d186dfbe94072d766` lulus seluruh 19 langkah. Kontrak fiskal dan commit report sudah diperbarui. Registry produksi tetap 0 dokumen dan `staging_blocked`.

### Pemerintah dan rekonsiliasi dokumen — pekerjaan terbaru

Ditambahkan `js/government_transaction_reconciliation.js` sebagai supporting utility read-only, bukan engine ekonomi baru. Registry dan schema menerima `transactionData` opsional yang mencakup nomor dokumen, counterparty, mata uang ISO-4217, subtotal, pajak, total, item/kuantitas/satuan/harga/nilai baris, hubungan dokumen, dan referensi reversal.

Pemeriksaan saat ini meliputi:
- Kecocokan event ID, event type, sourceRecordId, status verified, dan referensi dokumen.
- Rantai procurement: PO, invoice, goods receipt, payment.
- Rantai import: PO, commercial invoice, customs declaration, customs assessment, goods receipt, payment.
- Link PO → receipt/invoice, invoice → payment, commercial invoice → customs declaration → customs assessment.
- Aritmetika quantity × unit price, line sum, subtotal + tax = total.
- Kuantitas ordered/received/invoiced; penerimaan sebagian dan pembayaran sebagian tetap ditampilkan.
- Mata uang invoice/payment, pembayaran berlebih, dan perbandingan event ke dokumen hanya jika unit fisik serta kode mata uang event telah diverifikasi.
- Reversal saat ini diblokir dari agregasi sampai model reversal/credit note/return direkonsiliasi secara eksplisit.
- Audit lanjutan menambahkan pemeriksaan kesamaan counterparty PO↔invoice (jika kedua ID tersedia), kesamaan harga satuan efektif per commodity+unit, serta batas pembayaran per invoice. Pembayaran yang menautkan lebih dari satu invoice diblokir karena skema belum memiliki nilai alokasi per invoice. Identitas counterparty yang tidak tersedia ditampilkan sebagai warning; fixture pengujian memakai ID test-only.

Hasil rekonsiliasi tidak melakukan posting, mutasi stok, valuasi persediaan, atau aktivasi runtime. Test fixtures hanya berada di tests; tidak dimasukkan ke registry produksi. Karena registry tetap kosong dan event legacy belum memiliki unit/mata uang terverifikasi, belum ada transaksi nyata yang bisa direkonsiliasi.

## 4. TODO — persentase tidak berubah

TODO.md tetap menjadi register progres lengkap. Snapshot task utama:
- AT-001 65%; AT-002 45%; AT-003 40%.
- AT-004 35%; AT-005 55%; AT-006 15%; AT-007 75%; AT-008 50%.
- AT-010 40%; AT-021 65%.
- AT-029 30%; AT-030 40%; AT-031 32%; AT-039 20%.

Tidak ada persentase yang dinaikkan oleh pekerjaan rekonsiliasi dan intake integritas ini. Exact-SHA run `51773833915` pada `464ff6d4df0faf9115e97e2d186dfbe94072d766` lulus seluruh 19 langkah workflow, termasuk suite SHA-256 baru, browser smoke, dan E2E. Kegagalan fixture pada dua SHA percobaan rekonsiliasi sebelumnya dicatat dalam commit reports. Helper integritas hanya memeriksa byte dan digest; helper tersebut belum menyimpan artefak, memverifikasi penerbit/counterparty, atau menutup intake bukti aktual dan integrasi fiscal runtime.

## 5. Prioritas berikutnya

1. Tambahkan penyimpanan artefak asli yang aman dan terkontrol; saat ini helper hanya memeriksa byte yang diberikan dan belum menyimpan file.
2. Tambahkan bukti independen penerbit/tanda tangan dan verifikasi master data supplier/counterparty; hash bukan autentikasi.
3. Hubungkan sourceRecordId/claimId ke registry bukti canonical dan dokumen transaksi ke event pemerintah.
4. Tambahkan penanganan eksplisit credit note, return, refund, payment reversal, advance, multi-currency FX, freight, insurance, customs, dan landed cost; jangan netting secara asumtif.
5. Cocokkan opening treasury, currency/minor unit, physical stock, source lots, receipt, payment, dan double-entry fiscal journal.
6. Lakukan idempotency, partial fulfilment, rollback, save/restore, duplicate prevention, serta end-to-end cross-engine parity.
7. Pertahankan adapter read-only dan semua fiscal/runtime gates sampai semua bukti, unit, approval, dan rekonsiliasi lolos.

## 6. Wajib dibaca sebelum melanjutkan

1. `docs/01-governance/AGENT_HANDOFF.md`
2. `docs/handoff/2026-12.md`
3. `docs/01-governance/DECISIONS.md`
4. `docs/01-governance/TODO.md`
5. Kontrak domain dan research register yang relevan.

STATUS ini adalah pintu masuk ringkas; histori dan detail implementasi dipertahankan di handoff bulanan, TODO, kontrak, audit, dan commit reports.
