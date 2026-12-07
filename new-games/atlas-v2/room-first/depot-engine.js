function depotApi(){
 const objects=["maps","compass","frame","shelf","ledger","table","lamp","crate","vase","rug","banner","globe","bench","window","curtain","bottles","door","plant","clock"];
 const maps=[{id:"north-east",tower:"north",river:"east"},{id:"north-west",tower:"north",river:"west"},{id:"south-east",tower:"south",river:"east"},{id:"south-west",tower:"south",river:"west"}];
 const books=["sun","leaf","empty-crown","full-crown"];
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function shuffle(a,h){a=a.slice();for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;let j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function generate(seed){if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");const h=hash(seed);return {version:1,maps:shuffle(maps,h).map(m=>({...m})),books:shuffle(books,h>>>3),targetMap:"north-east",targetBook:"empty-crown"}}
 function initial(){return {seen:[],frameTurned:false,map:null,mapSolved:false,book:null,turned:[],opened:null,key:false}}
 function reduce(d,s,a){
  if(!a)return s;
  if(a.type==="inspect"&&objects.includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
  if(a.type==="turn-frame"&&s.seen.includes("frame"))return {...s,frameTurned:true};
  if(a.type==="choose-map"&&!s.mapSolved&&s.seen.includes("maps")&&d.maps.some(m=>m.id===a.id))return {...s,map:a.id};
  if(a.type==="confirm-map"&&!s.mapSolved&&s.map===d.targetMap)return {...s,mapSolved:true};
  if(a.type==="choose-book"&&!s.key&&s.seen.includes("shelf")&&d.books.includes(a.id))return {...s,book:a.id,opened:null};
  if(a.type==="turn-book"&&!s.key&&s.book&&!s.turned.includes(s.book))return {...s,turned:[...s.turned,s.book]};
  if(a.type==="open-book"&&!s.key&&s.book&&s.turned.includes(s.book))return {...s,opened:s.book};
  if(a.type==="collect-key"&&!s.key&&s.opened===d.targetBook)return {...s,key:true};
  return s;
 }
 function mapSolutions(d,groups=["compass","frame"]){return d.maps.filter(m=>(!groups.includes("compass")||m.tower==="north")&&(!groups.includes("frame")||m.river==="east"))}
 function bookSolutions(d,groups=["ledger","emblem"]){return d.books.filter(b=>(!groups.includes("ledger")||b.endsWith("crown"))&&(!groups.includes("emblem")||b==="empty-crown"||b==="leaf"))}
 function solve(d){return [{type:"inspect",id:"compass"},{type:"inspect",id:"frame"},{type:"turn-frame"},{type:"inspect",id:"maps"},{type:"choose-map",id:d.targetMap},{type:"confirm-map"},{type:"inspect",id:"ledger"},{type:"inspect",id:"shelf"},{type:"choose-book",id:d.targetBook},{type:"turn-book"},{type:"open-book"},{type:"collect-key"}]}
 function reward(s){return {solved:["01-B01","01-B02"].filter(id=>id==="01-B01"?s.mapSolved:s.key),clue:s.mapSolved?{id:"01-B01",text:"Sonne · Turm · Welle"}:null,item:s.key?{id:"01-B02:item",name:"Archivschlüssel",symbol:"key"}:null}}
 return {generate,initial,reduce,solve,reward,mapSolutions,bookSolutions,objects};
}
export const DepotRoom = depotApi();
