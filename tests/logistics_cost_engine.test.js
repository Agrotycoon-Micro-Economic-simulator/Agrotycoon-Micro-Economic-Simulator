// Run with: node tests/logistics_cost_engine.test.js
const assert=require("node:assert/strict");
const previous=global.AgroMarketReferences;
const previousFuelData=global.REAL_ECONOMIC_DATA;
global.REAL_ECONOMIC_DATA={
  sources:{fuel:{publisher:"iNews test fixture",url:"https://example.test/fuel",primarySourceUrl:"https://pertaminapatraniaga.com/page/harga-terbaru-bbm",qualityStatus:"secondary_report_of_official_pertamina_price_list"}},
  fuelPriceSnapshots:{period:"2026-12-08",sourceKey:"fuel",records:[
    {region:"Jawa",provinces:["DKI Jakarta"],prices:{dexlite:23700,pertamax:15950,pertamaxTurbo:19600,pertaminaDex:25200,biosolar:6800,pertamaxGreen95:19150}},
    {region:"NTT",provinces:["Nusa Tenggara Timur"],prices:{biosolar:6800},provinceOverrides:{"Nusa Tenggara Timur":{biosolarNonsubsidi:23600}}},
    {region:"FTZ Sabang",provinces:[],localities:["Sabang"],prices:{dexlite:22150}}
  ]}
};
global.AgroMarketReferences={
  calculateTollCost(segments,vehicleClass,passes){
    assert.equal(vehicleClass,"II");
    assert.equal(segments.length,1);
    return {ok:true,total:33500*passes,source:"BPJT test fixture"};
  }
};
const logistics=require("../js/logistics_cost_engine.js");

{
  const dki=logistics.getFuelPriceReference("dexlite","DKI Jakarta");
  assert.equal(dki.pricePerLiter,23700);
  assert.equal(dki.unit,"Rp/liter");
  assert.equal(dki.period,"2026-12-08");
  assert.equal(dki.live,false);
  assert.equal(dki.evidence.kind,"derived_from_source");
  assert.equal(dki.qualityStatus,"secondary_report_of_official_pertamina_price_list");
  assert.equal(logistics.getFuelPriceReference("Pertamina Dex","DKI Jakarta").pricePerLiter,25200);
  assert.equal(logistics.getFuelPriceReference("Pertamax Turbo","DKI Jakarta").pricePerLiter,19600);
  assert.equal(logistics.getFuelPriceReference("Bio Solar","DKI Jakarta").pricePerLiter,6800);
  assert.equal(logistics.getFuelPriceReference("Pertamax Green 95","DKI Jakarta").pricePerLiter,19150);
  assert.equal(logistics.getFuelPriceReference("  PERTAMAX TURBO  ","DKI Jakarta").pricePerLiter,19600);
  assert.equal(logistics.getFuelPriceReference("Bio Solar Nonsubsidi","Nusa Tenggara Timur").pricePerLiter,23600);
  const ntt=logistics.getFuelPriceReference("biosolarNonsubsidi","Nusa Tenggara Timur");
  assert.equal(ntt.pricePerLiter,23600);
  const sabang=logistics.getFuelPriceReference("dexlite","Sabang");
  assert.equal(sabang.pricePerLiter,22150);
  assert.equal(logistics.getFuelPriceReference("pertaminaDex","Maluku"),null);
}
const evidence={kind:"game_parameter",sourceUrl:"test fixture",period:"test only"};
const input={
  id:"farm-to-wholesale-truck",
  distanceKm:120,
  payloadCapacityKg:8000,
  payloadKg:5000,
  fuelEfficiencyKmPerLiter:6,
  fuelPricePerLiter:10000,
  maintenanceCostPerKm:300,
  oilCostPerKm:50,
  tireCostPerKm:100,
  driverVariableCostPerJourney:25000,
  loadingCostPerJourney:15000,
  otherNonTollCostPerJourney:5000,
  tripsPerMonth:20,
  scope:"stand",
  vehicleClass:"II",
  tollSegments:[{road:"Test Toll",entry:"A",exit:"B"}],
  tollPassesPerJourney:2,
  fixedVehicleCostsMonthly:{
    depreciation:1200000,
    financing:300000,
    permitsAndAdmin:100000,
    insurance:200000,
    driverSalary:2400000
  },
  evidence:{
    fuel:evidence,vehicleOperating:evidence,driver:evidence,
    loading:evidence,fixed:evidence,payload:evidence,toll:evidence
  }
};

{
  const result=logistics.calculateTripCost(input);
  assert.equal(result.ok,true);
  assert.equal(result.evidenceStatus,"assumption-containing");
  assert.equal(result.metrics.fuelLitersPerJourney,20);
  assert.equal(result.metrics.tollCostPerJourney,67000);
  assert.equal(result.metrics.variableOperatingCostPerJourney,254000);
  assert.equal(result.metrics.fixedCostPerJourney,210000);
  assert.equal(result.metrics.costPerJourney,576000);
  assert.equal(result.metrics.monthlyCost,11520000);
  assert.equal(result.metrics.shippedKgMonthly,100000);
  assert.equal(result.metrics.costPerKg,115.2);
  assert.equal(result.metrics.costPerTon,115200);
  assert.equal(result.unitEconomicsCost.costPerSaleableUnit,115.2);
  assert.equal(result.unitEconomicsCost.allocatedSaleableUnitsMonthly,100000);
  assert.equal(result.unitEconomicsCost.allocationUnit,"kg");
  assert.equal(result.unitEconomicsCost.scope,"stand");
}

{
  const overloaded={...input,payloadKg:9000};
  const result=logistics.calculateTripCost(overloaded);
  assert.equal(result.ok,false);
  assert.ok(result.errors.includes("payload_exceeds_vehicle_capacity"));
}

{
  const missing={...input,fuelPricePerLiter:undefined};
  const result=logistics.calculateTripCost(missing);
  assert.equal(result.ok,false);
  assert.ok(result.errors.includes("fuelPricePerLiter_must_be_explicit_non_negative_number"));
}

{
  const noToll={...input,tollSegments:[]};
  delete noToll.tollPassesPerJourney;
  delete noToll.vehicleClass;
  delete noToll.evidence.toll;
  const result=logistics.calculateTripCost(noToll);
  assert.equal(result.ok,true);
  assert.equal(result.metrics.tollCostPerJourney,0);
  assert.equal(result.metrics.costPerJourney,509000);
}

if(previous===undefined)delete global.AgroMarketReferences;
else global.AgroMarketReferences=previous;
if(previousFuelData===undefined)delete global.REAL_ECONOMIC_DATA;
else global.REAL_ECONOMIC_DATA=previousFuelData;
console.log("PASS: freight cost components, toll separation, payload limits, and kg allocation.");
