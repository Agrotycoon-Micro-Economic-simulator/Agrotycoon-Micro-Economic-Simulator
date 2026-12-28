# Commit report — BSF labor-intensity translation and Jember wage benchmark (2026-12-28)

## Objective
Translate the reported labor requirement in the UPI Jember BSF poultry-feed business case into physical labor-intensity measures and connect the case locality to official 2026–2027 minimum-wage references. This extends the existing research crosswalk; it does not infer an enterprise classification, worker contract, payroll cost, HPP component or runtime parameter.

## Source evidence
1. Mahardika, Rusdianto & Aisyah (2026), EDUFORTECH 11(1), DOI 10.17509/edufortech.v11i1.89435. The study case in Sukamakmur, Jember reports 50 kg/day actual output, 240 operating days/year, four workers, 5.4167 work hours/day, two batches/day, 12,000 kg/year derived output, and 250 kg/day rated machine capacity. The case does not disclose worker contract hours/month, employment classification, exact payroll composition or legal enterprise scale. Product formulation ratios remain undisclosed.
2. East Java Governor Decree No. 100.3.3.1/937/013/2025: Jember 2026 UMK Rp3,012,197/month, effective 1 January 2026. Official signed-copy host: https://lamongankab.go.id/beranda/documents/disnaker/UMK_JATIM_2026_bc9d907c6ebccd3ff835087242cbb0e6.pdf
3. East Java Governor Decree No. 100.3.3.1/778/013/2026: Jember 2027 UMK Rp3,277,270.34/month, effective 1 January 2027. Signed-copy host: https://disnaker.gresikkab.go.id/disnaker2023/wp-content/uploads/2026/11/Kepgub-Jatim-tentang-UMK-2027.pdf
4. UU No. 27 Tahun 2026 on Employment Protection, Article 144: qualifying micro/small enterprises use an employer-worker wage agreement with a minimum floor of 50% of applicable UMP/UMK. The enterprise must actually qualify as micro/small; the classification is not inferred from the study's production output. Official JDIH: https://jdih.kemnaker.go.id/peraturan/baca_digital/3126 and BPK regulation record: https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan

## Derived physical labor intensity
- Daily labor hours = 4 workers × 5.4167 hours/worker/day = 21.6668 labor-hours/day.
- Labor hours per reported batch = 21.6668 / 2 batches = 10.8334 labor-hours/batch.
- Annual labor hours = 21.6668 × 240 operating days = 5,200.032 labor-hours/year.
- Labor intensity = 5,200.032 / 12,000 kg annual output = 0.433336 labor-hours/kg feed output.
- This is a study-case ratio, not an industry-wide coefficient. The source does not allocate worker hours to cultivation, drying, grinding, mixing, pelletizing or packaging; do not allocate the total to any single process.

## Conditional Jember wage references
- 2026 UMK: Rp3,012,197 per worker/month.
- 2027 UMK: Rp3,277,270.34 per worker/month.
- Conditional 2027 qualifying micro/small agreement floor: 50% × Rp3,277,270.34 = Rp1,638,635.17 per worker/month, only where legal micro/small eligibility and the required wage agreement are established.
- Non-micro/small base UMK reference: Rp3,277,270.34 per worker/month. Medium/large employers may require an applicable sectoral wage check; a Jember UMSK/KBLI mapping was not established in this task.
- These monthly references are not multiplied by four or converted into cost per kg. The source's daily hours are insufficient to infer contractual monthly hours or the applicable hourly/part-time wage treatment.

## Code changes
- `data/research/indonesia-minimum-wage-benchmarks-2026-2027.json`: added official Jember 2026 and 2027 UMK observations.
- `js/staff.js`: exposed Jember 2026/2027 values through the existing read-only minimum-wage compliance preview.
- `js/commodity_evidence_crosswalk.js`: added UPI case labor hours/day, hours/batch, hours/year and hours/kg. Added conditional Jember 2027 wage references and explicit null wage-cost gate.
- `index.html`: loads the existing staff benchmark module before the crosswalk so the read-only wage reference is available when the crosswalk snapshot is built.
- `tests/broiler-academic-translation.test.js` and `tests/payroll_accounting.test.js`: cover labor arithmetic, Jember benchmark parity, micro/small agreement floor and dataset row-count update.

## Verification
- First run `52277042298` failed only in a stale payroll test assertion expecting 19 wage observations after two Jember rows had been added. The wage dataset and staffing preview had 21 observations; the test was corrected to expect 21 and now checks both Jember years and the conditional 50% floor.
- Exact-SHA GitHub Actions run `52277179687` passed on code/test SHA `91f8c4c6e2f67360fa3de72716fa39d7f9b747f1`, including focused broiler/BSF translation, all standalone Node suites, browser smoke and E2E.
- No runtime eligibility, HPP, direct labor cost, payroll amount, product recipe, price band or game parameter was promoted.
- Commodity Tier 1–4 strict validation remains at the previously reported 0/60. No TODO completion percentage was changed.
