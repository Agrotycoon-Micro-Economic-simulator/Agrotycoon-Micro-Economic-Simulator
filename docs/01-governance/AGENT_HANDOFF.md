# AGENT HANDOFF — Agrotycoon Micro-Economic Simulator

> **DOKUMEN PERTAMA WAJIB DIBACA — jangan mulai dari file lain.** Sebelum bekerja, baca `AGENTS.md` (kebijakan agent branch aktif) dan `.github/AGENT_SUPERVISOR.md` (rubrik pengawas), lalu baca dokumen ini secara utuh. Dokumen ini adalah kontrak operasi lintas-sesi dan lintas-agent. Setelah selesai, baca berurutan `docs/01-governance/STATUS.md`, `docs/01-governance/DECISIONS.md`, dan `docs/01-governance/TODO.md`, lalu README folder domain dan kontrak domain yang relevan. Jika konteks chat terputus, ulangi urutan ini; jangan mengandalkan ringkasan chat atau ingatan agent.

## 1. Aturan kerja yang tidak dapat dilanggar

1. Identitas proyek: **Agrotycoon — Micro-Economic Simulator**, simulasi ekonomi/bisnis edukatif 2D. Prioritas fase sekarang adalah pematangan data, rantai produksi, unit economics, akuntansi, pasar regional/nasional, dan integrasi engine. Gameplay/UI baru dikerjakan setelah gate ekonomi lolos. Jangan menganggap desain konseptual sebagai fitur runtime.
2. Kerjakan hanya pada branch yang dikonfirmasi owner. Branch kerja saat ini yang perlu diverifikasi ulang: `feat/production-tier-taxonomy`. Jangan menyentuh `main`, membuat branch baru, merge, cherry-pick, reset, force-push, atau mengubah riwayat tanpa izin eksplisit.
3. Sebelum setiap sesi write: fetch branch dan HEAD terbaru, periksa working target, baca STATUS dan keputusan relevan. Jangan mengandalkan SHA/status dari handoff lama.
4. Jangan mengubah kode, data, parameter, kontrak, atau dokumen di luar lingkup tugas yang disetujui. Bila instruksi ambigu atau berdampak destruktif, berhenti dan tanya owner.
5. Jangan menghapus dokumen, data, field, atau catatan yang tampak tidak relevan/berulang sebelum mengidentifikasi dampak referensi dan meminta persetujuan owner. Konsolidasikan duplikasi di dokumen operasional; pertahankan sumber historis kecuali owner menyetujui penghapusan.
6. Jangan mengklaim implementasi, cakupan, test, atau CI selesai tanpa memeriksa kode aktual dan hasil run yang sesuai commit.
7. Jangan membuat engine tandingan. Perluas modul dan kontrak existing setelah memeriksa integrasi, API, test, serta kompatibilitas save.
8. Jangan mengubah `peta.html` atau `js/map_engine.js`; keduanya berada di luar lingkup pekerjaan saat ini.
9. Setiap perubahan harus memiliki alasan, sumber, cakupan, test, dan commit yang dapat ditelusuri. **Setiap commit wajib memiliki laporan ringkas tersendiri** di `docs/01-governance/commit-reports/`. Detail tugas/progres berada di `TODO.md`; laporan cukup memuat SHA/parent, scope, delta ID tugas, test/CI SHA tepat, blocker, dan langkah berikutnya. Jika SHA baru diketahui setelah commit dibuat, commit berikutnya harus menambahkan laporan untuk commit sebelumnya; jangan membiarkan commit tanpa laporan melewati handoff sesi. Update STATUS dan log bulanan setelah perubahan state pekerjaan yang material.

## 2. Otoritas dan pemisahan sumber

Urutan otoritas:
- Instruksi dan keputusan owner yang paling baru dan eksplisit.
- Kontrak runtime dan kode repository untuk perilaku yang benar-benar sudah diimplementasikan.
- Dokumen riset untuk observasi empiris, dengan sumber, periode, geografi, bentuk produk, satuan, dan denominator.
- DOCX, gambar, screenshot, serta hasil agent lain sebagai bahan desain/proposal yang wajib ditranslasikan dan diverifikasi; bukan data runtime otomatis.

Jangan mencampur:
- **Riset empiris**: menjelaskan kondisi dunia nyata dan menjadi dasar rentang/driver.
- **Parameter game**: angka desain/balancing yang disetujui owner.
- **Runtime state**: nilai yang benar-benar digunakan engine saat permainan berjalan.
- **Proposal agent**: belum menjadi keputusan sampai disetujui owner.

Riset tidak disalin mentah menjadi harga game. Riset diterjemahkan menjadi parameter harga game melalui protokol yang terpisah. DOCX diterjemahkan menjadi data/fitur sistem game melalui staging dan approval. Jangan menyamakan harga riset dengan harga game.

## 3. Gate data: NULL, asumsi, dan data sintetis

- Nilai sumber yang kosong/NULL harus dipertahankan sebagai status sumber; NULL tidak sama dengan nol.
- Agent **wajib meminta izin owner sebelum menggunakan NULL sebagai nilai operasional, membuat fallback, mengisi data kosong, melakukan imputasi/interpolasi, memakai proksi wilayah/komoditas, atau menciptakan angka/asumsi/data sintetis** untuk balancing atau runtime.
- Jangan mengganti NULL dengan 0, rata-rata, harga provinsi tetangga, estimasi, atau angka hasil karangan.
- Perhitungan turunan hanya boleh dilakukan bila seluruh input, satuan, denominator, formula, dan transformasinya berasal dari sumber/aturan yang valid. Catat jejak perhitungannya; asumsi tambahan tetap memerlukan izin.
- Data sintetis khusus test harus diberi label test-only, dipisahkan dari dataset produksi, dan tidak boleh bocor ke runtime.
- Jika izin belum ada atau sumber tidak cukup: biarkan gap terbuka, beri status `butuh_riset_lanjutan`/blocked, dan laporkan.

Target kelengkapan katalog bukan alasan untuk mengarang data. Laporkan coverage per komoditas dan per jenis bukti; jangan menyatakan 60/60 siap hanya karena katalog memiliki 60 ID.

## 4. Intake DOCX/Library → staging → runtime

Tidak ada angka DOCX atau Library yang boleh langsung masuk ke data runtime.

Alur wajib:
1. Identifikasi dokumen, versi, bagian/halaman, dan record asal.
2. Ekstrak nilai mentah tanpa mengubah makna.
3. Pisahkan aktor rantai nilai, tier produksi, market stage, bentuk produk, siklus, wilayah, periode, satuan, denominator, dan jenis keuntungan.
4. Catat klasifikasi bukti, formula turunan, ketidakpastian, konflik, dan status approval.
5. Masukkan record ke `data/library_staging/` setelah skema staging disetujui/tersedia.
6. Validasi silang dengan riset, keputusan owner, katalog runtime, dan test.
7. Minta persetujuan untuk asumsi atau pilihan yang belum ditetapkan.
8. Baru setelah gate lolos, translasi ke struktur runtime existing dan tambahkan test regresi.

Field staging minimum: `record_id` stabil, `source_doc`, `section/page`, `metric`, `value_raw`, `unit`, `scope`, `period`, `geography`, `denominator`, `evidence_class`, `originator`, `approval_status`, `decision_id`, `runtime_status`, `gate`. Jangan mengarang field value yang tidak tersedia; gunakan status missing dan minta izin bila perlu nilai pengganti.

Audit intake terbaru: baca `docs/02-research/commodities/LIBRARY_DOCX_SOURCE_AUDIT.md` sebelum mengambil angka dari Library; status audit tidak berarti seluruh halaman DOCX telah diekstrak.

Koreksi semantik wajib: angka profit harus melekat pada aktor dan aktivitas yang menghasilkan profit. Contoh yang pernah ditemukan pada DOCX ayam pedaging: profit pemotongan/retail tidak boleh ditempatkan sebagai profit Tier 1/livebird. Pisahkan tiap aktor dan tahapan rantai nilai; jangan memindahkan angka antar-tier tanpa dasar.

## 5. Keputusan owner yang harus dihormati

Rujuk `docs/01-governance/DECISIONS.md` untuk register aktif dan riwayat supersede. Pokok yang sudah ditetapkan:
- Benchmark warung kelapa owner bersifat immutable dan tidak boleh direkalibrasi oleh data nasional.
- Kelapa utuh yang dijual langsung adalah **kelapa obat**, Rp13.000/butir.
- Es kelapa dijual Rp5.000/gelas; satu kelapa menghasilkan empat gelas. Harga jual per gelas adalah ALL-IN termasuk plastik/cup, gula merah, es, upah, dan komponen terkait. Jangan menambahkan komponen tersebut sekali lagi di atas harga jual.
- Riset kelapa nasional/BPS adalah lapisan bukti berbeda; tidak menggantikan benchmark usaha owner.
- Urutan harga game: validasi bukti → translasi rentang/floor/ceiling → stabilisasi dan validasi runtime → baru kemudian lapisan dinamis seperti inflasi, kebijakan pemerintah, dan event sesuai gate.
- Desain sistem dari DOCX/Library wajib ditranslasikan, bukan disalin mentah.
- Populasi dan NPC mengikuti kontrak pada Bagian 6.
- Tampilan UI ringkas dan detail dibuka melalui interaksi; desain didokumentasikan sebelum implementasi UI.

Jangan mengubah nilai benchmark kelapa. Konflik angka upah atau biaya yang belum diklarifikasi harus dicatat sebagai open item, bukan diselesaikan dengan tebakan.

## 6. Kontrak konseptual populasi, NPC, dan streaming dunia

Angka di bagian ini adalah keputusan desain owner; **bukan klaim bahwa implementasinya sudah tersedia**.

### 6.1 Populasi statistik
- Populasi latar nasional: **200.000.000** sebagai representasi statistik/agregat.
- Jangan membuat 200 juta object, thread, actor, atau proses NPC.
- Modelkan kebutuhan, konsumsi, tenaga kerja, produksi, dan perilaku ekonomi melalui kohort/agregat sesuai desain dan kemampuan engine.

### 6.2 NPC low-fidelity / background
- Boleh tersedia pool/representasi hingga **5.000 NPC**, tetapi sistem individualnya dalam keadaan **OFF/non-simulated** ketika tidak diperlukan.
- NPC off tidak menjalankan AI, pathfinding, percakapan, atau update per-frame. Status dan atributnya disimpan sebagai data.
- Mereka dapat dipilih/diaktifkan sesuai lokasi, kebutuhan adegan, pekerjaan, dan desain; bukan berarti seluruh 5.000 aktif bersamaan.

### 6.3 NPC aktif dan NPC terlihat
- Target NPC individual yang benar-benar aktif: **100–500**, disesuaikan kapasitas perangkat dan pengujian performa.
- Batas NPC yang boleh terlihat dalam satu vision/viewport karakter: **maksimal 20** pada satu waktu.
- Ketika karakter berpindah, komposisi NPC yang terlihat dapat berubah mengikuti area/vision. NPC yang keluar dari area tidak harus tetap dirender atau menjalankan AI; simpan state yang diperlukan dan nonaktifkan sesuai lifecycle.
- Batas 20 adalah batas tampilan per vision, bukan jumlah total NPC aktif dunia. Batas 100–500 adalah target sistem aktif, bukan jumlah yang wajib selalu hidup.
- Kelompok NPC aktif dapat mencakup aktor layanan/otoritas dan karakter penting seperti presiden, wakil presiden, hakim, polisi, tentara, petugas pajak, petugas pos, serta peran lain sesuai desain. Aktivasi didasarkan pada konteks, bukan semua tokoh selalu aktif.

### 6.4 NPC tambahan dan percakapan
- NPC tambahan seperti petani, dokter, pedagang, dan warga dapat menjadi karakter kontekstual. Respons mereka mengikuti pekerjaan, pengetahuan, lokasi, waktu, kondisi ekonomi, dan situasi yang dirancang.
- Percakapan/pidato adalah **konten naratif berbasis data**, bukan alasan membuat satu object NPC permanen untuk setiap dialog.
- Sistem government dapat memiliki 1.000+ variasi dialog/pidato presiden atau tokoh lain. Konten dipilih berdasarkan peristiwa, kebijakan, krisis, agenda, hubungan, dan state game. Jumlah dialog tidak sama dengan jumlah NPC aktif.
- Narasi harus memiliki ID, kondisi pemicu, aktor, konteks, prioritas, dan aturan agar tidak bertentangan dengan state game.

### 6.5 Streaming bangunan dan entitas
- Bangunan/entitas di luar area interaksi disimpan sebagai data, bukan object aktif penuh.
- Aktifkan detail ketika pemain mendekati, melewati, membuka, atau memasuki area sesuai desain.
- Deaktivasi harus menjaga state penting secara lossless; aktivasi/deaktivasi harus idempotent dan tidak menggandakan transaksi, stok, pekerja, atau entitas.
- Uji kelak: save/load, pindah area, duplikasi state, konsistensi ekonomi saat offscreen, budget memori, dan batas NPC terlihat/aktif.

## 7. Kontrak UI dan gameplay

- Referensi pola: FarmVille dan Sim Companies untuk tampilan manajemen ringkas; konsep streaming dunia terinspirasi dari aktivasi area pada game open-world modern.
- Layar utama menampilkan informasi inti dan aksi utama. Detail bisnis, bangunan, laporan, pekerja, transaksi, dan sistem pemerintahan dibuka melalui klik/tap ke layar atau panel detail.
- Setiap layar harus memiliki ID, tujuan, data yang dibaca, aksi yang tersedia, navigasi, empty/error state, dan kontrak engine.
- UI/gameplay belum menjadi prioritas implementasi sebelum data dan sistem ekonomi matang. Dokumentasikan blueprint; jangan mulai coding UI tanpa persetujuan fase.

## 8. Prioritas engineering

Urutan prioritas:
1. Audit dan rapikan bukti/data mentah tanpa mengarang nilai.
2. Lengkapi crosswalk riset dengan bentuk produk, satuan, denominator, periode, wilayah, dan status evidence.
3. Translasi riset menjadi parameter rentang harga game secara terpisah.
4. Integrasikan data sistem hasil translasi Library/DOCX melalui staging dan approval.
5. Validasi unit economics: HPP, biaya, tenaga kerja, kapasitas, waktu, stok, susut, hasil samping, transaksi, laba, dan ledger.
6. Validasi ekonomi nasional/regional, supply-demand, logistik, kapasitas, konsumsi, dan kebijakan.
7. Setelah gate data/ekonomi lolos: implementasi NPC, streaming, government narrative, dan UI secara bertahap.

Sebelum mengubah modul, periksa API dan pemakaian existing. Beberapa modul translasi/crosswalk sudah ada tetapi keberadaan modul tidak membuktikan integrasi runtime selesai. Status aktual wajib diperiksa di kode dan test.

## 9. Dokumen kanonik dan cara membacanya

Setelah membaca handoff ini, lanjutkan dengan:
1. `docs/01-governance/STATUS.md`
2. `docs/01-governance/DECISIONS.md`
3. README folder domain yang relevan.
4. Dokumen kontrak dan bukti domain yang disebut oleh README.

Dokumen domain existing yang harus dipertahankan dan dirujuk, bukan diduplikasi:
- `docs/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` — riset ke rentang/harga game.
- `docs/COMMODITY_CHAIN_TIER_STANDARD.md` dan `docs/PRODUCTION_TIERS.md` — tier dan rantai produksi.
- `docs/COMMODITY_INVENTORY_CROSSWALK.md` — pemetaan katalog/inventaris owner.
- `docs/COMMODITY_60_BULK_AUDIT.md` dan `docs/COMMODITY_60_BULK_DATA_REGISTER.md` — status audit dan register komoditas.
- `docs/REAL_COMMODITY_RESEARCH_PROGRAM.md`, `docs/REAL_COMMODITY_TIER1_RESEARCH.md`, serta dokumen Kementan/BPS — bukti empiris.
- `docs/UNIT_ECONOMICS_AND_BUSINESS_MODEL_CONTRACT.md` — unit economics.
- `docs/NATIONAL_COUNTRY_AND_REGIONAL_MARKET_MODEL.md` dan `docs/NATIONAL_ECONOMY_RESEARCH_AND_IMPLEMENTATION_PLAN.md` — ekonomi nasional/regional.
- `docs/WORLD_SIMULATION_ENGINE.md` — arsitektur simulasi dunia.
- `docs/ES_KELAPA_OWNER_BENCHMARK.md` — benchmark owner yang immutable.
- `docs/HISTORICAL_DATA_CONTRACT.md` — data historis.

Jangan menyalin isi dokumen domain ke handoff. Handoff menetapkan aturan, urutan, dan status kerja; dokumen domain menyimpan spesifikasi dan bukti rinci. Buka arsip legacy hanya jika membutuhkan jejak historis atau alasan keputusan lama.


## 2026-12-24 — next engineering boundary: production recipe registry and WIP

- The supplier procurement receipt flow is implemented and verified on exact source/test SHA `fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f` (Actions run `51579152584`, success 18/18). The current branch HEAD is documentation-only and must not be described as CI-verified.
- The existing transformation module is a planner, not an executor. It computes input/output quantities and sourcing splits; its `totalCost` covers only declared recipe costs, not consumed material cost. The storage module can plan FIFO consumption and mutate lots, but the mutation function does not update aggregate stock quantity/cost.
- Repository tree audit found no canonical recipe/BOM registry and no production batch executor. A 60-item storage catalogue does not mean 60 production recipes exist. Do not create invented recipe data for catfish feed, maggot, pellet, kangkung or warung.
- Before runtime execution: define a versioned recipe/BOM registry contract; identify every input/output commodity and its registered storage profile; keep quantity units on the existing unconverted simulation-unit contract unless separately approved; require complete evidence for quantities/costs and explicit allocation shares for multiple outputs/by-products; define conversion-cost settlement and WIP completion semantics.
- First runtime transaction after that gate: idempotent material issue into WIP. It must aggregate repeated input IDs, preflight FIFO plans for all inputs before mutation, reject unknown lot/aggregate cost, reconcile both lots and aggregate inventory/cost, post balanced Dr WIP / Cr raw-material journals, persist batch/idempotency state, and rollback on any failure. It must not create finished goods until conversion costs and output allocation are complete.
- Follow-on sequence: conversion-cost settlement → WIP completion and finished lots → affiliate transfer with both-entity journals and consolidation elimination → fixed assets/CAPEX/depreciation/maintenance → payroll/utilities/working capital → business P&L. Continue supplier settlement/market linkage and government/fiscal/CPI/PPI/macro integration in parallel under TODO.
- Detailed audit is recorded in TODO AT-039 and STATUS. Unknown FCR, maggot yield/substitution, pellet formulation, physical conversion, machine price/useful life and other parameters remain NULL/blocked.

## 2026-12-24 — recipe/BOM registry schema and next runtime gate

- Canonical schema: `data/production/recipe-registry.schema.json`; empty blocked registry: `data/production/recipe-registry.json`; contract: `docs/04-economic-models/PRODUCTION_RECIPE_BOM_REGISTRY_CONTRACT.md`.
- Registry is intentionally empty and has `status=staging_blocked`. Do not add recipes from illustrative video values, unapproved docx proposals, or invented FCR/yield/substitution/machine data. Null is not zero. D-009 applies to every operational parameter.
- Schema requires stable recipe revision, chain/node/actor/product-form/process IDs, input/output/cost rows, evidence lineage, source mode, output role and approval. Quantity contract remains `unconverted_simulation_market_units`; unit labels do not enable physical conversion.
- A future runtime adapter must preserve evidence record IDs and approvals while mapping to existing `AgroCommodityTransformation.validateRecipe/planProduction`. Do not duplicate the transformation or accounting engine.
- Next runtime work after approved recipe records: material issue to WIP with aggregated duplicate inputs, all-input FIFO preflight, lot + aggregate inventory/cost reconciliation, unknown-cost blocking, idempotent Dr WIP / Cr raw-material journal, save/load and atomic rollback. No output lot until conversion costs and co-product allocation are explicit.
- AT-039 stays 20%. Schema and docs are foundations, not production runtime completion. Government/fiscal/macro integration remains parallel.

## 10. Handoff dan pelaporan

### 10.1 Protokol wajib untuk chat/agent baru
1. Baca dokumen ini dari awal sampai akhir sebagai dokumen pertama.
2. Baca `docs/01-governance/STATUS.md` dan verifikasi HEAD branch langsung dari GitHub; STATUS adalah snapshot, bukan otoritas HEAD.
3. Baca `docs/01-governance/DECISIONS.md`; jangan menafsirkan usulan lama sebagai keputusan.
4. Baca `docs/01-governance/TODO.md` untuk satu-satunya register progres dan roadmap. TODO bukan sekadar daftar pekerjaan yang pernah muncul dalam commit: ia wajib memuat (a) pekerjaan historis/berjalan yang ditemukan dari repo, dan (b) semua pekerjaan yang direncanakan owner/kontrak/dokumen meskipun belum pernah diimplementasikan. Periksa ID tugas, persentase, kriteria selesai, blocker, dependensi, rencana engine, dan log revisi sebelum memilih pekerjaan. Jangan menghapus rencana hanya karena belum ada commit. Tambahkan tugas baru ketika dokumen, keputusan, atau kebutuhan owner memperkenalkan pekerjaan baru.
5. Baca README folder domain yang terkait, lalu kontrak dan bukti spesifik. Untuk pekerjaan komoditas, wajib baca README komoditas, master matrix, bulk audit/register, Library DOCX audit, dan crosswalk/translasi terkait. Untuk akuntansi, wajib baca README economic models, unit economics contract, real-company accounting contract, serta dokumen runtime yang dirujuk.
6. Periksa kode, test, dan pemanggil runtime aktual sebelum menyimpulkan status implementasi. Cari semua jalur pemakaian, bukan hanya definisi modul.
7. Jangan menganggap konteks percakapan sebelumnya, commit message, laporan lama, atau ringkasan AI sebagai bukti status terkini.

### 10.2 Aturan setiap commit dan format laporan ringkas
- Satu commit = satu unit perubahan yang dapat diaudit; hindari commit campuran yang tidak berkaitan.
- Setiap commit memiliki satu laporan unik. Nama file: `YYYY-MM-DD-<shortsha>.md`.
- **TODO.md adalah sumber detail tugas dan progres; laporan commit bukan tempat menyimpan ulang daftar pekerjaan.**
- Laporan commit cukup mencatat:
  1. SHA penuh dan parent SHA.
  2. Tujuan singkat serta file/area yang berubah.
  3. ID tugas dan delta progres (contoh: `AT-004: 20% → 50%`); jika tidak berubah, tulis alasannya.
  4. Bukti singkat perubahan dan test yang benar-benar dijalankan beserta hasilnya.
  5. Status CI untuk SHA tepat (atau `not run/pending`).
  6. Blocker/risiko dan langkah berikutnya (singkat, merujuk ID TODO).
- Detail sumber, kriteria selesai, dependensi, dan progres terkini tetap di TODO/domain evidence; laporan hanya menyebut rujukan relevan.
- Jika SHA baru diketahui setelah commit dibuat, commit berikutnya harus menambahkan laporan untuk commit sebelumnya. Jangan mengarang SHA atau hasil test.
- Sebelum mengakhiri sesi, pastikan semua commit pada sesi tersebut sudah memiliki laporan. Jika perlu, buat commit pelaporan terakhir dan cantumkan laporan untuk commit sebelumnya; STATUS harus menunjuk laporan terbaru yang tersedia.
- TODO menggabungkan backlog historis dan rencana masa depan. Dokumen domain/keputusan dapat menghasilkan tugas baru walau belum ada implementasi. Setiap pekerjaan bermakna memperbarui TODO bila progres/status/tugas berubah. Tugas baru ditambahkan dengan ID berikutnya; ID lama tidak dihapus.
- Tugas 100% dapat dilewati dalam pekerjaan rutin. Audit ulang hanya bila ada perubahan dependensi/kode/data/keputusan, temuan baru, test/CI gagal, indikasi regresi, atau permintaan owner.
- Bila tugas 100% diperbaiki, tambahkan log revisi permanen pada entri tugas di TODO: pemicu, perubahan, bukti/test, commit, dan dampak progres/status. Jangan menimpa riwayat.

Setiap pekerjaan bermakna memperbarui:
- `docs/01-governance/STATUS.md`: HEAD terbaru, commit yang diuji, CI run, fase, gate, blocker, dan tiga langkah berikutnya.
- `docs/01-governance/DECISIONS.md`: hanya jika ada keputusan owner baru, supersede, atau klarifikasi.
- `docs/handoff/YYYY-MM.md`: catatan bulanan ringkas, append-only, berisi perubahan, sumber, commit, test/CI, dan pekerjaan terbuka.
- `docs/01-governance/TODO.md`: sumber tunggal status tugas dan log revisi.
- Dokumen domain terkait bila kontraknya memang berubah.

**Jangan menyatakan selesai jika masih ada gate, coverage, atau integrasi runtime yang belum terbukti.**

## 11. Riwayat handoff

Handoff append-only lama disimpan tanpa perubahan di:
`docs/handoff/archive/AGENT_HANDOFF_legacy_2026-12-10.md`.

Arsip hanya untuk penelusuran sejarah. Jika ada konflik, gunakan instruksi owner terbaru, DECISIONS, STATUS, dan kode/kontrak aktif; jangan menghidupkan kembali angka lama yang sudah superseded.


## 2026-12-20 — physical-unit and lot-cost checkpoint

- 60 catalogue IDs / 60 quantity contracts; 58 market-unit references; `stroberi` and `kapas` lack producer transaction-unit references. 51 references allow exact mass notation normalization, seven are non-mass. No legacy inventory conversion is enabled (0/60). Administrative unit evidence for stroberi/kapas remains excluded.
- Government reserve is still a demand index seeded from `monthlyDemand × 0.25`; no physical quantity or source-backed cost basis exists. No reserve capitalization or fiscal posting.
- Storage-lot cost guard added: missing unit cost now blocks consumption when no positive aggregate cost basis exists; legacy opening-stock migration preserves null instead of inventing zero. Two tests added. Explicit zero remains representable but needs separate provenance policy.
- Implementation checkpoint: `1807447f555f83a49d01c39334f40b71d854d53e`; exact-SHA CI passed on complete tree SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`. See `docs/04-economic-models/PHYSICAL_INVENTORY_UNIT_AND_LOT_COST_AUDIT.md`.
- API tree incident/correction: `9b014707d070905cbb2e50c2d672b241c4dd768c` briefly had an incomplete tree because the existing base tree was omitted; `1807447f555f83a49d01c39334f40b71d854d53e` restored the complete tracked repository and retained the intended two-file change. No force-push/history rewrite was performed. Verify current tree before further writes.



## CI result update — 2026-12-20

The complete source/test tree at `1807447f555f83a49d01c39334f40b71d854d53e` passed GitHub Actions run `50611334272` (18/18 workflow steps). This includes the two new storage lot-cost regressions, government fiscal adapter, standalone regressions, browser smoke and E2E. Later documentation-only commits are not separately claimed as tested. Fiscal posting remains disabled.


## 2026-12-20 — supplier procurement/import source-lineage checkpoint

- Live HEAD at audit start: ea82f453bd92e6bff6eb81e0830edfc998c61d73. Read first-read handoff, STATUS, DECISIONS, TODO and fiscal/economic contracts.
- Government trace has no source-document linkage: sourceRecordId is hard-coded null when expanded and omitted from compact persisted tuples. Domestic price remains legacy game price × regional index; import price remains legacy game price × 1.15. These are nominal game values, not supplier costs.
- Repository data tree contains administrative_regions/ and library_staging/ only; no supplier/PO/invoice/receiving/PIB/import source register was found in audited paths. This does not rule out external owner files.
- Official document controls and matching chain are in GOVERNMENT_PROCUREMENT_IMPORT_SOURCE_LINEAGE_AUDIT.md. No actual document records or amounts were invented; no runtime, prices, stocks or fiscal posting changed.
- Next: obtain actual owner-approved supplier/import records or source datasets. Only then define the source registry and backward-compatible transaction-trace migration. Separate invoice value, customs value and landed acquisition cost. Fiscal posting remains disabled.
- Exact code/test CI checkpoint remains 1807447f555f83a49d01c39334f40b71d854d53e, run 50611334272; this audit is documentation/research-only.


## 2026-12-21 — 2025 import trade-screening layer

- Re-verified branch HEAD `1d192eab58f6f78ceaa106cd85bb3c6afe5f05cd`, recent commit list, AGENT_HANDOFF, STATUS, DECISIONS, TODO and the 60-row BPS HS8 crosswalk before continuing.
- Added a secondary screening layer from Kemendag Satu Data, explicitly sourced on-page to BPS and processed by Pusdatin Kemendag. It contains 28 relevant HS2 2025 non-migas values and 12 selected HS6 lines. Values are USD million; selected HS6 table is not exhaustive and does not publish quantity/weight.
- The extract helps prioritize detailed HS8 validation for coal, iron ore, nickel ore, soybean, cocoa, copper cathode, PP resin, frozen beef and unwrought gold. It is not a direct BPS HS8 dataset and not supplier-level transaction evidence.
- AT-033 remains 20%; no game-price/price-band, supplier cost, CIF unit value, runtime stock, fiscal journal or es-kelapa benchmark changed. Next: validate current BTKI/INSW tariff lines and obtain BPS HS8 data with monthly/origin/unit/quantity/net kg/CIF dimensions.


## 2026-12-21 — trade screening report handoff

- Current source branch work adds a 2025 Kemendag/BPS-derived import screening CSV: 28 revised HS2 non-migas chapter totals and 12 selected HS6 ranked lines. The CSV distinguishes HS2 revised-series vintage from selected HS6 table vintage.
- The selected HS6 rows are limited product forms; examples include bituminous coal, iron ore, nickel ore, raw soybeans, soybean oilcake, raw cane sugar, cocoa beans, copper cathodes, PP resin, frozen boneless beef and unwrought gold. They are screening observations, not complete commodity trade series.
- Current task state unchanged: AT-033 20%, no BPS HS8/month/origin/quantity/net kg extract, no price/cost/runtime/fiscal promotion. See crosswalk Section 9 and the CSV.

- HS6 share QA correction: the Kemendag page's displayed `Peran (%)` denominator is not reconciled to the published non-migas total. HS6 shares are therefore NULL/omitted in the CSV; only HS2 shares are retained where their denominator reconciles. No value totals were changed.

- CSV row-integrity correction: rebuilt the 40-row extract to preserve all owner-mapping notes and source-vintage fields while withholding HS6 share values. HS2 values/shares and HS6 values are unchanged.


## 2026-12-21 — BPS 2025 extraction-access gate

- Verified BPS SIRUSA activity 77198 for the 2025 administrative compilation: HS8 under BTKI 2022, year/month, origin, unit, quantity, CIF USD, net kg, rupiah unit value and KPPBC are the declared variables.
- Access is not fully open: the activity metadata marks a public digital product, but CIF variable metadata marks that variable not publicly accessible; microdata is unavailable. BPS EXIM portal offers explicit HS type/year/code/country/month filters. Official WebAPI requires an API key; do not commit or paste credentials.
- Third-party documentation of the legacy `dataexim` API is treated as discovery only, not a verified current contract. No script or endpoint integration is approved yet.
- Direct BPS HS8 data remains 0 observations; AT-033 20%. No engine, price, cost, fiscal or es-kelapa changes.

- Current BPS access gate and source references are in crosswalk Section 11. Latest research commit before report sync: `d1eab8d1876dc5f582c518b15cb9f9d156eabc49`; report: `docs/01-governance/commit-reports/2026-12-21-bps-access-gate.md`.


- 2026-12-21 BTKI follow-up: verified live branch HEAD `2c573a29a22b8ed9765d527e7e5e592311bba7db` before edits. Crosswalk commit `385d6beea0b3fa3a12f77416eba895376a68a2fb` checks DJBC BTKI 2022 mineral/energy/polymer tariff lines and corrects PP 390210 HS6 to HS8 descendants 39021030/40/90. Candidate/partial mapping coverage is 15/60; not owner-approved. No BPS HS8 data or runtime/price/fiscal changes. AT-033 remains 20%. Read the latest commit report and crosswalk Section 12 before continuing.


- 2026-12-23 crosswalk QA: corrected the Section 4 arithmetic. 15/60 owner rows have directly checked candidate/partial HS8 sets, therefore 45/60 rows remain without such a set (not 52/60). Added DJBC official BTKI 2022 chapter file links for chapters 7–12 and 15; no new codes were assigned from those links. Pre-edit branch HEAD was `8a9f71673f0ed913207e422822dc79c16c9b7f89`; crosswalk correction commit `d1fa8f75614973b0d80e022390a7e20fa9cc2f93`. AT-033 remains 20%, direct BPS HS8 records 0. See latest commit report and crosswalk Section 13.


- 2026-12-23 BTKI produce/spice pass: after verifying branch state, visually checked official DJBC BTKI 2022 Chapter 8, 9 and 12 tables. Crosswalk now has candidate/partial HS8 sets for 30/60 owner rows (up from 15/60); owner table remains 60 rows. New mappings/detail for banana/cavendish, mango, soybean, papaya, peanut, guava, ginger, oil-palm FFB/TBS, clove, nutmeg, vanilla, sugarcane and white/black pepper. Keep all product-form and owner-specification gates. #45 fresh tea leaf and #1–#2 coconut commercial grades remain unresolved. Commit `6af0cfdb6cae952f1f18b35b1f45433cde06815a`; AT-033 20%, direct BPS HS8 0, owner-approved mappings 0/60. Read crosswalk Section 14 and latest report.


## Current tier-network integration directive (2026-12-24)

- Read `docs/04-economic-models/INTEGRATED_TIER_NETWORK_AND_CROSS_ENGINE_CONTRACT.md` before modifying production, accounting, government, market or inflation code.
- Treat all 60 commodities as a connected graph of applicable process nodes; do not force each commodity through all four tiers if the real chain does not contain those processes. A commodity may appear in multiple chains and product forms.
- Pursue substantial value creation through value-add, circular inputs, capacity coordination and downstream access. Never hard-code guaranteed profit or force every tier to be profitable. Report tier segment economics and consolidated economics separately; eliminate internal transfer revenue/cost from consolidated statements.
- Preserve existing engine ownership. No parallel production, accounting, market or fiscal engine. Trace actual callers and save compatibility before changes.
- Keep source observations, scenario assumptions, approved game parameters and runtime state distinct. D-009 approval remains mandatory for operational fallback/proxy/imputation/synthetic values. D-001 coconut benchmark remains immutable.
- Known gaps: production tier file is taxonomy, not recipe runtime; government fiscal ledger remains separate from national treasury/reserve flows; background policy multipliers lack matching fiscal journals; inflation has no approved basket/market adapter; server-authoritative market feed and internal-transfer elimination need proof.


## Business sourcing and capital investment directive (2026-12-24)

- Read `docs/04-economic-models/BUSINESS_SOURCING_MAKE_OR_BUY_AND_CAPITAL_CONTRACT.md` before changing procurement, production recipes, unit economics, fixed assets, depreciation, financing or company accounting.
- Every input/process must allow external purchase, own production, affiliate transfer and hybrid sourcing where physically valid. A Tier 4 business buying 100% of inputs externally is a valid business model; vertical integration is optional, can be gradual and can be reversed.
- Own production is never free. Include upstream materials, labor/payroll, utilities, process loss, quality, logistics, fixed costs, maintenance, capacity utilization, working capital and depreciation. Machine purchase is capex/fixed asset; do not expense full capex immediately. Loan principal is not expense; interest is.
- Use the existing `AgroUnitEconomics` buy/own, opportunity-cost, capex and depreciation capability and `AccountingLedger` fixed-asset/liability/journal primitives where appropriate. Trace caller paths before adding or extending modules; no parallel engine.
- Internal affiliate transfers move inventory and retain segment values but must be eliminated in consolidated revenue/cost. Reconcile lot quantities, carrying values, WIP and depreciation exactly once.
- Do not invent supplier prices, machine prices, useful lives, yields, FCR, maggot substitution, conversion ratios, or tax/finance parameters. Preserve NULL and gate runtime until evidence/owner approval under D-009.
- AT-039 is new and starts at 0%; AT-006 remains 15%. The new contract is not evidence of completed runtime integration.


## Current continuation directive — 2026-12-24

- Owner requests progressive integration of all documented systems into the existing game, followed by gradual engine/game refinement. Treat this as implementation work, not permission to replace engines or alter the roadmap.
- Read TODO AT-034 and the integration contracts before runtime edits. Preserve the dependency order recorded there. Extend existing domain owners only after tracing callers, save contracts and tests.
- Government is a first-class dependency: national reserve/procurement/import, standalone fiscal ledger, read-only adapter, background policy multipliers, inflation measurement and market transmission must be reconciled before fiscal/policy activation. Never treat the adapter as a posting bridge or policy multiplier as a fiscal journal.
- Keep all pending data/parameters NULL or blocked. D-001 coconut benchmark immutable; D-009 approval required for operational fallback/proxy/imputation/synthetic values. Keep 200m population aggregated; preserve NPC visibility/streaming decisions. Do not touch `main`, `peta.html` or `js/map_engine.js`.
- The earlier master integration pass was documentation-only. A subsequent runtime sourcing slice is now implemented and exact-SHA verified: see the `2026-12-24 — verified sourcing runtime slice` checkpoint below and TODO AT-039. Current branch HEAD must still be fetched live before every write; the latest code/test CI checkpoint is `88fc5b5a783615637ae115344f59583c3bce6bc1`, run `51576168607` (success).


## 2026-12-24 — verified sourcing runtime slice

### Repository checkpoint
- Repository: `Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator`
- Branch: `feat/production-tier-taxonomy`
- Runtime implementation commits, in order:
  1. `374cfd79f806bb6f313ef75185a390d2e1092047` — `js/unit_economics.js`: canonical sourcing modes and affiliate/hybrid cost treatment.
  2. `39c08a532c4d4914789b3a8f44a3cc3892301dce` — `tests/unit_economics.test.js`: affiliate/hybrid economics regressions.
  3. `2633e49deaaaae21b891e62892577560a3fc3462` — `js/commodity_transformation.js`: recipe source allocations and source-specific plan quantities.
  4. `88fc5b5a783615637ae115344f59583c3bce6bc1` — `tests/commodity_transformation.test.js`: recipe source allocation and stock-gate regressions.
- Exact code/test HEAD: `88fc5b5a783615637ae115344f59583c3bce6bc1`.
- Exact-SHA GitHub Actions run: `51576168607`, conclusion **success**. All standalone Node regression suites, benchmark guards, Library validation, inflation/fiscal tests, browser smoke and browser E2E passed. Do not attribute this CI result to later documentation-only commits; those commits are not independently workflow-verified.
- One commit report exists for each of the four implementation/test commits in `docs/01-governance/commit-reports/2026-12-24-*.md`.

### What is now implemented
- Existing `AgroUnitEconomics` accepts canonical modes `buy_external`, `make_internal`, `transfer_affiliate`, and `hybrid`; legacy `buy` and `own` inputs remain compatible aliases.
- Hybrid source shares `externalShare`, `internalShare`, `affiliateShare` must be explicit non-negative values summing to exactly 1 (within numeric tolerance). Required source costs/evidence remain required; unknown affiliate production cost blocks consolidated calculation.
- Affiliate unit economics distinguishes the receiving business's transfer-price cost from the affiliate's underlying production cost. This provides a segment-vs-integrated-chain calculation primitive; it does **not** yet post an intercompany journal or eliminate it from a consolidated ledger.
- Existing `AgroCommodityTransformation` recipe planning accepts source mode per input, affiliate business ID, and hybrid allocation. The plan exposes quantities by external/internal/affiliate source. Execution still requires full required input quantities to be received into inventory first.
- Both modules are already loaded by `index.html`. However, this audit did not find proven live callers connecting these APIs to player-facing business configuration, supplier PO/receiving, production batch posting, inventory lot/WIP, or accounting journals. Script inclusion is not proof of end-to-end game integration.

### What is not implemented yet (do not claim complete)
- No supplier catalogue/quote, purchase order, goods receipt, invoice/landed-cost posting or supplier payable lifecycle.
- No runtime batch orchestration for buying pellets, cultivating BSF maggot, manufacturing pellets, growing kangkung, or producing catfish/warung BOM outputs.
- No automatic affiliate inventory transfer, source-side/destination-side double-entry posting, or consolidated intercompany elimination.
- No fixed-asset acquisition/installation/commissioning/available-for-use schedule, residual value, depreciation posting, maintenance/downtime allocation, or disposal workflow connected to production.
- No end-to-end working-capital, payroll/utilities, WIP, finished-lot, market settlement and consolidated group P&L flow for this chain.
- No player-facing make-or-buy/hybrid sourcing editor or save/load workflow for sourcing decisions has been proven.
- No validated FCR, maggot yield, nutrient substitution, pellet recipe, machine price/useful life, kangkung yield or other missing game parameters were added. Keep them NULL/blocked under D-009.

### Mandatory next execution steps for a new chat/agent
1. Fetch live branch HEAD and commits; never assume the code checkpoint above is still HEAD. Read this handoff, STATUS, DECISIONS and TODO.
2. Read `BUSINESS_SOURCING_MAKE_OR_BUY_AND_CAPITAL_CONTRACT.md`, `INTEGRATED_TIER_NETWORK_AND_CROSS_ENGINE_CONTRACT.md`, and `INTEGRATED_CATFISH_MAGGOT_KANGKUNG_CHAIN.md`.
3. Trace actual runtime callers and state/save schemas for `commodity_transformation.js`, `unit_economics.js`, `commodity_storage.js`, `accounting_core.js`, `finance.js`, payroll, market settlement and UI. Identify where production recipes, stock lots, purchase events and business entities are stored before editing.
4. Implement supplier procurement → receipt → stock-lot valuation as the first end-to-end transaction. It must be idempotent, unit-gated and journal-balanced; preserve NULL cost rather than zero fallback.
5. Implement make-internal batch output and affiliate transfer through the same inventory/WIP and accounting owners. Internal transfer is stock movement plus segment records; group statements eliminate internal sales/purchases and retain actual upstream cost once.
6. Extend asset purchase/depreciation/loan/payroll integration and only then wire the player-facing sourcing controls/read models. Keep all sourcing decisions persistent and reversible.
7. Generalize the validated recipe/process contract to all 60 commodities, preserving product forms, physical units, evidence and owner approval gates. Do not mark 60/60 complete based on shared engine capability alone.
8. Continue AT-030/031/034 in parallel: reconcile national reserves/procurement/imports with fiscal journals; background policy effects with tax/subsidy/interest ledger events; CPI/PPI with approved baskets and market transmission. No fiscal/policy activation until balanced journal and source/approval gates pass.
9. Update TODO, STATUS, monthly handoff and per-commit reports for every material change. Re-run exact-SHA CI after source/test changes; documentation descendants are not automatically CI-verified.

AT-039 is now 10% (narrow sourcing calculation/planning slice only); AT-006 remains 15%. AT-034 remains 10%; government and inflation/fiscal gates remain as recorded in TODO. D-001 coconut benchmark remains immutable. D-009 remains active.


## 2026-12-24 — hybrid sourcing identity QA follow-up

- Found and fixed a validation gap: a hybrid input could have `affiliateShare > 0` without identifying the affiliate business. Both `AgroUnitEconomics.validateScenario` and `AgroCommodityTransformation.validateRecipe` now require a non-empty `affiliateBusinessId` whenever affiliate share is positive.
- Added test cases for the invalid missing-identity state in `tests/unit_economics.test.js` and `tests/commodity_transformation.test.js`. Existing valid hybrid examples retain explicit affiliate identity and share sum = 1.
- Four follow-up code/test commits: `cb28fc6e832b9771f4421f41d740d653edc6449f`, `49e6c5a8bfd27f0273448152fbbd418b531a580a`, `5feeda0bdcb8ef689e49d301e87a40ec36e66caf`, `02ee7c9cc04173bfec72566fd962efd9dbcbf7e5`. Individual commit reports are added in the same governance synchronization commit as this handoff update.
- Exact-SHA CI: run `51576858895` succeeded on `02ee7c9cc04173bfec72566fd962efd9dbcbf7e5`. All 15 workflow steps completed successfully, including all standalone Node regression tests, browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery.
- AT-039 remains 10%; this is a correctness hardening within the initial sourcing calculation/planning slice, not a new completion claim. Continue with PO/receipt → stock lots → own production batches/affiliate transfers → WIP/accounting → asset lifecycle/consolidation → game read models, and government/fiscal/macro in parallel as documented above.


## 2026-12-24 — supplier procurement and persistent accounting runtime checkpoint

### Verified source/test checkpoint
- Repository: Agrotycoon-Micro-Economic-simulator/Agrotycoon-Micro-Economic-Simulator; branch feat/production-tier-taxonomy.
- Exact code/test SHA: fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f.
- GitHub Actions run: 51579152584, conclusion SUCCESS, 18/18 workflow steps. This exact run includes all Node regressions, Library validation, inflation/fiscal and benchmark guards, browser smoke, gameplay E2E, finance/payroll E2E and save migration/recovery. Later docs-only commits do not inherit exact-SHA CI verification.
- Implementation commits: d354246a52892ca54d7844f08db092ca09dab6b4 (procurement runtime/UI/tests); f5e5aa691c63236a217e0117a5a709ae4a35cdbf (inventory table refresh); 7f6620684bbe3f3ffcbae29d4e8c36ff4be5a5e8 (browser cash receipt test); 01949f3fd24f0694d2a9ded25a2bb010d047a139 (Accounting Core snapshot and report); bc6658bc514f61338576b4474a8e4a7d2ae49f6d (workflow registration); cd81614f83f7e5478bad34b39ccc5e9878e48a19 (browser credit/AP/accounting test); 4914705e309680b9e1b74b5838238956d6974a22 (idempotency test semantics); fdf94fbd3a52c06f786dcc5c5e84c8f65ff2012f (selector fix + 60-choice assertion). Per-commit reports are added in the same governance synchronization commit.

### Runtime API and behavior
- New orchestration module: js/procurement_transactions.js. It deliberately reuses AgroCommodityStorage and AgroAccountingCore.AccountingLedger; it is not a duplicate stock/accounting engine.
- API: AgroProcurementTransactions.purchase(state, input, dependencies?). Required input: purchaseId, supplierId, invoiceRef, commodityId, positive quantity, integer non-negative unitPrice, freightCost, handlingCost, and paymentMode = cash or supplier_credit. Optional: supplierName, businessId, day, form, storageType.
- Formula: goodsCost = quantity × unitPrice; landedCost = goodsCost + freightCost + handlingCost; landedUnitCost = landedCost / quantity. Amounts are integer IDR and must remain safe integers. Current quantity contract rejects kg and other physical-unit claims; it persists unconverted_simulation_market_units until conversion is authorized.
- Stock: creates lot lot-<purchaseId> using AgroCommodityStorage.receiveLot, updates landSystem.inventory and inventoryCost, and records procurementTransactions. Unknown historical cost for positive opening quantity blocks receipt. A failed operation restores state snapshot. Same purchase ID + same payload is an idempotent replay; changed payload returns idempotency_conflict.
- Accounting: AccountingLedger.toSnapshot() / fromSnapshot() persist chart, journals, idempotency keys and closed periods. New purchase journal: Dr 1200 (raw material inventory); Cr 1000 (cash) or 2000 (trade payable). Period/date labels are game-month-N and game-day-N; entity is input.businessId or player-company. A compatibility mirror is written to legacy S.ledger; historical journals are not automatically migrated.
- Finance: state.finance.payablesTrade is initialized/migrated and included in finance.totalDebt(). UI: stock.html has procurement form/history; selector derives from AgroCommodityStorage.catalogIds and browser test asserts 60 options. akuntansi.html loads Accounting Core and js/akuntansi.js renders persistent structured journals.

### Intermediate QA failures — preserve this context
- Runs 51578453625, 51578804167, and 51579017180 failed in browser smoke because the commodity selector had no options. Final fix derives choices from the storage registry; exact SHA fdf94fb asserts 60 options and passes.
- Runs 51578848007 and 51578922146 failed in the new Accounting Core test: test incorrectly expected an identical journal with the same idempotency key to throw duplicate-ID. The ledger correctly treated it as an idempotent replay. Test now removes idempotency key for duplicate journal ID; replay and duplicate-ID semantics are separately tested.
- Do not describe failed intermediate runs as final state; final exact-SHA run 51579152584 is green.

### Mandatory next implementation sequence
1. Read this handoff, STATUS, DECISIONS, TODO, then sourcing/tier/catfish contracts. Fetch live HEAD and recent commits before editing.
2. Extend procurement: supplier registry/quotes, payment terms, due dates, settlement of payablesTrade, invoice validation and source/region identity. Link purchase events to market/national economy only after tracing canonical transaction schema; do not double-count demand or create parallel market transactions.
3. Add own-production batch execution using existing recipe planner and stock-lot consumption: reserve/consume inputs, create WIP, post labor/utilities/other variable costs, complete outputs/byproducts, and reconcile physical mass and valuation. Start with lele–maggot–pellet–kangkung–warung. Unknown FCR, yields, maggot substitution, recipes and machine costs remain blocked/NULL.
4. Add affiliate inventory transfer with source and destination entity journals, stock custody movement, transfer price vs underlying cost, idempotency and consolidated elimination. Do not count internal transfers as group revenue or group cost twice.
5. Connect fixed-asset acquisition/installation/commissioning/available-for-use, useful life/residual value, depreciation, maintenance/downtime, loan principal/interest and shared-asset allocation. Use existing Accounting Core accounts; do not expense CAPEX immediately or treat principal as expense.
6. Add persistent sourcing decisions and business IDs to save schema and player UI; retain Tier 4 full external sourcing and hybrid choices.
7. Generalize validated process/BOM/sourcing records to all 60 commodities. A 60-option selector is not evidence that 60 process models are complete.
8. Continue government/fiscal and macro integration in parallel: link government procurement/reserve release/imports to balanced fiscal journals; link policy tax/subsidy/tariff/interest to event provenance; connect CPI/PPI only with approved baskets/observations. No fiscal or policy activation without gates.
9. Update TODO, STATUS, monthly handoff and individual commit reports for every material commit; run exact-SHA CI after code/test changes. Keep AT-039 at 20% until further acceptance gates pass.

### Progress and boundaries
- AT-039: 20% (external purchase/receipt/valuation/accounting slice only); AT-006: 15%; AT-008: 50%; AT-030: 40%; AT-031: 32%; AT-034: 10%.
- No supplier quote prices, real-world price defaults, VAT rates, machine price/useful life, FCR, maggot yield/substitution or crop yields were invented. D-001 coconut benchmark remains immutable. D-009 NULL/approval gates remain active.


## 2026-12-24 — multi-source evidence rule for recipes and downstream retail

- Do not restrict recipe/processed-product research to government sources. BPS and official data mainly support raw-material, farmgate, wholesale, trade and macro observations; downstream products require evidence that actually describes processing, retail portions, packaging, recipe methods and shop operations.
- Accepted source types include owner trading/business records, Library video, YouTube/online video, recipe and food-business websites, online media, commercial menus, marketplace listings, supplier quotes, field observations and academic sources. Assess each source by claim scope, traceability, date/context, product form, unit, denominator, corroboration and approval—not by government status alone.
- A source may support one claim but not another. Video-visible ingredients/method do not prove hidden labor/cost/profit; a menu/listing price is not a completed sale; a recipe demonstration is not automatically a standardized recipe. Preserve missing values as NULL.
- Recipe registry v1.1.0: data/production/recipe-registry.schema.json and data/production/recipe-registry.json now include source records and claim-level provenance. The accepted source taxonomy includes owner records, videos, recipe sites, media, menus, marketplace listings, suppliers, field observation, academia and official statistics.
- Library video LIB-VIDEO-001 has been inspected. It is a gameplay/design illustration and explicitly says 'Ilustrasi, bukan data asli'. Its figures are research-only; the daily warung calculation (30 × Rp16,000 = Rp480,000; ×30 = Rp14.4m) conflicts with the monthly warung panel Rp24m. Keep this as a blocked source conflict, not a game parameter or empirical benchmark.
- Standardized recipe promotion requires exact ingredient quantities/forms, method, equipment, measured finished yield, portion size and costing provenance. A recipe demonstration can be a candidate source, but must be tested and standardized before runtime approval. Keep D-009 and owner approval gates.
- AT-001 remains 65%; AT-021 65%; AT-039 20%. No recipe rows, yields, FCR, substitution ratios, machine prices or operational costs were invented.


## 2026-12-24 — owner business records are first-class evidence

- Owner trading/business records are a first-class source type, not merely design notes. D-001 is represented as source record OWNER-BIZ-001 in data/production/recipe-registry.json and points to docs/ES_KELAPA_OWNER_BENCHMARK.md.
- Preserve D-001 exactly: kelapa obat Rp13,000/butir; es kelapa Rp5,000/gelas; 1 coconut → 4 glasses; Rp5,000 is all-in including cup/plastic, palm sugar, ice, labor and related components; harvest wage Rp500/butir remains a separate HPP component.
- The discrepancy 200 × Rp500 = Rp100,000 versus Rp50,000 in the document remains an explicit blocked conflict. Do not reconcile by guessing, and do not recalibrate the benchmark using BPS or other national averages.
- Source record status is owner_confirmed, but this does not mean every conflicting subclaim is approved. Claim-level eligibility is separate; the wage discrepancy stays blocked. Recipe array remains empty.


## 2026-12-24 — pecel lele recipe source intake checkpoint

- Six non-government public source records are in data/production/recipe-registry.json: WEB-RECIPE-001/002 are YouTube cooking videos; WEB-RECIPE-003/004 are Cookpad recipes; WEB-RECIPE-005/006 are online-media summaries. They record ingredient/process/yield/cost claims and locators, all research-only.
- WEB-RECIPE-003 is a self-reported former warung operator's seasoning formula for 5 kg lele; treat as a useful business-practice lead, not audited company data. WEB-RECIPE-004's Rp36,000 cost is a 2021 household cooking estimate, not a current commercial HPP.
- Source variation must remain explicit. Do not merge different marinades/sambal recipes or infer a canonical BOM by averaging. A recipe must be tested/standardized for a specific business and serving specification before operational promotion.
- Latest source/test CI checkpoint before this intake: dfbe6c787f672eb01f6f8b305e9d7b025f8a8010, run 51585960452 success 18/18. Re-run exact-SHA CI for the new source records and tests.
- Recipe registry currently has 8 source records but 0 recipe rows. AT-039 20%; AT-006 15%; D-001 immutable; D-009 active.


## 2026-12-24 — recipe registry runtime bridge checkpoint

- `js/production_recipe_registry.js` is a read-only browser/Node registry loader and fail-closed validator. It is loaded after `js/commodity_transformation.js` in `index.html`; browser mode fetches `../data/production/recipe-registry.json` relative to the script URL. It validates registry/source/claim IDs, source type/status enums, conflict claims (must remain blocked), recipe evidence source references and approval/runtime gate consistency. It does not execute production or map the v1.1 recipe schema into the legacy transformation planner.
- `ACADEMIC-OPS-001` is a single-business academic case study from ITERA (Pecel Lele Berkah, Bandar Lampung). It reports 10 kg lele / 100 fish / 50 portions per day in December 2024, with reported revenue; it separately compares four-week 2024 vs 2025 revenue after a location change. Every claim is research-only. Do not generalize this case to all warungs or convert it into a recipe/HPP default.
- The 10 kg / 100 fish / 50 portions statement implies about 200 g raw fish per portion, but that is a derived interpretation, not cooked serving weight. Preserve it as a candidate denominator only.
- Runtime test file: `tests/production-recipe-registry-runtime.test.js`; workflow runs it with the schema test. Tests cover load, source classification, duplicate IDs, missing evidence references and blocked conflicts.
- Registry currently contains 9 source records and 0 recipe rows. No numeric recipe, feed, yield, machine or cost assumptions promoted. Keep AT-005 55%, AT-006 15%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active. Verify exact source/test SHA CI before treating this bridge as verified.


## 2026-12-24 — exact CI verification for registry runtime bridge

- Exact source/test SHA `0f5dfc96c2bcfefba96f3b398878c26946aaffcf` passed GitHub Actions run `51589488239` (all workflow steps succeeded, including recipe registry schema/runtime tests, standalone Node regressions, browser smoke and E2E). The preceding `a3a7b7d3f213c642483fd169dca205ea33709511` failed because a schema test still expected 8 source records after the academic source raised the count to 9; the correction is included in `0f5dfc9`.
- Registry: 9 source records, 0 recipes. `js/production_recipe_registry.js` remains read-only and fail-closed. No recipe execution, physical conversion, FCR, yield, substitution ratio, or machine cost is approved.
- AT-005 55%; AT-006 15%; AT-021 65%; AT-039 20%. D-001 immutable; D-009 active. This CI pass does not itself justify a task-percentage increase.
- Next technical audit: enumerate all callers of `consumeLots`/`planLotConsumption`; define a transaction coordinator only after ensuring FIFO lot quantities, aggregate `landSystem.inventory`, aggregate `inventoryCost`, WIP valuation and journal posting can commit/rollback as one idempotent unit. No production recipe row is available yet, so do not activate production.


## 2026-12-24 — correction: existing legacy production transaction

- Do not state that the repository has no production transaction. `js/land.js::processCommodity()` is a limited legacy transaction: it preflights FIFO input stock/cost, computes configured conversion cost, snapshots state, consumes lots, updates aggregate raw inventory/cost, receives finished goods and finished lots, and restores the pre-transaction snapshot on failure. Its tests are in `tests/commodity-processing-runtime.test.js`.
- It is not the new registry-driven production system. It reads legacy `COMMODITY_ECONOMICS[*].processed` parameters (`inputKg`, `outputQty`, `price`, `otherCost`) and does not cover evidence-approved BOMs, multiple independently sourced inputs, complete labor/utilities/overhead schedule, WIP stages, co-product allocation, CAPEX/depreciation, affiliate transfer/consolidation or registry approval.
- `consumeLots()` mutates FIFO lots only. Existing `land.js` callers separately update aggregate inventory and inventoryCost within snapshot/rollback transactions. Preserve this boundary and test all callers before refactoring.
- Next: inventory the legacy processed rows and all callers; design a versioned adapter from approved registry records into runtime without silently promoting existing legacy numbers. Keep 9 sources / 0 registry recipes, D-009 gates, and task percentages unchanged. Exact CI success remains on source/test SHA `0f5dfc96c2bcfefba96f3b398878c26946aaffcf`, run `51589488239`; this handoff/doc update is docs-only.


## 2026-12-24 — legacy processed-row inventory

- `js/commodities.js` contains three `processed` objects: kelapa, cabai_merah and jagung. `js/land.js::processCommodity()` explicitly blocks kelapa; its active legacy routes are sambal cabai kemasan 250 g and jagung bakar.
- These two active rows contain legacy game parameters (`inputKg`, `outputQty`, `price`, `otherCost`, tier and route metadata) and are not claim-level evidence records in `data/production/recipe-registry.json`. Do not automatically convert them into approved BOMs. Trace provenance and request owner approval before any parameter promotion or behavior change.
- The kelapa processed config is not an authorized substitute for D-001's es kelapa benchmark. Keep the executor exclusion unchanged.
- A future registry adapter must keep legacy compatibility separate from approved registry recipes, preserve existing save/runtime behavior, and enforce evidence, owner approval, product form, quantity and cost gates.


## 2026-12-25 — registry v1.2.0 exact-SHA CI checkpoint

- Exact source/test SHA `e15333b32ed0cfe46138496121f5f0c9a5312e9c` passed Actions run `51590881074` (all 17 workflow steps succeeded, including claim-lineage registry tests, standalone Node regressions, Playwright/Chromium, browser smoke and E2E). Docs-only commits after this SHA are not covered by that run.
- Registry v1.2.0 requires exact `claimIds` on each evidence object and verifies source ownership. Runtime eligibility requires owner-approved claims and corroborated/owner-confirmed source records. Physical quantity conversion remains a separate block.
- Registry: 9 sources / 0 recipes. No runtime promotion. AT-005 55%, AT-006 15%, AT-021 65%, AT-039 20%; D-001 immutable; D-009 active.
- Next: map legacy processed configuration and all `processCommodity()` side effects; design a versioned compatibility adapter with tests before any registry integration. Keep fiscal/government/macro work parallel.


## 2026-12-25 — legacy production transaction audit

- Read `docs/04-economic-models/LEGACY_PRODUCTION_RUNTIME_ADAPTER_AUDIT.md` before changing production integration. It records the exact live legacy cabai/jagung/kelapa rows and `processCommodity()` side effects.
- Live legacy values are compatibility config only: cabai 0.25 kg → 250 g pack, price field Rp18,000, otherCost Rp4,500; jagung 0.25 kg → one portion, price field Rp10,000, otherCost Rp2,500. Kelapa is explicitly excluded from this executor; D-001 remains authoritative. Do not promote these rows into registry BOMs without source/claim review and owner approval.
- Distribution is separately expensed as OPEX; finished inventory carrying value includes FIFO raw-material cost plus conversion cash. The route is single-input and does not provide WIP, joint-output allocation, CAPEX/depreciation or full sourcing modes. Preserve snapshot rollback and aggregate/lot reconciliation.
- Existing sambal tests use fixture economics that differ from the live configuration; they verify transaction mechanics, not live data approval.
- No code/runtime change or task percentage change. Next code slice should add only a versioned, fail-closed compatibility/registry boundary with tests; no physical conversion while calibration is blocked.


## 2026-12-25 — gated legacy route resolver and watchdog visibility

- Latest code commit: `08cd40b5b05663f73a513c385a4426ab58ead4c8`; this adds only a read-only resolver and tests. Do not wire it into `processCommodity()` yet. It requires explicit exact mapping and route identity, checks claim/source approval, and independently blocks unverified physical quantity contracts. It is not an executor and has no fallback to legacy values.
- Registry remains 9 source records / 0 recipes. No recipe or legacy mapping may be invented. Kelapa exclusion and D-001 remain unchanged. AT-039 remains 20%.
- CI status: corrected after initial polling. Exact source/test SHA `08cd40b5b05663f73a513c385a4426ab58ead4c8` passed Actions run `51711211589` (`Targeted Regression Tests`, push event, success; Node regression, standalone tests, browser smoke and E2E all passed). Later docs-only commits are not covered.
- Watchdog status: repository contains only `.github/workflows/targeted-regression.yml`; no watchdog workflow/config/file, comment, or PR review recommendation was found. This does not rule out an external watchdog service outside the repository; its execution cannot be asserted without its own logs/connector.
- Next: validate the resolver via CI on the exact SHA; inspect whether GitHub Actions can be triggered for this commit; then review every legacy route caller and define a versioned mapping contract. Do not enable production execution, modify legacy saves, or change task percentages before approval and tests. Keep government/fiscal/macro work parallel.


## 2026-12-25 — legacy route map and watchdog file location

- New machine-readable legacy route inventory: `data/production/legacy-route-map.json`, schema `data/production/legacy-route-map.schema.json`. It contains two active routes transcribed from live legacy config; missing process/product-form/actor identity and recipe ID/revision remain null. Both are blocked; physical conversion is disabled. Kelapa remains excluded under D-001.
- Registry API now validates the staging-only map; regressions reject duplicate route IDs, physical conversion, and partial recipe bindings. `processCommodity()` was not changed or wired to this map.
- Exact code/test SHA `1853a06d3b86055998a2d5d2b0fb75ba7071877e` passed Actions run `51711995572`, including full Node regressions and browser/E2E. Later governance-only commits are not covered.
- Owner confirms a read-only GitHub Copilot watchdog exists. It was not located in the current feature branch, main, or the other visible project branch; `AGENT_HANDOFF.md` is not the watchdog config. Do not infer it is absent. Need exact path/repository/branch or direct link to read its instructions and suggestions before claiming it ran or influenced commits.
- No task percentage change. AT-039 20%; AT-005 55%; AT-006 15%; AT-021 65%. Registry remains 9 source records / 0 recipes. D-001 immutable; D-009 active.


## 2026-12-25 — exact route-map validator CI result

- Exact source/test SHA `d679267badfa1a860552d92209dc438475fc2afb` passed Actions run `51712517501` (`Targeted Regression Tests`, push, success). It covers top-level route-map contract validation, schema tests, full Node regression and browser/E2E.
- The route map remains staging-only; two legacy routes are inventoried, identity/recipe fields remain null, physical conversion remains disabled, and no executor is wired. Kelapa remains excluded by D-001.
- AT-039 20%; AT-005 55%; AT-006 15%; AT-021 65%. No percentages changed. D-009 active.
- Watchdog remains owner-reported as a read-only GitHub Copilot agent, but exact file path/repository/branch has not been identified in the accessible project trees. No Copilot review/check was present on inspected commit checks; no open or closed PRs were returned by the repository query. Do not claim the watchdog ran or did not exist; its execution remains unverified pending exact location/logs.


## 11. Kebijakan agent branch aktif dan pengawasan arah kerja — 2026-12-25

- Kebijakan pengawasan dari `main` telah dibaca: `AGENTS.md`, `.github/AGENT_SUPERVISOR.md`, dan `.github/workflows/commit-watchdog.yml` pada commit `19f2ece2001dae52d21e70f5275cab59421eaf20`.
- Hasil pemeriksaan workflow tersebut: run `51709666257` berstatus `action_required`; ini bukan keberhasilan eksekusi atau verdict review. Workflow memiliki `contents: write`, lebih luas daripada kebutuhan watchdog advisory-only; jangan menyalin izin tersebut ke branch aktif.
- Policy telah ditanam pada branch aktif melalui root `AGENTS.md` dan `.github/AGENT_SUPERVISOR.md`. Keduanya wajib dibaca setiap agent, termasuk ketika workflow Copilot di `main` belum disetujui atau tidak terpicu.
- Urutan baca wajib sekarang: `AGENTS.md` → `.github/AGENT_SUPERVISOR.md` → handoff ini → STATUS → DECISIONS → TODO → kontrak/evidence domain terkait.
- Pengawas aktif bersifat advisory-only: memeriksa arah produk, urutan TODO, bukti, ekonomi, akuntansi, sourcing, pemerintahan/fiskal, UI, test, dan exact-SHA CI. Ia tidak berwenang mengubah keputusan owner, angka, persentase, kode, data, merge, atau repository settings tanpa instruksi eksplisit.
- Setiap perubahan material harus ditinjau dengan rubrik supervisor. Laporan harus membedakan verified, not verified, dan checklist-only. Status workflow `action_required`/queued/skipped/absent tidak boleh disebut PASS.
- Pemeriksaan wajib memastikan pekerjaan pemerintah/fiskal/makro tetap paralel dan tidak tersisih oleh pekerjaan produksi. Semua gate D-001, D-009, NULL, sourcing, CAPEX/OPEX, pinjaman, konsolidasi, dan kompatibilitas save tetap mengikat.
- Catatan watchdog historis yang menyatakan file belum ditemukan adalah benar pada saat pemeriksaan lama, tetapi telah disupersede oleh temuan commit `19f2ece` di `main` dan integrasi policy ke branch aktif ini.


## 12. Audit identitas dua rute produksi legacy — 2026-12-25

- Audit lengkap: `docs/04-economic-models/LEGACY_PRODUCTION_ROUTE_IDENTITY_AUDIT.md`; baseline awal audit `9a775d7ff817cefeb0cd21cceb2e584a3cfb57fa`.
- Dua route: cabai merah → sambal kemasan 250 g dan jagung pipilan kering → jagung bakar. Route map tetap `staging_blocked`; processId, productFormId, actorId, recipeId dan revision tetap null; physical conversion disabled; registry 9 source records / 0 recipe rows.
- Temuan: konflik definisi Tier 4 antara `js/production_tiers.js` (“Spesialisasi Nasional”) dan integrated tier contract (distribusi khusus/realisasi nilai akhir). Jangan pilih definisi sendiri; butuh keputusan owner/kontrak otoritatif.
- `js/land.js::processCommodity()` belum memakai route resolver/recipe registry. Executor legacy masih membaca langsung `COMMODITY_ECONOMICS`; staging-blocked route map tidak menonaktifkan executor lama.
- Quantity ratio legacy memakai label kg tetapi state/metadata tetap `unconverted_simulation_market_units`. Cabai test fixture memakai otherCost 2.500 dan outputUnit unit, sedangkan konfigurasi live 4.500 dan kemasan; test fixture tidak mengesahkan konfigurasi live. Tidak ditemukan kasus jagung pada file runtime test yang diperiksa.
- Tidak ada kode/runtime, recipe, physical conversion, harga, yield, machine cost, atau persentase yang berubah. AT-039 20%; AT-005 55%; AT-006 15%; AT-008 50%; AT-021 65%. D-001 immutable; D-009 active.
- Langkah aman: kumpulkan evidence khusus produk; tetapkan process/product-form/actor; selesaikan konflik tier; audit adapter route map → resolver; baru rancang integrasi bertahap dengan parity tests dan rollback. Government/fiscal/macro tetap paralel di AT-030/031/033/034.


## 13. Intake bukti usaha dan komoditas dari YouTube/vidIQ/media sosial — 2026-12-25

- Instruksi owner: perluas sumber Tier 1–4 untuk seluruh 60 komoditas melalui YouTube, vidIQ, Instagram, TikTok, Facebook dan media sosial lain, khususnya video usaha nyata, demonstrasi proses, rantai hulu-hilir dan pembahasan satu komoditas. Sumber media sosial adalah jalur penemuan dan bukti klaim tertentu, bukan bukti otomatis.
- Prosedur wajib: (1) temukan video/postingan melalui vidIQ atau platform; (2) catat URL, akun, tanggal, metadata dan konteks; (3) baca deskripsi/transkrip atau isi media; (4) pecah menjadi klaim atomik; (5) telusuri referensi yang disebut; (6) validasi klaim ilmiah melalui paper/penelitian/instansi teknis; (7) validasi identitas usaha, legalitas, produk, harga listing dan pasar melalui profil pemerintah, katalog resmi, marketplace atau sumber independen; (8) catat konflik, batasan, tanggal, satuan, product form, lokasi, denominator dan status verifikasi.
- Animasi dapat menjadi discovery lead jika mencantumkan sumber penelitian yang dapat dilacak. Animasi tanpa sumber primer tidak menjadi bukti. Jika sumber dikutip valid, hanya klaim yang benar-benar didukung sumber tersebut yang dapat diterima; animasi tidak menjadi otoritas ilmiah.
- Bedakan demonstrasi proses, klaim narasumber, data resmi, penelitian peer-reviewed, katalog/marketplace listing, invoice/ledger, angka target, angka aktual, omzet dan laba. Harga iklan/listing bukan harga transaksi; omzet bukan laba; target yield bukan yield aktual; video resep tanpa takaran/yield tidak cukup untuk BOM numerik.
- Record pilot tersimpan di `docs/02-research/commodities/social-media-evidence/`:
  - `SOCIAL-PINEAPPLE-001.json`: studi kasus nanas eksternal, di luar katalog 60 komoditas. Prinsip sejarah asap/ethylene tervalidasi, tetapi asap bukan protokol komersial yang dipromosikan.
  - `SOCIAL-CABAI-001.json`: `cabai_rawit` Tier 1, wawancara petani; biaya/yield/harga masih self-reported atau skenario, bukan parameter.
  - `SOCIAL-SAMBAL-001.json`: cabai merah + cabai rawit + kecombrang → sambal kecombrang 135 g, SanRah Food; proses dan listing harga didukung sumber resmi, tetapi BOM/HPP/batch yield/CAPEX/OPEX belum lengkap. Tidak sama dengan legacy sambal 250 g.
- Konflik Tier 4 antara `js/production_tiers.js` dan integrated tier network contract tetap terbuka. Jangan memberi tier final pada kasus SanRah Food sebelum owner menyelesaikan definisi otoritatif.
- Ketiga record tetap research-only/staging-blocked. Tidak ada recipe/BOM, yield, cost, price, physical conversion atau runtime parameter yang dipromosikan. AT-021 tetap 65%; AT-001 65%, AT-005 55%, AT-006 15%, AT-008 50%, AT-039 20%. D-001 immutable; D-009 active.


## 14. Riset jurnal pertanian/peternakan dan integrasi bukti ke runtime — 2026-12-25

- Instruksi owner: hasil riset perlu diintegrasikan ke engine/game dan sumber diperluas ke jurnal pertanian, perkebunan, peternakan dan perikanan lokal serta internasional.
- Registry bukti produksi dinaikkan ke schema v1.3.0. Setiap source record dapat memuat `commodityIds` dan `applicabilityScope` (direct observation, recipe candidate, related input, cross-species, cross-region, subsector macro, national price frame, unverified media lead atau unmapped).
- Runtime `js/production_recipe_registry.js` menyediakan `AgroProductionRecipeRegistry.getResearchEvidence(commodityId)`. Fungsi ini read-only, mengembalikan source records dan claim locators sebagai defensive copies. `index.html` sudah memuat registry loader yang mengambil `data/production/recipe-registry.json`; bukti tersebut sekarang tersedia untuk query engine saat game berjalan.
- Registry saat ini berisi 28 source records dan 0 recipes. Tiga record sosial media dan 16 record akademik/statistik baru ditambahkan ke 9 record sebelumnya. Register akademik: `docs/02-research/commodities/ACADEMIC_RESEARCH_REGISTER.md`.
- Sumber lokal: Agripet (sorgum pellet; fermentasi limbah sayur + tepung limbah ikan untuk broiler), Buletin Peternakan (tepung telur infertil untuk broiler; media BSF), JIPT (ayam kampung; NTP/NTUP peternakan), Animal Production (kebijakan impor jagung dan biaya pakan), Jurnal Agroekoteknologi dan Agribisnis (maggot–lele–pakcoy), Jurnal Perikanan UGM (BSF meal udang vaname), dan Depik (minyak maggot pada nila salin).
- Sumber internasional: Aquaculture Science and Management (BSFL pada larva nila), Comparative Immunology Reports (meta-analisis 38 studi BSF/ikan), Irrigation and Drainage (meta-analisis padi), Field Crops Research (nitrogen jagung) dan Italian Journal of Animal Science (sorgum malt untuk broiler).
- BPS 2025 producer-price publication untuk peternakan/perikanan 38 provinsi dimasukkan sebagai source frame; angka tabel per komoditas, satuan, bulan dan provinsi belum diekstrak.
- Batas transfer: studi internasional, lintas spesies, varietas, iklim, dan sistem produksi hanya comparator. Studi ayam kampung bukan default broiler; studi nila bukan lele; BSF meal bukan minyak maggot; hasil lab pellet bukan FCR hewan. SINTA resmi mengonfirmasi DOI 10.51852/bv40xe75 untuk studi catfish-BSFL; satu salinan ResearchGate mencetak DOI berbeda, sehingga metadata SINTA/penerbit menjadi kanonik. Studi tetap research-only karena belum menyediakan mass balance komersial dan HPP lengkap.
- Semua klaim baru tetap `research_only` atau `blocked`. Registry tetap `staging_blocked`, `recipes: []`, `unconverted_simulation_market_units`. Tidak ada harga game, FCR, yield, recipe/BOM, HPP, CAPEX/OPEX, konversi fisik, stok, kas atau jurnal akuntansi yang diaktifkan. D-001/D-009 dan definisi Tier 4 tidak berubah.
- Next: ekstrak tabel numerik BPS; ambil full-text untuk studi yang masih hanya abstrak; selesaikan metadata DOI catfish-BSFL; telusuri bukti Tier 1–4 untuk seluruh 60 komoditas; baru translate klaim yang cukup kuat ke parameter game lewat kontrak ekonomi dan owner approval.
- CI exact-SHA: run `51719590198` success pada `1da1fc365bd43db3e582e90a59211693ccbb4476` (registry v1.3, 28 source records, source locator correction, schema/runtime regression). Run `51719485928` success pada `0c519a234d91600cf871df1fd9f733cae38b9034` (API query tests); run `51719535697` success pada `302899b4da07db7b2a7431a07a1c53b043b202fc` (contract path). Run ini tidak memverifikasi commit dokumentasi setelah SHA tersebut. AT-021 tetap 65%; AT-001 65%, AT-005 55%, AT-006 15%, AT-008 50%, AT-039 20%. Tidak ada persentase yang dinaikkan dari pilot ini.


- CI follow-up: run `51719965592` success pada BPS URL correction SHA `2834e12ba5c52986e91fb6fbf33340affe0c0564`; run `51720016597` success pada corn-policy article URL SHA `95ba159d0534f2b0ffeef55ede53b407b60862ce`; run `51720063614` success pada denominator correction SHA `05611149690e97e0aff0f56882df0d074da9be6a`. Setiap run hanya memverifikasi SHA yang diuji; docs-only descendants tidak mewarisi klaim CI.

- CI follow-up: run `51720500397` succeeded on exact source SHA `e2a10ad6316634d78dcbb218d6a40d12815ec55e` after the SINTA canonical DOI correction for the catfish–BSFL Budikdamber paper. The DOI typo in the ResearchGate copy is secondary; the study itself remains research-only pending mass balance and HPP.

## Owner clarification — 2026-12-25

- DOCX/Library is one source family among many, never the only source or automatic truth. Add and triangulate current BPS/Kementan/Bapanas and other official tables, local/international journals, owner business records, field observations, suppliers/marketplaces, YouTube and other social-media demonstrations.
- Keep empirical observations, owner business records/manual calculations, design parameters, derived indicators, game parameters and runtime state distinct. Preserve unknown empirical facts as NULL. Owner authorizes evidence-derived game calibration that may differ from observed real-world figures when formula, source lineage, uncertainty, bounds, confidence and approval are explicit.
- D-012 and sections 11–12 of `docs/03-economic-translation/ECONOMIC_DATA_TRANSLATION_PROTOCOL.md` are binding. Do not create a new translator; extend existing engines only.
- TODO supplements AT-001/002/003/004/005/006/008/021/035/039 and the government/fiscal workstream. Existing task IDs and percentages are unchanged until evidence and exact acceptance criteria prove progress.
- Latest research leads include BPS 2025 livestock establishment and producer-price publications and 2026 BSF/maggot feed studies. These are pending exact numeric extraction and claim-level validation, not runtime approvals.


## Verified continuation checkpoint — 2026-12-25

- Branch: `feat/production-tier-taxonomy`; last code/test SHA verified: `0d67d12930d445759caaa261dc6506598156aec4`; CI run `51730418615` success. Earlier SHA `07a2d460f97d05a13cca82c564a31518ae97daa5` also passed run `51730180480`.
- Current evidence registry at that SHA: 33 source records, 0 recipes; all newly indexed BPS/BSF claims research-only. No game price, HPP, yield/FCR default, BOM, physical conversion or recipe activated.
- D-012 clarifies multi-source research and evidence-derived game calibration. Missing empirical facts remain NULL. DOCX/Library is one source class, not exclusive authority.
- Existing `unit_economics.js`, `economic_price_translation.js` and `commodity_evidence_crosswalk.js` have initial evidence-class and generic calibration-preview enhancements. Crosswalk delegation is a preview path, not full runtime integration.
- Temporary invalid-tree commit `5908d74cbebf673960c4fb89ce2dcf2bc1596bef` was followed by restoration commit `01e1b2d6e202edde46d0d7983e9941a59ed1ef15`; final tree was verified at 527 entries. Do not treat the transient intermediate deletion as current repository state.
- Next: continue engine call-path audit and complete source table extraction. Do not mark tasks 100%, change percentages, or promote research-only claims without full evidence/runtime/tests.


## Continuation checkpoint — 2026-12-25 feed market and policy research

- Branch: `feat/production-tier-taxonomy`; latest code/data SHA `ee59f5c9c188f7b7e6d62debc1dcafa83a79f04c`; registry 35 source records / 0 recipes.
- New source `SPORA-FEED-DASHBOARD-2026`: Ditjen PKH feed production dashboard reports 2025 national production 20,350,809 tonnes, 150 producers, 14 provinces. It also displays November 2025 vs November 2026 feed price values, but no explicit unit on the visible page. Do not infer Rp/kg. Dashboard chart errors and missing metadata remain noted.
- New source `JOURNAL-ID-CORN-IMPORT-FEED-COST-2026`: Melviana et al., *Animal Production* 28(2), 2026, pp. 96–107, verified article page URL. Abstract reports 68 monthly observations Jan 2020–Aug 2025, five interviews, model-estimated cost increase Rp78.28/kg broiler and Rp69.84/kg layer, elasticities 0.030/0.064. Research-only; full PDF model specification/robustness review required.
- Existing generic translator hardened: allowlisted source-backed evidence classes only; design assumptions cannot be treated as weighted empirical evidence. Runtime eligibility requires ownerApproved true, non-empty approvalId, and exact runtimeGate `approved_parameter`. Actual approval ID resolution is still pending.
- CI runs `51732531036` (SHA `9765d850...`) and `51732614948` (SHA `da84c692...`) had Node regression step success, browser/E2E still running at last check. Run `51732680242` (SHA `ee59f5c...`) queued/in progress. Verify final conclusions before claiming pass.
- No price, HPP, feed cost, elasticity, recipe, physical conversion or policy parameter promoted. No TODO percentage changed.
- Next: inspect full PDF model and BPS/SPORA metadata; then audit/extend runtime integration and government/fiscal tests. Preserve D-001.


## Continuation checkpoint — SIJAGUNG feedmill procurement source

- Current parent HEAD before this batch: `b4db3a2732173f94072ccf42d8e0ffeb4fd47915`; exact run `51737036885` passed on that SHA.
- Added `SIJAGUNG-LOCAL-CORN-ABSORPTION-2026` as an official source record. The official Ditjen PKH SIJAGUNG page defines KA 14% purchase volume, stock, average purchase price in Rp/kg, coverage days and projection. It links a report on November 2026 feedmill absorption and October 2026 BPS KSA, dated 21 December 2026.
- Important boundary: linked report PDF has not been extracted. The metric labels establish definitions/units, not numeric values. All claims remain research-only or blocked; 0 recipes, no price/HPP/stock or runtime parameter promoted.
- Added a registry test for source identity, scope, Rp/kg metric label and blocked report extraction. Task IDs and percentages unchanged.
- Next: retrieve and extract the linked SIJAGUNG report; reconcile KA 14% procurement series against BPS/KSA and the corn-policy study; then continue existing engine call-path audit and government/fiscal integration. Do not infer price causality from co-movement.


## SIJAGUNG September 2026 extraction and regression repair

- SIJAGUNG `/data-pembelian` reports September 2026 local corn KA 14% purchases: national 586,497.51 t, average Rp7,191/kg. Groups: Sumatera 121,107.36 t / Rp7,064; Jawa 372,846.44 t / Rp7,229; Kalimantan 16,326.55 t / Rp7,098; Sulawesi 76,217.16 t / Rp7,183.
- Feedmill procurement, not farmgate or finished feed. Regional groups are not split into provinces.
- Prior run 51737867276 failed because runtime test expected 35 after registry expanded to 36. Corrected expectation and added source-presence assertion. No runtime or gating logic changed.
- Exact new commit CI must be checked independently.


## Continuation checkpoint — official corn HPP / SPHP policy evidence

- Verified branch base remains `2f9fb514febd750891987ed694fc20e12572ad2b` before this change.
- Added `GOV-CORN-ABSORPTION-POLICY-2026` as source record 37. Primary instruments: Inpres 3/2026 (farmer HPP Rp5,500/kg at moisture 18–20%; 2026 procurement target ≥1m tonnes) and Bapanas Decree 216/2025 (Bulog-warehouse HPP Rp6,400/kg at moisture max14% and aflatoxin max50ppb). Ditjen PKH report provides SPHP allocation 391.9k tonnes, realization 216.8k tonnes to 27 Oct 2026, and beneficiary coverage metrics.
- Do not combine HPPs or treat the Rp900/kg difference as drying margin/cost. All five claims remain research-only; registry remains staging-blocked with 0 recipes. No game price, production parameter, subsidy posting or fiscal journal is activated.
- Re-run exact-SHA CI after committing; update this checkpoint only with actual run/job results. Next research: extract SIJAGUNG November 2026 PDF and BPS KSA October 2026 tables, then inspect government/fiscal adapter call paths before any integration.


## Research continuation — BPS KSA October 2026 and fiscal mandate detail

- Registry now has 38 source records / 0 recipes. Added `BPS-KSA-CORN-OCT-2026` from BPS 1 December 2026 release index. October: 195.09k ha / 1.28m t JPK KA14; Jan–Oct 14.43m t; Nov–Dec potential 1.92m t; Jan 2027 potential 0.71m t. Record reviewed_unverified because complete PDF/provincial tables remain unaudited; all claims research-only or blocked.
- Expanded `GOV-CORN-ABSORPTION-POLICY-2026` with Inpres mandates for Bapanas budget/cost structure/compensation, APBN/APBD funding and BPS monthly KSA/conversion survey duties. These are mandates, not evidence of actual expenditure or compensation.
- Preserve separation between BPS aggregate production, SIJAGUNG feedmill purchases, HPP quality/delivery points, SPHP allocations vs realization, and actual fiscal ledger transactions.


## CI correction — BPS KSA scope classification

- Run `51741838566` on `503aa985c6ad3f62760a23d5c162744487531a6c` failed in the standalone registry tests. Root cause: `BPS-KSA-CORN-OCT-2026.applicabilityScope` used an unsupported enum (`raw_material_supply`); the schema/runtime allowlist requires an existing scope. The broad BPS regression also requires all BPS claims to remain research-only.
- Corrected the source scope to the existing `subsector_macro` classification and changed the BPS caveat claim to `research_only` (it remains a non-runtime limitation note). No validator, schema, approval gate, or physical conversion rule was weakened.
- Corrected source/test SHA is pending exact-SHA CI.


## Continuation checkpoint — BULOG SPHP, USDA feed market and fiscal approval audit

- Exact base before this evidence batch: `27c47358a48d630c78d8d26798b74b87b02b3ab9`; exact-SHA CI run `51742026709` passed all configured Node, Library staging, inflation, government ledger/adapter, standalone, browser and E2E jobs.
- Added planned source records: `BULOG-SPHP-CORN-REALIZATION-2026-11-30` and `USDA-GRAIN-FEED-UPDATE-ID2026-0049`; expected registry 40 sources / 0 recipes. All claims research-only. BULOG 30 Nov allocation 391,680 t, distribution 294,046 t, SPHP price Rp5,000/kg warehouse / max Rp5,500/kg to farmer via cooperatives. USDA adds feedmill use, formula composition, feed cost share, feed price and outlook context; internal inconsistencies explicitly marked conflict.
- SIJAGUNG November PDF linked from official landing page but its Google Drive viewer currently only returns a sign-in/loading shell; numeric extraction remains pending. Do not infer November table values. SIJAGUNG September remains the latest extracted feedmill monthly table.
- Fiscal audit: adapter v1.3 remains read-only with hard-coded activationReady false. Legacy quantity/currency/cost/source lineage unverified. Fiscal engine requires a decisionId string but does not resolve it against the authoritative decision register; runtimeEligible is set directly from approvalStatus. SourceRecordId is likewise non-empty-only, not canonical record resolution. This is a critical approval-integrity blocker; do not call government/fiscal integration complete or enable runtime posting.
- Next: verify exact-SHA CI for this batch; locate the canonical decision source and source registry resolution path; then implement guarded resolution in the existing engine only. Preserve adapter read-only until all physical, source, currency, decision and accounting blockers pass. No TODO percentage changed.


## CI correction — conflict claims must remain blocked

- Run `51743013003` on `1e4b1e70ee97edf10a4a7861627e174818c58860` failed in standalone registry validation because USDA FAS claims C01 and C03 have `status: conflict` but were tagged `research_only`. The existing registry contract requires every conflict claim to remain `blocked`.
- Corrected only those two claim eligibility tags to `blocked`; all other USDA claims remain `research_only`. Tests now assert the exact status-to-eligibility rule. No schema, validator, approval gate, or engine code was weakened.
- Corrected exact-SHA CI is pending.


## CI correction — schema test conflict expectation

- Run `51743163850` on `bf6a72dc41b62cbf2bb0e85309e13d58b5ada2eb` failed only in the schema test's explicit C03 assertion, which still expected `research_only` despite the record being corrected to `blocked`. Runtime test and the registry's general conflict gate already enforce the correct rule.
- Updated the stale assertion to expect `blocked`. No data rule or validator changed. New exact-SHA CI pending.


## 2026-12-25 — cross-engine approval integrity audit

- Verified CI run `51743319451` passed exact source/test SHA `f59e31ff3aa08522353edcf69d6e16fec811443f`; all configured Node, staging, inflation, fiscal ledger/adapter, standalone, browser and E2E steps succeeded.
- Broader gate audit: `DECISIONS.md` contains D-001–D-012 as the canonical owner decision register, but its `active` state is design status, not runtime authorization. No machine-readable resolver was found.
- Fiscal engine, recipe registry, generic price translator and inflation engine each accept decision/approval reference strings or status flags without resolving the reference and its scope against the canonical owner register. Generic translator can return runtimeEligible from `ownerApproved` + non-empty `approvalId` + `approved_parameter`; fiscal engine derives runtimeEligible from `approvalStatus`. These are unresolved approval-integrity gaps; crosswalk currently remains preview-only.
- Added explicit acceptance requirements to the fiscal contract, TODO and DECISIONS governance note. No code/runtime behavior or task percentage changed. Do not create a parallel decision authority; a machine-readable representation must be verifiably derived from the canonical register.


## 2026-12-25 — owner approval resolver continuation

- Implemented a single shared approval/evidence resolver without replacing existing engines. Decision metadata is generated from canonical `DECISIONS.md` and guarded by a Git-blob drift check.
- Resolver checks exact decision ID, scope key/value set, effective date, active status and revocation order; source resolution checks exact source/claim ownership and evidence eligibility; transaction resolution checks verified document IDs against the event/source and required document types.
- Integrated with the existing price translator, inflation calculator, government fiscal ledger and production recipe registry. All current canonical decisions have no runtime grants; legacy free-form approval strings/status flags no longer authorize runtime.
- CI run `51747410743` passed on exact source/test SHA `6c8ac750c6441702ad6bef88f9632c3ca3e59205`. This SHA is the tested code checkpoint; subsequent documentation-only commit is not covered by that run.
- Fiscal adapter remains read-only; no canonical transaction-document registry is yet populated/wired. Fiscal runtime activation remains blocked. Registry remains 40 source records / 0 recipes. No game values or task percentages changed.
- File `/undefined` is a duplicate CSV QA note first introduced by the 21 December HS6 integrity correction; content is already represented in QA documentation. It was not deleted because D-010 requires owner approval for deletion.



## 2026-12-25 — commit-report reconciliation

- Documentation checkpoint recorded: `a5af8ea2962bac6159b2d654abbe4135d56d6964` (documentation-only report batch; parent `35c5050d577f6279c35755699b12976728d276a9`).
- Added 25 individual commit reports covering the resolver code/test sequence and governance/contract/handoff updates. Each report distinguishes exact-SHA verification from the cumulative successful code/test SHA.
- Last code/test SHA remains `6c8ac750c6441702ad6bef88f9632c3ca3e59205`, verified by run `51747410743`. This report-only HEAD is not itself a code/test CI target.



## Documentation report closure — 2026-12-25

- The report-batch checkpoint `a5af8ea2962bac6159b2d654abbe4135d56d6964` is documented in `commit-reports/2026-12-25-a5af8ea2962b.md`.
- Its follow-up documentation commit `57198f74c576539585a46374a6c78b43c56247d0` (parent `a5af8ea2962bac6159b2d654abbe4135d56d6964`) records the checkpoint in STATUS/handoff and adds the preceding commit report. It is documentation-only; the code/test verification remains run `51747410743` on SHA `6c8ac750c6441702ad6bef88f9632c3ca3e59205`.


## 2026-12-25 — government transaction-document registry checkpoint

- **Branch:** `feat/production-tier-taxonomy`.
- **Verified code/test SHA:** `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`.
- **GitHub Actions:** run `51754209930` succeeded on that exact SHA. Node regression, Library staging, transaction-document registry tests, owner approval resolver tests, inflation, fiscal ledger/adapter, benchmark guards, all standalone tests, browser smoke and E2E all passed.
- Added `data/government/transaction-document-registry.json` and its JSON Schema, plus `js/government_transaction_document_registry.js`. The canonical registry contains **0 documents** and remains `staging_blocked`; this is intentional because no original transaction artifacts were available for verification.
- A verified document requires event ID/type, source record ID, document type/date, original-artifact locator, SHA-256, verifier, verification timestamp and verification method. Calendar dates/timestamps, duplicate document IDs, mismatched event/source/type and missing provenance are rejected.
- `owner_approval_resolver.js` now validates the registry before accepting transaction evidence. `index.html` loads the validator before the resolver. CI explicitly runs the new registry suite.
- First CI attempts exposed malformed test-source line breaks and incomplete fixtures. They were corrected without weakening resolver or registry requirements. The final exact-SHA run passed.
- No PO, invoice, BAST/GRN, payment proof, PIB, customs assessment or treasury opening statement was invented or entered. No production transaction is runtime-eligible; fiscal adapter remains read-only. No owner decision, game price, recipe, physical conversion, tax rate or TODO percentage was promoted.
- **Next:** controlled evidence intake from original artifacts; map existing national procurement/import trace IDs to PO/invoice/receipt/payment/customs documents; model partial receipts/payments, amount/currency matching, reversals and idempotency; only then revisit fiscal adapter activation gates.


## 2026-12-25 — documentation checkpoint for transaction evidence registry

- Documentation commit `13176d8ad9f5b56db46e6f85f166f58ea4c8cb8b` (parent `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`) records the transaction-document registry foundation, the 0-document staging block and exact CI result.
- Added 11 individual commit reports for the implementation/fix sequence and report `commit-reports/2026-12-25-13176d8ad9f5.md`.
- Code/test SHA remains `3e2d5073dbbe08cabc8a5863ab060f39cafbe1f6`, verified by Actions run `51754209930`. Documentation descendants are not separately CI-verified.



## 2026-12-25 — government transaction trace evidence-reference integration

- **Code/test SHA:** `fda52b250b0112a9b827cbd4850bb91c7a94afd9`.
- **GitHub Actions:** run `51755004264` passed on that exact SHA. Node regression, Library staging, transaction-document registry, owner approval resolver, inflation, fiscal ledger/adapter, benchmark guards, all standalone tests, browser smoke and E2E passed.
- Existing compact government transaction tuples now append optional `sourceRecordId`, `claimId`, `transactionDocumentIds`, `approvalStatus` and `decisionId`. Old 13-field tuples still expand with null/empty/legacy defaults; no forced migration or invented lineage.
- New event writes reject blank identifiers and duplicate document references. Current gameplay-generated procurement/import events still contain no source or document references; their source remains explicitly unverified.
- Fiscal adapter reports missing procurement/import document references separately from structural trace integrity. Present references are counted but explicitly remain `references_present_not_verified`; adapter remains read-only.
- Regression covers old tuple compatibility, new metadata round-trip, document-reference counts, and no change to treasury/stock/price formulas. No actual supplier or customs documents were added.
- No TODO percentage, owner decision, fiscal posting, runtime policy, price, reserve value, unit conversion or game behavior formula changed.
- Next: implement controlled evidence intake and reconcile source/PO/invoice/receipt/payment/customs line items to event quantities and currency; preserve partial receipt/payment and reversals; then design a non-posting fiscal reconciliation preview. Do not activate adapter.



## 2026-12-25 — documentation report closure for trace evidence linkage

- Documentation commit `405772e35b2dbd56608bc759b59b5983f6ccc9b3` records the compact government trace evidence-reference changes and exact-SHA CI result.
- Added individual reports for the transaction-registry documentation checkpoint and the compact trace integration/fix commits.
- Code/test SHA remains `fda52b250b0112a9b827cbd4850bb91c7a94afd9`, verified by Actions run `51755004264`. This documentation-only descendant is not separately CI-verified.



## 2026-12-25 — content-level government transaction reconciliation checkpoint

- **Code/test SHA:** `7257acb7d3dc763c6a891d1f9d710dd705196b6b`.
- **GitHub Actions:** run `51759624394` passed on that exact SHA. All configured workflow steps passed, including the new government transaction content reconciliation suite and browser/E2E.
- The new read-only reconciler checks verified event/source/document identity, required procurement/import document types, document-to-document links, line arithmetic, subtotal/tax/total, ordered/received/invoiced quantities, partial payment, invoice/payment currency, overpayment and (only when verified) event quantity/cash parity.
- Import customs-assessment currency is reported separately from the commercial invoice/payment currency; no FX conversion is invented.
- Reversal/credit-note/return treatment is explicitly blocked from aggregation until its own reversal model is implemented.
- Canonical production registry remains empty and `staging_blocked`; test fixtures are not production evidence. No actual PO, invoice, receipt, payment, customs document, supplier identity, treasury opening balance or fiscal posting was added.
- No price, physical conversion, reserve value, owner decision, runtime grant, TODO percentage or fiscal activation changed.
- Next: authoritative artifact intake and verified counterparty/source identity, then explicit reversal/advance/FX/landed-cost reconciliation. Adapter remains read-only.


## Latest verified continuation — 2026-12-25

- Latest code/test checkpoint: 6284894039dec4354a31e31f11a3b752da03b973; exact-SHA Actions run 51775594447 succeeded.
- Added official 2024 livestock production-cost composition profiles from Kementan Ditjen PKH Renstra 2025–2029, Table 3, based on BPS SEP 2024. Eight source profiles are preserved; six are mapped to exact or explicitly variant catalogue entries. Buffalo and pig remain unmapped source-only profiles.
- Existing AgroUnitEconomics now exposes a source-share allocation preview function. It requires an independently supplied total production cost, preserves nulls and source discrepancies, does not normalize, and never grants runtime eligibility.
- Research registry now contains 41 source records and 0 recipes. No price, recipe, nominal HPP, yield, game anchor, or runtime parameter was promoted. TODO percentages unchanged.
- Read docs/01-governance/commit-reports/2026-12-25-livestock-cost-structure-translation.md and the matching monthly handoff entry before continuing.


## Latest verified continuation — 2026-12-25 — BPS enterprise census translation

- Code/test SHA `fbf459ac99811adc1fbb471d03f0a328474dea36`; exact-SHA CI run `51777314371` passed all configured steps.
- Added `PUSDATIN-BPS-LIVESTOCK-CENSUS-2024` based on Kementan Pusdatin Newsletter February 2026 pages 6–7 summarizing BPS enterprise census data for 2024. Primary BPS publication metadata is linked separately.
- Added company-scope counts, workforce, company cattle population, rounded enterprise finance totals, national enterprise cost shares, and species cost shares for cattle and goats. This is not household-farm evidence.
- Integrated dataset into `REAL_ECONOMIC_DATA.livestockEnterpriseCensus2024` and the existing commodity crosswalk. Cost profiles: two; evidence mapped to three catalogue rows (sapi_potong, kambing, domba). Domba has activity counts only; no species-specific cost profile. Cattle profile is contextual to sapi_potong, not sapi_perah.
- Existing unit economics cost-share allocator is reused. No nominal HPP, recipe, yield kg, physical conversion, game anchor, game price, or runtime value was promoted.
- Registry: 42 source records, 0 recipes. All new claims remain research_only. TODO percentages unchanged.
- Read `docs/01-governance/commit-reports/2026-12-25-bps-enterprise-census-translation.md` before next work.


## 2026-12-25 continuation — BPS 2025 enterprise-count boundary

The latest integrated BPS 2025 enterprise-count table is a global context indicator only: 200 incorporated large/small livestock establishments (PT/CV/Firma 187, BUMN 3, cooperative 2, foundation 8). Dash categories remain null. It is separate from the 2024 enterprise census. The existing livestock evidence module and crosswalk expose this count, but status/activity/species/production/cost/yield fields are null unless separately sourced. Never derive unit costs by dividing by 200. Claims remain research_only and cannot activate runtime or game prices. Exact code/test SHA 808fd6de0df8706f1284523f31a794b8c21aa84c passed exact-SHA GitHub Actions run 51779087045; all configured steps passed.


## 2026-12-25 — BPS 2023 national enterprise cost baseline

- Added BPS publication 05200.2307, Catalogue 5303007, Volume 14 (2024), reference year 2023; tables 3.6, 3.7, 3.8 and 3.9. Values are provisional and retained as national company aggregates.
- Integrated into existing livestock cost module and global crosswalk as enterpriseCensus2023; no commodity-level mapping and no runtime eligibility.
- National reported expenditure Rp2,473,816.46 million; expense components total Rp2,473,816.47 million. The Rp0.01 million difference is preserved. Feed subcomponents and workforce/wage breakdowns are separately retained.
- Registry count 43, recipes 0; all claims research_only. No TODO percentages changed.
- BPS 2025 full tables remain pending; only the official legal-form table has been integrated for that year.


## CI verification — BPS 2023 enterprise baseline

Exact-SHA GitHub Actions run `51781557958` passed on code/test SHA `22ef680ceb105b94ddaf8f8aefe640b98887c953`. All configured steps passed, including the BPS 2023 livestock cost structure regression, source registry validation (43 sources / 0 recipes), standalone suites, browser smoke and E2E. No game/runtime parameters or TODO percentages were promoted.


## BPS 2024 survey methodology boundary

SIRUSA metadata #79168 is the 2025 collection activity for reference year 2024, not the methodology for the 2025 reference-year publication collected in 2026. It defines complete enumeration, enterprise unit, annual longitudinal panel, nationwide/provincial coverage and feed expense on a consumed/used basis. Public microdata are unavailable. Integrated as research-only metadata; registry 44 sources / 0 recipes. Code/test SHA `9eb105818cb3ca1cb9564ca011ea27729d593a07` passed exact-SHA GitHub Actions run `51782341363`, including standalone tests, browser smoke and E2E.


## Latest work checkpoint — BPS dairy enterprise reference year 2025

- Latest verified code/test SHA: `7169face89f00e64482731e520de76a336730627`; exact-SHA run `51786256037` passed all configured steps, including browser smoke and E2E.
- New primary source: BPS *Statistik Perusahaan Peternakan Sapi Perah 2025*, Publication 05100.26016, Catalogue 5303008, Volume 26. Integrated 2025 enterprise observations to the existing livestock module and `sapi_perah` crosswalk row; registry now 45 sources / 0 recipes.
- Preserve 34 active + 1 inactive (35 enumerated) separately from legal-form table 34; preserve published financial rounding and provincial reconciliation exceptions. All claims research_only; no runtime price/HPP/recipe/yield/FCR promotion.
- Continue: verify exact-SHA CI, then extract the remaining 2025 large/small livestock enterprise tables via alternative official BPS access; maintain source scope separation and no invented values.


## Latest verified code checkpoint — 2026-12-25

- Branch `feat/production-tier-taxonomy`; verified code/test SHA `7169face89f00e64482731e520de76a336730627`.
- Exact-SHA GitHub Actions run `51786256037`: success across all configured steps, including all standalone Node regression suites, source registry validation, browser smoke and E2E.
- Registry: 45 source records / 0 recipes. BPS dairy enterprise 2025 integrated to `sapi_perah`; BPS large/small livestock 2025 legal-form and investment-status tables remain research-only.
- Latest commit report: `docs/01-governance/commit-reports/2026-12-25-bps-dairy-status-scope-correction.md`.
- Continue 2025 large/small livestock full-table extraction using official BPS source routes; the 14.79 MB publication PDF remains inaccessible through current public mirrors. Do not infer costs/workers/population from the 200-company table.


- BPS digital library access note: official softcopy access is listed as requiring a PST/SSO BPS account. Full large/small livestock 2025 tables remain pending; do not infer them from the 200-company legal-form/capital tables.


## Latest verified checkpoint — SIJAGUNG September 2026

- Branch `feat/production-tier-taxonomy`; latest code/test SHA `ec2833c11eceae8e26f02febbfb94719e2156d59`.
- Exact-SHA CI run `51789178597` success; all configured steps passed, including Node regressions, source registry validation, browser smoke and E2E.
- SIJAGUNG September 2026 feedmill procurement (corn KA 14%) integrated into `REAL_ECONOMIC_DATA.sijagungCornProcurement2026` and maize crosswalk. National 586,497.51 t / Rp7,191/kg; volume groups reconcile, weighted regional average differs from national by Rp5.70/kg and is retained as a conflict.
- Registry 45 source records / 0 recipes; claims C05–C07 research_only and C08 blocked. No runtime promotion.
- Latest commit report: `docs/01-governance/commit-reports/2026-12-25-sijagung-september-2026-integration.md`.
- Continue the November 2026 SIJAGUNG report extraction only if source file access becomes available; do not infer from title.


## Latest verified continuation — UTP cost translation and feedmill market stage (2026-12-25)

- Branch feat/production-tier-taxonomy; code/test SHA b3453bf1aca8b1b803b98daa69a91e7cbdf4a33c; exact-SHA CI run 51792489237 passed all configured steps, including Node regression, government/fiscal, browser smoke and E2E.
- Registry schema 1.4.0; 46 source records / 0 recipes. New source record BPS-SEP-2024-UTP-CROP-COST has 9 claims, all research_only, with per-record sourceClaimId lineage.
- Crosswalk area-normalized previews (4m²): padi Rp6,115.036 / 1.854kg; jagung Rp4,594.424 / 1.7176kg; bawang merah Rp30,114.436 / 2.92kg; cabai rawit Rp13,843.016 / 1.48kg. Do not label as HPP or approved game cost. Source unit costs per kg remain distinct from aggregate cost/yield ratios.
- BPS SEP 2024 data completed for green chili and curly red chili productivity; exact runtime ID mapping remains blocked. Coconut UTP per 100 trees remains contextual only; immutable D-001 is unchanged.
- SIJAGUNG September 2026 bridged to market reference stage processorPurchase as five historical observations (national + four source region groups), KA 14%; no endogenous price or stock overwrite. SPORA feed dashboard prices without explicit unit are not interpreted as Rp/kg.
- No TODO percentage changed. No HPP, game price, recipe, FCR, or runtime cost parameter promoted.
- Latest commit report: docs/01-governance/commit-reports/2026-12-25-utp-cost-area-translation-and-market-stage-bridge.md.

## 2026-12-25 — Livestock cost-share index translation (latest verified code checkpoint)

- Branch: `feat/production-tier-taxonomy`.
- `AgroUnitEconomics.previewPublishedCostShareIndex(profile)` exposes non-monetary 100-point cost composition previews; currency and nominal cost are null. Source nulls and share discrepancies remain visible; no normalization.
- Crosswalk maps previews to six catalogue rows (beef, dairy, goat, sheep, broiler, duck/laying-duck variant) and keeps additional enterprise census/dairy enterprise profiles separate.
- Final code/test SHA `945d65d54e1e44def889ec3f832c4fdeb56271e8`; exact-SHA GitHub Actions run `51795999344` success, all 20 configured steps including standalone Node suites, browser smoke and E2E.
- Earlier run `51795877599` failed only on strict floating-point assertion; fixed using 1e-9 tolerance without changing source observations. Do not report the failed run as success.
- Latest status: `docs/01-governance/STATUS.md`; TODO percentages unchanged; registry 46 source records / 0 recipes. No runtime prices, nominal HPP, recipes, yields, FCR, stock/cash or fiscal posting activated.
- Commit report: `docs/01-governance/commit-reports/2026-12-25-livestock-cost-share-index-translation.md`.

## Latest research continuation — 2026-12-26 lele/maggot full-text evidence

- Active branch remains feat/production-tier-taxonomy; do not touch main or merge the divergent main history. Pre-update HEAD was 4a6e151eac52ffd80e11e1ad4698647506b7e82f.
- Before this batch, latest code/test SHA 401f89e3223116c7f8171ef2ec49e640c249c071 completed Actions run 51804979467 successfully. This new source/test commit must be checked on its exact SHA before reporting it green.
- Research evidence registry expanded to 72 source records / 0 recipes. New full-text records cover Palembang household lele economics (2026 publication, 2025 field data), Cikeas biofloc lele (2024), Situbondo round-tarpaulin stocking density (2025), Magetan maggot production economics (2018, nominal 2016 prices), and BSF nutrient development on palm-kernel meal (online record 2015).
- Existing Budikdamber source now records the 5.2 kg substrate + 250 g initial larvae → 850 g maggot case, 9-bucket lele design and final fish weights. It is mapped to lele only because the companion crop is pakcoy, not kangkung. Preserve the PDF/publisher DOI discrepancy.
- Existing 2026 BSF feed feasibility source now has full-text production capacity, labor, investment, HPP and selling-price claims. Applicability scope corrected to related_input for ayam_pedaging; it is a poultry-feed factory case, not a direct broiler performance observation.
- Research translation is archetype-based, not an average: Palembang household hapa; Cikeas biofloc; Situbondo round tarpaulin; separate maggot substrate cases. All claims remain research_only or blocked. Preserve arithmetic/unit conflicts and cost boundaries.
- Do not convert Palembang cash-cost Rp6,793.84/kg into full HPP; family labor and land/pond opportunity cost are excluded. Do not use Situbondo income as net profit; it subtracts working capital only. Do not use Magetan 2016 nominal HPP or equipment CAPEX until arithmetic is reconciled. Do not use PKM nutrient percentages in feed formula until dry-matter basis is verified.
- 2025 Kementan consumer price book has 47 tables for historical 2020–2024 consumer prices; AT-040 added for extraction. BPS 2025 numeric price tables remain pending. No proxy, imputation or synthetic values are allowed under D-009.
- No runtime price, recipe, physical conversion, FCR, yield, CAPEX, game anchor or owner approval was changed. D-001 es-kelapa benchmark remains immutable. 60/60 price evidence and 60/60 annual production observations do not imply 60/60 translated models; translationReady remains 0/60.
- Library video LIB-VIDEO-001 remains illustration-only. Public YouTube candidates found via vidIQ remain unverified until transcript extraction and independent corroboration.

## Schema synchronization correction — 2026-12-26

- The current recipe registry is schemaVersion 1.4.0 with 72 source records and 0 recipes.
- The v1.4 schema contract was corrected to match the registry: schemaVersion const 1.4.0 and the existing claim taxonomy now includes cost_structure, elasticity, inventory, labor, methodology and scope_limitation in addition to the established types.
- Runtime and schema tests now expect 72 source records and assert that every claimType used by the registry is permitted by the schema.
- This closes a pre-existing contract drift; it does not promote any research claim to runtime or authorize recipe execution.

## BPS historical producer-price extension — 2026-12-26

- Registry v1.4.0 now contains 74 source records / 0 recipes.
- BPS Indikator Pertanian 2024 Tables 5.5.3 and 5.6.2 have been transcribed into a research source record. Four exact fish series (lele, nila, patin, gurami) have 2022–2023 national annual producer-price observations in the existing market-reference bridge; 2024 already exists and cross-matches BPS 2024.
- These observations carry official_historical_observation status and are excluded from default current quotes. They cannot overwrite endogenous game prices.
- Livestock table values are preserved at their published units. Sapi/Ayam Ras category mappings remain blocked; Kambing/Domba is combined and cannot be split; egg prices are product outputs, not live-layer prices.
- Official BPS page metadata is verified; the numeric table was extracted from a Scribd-hosted copy because direct BPS PDF download was inaccessible. 2024 fish values cross-check; 2022–2023 remain research-only pending direct official-PDF verification.

## Latest verified handoff — 2026-12-26

- Latest code/test SHA: dc34155e9bd0b1653d190703cb55ae6d05e5b281. Exact-SHA Actions run 51892929450 completed successfully; all 20 configured steps passed, including standalone Node regression, browser smoke and E2E.
- Canonical research registry: schema v1.4.0, 73 source records, 0 recipes. All new journal and BPS claims remain research_only or blocked. No price, HPP, recipe, FCR, physical conversion, CAPEX or owner anchor was promoted to runtime.
- BPS Indikator Pertanian 2024 Tables 5.5.3/5.6.2 added. Four fish producer-price histories (lele, nila, patin, gurami) have 2022–2023 historical observations in AgroMarketReferences; 2024 values cross-check the existing BPS 2024 series. Historical observations are opt-in only and excluded from default current quotes.
- Five full-text journal sources added for lele household economics, bioflok, round-tarpaulin density, maggot farm economics and BSF nutrition on palm-kernel meal. Budikdamber mapping corrected to lele + pakcoy, not kangkung; BSF poultry-feed feasibility is related_input, not direct broiler performance.
- Coverage: 60/60 price-evidence rows and 60/60 annual production-evidence rows; 0/60 translationReady; 0/60 complete validated Tier 1–4 models. Coverage is not completion.
- Current open data tasks: AT-040 Kementan 47 consumer-price tables (2020–2024); AT-041 direct official-PDF verification of BPS Indikator Pertanian 2024; AT-042 BPS 2025 numeric producer-price table extraction; AT-043 timestamped YouTube/vidIQ/social-media transcript validation.
- Library inventory: 22 entries (2 folders, 20 files). Three DOCX research/design documents (223, 45 and 17 pages) are the owner's source material, not the only source. The 24 Dec MP4 explicitly labels financial figures as illustrative; it is not empirical evidence. Screenshots, update board and GIFs are game/UI reference assets, not market observations.
- No Library item is named undefined. The repository-root file named undefined is a 197-byte documentation note: HS6 share remains NULL because no matching official category is published; no fallback/imputation was used. It is not malformed economic data and remains intact.
- Commit history was reviewed through recent branch commits and the current report archive; 419 historical commit-report files were indexed, with current/relevant reports read. Not all 419 archival reports were individually opened. No open issues or pull requests were found in the repository check. Main remains divergent; do not merge it into the active feature branch.
- The canonical current monthly handoff is docs/handoff/2026-12.md. docs/01-governance/handoff/2026-12.md is a preserved legacy snapshot.
- D-001 coconut benchmark remains immutable; D-009 null/proxy/fallback gate remains active. The final commit after this checkpoint is documentation-only; the code/test SHA above is the latest CI-verified revision.

## Latest research intake — 2026-12-26

- Research/data HEAD: `9fb95f07d886431ab2d0589974aedb5d6ced8a5b`; latest code/test SHA remains `dc34155e9bd0b1653d190703cb55ae6d05e5b281` until a code/test change is made.
- Registry v1.4.0: 74 source records / 0 recipes.
- Added Rudini et al. (2026), Saintek Perikanan 22(2), DOI 10.14710/ijfst.22.2.160-166; full-text claims cover catfish diet treatment, feed processing, growth and FCR. Conflicting duration and FCR significance claims are blocked; no cost, proximate analysis or runtime recipe is inferred.
- Exact-SHA Actions run `51904304682` is the required CI gate for this research commit; do not claim pass until it completes.
- Current major data gaps remain AT-040 (47 Kementan consumer-price tables), AT-041 (direct BPS 2024 PDF verification), AT-042 (numeric extraction of BPS 2025 producer-price tables), AT-043 (timestamped video/social transcripts and triangulation). TranslationReady remains 0/60; complete validated Tier 1–4 models remain 0/60.


## Latest verified work continuation — 2026-12-26

- Current branch HEAD: `68bed13bbd0002df5b00f6f210c22b243719d9b9` (test correction after data intake).
- Research data SHA: `50c8ec3d328f0ae9d5718c274c52aaaa404145de` (registry v1.4.0, 75 source records / 0 recipes).
- AT-040: official Kementan 2025 price book PDF opened. Table 5.1 (25 national consumer series, 2020–2024) extracted; 46 provincial consumer tables remain. All claims are research_only; no price runtime promotion.
- Exact-SHA CI run `51904573271` failed because a pre-existing test expected Rp2.474.816,46 million while the source registry correctly says Rp2.473.816,46 million. Corrected assertion in `68bed13bbd0002df5b00f6f210c22b243719d9b9`. New exact-SHA run `51904635733` completed SUCCESS on `68bed13bbd0002df5b00f6f210c22b243719d9b9`; all 20 configured steps, including browser smoke and E2E, passed.
- Previous run `51904304682` failed because the source count test remained 73 after registry reached 74; run `51904474627` passed the count fix but exposed the unrelated BPS cost assertion. The latest test correction addresses that second issue.


## Library media audit checkpoint — 2026-12-26

- See `docs/02-research/commodities/LIBRARY_MEDIA_AUDIT_2026-12-26.md` for current image/screenshot classification and findings.
- Ten prototype screenshots, map mockup, Game Update Board and Sim Companies store screenshot have been visually reviewed. All are design/gameplay references, not empirical price or business evidence.
- Two GIF stickers are decorative. The 7.24 MB MP4 remains untranscribed and pending frame/context review.
- Retrieval of the 223-page `data game.docx` text is complete, but full semantic/arithmetical audit of all pages is not complete; do not overclaim AT-001 completion.


## Latest verified checkpoint — 2026-12-26

- Current branch: `feat/production-tier-taxonomy`. Before the next write, re-fetch the branch HEAD and read `docs/01-governance/STATUS.md`, `DECISIONS.md`, and `TODO.md`.
- Latest code/test SHA: `b2a1413fc4abfdad2f22c3c3e80ece4e299bcb9e`; exact-SHA Actions run `51908516289` passed all 23 configured steps. Current HEAD is a documentation-only descendant of the tested code/data SHA; fetch the branch ref before the next write.
- AT-040 is complete: all Kementan Tables 5.1–5.47 extracted as 2020–2024 historical consumer-price observations. Registry v1.4.0 has 96 source records / 0 recipes. Full status, exact row coverage, quality flags and next tasks are in `docs/01-governance/STATUS.md` and `docs/handoff/2026-12.md`.
- This does not complete the 60-commodity Tier 1–4 economic models. Translation readiness remains 0/60. All new claims are research-only or blocked; no runtime price, HPP, recipe, yield, FCR, or game parameter was promoted.
- Next work: AT-041 direct BPS PDF verification; AT-042 BPS 2025 producer-price numeric extraction; AT-043 timestamped YouTube/vidIQ/social-media evidence. Do not skip these gates or start unrelated UI/gameplay work.


## Latest verified checkpoint — 2026-12-26 (livestock source expansion)

- Latest code/test SHA: `461213124346ad5cbe26172301245db55b5dc396`; exact-SHA Actions run `51910469687` passed including browser/E2E. Documentation-only updates follow this tested SHA; fetch the branch ref before writing.
- Registry v1.4.0: 98 source records / 0 recipes. AT-040 remains 47/47 complete. Six official Kementan livestock tables 3A.1–3A.3 and 3B.1–3B.3 have been added as separate producer and consumer series, 2020–2024.
- AT-041 remains open: BPS *Indikator Pertanian 2024* official metadata and exact download endpoint found, but PDF binary retrieval is blocked; do not claim direct PDF verification. Ask for the official PDF upload if needed.
- AT-042 remains open: BPS 2025 producer-price numeric tables not yet extracted. Kementan book 2025 contains 2020–2024 observations, not 2025 observations.
- AT-043 remains open: timestamped video/vidIQ/social evidence. AT-006 remains 0/60 fully validated Tier 1–4 models.
- All new values are research-only or blocked. No runtime price/HPP/game parameter promotion.


## Latest verified checkpoint — 2026-12-26 (broiler and BSF feed evidence)

- Latest code/test SHA: `9072feda06976c45b140d6e52b1745639f95a2d4`; exact-SHA Actions run `51913066682` passed including browser/E2E. Docs-only synchronization follows; fetch branch ref before writing.
- Registry v1.4.0: 111 source records / 0 recipes. AT-040 remains 47/47 complete.
- Added 3 YouTube/vidIQ broiler transcripts (25 vidIQ credits), 4 academic broiler economics studies and 6 BSF/maggot business/feeding-trial studies. All claims are research_only or blocked; no recipe or runtime parameter promoted.
- Broiler study ranges are not defaults. Closed-house performance is not universally significant. Maggot inclusion results conflict by trial design; no universal percentage or nutrient-balanced BOM exists.
- AT-041 remains open: official BPS *Indikator Pertanian 2024* PDF binary not retrieved; request upload for direct verification. AT-042 remains open: BPS 2025 producer-price numeric tables not extracted. AT-043 remains 15% pending broader commodities and social platforms. AT-006 remains 0/60 fully validated Tier 1–4 models.
- Do not raise task progress from source count alone. No game price, HPP, FCR, depletion, yield, inclusion, CAPEX, depreciation or runtime default may be promoted without source-specific translation and owner gate.


## 2027-01-02 — Blood workbench experiment (non-runtime)

- Owner authorized testing Blood while retaining the existing Agrotycoon structure.
- Isolated POC lives in `experiments/blood-design-workbench/`; it is a developer workbench, not a replacement or parallel production engine.
- Blood 0.0.30 is pinned. The first workload is synthetic/test-only: weighted evidence normalization and game-bound preview plus 4×3×4 sourcing/waste-treatment/processing cost scenarios across 60 commodity identifiers.
- Equivalent Node.js baseline requires checksum parity and seven timed samples. Synthetic fixture values are not empirical data or game parameters.
- Dedicated workflow: `.github/workflows/blood-design-workbench.yml`. Check exact-SHA result before reporting performance. Local Blood compilation was unavailable in the current container; outbound DNS was unavailable. Do not claim compiler/test success before Actions returns.
- Existing runtime JavaScript, data translation contracts, database, persistence and save format remain unchanged. AT-045 is a new experimental task at 25%; no existing progress changed.
- Next stage after a successful POC: export representative evidence from the existing crosswalk and compare the Blood kernel with the actual JavaScript translator. Adoption remains blocked pending real-data parity, profiling, portability, toolchain stability, maintenance and owner approval.


## Blood workbench CI diagnostic — 2027-01-02

- Initial POC commit `99b2f74df1e5995dd9c69801be802df5c1ece178`, workflow `53293918865`: compiler install and `blood check` passed; `blood lint` failed on two unused warm-up locals, so tests/build/benchmark were skipped.
- Follow-up renames intentionally discarded warm-up bindings with underscore prefixes and corrects the Node parser regex. Await exact-SHA CI before claiming benchmark parity or speed.


## Blood workbench timing correction — 2027-01-02

- Exact-SHA run `53294062727` passed Blood 0.0.30 check, lint, 3 tests, release build and checksum parity on `eaedaf73acf48b5fe3f533bfd264fc5e236c0612`.
- The first timing implementation reported Blood median 0 ms; speedup output is invalid and must not be cited. Replaced raw `std.perf.now_ns()` with stateful `std.time.Timer` and raised workload rounds to 5,000.
- Await the next exact-SHA workflow before any speed comparison. AT-045 remains 25%; no production changes.


## Blood workbench Clock service correction — 2027-01-02

- Follow-up run `53294206103` rejected Timer use because `std.sys.Clock` was not provided.
- Benchmark main now explicitly provides `std.sys.Clock.Live` around warm-up and timed workload. 5,000-round fixture remains synthetic/test-only. Await exact-SHA check/lint/test/build and valid timing before any performance claim.


## Blood workbench runtime-input correction — 2027-01-02

- Exact-SHA run `53294410472` passed Blood check/lint/tests/build/checksum parity, but zero elapsed time showed the optimized synthetic kernel could be precomputed from constant inputs.
- Both kernels now receive the same runtime-derived seed; Blood reads a CLI argument via `std.sys.Env` and `SystemEnv`. Clock.Live remains provided for timing. Require non-zero Blood timing and checksum parity before comparing speed.


## Blood workbench timing guard — 2027-01-02

- The benchmark harness now supplies seed 3 to every Node warm-up and measured call, matching the Blood process argument-derived seed.
- Zero-duration samples now fail the benchmark rather than emitting an invalid speedup. Await exact-SHA workflow and inspect all raw samples.


## Blood workbench first benchmark result — 2027-01-02

- Exact-SHA commit `42ed5c8fddf4061d4a04f8f023de8161140598eb`, Actions `53294829622`: success for Blood 0.0.30 check, lint, 3 tests, optimized native build and checksum parity.
- Synthetic-only 7-sample median on one Ubuntu runner: Blood 64.575 ms, Node.js v22.24.0 182.272 ms; preliminary ratio 2.823×. Build and process startup excluded.
- This is not a result for real research translation, current JS crosswalk, Android, memory/RSS, or whole game. Do not recommend production migration from this result alone.
- AT-045 is 50%: isolated POC and synthetic benchmark complete. Next: lint cleanup, repeat on other runner/device classes, memory profiling, then actual crosswalk dataset parity.


## Blood workbench repeat benchmark — 2027-01-02

- Exact-SHA `5246f129f1a5afcd5054b97ffd3df2e1851440ee`, Actions `53295071277`: success; Blood 0.0.30 check, 0 lint findings, 3/3 tests, optimized native build, checksum parity.
- Seven-sample medians: Blood 64.544 ms, Node v22.24.0 181.857 ms, ratio 2.818×. First valid run was 2.823×; preliminary repeat range 2.818–2.823× on the same Ubuntu runner class.
- Synthetic-only benchmark; build/startup excluded. No evidence yet for actual JS crosswalk, research data, Android/mobile, memory/RSS, or whole-game speed.
- AT-045 remains 50%. Next: real exported crosswalk fixture, exact output/status parity, memory profiling, and a second runner/device class. Do not migrate production engine yet.


## Blood real-data translation parity stage — 2027-01-02

- Added `agrotycoon_real_translation.blood` and `real-data-parity.mjs` to the isolated workbench.
- CI loads the real existing JS modules and exports eight BSF processing-study preview records into an ephemeral JSON fixture. Blood recomputes selected numeric translations; Node compares to the existing crosswalk outputs at 1e-8 tolerance.
- Gate assertions preserve null energy/mass-balance/denominator/net-water fields and keep runtime/game/recipe approval false. Fixture is not committed and not promoted.
- Workflow exact-SHA pending. AT-045 stays 50% until this stage passes.


## Blood real-data comparator type correction — 2027-01-02

- First workflow `53295576794` rejected three test vectors because Blood requires the first float literal to establish f64 type. Added explicit `f64` suffixes. Re-run exact-SHA check/lint/tests/build/parity; do not claim parity until complete.


## Blood real-data parity result — 2027-01-02

- Exact-SHA `f87d7382dd230f4899a45e6a2f43b3d32857398d`, Actions `53295748503`: success. Blood 0.0.30 check, lint 0 findings, 6/6 tests, synthetic and real-data optimized builds, both parity steps passed.
- Eight real BSF processing-study records exported dynamically from the existing JavaScript crosswalk; 40 selected derived numeric metrics matched at 1e-8 tolerance.
- Null/unmeasured energy fields, unverified oil recovery denominator, unknown net water, and false runtime/game/recipe gates were preserved.
- Synthetic speed sample: Blood 45.435 ms vs Node 132.744 ms = 2.922×; do not interpret as real-data translator speed.
- AT-045 now 75%. Remaining: wider commodity/tier coverage, equivalent real-data throughput benchmark, RSS/memory, variance, other device/runner classes, portability and maintenance review. Production runtime remains unchanged.
