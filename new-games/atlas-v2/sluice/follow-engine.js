function followApi(){
const paper=["triangle-circle-square","circle-square-triangle","square-triangle-circle"],target=[1,0,2],masks=[[1,1,0],[1,0,0],[1,0,0]],objects={A:["pipes","pump","diagram","window","barrel","shelf","bench","lamp","crate","plant","door","gauge"],B:["paper","tray","grate","diagram","window","shelf","bench","lamp","crate","plant","door","gauge"]};
function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string")throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,route:[h%2,(h>>>3)%2,(h>>>5)%2],flaps:[1,0],slides:[h%3,(h>>>4)%3,(h>>>7)%3]}}
function initial(d){return {seen:[],route:d.route.slice(),routed:false,mounted:false,flaps:d.flaps.slice(),pumped:false,paper:null,wet:false,card:false,slides:d.slides.slice(),grate:false}}
function openings(row,offset){return [0,1,2].map(col=>masks[row][(col-offset+3)%3])}
function trace(route){return route[0]===0&&route[1]===1&&route[2]===0}
function reduce(d,s,a,k={}){if(!a||typeof a.type!=="string")return s;
if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
if(d.role==="A"){
if(a.type==="valve"&&!s.routed&&s.seen.includes("pipes")&&[0,1,2].includes(a.index)){const route=s.route.slice();route[a.index]=1-route[a.index];return {...s,route}}
if(a.type==="flow"&&!s.routed&&s.seen.includes("pipes")&&trace(s.route)&&k.clue==="Quelle Nordwest · Abfluss Südost")return {...s,routed:true};
if(a.type==="mount"&&!s.mounted&&s.seen.includes("pump")&&a.item==="02-A02:item"&&k.items?.includes(a.item))return {...s,mounted:true};
if(a.type==="flap"&&!s.pumped&&s.seen.includes("pump")&&[0,1].includes(a.index)){const flaps=s.flaps.slice();flaps[a.index]=1-flaps[a.index];return {...s,flaps}}
if(a.type==="pump"&&!s.pumped&&s.mounted&&s.flaps.join()==="0,1"&&k.items?.includes("02-A02:item"))return {...s,pumped:true};
}else{
if(a.type==="paper"&&!s.wet&&s.seen.includes("paper")&&paper.includes(a.id))return {...s,paper:a.id};
if(a.type==="wet"&&!s.wet&&s.seen.includes("tray")&&s.paper===paper[0]&&k.clue==="Dreieck oben · Kreis mittig · Quadrat unten")return {...s,wet:true};
if(a.type==="card"&&!s.card&&s.seen.includes("grate")&&a.item==="02-B02:item"&&k.items?.includes(a.item))return {...s,card:true};
if(a.type==="slide"&&!s.grate&&s.seen.includes("grate")&&[0,1,2].includes(a.index)){const slides=s.slides.slice();slides[a.index]=(slides[a.index]+1)%3;return {...s,slides}}
if(a.type==="grate"&&!s.grate&&s.card&&k.items?.includes("02-B02:item")&&s.slides.every((x,i)=>x===target[i]))return {...s,grate:true};
}return s}
function reward(d,s){return d.role==="A"?{solved:[...(s.routed?["02-A03"]:[]),...(s.pumped?["02-A04"]:[])],item:s.pumped?{id:"02-A04:item",name:"Kupplungsring"}:null,clue:null}:{solved:[...(s.wet?["02-B03"]:[]),...(s.grate?["02-B04"]:[])],item:s.grate?{id:"02-B04:item",name:"Gittergriff"}:null,clue:s.wet?{id:"02-B03",text:"Fisch · Kreis · Muschel"}:null}}
function solve(d){return d.role==="A"?[{type:"inspect",id:"pipes"},...[0,1,0].flatMap((v,index)=>v===d.route[index]?[]:[{type:"valve",index}]),{type:"flow"},{type:"inspect",id:"pump"},{type:"mount",item:"02-A02:item"},{type:"flap",index:0},{type:"flap",index:1},{type:"pump"}]:[{type:"inspect",id:"paper"},{type:"paper",id:paper[0]},{type:"inspect",id:"tray"},{type:"wet"},{type:"inspect",id:"grate"},{type:"card",item:"02-B02:item"},...target.flatMap((v,index)=>Array.from({length:(v-d.slides[index]+3)%3},()=>({type:"slide",index}))),{type:"grate"}]}
return {generate,initial,reduce,reward,solve,openings,target,paper,trace,objects}
}
export const Follow=followApi();
