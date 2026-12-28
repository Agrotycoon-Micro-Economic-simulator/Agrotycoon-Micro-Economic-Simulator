/* Local-only staffing and payroll model. Wage levels are EXPERIMENTAL game assumptions, not wage survey data. */
(function(root){
 "use strict";
 const ROLES=[
  {id:"farmer",name:"Pekerja tani",dailyWage:75000,level:7},
  {id:"logistics",name:"Petugas logistik",dailyWage:90000,level:8},
  {id:"accountant",name:"Pembukuan",dailyWage:100000,level:10}
 ];
 const MINIMUM_WAGE_BENCHMARKS = Object.freeze({
  2026: Object.freeze({
   jakarta:Object.freeze({amountRp:5729876,kind:"UMP",province:"DKI Jakarta",area:"DKI Jakarta",sourceId:"WAGE-2026-JAKARTA",sourceUrl:"https://jdih.jakarta.go.id/dokumen/detail/14763/keputusan-gubernur-nomor-1142-tahun-2025tentang-upah-minimum-provinsi-tahun-2026"}),
   kota_bekasi:Object.freeze({amountRp:5999443,kind:"UMK",province:"Jawa Barat",area:"Kota Bekasi",sourceId:"WAGE-2026-KOTA-BEKASI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf"}),
   kabupaten_bekasi:Object.freeze({amountRp:5938885,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Bekasi",sourceId:"WAGE-2026-KAB-BEKASI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf"}),
   kota_tangerang:Object.freeze({amountRp:5399405.69,kind:"UMK",province:"Banten",area:"Kota Tangerang",sourceId:"WAGE-2026-KOTA-TANGERANG",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2025kg0036703_1766624208.pdf"}),
   kabupaten_tangerang:Object.freeze({amountRp:5210377,kind:"UMK",province:"Banten",area:"Kabupaten Tangerang",sourceId:"WAGE-2026-KAB-TANGERANG",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2025kg0036703_1766624208.pdf"}),
   kota_tangerang_selatan:Object.freeze({amountRp:5247870,kind:"UMK",province:"Banten",area:"Kota Tangerang Selatan",sourceId:"WAGE-2026-TANGSEL",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2025kg0036703_1766624208.pdf"}),
   kabupaten_bandung_barat:Object.freeze({amountRp:3984711,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Bandung Barat",sourceId:"WAGE-2026-KABUPATEN-BANDUNG-BARAT",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf"}),
   kabupaten_subang:Object.freeze({amountRp:3737482,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Subang",sourceId:"WAGE-2026-KABUPATEN-SUBANG",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf"}),
   kabupaten_sukabumi:Object.freeze({amountRp:3831926,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Sukabumi",sourceId:"WAGE-2026-KABUPATEN-SUKABUMI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2025kg00320862.pdf"}),
   kabupaten_jember:Object.freeze({amountRp:3012197,kind:"UMK",province:"Jawa Timur",area:"Kabupaten Jember",sourceId:"WAGE-2026-KABUPATEN-JEMBER",sourceUrl:"https://lamongankab.go.id/beranda/documents/disnaker/UMK_JATIM_2026_bc9d907c6ebccd3ff835087242cbb0e6.pdf"})
  }),
  2027: Object.freeze({
   jakarta:Object.freeze({amountRp:6136941,kind:"UMP",province:"DKI Jakarta",area:"DKI Jakarta",sourceId:"WAGE-2027-JAKARTA",sourceUrl:"https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/2026KEPGUB00311270.pdf"}),
   kota_bekasi:Object.freeze({amountRp:6480058,kind:"UMK",province:"Jawa Barat",area:"Kota Bekasi",sourceId:"WAGE-2027-KOTA-BEKASI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kabupaten_bekasi:Object.freeze({amountRp:6427656,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Bekasi",sourceId:"WAGE-2027-KAB-BEKASI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kota_tangerang:Object.freeze({amountRp:5750389.31,kind:"UMK",province:"Banten",area:"Kota Tangerang",sourceId:"WAGE-2027-KOTA-TANGERANG",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2026kg0036714-ump-2027_1795748439.pdf"}),
   kabupaten_tangerang:Object.freeze({amountRp:5580783,kind:"UMK",province:"Banten",area:"Kabupaten Tangerang",sourceId:"WAGE-2027-KAB-TANGERANG",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2026kg0036714-ump-2027_1795748439.pdf"}),
   kota_tangerang_selatan:Object.freeze({amountRp:5556970,kind:"UMK",province:"Banten",area:"Kota Tangerang Selatan",sourceId:"WAGE-2027-TANGSEL",sourceUrl:"https://jdih.bantenprov.go.id/storage/places/peraturan/2026kg0036714-ump-2027_1795748439.pdf"}),
   kabupaten_bandung_barat:Object.freeze({amountRp:4321021,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Bandung Barat",sourceId:"WAGE-2027-KABUPATEN-BANDUNG-BARAT",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kabupaten_subang:Object.freeze({amountRp:4005385,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Subang",sourceId:"WAGE-2027-KABUPATEN-SUBANG",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kabupaten_sukabumi:Object.freeze({amountRp:4116542,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Sukabumi",sourceId:"WAGE-2027-KABUPATEN-SUKABUMI",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kabupaten_cianjur:Object.freeze({amountRp:3600000,kind:"UMK",province:"Jawa Barat",area:"Kabupaten Cianjur",sourceId:"WAGE-2027-KABUPATEN-CIANJUR",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026kg0320740.pdf"}),
   kabupaten_jember:Object.freeze({amountRp:3277270.34,kind:"UMK",province:"Jawa Timur",area:"Kabupaten Jember",sourceId:"WAGE-2027-KABUPATEN-JEMBER",sourceUrl:"https://disnaker.gresikkab.go.id/disnaker2023/wp-content/uploads/2026/11/Kepgub-Jatim-tentang-UMK-2027.pdf"})
  })
 });
 function minimumWageBenchmark(regionId,year){
  const yearData=MINIMUM_WAGE_BENCHMARKS[Number(year)];
  const row=yearData&&yearData[String(regionId||"")];
  if(!row)return null;
  return Object.freeze({year:Number(year),regionId:String(regionId),effectiveDate:Number(year)===2027?"2027-01-01":"2026-01-01",...row,unit:"IDR/month",runtimeEligible:false});
 }
 function previewMinimumWageCompliance(input){
  if(!input||typeof input!=="object")return {ok:false,status:"invalid_input",message:"Input preview upah wajib berupa objek.",runtimeEligible:false};
  const benchmark=minimumWageBenchmark(input.regionId,input.year);
  if(!benchmark)return {ok:false,status:"unsupported_region_or_year",message:"Wilayah/tahun belum memiliki benchmark resmi.",runtimeEligible:false};
  const wage=Number(input.monthlyWageRp),serviceMonths=Number(input.serviceMonths);
  if(!Number.isFinite(wage)||wage<0||!Number.isInteger(serviceMonths)||serviceMonths<0)return {ok:false,status:"invalid_input",message:"monthlyWageRp dan serviceMonths harus berupa angka valid.",runtimeEligible:false};
  if(input.workerType!=="employee")return {ok:true,status:"outside_employee_scope",benchmark,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false};
  if(!["micro_small","other","medium_large"].includes(input.businessScale))return {ok:false,status:"business_scale_required",message:"businessScale harus micro_small, other, atau medium_large.",runtimeEligible:false};
  if(serviceMonths>=12)return {ok:true,status:"wage_structure_scale_required",benchmark,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"Masa kerja 1 tahun atau lebih memerlukan struktur dan skala upah; preview ini tidak menghitung skala tersebut."};
  if(input.businessScale==="medium_large"){
   const sectoral=sectoralWageBenchmark(input.regionId,input.kbliCode,input.year);
   if(!sectoral)return {ok:true,status:"sectoral_wage_mapping_required",benchmark,minimumWageRp:null,referenceAmountRp:benchmark.amountRp,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"Medium/large enterprises may be subject to UMSK/UMSP; map KBLI, location and the applicable sectoral decision before comparison."};
   if(sectoral.status==="source_conflict")return {ok:true,status:"sectoral_source_conflict",benchmark,sectoral,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"The official UMSK table contains duplicate conflicting rows for this locality/KBLI."};
   if(sectoral.status==="below_umk_conflict")return {ok:true,status:"sectoral_below_umk_conflict",benchmark,sectoral,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"The captured UMSK value is below the base UMK reference; legal reconciliation is required."};
   if(sectoral.status==="secondary_copy_pending_primary_attachment")return {ok:true,status:"sectoral_primary_attachment_verification_required",benchmark,sectoral,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"2027 UMSK row was transcribed from a secondary-hosted copy; verify the primary official signed attachment before comparing payroll."};
   const minimumWageRp=sectoral.amountRp;
   return {ok:true,status:wage<minimumWageRp?"below_sectoral_minimum":"at_or_above_sectoral_minimum",benchmark,sectoral,minimumWageRp,offeredMonthlyWageRp:wage,isBelowMinimum:wage<minimumWageRp,directComparisonAllowed:true,runtimeEligible:false,note:String(input.year)+" Jabar UMSK reference for exact KBLI and locality; research preview only, not an automatic payroll or runtime rate."};
  }
  if(input.businessScale==="micro_small"){
   if(input.bipartiteAgreement!==true)return {ok:true,status:"bipartite_agreement_required",benchmark,minimumWageRp:null,isBelowMinimum:null,directComparisonAllowed:false,runtimeEligible:false,note:"UU No. 27 Tahun 2026 Pasal 144: qualifying micro/small enterprises use a wage agreement with a floor of 50% of the applicable UMP/UMK; verify legal business-scale eligibility."};
   const minimumWageRp=Math.round(benchmark.amountRp*0.5*100)/100;
   return {ok:true,status:wage<minimumWageRp?"below_special_floor":"at_or_above_special_floor",benchmark,minimumWageRp,offeredMonthlyWageRp:wage,isBelowMinimum:wage<minimumWageRp,directComparisonAllowed:true,runtimeEligible:false,note:"National 50% UMP/UMK micro/small agreement floor preview under UU No. 27 Tahun 2026 Pasal 144."};
  }
  const minimumWageRp=benchmark.amountRp;
  return {ok:true,status:wage<minimumWageRp?"below_minimum_benchmark":"at_or_above_minimum_benchmark",benchmark,minimumWageRp,offeredMonthlyWageRp:wage,isBelowMinimum:wage<minimumWageRp,directComparisonAllowed:true,runtimeEligible:false,note:"Monthly statutory UMP/UMK comparison only; excludes employer payroll overhead and sectoral minimum wage checks."};
 }
 function previewThrEntitlement(input){
  if(!input||typeof input!=="object"||!Number.isFinite(input.monthlyWageBaseRp)||input.monthlyWageBaseRp<0||!Number.isInteger(input.serviceMonths)||input.serviceMonths<0)return {ok:false,status:"invalid_input",runtimeEligible:false};
  const wage=input.monthlyWageBaseRp,months=input.serviceMonths;
  if(months<1)return {ok:true,status:"not_yet_eligible",serviceMonths:months,thrEntitlementRp:0,monthlyAccrualRp:0,runtimeEligible:false};
  const thrEntitlementRp=Math.round(wage*(months>=12?1:months/12)*100)/100;
  return {ok:true,status:"thr_entitlement_preview",serviceMonths:months,monthlyWageBaseRp:wage,thrEntitlementRp,monthlyAccrualRp:Math.round((wage/12)*100)/100,paymentRule:"Pay in full no later than 7 days before the relevant religious holiday.",sourceId:"SE-MENAKER-THR-2026",runtimeEligible:false,note:"For daily/piece-rate workers, normalize the one-month wage base using the applicable regulation before calling this preview; 2027 circular must be refreshed when issued."};
 }
 function previewOvertimeCost(input){
  if(!input||typeof input!=="object"||!Number.isFinite(input.monthlyWageBaseRp)||input.monthlyWageBaseRp<=0||!Array.isArray(input.overtimeHoursByDay)||!input.overtimeHoursByDay.length||input.overtimeHoursByDay.length>7)return {ok:false,status:"invalid_input",runtimeEligible:false};
  if(input.employeeConsent!==true||input.employerOrder!==true)return {ok:false,status:"authorization_required",runtimeEligible:false,note:"UU 27/2026 requires employee consent and written/digital employer order."};
  const hours=input.overtimeHoursByDay;
  if(hours.some(h=>!Number.isFinite(h)||h<0)||hours.some(h=>h>4)||hours.reduce((a,b)=>a+b,0)>18)return {ok:false,status:"ordinary_overtime_limits_exceeded",runtimeEligible:false,note:"Ordinary limit is 4 hours/day and 18 hours/week; sector-specific exceptions are not modelled."};
  const hourlyWageRp=input.monthlyWageBaseRp/173;
  const weightedHours=hours.reduce((sum,h)=>sum+Math.min(h,1)*1.5+Math.max(0,h-1)*2,0);
  const overtimePayRp=Math.round(hourlyWageRp*weightedHours*100)/100;
  return {ok:true,status:"ordinary_workday_overtime_preview",monthlyWageBaseRp:input.monthlyWageBaseRp,hourlyWageRp:Math.round(hourlyWageRp*100)/100,overtimeHours:hours.reduce((a,b)=>a+b,0),weightedHours:Math.round(weightedHours*10000)/10000,overtimePayRp,sourceId:"UU-27-2026-PASAL-115-117",runtimeEligible:false,note:"Ordinary workdays only. Rest-day/public-holiday multipliers and sector exceptions require separate rules. Wage base is basic wage plus fixed allowances divided by 173."};
 }
 function previewEmployerPayrollCost(input){
  if(!input||typeof input!=="object"||!Number.isFinite(input.monthlyWageBaseRp)||input.monthlyWageBaseRp<0)return {ok:false,status:"invalid_input",runtimeEligible:false};
  if(!["micro_small","other","medium_large"].includes(input.businessScale))return {ok:false,status:"business_scale_required",runtimeEligible:false};
  const round=value=>Math.round(value*100)/100;
  const wage=input.monthlyWageBaseRp;
  const benchmark=minimumWageBenchmark(input.regionId,input.year);
  let healthBase=input.bpjsKesehatanWageBaseRp;
  if(healthBase==null){
   if(input.businessScale!=="micro_small"&&benchmark)healthBase=Math.max(wage,benchmark.amountRp);
  }else if(input.businessScale!=="micro_small"&&benchmark){
   healthBase=Math.max(healthBase,benchmark.amountRp);
  }
  const missingInputs=[];
  if(!Number.isFinite(healthBase)||healthBase<0)missingInputs.push(input.businessScale==="micro_small"?"BPJS Kesehatan micro/small wage base (actuarial floor pending)":"BPJS Kesehatan wage base or region/year benchmark");
  const cappedHealthBase=Number.isFinite(healthBase)?Math.min(healthBase,12000000):null;
  const healthEmployer=cappedHealthBase==null?null:round(cappedHealthBase*0.04);
  const healthEmployee=cappedHealthBase==null?null:round(cappedHealthBase*0.01);
  const tkBase=input.bpjsKetenagakerjaanWageBaseRp==null?wage:input.bpjsKetenagakerjaanWageBaseRp;
  if(!Number.isFinite(tkBase)||tkBase<0)missingInputs.push("BPJS Ketenagakerjaan wage base");
  const jhtEmployer=Number.isFinite(tkBase)?round(tkBase*0.037):null;
  const jhtEmployee=Number.isFinite(tkBase)?round(tkBase*0.02):null;
  const jkkRates={very_low:0.0024,low:0.0054,medium:0.0089,high:0.0127,very_high:0.0174};
  const jkkRate=jkkRates[input.jkkRiskClass];
  if(jkkRate==null)missingInputs.push("JKK workplace risk class");
  const jkkEmployer=Number.isFinite(tkBase)&&jkkRate!=null?round(tkBase*jkkRate):null;
  const jkmEmployer=Number.isFinite(tkBase)?round(tkBase*0.003):null;
  let jpEmployer=0,jpEmployee=0;
  if(typeof input.jpApplicable!=="boolean")missingInputs.push("JP applicability");
  else if(input.jpApplicable){
   if(!Number.isFinite(input.jpWageBaseRp)||input.jpWageBaseRp<0)missingInputs.push("JP contribution wage base (current ceiling is not verified)");
   else {jpEmployer=round(input.jpWageBaseRp*0.02);jpEmployee=round(input.jpWageBaseRp*0.01);}
  }
  const knownEmployer=[healthEmployer,jhtEmployer,jkkEmployer,jkmEmployer,jpEmployer].filter(Number.isFinite).reduce((a,b)=>a+b,0);
  const knownEmployee=[healthEmployee,jhtEmployee,jpEmployee].filter(Number.isFinite).reduce((a,b)=>a+b,0);
  const complete=missingInputs.length===0;
  return {ok:true,status:complete?"payroll_overhead_preview_complete":"payroll_overhead_preview_partial",businessScale:input.businessScale,regionId:input.regionId||null,year:input.year||null,monthlyWageBaseRp:wage,bpjsKesehatan:{wageBaseRp:cappedHealthBase,employerRate:0.04,employerRp:healthEmployer,employeeRate:0.01,employeeRp:healthEmployee,ceilingRp:12000000},bpjsKetenagakerjaan:{wageBaseRp:tkBase,JHT:{employerRate:0.037,employerRp:jhtEmployer,employeeRate:0.02,employeeRp:jhtEmployee},JKK:{riskClass:input.jkkRiskClass||null,employerRate:jkkRate==null?null:jkkRate,employerRp:jkkEmployer},JKM:{employerRate:0.003,employerRp:jkmEmployer},JP:{applicable:input.jpApplicable==null?null:input.jpApplicable,employerRate:input.jpApplicable?0.02:0,employerRp:jpEmployer,employeeRate:input.jpApplicable?0.01:0,employeeRp:jpEmployee,wageBaseRp:input.jpWageBaseRp==null?null:input.jpWageBaseRp},JKP:{additionalEmployerRp:0,additionalEmployeeRp:0}},knownEmployerContributionsMonthlyRp:round(knownEmployer),knownEmployeeDeductionsMonthlyRp:round(knownEmployee),employerTotalMonthlyRp:complete?round(knownEmployer):null,employeeDeductionsMonthlyRp:complete?round(knownEmployee):null,missingInputs,runtimeEligible:false,hppAutoApplied:false,note:"Preview only. JKK risk class and JP applicability/wage base require verified inputs; BPJS Health micro/small lower-base actuarial value remains unmodelled."};
 }
 const SECTORAL_WAGE_BENCHMARKS = Object.freeze([
  ["kota_bekasi","10732","Industri makanan dari cokelat dan kembang gula",6052861.25,"confirmed"],
  ["kota_bekasi","10740","Industri makaroni, mi dan produk sejenis",6052861.25,"confirmed"],
  ["kota_bekasi","10750","Industri makanan dan masakan olahan",6052861.25,"confirmed"],
  ["kota_bekasi","10801","Industri ransum makanan hewan",6052861.25,"confirmed"],
  ["kota_bekasi","10799","Industri produk makanan lainnya",6037878.92,"confirmed"],
  ["kabupaten_bekasi","10510","Industri pengolahan susu segar dan krim",5981990,"conflict"],
  ["kabupaten_bekasi","10510","Industri pengolahan susu segar dan krim",5898611.49,"conflict"],
  ["kabupaten_bekasi","10710","Industri produk roti dan kue",5981990,"confirmed"],
  ["kabupaten_bekasi","10750","Industri makanan dan masakan olahan",5981990,"confirmed"],
  ["kabupaten_bekasi","10771","Industri kecap",5981990,"confirmed"],
  ["kabupaten_bekasi","10801","Industri ransum makanan hewan",5898611.49,"below_umk_conflict"],
  ["kabupaten_bandung_barat","10510","Industri pengolahan susu segar dan krim",4002665.03,"confirmed"],
  ["kabupaten_bandung_barat","10590","Industri pengolahan produk susu lainnya",4002665.03,"confirmed"],
  ["kabupaten_bandung_barat","10740","Industri makaroni dan mi",4002665.03,"confirmed"],
  ["kabupaten_bandung_barat","10791","Industri makanan bayi",4002665.03,"confirmed"],
  ["kabupaten_bandung_barat","46322","Perdagangan besar daging ayam dan daging ayam olahan",4002665.03,"confirmed"],
  ["kabupaten_subang","01468","Pembibitan ayam ras",3907759,"confirmed"],
  ["kabupaten_subang","01461","Budidaya ayam ras pedaging",3907759,"confirmed"],
  ["kabupaten_subang","10633","Industri tepung beras dan tepung jagung",4145339,"confirmed"],
  ["kabupaten_subang","10621","Industri pati ubi kayu",4145339,"confirmed"],
  ["kabupaten_subang","10740","Industri makaroni dan mi",4145339,"confirmed"],
  ["kabupaten_sukabumi","01441","Peternakan unggas",4023522.30,"confirmed"],
  ["kabupaten_sukabumi","10510","Industri pengolahan susu segar dan krim",4023522.30,"confirmed"]
 ].map(([regionId,kbliCode,sectorName,amountRp,resolutionStatus])=>Object.freeze({year:2026,regionId,kbliCode,sectorName,amountRp,resolutionStatus,sourceId:"JABAR-UMSK-2026-REVISED",sourceUrl:"https://jdih.jabarprov.go.id/page/eksekusi_download/32/2026KEPGUB32675.pdf",runtimeEligible:false})).concat([
  ["kota_bekasi","10801","Industri ransum pakan hewan",6515698,"secondary_copy_pending_primary_attachment"],
  ["kota_bekasi","10750","Industri makanan dan masakan olahan",6515698,"secondary_copy_pending_primary_attachment"],
  ["kabupaten_bekasi","10801","Industri ransum pakan hewan",6311284,"below_umk_conflict"],
  ["kabupaten_subang","01461","Budidaya ayam ras pedaging",4103147,"secondary_copy_pending_primary_attachment"],
  ["kabupaten_subang","01468","Pembibitan ayam ras",4103147,"secondary_copy_pending_primary_attachment"],
  ["kabupaten_sukabumi","01468","Pembibitan ayam ras",4240038,"secondary_copy_pending_primary_attachment"],
  ["kabupaten_cianjur","01468","Pembibitan ayam ras",3783000,"secondary_copy_pending_primary_attachment"]
 ].map(([regionId,kbliCode,sectorName,amountRp,resolutionStatus])=>Object.freeze({year:2027,regionId,kbliCode,sectorName,amountRp,resolutionStatus,sourceId:"JABAR-UMSK-2027-SECONDARY-COPY",sourceUrl:"https://ppid.jabarprov.go.id/pages/berita/1033",runtimeEligible:false}))));
 function sectoralWageBenchmark(regionId,kbliCode,year){
  const matches=SECTORAL_WAGE_BENCHMARKS.filter(item=>item.year===Number(year)&&item.regionId===String(regionId||"")&&item.kbliCode===String(kbliCode||""));
  if(!matches.length)return null;
  if(matches.length>1)return Object.freeze({status:"source_conflict",records:Object.freeze(matches),runtimeEligible:false});
  const row=matches[0],base=minimumWageBenchmark(regionId,year);
  if(row.resolutionStatus!=="confirmed")return Object.freeze({status:row.resolutionStatus,sectoral:row,baseMinimumWageReferenceRp:base?base.amountRp:null,runtimeEligible:false});
  return Object.freeze({status:"sectoral_reference_available",...row,baseMinimumWageReferenceRp:base?base.amountRp:null,runtimeEligible:false});
 }
 function ensure(){if(typeof S==="undefined"||!S)return; if(!Array.isArray(S.employees))S.employees=[];if(!S.finance)S.finance={debt:0,payablesPayroll:0};if(!Number.isFinite(S.finance.payablesPayroll))S.finance.payablesPayroll=0;}
 function hire(roleId){ensure();const role=ROLES.find(r=>r.id===roleId);if(!role)return {ok:false,message:"Peran tidak ditemukan."};if((Number(S.level)||1)<role.level)return {ok:false,message:"Peran ini terbuka mulai level "+role.level+"."};const gate=root.AgroProgression&&root.AgroProgression.status("staff",S);if(gate&&!gate.allowed)return {ok:false,message:"Fitur karyawan terkunci. "+gate.reason};if((Number(S.gold)||0)<role.dailyWage*3)return {ok:false,message:"Kas minimum untuk merekrut adalah tiga hari upah ("+money(role.dailyWage*3)+")."};const active=S.employees.filter(e=>e.active).length;if(active>=Math.max(1,Math.floor((S.level||1)/5)))return {ok:false,message:"Kapasitas karyawan level ini sudah penuh."};const employee={id:"emp-"+Date.now()+"-"+Math.floor(Math.random()*10000),role:role.id,name:role.name+" #"+(S.employees.length+1),dailyWage:role.dailyWage,hiredDay:S.day,active:true};S.employees.push(employee);if(typeof ledger==="function")ledger("SDM","Rekrut "+employee.name,0,{employeeId:employee.id,dailyWage:employee.dailyWage});if(typeof save==="function")save();return {ok:true,message:employee.name+" direkrut. Upah harian asumsi "+money(role.dailyWage)+"."};}
 function dismiss(id){ensure();const e=S.employees.find(x=>x.id===id&&x.active);if(!e)return {ok:false,message:"Karyawan aktif tidak ditemukan."};e.active=false;e.dismissedDay=S.day;if(typeof ledger==="function")ledger("SDM","Akhiri kontrak "+e.name,0,{employeeId:e.id});if(typeof save==="function")save();return {ok:true,message:e.name+" dinonaktifkan. Tidak ada upah baru setelah hari ini."};}
 function payroll(){ensure();const active=S.employees.filter(e=>e.active);let paid=0,unpaid=0;
  // Lunasi tunggakan gaji terlebih dahulu saat kas tersedia. Pelunasan mengurangi kas dan liabilitas, bukan beban baru.
  const arrears=Math.max(0,Number(S.finance.payablesPayroll)||0);
  const repayment=Math.min(Math.max(0,Number(S.gold)||0),arrears);
  if(repayment>0){S.gold-=repayment;S.finance.payablesPayroll=arrears-repayment;if(S.dayLog)S.dayLog.cashOut=(Number(S.dayLog.cashOut)||0)+repayment;if(typeof ledger==="function")ledger("PELUNASAN_UTANG_GAJI","Pelunasan tunggakan gaji",-repayment,{liabilityRepayment:true,amount:repayment,remaining:S.finance.payablesPayroll},{classification:"liability_repayment",debitAccount:"Utang Gaji",creditAccount:"Kas",debit:repayment,credit:repayment,basis:"cash",lines:[{account:"Utang Gaji",debit:repayment,credit:0},{account:"Kas",debit:0,credit:repayment}]});paid+=repayment;}
  active.forEach(e=>{const wage=Math.max(0,Number(e.dailyWage)||0);if((Number(S.gold)||0)>=wage){if(typeof spend==="function")spend("GAJI","Upah harian — "+e.name,wage,"labor",{employeeId:e.id});else S.gold-=wage;paid+=wage;}else{S.finance.payablesPayroll=(Number(S.finance.payablesPayroll)||0)+wage;unpaid+=wage;if(S.dayLog){S.dayLog.expense=(Number(S.dayLog.expense)||0)+wage;S.dayLog.labor=(Number(S.dayLog.labor)||0)+wage;}if(typeof ledger==="function")ledger("UTANG_GAJI","Upah belum terbayar — "+e.name,-wage,{employeeId:e.id,amount:wage,liabilityAccrued:true},{classification:"business_expense",debitAccount:"Beban Gaji",creditAccount:"Utang Gaji",debit:wage,credit:wage,basis:"noncash",lines:[{account:"Beban Gaji",debit:wage,credit:0},{account:"Utang Gaji",debit:0,credit:wage}]});}});return {paid,unpaid,count:active.length};}
 function money(n){return "Rp "+Math.round(n).toLocaleString("id-ID");}
 function render(){ensure();const list=document.getElementById("employee-list"),count=document.getElementById("staff"),wage=document.getElementById("staff-wages"),payable=document.getElementById("staff-payables"),controls=document.getElementById("staff-controls");if(!list)return;const active=S.employees.filter(e=>e.active);if(count)count.textContent=String(active.length);if(wage)wage.textContent=money(active.reduce((a,e)=>a+e.dailyWage,0))+"/hari";if(payable)payable.textContent=money(S.finance.payablesPayroll||0);list.innerHTML=active.length?active.map(e=>'<div class="staff-row"><span><b>'+escapeHtml(e.name)+'</b><br><small>'+escapeHtml(e.role)+' · '+money(e.dailyWage)+'/hari</small></span><button type="button" onclick="AgroStaff.dismissAndRefresh(\''+e.id+'\')">Nonaktifkan</button></div>').join(""):'<p class="muted">Belum ada karyawan aktif.</p>';if(controls)controls.innerHTML=ROLES.map(r=>'<button type="button" '+(S.level<r.level?'disabled':'')+' onclick="AgroStaff.hireAndRefresh(\''+r.id+'\')">Rekrut '+r.name+' · '+money(r.dailyWage)+'/hari (Lv '+r.level+')</button>').join(" "); }
 function escapeHtml(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
 root.AgroStaff={roles:ROLES,minimumWageBenchmarks:MINIMUM_WAGE_BENCHMARKS,sectoralWageBenchmarks:SECTORAL_WAGE_BENCHMARKS,minimumWageBenchmark,sectoralWageBenchmark,previewMinimumWageCompliance,previewThrEntitlement,previewOvertimeCost,previewEmployerPayrollCost,ensure,hire,dismiss,payroll,render,hireAndRefresh(id){const r=hire(id);if(typeof msg==="function")msg(r.message);render();return r;},dismissAndRefresh(id){const r=dismiss(id);if(typeof msg==="function")msg(r.message);render();return r;}};
})(typeof window!=="undefined"?window:this);
