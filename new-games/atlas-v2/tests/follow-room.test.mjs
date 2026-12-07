import {FollowRoom as F} from "../room-first/follow-engine.js";
function followTests(F){
 const ok=(v,m)=>{if(!v)throw Error(m)};let count=0;
 for(const role of ["A","B"])for(let i=0;i<100;i++){
 const d=F.generate(role,"seed-"+i),start=F.initial(d),k={clue:role==="A"?"Sonne · Turm · Welle":"Rot trägt Vogel; Blau trägt Schildkröte; Gold trägt Fuchs.",items:[role==="A"?"01-A02:item":"01-B02:item"]},path=F.solve(d,k);
 const run=ctx=>path.reduce((s,a)=>F.reduce(d,s,a,ctx),start);
 const s=run(k);ok(s.coop&&s.collected,"both reachable");ok(!run({...k,clue:null}).coop,"no partner clue");ok(!run({...k,items:[]}).collected,"no item");ok(F.reward(d,s).solved.length===2,"rewards");ok(F.reduce(d,s,{type:"collect"},k)===s,"idempotence");if(role==="A")ok([0,1,2,3].filter(angle=>F.aligned(d,{angle})).length===1,"unique pin alignment");count++;
 }return count;
}
console.log("Passed",followTests(F),"follow room cases");
