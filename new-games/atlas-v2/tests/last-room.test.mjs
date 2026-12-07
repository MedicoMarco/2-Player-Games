import {LastRoom as L} from "../room-first/last-engine.js";
import {ArchiveShortGates as G} from "../engines/archive-short-gates.js";
const ok=(v,m)=>{if(!v)throw Error(m)};
for(const role of ["A","B"])for(let i=0;i<100;i++){const d=L.generate(role,"seed-"+i),start=L.initial(d);const end=L.solve(d).reduce((s,a)=>L.reduce(d,s,a),start);ok(end.solved,"visual reachable");ok(!end.gate.confirmed,"gate separate");ok(L.reduce(d,start,{type:"take",piece:0})===start,"unseen pickup");const ctx={items:[d.gate.item],clues:{[d.gate.source]:d.gate.clue},prerequisitesSolved:true,westConfirmed:true};let s=L.reduce(d,end,{type:"inspect",id:"gate"},ctx);for(const a of G.solve(d.gate,ctx).path)s=L.reduce(d,s,{...a,type:"gate-"+a.type},ctx);ok(s.gate.confirmed,"gate reachable");ok(L.reward(d,s).solved.length===2,"reward");}
console.log("200 final room cases passed");
