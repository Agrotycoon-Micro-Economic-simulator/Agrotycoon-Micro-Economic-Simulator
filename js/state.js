const SAVE_KEY='agrotycoon_save_v15';
let S=null;
function defaultState(){
 const trees=[];
 for(let i=0;i<10;i++)trees.push({slot:i,type:'biasa',plantedDay:0,mature:true,lastHarvest:-30});
 return {v:15,name:'',avatar:0,playerRegionId:'dki-jakarta',day:1,phase:'pagi',gold:5000000, xp:0, level:1,
  stock:{biasa:0,super:0},stockCostValue:0,harvestDay:-99,trees,quarterUsed:0,quarterCost:0,quarterOpenedDay:null,
  cuaca:'panas',
  warung:{open:false,ice:0,sugar:0,cups:0,iceCost:0,sugarCost:0,cupsCost:0,operatedToday:false,fridge:false,fridgeCap:0,autoMode:false,successfulSales:0},
  purchases:{seedlingMonth:0,externalCoconutMonth:0},tutorialSeen:{},soundEnabled:true,
  path:null,
  dayLog:newDayLog(),
  reports:[],ledger:[],realMoney:0,lastAdDay:0,storyDone:false,
  stats:{es:0,whole:0,tengkulak:0,rotten:0,missedDays:0,lostSales:0},
  livingStock:{rice:2,lauk:0,oil:0,mie:0,tempe:0,sayur:0,egg:0},
  livingUseDays:{rice:0,egg:0,oil:0,mie:0,tempe:0,sayur:0,lauk:0},
  unlockedAchievements:[],employees:[],finance:{debt:0,payablesPayroll:0,payablesTrade:0},
  landSystem:null,marketPrices:{},marketTransactions:[],marketPolicies:{productionTax:0.05,inputSubsidy:0,importTariff:0.05,interestRate:0.08,logisticsEfficiency:1,foodReserveDemand:0.05},marketLastTick:null
 };
}
function newDayLog(){return {gross:0,expense:0,businessExpense:0,livingExpense:0,businessPurchases:0,cogs:0,cogsByAccount:{},cashIn:0,cashOut:0,shopping:0,labor:0,living:0,bills:0,capex:0,lossIcePortions:0,lossIceValue:0,
 materials:{kelapa:0,ice:0,sugar:0,cup:0},
 sales:{es:0,esRev:0,whole:0,wholeRev:0,tengkulak:0,tengkulakRev:0,pasar:0,pasarRev:0},lost:0,
 dailyExpenses:[],weather:'panas',buyerCount:0};}
function initGameState(){
 const hasSave = localStorage.getItem(SAVE_KEY) !== null;
 if(hasSave){ loadSaved(); } else { loadFresh(); }
}
function queueMarketTransaction(transaction){
 if(!S||!transaction||typeof transaction!=='object')return false;
 const commodityId=String(transaction.commodityId||'');
 const side=String(transaction.side||'').toLowerCase();
 const quantity=Number(transaction.quantity),price=Number(transaction.price);
 if(!commodityId||!['buy','sell'].includes(side)||!Number.isFinite(quantity)||quantity<=0||!Number.isFinite(price)||price<=0)return false;
 if(transaction.marketStage&&transaction.marketStage!=='producer')return false;
 if(!Array.isArray(S.marketTransactions))S.marketTransactions=[];
 S.marketTransactions.push({commodityId,side,quantity,price,marketStage:'producer',actorType:'player',source:String(transaction.source||'player_transaction')});
 if(S.marketTransactions.length>500)S.marketTransactions.splice(0,S.marketTransactions.length-500);
 return true;
}
function restoreMarketPrices(){
 if(!S||typeof MARKET_ENGINE==='undefined'||!MARKET_ENGINE||!Array.isArray(MARKET_ENGINE.catalog))return;
 if(!S.marketPrices||typeof S.marketPrices!=='object')S.marketPrices={};
 MARKET_ENGINE.catalog.forEach(item=>{
  const saved=Number(S.marketPrices[item.id]);
  if(Number.isFinite(saved)&&saved>=item.marketFloor&&saved<=item.marketCeiling)item.marketPrice=saved;
  else S.marketPrices[item.id]=item.marketPrice;
 });
 if(!Array.isArray(S.marketTransactions))S.marketTransactions=[];
 if(!S.marketPolicies||typeof S.marketPolicies!=='object')S.marketPolicies={};
 if(!S.marketLastTick)S.marketLastTick=null;
}
function loadFresh(){ S=defaultState(); if(typeof ensureAgriState==='function')ensureAgriState(); restoreMarketPrices(); save(); }
function loadSaved(){
 try{
  const r=localStorage.getItem(SAVE_KEY);
  if(r){
   S=JSON.parse(r);
   if(!S.playerRegionId)S.playerRegionId='dki-jakarta';
   if(!S.stock||typeof S.stock!=='object')S.stock={biasa:0,super:0};
   if(!Number.isFinite(S.stockCostValue))S.stockCostValue=((Number(S.stock.biasa)||0)+(Number(S.stock.super)||0))*3500;
   if(!Number.isFinite(S.quarterCost))S.quarterCost=(Number(S.quarterUsed)||0)>0?3500:0;
   if(!S.dayLog)S.dayLog=newDayLog();
   if(!Number.isFinite(S.dayLog.cogs))S.dayLog.cogs=0;
   if(!S.dayLog.cogsByAccount||typeof S.dayLog.cogsByAccount!=='object')S.dayLog.cogsByAccount={};
   if(!S.purchases)S.purchases={seedlingMonth:0,externalCoconutMonth:0};
   if(!S.tutorialSeen)S.tutorialSeen={};
   if(typeof S.soundEnabled!=='boolean')S.soundEnabled=true;
   if(!S.livingStock)S.livingStock={rice:2,lauk:0,oil:0,mie:0,tempe:0,sayur:0,egg:0};
   if(!S.livingUseDays||typeof S.livingUseDays!=='object')S.livingUseDays={};
   ['rice','egg','oil','mie','tempe','sayur','lauk'].forEach(k=>{if(!Number.isFinite(S.livingUseDays[k])||S.livingUseDays[k]<0)S.livingUseDays[k]=0;});
   if(!S.warung)S.warung={open:false,ice:0,sugar:0,cups:0,iceCost:0,sugarCost:0,cupsCost:0,operatedToday:false,fridge:false,fridgeCap:0,autoMode:false,successfulSales:0};
   if(!Number.isFinite(S.warung.iceCost))S.warung.iceCost=(Number(S.warung.ice)||0)*(DATA.shop.iceKarung.price/DATA.shop.iceKarung.portions);
   if(!Number.isFinite(S.warung.sugarCost))S.warung.sugarCost=(Number(S.warung.sugar)||0)*(DATA.shop.sugarBloc.price/DATA.shop.sugarBloc.portions);
   if(!Number.isFinite(S.warung.cupsCost))S.warung.cupsCost=(Number(S.warung.cups)||0)*(DATA.shop.cupPack.price/DATA.shop.cupPack.pcs);
   if(typeof S.warung.autoMode!=='boolean')S.warung.autoMode=false;
   if(!Number.isFinite(S.warung.successfulSales))S.warung.successfulSales=0;
   if(!S.stats)S.stats={es:0,whole:0,tengkulak:0,rotten:0,missedDays:0,lostSales:0};
   if(!S.xp)S.xp=0; if(!S.level)S.level=1;
   if(!S.unlockedAchievements)S.unlockedAchievements=[];
   if(!Array.isArray(S.employees))S.employees=[];
   if(!S.finance)S.finance={debt:0,payablesPayroll:0};
   if(!Number.isFinite(S.finance.debt))S.finance.debt=0;
   if(!Number.isFinite(S.finance.payablesPayroll))S.finance.payablesPayroll=0;
   if(!Number.isFinite(S.finance.payablesTrade))S.finance.payablesTrade=0;
   if(!Number.isFinite(S.quarterOpenedDay))S.quarterOpenedDay=null;
   if(!S.purchases)S.purchases={seedlingMonth:0,externalCoconutMonth:0};
   if(!S.landSystem)S.landSystem=null;
   if(S.landSystem){
    if(!S.landSystem.inventory||typeof S.landSystem.inventory!=='object')S.landSystem.inventory={};
    if(!S.landSystem.inventoryCost||typeof S.landSystem.inventoryCost!=='object')S.landSystem.inventoryCost={};
    if(!S.landSystem.finishedInventory||typeof S.landSystem.finishedInventory!=='object')S.landSystem.finishedInventory={};
    if(!S.landSystem.finishedInventoryCost||typeof S.landSystem.finishedInventoryCost!=='object')S.landSystem.finishedInventoryCost={};
   }
   if(!Array.isArray(S.marketTransactions))S.marketTransactions=[];
   restoreMarketPrices();
  } else { throw new Error('Null save'); }
 }catch(e){ console.error(e); S=defaultState(); if(typeof ensureAgriState==='function')ensureAgriState(); save(); }
}
function save(){ if(typeof AGRO_TRANSACTION_DEPTH!=='undefined'&&AGRO_TRANSACTION_DEPTH>0)return; if(S&&typeof ensureAgriState==='function')ensureAgriState(); localStorage.setItem(SAVE_KEY,JSON.stringify(S)); }
function gainXP(amount){
 S.xp = Math.max(0,Number(S.xp)||0) + Math.max(0,Number(amount)||0);
 const gained=[];
 while(DATA.levels[S.level+1] && S.xp >= DATA.levels[S.level+1].xpReq){
  S.level++;
  gained.push(S.level);
 }
 if(gained.length){
  const names=gained.map(l=>DATA.levels[l].name).join(', ');
  if(typeof msg==='function')msg('🎉 NAIK LEVEL! Level baru: '+names+'. Periksa menu Level & Pembukaan Fitur untuk syarat akses.');
 }
 save();
}
function ledger(cat,desc,amt,detail,accounting){
 const entry={day:S.day,cat,desc,amt,detail:detail||null};
 if(accounting&&typeof accounting==='object')entry.accounting=accounting;
 S.ledger.push(entry);
}
function rp(n){return 'Rp '+Math.round(n).toLocaleString('id-ID');}
function monthOf(d){return Math.floor((d-1)/30)+1;}
function stockQty(){return (S.stock.biasa||0)+(S.stock.super||0);}
function stockAge(){return S.day-(S.harvestDay||0);}
function stockClass(){const q=stockQty();if(q<=0)return null;if(typeof AgroCommodityStorage==='undefined')return 'muda';const age=stockAge(),weather=S.cuaca||'berawan',env=S.storageEnvironment||{temperatureC:weather==='panas'?33:weather==='hujan'?27:30,relativeHumidityPct:weather==='hujan'?95:weather==='panas'?65:80};const a=AgroCommodityStorage.assessLot({commodityId:'kelapa',form:'mature_husked',ageDays:age,temperatureC:env.temperatureC,relativeHumidityPct:env.relativeHumidityPct,storageType:env.storageType||'ambient'});if(a.expired)return 'busuk';if(['high','critical'].includes(a.risk))return 'tua';return 'muda';}
function rollWeather(){const r=Math.random();if(r<0.4)return 'panas';if(r<0.75)return 'berawan';return 'hujan';}
function rollBuyers(base){const w=DATA.weather[S.cuaca];const vary=0.8+Math.random()*0.4;return Math.max(w.minBuyers,Math.floor(base*w.esMult*vary));}
