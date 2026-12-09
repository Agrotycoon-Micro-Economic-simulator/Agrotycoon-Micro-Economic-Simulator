/* Freight operating-cost engine.
 * All amounts are IDR. Physical distances, payloads, fuel efficiency, and
 * prices must be supplied explicitly; this module never invents defaults.
 * Toll, fuel, driver, loading, running-cost, and monthly fixed-cost components
 * are kept separate to prevent double counting.
 */
(function(root){
  "use strict";

  const FIXED_KEYS=["depreciation","financing","permitsAndAdmin","insurance","driverSalary"];
  const EVIDENCE_KEYS=["fuel","vehicleOperating","driver","loading","fixed","payload"];
  const finite=value=>typeof value==="number"&&Number.isFinite(value);
  const nonNegative=value=>finite(value)&&value>=0;
  const positive=value=>finite(value)&&value>0;
  const own=(obj,key)=>Object.prototype.hasOwnProperty.call(obj||{},key);

  function normalize(value){
    return String(value||"").trim().toLowerCase().replace(/\s+/g," ");
  }

  function getFuelPriceReference(product,geography){
    const data=root.REAL_ECONOMIC_DATA||{};
    const snapshot=data.fuelPriceSnapshots;
    if(!snapshot||!Array.isArray(snapshot.records))return null;
    const wantedProduct=String(product||"").trim();
    const wantedGeography=normalize(geography);
    if(!wantedProduct||!wantedGeography)return null;
    const record=snapshot.records.find(item=>
      (Array.isArray(item.provinces)&&item.provinces.some(value=>normalize(value)===wantedGeography))||
      (Array.isArray(item.localities)&&item.localities.some(value=>normalize(value)===wantedGeography))
    );
    if(!record)return null;
    const override=Object.entries(record.provinceOverrides||{}).find(([name])=>normalize(name)===wantedGeography);
    const prices=Object.assign({},record.prices||{},override?override[1]:{});
    const productKey=value=>String(value||"").toLowerCase().replace(/[^a-z0-9]/g,"");
    const normalizedProduct=productKey(wantedProduct);
    const matchedPrice=Object.entries(prices).find(([key])=>productKey(key)===normalizedProduct);
    const price=matchedPrice?matchedPrice[1]:undefined;
    if(!positive(price))return null;
    const source=data.sources&&data.sources[snapshot.sourceKey]||{};
    return Object.freeze({
      ok:true,product:wantedProduct,geography:String(geography),region:record.region,
      pricePerLiter:price,unit:"Rp/liter",period:snapshot.period||source.period||null,
      source:source.publisher||null,sourceUrl:source.url||null,primarySourceUrl:source.primarySourceUrl||null,
      qualityStatus:source.qualityStatus||snapshot.coverageStatus||"source_quality_unspecified",
      live:false,
      evidence:{kind:"derived_from_source",sourceUrl:source.url||null,period:snapshot.period||source.period||null,
        geography:String(geography),qualityStatus:source.qualityStatus||snapshot.coverageStatus||null}
    });
  }

  function validate(input){
    const errors=[];
    if(!input||typeof input!=="object")return {ok:false,errors:["input_must_be_object"]};
    if(typeof input.id!=="string"||!input.id.trim())errors.push("id_required");
    ["distanceKm","payloadCapacityKg","payloadKg","fuelEfficiencyKmPerLiter","fuelPricePerLiter",
      "maintenanceCostPerKm","oilCostPerKm","tireCostPerKm","driverVariableCostPerJourney",
      "loadingCostPerJourney","otherNonTollCostPerJourney"].forEach(key=>{
      if(!own(input,key)||!nonNegative(input[key]))errors.push(key+"_must_be_explicit_non_negative_number");
    });
    ["distanceKm","payloadCapacityKg","payloadKg","fuelEfficiencyKmPerLiter"].forEach(key=>{
      if(own(input,key)&&!positive(input[key]))errors.push(key+"_must_be_greater_than_zero");
    });
    if(positive(input.payloadKg)&&positive(input.payloadCapacityKg)&&input.payloadKg>input.payloadCapacityKg){
      errors.push("payload_exceeds_vehicle_capacity");
    }
    if(!Number.isSafeInteger(input.tripsPerMonth)||input.tripsPerMonth<1)errors.push("tripsPerMonth_must_be_positive_integer");
    if(!["stand","upstream","chain"].includes(input.scope))errors.push("scope_must_be_stand_upstream_or_chain");
    if(!input.fixedVehicleCostsMonthly||typeof input.fixedVehicleCostsMonthly!=="object")errors.push("fixedVehicleCostsMonthly_required");
    else FIXED_KEYS.forEach(key=>{
      if(!own(input.fixedVehicleCostsMonthly,key)||!nonNegative(input.fixedVehicleCostsMonthly[key])){
        errors.push("fixedVehicleCostsMonthly."+key+"_must_be_explicit_non_negative_number");
      }
    });
    if(!Array.isArray(input.tollSegments))errors.push("tollSegments_must_be_array_use_empty_array_for_no_toll");
    if(Array.isArray(input.tollSegments)&&input.tollSegments.length){
      if(!["I","II","III","IV","V"].includes(String(input.vehicleClass||"").toUpperCase()))errors.push("valid_vehicleClass_required_for_toll");
      if(!Number.isSafeInteger(input.tollPassesPerJourney)||input.tollPassesPerJourney<1)errors.push("tollPassesPerJourney_must_be_positive_integer");
    }
    if(!input.evidence||typeof input.evidence!=="object")errors.push("evidence_metadata_required");
    else EVIDENCE_KEYS.forEach(key=>{
      if(!input.evidence[key]||typeof input.evidence[key]!=="object")errors.push("evidence."+key+"_required");
    });
    if(Array.isArray(input.tollSegments)&&input.tollSegments.length&&(!input.evidence||!input.evidence.toll)){
      errors.push("evidence.toll_required_when_toll_segments_exist");
    }
    return {ok:errors.length===0,errors};
  }

  function evidenceQuality(input){
    const evidence=input.evidence||{};
    const required=EVIDENCE_KEYS.concat(input.tollSegments&&input.tollSegments.length?["toll"]:[]);
    const statuses=required.map(key=>{
      const item=evidence[key];
      if(!item||!item.kind)return "unknown";
      if(["official_observation","derived_from_source"].includes(item.kind)){
        return typeof item.sourceUrl==="string"&&item.sourceUrl.trim()&&typeof item.period==="string"&&item.period.trim()
          ?"source-backed":"incomplete-provenance";
      }
      if(["game_parameter","experimental_assumption"].includes(item.kind))return "assumption";
      return "unknown";
    });
    if(statuses.some(status=>status==="unknown"||status==="incomplete-provenance"))return "incomplete-provenance";
    return statuses.every(status=>status==="source-backed")?"source-backed":"assumption-containing";
  }

  function calculateTripCost(input){
    const validation=validate(input);
    if(!validation.ok)return {ok:false,complete:false,errors:validation.errors,metrics:null};
    const tollSegments=input.tollSegments;
    let tollPerJourney=0;
    let tollEvidence=null;
    if(tollSegments.length){
      const refs=root.AgroMarketReferences;
      if(!refs||typeof refs.calculateTollCost!=="function"){
        return {ok:false,complete:false,errors:["market_reference_toll_calculator_unavailable"],metrics:null};
      }
      const toll=refs.calculateTollCost(tollSegments,String(input.vehicleClass).toUpperCase(),input.tollPassesPerJourney);
      if(!toll.ok)return {ok:false,complete:false,errors:["toll_calculation_failed:"+toll.reason],metrics:null};
      tollPerJourney=toll.total;
      tollEvidence=toll;
    }
    const fuelLitersPerJourney=input.distanceKm/input.fuelEfficiencyKmPerLiter;
    const fuelCostPerJourney=fuelLitersPerJourney*input.fuelPricePerLiter;
    const oilCostPerJourney=input.distanceKm*input.oilCostPerKm;
    const tireCostPerJourney=input.distanceKm*input.tireCostPerKm;
    const maintenanceCostPerJourney=input.distanceKm*input.maintenanceCostPerKm;
    const fixedMonthly=FIXED_KEYS.reduce((sum,key)=>sum+input.fixedVehicleCostsMonthly[key],0);
    const fixedCostPerJourney=fixedMonthly/input.tripsPerMonth;
    const breakdown={
      tollPerJourney,
      fuel:{liters:fuelLitersPerJourney,cost:fuelCostPerJourney},
      driverVariableCostPerJourney:input.driverVariableCostPerJourney,
      driverSalaryAllocationPerJourney:input.fixedVehicleCostsMonthly.driverSalary/input.tripsPerMonth,
      loadingCostPerJourney:input.loadingCostPerJourney,
      oilCostPerJourney,
      tireCostPerJourney,
      maintenanceCostPerJourney,
      fixedVehicleCosts:{...input.fixedVehicleCostsMonthly,totalMonthly:fixedMonthly,allocatedPerJourney:fixedCostPerJourney},
      otherNonTollCostPerJourney:input.otherNonTollCostPerJourney
    };
    const costPerJourney=tollPerJourney+fuelCostPerJourney+input.driverVariableCostPerJourney+
      input.loadingCostPerJourney+oilCostPerJourney+tireCostPerJourney+
      maintenanceCostPerJourney+fixedCostPerJourney+input.otherNonTollCostPerJourney;
    const monthlyCost=costPerJourney*input.tripsPerMonth;
    const shippedKgMonthly=input.payloadKg*input.tripsPerMonth;
    const costPerKg=costPerJourney/input.payloadKg;
    const evidenceStatus=evidenceQuality(input);
    const result={
      ok:true,complete:true,evidenceStatus,currency:"IDR",scope:input.scope,
      metrics:{
        distanceKmPerJourney:input.distanceKm,
        payloadKgPerJourney:input.payloadKg,
        payloadCapacityKg:input.payloadCapacityKg,
        loadFactorPercent:input.payloadKg/input.payloadCapacityKg*100,
        fuelLitersPerJourney,
        tollCostPerJourney:tollPerJourney,
        variableOperatingCostPerJourney:fuelCostPerJourney+oilCostPerJourney+tireCostPerJourney+maintenanceCostPerJourney,
        fixedCostPerJourney,
        costPerJourney,
        tripsPerMonth:input.tripsPerMonth,
        monthlyCost,
        shippedKgMonthly,
        costPerKg,
        costPerTon:costPerKg*1000
      },
      breakdown,tollEvidence,
      evidence:{...input.evidence,toll:input.evidence.toll||null},
      assumptions:{
        distanceBasis:"distanceKm_is_total_distance_for_one_completed_journey_including_any_return_leg",
        payloadBasis:"payloadKg_is_actual_loaded_saleable_payload_per_journey",
        fixedCostAllocation:"monthly_fixed_vehicle_costs_divided_by_tripsPerMonth",
        tollBasis:"official_origin_destination_tariff_times_tollPassesPerJourney",
        exclusions:["cargo insurance","cold-chain energy unless included in otherNonTollCostPerJourney","spoilage and shrinkage","warehouse rent unless included in fixed costs","taxes not explicitly entered"]
      }
    };
    result.unitEconomicsCost={
      id:input.id,
      costPerSaleableUnit:costPerKg,
      allocatedSaleableUnitsMonthly:shippedKgMonthly,
      allocationUnit:"kg",
      scope:input.scope,
      evidence:{
        kind:"experimental_assumption",
        sourceUrl:"js/logistics_cost_engine.js",
        period:"scenario-derived freight cost",
        evidenceStatus,
        note:"Composite freight cost; inspect component evidence on the logistics result. Not a single official tariff."
      }
    };
    return result;
  }

  root.AgroLogisticsCost=Object.freeze({version:"1.0.0",validate,evidenceQuality,getFuelPriceReference,calculateTripCost});
  if(typeof module!=="undefined"&&module.exports)module.exports=root.AgroLogisticsCost;
})(typeof window!=="undefined"?window:globalThis);
