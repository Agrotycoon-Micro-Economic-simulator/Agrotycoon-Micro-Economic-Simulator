(function(root) {
  "use strict";
  const SOURCE_TYPES = new Set(["official_statistics","owner_business_record","video_library","online_video","recipe_website","online_media","commercial_menu","marketplace_listing","supplier_quote","field_observation","academic_publication","gameplay_reference","derived_source","other"]);
  const CLAIM_STATUSES = new Set(["observed","transcribed","corroborated","conflict","not_verifiable"]);
  const ELIGIBILITY = new Set(["blocked","research_only","candidate","owner_approved"]);
  const VERIFICATION = new Set(["not_reviewed","reviewed_unverified","corroborated","owner_confirmed","rejected"]);
  const RUNTIME_GATES = new Set(["staging_blocked","blocked_missing_evidence","blocked_missing_conversion","approved_parameter","runtime_integrated"]);
  const nonEmpty = value => typeof value === "string" && value.trim().length > 0;

  function validateRegistry(registry) {
    const errors = [], warnings = [];
    if (!registry || typeof registry !== "object" || Array.isArray(registry)) {
      return { ok:false, errors:["registry must be an object"], warnings, sourceCount:0, recipeCount:0, runtimeEligibleRecipeIds:[], executionBlocked:true };
    }
    if (registry.schemaVersion !== "1.2.0") errors.push("unsupported schemaVersion");
    if (!nonEmpty(registry.registryId)) errors.push("registryId is required");
    if (registry.quantityContract !== "unconverted_simulation_market_units") errors.push("unsupported registry quantityContract");
    if (!Array.isArray(registry.sourceRecords)) errors.push("sourceRecords must be an array");
    if (!Array.isArray(registry.recipes)) errors.push("recipes must be an array");
    const sourceIds = new Set(), claimIds = new Set(), claimOwners = new Map(), claimsById = new Map(), sourceById = new Map();
    const sources = Array.isArray(registry.sourceRecords) ? registry.sourceRecords : [];
    sources.forEach((source,i) => {
      const p="sourceRecords["+i+"]";
      if (!source || typeof source!=="object") { errors.push(p+" must be an object"); return; }
      if (!nonEmpty(source.sourceRecordId)) errors.push(p+".sourceRecordId is required");
      else if (sourceIds.has(source.sourceRecordId)) errors.push(p+" duplicates sourceRecordId "+source.sourceRecordId);
      else { sourceIds.add(source.sourceRecordId); sourceById.set(source.sourceRecordId, source); }
      if (!SOURCE_TYPES.has(source.sourceType)) errors.push(p+".sourceType is unsupported");
      if (!nonEmpty(source.title)) errors.push(p+".title is required");
      if (!nonEmpty(source.sourceContext)) errors.push(p+".sourceContext is required");
      if (!VERIFICATION.has(source.verificationStatus)) errors.push(p+".verificationStatus is unsupported");
      if (!nonEmpty(source.accessedAt)) errors.push(p+".accessedAt is required");
      if (!Array.isArray(source.claims)) { errors.push(p+".claims must be an array"); return; }
      source.claims.forEach((claim,j) => {
        const cp=p+".claims["+j+"]";
        if (!claim || typeof claim!=="object") { errors.push(cp+" must be an object"); return; }
        if (!nonEmpty(claim.claimId)) errors.push(cp+".claimId is required");
        else if (claimIds.has(claim.claimId)) errors.push(cp+" duplicates claimId "+claim.claimId);
        else { claimIds.add(claim.claimId); claimOwners.set(claim.claimId, source.sourceRecordId); claimsById.set(claim.claimId, claim); }
        if (!nonEmpty(claim.claimType) || !nonEmpty(claim.statement)) errors.push(cp+" requires claimType and statement");
        if (!CLAIM_STATUSES.has(claim.status)) errors.push(cp+".status is unsupported");
        if (!ELIGIBILITY.has(claim.operationalEligibility)) errors.push(cp+".operationalEligibility is unsupported");
        if (claim.status==="conflict" && claim.operationalEligibility!=="blocked") errors.push(cp+" conflict claims must remain blocked");
      });
    });
    const recipes=Array.isArray(registry.recipes)?registry.recipes:[], recipeKeys=new Set(), runtimeEligibleRecipeIds=[], runtimeEligibleRecipeRevisions=[];
    recipes.forEach((recipe,i) => {
      const p="recipes["+i+"]";
      if (!recipe || typeof recipe!=="object") { errors.push(p+" must be an object"); return; }
      const key=String(recipe.recipeId||"")+"@"+String(recipe.revision||"");
      if (!nonEmpty(recipe.recipeId)) errors.push(p+".recipeId is required");
      else if (recipeKeys.has(key)) errors.push(p+" duplicates recipe revision "+key);
      else recipeKeys.add(key);
      for (const field of ["chainId","nodeId","actorId","processId","productFormId"]) if (!nonEmpty(recipe[field])) errors.push(p+"."+field+" is required");
      if (!Number.isInteger(recipe.productionTier)||recipe.productionTier<1||recipe.productionTier>4) errors.push(p+".productionTier must be 1..4");
      if (recipe.quantityContract!=="unconverted_simulation_market_units") errors.push(p+".quantityContract is unsupported");
      if (!Array.isArray(recipe.inputs)||recipe.inputs.length===0) errors.push(p+".inputs must be non-empty");
      if (!Array.isArray(recipe.outputs)||recipe.outputs.length===0) errors.push(p+".outputs must be non-empty");
      if (!Array.isArray(recipe.costLines)) errors.push(p+".costLines must be an array");
      if (!Array.isArray(recipe.evidence)||recipe.evidence.length===0) errors.push(p+".evidence must be non-empty");
      (Array.isArray(recipe.evidence)?recipe.evidence:[]).forEach((e,j)=>{
        const ep=p+".evidence["+j+"]";
        if (!e||!Array.isArray(e.sourceRecordIds)||e.sourceRecordIds.length===0) errors.push(ep+".sourceRecordIds must be non-empty");
        else e.sourceRecordIds.forEach(id=>{if(!sourceIds.has(id))errors.push(ep+" references unknown sourceRecordId "+id);});
        if (!e||!Array.isArray(e.claimIds)||e.claimIds.length===0) errors.push(ep+".claimIds must be non-empty");
        else e.claimIds.forEach(id=>{
          if(!claimIds.has(id)) errors.push(ep+" references unknown claimId "+id);
          else if(!Array.isArray(e.sourceRecordIds)||!e.sourceRecordIds.includes(claimOwners.get(id))) errors.push(ep+" claimId "+id+" is not owned by a referenced sourceRecordId");
        });
        if (e&&e.status==="conflict") errors.push(ep+" cannot be promoted while evidence status is conflict");
      });
      if (!RUNTIME_GATES.has(recipe.runtimeGate)) errors.push(p+".runtimeGate is unsupported");
      const approved=recipe.status==="runtime_integrated"&&recipe.approvalStatus==="owner_approved"&&recipe.runtimeGate==="runtime_integrated"&&Array.isArray(recipe.evidence)&&recipe.evidence.length>0&&recipe.evidence.every(e=>
        e&&["verified","owner_approved"].includes(e.status)&&Array.isArray(e.claimIds)&&e.claimIds.length>0&&e.claimIds.every(id=>{
          const claim=claimsById.get(id), owner=claimOwners.get(id), source=sourceById.get(owner);
          return claim&&e.sourceRecordIds.includes(owner)&&claim.status!=="conflict"&&claim.operationalEligibility==="owner_approved"&&source&&["corroborated","owner_confirmed"].includes(source.verificationStatus);
        })
      );
      if (approved) { runtimeEligibleRecipeIds.push(recipe.recipeId); runtimeEligibleRecipeRevisions.push({recipeId:recipe.recipeId,revision:recipe.revision}); }
    });
    if (registry.status==="staging_blocked"&&runtimeEligibleRecipeIds.length) errors.push("staging_blocked registry cannot contain runtime-eligible recipes");
    if (!recipes.length) warnings.push("no production recipe registered; make-internal execution unavailable");
    return {ok:errors.length===0,errors,warnings,sourceCount:sources.length,recipeCount:recipes.length,runtimeEligibleRecipeIds,runtimeEligibleRecipeRevisions,executionBlocked:registry.quantityContract!=="verified_physical_quantity_contract"||runtimeEligibleRecipeIds.length===0,quantityContract:registry.quantityContract,registryStatus:registry.status};
  }

  let state=Object.freeze({status:"not_loaded",registry:null,validation:null,error:null});
  function acceptRegistry(registry) {
    const validation=validateRegistry(registry);
    state=Object.freeze({status:validation.ok?"loaded":"invalid",registry:validation.ok?registry:null,validation,error:validation.ok?null:validation.errors.join("; ")});
    return {...state};
  }
  async function loadRegistry(source) {
    if (source&&typeof source==="object") return acceptRegistry(source);
    if (!nonEmpty(source)) return {...state,status:"invalid",error:"registry URL is required"};
    if (typeof root.fetch!=="function") return {...state,status:"unavailable",error:"fetch is not available in this runtime"};
    try {
      const response=await root.fetch(source,{cache:"no-store"});
      if (!response||!response.ok) throw new Error("registry fetch failed"+(response?": HTTP "+response.status:""));
      return acceptRegistry(await response.json());
    } catch(error) {
      state=Object.freeze({status:"unavailable",registry:null,validation:null,error:String(error&&error.message||error)});
      return {...state};
    }
  }
  function getState(){return {...state};}

  // Read-only compatibility resolver. It never executes a recipe or mutates game state.
  function resolveLegacyRoute(route, mapping) {
    const blocked = reasons => ({status:"blocked",executable:false,executionPerformed:false,reasons});
    if (state.status !== "loaded" || !state.registry || !state.validation || !state.validation.ok) {
      return blocked(["registry_not_loaded_or_invalid"]);
    }
    if (!route || typeof route !== "object" || !nonEmpty(route.routeId)) {
      return blocked(["legacy_route_identity_missing"]);
    }
    if (!mapping || typeof mapping !== "object") return blocked(["explicit_legacy_mapping_required"]);
    if (mapping.legacyRouteId !== route.routeId) return blocked(["legacy_route_mapping_id_mismatch"]);
    if (!nonEmpty(mapping.recipeId) || !Number.isInteger(mapping.revision) || mapping.revision < 1) {
      return blocked(["exact_recipe_id_and_revision_required"]);
    }
    const recipe = state.registry.recipes.find(item => item.recipeId === mapping.recipeId && item.revision === mapping.revision);
    if (!recipe) return blocked(["exact_recipe_revision_not_found"]);
    const identity = [
      ["processId", route.processId],
      ["productFormId", route.productFormId],
      ["productionTier", route.productionTier],
      ["inputCommodityId", route.inputCommodityId],
      ["outputCommodityId", route.outputCommodityId]
    ];
    const missing = identity.filter(([key,value]) => value === undefined || value === null || value === "");
    if (missing.length) return blocked(["legacy_route_identity_incomplete:" + missing.map(x=>x[0]).join(",")]);
    const mismatch = [];
    if (recipe.processId !== route.processId) mismatch.push("processId");
    if (recipe.productFormId !== route.productFormId) mismatch.push("productFormId");
    if (recipe.productionTier !== route.productionTier) mismatch.push("productionTier");
    if (!Array.isArray(recipe.inputs) || !recipe.inputs.some(x=>x && x.commodityId === route.inputCommodityId)) mismatch.push("inputCommodityId");
    if (!Array.isArray(recipe.outputs) || !recipe.outputs.some(x=>x && x.commodityId === route.outputCommodityId)) mismatch.push("outputCommodityId");
    if (mismatch.length) return blocked(["legacy_recipe_identity_mismatch:" + mismatch.join(",")]);
    const approvedRevision = state.validation.runtimeEligibleRecipeRevisions.some(x=>x.recipeId===recipe.recipeId && x.revision===recipe.revision);
    if (!approvedRevision) return blocked(["recipe_claim_lineage_or_owner_approval_not_runtime_eligible"]);
    if (recipe.quantityContract !== "verified_physical_quantity_contract" ||
        state.registry.quantityContract !== "verified_physical_quantity_contract") {
      return blocked(["physical_quantity_contract_unverified"]);
    }
    return {status:"resolved",executable:false,executionPerformed:false,reasons:[],recipeId:recipe.recipeId,revision:recipe.revision,legacyRouteId:route.routeId,inspectionOnly:true};
  }

  const api=Object.freeze({validateRegistry,acceptRegistry,loadRegistry,getState,resolveLegacyRoute});
  root.AgroProductionRecipeRegistry=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  if(root.document&&typeof root.fetch==="function"&&root.document.currentScript&&root.document.currentScript.src) {
    const url=new URL("../data/production/recipe-registry.json",root.document.currentScript.src).toString();
    loadRegistry(url);
  }
})(typeof window!=="undefined"?window:globalThis);
