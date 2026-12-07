import {RoomFirst as A} from "../room-first/engine.js";
import {DepotRoom as B} from "../room-first/depot-engine.js";
import {FollowRoom as F} from "../room-first/follow-engine.js";
import {createSession} from "../room-first/session.js";
const mem=new Map(),storage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},ok=(v,m)=>{if(!v)throw Error(m)},seed="chamber-test-01";
let s=createSession(storage);
for(const [role,E] of [["A",A],["B",B]])for(const a of E.solve(E.generate(seed)))s.dispatch(role,a);
ok(s.reward("A").item.id==="01-A02:item"&&s.reward("B").item.id==="01-B02:item","own items");
ok(s.context("A2").clue===null&&s.context("B2").clue===null,"private until shared");
s.dispatch("A",{type:"share"});s.dispatch("B",{type:"share"});s=createSession(storage);
for(const role of ["A","B"]){const id=role+"2",d=F.generate(role,seed);for(const a of F.solve(d,s.context(id)))s.dispatch(id,a);ok(s.reward(id).solved.length===2,"connected followup "+id)}
s=createSession(storage);ok(["A","B","A2","B2"].every(id=>s.reward(id).solved.length===2),"reload all");
s.reset();ok(["A","B","A2","B2"].every(id=>s.reward(id).solved.length===0),"reset all");
console.log("Room session replay, sharing, followup progression, reload and reset passed");
