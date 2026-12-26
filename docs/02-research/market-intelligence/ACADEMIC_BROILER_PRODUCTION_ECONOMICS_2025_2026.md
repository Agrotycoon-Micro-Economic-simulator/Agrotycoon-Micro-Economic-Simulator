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
