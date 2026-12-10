# Audit Intake DOCX Library — Harga Komoditi, Data Game, Data Peternakan dan Pertanian

Status: source-preservation audit; not approved runtime data
Audit date: 2026-12-10
Library folder: /Agrotycoon file blueprint/

## 1. Dokumen yang diperiksa

| Dokumen | Halaman | Fungsi awal | Perlakuan |
|---|---:|---|---|
| harga komoditi.docx | 45 | Rantai nilai, biaya, hasil dan margin komoditas | Pertahankan sebagai sumber desain/hipotesis; audit angka sebelum translasi. |
| data game.docx | 17 | Ringkasan harga, biaya, hasil panen, BEP dan laba | Pertahankan; klaim tanpa sumber primer dan denominator diberi status belum tervalidasi. |
| data peternakan dan pertanian.docx | belum diekstrak penuh | Data pendukung sektor pertanian/peternakan | Tetap menjadi sumber intake; audit halaman dan tabel secara terpisah. |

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

### 3.3 Dokumen data game.docx

Dokumen menyajikan rentang harga, biaya, hasil panen dan BEP dengan sumber campuran. Penyebutan nama sumber tanpa judul/tabel, halaman, URL, wilayah, metode dan denominator belum cukup untuk verifikasi.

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

- harga komoditi.docx: telah dibaca; audit semantik dan pemeriksaan aritmetika awal dicatat; seluruh 45 halaman belum diekstrak menjadi record terstruktur.
- data game.docx: telah dibaca; klaim harga/biaya perlu validasi sumber-per-sumber.
- data peternakan dan pertanian.docx: belum ditelaah penuh; antrean audit halaman demi halaman.
- Tidak ada isi Library yang dihapus/diubah dan tidak ada angka DOCX yang dipromosikan menjadi runtime.
