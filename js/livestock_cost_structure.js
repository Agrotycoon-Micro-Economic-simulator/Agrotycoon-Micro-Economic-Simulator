/* Official livestock production-cost composition benchmark, reference year 2024.
 * Source: Ditjen PKH Kementan Renstra 2025-2029, Table 3, printed p.30.
 * Underlying source named by the table: BPS SEP 2024, livestock subsector.
 * Shares are research evidence, not per-unit costs or runtime defaults.
 */
(function(root){
  "use strict";
  const source=Object.freeze({
    sourceId:"KEMENTAN-RENSTRA-PKH-COST-2024",
    publisher:"Direktorat Jenderal Peternakan dan Kesehatan Hewan, Kementerian Pertanian",
    title:"Rencana Strategis Ditjen PKH 2025-2029",
    sourceUrl:"https://bbvdps.ditjenpkh.pertanian.go.id/storage/master/file/BWP8KbfQ_Renstra_Ditjen_PKH_25-29_UPDATE_220126.pdf",
    sourceLocator:"Tabel 3, halaman tercetak 30; sumber tabel: Hasil Survei Ekonomi Pertanian (SEP) 2024 Subsektor Peternakan, BPS",
    period:"2024",
    unit:"percent_of_reported_production_cost",
    denominator:"total production cost within the source's livestock business category",
    evidenceClass:"official_statistic",
    verificationStatus:"corroborated",
    limitations:[
      "Published shares describe source survey cost composition, not nominal IDR cost per head, kg, cycle or year.",
      "Do not transfer shares across species, production systems, business scales or product forms without validation.",
      "The table is an aggregate reference and does not supply full capex, depreciation, working capital, land ownership or complete enterprise accounting.",
      "Dash in DOC purchase is retained as not_reported_or_not_applicable, not converted into an observed zero."
    ]
  });
  const categories=Object.freeze([
    "feed","health","labor","fuelLubricants","electricityWater","land",
    "livestockServices","docPurchase","otherExpenses"
  ]);
  const profiles=Object.freeze({
    sapi_potong:Object.freeze({sourceColumn:"Sapi Potong",mappingStatus:"direct_category_match",costSharesPct:Object.freeze({feed:47.79,health:5.00,labor:9.90,fuelLubricants:15.07,electricityWater:1.98,land:11.97,livestockServices:2.07,docPurchase:null,otherExpenses:6.22}),reportedTotalPercent:100}),
    sapi_perah:Object.freeze({sourceColumn:"Sapi Perah",mappingStatus:"direct_category_match",costSharesPct:Object.freeze({feed:79.98,health:1.36,labor:8.16,fuelLubricants:3.71,electricityWater:0.79,land:2.59,livestockServices:0.29,docPurchase:null,otherExpenses:3.13}),reportedTotalPercent:100}),
    kerbau:Object.freeze({sourceColumn:"Kerbau Potong",mappingStatus:"unmapped_source_category",costSharesPct:Object.freeze({feed:26.94,health:9.35,labor:21.94,fuelLubricants:11.08,electricityWater:0.76,land:17.43,livestockServices:1.33,docPurchase:null,otherExpenses:11.18}),reportedTotalPercent:100}),
    babi:Object.freeze({sourceColumn:"Babi",mappingStatus:"unmapped_source_category",costSharesPct:Object.freeze({feed:72.75,health:1.71,labor:3.07,fuelLubricants:1.17,electricityWater:1.17,land:11.44,livestockServices:0.73,docPurchase:null,otherExpenses:7.95}),reportedTotalPercent:100}),
    kambing:Object.freeze({sourceColumn:"Kambing Potong",mappingStatus:"direct_category_match",costSharesPct:Object.freeze({feed:37.33,health:3.27,labor:11.14,fuelLubricants:21.34,electricityWater:2.31,land:16.56,livestockServices:0.62,docPurchase:null,otherExpenses:7.54}),reportedTotalPercent:100,sourceShareSumPct:100.11,arithmeticNote:"Printed component shares sum to 100.11%; published total row states 100%. Preserve the discrepancy; do not normalize silently."}),
    domba:Object.freeze({sourceColumn:"Domba Potong",mappingStatus:"direct_category_match",costSharesPct:Object.freeze({feed:55.75,health:2.83,labor:14.79,fuelLubricants:9.95,electricityWater:1.16,land:8.65,livestockServices:0.29,docPurchase:null,otherExpenses:6.58}),reportedTotalPercent:100,sourceShareSumPct:100,arithmeticNote:"Table 3 reports feed share 55.75%; narrative paragraph 1.1 reports 55.77%. Table value retained; discrepancy remains visible.",conflictingNarrativeFeedSharePct:55.77}),
    ayam_pedaging:Object.freeze({sourceColumn:"Ayam Ras Pedaging",mappingStatus:"direct_category_match",costSharesPct:Object.freeze({feed:64.66,health:2.07,labor:3.11,fuelLubricants:0.79,electricityWater:1.67,land:0.95,livestockServices:0.06,docPurchase:25.38,otherExpenses:1.31}),reportedTotalPercent:100}),
    bebek:Object.freeze({sourceColumn:"Itik Petelur",mappingStatus:"product_form_and_production_system_variant",costSharesPct:Object.freeze({feed:79.57,health:2.04,labor:6.46,fuelLubricants:2.96,electricityWater:1.75,land:3.79,livestockServices:0.98,docPurchase:null,otherExpenses:2.45}),reportedTotalPercent:100,applicabilityWarning:"Owner inventory row is telur bebek; source column is laying-duck enterprise cost composition. Do not treat this as egg unit cost or as live-duck cost."})
  });
  const enterpriseCensusSource=Object.freeze({
    sourceId:"PUSDATIN-BPS-LIVESTOCK-CENSUS-2024",
    publisher:"Pusat Data dan Sistem Informasi Pertanian, Kementerian Pertanian",
    title:"Newsletter Pusdatin Edisi Februari 2026 — Hasil Sensus Statistik Perusahaan Ternak Besar dan Kecil (BPS)",
    sourceUrl:"https://satudata.pertanian.go.id/assets/docs/publikasi/dcf20732d04e84b2cb9eaf15ddc3c617.pdf",
    relatedPrimarySourceUrl:"https://www.bps.go.id/id/publication/2025/07/15/f1797c4fcfb64de54c578100/statistik-perusahaan-peternakan-ternak-besar-dan-ternak-kecil-2024.html",
    sourceLocator:"Newsletter Pusdatin Edisi Februari 2026, halaman tercetak 6–7; bagian Hasil Sensus Statistik Perusahaan Ternak Besar dan Kecil — BPS.",
    period:"2024",
    collectionYear:"2025",
    unit:"mixed_enterprise_counts_IDR_and_percent",
    denominator:"Indonesian incorporated large/small livestock breeding and cultivation establishments covered by the BPS census",
    evidenceClass:"official_statistic",
    verificationStatus:"corroborated",
    limitations:[
      "This is an official Kementan Pusdatin summary of BPS enterprise-census results, not the full BPS microdata or a household-farm survey.",
      "Company counts are activity counts; one company may operate more than one livestock species, so species counts must not be summed as unique establishments.",
      "The source reports 212 active and 15 inactive establishments (227 total); the 212 target count and 227 total establishment count describe different statuses.",
      "The monetary value of annual liveweight gain is reported in rupiah per head per year; it is not a physical liveweight gain in kg.",
      "The final Rp1.13 million value in the source sentence has no explicit species label and is retained as unassigned, not attributed to sheep or another species.",
      "Cost shares are enterprise-level composition references, not nominal HPP per head/kg/cycle, not all-farm averages, and not game prices.",
      "Reported national revenue, expenditure and profit are rounded summaries; do not recompute margins from rounded totals."
    ]
  });
  const enterpriseCostProfiles=Object.freeze({
    sapi_potong:Object.freeze({
      sourceColumn:"Perusahaan Peternakan Sapi (source wording)",
      mappingStatus:"contextual_category_match",
      applicabilityWarning:"The census category set lists beef cattle among large livestock and does not include dairy cattle; the source wording says 'sapi'. Treat as a contextual beef-cattle enterprise profile, not a dairy-cattle profile or generic all-cattle parameter.",
      costSharesPct:Object.freeze({feedConcentrate:35.69,feedForage:20.90,labor:14.01,feedOther:13.06,fuelLubricants:1.90,electricityWater:1.14,medicines:4.93,otherExpenses:8.37}),
      reportedTotalPercent:100
    }),
    kambing:Object.freeze({
      sourceColumn:"Perusahaan Peternakan Kambing",
      mappingStatus:"direct_category_match",
      costSharesPct:Object.freeze({labor:52.18,feedConcentrate:15.32,feedForage:10.10,feedOther:17.08,fuelLubricants:1.92,electricityWater:1.63,medicines:1.21,otherExpenses:0.56}),
      reportedTotalPercent:100
    })
  });
  const enterpriseMetrics=Object.freeze({
    establishments:Object.freeze({active:212,inactive:15,total:227}),
    breedingCompanyCounts:Object.freeze({sapi_potong:25,kerbau:2,kambing:7,domba:13,babi:9}),
    breedingPrimaryBusinessCompanies:18,
    cultivationCompanyCounts:Object.freeze({sapi_potong:170,domba:29,babi:25,kambing:21,kerbau:8,kuda:4}),
    workforce:Object.freeze({total:6116,permanent:4570,temporary:1546,femalePercent:6.28,malePercent:93.72}),
    beefCattlePopulationEnd2024:Object.freeze({head:168522,yearOnYearGrowthPercent:8.76,maleSharePercent:72.27}),
    nationalEnterpriseFinance:Object.freeze({revenueRp:3530000000000,expenditureRp:2200000000000,profitRp:1330000000000,precision:"rounded_reported_trillion_IDR"}),
    nationalCostSharesPct:Object.freeze({feed:68.31,wages:16.61,medicines:4.43,electricityWater:1.12,fuelLubricants:2.08,otherExpenses:7.44}),
    reportedValueOfAnnualLiveweightGainPerHeadRp:Object.freeze({sapi:5276000,kambing:1202000,kerbau:5420000,kuda:3440000,babi:2500000,unassignedSpecies:1130000})
  });
  const enterpriseCensus2024Methodology=Object.freeze({
    sourceId:"BPS-LIVESTOCK-ENTERPRISE-METADATA-2024",publisher:"Badan Pusat Statistik Republik Indonesia",
    title:"Pencacahan Lengkap Perusahaan Peternakan Ternak Besar dan Kecil Tahunan Indonesia 2025",metadataId:"79168",
    metadataUrl:"https://sirusa.bps.go.id/metadata/kegiatan/1d7f45e1-3be5-6906-d1ed-2ff0bb447366",
    primaryPublicationUrl:"https://www.bps.go.id/id/publication/2025/07/15/f1797c4fcfb64de54c578100/statistik-perusahaan-peternakan-ternak-besar-dan-ternak-kecil-2024.html",
    activityYear:"2025",referencePeriod:"2024",collectionWindow:Object.freeze({start:"2025-01-01",end:"2025-04-30"}),
    enumerationMethod:"complete_enumeration",frequency:"annual",collectionType:"longitudinal_panel",
    geographicCoverage:"all_indonesia",collectionUnit:"enterprise",analysisUnit:"enterprise",publicationLevels:Object.freeze(["national","province"]),microdataPubliclyAvailable:false,
    referenceVariables:Object.freeze({
      permanentWorkers:"end_of_2024",temporaryWorkers:"end_of_2024",
      wages:"december_2024_and_calendar_year_2024; pre-tax and includes in-kind housing/vehicle facilities",
      livestockMutation:"2024-01-01/2024-12-31; opening stock, purchases, births, other additions, sales, slaughter, deaths, other reductions, closing stock",
      inputUse:"calendar_year_2024; fuel, lubricants, electricity, water, feed, medicines and other inputs actually used/expended in production",
      feed:"value of feed purchased and actually used/given to livestock during calendar year 2024, not merely feed procured into inventory",
      otherLivestockReceipts:"calendar_year_2024; net service receipts, manure sales and other business receipts",
      monetaryWeightGainValue:"calendar_year_2024; monetary value of livestock weight change, not physical kg gain",
      livestockPopulation:"2024-12-31",feedlotActivity:"calendar_year_2024",breedingActivity:"calendar_year_2024"
    }),
    limitations:Object.freeze(["This metadata describes the 2024 reference period collected in 2025; it is not the metadata for the 2025 reference-period publication collected in 2026.","The unit is incorporated livestock enterprise, not household farm.","The public metadata lists no microdata release for this activity; published aggregate tables remain the available evidence.","Feed expenditure is defined by use during the reference year, so purchase/acquisition and consumption timing must not be conflated."]),
    runtimeEligible:false,gamePriceTranslationAllowed:false
  });
  const enterpriseCensus2023=Object.freeze({
    sourceId:"BPS-LIVESTOCK-ENTERPRISE-STATISTICS-2023",publisher:"Badan Pusat Statistik Republik Indonesia",
    title:"Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2023",publicationNumber:"05200.2307",catalogueNumber:"5303007",volume:"14",
    sourceUrl:"https://assets.dataindonesia.id/2024/07/23/1721712384064-6-23.-statistik-perusahaan-peternakan-ternak-besar-dan-ternak-kecil-2023.pdf",
    sourceMirrorNote:"PDF carries BPS copyright, BPS publisher imprint and official publication number; accessible copy is hosted by a secondary mirror.",
    sourceLocator:"BPS publication, Tables 3.6 (printed p.26), 3.7 (p.29), 3.8 (p.30), 3.9 (p.31), Summary (printed p.12).",
    period:"2023",collectionYear:"2024",unit:"million_IDR_and_persons",denominator:"national aggregate of incorporated large/small livestock establishments covered by BPS complete enumeration",provisional:true,
    workforce:Object.freeze({total:5717,permanent:4499,nonPermanent:1218,malePercent:90.54,femalePercent:9.46}),
    wageExpenditureMillionRp:Object.freeze({permanent:262250.04,nonPermanent:33334.38,daily:45213.72,total:340798.14}),
    feedExpenditureMillionRp:Object.freeze({forage:528772.38,concentrate:908761.52,otherFeed:247993.39,total:1685527.29}),
    nationalExpenditureMillionRp:Object.freeze({wages:340798.14,fuelLubricants:36195.65,electricityWater:22776.34,feed:1685527.29,medicines:25892.81,otherExpenses:362626.24,reportedTotal:2473816.46,componentSum:2473816.47,componentSumMinusReportedTotal:0.01}),
    derivedNationalCostSharesPct:Object.freeze({wages:13.7762,fuelLubricants:1.4632,electricityWater:0.9207,feed:68.1347,medicines:1.0467,otherExpenses:14.6586,derivedFromPublishedAmounts:true,denominatorMillionRp:2473816.46,roundedComponentSumPct:100.0001}),
    derivedFeedSharesPct:Object.freeze({forage:31.3713,concentrate:53.9156,otherFeed:14.7131,derivedFromPublishedAmounts:true,denominatorMillionRp:1685527.29}),
    limitations:Object.freeze(["The publication marks 2023 figures provisional.","Amounts are national enterprise aggregates, not cost per animal, kg, batch, farm, or production cycle.","The source covers incorporated large/small livestock enterprises, not household farms or species-specific unit costs.","The 0.01 million rupiah component-total difference is preserved.","Keep 2023 separate from 2024 census and 2025 legal-form count; do not infer growth without reconciling coverage and status.","Derived shares are research-only and cannot create game HPP, price, yield, or runtime parameters."]),
    runtimeEligible:false,gamePriceTranslationAllowed:false
  });
  const enterpriseCensus2025=Object.freeze({
    sourceId:"BPS-LIVESTOCK-ESTABLISHMENTS-2025",publisher:"Badan Pusat Statistik Republik Indonesia",
    title:"Statistik Perusahaan Peternakan Ternak Besar dan Ternak Kecil 2025",
    sourceUrl:"https://www.bps.go.id/id/publication/2026/07/15/41554c1b1cd7c338a3caf69d/statistik-perusahaan-peternakan-ternak-besar-dan-ternak-kecil-2025.html",
    tableUrl:"https://www.bps.go.id/id/statistics-table/2/MzQ5IzI%3D/jumlah-perusahaan-peternakan-ternak-besar-dan-kecil-menurut-badan-hukum-usaha.html",
    investmentTableUrl:"https://www.bps.go.id/id/statistics-table/2/MzQ0IzI%3D/jumlah-perusahaan-peternakan-ternak-besar-dan-kecil-menurut-status-permodalan.html",
    sourceLocator:"Tabel Statistik BPS jumlah perusahaan menurut badan hukum/usaha, 2025; diperbarui 15 Juli 2026.",
    period:"2025",collectionYear:"2026",unit:"establishments",
    denominator:"incorporated large/small livestock establishments counted by legal form",
    establishments:Object.freeze({total:200,byLegalForm:Object.freeze({ptCvFirma:187,bumn:3,cooperative:2,foundation:8,individual:null,other:null}),investmentStatus:Object.freeze({foreignInvestment:10,domesticInvestment:190,other:null,total:200}),active:null,inactive:null,cultivation:null}),
    limitations:Object.freeze([
      "The BPS table reports counts by legal form; it does not establish active/inactive status or cultivation/breeding activity in this table.",
      "Dash values for individual and other legal forms remain null/not separately reported, not observed zero.",
      "Company counts are not household-farm counts or per-head, per-kg, per-cycle cost or production coefficients.",
      "This 2025 reference-year count is separate from the 2024 enterprise census."
    ]),
    runtimeEligible:false,gamePriceTranslationAllowed:false
  });
  const dairyEnterprise2025=Object.freeze({
    sourceId:"BPS-DAIRY-ENTERPRISE-STATISTICS-2025",publisher:"Badan Pusat Statistik Republik Indonesia",
    title:"Statistik Perusahaan Peternakan Sapi Perah 2025",publicationNumber:"05100.26016",catalogueNumber:"5303008",volume:"26",
    sourceUrl:"https://www.bps.go.id/id/publication/2026/06/19/c7e8552ffaafd8f38e089841/statistik-perusahaan-peternakan-sapi-perah-2025.html",
    pdfUrl:"https://cdn.gnfi.net/goodstats/uploads/publications/files/2026/06/19/statistik-perusahaan-peternakan-sapi-perah-2025-mSQKrvU35d.pdf",
    metadataUrl:"https://sirusa.bps.go.id/metadata/kegiatan/bf0e580f-2550-943c-c5ec-4feb2d3df7b7",
    sourceLocator:"Summary printed pp.11–12; Tables 3.1–3.3 pp.17–19; 3.7–3.9 pp.25–29; 3.11 p.33; 3.14 p.38; 3.15 p.39; 3.17–3.21 pp.41–46.",
    period:"2025",collectionYear:"2026",unit:"million_IDR_litres_heads_establishments",denominator:"incorporated dairy cattle establishments; national and provincial aggregates",
    establishments:Object.freeze({active:34,inactive:1,totalEnumerated:35,byMainActivity:Object.freeze({breeding:1,dairyFarming:27,milkCollection:6}),alsoCollectMilk:7,byLegalForm:Object.freeze({ptCvFirma:25,cooperative:5,foundation:4,total:34})}),
    workforce:Object.freeze({total:1816,permanent:1430,nonPermanent:386,malePercent:90.75,yearOnYearGrowthPercent:3.18}),
    cattleStockEnd2025:Object.freeze({totalHeads:38060,maleHeads:1174,femaleHeads:36886,femaleSharePercent:96.92,asOf:"2025-12-31"}),
    femaleProductivityGroupsEnd2025:Object.freeze({notYetProducingHeads:15125,lactatingHeads:19076,dryPeriodHeads:2642,noLongerProducingHeads:43,totalFemaleHeads:36886,asOf:"2025-12-31"}),
    milkProduction:Object.freeze({totalLitres:169204116,yearOnYearGrowthPercent:2.55,averageLitresPerProductiveFemalePerDay:26.53,averageProductionDaysPerYear:280.65,
      utilizationLitres:Object.freeze({sold:127162953,processedInternally:31792388,fedToCalves:5402010,givenFree:1604431,damagedOrDiscarded:3242334})}),
    provincialProductivity:Object.freeze([
      Object.freeze({province:"Sumatera Utara",litresPerProductiveFemalePerDay:19.88,productionDays:300.00}),
      Object.freeze({province:"Sumatera Barat",litresPerProductiveFemalePerDay:19.67,productionDays:300.50}),
      Object.freeze({province:"Jawa Barat",litresPerProductiveFemalePerDay:29.78,productionDays:326.52}),
      Object.freeze({province:"Jawa Tengah",litresPerProductiveFemalePerDay:13.73,productionDays:252.60}),
      Object.freeze({province:"Jawa Timur",litresPerProductiveFemalePerDay:27.32,productionDays:242.05})
    ]),
    revenueMillionRp:Object.freeze({milkProduction:1413508.02,livestockWeightGainValue:349094.45,manure:237.28,livestockServices:2480.92,resaleProfit:291214.63,other:503.43,otherRevenueTotal:643530.71,total:2057038.74}),
    expenditureMillionRp:Object.freeze({wages:92707.77,fuelLubricants:21679.81,electricityWater:40493.88,feed:606160.24,medicines:29597.99,other:85420.82,reportedTotal:876060.51}),
    reportedCostSharesPct:Object.freeze({feed:69.19,wages:10.58,other:9.75,electricityWater:4.62,medicines:3.38,fuelLubricants:2.47,reportedSum:99.99}),
    profitLossMillionRp:Object.freeze({reported:1180978.22,revenueMinusCost:1180978.23,roundingDifferenceMillionRp:0.01}),
    limitations:Object.freeze([
      "BPS Table 3.1 reports 34 active and 1 inactive establishment (35 enumerated); the legal-form table/public headline count reports 34. Preserve the table scope rather than collapsing active and inactive.",
      "The activity counts are by activity and can overlap; seven establishments also collect milk. Main-activity categories sum to 34.",
      "The enterprise population is incorporated dairy establishments, not household dairy farms or a representative farm-level sample.",
      "Milk production utilization distinguishes sold milk from milk processed internally, fed to calves, given free, and damaged/discarded; do not treat all production as sale volume.",
      "Provincial milk-utilization rows do not reconcile to the national total in the extracted table; keep the national total and provincial records separate pending source-page reconciliation.",
      "Reported national revenue less cost differs from reported profit by Rp0.01 million; preserve the published values and rounding exception.",
      "Published monetary totals and cost shares are enterprise aggregates, not per-head, per-litre, per-lactation, or farm-level HPP.",
      "All observations are research-only; no recipe, yield, milk price, HPP, feed conversion, or runtime parameter is approved."
    ]),
    runtimeEligible:false,gamePriceTranslationAllowed:false
  });

  // Claim-level academic broiler production and BSF-feed evidence (research-only).
  // Values retain each study's own unit, denominator, geography and period.
  const broilerAcademicEvidence=Object.freeze({
    commodityId:"ayam_pedaging",
    sourceRecords:Object.freeze([
      {sourceRecordId:"ACADEMIC-BROILER-SRAGEN-2025-JIPT-13-2",claimIds:["ACADEMIC-SRAGEN-PERFORMANCE-C01","ACADEMIC-SRAGEN-COST-C01","ACADEMIC-SRAGEN-PARTNERSHIP-C01","ACADEMIC-SRAGEN-NET-INCOME-CONFLICT-C01"],doi:"10.23960/jipt.v13i2.p268-281",locator:"Jurnal Ilmiah Peternakan Terpadu 13(2), 268–281; Table 2; study Jan–Mar 2024",url:"https://jurnal.fp.unila.ac.id/index.php/JIPT/article/download/9976/6197"},
      {sourceRecordId:"ACADEMIC-BROILER-BANJARMASIN-2025-JTERNAK-16-2",claimIds:["ACADEMIC-BANJARMASIN-PERFORMANCE-C01","ACADEMIC-BANJARMASIN-SIGNIFICANCE-C01"],doi:"10.30736/jt.v16i2.286",locator:"Jurnal Ternak 16(2), 253–265; production comparison table; study Oct 2023",url:"https://jurnalpeternakan.unisla.ac.id/index.php/ternak/article/download/286/168"},
      {sourceRecordId:"ACADEMIC-BROILER-MALANG-2026-BIOWEBCONF-218-04010",claimIds:["ACADEMIC-MALANG-PERFORMANCE-C01","ACADEMIC-MALANG-COST-C01","ACADEMIC-MALANG-NORMALIZATION-GATE-C01"],doi:"10.1051/bioconf/202621804010",locator:"BIO Web of Conferences 218, 04010; publication 10 Feb 2026",url:"https://scholar.ub.ac.id/en/publications/comparative-analysis-of-production-performance-and-economic-effic/"},
      {sourceRecordId:"ACADEMIC-BROILER-WESTSUMATRA-2026-JUPET-23-1",claimIds:["ACADEMIC-WESTSUMATRA-CAPITAL-C01","ACADEMIC-WESTSUMATRA-COST-C01","ACADEMIC-WESTSUMATRA-BEP-C01","ACADEMIC-WESTSUMATRA-CAPEX-C01","ACADEMIC-WESTSUMATRA-FINANCE-SCENARIO-C01","ACADEMIC-WESTSUMATRA-TABLE-CONFLICTS-C01"],doi:"10.24014/jupet.v23i1.38871",locator:"Jurnal Peternakan 23(1), 26–35; four-farm 2×2 comparison; Feb 2026",url:"https://ejournal.uin-suska.ac.id/index.php/peternakan/article/download/38871/13720"},
      {sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-UB-2025-VETWORLD-18-7",claimIds:["ACADEMIC-UB-MDBSFM-BROILER-PERFORMANCE-C01","ACADEMIC-UB-MDBSFM-SUBSTRATE-AND-PRODUCT-FORM-C01"],doi:"10.14202/vetworld.2025.1840-1849",locator:"Veterinary World 18(7), 1840-1849; Tables 1, 2, 3 and 5; trial June-July 2023",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12415133/"},
      {sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-LITHUANIA-2026-FRONTIERS-2015084",claimIds:["ACADEMIC-LITHUANIA-BSF-PERFORMANCE-C01","ACADEMIC-LITHUANIA-BSF-DEFATTED-MEAL-PROFILE-C01"],doi:"10.3389/fanim.2026.2015084",locator:"Frontiers in Animal Science, published 17 Dec 2026; Tables 1 and 2; 42-day trial",url:"https://www.frontiersin.org/journals/animal-science/articles/10.3389/fanim.2026.2015084/full"},
      {sourceRecordId:"ACADEMIC-BSF-AME-CHOBANOVA-2024-POULTRY-3-3",claimIds:["ACADEMIC-BSF-AME-DEFATTED-FULLFAT-C01"],doi:"10.3390/poultry3030022",locator:"Poultry 3(3), 298-306; Table 2; broiler AME bioassay",url:"https://www.mdpi.com/2674-1164/3/3/22"},
      {sourceRecordId:"ACADEMIC-BSF-BROILER-ECONOMICS-LEIPERTZ-2024-PS-103-12",claimIds:["ACADEMIC-BSF-BROILER-ECONOMIC-MODEL-C01"],doi:"10.1016/j.psj.2024.104411",locator:"Poultry Science 103(12), Article 104411; model-based Dutch supply-chain economics",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11513454/"},
      {sourceRecordId:"ACADEMIC-BROILER-BSF-PRODUCT-FORMS-DORPER-2024-PS-103-4",claimIds:["ACADEMIC-DORPER-LIVE-MEAL-OIL-DESIGN-C01","ACADEMIC-DORPER-BSF-LARVAE-MOISTURE-C01"],doi:"10.1016/j.psj.2024.103481",locator:"Poultry Science 103(4), Article 103481; 1,728 slow-growing broilers; 7-week trial",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10869907/"},
      {sourceRecordId:"ACADEMIC-BROILER-BSF-LIVE-LARVAE-BRAH-2025-IJPS-24",claimIds:["ACADEMIC-BRAH-LIVE-BSF-DOSE-C01","ACADEMIC-BRAH-LIVE-BSF-OUTCOMES-C01"],doi:"10.3923/ijps.2025.85.90",locator:"International Journal of Poultry Science 24 (2025), 85-90; 80 COBB 500 broilers",url:"https://ijpsjournal.org/index.php/ijps/article/view/114264"},
      {sourceRecordId:"ACADEMIC-BROILER-BSF-ECON-PERMANA-2024-JAVR-14-6",claimIds:["ACADEMIC-PERMANA-BSF-FORMULA-PERFORMANCE-C01","ACADEMIC-PERMANA-BSF-FEED-COST-C01","ACADEMIC-PERMANA-BSF-PRICE-ASSUMPTION-C01"],locator:"Journal of Advanced Veterinary Research 14(6) (2024), 959-963; Tables 1, 3 and 5",url:"https://advetresearch.com/index.php/AVR/article/download/1872/1267"}
    ]),
    sragen:Object.freeze([
      {farm:"Chicken Park Farm",populationBirds:4000,feedIntakeKgPerBird:3.10,finalBodyWeightKgPerBird:2.04,fcr:1.55,depletionPct:2.40,fixedCostRpPerBird:2073,variableCostRpPerBird:33262,totalCostRpPerBird:35335,revenueRpPerBird:39107,publishedNetIncomeRpPerBird:3772,netIncomeDifferenceFromAbstractRpPerBird:null,partnershipInputs:["DOC","feed","vaccines_medicines","technical_staff","marketing"],farmerInputs:["housing","labor","operational_support"]},
      {farm:"UD Sri Mulyo Farm",populationBirds:3000,feedIntakeKgPerBird:3.39,finalBodyWeightKgPerBird:2.12,fcr:1.63,depletionPct:2.40,fixedCostRpPerBird:2260,variableCostRpPerBird:35453,totalCostRpPerBird:37714,revenueRpPerBird:40470,publishedNetIncomeRpPerBird:2756,componentSumRpPerBird:37713,componentTotalDifferenceRpPerBird:1,partnershipInputs:["DOC","feed","vaccines_medicines","technical_staff","marketing"],farmerInputs:["housing","labor","operational_support"]}
    ]),
    banjarmasin:Object.freeze({
      studyLocation:"Banjarmasin, South Kalimantan",studyPeriod:"2023-10",replicationsPerSystem:15,birdsPerCage:6000,harvestAgeDays:32,
      closedHouse:Object.freeze({feedIntakeKgPerBird:2.798,averageBodyWeightKg:1.79,fcr:1.555,depletionHeads:174,depletionPct:2.90,harvestedBirds:5826,densityBirdsPerM2:13,performanceIndex:350}),
      openHouse:Object.freeze({feedIntakeKgPerBird:2.832,averageBodyWeightKg:1.74,fcr:1.623,depletionHeads:237,depletionPct:3.95,harvestedBirds:5763,densityBirdsPerM2:9,performanceIndex:323}),
      statisticalFinding:"No significant difference (P>0.05) in depletion, harvested birds, feed intake, average body weight, FCR or harvest age; density and performance index differed significantly."
    }),
    malang:Object.freeze({
      studyLocation:"Malang Regency, East Java",publicationDate:"2026-02-10",
      closedHouse:Object.freeze({fcr:1.51,finalBodyWeightKg:2.10,depletionPct:3.1,performanceIndex:421.13}),
      openHouse:Object.freeze({fcr:1.62,finalBodyWeightKg:2.06,depletionPct:3.6,performanceIndex:350.24}),
      variableCostShareLowerBoundPct:97,feedCostShareRangePct:Object.freeze([73.5,74.3]),docCostShareRangePct:Object.freeze([18.6,19.9]),
      nominalCostByScaleRp:Object.freeze({small:Object.freeze({closedHouse:638900000,openHouse:206900000}),medium:Object.freeze({closedHouse:1596000000,openHouse:397400000}),large:Object.freeze({closedHouse:2243000000,openHouse:1014000000})}),
      denominatorStatus:"bird counts and reference period absent from abstract; nominal totals must not be normalized per bird or per cycle"
    }),
    westSumatra:Object.freeze({
      studyLocation:"West Sumatra, Indonesia",cyclesPerYear:5,cyclesPerYearStatus:"study_annualization_assumption_not_observed_universal_frequency",
      cases:Object.freeze([
        {caseId:"closed_small",housing:"closed_house",scale:"small",approxBirds:5000,capitalPerBirdPublishedRp:88230,totalCapitalRp:308804135,fixedCapitalSharePct:64.99,liveweightKgPerCycle:5653,liveweightPriceRpPerKg:20500,revenueRpPerCycle:115886500,variableCostRpPerCycle:108104135,depreciationRpPerCycle:2417778,totalCostRpPerCycle:110521913,publishedGrossProfitRpPerCycle:5354337,rcRatio:1.05,bepPriceRpPerKg:19553,feedSharePct:71.67,docSharePct:19.00,electricitySharePct:4.88,laborSharePct:2.26,depreciationSharePct:2.19,capexRp:{building:112000000,equipment:70400000,generator:13800000,licensing:4500000}},
        {caseId:"closed_medium",housing:"closed_house",scale:"medium",approxBirds:15000,capitalPerBirdPublishedRp:324807,totalCapitalRp:5846520245,fixedCapitalSharePct:89.75,liveweightKgPerCycle:36457,liveweightPriceRpPerKg:19800,revenueRpPerCycle:721848600,variableCostRpPerCycle:599520245,depreciationRpPerCycle:56158333,totalCostRpPerCycle:655678578,publishedGrossProfitRpPerCycle:66173982,rcRatio:1.10,bepPriceRpPerKg:17985,feedSharePct:68.30,docSharePct:16.47,electricitySharePct:4.83,laborSharePct:1.83,depreciationSharePct:8.56,capexRp:{building:3019000000,equipment:1860000000,generator:353000000,licensing:15000000}},
        {caseId:"open_small",housing:"open_house",scale:"small",approxBirds:5000,capitalPerBirdPublishedRp:65414,totalCapitalRp:228950018,fixedCapitalSharePct:57.16,liveweightKgPerCycle:4508,liveweightPriceRpPerKg:20000,revenueRpPerCycle:90160000,variableCostRpPerCycle:85709420,depreciationRpPerCycle:1120000,totalCostRpPerCycle:86829420,publishedGrossProfitRpPerCycle:3330580,rcRatio:1.04,bepPriceRpPerKg:19261,feedSharePct:69.37,docSharePct:24.19,electricitySharePct:2.26,laborSharePct:2.88,depreciationSharePct:1.29,capexRp:{building:49200000,equipment:13100000,generator:64000000,licensing:4500000}},
        {caseId:"open_medium",housing:"open_house",scale:"medium",approxBirds:15000,capitalPerBirdPublishedRp:150575,totalCapitalRp:2620042073,fixedCapitalSharePct:83.51,liveweightKgPerCycle:24534,liveweightPriceRpPerKg:20500,revenueRpPerCycle:502947000,variableCostRpPerCycle:433047624,depreciationRpPerCycle:38911111,totalCostRpPerCycle:471958735,publishedGrossProfitRpPerCycle:30988265,rcRatio:1.07,bepPriceRpPerKg:19237,feedSharePct:65.69,docSharePct:22.12,electricitySharePct:2.36,laborSharePct:1.59,depreciationSharePct:8.25,capexRp:{building:1112000000,equipment:704000000,generator:291500000,licensing:80000000}}
      ]),
      financingScenario:Object.freeze({equityPct:60,debtPct:40,status:"scenario_only_not_observed_loan_contract"}),
      sourceConflicts:Object.freeze(["closed_small published gross profit differs from revenue minus total cost by -Rp10,250","closed_medium published gross profit differs from revenue minus total cost by +Rp3,960","annual liveweight and BEP volume table formatting anomalies are not normalized"])
    }),
    bsfBusinessCases:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSF-POULTRY-FEED-BUSINESS-UPI-2026-EDUFORTECH-11-1",caseId:"UPI_JEMBER_POULTRY_FEED",productForm:"poultry_feed_pellet_with_BSF",location:"Sukamakmur, Jember",actualOutputKgPerDay:50,machineCapacityKgPerDay:250,utilizationPct:20,workingDaysPerYear:240,annualOutputDerivedKg:12000,hppRpPerKg:11655,sellingPriceRpPerKg:14000,investmentRp:27368000,workers:4,reportedWorkHoursPerDay:5.4167,batchesPerDay:2,grindingMinutesPerBatch:90,inputs:["BSF_maggot","azolla","rice_bran","soybean_meal"],maggotProductionKgPerYear:12000,maggotUseKgPerYear:6000,maggotMassBasis:"not_specified_fresh_or_dried",discountRatePct:5.75,projectLifeYears:10,formulationRatios:null,nutrientSpecification:null,financialModel:Object.freeze({
        productionDaysPerYear:240,annualProductionKg:12000,packageWeightKg:1,projectStart:"2025-01",preOperation:"2024-10",capitalSource:"100_percent_owner_capital",
        reportedAnnualRevenueNarrativeRp:166991522,reportedAnnualRevenueIncludesPphPct:0.5,
        reportedBepPackages:8135,reportedBepRevenueRp:113776972.71,reportedNpvRp:134895741,reportedIrrPct:43.79,
        reportedNetBc:1.16,reportedPaybackYears:1.356,reportedFirstYearSalesPackages:10200,
        reportedFirstYearSalesRevenueRp:142800000,reportedFirstYearNarrativeCostRp:143115074,
        reportedTotalPresentValueCashFlowRp:162263741,reportedInitialInvestmentRp:27368000,
        annualCashFlow:Object.freeze([
          {year:0,revenueRp:null,costRp:27368000,netBenefitRp:-27368000,discountFactor:1,presentValueRp:-27368000},
          {year:1,revenueRp:142800000,costRp:139858896,netBenefitRp:2941104,discountFactor:0.945626478,presentValueRp:2781186},
          {year:2,revenueRp:151200000,costRp:139958896,netBenefitRp:11241104,discountFactor:0.894209435,presentValueRp:10051901},
          {year:3,revenueRp:159600000,costRp:140158896,netBenefitRp:19441104,discountFactor:0.845588118,presentValueRp:16439166},
          {year:4,revenueRp:168000000,costRp:139958896,netBenefitRp:28041104,discountFactor:0.799610514,presentValueRp:22421961},
          {year:5,revenueRp:168000000,costRp:140270896,netBenefitRp:27729104,discountFactor:0.756132873,presentValueRp:20966887},
          {year:6,revenueRp:168000000,costRp:140258896,netBenefitRp:27741104,discountFactor:0.715019266,presentValueRp:19835424},
          {year:7,revenueRp:168000000,costRp:139858896,netBenefitRp:28141104,discountFactor:0.67614115,presentValueRp:19027358},
          {year:8,revenueRp:168000000,costRp:139958896,netBenefitRp:28041104,discountFactor:0.639376974,presentValueRp:17928836},
          {year:9,revenueRp:168000000,costRp:139858896,netBenefitRp:28141104,discountFactor:0.604611795,presentValueRp:17014443},
          {year:10,revenueRp:168000000,costRp:140370896,netBenefitRp:27629104,discountFactor:0.571736922,presentValueRp:15796579}
        ].map(Object.freeze)),
        sensitivity:Object.freeze({
          salesDecline:Object.freeze([
            {changePct:5,bepPackages:8555,bepRevenueRp:119648814.20,npvRp:52294058.69,irrPct:63,netBc:1.96,paybackYears:1.726},
            {changePct:10,bepPackages:9075.4,bepRevenueRp:126927147.86,npvRp:16882108.55,irrPct:26,netBc:1.86,paybackYears:3.647},
            {changePct:11,bepPackages:16126.5,bepRevenueRp:225543060.21,npvRp:-12351661.67,irrPct:-10,netBc:0.14,paybackYears:13.259}
          ].map(Object.freeze)),
          variableCostIncrease:Object.freeze([
            {changePct:15,bepPackages:9301,bepRevenueRp:130077840.93,npvRp:34228513.46,irrPct:36,netBc:1.108,paybackYears:2.025},
            {changePct:20,bepPackages:9767,bepRevenueRp:136601489.26,npvRp:20476018.22,irrPct:36,netBc:1.08,paybackYears:2.77},
            {changePct:28,bepPackages:10619,bepRevenueRp:148519109.46,npvRp:-1527974.18,irrPct:8,netBc:1.04,paybackYears:6.71}
          ].map(Object.freeze))
        }),
        sourceConflicts:Object.freeze([
          "Narrative annual revenue Rp166,991,522 including 0.5% PPh differs from 12,000 kg x Rp14,000 = Rp168,000,000 run-rate arithmetic.",
          "NPV table year-1 revenue Rp142,800,000 represents 10,200 one-kg packages, while the financial assumptions list 12,000 kg annual output.",
          "Narrative first-year cost Rp143,115,074 differs from NPV table year-1 cost Rp139,858,896.",
          "HPP Rp11,655 x 12,000 kg = Rp139,860,000, differing by Rp1,104 from NPV table year-1 cost.",
          "At 28% cost increase, NPV is negative although Net B/C 1.04 and IRR 8% remain above the stated 1.0 and 5.75% thresholds; retain the mixed indicators."
        ])
      })},
      {sourceRecordId:"ACADEMIC-BSF-PELLET-BUSINESS-ANNUR-2025-CANNARIUM-23-2",caseId:"ANNUR_GENERIC_LIVESTOCK_AQUACULTURE_PELLET",productForm:"generic_feed_pellet_not_broiler_specific",location:"An-Nur Ngrukem, Bantul, DI Yogyakarta",productionRunKg:50,packageWeightKg:0.25,packagesPerRun:200,totalCostRpPerRun:2541288,revenueRpPerRun:4000000,fixedCostRpPerRun:774288,fixedCostReportedRp:774287.9,fixedCostPeriod:"monthly_depreciation_and_fixed_cost_table; alignment_to_200_package_output_period_unresolved",fixedCostBreakdown:Object.freeze({electricityRp:112500,laborRp:600000,depreciationRp:61787.9,depreciationPeriod:"per_month",depreciationAssets:Object.freeze(["digital_scale","stove_oven","single_burner_stove","3kg_LPG_cylinder","hose_regulator","basins","trays","grinder","strimmer","flour_mill"])}),variableCostRpPerRun:1767000,variableCostBreakdown:Object.freeze({substrate:Object.freeze({quantityKg:10,costRp:1200000}),riceBran:Object.freeze({quantityKg:13,costRp:130000}),milkPowder:Object.freeze({quantityKg:7.5,costRp:300000}),packaging:Object.freeze({quantity:1,costRp:137000,unit:"package_lot_as_reported"})}),bePReportedAbstract:69.35,bepAbstractUnit:"packages",bepReportedBody:69.35,bepBodyUnit:"kg",bepRevenueReportedRp:1386991,rcRatioReported:1.57,process:Object.freeze(["BSF_breeding","larval_rearing","harvesting","drying","grinding","formulation","pelletizing","packaging"]),facility:Object.freeze(["breeder_house","larval_rearing_boxes","drying_room_oven_and_sun_drying","grinding_and_mixing_room","pelletizing_area","packaging_area_digital_scale"]),workersReported:2,productTarget:"livestock_and_aquaculture_feed_generic",costPeriod:"mixed_monthly_fixed_and_production_variable_period_alignment_unresolved"},
      {sourceRecordId:"ACADEMIC-BSF-MAGGOT-CULTIVATION-UINSUSKA-2026-KAUNIA-22-1",caseId:"UINSUSKA_HOUSEHOLD_MAGGOT",productForm:"maggot_fresh_or_dried_basis_unclear",location:"UIN Sultan Syarif Kasim Riau, Pekanbaru",cycleDays:40,outputKgPerBatch:10,totalCostRpPerBatch:64000,hppRpPerKg:6400,marketPriceRpPerKg:8000,marketPurchaseValueRpPerBatch:80000,avoidedPurchaseCostRpPerBatch:16000,laborCostRp:0,laborTreatment:"family_labor_assumed_zero_not_economic_zero",costBreakdown:Object.freeze({maggotEggsRp:25000,variableOverheadRp:35000,fixedOverheadRp:4000,directLaborRp:0,substrateCostingStatus:"collection_transport_sorting_and_moisture_control_not_fully_costed"}),facilityDesign:Object.freeze({tierCount:5,widthCm:70,depthCm:166,heightCm:200,temperatureRangeC:Object.freeze([27,30]),humidityRangePct:Object.freeze([60,70])}),equipment:Object.freeze(["organic_waste_shredder","media_moisture_control","maggot_drying_mechanism","dry_maggot_grinder","pelletizing_machine"]),process:Object.freeze(["egg_incubation","larval_rearing","prepupae_pupae","adult_breeding","harvest_and_processing"]),productBasis:"fresh_or_dried_mass_not_specified",costBoundary:"reported_simple_household_cost_excludes_or_does_not_price_full_labor_and_substrate_logistics",targetUse:"fish_feed"}
    ]),
    feedingTrials:Object.freeze([
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-UDAYANA-2024-JPT-12-4",
        study:"Udayana 2024",sourceUrl:"https://ojs.unud.ac.id/index.php/tropika/article/download/123707/58040",
        sourceLocator:"Jurnal Peternakan Tropika 12(4), pp.21-37; Table 2, Table 4; study April-May 2023",
        design:Object.freeze({location:"Tengkudak, Penebel, Tabanan, Bali",species:"broiler chicken",strain:"CP commercial DOC",birds:64,treatments:4,replicatesPerTreatment:4,birdsPerReplicate:4,durationWeeks:4,period:"April-May 2023",productForm:"dried BSF maggot meal",intervention:"supplemented into commercial ration at 0%, 3%, 6%, 9%; commercial feed share 100%, 97%, 94%, 91%",measurementPeriod:"per bird over the four-week trial"}),
        treatments:Object.freeze([
          {id:"P0",inclusionPct:0,feedIntakeGramPerBird:2770.20,bodyWeightGainGramPerBird:1593.25,finalBodyWeightGram:1622.25,fcr:1.740,performanceIndex:311,statisticalGroups:Object.freeze({finalBodyWeight:"b",bodyWeightGain:"b",feedIntake:"d",fcr:"a",performanceIndex:"b"})},
          {id:"P1",inclusionPct:3,feedIntakeGramPerBird:2792.20,bodyWeightGainGramPerBird:1642.50,finalBodyWeightGram:1689.50,fcr:1.700,performanceIndex:331,statisticalGroups:Object.freeze({finalBodyWeight:"b",bodyWeightGain:"b",feedIntake:"c",fcr:"a",performanceIndex:"b"})},
          {id:"P2",inclusionPct:6,feedIntakeGramPerBird:2804.26,bodyWeightGainGramPerBird:1830.25,finalBodyWeightGram:1877.50,fcr:1.532,performanceIndex:408,statisticalGroups:Object.freeze({finalBodyWeight:"a",bodyWeightGain:"a",feedIntake:"b",fcr:"b",performanceIndex:"a"})},
          {id:"P3",inclusionPct:9,feedIntakeGramPerBird:2822.60,bodyWeightGainGramPerBird:1868.00,finalBodyWeightGram:1915.50,fcr:1.512,performanceIndex:422,statisticalGroups:Object.freeze({finalBodyWeight:"a",bodyWeightGain:"a",feedIntake:"a",fcr:"bc",performanceIndex:"a"})}
        ]),
        significance:"Table 4 superscript groups are retained by outcome; abstract P<0.05 wording is broader than the table. P0/P1 share groups for final weight, gain, FCR and performance index; P2/P3 share groups for final weight, gain and performance index; P3 FCR group bc overlaps P2 b."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-UDAYANA-2025-BVU-17-4",
        study:"Udayana 2025",sourceUrl:"https://ejournal3.unud.ac.id/index.php/buletinvet/article/download/794/487",
        sourceLocator:"Buletin Veteriner Udayana 17(4), pp.1285-1293; Tables 1.2-1.3; trial to age 34 days",
        design:Object.freeze({location:"Denpasar, Bali",species:"broiler chicken",strain:"CP 707",birds:96,treatments:4,replicatesPerTreatment:6,birdsPerReplicate:4,harvestAgeDays:34,treatmentStartDay:14,treatmentEndDay:34,productForm:"dried BSF maggot flour",intervention:"added at 0%, 1%, 2%, 3% of commercial feed quantity; BR I crumble and BR II SP pellet",measurementPeriod:"per bird from treatment start day 14 to day 34"}),
        treatments:Object.freeze([
          {id:"P0",inclusionPct:0,feedIntakeGramPerBird:2523.88,bodyWeightGainGramPerBird:1339.50,fcr:1.884192},
          {id:"P1",inclusionPct:1,feedIntakeGramPerBird:2646.54,bodyWeightGainGramPerBird:1285.83,fcr:2.058231},
          {id:"P2",inclusionPct:2,feedIntakeGramPerBird:2747.92,bodyWeightGainGramPerBird:1282.50,fcr:2.142625},
          {id:"P3",inclusionPct:3,feedIntakeGramPerBird:2755.33,bodyWeightGainGramPerBird:1227.13,fcr:2.245357}
        ]),
        significance:"No statistically significant effect on body-weight gain or FCR (P>0.05); mean trends are not proof of harm or benefit."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-ANDALAS-2026-ALIVE-3-2",
        study:"Andalas 2026",sourceUrl:"https://alive.lppm.unand.ac.id/index.php/alive/article/download/70/66/731",
        sourceLocator:"Andalasian Livestock 3(2), pp.208-215; Table 1; weekly per-bird performance and IOFC",
        design:Object.freeze({location:"Teaching Farm Unit, Universitas Andalas, Padang, West Sumatra",species:"broiler chicken",strain:"Lohmann CP 707",birds:100,treatments:5,replicatesPerTreatment:4,birdsPerReplicate:5,cages:20,harvestAgeWeeks:7,treatmentStartDay:14,productForm:"BSF maggot meal",intervention:"fish-meal substitution: 0%, 25%, 50%, 75%, 100% of a 15% fish-meal ration share; corresponding BSF meal inclusion 0%, 3.75%, 7.5%, 11.25%, 15%",measurementPeriod:"feed intake and body-weight gain per bird per week; IOFC per bird"}),
        treatments:Object.freeze([
          {id:"RA",inclusionPct:0,fishMealSubstitutionPct:0,feedIntakeGramPerBirdWeek:650.40,weightGainGramPerBirdWeek:311.69,fcr:2.09,iofcRpPerBird:1021},
          {id:"RB",inclusionPct:3.75,fishMealSubstitutionPct:25,feedIntakeGramPerBirdWeek:680.00,weightGainGramPerBirdWeek:323.69,fcr:2.10,iofcRpPerBird:1041},
          {id:"RC",inclusionPct:7.5,fishMealSubstitutionPct:50,feedIntakeGramPerBirdWeek:675.81,weightGainGramPerBirdWeek:324.30,fcr:2.09,iofcRpPerBird:672},
          {id:"RD",inclusionPct:11.25,fishMealSubstitutionPct:75,feedIntakeGramPerBirdWeek:659.71,weightGainGramPerBirdWeek:328.95,fcr:2.02,iofcRpPerBird:1097},
          {id:"RE",inclusionPct:15,fishMealSubstitutionPct:100,feedIntakeGramPerBirdWeek:695.15,weightGainGramPerBirdWeek:334.06,fcr:2.11,iofcRpPerBird:1067}
        ]),
        significance:"No significant effect (P>0.05) for feed intake, body-weight gain or FCR. IOFC values are retained as reported; no separate significance test for IOFC is inferred."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-UB-2025-VETWORLD-18-7",
        study:"Universitas Brawijaya microwave-dried BSF 2025",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12415133/",
        sourceLocator:"Veterinary World 18(7), 1840-1849; Table 5; 35-day trial, June-July 2023",
        design:Object.freeze({location:"Sumber Sekar Poultry Research Station, Dau, Malang, East Java",species:"broiler chicken",strain:"MB-Lohmann",birds:160,treatments:5,replicatesPerTreatment:4,birdsPerReplicate:8,durationDays:35,productForm:"microwave-dried BSF larvae meal",processing:"800 W for 14 minutes after 24-hour gut evacuation",intervention:"added on top of basal ration at 0%, 0.25%, 0.50%, 0.75%, 1.00%; not a replacement share",measurementPeriod:"per bird per day for intake and gain; FCR by treatment"}),
        treatments:Object.freeze([
          {id:"T0",inclusionPct:0,feedIntakeGramPerBirdDay:11.32,bodyWeightGainGramPerBirdDay:7.06,finalBodyWeightGram:2025,fcr:1.60,mortalityPct:0.50},
          {id:"T1",inclusionPct:0.25,feedIntakeGramPerBirdDay:11.38,bodyWeightGainGramPerBirdDay:7.25,finalBodyWeightGram:2076,fcr:1.57,mortalityPct:0.25},
          {id:"T2",inclusionPct:0.50,feedIntakeGramPerBirdDay:11.44,bodyWeightGainGramPerBirdDay:7.37,finalBodyWeightGram:2112.75,fcr:1.55,mortalityPct:0},
          {id:"T3",inclusionPct:0.75,feedIntakeGramPerBirdDay:11.46,bodyWeightGainGramPerBirdDay:7.54,finalBodyWeightGram:2158.75,fcr:1.51,mortalityPct:0},
          {id:"T4",inclusionPct:1,feedIntakeGramPerBirdDay:11.49,bodyWeightGainGramPerBirdDay:7.61,finalBodyWeightGram:2180,fcr:1.50,mortalityPct:0}
        ]),
        significance:"BWG and final body weight differ among treatments (P=0.0004); FCR differs (P=0.001); feed intake does not (P=0.254). Table 5 mortality P=0.54 conflicts with its S label; numeric p-value retained and significance not claimed."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-TRIAL-LITHUANIA-2026-FRONTIERS-2015084",
        study:"Lithuania defatted BSF meal 2026",sourceUrl:"https://www.frontiersin.org/journals/animal-science/articles/10.3389/fanim.2026.2015084/full",
        sourceLocator:"Frontiers in Animal Science; Tables 1-2; published 17 Dec 2026; 42-day trial",
        design:Object.freeze({location:"Institute of Animal Sciences, Lithuania",species:"broiler chicken",strain:"male Ross 308",birds:360,treatments:3,replicatesPerTreatment:8,birdsPerReplicate:15,durationDays:42,productForm:"defatted BSF larvae meal powder",larvalHarvestAgeWeeks:Object.freeze([2,3]),intervention:"3% or 5% BSF meal partially replaces soybean meal in grower and finisher; starter remains common control diet",measurementPeriod:"daily intake and daily gain; FCR by phase and whole trial"}),
        treatments:Object.freeze([
          {id:"CG",inclusionPct:0,feedIntakeGramPerBirdDay:122.16,bodyWeightGainGramPerBirdDay:73.84,finalBodyWeightGram:3137.56,fcr:1.69,mortalityPct:3.24,statisticalGroups:Object.freeze({bodyWeightGain:"a",feedIntake:"a",fcr:"a"})},
          {id:"HI3",inclusionPct:3,feedIntakeGramPerBirdDay:116.35,bodyWeightGainGramPerBirdDay:68.80,finalBodyWeightGram:2917.12,fcr:1.78,mortalityPct:8.04,statisticalGroups:Object.freeze({bodyWeightGain:"b",feedIntake:"b",fcr:"b"})},
          {id:"HI5",inclusionPct:5,feedIntakeGramPerBirdDay:117.26,bodyWeightGainGramPerBirdDay:68.44,finalBodyWeightGram:2909.99,fcr:1.74,mortalityPct:5.63,statisticalGroups:Object.freeze({bodyWeightGain:"b",feedIntake:"b",fcr:"ab"})}
        ]),
        phasePerformance:Object.freeze([
          {periodDays:"1-7",fcr:Object.freeze({CG:1.28,HI3:1.26,HI5:1.30}),pValue:null},
          {periodDays:"8-14",fcr:Object.freeze({CG:1.69,HI3:1.58,HI5:1.60}),pValue:null},
          {periodDays:"15-21",fcr:Object.freeze({CG:1.57,HI3:1.56,HI5:1.51}),pValue:0.005},
          {periodDays:"22-28",fcr:Object.freeze({CG:1.64,HI3:1.60,HI5:1.61}),pValue:null},
          {periodDays:"29-35",fcr:Object.freeze({CG:1.68,HI3:1.93,HI5:1.96}),pValue:"<0.001"},
          {periodDays:"36-42",fcr:Object.freeze({CG:1.81,HI3:1.94,HI5:1.90}),pValue:null},
          {periodDays:"1-42",fcr:Object.freeze({CG:1.69,HI3:1.78,HI5:1.74}),pValue:0.002}
        ]),
        nutrientProfile:Object.freeze({basis:"dry_matter",source:"study-specific laboratory analysis of defatted larvae meal",crudeProteinPct:39.05,crudeFatPct:10.24,crudeAshPct:14.95,crudeFiberPct:13.77,nfePct:21.99,phosphorusPct:0.682,ndfPct:37.48,adfPct:16.19,adlPct:2.20}),
        significance:"Whole-trial FCR differs (P=0.002): CG 1.69 group a, HI3 1.78 group b, HI5 1.74 group ab. HI5 shares a letter with control; do not claim significant difference between HI5 and CG."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-PRODUCT-FORMS-DORPER-2024-PS-103-4",
        study:"Dörper et al. 2024 — live larvae vs meal/oil products",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10869907/",
        sourceLocator:"Poultry Science 103(4), Article 103481; Methods, FCR results and live-larvae nutrient analysis",
        design:Object.freeze({location:"Wageningen University & Research, Netherlands",species:"slow-growing broiler",strain:"male Hubbard JA757",birds:1728,treatments:9,replicatesPerTreatment:8,birdsPerReplicate:24,durationDays:49,productForm:"live larvae; meal+oil; meal-only; oil-only",feedingPhases:Object.freeze([{name:"starter",days:"0-14"},{name:"grower",days:"15-27"},{name:"finisher",days:"28-51"}]),intervention:"5% or 10% of expected daily dry-matter feed intake replaced by live larvae or matched meal/oil product programs; not an as-fed percentage",measurementPeriod:"weekly per pen; FCR uses dry-matter feed input less leftovers"}),
        controlTreatmentId:"CONTROL",
        comparisonBasis:"All product treatments are compared with conventional corn-wheat control; numeric FCR means are not transcribed because the source presents treatment direction as a figure.",
        treatments:Object.freeze([
          {id:"CONTROL",inclusionPct:0,productForm:"conventional corn-wheat pellet",fcr:null},
          {id:"L_LOW",inclusionPct:5,productForm:"live BSF larvae",fcr:null},
          {id:"MO_LOW",inclusionPct:5,productForm:"BSF larvae meal + oil 2:1",fcr:null},
          {id:"M_LOW",inclusionPct:5,productForm:"BSF larvae meal only",fcr:null},
          {id:"O_LOW",inclusionPct:5,productForm:"BSF larvae oil only",fcr:null},
          {id:"L_HIGH",inclusionPct:10,productForm:"live BSF larvae",fcr:null},
          {id:"MO_HIGH",inclusionPct:10,productForm:"BSF larvae meal + oil 2:1",fcr:null},
          {id:"M_HIGH",inclusionPct:10,productForm:"BSF larvae meal only",fcr:null},
          {id:"O_HIGH",inclusionPct:10,productForm:"BSF larvae oil only",fcr:null}
        ]),
        nutrientProfile:Object.freeze({sampleBasis:"pooled live-larvae sample",liveLarvaeMoisturePct:67.6,trueProteinPctDM:39.2,crudeFatPctDM:26.9,crudeProteinReported:false,derivedDryMatterFraction:0.324,derivedFreshKgPerKgDM:3.086419753}),
        significance:"Live larvae had the lowest FCR, meal+oil combination next, meal-only/oil-only intermediate, control highest; higher inclusion had lower FCR than lower inclusion. Numeric treatment means remain null. Mortality was not significantly affected (treatment P=0.749; diet type P=0.850; inclusion P=0.189; interaction P=0.474)."
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-LIVE-LARVAE-BRAH-2025-IJPS-24",
        study:"Brah et al. 2025 — live larvae dose trial",sourceUrl:"https://ijpsjournal.org/index.php/ijps/article/view/114264",
        sourceLocator:"International Journal of Poultry Science 24 (2025), 85-90; abstract and methods",
        design:Object.freeze({location:"Niger",species:"broiler chicken",strain:"unsexed COBB 500",birds:80,treatments:4,replicatesPerTreatment:5,birdsPerReplicate:4,experimentalBatches:20,startingAgeDays:21,durationDays:28,productForm:"live BSF larvae",intervention:"3, 6 or 9 g live larvae per bird per day before commercial feed; dose is g/bird/day, not ration percentage",measurementPeriod:"feed intake, body weight, ADG and FCR; carcass/organ traits"}),
        controlTreatmentId:"LBSFL0",
        comparisonBasis:"Live larvae grams per bird per day; not a percentage replacement and not directly comparable with meal-in-ration trials.",
        treatments:Object.freeze([
          {id:"LBSFL0",liveLarvaeGramPerBirdPerDay:0,feedIntakeGramPerBirdDay:null,bodyWeightGainGramPerBirdDay:null,fcr:null},
          {id:"LBSFL3",liveLarvaeGramPerBirdPerDay:3,feedIntakeGramPerBirdDay:null,bodyWeightGainGramPerBirdDay:null,fcr:null},
          {id:"LBSFL6",liveLarvaeGramPerBirdPerDay:6,feedIntakeGramPerBirdDay:null,bodyWeightGainGramPerBirdDay:null,fcr:null},
          {id:"LBSFL9",liveLarvaeGramPerBirdPerDay:9,feedIntakeGramPerBirdDay:null,bodyWeightGainGramPerBirdDay:null,fcr:null}
        ]),
        significance:"Feed intake and FCR were not significantly affected (P>0.05); live body weight and ADG increased significantly (P<0.05). Only empty gizzard weight among carcass/organ traits was significantly affected.",
        qualityFlags:Object.freeze(["Exact numeric means are not exposed in the accessible article page; preserve null values."])
      },
      {
        sourceRecordId:"ACADEMIC-BROILER-BSF-ECON-PERMANA-2024-JAVR-14-6",
        study:"Permana et al. 2024 — IPB broiler BSF performance and economics",sourceUrl:"https://advetresearch.com/index.php/AVR/article/download/1872/1267",
        sourceLocator:"Journal of Advanced Veterinary Research 14(6), 959-963; Tables 1, 3 and 5",
        design:Object.freeze({location:"IPB University, Bogor, Indonesia",species:"broiler chicken",strain:"Cobb",birds:200,treatments:4,replicatesPerTreatment:5,birdsPerReplicate:10,durationDays:35,productForm:"BSF larvae meal",larvaeHarvestAgeDays:15,processing:"cleaned and oven dried at 60 C for 12 hours; starter commercial feed days 1-21; treatment finisher days 22-35",intervention:"7.5% or 15% BSF meal in finisher formula; R1 is matched 0% BSF mixed-ration control, R0 is separate commercial-finisher benchmark",measurementPeriod:"per bird over 1-35 days; feed costs and IOFCC as reported"}),
        controlTreatmentId:"R1",
        comparisonBasis:"R1 is the 0% BSF mixed-ration control (40% commercial finisher, 50% corn, 10% rice bran); R0 is the separate 100% commercial finisher benchmark.",
        treatments:Object.freeze([
          {id:"R0",inclusionPct:0,comparisonRole:"commercial_finisher_benchmark",bodyWeightAt35DaysGramPerBird:2194.93,bodyWeightGainGramPerBirdTrial:2156.25,feedIntakeGramPerBirdTrial:3210.54,fcr:1.58,mortalityPct:1,finisherFeedCostIDRPerKg:6900,processingCostIDRPerKg:null,totalFeedCostIDRPerBird:22811,iofccIDRPerKgLiveWeight:4557},
          {id:"R1",inclusionPct:0,comparisonRole:"matched_zero_BSF_mixed_ration_control",bodyWeightAt35DaysGramPerBird:2015,bodyWeightGainGramPerBirdTrial:1976.42,feedIntakeGramPerBirdTrial:3015.48,fcr:1.66,mortalityPct:2,finisherFeedCostIDRPerKg:5804,processingCostIDRPerKg:800,totalFeedCostIDRPerBird:21043,iofccIDRPerKgLiveWeight:4324},
          {id:"R2",inclusionPct:7.5,comparisonRole:"BSF_treatment",bodyWeightAt35DaysGramPerBird:2070.5,bodyWeightGainGramPerBirdTrial:2031.4,feedIntakeGramPerBirdTrial:3095.7,fcr:1.63,mortalityPct:1,finisherFeedCostIDRPerKg:5721,processingCostIDRPerKg:800,totalFeedCostIDRPerBird:21424,iofccIDRPerKgLiveWeight:4479,sourceTextFeedCostReductionPctVsR1:1.25,tableCalculatedFinisherFeedCostReductionPctVsR1:1.43},
          {id:"R3",inclusionPct:15,comparisonRole:"BSF_treatment",bodyWeightAt35DaysGramPerBird:2050.18,bodyWeightGainGramPerBirdTrial:2011.32,feedIntakeGramPerBirdTrial:2980.76,fcr:1.58,mortalityPct:1,finisherFeedCostIDRPerKg:5638,processingCostIDRPerKg:800,totalFeedCostIDRPerBird:20505,iofccIDRPerKgLiveWeight:4804,sourceTextFeedCostReductionPctVsR1:2.51,tableCalculatedFinisherFeedCostReductionPctVsR1:2.86}
        ]),
        economicAssumptions:Object.freeze({bsfMealPriceAssumption:"equivalent to soybean meal price",bsfMealPriceIsObserved:false,feedCostUnit:"IDR/kg finisher diet",totalFeedCostUnit:"IDR/bird full feeding period",iofccUnit:"IDR/kg live weight"}),
        significance:"FCR means 1.58/1.66/1.63/1.58 for R0/R1/R2/R3, no significant FCR difference (P>0.05). BW, ADG and FI differ during finisher (P<0.05); IOFCC difference is not significant.",
        qualityFlags:Object.freeze(["R1 is matched 0% BSF mixed-ration control; R0 is commercial-finisher benchmark.","BSF meal price is assumed equal to soybean meal, not an observed BSF price.","Text reports finisher cost reductions 1.25%/2.51%, while Table 5 values imply 1.43%/2.86%.","R2 total feed cost per bird Rp21,424 exceeds R1 Rp21,043 despite lower finisher price/kg; IOFCC is not net profit."])
      }
    ]),
    nutrientStudies:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSF-AME-CHOBANOVA-2024-POULTRY-3-3",study:"Chobanova et al. 2024",sourceUrl:"https://www.mdpi.com/2674-1164/3/3/22",sourceLocator:"Poultry 3(3), 298-306; Table 2; broiler AME bioassay",doi:"10.3390/poultry3030022",products:Object.freeze([
        Object.freeze({id:"BSM",productForm:"defatted BSF meal",crudeProteinGPerKg:459,crudeFatGPerKg:171,dryMatterGPerKg:963,ndfGPerKg:210,adfGPerKg:95,grossEnergyMJPerKg:22.04,ameMJPerKgDM:18.20,amenMJPerKgDM:17.40}),
        Object.freeze({id:"BSL",productForm:"full-fat dried BSF larvae meal",crudeProteinGPerKg:399,crudeFatGPerKg:240,dryMatterGPerKg:940,ndfGPerKg:333,adfGPerKg:93,grossEnergyMJPerKg:22.78,ameMJPerKgDM:17.60,amenMJPerKgDM:16.50}),
        Object.freeze({id:"LF",productForm:"BSF larvae fat",crudeProteinGPerKg:0,crudeFatGPerKg:923,dryMatterGPerKg:997,grossEnergyMJPerKg:38.16,ameMJPerKgDM:36.50,amenMJPerKgDM:35.60})
      ]),limitations:Object.freeze(["Product-specific bioassay values; not a universal feed matrix.","Chitin was not measured; authors discuss fiber as only a rough proxy."])}
    ]),
    nutrientStudies:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSF-AME-CHOBANOVA-2024-POULTRY-3-3",study:"Chobanova et al. 2024",sourceUrl:"https://www.mdpi.com/2674-1164/3/3/22",sourceLocator:"Poultry 3(3), 298-306; Table 2; broiler AME bioassay",doi:"10.3390/poultry3030022",products:Object.freeze([
        Object.freeze({id:"BSM",productForm:"defatted BSF meal",crudeProteinGPerKg:459,crudeFatGPerKg:171,dryMatterGPerKg:963,ndfGPerKg:210,adfGPerKg:95,grossEnergyMJPerKg:22.04,ameMJPerKgDM:18.20,amenMJPerKgDM:17.40}),
        Object.freeze({id:"BSL",productForm:"full-fat dried BSF larvae meal",crudeProteinGPerKg:399,crudeFatGPerKg:240,dryMatterGPerKg:940,ndfGPerKg:333,adfGPerKg:93,grossEnergyMJPerKg:22.78,ameMJPerKgDM:17.60,amenMJPerKgDM:16.50}),
        Object.freeze({id:"LF",productForm:"BSF larvae fat",crudeProteinGPerKg:0,crudeFatGPerKg:923,dryMatterGPerKg:997,grossEnergyMJPerKg:38.16,ameMJPerKgDM:36.50,amenMJPerKgDM:35.60})
      ]),limitations:Object.freeze(["Product-specific bioassay values; not a universal feed matrix.","Chitin was not measured; authors discuss fiber as only a rough proxy."])},
      {sourceRecordId:"ACADEMIC-BSF-PREPUPAE-AME-SID-MAHMOUD-2025-BPS-66-5",study:"Mahmoud & Ravindran 2025 — pre-pupae meal",sourceUrl:"https://pubmed.ncbi.nlm.nih.gov/40052791/",sourceLocator:"British Poultry Science 66(5), 695-702; abstract and broiler bioassay",doi:"10.1080/00071668.2025.2467938",productForm:"black soldier fly pre-pupae meal",ameMJPerKgDM:18.2,amenMJPerKgDM:16.7,standardizedIlealDigestibilityPct:Object.freeze({lysine:83,methionine:89,threonine:82,valine:82,tryptophan:85,arginine:87,meanAllAminoAcids:82}),limitations:Object.freeze(["Pre-pupae is a distinct life-stage/product class; do not merge with larval meal.","Coefficients are specific to tested product and assay ages."])},
      {sourceRecordId:"ACADEMIC-BSFL-FULLFAT-AME-SID-ALAFIF-2025-PS-104-10",study:"Alafif et al. 2025 — full-fat BSFL across three waste streams",sourceUrl:"https://pubmed.ncbi.nlm.nih.gov/40633322/",sourceLocator:"Poultry Science 104(10), 105506; PubMed abstract and two-phase broiler bioassay",doi:"10.1016/j.psj.2025.105506",products:Object.freeze([
        Object.freeze({id:"BSFL-A",productForm:"full-fat BSF larvae from waste stream A",ameMJPerKgDM:23.14,amenMJPerKgDM:22.95}),
        Object.freeze({id:"BSFL-H",productForm:"full-fat BSF larvae from waste stream H",ameMJPerKgDM:24.54,amenMJPerKgDM:24.34}),
        Object.freeze({id:"BSFL-L",productForm:"full-fat BSF larvae from waste stream L",ameMJPerKgDM:22.53,amenMJPerKgDM:22.35})
      ]),fullTextReportedValues:Object.freeze({sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12275109/",sourceLocator:"Full text, Apparent metabolizable energy section",ameMJPerKgDM:Object.freeze({BSFL_A:22.17,BSFL_H:23.45,BSFL_L:21.75}),amenMJPerKgDM:Object.freeze({BSFL_A:21.88,BSFL_H:23.45,BSFL_L:21.22}),reconciliationStatus:"conflict_with_abstract_values_preserve_both_no_selection"}),valueConflict:Object.freeze({status:"abstract_vs_full_text_conflict",abstractValuesRetained:true,fullTextValuesRetained:true,calibrationEligible:false,streamDeltasFullTextMinusAbstract:Object.freeze({BSFL_A:Object.freeze({ame:-0.97,amen:-1.07}),BSFL_H:Object.freeze({ame:-1.09,amen:-0.89}),BSFL_L:Object.freeze({ame:-0.78,amen:-1.13})}),handling:"preserve both; do not average, choose or calibrate until author/publisher clarification"}),overallSIDAminoAcidsPctRange:[86.77,89.17],sidPctRange:Object.freeze({lysine:[89.14,90.15],methionine:[88.66,90.02],threonine:[81.48,84.76],valine:[87.38,90.01]}),limitations:Object.freeze(["Keep AME/AMEn separate by waste stream; do not average product energy.","PubMed abstract and accessible PMC full text report conflicting AME/AMEn values; preserve both sets and block calibration.","No significant AA digestibility difference was observed among the three tested streams."])},
      {sourceRecordId:"ACADEMIC-BSFL-SID-KAEWTAPEE-2026-ANIMALS-16-3",study:"Kaewtapee et al. 2026 — microwave-dried BSFL SID",sourceUrl:"https://www.mdpi.com/2076-2615/16/3/461",sourceLocator:"Animals 16(3), 461; Table 1 and Results; day-35 ileal collection",doi:"10.3390/ani16030461",productForm:"microwave-dried BSF larvae",crudeProteinGPerKgDM:391,etherExtractGPerKgDM:95,ashGPerKgDM:112,ndfGPerKgDM:165,adfGPerKgDM:90,standardizedIlealDigestibilityPct:Object.freeze({crudeProtein:89,essentialAminoAcidsRange:[90,96],histidine:90,threonine:96,tryptophan:null}),design:Object.freeze({birds:90,cagesPerTreatment:6,birdsPerCage:3,ilealCollectionDay:35,microwavePowerW:500,microwaveDurationMinutes:[10,12]}),limitations:Object.freeze(["Single Kasetsart batch and microwave process; retain product and age context.","Tryptophan was not determined; preserve null.","Authors note bird age and endogenous-loss correction can affect SID."])},
      {sourceRecordId:"ACADEMIC-BSFL-SUBSTRATE-AA-KAEWTAPEE-2025-IJAS-24-1",study:"Kaewtapee et al. 2025 — substrate-specific BSFL amino-acid digestibility in laying hens",sourceUrl:"https://www.tandfonline.com/doi/full/10.1080/1828051X.2025.2505205",sourceLocator:"Italian Journal of Animal Science 24(1), 1189-1198; abstract and discussion",doi:"10.1080/1828051X.2025.2505205",experimentalSpecies:"cecectomised laying hens",products:Object.freeze([
        Object.freeze({id:"BSFL-CHICKEN-FEED",substrate:"chicken feed",crudeFatGPerKgDM:357,estimatedChitinGPerKgDM:48,harvestDay:17}),
        Object.freeze({id:"BSFL-TOFU-RESIDUE",substrate:"tofu residue",estimatedChitinGPerKgDM:46,harvestDay:17}),
        Object.freeze({id:"BSFL-CASSAVA-PULP",substrate:"cassava pulp",crudeProteinGPerKgDM:428,estimatedChitinGPerKgDM:42,harvestDay:20}),
        Object.freeze({id:"BSFL-PINEAPPLE-PEEL",substrate:"pineapple peel",crudeProteinGPerKgDM:536,crudeFatGPerKgDM:76,estimatedChitinGPerKgDM:59,harvestDay:23})
      ]),reportedAverageDigestibilityDifferencePercentagePoints:8.2,limitations:Object.freeze(["Cross-species evidence from caecectomised laying hens, not broilers.","Chitin is estimated and product/substrate-specific; it is not a direct broiler chitin coefficient.","Exact amino-acid coefficients not fully available in the abstract."])},
      {sourceRecordId:"ACADEMIC-BSFL-CHITIN-IN-VITRO-BONOMINI-2024-FRI-196",study:"Bonomini et al. 2024 — chitin/lipid fractionation and in-vitro BSF protein digestion",sourceUrl:"https://pubmed.ncbi.nlm.nih.gov/39614512/",sourceLocator:"Food Research International 196 (2024), 115102; INFOGEST in-vitro assay",doi:"10.1016/j.foodres.2024.115102",experimentalSpecies:"in vitro simulated gastrointestinal digestion; not an in-vivo broiler assay",products:Object.freeze([
        Object.freeze({id:"PROTEIN-ISOLATE",productForm:"BSF protein isolate",proteinSolubilizationPct:84.0,degreeOfHydrolysisPct:61.1,peptidesDetected:64,proteinsDetected:16}),
        Object.freeze({id:"CHITIN-RICH-FRACTION",productForm:"chitin-rich fraction",proteinSolubilizationPct:38.4,degreeOfHydrolysisPct:41.2,peptidesDetected:37,proteinsDetected:6})
      ]),limitations:Object.freeze(["INFOGEST in-vitro values are not broiler SID or in-vivo digestibility coefficients.","Fractionated isolate and chitin-rich pellet are distinct products, not whole larvae or meal."])},
      {sourceRecordId:"ACADEMIC-BSFL-CHITIN-LIFE-STAGE-FUTUREFOODS-2024",study:"Future Foods 2024 — direct BSF chitin assay by population and life stage",sourceUrl:"https://www.sciencedirect.com/science/article/pii/S2666833524000261",sourceLocator:"Future Foods 9 (2024), Article 100320; Methods 2.3.2 and Table 1",doi:"10.1016/j.fufo.2024.100320",design:Object.freeze({populations:["Greek wild-derived","Portuguese commercial"],lifeStages:["late-instar larvae","pupae"],rearingDiet:"wheat bran and cornmeal 1:1; 60% water",sampleMassG:500,analyticalReplicates:3,chitinMethod:"hexane defatting; acid/alkali extraction; gravimetric alkali-chitin recovery"}),chitinPctDryBasis:Object.freeze({table1:Object.freeze({greekLarvae:{mean:8.40,sd:0.20},portugueseLarvae:{mean:9.74,sd:0.66},portuguesePupae:{mean:13.05,sd:0.68}}),resultsNarrative:Object.freeze({greekLarvae:8.89,portugueseLarvae:10.17,portuguesePupae:13.80})}),limitations:Object.freeze(["Table 1 and Results narrative report conflicting chitin values; preserve both pending reconciliation.","Both populations used the same artificial wheat-bran/cornmeal diet; not an organic-waste substrate comparison.","Composition assay only; no broiler SID, growth, FCR or feed inclusion outcome."])}
    ]),
    substrateStudies:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSF-SUBSTRATE-MAPPING-FITRIANA-2025-PRESIPITASI-22-3",study:"Fitriana et al. 2025 — Surabaya/Sidoarjo organic-waste substrate mapping",sourceUrl:"https://ejournal.undip.ac.id/index.php/presipitasi/article/view/73060",sourceLocator:"Jurnal Presipitasi 22(3), 865-880; abstract and four-day field sampling",doi:"10.14710/presipitasi.v22i3.865-880",location:"Surabaya City and Sidoarjo Regency, East Java, Indonesia",reportedSubstratePotentialTonnesPerDay:16.16,cycleDays:14,reportedSubstrateTonnesPerCycle:226.216,reportedMassBalance:Object.freeze({wetLarvaeTonnes:44.61,dryLarvaeTonnes:16.03,wetFrassTonnes:53.85,dryFrassTonnes:20.72}),derivedStudySpecificYieldPct:Object.freeze({wetLarvae:19.72,dryLarvae:7.09,wetFrass:23.81,dryFrass:9.16}),rejectedBreadKgPerDayRange:[2.6,2.7],wasteCompositionPct:Object.freeze({darkGreenVegetables:26.5,otherVegetables:64.1,yearRoundFruits:53.9}),economicConflict:Object.freeze({frassPriceNarrativeRpPerKg:3000,frassPriceTablePrintedRpPerKg:32000,frassRevenueImpliedRpPerKg:3000}),reportedProfitIDRRange:[58088900,969606535],limitations:Object.freeze(["Full text Tables 6 and 8 resolve 226.216 tonnes substrate per 14-day cycle and wet/dry larvae/frass mass balance; derived ratios remain specific to this case.","Table 9 frass price conflict: prose and reported revenue imply Rp3,000/kg while printed price cell says Rp32,000/kg; block price calibration.","Table 10 full-scale investment/O&M are extrapolated scenario values, not verified supplier quotations or audited costs.","Four-day waste composition sample is not a year-round municipal composition estimate."])},
      {sourceRecordId:"ACADEMIC-BSFL-SUBSTRATE-FRASS-CHITIN-ASIRY-2026-BER-116-3",study:"Asiry et al. 2026 — vegetable/fruit waste substrate, chitin, frass and feed economics",sourceUrl:"https://www.cambridge.org/core/journals/bulletin-of-entomological-research/article/abs/substrate-and-stage-effects-on-growth-composition-frass-traits-and-economic-efficiency-in-black-soldier-fly-hermetia-illucens/E40BBC44DBBFC00A73DEE871E30EB22A",sourceLocator:"Bulletin of Entomological Research 116(3), 355-370; Tables 1, 4, 5, 8 and 9; DOI 10.1017/S0007485326100777",doi:"10.1017/S0007485326100777",location:"Jeddah, Saudi Arabia",design:Object.freeze({vfwPct:[0,25,50,75,100],substrateMassKgPerReplicate:1.5,replicatesPerTreatment:6,larvaePerReplicate:200,ageAtTreatmentStartDays:7,harvestAgeDays:23,substrateMoisturePct:65,temperatureC:27,relativeHumidityPct:70,lightDarkHours:[16,8]}),performance:Object.freeze({feedConversionGFeedPerGGain:[4.31,6.06,6.99,9.59,9.82],substrateReductionPct:[67.2,78.7,82.9,89.4,89.4],survivalPct:[99,97,98,99,98]}),chitinPctDryBasis:Object.freeze({bySubstrate:[5.51,5.73,4.88,5.21,5.02],larvaeBySubstrate:[3.46,3.54,3.57,3.59,3.54],prepupaeBySubstrate:[7.55,7.92,6.19,6.84,7.00],stageMainEffect:Object.freeze({larvae:3.54,prepupae:7.10}),substrateStageInteractionPValue:"<0.0001"}),frassNPKGPerKgDM:Object.freeze({nitrogen:[14.20,14.03,14.98,15.65,16.26],phosphorus:[26.59,27.26,27.26,27.38,27.27],potassium:[33.21,37.72,37.74,37.38,39.02]}),economicEfficiencyPct:Object.freeze([357.4,276.7,286.1,256.8,360.6]),limitations:Object.freeze(["Saudi laboratory trial, not Indonesian commercial data; do not convert SR values to IDR/game prices.","Economic efficiency includes feeding cost only; breeding and other costs were held constant, so it is not complete farm profit or HPP.","Substrate reduction and FCR are distinct: higher VFW increased substrate reduction but worsened feed conversion.","Frass NPK is total nutrient concentration, not plant-available nutrient or proven field fertiliser efficacy.","Chitin results are substrate- and stage-specific and must not be pooled with other assays."])},
    ]),
    processingStudies:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSFL-DRYING-ENERGY-MUNGCHU-2026-INSECTS-17-10",study:"Mungchu et al. 2026 — rotating-tray hot-air drying energy",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13705072/",sourceLocator:"Insects 17(10), 984; 12 kg batch, 3x3 factorial, three replicates per condition",doi:"10.3390/insects17100984",design:Object.freeze({batchMassKg:12,trays:6,kgPerTray:2,heaterRatedPowerKW:3,blowerRatedPowerKW:0.25,airVelocityMPerSecond:3,initialMoistureWetBasisPct:64.83,initialMoistureSDPct:2,finalMoistureTargetWetBasisPct:10,pretreatment:"boiling-water blanch at approximately 100 C for 10-15 seconds"}),conditions:Object.freeze([
        Object.freeze({temperatureC:50,rotationRpm:0,dryingHours:31,totalEnergyKWh:17.05}),
        Object.freeze({temperatureC:50,rotationRpm:5,dryingHours:27.5,totalEnergyKWh:15.675}),
        Object.freeze({temperatureC:50,rotationRpm:10,dryingHours:26.5,totalEnergyKWh:15.503}),
        Object.freeze({temperatureC:60,rotationRpm:0,dryingHours:16,totalEnergyKWh:14.4}),
        Object.freeze({temperatureC:60,rotationRpm:5,dryingHours:11,totalEnergyKWh:10.12}),
        Object.freeze({temperatureC:60,rotationRpm:10,dryingHours:10,totalEnergyKWh:9.35,efficiencyPct:49.07,specificEnergyMJPerKgWaterRemoved:4.61}),
        Object.freeze({temperatureC:70,rotationRpm:0,dryingHours:8,totalEnergyKWh:11.2}),
        Object.freeze({temperatureC:70,rotationRpm:5,dryingHours:7,totalEnergyKWh:9.94}),
        Object.freeze({temperatureC:70,rotationRpm:10,dryingHours:6.5,totalEnergyKWh:9.328,efficiencyPct:49.11,specificEnergyMJPerKgWaterRemoved:4.60})
      ]),limitations:Object.freeze(["Energy is specific to tested 12 kg batch dryer, tray loading, 3 m/s airflow and blanching pretreatment.","Microbial lethality, water activity, nutrient retention, digestibility and lipid oxidation were not measured.","Do not promote as universal kWh/kg or commercial food/feed safety standard."])},
      {sourceRecordId:"ACADEMIC-IPB-BSFL-ROTARY-DRYER-ALGHIFARI-2026",study:"Al Ghifari 2026 — IPB indirect-heated batch rotary dryer",sourceUrl:"https://repository.ipb.ac.id/handle/123456789/179665",sourceLocator:"IPB University undergraduate thesis repository abstract; full text redirects to authentication",design:Object.freeze({rotationalSpeedRpm:[10,15,20],dryingTimeMinutes:[30,45,60],replicatesPerCondition:3,motorRatedPowerW:200,theoreticalCapacityKgPerBatch:22.81}),bestReportedCondition:Object.freeze({rotationalSpeedRpm:10,dryingTimeMinutes:60,actualCapacityKgPerBatch:4,finalMoisturePct:9.08,standardReference:"SNI 01-2715-1996",reportedHppIDRPerKg:26316,breakEvenProductionKgPerYear:263}),limitations:Object.freeze(["Actual 4 kg/batch capacity is below theoretical 22.81 kg/batch because of motor torque limitation and material friction.","Heater energy, inlet moisture, batch energy and HPP component breakdown are unavailable; kWh/batch remains null.","SNI moisture endpoint is not a microbial-safety or feed-quality validation."])}
,
      {sourceRecordId:"GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023",study:"Grau et al. 2023 — Surabaya BSFL processing time-motion and activity-based costing",sourceUrl:"https://www.research-collection.ethz.ch/handle/20.500.11850/602280",sourceLocator:"Journal of Insects as Food and Feed 9(3), pp.303-316; Table 2 time-motion; Sections Capital costs and Operating costs",doi:"10.3920/JIFF2022.0012",location:"Puspa Agro, Surabaya, East Java, Indonesia",timeMotionRows:Object.freeze([
        Object.freeze({process:"sorting_and_shredding_organic_waste",hoursPerKg:0.003,denominator:"kg_preprocessed_waste"}),
        Object.freeze({process:"waste_treatment_with_5_day_old_larvae",hoursPerKg:0.010,denominator:"kg_17_day_old_larvae_plus_residue"}),
        Object.freeze({process:"harvesting_17_day_old_larvae",hoursPerKg:0.115,denominator:"kg_17_day_old_larvae_harvested"}),
        Object.freeze({process:"residue_to_compost",hoursPerKg:0.025,denominator:"kg_residue"}),
        Object.freeze({process:"sanitising_larvae",hoursPerKg:0.025,denominator:"kg_sanitised_larvae"}),
        Object.freeze({process:"microwave_drying_sanitised_larvae",hoursPerKg:0.049,denominator:"kg_dried_larvae"}),
        Object.freeze({process:"screw_press_dried_larvae",hoursPerKg:0.037,denominator:"kg_defatted_flakes"}),
        Object.freeze({process:"grinding_pressed_larvae_for_meal",hoursPerKg:0.030,denominator:"kg_larvae_meal"})
      ]),costMethod:Object.freeze({equipmentMaintenancePctOfEquipmentCapex:5,depreciationMethod:"straight_line",depreciationSalvageValueAssumed:false,equipmentMaximumUsefulLifeYears:5,installationAndIntegrationPctOfEquipmentCost:2.5,landAndBuildingCostTreatment:"rented_excluded_from_capital_cost",utilityCostMethod:"measured_utility_use_per_hour × equipment_runtime_per_day × local_unit_tariff",marketPriceReferenceYear:2020}),limitations:Object.freeze([
        "Time-motion values are process-step outputs from the Puspa Agro Surabaya setup; do not pool denominators.",
        "The study gives labor time, not electricity or water quantities per kg for these operations.",
        "Boiling-water sanitising is described, but water volume per kg larvae is not disclosed.",
        "Microwave drying and screw pressing are specific to this plant; do not substitute for rotary dryer or generic processing coefficients.",
        "Maintenance at 5% of equipment CAPEX and straight-line depreciation are model assumptions, not statutory accounting or universal industry standards.",
        "2020 market prices and costs are historical Surabaya scenario inputs, not current Indonesian benchmarks."
      ])},
      {sourceRecordId:"DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025",study:"Duca et al. 2025 — medium-scale BSFL bioconversion LCA inventory",sourceUrl:"https://doi.org/10.3390/su17219651",sourceLocator:"Sustainability 17 (2025), 9651; Table 2 inventory per 1 tonne fresh larvae; Sections 2.3-2.4",doi:"10.3390/su17219651",location:"Università Politecnica delle Marche pilot system, Italy",functionalUnit:"per_1_tonne_fresh_BSFL_larvae_produced",facility:Object.freeze({dimensionsM:[13.5,2.5,2.7],residueCapacityTonnesPerCycle:1.58,cyclesPerYear:36,annualResidueTonnesApprox:57,annualFreshLarvaeTonnesApprox:7.13}),inventory:Object.freeze({cleaningWaterKgPerTonneFreshLarvae:[2.19,2.64],organicResidueMillEnergyKWhPerTonneFreshLarvae:[142,178],millReportedEnergyKWh:2.2,millRatedCapacityKgPerHour:100,millEnergyLabelTimeBasis:"not_explicitly_stated_in_source_table",millAndSieveEquipmentLifetimesYears:Object.freeze({mill:10,multidimensionalSieve:15}),heatPumpFansKWhPerTonneFreshLarvae:[519,627],heatPumpKWhPerTonneFreshLarvae:[5010,4840],sieveKWhPerTonneFreshLarvae:[24,29]}),processScope:Object.freeze({milling:"organic residue pre-processing before larval feeding; not post-harvest larvae meal grinding",water:"cleaning water only; not blanching or substrate hydration",pelletizingElectricityKWhPerKg:null}),limitations:Object.freeze([
        "LCA inventory denominator is one tonne fresh larvae; it is not a factory electricity invoice or substrate throughput denominator.",
        "Reported mill energy 142–178 kWh/t fresh larvae conflicts with a conditional 2.2 kWh-per-operating-hour / 100 kg/h interpretation; the source does not state the 2.2 kWh time basis, so retain both and block capacity-derived reconciliation.",
        "The LCA inventory denominator is fresh-larvae output, while mill capacity is organic-residue input per hour; do not compare their per-kg intensities without residue-to-larvae mass flow.",
        "Cleaning water is kg/t fresh larvae and is not total process, blanching or substrate water.",
        "Milling is organic residue preparation before rearing, not dried-larvae meal grinding.",
        "Italian pilot inventory is not a direct Indonesian utility or market-cost benchmark.",
        "Pelletizing electricity, blanching-water volume and local equipment electricity use are not reported."
      ])},
      {sourceRecordId:"ACADEMIC-BSFL-PROTIX-LCA-FRANCIS-2025-JCLP-521-146240",study:"Francis, Schmitt & Smetana 2025 — industrial Protix BSFL LCA",sourceUrl:"https://doi.org/10.1016/j.jclepro.2025.146240",sourceLocator:"Journal of Cleaner Production 521 (2025), 146240; Table 4; legacy 2019 and updated 2023 columns",doi:"10.1016/j.jclepro.2025.146240",location:"Protix industrial BSFL production, Netherlands",functionalUnit:"primary FU 1 kg dry insect matter; selected legacy Table 4 processing flows per kg fresh larvae",inventory:Object.freeze({legacy2019PerKgFreshLarvae:Object.freeze({insectSeparationElectricityKWh:0.007,byproductSeparationElectricityKWh:0.005,grindingElectricityKWh:0.009,palletizingElectricityKWh:0.024,extractionElectricityKWh:0.139,processingUtilitiesElectricityKWh:0.08,nurseryBreedingUtilitiesClimateCleaningWaterLitres:16.14,processingSeparationCleaningWaterLitres:10.76}),updated2023PerKgDriedLarvae:Object.freeze({processingElectricityKWh:0.26,separationElectricityKWh:0.23,cleaningWaterM3:0.0026})}),processScope:Object.freeze({palletizing:"pallet handling/logistics; not feed pelleting or extrusion",grinding:"legacy industrial insect-product grinding; exact product state not itemized",water:"stage-specific cleaning water, not blanching or substrate hydration"}),limitations:Object.freeze(["Legacy 2019 flows and updated 2023 flows use different product denominators and must not be pooled.","Palletizing is pallet handling, not feed pelletizing.","Legacy stage-specific grinding is per kg fresh larvae; no conversion to dry meal without measured mass yield.","Updated 2023 processing/separation electricity is aggregated and does not isolate grinding or pelletizing.","Industrial Netherlands LCA is not an Indonesian utility or equipment benchmark; raw Protix operational data are confidential."])},
      {sourceRecordId:"ACADEMIC-BSFL-EXTRUSION-WETHTHASINGHE-NMBU-2021",study:"Weththasinghe 2021 — BSFL meal/fraction experimental feed extrusion",sourceUrl:"https://www.sureaqua.no/Sureaqua/library/112024_NMBU_Weththasinghe_finished.pdf",sourceLocator:"NMBU PhD Thesis 2021:79; Paper III, Table 3; extruder operating parameters",institution:"Norwegian University of Life Sciences",publicationType:"PhD thesis",location:"Norway",functionalUnit:"per kg experimental extruded Atlantic salmon diet",operatingConditions:Object.freeze([{formulation:"CD",throughputKgPerHour:35,drivePowerKW:6.5,specificMechanicalEnergyWhPerKg:449,waterAdditionKgPerHour:14},{formulation:"IM",throughputKgPerHour:40,drivePowerKW:7.6,specificMechanicalEnergyWhPerKg:510,waterAdditionKgPerHour:15.5},{formulation:"DFIM",throughputKgPerHour:30,drivePowerKW:8.8,specificMechanicalEnergyWhPerKg:616,waterAdditionKgPerHour:14},{formulation:"DCIM",throughputKgPerHour:40,drivePowerKW:7.3,specificMechanicalEnergyWhPerKg:440,waterAdditionKgPerHour:16.5},{formulation:"IO",throughputKgPerHour:30,drivePowerKW:10.7,specificMechanicalEnergyWhPerKg:771,waterAdditionKgPerHour:14},{formulation:"EX",throughputKgPerHour:30,drivePowerKW:9, specificMechanicalEnergyWhPerKg:630,waterAdditionKgPerHour:14}]),limitations:Object.freeze(["Atlantic salmon experimental diets, not poultry feed or generic commercial feed.","Specific mechanical energy is not automatically metered electricity consumption.","Drive power and SME do not reconcile on a simple drive-power/throughput basis; preserve both and block electricity-cost conversion.","Water addition is extruder process water, not blanching, washing or total facility water.","Norwegian experimental throughput is not an Indonesian commercial capacity guarantee."])},
      {sourceRecordId:"RAMDANI-ETAL-JURIT-MAGGOT-FEED-PELLETIZER-2026",study:"Ramdani et al. 2026 — Indonesian maggot-feed pelletizer prototype",sourceUrl:"https://doi.org/10.59976/jurit.v4i3.473",sourceLocator:"Jurnal Riset Ilmu Teknik 4(3), pp.624-633; prototype performance and cost tables",doi:"10.59976/jurit.v4i3.473",location:"Politeknik Manufaktur Bandung, Indonesia",formulation:Object.freeze({freshMaggotPct:35,riceBranPct:55,tapiocaFlourPct:10,product:"wet catfish feed pellets"}),measuredPerformance:Object.freeze({averageWetPelletOutputGramsPerMinute:99.2,extrapolatedOutputKgPerHour:5.952,reportedSpecificEnergyKWhPerKgWetPellets:0.0664}),preliminaryCostRpPerKgWetPellets:6721,limitations:Object.freeze(["Output is extrapolated from grams/minute, not verified continuous industrial throughput.","Specific energy is a calculation, not metered electricity.","Preliminary cost excludes labor, maintenance and depreciation; wet catfish pellet formulation is not poultry feed."])},
      {sourceRecordId:"BSFL-WET-MODE-FRACTIONATION-ENERGY-2021-PROCESSES-9-11-1888",study:"Wet-mode BSFL fractionation steam-blanching and downstream energy inventory",sourceUrl:"https://www.mdpi.com/2227-9717/9/11/1888",sourceLocator:"Processes 9(11), 1888; Table 2, 500 g fresh-larvae laboratory batch",doi:"10.3390/pr9111888",functionalUnit:"500 g fresh larvae laboratory batch",energyInventory:Object.freeze({boilingOneKgWaterKWh:0.169,steamBlanching500gFreshLarvaeKWh:0.07,juicePress500gBlanchedLarvaeKWh:0.008,homogenizationKWh:0.005,centrifugationKWh:0.069,totalControlTreatmentKWh:0.321}),limitations:Object.freeze(["0.14 kWh/kg is a laboratory batch normalization, not commercial SEC.","Boiling 1 kg water is a separate boundary; do not add without system-boundary reconciliation.","Water volume and industrial energy remain unreported."])},
      {sourceRecordId:"BSFL-BLANCHING-WATER-RATIO-ENTOMO-AGROINDUSTRIAL-2023",study:"Entomo AgroIndustrial BSFL blanching protocol — gross immersion water ratio",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10681923/",sourceLocator:"Journal of Insects as Food and Feed; experimental processing protocol",design:Object.freeze({larvaeMassKgPerReplicate:8,blanchingTemperatureC:90,blanchingTimeSeconds:40,larvaeToWaterRatioMassToVolume:"1:10",postBlanchingCooling:"immersed in cold water then drained"}),derivedWaterInputLitresPerKgLarvae:10,limitations:Object.freeze(["10 L/kg is gross immersion input, not net consumption or discharge.","Cooling water, reuse, recirculation and wastewater volume are not reported."])},
      {sourceRecordId:"BUTWONG-ETAL-CASE-STUDIES-THERMAL-ENGINEERING-2025-105582",study:"Butwong et al. 2025 — infrared drying of BSFL for cricket feed",sourceUrl:"https://www.sciencedirect.com/science/article/pii/S2214157X24016137",sourceLocator:"Case Studies in Thermal Engineering 105582; abstract and reported optimal SEC",doi:"10.1016/j.csite.2024.105582",design:Object.freeze({temperaturesC:[50,60,70],airVelocitiesMPerSecond:[1,1.5,2],bestReportedSpecificEnergyMJPerKgWaterEvaporated:1.58,bestReportedTemperatureC:60,fastestDryingTemperatureC:70,fastestDryingApproxHours:5,targetUse:"dried BSFL for cricket feed"}),derived:Object.freeze({specificEnergyKWhPerKgWaterEvaporated:0.43888889}),limitations:Object.freeze(["Denominator is kg water evaporated, not kg dried larvae.","Batch mass, water removed and product yield are unavailable; no product-basis electricity cost.","Cricket-feed intended use is not a poultry recipe or Indonesian commercial default."])},
      {sourceRecordId:"EAWAG-SANDEC-BSFL-FRACTIONATION-GUIDE-2021",study:"Eawag/Sandec 2021 — dry and wet BSFL screw-press fractionation",sourceUrl:"https://www.eawag.ch/fileadmin/Domain1/Abteilungen/sandec/schwerpunkte/swm/Practical_knowhow_on_BSF/bsf_factsheet_fractioning.pdf",sourceLocator:"BSFL fractionation factsheet, Table 3 and sections on fractioning/refining",design:Object.freeze({inputForms:{dry:"microwave-dried larvae; moisture 3 ± 1%",wet:"fresh larvae; moisture 75 ± 3%"}}),reportedYields:Object.freeze({dry:Object.freeze({pressCakeFromDriedInputPct:Object.freeze({mean:68,sd:7}),crudeFatFromDriedInputPct:Object.freeze({mean:29,sd:6}),mealFromFreshLarvaePct:Object.freeze({mean:17,sd:3}),fatFromFreshLarvaePct:Object.freeze({mean:3,sd:1})}),wet:Object.freeze({pressCakeFromFreshInputPct:Object.freeze({mean:23,sd:5}),pressLiquidFromFreshInputPct:Object.freeze({mean:73,sd:5}),mealFromFreshLarvaePct:Object.freeze({mean:10,sd:2})})}),equipment:Object.freeze({screwPressModel:"Vevor DL-ZYJ10B",screwPressPowerW:2200,dryScrewPressCapacityKgPerHour:5,wetScrewPressCapacityKgPerHour:3,grinderModel:"AGR-GRP-180",grinderCapacityKgPressCakePerHour:60,grinderPowerW:1800,filterPumpPowerW:300,filtrationHoursPerKgCrudeFatRange:[5,15],pressTemperatureC:100,wetCakeDryingTemperatureC:65,wetCakeDryingHoursRange:[12,16],wetCakeOvenLoadKgPerTray:4,grindingParticleSizeMicrometres:[100,200]}),refining:Object.freeze({crudeOilSolidsUpToPct:40,oilRefiningMethods:["filtration","decanting"],filtrationTimeHoursPerKgCrudeFatRange:[5,15],vacuumPumpRatedPowerW:300,filterPaperPoreSizeMicrometres:100}),limitations:Object.freeze(["Dry and wet yields have distinct denominators and must not be pooled.","Wet press liquid contains water, solids and fat; it is not saleable oil.","Screw press rated capacities are 5 kg/h dried larvae and 3 kg/h fresh larvae; they are equipment specifications, not a verified Indonesian plant throughput.","Rated-power/capacity ratios are scenarios, not metered energy; filtration pump runtime and refined-oil recovery remain unverified."])},
      {sourceRecordId:"AOCS-BSFL-TEMPERATURE-CONTROLLED-PRESSING-2025",study:"Temperature-controlled mechanical pressing of BSFL — oil and meal quality",sourceUrl:"https://aocs.onlinelibrary.wiley.com/doi/10.1002/aocs.70007",sourceLocator:"Journal of the American Oil Chemists' Society 102(10), pp.1501-1512; publisher abstract",doi:"10.1002/aocs.70007",design:Object.freeze({pressingTemperaturesC:[70,90,110,130]}),reportedFindings:Object.freeze({oilYieldPct:18.83,oilYieldDenominator:"not specified in accessible abstract; do not normalize",bestReportedOilTemperatureC:110,peroxideValueMeqPerKg:12.90,freeFattyAcidPct:1.14,carotenoidsMgPerKg:192.60,mealProteinDispersibilityIndexPct:71.25}),limitations:Object.freeze(["Oil-yield denominator is absent from accessible abstract; no normalization or mass balance.","Press throughput, energy, labor, CAPEX and refined recovery are unavailable."])},
      {sourceRecordId:"SUDWISCHER-ETAL-JFS-2025-BSFL-PROCESSING",study:"Sudwischer et al. 2025 — industrial dry and wet BSFL processing and hygiene",sourceUrl:"https://doi.org/10.1111/jfs.70012",sourceLocator:"Journal of Food Safety 45(2), e70012; Sections 2.3.1–2.3.3 and abstract",doi:"10.1111/jfs.70012",location:"IFF experimental facility, Germany",design:Object.freeze({technicalScaleThroughputKgPerHourRange:[30,50],dryProcess:Object.freeze({freshLarvaeBatchKg:12,dryingTemperatureC:90,dryingDurationMinutes:240,targetResidualMoistureBelowPct:6,preconditioningTemperatureC:45,preconditioningSeconds:120,pressHousingPreheatAboveC:60,steadyStateMassFlowKgPerHour:25,pressResidenceTimeSeconds:300,pressPerforatedDiscMm:4}),wetTechnicalProcess:Object.freeze({larvaeBatchKg:25,reactorVolumeLitres:97,acidSolutionVolumeLitres:8,acidConcentrationM:0.01,heatingCapacityKW:12,processDurationMinutes:60,temperatureStartC:60,temperatureEndC:100,temperatureRampMinutes:15,decanterRelativeCentrifugalForce:3800,decanterResidenceTimeSeconds:70,separationTemperatureC:60,postSeparationDryingTemperatureC:80,postSeparationDryingMinutes:180,targetResidualMoistureBelowPct:14})}),reportedHygiene:Object.freeze({dryProcessBacterialReductionLogCFUPerGRange:[2.63,3.41],wetProcessTotalBacterialReductionLogCFUPerG:5.68,storageStudyDays:14,storageTemperatureC:15}),limitations:Object.freeze(["Technical-scale study throughput range 30–50 kg/h describes the experimental process context; dry screw press reached 25 kg/h steady-state mass flow, not a guaranteed plant capacity.","12 kg is fresh-mass dryer batch; no electrical kWh/batch or energy cost reported.","Wet process uses acid, heat, reactor and decanter; no energy, chemical price, yield or product mass balance sufficient for HPP.","Microbial reduction is a hygiene outcome, not a substitute for Indonesian feed regulatory validation or product release testing."])},
      {sourceRecordId:"PINEM-ETAL-BSFL-OIL-PURIFICATION-2026-BIOCONF-04001",study:"Pinem et al. 2026 — purification of BSFL crude oil as renewable-energy feedstock",sourceUrl:"https://doi.org/10.1051/bioconf/202626204001",sourceLocator:"BIO Web of Conferences 262, 04001; abstract and purification comparison",doi:"10.1051/bioconf/202626204001",location:"Indonesia; Institut Teknologi Sepuluh Nopember research",design:Object.freeze({sequence:["degumming","neutralization","bleaching","dehydration"],bleachingEarthConcentrationsPct:[3,5,7]}),reportedResults:Object.freeze({crudeOilRecoveryPctByBleachingEarth:Object.freeze({fivePct:70.6,sevenPct:69.9}),freeFattyAcidBeforePct:5.2,freeFattyAcidAfterPct:0.35,acidValueBeforeMgKOHPerG:14.56,acidValueAfterMgKOHPerG:0.98,moistureBeforePct:5.85,moistureAfterPct:0.08,impuritiesBeforePct:4.65,impuritiesAfterPct:0.03,viscosityBeforeCSt:41.2,viscosityAfterCSt:27.2}),limitations:Object.freeze(["Recovery percentages are source-reported purification recovery, not mechanical pressing yield; confirm exact basis from full paper before unit-cost integration.","Bleaching earth use is a process input; chemical, water, energy, sludge and labor costs are not reported in the accessible record.","Renewable-fuel feedstock application does not establish food/feed-grade oil approval or edible-oil market eligibility.","Full method and detailed mass balance require further source extraction; butuh riset lanjutan."])}

    ]),
    economicStudies:Object.freeze([
      {sourceRecordId:"ACADEMIC-BSF-BROILER-ECONOMICS-LEIPERTZ-2024-PS-103-12",study:"Leipertz et al. 2024",sourceUrl:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11513454/",doi:"10.1016/j.psj.2024.104411",studyType:"model-based Dutch broiler breast-meat supply-chain economics",scenarios:Object.freeze({processedInsectInclusionPct:10,conventionalPriceBaselineEURPerTonne:3947,conventionalPriceWithInsectEURPerTonne:6069,conventionalIncreasePct:53.7,betterLifePriceBaselineEURPerTonne:6493,betterLifePriceWithInsectEURPerTonne:9662,betterLifeIncreasePct:48.8,aliveLarvaeCostIncreasePct:42.2,defattedMealBreakEvenEURPerTonneDM:618,aliveLarvaeBreakEvenEURPerTonneDM:801,rawSubstrateMixRequiredEURPerTonneDM:-109}),limitations:Object.freeze(["Dutch model outputs are not Indonesian market observations.","Use cost-driver and sensitivity structure only; do not convert to IDR/game prices."])}
    ]),
    limitations:Object.freeze([
      "These are study-specific observations, not national parameters or a universal farm profile.",
      "No closed-house multiplier is supported: Banjarmasin differences for FCR, depletion, feed intake, body weight and age were not significant.",
      "Malang nominal cost totals lack bird-count and period denominators; do not normalize them.",
      "West Sumatra five cycles/year is an annualization assumption, not an observed universal cycle frequency; published profit arithmetic conflicts in two cases.",
      "BSF business cases differ in product form, labor valuation, cost boundary, period and output scale; do not average HPP values.",
      "Feeding-trial inclusion levels conflict by study and formulation; no nutrient-balanced broiler BOM is available."
    ]),
    runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
  });
  function getBroilerAcademicEvidence(){return broilerAcademicEvidence;}

  function getEnterpriseCensusEvidenceForCommodity(commodityId){
    const count=enterpriseMetrics.cultivationCompanyCounts[commodityId];
    const breeding=enterpriseMetrics.breedingCompanyCounts[commodityId];
    if(count==null&&breeding==null&&!enterpriseCostProfiles[commodityId])return null;
    const profile=enterpriseCostProfiles[commodityId]||null;
    return Object.freeze({
      commodityId,...enterpriseCensusSource,
      cultivationCompanyCount:count==null?null:count,
      breedingCompanyCount:breeding==null?null:breeding,
      costProfile:profile?Object.freeze({...enterpriseCensusSource,...profile,commodityId,runtimeEligible:false,gamePriceTranslationAllowed:false}):null,
      runtimeEligible:false,
      gamePriceTranslationAllowed:false
    });
  }
  function getProfileForCommodity(commodityId){
    const p=profiles[commodityId];
    if(!p)return null;
    return Object.freeze({commodityId,...source,...p,categories,runtimeEligible:false,gamePriceTranslationAllowed:false});
  }
  // Case-specific facility and waste-treatment translations. These are read-only research previews,
  // not generic CAPEX/OPEX rates, production coefficients, or runtime choices.
  const facilityWasteEvidence=Object.freeze({
    politalaLayerCloseHouse:Object.freeze({
      caseId:"POLITALA-LAYER-CLOSEHOUSE-CAPEX-2024",
      sourceId:"POLITALA-LAYER-CLOSEHOUSE-CAPEX-2024",
      sourceUrl:"https://jrk.politala.ac.id/index.php/JRK/article/download/2/2/246",
      sourceLocator:"Jurnal Rekayasa Konstruksi 3(1), 2024; investment and floor-area tables",
      referenceYear:2024,facilityType:"two_storey_layer_closed_house_building",
      buildingInvestmentRp:5804164080,floorAreaM2:1310.4,
      calculatedBuildingCostRpPerM2:5804164080/1310.4,
      reportedBuildingCostRpPerM2:4429307,plannedProjectLifeYears:15,
      effectiveBirdCapacity:null,fullEquipmentCapexRp:null,maintenanceSeries:null,
      denominator:"building_floor_area_m2",
      limits:Object.freeze(["Design-specific two-storey facility; not a national construction rate.","Bird capacity and full equipment CAPEX are not reported; no per-bird CAPEX or depreciation per bird can be derived.","Project life is a planning horizon, not proof of component useful lives or accounting depreciation policy."]),
      runtimeEligible:false,gameParameterApproved:false
    }),
    slemanIntegratedBiogas:Object.freeze({
      caseId:"UNY-LEDOK-MAKMUR-INTEGRATED-BIOGAS-COMPOST",
      sourceId:"UNY-LEDOK-MAKMUR-INTEGRATED-BIOGAS-COMPOST",
      sourceUrl:"https://journal.uny.ac.id/publications/center/article/view/2857",
      sourceLocator:"Full text pp.7-12; Ledok Makmur Banjeng, Sleman",
      referenceYear:2024,facilityType:"communal_cattle_manure_biogas_and_bioslurry_design",
      cattleHead:33,manureKgPerHeadPerDay:7,manureInputKgPerDay:231,
      dilutionWaterKgPerDay:231,slurryInputM3PerDay:0.462,hydraulicRetentionTimeDays:30,
      digesterDesignCapacityM3:13.86,biogasYieldFactorM3PerKgManure:0.04,
      biogasDesignOutputM3PerDay:9.24,biogasOutputPerHeadM3PerDay:0.28,
      siteAreaM2:35,
      alternatives:Object.freeze([
        Object.freeze({technology:"fixed_dome",initialCapitalRp:61597092,annualMaintenanceRp:597790.92,firstYearOpexRp:5831400,firstYearTotalCostRp:68026283,reportedBenefitCostRatio:4.53,reportedBreakEvenYears:2,firstYearCostPerHeadRp:68026283/33,firstYearCostPerAnnualManureKgRp:68026283/(231*365)}),
        Object.freeze({technology:"covered_lagoon",initialCapitalRp:63359997,annualMaintenanceRp:615420,firstYearOpexRp:5831400,firstYearTotalCostRp:69806817,reportedBenefitCostRatio:4.52,reportedBreakEvenYears:2,firstYearCostPerHeadRp:69806817/33,firstYearCostPerAnnualManureKgRp:69806817/(231*365)})
      ]),
      annualValue:Object.freeze({abstractCombinedRp:37246800,detailedCombinedRp:37346800,abstractLpgRp:10266000,detailedLpgRp:10366000,abstractBioslurryRp:26980000,detailedBioslurryRp:26980800,verifiedCashRevenue:false}),
      limits:Object.freeze(["Manure rate and headcount are interview/design-case evidence, not universal coefficients.","0.04 m3/kg is a cited reference factor, not measured site yield.","Energy savings and bio-slurry values are modeled avoided cost/value, not verified cash receipts.","Abstract and detailed annual values conflict; preserve both.","Labor, transport, urine, washwater, TS/VS, gas quality, slurry quality, realized sales and component-level RAB are incomplete.","First-year total includes capital, maintenance and OPEX; it is not recurring OPEX or HPP."]),
      runtimeEligible:false,gameParameterApproved:false
    }),
    pinrangBiogas:Object.freeze({
      caseId:"DUAMPANUA-PINRANG-BIOGAS-INVESTMENT-2024",
      sourceId:"DUAMPANUA-PINRANG-BIOGAS-INVESTMENT-2024",
      sourceUrl:"https://jurnal.unigal.ac.id/mimbaragribisnis/article/view/12671",
      sourceLocator:"Andi Sitti Halimah (2024), Mimbar Agribisnis 10(1), pp.914-920; pp.4-6",
      referenceYear:2024,facilityType:"government_assisted_group_cattle_manure_biogas",
      alternatives:Object.freeze([
        Object.freeze({installation:1,cattleHead:8,manureInputKgPerDay:170,reportedGasCapacityM3PerDay:10,referenceGasPotentialM3PerDay:170*0.04,capexRp:82410000,year1OpexRp:15300000,year1PaidLaborRp:7200000,year1CattleFeedCostRp:8100000,capexPerHeadRp:82410000/8}),
        Object.freeze({installation:2,cattleHead:12,manureInputKgPerDay:225,reportedGasCapacityM3PerDay:13,referenceGasPotentialM3PerDay:225*0.04,capexRp:75375000,year1OpexRp:18000000,year1PaidLaborRp:7200000,year1CattleFeedCostRp:10800000,capexPerHeadRp:75375000/12})
      ]),
      referenceGasYieldM3PerKgManure:0.04,
      limits:Object.freeze(["Government-assisted group installations; CAPEX is not a market turnkey quotation.","Reference gas potential differs from reported installed capacity and is not actual measured output.","Year-one OPEX includes cattle feed; separate feed from digester operating costs.","Unpaid group labor, grant value, fertilizer bag mass, measured gas yield and actual sales are missing."]),
      runtimeEligible:false,gameParameterApproved:false
    })
  });
  function getFacilityWasteEconomicPreview(caseId){
    const row=facilityWasteEvidence[String(caseId||"")];
    return row||null;
  }
  const api=Object.freeze({source,categories,profiles,facilityWasteEvidence,getFacilityWasteEconomicPreview,getProfileForCommodity,enterpriseCensusSource,enterpriseMetrics,enterpriseCostProfiles,getEnterpriseCensusEvidenceForCommodity,broilerAcademicEvidence,getBroilerAcademicEvidence,enterpriseCensus2023,enterpriseCensus2024Methodology,enterpriseCensus2025,dairyEnterprise2025});
  if(root.REAL_ECONOMIC_DATA&&typeof root.REAL_ECONOMIC_DATA==="object"){
    root.REAL_ECONOMIC_DATA.livestockCostStructure2024=Object.freeze({source,period:"2024",unit:source.unit,denominator:source.denominator,categories,records:profiles});
    root.REAL_ECONOMIC_DATA.livestockEnterpriseCensus2024=Object.freeze({source:enterpriseCensusSource,period:"2024",collectionYear:"2025",metrics:enterpriseMetrics,nationalCostSharesPct:enterpriseMetrics.nationalCostSharesPct,costProfiles:enterpriseCostProfiles});
    root.REAL_ECONOMIC_DATA.livestockEnterpriseCensus2023=enterpriseCensus2023;
    root.REAL_ECONOMIC_DATA.livestockEnterpriseCensus2024Methodology=enterpriseCensus2024Methodology;
    root.REAL_ECONOMIC_DATA.livestockEnterpriseCensus2025=enterpriseCensus2025;
    root.REAL_ECONOMIC_DATA.livestockDairyEnterprise2025=dairyEnterprise2025;
  }
  root.AgroLivestockCostStructure=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
