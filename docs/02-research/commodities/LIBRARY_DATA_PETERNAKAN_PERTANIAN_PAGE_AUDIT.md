# Audit halaman — Library data peternakan dan pertanian.docx

Status: **seluruh 17 halaman dibaca; sumber sekunder/desain, belum tervalidasi untuk runtime**
Tanggal audit: 2026-12-10
File sumber: Library /Agrotycoon file blueprint/data peternakan dan pertanian.docx
Versi Library: 1
Jumlah halaman: 17
Perlakuan: sumber mentah dipertahankan; tidak ada angka yang dipromosikan ke runtime.

## 1. Kesimpulan audit

Dokumen berisi 20 kelompok komoditas/produk, namun tidak memenuhi standar dataset empiris terstruktur. Sebagian besar record hanya menyebut nama media, jurnal, asosiasi, atau panel harga tanpa judul publikasi, penulis, tabel/halaman, lokasi studi, ukuran sampel, metodologi, grade, denominator yang konsisten, atau URL sumber primer. Klaim “data nyata 2021–2025” pada halaman penutup tidak didukung jejak sumber per angka.

Semua angka diklasifikasikan sebagai **unverified_secondary** atau **scenario_assumption** sampai sumber primer ditemukan dan kecocokan definisi dibuktikan. Rentang bukan batas harga nasional dan tidak boleh dipakai sebagai floor/ceiling game. Tidak ada record yang layak menjadi recipe, HPP, yield, BEP, profit, atau runtime price hanya berdasarkan dokumen ini.

## 2. Inventaris halaman dan temuan per record

| Halaman | Record | Nilai/klaim | Temuan audit dan gate |
|---:|---|---|---|
| 1–2 | Padi GKP | Harga Rp5.700–6.000/kg; biaya Rp10,117–22,518 juta/ha/siklus; hasil 5,25–6,5 t/ha (dan 7.849 kg organik); laba Rp30,297–37,133 juta/ha; BEP Rp3.000–3.500/kg | Sumber gabungan UNARS 2023, PSEKP Kementan 2025, IPB 2021 tanpa sitasi spesifik. Laba tidak dapat direkonsiliasi dengan rentang harga, hasil, biaya yang diberikan; jenis padi organik dan konvensional tercampur. Pisahkan GKP, GKG, beras, varietas, sistem, dan musim. |
| 1–2 | Jagung pipilan kering | Harga Rp4.000–5.500/kg; biaya Rp10–13 juta/ha; hasil 7–9 t/ha; contoh 8 t × Rp4.500 = Rp36 juta; laba Rp23–26 juta; BEP Rp1.500–2.000/kg | Aritmetika penerimaan benar; penerimaan dikurangi biaya Rp10–13 juta menghasilkan Rp23–26 juta. BEP tidak dijelaskan; biaya ÷ hasil contoh = Rp1.250–1.625/kg, bukan bukti BEP Rp1.500–2.000. Kadar air, grade, lokasi dan studi sumber hilang. |
| 2–3 | Broiler/livebird | Harga Rp20–23 ribu/kg hidup; biaya Rp1,475–1,8 juta/100 ekor/siklus; mortalitas 5%; 95 ekor × 1,5 kg = 142,5 kg; omzet Rp3.063.750; laba Rp1,263–1,589 juta; BEP Rp12–15 ribu/kg | Perkalian omzet dan selisih omzet-biaya konsisten. Namun sumber CIMB Niaga, Chickin, Statistik PKH 2022 tidak dipetakan per metrik; biaya perlu diverifikasi apakah memasukkan DOC, pakan, energi, tenaga kerja, penyusutan dan modal. 1,5 kg adalah bobot hidup, bukan karkas. |
| 3–4 | Sapi potong/fattening | Harga Rp50–60 ribu/kg hidup; biaya Rp2–4 juta/ekor/siklus 4–6 bulan termasuk bakalan; pertambahan 0,8–1,2 kg/hari atau 120–180 kg/siklus | Tidak jelas apakah biaya mencakup pembelian bakalan atau hanya pemeliharaan. Perlu harga/bobot awal, FCR, mortalitas, bobot akhir, dan kecocokan pertambahan bobot dengan durasi. Laba/BEP belum dihitung. |
| 4 | Telur layer | Harga Rp26–28 ribu/kg; biaya Rp3,5–4,5 juta/100 ekor/bulan; 85–90 telur/hari/100 ekor; 250–270 kg/bulan; omzet Rp7,02 juta; laba Rp2,5–3,52 juta; BEP Rp18–20 ribu/kg | Omzet contoh benar. Tetapi 85–90 telur/hari selama 30 hari menghasilkan 2.550–2.700 butir. Agar menjadi 250–270 kg, berat tersirat 92,6–105,9 gram/butir; definisi/konversi tidak dijelaskan dan tampak tidak sejalan dengan telur ayam konsumsi biasa. Verifikasi jumlah ayam produktif, hen-day, berat telur, afkir/retak dan output kg. |
| 4–5 | Beras/penggilingan | Harga Rp10–11,5 ribu/kg; biaya giling Rp0,8–1,5 juta/ton; konversi GKP ke beras 60–65%; margin Rp500–1.000/kg | Definisi harga rancu: harga tebus gabah ke penggilingan ditulis sebagai harga beras medium. Biaya giling bukan biaya gabah. Rasio harus cocok dengan bentuk input GKP/GKG, kadar air, rendemen dan mutu. Tidak ada throughput, susut, grade atau rincian HPP gabah. |
| 6 | Singkong | Harga Rp1.500–2.000/kg; biaya Rp6,4–15 juta/ha/8–12 bulan; hasil 26,17 t/ha nasional atau 35–50 t/ha intensif; contoh omzet Rp63 juta; biaya Rp10 juta; laba Rp53 juta; BEP Rp200–500/kg | Contoh omzet dan laba aritmetis konsisten. Hasil nasional dan intensif adalah kelas berbeda. Sumber ANTARA/Kumparan/Media Center Riau tidak memiliki locator primer. BEP contoh Rp10 juta ÷ 35.000 kg ≈ Rp286/kg; ini hanya aritmetika satu skenario, bukan BEP universal. |
| 6–7 | Cabai merah besar/keriting | Harga Rp2.500–50 ribu/kg (normal Rp20–25 ribu); biaya Rp10–20 ribu/kg atau Rp40–80 juta/ha; hasil 7–15 t/ha; BEP Rp10–20 ribu/kg | Rentang harga mencampur ekstrem dan normal; biaya per kg tidak dipasangkan dengan yield per hektare. Cabai besar dan keriting harus dipisah; sumber CNBC/Bapanas tidak dipetakan ke tanggal, daerah dan stage yang sama. |
| 7–8 | Tomat | Harga Rp1–7 ribu/kg; biaya Rp41.878.470/ha/siklus; hasil 26.582,5 kg/ha; laba Rp9.668.005/bulan; R/C 2,385 | Biaya/yield menyiratkan sekitar Rp1.575,6/kg (turunan aritmetis, bukan observasi). Laba bulanan dan R/C tidak dapat direkonsiliasi tanpa lama panen, omzet, biaya tetap/variabel dan definisi R/C. |
| 8 | Bawang merah | Harga Rp12.850/kg (2018) atau Rp13.573–20.083/kg (studi 2025); biaya Rp57,896–73,458 juta/ha; hasil 12–18 t/ha; laba Rp87,851–114,203 juta/ha; R/C 2,5–8,79 | Menggabungkan harga 2018 dan studi 2025. Klaim laba tidak memiliki pasangan harga × output × biaya yang dapat diuji. Grade, varietas, lokasi dan siklus tidak terdefinisi; Scribd/RAB bukan bukti primer yang memadai. |
| 8 | Kelapa dalam | Harga Rp3–5 ribu/butir; biaya Rp1,083–2,420 juta/ha/tahun; hasil 3.345 hingga 14.000 butir/ha/tahun; laba Rp14,730–16,289 juta/tahun; R/C 1,59–3,00 | Hasil dan laba tidak cocok secara jelas dengan biaya dan harga. Basis 335 pohon/ha dan produktivitas tinggi berbeda. Jangan gabungkan dengan Kelapa Super/Biasa atau benchmark owner es kelapa. Benchmark owner immutable. |
| 9 | Sawit/TBS | Harga Rp2–2,5 ribu/kg TBS; biaya Rp6,981–12,711 juta/ha/tahun; hasil 18–25 t/ha/tahun; laba Rp26,202–32,124 juta/ha/tahun; R/C 3,00 | Harga, biaya, hasil dan laba belum dipasangkan per lokasi/tahun/umur tanaman. Perlu umur tanaman, jumlah panen, kelas petani, OER/KER, potongan mutu, transport dan biaya panen. |
| 10–12 | Tebu/gula | Harga petani tertulis Rp5–6 ribu/kg GKP tetapi labelnya gula kristal putih; biaya Rp20–35 juta/ha; hasil 65–85 t tebu/ha; rendemen 7,5–8,5%; laba Rp15–25 juta/ha; BEP Rp3–4 ribu/kg GKP | Salah definisi produk kritis: tebu batang bukan gula kristal putih (GKP). Harga dan BEP tidak boleh dilekatkan pada tebu tanpa definisi. Pisahkan petani tebu, pabrik gula, gula kristal, biaya tebang-angkut dan bagi hasil. |
| 11–12 | Kopi | Robusta Rp20–28 ribu/kg dan Arabika Rp45–65 ribu/kg; biaya Rp15–25 juta/ha/tahun; hasil 700–1.000 kg biji kering/ha/tahun; omzet contoh Rp19,2 juta; laba Rp5–10 juta; BEP Rp10–15 ribu/kg | Robusta/Arabika tidak boleh digabung. “Green bean” tidak selalu sama dengan biji kering asalan; perlu cherry, gabah kopi, green bean, kadar air, grade, proses dan yield. Omzet contoh benar; laba belum dapat disahkan tanpa biaya lengkap. |
| 11–12 | Kakao | Harga Rp40–65 ribu/kg; biaya Rp8–15 juta/ha/tahun; hasil 800–1.200 kg/ha/tahun; omzet contoh Rp50 juta; laba Rp35–42 juta; BEP Rp8–15 ribu/kg | Omzet contoh benar. Laba perlu rincian biaya, fermentasi, kadar air, mutu, reject, tenaga panen dan pemasaran. Locator tabel sumber tidak ada. |
| 12–13 | Kambing pedaging | Harga Rp45–60 ribu/kg hidup; biaya Rp2–3,5 juta/ekor/siklus 3–4 bulan; pertambahan 0,1–0,15 kg/hari atau 15–20 kg/siklus; laba Rp0,5–1 juta/ekor | Pertambahan harian dan total kenaikan perlu dicocokkan dengan durasi. Harga harus spesifik jenis, umur, bobot dan wilayah. Biaya bakalan dan pakan harus dipisah. |
| 13 | Bebek pedaging | Harga Rp27–32 ribu/kg hidup; biaya Rp3–4,5 juta/100 ekor/siklus 45–60 hari; panen 90–95 ekor × 1,2–1,8 kg; output ±150 kg; laba Rp1,5–2,5 juta; BEP Rp15–20 ribu/kg | Output dari rentang ekor × bobot adalah 108–171 kg; 150 kg hanya salah satu kemungkinan. Biaya perlu diuji mencakup DOD, pakan, kandang, tenaga kerja dan penyusutan. Tidak ada FCR atau survival per batch. |
| 13–14 | Nila | Harga Rp20–25 ribu/kg; biaya Rp8–12 ribu/kg; biaya Rp7–10 juta per kolam 100 m²/siklus; hasil 300–450 kg; laba Rp1,5–2,5 juta; BEP Rp15–18 ribu/kg | Biaya kolam ÷ hasil menyiratkan Rp15,6–33,3 ribu/kg, tidak sama dengan biaya Rp8–12 ribu/kg. Perlu benih, pakan, FCR, survival, listrik/air, tenaga kerja dan ukuran kolam. |
| 14 | Lele | Harga Rp17–20 ribu/kg; biaya Rp7–9 ribu/kg; biaya Rp5–8 juta/kolam 100 m²/siklus; hasil 500–800 kg; laba Rp2–4 juta; BEP Rp12–15 ribu/kg | Biaya kolam ÷ hasil menyiratkan Rp6,25–16 ribu/kg; tidak otomatis cocok dengan Rp7–9 ribu/kg. Sistem bioflok/padat tebar perlu definisi, FCR, survival, listrik aerator, pakan dan biaya tetap. |
| 14–15 | Susu sapi segar | Harga Rp5–7 ribu/liter; biaya Rp3–5 ribu/liter; 15–25 liter/ekor/hari; 100 sapi laktasi menghasilkan 45–75 ribu liter/bulan; laba Rp1,5–2 ribu/liter | Output bulanan sesuai perkalian. Namun jumlah sapi laktasi, hari laktasi, dry period, kualitas/SCC, kadar lemak, penolakan susu, biaya pakan dan kontrak koperasi tidak dicatat. |
| 15 | Daging sapi/karkas | Harga RPH Rp80–95 ribu/kg karkas; biaya Rp75 ribu/kg; rendemen 45–55% bobot hidup; margin Rp5–10 ribu/kg | Selisih harga-biaya aritmetis Rp5–20 ribu/kg, bukan laba bersih tanpa biaya potong, susut, by-product, transport, tenaga kerja dan alokasi nilai hasil samping. |
| 15–16 | Daging ayam/karkas broiler | Harga RPA Rp28–35 ribu/kg karkas; biaya Rp20–25 ribu/kg; yield ±70%; margin Rp5–10 ribu/kg | Selisih harga-biaya yang mungkin Rp3–15 ribu/kg; klaim margin tidak otomatis mengikuti. Yield perlu basis bobot hidup, standar karkas dan bagian yang termasuk. Pisahkan livebird, karkas dan fillet. |
| 16 | Minyak kelapa curah | Harga Rp12,5–14 ribu/liter; biaya Rp10–12 ribu/liter; 4–5 kelapa/liter; laba Rp500–1.500/liter | Sumber “Panel Harga Pangan Nasional” belum terbukti cocok dengan minyak kelapa (bukan otomatis minyak sawit). Perlu densitas, jenis bahan baku, rendemen, kualitas, energi dan by-product. |
| 16–17 | Gula tebu/GKP | Harga pabrik/distributor Rp14,5–16 ribu/kg; biaya Rp12–13,5 ribu/kg; rendemen 7,5–8,5%; laba Rp500–1.500/kg; BEP Rp13–14 ribu/kg | Sumber HPP 2024 tidak dirinci. Selisih harga-biaya Rp1.000–4.000/kg tidak otomatis sama dengan laba bersih. Pisahkan biaya petani tebu, pabrik, molases/bagasse, energi dan distribusi. |

## 3. Temuan lintas dokumen

1. Tidak ada locator sumber per angka: sebagian besar hanya nama media/lembaga/jurnal tanpa judul, penulis, tanggal, tabel/halaman, URL, metode atau lokasi.
2. Harga petani, agen, distributor, pabrik, RPH/RPA, penggilingan dan konsumen dicampur.
3. Bentuk produk tercampur: GKP/GKG/beras; tebu/gula; livebird/karkas; kelapa/kopra/minyak; cherry kopi/green bean.
4. Denominator tercampur: kg, liter, butir, ekor, 100 ekor, ha, kolam 100 m², bulan, siklus dan tahun.
5. Label “laba bersih” tidak memiliki definisi biaya penuh; tenaga kerja keluarga, modal, penyusutan, sewa, susut, distribusi, bunga dan pajak sering tidak jelas.
6. BEP harga dan R/C ratio adalah metrik berbeda.
7. Aritmetika perkalian yang benar tidak membuktikan validitas input, sumber, atau generalisasi.
8. Klaim penutup bahwa seluruh 20 komoditas berbasis data nyata bertentangan dengan pengakuan dokumen bahwa studi kasus masih dibutuhkan untuk beberapa komoditas.

## 4. Sumber resmi pembanding — bukan substitusi otomatis

- BPS, SEP 2024 tanaman pangan/hortikultura/perkebunan, rilis 24 Januari 2025: https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html
- BPS, SEP 2024 peternakan, rilis 24 Januari 2025: https://www.bps.go.id/id/publication/2025/01/24/52f47865afe337fd047404a8/hasil-survei-ekonomi-pertanian-sep-2024-subsektor-peternakan.html
- BPS, Statistik Harga Produsen Pertanian 2025 tanaman pangan/hortikultura/perkebunan rakyat, rilis 24 April 2026; 37 provinsi: https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html
- BPS, Statistik Harga Produsen Pertanian 2025 peternakan/perikanan, rilis 24 April 2026; 38 provinsi: https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html
- BPS, Statistik Perusahaan Peternakan Unggas 2024, rilis 15 Agustus 2025: https://www.bps.go.id/id/publication/2025/08/15/64e7d72b5b7a74cb36e02ee6/statistik-perusahaan-peternakan-unggas-2024.html

Publikasi resmi di atas tetap perlu diekstrak per tabel/halaman, jenis usaha, unit, stage, bentuk produk dan periode. Seri harga resmi tidak otomatis memvalidasi biaya, yield, BEP atau laba dari DOCX.

## 5. Status intake dan translasi

| Tahap | Status |
|---|---|
| File Library ditemukan dan versi dikenali | complete |
| Seluruh 17 halaman teks dibaca | complete |
| Inventaris klaim per halaman | complete |
| Klasifikasi bukti dan pemeriksaan aritmetika awal | complete |
| Locator primer per angka | pending |
| Rekonsiliasi dengan sumber resmi | pending |
| Mapping 20 record ke ID katalog dan aktor/tier | pending |
| Staging record-by-record | pending |
| Persetujuan asumsi/fallback/imputasi | not approved |
| Runtime promotion | blocked |

Pertahankan angka mentah dan halaman asal; jangan menghapus atau menulis ulang file Library. Sumber yang belum ditemukan diberi status butuh_riset_lanjutan. Jangan mengisi NULL, menebak parameter, atau membuat nilai runtime pengganti tanpa persetujuan owner. Benchmark es kelapa tetap immutable dan bukan target kalibrasi dokumen ini.
