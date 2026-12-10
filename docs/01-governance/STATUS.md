---
doc: STATUS
branch: feat/production-tier-taxonomy
head_sha_verified_before_status_refresh: 7b14d187a6ec7d956be84ea324d1ad5911a47300
head_verified_at: 2026-12-10
last_ci_verified_commit: eb79a7bbf7d8e8c602e41097f8b11149522fb75b
last_ci_run_id: 48553416917
last_ci_result: success
last_ci_scope: code_and_tests_at_last_ci_commit
updated_at: 2026-12-10
---

# STATUS — titik masuk kerja agent

**Baca berurutan:** STATUS.md → DECISIONS.md → docs/AGENT_HANDOFF.md → kontrak/dokumen domain yang relevan. Arsip handoff hanya dibuka untuk sejarah.

## Kondisi repository
- Branch kerja: `feat/production-tier-taxonomy`.
- HEAD terakhir diverifikasi sebelum commit refresh STATUS ini: `7b14d187a6ec7d956be84ea324d1ad5911a47300`. Karena pembaruan STATUS menghasilkan commit baru, agent berikutnya tetap wajib fetch HEAD branch sebelum write.
- CI terakhir yang terverifikasi: run `48553416917`, SUCCESS untuk commit kode/test `eb79a7bbf7d8e8c602e41097f8b11149522fb75b`.
- Commit dokumentasi setelah commit CI tersebut tidak mengubah kode/test pada rangkaian perubahan yang diperiksa. Jangan menyebut HEAD terbaru telah diuji CI; tidak ada run baru yang diklaim.
- Handoff lama 511 KB disalin utuh ke `docs/handoff/archive/AGENT_HANDOFF_legacy_2026-12-10.md`; `docs/AGENT_HANDOFF.md` sekarang menjadi pedoman ringkas.

## Fase aktif
**Konsolidasi aturan kerja dan maturasi data ekonomi.** Riset → translasi parameter harga game → runtime tetap jalur terpisah. DOCX/Library → staging → approval → integrasi sistem. Gameplay/UI/NPC belum menjadi prioritas implementasi.

## Keputusan sistem NPC yang berlaku
- Populasi statistik/background: 200.000.000, dimodelkan agregat, bukan object NPC.
- Pool NPC low-fidelity hingga 5.000 boleh disediakan dalam keadaan OFF/non-simulated ketika tidak diperlukan.
- NPC individual aktif: target 100–500 sesuai kapasitas perangkat dan hasil profiling.
- Maksimal 20 NPC terlihat dalam satu vision/viewport karakter; komposisi berganti ketika karakter berpindah.
- Dialog/pidato (termasuk 1.000+ konten untuk presiden) adalah data naratif berbasis kondisi, bukan jumlah object NPC.
- Keputusan desain ini belum membuktikan implementasi runtime.

## Gate dan blocker
1. Skema dan folder staging DOCX/Library belum menjadi jalur intake runtime yang selesai; record harus diklasifikasi dan disetujui sebelum integrasi.
2. Penggunaan NULL sebagai nilai operasional, fallback, imputasi, proksi, asumsi, atau data sintetis memerlukan izin owner.
3. Kelengkapan bukti, bentuk produk, denominator, satuan, dan regional crosswalk masih harus diverifikasi per komoditas; jangan klaim 60/60 siap.
4. Translasi harga harus dibuktikan terhubung ke inisialisasi market runtime sebelum dinyatakan terintegrasi.
5. Batas NPC existing 1.000–5.000 pada modul lama perlu direkonsiliasi saat fase implementasi disetujui; jangan ubah kode pada fase dokumentasi ini.
6. Konflik angka biaya/upah kelapa yang belum diklarifikasi tetap open item; jangan diselesaikan dengan tebakan.

## Tiga pekerjaan berikutnya
1. Audit semua DOCX/Library dan petakan record desain ke staging dengan sumber, halaman, scope, satuan, periode, dan approval status.
2. Audit dokumen GitHub untuk duplikasi dan ketidakrelevanan; ajukan daftar kandidat penghapusan kepada owner sebelum menghapus apa pun.
3. Lanjutkan validasi evidence/crosswalk dan integrasi ekonomi sesuai kontrak existing, tanpa membuat nilai pengganti tanpa izin.

## Larangan
- Jangan ubah `main`, branch, riwayat Git, `peta.html`, atau `js/map_engine.js`.
- Jangan menghapus dokumen/data yang belum disetujui owner.
- Jangan mengarang atau mengimputasi nilai; jangan memakai NULL sebagai nilai runtime tanpa izin.
- Jangan mengimplementasikan UI/NPC/streaming sebelum gate data dan persetujuan fase.
- Jangan klaim test/CI lulus tanpa hasil run untuk commit yang dinyatakan.
