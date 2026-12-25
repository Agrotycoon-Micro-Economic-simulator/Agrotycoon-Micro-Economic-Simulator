# Model Akuntansi Perusahaan Nyata — Referensi untuk Engine Agrotycoon

Status: **research + accounting contract; not runtime implementation**  
Tanggal: 2026-12-10  
Branch: `feat/production-tier-taxonomy`

## 1. Tujuan dan batas penggunaan

Dokumen ini menerjemahkan struktur laporan keuangan perusahaan Indonesia yang benar-benar menerbitkan laporan keuangan auditan menjadi model akuntansi perusahaan di Agrotycoon. Data emiten adalah **benchmark struktur dan rasio historis**, bukan template margin universal untuk setiap pemain, skala, komoditas, atau wilayah. Angka perusahaan publik harus tetap terpisah dari skenario UMKM/petani/warung.

Acuan akuntansi UMKM: Ikatan Akuntan Indonesia (IAI), SAK Indonesia untuk EMKM. IAI menjelaskan bahwa standar ini menggunakan konsep entitas bisnis, pemisahan kekayaan pribadi dan usaha, biaya historis, serta laporan posisi keuangan, laba rugi, dan catatan atas laporan keuangan. Halaman resmi: https://web.iaiglobal.or.id/SAK-IAI/Tentang%20SAK%20EMKM. Ketentuan laporan minimum dan komparatif ada pada Bab 3 SAK EMKM: https://www.iaiglobal.or.id/v03/files/file_sak/emkm/files/basic-html/page20.html.

Untuk perusahaan publik dan grup besar, gunakan laporan keuangan konsolidasian auditan dan standar SAK/PSAK yang berlaku bagi entitas tersebut; jangan menyebut model sederhana EMKM sebagai standar emiten.

## 2. Contoh data perusahaan asli — unggas dan pakan

### 2.1 PT Japfa Comfeed Indonesia Tbk — laporan konsolidasian auditan 2025

Sumber primer perusahaan: https://www.japfacomfeed.co.id/financial-report  
Laporan auditan 31 Desember 2025: https://d1be5sn7lppxuh.cloudfront.net/assets/files/files/financial_report/01-2026/pt-japfa-tbk-cfs-as-of-31-december-2025-audited.pdf

Angka laporan laba rugi konsolidasian (dalam **juta rupiah**):

| Pos | 2025 | 2024 |
|---|---:|---:|
| Penjualan neto | 60.715.806 | 55.800.849 |
| Beban pokok penjualan | 47.524.497 | 44.582.719 |
| Laba bruto (hasil hitung penjualan − HPP) | 13.191.309 | 11.218.130 |
| Margin laba bruto (hasil hitung) | 21,72% | 20,10% |

Catatan: gross profit dan gross margin di atas adalah hitung aritmetis dari dua angka laporan; bukan kutipan pos terpisah. Angka 2025 bukan margin peternak broiler per siklus. Grup memiliki beragam segmen dan eliminasi konsolidasi.

Catatan HPP manufaktur 2025 dari laporan yang sama (juta rupiah):
- Bahan baku digunakan: 37.926.416
- Tenaga kerja langsung: 2.322.951
- Biaya pabrikasi: 7.338.135
- Total biaya produksi: 47.587.502
- Barang dalam proses awal: 1.295.018
- Pembelian barang dalam proses: 237.234
- Barang dalam proses akhir: (1.608.497)
- Beban pokok produksi: 47.511.257
- Persediaan barang jadi awal: 1.291.077
- Pembelian barang jadi: 347.434
- Persediaan barang jadi akhir: (1.625.271)
- Beban pokok penjualan: 47.524.497

Angka ini memperlihatkan bahwa HPP bukan sekadar bahan baku: ada tenaga kerja langsung, overhead manufaktur, perubahan WIP, dan perubahan persediaan barang jadi. Nilai dalam laporan tetap dalam juta rupiah; jangan salah menganggapnya rupiah.

### 2.2 PT Charoen Pokphand Indonesia Tbk — laporan tahunan/auditan 2025

Sumber primer laporan perusahaan: https://cp.co.id/wp-content/uploads/2026/04/Annual-Report-CPIN-2025.pdf

Angka laporan laba rugi konsolidasian (dalam **juta rupiah**):

| Pos | 2025 | 2024 |
|---|---:|---:|
| Penjualan neto | 70.704.988 | 67.477.992 |
| Beban pokok penjualan | 58.284.531 | 57.057.835 |
| Laba bruto | 12.420.457 | 10.420.157 |
| Margin laba bruto (hasil hitung) | 17,56% | 15,44% |

Laporan juga menyajikan keuntungan perubahan nilai wajar aset biologis sebagai pos terpisah. Untuk simulasi, perubahan nilai wajar aset biologis tidak boleh disamakan dengan penerimaan kas penjualan atau margin operasi rutin.

### 2.3 BPS — benchmark perusahaan peternakan unggas 2024

Sumber: BPS, *Statistik Perusahaan Peternakan Unggas 2024*, katalog 5304004, publikasi 05200.25009, rilis 2025-08-15. PDF dan metadata tercatat di register riset komoditas.

| Jenis usaha | Nilai produksi | Total biaya | Laba rata-rata | Basis |
|---|---:|---:|---:|---|
| Perusahaan broiler | Rp33.053 | Rp28.837 | Rp4.216 | per ekor/siklus (angka preliminary BPS) |
| Perusahaan layer | Rp925.584 | Rp583.491 | Rp342.093 | per ekor/tahun (angka preliminary BPS) |

Sumber memecah struktur biaya: konsentrat, jagung, DOC, upah, obat, listrik/air, BBM dan komponen lain. Ini lebih dekat ke unit economics perusahaan unggas daripada margin konsolidasi emiten, tetapi tetap merupakan rata-rata perusahaan formal, bukan usaha rumahan. Jangan gabungkan denominator per ekor/siklus dengan per ekor/tahun.

## 3. Arsitektur akuntansi perusahaan di game

Setiap perusahaan adalah entitas terpisah dari dompet pribadi pemain. Setiap transaksi menghasilkan jurnal berpasangan (debit = kredit), memiliki tanggal, referensi transaksi, unit bisnis, komoditas, kuantitas, harga, pajak, pihak lawan, dan sumber nilai.

### 3.1 Kelompok akun minimum

| Kelompok | Akun utama |
|---|---|
| Aset lancar | Kas/bank, piutang usaha, persediaan bahan baku, WIP, barang jadi, uang muka |
| Aset tidak lancar | Tanah (jika dimiliki), bangunan, mesin, kendaraan, akumulasi penyusutan |
| Liabilitas lancar | Utang usaha, utang gaji, utang pajak, beban akrual, pinjaman jatuh tempo |
| Liabilitas jangka panjang | Pinjaman bank/obligasi, kewajiban sewa jangka panjang |
| Ekuitas | Modal disetor, tambahan modal, saldo laba, dividen |
| Pendapatan | Penjualan per produk, pendapatan jasa, pendapatan sampingan |
| Kontra-pendapatan | Retur, diskon, rabat, potongan penjualan |
| HPP | Bahan baku terpakai, tenaga kerja langsung, overhead produksi, perubahan WIP dan barang jadi |
| Beban operasi | Penjualan, distribusi, administrasi, gaji kantor, utilitas, pemeliharaan, asuransi |
| Beban non-operasi | Bunga, rugi pelepasan aset, selisih kurs |
| Pajak | Pajak kini/terutang dan pajak dibayar di muka sesuai model pajak yang ditetapkan |

### 3.2 Jurnal transaksi dasar

| Peristiwa | Debit | Kredit |
|---|---|---|
| Pemilik menyetor modal | Kas | Modal disetor |
| Membeli bahan baku tunai | Persediaan bahan baku | Kas |
| Membeli bahan baku kredit | Persediaan bahan baku | Utang usaha |
| Memakai bahan baku produksi | WIP | Persediaan bahan baku |
| Membukukan tenaga kerja langsung | WIP | Kas/utang gaji |
| Membebankan overhead produksi | WIP | Kas/utang/akumulasi biaya |
| Produk selesai diproduksi | Persediaan barang jadi | WIP |
| Menjual secara kredit | Piutang usaha | Penjualan |
| Mengakui HPP saat penjualan | HPP | Persediaan barang jadi |
| Pelanggan membayar piutang | Kas | Piutang usaha |
| Membayar utang pemasok | Utang usaha | Kas |
| Membeli mesin | Aset tetap | Kas/utang |
| Penyusutan periodik | Beban penyusutan | Akumulasi penyusutan |
| Membayar bunga pinjaman | Beban bunga | Kas/utang bunga |
| Membayar pajak terutang | Utang pajak | Kas |

Pajak keluaran/masukan, PPN, PPh, aset biologis, sewa dan instrumen keuangan perlu modul/aturan khusus; jangan hardcode satu tarif untuk semua badan usaha dan transaksi.

## 4. Rumus operasional

- Penjualan neto = penjualan bruto − retur − diskon − rabat.
- Biaya bahan baku terpakai = persediaan awal bahan baku + pembelian bersih + biaya angkut masuk − persediaan akhir bahan baku.
- Biaya produksi = bahan baku terpakai + tenaga kerja langsung + overhead produksi.
- HPP produksi = WIP awal + biaya produksi − WIP akhir.
- HPP penjualan = barang jadi awal + HPP produksi + pembelian barang jadi − barang jadi akhir.
- Laba bruto = penjualan neto − HPP penjualan.
- Laba operasi = laba bruto − beban penjualan − beban administrasi/umum − beban operasi lain.
- Laba sebelum pajak = laba operasi + pendapatan non-operasi − beban non-operasi.
- Laba bersih = laba sebelum pajak − beban pajak.
- Arus kas operasi tidak sama dengan laba bersih; perubahan piutang, persediaan, utang, dan pos nonkas harus direkonsiliasi.
- Persediaan kuantitas harus memiliki unit fisik dan nilai biaya; kehilangan/kerusakan dicatat sebagai susut/penurunan nilai, bukan dihapus diam-diam.

## 5. Laporan minimum yang harus dihasilkan engine

1. **Jurnal umum dan buku besar** — transaksi per akun, debit/kredit, referensi dan saldo.
2. **Neraca saldo** — pemeriksaan total debit = kredit.
3. **Laporan laba rugi** — penjualan neto, HPP, laba bruto, beban operasi, laba operasi, bunga, pajak, laba bersih.
4. **Laporan posisi keuangan** — aset, liabilitas, ekuitas.
5. **Laporan arus kas** — operasi, investasi, pendanaan.
6. **Kartu persediaan** — kuantitas masuk/keluar, batch, biaya satuan, metode biaya, susut, WIP dan barang jadi.
7. **Laporan biaya produksi** — bahan baku, tenaga kerja langsung, overhead, yield, reject, kapasitas dan biaya per unit.
8. **Laporan unit economics** — kontribusi per unit, break-even, kapasitas terpakai, margin dan hasil per lini bisnis.
9. **Catatan laporan** — kebijakan, asumsi, sumber benchmark, perubahan parameter dan ketidakpastian.

Untuk entitas UMKM, tiga laporan minimum SAK EMKM adalah posisi keuangan, laba rugi, dan catatan atas laporan keuangan. Engine dapat menghasilkan laporan tambahan di atas untuk kebutuhan simulasi manajemen. Untuk perusahaan besar, format dan pengakuan mengikuti SAK/PSAK relevan.

## 6. Perlakuan biaya dan kontrol agar tidak terjadi laba palsu

- Pisahkan biaya variabel, biaya tetap, capex, depresiasi, biaya pembiayaan, pajak, dan biaya pribadi.
- Biaya angkut masuk bahan baku dimasukkan ke biaya perolehan persediaan jika langsung terkait; distribusi ke pelanggan dibukukan sesuai klasifikasi biaya penjualan.
- Biaya tenaga kerja produksi masuk biaya konversi; gaji administrasi tidak dipindahkan ke HPP.
- Penyusutan mesin dialokasikan ke overhead berdasarkan kapasitas normal dan dasar alokasi yang terdokumentasi.
- Produk sampingan/by-product memiliki kuantitas, nilai realisasi, dan aturan alokasi yang eksplisit. Jangan menghitung produk sampingan sebagai pendapatan tanpa biaya/yield.
- Persediaan internal antarunit perusahaan: eliminasi penjualan dan pembelian internal saat menyusun laba terintegrasi grup; jangan menggandakan laba pada transfer internal.
- Harga transfer antarperusahaan tetap dicatat pada entitas masing-masing; laporan konsolidasi mengeliminasi transaksi intra-grup.
- Rumah tangga pemain (makan, listrik rumah, bensin pribadi) bukan beban perusahaan.
- Setoran pemilik, pinjaman, dan pembelian mata uang game bukan penjualan usaha.
- Laba kas, laba akuntansi, laba operasi dan sisa kas setelah biaya hidup adalah metrik berbeda.

## 7. Kontrak data siap-engine

Record akuntansi minimal:
`entity_id`, `fiscal_period`, `journal_id`, `transaction_id`, `account_code`, `debit`, `credit`, `currency`, `commodity_id`, `process_node_id`, `quantity`, `unit`, `inventory_batch_id`, `counterparty_id`, `tax_code`, `source_evidence_id`, `evidence_class`, `created_at`, `reversal_of`.

Aturan validasi:
- debit total = kredit total per jurnal;
- saldo akun mengikuti normal balance;
- kuantitas stok tidak negatif kecuali mekanik utang/backorder memang didefinisikan;
- penjualan barang menurunkan stok dan mengakui HPP pada transaksi yang sama secara atomik;
- WIP dan barang jadi harus konsisten dengan hasil produksi dan reject;
- laba tidak boleh dipublikasikan bila data biaya wajib hilang;
- saldo awal + mutasi = saldo akhir;
- tidak boleh ada transaksi terhitung dua kali;
- transaksi batal harus memakai reversal, bukan menghapus histori.

## 8. Gap riset dan implementasi

1. Ekstrak laporan keuangan auditan 2025/2024 perusahaan publik lintas sektor yang relevan: pangan/agribisnis, perikanan, perkebunan, pertambangan, energi, manufaktur dan semen. Gunakan laporan konsolidasian audited dan catatan segmen, bukan headline margin saja.
2. Untuk setiap emiten: catat laporan auditor, tanggal, mata uang/skala angka, segmen, revenue, COGS, persediaan, biaya bahan baku, tenaga kerja, overhead, aset biologis (bila ada), capex, depresiasi, utang, bunga, pajak dan arus kas.
3. Cocokkan angka perusahaan dengan komoditas dan proses yang benar; jangan gunakan gross margin grup untuk harga Tier 1 atau laba satu perusahaan untuk semua perusahaan.
4. Periksa modul existing `js/unit_economics.js`, ledger, inventory dan accounting sebelum mengubah runtime. Dokumen kontrak saat ini menyebut kalkulator unit economics telah ada, tetapi belum wired ke seluruh UI/transaksi; status aktual wajib diuji.
5. Buat test integritas jurnal, neraca saldo, inventory-to-COGS, WIP, aset tetap/depresiasi, pajak, transaksi internal, reversal dan rekonsiliasi arus kas sebelum menyatakan akuntansi perusahaan matang.

## 9. Sumber utama

- IAI — Tentang SAK EMKM: https://web.iaiglobal.or.id/SAK-IAI/Tentang%20SAK%20EMKM
- IAI — SAK EMKM Bab 3, laporan keuangan minimum dan komparatif: https://www.iaiglobal.or.id/v03/files/file_sak/emkm/files/basic-html/page20.html
- IAI — SAK EMKM Bab 4, posisi keuangan: https://www.iaiglobal.or.id/v03/files/file_sak/emkm/files/basic-html/page21.html
- IAI — SAK EMKM Bab 5, laba rugi: https://www.iaiglobal.or.id/v03/files/file_sak/emkm/files/basic-html/page23.html
- Japfa — portal laporan keuangan: https://www.japfacomfeed.co.id/financial-report
- Japfa — laporan konsolidasian auditan 31 Desember 2025: https://d1be5sn7lppxuh.cloudfront.net/assets/files/files/financial_report/01-2026/pt-japfa-tbk-cfs-as-of-31-december-2025-audited.pdf
- Charoen Pokphand Indonesia — laporan tahunan 2025: https://cp.co.id/wp-content/uploads/2026/04/Annual-Report-CPIN-2025.pdf
- BPS — Statistik Perusahaan Peternakan Unggas 2024, katalog 5304004 / publikasi 05200.25009, 15 Agustus 2025.

Referensi emiten di atas adalah laporan historis. Tidak ada angka benchmark emiten yang dipromosikan menjadi harga game atau parameter runtime dalam dokumen ini.
