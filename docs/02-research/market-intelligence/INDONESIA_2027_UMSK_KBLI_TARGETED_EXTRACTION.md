# Jawa Barat UMSK 2027 — targeted Agrotycoon KBLI extraction

**Access date:** 27 December 2026  
**Decision:** Kepgub Jawa Barat No. 561.7/Kep.749-Kesra/2026  
**Effective:** 1 January 2027  
**Scope:** 470 sectors across 20 kabupaten/kota; medium and/or large enterprises.

## Source provenance and confidence

The official West Java PPID notice confirms the decision number, adoption date, effective date, coverage and enterprise scale. The notice states that the full KBLI/rate attachment is part of the decision. The attachment text was located as a secondary-hosted copy of the signed 20-page decision. The primary JDIH attachment URL was not yet verified. Therefore, extracted rates are stored as research-only with status `secondary_copy_pending_primary_attachment`, not as confirmed payroll rates.

- Official PPID notice: https://ppid.jabarprov.go.id/pages/berita/1033
- Secondary-hosted attachment copy used for transcription: https://id.scribd.com/document/1102193790/KeputusanGubernur-Upah-Miinimum-Sektoral-Kabupat-281126-2026-11-28-09-14-44-392804-pdf
- Official 2027 UMK decision: https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf

## Extracted rows relevant to Agrotycoon

| Locality | KBLI | Sector | UMSK/month | 2027 UMK/month | Current handling |
|---|---:|---|---:|---:|---|
| Kota Bekasi | 10801 | Animal-feed manufacturing | Rp6,515,698 | Rp6,480,058 | Research-only; primary attachment verification pending |
| Kota Bekasi | 10750 | Processed food manufacturing | Rp6,515,698 | Rp6,480,058 | Research-only; primary attachment verification pending |
| Kabupaten Bekasi | 10801 | Animal-feed manufacturing | Rp6,311,284 | Rp6,427,656 | Blocked: captured UMSK is below UMK |
| Kabupaten Subang | 01461 | Broiler farming | Rp4,103,147 | Rp4,005,385 | Research-only; primary attachment verification pending |
| Kabupaten Subang | 01468 | Broiler breeding/hatchery | Rp4,103,147 | Rp4,005,385 | Research-only; primary attachment verification pending |
| Kabupaten Sukabumi | 01468 | Broiler breeding/hatchery | Rp4,240,038 | Rp4,116,542 | Research-only; primary attachment verification pending |
| Kabupaten Cianjur | 01468 | Broiler breeding/hatchery | Rp3,783,000 | Rp3,600,000 | Research-only; primary attachment verification pending |

The Subang values are grouped in the attachment across rows that include KBLI 01468 and 01461. Kota Bekasi values are grouped across the first 23 listed sectors, including KBLI 10801 and 10750. Kabupaten Bekasi's captured KBLI 10801 grouping is Rp6,311,284; because this is below the separately published UMK Rp6,427,656, it is blocked rather than silently adjusted or replaced.

## Staff engine changes

- `sectoralWageBenchmark(regionId, kbliCode, year)` now filters by year and can return 2026 or selected 2027 rows.
- 2027 rows carry source status `secondary_copy_pending_primary_attachment`; the compliance preview returns `sectoral_primary_attachment_verification_required` and no calculated minimum wage.
- Kabupaten Bekasi KBLI 10801 returns `sectoral_below_umk_conflict`, no minimum wage and no direct comparison.
- No payroll, HPP, cash, or runtime wage is automatically changed.

## Required closure

1. Obtain the primary JDIH signed attachment or verify the electronic signature/QR code against the provincial document repository.
2. Reconcile Kabupaten Bekasi KBLI 10801 against Pasal 142 and the published UMK.
3. Verify grouped-row rate assignment and exact KBLI descriptions against the signed source.
4. Only then change individual rows to `confirmed`; keep runtime eligibility false until owner approval and payroll integration gates are satisfied.
