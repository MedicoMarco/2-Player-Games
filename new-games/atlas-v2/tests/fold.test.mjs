import {ArchiveFold as F} from "../engines/archive-fold.js";
function tests(F){
 const ok=(v,m)=>{if(!v)throw Error(m)},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m);let count=0;const windows=new Set(),orders=new Set();
 for(const id of ["01-A06","01-B06"])for(let i=0;i<100;i++){
  const d=F.generate(id,"seed-"+i),start=F.initial(d),k={sourceSolved:true},sol=F.solve(d,k);
  eq(d,F.generate(id,"seed-"+i),"determinism");ok(!F.validate(d,start,k),"start solved");eq(sol.count,1,"target ambiguity");
  eq(F.reduce(d,start,{type:"collect"},k),start,"premature pickup");
  const states=[start];for(const a of sol.path)states.push(F.reduce(d,states.at(-1),a,k));
  for(const s of states)eq(F.deserialize(d,JSON.parse(JSON.stringify(s))),s,"roundtrip");
  const end=states.at(-1);ok(F.validate(d,end,k),"solver/runtime");eq(F.reward(d,end,k),d.reward,"reward");eq(F.reduce(d,end,{type:"reset"},k),end,"reward retention");
  if(id==="01-A06"){
   windows.add(d.window.join(","));
   const folded=F.reduce(d,start,{type:"fold",axis:"x",line:4},k);
   eq(F.reduce(d,folded,{type:"fold",axis:"x",line:5},k),folded,"duplicate axis");
   eq(F.reduce(d,folded,{type:"unfold"},k),start,"undo fold");
   eq(F.project(d,[{axis:"x",line:4},{axis:"y",line:5}]),{x:2,y:4,width:4,height:5},"reflection");
   const reversed=[sol.path[2],sol.path[1],{type:"collect"}].reduce((s,a)=>F.reduce(d,s,a,k),start);ok(!F.validate(d,reversed,k),"fold order");
  }else{
   orders.add(d.drawers.join(","));
   eq(F.solve(d,{}).count,0,"missing partner source");eq(F.reduce(d,start,{type:"drawer",drawer:d.target},{}),start,"locked drawer");ok(!F.validate(d,end,{}),"source gate");
   const wrong=F.reduce(d,states[2],{type:"drawer",drawer:"Königsberg"},k);eq(F.reduce(d,wrong,{type:"collect"},k),wrong,"wrong drawer");
  }count++;
 }
 ok(windows.size===4&&orders.size>3,"seed diversity");return {instances:count,foldTargets:windows.size,drawerOrders:orders.size};
}
console.log(tests(F));
