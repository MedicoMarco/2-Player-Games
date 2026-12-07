// First authored Bernsteinarchiv mechanics; only layout order varies, not structural variants.
function engineApi(){
 const TILES=["bird","fox","turtle","wolf"];
 const MAPS=[{id:"north-east",tower:"north",river:"east"},{id:"north-west",tower:"north",river:"west"},{id:"south-east",tower:"south",river:"east"},{id:"east-south",tower:"east",river:"south"}];
 function seedHash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
 function shuffle(values,seed){const v=values.slice();let h=seedHash(seed);for(let i=v.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;const j=h%(i+1);[v[i],v[j]]=[v[j],v[i]]}return v}
 function generate(id,seed){if(typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid seed");
  if(id==="01-A01")return {id,tiles:shuffle(TILES,seed+":"+id),target:["bird","fox","turtle"]};
  if(id==="01-B01")return {id,maps:shuffle(MAPS,seed+":"+id).map(m=>({...m})),target:"north-east"};
  throw Error("Engine not implemented "+id);
 }
 function initial(def){if(def.id==="01-A01")return {inspected:false,slots:[null,null,null]};if(def.id==="01-B01")return {inspected:false,flipped:[],selected:null};throw Error("Unknown engine")}
 function validate(def,s){if(def.id==="01-A01")return Array.isArray(s.slots)&&s.slots.length===3&&s.slots.every((v,i)=>v===def.target[i]);if(def.id==="01-B01")return s.selected===def.target;return false}
 function reduce(def,state,action){
  if(!action||typeof action.type!=="string")return state;
  if(action.type==="reset")return initial(def);
  if(action.type==="inspect")return {...state,inspected:true};
  if(def.id==="01-A01"){
   if(action.type==="place"&&Number.isInteger(action.slot)&&action.slot>=0&&action.slot<3&&def.tiles.includes(action.tile)){
    const slots=state.slots.map(v=>v===action.tile?null:v);slots[action.slot]=action.tile;return {...state,slots};
   }
   if(action.type==="remove"&&Number.isInteger(action.slot)&&action.slot>=0&&action.slot<3){const slots=state.slots.slice();slots[action.slot]=null;return {...state,slots}}
  }
  if(def.id==="01-B01"&&def.maps.some(m=>m.id===action.map)){
   if(action.type==="flip")return {...state,flipped:state.flipped.includes(action.map)?state.flipped.filter(x=>x!==action.map):[...state.flipped,action.map]};
   if(action.type==="select"&&!state.flipped.includes(action.map))return {...state,selected:action.map};
  }
  return state;
 }
 function deserialize(def,raw){
  if(!raw||typeof raw.inspected!=="boolean")throw Error("Invalid draft");
  if(def.id==="01-A01"){
   const a=raw.slots;if(!Array.isArray(a)||a.length!==3||a.some(v=>v!==null&&!def.tiles.includes(v))||new Set(a.filter(v=>v!==null)).size!==a.filter(v=>v!==null).length)throw Error("Invalid slots");
   return {inspected:raw.inspected,slots:a.slice()};
  }
  const ids=def.maps.map(m=>m.id);
  if(!Array.isArray(raw.flipped)||raw.flipped.some(x=>!ids.includes(x))||new Set(raw.flipped).size!==raw.flipped.length||(raw.selected!==null&&!ids.includes(raw.selected)))throw Error("Invalid map draft");
  return {inspected:raw.inspected,flipped:raw.flipped.slice(),selected:raw.selected};
 }
 function solve(def){
  const paths=[];
  if(def.id==="01-A01")for(const a of def.tiles)for(const b of def.tiles)for(const c of def.tiles){
   if(new Set([a,b,c]).size!==3)continue;
   const path=[a,b,c].map((tile,slot)=>({type:"place",tile,slot}));
   if(validate(def,path.reduce((s,x)=>reduce(def,s,x),initial(def))))paths.push(path);
  }
  else if(def.id==="01-B01")for(const map of def.maps){const path=[{type:"select",map:map.id}];if(validate(def,reduce(def,initial(def),path[0])))paths.push(path)}
  return {count:paths.length,path:paths[0]||[]};
 }
 function discoveredClue(def,state){if(!validate(def,state))return null;return def.id==="01-A01"?{id:"01-A01",text:"Rot trägt Vogel; Blau trägt Schildkröte; Gold trägt Fuchs."}:{id:"01-B01",text:"Sonne · Turm · Welle"}}
 return {generate,initial,reduce,validate,deserialize,solve,discoveredClue};
}
export const ArchiveIntro = engineApi();
