import {Observatory as E} from "./engine.js";
import {Follow as F} from "./follow-engine.js";
export const seed="observatory-entry-01";
const key=(r,stage)=>"atlas-observatory-"+r+(stage===2?"-follow":"")+"-v1";
export function read(r,stage=1){try{const a=JSON.parse(sessionStorage.getItem(key(r,stage))||"[]");return Array.isArray(a)&&a.length<=2000?a:[]}catch{return []}}
export function write(r,stage,log){try{sessionStorage.setItem(key(r,stage),JSON.stringify(log));return true}catch{return false}}
export function entry(r){const d=E.generate(r,seed),log=read(r),s=log.reduce((s,a)=>E.reduce(d,s,a),E.initial(d)),reward=E.reward(d,s);return {...reward,shared:!!reward.clue&&log.some(a=>a?.type==="share")}}
export function definition(r){return F.generate(r,seed,E.generate("A",seed).rune)}
export function context(r){const a=entry(r),other=entry(r==="A"?"B":"A");return {items:a.item?[a.item.id]:[],clue:other.shared?other.clue.text:null}}
export function follow(r){const d=definition(r),s=read(r,2).reduce((s,a)=>F.reduce(d,s,a,context(r)),F.initial(d));return F.reward(d,s)}
export function reset(){try{for(const r of ["A","B"])for(const stage of [1,2])sessionStorage.removeItem(key(r,stage))}catch{}}
