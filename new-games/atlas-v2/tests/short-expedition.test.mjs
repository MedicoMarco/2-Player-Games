import {readFileSync} from "node:fs";
import {AtlasManifest as M} from "../manifest.js";
import {ExpeditionSelector as S} from "../generator/select-expedition.js";
import {ArchiveShortGates as G} from "../engines/archive-short-gates.js";
function checks(M,S,G,manifest,defs,legacy){
 const ok=(v,m)=>{if(!v)throw Error(m)},reject=(f,m)=>{try{f()}catch{return}throw Error(m)};
 const graph=M.validateManifest(manifest,defs);ok(graph.counts.A===6&&graph.counts.B===6,"short size");
 ok(M.validateManifest(legacy,defs).counts.A===10,"legacy compatibility");
 const solved={};for(const id of graph.order){ok(M.unlocked(graph,id,solved),"reachable "+id);solved[id]=true}
 ok(M.complete(manifest,solved),"final closure");
 const incomplete={...manifest,roomVariants:{"01-A10":"short-gate-v1"}};reject(()=>M.validateManifest(incomplete,defs),"missing variant");
 reject(()=>M.validateManifest({...manifest,roomVariants:{...manifest.roomVariants,"01-A10":"forged"}},defs),"unknown variant");
 reject(()=>M.validateManifest({...manifest,ruleset:"unknown"},defs),"unknown profile");
 reject(()=>M.validateManifest({...manifest,rooms:manifest.rooms.filter(x=>x!=="01-B05")},defs),"missing source");
 reject(()=>M.validateManifest({...manifest,prerequisites:{}},defs),"bypass finale");
 ok(!S.select({seed:"test",candidates:[manifest],definitions:defs}).manifest,"development gated");
 ok(S.select({seed:"test",candidates:[manifest],definitions:defs,allowDevelopment:true}).manifest.id===manifest.id,"short selectable");
 ok(!S.select({seed:"test",candidates:[{...legacy,releaseStatus:"released"}],definitions:defs}).manifest,"old excluded");
 for(const id of ["01-A10","01-B10"]){
  const d=G.generate(id),k={items:[d.item],clues:{[d.source]:d.clue},prerequisitesSolved:true,westConfirmed:true},start=G.initial(),sol=G.solve(d,k);ok(sol.count===1,"unique gate");
  for(const bad of [{...k,items:[]},{...k,clues:{}},{...k,prerequisitesSolved:false},...(d.role==="B"?[{...k,westConfirmed:false}]:[])])ok(G.solve(d,bad).count===0,"gate prerequisite");
  const end=sol.path.reduce((s,a)=>G.reduce(d,s,a,k),start);ok(G.validate(d,end,k),"gate reachable");ok(G.reduce(d,end,{type:"reset"},k)===end,"confirmed stable");ok(JSON.stringify(G.deserialize(d,JSON.parse(JSON.stringify(end))))===JSON.stringify(end),"roundtrip");reject(()=>G.deserialize(d,{inserted:false,choice:d.target,confirmed:true}),"invalid state");
 }
 return "short manifest, legacy compatibility, release gate and both finale solvers passed";
}
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
console.log(checks(M,S,G,read("../content/bernsteinarchiv.short.manifest.json"),read("../content/design/chapter-01.json").puzzles,read("../content/bernsteinarchiv.manifest.json")));
