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

## 3. Official monthly UMP/UMK baseline — 2026 and 2027

The 2027 decisions have already been signed and become effective **1 January 2027**. Because the current project date is 27 December 2026, retain both 2026 and 2027 values as separate year-specific records; do not use the 2027 values for payroll dated in 2026.

| Region | Instrument | 2026 monthly floor | 2027 monthly floor |
|---|---|---:|---:|
| DKI Jakarta | UMP | Rp5,729,876 | Rp6,136,941 |
| Kota Bekasi | UMK | Rp5,999,443 | Rp6,480,058 |
| Kabupaten Bekasi | UMK | Rp5,938,885 | Rp6,427,656 |
| Kota Tangerang | UMK | Rp5,399,405.69 | Rp5,750,389.31 |
| Kabupaten Tangerang | UMK | Rp5,210,377 | Rp5,580,783 |
| Kota Tangerang Selatan | UMK | Rp5,247,870 | Rp5,556,970 |

**Primary legal sources**
- DKI Jakarta: Kepgub No. 1142/2025 (2026) and No. 1270/2026 (2027): https://jdih.jakarta.go.id/dokumen/detail/14763/keputusan-gubernur-nomor-1142-tahun-2025tentang-upah-minimum-provinsi-tahun-2026 and https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/2026KEPGUB00311270.pdf.
- Jawa Barat: Kepgub No. 561/Kep.862-Kesra/2025 (2026) and No. 561/Kep.740-Kesra/2026 (2027): https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf and https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf.
- Banten: Kepgub No. 703/2025 (2026) and No. 714/2026 (2027): https://jdih.bantenprov.go.id/storage/places/peraturan/2025kg0036703_1766624208.pdf and https://jdih.bantenprov.go.id/storage/places/peraturan/2026kg0036714-ump-2027_1795748439.pdf.

### Jabar 2026 UMSK: directly relevant poultry and feed sectors

The revised Jabar UMSK 2026 decision (Kepgub No. 561.7/Kep.675-Kesra/2026, adopted 11 November 2026) supersedes the earlier 2025 UMSK decision. The following relevant rows were extracted from the official attachment:

| Locality | KBLI | Activity | Monthly UMSK 2026 |
|---|---:|---|---:|
| Kota Bekasi | 10801 | Animal feed ration manufacturing | Rp6,052,861.25 |
| Kota Bekasi | 10750 | Processed food manufacturing | Rp6,052,861.25 |
| Kota Bekasi | 10799 | Other food products | Rp6,037,878.92 |
| Kabupaten Bekasi | 10750 | Processed food manufacturing | Rp5,981,990 |
| Kabupaten Bekasi | 10710 | Bread and bakery products | Rp5,981,990 |
| Kabupaten Bandung Barat | 46322 | Wholesale chicken and processed chicken meat | Rp4,002,665.03 |
| Kabupaten Bandung Barat | 10510 / 10590 | Fresh milk and other dairy processing | Rp4,002,665.03 |
| Kabupaten Subang | 01461 | Broiler chicken farming | Rp3,907,759 |
| Kabupaten Subang | 01468 | Broiler breeder / hatchery activity | Rp3,907,759 |
| Kabupaten Sukabumi | 01441 | Poultry farming | Rp4,023,522.30 |

Additional food-sector entries are stored in the machine-readable dataset, including noodles, infant food, rice/corn flour and tapioca starch.

**Two source conflicts are deliberately blocked:**
- Kabupaten Bekasi KBLI 10510 appears twice in the attachment with two values (Rp5,981,990 and Rp5,898,611.49). Both rows are preserved; no value is selected.
- Kabupaten Bekasi KBLI 10801 is listed at Rp5,898,611.49, below the base UMK Rp5,938,885. The row is preserved but blocked pending legal/table reconciliation.

The staff preview now supports exact KBLI lookup for the 23 captured Jabar 2026 sectoral rows. It compares wages only when the selected enterprise scale is `medium_large`, service is under one year, the exact locality and KBLI are supplied, and the source row is unambiguous and not below the base UMK. Duplicate or below-UMK rows return conflict states. For Jabar 2027, the UMSK decision covers 470 sectors across 20 localities but the full KBLI schedule remains pending; the preview therefore continues to require sectoral mapping.

Source: https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026KEPGUB32675.pdf (Kepgub 561.7/Kep.675-Kesra/2026, Annex, tables for Kota Bekasi, Kabupaten Bekasi, Kabupaten Bandung Barat, Kabupaten Subang and Kabupaten Sukabumi).

### Translation and legal-scope rules

1. UU No. 27 Tahun 2026 on Employment Protection was promulgated on 28 October 2026 and is now the controlling national law for the wage rules captured here. Article 140 states that UMP/UMK applies to employees with service under one year; Article 146 requires a wage structure and scale for employees with service of one year or more.
2. Article 144 of UU No. 27 Tahun 2026 establishes a **national** micro/small enterprise wage regime: wages are agreed between employer and worker and must be at least 50% of the applicable UMP/UMK, subject to verification that the enterprise legally qualifies as micro/small. This is not a Banten-only rule.
3. Earlier Banten 2026 and Jabar 2026 regional decisions used exception wording without a numeric floor; for payroll after 28 October 2026, apply the newer national 50% rule where the provisions conflict. Banten 2027's 50% wording is aligned with the national rule.
4. Article 142 requires UMSP to be higher than UMP and UMSK to be higher than UMK. Therefore the captured Kabupaten Bekasi KBLI 10801 UMSK value below the base UMK is blocked, and the duplicate KBLI 10510 rows remain unresolved.
5. Jawa Barat's revised 2026 UMSK decision has 23 selected KBLI references in the dataset, including broiler farming, poultry breeding, animal-feed manufacturing, processed food and chicken wholesale. Jabar 2027 UMSK covers 470 sectors in 20 regencies/cities; its exact rates still require KBLI + district/city matching. The separate 2027 UMSP decision covers 12 construction KBLI codes. Before applying a sectoral floor, map the enterprise's actual KBLI, location, scale and sectoral decision. Official UMSK release: https://ppid.jabarprov.go.id/pages/berita/1033; UMSP decision: https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg00320739.pdf.
6. UMP/UMK/UMSK is monthly wage-floor evidence, not total employer payroll cost. THR, BPJS employer contributions, overtime, paid leave, meal/transport allowances, recruitment, training and replacement labor remain separate cost lines.
7. Do not divide the monthly amount into a daily wage automatically. Actual work schedule, payroll basis, paid leave and statutory rules must be modelled separately.

**New national legal source:** UU No. 27 Tahun 2026, Articles 115–117 (working time and overtime), 140 (UMP/UMK and tenure), 142 (sectoral wage above regional floor), 144 (micro/small 50% agreement floor) and 146 (wage structure and scale): https://jdih.kemnaker.go.id/asset/data_puu/2026uu027.pdf.

### Employer payroll overhead: BPJS, THR and overtime

The existing `js/staff.js` now exposes separate research-preview helpers for employer payroll overhead, THR entitlement and ordinary-workday overtime. These are not automatically posted into payroll or HPP.

| Component | Employer | Employee | Basis / gate |
|---|---:|---:|---|
| BPJS Kesehatan (PPU) | 4% | 1% | 5% total; wage base capped at Rp12m/month. Non-micro/small lower base uses UMP/UMK; micro/small lower base remains null pending actuarial determination under Perpres 117/2026. |
| JHT | 3.7% | 2% | Monthly wage base |
| JKK | 0.24–1.74% | 0% | Employer-paid; exact rate requires verified workplace risk class |
| JKM | 0.3% | 0% | Employer-paid |
| JP | 2% | 1% | BPJS describes mandatory JP for formal workers in medium/large companies; current 2026 wage ceiling not verified, so explicit capped wage base is required |
| JKP | No additional contribution | No additional contribution | BPJS states no separate contribution; funded by Central Government and sourced from JKK |

**THR:** the 2026 Kemnaker circular requires payment for employees with at least one month continuous service. Service of 12 months or more receives one month of wage; 1–11 months receives a proportional amount (service months / 12 × one month wage). It must be paid in full, not installments, no later than seven days before the religious holiday. The 2027 circular had not been published as of 27 December 2026.

**Overtime under UU No. 27 Tahun 2026:** ordinary working time is 7 hours/day and 40 hours/week for a six-day schedule, or 8 hours/day and 40 hours/week for a five-day schedule. Overtime requires employee consent and written/digital employer instruction; ordinary limits are 4 hours/day and 18 hours/week. The first overtime hour is 1.5× hourly wage and each following hour is 2×. Hourly wage base is (basic wage + fixed allowances) / 173. Rest-day/public-holiday multipliers and sector-specific exceptions are separate and are not implemented in the ordinary-workday preview.

**Engine gates**
- `previewEmployerPayrollCost` calculates BPJS employer/employee components but returns a partial total when JKK risk class, JP applicability or JP capped wage base is missing.
- `previewThrEntitlement` returns entitlement and monthly accrual separately; it does not create a cash payment.
- `previewOvertimeCost` requires consent and written/digital order and blocks ordinary hours above 4/day or 18/week.
- JKK risk class is never inferred from commodity/KBLI. JP ceiling, BPJS Health micro/small lower base, PPh 21 gross-up/withholding, daily/piece-rate THR normalization, 2027 THR circular and holiday/rest-day overtime remain null or blocked.
- Existing experimental daily wages and payroll cash are unchanged. No statutory overhead is automatically added to game HPP or runtime.

**Official sources**
- Perpres 117/2026 JKN: https://jdih.setneg.go.id/api/hukumproduk/pdf?f=Salinan+Perpres+Nomor+117+Tahun+2026.pdf&fl=P20672&l=uploads.
- BPJS Ketenagakerjaan PPU contribution rates: https://www.bpjsketenagakerjaan.go.id/landing-pages/pu.
- Kemnaker THR circular 2026: https://jdih.kemnaker.go.id/peraturan/detail/2983/surat-edaran-menteri-nomor-m-3-hk-04-00-iii-2026.
- UU 27/2026 overtime: https://jdih.kemnaker.go.id/asset/data_puu/2026uu027.pdf (Articles 115–117).

### Existing staff-engine integration

The existing `js/staff.js` now exposes `minimumWageBenchmark(regionId, year)`, `sectoralWageBenchmark(regionId, kbliCode, year)` and `previewMinimumWageCompliance(...)`. The helper applies the national 50% UMP/UMK agreement floor to qualifying micro/small enterprises nationwide, handles wage-structure-and-scale cases for 1+ year service, and uses exact Jabar 2026 UMSK rows only where unambiguous and above UMK. It does not change daily wages or payroll automatically.

The current role `dailyWage` values remain experimental game assumptions and are **not overwritten** by monthly UMP/UMK data. The preview does not change hiring, payroll, game cash, employee wage or runtime eligibility. It compares only exact, unambiguous Jabar 2026 medium/large UMSK rows; duplicate and below-UMK source conflicts are blocked. Jabar 2027 and other unindexed sectors return `sectoral_wage_mapping_required`. Payroll overhead and sectoral tables remain separate pending data.

## 4. Publicly displayed dryer asking prices — not quotations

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

## 5. Machine and supplier research leads — not quotations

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

## 6. Waste-treatment options: composting, biodigester and bioelectric listings

The following observations support a future player choice between disposal, composting and anaerobic digestion. These are seller listings and seller performance claims, not independent engineering validation.

| Option / product | Displayed price | Capacity or seller claim | Important exclusions / gaps |
|---|---:|---|---|
| Kencanaonline KPS 1000 L integrated package | Rp21,539,950 | Seller states 25 kg organic waste/day; package includes 1,000 L digester, food-waste grinder, purifier, 1 m³ gas holder, stove, probiotic pond and plant modules | Seller's 1 m³ biogas claim has no clear time basis; VAT and installation scope need confirmation |
| Kencanaonline BD 3000 L | Rp11,939,950 | Seller claims 6 m³ biogas/day | Feedstock mass basis absent; excludes 11% VAT, installation, civil works and mobilization |
| Kencanaonline BD 5000 L | Rp21,539,950 | Seller claims 9 m³ biogas/day | Same exclusions; no independent gas test |
| Kencanaonline BD 7000 L | Rp29,939,950 | Seller claims 12 m³ biogas/day | Same exclusions; no independent gas test |
| Kencanaonline BD 9000 L | Rp35,939,950 | Seller claims 18 m³ biogas/day | Same exclusions; no independent gas test |
| Bioelectric installation packages BD 3000/5000/7000/9000 L | Rp39,539,950 / Rp53,939,950 / Rp69,539,950 / Rp75,539,950 | Package labels indicate bioelectric installations | Electrical output kWh/day, generator rating, parasitic load and installation scope not captured |
| PT Astro Pandu Perkasa Type 150 compost shredder/separator | Rp24,975,000 incl. VAT | Seller claims ~800 kg/hour; diesel 8 HP or electric 5.5–10 HP | Listing showed stock 0; not validated on BSF substrate/frass |
| Changdong CD-APPO500 E compost chopper | Rp27,750,000 | No throughput captured | VAT status and technical sheet missing |
| Changdong CD-HM250 hammer mill | Rp25,000,000 | No throughput captured | Not a substitute for composting or digestion; product use/mesh unknown |
| Changdong organic-waste press | Rp65,000,000 | No throughput captured | Pressing function only; liquid handling and cake destination unknown |

The KPS 1000 L listing reports 25 kg/day for the digester package but separately claims 75 kg/day for its included FMM grinder. These are different subsystem capacities and must not be merged. The page says the package can produce 1 m³ biogas but does not state whether this is per day, per batch or another basis. Preserve output-time basis as null.

The BD series page claims 6/9/12/18 m³ biogas per day for 3,000/5,000/7,000/9,000 L models respectively. It states that standard fittings, activator and a biogas stove are included, but prices exclude 11% VAT, installation, civil works and mobilization. It does not provide a feedstock mass basis, retention time, volatile-solids loading or independent gas-quality test. Do not derive biogas yield per kg from tank volume or seller output claims.

Sources:
- KPS 1000 L product page: https://kencanaonline.com/produk/biodigester-digester-pencerna-sampah-biogas-sawah-portabel-padi-polibeg-slurry-biogas-bahan-bakar-kompor-rumah-kolam-portabel-biogas-rumah-digester-biogas-portabel-raktor-biogas-pupuk-reakto/
- Kencanaonline biodigester and bioelectric category: https://kencanaonline.com/biodigester-reaktor-biogas/
- Type 150 compost shredder: https://www.indotrading.com/ptastropanduperkasa/mesin-pencacah-komposmesin-pemilah-sampah-organik-dan-anorganik-type-150-p1796083.aspx
- Changdong product listing: https://www.indonetwork.co.id/product/mesin-rotary-dryer-cdimrd06-7566729

### Jakarta biogas engineering leads — RFQ required

| Candidate | Location | Potential scope | Contact / status |
|---|---|---|---|
| PT Organics | Rukan Exclusive, Bukit Golf Mediterania, Pantai Indah Kapuk, Jakarta Utara | Anaerobic digestion, biogas conditioning and upgrading | +62 21 55965958; project scale and feedstock fit to confirm |
| PT Prima Agri Indo | Sentral Senayan II, Jakarta Pusat | B2B biogas and waste-to-energy infrastructure | +62 21 22521515; ask for farm-scale project references |
| EnviTec Biogas representative office | World Trade Center 5, Jl. Jenderal Sudirman, Jakarta Selatan | Biogas plant engineering and project delivery | +62 21 25985261; likely project-specific scope |
| PT Asia Biogas Indonesia | Lobby Setiabudi 2, Jl. HR Rasuna Said, Jakarta Selatan | Agricultural/industrial waste-to-biogas engineering | +62 21 52906985; confirm smallholder scale minimum |
| Gree Energy / PT Gree Services Indonesia | South Quarter, Tower B, Cilandak, Jakarta Selatan | Agro-industrial wastewater and waste-to-energy projects | +62 21 40127001; industrial scale, not assumed suitable for a farm |

These firms are leads for technical consultation, not proof that a small farm installation is commercially available at the displayed online package prices.

### Additional biodigester RFQ requirements

- Feedstock acceptance: manure type, BSF frass, food waste, crop residue, moisture and particle size; explicit prohibited substrates.
- Daily feedstock mass (kg/day), total solids (TS), volatile solids (VS), organic loading rate, C/N, pH, hydraulic retention time and operating temperature.
- Measured biogas m³/day and methane percentage, test duration, feedstock mass/VS denominator, gas pressure and H₂S removal.
- Digestate/slurry quantity, total solids, nutrient analysis, pathogen/hygiene status, dewatering requirement and disposal/use route.
- Auxiliary electricity, water, heating, pumps, mixing, gas storage, flare/safety, operator labor and consumables.
- Delivered CAPEX: VAT, civil works, excavation, foundation, shelter, installation, commissioning, transport, permits and contingencies.
- OPEX: maintenance, activator, pump/seal replacement, media, cleaning, safety inspections, gas quality monitoring and useful life.
- Acceptance test at the actual farm and waste composition before recording any gas yield or operating cost.

## 7. Current data gates

- Tariff rates: official source-backed for Q4 2026; research-only.
- Machine kWh/batch: null unless measured or supported by a technical test.
- Supplier quotations and landed CAPEX: null; public asking prices and seller performance claims are observations only, not quotations.
- Local PPJ and other invoice charges: null pending exact local evidence.
- No dryer HPP, recipe, cost default or runtime parameter is promoted by this benchmark.
