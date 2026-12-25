// Run with: node tests/real_economic_data.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "js", "real_economic_data.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window, Number, String, Object, Array, Math });
const data = window.REAL_ECONOMIC_DATA;
assert.ok(data, "economic data registry initializes");
assert.equal(data.meta.curatedAt,"2026-12-25");
assert.equal(data.coconutPrices.length, 46, "23 annual years x producer/consumer observations");
assert.equal(data.sources.coconutOutlook.period, "2002-2024");
assert.equal(data.sources.coconutOutlook.url, "https://satudata.pertanian.go.id/assets/docs/publikasi/OUTLOOK_KELAPA_2025_sign.pdf");
const producer2024 = data.coconutPrices.find(row => row.period === "2024" && row.marketStage === "producer");
const consumer2024 = data.coconutPrices.find(row => row.period === "2024" && row.marketStage === "consumer");
assert.equal(producer2024.value, 3422);
assert.equal(consumer2024.value, 6061);
assert.equal(producer2024.unit, "Rp/butir");
assert.equal(consumer2024.unit, "Rp/butir");
assert.equal(producer2024.geographyName, "Indonesia");
assert.equal(producer2024.source, "coconutOutlook");
assert.notEqual(producer2024.marketStage, consumer2024.marketStage, "producer and consumer prices remain separate series");
assert.equal(new Set(data.coconutPrices.map(row => row.period + ":" + row.marketStage)).size, 46, "no duplicate year/stage keys");
assert.ok(data.coconutPrices.every(row => row.qualityStatus === "verified" && row.frequency === "annual"));
console.log("PASS: official coconut price history, source provenance, units, coverage and market-stage separation.");

const utp=data.utpCropBenchmarks2024;
assert.equal(utp.publisher,"Badan Pusat Statistik");
assert.equal(utp.catalogue,"5101026");
assert.equal(utp.sourceRecordId,"BPS-SEP-2024-UTP-CROP-COST");
assert.equal(utp.publication,"05100.25001");
assert.equal(utp.period,"2024");
assert.equal(utp.unitType,"UTP");
assert.equal(utp.moneyConversion.factor,1000);
assert.equal(Object.keys(utp.records).length,8);
assert.equal(utp.records.padi.productionCostRp,15287590);
assert.equal(utp.records.padi.incomeArithmeticDifferenceRp,-160);
assert.equal(utp.records.jagung.productionCostRp,11486060);
assert.equal(utp.records.jagung.costComponentsDifferenceFromReportedCostRp,10);
assert.equal(utp.records.bawang_merah.table,"2.3");
assert.equal(utp.records.bawang_merah.producerPriceRpPerKg,20630);
assert.equal(utp.records.bawang_merah.productivity.equivalentKgPerHa,7300);
assert.equal(utp.records.cabai_rawit.table,"2.7");
assert.equal(utp.records.cabai_rawit.costRpPerKg,15730);
assert.equal(utp.records.cabai_rawit.costComponentsDifferenceFromReportedCostRp,10);
assert.equal(utp.records.cabai_hijau.productivity.equivalentKgPerHa,5200);
assert.equal(utp.records.cabai_hijau.costComponentsSumRp,40216900);
assert.equal(utp.records.cabai_merah_keriting.productivity.equivalentKgPerHa,4800);
for(const [id,row] of Object.entries(utp.records))assert.ok(row.sourceClaimId,id+" source claim lineage required");
assert.equal(utp.records.kelapa.denominator,"per 100 pohon; UTP panen sendiri");
assert.equal(utp.records.kelapa.productionCostRp,4642550);
assert.equal(utp.records.kelapa.costComponentsDifferenceFromReportedCostRp,-10);
assert.equal(utp.runtimePriceApplied,false);
assert.equal(utp.gamePriceTranslationAllowed,false);
for(const [id,row] of Object.entries(utp.records)){
  assert.equal(row.runtimeMappingStatus.startsWith("unmapped_"),["cabai_hijau","cabai_merah_besar","cabai_merah_keriting"].includes(id));
  if(row.costComponentsRp){
    const sum=Object.values(row.costComponentsRp).reduce((total,value)=>total+value,0);
    assert.equal(sum,row.costComponentsSumRp,id+" component sum must match preserved audit");
    assert.equal(sum-row.productionCostRp,row.costComponentsDifferenceFromReportedCostRp,id+" component difference must remain explicit");
  }
}
console.log("PASS: BPS SEP 2024 crop cost/yield records preserve source units, component audits, product-form gates and non-runtime status.");

const secondary=data.secondaryCropProduction2024;
assert.equal(secondary.publisher,"Kementerian Pertanian, Pusdatin; source tables cite Kementerian Pertanian and BPS");
assert.equal(secondary.referenceYear,2024);
assert.equal(secondary.provinceCount,38);
assert.equal(Object.keys(secondary.records).length,38);
assert.deepEqual(Object.keys(secondary.catalogMapping).sort(),["kacang_hijau","kacang_tanah","kedelai","ubi_jalar","ubi_kayu"]);
for(const [region,record] of Object.entries(secondary.records)){
  assert.equal(Object.keys(record).length,5,region+" must retain all five crop columns");
}
assert.equal(secondary.nationalTotalsTon.kedelai,230209);
assert.equal(secondary.nationalTotalsTon.kacang_tanah,291739);
assert.equal(secondary.nationalTotalsTon.kacang_hijau,113149);
assert.equal(secondary.nationalTotalsTon.ubi_kayu,16706443);
assert.equal(secondary.nationalTotalsTon.ubi_jalar,1489596);
assert.equal(secondary.provinceSumAuditTon.kedelai.differenceFromPublishedNational,-1);
assert.equal(secondary.provinceSumAuditTon.kacang_tanah.differenceFromPublishedNational,1);
assert.equal(secondary.provinceSumAuditTon.kacang_hijau.differenceFromPublishedNational,0);
assert.equal(secondary.provinceSumAuditTon.ubi_kayu.differenceFromPublishedNational,-2);
assert.equal(secondary.provinceSumAuditTon.ubi_jalar.differenceFromPublishedNational,0);
assert.equal(secondary.records.lampung.ubi_kayu,7906179);
assert.equal(secondary.records["jawa-tengah"].kacang_hijau,57189);
assert.equal(secondary.records["papua-pegunungan"].ubi_jalar,84);
assert.equal(secondary.records["kalimantan-utara"].kedelai,0);
assert.equal(secondary.records["dki-jakarta"].ubi_kayu,null);
assert.equal(secondary.runtimeUse,"reference_only_not_daily_market_supply");
assert.equal(secondary.runtimePriceApplied,false);
console.log("PASS: 2024 secondary-crop provincial production evidence preserves all 38 provinces, null/zero distinction and national reconciliation gaps.");

const sijagung=data.sijagungCornProcurement2026;
assert.equal(sijagung.sourceId,"SIJAGUNG-LOCAL-CORN-ABSORPTION-2026");
assert.equal(sijagung.referencePeriod,"2026-09");
assert.equal(sijagung.marketStage,"feedmill_procurement");
assert.equal(sijagung.moistureContentPct,14);
assert.equal(sijagung.national.volumeTon,586497.51);
assert.equal(sijagung.national.averagePriceRpKg,7191);
assert.equal(sijagung.regionGroups.reduce((sum,row)=>sum+row.volumeTon,0),586497.51);
assert.equal(sijagung.subregions.reduce((sum,row)=>sum+row.volumeTon,0),586497.51);
assert.equal(sijagung.arithmeticAudit.derivedWeightedRegionalAveragePriceRpKg,7185.30);
assert.equal(sijagung.arithmeticAudit.weightedAverageDifferenceRpKg,5.70);
assert.equal(sijagung.runtimePriceApplied,false);
assert.equal(sijagung.gamePriceTranslationAllowed,false);
assert.equal(sijagung.subregions.find(row=>row.label==="DKI Jakarta dan Banten").provinceIds.length,2);
console.log("PASS: SIJAGUNG September 2026 feedmill procurement data preserves moisture basis, regional grouping, volume reconciliation, national-price arithmetic discrepancy and non-runtime gate.");
