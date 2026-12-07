import {Sluice as E} from "./engine.js";
import {Follow as F} from "./follow-engine.js";
export const seed="sluice-room-01";
const key=(role,stage)=>"atlas-sluice-"+role+(stage===2?"-follow":"")+"-v1";
export function read(role,stage=1){try{const a=JSON.parse(sessionStorage.getItem(key(role,stage))||"[]");return Array.isArray(a)&&a.length<=2000?a:[]}catch{return []}}
export function write(role,stage,log){try{sessionStorage.setItem(key(role,stage),JSON.stringify(log));return true}catch{return false}}
export function entry(role){const d=E.generate(role,seed),log=read(role),s=log.reduce((s,a)=>E.reduce(d,s,a),E.initial(d)),r=E.reward(d,s);return {...r,shared:!!r.clue&&log.some(a=>a?.type==="share")}}
export function context(role){const a=entry(role),b=entry(role==="A"?"B":"A");return {items:a.item?[a.item.id]:[],clue:b.shared?b.clue.text:null}}
export function reset(){try{for(const r of ["A","B"])for(const stage of [1,2])sessionStorage.removeItem(key(r,stage))}catch{}}
