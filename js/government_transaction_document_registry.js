/* Strict validator for the government transaction-document evidence registry.
 * Registry records are references to original artifacts, not substitutes for them.
 * No ingestion or verification is inferred by this module.
 */
(function(root){
  "use strict";
  const DOC_TYPES=new Set([
    "opening_balance_statement","tax_assessment","payment","refund_approval",
    "customs_assessment","invoice","policy_award","beneficiary_claim",
    "purchase_order","goods_receipt","commercial_invoice","customs_declaration",
    "loan_contract","interest_schedule","debt_contract","disbursement",
    "stocktake_report","loss_approval"
  ]);
  const nonBlank=v=>typeof v==="string"&&v.trim().length>0;
  const isoDate=v=>{if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const parsed=new Date(v+"T00:00:00Z");return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===v;};
  const isoDateTime=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(v)&&isoDate(v.slice(0,10))&&!Number.isNaN(Date.parse(v));
  function validateRegistry(registry){
    const errors=[];
    if(!registry||typeof registry!=="object"||Array.isArray(registry)) return {valid:false,errors:["registry_must_be_object"],documentCount:0};
    if(registry.schemaVersion!=="1.0.0") errors.push("unsupported_schema_version");
    if(registry.registryId!=="government-transaction-documents") errors.push("invalid_registry_id");
    if(!["staging_blocked","evidence_present"].includes(registry.status)) errors.push("invalid_registry_status");
    if(!Array.isArray(registry.documents)) errors.push("documents_must_be_array");
    const docs=Array.isArray(registry.documents)?registry.documents:[];
    const ids=new Set();
    docs.forEach((doc,i)=>{
      const p="documents["+i+"]";
      if(!doc||typeof doc!=="object"||Array.isArray(doc)){errors.push(p+"_must_be_object");return;}
      if(!nonBlank(doc.documentId)) errors.push(p+"_document_id_required");
      else if(ids.has(doc.documentId)) errors.push(p+"_duplicate_document_id");
      else ids.add(doc.documentId);
      if(!DOC_TYPES.has(doc.documentType)) errors.push(p+"_invalid_document_type");
      if(!["pending","verified","rejected"].includes(doc.status)) errors.push(p+"_invalid_status");
      if(!nonBlank(doc.eventId)) errors.push(p+"_event_id_required");
      if(!nonBlank(doc.eventType)) errors.push(p+"_event_type_required");
      if(!nonBlank(doc.sourceRecordId)) errors.push(p+"_source_record_id_required");
      validateTransactionData(doc,i,errors);
      if(doc.status==="verified"){
        if(!isoDate(doc.documentDate)) errors.push(p+"_verified_document_date_required");
        if(!nonBlank(doc.evidenceLocator)) errors.push(p+"_verified_evidence_locator_required");
        if(typeof doc.contentSha256!=="string"||! /^[a-f0-9]{64}$/.test(doc.contentSha256)) errors.push(p+"_verified_sha256_required");
        if(!nonBlank(doc.verifiedBy)) errors.push(p+"_verified_by_required");
        if(!isoDateTime(doc.verifiedAt)) errors.push(p+"_verified_at_required");
        if(!nonBlank(doc.verificationMethod)) errors.push(p+"_verification_method_required");
      }
    });
    if(registry.status==="staging_blocked"&&docs.length>0) errors.push("nonempty_registry_cannot_be_staging_blocked");
    if(registry.status==="evidence_present"&&docs.length===0) errors.push("empty_registry_cannot_claim_evidence_present");
    return Object.freeze({valid:errors.length===0,errors:Object.freeze(errors),documentCount:docs.length,registryId:registry.registryId||null,status:registry.status||null});
  }
  function validateTransactionData(doc,index,errors){
    const data=doc.transactionData;
    if(data===undefined)return;
    const p="documents["+index+"].transactionData";
    if(!data||typeof data!=="object"||Array.isArray(data)){errors.push(p+"_must_be_object");return;}
    const allowedData=new Set(["documentNumber","counterpartyId","currency","subtotalAmount","taxAmount","totalAmount","lineItems","relatedDocumentIds","reversalOfDocumentId"]);
    Object.keys(data).forEach(key=>{if(!allowedData.has(key))errors.push(p+"_unknown_property:"+key);});
    if(data.currency!==undefined&&!(typeof data.currency==="string"&&/^[A-Z]{3}$/.test(data.currency)))errors.push(p+"_invalid_currency");
    for(const field of ["subtotalAmount","taxAmount","totalAmount"]){
      if(data[field]!==undefined&&(!Number.isFinite(data[field])||data[field]<0))errors.push(p+"_invalid_"+field);
    }
    if(data.lineItems!==undefined&&!Array.isArray(data.lineItems))errors.push(p+"_line_items_must_be_array");
    const lines=Array.isArray(data.lineItems)?data.lineItems:[];
    lines.forEach((line,j)=>{
      const q=p+".lineItems["+j+"]";
      if(!line||typeof line!=="object"||Array.isArray(line)){errors.push(q+"_must_be_object");return;}
      const allowedLine=new Set(["commodityId","productForm","quantity","quantityUnit","unitPrice","lineAmount"]);
      Object.keys(line).forEach(key=>{if(!allowedLine.has(key))errors.push(q+"_unknown_property:"+key);});
      if(!nonBlank(line.commodityId))errors.push(q+"_commodity_id_required");
      if(!Number.isFinite(line.quantity)||line.quantity<=0)errors.push(q+"_invalid_quantity");
      if(!nonBlank(line.quantityUnit))errors.push(q+"_quantity_unit_required");
      if(line.unitPrice!==undefined&&(!Number.isFinite(line.unitPrice)||line.unitPrice<0))errors.push(q+"_invalid_unit_price");
      if(line.lineAmount!==undefined&&(!Number.isFinite(line.lineAmount)||line.lineAmount<0))errors.push(q+"_invalid_line_amount");
      if(line.unitPrice!==undefined&&line.lineAmount!==undefined){
        const expected=line.quantity*line.unitPrice;
        if(Math.abs(expected-line.lineAmount)>Math.max(0.000001,Math.abs(expected)*1e-9))errors.push(q+"_line_amount_mismatch");
      }
    });
    if(data.relatedDocumentIds!==undefined&&(!Array.isArray(data.relatedDocumentIds)||data.relatedDocumentIds.some(id=>!nonBlank(id))||new Set(data.relatedDocumentIds).size!==data.relatedDocumentIds.length))errors.push(p+"_invalid_related_document_ids");
    if(data.reversalOfDocumentId!==undefined&&!nonBlank(data.reversalOfDocumentId))errors.push(p+"_invalid_reversal_reference");
  }
  const api=Object.freeze({version:"1.1.0",documentTypes:Object.freeze(Array.from(DOC_TYPES)),validateRegistry,validateTransactionData});
  root.AgroGovernmentTransactionDocumentRegistry=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
