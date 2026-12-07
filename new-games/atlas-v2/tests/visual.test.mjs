import {ArchiveVisual as V} from "../engines/archive-visual.js";
function tests(V){
 const ok=(v,m)=>{if(!v)throw Error(m)},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m);let count=0;const layouts=new Set(),starts=new Set();
 for(const id of ["01-A05","01-B05"])for(let i=0;i<100;i++){
  const d=V.generate(id,"seed-"+i),start=V.initial(d),sol=V.solve(d);
  eq(d,V.generate(id,"seed-"+i),"determinism");ok(!V.validate(d,start),"start solved");eq(sol.count,1,"target ambiguity");
  const states=[start];for(const a of sol.path)states.push(V.reduce(d,states.at(-1),a));
  for(const s of states)eq(V.deserialize(d,JSON.parse(JSON.stringify(s))),s,"roundtrip");
  const end=states.at(-1);ok(V.validate(d,end),"solver/runtime");ok(V.discoveredClue(d,end),"missing clue");ok(!V.discoveredClue(d,start),"early clue");eq(V.reduce(d,end,{type:"reset"}),start,"reset");
  if(id==="01-A05"){layouts.add(d.variant);eq(V.reduce(d,start,{type:"turn"}),start,"premature turn");const s=V.reduce(d,start,{type:"place",index:0,piece:0});eq(V.reduce(d,s,{type:"place",index:1,piece:0}).slots,[null,0,null,null],"duplicate fragment");const front=states.at(-2);ok(V.match(d,front)&&!V.validate(d,front),"reverse needed");}
  else {starts.add(d.lampStart+":"+d.angleStart);eq(V.reduce(d,start,{type:"spin"}),start,"no object");const wrong={...end,object:"vase"};ok(!V.validate(d,wrong),"wrong silhouette");ok(!V.validate(d,{...end,lamp:(end.lamp+1)%4}),"wrong light");ok(!V.validate(d,{...end,angle:(end.angle+1)%4}),"wrong rotation")}
  count++;
 }
 ok(layouts.size===3&&starts.size>=10,"seed diversity");return {count,pictureVariants:layouts.size,shadowStartStates:starts.size};
}
console.log(tests(V));
