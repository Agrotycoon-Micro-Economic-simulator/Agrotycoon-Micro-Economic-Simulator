# TODO & TASK PROGRESS — Agrotycoon

> **Sumber tunggal status tugas.** Agent wajib membaca dokumen ini setelah `AGENT_HANDOFF.md`, `STATUS.md`, dan `DECISIONS.md`. Jangan membuat daftar TODO paralel di laporan commit atau handoff.

## Aturan pencatatan

- Gunakan ID tugas permanen `AT-###`; ID tidak boleh dipakai ulang atau dihapus. Tugas baru ditambahkan di bagian akhir dengan ID berikutnya.
- Persentase hanya menunjukkan bagian pekerjaan yang sudah selesai dan dibuktikan. Gunakan 0%, 25%, 50%, 75%, atau 100% agar konsisten; angka antara boleh dipakai bila ada ukuran yang jelas.
- Setiap tugas wajib memiliki: tujuan/ruang lingkup, progres, status, kriteria selesai, bukti/artefak, dan dependensi atau blocker.
- **100% berarti kriteria tugas tersebut telah terpenuhi dan diverifikasi**, bukan berarti seluruh domain/proyek selesai. Tugas 100% dapat dilewati dalam pekerjaan rutin.
- Audit ulang tugas 100% hanya jika ada perubahan dependensi/kode/data/keputusan, temuan baru, test/CI gagal, indikasi regresi, atau permintaan owner. Audit ulang tidak otomatis menurunkan progres; bila ditemukan cacat, buka log revisi dan hitung ulang status sesuai dampak.
- Setiap perbaikan pada tugas selesai wajib dicatat pada **Log revisi** tugas: tanggal, alasan pemicu, perubahan, bukti/test, commit, dampak progres/status. Jangan menimpa atau menghapus riwayat.
- Bila ruang lingkup tugas berubah, pertahankan ID dan catat perubahan ruang lingkup di log; pecah menjadi sub-tugas baru hanya bila unit kerja memang independen.
- Laporan commit tidak mengulang uraian tugas. Cukup tulis delta, misalnya `AT-003: 20% → 50%`, hasil yang ditambahkan, test/CI, blocker, dan ID log revisi bila ada.
- Bila commit menyentuh beberapa tugas, cantumkan semua ID dan delta. Jika tidak ada perubahan progres, tulis `progress unchanged` dan alasan singkat.
- Status yang diperbolehkan: `todo`, `in_progress`, `blocked`, `done`, `reopened`.
- Tidak boleh memberi 100% jika integrasi runtime, cakupan, atau pengujian yang menjadi kriteria tugas belum dibuktikan. `not run` bukan `pass`.
- Tugas baru yang muncul selama pekerjaan langsung ditambahkan di sini sebelum atau bersamaan dengan implementasi pertamanya.

## Active task register

| ID | Tugas | Progres | Status | Kriteria 100% / bukti utama | Dependensi / blocker |
|---|---|---:|---|---|---|
| AT-001 | Audit semantik dan aritmetika tiga dokumen Library komoditas/peternakan yang sudah diidentifikasi | 100% | done | Audit awal `LIBRARY_DOCX_SOURCE_AUDIT.md` dan audit 17 halaman `LIBRARY_DATA_PETERNAKAN_PERTANIAN_PAGE_AUDIT.md` tersedia; hasilnya tetap berstatus audit bukti, bukan impor runtime | Audit primer dan verifikasi angka adalah tugas terpisah |
| AT-002 | Lengkapi locator sumber primer untuk 20 kelompok komoditas/produk dari audit `data peternakan dan pertanian.docx` | 0% | todo | Setiap angka yang hendak dipakai memiliki sumber primer, halaman/tabel/seri, periode, geografi, bentuk produk, satuan, denominator, dan status verifikasi; gap tetap ditandai bila sumber tidak tersedia | AT-001 |
| AT-003 | Ekstraksi dan rekonsiliasi riset resmi komoditas (BPS/Kementan/Bapanas dan sumber sektoral) | 0% | todo | Register bukti memiliki provenance dan definisi sebanding; konflik dan data NULL tercatat tanpa imputasi | AT-002; keputusan D-009 |
| AT-004 | Lengkapi mesin/crosswalk bukti-ke-parameter game secara terpisah dari riset mentah | 0% | todo | Crosswalk memiliki pemetaan eksplisit evidence → transformasi yang disetujui → parameter game, tanpa menyalin harga riset langsung; seluruh input dan status missing terlacak | Kontrak translasi dan keputusan owner; periksa D-009 |
| AT-005 | Audit jalur runtime dan integrasi crosswalk, harga, produksi Tier 1–4, inventori, dan akuntansi | 0% | todo | Call path aktual terdokumentasi; modul existing digunakan; tidak ada engine tandingan; integrasi dibuktikan melalui test | AT-004; inspeksi kode dan kontrak |
| AT-006 | Lengkapi unit economics dan rantai proses Tier 1–4 untuk 60 komoditas | 0% | todo | Coverage per komoditas dan per proses terbukti: unit, HPP, tenaga kerja, kapasitas, waktu, modal, stok, susut, hasil samping, mass balance, margin, aktor, dan test; tidak mengarang nilai kosong | AT-002–AT-005; approval untuk asumsi |
| AT-007 | Validasi pasar regional/nasional, supply-demand, konsumsi, logistik, kapasitas, dan intervensi pemerintah | 0% | todo | Model dan data terintegrasi pada runtime dengan test skenario wilayah/krisis; stok, impor, distribusi, dan harga konsisten | AT-003–AT-006 |
| AT-008 | Validasi akuntansi perusahaan dan rumah tangga end-to-end | 0% | todo | Ledger double-entry, inventory/COGS/WIP, transaksi, payroll, pajak, depresiasi, cash flow, dan pemisahan dana lolos test integrasi | AT-005–AT-007 |
| AT-009 | Audit seluruh tautan Markdown repository | 0% | todo | Seluruh tautan internal yang relevan diperiksa terhadap path/anchor aktual; broken links diperbaiki atau dicatat; cakupan audit terdokumentasi | Tidak ada |
| AT-010 | Verifikasi CI dan regresi pada HEAD branch terkini | 0% | todo | Test suite relevan dan CI berjalan pada SHA tepat yang dilaporkan; hasil dan kegagalan pertama tercatat | Perubahan kode/test terkait |

## Log revisi tugas selesai

Belum ada revisi setelah register ini dibuat. Tambahkan entri baru di bawah tugas terkait bila AT-001 atau tugas lain yang sudah `done` perlu diperbaiki/audit ulang.

## Template penambahan tugas

Tambahkan baris baru dengan ID berikutnya dan lengkapi:
- Tujuan/ruang lingkup:
- Progres awal: 0%
- Status: todo
- Kriteria 100%:
- Bukti/artefak:
- Dependensi/blocker:
- Riwayat perubahan ruang lingkup/log revisi:
