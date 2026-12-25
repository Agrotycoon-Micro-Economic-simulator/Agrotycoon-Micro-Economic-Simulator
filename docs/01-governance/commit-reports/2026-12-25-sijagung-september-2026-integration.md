# Commit report — SIJAGUNG September 2026 feedmill corn procurement integration

- Date: 2026-12-25
- Branch: `feat/production-tier-taxonomy`
- Code/test SHA: `ec2833c11eceae8e26f02febbfb94719e2156d59`
- Exact-SHA GitHub Actions run: `51789178597` — success. The economic data registry curation metadata was updated to `2026-12-25` and covered by this exact-SHA run. All configured steps passed, including Node regression, Library staging, government transaction/integrity/reconciliation, approval resolver, inflation, fiscal ledger/adapter, commodity benchmark guards, standalone Node suites, browser smoke and E2E.
- Source: SIJAGUNG 2.0, *Data Pembelian Pakan Jagung Nasional*, September 2026; product basis local corn at 14% moisture; market stage feedmill procurement.
- Integrated into `REAL_ECONOMIC_DATA.sijagungCornProcurement2026` and maize crosswalk `regionalCostDriverEvidence.cornFeedmillProcurement`.
- National reported volume 586,497.51 tonnes; national average price Rp7,191/kg. Four region groups and nine source subgroups are preserved.
- Regional volume sum and subregion volume sum both reconcile to 586,497.51 tonnes. Simple volume-weighted average of regional prices is Rp7,185.30/kg, differing Rp5.70/kg from reported national average; this is preserved as a conflict, with cause unknown.
- Existing source record `SIJAGUNG-LOCAL-CORN-ABSORPTION-2026` extended with claims C05–C08. C05–C07 are research_only; C08 is conflict/blocked. Registry remains 45 source records / 0 recipes.
- A first integration attempt SHA `6dc3bc13a4b07f15a0fd8de76e62d8eda728087a` failed the first CI step due literal escaped newlines in source files. The newline issue was corrected in SHA `487090fbe8a1d06e81eb8329e3935b3a3979665d`, which passed exact-SHA run `51788759908`. A follow-up metadata-only code/test commit updated `meta.curatedAt` to `2026-12-25`; final exact-SHA CI is run `51789178597` on `ec2833c11eceae8e26f02febbfb94719e2156d59`. Failed run `51788632436` is not treated as verified.
- No game price, farmgate quote, HPP, recipe, FCR, physical conversion, or runtime parameter was promoted. No TODO percentage changed.
- November 2026 linked SIJAGUNG PDF remains inaccessible for extraction; no values inferred from its title.
