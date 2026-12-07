function roomApi(){
 const seals=["bird","fox","turtle"],locations={bird:"vase",fox:"desk",turtle:"rug"};
 const objects=["mural","ledger","window","cabinet","desk","chest","shelf","shelf-top","vase","rug","clock","plant","globe","lamp","curtain","portrait","bench","bottles","books","door","banner","bowl","drawer"],clueGroups=["mural","ledger"],drawers=["sun","eye"],frames=["triangle","circle"];
 const permutations=a=>a.length===0?[[]]:a.flatMap((v,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[v,...p]));
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function generate(seed){if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");const h=hash(seed),symbol=drawers[h%2],frame=frames[(h>>>5)%2];return {version:2,seed,seals:seals.slice(),locations:{...locations},drawers:drawers.flatMap(symbol=>frames.map(frame=>({id:symbol+"-"+frame,symbol,frame}))),catalog:{symbol,frame}}}
 function fits(order,groups=clueGroups){const pos=x=>order.indexOf(x);return (!groups.includes("mural")||pos("bird")<pos("fox"))&&(!groups.includes("ledger")||pos("fox")<pos("turtle"))}
 function sealSolutions(groups=clueGroups){return permutations(seals).filter(o=>fits(o,groups))}
 function drawerSolutions(d,groups=["desk","portrait"]){return d.drawers.filter(x=>(!groups.includes("desk")||x.symbol===d.catalog.symbol)&&(!groups.includes("portrait")||x.frame===d.catalog.frame))}
 function initial(){return {seen:[],items:[],slots:Array(3).fill(null),dust:[],sealSolved:false,drawer:null,plate:false}}
 function reduce(d,s,a){
  if(!a||typeof a.type!=="string")return s;
  if(a.type==="inspect"&&objects.includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
  if(a.type==="take"&&seals.includes(a.id)&&s.seen.includes(d.locations[a.id])&&!s.items.includes(a.id))return {...s,items:[...s.items,a.id]};
  if(a.type==="take"&&a.id==="brush"&&s.seen.includes("shelf-top")&&!s.items.includes("brush"))return {...s,items:[...s.items,"brush"]};
  if(a.type==="place"&&!s.sealSolved&&s.seen.includes("cabinet")&&seals.includes(a.id)&&s.items.includes(a.id)&&Number.isInteger(a.index)&&a.index>=0&&a.index<3){const slots=s.slots.map(v=>v===a.id?null:v);slots[a.index]=a.id;return {...s,slots}}
  if(a.type==="remove"&&!s.sealSolved&&Number.isInteger(a.index)&&a.index>=0&&a.index<3){const slots=s.slots.slice();slots[a.index]=null;return {...s,slots}}
  if(a.type==="confirm"&&!s.sealSolved&&new Set(s.slots).size===3&&s.slots.every(x=>seals.includes(x))&&fits(s.slots))return {...s,sealSolved:true};
  if(a.type==="sweep"&&a.item==="brush"&&s.seen.includes("desk")&&s.items.includes("brush")&&Number.isInteger(a.index)&&a.index>=0&&a.index<3&&!s.dust.includes(a.index))return {...s,dust:[...s.dust,a.index]};
  if(a.type==="drawer"&&s.seen.includes("drawer")&&d.drawers.some(x=>x.id===a.id)&&!s.plate)return {...s,drawer:a.id};
  if(a.type==="collect"&&!s.plate&&s.dust.length===3&&s.drawer===d.catalog.symbol+"-"+d.catalog.frame)return {...s,plate:true,items:[...s.items,"plaque"]};
  return s;
 }
 function solve(d){return [...clueGroups.map(id=>({type:"inspect",id})),...seals.flatMap(id=>[{type:"inspect",id:d.locations[id]},{type:"take",id}]),{type:"inspect",id:"cabinet"},...sealSolutions()[0].map((id,index)=>({type:"place",id,index})),{type:"confirm"},{type:"inspect",id:"shelf-top"},{type:"take",id:"brush"},{type:"inspect",id:"desk"},...Array.from({length:3},(_,index)=>({type:"sweep",index,item:"brush"})),{type:"inspect",id:"portrait"},{type:"inspect",id:"drawer"},{type:"drawer",id:d.catalog.symbol+"-"+d.catalog.frame},{type:"collect"}]}
 function reward(s){return {solved:["01-A01","01-A02"].filter(id=>id==="01-A01"?s.sealSolved:s.plate),clue:s.sealSolved?{id:"01-A01",text:"Rot trägt Vogel; Blau trägt Schildkröte; Gold trägt Fuchs."}:null,item:s.plate?{id:"01-A02:item",name:"Messingplakette",symbol:"eye"}:null}}
 return {generate,initial,reduce,sealSolutions,drawerSolutions,solve,reward,objects,clueGroups};
}
export const RoomFirst = roomApi();
