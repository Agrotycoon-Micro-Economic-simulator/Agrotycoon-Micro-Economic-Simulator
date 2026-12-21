# Commit report — BPS 2025 extraction-access gate

- Commit SHA: pending until the Git object is created; report will be finalized in the follow-up documentation commit.
- Parent: `169330b0cca23135c662986f0ef4f1c85e4eb520`.
- Scope: added BPS 2025 activity ID 77198 metadata, public EXIM portal query dimensions, API-key boundary, mixed public-access caveat and an extraction acceptance checklist to the 60-row commodity crosswalk; synchronized README, STATUS, TODO, AGENT_HANDOFF and monthly handoff.
- Evidence: BPS activity metadata declares 12 variables including HS8 (BTKI 2022), year/month, origin, declared unit, quantity, CIF USD, net kg, rupiah unit value and KPPBC. Activity metadata marks public digital output available and microdata unavailable; separate CIF variable metadata marks that variable not publicly accessible. BPS WebAPI docs require an API key.
- Task delta: none. AT-033 remains 20%; direct BPS 2025 HS8 observations: 0; no query executed and no credential supplied.
- Tests/CI: documentation/research-only; no runtime tests or CI run. Last source/test checkpoint remains `1807447f555f83a49d01c39334f40b71d854d53e`, run `50611334272`; not applicable to this commit.
- Next: verify public portal's actual downloadable HS8 output or obtain an approved API route/credential through a protected secret. Do not paste keys into chat or commits.
