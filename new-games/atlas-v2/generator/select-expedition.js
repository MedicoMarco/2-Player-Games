import {AtlasManifest as M} from "../manifest.js";
function selectorApi(M){
 function rank(seed,id){let h=2166136261;const s=seed+":"+id;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function select({seed,candidates,definitions,history={},allowDevelopment=false,minPerRole=5,maxPerRole=8}){
  if(typeof seed!=="string"||!seed||seed.length>128||!Number.isInteger(minPerRole)||!Number.isInteger(maxPerRole)||minPerRole<5||maxPerRole>8||minPerRole>maxPerRole)throw Error("Invalid selection parameters");
  const valid=[],rejected=[],ids=new Set();
  for(const candidate of candidates){
   if(ids.has(candidate.id))throw Error("Duplicate expedition "+candidate.id);ids.add(candidate.id);
   if(candidate.releaseStatus!=="released"&&!(allowDevelopment&&candidate.releaseStatus==="development")){rejected.push({id:candidate.id,reason:"not released"});continue}
   try{
    if(candidate.ruleset!=="short-v1")throw Error("Legacy expedition excluded from new selection");
    const g=M.validateManifest(candidate,definitions);
    if(Object.values(g.counts).some(n=>n<minPerRole||n>maxPerRole))throw Error("Requested size mismatch");
    const counts=candidate.rooms.map(id=>Object.hasOwn(history,id)&&Number.isSafeInteger(history[id])&&history[id]>=0?history[id]:0);
    valid.push({candidate,novel:counts.filter(n=>!n).length/counts.length,reuse:counts.reduce((a,b)=>a+b,0)/counts.length,tie:rank(seed,candidate.id)});
   }catch(e){rejected.push({id:candidate.id,reason:e.message})}
  }
  valid.sort((a,b)=>b.novel-a.novel||a.reuse-b.reuse||a.tie-b.tie||(a.candidate.id<b.candidate.id?-1:a.candidate.id>b.candidate.id?1:0));
  return {manifest:valid.length?JSON.parse(JSON.stringify(valid[0].candidate)):null,rejected};
 }
 function record(history,manifest){const next={...history};for(const id of new Set(manifest.rooms)){const prior=Object.hasOwn(next,id)&&Number.isSafeInteger(next[id])&&next[id]>=0?next[id]:0;next[id]=Math.min(Number.MAX_SAFE_INTEGER,prior+1)}return next}
 return {select,record};
}
export const ExpeditionSelector = selectorApi(M);
