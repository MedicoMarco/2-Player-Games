import { loadFirebase } from './cloud.js';
import { storageOwner } from './storage.js';
import { newRoomCode, randomKey } from './peer-host.js';
import { START_RATING, divisionFor } from './ranking.js';
import { validate } from './workshop.js';
import { CLASSES } from './online-state.js';

const QUEUE='robotForgeRankQueueV1', MATCHES='robotForgeRankMatchesV1';
export const RANK_WINDOW=100;
const TTL=90000;
async function account(){
 const api=await loadFirebase(),uid=api.auth().currentUser?.uid;
 if(!uid||uid!==storageOwner())throw Error('Melde dich zuerst bei Play2Gether an.');
 return {db:api.database(),uid,ts:api.database.ServerValue.TIMESTAMP};
}
export function rankBoard(rows,uid,division){
 const profiles=new Map();
 const get=(id,name)=>{if(!profiles.has(id))profiles.set(id,{id,name,rating:START_RATING,wins:0,draws:0,losses:0});return profiles.get(id)};
 for(const [id,m] of Object.entries(rows||{}).sort((a,b)=>a[1].created-b[1].created||a[0].localeCompare(b[0]))){
  if(!m.host||!m.guest||m.host===m.guest||![-1,0,1].includes(m.votes?.[m.host])||m.votes[m.host]!==m.votes?.[m.guest])continue;
  const a=get(m.host,m.hostName),b=get(m.guest,m.guestName),winner=m.votes[m.host];
  a.name=m.hostName;b.name=m.guestName;
  const delta=Math.round(48*((winner===-1?.5:winner===0?1:0)-1/(1+10**((b.rating-a.rating)/400))));
  a.rating=Math.max(0,a.rating+delta);b.rating=Math.max(0,b.rating-delta);
  for(const [i,p] of [a,b].entries()){p.wins+=Number(winner===i);p.draws+=Number(winner===-1);p.losses+=Number(winner===1-i)}
 }
 const own=profiles.get(uid)||{rating:START_RATING,wins:0,draws:0,losses:0};
 const sorted=[...profiles.values()].sort((a,b)=>b.rating-a.rating||b.wins-a.wins||a.id.localeCompare(b.id));
 return {division,rating:own.rating,wins:own.wins,draws:own.draws,losses:own.losses,position:profiles.has(uid)?1+sorted.filter(p=>p.rating>own.rating).length:null,top:sorted.slice(0,10).map(p=>({name:p.name,rating:p.rating,self:p.id===uid})),community:true};
}
export async function readPeerBoard(division){
 if(!Object.hasOwn(CLASSES,division))throw Error('Ungültige Klasse.');
 const {db,uid}=await account();
 const snap=await db.ref(MATCHES+'/'+division).orderByChild('created').limitToLast(RANK_WINDOW).once('value');
 return rankBoard(snap.val(),uid,division);
}
export function searchPeerRank({division,robot,matched,update}){
 let stopped=false,ref,listener,ticket,uid,timeout,timer,settled=false;
 const cleanup=async()=>{if(ref&&ticket&&uid)await ref.transaction(old=>old?.id===ticket.id&&(old.host===uid||old.guest===uid)?null:undefined,undefined,false).catch(()=>{})};
 const stop=()=>{stopped=true;clearTimeout(timeout);clearTimeout(timer);if(listener)ref?.off('value',listener);void cleanup()};
 async function run(){
  if(!Object.hasOwn(CLASSES,division)||divisionFor(validate(robot.parts).total)!==division)throw Error('Roboter passt nicht zur Klasse.');
  const a=await account();uid=a.uid;if(stopped)return;
  ref=a.db.ref(QUEUE+'/'+division);
  const own={id:randomKey(),host:uid,hostName:robot.name,code:newRoomCode(),created:Date.now()};
  const tx=await ref.transaction(old=>{
   if(!old||old.created<Date.now()-TTL)return own;
   if(old.host===uid||old.guest||old.host===uid)return undefined;
   return {...old,guest:uid,guestName:robot.name};
  },undefined,false);
  if(stopped){if(tx.committed){ticket=tx.snapshot.val();await cleanup()}return}
  if(!tx.committed){timer=setTimeout(()=>{if(!stopped)run().catch(fail)},1800);return}
  ticket=tx.snapshot.val();
  timeout=setTimeout(()=>{if(!settled)fail(Error('Gegnersuche abgelaufen.'))},TTL);
  const connect=async row=>{
   if(stopped||settled||row?.id!==ticket.id||!row.guest)return;
   settled=true;clearTimeout(timeout);if(listener)ref.off('value',listener);
   const meta={host:row.host,guest:row.guest,hostName:row.hostName,guestName:row.guestName,code:row.code,created:a.ts};
   const record=a.db.ref(MATCHES+'/'+division+'/'+row.id);
   try{
    if(row.host===uid)await record.set(meta);
    if(stopped)return;
    const rank={id:row.id,division,host:row.host,guest:row.guest};
    matched(row.host===uid?{kind:'host',mode:'duel',venue:'rail',division,robot,code:row.code,rank}:{kind:'join',code:row.code,robot,rank},()=>{void cleanup()});
   }catch(e){fail(e)}
  };
  if(ticket.guest)await connect(ticket);
  else{
   listener=s=>{const row=s.val();if(!row||row.id!==ticket.id){if(!settled)fail(Error('Gegnersuche beendet.'));return}void connect(row)};
   ref.on('value',listener,e=>fail(e));
  }
 }
 function fail(e){if(stopped)return;stop();update(e.message||'Gegnersuche fehlgeschlagen.')}
 run().catch(fail);
 return stop;
}
export async function confirmPeerRank(rank,winner){
 if(!rank||!Object.hasOwn(CLASSES,rank.division)||! /^[a-f0-9]{48}$/.test(rank.id)||![-1,0,1].includes(winner))throw Error('Ungültiges Ergebnis.');
 const {db,uid}=await account();
 const ref=db.ref(MATCHES+'/'+rank.division+'/'+rank.id);
 const before=(await ref.once('value')).val();
 if(!before||![before.host,before.guest].includes(uid)||before.host!==rank.host||before.guest!==rank.guest)throw Error('Rangduell nicht gefunden.');
 const canonical=winner===-1?-1:uid===before.host?winner:1-winner;
 if(before.votes?.[uid]!==undefined&&before.votes[uid]!==canonical)throw Error('Deine Bestätigung ist bereits gespeichert.');
 if(before.votes?.[uid]===undefined)await ref.child('votes/'+uid).set(canonical);
 const after=(await ref.once('value')).val(),other=uid===before.host?before.guest:before.host;
 return after?.votes?.[other]===undefined?'Bestätigt · warte auf die Bestätigung des Gegners.':after.votes[other]===canonical?'Beidseitig bestätigt · Rangliste aktualisiert.':'Abweichende Bestätigungen · keine Wertung.';
}
