const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const api=require("../js/government_transaction_document_registry.js");
const registry=JSON.parse(fs.readFileSync(path.join(__dirname,"../data/government/transaction-document-registry.json"),"utf8"));

test("canonical transaction-document registry is intentionally empty and fail-closed",()=>{
  const result=api.validateRegistry(registry);
  assert.equal(result.valid,true);
  assert.equal(result.documentCount,0);
  assert.equal(result.status,"staging_blocked");
  assert.equal(registry.status,"staging_blocked");
});

test("verified transaction documents require immutable artifact provenance and verifier metadata",()=>{
  const valid={schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents:[{
    documentId:"TEST-PO-001",documentType:"purchase_order",status:"verified",eventId:"TEST-EVENT-001",eventType:"procurement_paid",sourceRecordId:"TEST-SOURCE-001",
    documentDate:"2026-12-20",evidenceLocator:"library://test/po-001",contentSha256:"b".repeat(64),verifiedBy:"test-verifier",verifiedAt:"2026-12-25T00:00:00Z",verificationMethod:"test-only artifact hash comparison"
  }],notes:[]};
  assert.equal(api.validateRegistry(valid).valid,true);
  delete valid.documents[0].contentSha256;
  assert.equal(api.validateRegistry(valid).valid,false);
  assert.ok(api.validateRegistry(valid).errors.includes("documents[0]_verified_sha256_required"));
});

test("duplicate document IDs and inconsistent empty/nonempty registry statuses are rejected",()=>{
  const base={documentId:"DUP-1",documentType:"invoice",status:"pending",eventId:"EV-1",eventType:"non_tax_revenue",sourceRecordId:"SRC-1"};
  const duplicate={schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents:[base,{...base}],notes:[]};
  assert.ok(api.validateRegistry(duplicate).errors.includes("documents[1]_duplicate_document_id"));
  assert.ok(api.validateRegistry({...registry,status:"evidence_present"}).errors.includes("empty_registry_cannot_claim_evidence_present"));
  assert.ok(api.validateRegistry({...registry,status:"staging_blocked",documents:[base]}).errors.includes("nonempty_registry_cannot_be_staging_blocked"));
});

test("schema and runtime validator agree on the canonical registry identity",()=>{
  const schema=JSON.parse(fs.readFileSync(path.join(__dirname,"../data/government/transaction-document-registry.schema.json"),"utf8"));
  assert.equal(schema.properties.schemaVersion.const,registry.schemaVersion);
  assert.equal(schema.properties.registryId.const,registry.registryId);
  assert.deepEqual(schema.properties.status.enum,["staging_blocked","evidence_present"]);
});

test("verified timestamps reject impossible calendar dates",()=>{
  const document={documentId:"TIME-1",documentType:"invoice",status:"verified",eventId:"EV-1",eventType:"non_tax_revenue",sourceRecordId:"SRC-1",documentDate:"2026-02-28",evidenceLocator:"library://time-test",contentSha256:"d".repeat(64),verifiedBy:"test-verifier",verifiedAt:"2026-02-31T12:00:00Z",verificationMethod:"test"};
  const candidate={schemaVersion:"1.0.0",registryId:"government-transaction-documents",status:"evidence_present",documents:[document],notes:[]};
  assert.ok(api.validateRegistry(candidate).errors.includes("documents[0]_verified_at_required"));
});
