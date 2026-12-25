# 2026-12-25 — Translasi indeks komposisi biaya peternakan

## Scope
Memperluas translasi data struktur biaya yang sudah tersimpan ke dalam `AgroUnitEconomics` dan `commodity_evidence_crosswalk.js`. Tidak membuat engine baru dan tidak mengubah parameter runtime.

## Implementasi
- Menambahkan `AgroUnitEconomics.previewPublishedCostShareIndex(profile)`.
- Fungsi menghasilkan alokasi indeks 100 poin berdasarkan persentase komposisi biaya sumber; output tidak memiliki nominal biaya (`currency: null`, `nominalCost: null`).
- Nilai `null` pada komponen tetap null; persentase sumber tidak dinormalisasi.
- Selisih terhadap total laporan ditandai `source_share_sum_mismatch_review_required`.
- Crosswalk mengekspos `livestockCostCompositionPreview` untuk enam baris katalog: sapi potong, sapi perah, kambing, domba, ayam pedaging, bebek.
- Crosswalk mengekspos preview terpisah `livestockEnterpriseCostCompositionPreview` untuk profil perusahaan sapi potong dan kambing dari sensus BPS 2024.
- Crosswalk mengekspos `dairyEnterpriseCostCompositionPreview` untuk struktur biaya perusahaan sapi perah BPS 2025; komponen biaya 99,99% tetap sesuai total terbitan 99,99%.

## Batas interpretasi
- Indeks 100 poin adalah basis normalisasi matematis untuk membaca komposisi, bukan uang, biaya nominal, HPP, atau game parameter.
- Profil SEP 2024, sensus perusahaan 2024, dan perusahaan sapi perah 2025 tetap dipisahkan karena denominator dan populasi observasi berbeda.
- Profil bebek bersumber dari kolom usaha itik petelur; tidak boleh dianggap sebagai biaya telur per kg atau biaya itik hidup.
- Tidak ada perubahan harga, HPP, resep, yield, FCR, stok, kas, fiscal posting, atau runtime.
- TODO percentages tidak dinaikkan.

## Files
- `js/unit_economics.js`
- `js/commodity_evidence_crosswalk.js`
- `tests/livestock-cost-structure.test.js`

## Verification
- Candidate code/test SHA: `a7a6ff3400a96277a70f35ec834e49eeae3a0bc5`
- GitHub Actions run: `51795877599`
- Status at report creation: queued; no CI success claim is made here.