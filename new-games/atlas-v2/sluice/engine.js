function sluiceApi(){
const names={A:["cistern","basin","mural","tools","barrel","window","bench","shelf","plant","crate","door","lamp","tiles","buoy"],B:["maps","bottles","legend","frame","net","bench","window","shelf","crate","rope","lamp","door","vase","tide"]};
const marks=["fish","shell","doublefish","anchor"];
function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string"||!seed)throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,anchor:h%6,bottle:(h>>>4)%4,rotation:[h%4,(h>>>3)%4,(h>>>6)%4],level:[h%3,(h>>>3)%3,(h>>>6)%3]}}
function initial(d){return {seen:[],levels:d.level.slice(),rot:d.rotation.slice(),pegel:false,map:false,stone:null,sand:false,sieve:false,found:false,chosen:null,uncorked:false,unfolded:false}}
const correctBottle=(d,i)=>marks[(i-d.bottle+6)%4]; // bottle index offset: doublefish at d.bottle
function bottleMark(d,i){return marks[(i-d.bottle+2+4)%4]}
function reduce(d,s,a){if(!a||typeof a.type!=="string")return s;
if(a.type==="inspect"&&names[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
if(d.role==="A"){
if(a.type==="level"&&!s.pegel&&s.seen.includes("cistern")&&[0,1,2].includes(a.index)){const levels=s.levels.slice();levels[a.index]=(levels[a.index]+1)%3;return {...s,levels}}
if(a.type==="confirm"&&!s.pegel&&s.levels.join()==="2,1,0"&&s.seen.includes("cistern"))return {...s,pegel:true};
if(a.type==="take-sieve"&&s.seen.includes("tools")&&!s.sieve)return {...s,sieve:true};
if(a.type==="stone"&&!s.found&&s.seen.includes("basin")&&Number.isInteger(a.index)&&a.index>=0&&a.index<6)return {...s,stone:a.index,sand:s.sand||a.index===d.anchor};
if(a.type==="sift"&&s.seen.includes("basin")&&s.sand&&s.sieve&&a.item==="sieve"&&!s.found)return {...s,found:true};
}else{
if(a.type==="rotate"&&!s.map&&s.seen.includes("maps")&&[0,1,2].includes(a.index)){const rot=s.rot.slice();rot[a.index]=(rot[a.index]+1)%4;return {...s,rot}}
if(a.type==="confirm"&&!s.map&&s.seen.includes("maps")&&s.rot.every(v=>v===0))return {...s,map:true};
if(a.type==="bottle"&&!s.unfolded&&s.seen.includes("bottles")&&[0,1,2,3].includes(a.index))return {...s,chosen:a.index,uncorked:false};
if(a.type==="uncork"&&!s.unfolded&&s.chosen===d.bottle)return {...s,uncorked:true};
if(a.type==="unfold"&&s.uncorked&&!s.unfolded)return {...s,unfolded:true};
}return s}
function reward(d,s){return d.role==="A"?{solved:[...(s.pegel?["02-A01"]:[]),...(s.found?["02-A02"]:[])],clue:s.pegel?{id:"02-A01",text:"Dreieck oben · Kreis mittig · Quadrat unten"}:null,item:s.found?{id:"02-A02:item",name:"Ventilrad"}:null}:{solved:[...(s.map?["02-B01"]:[]),...(s.unfolded?["02-B02"]:[])],clue:s.map?{id:"02-B01",text:"Quelle Nordwest · Abfluss Südost"}:null,item:s.unfolded?{id:"02-B02:item",name:"Wasserfeste Karte"}:null}}
function solve(d){return d.role==="A"?[{type:"inspect",id:"mural"},{type:"inspect",id:"cistern"},...[2,1,0].flatMap((n,index)=>Array.from({length:(n-d.level[index]+3)%3},()=>({type:"level",index}))),{type:"confirm"},{type:"inspect",id:"tools"},{type:"take-sieve"},{type:"inspect",id:"basin"},{type:"stone",index:d.anchor},{type:"sift",item:"sieve"}]:[{type:"inspect",id:"legend"},{type:"inspect",id:"maps"},...d.rotation.flatMap((n,index)=>Array.from({length:(4-n)%4},()=>({type:"rotate",index}))),{type:"confirm"},{type:"inspect",id:"frame"},{type:"inspect",id:"bottles"},{type:"bottle",index:d.bottle},{type:"uncork"},{type:"unfold"}]}
return {generate,initial,reduce,reward,solve,names,bottleMark}
}
export const Sluice=sluiceApi();
