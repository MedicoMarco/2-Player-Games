import {LastRoom as L} from "./last-engine.js";
import {RoomFirst as A} from "./engine.js";
import {DepotRoom as B} from "./depot-engine.js";
import {FollowRoom as F} from "./follow-engine.js";
const seed="chamber-test-01",key="atlas-room-first-session-v1";
const engines={A,B,A2:F,B2:F,A3:L,B3:L};
const defs={A:A.generate(seed),B:B.generate(seed),A2:F.generate("A",seed),B2:F.generate("B",seed),A3:L.generate("A",seed),B3:L.generate("B",seed)};
export function replay(log){
 const states=Object.fromEntries(Object.keys(engines).map(id=>[id,engines[id].initial(defs[id])])),sent={};
 const reward=id=>id.length===1?engines[id].reward(states[id]):engines[id].reward(defs[id],states[id]);
 const context=id=>{const role=id[0],partner=role==="A"?"B":"A",items=[reward(role).item,reward(role+"2").item].filter(Boolean).map(i=>i.id);return {clue:sent[partner]||null,items,clues:sent[partner+"3"]?{["01-"+partner+"05"]:sent[partner+"3"]}:{},prerequisitesSolved:["A","B","A2","B2"].every(r=>reward(r).solved.length===2)&&states.A3.solved&&states.B3.solved,westConfirmed:states.A3.gate.confirmed}};
 for(const entry of log){
  if(!entry||!Object.hasOwn(engines,entry.room)||!entry.action||typeof entry.action.type!=="string")continue;
  const {room,action}=entry;
  if(action.type==="share"){if((room.length===1||room.endsWith("3"))&&reward(room).clue)sent[room]=reward(room).clue.text;continue}
  states[room]=engines[room].reduce(defs[room],states[room],action,context(room));
 }
 return {states,sent,context,reward};
}
export function createSession(storage){
 if(storage===undefined){try{storage=globalThis.sessionStorage}catch{storage=null}}
 let log=[],warning="";
 try{const raw=JSON.parse(storage.getItem(key)||"[]");if(!Array.isArray(raw)||raw.length>5000)throw Error("Invalid journal");log=raw}catch{warning="Lokaler Spielstand konnte nicht geladen werden."}
 let view=replay(log);
 function save(){try{storage.setItem(key,JSON.stringify(log))}catch{warning="Lokale Speicherung nicht verfügbar; Fortschritt gilt nur auf dieser Seite."}}
 function dispatch(room,action){
  if(log.length>=5000){warning="Lokales Testlimit erreicht. Bitte neu starten.";return view.states[room]}
  if(!Object.hasOwn(engines,room)||!action||typeof action.type!=="string")return view.states[room];
 const clean=JSON.parse(JSON.stringify(action));const next=log.concat({room,action:clean});const updated=replay(next);if(JSON.stringify(updated.states)!==JSON.stringify(view.states)||JSON.stringify(updated.sent)!==JSON.stringify(view.sent)){log=next;view=updated;save()}return view.states[room];
 }
 return {progress:()=>{const A=["A","A2","A3"].reduce((n,id)=>n+view.reward(id).solved.length,0),B=["B","B2","B3"].reduce((n,id)=>n+view.reward(id).solved.length,0);return {A,B,total:A+B,complete:A===6&&B===6}},state:id=>view.states[id],context:id=>view.context(id),reward:id=>view.reward(id),sent:id=>view.sent[id]||null,dispatch,warning:()=>warning,reset(){log=[];view=replay(log);save()}};
}
