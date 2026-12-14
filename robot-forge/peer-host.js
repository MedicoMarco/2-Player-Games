import { createSession, DT, loadPhysics } from './arena.js';
import { cleanName } from './storage.js';
import { normalizeParts, validate } from './workshop.js';
import { VENUES } from './venues.js';
import { ACTIONS, CLASSES, NEUTRAL, ROOM_MODES, ROOM_CODE, normalizeInput, packState } from './online-state.js';
import { bossDesign } from './coop.js';
import { drawCup, recordDuel } from './peer-cup.js';

export const PEER_MODES = Object.keys(ROOM_MODES);
export const randomKey = () => Array.from(globalThis.crypto.getRandomValues(new Uint8Array(24)), n => n.toString(16).padStart(2,'0')).join('');
export const newRoomCode = () => Array.from(globalThis.crypto.getRandomValues(new Uint8Array(6)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n & 31]).join('');
function design(raw, budget) {
  const name=cleanName(raw?.name);
  if(!name||!Array.isArray(raw?.parts)||raw.parts.length>50)return null;
  const parts=normalizeParts(raw.parts);
  return parts.length===raw.parts.length&&!validate(parts,budget).issues.length?{name,parts}:null;
}

// The same virtual arena and snapshot format as v205's dedicated server.
// Only the room's host advances physics. Clients send input, never state.
export async function createPeerHost({code, hostUid, initial, friendBudget, clock=()=>performance.now(), reconnectMs=45000, autoTick=true}){
  if(!ROOM_CODE.test(code)||!Object.hasOwn(ROOM_MODES,initial.mode)||!Object.hasOwn(VENUES,initial.venue)||!Object.hasOwn(CLASSES,initial.division))throw Error('Ungültiger Raum.');
  const budget=friendBudget && initial.mode==='duel' && !initial.rank ? friendBudget : CLASSES[initial.division].budget;
  const robot=design(initial.robot,budget);
  if(!robot)throw Error('Ungültiger Roboter für diese Klasse.');
  await loadPhysics();
  const rank=initial.rank||null;
  if(rank&&(initial.mode!=='duel'||rank.host!==hostUid||rank.division!==initial.division))throw Error('Ungültiges Rangduell.');
  const room={code,mode:initial.mode,venue:initial.venue,division:initial.division,phase:'lobby',round:0,seats:Array(ROOM_MODES[initial.mode].capacity).fill(null),session:null,cup:null};
  let closed=false,timer,mark=clock(),remainder=0;
  const peers=new Map();
  const seatFor=(uid,robot)=>({uid,robot,key:randomKey(),peer:null,offlineAt:0,input:{...NEUTRAL},inputAt:0});
  room.seats[0]=seatFor(hostUid,robot);
  const send=(peer,p)=>{if(peer&&!closed)peer.send(p)};
  const broadcast=p=>{for(const s of room.seats)if(s?.peer)send(s.peer,p)};
  const publish=()=>broadcast({kind:'room',code,venue:room.venue,division:room.division,mode:room.mode,phase:room.phase,cup:room.cup,ranked:!!rank,seats:room.seats.map(s=>s?{name:s.robot.name,connected:!!s.peer}:null)});
  const startPacket=()=>({kind:'start',round:room.round,venue:room.venue,mode:room.mode,division:room.division,ranked:!!rank,rankMatch:rank,slots:room.slots,stage:room.stage,robots:room.session.robots.map(({name,modules})=>({name,parts:modules.map(m=>m.part),maxHealth:modules.map(m=>m.maxHp)}))});
  const snapshot=()=>{room.lastState=packState(room.session,room.round);broadcast(room.lastState)};
  function attach(seat,peer){
    if(seat.peer&&seat.peer!==peer){peers.delete(seat.peer);seat.peer.close?.()}
    seat.peer=peer;seat.offlineAt=0;seat.input={...NEUTRAL};seat.inputAt=clock();peers.set(peer,seat);
    send(peer,{kind:'seat',code,seat:room.seats.indexOf(seat),key:seat.key});
    publish();
    if(room.session){send(peer,startPacket());send(peer,room.lastState)}
  }
  function finish(){
    if(room.phase!=='match')return;
    room.phase='result';
    if(room.cup){recordDuel(room.cup,room.session.result.winner);room.session.result.champion=room.cup.champion;if(room.cup.champion===null)room.nextAt=clock()+7000}
    snapshot();publish();
  }
  function start(next=false){
    room.session?.dispose();
    room.slots=room.seats.flatMap((s,i)=>s?[i]:[]);
    if(room.mode==='cup'){
      if(!next){room.cup=drawCup(room.slots);room.cup.names=room.seats.map(s=>s?.robot.name||'')}
      const {rounds,stage,index}=room.cup;
      room.slots=rounds[stage][index].slots;room.stage=rounds.length-stage;
    }
    room.nextAt=null;
    room.players=room.slots.map(i=>room.seats[i]);
    const [a,b]=room.players;
    const boss=room.mode==='coop'?bossDesign(room.division):null;
    const options=room.mode==='ffa'?{rivals:room.players.slice(1).map(s=>s.robot)}:boss?{teammate:b.robot,opponent:boss.parts,opponentName:boss.name,opponentArmor:boss.armor}:{opponent:b.robot.parts,opponentName:b.robot.name};
    room.session=createSession(a.robot.parts,false,a.robot.name,{...options,venue:room.venue});
    room.phase='match';room.round++;room.started=clock()+1800;room.sentAt=0;
    for(const s of room.players){s.input={...NEUTRAL};s.inputAt=0}
    publish();broadcast(startPacket());snapshot();
  }
  function disconnect(peer,permanent=false){
    const s=peers.get(peer);peers.delete(peer);
    if(!s||s.peer!==peer)return;
    s.peer=null;s.offlineAt=clock();s.input={...NEUTRAL};
    if(s.uid===hostUid){close('Der Gastgeber hat den Raum geschlossen.');return}
    if(permanent){s.key=null;if(room.phase!=='match'&&!room.nextAt)room.seats[room.seats.indexOf(s)]=null}
    publish();
  }
  function receive(peer,uid,packet){
    if(closed||!packet||typeof packet.kind!=='string')return;
    const s=peers.get(peer);
    const fail=message=>send(peer,{kind:'error',message});
    if(!s){
      if(packet.kind==='host'&&uid===hostUid&&!room.seats[0].peer){attach(room.seats[0],peer);return}
      if(packet.kind==='resume'&&packet.code===code){
        const reserved=room.seats.find(x=>x?.uid===uid&&x.key&&x.key===packet.key&&(!x.offlineAt||clock()-x.offlineAt<=reconnectMs));
        if(reserved){attach(reserved,peer);return}
        return fail('Der reservierte Platz ist abgelaufen.');
      }
      if(packet.kind!=='join'||packet.code!==code||room.phase!=='lobby'||room.seats.some(x=>x?.uid===uid))return fail('Der Raum ist nicht verfügbar.');
      const i=room.seats.indexOf(null),bot=design(packet.robot,budget);
      if(i<0||!bot)return fail('Raum voll oder Roboter passt nicht zur Klasse.');
      if(rank&&uid!==rank.guest)return fail('Dieser Rangraum ist reserviert.');
      room.seats[i]=seatFor(uid,bot);attach(room.seats[i],peer);if(rank)start();return;
    }
    if(packet.kind==='input'&&room.phase==='match'&&room.players.includes(s)){
      const input=normalizeInput(packet.input);
      for(const action of ACTIONS)input[action]||=s.input[action];s.input=input;s.inputAt=clock();
    }else if(packet.kind==='start'&&!rank&&s===room.seats[0]&&room.phase!=='match'&&!room.nextAt){
      const occupied=room.seats.filter(Boolean);
      if(occupied.length<2||occupied.some(x=>!x.peer))return fail('Mindestens zwei verbundene Spieler erforderlich.');
      start();
    }else if(packet.kind==='surrender'&&(room.cup||rank)&&room.phase==='match'&&packet.round===room.round&&room.players.includes(s)){
      room.session.result={winner:1-room.players.indexOf(s),reason:'Aufgabe'};finish();
    }else if(packet.kind==='leave'){disconnect(peer,true);peer.close?.()}
  }
  function tick(){
    if(closed)return;
    const now=clock();remainder+=Math.min(.09,Math.max(0,now-mark)/1000);mark=now;
    if(room.nextAt&&now>=room.nextAt)start(true);
    while(remainder>=DT){remainder-=DT;
      if(room.phase!=='match'||now<room.started)continue;
      if(rank&&room.players.some(s=>!s.peer)){if(room.players.some(s=>!s.peer&&now-s.offlineAt>reconnectMs))close('Rangduell abgebrochen · ohne Wertung.');continue}
      room.session.step(...room.players.map(s=>!s.peer?null:now-s.inputAt>650?NEUTRAL:s.input));
      for(const s of room.players)for(const action of ACTIONS)s.input[action]=false;
      if(room.session.result){finish();break}
      if(now-room.sentAt>=60){room.sentAt=now;snapshot()}
    }
    if(room.phase!=='match'&&!room.nextAt){
      let changed=false;
      for(let i=1;i<room.seats.length;i++){const s=room.seats[i];if(s&&!s.peer&&(!s.key||now-s.offlineAt>reconnectMs)){room.seats[i]=null;changed=true}}
      if(changed)publish();
    }
  }
  function close(reason='Der Raum wurde beendet.'){
    if(closed)return;
    broadcast({kind:'closed',message:reason});closed=true;clearInterval(timer);room.session?.dispose();
    for(const peer of peers.keys())peer.close?.();peers.clear();
  }
  if(autoTick)timer=setInterval(tick,8);
  return {receive,disconnect,tick,close,get closed(){return closed}};
}
