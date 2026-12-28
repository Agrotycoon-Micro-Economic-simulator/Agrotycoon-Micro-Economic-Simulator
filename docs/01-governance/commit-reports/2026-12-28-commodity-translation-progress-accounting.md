# Commit report — commodity translation progress accounting correction

## Why the old 0/60 display was misleading
The crosswalk returned `translationReadyCount: 0` as a literal constant and every row carried `translationReady:false`. This collapsed several different states—research mapped, evidence normalized into model previews, game-price preview, owner approval, and complete Tier 1–4 validation—into a single zero. It did not mean that no translation work existed.

## Measured crosswalk state
Runtime regression on the 60-item catalogue measured:
- 60 catalogue rows.
- 59/60 have a research profile; the sole unmapped research profile is `udang_vaname`.
- 59/60 have source-key linkage after removing four stale aliases (`coconutOutlook`, `bapanas`, `bps`, `sweetPotatoGuide`) from the crosswalk. These were stale registry key names; the corresponding commodity rows retain their other valid source keys. `udang_vaname` remains a genuine profile/source gap.
- 43/60 commodities expose at least one research-to-model translation artifact/preview. This is not equivalent to a complete unit-economics model.
- 25/60 expose a game-price band preview; all 25 remain pending owner/game-anchor approval and none is applied to runtime.
- 1/60 remains a research gap.
- 0/60 complete Tier 1–4 models are validated. This strict count remains zero until all tiers, physical units, recipes/yields, cost structures, market stages, by-products, evidence lineage and required approvals pass.

## Code
- `js/commodity_evidence_crosswalk.js` now reports `translationWorkSummary` separately from strict `translationReadyCount`.
- Per-commodity `translationWorkStatus`, `gamePricePreviewAvailable` and `researchTranslationArtifactAvailable` distinguish progress states.
- Summary includes profile coverage, source-key linkage and exact unmapped IDs, research-to-model preview count, game-price preview count, approval-pending count, research gaps and full Tier 1–4 validation count.
- Stale source aliases were removed from the four affected commodity rows; no source values or runtime parameters were changed.
- Added `tests/commodity-translation-progress.test.js` and wired it into `.github/workflows/targeted-regression.yml`.

## Guardrails
- Preview is not owner approval.
- A price-band preview is not a Tier 1–4 model.
- No research value was copied into runtime or substituted for the owner coconut benchmark.
- The broad legacy `tests/commodity-evidence-crosswalk.test.js` remains excluded pending prior reconciliation; this new focused progress regression is separately included in CI.

## Verification
Focused progress regression passed in workflow run 52265902856 on test SHA 01411d2eaf1fc1cc30ea7196b82281a825e333df. Full workflow status must be checked before declaring the complete run successful.


## Addendum — BPS Sumenep vannamei profile closure

A local BPS Kabupaten Sumenep publication (Table 2.3.1; underlying data attributed to KKP 2024) was transcribed for *Litopenaeus vannamei*: 6,472.57 tonne production, Rp407,772 million production value, and Rp63,000/kg weighted average. The implied value is Rp407,771.91 million, consistent after rounding. Added as a local output-valuation reference, not a national or verified transaction-price observation. This closes the single unmapped basic research profile: research profiles 60/60, source-key links 60/60, research gaps 0. Research-to-model preview count remains 43/60; game-price band previews 25/60 and all are approval-pending; complete Tier 1–4 validation remains 0/60. Detailed source note: `docs/02-research/official-statistics/BPS_SUMENEP_VANNAMEI_AQUACULTURE_2024.md`.
