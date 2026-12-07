// Authored information-asymmetry puzzles.
function coopApi(){
 const symbols=["sun","tower","wave","moon"],colors=["red","blue","gold"];
 function generate(id,seed){
  if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  if(id==="01-A03")return {id,source:"01-B01",symbols:symbols.slice(),target:["sun","tower","wave"]};
  if(id==="01-B03")return {id,source:"01-A01",colors:colors.slice(),target:["gold","red","blue"]};
  throw Error("Unknown coop room");
 }
 function initial(d){return d.id==="01-A03"?{inspected:false,dials:[3,3,3],shutter:false}:{inspected:false,hooks:[null,null,null]}}
 function available(d,k){return k?.sourceSolved===true}
 function validate(d,s,k){return available(d,k)&&(d.id==="01-A03"?s.shutter===true&&s.dials.length===3&&s.dials.every((n,i)=>d.symbols[n]===d.target[i]):s.hooks.length===3&&s.hooks.every((v,i)=>v===d.target[i]))}
 function reduce(d,s,a,k){
  if(!a||!available(d,k))return s;
  if(a.type==="reset")return initial(d);
  if(a.type==="inspect")return {...s,inspected:true};
  if(d.id==="01-A03"){
   if(a.type==="rotate"&&Number.isInteger(a.index)&&a.index>=0&&a.index<3){const dials=s.dials.slice();dials[a.index]=(dials[a.index]+1)%d.symbols.length;return {...s,dials}}
   if(a.type==="shutter")return {...s,shutter:!s.shutter}
  }else{
   if(a.type==="hook"&&Number.isInteger(a.index)&&a.index>=0&&a.index<3&&d.colors.includes(a.color)){const hooks=s.hooks.map(c=>c===a.color?null:c);hooks[a.index]=a.color;return {...s,hooks}}
   if(a.type==="unhook"&&Number.isInteger(a.index)&&a.index>=0&&a.index<3){const hooks=s.hooks.slice();hooks[a.index]=null;return {...s,hooks}}
  }
  return s;
 }
 function deserialize(d,s){
  if(!s||typeof s.inspected!=="boolean")throw Error("Invalid draft");
  if(d.id==="01-A03"){
   if(typeof s.shutter!=="boolean"||!Array.isArray(s.dials)||s.dials.length!==3||s.dials.some(v=>!Number.isInteger(v)||v<0||v>=d.symbols.length))throw Error("Invalid dials");
   return {inspected:s.inspected,dials:s.dials.slice(),shutter:s.shutter};
  }
  if(!Array.isArray(s.hooks)||s.hooks.length!==3||s.hooks.some(v=>v!==null&&!d.colors.includes(v))||new Set(s.hooks.filter(Boolean)).size!==s.hooks.filter(Boolean).length)throw Error("Invalid hooks");
  return {inspected:s.inspected,hooks:s.hooks.slice()};
 }
 function solve(d,k){
  if(!available(d,k))return {count:0,path:[]};
  const paths=[];
  if(d.id==="01-A03"){
   for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
    const path=[{type:"shutter"},...[a,b,c].flatMap((n,index)=>Array.from({length:(n+1)%4},()=>({type:"rotate",index})))];
    if(validate(d,path.reduce((s,x)=>reduce(d,s,x,k),initial(d)),k))paths.push(path);
   }
  }else for(const a of d.colors)for(const b of d.colors)for(const c of d.colors){
   if(new Set([a,b,c]).size!==3)continue;
   const path=[a,b,c].map((color,index)=>({type:"hook",color,index}));
   if(validate(d,path.reduce((s,x)=>reduce(d,s,x,k),initial(d)),k))paths.push(path);
  }
  return {count:paths.length,path:paths[0]||[]};
 }
 return {generate,initial,reduce,validate,deserialize,solve,discoveredClue:()=>null};
}
export const ArchiveCoop = coopApi();
