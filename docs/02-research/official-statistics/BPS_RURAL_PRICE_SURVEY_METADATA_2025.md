# BPS Rural Price Survey Metadata — 2025

**Activity ID:** 88253  
**Publisher:** BPS Directorate of Price Statistics  
**Official metadata:** https://sirusa.web.bps.go.id/metadata/kegiatan/5a51e675-8173-b222-0e30-5a3a0f7e54c6  
**Related publication:** *Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan 2025*, publication 06200.26009, catalogue 7103013, released 24 April 2026: https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html

## Extracted metadata (not price observations)

- The rural-price survey is conducted monthly in 38 provinces and lists 400 sample regencies/cities in the metadata prose.
- The displayed locality table is numbered 1 through 401. This conflicts with the declared count of 400. Both values are retained; no locality is silently removed or added.
- Survey type is a longitudinal panel; the design is multi-stage, with final-stage non-probability purposive sampling.
- Declared sample unit: kecamatan. Observation units: farmers, farm workers, traders/service providers.
- Collection method: interview using PAPI. Quality controls include supervision and revisit; nonresponse adjustment is marked yes.
- Metadata lists 403 supervisors and 819 enumerators.
- Published outputs distinguish monthly NTP from annual dissemination of rural producer and consumer prices.

## Three distinct variable families

| Variable ID | Variable | Meaning / stage |
|---:|---|---|
| 269365 | Harga komoditas pertanian | Farm-gate producer output transaction price |
| 269592 | Harga komoditas komponen BPPBM | Production inputs, capital goods, transport and labor-service prices |
| 272127 | Harga komoditas komponen KRT | Rural household consumption goods/services |

These are not interchangeable. A farm-gate output price cannot be substituted for an input price or household retail price. The BPPBM variable is especially relevant to cost research, but its presence in metadata does not supply any numeric cost observation.

## Sampling and interpretation controls

Because the metadata specifies multi-stage purposive non-probability sampling, do not treat the survey as a simple random sample or infer a population-weighted mean from this record. Preserve the actual published aggregation method and table scope when the numeric publication is obtained.

Do not confuse activity ID 88253 with activity ID 82527 (*Survei Harga Produsen di Indonesia*), which is a separate producer-price survey metadata record with a different scope. The livestock/fishery publication catalogue explicitly describes monthly rural producer-price observations in 38 provinces.

## Retrieval status and hard gate

The official BPS catalogue confirms publication 06200.26009, release date 24 April 2026, and 16.32 MB file size. The official numeric PDF/table attachment has not yet been retrieved in this work session. Therefore:

- no 2025 BPS price value has been transcribed from search snippets, third-party mirrors, Kementan, or inferred from adjacent years;
- numeric tables remain pending primary-PDF extraction and arithmetic validation;
- this metadata record is research-only, runtime-ineligible, and not approved as a game parameter.

**Open discrepancy:** declared sample geography count 400 vs displayed list 401. Resolve against the downloadable metadata export or BPS confirmation before using locality-level coverage.

## Primary evidence locators

- Survey identity, purpose, 38 provinces, declared 400 sample regencies/cities: SIRUSA metadata activity 88253, lines 15–41 and 128–135.
- Variables and definitions: lines 166–171 and variable IDs 269365, 269592, 272127 at lines 705–708.
- Sample design, sampling method, sample/observation units: lines 612–632.
- Quality controls, nonresponse adjustment, field personnel: lines 643–663.
- Dissemination frequency and output levels: lines 675–700.
- Publication identity and coverage: BPS catalogue publication 06200.26009.

