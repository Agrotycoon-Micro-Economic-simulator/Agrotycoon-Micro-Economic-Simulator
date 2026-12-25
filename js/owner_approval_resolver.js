/* Shared fail-closed approval and evidence resolver. */
(function(root){
  "use strict";
  const indexDefault=root.AgroOwnerDecisionIndex||(typeof module!=="undefined"&&module.exports?require("./owner_decision_index.generated.js"):null);\n  const transactionRegistryApi=root.AgroGovernmentTransactionDocumentRegistry||(typeof module!=="undefined"&&module.exports?require("./government_transaction_document_registry.js"):null);
  const nonBlank=value=>typeof value==="string"&&value.trim().length>0;
  const isoDate=value=>typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value);
  const denied=(code,details={})=>Object.freeze({eligible:false,status:"blocked",code,...details});
  function createResolver(options={}){
    const index=options.decisionIndex||indexDefault;
    function resolveDecision(request={}){
      const id=request.decisionId;
      if(!nonBlank(id)) return denied("decision_id_missing");
      if(!index||index.schemaVersion!=="1.0.0"||!Array.isArray(index.decisions)||!Array.isArray(index.runtimeGrants)) return denied("canonical_decision_index_unavailable");
      const decision=index.decisions.find(row=>row&&row.id===id);
      if(!decision) return denied("decision_id_not_in_canonical_register",{decisionId:id});
      if(decision.status!=="active") return denied("decision_not_active",{decisionId:id,decisionStatus:decision.status});
      const scope=request.scope;
      if(!scope||typeof scope!=="object"||Array.isArray(scope)||!Object.keys(scope).length||Object.values(scope).some(v=>v===null||v===undefined||typeof v==="object"||String(v).trim()==="")) return denied("exact_runtime_scope_required",{decisionId:id});
      const asOf=request.asOf;
      if(!isoDate(asOf)) return denied("effective_date_required",{decisionId:id});
      const grants=index.runtimeGrants.filter(grant=>grant&&grant.decisionId===id);
      if(!grants.length) return denied("decision_has_no_explicit_runtime_grant",{decisionId:id});
      const matching=grants.filter(grant=>{
        if(!["approved","revoked"].includes(grant.status)||!grant.scope||typeof grant.scope!=="object"||Array.isArray(grant.scope)) return false;
        const grantKeys=Object.keys(grant.scope).sort(), requestKeys=Object.keys(scope).sort();
        if(grantKeys.length!==requestKeys.length||grantKeys.some((key,i)=>key!==requestKeys[i])) return false;
        if(grantKeys.some(key=>String(grant.scope[key])!==String(scope[key]))) return false;
        if(!isoDate(grant.effectiveFrom)||asOf<grant.effectiveFrom) return false;
        if(grant.effectiveTo!==null&&grant.effectiveTo!==undefined&&(!isoDate(grant.effectiveTo)||asOf>grant.effectiveTo)) return false;
        return true;
      }).at(-1);
      if(!matching) return denied("no_exact_active_runtime_grant",{decisionId:id});
      if(matching.status!=="approved") return denied("runtime_grant_revoked",{decisionId:id});
      if(!isoDate(matching.effectiveFrom)||asOf<matching.effectiveFrom||(matching.effectiveTo!==null&&matching.effectiveTo!==undefined&&(!isoDate(matching.effectiveTo)||asOf>matching.effectiveTo))) return denied("runtime_grant_outside_effective_period",{decisionId:id});
      return Object.freeze({eligible:true,status:"approved",code:"exact_runtime_grant_match",decisionId:id,scope:Object.freeze({...scope}),effectiveFrom:matching.effectiveFrom,effectiveTo:matching.effectiveTo||null});
    }
    function resolveEvidence(request={}){
      const registry=request.registry;
      if(!registry||!Array.isArray(registry.sourceRecords)) return denied("canonical_evidence_registry_unavailable");
      if(!nonBlank(request.sourceRecordId)) return denied("source_record_id_missing");
      if(!nonBlank(request.claimId)) return denied("claim_id_missing");
      const source=registry.sourceRecords.find(row=>row&&row.sourceRecordId===request.sourceRecordId);
      if(!source) return denied("source_record_not_found",{sourceRecordId:request.sourceRecordId});
      const claim=Array.isArray(source.claims)?source.claims.find(row=>row&&row.claimId===request.claimId):null;
      if(!claim) return denied("claim_not_owned_by_source_record",{sourceRecordId:request.sourceRecordId,claimId:request.claimId});
      if(claim.status==="conflict"||claim.operationalEligibility==="blocked") return denied("claim_blocked",{sourceRecordId:request.sourceRecordId,claimId:request.claimId});
      if(source.sourceContext==="gameplay_reference") return denied("gameplay_reference_not_operational_evidence",{sourceRecordId:request.sourceRecordId});
      if(!["corroborated","owner_confirmed"].includes(source.verificationStatus)||!["observed","corroborated"].includes(claim.status)||claim.operationalEligibility!=="owner_approved") return denied("evidence_is_research_only",{sourceRecordId:request.sourceRecordId,claimId:request.claimId,sourceVerificationStatus:source.verificationStatus,claimStatus:claim.status,operationalEligibility:claim.operationalEligibility});
      return Object.freeze({eligible:true,status:"approved",code:"owner_approved_claim_resolved",sourceRecordId:source.sourceRecordId,claimId:claim.claimId});
    }
    const requiredDocuments={
      opening_treasury:["opening_balance_statement"],tax_assessed:["tax_assessment"],tax_collected:["tax_assessment","payment"],tax_refunded:["refund_approval","payment"],tariff_collected:["customs_assessment","payment"],non_tax_revenue:["invoice","payment"],subsidy_paid:["policy_award","beneficiary_claim","payment"],procurement_paid:["purchase_order","invoice","goods_receipt","payment"],import_paid:["purchase_order","commercial_invoice","customs_declaration","goods_receipt","payment"],infrastructure_acquired:["purchase_order","invoice","goods_receipt","payment"],infrastructure_expense_paid:["invoice","payment"],transfer_paid:["beneficiary_claim","payment"],interest_accrued:["loan_contract","interest_schedule"],interest_paid:["loan_contract","payment"],interest_settled:["loan_contract","payment"],debt_issued:["debt_contract","disbursement"],debt_principal_repaid:["debt_contract","payment"],inventory_loss:["stocktake_report","loss_approval"]
    };
    function resolveTransactionEvidence(request={}){
      const registry=request.registry;
      if(!registry||!Array.isArray(registry.documents)) return denied("transaction_document_registry_unavailable");\n      if(!transactionRegistryApi||typeof transactionRegistryApi.validateRegistry!=="function") return denied("transaction_document_registry_validator_unavailable");\n      const registryValidation=transactionRegistryApi.validateRegistry(registry);\n      if(!registryValidation.valid) return denied("transaction_document_registry_invalid",{registryErrors:registryValidation.errors});
      const required=requiredDocuments[request.eventType];
      if(!required) return denied("transaction_document_requirements_undefined",{eventType:request.eventType||null});
      const supplied=Array.isArray(request.documentIds)?request.documentIds:[];
      if(!supplied.length||supplied.some(id=>!nonBlank(id))||new Set(supplied).size!==supplied.length) return denied("transaction_document_ids_missing_or_duplicate");
      const matched=supplied.map(id=>registry.documents.find(doc=>doc&&doc.documentId===id));
      if(matched.some(doc=>!doc)) return denied("transaction_document_not_found");
      if(matched.some(doc=>doc.status!=="verified"||doc.eventId!==request.eventId||doc.eventType!==request.eventType||doc.sourceRecordId!==request.sourceRecordId)) return denied("transaction_document_mismatch_or_unverified");
      const types=new Set(matched.map(doc=>doc.documentType));
      const missing=required.filter(type=>!types.has(type));
      if(missing.length) return denied("required_transaction_documents_missing",{missingDocumentTypes:missing});
      return Object.freeze({eligible:true,status:"approved",code:"transaction_documents_resolved",documentIds:Object.freeze(supplied.slice())});
    }
    return Object.freeze({resolveDecision,resolveEvidence,resolveTransactionEvidence});
  }
  const api=Object.freeze({version:"1.0.0",createResolver,resolveDecision:request=>createResolver().resolveDecision(request),resolveEvidence:request=>createResolver().resolveEvidence(request),resolveTransactionEvidence:request=>createResolver().resolveTransactionEvidence(request)});
  root.AgroOwnerApprovalResolver=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
