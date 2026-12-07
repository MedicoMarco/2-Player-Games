import {ArchiveLocks as L} from "../engines/archive-locks.js";
function tests(L){
 const ok=(v,m)=>{if(!v)throw Error(m)},eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m);
 let n=0;const variants={A:new Set(),B:new Set()};
 for(const id of ["01-A04","01-B04"])for(let i=0;i<100;i++){
  const d=L.generate(id,"seed-"+i),start=L.initial(d),k={items:[d.requiredItem]};
  variants[id[3]].add(id[3]==="A"?d.target:d.target+":"+d.lampTarget);
  eq(d,L.generate(id,"seed-"+i),"determinism");ok(!L.validate(d,start,k),"initial solved");
  eq(L.solve(d,{items:[]}).count,0,"missing item");eq(L.solve(d,{items:["wrong"]}).count,0,"wrong item");
  const sol=L.solve(d,k);eq(sol.count,1,"target ambiguity");
  const states=[start];for(const action of sol.path)states.push(L.reduce(d,states.at(-1),action,k));
  for(const s of states)eq(L.deserialize(d,JSON.parse(JSON.stringify(s))),s,"roundtrip");
  const end=states.at(-1);ok(L.validate(d,end,k),"runtime");ok(!L.validate(d,end,{items:[]}),"item gate");eq(L.reward(d,end,k),d.reward,"reward");eq(L.reduce(d,end,{type:"reset"},k),end,"reward persistence");eq(L.reduce(d,end,{type:"collect"},k),end,"idempotence");eq(L.reduce(d,start,{type:"collect"},k),start,"early collection");
  if(id==="01-A04"){eq(L.reduce(d,start,{type:"insert",item:"wrong"},k),start,"wrong plaque");eq(L.reduce(d,start,{type:"insert",item:d.requiredItem},{items:[]}),start,"absent plaque");const ins=L.reduce(d,start,sol.path[0],k);eq(L.reduce(d,ins,{type:"bolt",index:0},k),ins,"misaligned bolt");}
  else {let s=L.reduce(d,start,{type:"carpet"},k);eq(L.reduce(d,s,{type:"use-key",item:d.requiredItem,index:d.target},k),s,"lamp required");for(let j=0;j<2;j++)s=L.reduce(d,s,{type:"lamp"},k);eq(L.reduce(d,s,{type:"use-key",item:d.requiredItem,index:1-d.target},k),s,"wrong lock");}
  n++;
 }
 ok(variants.A.size===4&&variants.B.size===6,"seed variety");return {instances:n,plaqueConfigurations:variants.A.size,shelfConfigurations:variants.B.size}
}
console.log(tests(L));
