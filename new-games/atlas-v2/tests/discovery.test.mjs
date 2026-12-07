import {ArchiveDiscovery as D} from "../engines/archive-discovery.js";
function tests(D){
 const ok=(v,m)=>{if(!v)throw Error(m)};
 const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m);
 function reject(fn,m){let failed=false;try{fn()}catch{failed=true}ok(failed,m)}
 let count=0;
 for(const id of ["01-A02","01-B02"])for(let i=0;i<100;i++){
  const d=D.generate(id,"seed-"+i),start=D.initial(d),solution=D.solve(d);
  eq(d,D.generate(id,"seed-"+i),"determinism");ok(!D.validate(d,start),"start solved");ok(!D.reward(d,start),"early item");eq(solution.count,1,"target ambiguity");
  eq(D.reduce(d,start,{type:"collect"}),start,"premature pickup");
  const states=[start];for(const a of solution.path)states.push(D.reduce(d,states.at(-1),a));
  for(const s of states)eq(D.deserialize(d,JSON.parse(JSON.stringify(s))),s,"draft roundtrip");
  const end=states.at(-1);ok(D.validate(d,end),"solver/runtime");eq(D.reward(d,end),d.reward,"reward");eq(D.reduce(d,end,{type:"collect"}),end,"repeat pickup");eq(D.reduce(d,end,{type:"reset"}),end,"no reward loss");
  eq(D.reduce(d,states[1],{type:"reset"}),start,"reset draft");
  if(id==="01-A02"){
   eq(D.reduce(d,start,{type:"sweep",cell:1}),start,"brush required");
   const drawer=D.reduce(d,start,{type:"drawer",index:1});eq(D.reduce(d,drawer,{type:"lift-bottom"}),drawer,"cannot lift concealed floor without clue");
   reject(()=>D.deserialize(d,{...start,clean:[1]}),"brushless draft");
   reject(()=>D.deserialize(d,{...start,collected:true}),"forged draft");
  }else{
   eq(D.reduce(d,start,{type:"open",book:d.target}),start,"must turn book");
   let s=D.reduce(d,start,{type:"turn",book:d.target});s=D.reduce(d,s,{type:"open",book:d.target});
   eq(D.reduce(d,s,{type:"collect"}),s,"dedication required");
   reject(()=>D.deserialize(d,{...start,opened:d.target}),"unturned open draft");
   reject(()=>D.deserialize(d,{...start,collected:true}),"forged draft");
  }
  count++;
 }
 return count;
}
console.log("Passed",tests(D),"discovery instances");
