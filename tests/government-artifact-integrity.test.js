const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const integrity=require("../js/government_artifact_integrity.js");

test("original bytes produce a SHA-256 match without claiming issuer authentication",()=>{
 const bytes=Buffer.from("original supplier invoice bytes","utf8");
 const expected=crypto.createHash("sha256").update(bytes).digest("hex");
 const result=integrity.inspectArtifactBytes({bytes,expectedSha256:expected});
 assert.equal(result.status,"hash_match_only");
 assert.equal(result.integrityStatus,"match");
 assert.equal(result.sha256,expected);
 assert.equal(result.byteLength,bytes.byteLength);
 assert.equal(result.issuerIdentityStatus,"pending");
 assert.equal(result.counterpartyIdentityStatus,"pending");
 assert.ok(result.warnings.includes("issuer_identity_not_verified_by_hash"));
});

test("hash mismatch is blocked and never returned as verified",()=>{
 const result=integrity.inspectArtifactBytes({bytes:Buffer.from("tampered"),expectedSha256:"a".repeat(64)});
 assert.equal(result.status,"blocked_hash_mismatch");
 assert.equal(result.integrityStatus,"mismatch");
 assert.ok(result.errors.includes("artifact_sha256_mismatch"));
 assert.equal(result.issuerIdentityStatus,"pending");
});

test("missing expected hash computes a digest but remains unverified",()=>{
 const result=integrity.inspectArtifactBytes({bytes:new Uint8Array([1,2,3])});
 assert.equal(result.status,"hash_computed_unverified");
 assert.equal(result.integrityStatus,"computed_unverified");
 assert.ok(result.warnings.includes("expected_sha256_not_supplied_hash_computed_only"));
});

test("empty and non-byte inputs fail closed",()=>{
 assert.ok(integrity.inspectArtifactBytes({bytes:new Uint8Array()}).errors.includes("artifact_bytes_empty"));
 assert.ok(integrity.inspectArtifactBytes({bytes:"not bytes"}).errors.includes("artifact_bytes_must_be_uint8array"));
});

test("malformed expected digest is rejected",()=>{
 const result=integrity.inspectArtifactBytes({bytes:Buffer.from("x"),expectedSha256:"not-a-sha"});
 assert.ok(result.errors.includes("expected_sha256_invalid"));
});
