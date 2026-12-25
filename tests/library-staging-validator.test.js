const test=require("node:test");
const assert=require("node:assert/strict");
const {
  validateStagingRecord,
  validateStagingBatch
}=require("../js/library_staging_validator.js");

function record(overrides={}){
  return {
    record_id:"DOCX-HARGA-001",
    source_doc:"harga komoditi.docx",
    page_or_section:"halaman 3, tabel skenario broiler",
    metric:"harga livebird",
    value_raw:"Rp36.000/kg",
    unit:"Rp/kg berat hidup",
    scope:"contoh skenario peternak",
    period:null,
    geography:null,
    denominator:"per kg berat hidup",
    evidence_class:"scenario_assumption",
    approval_status:"pending",
    runtime_status:"research_only",
    gate:"source_validation",
    ...overrides
  };
}

test("staging preserves raw scenario values and explicit missing scope as research-only",()=>{
  const result=validateStagingRecord(record());
  assert.equal(result.ok,true);
  assert.deepEqual(result.errors,[]);
});

test("null raw value is valid as a missing research observation, not as zero",()=>{
  const result=validateStagingRecord(record({value_raw:null,scope:null,period:null,geography:null,denominator:null}));
  assert.equal(result.ok,true);
});

test("official evidence requires a source locator",()=>{
  const result=validateStagingRecord(record({evidence_class:"empirical_official"}));
  assert.equal(result.ok,false);
  assert.ok(result.errors.some(error=>error.includes("source_locator")));
});

test("derived calculations require formula and source record lineage",()=>{
  const invalid=validateStagingRecord(record({evidence_class:"derived_calculation"}));
  assert.equal(invalid.ok,false);
  assert.ok(invalid.errors.some(error=>error.includes("formula")));
  assert.ok(invalid.errors.some(error=>error.includes("input_record_ids")));
  const valid=validateStagingRecord(record({
    evidence_class:"derived_calculation",
    formula:"quantity × unit_price",
    input_record_ids:["SRC-001","SRC-002"]
  }));
  assert.equal(valid.ok,true);
});

test("runtime promotion requires explicit owner approval and decision lineage",()=>{
  const invalid=validateStagingRecord(record({runtime_status:"approved_parameter"}));
  assert.equal(invalid.ok,false);
  assert.ok(invalid.errors.some(error=>error.includes("owner_approved")));
  const valid=validateStagingRecord(record({
    evidence_class:"scenario_assumption",
    approval_status:"owner_approved",
    decision_id:"D-TEST-001",
    runtime_status:"approved_parameter"
  }));
  assert.equal(valid.ok,true);
});

test("runtime integration requires target contract and test identifiers",()=>{
  const valid=validateStagingRecord(record({
    evidence_class:"scenario_assumption",
    approval_status:"owner_approved",
    decision_id:"D-TEST-002",
    runtime_status:"runtime_integrated",
    target_engine:"AgroMarket",
    target_schema:"market-price-v1",
    target_field:"initialAnchor",
    test_id:"library-staging.runtime-promotion"
  }));
  assert.equal(valid.ok,true);
});

test("null and unresolved arithmetic conflicts cannot be promoted",()=>{
  const approved={
    approval_status:"owner_approved",
    decision_id:"D-TEST-003",
    runtime_status:"approved_parameter"
  };
  const nullValue=validateStagingRecord(record({...approved,value_raw:null}));
  assert.equal(nullValue.ok,false);
  assert.ok(nullValue.errors.some(error=>error.includes("null value")));
  const conflict=validateStagingRecord(record({...approved,evidence_class:"conflict_arithmetic_exception"}));
  assert.equal(conflict.ok,false);
  assert.ok(conflict.errors.some(error=>error.includes("arithmetic conflict")));
});

test("batch validation rejects duplicate stable record IDs",()=>{
  const result=validateStagingBatch([record(),record({source_doc:"data game.docx"})]);
  assert.equal(result.ok,false);
  assert.ok(result.errors.some(error=>error.includes("duplicate record_id")));
});

test("batch validation rejects non-array input",()=>{
  const result=validateStagingBatch({});
  assert.equal(result.ok,false);
  assert.ok(result.errors.some(error=>error.includes("records must be an array")));
});

test("machine-readable schema matches validator evidence and promotion enums",()=>{
  const fs=require("node:fs");
  const path=require("node:path");
  const schema=JSON.parse(fs.readFileSync(path.join(__dirname,"../data/library_staging/record.schema.json"),"utf8"));
  assert.equal(schema.$id,"urn:agrotycoon:library-staging-record:v1");
  assert.deepEqual(schema.properties.evidence_class.enum.slice().sort(),require("../js/library_staging_validator.js").evidenceClasses.slice().sort());
  assert.deepEqual(schema.properties.approval_status.enum.slice().sort(),require("../js/library_staging_validator.js").approvalStatuses.slice().sort());
  assert.deepEqual(schema.properties.runtime_status.enum.slice().sort(),require("../js/library_staging_validator.js").runtimeStatuses.slice().sort());
  assert.ok(schema.required.includes("value_raw"));
  assert.equal(schema.allOf.length,4);
});

test("selected data game blueprint records remain validated staging-only inputs",()=>{
  const fs=require("node:fs");
  const path=require("node:path");
  const records=JSON.parse(fs.readFileSync(path.join(__dirname,"../data/library_staging/data_game_blueprint_records.json"),"utf8"));
  const result=validateStagingBatch(records);
  assert.equal(result.ok,true,result.errors.join("; "));
  assert.ok(records.length>=30);
  assert.ok(records.every(item=>item.source_doc==="data game.docx"));
  assert.ok(records.every(item=>item.runtime_status==="research_only"));
  assert.ok(records.every(item=>item.approval_status==="pending"));
  assert.ok(records.some(item=>item.evidence_class==="conflict_arithmetic_exception"));
  assert.equal(new Set(records.map(item=>item.record_id)).size,records.length);
});
