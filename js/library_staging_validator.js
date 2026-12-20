/* Library/DOCX staging validation.
 * Staging is not runtime configuration. Promotion requires explicit approval,
 * provenance, a decision record, and a validated target contract.
 */
(function(root){
  "use strict";

  const EVIDENCE_CLASSES=new Set([
    "empirical_official",
    "audited_company",
    "peer_reviewed_academic",
    "owner_actual",
    "scenario_assumption",
    "unverified_secondary",
    "derived_calculation",
    "conflict_arithmetic_exception"
  ]);
  const APPROVAL_STATUSES=new Set(["pending","owner_approved","rejected","not_required"]);
  const RUNTIME_STATUSES=new Set(["research_only","staging","blocked","approved_parameter","runtime_integrated"]);
  const REQUIRED_PROPERTIES=[
    "record_id","source_doc","page_or_section","metric","value_raw",
    "unit","scope","period","geography","denominator",
    "evidence_class","approval_status","runtime_status","gate"
  ];
  const own=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
  const nonBlank=value=>typeof value==="string"&&value.trim().length>0;

  function validateStagingRecord(record){
    const errors=[];
    if(!record||typeof record!=="object"||Array.isArray(record)){
      return Object.freeze({ok:false,errors:Object.freeze(["record must be an object"])});
    }
    for(const key of REQUIRED_PROPERTIES){
      if(!own(record,key)) errors.push("missing required property: "+key);
    }
    for(const key of ["record_id","source_doc","page_or_section","metric","gate"]){
      if(own(record,key)&&!nonBlank(record[key])) errors.push(key+" must be a non-empty string");
    }
    if(own(record,"value_raw")&&record.value_raw!==null&&
       typeof record.value_raw!=="string"&&typeof record.value_raw!=="number"){
      errors.push("value_raw must preserve a string, finite number, or null");
    }
    if(typeof record.value_raw==="number"&&!Number.isFinite(record.value_raw)){
      errors.push("value_raw numeric value must be finite");
    }
    if(own(record,"evidence_class")&&!EVIDENCE_CLASSES.has(record.evidence_class)){
      errors.push("unsupported evidence_class: "+String(record.evidence_class));
    }
    if(own(record,"approval_status")&&!APPROVAL_STATUSES.has(record.approval_status)){
      errors.push("unsupported approval_status: "+String(record.approval_status));
    }
    if(own(record,"runtime_status")&&!RUNTIME_STATUSES.has(record.runtime_status)){
      errors.push("unsupported runtime_status: "+String(record.runtime_status));
    }

    if(record.evidence_class==="derived_calculation"){
      if(!nonBlank(record.formula)) errors.push("derived_calculation requires formula");
      if(!Array.isArray(record.input_record_ids)||record.input_record_ids.length===0||
         !record.input_record_ids.every(nonBlank)){
        errors.push("derived_calculation requires non-empty input_record_ids");
      }
    }
    if(["empirical_official","audited_company","peer_reviewed_academic"].includes(record.evidence_class)&&
       !nonBlank(record.source_locator)){
      errors.push("empirical evidence requires source_locator");
    }
    if(record.approval_status==="owner_approved"&&!nonBlank(record.decision_id)){
      errors.push("owner_approved requires decision_id");
    }
    if(["approved_parameter","runtime_integrated"].includes(record.runtime_status)){
      if(record.approval_status!=="owner_approved"){
        errors.push("promotion requires approval_status=owner_approved");
      }
      if(!nonBlank(record.decision_id)) errors.push("promotion requires decision_id");
      if(record.value_raw===null) errors.push("null value cannot be promoted to runtime");
      if(record.evidence_class==="conflict_arithmetic_exception"){
        errors.push("arithmetic conflict cannot be promoted before reconciliation");
      }
    }
    if(record.runtime_status==="runtime_integrated"){
      for(const key of ["target_engine","target_schema","target_field","test_id"]){
        if(!nonBlank(record[key])) errors.push("runtime_integrated requires "+key);
      }
    }
    if(record.runtime_status==="research_only"&&record.approval_status==="owner_approved"&&
       !nonBlank(record.decision_id)){
      errors.push("owner approval must retain decision_id");
    }
    return Object.freeze({ok:errors.length===0,errors:Object.freeze(errors)});
  }

  function validateStagingBatch(records){
    if(!Array.isArray(records)) return Object.freeze({ok:false,errors:Object.freeze(["records must be an array"]),recordResults:Object.freeze([])});
    const ids=new Set();
    const errors=[];
    const recordResults=records.map((record,index)=>{
      const result=validateStagingRecord(record);
      if(record&&nonBlank(record.record_id)){
        if(ids.has(record.record_id)) errors.push("duplicate record_id at index "+index+": "+record.record_id);
        ids.add(record.record_id);
      }
      for(const error of result.errors) errors.push("record["+index+"]: "+error);
      return result;
    });
    return Object.freeze({ok:errors.length===0,errors:Object.freeze(errors),recordResults:Object.freeze(recordResults)});
  }

  const api=Object.freeze({
    schemaVersion:1,
    evidenceClasses:Object.freeze(Array.from(EVIDENCE_CLASSES)),
    approvalStatuses:Object.freeze(Array.from(APPROVAL_STATUSES)),
    runtimeStatuses:Object.freeze(Array.from(RUNTIME_STATUSES)),
    validateStagingRecord,
    validateStagingBatch
  });
  root.AgroLibraryStaging=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
