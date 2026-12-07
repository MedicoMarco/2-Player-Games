// Reflective paper geometry and visual symbol dictionary.
function foldApi(){
 const drawers=["Königsfluss","Königsberg","Sternenfluss","Wellenwald","Sternenberg","Königswald"];
 const dictionary=[{symbol:"crown",word:"König"},{symbol:"wave",word:"Fluss"},{symbol:"star",word:"Stern"},{symbol:"tree",word:"Wald"}];
 function hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function shuffle(a,h){a=a.slice();for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;let j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 function generate(id,seed){
  if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  const h=hash(seed+":"+id);
  if(id==="01-A06"){
   const x=4+(h%2),y=4+((h>>>5)%2);
   return {id,axes:[4,5],mark:[6,6],window:[2*x-6,2*y-6],reward:{id:id+":item",name:"Faltkarte",symbol:"map"}};
  }
  if(id==="01-B06")return {id,source:"01-A05",drawers:shuffle(drawers,h),dictionary:shuffle(dictionary,h>>>2).map(x=>({...x})),target:"Königsfluss",reward:{id:id+":item",name:"Siegelwachs",symbol:"wax"}};
  throw Error("Unknown fold room");
 }
 function initial(d){return d.id==="01-A06"?{inspected:false,folds:[],collected:false}:{seen:[],drawer:null,collected:false}}
 function project(d,folds){
  let [x,y]=d.mark, width=8,height=8;
  for(const f of folds){
   if(f.axis==="x"){if(x>f.line)x=2*f.line-x;width=f.line}
   if(f.axis==="y"){if(y>f.line)y=2*f.line-y;height=f.line}
  }
  return {x,y,width,height};
 }
 function match(d,s){
  if(d.id==="01-A06"){const p=project(d,s.folds);return s.folds.length===2&&s.folds[0].axis==="x"&&s.folds[1].axis==="y"&&p.x===d.window[0]&&p.y===d.window[1]}
  return s.drawer===d.target&&s.seen.includes("crown")&&s.seen.includes("wave");
 }
 function available(d,k){return d.id==="01-A06"||k?.sourceSolved===true}
 function validate(d,s,k){return available(d,k)&&s.collected===true&&match(d,s)}
 function reduce(d,s,a,k){
  if(!a||s.collected)return s;
  if(a.type==="reset")return initial(d);
  if(d.id==="01-A06"){
   if(a.type==="inspect")return {...s,inspected:true};
   if(a.type==="fold"&&["x","y"].includes(a.axis)&&d.axes.includes(a.line)&&s.folds.length<2&&!s.folds.some(f=>f.axis===a.axis))return {...s,folds:[...s.folds,{axis:a.axis,line:a.line}]};
   if(a.type==="unfold"&&s.folds.length)return {...s,folds:s.folds.slice(0,-1)};
  }else{
   if(a.type==="read-card"&&d.dictionary.some(x=>x.symbol===a.symbol)&&!s.seen.includes(a.symbol))return {...s,seen:[...s.seen,a.symbol]};
   if(a.type==="drawer"&&available(d,k)&&d.drawers.includes(a.drawer))return {...s,drawer:s.drawer===a.drawer?null:a.drawer};
  }
  if(a.type==="collect"&&available(d,k)&&match(d,s))return {...s,collected:true};
  return s;
 }
 function deserialize(d,s){
  if(!s||typeof s.collected!=="boolean")throw Error("Invalid draft");
  if(d.id==="01-A06"){
   if(typeof s.inspected!=="boolean"||!Array.isArray(s.folds)||s.folds.length>2||s.folds.some(f=>!f||!["x","y"].includes(f.axis)||!d.axes.includes(f.line))||new Set(s.folds.map(f=>f.axis)).size!==s.folds.length||(s.collected&&!match(d,s)))throw Error("Invalid folds");
   return {inspected:s.inspected,folds:s.folds.map(f=>({axis:f.axis,line:f.line})),collected:s.collected};
  }
  if(!Array.isArray(s.seen)||s.seen.some(v=>!d.dictionary.some(x=>x.symbol===v))||new Set(s.seen).size!==s.seen.length||(s.drawer!==null&&!d.drawers.includes(s.drawer))||(s.collected&&!match(d,s)))throw Error("Invalid dictionary draft");
  return {seen:s.seen.slice(),drawer:s.drawer,collected:s.collected};
 }
 function solve(d,k){
  if(!available(d,k))return {count:0,path:[]};
  const paths=[];
  if(d.id==="01-A06")for(const a of ["x","y"])for(const x of d.axes)for(const y of d.axes){
   const path=[{type:"inspect"},{type:"fold",axis:a,line:x},{type:"fold",axis:a==="x"?"y":"x",line:y},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a,k),initial(d)),k))paths.push(path);
  }else for(const drawer of d.drawers){
   const path=[{type:"read-card",symbol:"crown"},{type:"read-card",symbol:"wave"},{type:"drawer",drawer},{type:"collect"}];
   if(validate(d,path.reduce((s,a)=>reduce(d,s,a,k),initial(d)),k))paths.push(path);
  }
  return {count:paths.length,path:paths[0]||[]};
 }
 function reward(d,s,k){return validate(d,s,k)?{...d.reward}:null}
 return {generate,initial,reduce,validate,deserialize,solve,reward,discoveredClue:()=>null,project,match};
}
export const ArchiveFold = foldApi();
