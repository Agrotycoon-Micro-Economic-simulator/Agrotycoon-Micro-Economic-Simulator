# Government corn HPP and SPHP evidence intake

Date: 25 December 2026  
Branch: `feat/production-tier-taxonomy`  
Base SHA: `2f9fb514febd750891987ed694fc20e12572ad2b`

## Source intake

Added `GOV-CORN-ABSORPTION-POLICY-2026` to the existing production evidence registry, using primary legal documents and the official Ditjen PKH implementation report.

- Inpres 3/2026: farmer-level HPP Rp5,500/kg for dry shelled corn at moisture 18–20%; 2026 domestic procurement target at least 1,000,000 tonnes.
- Bapanas Decree 216/2025: Bulog-warehouse HPP Rp6,400/kg for dry shelled corn at moisture max14% and aflatoxin max50ppb.
- Ditjen PKH report (28 Oct 2026): SPHP feed-corn allocation 391,900 tonnes; realization 216,800 tonnes through 27 Oct 2026; coverage 11,646 poultry farmers via 151 cooperatives/associations across 29 provinces.

## Critical distinctions

Farmer HPP and Bulog warehouse HPP have different quality standards and delivery points. The Rp900/kg nominal difference is not evidence of drying cost, shrinkage, handling expense, Bulog margin, or government subsidy. Those require process mass balance, actual cost and transaction records. SPHP allocation is not realization; the reported realization is cumulative only through the stated date.

## Code and governance changes

- Registry: 36 → 37 source records; recipes remain 0.
- Schema unchanged; existing `official_statistics` and `official_statistic` enums already support this record.
- Schema/runtime tests updated to expect 37 and assert that HPP claims are research-only.
- Research register, STATUS, TODO evidence delta, AGENT_HANDOFF and monthly handoff updated.
- TODO IDs and percentages unchanged. No engine runtime, game price, recipe, physical conversion, subsidy, or fiscal posting activated.

## Primary sources

- https://jdih.pertanian.go.id/peraturan/inpres-3-2026
- https://jdih.setneg.go.id/api/hukumproduk/pdf?f=Salinan+INPRES+Nomor+3+Tahun+2026.pdf&fl=P20531&l=uploads
- https://badanpangan.go.id/storage/app/media/2025/JULI%202025/Kepbadan%20tentang%20Harga%20Pembelian%20Pemerintah%20Komoditas%20Jagung_0001.pdf
- https://ditjenpkh.pertanian.go.id/berita/pemerintah-jamin-serapan-jagung-petani/

## Validation status

Pending commit and exact-SHA GitHub Actions verification. No successful CI claim is made in this report.
