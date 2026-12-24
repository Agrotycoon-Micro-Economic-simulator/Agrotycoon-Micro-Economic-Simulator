# Commit report — BPS SIRUSA import unit-value methodology (2026-12-24)

## Commit
- Research/documentation commit: `997505626dd6e2fd36ad076f1a223307042de6ba`
- Parent: `8fce818dff7d5bc548b6d7a86642fbc2999860f5`
- Files changed:
  - `docs/02-research/official-statistics/BPS_IMPORT_HS8_COMMODITY_CROSSWALK.md` — adds Section 22 on BPS SIRUSA activity 77198, unit-value method, IHM methodology, access controls and aggregate-only controls.
  - `docs/01-governance/TODO.md` — records the evidence delta for AT-002/AT-003/AT-033; task percentages remain unchanged.
  - `docs/handoff/2026-12.md` — appends the methodological/access checkpoint.
  - `docs/01-governance/STATUS.md` — refreshes the pre-write HEAD, corrects the stale 52/60 candidate-coverage snapshot to 59/60, and records the latest evidence.

## Evidence added
- BPS SIRUSA activity 77198 (2025) documents transaction year/month, BTKI 2022 HS8, origin, declared unit, quantity, CIF USD, net kg, rupiah unit value and KPPBC.
- Official unit-value definition: aggregated CIF USD × transaction-month middle exchange rate, divided by quantity in the same declared unit, grouped by HS8/unit/origin/month.
- BPS IHM metadata documents geometric-mean monthly and quarterly price aggregation, quarterly price relatives, and CIF weights aggregated hierarchically from HS8 to HS2.
- The activity lists public digital softcopy available and microdata unavailable. Linked variable records for HS8, declared unit, quantity, CIF, net kg and unit value each show Akses Terbatas. The underlying HS8 micro-variable dataset is not established as publicly downloadable.
- Public IHM controls: Q1 2025 general index 111.31 (2023=100); Q2 general +0.11% q-o-q and +4.30% y-o-y (non-oil/gas +0.54% and +7.94%); Q4 general −0.11% q-o-q and +3.65% y-o-y (non-oil/gas +2.08% and +6.22%). These remain national aggregate controls only.

## Data and task controls
- Direct BPS 2025 HS8 observations stored: **0**.
- Owner-approved HS8 mappings: **0/60**.
- Candidate/partial tariff-line classification coverage: **59/60**; row #45 fresh tea leaf remains unresolved.
- AT-033 remains **20%**.
- No aggregate IHM values were assigned to owner commodity rows, regions, domestic supplier costs or game price parameters.
- No price floor/ceiling, runtime, stock, fiscal posting or immutable es-kelapa benchmark changed.

## Verification
- Starting branch HEAD `8fce818dff7d5bc548b6d7a86642fbc2999860f5` was checked before the write.
- Documentation commit pushed with expected-HEAD guard.
- No runtime tests or CI were run. Last exact-SHA source/test CI remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it does not verify this documentation commit.

## Official sources
- SIRUSA activity 77198: https://sirusa.bps.go.id/metadata/kegiatan/81bf66bf-3a8d-7dac-2997-4fa9a918e470
- SIRUSA IHM indicator #139255: https://sirusa.bps.go.id/metadata/indikator/f742a761-2b8b-968e-9d6e-bd969b910066
- SIRUSA unit value variable #294207 (restricted): https://sirusa.bps.go.id/metadata/variabel/a84d3c29-7b8d-48ac-8fdf-b369bbff5502
- SIRUSA CIF variable #294205 (restricted): https://sirusa.bps.go.id/metadata/variabel/a06e018f-ac5a-f9bf-d6d8-498e272ae37f
- SIRUSA net-weight variable #294204 (restricted): https://sirusa.bps.go.id/metadata/variabel/393e54f0-7b68-0fd7-bf3e-61fabc3e0a03
- BPS IHM Q2 2025: https://www.bps.go.id/id/pressrelease/2025/09/01/2490/indeks-harga-ekspor-dan-impor-indonesia-triwulan-ii-2025-masing-masing-naik-sebesar-0-96-persen-dan-0-11-persen-dari-triwulan-sebelumnya-.html
- BPS IHM Q4 2025: https://www.bps.go.id/id/pressrelease/2026/03/02/2555/perkembangan-indeks-harga-perdagangan-internasional.html

## Next
1. Inspect official public monthly import bulletin tables for their actual HS granularity and columns; retain annual/monthly aggregate controls separately from HS8 micro-variable evidence.
2. If owner-commodity HS8 unit values are required, seek an official public release or approved BPS access for the restricted 77198 fields. Do not reverse-engineer restricted variables or undocumented endpoints.
3. Keep AT-033 at 20% until actual 2025 HS8 observations and required fields are retrieved, validated and reconciled.
