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
  function getProfileForCommodity(commodityId){
    const p=profiles[commodityId];
    if(!p)return null;
    return Object.freeze({commodityId,...source,...p,categories,runtimeEligible:false,gamePriceTranslationAllowed:false});
  }
  const api=Object.freeze({source,categories,profiles,getProfileForCommodity});
  if(root.REAL_ECONOMIC_DATA&&typeof root.REAL_ECONOMIC_DATA==="object"){
    root.REAL_ECONOMIC_DATA.livestockCostStructure2024=Object.freeze({source,period:"2024",unit:source.unit,denominator:source.denominator,categories,records:profiles});
  }
  root.AgroLivestockCostStructure=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
