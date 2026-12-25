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
    tableUrl:"https://www.bps.go.id/id/statistics-table/2/MzQ5IzI%3D/jumlah-perusahaan-peternakan-ternak-besar-dan-kecil-menurut-badan-hukum-usaha.html",\n    investmentTableUrl:"https://www.bps.go.id/id/statistics-table/2/MzQ0IzI%3D/jumlah-perusahaan-peternakan-ternak-besar-dan-kecil-menurut-status-permodalan.html",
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
  const api=Object.freeze({source,categories,profiles,getProfileForCommodity,enterpriseCensusSource,enterpriseMetrics,enterpriseCostProfiles,getEnterpriseCensusEvidenceForCommodity,enterpriseCensus2023,enterpriseCensus2024Methodology,enterpriseCensus2025,dairyEnterprise2025});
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
