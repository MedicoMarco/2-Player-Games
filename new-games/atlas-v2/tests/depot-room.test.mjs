import {DepotRoom as D} from "../room-first/depot-engine.js";
function depotTests(D){
 const ok=(v,m)=>{if(!v)throw Error(m)};const orders=new Set();
 for(let i=0;i<100;i++){
 const d=D.generate("depot-"+i),s=D.initial(),end=D.solve(d).reduce((s,a)=>D.reduce(d,s,a),s);
 ok(D.mapSolutions(d).length===1&&D.mapSolutions(d,["compass"]).length===2&&D.mapSolutions(d,["frame"]).length===2,"map clue uniqueness");
 ok(D.bookSolutions(d).length===1&&D.bookSolutions(d,["ledger"]).length===2&&D.bookSolutions(d,["emblem"]).length===2,"book clue uniqueness");
 ok(end.mapSolved&&end.key&&D.reward(end).item.id==="01-B02:item"&&D.reward(end).clue.id==="01-B01","end reward");
 ok(D.reduce(d,s,{type:"choose-map",id:d.targetMap})===s,"map not discovered");ok(D.reduce(d,s,{type:"collect-key"})===s,"key not discovered");
 const wrong=[{type:"inspect",id:"maps"},{type:"choose-map",id:"south-west"},{type:"confirm-map"},{type:"inspect",id:"shelf"},{type:"choose-book",id:"full-crown"},{type:"turn-book"},{type:"open-book"},{type:"collect-key"}].reduce((s,a)=>D.reduce(d,s,a),s);ok(!wrong.key&&!wrong.mapSolved,"incorrect targets");
 ok(D.reduce(d,end,{type:"collect-key"})===end,"duplicate item");
 orders.add(d.maps.map(m=>m.id).join(",")+":"+d.books.join(","));
 }return {seeds:100,layoutOrders:orders.size,objects:D.objects.length}
}
console.log(depotTests(D));
