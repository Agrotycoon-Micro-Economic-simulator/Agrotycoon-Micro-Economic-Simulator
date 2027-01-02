# Blood Workbench — runtime-seed parity and non-zero timing guard

- Date: 2027-01-02
- Parent commit: `79d9aa970bbb5bdefd927efeac53375ce83a272c`
- Correction: ensure every Node warm-up and timed invocation receives the same runtime seed (3), matching the Blood process argument whose length is 3.
- Added a hard failure when any Blood or Node sample reports zero duration; zero-time results can no longer produce a meaningless speedup ratio.
- Synthetic fixture and production isolation remain unchanged.
- Next: exact-SHA workflow must pass and produce non-zero samples before performance is reported.
