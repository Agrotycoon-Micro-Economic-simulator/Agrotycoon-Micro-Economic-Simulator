# Legacy Production Route Identity Audit

Tanggal: 2026-12-25  
Branch: `feat/production-tier-taxonomy`  
Baseline: `9a775d7ff817cefeb0cd21cceb2e584a3cfb57fa`  
Task: AT-039 (20%, tetap); dependency AT-005, AT-006, AT-008, AT-013, AT-020, AT-021, AT-022.

## 1. Kesimpulan

Dua jalur produksi legacy masih dapat dipanggil melalui `processCommodity()`: cabai merah → sambal kemasan 250 g dan jagung pipilan kering → jagung bakar. Route map baru tetap staging-only; recipe registry masih 9 source records dan 0 recipe. Identitas proses, bentuk produk, aktor, recipe ID/revision, dan konversi fisik belum terbukti.

Tidak ada identitas yang boleh diisi dari dugaan nama produk. Kedua rute tetap `blocked_missing_recipe_and_identity`; physical conversion tetap disabled. Tidak ada perubahan kode, parameter, angka, persentase, atau promosi data.

## 2. Bukti konfigurasi legacy

Sumber: `js/commodities.js`, objek `COMMODITY_ECONOMICS`.

| Rute | Input legacy | Output legacy | Rasio legacy | Harga / biaya tambahan | Tier |
|---|---|---|---|---|---|
| Cabai → sambal | `cabai_merah`, label kg | `sambal_cabai_250g`, “Sambal kemasan 250 g”, label kemasan | `inputKg=0.25`, `outputQty=1` | harga 18.000; `otherCost=4.500` | 1 → 4 |
| Jagung → jagung bakar | `jagung`, label kg pipilan kering | `jagung_bakar`, “Jagung bakar”, label porsi | `inputKg=0.25`, `outputQty=1` (default) | harga 10.000; `otherCost=2.500` | 1 → 4 |

Angka tersebut adalah konfigurasi game legacy, bukan bukti resep empiris atau konversi fisik. Pada kedua record route map, `processId`, `productFormId`, `actorId`, `recipeId`, dan `recipeRevision` tetap null.

## 3. Temuan identitas dan semantik tier

### 3.1 Process, product-form, dan actor identity belum tersedia

Nama output dan unit label tidak cukup untuk menentukan bentuk produk baku, grade, spesifikasi, metode proses, aktor hukum/usaha, atau identitas proses. `sambal_cabai_250g` tidak membuktikan standar formulasi, kemasan, hasil bersih, atau jenis pelaku. `jagung_bakar` tidak menentukan apakah node-nya pengolahan, jasa pembakaran, gerai makanan, atau penjualan porsi siap santap.

Source registry belum memiliki recipe row yang disetujui untuk kedua rute ini. Sumber resep pecel lele/sambal yang telah diintake tidak otomatis membuktikan resep sambal kemasan 250 g atau unit economics jagung bakar.

**Disposition:** semua identity fields tetap null/blocked sampai ada claim-level evidence dan identitas bisnis/proses yang tepat.

### 3.2 Konflik definisi Tier 4

- `js/production_tiers.js` mendeskripsikan Tier 4 sebagai “Spesialisasi Nasional”, dengan contoh teknologi, alat berat, dan energi bersih.
- `INTEGRATED_TIER_NETWORK_AND_CROSS_ENGINE_CONTRACT.md` mendeskripsikan Tier 4 sebagai distribusi khusus dan realisasi nilai akhir, termasuk wholesale, retail, food service, dan delivery.
- Konfigurasi kedua rute menyimpan outputTier 4. Executor legacy mengolah input menjadi persediaan produk jadi; penjualan produk jadi dilakukan pada fungsi terpisah.

Ini konflik semantik kontrak, bukan dasar bagi agent untuk memilih definisi sendiri. Tier output cabai/sambal dan jagung/jagung bakar tidak boleh direlabel sampai definisi tier otoritatif serta pemisahan node proses versus kanal penjualan ditetapkan.

**Disposition: MAJOR** — blok promosi kedua rute ke registry/runtime baru. Jangan mengubah taxonomy tanpa keputusan owner.

## 4. Batas runtime legacy

### 4.1 Route map bukan gate bagi executor lama

`js/production_recipe_registry.js::resolveLegacyRoute()` adalah resolver read-only/fail-closed. Namun `js/land.js::processCommodity()` memeriksa langsung `inputTier`, `outputTier`, dan `routeId` dari `COMMODITY_ECONOMICS`; fungsi ini tidak memanggil resolver atau recipe registry. Status staging-blocked pada route map tidak menonaktifkan executor legacy. Jalur lama masih terpisah dan aktif.

### 4.2 Kontrak kuantitas belum fisik

Executor menghitung `floor(stock / inputKg)` dan jumlah output dari rasio legacy. Metadata transaksi pada saat yang sama menyatakan `unconverted_simulation_market_units`, `legacy_index_to_physical_unit_conversion_pending`, dan `physicalConversionEnabled=false`. Karena itu, angka 0,25 dan label kg/kemasan/porsi belum dapat dipakai sebagai konversi fisik dunia nyata. Itu hanya rasio simulasi legacy sampai quantity contract terverifikasi dan disetujui.

### 4.3 Regression fixture berbeda dari konfigurasi live

`tests/commodity-processing-runtime.test.js` menguji cabai dengan fixture `otherCost=2.500` dan `outputUnit="unit"`. Konfigurasi live di `js/commodities.js` memakai `otherCost=4.500` dan `outputUnit="kemasan"`.

Dengan fixture test: 10 unit stok × biaya bahan 500 = 5.000; 40 output × biaya konversi 2.500 = 100.000; nilai persediaan jadi yang diuji = 105.000. Dengan konfigurasi live, aritmetika rasio yang sama menghasilkan biaya konversi 180.000 dan nilai persediaan jadi 185.000, jika semua rasio legacy digunakan sama. Ini hanya perbandingan fixture dengan konfigurasi, bukan validasi HPP dunia nyata.

File test tersebut menguji cabai; audit file itu tidak menemukan kasus jagung. Lulusnya fixture tidak menyetujui biaya live dan tidak membuktikan model jagung.

### 4.4 Biaya produksi belum merupakan full HPP

`processCommodity()` menilai finished inventory dari biaya bahan baku yang dikonsumsi ditambah `otherCost`. Distribusi dicatat terpisah sebagai OPEX dan dipakai pada kalkulasi unit economics, bukan ditambahkan ke nilai persediaan jadi. Tampilan ekonomi legacy menyatakan komponen yang belum tercakup, termasuk tenaga kerja pengolahan, penyusutan alat, kemasan tambahan, produk gagal, pajak, dan barang tidak terjual.

Belum ada BOM multi-input terhubung, batch/WIP penuh, alokasi co-product/by-product, kapasitas proses tervalidasi, atau lifecycle aset mesin pada jalur tersebut. Komponen yang tidak tersedia bukan berarti biayanya nol.

## 5. Status gate

| Gate | Status | Alasan |
|---|---|---|
| Recipe registry | BLOCKED | 9 source records, 0 recipe rows |
| Process ID | NULL | Identitas proses belum disetujui |
| Product-form ID | NULL | Nama/unit label bukan spesifikasi bentuk produk |
| Actor/business ID | NULL | Entitas pelaku belum ditetapkan |
| Recipe ID/revision | NULL | Tidak ada recipe revision disetujui |
| Physical quantity conversion | DISABLED | Registry masih `unconverted_simulation_market_units` |
| Tier mapping | BLOCKED | Definisi Tier 4 konflik; node proses dan kanal penjualan belum dipisahkan |
| Legacy executor | EXISTING / NOT REGISTRY-GATED | `processCommodity()` memakai konfigurasi legacy langsung |
| Full HPP / asset lifecycle | INCOMPLETE | Komponen biaya dan aset belum lengkap |

## 6. Langkah lanjutan

1. Pertahankan kedua route map record blocked dan identity fields null.
2. Kumpulkan bukti khusus sambal kemasan 250 g dan jagung bakar per porsi; pisahkan demonstrasi resep, transaksi aktual, harga menu, biaya, dan kapasitas.
3. Tetapkan actor/business identity dan process-node boundaries berdasarkan bukti.
4. Selesaikan konflik definisi Tier 4 melalui keputusan owner atau kontrak otoritatif yang disetujui.
5. Audit adapter antara route map (`legacyRouteId`, `inputTier`, `outputTier`) dan resolver (`routeId`, `productionTier`). Jangan menyamakan inputTier/outputTier dengan satu productionTier.
6. Setelah recipe dan quantity contract disetujui, bangun adapter bertahap yang menjaga save, inventory lot, biaya, jurnal, idempotency, dan rollback. Jangan menonaktifkan jalur lama sebelum parity test.
7. Jaga government/fiscal/macro tetap paralel sesuai AT-030/AT-031/AT-033/AT-034.

## 7. Dampak progres dan non-changes

- AT-039 tetap 20%; audit memperjelas blocker, bukan menyelesaikan make-internal runtime.
- AT-005 tetap 55%; AT-006 15%; AT-008 50%; AT-021 65%.
- D-001 dan D-009 tetap aktif; benchmark kelapa tidak disentuh.
- Tidak ada recipe row, physical conversion, actor/process/product-form ID, price, yield, machine cost, atau task percentage yang ditambahkan/diubah.
- Tidak ada source code, runtime behavior, save schema, atau CI workflow yang diubah.


## Source-registry count correction — 2026-12-26

The source count shown in this historical audit is a snapshot from its original audit date. The current canonical registry is schema v1.4.0 with 73 source records and 0 recipes. This does not change the audit result: both legacy route identities remain blocked, no approved recipe identity exists, and no runtime physical conversion is enabled.