# Commit report — 2026-12-26 — BPS 2023 cost assertion correction

- Prior exact-SHA CI run `51904474627` failed after the registry-count assertion was corrected.
- New failure exposed an existing fixture typo: test expected `Rp2.474.816,46 juta`, while the source registry and BPS Table 3.9 correctly preserve `Rp2.473.816,46 juta`.
- Corrected the test expectation to match the cited source value. The source record is not changed; the printed component sum remains Rp2.473.816,47 juta and the Rp0.01 juta discrepancy remains explicit.
- No research claim, runtime value, recipe, HPP or approval gate changed.
- The 75-source registry batch has its own exact-SHA CI run; the correction commit also requires exact-SHA verification.