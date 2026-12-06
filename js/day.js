function startSleep(){
 console.log('startSleep dipanggil');
 if(!el('warung-scene').classList.contains('hidden'))closeScene(true);
 const steps=['Merekap transaksi warung...','Belanja kebutuhan harian otomatis...','Memproses cuaca besok...','Memotong biaya hidup...','Menyusun laporan harian...'];
 const ov=el('progress');
 if(!ov){console.error('progress overlay tidak ada!');return;}
 ov.classList.remove('hidden');
 let i=0;
 el('bar-fill').style.width='0';
 const iv=setInterval(()=>{
  i++;
  el('bar-fill').style.width=(i*20)+'%';
  el('prog-text').textContent=steps[Math.min(i-1,steps.length-1)];
  if(i>=5){clearInterval(iv);setTimeout(finishDay,400);}
 },1000);
}

function consumeLivingStockForDay(){
 const keys=['rice','egg','oil','mie','tempe','sayur','lauk'];
 if(!S.livingStock||typeof S.livingStock!=='object')S.livingStock={};
 if(!S.livingUseDays||typeof S.livingUseDays!=='object')S.livingUseDays={};
 const consumed=[];
 keys.forEach(key=>{
  const item=DATA.living&&DATA.living[key];
  const period=Number(item&&item.period);
  const stock=Math.max(0,Math.floor(Number(S.livingStock[key])||0));
  S.livingStock[key]=stock;
  if(!Number.isFinite(period)||period<1){S.livingUseDays[key]=0;return;}
  if(stock<=0){S.livingUseDays[key]=0;return;}
  const elapsed=Math.max(0,Number(S.livingUseDays[key])||0)+1;
  if(elapsed>=period){S.livingStock[key]=stock-1;S.livingUseDays[key]=0;consumed.push(key);}
  else{S.livingStock[key]=stock;S.livingUseDays[key]=elapsed;}
 });
 return consumed;
}

function recordLivingStockConsumption(consumed){
 if(!Array.isArray(consumed)||!S.dayLog)return;
 consumed.forEach(key=>{
  const item=DATA.living&&DATA.living[key];
  const cost=Number(item&&item.price);
  if(!Number.isFinite(cost)||cost<=0)return;
  const lines=[
   {account:'Beban Dapur',debit:cost,credit:0},
   {account:'Persediaan Rumah Tangga',debit:0,credit:cost}
  ];
  ledger('KONSUMSI_RUMAH_TANGGA','Konsumsi '+item.name+' (1 paket)',-cost,{key,quantity:1,valuation:'current_configured_price'},{
   classification:'household_kitchen',
   debitAccount:'Beban Dapur',
   creditAccount:'Persediaan Rumah Tangga',
   debit:cost,
   credit:cost,
   basis:'noncash',
   lines
  });
  // Consumption is a household expense but not a second cash outflow.
  S.dayLog.expense=(Number(S.dayLog.expense)||0)+cost;
  S.dayLog.livingExpense=(Number(S.dayLog.livingExpense)||0)+cost;
 });
}

function runDayEndWriteoffTransaction(state,run){
 if(!state||typeof state!=='object'||typeof run!=='function')return {ok:false,reason:'invalid_writeoff_transaction'};
 let snapshot;
 try{snapshot=JSON.parse(JSON.stringify(state));}catch(_){return {ok:false,reason:'writeoff_snapshot_failed'};}
 try{
  const result=run();
  if(!result||result.ok!==true)throw new Error(result&&result.reason||'writeoff_batch_failed');
  // The write-off batch is not committed until its inventory/lot invariants also hold.
  // This prevents a successful HPP posting from being committed alongside a broken lot book.
  if(state.landSystem&&typeof reconcileInventoryLotBooks==='function'){
   const reconciliation=reconcileInventoryLotBooks(state);
   if(!reconciliation||reconciliation.ok!==true)throw new Error('writeoff_inventory_reconciliation_failed');
  }
  return {ok:true,result};
 }catch(error){
  const originalDayLog=state.dayLog;
  Object.keys(state).forEach(key=>{if(!Object.prototype.hasOwnProperty.call(snapshot,key))delete state[key];});
  Object.keys(snapshot).forEach(key=>{state[key]=snapshot[key];});
  if(originalDayLog&&snapshot.dayLog&&typeof originalDayLog==='object'){
   Object.keys(originalDayLog).forEach(key=>{if(!Object.prototype.hasOwnProperty.call(snapshot.dayLog,key))delete originalDayLog[key];});
   Object.keys(snapshot.dayLog).forEach(key=>{originalDayLog[key]=snapshot.dayLog[key];});
   state.dayLog=originalDayLog;
  }
  return {ok:false,reason:error&&error.message||'writeoff_batch_failed'};
 }
}

function writeOffExpiredStorageLot(state,result,lot){
 if(!state||!state.landSystem||!result||!lot)return {ok:false,reason:'invalid_writeoff_context'};
 if(lot.writeoffDay)return {ok:false,reason:'already_written_off'};
 const commodityId=lot.commodityId;
 const inventoryQty=Math.max(0,Number(state.landSystem.inventory[commodityId])||0);
 const lotQuantity=Math.max(0,Number(lot.quantity)||0);
 // Never clamp an inconsistent lot to the aggregate balance: that would silently discard quantity.
 if(lotQuantity>inventoryQty+1e-9)return {ok:false,reason:'storage_lot_aggregate_mismatch',lotQuantity,inventoryQuantity};
 const writeoffQty=lotQuantity;
 if(writeoffQty<=0){lot.quantity=0;lot.writeoffDay=state.day;lot.writeoffReason=result.risk;return {ok:true,quantity:0,value:0,lotId:lot.id,commodityId,reason:result.risk};}
 const inventoryCost=Math.max(0,Number(state.landSystem.inventoryCost[commodityId])||0);
 const hasLotUnitCost=lot.unitCost!==null&&lot.unitCost!==undefined&&lot.unitCost!=='';
 const parsedLotUnitCost=hasLotUnitCost?Number(lot.unitCost):null;
 if(hasLotUnitCost&&(!Number.isFinite(parsedLotUnitCost)||parsedLotUnitCost<0))return {ok:false,reason:'invalid_storage_lot_unit_cost'};
 const lotUnitCost=hasLotUnitCost?parsedLotUnitCost:(inventoryQty>0?inventoryCost/inventoryQty:0);
 const lossValue=Math.min(inventoryCost,writeoffQty*lotUnitCost);
 if(lossValue>0){
  if(typeof recordBusinessCogs!=='function')return {ok:false,reason:'storage_writeoff_cogs_unavailable'};
  const posted=recordBusinessCogs('Susut persediaan '+commodityId+' kedaluwarsa',[{account:'Persediaan Bahan Baku Pertanian (susut)',amount:lossValue}]);
  if(posted!==lossValue)return {ok:false,reason:'storage_writeoff_cogs_post_failed'};
 }
 state.landSystem.inventory[commodityId]=Math.max(0,inventoryQty-writeoffQty);
 state.landSystem.inventoryCost[commodityId]=Math.max(0,inventoryCost-lossValue);
 lot.quantity=0;lot.writeoffDay=state.day;lot.writeoffReason=result.risk;
 if(lossValue<=0&&typeof ledger==='function')ledger('RUGI','Persediaan '+commodityId+' kedaluwarsa '+writeoffQty,0,{lotId:lot.id,quantity:writeoffQty});
 return {ok:true,quantity:writeoffQty,value:lossValue,lotId:lot.id,commodityId,reason:result.risk};
}

function writeOffExpiredFinishedGoodsLot(state,lot){
 if(!state||!state.landSystem||!lot)return {ok:false,reason:'invalid_finished_writeoff_context'};
 if(lot.writeoffDay)return {ok:false,reason:'already_written_off'};
 const id=String(lot.commodityId||''),qty=Math.max(0,Number(lot.quantity)||0);
 if(qty<=0){lot.writeoffDay=state.day;lot.writeoffReason=lot.writeoffReason||'expired';return {ok:true,quantity:0,value:0,lotId:lot.id,commodityId:id,reason:lot.writeoffReason};}
 const totalQty=Math.max(0,Number(state.landSystem.finishedInventory[id])||0);
 const totalCost=Math.max(0,Number(state.landSystem.finishedInventoryCost[id])||0);
 if(qty>totalQty+1e-9)return {ok:false,reason:'finished_lot_aggregate_mismatch'};
 const unitCost=Number(lot.unitCost);
 if(!Number.isFinite(unitCost)||unitCost<0)return {ok:false,reason:'invalid_finished_lot_cost'};
 const value=Math.min(totalCost,qty*unitCost);
 if(value>0){
  if(typeof recordBusinessCogs!=='function')return {ok:false,reason:'finished_writeoff_cogs_unavailable'};
  const posted=recordBusinessCogs('Susut persediaan produk jadi '+id+' kedaluwarsa',[{account:'Persediaan Produk Jadi (susut)',amount:value}]);
  if(posted!==value)return {ok:false,reason:'finished_writeoff_cogs_post_failed'};
 }
 state.landSystem.finishedInventory[id]=Math.max(0,totalQty-qty);
 state.landSystem.finishedInventoryCost[id]=Math.max(0,totalCost-value);
 lot.quantity=0;lot.costValue=0;lot.writeoffDay=state.day;lot.writeoffReason=lot.writeoffReason||'expired';
 if(value<=0&&typeof ledger==='function')ledger('RUGI','Produk jadi '+id+' kedaluwarsa '+qty,0,{lotId:lot.id,quantity:qty});
 return {ok:true,quantity:qty,value,lotId:lot.id,commodityId:id,reason:lot.writeoffReason};
}
function tickFinishedGoodsExpiry(state){
 const ls=state&&state.landSystem;
 if(!ls||!ls.finishedInventoryLots||typeof ls.finishedInventoryLots!=='object')return [];
 const out=[];
 Object.keys(ls.finishedInventoryLots).forEach(id=>{
  const lots=Array.isArray(ls.finishedInventoryLots[id])?ls.finishedInventoryLots[id]:[];
  lots.forEach(lot=>{
   if(Math.max(0,Number(lot.quantity)||0)<=0||lot.writeoffDay)return;
   const age=Math.max(0,Number(state.day||0)-Number(lot.createdDay||state.day||0));
   const shelf=Number(lot.shelfLifeDays);
   const explicitlyExpired=lot.expired===true||lot.spoiled===true;
   if(explicitlyExpired||(Number.isFinite(shelf)&&shelf>=0&&age>=shelf)){
    lot.writeoffReason=lot.spoiled===true?'spoiled':'expired';
    const result=writeOffExpiredFinishedGoodsLot(state,lot);
    if(!result.ok)throw new Error(result.reason||'finished_goods_writeoff_failed');
    out.push({...result,ageDays:age,shelfLifeDays:Number.isFinite(shelf)?shelf:null});
   }
  });
  ls.finishedInventoryLots[id]=lots.filter(l=>Math.max(0,Number(l.quantity)||0)>1e-9);
 });
 return out;
}
function finishDay(){
 console.log('finishDay dipanggil');
 const ov=el('progress');
 if(ov)ov.classList.add('hidden');
 const L=S.dayLog;
 if(!L){console.error('dayLog tidak ada');return;}
 
 S.warung.operatedToday=false;
 
 // Konsumsi paket mengikuti periode daya pakai DATA.living.period.
 const consumedLiving=consumeLivingStockForDay();
 recordLivingStockConsumption(consumedLiving);
 // Restock otomatis hanya jika stok paket habis.
 const livingDetails=[];
 const autoBuy=[
  {key:'rice',check:()=>(S.livingStock.rice||0)<=0},
  {key:'egg',check:()=>(S.livingStock.egg||0)<=0},
  {key:'oil',check:()=>(S.livingStock.oil||0)<=0},
  {key:'mie',check:()=>(S.livingStock.mie||0)<=0},
  {key:'tempe',check:()=>(S.livingStock.tempe||0)<=0},
  {key:'sayur',check:()=>(S.livingStock.sayur||0)<=0},
  {key:'lauk',check:()=>(S.livingStock.lauk||0)<=0}
 ];
 autoBuy.forEach(ab=>{
  const item=DATA.living[ab.key];
  if(!item)return;
  if(ab.check()){
   spend('HIDUP','Beli '+item.name+' (otomatis)',item.price,'living');
   livingDetails.push({item:item.name,amt:item.price});
   if(!S.livingStock)S.livingStock={};
   const oldStock=Math.max(0,Number(S.livingStock[ab.key])||0);
   S.livingStock[ab.key]=oldStock+1;
   if(oldStock===0){if(!S.livingUseDays)S.livingUseDays={};S.livingUseDays[ab.key]=0;}
  }
 });
 ['electric','pulsa','bensin','mandi'].forEach(k=>{
  const item=DATA.living[k];
  if(item){
   spend('HIDUP',item.name,item.price,'living');
   livingDetails.push({item:item.name,amt:item.price});
  }
 });
 L.dailyExpenses=livingDetails;
 
 if(typeof tickAgricultureDay==='function')tickAgricultureDay();
 // Payroll is processed once per in-game day; unpaid wages remain a recorded liability.
 if(typeof AgroStaff!=="undefined"){
  const payroll=AgroStaff.payroll();
  if(payroll.count)ledger("SDM","Rekap payroll "+payroll.count+" karyawan",0,{paid:payroll.paid,unpaid:payroll.unpaid});
 }
 if(typeof AgroFinance!=="undefined")AgroFinance.accrueDay();
 // Advance the seeded regional simulation and the data-only NPC market before incrementing the clock.
 if(typeof AgroWorldSim!=='undefined'){
  const worldEvents=AgroWorldSim.updateDay(S.day);
  worldEvents.forEach(ev=>ledger('DUNIA_SIMULASI',ev.headline+' — '+ev.region,0,{type:ev.type,classification:ev.classification,affected:ev.affected}));
 }
 if(typeof AgroNationalEconomy!=='undefined'){
  // Aggregate 200m residents by province; no per-resident objects are created.
  const nationalTick=AgroNationalEconomy.updateDay(S.day);
  if(nationalTick&&S.day%30===1){
   ledger('KEBIJAKAN_NEGARA','Rekap cadangan dan impor nasional',0,{activeAgents:nationalTick.activeAgentCount,monthlyPurchased:nationalTick.government.monthlyPurchased,monthlyReleased:nationalTick.government.monthlyReleased,monthlyImported:nationalTick.government.monthlyImported,treasury:nationalTick.government.treasury});
  }
 }
 if(typeof BACKGROUND_ECONOMY!=='undefined'&&typeof MARKET_ENGINE!=='undefined'){
  // Restore this save's prices before repricing. This is a local NPC simulation, not a global player market.
  if(S.marketPrices&&typeof S.marketPrices==='object'){
   MARKET_ENGINE.catalog.forEach(item=>{const p=Number(S.marketPrices[item.id]);if(Number.isFinite(p)&&p>=item.marketFloor&&p<=item.marketCeiling)item.marketPrice=p;});
  }
  const queuedPlayerTransactions=Array.isArray(S.marketTransactions)?S.marketTransactions.slice():[];
  const marketTick=BACKGROUND_ECONOMY.tick({day:S.day,activePlayers:1,policies:S.marketPolicies||{},playerTransactions:queuedPlayerTransactions});
  S.marketTransactions=[];
  S.marketPrices=Object.fromEntries(MARKET_ENGINE.catalog.map(item=>[item.id,item.marketPrice]));
  S.marketLastTick={day:marketTick.gameDay,scope:marketTick.scope,npcTransactionCount:marketTick.npcTransactionCount,playerTransactionCount:marketTick.playerTransactionCount,priceUpdates:marketTick.priceUpdates.length,marketIsGloballyShared:false};
 }
 // Persist one deterministic regional NPC order batch after the day's regional and market prices are updated.
 if(typeof AgroNpcOrderGenerator!=='undefined'&&typeof AgroNationalEconomy!=='undefined'&&typeof AgroPlayerOrderBook!=='undefined'&&typeof MARKET_ENGINE!=='undefined'){
  const provinces=AgroNationalEconomy.provinces.map(meta=>AgroNationalEconomy.provinceSnapshot(meta.id)).filter(Boolean);
  const proposal=AgroNpcOrderGenerator.buildDailyOrders({day:S.day,provinces,catalog:MARKET_ENGINE.catalog,getPrice:id=>MARKET_ENGINE.getPrice(id)});
  if(proposal&&proposal.ok){
   const stored=AgroPlayerOrderBook.replaceNpcOrders(proposal.orders,S.day);
   if(stored&&stored.ok&&!stored.alreadyGenerated)ledger('PASAR','Order NPC regional dibuat '+stored.storedCount,0,{day:S.day,summary:proposal.summary,calibrationStatus:proposal.summary.calibrationStatus});
   if(stored&&stored.ok&&typeof AgroPlayerOrderBook.matchAndSettle==='function'){
    const matched=AgroPlayerOrderBook.matchAndSettle(S.day);
    if(matched&&matched.ok&&!matched.alreadyMatched){
     const regional=AgroNationalEconomy.applyOrderBookFills(matched.fills);
     if(!regional||!regional.ok)ledger('PASAR','Rekonsiliasi transaksi regional ditolak',0,{day:S.day,reason:regional&&regional.reason,fillCount:matched.fills.length});
     else if(matched.fills.length)ledger('PASAR','Transaksi order-book regional dieksekusi '+matched.fills.length,0,{day:S.day,executedQuantity:matched.executedQuantity,executedNotional:matched.executedNotional,settledPlayerFillCount:matched.settledPlayerFillCount,regionalApplied:regional.applied});
     S.marketPrices=Object.fromEntries(MARKET_ENGINE.catalog.map(item=>[item.id,item.marketPrice]));
     S.marketLastOrderBook={day:S.day,fillCount:matched.fills.length,executedQuantity:matched.executedQuantity,executedNotional:matched.executedNotional,settledPlayerFillCount:matched.settledPlayerFillCount};
    }else if(matched&&!matched.ok)ledger('PASAR','Pencocokan order-book gagal',0,{day:S.day,reason:matched.reason});
   }
  }
 }
 // Expire open market orders at the start of the next in-game day.
 if(typeof AgroPlayerOrderBook!=='undefined'&&typeof AgroPlayerOrderBook.expire==='function'){
  const expiry=AgroPlayerOrderBook.expire(S.day+1);
  if(expiry&&expiry.expiredCount)ledger('PASAR','Order kedaluwarsa '+expiry.expiredCount,0,{expiredOrderIds:expiry.expiredOrderIds,targetDay:expiry.targetDay});
 }
 const mOld=monthOf(S.day);
 S.day++;
 const expiryBatch=runDayEndWriteoffTransaction(S,()=>{
  // Es mencair, kelapa terbuka, produk jadi, dan bahan baku berada dalam satu batas rollback.
  if(!S.warung.fridge&&S.warung.ice>0){
   L.lossIcePortions=S.warung.ice;
   L.lossIceValue=Number.isFinite(S.warung.iceCost)?Math.max(0,S.warung.iceCost):S.warung.ice/DATA.shop.iceKarung.portions*DATA.shop.iceKarung.price;
   if(L.lossIceValue>0){
    if(typeof recordBusinessCogs!=='function')throw new Error('ice_melt_writeoff_cogs_unavailable');
    const posted=recordBusinessCogs('Susut persediaan es mencair',[{account:'Persediaan Es (susut)',amount:L.lossIceValue}]);
    if(posted!==L.lossIceValue)throw new Error('ice_melt_writeoff_cogs_post_failed');
   }else ledger('RUGI','Es mencair '+S.warung.ice+' porsi (nilai '+rp(L.lossIceValue)+')',0);
   S.warung.ice=0;S.warung.iceCost=0;
  }else if(S.warung.fridge&&S.warung.ice>0){
   ledger('INFO','Es tersisa di kulkas: '+S.warung.ice+' porsi (aman)',0);
  }
  if(typeof AgroCommodityStorage!=='undefined'&&S.quarterUsed>0){const openedAge=Math.max(0,S.day-(Number(S.quarterOpenedDay)||S.day));const weather=S.cuaca||'berawan';const env=S.storageEnvironment||{temperatureC:weather==='panas'?33:weather==='hujan'?27:30,relativeHumidityPct:weather==='hujan'?95:weather==='panas'?65:80};const opened=AgroCommodityStorage.assessLot({commodityId:'kelapa',form:'opened',opened:true,ageDays:openedAge,temperatureC:S.warung&&S.warung.fridge?4:env.temperatureC,relativeHumidityPct:env.relativeHumidityPct,storageType:S.warung&&S.warung.fridge?'refrigerated':(env.storageType||'ambient')});if(opened.expired){const loss=Math.max(0,Number(S.quarterCost)||0)*(Math.max(0,4-(Number(S.quarterUsed)||0))/4);if(loss>0){if(typeof recordBusinessCogs!=='function')throw new Error('opened_coconut_writeoff_cogs_unavailable');const posted=recordBusinessCogs('Susut kelapa terbuka rusak',[{account:'Persediaan Kelapa Dalam Proses (susut)',amount:loss}]);if(posted!==loss)throw new Error('opened_coconut_writeoff_cogs_post_failed');}else ledger('RUGI','Kelapa terbuka rusak',0);L.lossOpenedCoconut=loss;S.quarterUsed=0;S.quarterCost=0;S.quarterOpenedDay=null;}}
  const finishedWriteoffs=tickFinishedGoodsExpiry(S); if(finishedWriteoffs.length){if(!S.dayLog.storageWriteoffs)S.dayLog.storageWriteoffs=[];S.dayLog.storageWriteoffs.push(...finishedWriteoffs.map(x=>({day:S.day,lotId:x.lotId,commodityId:x.commodityId,quantity:x.quantity,value:x.value,reason:x.reason,finishedGoods:true,ageDays:x.ageDays,shelfLifeDays:x.shelfLifeDays})));}
  if(typeof AgroCommodityStorage!=='undefined'&&S.landSystem){const weather=S.cuaca||'berawan';const env=S.storageEnvironment||{temperatureC:weather==='panas'?33:weather==='hujan'?27:30,relativeHumidityPct:weather==='hujan'?95:weather==='panas'?65:80};const storageTick=AgroCommodityStorage.tickLots(S,S.day,env);if(storageTick&&!storageTick.ok)throw new Error(storageTick.reason||'storage_expiry_tick_failed');if(storageTick&&storageTick.ok){const expired=storageTick.results.filter(x=>!x.skipped&&x.expired);expired.forEach(result=>{const lot=S.landSystem.storageLots.find(x=>x.id===result.lotId);if(!lot||lot.writeoffDay)return;const writeoff=writeOffExpiredStorageLot(S,result,lot);if(!writeoff.ok)throw new Error(writeoff.reason||'storage_writeoff_failed');if(writeoff.ok){if(!S.dayLog.storageWriteoffs)S.dayLog.storageWriteoffs=[];S.dayLog.storageWriteoffs.push({day:S.day,lotId:writeoff.lotId,commodityId:writeoff.commodityId,quantity:writeoff.quantity,value:writeoff.value,reason:writeoff.reason});}});S.landSystem.storageLots=S.landSystem.storageLots.filter(x=>Number(x.quantity)>1e-9);const alerts=storageTick.results.filter(x=>!x.skipped&&['high','critical','expired','spoiled'].includes(x.risk));if(alerts.length){if(!S.dayLog.storageAlerts)S.dayLog.storageAlerts=[];S.dayLog.storageAlerts.push(...alerts.map(x=>({day:S.day,lotId:x.lotId,commodityId:x.commodityId,quantity:x.quantity,risk:x.risk,quality:x.quality})));}}}
 
  if(stockClass()==='busuk'&&stockQty()>0){
   const q=stockQty(),stockValue=Number.isFinite(S.stockCostValue)?Math.max(0,S.stockCostValue):q*3500;
   const openCoconutValue=Math.max(0,Number(S.quarterCost)||0)*Math.max(0,4-(Number(S.quarterUsed)||0))/4;
   const rottenComponents=[];
   if(stockValue>0)rottenComponents.push({account:'Persediaan Kelapa (susut)',amount:stockValue});
   if(openCoconutValue>0)rottenComponents.push({account:'Persediaan Kelapa Dalam Proses (susut)',amount:openCoconutValue});
   if(rottenComponents.length){
    if(typeof recordBusinessCogs!=='function')throw new Error('rotten_coconut_writeoff_cogs_unavailable');
    const expected=rottenComponents.reduce((sum,x)=>sum+Number(x.amount),0);
    const posted=recordBusinessCogs('Susut persediaan kelapa busuk',rottenComponents);
    if(posted!==expected)throw new Error('rotten_coconut_writeoff_cogs_post_failed');
   }else ledger('RUGI','Kelapa busuk '+q+' butir',0);
   S.stats.rotten=(Number(S.stats.rotten)||0)+q;
   L.lossRot=q;S.stock={biasa:0,super:0};S.stockCostValue=0;S.quarterUsed=0;S.quarterCost=0;S.quarterOpenedDay=null;
  }
  return {ok:true};
 });
 if(!expiryBatch.ok){
  if(typeof ledger==='function')ledger('INTEGRITAS','Batch write-off akhir hari dibatalkan',0,{day:S.day,reason:expiryBatch.reason});
  console.error('Batch write-off akhir hari dibatalkan:',expiryBatch.reason);
 }
 if(typeof reconcileInventoryLotBooks==="function"&&S.landSystem){
  const reconciliation=reconcileInventoryLotBooks(S);
  L.inventoryReconciliation=reconciliation;
  if(!reconciliation.ok){
   if(typeof ledger==="function")ledger('INTEGRITAS','Rekonsiliasi inventory-lot gagal pada akhir hari '+S.day,0,{errors:reconciliation.errors});
  }
 }
 if(monthOf(S.day)!==mOld&&S.purchases){S.purchases.seedlingMonth=0;S.purchases.externalCoconutMonth=0;}
 if(monthOf(S.day)>mOld && DATA.living && DATA.living.bills && Number.isFinite(DATA.living.bills.amount) && DATA.living.bills.amount>0){spend('HIDUP','Tagihan bulanan',DATA.living.bills.amount,'bills');}
 S.cuaca=rollWeather();
 const net=-L.expense+L.gross;
 const businessResult=(Number(L.gross)||0)-(Number(L.cogs)||0)-(Number(L.businessExpense)||0);
 S.reports.push({day:S.day-1,gross:L.gross,expense:L.expense,businessExpense:Number(L.businessExpense)||0,livingExpense:Number(L.livingExpense)||0,businessPurchases:Number(L.businessPurchases)||0,cogs:Number(L.cogs)||0,cogsByAccount:Object.assign({},L.cogsByAccount||{}),businessResult,capex:Number(L.capex)||0,net,cashIn:Number(L.cashIn)||0,cashOut:Number(L.cashOut)||0,cashflow:(Number(L.cashIn)||0)-(Number(L.cashOut)||0),
  es:L.sales.es,whole:L.sales.whole,lost:L.lost,
  mat:Object.assign({},L.materials),iceMelt:L.lossIcePortions,
  shopping:L.shopping,living:L.living,bills:L.bills,
  weather:L.weather,buyers:L.buyerCount,
  dailyExpenses:L.dailyExpenses,commoditySales:L.commoditySales||[],fridge:S.warung.fridge});
 S.phase='pagi';S.dayLog=newDayLog();S.dayLog.weather=S.cuaca;
 save();showReport(L,net);render();
}
