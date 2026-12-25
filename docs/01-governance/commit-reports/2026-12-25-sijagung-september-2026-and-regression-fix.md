# Commit report — SIJAGUNG September 2026 extraction and regression repair

Date: 2026-12-25
Branch: `feat/production-tier-taxonomy`
Parent SHA: `085645734bd081f2c6cc85cbed18d0369b0f1392`

## Evidence extracted
Official SIJAGUNG 2.0: https://simpakan.ditjenpkh.pertanian.go.id/sijagung/backend/web/site/data-pembelian
Period September 2026; feedmill purchases of local corn standardized to KA 14%.

| Region grouping | Volume (t) | Average price (Rp/kg) |
|---|---:|---:|
| Sumatera | 121,107.36 | 7,064 |
| Jawa | 372,846.44 | 7,229 |
| Kalimantan | 16,326.55 | 7,098 |
| Sulawesi | 76,217.16 | 7,183 |
| National | 586,497.51 | 7,191 |

Not farmgate or finished-feed pricing. Published regional groups remain aggregated. Claims research-only.

## Regression repair
Prior exact-SHA run 51737867276 failed because runtime test expected 35 after registry expanded to 36. Updated expected count and added SIJAGUNG source-presence assertion; no runtime gate was weakened.

## Governance
Registry remains staging_blocked, recipes empty; no game price, HPP, physical conversion or production execution activated. TODO IDs and percentages unchanged.

## CI
New exact-SHA workflow result must be checked after push.
