const test=require("node:test");
const assert=require("node:assert/strict");
const resolverApi=require("../js/owner_approval_resolver.js");
const transactionRegistryApi=require("../js/government_transaction_document_registry.js");
const fs=require("node:fs");
const path=require("node:path");
const {execFileSync}=require("node:child_process");
const root=path.join(__dirname,"..");
const canonical=fs.readFileSync(path.join(root,"docs/01-governance/DECISIONS.md"),"utf8");
const generated=fs.readFileSync(path.join(root,"js/owner_decision_index.generated.js"),"utf8");

test("generated decision index is derived from canonical DECISIONS.md without drift",()=>{
  assert.doesNotThrow(()=>execFileSync(process.execPath,[path.join(root,"scripts/generate-owner-decision-index.js"),"--check"],{stdio:"pipe"}));
  assert.match(generated,/sourceBlobSha:/);
  assert.deepEqual(require("../js/owner_decision_index.generated.js").decisions.map(x=>x.id),canonical.split(/\r?\n/)).filter(x=>/^\|\s*D-\d+\s*\|/.test(x)).map(x=>x.split("|")[1].trim()));
});

test("canonical D-001 through D-012 are design decisions, not blanket runtime approvals",()=>{
  const resolver=resolverApi.createResolver();
  for(const id of ["D-001","D-002","D-003","D-004","D-005","D-006","D-007","D-008","D-009","D-010","D-011","D-012"]){
    const result=resolver.resolveDecision({decisionId:id,scope:{parameterId:"tax_rate",eventType:"tax_assessed"},asOf:"2026-12-25"});
    assert.equal(result.eligible,false,id);
    assert.equal(result.code,"decision_has_no_explicit_runtime_grant",id);
  }
});

test("decision resolution requires exact scope and effective date",()=>{
  const index={schemaVersion:"1.0.0",decisions:[{id:"D-999",status:"active"}],runtimeGrants:[{decisionId:"D-999",status:"approved",scope:{parameterId:"inflation_basket",regionId:"lampung"},effectiveFrom:"2026-12-01",effectiveTo:null}]};
  const resolver=resolverApi.createResolver({decisionIndex:index});
  const good=resolver.resolveDecision({decisionId:"D-999",scope:{parameterId:"inflation_basket",regionId:"lampung"},asOf:"2026-12-25"});
  assert.equal(good.eligible,true);
  assert.equal(resolver.resolveDecision({decisionId:"D-999",scope:{parameterId:"inflation_basket"},asOf:"2026-12-25"}).eligible,false);
  assert.equal(resolver.resolveDecision({decisionId:"D-999",scope:{parameterId:"inflation_basket",regionId:"lampung"},asOf:"2026-11-30"}).eligible,false);
  const revoked=resolverApi.createResolver({decisionIndex:{...index,runtimeGrants:[...index.runtimeGrants,{decisionId:"D-999",status:"revoked",scope:{parameterId:"inflation_basket",regionId:"lampung"},effectiveFrom:"2026-12-20",effectiveTo:null}]}});
  assert.equal(revoked.resolveDecision({decisionId:"D-999",scope:{parameterId:"inflation_basket",regionId:"lampung"},asOf:"2026-12-25"}).code,"runtime_grant_revoked");
});

test("evidence resolver requires a canonical owner-approved claim and exact source ownership",()=>{
  const registry={sourceRecords:[{sourceRecordId:"SRC-1",verificationStatus:"owner_confirmed",claims:[{claimId:"SRC-1-C1",status:"corroborated",operationalEligibility:"owner_approved"}]}]};
  const resolver=resolverApi.createResolver();
  assert.equal(resolver.resolveEvidence({registry,sourceRecordId:"SRC-1",claimId:"SRC-1-C1"}).eligible,true);
  assert.equal(resolver.resolveEvidence({registry,sourceRecordId:"SRC-1",claimId:"OTHER-C1"}).eligible,false);
  registry.sourceRecords[0].sourceContext="gameplay_reference";
  assert.equal(resolver.resolveEvidence({registry,sourceRecordId:"SRC-1",claimId:"SRC-1-C1"}).code,"gameplay_reference_not_operational_evidence");
  registry.sourceRecords[0].sourceContext="official_statistic";
  registry.sourceRecords[0].claims[0].status="conflict";
  assert.equal(resolver.resolveEvidence({registry,sourceRecordId:"SRC-1",claimId:"SRC-1-C1"}).eligible,false);
});

test("fiscal transaction evidence requires registered, verified, event-matched source documents",()=>{
  const resolver=resolverApi.createResolver();
  const registry={documents:[
    {documentId:"PO-1",documentType:"purchase_order",status:"verified",eventId:"EV-1",sourceRecordId:"SRC-1"},
    {documentId:"INV-1",documentType:"invoice",status:"verified",eventId:"EV-1",sourceRecordId:"SRC-1"},
    {documentId:"GR-1",documentType:"goods_receipt",status:"verified",eventId:"EV-1",sourceRecordId:"SRC-1"},
    {documentId:"PAY-1",documentType:"payment",status:"verified",eventId:"EV-1",sourceRecordId:"SRC-1"}
  ]};
  const result=resolver.resolveTransactionEvidence({registry,eventType:"procurement_paid",eventId:"EV-1",sourceRecordId:"SRC-1",documentIds:["PO-1","INV-1","GR-1","PAY-1"]});
  assert.equal(result.eligible,true);
  assert.equal(resolver.resolveTransactionEvidence({registry,eventType:"procurement_paid",eventId:"EV-2",sourceRecordId:"SRC-1",documentIds:["PO-1","INV-1","GR-1","PAY-1"]}).eligible,false);
  assert.equal(resolver.resolveTransactionEvidence({registry,eventType:"import_paid",eventId:"EV-1",sourceRecordId:"SRC-1",documentIds:["PO-1","INV-1","GR-1","PAY-1"]}).code,"transaction_document_mismatch_or_unverified");
  const weak=JSON.parse(JSON.stringify(registry)); delete weak.documents[0].contentSha256;
  assert.equal(resolver.resolveTransactionEvidence({registry:weak,eventType:"procurement_paid",eventId:"EV-1",sourceRecordId:"SRC-1",documentIds:["PO-1","INV-1","GR-1","PAY-1"]}).code,"transaction_document_registry_invalid");
});

test("verified document dates reject impossible calendar dates",()=>{
  const document={documentId:"DATE-1",documentType:"invoice",status:"verified",eventId:"EV-1",eventType:"non_tax_revenue",sourceRecordId:"SRC-1",documentDate:"2026-02-31",evidenceLocator:"library://date-test",contentSha256:"c".repeat(64),verifiedBy:"test-verifier",verifiedAt:"2026-12-25T00:00:00Z",verificationMethod:"test"};
  const candidate={schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents:[document],notes:[]};
  assert.ok(api.validateRegistry(candidate).errors.includes("documents[0]_verified_document_date_required"));
});
