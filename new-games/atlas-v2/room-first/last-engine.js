import {ArchiveShortGates as G} from "../engines/archive-short-gates.js";
function lastApi(G){
 const common=["gate","desk","shelf","chest","rug","vase","plant","portrait","bench","window","banner","clock"];
 const objects={A:[...common,"chronicle"],B:[...common,"projector","models"]};
 const loc=["desk","chest","shelf"],models=["tower","vase","arch"];
 function generate(role,seed){if(!["A","B"].includes(role))throw Error("Role");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,locations:loc.map((_,i)=>loc[(i+h%3)%3]),lampStart:h%4,gate:G.generate("01-"+role+"10")}}
 function initial(d){return {seen:[],pieces:[],slots:[null,null,null],model:null,direction:d.lampStart,solved:false,gate:G.initial(d.gate)}}
 function reduce(d,s,a,k={}){
 if(!a)return s;
 if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
 if(a.type.startsWith?.("gate-")&&s.seen.includes("gate")){const gate=G.reduce(d.gate,s.gate,{...a,type:a.type.slice(5)},k);return gate===s.gate?s:{...s,gate}}
 if(s.solved)return s;
 if(d.role==="A"){
 if(a.type==="take"&&[0,1,2].includes(a.piece)&&s.seen.includes(d.locations[a.piece])&&!s.pieces.includes(a.piece))return {...s,pieces:[...s.pieces,a.piece]};
 if(a.type==="place"&&s.seen.includes("chronicle")&&[0,1,2].includes(a.index)&&s.pieces.includes(a.piece)){const slots=s.slots.map(x=>x===a.piece?null:x);slots[a.index]=a.piece;return {...s,slots}}
 if(a.type==="remove"&&s.seen.includes("chronicle")&&[0,1,2].includes(a.index)){const slots=s.slots.slice();slots[a.index]=null;return {...s,slots}}
 if(a.type==="turn"&&s.slots.join()==="0,1,2")return {...s,solved:true};
 }else{
 if(a.type==="model"&&s.seen.includes("models")&&models.includes(a.id))return {...s,model:a.id};
 if(a.type==="direction"&&s.seen.includes("projector"))return {...s,direction:(s.direction+1)%4};
 if(a.type==="project"&&s.seen.includes("projector")&&s.model==="tower"&&s.direction===1)return {...s,solved:true};
 }
 return s;
 }
 function reward(d,s){const role=d.role;return {solved:[...(s.solved?["01-"+role+"05"]:[]),...(s.gate.confirmed?["01-"+role+"10"]:[])],item:null,clue:s.solved?{id:"01-"+role+"05",text:role==="A"?"Krone über Welle":"Turm zeigt nach Osten"}:null}}
 function solve(d){return d.role==="A"?[...d.locations.flatMap((id,piece)=>[{type:"inspect",id},{type:"take",piece}]),{type:"inspect",id:"chronicle"},...[0,1,2].map((piece,index)=>({type:"place",piece,index})),{type:"turn"}]:[{type:"inspect",id:"portrait"},{type:"inspect",id:"models"},{type:"model",id:"tower"},{type:"inspect",id:"projector"},...Array.from({length:(1-d.lampStart+4)%4},()=>({type:"direction"})),{type:"project"}]}
 return {generate,initial,reduce,reward,solve,objects,models};
}
export const LastRoom=lastApi(G);
