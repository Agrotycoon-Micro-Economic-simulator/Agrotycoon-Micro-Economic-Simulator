const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const context=vm.createContext({console,Math,Number,String,Object,Array,Set,Map,JSON,Date});
context.window=context;
for(const file of ["js/commodities.js","js/market_engine.js","js/market_chain.js","js/market_prices.js","js/real_economic_data.js","js/market_reference.js"]){
 vm.runInContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),context,{filename:file});
}

test("researched market-stage observations are bound to the live 60-item catalog",()=>{
 const audit=context.AgroMarketReferences.audit();
 assert.equal(audit.catalogCount,60);
 assert.ok(audit.observationCount>0);
 assert.ok(audit.mappedObservationCount>0);
 assert.ok(audit.mappedCommodityCount>0);
 for(const id of ["kelapa","cabai_merah","jagung"]){
  assert.ok(context.MARKET_ENGINE.byId[id].marketReference);
  assert.equal(context.MARKET_ENGINE.byId[id].marketReference.referenceOnly,true);
 }
});

test("market reference bridge preserves market stages, source evidence and null gaps",()=>{
 const coconut=context.AgroMarketReferences.getObservations("kelapa");
 const direct=coconut.find(row=>row.stage==="direct");
 const producer=coconut.find(row=>row.stage==="producer");
 const processor=coconut.find(row=>row.stage==="processorPurchase");
 assert.equal(direct.value,13000);
 assert.equal(direct.evidenceStatus,"owner_verified_field_price");
 assert.equal(producer.value,3400);
 assert.equal(processor.value,null);
 assert.equal(context.AgroMarketReferences.getStageQuote("kelapa","processorPurchase"),null);
 assert.equal(context.AgroMarketReferences.getStageQuote("kelapa","direct"),null);
 assert.equal(context.AgroMarketReferences.getStageQuote("kelapa","direct",{includeOwnerVerified:true}).value,13000);
});

test("SIJAGUNG corn procurement is bridged as a distinct historical feedmill purchase stage",()=>{
 const rows=context.AgroMarketReferences.getObservations("jagung","processorPurchase").filter(row=>row.period==="2026-09");
 assert.equal(rows.length,5);
 const national=rows.find(row=>row.geography==="Indonesia");
 assert.equal(national.value,7191);
 assert.equal(national.unit,"Rp/kg");
 assert.equal(national.period,"2026-09");
 assert.equal(national.evidenceStatus,"official_historical_observation");
 assert.equal(national.geographyLevel,"national");
 const jawa=rows.find(row=>row.geography==="Jawa");
 assert.equal(jawa.value,7229);
 assert.equal(jawa.geographyLevel,"source_region_group");
 assert.equal(jawa.moistureContentPct,14);
 assert.equal(context.AgroMarketReferences.getStageQuote("jagung","processorPurchase"),null);
 assert.equal(context.AgroMarketReferences.getStageQuote("jagung","processorPurchase",{includeHistorical:true}).value,7191);
 assert.ok(context.AgroMarketReferences.audit().stageCounts.processorPurchase>=5);
 assert.equal(context.MARKET_ENGINE.getPrice("jagung"),5992,"feedmill quote must not overwrite the endogenous game price");
});

test("BPS 2024 aquaculture producer prices are exposed for four fish without overwriting endogenous game prices",()=>{
 const expected={lele:29309,nila:35576,gurami:50700,patin:27227};
 for(const [id,price] of Object.entries(expected)){
  const rows=context.AgroMarketReferences.getObservations(id,"producer");
  const row=rows.find(x=>x.period==="2024"&&x.qualityStatus==="official_bps_annual_average");
  assert.ok(row,id);
  assert.equal(row.value,price);
  assert.equal(row.unit,"Rp/kg");
  assert.equal(row.evidenceStatus,"official_historical_observation");
  assert.equal(context.AgroMarketReferences.getStageQuote(id,"producer"),null);
  assert.ok(context.AgroMarketReferences.getStageQuote(id,"producer",{includeHistorical:true}));
  assert.notEqual(context.MARKET_ENGINE.getPrice(id),price,
    "historical producer price must not replace endogenous game price");
 }
 const lele=context.AgroMarketReferences.getObservations("lele","producer").find(x=>x.period==="2024");
 assert.equal(lele.sourceUrl,"https://www.bps.go.id/id/publication/2025/04/22/a193ac1aa4e9cb09fbd82001/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2024.html");
 const leleJan=context.AgroMarketReferences.getObservations("lele","producer").find(x=>x.period==="2024-01");
 const leleDec=context.AgroMarketReferences.getObservations("lele","producer").find(x=>x.period==="2024-12");
 assert.equal(leleJan.value,29050);
 assert.equal(leleDec.value,29338);
 assert.equal(leleJan.frequency,"monthly");
 assert.equal(leleJan.qualityStatus,"official_bps_monthly_national_price");
 const patinRows=context.AgroMarketReferences.getObservations("patin","producer");
 assert.ok(patinRows.some(x=>x.period==="2024"&&x.value===27227));
 assert.equal(patinRows.some(x=>x.period==="2024-01"),false,
   "patin monthly series was not transcribed; only the published annual average is included");
});

test("BPS 2024 horticulture producer price references retain original physical units",()=>{
 const expected={
  sawi:{value:857528,unit:"Rp/100 kg"},
  alpukat:{value:1548425,unit:"Rp/100 kg"},
  durian:{value:333870,unit:"Rp/10 buah"},
  melon:{value:936665,unit:"Rp/100 kg"},
  nanas:{value:118907,unit:"Rp/10 buah"}
 };
 for(const [id,expectedRow] of Object.entries(expected)){
  const row=context.AgroMarketReferences.getObservations(id,"producer").find(x=>x.period==="2024"&&x.qualityStatus==="official_bps_producer_price_annual_average");
  assert.ok(row,id);
  assert.equal(row.value,expectedRow.value);
  assert.equal(row.unit,expectedRow.unit);
  assert.equal(row.evidenceStatus,"official_historical_observation");
  assert.equal(context.AgroMarketReferences.getStageQuote(id,"producer"),null);
 }
 assert.equal(context.AgroMarketReferences.getObservations("nanas","producer").find(x=>x.period==="2024").unit,"Rp/10 buah",
  "pineapple quote per 10 fruits must not be converted to Rp/kg without fruit weight");
});

test("regional and stage-specific price observations remain distinct and historical-only",()=>{
 const ginger=context.AgroMarketReferences.getObservations("jahe","wholesale");
 assert.equal(ginger.length,13);
 assert.equal(ginger.find(x=>x.period==="2024-01").value,19589);
 assert.equal(ginger.find(x=>x.period==="2024-12").value,22839);
 assert.equal(ginger.find(x=>x.period==="2025-01").value,23839);
 assert.equal(ginger[0].unit,"Rp/kg");
 assert.equal(ginger[0].geography,"Pasar Induk Kramat Jati, Jakarta");
 assert.equal(context.AgroMarketReferences.getStageQuote("jahe","wholesale"),null);
 const turmeric=context.AgroMarketReferences.getObservations("kunyit","wholesale");
 assert.equal(turmeric.find(x=>x.period==="2024-01").value,7011);
 assert.equal(turmeric.find(x=>x.period==="2025-01").value,8484);
 const vanilla=context.AgroMarketReferences.getObservations("vanili","wholesale");
 assert.equal(vanilla.find(x=>x.period==="2024-01").value,494036);
 assert.equal(vanilla.find(x=>x.period==="2024-12").value,448097);
 const galangal=context.AgroMarketReferences.getObservations("lengkuas","producer").find(x=>x.period==="2024");
 assert.equal(galangal.value,2500);
 assert.equal(galangal.geography,"Kabupaten Ponorogo, Jawa Timur");
 const sugarcane=context.AgroMarketReferences.getObservations("tebu","producer").find(x=>x.period==="2024");
 assert.equal(sugarcane.value,630);
 const tobacco=context.AgroMarketReferences.getObservations("tembakau","producer").filter(x=>x.period==="2024");
 assert.equal(tobacco.length,2);
 assert.deepEqual(tobacco.map(x=>x.value).sort((a,b)=>a-b),[53000,75000]);
 const milk=context.AgroMarketReferences.getObservations("sapi_perah","producer");
 assert.equal(milk.length,17);
 assert.ok(milk.some(x=>x.value===7783&&x.unit==="Rp/litre"));
 assert.ok(milk.some(x=>x.value===15000));
 assert.ok(milk.some(x=>x.value===10000));
 assert.equal(context.AgroMarketReferences.getStageQuote("sapi_perah","producer"),null);
});

test("tea, sheep, mushroom and strawberry prices retain their source market stage and geography",()=>{
 const tea=context.AgroMarketReferences.getObservations("teh","wholesale");
 assert.equal(tea.find(x=>x.period==="2025").value,17109);
 assert.equal(tea.find(x=>x.period==="2024").value,18096);
 assert.equal(tea.find(x=>x.period==="2022").value,53430,
   "published 2022 tea price spike must not be smoothed");
 assert.equal(tea[0].unit,"Rp/kg");
 const sheep=context.AgroMarketReferences.getObservations("domba","producer");
 assert.equal(sheep.length,5);
 assert.ok(sheep.every(x=>x.value===50000&&x.unit==="Rp/kgBH"));
 assert.equal(sheep.find(x=>x.period==="2026-12-23").value,50000);
 assert.equal(context.AgroMarketReferences.getStageQuote("domba","producer"),null);
 const mushrooms=context.AgroMarketReferences.getObservations("jamur_tiram","producer");
 assert.equal(mushrooms.length,5);
 assert.ok(mushrooms.some(x=>x.value===14000&&x.geography==="Cianjur, Jawa Barat"));
 assert.ok(mushrooms.some(x=>x.value===11500&&x.geography==="Cianjur, Jawa Barat"));
 assert.ok(mushrooms.some(x=>x.value===13000&&x.geography==="Banyuwangi, Jawa Timur"));
 assert.ok(mushrooms.some(x=>x.value===12000&&x.geography==="Pati, Jawa Tengah"));
 const strawberry=context.AgroMarketReferences.getObservations("stroberi","producer");
 assert.equal(strawberry.length,1);
 assert.equal(strawberry[0].value,60000);
 assert.equal(strawberry[0].unit,"Rp/kg");
 assert.equal(strawberry[0].geography,"Kabupaten Bandung, Jawa Barat");
});

test("final three commodity price references preserve local product form and event scope",()=>{
 const cotton=context.AgroMarketReferences.getObservations("kapas","producer");
 assert.equal(cotton.length,1);
 assert.equal(cotton[0].value,15000);
 assert.equal(cotton[0].unit,"Rp/kg");
 assert.equal(cotton[0].geography,"Gumesa, Kabupaten Lombok Barat, Nusa Tenggara Barat");
 const lemongrass=context.AgroMarketReferences.getObservations("serai","retail");
 assert.equal(lemongrass.length,2);
 assert.ok(lemongrass.some(x=>x.value===10000&&x.quoteType==="usual_local_reference"));
 assert.ok(lemongrass.some(x=>x.value===15000&&x.quoteType==="event_price"));
 assert.ok(lemongrass.every(x=>x.geography==="Panton Labu, Kabupaten Aceh Timur, Aceh"));
 const honey=context.AgroMarketReferences.getObservations("madu","producer");
 assert.equal(honey.length,2);
 assert.ok(honey.some(x=>x.value===300000&&x.unit==="Rp/litre"&&x.productForm==="madu linot / stingless bee honey"));
 assert.ok(honey.some(x=>x.value===250000&&x.unit==="Rp/kg"&&x.productForm==="madu hutan"));
 assert.equal(context.AgroMarketReferences.getStageQuote("madu","producer"),null);
});

test("historical and game-parameter observations cannot silently become current producer quotes",()=>{
 const latestCorn=context.AgroMarketReferences.getStageQuote("jagung","producer");
 assert.ok(latestCorn);
 assert.equal(latestCorn.evidenceStatus,"official_observation");
 const historical=context.AgroMarketReferences.getObservations("jagung","wholesale");
 assert.ok(historical.some(row=>row.evidenceStatus==="official_historical_observation"));
 assert.equal(context.AgroMarketReferences.getStageQuote("jagung","wholesale"),null);
 assert.ok(context.AgroMarketReferences.getStageQuote("jagung","wholesale",{includeHistorical:true}));
});

test("binding reference datasets never overwrite endogenous market prices or convert inventory",()=>{
 const before=Object.fromEntries(context.MARKET_ENGINE.catalog.map(item=>[item.id,item.marketPrice]));
 const audit=context.AgroMarketReferences.audit();
 assert.equal(audit.dynamicPricesOverwritten,false);
 assert.equal(audit.inventoryConverted,false);
 context.AgroMarketReferences.refresh();
 for(const item of context.MARKET_ENGINE.catalog)assert.equal(item.marketPrice,before[item.id]);
 assert.ok(context.MARKET_PRICE_DATA.rows.length>0);
});

test("official price snapshots retain exact source-unit normalization only when the registry unit matches",()=>{
 const corn=context.AgroMarketReferences.getObservations("jagung","producer");
 const source=corn.find(row=>row.source&&row.source.includes("Badan Pangan Nasional"));
 assert.ok(source);
 assert.equal(source.unit,"Rp/kg");
 if(source.normalizationStatus==="exact_source_transaction_unit_conversion"){
  assert.equal(source.normalizedUnit,"Rp/kg");
  assert.ok(Number.isFinite(source.normalizedPricePerKg));
 }
});


test("regional Bapanas and SIMPONI price observations are queryable without geographic leakage",()=>{
 const regional=context.AgroMarketReferences.getRegionalObservations("jagung","producer");
 assert.equal(regional.length,43);
 assert.ok(regional.some(row=>row.geography==="lampung"&&row.value===6327));
 assert.equal(context.AgroMarketReferences.getStageQuote("sapi_potong","producer"),null);
 const lampung=context.AgroMarketReferences.getStageQuote("sapi_potong","producer",{geography:"Lampung",includeHistorical:true});
 assert.equal(lampung.value,57029);
 assert.equal(lampung.unit,"Rp/kg berat hidup");
 assert.equal(context.AgroMarketReferences.getStageQuote("bawang_merah","retailConsumer"),null);
 assert.equal(context.AgroMarketReferences.getStageQuote("bawang_merah","retailConsumer",{includeHistorical:true}).value,41597);
});

test("missing Bapanas regional price cells have opt-in derived nearest-region references with provenance",()=>{
 const audit=context.AgroMarketReferences.audit();
 assert.equal(audit.derivedRegionalFallbackCount,6);
 assert.equal(context.AgroMarketReferences.getStageQuote("jagung","producer",{geography:"dki-jakarta",includeHistorical:true}),null);
 const jakarta=context.AgroMarketReferences.getStageQuote("jagung","producer",{geography:"dki-jakarta",includeHistorical:true,includeDerived:true});
 assert.equal(jakarta.value,5707);
 assert.equal(jakarta.evidenceStatus,"derived_regional_fallback");
 assert.equal(jakarta.referenceProvince,"jawa-barat");
 assert.equal(jakarta.markupAppliedPct,0);
 assert.equal(jakarta.markupCapPct,30);
 const northKalimantan=context.AgroMarketReferences.getStageQuote("jagung","producer",{geography:"kalimantan-utara",includeHistorical:true,includeDerived:true});
 assert.equal(northKalimantan.value,7564);
 assert.equal(northKalimantan.referenceProvince,"kalimantan-timur");
 const papuaSoy=context.AgroMarketReferences.getStageQuote("kedelai","retailConsumer",{geography:"papua-pegunungan",includeHistorical:true,includeDerived:true});
 assert.equal(papuaSoy.value,11958);
 assert.equal(papuaSoy.referenceProvince,"papua-tengah");
 assert.ok(context.AgroMarketReferences.getObservations("jagung","producer","dki-jakarta").some(row=>row.value===null&&row.period==="2025"&&row.evidenceStatus==="official_historical_observation"));
});

test("source identifiers without exact catalog identity remain external rather than being falsely merged",()=>{
 const coconut=context.AgroMarketReferences.getExternalObservations("kelapa_belum_dikupas","producer");
 assert.ok(coconut.length>=20);
 assert.equal(context.AgroMarketReferences.getObservations("kelapa").some(row=>row.source&&row.source.includes("Outlook Komoditas Perkebunan Kelapa")),false);
 const audit=context.AgroMarketReferences.audit();
 assert.ok(audit.externalObservationCount>=20);
 assert.ok(audit.unmatchedSourceIds.includes("kelapa_belum_dikupas"));
});

test("fertilizer and feed prices are exposed as dated HPP references, not applied as automatic costs",()=>{
 const inputs=context.AgroMarketReferences.getInputCostReferences();
 assert.equal(inputs.length,8);
 assert.ok(inputs.some(row=>row.category==="fertilizer"&&row.eligibility==="eligible_recipients_only"));
 const feed=inputs.find(row=>row.category==="feed"&&row.item==="Pakan broiler");
 assert.ok(feed);
 assert.equal(feed.displayedValue,8688);
 assert.equal(feed.pricePerKg,null,"SPORA price must not be normalized to Rp/kg when the accessible dashboard omits its unit");
 assert.equal(feed.unit,null);
 assert.equal(feed.runtimeUse,"blocked_missing_explicit_unit");
 const fertilizer=inputs.find(row=>row.category==="fertilizer"&&row.item==="Urea");
 assert.equal(fertilizer.pricePerKg,1800);
 assert.equal(fertilizer.unit,"Rp/kg");
 assert.ok(inputs.every(row=>["reference_only_not_applied_to_hpp","blocked_missing_explicit_unit"].includes(row.runtimeUse)));
});

test("official toll tariffs are exposed as route-specific logistics references without invented trip costs",()=>{
 const tariffs=context.AgroMarketReferences.getTransportCostReferences({road:"Tangerang–Merak",entry:"Cilegon Barat",exit:"Serang Barat"});
 assert.equal(tariffs.length,1);
 assert.deepEqual({...tariffs[0].tariffs},{classI:15500,classIIandIII:24000,classIVandV:31000});
 assert.equal(tariffs[0].unit,"IDR/trip");
 assert.equal(tariffs[0].decision,"KEPMEN PUPR 176/KPTS/M/2025");
 assert.equal(tariffs[0].runtimeUse,"reference_only_not_applied_to_logistics_cost");
 assert.equal(context.AgroMarketReferences.audit().transportCostReferencesApplied,false);
 assert.equal(context.AgroMarketReferences.audit().farthestTollTariffsApplied,false);
 const farthest=context.AgroMarketReferences.getFarthestTollTariffs();
 assert.equal(farthest.length,32);
 const belmera=farthest.find(row=>row.road==="Belawan–Medan–Tanjung Morawa (Belmera)");
 assert.deepEqual([belmera.classI,belmera.classII,belmera.classIII,belmera.classIV,belmera.classV],[9000,11000,16000,23000,23000]);
 const bali=farthest.find(row=>row.road.startsWith("Bali Mandara"));
 assert.equal(bali.classVI,5500);
 const bogor=context.AgroMarketReferences.getTransportCostReferences({road:"Bogor Ring Road Seksi I–IIIA"});
 assert.deepEqual([bogor[0].tariffs.classI,bogor[0].tariffs.classIIandIII,bogor[0].tariffs.classIVandV],[16000,24000,31500]);
 assert.equal(bogor[0].sourceUrl,"https://investor.jasamarga.com/newsroom/PT_Jasa_Marga_%28Persero%29_Tbk_30_September_2026_%281%29.pdf");
 assert.equal(context.AgroMarketReferences.getTransportCostReferences({road:"Pondok Aren–Bintaro Viaduct–Ulujami"}).length,0);
 assert.equal(context.REAL_ECONOMIC_DATA.tollTariffConflicts[0].status,"different_published_route_scope_or_table_conflict");
});
test("explicit route toll calculation applies official vehicle-class tariff and trip count",()=>{
 const segment={road:"Tangerang–Merak",entry:"Cilegon Barat",exit:"Serang Barat"};
 const result=context.AgroMarketReferences.calculateTollCost([segment],"I",2);
 assert.equal(result.ok,true);
 assert.equal(result.total,31000);
 assert.equal(result.currency,"IDR");
 assert.equal(result.scope,"toll_only_excludes_fuel_driver_loading_distance_and_non_toll_costs");
 assert.equal(context.AgroMarketReferences.calculateTollCost([segment],"II",2).total,48000);
 assert.equal(context.AgroMarketReferences.calculateTollCost([{road:"Unknown",entry:"A",exit:"B"}],"I",1).ok,false);
 assert.equal(context.AgroMarketReferences.calculateTollCost([segment],"VI",1).reason,"unsupported_vehicle_class");
 assert.equal(context.AgroMarketReferences.calculateTollCost([segment],"I",0).reason,"positive_integer_trip_count_required");
});

console.log("PASS: runtime market reference binding contracts.");

test("official BPJT tariff references expand to dated route records with route-specific sources",()=>{
 const jambi=context.AgroMarketReferences.getTransportCostReferences({road:"Betung–Tempino–Jambi Seksi 3"});
 assert.equal(jambi.length,3);
 assert.deepEqual({...jambi[0].tariffs},{classI:51500,classIIandIII:77000,classIVandV:102500});
 assert.equal(jambi[0].decision,"KEPMEN PU 7427/KPTS/Mn/2026");
 assert.equal(jambi[0].sourceUrl,"https://bpjt.pu.go.id/tarif-tol-betung-tempino-jambi-seksi-3-bayung-lencir-simpang-ness-pijoan-resmi-berlaku-21-agustus-2026/");
 const jabo=context.AgroMarketReferences.getTransportCostReferences({road:"Jakarta–Bogor–Ciawi"});
 assert.equal(jabo.length,1);
 assert.equal(jabo[0].sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Jabodetabek.pdf");
 const sixRuas=context.AgroMarketReferences.getTransportCostReferences({road:"6 Ruas Dalam Kota Jakarta Seksi A (Kelapa Gading–Pulo Gebang)"});
 assert.equal(sixRuas.length,1);
 const pulogebang=sixRuas[0];
 assert.deepEqual([pulogebang.tariffs.classI,pulogebang.tariffs.classIIandIII,pulogebang.tariffs.classIVandV],[22000,33000,44000]);
 assert.equal(pulogebang.decision,"KEPMEN PUPR 544/KPTS/M/2024");
 const serpongBalaraja=context.AgroMarketReferences.getTransportCostReferences({road:"Serpong–Balaraja Seksi 1 (Serpong–SS Legok)"});
 assert.equal(serpongBalaraja.length,1);
 assert.deepEqual([serpongBalaraja[0].tariffs.classI,serpongBalaraja[0].tariffs.classIIandIII,serpongBalaraja[0].tariffs.classIVandV],[6000,9000,12500]);
 assert.equal(serpongBalaraja[0].decision,"KEPMEN PUPR 2808/KPTS/M/2024");
 const section1b=context.AgroMarketReferences.getTransportCostReferences({road:"Serpong–Balaraja Seksi 1B (SS CBD–Legok)"});
 assert.equal(section1b.length,1);
 assert.deepEqual([section1b[0].tariffs.classI,section1b[0].tariffs.classIIandIII,section1b[0].tariffs.classIVandV],[7000,11000,14500]);
 assert.equal(section1b[0].source,"PT Trans Bumi Serbaraja");
 assert.equal(section1b[0].sourceUrl,"https://serbaraja.sinarmasland.com/");
 assert.equal(section1b[0].decision,"KEPMEN PUPR 2808/KPTS/M/2024");
 assert.equal(context.AgroMarketReferences.getTransportCostReferences().length,186);
 const nonTrans=context.AgroMarketReferences.getTransportCostReferences({road:"Padalarang–Cileunyi",entry:"Pasteur",exit:"Kopo"});
 assert.equal(nonTrans.length,1);
 assert.deepEqual({...nonTrans[0].tariffs},{classI:5500,classIIandIII:9000,classIVandV:12500});
 assert.equal(nonTrans[0].sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Non-Trans.pdf");
 const batang=context.AgroMarketReferences.getTransportCostReferences({road:"Batang–Semarang"});
 assert.equal(batang.length,1);
 assert.equal(batang[0].tariffs.classI,144500);
 assert.equal(batang[0].tariffs.classIIandIII,216500);
 assert.equal(batang[0].tariffs.classIVandV,289000);
 assert.equal(batang[0].decision,"KEPMEN PU 18/KPTS/M/2026");
 assert.equal(batang[0].sourceUrl,"https://investor.jasamarga.com/newsroom/PT_Jasa_Marga_%28Persero%29_Tbk_30_September_2026_%281%29.pdf");
 assert.ok(context.AgroMarketReferences.getTransportCostReferences().every(row=>row.entry&&row.exit&&row.sourceUrl&&row.decision));
 assert.equal(context.AgroMarketReferences.audit().transportCostReferencesApplied,false);
});

test("BPJT Trans Sumatera selected route pairs retain exact fares, decisions and source",()=>{
 const palembang=context.AgroMarketReferences.getTransportCostReferences({road:"Palembang-Indralaya"});
 assert.equal(palembang.length,7);
 const indralaya=palembang.find(row=>row.entry==="Indralaya"&&row.exit==="Palembang");
 assert.deepEqual([indralaya.tariffs.classI,indralaya.tariffs.classIIandIII,indralaya.tariffs.classIVandV],[27000,40500,54000]);
 assert.equal(indralaya.decision,"KEPMEN PUPR 414/KPTS/M/2024");
 const medan=context.AgroMarketReferences.getTransportCostReferences({road:"Medan-Binjai"});
 assert.equal(medan.length,18);
 const binjai=medan.find(row=>row.entry==="Tanjung Mulia"&&row.exit==="Binjai");
 assert.deepEqual([binjai.tariffs.classI,binjai.tariffs.classIIandIII,binjai.tariffs.classIVandV],[27500,41000,55000]);
 assert.equal(binjai.decision,"KEPMEN PUPR 684/KPTS/M/2025");
 const pekanbaru=context.AgroMarketReferences.getTransportCostReferences({road:"Pekanbaru-Dumai"});
 assert.equal(pekanbaru.length,12);
 const dumai=pekanbaru.find(row=>row.entry==="Petapahan / Kandis Selatan"&&row.exit==="Dumai");
 assert.deepEqual([dumai.tariffs.classI,dumai.tariffs.classIIandIII,dumai.tariffs.classIVandV],[124500,187000,249000]);
 assert.equal(dumai.decision,"KEPMEN PUPR 415/KPTS/M/2024");
 assert.equal(dumai.sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransSumatera.pdf");
 const cost=context.AgroMarketReferences.calculateTollCost([{road:"Palembang-Indralaya",entry:"Indralaya",exit:"Palembang"}],"I",2);
 assert.equal(cost.total,54000);
});

test("BPJT Jabodetabek and Non-Trans toll rows preserve official origin-destination fares",()=>{
 const cbk=context.AgroMarketReferences.getTransportCostReferences({road:"Cengkareng–Batu Ceper–Kunciran"});
 assert.equal(cbk.length,10);
 const benda=cbk.find(row=>row.entry==="Benda Utama"&&row.exit==="JC Kunciran");
 assert.deepEqual([benda.tariffs.classI,benda.tariffs.classIIandIII,benda.tariffs.classIVandV],[22500,33500,45000]);
 assert.equal(benda.decision,"KEPMEN PUPR 1982/KPTS/M/2023");
 assert.equal(benda.sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-Jabodetabek.pdf");
 const cibitung=context.AgroMarketReferences.getTransportCostReferences({road:"Cibitung–Cilincing Seksi 2–3"});
 assert.equal(cibitung.length,9);
 const tarumajaya=cibitung.find(row=>row.entry==="Cibitung"&&row.exit==="Tarumajaya");
 assert.deepEqual([tarumajaya.tariffs.classI,tarumajaya.tariffs.classIIandIII,tarumajaya.tariffs.classIVandV],[54000,81000,107500]);
 const gresik=context.AgroMarketReferences.getTransportCostReferences({road:"Surabaya–Gresik"});
 assert.equal(gresik.length,15);
 const dupak=gresik.find(row=>row.entry==="Dupak"&&row.exit==="Manyar");
 assert.deepEqual([dupak.tariffs.classI,dupak.tariffs.classIIandIII,dupak.tariffs.classIVandV],[27500,41000,54500]);
 const padalarang=context.AgroMarketReferences.getTransportCostReferences({road:"Cikampek–Padalarang"});
 assert.equal(padalarang.length,10);
 const waru=context.AgroMarketReferences.getTransportCostReferences({road:"Simpang Susun Waru–Bandara Juanda"});
 assert.equal(waru.length,1);
 const toll=context.AgroMarketReferences.calculateTollCost([{road:"Cengkareng–Batu Ceper–Kunciran",entry:"Benda Utama",exit:"JC Kunciran"}],"I",1);
 assert.equal(toll.total,22500);
 assert.equal(context.AgroMarketReferences.getTransportCostReferences().length,186);
});

test("BPJT Trans Sulawesi and Trans Kalimantan route matrices are integrated with source and decision metadata",()=>{
 const sulawesi=context.AgroMarketReferences.getTransportCostReferences({road:"Manado–Bitung"});
 assert.equal(sulawesi.length,7);
 const manado=sulawesi.find(row=>row.entry==="Manado"&&row.exit==="Bitung");
 assert.deepEqual([manado.tariffs.classI,manado.tariffs.classIIandIII,manado.tariffs.classIVandV],[49000,74000,98500]);
 assert.equal(manado.decision,"KEPMEN PUPR 3035/KPTS/M/2024");
 assert.equal(manado.sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransSulawesi.pdf");
 assert.equal(manado.sourceKey,"bpjtSulawesi");
 assert.equal(manado.effectiveFrom,null);
 const makassar=context.AgroMarketReferences.getTransportCostReferences({road:"Makassar Seksi IV"});
 assert.equal(makassar.length,5);
 assert.ok(makassar.every(row=>row.sourceUrl&&row.decision));
 const kalimantan=context.AgroMarketReferences.getTransportCostReferences({road:"Balikpapan–Samarinda"});
 assert.equal(kalimantan.length,18);
 const manggar=kalimantan.find(row=>row.entry==="Manggar"&&row.exit==="Simpang Jembatan Mahkota 2");
 assert.deepEqual([manggar.tariffs.classI,manggar.tariffs.classIIandIII,manggar.tariffs.classIVandV],[146500,219500,293000]);
 assert.equal(manggar.decision,"KEPMEN PUPR 398/KPTS/M/2023");
 assert.equal(manggar.sourceUrl,"https://bpjt.pu.go.id/wp-content/uploads/Tarif-Tol-TransKalimantan.pdf");
 assert.equal(manggar.sourceKey,"bpjtKalimantan");
 assert.equal(context.getRealTollFare({road:"Balikpapan–Samarinda",entry:"Manggar",exit:"Karang Joang"},1).source.publisher,"BPJT Kementerian PU");
 const toll=context.AgroMarketReferences.calculateTollCost([{road:"Balikpapan–Samarinda",entry:"Manggar",exit:"Karang Joang"}],"I",2);
 assert.equal(toll.ok,true);
 assert.equal(toll.total,32000);
 assert.equal(context.AgroMarketReferences.getTransportCostReferences().length,186);
});

test("derived per-capita demand estimates carry formulas and do not masquerade as official balance totals",()=>{
 const rice=context.REAL_ECONOMIC_DATA.riceNationalFoodDemand.derivedPerCapitaConsumptionEstimateTon;
 assert.equal(rice.value,26196813.48);
 assert.match(rice.status,/derived/);
 assert.match(rice.scope,/not comprehensive/);
 const maize=context.REAL_ECONOMIC_DATA.maizeNationalDemand.derivedDirectHouseholdConsumptionEstimateTon;
 assert.equal(maize.value,426658.2);
 assert.match(maize.status,/derived/);
 assert.equal(context.REAL_ECONOMIC_DATA.maizeNationalDemand.directHouseholdConsumptionTonnage,null);
 assert.equal(context.REAL_ECONOMIC_DATA.maizeNationalBalanceEstimate2025,null);
 assert.equal(context.REAL_ECONOMIC_DATA.riceNationalFoodDemand.nationalAnnualConsumptionEstimateTon,null);
 assert.ok(context.REAL_ECONOMIC_DATA.missingDataRegister.length>=5);
});

test("provisional 2025 BPS maize production covers all provinces without mixing provisional and final series",()=>{
 const d=context.REAL_ECONOMIC_DATA.maizeProvincialProduction2025Provisional;
 const values=Object.values(d.records);
 assert.equal(values.length,38);
 assert.equal(values.filter(Number.isFinite).length,37);
 assert.equal(values.reduce((sum,value)=>sum+(Number.isFinite(value)?value:0),0),16501556);
 assert.equal(d.records["dki-jakarta"],null);
 assert.equal(d.status,"official_provisional_not_final");
 assert.equal(d.moisturePct,14);
 assert.notEqual(d.nationalTotalTon,context.REAL_ECONOMIC_DATA.maizeProduction2025.productionAt14MoistureTon);
 assert.equal(context.REAL_ECONOMIC_DATA.maizeProvincialProduction2025Partial.coverage.verifiedProvinceCount,2);
});


test("Pertamina December 2026 fuel price snapshot covers 38 provinces with dated secondary-source provenance",()=>{
 const snapshot=context.REAL_ECONOMIC_DATA.fuelPriceSnapshots;
 assert.equal(snapshot.period,"2026-12-08");
 const provinces=snapshot.records.flatMap(row=>row.provinces||[]);
 assert.equal(provinces.length,38);
 assert.equal(new Set(provinces).size,38);
 const java=snapshot.records.find(row=>row.provinces.includes("DKI Jakarta"));
 assert.deepEqual([java.prices.pertalite,java.prices.biosolar,java.prices.dexlite,java.prices.pertaminaDex],[10000,6800,23700,25200]);
 const ntt=snapshot.records.find(row=>row.provinces.includes("Nusa Tenggara Timur"));
 assert.equal(ntt.provinceOverrides["Nusa Tenggara Timur"].biosolarNonsubsidi,23600);
 const source=context.REAL_ECONOMIC_DATA.sources[snapshot.sourceKey];
 assert.equal(source.qualityStatus,"secondary_report_of_official_pertamina_price_list");
 assert.equal(source.primarySourceUrl,"https://pertaminapatraniaga.com/page/harga-terbaru-bbm");
 assert.equal(snapshot.coverageStatus,"secondary_report_of_official_pertamina_price_list_not_live_api");
});


test("BPS Indikator Pertanian 2024 adds 2022–2023 fish producer-price history without changing game prices",()=>{
 const expected={
  lele:{2022:25470,2023:27794},
  nila:{2022:33475,2023:33775},
  patin:{2022:31786,2023:28635},
  gurami:{2022:48482,2023:52032}
 };
 for(const [id,years] of Object.entries(expected)){
  const before=context.MARKET_ENGINE.getPrice(id);
  const rows=context.AgroMarketReferences.getObservations(id,"producer");
  for(const [period,value] of Object.entries(years)){
   const row=rows.find(x=>x.period===period&&x.sourceId==="BPS-INDIKATOR-PERTANIAN-2024-PRODUCER-PRICE-SERIES");
   assert.ok(row,id+" "+period);
   assert.equal(row.value,value);
   assert.equal(row.unit,"Rp/kg");
   assert.equal(row.evidenceStatus,"official_historical_observation");
   assert.equal(row.geographyLevel,"national");
  }
  assert.equal(context.AgroMarketReferences.getStageQuote(id,"producer"),null,"historical series must not become a current quote");
  assert.ok(context.AgroMarketReferences.getStageQuote(id,"producer",{includeHistorical:true}));
  assert.equal(context.MARKET_ENGINE.getPrice(id),before,"historical producer prices must not overwrite game prices");
 }
});