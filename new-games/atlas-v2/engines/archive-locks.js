// Item-dependent plaque alignment and illuminated shelf lock.
function lockApi(){
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function generate(id,seed){
  if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  const n=hash(seed+id);
  if(id==="01-A04"){
   const pins=[0,1,3],target=n%4,holes=pins.map(x=>(x+target)%4).sort((a,b)=>a-b);
   return {id,source:"01-A02",requiredItem:"01-A02:item",pins,holes,target,initialAngle:(target+2)%4,reward:{id:"01-A04:item",name:"Pergamentfragment",symbol:"moon"}};
  }
  if(id==="01-B04")return {id,source:"01-B02",requiredItem:"01-B02:item",target:n%2,lampTarget:(n>>>3)%3,reward:{id:"01-B04:item",name:"Lichtlinse",symbol:"lens"}};
  throw Error("Unknown lock room");
 }
 function available(d,k){return Array.isArray(k?.items)&&k.items.includes(d.requiredItem)}
 function initial(d){return d.id==="01-A04"?{inserted:false,angle:d.initialAngle,bolts:[false,false],open:false,collected:false}:{lamp:(d.lampTarget+1)%3,carpet:false,used:null,open:false,collected:false}}
 function aligned(d,angle){const p=d.pins.map(x=>(x+angle)%4).sort((a,b)=>a-b);return p.every((v,i)=>v===d.holes[i])}
 function validState(d,s){
  if(d.id==="01-A04")return s.inserted&&aligned(d,s.angle)&&s.bolts.every(Boolean)&&s.open&&s.collected;
  return s.lamp===d.lampTarget&&s.carpet&&s.used===d.target&&s.open&&s.collected;
 }
 function validate(d,s,k){return available(d,k)&&!!validState(d,s)}
 function reduce(d,s,a,k){
  if(!a||s.collected)return s;
  if(a.type==="reset")return initial(d);
  if(d.id==="01-A04"){
   if(a.type==="insert"&&available(d,k)&&a.item===d.requiredItem&&!s.inserted)return {...s,inserted:true};
   if(a.type==="rotate"&&s.inserted&&!s.open&&!s.bolts.some(Boolean)&&available(d,k))return {...s,angle:(s.angle+1)%4};
   if(a.type==="bolt"&&s.inserted&&!s.open&&available(d,k)&&aligned(d,s.angle)&&[0,1].includes(a.index)){const bolts=s.bolts.slice();bolts[a.index]=!bolts[a.index];return {...s,bolts}}
   if(a.type==="open"&&s.inserted&&aligned(d,s.angle)&&s.bolts.every(Boolean)&&available(d,k))return {...s,open:true};
  }else{
   if(a.type==="carpet"&&!s.open)return {...s,carpet:!s.carpet};
   if(a.type==="lamp"&&!s.open)return {...s,lamp:(s.lamp+1)%3,used:null};
   if(a.type==="use-key"&&available(d,k)&&a.item===d.requiredItem&&[0,1].includes(a.index)&&s.carpet&&s.lamp===d.lampTarget&&a.index===d.target)return {...s,used:a.index,open:true};
  }
  if(a.type==="collect"&&s.open&&available(d,k))return {...s,collected:true};
  return s;
 }
 function deserialize(d,s){
  if(!s||typeof s.open!=="boolean"||typeof s.collected!=="boolean"||(s.collected&&!s.open))throw Error("Invalid lock draft");
  if(d.id==="01-A04"){
   if(typeof s.inserted!=="boolean"||!Number.isInteger(s.angle)||s.angle<0||s.angle>3||!Array.isArray(s.bolts)||s.bolts.length!==2||s.bolts.some(x=>typeof x!=="boolean")||(!s.inserted&&(s.angle!==d.initialAngle||s.bolts.some(Boolean)||s.open))||(s.bolts.some(Boolean)&&!aligned(d,s.angle))||(s.open&&!s.bolts.every(Boolean)))throw Error("Invalid plaque draft");
   return {inserted:s.inserted,angle:s.angle,bolts:s.bolts.slice(),open:s.open,collected:s.collected};
  }
  if(typeof s.carpet!=="boolean"||!Number.isInteger(s.lamp)||s.lamp<0||s.lamp>2||![null,0,1].includes(s.used)||s.open!==(s.used!==null)||(s.open&&(!s.carpet||s.lamp!==d.lampTarget||s.used!==d.target)))throw Error("Invalid shelf draft");
  return {lamp:s.lamp,carpet:s.carpet,used:s.used,open:s.open,collected:s.collected};
 }
 function solve(d,k){
  if(!available(d,k))return {count:0,path:[]};
  const paths=[];
  if(d.id==="01-A04")for(let turns=0;turns<4;turns++){
   const path=[{type:"insert",item:d.requiredItem},...Array.from({length:turns},()=>({type:"rotate"})),{type:"bolt",index:0},{type:"bolt",index:1},{type:"open"},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a,k),initial(d)),k))paths.push(path);
  }else for(let turns=0;turns<3;turns++)for(const index of [0,1]){
   const path=[{type:"carpet"},...Array.from({length:turns},()=>({type:"lamp"})),{type:"use-key",item:d.requiredItem,index},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a,k),initial(d)),k))paths.push(path);
  }
  return {count:paths.length,path:paths[0]||[]};
 }
 function reward(d,s,k){return validate(d,s,k)?{...d.reward}:null}
 function discoveredClue(d,s,k){return d.id==="01-A04"&&validate(d,s,k)?{id:d.id,text:"Mond ohne Stern"}:null}
 return {generate,initial,reduce,validate,deserialize,solve,reward,discoveredClue,aligned};
}
export const ArchiveLocks = lockApi();
