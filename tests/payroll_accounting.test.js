// Run with: node tests/payroll_accounting.test.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const wageDataset = require("../data/research/indonesia-minimum-wage-benchmarks-2026-2027.json");
const economySource = fs.readFileSync(path.join(__dirname, "..", "js", "economy.js"), "utf8");
const staffSource = fs.readFileSync(path.join(__dirname, "..", "js", "staff.js"), "utf8");
const S = {level:7,gold:1000000,day:1,finance:{debt:0,payablesPayroll:0,loans:[]},employees:[],dayLog:{gross:0,expense:0,cashIn:0,cashOut:0,labor:0,shopping:0,living:0},ledger:[]};
const window = {};
const context = {window,S,DATA:{living:{}},Math,Number,String,Array,Date,
 ledger(cat,desc,amt,detail,accounting){S.ledger.push({day:S.day,cat,desc,amt,detail,accounting:accounting||null});},
 save(){},gainXP(){},checkAllAchievements(){},msg(){}};
vm.createContext(context);
vm.runInNewContext(economySource,context,{filename:"js/economy.js"});
vm.runInNewContext(staffSource,context,{filename:"js/staff.js"});
assert.equal(window.AgroStaff.hire("farmer").ok,true,"eligible player can hire a worker");
S.gold=100000;window.AgroStaff.payroll();
const paid=S.ledger.find(row=>row.cat==="GAJI");
assert.equal(paid.accounting.classification,"business_expense");
assert.equal(paid.accounting.debitAccount,"Beban Gaji");assert.equal(paid.accounting.creditAccount,"Kas");
assert.equal(paid.accounting.debit,75000);assert.equal(paid.accounting.credit,75000);
S.gold=0;window.AgroStaff.payroll();
const accrual=S.ledger.filter(row=>row.cat==="UTANG_GAJI").at(-1);
assert.equal(accrual.amt,-75000);assert.equal(accrual.accounting.classification,"business_expense");
assert.equal(accrual.accounting.basis,"noncash");assert.equal(accrual.accounting.debitAccount,"Beban Gaji");assert.equal(accrual.accounting.creditAccount,"Utang Gaji");
assert.equal(accrual.accounting.lines.reduce((sum,line)=>sum+line.debit,0),75000);assert.equal(accrual.accounting.lines.reduce((sum,line)=>sum+line.credit,0),75000);
assert.equal(S.finance.payablesPayroll,75000);
S.gold=25000;S.dayLog.cashOut=0;window.AgroStaff.payroll();
const repayment=S.ledger.find(row=>row.cat==="PELUNASAN_UTANG_GAJI");
assert.equal(repayment.accounting.classification,"liability_repayment");assert.equal(repayment.accounting.basis,"cash");
assert.equal(repayment.accounting.debitAccount,"Utang Gaji");assert.equal(repayment.accounting.creditAccount,"Kas");
assert.equal(repayment.accounting.debit,25000);assert.equal(repayment.accounting.credit,25000);
assert.equal(S.gold,0);assert.equal(S.dayLog.cashOut,25000);assert.equal(S.finance.payablesPayroll,125000);
console.log("PASS: paid wages, accrued unpaid wages, and arrears repayment have balanced accounting postings.");

assert.equal(wageDataset.benchmarks.length,18);
assert.equal(wageDataset.sectoralBenchmarks.length,23);
assert.equal(window.AgroStaff.sectoralWageBenchmarks.length,23);
for(const item of wageDataset.benchmarks){
 const benchmark=window.AgroStaff.minimumWageBenchmark(item.regionId,item.year);
 assert.equal(benchmark.amountRp,item.amountRp,item.regionId+" "+item.year+" wage dataset parity");
 assert.equal(benchmark.kind,item.instrumentType);
 assert.equal(benchmark.runtimeEligible,false);
}
const bekasi2027=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_bekasi",year:2027,workerType:"employee",businessScale:"other",
 serviceMonths:6,monthlyWageRp:6400000
});
assert.equal(bekasi2027.status,"below_minimum_benchmark");
assert.equal(bekasi2027.minimumWageRp,6480058);
assert.equal(bekasi2027.isBelowMinimum,true);
const experienced=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_bekasi",year:2027,workerType:"employee",businessScale:"other",
 serviceMonths:12,monthlyWageRp:7000000
});
assert.equal(experienced.status,"wage_structure_scale_required");
assert.equal(experienced.minimumWageRp,null);
const bantenNoAgreement=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_tangerang",year:2027,workerType:"employee",businessScale:"micro_small",
 serviceMonths:4,monthlyWageRp:2800000,bipartiteAgreement:false
});
assert.equal(bantenNoAgreement.status,"bipartite_agreement_required");
assert.equal(bantenNoAgreement.minimumWageRp,null);
const bantenSmall=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_tangerang",year:2027,workerType:"employee",businessScale:"micro_small",
 serviceMonths:4,monthlyWageRp:2800000,bipartiteAgreement:true
});
assert.equal(bantenSmall.status,"below_special_floor");
assert.equal(bantenSmall.minimumWageRp,2875194.66);
const banten2026=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_tangerang",year:2026,workerType:"employee",businessScale:"micro_small",
 serviceMonths:4,monthlyWageRp:2600000,bipartiteAgreement:true
});
assert.equal(banten2026.status,"below_special_floor");
assert.equal(banten2026.minimumWageRp,2699702.85);
const jabar2026Micro=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_bekasi",year:2026,workerType:"employee",businessScale:"micro_small",
 serviceMonths:4,monthlyWageRp:3000000
});
assert.equal(jabar2026Micro.status,"at_or_above_special_floor");
assert.equal(jabar2026Micro.minimumWageRp,2999721.5);
const jakartaMicro=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"jakarta",year:2027,workerType:"employee",businessScale:"micro_small",
 serviceMonths:4,monthlyWageRp:3000000
});
assert.equal(jakartaMicro.status,"below_special_floor");
assert.equal(jakartaMicro.minimumWageRp,3068470.5);
const jabarLarge=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_bekasi",year:2027,workerType:"employee",businessScale:"medium_large",
 serviceMonths:4,monthlyWageRp:7000000
});
assert.equal(jabarLarge.status,"sectoral_wage_mapping_required");
assert.equal(jabarLarge.minimumWageRp,null);
assert.equal(jabarLarge.referenceAmountRp,6480058);


for(const item of wageDataset.sectoralBenchmarks){
 const benchmark=window.AgroStaff.sectoralWageBenchmark(item.regionId,item.kbliCode,item.year);
 if(item.resolutionStatus==="conflict"){
  assert.equal(benchmark.status,"source_conflict");
 }else{
  assert.equal((benchmark.sectoral||benchmark).amountRp,item.amountRp,item.regionId+" KBLI "+item.kbliCode+" sectoral wage parity");
  assert.equal(benchmark.status,item.resolutionStatus==="confirmed"?"sectoral_reference_available":item.resolutionStatus);
 }
}
const kotaBekasiFeed=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kota_bekasi",year:2026,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:6000000,kbliCode:"10801"
});
assert.equal(kotaBekasiFeed.status,"below_sectoral_minimum");
assert.equal(kotaBekasiFeed.minimumWageRp,6052861.25);
const subangBroiler=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kabupaten_subang",year:2026,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:3800000,kbliCode:"01461"
});
assert.equal(subangBroiler.status,"below_sectoral_minimum");
assert.equal(subangBroiler.minimumWageRp,3907759);
const kabBekasiMilk=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kabupaten_bekasi",year:2026,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:6000000,kbliCode:"10510"
});
assert.equal(kabBekasiMilk.status,"sectoral_source_conflict");
assert.equal(kabBekasiMilk.minimumWageRp,null);
const kabBekasiFeed=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kabupaten_bekasi",year:2026,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:6000000,kbliCode:"10801"
});
assert.equal(kabBekasiFeed.status,"sectoral_below_umk_conflict");
assert.equal(kabBekasiFeed.minimumWageRp,null);
const bandungBaratChicken=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kabupaten_bandung_barat",year:2026,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:4100000,kbliCode:"46322"
});
assert.equal(bandungBaratChicken.status,"at_or_above_sectoral_minimum");
assert.equal(bandungBaratChicken.minimumWageRp,4002665.03);
const subang2027Large=window.AgroStaff.previewMinimumWageCompliance({
 regionId:"kabupaten_subang",year:2027,workerType:"employee",businessScale:"medium_large",
 serviceMonths:5,monthlyWageRp:5000000,kbliCode:"01461"
});
assert.equal(subang2027Large.status,"sectoral_wage_mapping_required");

assert.equal(window.AgroStaff.roles[0].dailyWage,75000,"experimental daily wage must not be overwritten by monthly statutory benchmark");
console.log("PASS: 2026–2027 UMP/UMK benchmark parity and legal-scope gates; experimental daily wage roles remain unchanged.");

assert.ok(wageDataset.legalRules.some(rule=>rule.ruleId==="UU27-2026-MICRO-SMALL-50-PCT"));
assert.ok(wageDataset.legalRules.some(rule=>rule.ruleId==="UU27-2026-OVERTIME"));
assert.ok(wageDataset.legalRules.some(rule=>rule.ruleId==="UU27-2026-SECTORAL-ABOVE-REGIONAL"));
