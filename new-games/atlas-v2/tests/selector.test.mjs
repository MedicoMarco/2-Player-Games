import {ExpeditionSelector as S} from "../generator/select-expedition.js";
function selectorTests(S){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const defs=[],candidates=[];
 for(const ch of ["01","02","03"]){const rooms=[];for(const role of ["A","B"])for(let i=1;i<=10;i++){const id=ch+"-"+role+String(i).padStart(2,"0");rooms.push(id);defs.push({id,role,dependencies:[]})}const finals={A:ch+"-A10",B:ch+"-B10"};candidates.push({version:2,id:ch,catalogVersion:"test",generatorVersion:"test",releaseStatus:"released",rooms,finals,prerequisites:{[finals.A]:rooms.filter(x=>!x.endsWith("10")),[finals.B]:[finals.A]}})}
 const options={seed:"s",candidates,definitions:defs};
 let history={},seen=new Set();for(let i=0;i<3;i++){const result=S.select({...options,history});ok(result.manifest&&!seen.has(result.manifest.id),"repeat before unseen");seen.add(result.manifest.id);history=S.record(history,result.manifest)}
 ok(Object.keys(history).length===60,"history coverage");
 ok(S.select(options).manifest.id===S.select(options).manifest.id,"deterministic");
 ok(S.select({...options,minPerRole:11}).manifest===null,"size filter");
 const dev={...candidates[0],releaseStatus:"development"};ok(S.select({...options,candidates:[dev]}).manifest===null,"dev gated");ok(S.select({...options,candidates:[dev],allowDevelopment:true}).manifest.id===dev.id,"explicit dev");
 const invalid={...candidates[0],prerequisites:{...candidates[0].prerequisites,[candidates[0].rooms[0]]:["99-A01"]}};ok(S.select({...options,candidates:[invalid]}).manifest===null,"missing dependencies");
 const cycle={...candidates[0],prerequisites:{...candidates[0].prerequisites,[candidates[0].rooms[0]]:[candidates[0].finals.B]}};ok(S.select({...options,candidates:[cycle]}).manifest===null,"cycle");
 return 8;
}
console.log("Passed",selectorTests(S),"selection checks");
