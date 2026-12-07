// Multi-step object inspection and persistent rewards. No global or network side effects.
function discoveryApi(){
 const dustCells=Array.from({length:12},(_,i)=>i);
 const books=["sun","leaf","empty-crown","star","wave"];
 const signals={sun:"Sonne",leaf:"Blatt","empty-crown":"Leere Krone",star:"Stern",wave:"Welle"};
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function shuffle(a,seed){a=a.slice();let h=hash(seed);for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;let j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function generate(id,seed){
  if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  if(id==="01-A02")return {id,cells:dustCells.slice(),required:[1,4,7,10],drawer:1,reward:{id:"01-A02:item",name:"Messingplakette",symbol:"eye"}};
  if(id==="01-B02")return {id,books:shuffle(books,seed+":"+id),target:"empty-crown",labels:{...signals},reward:{id:"01-B02:item",name:"Archivschlüssel",symbol:"key"}};
  throw Error("Unknown discovery room");
 }
 function initial(d){if(d.id==="01-A02")return {brush:false,clean:[],drawer:null,lifted:false,collected:false};if(d.id==="01-B02")return {dedication:false,turned:[],opened:null,collected:false};throw Error("Unknown discovery room")}
 function validate(d,s){return s.collected===true&&(d.id==="01-A02"?s.brush&&d.required.every(i=>s.clean.includes(i))&&s.drawer===d.drawer&&s.lifted:s.dedication&&s.turned.includes(d.target)&&s.opened===d.target)}
 function reduce(d,s,a){
  if(!a||typeof a.type!=="string")return s;
  if(a.type==="reset")return s.collected?s:initial(d);
  if(s.collected)return s;
  if(d.id==="01-A02"){
   if(a.type==="take-brush")return {...s,brush:true};
   if(a.type==="sweep"&&s.brush&&Number.isInteger(a.cell)&&d.cells.includes(a.cell)&&!s.clean.includes(a.cell))return {...s,clean:[...s.clean,a.cell].sort((a,b)=>a-b)};
   if(a.type==="drawer"&&Number.isInteger(a.index)&&a.index>=0&&a.index<3)return {...s,drawer:s.drawer===a.index?null:a.index,lifted:false};
   if(a.type==="lift-bottom"&&s.drawer===d.drawer&&d.required.every(i=>s.clean.includes(i)))return {...s,lifted:true};
   if(a.type==="collect"&&s.drawer===d.drawer&&s.lifted&&d.required.every(i=>s.clean.includes(i)))return {...s,collected:true};
  }else if(d.id==="01-B02"){
   if(a.type==="dedication")return {...s,dedication:true};
   if(a.type==="turn"&&d.books.includes(a.book))return {...s,turned:s.turned.includes(a.book)?s.turned.filter(x=>x!==a.book):[...s.turned,a.book],opened:s.opened===a.book?null:s.opened};
   if(a.type==="open"&&d.books.includes(a.book)&&s.turned.includes(a.book))return {...s,opened:s.opened===a.book?null:a.book};
   if(a.type==="collect"&&s.dedication&&s.opened===d.target&&s.turned.includes(d.target))return {...s,collected:true};
  }
  return s;
 }
 function deserialize(d,raw){
  if(!raw||typeof raw.collected!=="boolean")throw Error("Invalid discovery draft");
  const isSet=(arr,allowed)=>Array.isArray(arr)&&arr.every(v=>allowed.includes(v))&&new Set(arr).size===arr.length;
  if(d.id==="01-A02"){
   const {brush,clean,drawer,lifted,collected}=raw;
   if(typeof brush!=="boolean"||typeof lifted!=="boolean"||!isSet(clean,d.cells)||(!brush&&clean.length)||![null,0,1,2].includes(drawer)||(lifted&&(drawer!==d.drawer||!d.required.every(i=>clean.includes(i))))||(collected&&!validate(d,raw)))throw Error("Invalid desk draft");
   return {brush,clean:clean.slice().sort((a,b)=>a-b),drawer,lifted,collected};
  }
  const {dedication,turned,opened,collected}=raw;
  if(typeof dedication!=="boolean"||!isSet(turned,d.books)||(opened!==null&&!turned.includes(opened))||(collected&&!validate(d,raw)))throw Error("Invalid book draft");
  return {dedication,turned:turned.slice(),opened,collected};
 }
 function solve(d){
  const paths=[];
  if(d.id==="01-A02")for(const index of [0,1,2]){
   const path=[{type:"take-brush"},...d.required.map(cell=>({type:"sweep",cell})),{type:"drawer",index},{type:"lift-bottom"},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a),initial(d))))paths.push(path);
  }else for(const book of d.books){
   const path=[{type:"dedication"},{type:"turn",book},{type:"open",book},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a),initial(d))))paths.push(path);
  }
  // Count valid target objects, not arbitrary equivalent ordering of inspection actions.
  return {count:paths.length,path:paths[0]||[]};
 }
 function reward(d,s){return validate(d,s)?{...d.reward}:null}
 function discoveredClue(){return null}
 return {generate,initial,reduce,validate,deserialize,solve,reward,discoveredClue};
}
export const ArchiveDiscovery = discoveryApi();
