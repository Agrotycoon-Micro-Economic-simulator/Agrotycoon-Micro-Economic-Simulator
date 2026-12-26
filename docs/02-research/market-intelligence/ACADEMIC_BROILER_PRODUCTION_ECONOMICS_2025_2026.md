# Academic broiler production economics — Indonesia 2025–2026

## Study set and extracted observations

### 1. Sragen — two closed-house partnership farms (2025 publication)

**Budiarto et al.**, *Jurnal Ilmiah Peternakan Terpadu* 13(2), 268–281, DOI [10.23960/jipt.v13i2.p268-281](https://doi.org/10.23960/jipt.v13i2.p268-281). [Official journal PDF](https://jurnal.fp.unila.ac.id/index.php/JIPT/article/download/9976/6197).

| Metric | Chicken Park Farm (4,000 birds) | UD Sri Mulyo Farm (3,000 birds) |
|---|---:|---:|
| Feed intake | 3.10 kg/bird | 3.39 kg/bird |
| Final body weight | 2.04 kg/bird | 2.12 kg/bird |
| FCR | 1.55 | 1.63 |
| Depletion | 2.40% | 2.40% |
| Fixed cost | Rp2,073/bird | Rp2,260/bird |
| Variable cost | Rp33,262/bird | Rp35,453/bird |
| Total cost | Rp35,335/bird | Rp37,714/bird |
| Total revenue | Rp39,107/bird | Rp40,470/bird |
| Net income | Rp3,772/bird | Rp2,756/bird |

Both farms used closed-house partnership arrangements. The nucleus company supplied DOC, feed, OVK, technical staff and marketing; farmers supplied housing, labor and supporting operational costs. The DOC strain was MB 202 Platinum; feed phases were SB10 (days 1–11), SB11 (12–21), and SB12 (day 22 to harvest). Fixed costs included house/equipment depreciation, labor and property tax. Variable costs included DOC, feed, vaccines/medicines, rice husk, harvest wages, electricity, lime, detergent, disinfectant and incentives.

**Source conflicts:** the abstract says net-income difference is Rp2,016/bird, but Table 2 values imply Rp1,016/bird. UD Sri Mulyo fixed plus variable costs sum to Rp37,713, while reported total cost is Rp37,714. Preserve the published values and block the conflicting difference; do not silently correct.

### 2. Banjarmasin — 180,000 birds, closed vs open house (2025 publication)

**Pradiptha, Mudawamah & Kulsum**, *Jurnal Ternak* 16(2), 253–265, DOI [10.30736/jt.v16i2.286](https://doi.org/10.30736/jt.v16i2.286). [Official journal PDF](https://jurnalpeternakan.unisla.ac.id/index.php/ternak/article/download/286/168).

| Metric | Closed house | Open house |
|---|---:|---:|
| Replications | 15 | 15 |
| Birds per cage | 6,000 | 6,000 |
| Feed intake | 2.798 kg/bird | 2.832 kg/bird |
| Average body weight | 1.79 kg | 1.74 kg |
| FCR | 1.555 | 1.623 |
| Depletion | 174 birds (2.90%) | 237 birds (3.95%) |
| Harvested birds | 5,826 | 5,763 |
| Harvest age | 32 days | 32 days |
| Density | 13 birds/m² | 9 birds/m² |
| Performance index | 350 | 323 |

The study used partner-farm maintenance records, 15 replications per system, 6,000 birds per cage. Independent t-tests found no significant differences for depletion, harvest count, feed intake, average body weight, FCR and harvest age (P>0.05); density and performance index were significantly different. Closed-house means tended to be better, but a universal FCR or mortality multiplier is not justified.

### 3. Malang — partnership open vs closed house (2026 publication)

**Febrianto et al.**, *BIO Web of Conferences* 218, 04010 (10 Feb 2026), DOI [10.1051/bioconf/202621804010](https://doi.org/10.1051/bioconf/202621804010). [Universitas Brawijaya research record](https://scholar.ub.ac.id/en/publications/comparative-analysis-of-production-performance-and-economic-effic/).

| Metric | Closed house | Open house |
|---|---:|---:|
| FCR | 1.51 | 1.62 |
| Final body weight | 2.10 kg | 2.06 kg |
| Depletion | 3.1% | 3.6% |
| Performance index | 421.13 | 350.24 |

The study used farm records, financial reports, interviews and field observations. Variable costs exceeded 97% of total cost; feed represented 73.5–74.3%, DOC 18.6–19.9%. Nominal production costs were reported by small/medium/large scale, but the abstract does not give bird-count denominators; do not normalize these totals per bird.

## Cross-study synthesis for Agrotycoon

- Observed FCR across these distinct studies: 1.51–1.63.
- Observed feed intake: 2.798–3.39 kg/bird, but age, final weight, strain and farm conditions differ.
- Observed depletion: 2.4–3.95%; one study's two-farm sample is 2.4% in both farms.
- Harvest age of 32 days is reported in the Banjarmasin study only; it is not a universal cycle duration.
- Feed and DOC are major variable-cost drivers. The 73.5–74.3% feed share and 18.6–19.9% DOC share come from the Malang study only and should not be generalized without further studies.
- Closed-house performance often trends better, but Banjarmasin's differences for FCR, depletion, FI, ABW and age were not statistically significant. Housing type must interact with management, density, climate, scale and partnership terms; do not assign a fixed closed-house bonus.
- The Sragen paper supplies an explicit per-bird fixed/variable/total-cost model and a partnership allocation of inputs and responsibilities, but its net-income delta contains a source conflict.

## Integration decision

These peer-reviewed studies are stored as `academic_publication` evidence for `ayam_pedaging`. All claims remain `research_only`; arithmetic/source conflicts are `blocked`. The observed ranges are validation envelopes, not runtime constants. Do not promote FCR, mortality, harvest age, feed cost share, DOC share, profit or housing multipliers until broader multi-region/multi-cycle evidence and owner approval are available.

Machine-readable dataset: `data/research/academic-broiler-production-economics-indonesia-2025-2026.json`.


### 4. West Sumatra — financial efficiency, CAPEX and sensitivity (February 2026)

**Apedro & Wulandari**, *Jurnal Peternakan* 23(1), 26–35, DOI [10.24014/jupet.v23i1.38871](https://doi.org/10.24014/jupet.v23i1.38871). [Official journal PDF](https://ejournal.uin-suska.ac.id/index.php/peternakan/article/download/38871/13720).

The study is a four-farm comparative case study using a 2×2 matrix: closed/open house × small/medium scale. The abstract describes approximate scales of 5,000 and 15,000 birds. Farm-cycle production and financial records were checked through interviews and supporting records where available. Five cycles/year is the paper's annualization assumption, not an observed universal cycle frequency.

| Case | Total capital/farm | Capital/bird (published) | Fixed capital share | R/C | BEP price |
|---|---:|---:|---:|---:|---:|
| Closed-small | Rp308,804,135 | Rp88,230 | 64.99% | 1.05 | Rp19,553/kg |
| Closed-medium | Rp5,846,520,245 | Rp324,807 | 89.75% | 1.10 | Rp17,985/kg |
| Open-small | Rp228,950,018 | Rp65,414 | 57.16% | 1.04 | Rp19,261/kg |
| Open-medium | Rp2,620,042,073 | Rp150,575 | 83.51% | 1.07 | Rp19,237/kg |

**Per-cycle income statement (Rp):** closed-small revenue 115,886,500; variable cost 108,104,135; depreciation 2,417,778; total cost 110,521,913. Closed-medium revenue 721,848,600; variable cost 599,520,245; depreciation 56,158,333; total cost 655,678,578. Open-small revenue 90,160,000; variable cost 85,709,420; depreciation 1,120,000; total cost 86,829,420. Open-medium revenue 502,947,000; variable cost 433,047,624; depreciation 38,911,111; total cost 471,958,735.

**Cost shares:** feed 65.69–71.67%; DOC 16.47–24.19%; electricity 2.26–4.88%; labor 1.59–2.88%; depreciation 1.29–8.56% across the four cases. **CAPEX:** building, equipment, generator and licensing; totals Rp130.8 million–Rp5.247 billion. The study reports 60% equity / 40% debt as a capital-structure scenario; this is not proof of actual farm borrowing.

**Sensitivity:** the paper tests liveweight price −10%, feed cost +10%, and combined shocks. Small cases turn negative under the reported shocks; medium cases are more resilient, although some sensitivity cells have formatting anomalies.

**Source-quality flags:** (1) closed-small published gross profit differs from revenue minus total cost by Rp10,250; (2) closed-medium differs by Rp3,960; (3) open-small and open-medium annual liveweight fields appear to omit thousands separators/zeros; (4) Table 3 BEP volume fields appear malformed; (5) one Table 4 R/C value is printed as `103,146`; (6) approximate scale denominators and the 60/40 financing split must not be treated as exact observed flock counts or actual loans. Raw values are retained; conflicting calculations are blocked.

## Updated cross-study synthesis

- FCR observations remain 1.51–1.63 across studies, but the Banjarmasin study found no statistically significant FCR difference between housing types.
- Feed shares observed across the Malang and West Sumatra studies range 65.69–74.3%; DOC shares range 16.47–24.19%. These are sample-specific, not universal cost constants.
- West Sumatra reported BEP prices Rp17,985–Rp19,553/kg and capital per bird Rp65,414–Rp324,807 across four cases. These are not portable without matching scale, output, asset scope, depreciation, price period and market contract.
- Scale and fixed-asset dilution materially affect unit economics. Closed-house technology increases CAPEX and depreciation/electricity burden; its economic advantage depends on stable throughput and scale. Do not encode a fixed closed-house bonus.
