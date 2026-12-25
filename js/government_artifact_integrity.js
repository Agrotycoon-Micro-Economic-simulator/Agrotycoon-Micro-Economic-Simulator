/* Byte-level integrity inspection for original transaction artifacts.
 * This utility computes/checks SHA-256 only. It does not authenticate issuers,
 * verify signatures, approve counterparties, or promote registry records.
 */
(function(root){
  "use strict";
  const crypto=require("node:crypto");
  const SHA256=/^[a-f0-9]{64}$/;
  function inspectArtifactBytes(request={}){
    const errors=[],warnings=[];
    const bytes=request.bytes;
    if(!(bytes instanceof Uint8Array))errors.push("artifact_bytes_must_be_uint8array");
    else if(bytes.byteLength===0)errors.push("artifact_bytes_empty");
    const expected=request.expectedSha256;
    if(expected!==undefined&&(!((typeof expected==="string")&&SHA256.test(expected))))
      errors.push("expected_sha256_invalid");
    if(errors.length)return Object.freeze({
      status:"blocked_invalid_artifact_input",integrityStatus:"blocked",
      issuerIdentityStatus:"pending",counterpartyIdentityStatus:"pending",
      sha256:null,byteLength:bytes instanceof Uint8Array?bytes.byteLength:null,
      errors:Object.freeze(errors),warnings:Object.freeze(warnings)
    });
    const sha256=crypto.createHash("sha256").update(bytes).digest("hex");
    const hashMatches=expected===undefined?null:sha256===expected;
    if(hashMatches===false)errors.push("artifact_sha256_mismatch");
    if(expected===undefined)warnings.push("expected_sha256_not_supplied_hash_computed_only");
    warnings.push("issuer_identity_not_verified_by_hash");
    warnings.push("counterparty_identity_not_verified_by_hash");
    return Object.freeze({
      status:errors.length?"blocked_hash_mismatch":expected===undefined?"hash_computed_unverified":"hash_match_only",
      integrityStatus:errors.length?"mismatch":expected===undefined?"computed_unverified":"match",
      issuerIdentityStatus:"pending",
      counterpartyIdentityStatus:"pending",
      sha256,byteLength:bytes.byteLength,
      errors:Object.freeze(errors),warnings:Object.freeze(warnings)
    });
  }
  const api=Object.freeze({version:"1.0.0",inspectArtifactBytes});
  root.AgroGovernmentArtifactIntegrity=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
