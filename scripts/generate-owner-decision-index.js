#!/usr/bin/env node
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
const sourcePath=path.join(root,"docs/01-governance/DECISIONS.md");
const outputPath=path.join(root,"js/owner_decision_index.generated.js");
const markdown=fs.readFileSync(sourcePath,"utf8");
const gitBlobSha=crypto.createHash("sha1").update(Buffer.concat([Buffer.from("blob "+Buffer.byteLength(markdown)+"\0"),Buffer.from(markdown)])).digest("hex");
const decisions=[];
for(const line of markdown.split(/\r?\n/)){
  if(!/^\|\s*D-\d+\s*\|/.test(line)) continue;
  const cells=line.split("|").map(value=>value.trim());
  if(cells.length<6) throw new Error("Malformed owner decision row: "+line);
  const id=cells[1], status=cells[3].split(";")[0].trim();
  if(!/^D-\d{3}$/.test(id)||!status) throw new Error("Invalid owner decision identity/status: "+line);
  if(decisions.some(row=>row.id===id)) throw new Error("Duplicate owner decision ID: "+id);
  decisions.push({id,status});
}
if(!decisions.length) throw new Error("Canonical owner decision register is empty.");
const runtimeGrants=[];
for(const match of markdown.matchAll(/<!--\\s*runtime-approval:\\s*(\\{[^]*?\\})\\s*-->/g)){
  const grant=JSON.parse(match[1]);
  if(!grant||typeof grant!=="object"||!/^D-\\d{3}$/.test(grant.decisionId||"")||!["approved","revoked"].includes(grant.status)||!grant.scope||typeof grant.scope!=="object"||Array.isArray(grant.scope)||!Object.keys(grant.scope).length||!/^\\d{4}-\\d{2}-\\d{2}$/.test(grant.effectiveFrom||"")) throw new Error("Invalid runtime-approval comment: "+match[1]);
  if(!decisions.some(row=>row.id===grant.decisionId)) throw new Error("Runtime grant references unknown decision: "+grant.decisionId);
  runtimeGrants.push(grant);
}
const output="/* GENERATED from docs/01-governance/DECISIONS.md. DO NOT EDIT BY HAND. */\\n"+
"(function(root){\\n  \\"use strict\\";\\n"+
"  const index=Object.freeze({schemaVersion:\\"1.0.0\\",sourcePath:\\"docs/01-governance/DECISIONS.md\\",sourceBlobSha:"+JSON.stringify(gitBlobSha)+",decisions:Object.freeze("+JSON.stringify(decisions)+"),runtimeGrants:Object.freeze("+JSON.stringify(runtimeGrants)+")});\\n"+
"  root.AgroOwnerDecisionIndex=index;\\n  if(typeof module!==\\"undefined\\"&&module.exports) module.exports=index;\\n"+
"})(typeof globalThis!==\\"undefined\\"?globalThis:this);\\n";
if(process.argv.includes("--check")){
  const existing=fs.readFileSync(outputPath,"utf8");
  if(existing!==output){console.error("Generated owner decision index is stale; regenerate it from DECISIONS.md.");process.exit(1);}
  process.stdout.write("Owner decision index matches canonical DECISIONS.md ("+gitBlobSha+").\\n");
}else{
  fs.writeFileSync(outputPath,output);
  process.stdout.write("Generated "+path.relative(root,outputPath)+" from canonical DECISIONS.md.\\n");
}
