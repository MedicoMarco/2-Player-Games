import {readFileSync} from "node:fs";
import {AtlasManifest as M} from "../manifest.js";
import {ArchiveIntro as E} from "../engines/archive-intro.js";
const json=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const chapters=Array.from({length:25},(_,i)=>json("../content/design/chapter-"+String(i+1).padStart(2,"0")+".json"));
const rows=chapters.flatMap(c=>c.puzzles);
if(rows.length!==500||new Set(rows.map(p=>p.id)).size!==500||chapters.some(c=>c.puzzles.length!==20||c.puzzles.filter(p=>p.role==="A").length!==10||c.puzzles.filter(p=>p.role==="B").length!==10))throw Error("Catalogue mismatch");
function checks(M,E,manifest,archive){
 const ok=(x,m)=>{if(!x)throw Error(m)};
 const equal=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m);
 const rejects=(fn,m)=>{let failed=false;try{fn()}catch{failed=true}ok(failed,m)};
 const g=M.validateManifest(manifest,archive);equal(g.counts,{A:10,B:10},"role count");
 const solved={};for(const id of g.order){ok(M.unlocked(g,id,solved),"unreachable "+id);solved[id]=true}
 ok(M.complete(manifest,solved),"final");delete solved["01-B10"];ok(!M.complete(manifest,solved),"premature completion");
 ok(!M.unlocked(g,"01-A03",{}),"partner gate");ok(M.unlocked(g,"01-A03",{"01-B01":true}),"partner source");
 rejects(()=>M.validateManifest({...manifest,rooms:manifest.rooms.filter(x=>x!=="01-B01")},archive),"missing source");
 rejects(()=>M.validateManifest({...manifest,prerequisites:{...manifest.prerequisites,"01-A01":["01-A10"]}},archive),"cycle");
 rejects(()=>M.validateManifest({...manifest,prerequisites:{}},archive),"bypass finale");
 rejects(()=>M.validateManifest({...manifest,rooms:[...manifest.rooms,"01-A01"]},archive),"duplicate");
 let tested=0;
 for(const id of ["01-A01","01-B01"])for(let i=0;i<100;i++){
  const def=E.generate(id,"test-"+i),start=E.initial(def),solution=E.solve(def);
  equal(def,E.generate(id,"test-"+i),"determinism");ok(!E.validate(def,start),"already solved");ok(!E.discoveredClue(def,start),"early clue");
  equal(solution.count,1,"unique solution");
  const state=solution.path.reduce((s,a)=>E.reduce(def,s,a),start);
  ok(E.validate(def,state),"solver/runtime mismatch");ok(E.discoveredClue(def,state),"missing clue");
  equal(E.deserialize(def,JSON.parse(JSON.stringify(state))),state,"round trip");
  equal(E.reduce(def,state,{type:"reset"}),start,"reset");
  equal(E.reduce(def,start,{type:"place",slot:-1,tile:"wolf"}),start,"invalid action");
  if(id==="01-A01"){const s=E.reduce(def,start,{type:"place",slot:0,tile:"bird"});const moved=E.reduce(def,s,{type:"place",slot:1,tile:"bird"});equal(moved.slots,[null,"bird",null],"duplicate item");rejects(()=>E.deserialize(def,{inspected:false,slots:["bird","bird",null]}),"bad draft")}
  else{const flipped=E.reduce(def,start,{type:"flip",map:def.target});equal(E.reduce(def,flipped,{type:"select",map:def.target}),flipped,"select hidden map");rejects(()=>E.deserialize(def,{inspected:false,flipped:["invalid"],selected:null}),"bad map")}
  tested++;
 }
 return tested;
}
console.log("Passed",checks(M,E,json("../content/bernsteinarchiv.manifest.json"),chapters[0].puzzles),"engine instances plus manifest tests");
