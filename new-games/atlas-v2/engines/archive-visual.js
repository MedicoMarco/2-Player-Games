// Fragment composition and discrete geometric shadow projection.
function visualApi(){
 const ids=["tower","vase","arch","branch"];
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function shuffle(a,h){a=a.slice();for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;let j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function generate(id,seed){
  if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  const h=hash(seed+":"+id);
  if(id==="01-A05")return {id,pieces:shuffle([0,1,2,3],h),variant:(h>>>5)%3,target:[0,1,2,3]};
  if(id==="01-B05")return {id,objects:shuffle(ids,h),lampStart:(h>>>3)%4,angleStart:(h>>>8)%4,target:{object:"tower",lamp:3,angle:0}};
  throw Error("Unknown visual room");
 }
 function initial(d){return d.id==="01-A05"?{slots:[null,null,null,null],turned:false}:{object:null,lamp:d.lampStart,angle:d.angleStart}}
 function projection(s){
  if(s.object===null)return {shape:"none",direction:0,offset:0};
  return {shape:s.object,direction:(s.angle-s.lamp+4)%4,offset:[0,1,2,-1][s.lamp]};
 }
 function match(d,s){
  if(d.id==="01-A05")return s.slots.length===4&&s.slots.every((v,i)=>v===d.target[i]);
  const actual=projection(s),target=projection(d.target);
  return actual.shape===target.shape&&actual.direction===target.direction&&actual.offset===target.offset;
 }
 function validate(d,s){return match(d,s)&&(d.id!=="01-A05"||s.turned===true)}
 function reduce(d,s,a){
  if(!a)return s;
  if(a.type==="reset")return initial(d);
  if(d.id==="01-A05"){
   if(a.type==="turn"&&match(d,s))return {...s,turned:!s.turned};
   if(s.turned)return s;
   if(a.type==="place"&&Number.isInteger(a.index)&&a.index>=0&&a.index<4&&d.pieces.includes(a.piece)){
    const slots=s.slots.map(v=>v===a.piece?null:v);slots[a.index]=a.piece;return {...s,slots};
   }
   if(a.type==="remove"&&Number.isInteger(a.index)&&a.index>=0&&a.index<4){const slots=s.slots.slice();slots[a.index]=null;return {...s,slots}}
  }else{
   if(a.type==="object"&&d.objects.includes(a.object))return {...s,object:a.object};
   if(a.type==="lamp")return {...s,lamp:(s.lamp+1)%4};
   if(a.type==="spin"&&s.object!==null)return {...s,angle:(s.angle+1)%4};
  }
  return s;
 }
 function deserialize(d,s){
  if(!s)throw Error("Missing draft");
  if(d.id==="01-A05"){
   if(typeof s.turned!=="boolean"||!Array.isArray(s.slots)||s.slots.length!==4||s.slots.some(v=>v!==null&&!d.pieces.includes(v))||new Set(s.slots.filter(v=>v!==null)).size!==s.slots.filter(v=>v!==null).length||(s.turned&&!match(d,s)))throw Error("Invalid fragment draft");
   return {slots:s.slots.slice(),turned:s.turned};
  }
  if(s.object!==null&&!d.objects.includes(s.object)||![s.lamp,s.angle].every(v=>Number.isInteger(v)&&v>=0&&v<4))throw Error("Invalid shadow draft");
  return {object:s.object,lamp:s.lamp,angle:s.angle};
 }
 function solve(d){
  const paths=[];
  if(d.id==="01-A05"){
   for(const a of d.pieces)for(const b of d.pieces)for(const c of d.pieces)for(const e of d.pieces){if(new Set([a,b,c,e]).size!==4)continue;const path=[...[a,b,c,e].map((piece,index)=>({type:"place",piece,index})),{type:"turn"}];if(validate(d,path.reduce((s,x)=>reduce(d,s,x),initial(d))))paths.push(path)}
  }else for(const object of d.objects)for(let l=0;l<4;l++)for(let r=0;r<4;r++){
   const path=[{type:"object",object},...Array.from({length:l},()=>({type:"lamp"})),...Array.from({length:r},()=>({type:"spin"}))];
   if(validate(d,path.reduce((s,x)=>reduce(d,s,x),initial(d))))paths.push(path);
  }
  return {count:paths.length,path:paths[0]||[]};
 }
 function discoveredClue(d,s){return validate(d,s)?{id:d.id,text:d.id==="01-A05"?"Krone über Welle":"Turm zeigt nach Osten"}:null}
 return {generate,initial,reduce,validate,deserialize,solve,discoveredClue,projection,match};
}
export const ArchiveVisual = visualApi();
