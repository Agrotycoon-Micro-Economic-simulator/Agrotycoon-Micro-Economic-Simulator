---
doc: STATUS
branch: feat/production-tier-taxonomy
updated_at: 2026-12-25
latest_code_test_sha: 464ff6d4df0faf9115e97e2d186dfbe94072d766
latest_ci_run_id: 51773833915
latest_ci_result: success_on_exact_sha_all_19_steps
latest_commit_report: docs/01-governance/commit-reports/2026-12-25-doc-integrity-handoff.md
---

# Agrotycoon — status snapshot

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

- Branch: `feat/production-tier-taxonomy`.
- Code/test SHA: `464ff6d4df0faf9115e97e2d186dfbe94072d766`.
- GitHub Actions run: `51773833915`.
- Hasil: **success pada exact SHA**. Seluruh 19 langkah workflow lulus, termasuk market/NPC/accounting, Library staging, transaction-document registry, original-artifact SHA-256 integrity, content reconciliation, owner approval/evidence resolver, inflation, fiscal ledger/adapter, benchmark guards, standalone regressions, browser smoke, dan E2E.
- Perubahan dokumentasi setelah SHA tersebut tidak otomatis tercakup oleh run ini. HEAD setelah checkpoint ini berisi commit dokumentasi saja, termasuk sinkronisasi handoff/TODO/contract; jangan menyebut SHA dokumentasi tersebut sebagai exact-SHA CI baru.

## 3. Kondisi data dan engine

| Area | Kondisi terakhir |
|---|---|
| Research evidence registry | 40 source records; 0 recipes |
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
