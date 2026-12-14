import { createPeerHost, newRoomCode } from './peer-host.js';
import { createReplica } from './online-state.js';
import { normalizeParts, validate } from './workshop.js';
import { LEAGUES } from './career.js';
import { VENUES } from './venues.js';

const budget = LEAGUES.at(-1).budget;

// The invitation fixes the two seats. No room key, auth token or saved progress
// crosses the data channel. Only the inviting player's simulation advances.
export async function friendDuel(connect, robot, owner, begin) {
  let host, replica, started=false, joined=false, closed=false, last=-Infinity;
  const waiting=[];
  const link=connect(packet=>{
    if(closed)return;
    try {
      if(link.seat===1) display(packet);
      else if(!host) { if(packet?.kind==='join'&&!waiting.length)waiting.push(packet); }
      else handleGuest(packet);
    } catch { fail('Das Duell konnte nicht synchronisiert werden.'); }
  });
  if(!link)throw Error('Keine Einladung gefunden.');
  function close(){
    if(closed)return;
    closed=true;
    host?.close();
  }
  function fail(message){ close();link.leave(message); }
  if(link.uid!==owner||!robot||validate(robot.parts,budget).issues.length){
    fail('Bitte einen gültigen Bot innerhalb des Meisterliga-Budgets auswählen und erneut einladen.');
    return;
  }
  const code=newRoomCode();
  const local={send:display},guest={send:p=>{
    if(p.kind==='error')return fail(p.message);
    if(p.kind==='start'||p.kind==='state')link.send(p);
  }};
  function handleGuest(packet){
    if(packet?.kind==='join'&&!joined){
      joined=true;
      host.receive(guest,'guest',{kind:'join',code,robot:packet.robot});
      if(!closed)host.receive(local,'host',{kind:'start'});
    } else if(joined&&packet?.kind==='input')host.receive(guest,'guest',{kind:'input',input:packet.input});
  }
  function sendInput(input){
    const packet={kind:'input',input};
    if(host)host.receive(local,'host',packet);
    else {
      const now=performance.now();
      if(now-last<30&&!Object.entries(input).some(([k,v])=>v===true))return;
      last=now;link.send(packet);
    }
  }
  function display(p){
    if(closed)return;
    if(p.kind==='start'&&!replica){
      if(p.mode!=='duel'||!Object.hasOwn(VENUES,p.venue)||p.robots.length!==2)throw Error();
      const robots=p.robots.map((r,i)=>{
        if(!Array.isArray(r.parts)||r.parts.length>50)throw Error();
        const parts=normalizeParts(r.parts);
        if(parts.length!==r.parts.length||validate(parts,budget).issues.length)throw Error();
        return {parts,name:link.names[i]};
      });
      replica=createReplica({mode:'duel',round:1,venue:p.venue,robots,division:'heavy'},link.seat,sendInput);
      replica.friend=true;
    }
    if(p.kind==='state'&&replica&&!replica.result){
      if(!Array.isArray(p.robots)||p.robots.length!==2||!Array.isArray(p.fragments)||p.fragments.length>100||!Array.isArray(p.effects))throw Error();
      if(!p.robots.every((r,i)=>Array.isArray(r.modules)&&r.modules.length===replica.robots[i].modules.length&&
        Array.isArray(r.body)&&r.body.length===3&&r.body.every(row=>Array.isArray(row)&&row.every(Number.isFinite))))throw Error();
      replica.receive(p);
      if(!started&&replica.robots.every(r=>r.body)){
        started=true;link.ready();begin(replica);
      }
    }
  }
  if(link.seat===1)link.send({kind:'join',robot:{name:robot.name,parts:robot.parts}});
  else {
    try {
      host=await createPeerHost({code,hostUid:'host',friendBudget:budget,initial:{robot,mode:'duel',division:'heavy',venue:link.venue||'gates'}});
      if(closed){host.close();return}
      host.receive(local,'host',{kind:'host'});
      waiting.forEach(handleGuest);
    } catch {fail('Das Freundesduell konnte nicht gestartet werden.');return}
  }
  return {close,leave:()=>fail('')};
}
