# Indonesia Business Electricity Tariff and Machine Cost Benchmark — 2026

**Accessed:** 27 December 2026  
**Status:** research-only; period-bound tariff benchmark; no HPP or game price promotion.

## 1. Official PLN business tariff schedule

Primary source: Peraturan Menteri ESDM No. 7 Tahun 2024, Lampiran III (tariff table for business customers). PLN's Q4 2026 announcement confirms that tariffs were held unchanged for October–December 2026.

| PLN class | Connected power | Regular energy tariff | Additional billing rule |
|---|---:|---:|---|
| B-1/TR | 450 VA | 254 Rp/kWh first 30 kWh; 420 Rp/kWh above | Load charge Rp23,500/kVA/month |
| B-1/TR | 900 VA | 420 Rp/kWh first 108 kWh; 465 Rp/kWh above | Load charge Rp26,500/kVA/month |
| B-1/TR | 1,300 VA | Rp966/kWh | Minimum billing: 40 hours × connected kVA × tariff |
| B-1/TR | 2,200–5,500 VA | Rp1,100/kWh | Minimum billing: 40 hours × connected kVA × tariff |
| B-2/TR | 6,600 VA–200 kVA | Rp1,444.70/kWh | Minimum billing: 40 hours × connected kVA × tariff |
| B-3/TM/TT | Above 200 kVA | LWBP Rp1,035.78/kWh; WBP = K × Rp1,035.78 | K 1.4–2; reactive excess Rp1,114.74/kVArh; load profile required |

Prepaid rates for B-1 450 VA and 900 VA are Rp535/kWh and Rp630/kWh respectively. For B-1 1,300 VA, B-1 2,200–5,500 VA and B-2 6,600 VA–200 kVA, prepaid rates match the listed energy rates.

**Sources**
- ESDM legal instrument and tariff table: https://jdih.esdm.go.id/dokumen/download?id=Permen+ESDM+Nomor+7+Tahun+2024.pdf (Lampiran III).
- PLN Q4 2026 confirmation: https://www.pln.co.id/tarif-listrik-triwulan-iv-2026-tetap.
- Current-quarter secondary confirmation (24 December 2026): https://www.cnbcindonesia.com/news/20261224063506-4-796967/resmi-tarif-listrik-13-golongan-pelanggan-pln-per-24-desember-2026/amp.

### Translation rules for the existing cost engine

1. Select the tariff from the actual PLN subscription class and connected power. Do not infer it from business size, commodity, farm tier or equipment name.
2. Monthly kWh must come from a meter, equipment measurement or validated operating schedule. A tariff table does not establish machine energy consumption.
3. Apply the 40-hour minimum-billing formula only to regular tariff classes marked for it. Do not apply it to prepaid billing.
4. Do not flatten B-3 into one tariff. It requires WBP/LWBP kWh and the locally applicable K factor.
5. Base tariffs exclude local PPJ, administration/payment fees, connection charges and invoice-specific adjustments. These remain null until local evidence is available.
6. The benchmark is valid only for Q4 2026; recheck the PLN tariff announcement for each later quarter.

## 2. Existing engine integration

The existing `js/unit_economics.js` now has a tariff-preview helper and accepts optional `electricityMetersMonthly` records. It calculates the monthly electricity bill and includes the cost once in variable cost, integrated-chain profit, HPP and break-even calculations. Upstream meter costs are excluded from the stand-only view but retained in the integrated chain.

The adapter is evidence-backed but remains preview-only: `runtimeEligible=false`; it does not create a tariff class automatically, does not infer kWh, and does not add local taxes. B-3 WBP/LWBP calculation remains deliberately unsupported until the actual load profile and K factor are supplied.

## 3. Publicly displayed dryer asking prices — not quotations

A separate scan of Indonesian listings found the following asking prices. They are not normalized CAPEX because VAT status, capacity, throughput and installation scope differ.

| Listing / model | Displayed price | VAT status | Listing date | Known technical basis |
|---|---:|---|---|---|
| Changdong CDI-MRD06 (Indonetwork) | Rp98,000,000 | Not stated | 17 Feb 2026 | Rotary dryer; capacity and kWh/batch null |
| Changdong CDI-RD06 (Indotrading) | Rp108,780,000 | Included | 1 Mar 2026 | Grain dryer category; capacity and kWh/batch null |
| Hinoka HJmM 100 MDR | Rp140,000,000 | Excluded | 15 Dec 2025 | 6,000 × 1,000 mm dimensions; throughput/energy null |
| Raja Ampat Indotim RAI-RD700 | Rp97,117,118 | Excluded | Page observed 27 Dec 2026 | Capacity and energy not captured |
| Raja Ampat Indotim RAI-BD 750 D | Rp84,234,235 | Excluded | Page observed 27 Dec 2026 | Flat-bed dryer; capacity and energy not captured |
| Raja Ampat Indotim RAI-PTB 1500 | Rp123,873,874 | Excluded | Page observed 27 Dec 2026 | Flat-bed dryer; capacity and energy not captured |
| Hinoka HAT 309 RD | Rp147,000,000 | Excluded | 13 Jul 2026 | Rotary dryer; throughput/energy null |

Sources:
- Changdong CDI-MRD06 listing: https://www.indonetwork.co.id/product/mesin-rotary-dryer-cdimrd06-7566729
- Changdong CDI-RD06 listing: https://www.indotrading.com/changdongindonesia/mesin-rotary-dryer-changdong-cdi-rd06-p1812119.aspx
- Hinoka HJmM 100 MDR: https://www.indotrading.com/hinokajayamachinery/mesin-rotary-dryer-p226876.aspx
- Raja Ampat Indotim dryer catalogue: https://www.rajaampatindotim.com/mesin-pengering-199654
- Hinoka HAT 309 RD: https://www.indotrading.com/hinokaalsindoteknik

The Changdong CDI-MRD06 listing also shows related equipment prices: CD-APPO500 E compost chopper Rp27,750,000 (updated 22 Nov 2026), CD-HM250 hammer mill Rp25,000,000 (updated 20 Oct 2026), organic-waste press Rp65,000,000 (updated 17 Sep 2026). These are ancillary machinery listings, not confirmed components of a BSF production line.

**Interpretation:** the seven dryer prices are useful as a procurement lead range only. They are not an equipment price range for a comparable capacity class: some are rotary, some flat-bed, tax treatment differs, and the listings do not establish wet-larvae batch capacity or energy use. Do not average, price-normalize per kg/hour, or assign any as CAPEX defaults.

## 4. Machine and supplier research leads — not quotations

The following are local supplier/manufacturer leads surfaced in the Jakarta–Bekasi–Tangerang area. Listings establish business presence or broad product categories only; they do **not** establish a BSF-compatible machine model, price, throughput, energy consumption, food/feed-grade suitability, warranty, spare-parts support or delivered CAPEX.

| Candidate | Location | Potential relevance | Contact / status |
|---|---|---|---|
| PT Buat Agrovatio Indotama | Jl. Raya Merdeka No.120, Cimone Jaya, Karawaci, Tangerang, Banten 15114 | Local dryer manufacturer; belt and rotary dryer categories | +62 21 5518850; model-specific quote and BSF test required |
| PT Surya Agro Mandiri | Jl. Raya Legok No.109, Jatimekar, Jatiasih, Bekasi 17422 | Farm equipment and organic-waste/compost machinery | +62 812-8562-6610; quote and technical sheet required |
| PT Agro Tunas Teknik | Jl. Gamprit Raya No.78, Jatiwaringin, Pondok Gede, Bekasi 17411 | Organic waste crusher, compost and farm machinery | +62 21 84994216; confirm actual machine availability |
| Wiratech Jakarta | Jl. Pembangunan III No.2C, Petojo Utara, Gambir, Jakarta Pusat 10130 | Food-processing machinery and packaging equipment | +62 823-6660-0800; dryer suitability unverified |
| AKS Jakarta | Jl. Muara Baru No.3 A-B-C, Penjaringan, Jakarta Utara 14440 | Industrial/food-processing equipment and oil-processing machines | +62 21 6623030; BSF process fit unverified |

### Required RFQ fields before CAPEX/OPEX admission

- Exact model, manufacturer, new/used condition, quotation date, validity period, price before/after tax, delivery, installation and commissioning.
- Nominal and demonstrated throughput in kg wet larvae per batch/hour/day; inlet and outlet moisture; loading density; batch duration; recovery/yield.
- Heater type, rated power, measured kWh/batch, fuel consumption if thermal, voltage/phase, motor rating and duty cycle.
- Construction material and food/feed-contact suitability; cleaning/sanitation procedure; dust and odour control; safety guards.
- Warranty, service response, spare parts, consumables, preventive maintenance schedule and expected useful life.
- Acceptance test using the actual BSF material and target moisture; do not accept catalogue capacity as demonstrated capacity.

## 5. Current data gates

- Tariff rates: official source-backed for Q4 2026; research-only.
- Machine kWh/batch: null unless measured or supported by a technical test.
- Supplier quotations and landed CAPEX: null; public asking prices are observations only, not quotations.
- Local PPJ and other invoice charges: null pending exact local evidence.
- No dryer HPP, recipe, cost default or runtime parameter is promoted by this benchmark.
