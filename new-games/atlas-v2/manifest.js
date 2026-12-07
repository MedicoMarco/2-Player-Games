// Standalone expedition graph; no Firebase or UI side effects.
function manifestApi(){
 const ROLES=["A","B"];
 function limits(manifest){if(manifest.ruleset==="short-v1")return {min:5,max:8};if(manifest.ruleset===undefined)return {min:10,max:20};throw Error("Unknown ruleset")}
 function resolveDefinition(p,manifest){const variant=manifest.roomVariants?.[p.id];if(variant===undefined)return p;if(manifest.ruleset!=="short-v1"||typeof variant!=="string"||!Object.hasOwn(p.variants||{},variant))throw Error("Unknown room variant "+p.id);return {...p,...p.variants[variant],id:p.id,role:p.role};}
 function validateManifest(manifest,definitions){
  if(!manifest||manifest.version!==2||typeof manifest.id!=="string"||!manifest.id||typeof manifest.catalogVersion!=="string"||!manifest.catalogVersion||typeof manifest.generatorVersion!=="string"||!manifest.generatorVersion)throw Error("Invalid manifest version");
  const range=limits(manifest);
  const byId=new Map(definitions.map(p=>[p.id,resolveDefinition(p,manifest)]));
  if(byId.size!==definitions.length)throw Error("Duplicate definition");
  const selected=new Set(manifest.rooms);
  if(!Array.isArray(manifest.rooms)||selected.size!==manifest.rooms.length)throw Error("Duplicate room");
  const counts={A:0,B:0},edges=new Map();
  for(const id of selected){
   const p=byId.get(id);
   if(!p||!/^\d{2}-[AB]\d{2}$/.test(id)||p.role!==id[3])throw Error("Unknown room "+id);
   counts[p.role]++;
   const dependencies=p.dependencies||[];
   if(dependencies.some(d=>!["knowledge","item"].includes(d.kind)))throw Error("Invalid dependency kind "+id);
   const refs=[...dependencies.map(d=>d.id),...(manifest.prerequisites?.[id]||[])];
   for(const dep of dependencies)if(dep.kind==="item"&&!/^I\d{2}[AB]/.test(byId.get(dep.id)?.reward||""))throw Error("Invalid item source "+dep.id);
   for(const ref of refs)if(!selected.has(ref))throw Error("Missing source "+ref+" for "+id);
   edges.set(id,new Set(refs));
  }
  for(const id of Object.keys(manifest.prerequisites||{}))if(!selected.has(id))throw Error("Unknown prerequisite target "+id);
  for(const id of Object.keys(manifest.roomVariants||{}))if(!selected.has(id))throw Error("Variant outside expedition "+id);
  for(const role of ROLES)if(counts[role]<range.min||counts[role]>range.max)throw Error("Room count out of range "+role);
  const active=new Set(),visited=new Set(),order=[];
  function visit(id){if(active.has(id))throw Error("Dependency cycle "+id);if(visited.has(id))return;active.add(id);for(const d of edges.get(id))visit(d);active.delete(id);visited.add(id);order.push(id)}
  for(const id of selected)visit(id);
  const closure=new Set();
  function include(id){if(closure.has(id))return;closure.add(id);for(const d of edges.get(id))include(d)}
  for(const role of ROLES){const id=manifest.finals?.[role];if(!selected.has(id)||byId.get(id).role!==role)throw Error("Missing role finale "+role);include(id)}
  if(closure.size!==selected.size)throw Error("Mandatory rooms bypassed by finale");
  return {counts,order,edges};
 }
 function unlocked(graph,id,solved){return graph.edges.has(id)&&[...graph.edges.get(id)].every(ref=>solved[ref]===true)}
 function roleRooms(manifest,role){if(!ROLES.includes(role))throw Error("Invalid role");return manifest.rooms.filter(id=>id[3]===role)}
 function complete(manifest,solved){return manifest.rooms.every(id=>solved[id]===true)&&ROLES.every(r=>solved[manifest.finals[r]]===true)}
 return {validateManifest,unlocked,roleRooms,complete,limits,resolveDefinition};
}
export const AtlasManifest = manifestApi();
