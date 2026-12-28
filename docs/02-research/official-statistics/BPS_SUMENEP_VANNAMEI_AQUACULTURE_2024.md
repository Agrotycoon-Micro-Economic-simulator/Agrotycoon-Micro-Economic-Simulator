# BPS Sumenep — vannamei aquaculture output and weighted valuation, 2024

## Source identity
- Publisher: Badan Pusat Statistik Kabupaten Sumenep.
- Publication: *Analisis Isu Terkini: Ekonomi Biru dan Perannya Dalam Perekonomian Kabupaten Sumenep 2025*, Publication No. 35290.25042, Catalogue 9101009.3529.
- Source table: Table 2.3.1, *Produksi Perikanan Budidaya Menurut Jenis Ikan, 2024*, printed page 11.
- Underlying data attribution printed under the table: KKP, 2024.
- Official PDF: https://web-api.bps.go.id/download.php?f=yQRH8OydEUmyD+Ut6AS01045Z1Q3azVmQkEzWjdTVmo0ZTIvVHp3TkwrZlBSSksrTW1zN1o0ZnJDREdJTElDd2xhWFdBMFI1UVQwa1RUNE0rNkNaTkE5dkNqM3cwTDU4SEtkTmZWbGFySDNOM3lvdFZhRStTQUhNR0R6NXJTR3pPOTNVNWdmMDdZaUU3VUkxVHJBQkhhUmJya0Ewd0J6QjhxSVVkSFJjYTR3Y3MwMGJIa0luQUs0S042OTh6aUdLelc4dEwwb2luNjVVQVBDQzQzSWwycTVTTmNQenRnTVJMVlZFK1dDcWdrRkI3MHdPSWgzWGVQTHZZZkhUUkNkMWRCMjZHQ1hKbFE5VHl1dWZVdjNCYmJZVktLQm40bmVRQmNCRDZRPT0%3D

## Transcribed local observations
| Field | Value | Source unit |
|---|---:|---|
| Species | Udang Vaname (*Litopenaeus vannamei*) | — |
| Production volume | 6,472.57 | tonne |
| Production value | 407,772 | million Rp |
| Weighted average price | 63,000 | Rp/kg |

Geography: Kabupaten Sumenep, Jawa Timur. Reference year: 2024.

## Arithmetic audit
Using the printed volume and weighted average price:

`6,472.57 tonne × 1,000 kg/tonne × Rp63,000/kg = Rp407,771,910,000`

This equals Rp407,771.91 million, which rounds to the reported Rp407,772 million. Difference after rounding: Rp0.09 million.

## Translation into Agrotycoon evidence
- Added to `REAL_ECONOMIC_DATA.bpsSumenepVannameiAquaculture2024` as a distinct local case.
- Crosswalk maps it only to `udang_vaname`; production is translated without changing the source denominator, and the weighted price remains a separate local output-valuation reference.
- The table is not a national series. Its weighted average is derived from local production value and volume; it is not independently verified as a farm-gate transaction-price sample.
- Do not generalize the Rp63,000/kg value nationally; do not map it to wholesale, retail, frozen/export grade, size-count, peeled product, or Tier 2/3 price.
- No feed conversion ratio, stocking density, survival rate, cycle length, seed price, feed cost, electricity, aeration, pond CAPEX, harvest cost, packaging, processing yield, HPP, floor/ceiling or game parameter is inferred. These require separate farm-level evidence.
- Runtime eligibility and game-parameter approval remain false.

## Cross-source distinction
KKP's draft 2025–2029 Renstra contains a separate draft 2024 vannamei output series. It is retained separately and must not be silently reconciled with this local BPS/KKP-derived Sumenep observation or with KKP's all-shrimp validated national aggregate. Species scope, geography, and validation status differ.

Status: `research_only_local_output_valuation`.
