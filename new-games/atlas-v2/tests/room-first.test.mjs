import {RoomFirst as R} from "../room-first/engine.js";
function tests(R){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 assert(R.sealSolutions().length===1,"seal unique");
 for(const group of R.clueGroups)assert(R.sealSolutions(R.clueGroups.filter(x=>x!==group)).length>1,"redundant source "+group);
 for(let i=0;i<100;i++){
  const d=R.generate("seed-"+i),start=R.initial(),path=R.solve(d);
  assert(!R.reduce(d,start,{type:"take",id:"fox"}).items.length,"undiscovered pickup");
  assert(!R.reduce(d,start,{type:"confirm"}).sealSolved,"early seal");
  assert(!R.reduce(d,start,{type:"sweep",index:0}).dust.length,"brush gate");
  assert(!R.reduce(d,start,{type:"collect"}).plate,"early plate");
  const end=path.reduce((s,a)=>R.reduce(d,s,a),start);
  assert(end.sealSolved&&end.plate,"both puzzles reachable");
  assert(R.reward(end).solved.length===2&&R.reward(end).clue&&R.reward(end).item,"legacy contract");
  assert(R.reduce(d,end,{type:"collect"})===end,"duplicate reward");
  assert(R.reduce(d,end,{type:"remove",index:0})===end,"solved seals stable");
 }
 return {seeds:100,sealSolutions:R.sealSolutions().length,objects:R.objects.length};
}
console.log(tests(R));
for(let i=0;i<100;i++){const d=R.generate("seed-"+i);if(R.drawerSolutions(d).length!==1||R.drawerSolutions(d,["desk"]).length!==2||R.drawerSolutions(d,["portrait"]).length!==2)throw Error("Drawer clue ambiguity")}
