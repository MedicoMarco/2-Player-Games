import {Last as L} from "./last-engine.js";
import {Observatory as E} from "./engine.js";
import {Follow as F} from "./follow-engine.js";
export const seed="observatory-entry-01";
const key=(r,stage)=>"atlas-observatory-"+r+(stage===2?"-follow":stage===3?"-last":"")+"-v1";
export function read(r,stage=1){try{const a=JSON.parse(sessionStorage.getItem(key(r,stage))||"[]");return Array.isArray(a)&&a.length<=2000?a:[]}catch{return []}}
export function write(r,stage,log){try{sessionStorage.setItem(key(r,stage),JSON.stringify(log));return true}catch{return false}}
export function entry(r){const d=E.generate(r,seed),log=read(r),s=log.reduce((s,a)=>E.reduce(d,s,a),E.initial(d)),reward=E.reward(d,s);return {...reward,shared:!!reward.clue&&log.some(a=>a?.type==="share")}}
export function definition(r){return F.generate(r,seed,E.generate("A",seed).rune)}
export function context(r){const a=entry(r),other=entry(r==="A"?"B":"A");return {items:a.item?[a.item.id]:[],clue:other.shared?other.clue.text:null}}
export function follow(r){const d=definition(r),s=read(r,2).reduce((s,a)=>F.reduce(d,s,a,context(r)),F.initial(d));return F.reward(d,s)}
export function reset(){try{for(const r of ["A","B"])for(const stage of [1,2,3])sessionStorage.removeItem(key(r,stage))}catch{}}

function visual(role){const d=L.generate(role,seed),log=read(role,3),s=log.reduce((s,a)=>["share","insert","rotate","confirm"].includes(a?.type)?s:L.reduce(d,s,a),L.initial(d));return {state:s,reward:L.reward(d,s),shared:s.solved&&log.some(a=>a?.type==="share")}}
function baseContext(role){const own=follow(role),partner=visual(role==="A"?"B":"A");return {items:own.item?[own.item.id]:[],clue:partner.shared?partner.reward.clue.text:null,prerequisitesSolved:["A","B"].every(r=>entry(r).solved.length===2&&follow(r).solved.length===2&&visual(r).state.solved)}}
export function lastContext(role){const k=baseContext(role);if(role==="A")return k;const d=L.generate("A",seed),west=read("A",3).reduce((s,a)=>L.reduce(d,s,a,baseContext("A")),L.initial(d));return {...k,westConfirmed:west.confirmed}}
export function lastState(role){const d=L.generate(role,seed),k=lastContext(role);return read(role,3).reduce((s,a)=>L.reduce(d,s,a,k),L.initial(d))}
export function progress(){return ["A","B"].reduce((n,r)=>n+entry(r).solved.length+follow(r).solved.length+L.reward(L.generate(r,seed),lastState(r)).solved.length,0)}
