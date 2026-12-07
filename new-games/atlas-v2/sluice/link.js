import {Last as L} from "./last-engine.js";
import {Sluice as E} from "./engine.js";
import {Follow as F} from "./follow-engine.js";
export const seed="sluice-room-01";
const key=(role,stage)=>"atlas-sluice-"+role+(stage===2?"-follow":stage===3?"-last":"")+"-v1";
export function read(role,stage=1){try{const a=JSON.parse(sessionStorage.getItem(key(role,stage))||"[]");return Array.isArray(a)&&a.length<=2000?a:[]}catch{return []}}
export function write(role,stage,log){try{sessionStorage.setItem(key(role,stage),JSON.stringify(log));return true}catch{return false}}
export function entry(role){const d=E.generate(role,seed),log=read(role),s=log.reduce((s,a)=>E.reduce(d,s,a),E.initial(d)),r=E.reward(d,s);return {...r,shared:!!r.clue&&log.some(a=>a?.type==="share")}}
export function context(role){const a=entry(role),b=entry(role==="A"?"B":"A");return {items:a.item?[a.item.id]:[],clue:b.shared?b.clue.text:null}}
export function reset(){try{for(const r of ["A","B"])for(const stage of [1,2,3])sessionStorage.removeItem(key(r,stage))}catch{}}

export function follow(role){const d=F.generate(role,seed),s=read(role,2).reduce((s,a)=>F.reduce(d,s,a,context(role)),F.initial(d));return F.reward(d,s)}
function visual(role){const d=L.generate(role,seed),log=read(role,3),s=log.reduce((s,a)=>a?.type==="share"||["insert","choose","confirm"].includes(a?.type)?s:L.reduce(d,s,a),L.initial(d));return {state:s,reward:L.reward(d,s),shared:s.solved&&log.some(a=>a?.type==="share")}}
function baseContext(role){const own=follow(role),partner=visual(role==="A"?"B":"A");return {items:own.item?[own.item.id]:[],clue:partner.shared?partner.reward.clue.text:null,prerequisitesSolved:["A","B"].every(r=>entry(r).solved.length===2&&follow(r).solved.length===2&&visual(r).state.solved)}}
export function lastContext(role){const k=baseContext(role);if(role==="A")return k;const d=L.generate("A",seed),west=read("A",3).reduce((s,a)=>L.reduce(d,s,a,baseContext("A")),L.initial(d));return {...k,westConfirmed:west.confirmed}}
export function lastState(role){const d=L.generate(role,seed),k=lastContext(role);return read(role,3).reduce((s,a)=>L.reduce(d,s,a,k),L.initial(d))}
export function progress(){return ["A","B"].reduce((n,r)=>n+entry(r).solved.length+follow(r).solved.length+L.reward(L.generate(r,seed),lastState(r)).solved.length,0)}
