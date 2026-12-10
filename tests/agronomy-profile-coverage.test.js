const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const context=vm.createContext({console});
context.window=context;
vm.runInContext(fs.readFileSync(require.resolve("../js/commodities.js"),"utf8"),context,{filename:"js/commodities.js"});
const units=context.AgroCommodityUnits;
const audit=units.auditAgronomyProfileCoverage();
assert.equal(audit.catalogCount,60);
assert.equal(audit.classifiedCount,60);
assert.equal(audit.commoditySpecificModelProfileCount+audit.genericFallbackAssumptionCount,60);
assert.ok(audit.commoditySpecificModelProfileCount>0);
assert.ok(audit.genericFallbackAssumptionCount>0);
assert.equal(audit.invalidAgronomyParameterCount,0);
assert.equal(audit.evidenceStatus,"requires_commodity_specific_source_review");
assert.equal(audit.productionValuesArePhysicalInventoryConversions,false);
for(const id of audit.genericFallbackAssumptionIds){const item=context.COMMODITIES.find(x=>x.id===id);assert.equal(item.agronomyEvidenceStatus,"requires_commodity_specific_source_review");assert.equal(item.agronomyProfileKind,"generic_fallback_assumption");}
assert.equal(units.auditQuantityContractCoverage().physicalInventoryConversionEnabledCount,0);
console.log("PASS: 60-commodity agronomy profile coverage is classified; generic assumptions remain unverified and do not enable physical conversion.");
