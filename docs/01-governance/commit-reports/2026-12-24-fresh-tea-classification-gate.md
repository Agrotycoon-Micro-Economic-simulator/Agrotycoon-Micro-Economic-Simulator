# Commit report — fresh tea leaf classification gate (2026-12-24)

## Commits and scope
- Crosswalk update: `ea431fa2e862575c908e383e57efd1ef38f4775d` (parent `7c40f4e65d3531a188f1b5b54dd372055a73409b`); documents the fresh-leaf vs processed-tea boundary in row #45 and Section 19.
- TODO update: `093eeac7803e12630562bdd4994eff9c1bcd081d` (parent `ea431fa2e862575c908e383e57efd1ef38f4775d`); updates AT-033 blocker evidence without changing progress.
- STATUS update: `1d4ec175450621964b4cd74e97454a09445c1d81` (parent `093eeac7803e12630562bdd4994eff9c1bcd081d`); records the remaining fresh-tea classification gate and unchanged counts.
- Monthly handoff update: `72157ff100fb7bfe66ad1a9ea32e09f12beafc6b` (parent `1d4ec175450621964b4cd74e97454a09445c1d81`); appends the fresh-tea classification checkpoint.
- All commits are on `feat/production-tier-taxonomy`; no other branch was modified.

## Research result
- ISO 20715:2023 distinguishes fresh tea leaf (plucked tender leaves, buds and shoots of *Camellia sinensis*) from tea products made by characteristic processing.
- BPS SIRUSA 2025 plantation-statistics metadata records tea production in two output forms: pucuk teh basah and teh kering.
- BTKI 2022 heading 09.02 describes tea products; its green-tea descendants include leaf/other splits. No explicit tariff line for raw fresh plucked shoots has been established in the checked sources.
- No 0902 descendant was assigned to #45 by analogy. The row remains unassigned until customs classification guidance or an explicit tariff description is obtained.
- Candidate/partial coverage remains **59/60**; #45 is the sole row without a directly checked candidate/partial HS8 set. Owner-approved mappings 0/60; direct BPS 2025 HS8 observations 0; AT-033 remains 20%.

## Verification
- Starting checkpoint was the verified porang-specific classification report sync `7c40f4e65d3531a188f1b5b54dd372055a73409b`.
- Crosswalk, TODO, STATUS and monthly handoff updated. No runtime tests or CI were run; no CI pass is claimed.
- Last verified source/test CI remains exact SHA `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; it does not apply to these later documentation commits.
- No production values, BPS trade observations, game prices, supplier costs, runtime state, fiscal values or es-kelapa benchmark changed.

## Sources
- ISO 20715:2023, Tea — Classification of tea types: https://www.iso.org/obp/ui?_escaped_fragment_=iso%3Astd%3Aiso%3A20715%3Aed-1%3Av1%3Aen
- BPS SIRUSA 2025, plantation statistics activity: https://sirusa.web.bps.go.id/metadata/kegiatan/3116d320-4e66-7212-67a3-6d93e9d9ed68
- PMK 26/PMK.010/2022, BTKI 2022: https://peraturan.bpk.go.id/Home/Download/209374/26_PMK.010_2022.pdf

## Next
1. Seek an official customs classification basis for raw fresh tea shoots; otherwise retain the unresolved state.
2. Execute and inspect the BPS EXIM 2025 HS8 download for candidate/partial lines, preserving absent fields as NULL.
3. Keep AT-033 at 20% until direct 2025 HS8 evidence and external-trade acceptance gates pass.
