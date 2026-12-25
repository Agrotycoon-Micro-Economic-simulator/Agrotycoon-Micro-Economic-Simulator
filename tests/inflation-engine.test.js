const test=require("node:test");
const assert=require("node:assert/strict");
const engine=require("../js/inflation_engine.js");

function input(overrides={}){
  return {
    regionId:"lampung",
    basketId:"cpi-lampung-base-2026",
    indexType:"cpi_headline",
    basePeriod:"2026-01",
    currentPeriod:"2026-02",
    periodOrdinal:2,
    basketApprovalStatus:"pending",
    priceObservationStatus:"preview",
    basket:[
      {itemId:"rice",category:"food",unit:"Rp/kg",sourceRecordId:"SRC-RICE",baseObservationId:"BASE-RICE",currentObservationId:"CURRENT-RICE",priceObservationStatus:"preview",basePrice:10000,currentPrice:11000,baseQuantity:2,includedInHeadline:true,includedInCore:true,includedInPpi:false},
      {itemId:"chili",category:"food",unit:"Rp/kg",sourceRecordId:"SRC-CHILI",baseObservationId:"BASE-CHILI",currentObservationId:"CURRENT-CHILI",priceObservationStatus:"preview",basePrice:20000,currentPrice:20000,baseQuantity:1,includedInHeadline:true,includedInCore:false,includedInPpi:false},
      {itemId:"fertilizer",category:"input",unit:"Rp/kg",sourceRecordId:"SRC-FERT",baseObservationId:"BASE-FERT",currentObservationId:"CURRENT-FERT",priceObservationStatus:"preview",basePrice:5000,currentPrice:5500,baseQuantity:1,includedInHeadline:false,includedInCore:false,includedInPpi:true}
    ],
    ...overrides
  };
}

test("Laspeyres headline index uses fixed base quantities and returns 100 at unchanged prices",()=>{
  const data=input({basket:input().basket.map(row=>({...row,currentPrice:row.basePrice}))});
  const result=engine.calculateLaspeyresIndex(data);
  assert.equal(result.index,100);
  assert.equal(result.method,"laspeyres_fixed_base_quantity");
  assert.equal(result.imputation,"none");
});

test("Laspeyres index weights price changes by base-period expenditure",()=>{
  const result=engine.calculateLaspeyresIndex(input());
  assert.equal(result.baseExpenditure,40000);
  assert.equal(result.currentExpenditure,42000);
  assert.equal(result.index,105);
  assert.equal(result.weights.rice,0.5);
  assert.equal(result.weights.chili,0.5);
});

test("core CPI excludes items only when the basket explicitly marks them out",()=>{
  const result=engine.calculateLaspeyresIndex(input({indexType:"cpi_core"}));
  assert.equal(result.index,110);
  assert.deepEqual(result.includedItemIds,["rice"]);
  assert.deepEqual(result.excludedItemIds,["chili","fertilizer"]);
});

test("PPI input index uses a separate explicit inclusion flag",()=>{
  const result=engine.calculateLaspeyresIndex(input({indexType:"ppi_input"}));
  assert.equal(result.index,110);
  assert.deepEqual(result.includedItemIds,["fertilizer"]);
});

test("measurement is preview-only until basket and price observations are approved",()=>{
  const preview=engine.calculateLaspeyresIndex(input());
  assert.equal(preview.runtimeEligible,false);
  assert.equal(preview.promotionStatus,"preview_only");
  const approved=engine.calculateLaspeyresIndex(input({
    basketApprovalStatus:"owner_approved",
    priceObservationStatus:"approved",
    decisionId:"D-INFLATION-001",
    basket:input().basket.map(row=>({...row,priceObservationStatus:"approved"}))
  }));
  assert.equal(approved.runtimeEligible,false);
  assert.equal(approved.promotionStatus,"preview_only");
  assert.equal(approved.approvalResolution.code,"decision_has_no_explicit_runtime_grant");
});

test("owner-approved basket requires a decision identifier",()=>{
  assert.throws(()=>engine.calculateLaspeyresIndex(input({basketApprovalStatus:"owner_approved"})),/decisionId/);
});

test("missing basket, implicit inclusion flags and missing prices are rejected",()=>{
  assert.throws(()=>engine.calculateLaspeyresIndex(input({basket:[]})),/non-empty array/);
  const noFlag=input();
  delete noFlag.basket[0].includedInHeadline;
  assert.throws(()=>engine.calculateLaspeyresIndex(noFlag),/requires explicit includedInHeadline/);
  const noPrice=input();
  noPrice.basket[0].currentPrice=null;
  assert.throws(()=>engine.calculateLaspeyresIndex(noPrice),/positive basePrice, currentPrice and baseQuantity/);
});

test("duplicate basket IDs and invalid regional identity are rejected",()=>{
  const duplicate=input();
  duplicate.basket.push({...duplicate.basket[0]});
  assert.throws(()=>engine.calculateLaspeyresIndex(duplicate),/Duplicate basket itemId/);
  assert.throws(()=>engine.calculateLaspeyresIndex(input({regionId:""})),/regionId/);
});

test("index calculation does not mutate the source basket or market state",()=>{
  const data=input();
  const before=JSON.stringify(data);
  engine.calculateLaspeyresIndex(data);
  assert.equal(JSON.stringify(data),before);
});

test("monthly and annual inflation use exact prior periods only",()=>{
  const rates=engine.calculateInflationRates([
    {regionId:"lampung",basketId:"cpi",indexType:"cpi_headline",period:"2026-01",periodOrdinal:1,index:100,runtimeEligible:true},
    {regionId:"lampung",basketId:"cpi",indexType:"cpi_headline",period:"2026-02",periodOrdinal:2,index:102,runtimeEligible:true},
    {regionId:"lampung",basketId:"cpi",indexType:"cpi_headline",period:"2027-01",periodOrdinal:13,index:110,runtimeEligible:true}
  ]);
  const feb=rates.find(row=>row.period==="2026-02");
  const janNext=rates.find(row=>row.period==="2027-01");
  assert.equal(feb.monthOnMonthPercent,2);
  assert.equal(feb.yearOnYearPercent,null);
  assert.equal(janNext.monthOnMonthPercent,null);
  assert.equal(janNext.yearOnYearPercent,10);
  assert.equal(janNext.monthOnMonthStatus,"insufficient_exact_prior_month");
});

test("inflation series rejects duplicate region-basket-type periods",()=>{
  assert.throws(()=>engine.calculateInflationRates([
    {regionId:"lampung",basketId:"cpi",indexType:"cpi_headline",periodOrdinal:1,index:100},
    {regionId:"lampung",basketId:"cpi",indexType:"cpi_headline",periodOrdinal:1,index:101}
  ]),/Duplicate index observation period/);
});

test("inflation engine keeps regional and basket series separate",()=>{
  const rates=engine.calculateInflationRates([
    {regionId:"lampung",basketId:"cpi-a",indexType:"cpi_headline",periodOrdinal:1,index:100},
    {regionId:"lampung",basketId:"cpi-a",indexType:"cpi_headline",periodOrdinal:2,index:105},
    {regionId:"jakarta",basketId:"cpi-a",indexType:"cpi_headline",periodOrdinal:1,index:100},
    {regionId:"jakarta",basketId:"cpi-a",indexType:"cpi_headline",periodOrdinal:2,index:101},
    {regionId:"lampung",basketId:"ppi-a",indexType:"ppi_input",periodOrdinal:1,index:100},
    {regionId:"lampung",basketId:"ppi-a",indexType:"ppi_input",periodOrdinal:2,index:103}
  ]);
  assert.equal(rates.find(row=>row.regionId==="lampung"&&row.basketId==="cpi-a"&&row.periodOrdinal===2).monthOnMonthPercent,5);
  assert.equal(rates.find(row=>row.regionId==="jakarta"&&row.basketId==="cpi-a"&&row.periodOrdinal===2).monthOnMonthPercent,1);
  assert.equal(rates.find(row=>row.regionId==="lampung"&&row.basketId==="ppi-a"&&row.periodOrdinal===2).monthOnMonthPercent,3);
});

test("each price row requires source/observation lineage and explicit approval state",()=>{
  const missingSource=input();
  delete missingSource.basket[0].sourceRecordId;
  assert.throws(()=>engine.calculateLaspeyresIndex(missingSource),/requires sourceRecordId provenance/);
  const pendingRows=input({basketApprovalStatus:"owner_approved",priceObservationStatus:"approved",decisionId:"D-INFLATION-002"});
  const preview=engine.calculateLaspeyresIndex(pendingRows);
  assert.equal(preview.runtimeEligible,false);
  assert.equal(preview.promotionStatus,"preview_only");
});
