/* @deferred:ludorules */
const LUN={code:'',role:'',seat:-1,ref:null,g:null,room:null,left:0,lastAct:{},actN:0,lastSeq:0,inv:{},endedAt:0};
const LU_CODES='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const luCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>LU_CODES[b&31]).join('');
// A reload can resume an existing guest seat; this is not a new reservation.
const LU_RESUME_KEY='2pg-room-resume-v1';
const luResumeGame=id=>['ludo','maumau','nereid','driftrace'].includes(id);
const luResumeNumber=v=>Number.isSafeInteger(v)&&v>=0&&v<Number.MAX_SAFE_INTEGER-1?v:0;
function luResumeStored(){
 try{return JSON.parse(sessionStorage.getItem(LU_RESUME_KEY)||'null')}catch(_){return null}
}
function luResumeCandidate(){
 const v=luResumeStored(),now=olNow();
 if(!v||!OL.me||v.uid!==OL.me||!luResumeGame(v.game)||! /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(v.code)||!Number.isInteger(v.seat)||v.seat<1||v.seat>=(v.game==='ludo'?4:10)||!Number.isFinite(v.at)||v.at>now+60000||now-v.at>=GUEST_GRACE)return null;
 return {uid:v.uid,code:v.code,game:v.game,seat:v.seat,at:v.at,actN:luResumeNumber(v.actN)};
}
function luForgetResume(uid,code){
 const v=luResumeStored();
 if(v&&v.uid===uid&&(!code||v.code===code))try{sessionStorage.removeItem(LU_RESUME_KEY)}catch(_){}
}
function luRememberGuest(room=LUN.room,force=false){
 if(!OL.me||LUN.role!=='guest'||!LUN.ref||!luResumeGame(room?.game)||!['lobby','play'].includes(room.status)||! /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(LUN.code))return;
 const s=room.seats?.[LUN.seat];if(s?.k!=='p'||s.uid!==OL.me||LUN.seat<1)return;
 const existing=luResumeStored();
 // Avoid synchronous storage writes on every real-time snapshot; pagehide forces the latest ticket.
 if(!force&&['nereid','driftrace'].includes(room.game)&&existing?.uid===OL.me&&existing.code===LUN.code&&existing.seat===LUN.seat&&olNow()-existing.at>=0&&olNow()-existing.at<1000)return;
 const actN=Math.max(luResumeNumber(LUN.actN),existing?.uid===OL.me&&existing.code===LUN.code?luResumeNumber(existing.actN):0);
 try{sessionStorage.setItem(LU_RESUME_KEY,JSON.stringify({uid:OL.me,code:LUN.code,game:room.game,seat:LUN.seat,at:olNow(),actN}))}catch(_){}
}
function luResumeBounded(p){
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('Zeitüberschreitung beim Wiederbeitritt.')),8000);
  Promise.resolve(p).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
 });
}
async function luResumeGuest(ticket,game,active){
 const saved=luResumeCandidate(),uid=OL.me,db=OL.db;
 const same=()=>active()&&OL.me===uid&&OL.db===db&&OL.auth?.currentUser?.uid===uid&&!LUN.ref;
 if(!saved||!ticket||saved.uid!==ticket.uid||saved.code!==ticket.code||saved.game!==game||saved.seat!==ticket.seat||!same())throw Error('Kein gültiger Wiederbeitritt verfügbar.');
 const ref=db.ref('rooms/'+saved.code),room=(await luResumeBounded(ref.once('value'))).val();
 if(!same())throw Error('Konto oder Spiel wurde gewechselt.');
 const seat=room?.seats?.[saved.seat],now=olNow();
 if(!room||room.game!==game||room.host===uid||!['lobby','play'].includes(room.status)||seat?.k!=='p'||seat.uid!==uid||!Number.isFinite(room.ts)||now-Number(room.pings?.[room.host]||room.ts)>=ROOM_IDLE||now-Number(room.pings?.[uid]||room.ts)>=GUEST_GRACE){
  luForgetResume(uid,saved.code);throw Error('Die Partie oder dein ursprünglicher Platz ist nicht mehr verfügbar.');
 }
 if(Object.values(room.seats||{}).some(s=>s?.k==='p'&&s.uid!==uid&&OL.BL?.[s.uid]))throw Error('Der Raum enthält einen blockierten Spieler.');
 if(room.status==='play'){
  let snap;try{const payload=JSON.parse(room.snap);snap=game==='driftrace'?payload.packet:payload.snap;
   if(game==='driftrace'&&(!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(payload.run||'')||!Array.isArray(payload.ids)||payload.ids.length<2||payload.ids.length>10||new Set(payload.ids).size!==payload.ids.length||!payload.ids.includes(uid)||payload.ids[0]!==room.host))snap=null;
   if(game==='nereid'&&!Array.isArray(snap?.players))snap=null;
  }catch(_){}
  if(!snap||!Number.isSafeInteger(snap.seq)||snap.seq<(game==='driftrace'?0:1))throw Error('Der aktuelle Spielzustand ist noch nicht verfügbar.');
 }
 let previous=0;try{const input=JSON.parse(room.act?.[uid]||'null');previous=luResumeNumber(game==='driftrace'?input?.seq:input?.n)}catch(_){}
 // Existing member heartbeat: no seat writes, new admission, or game-state writes.
 await luResumeBounded(db.ref().update({['rooms/'+saved.code+'/pings/'+uid]:olTS(),['expiry/rooms/'+saved.code]:olTS()}));
 if(!same())throw Error('Konto oder Spiel wurde gewechselt.');
 return {ref,seat:saved.seat,actN:Math.max(previous,saved.actN)};
}
async function luReserve(code,game,max){
  const uid=OL.me,db=OL.db;
  const same=()=>OL.me===uid&&OL.db===db&&OL.auth?.currentUser?.uid===uid&&!OL.deleting;
  if(!same()||!olLobbyAccount()){toast('Dein Kontoprofil ist noch nicht bereit. Bitte erneut versuchen.');return null}
  if(OL.firebaseConnected===false){toast('Keine Verbindung zur Online-Datenbank.');return null}
  const ref=db.ref('rooms/'+code);
  // Refresh the authenticated profile name: rules verify it against the server.
  const name=(await olReadWithTimeout(db.ref('users/'+uid+'/name').once('value'),8000)).val();
  if(!same())return null;
  if(typeof name!=='string'||!name){toast('Dein Benutzername konnte nicht bestätigt werden.');return null}
  let target;
  try{target=(await olReadWithTimeout(ref.child('game').once('value'),8000)).val()}
  catch(e){if(/PERMISSION/i.test(String(e&&(e.code||e.message)))){toast('Raum nicht zugänglich. Bitte eine neue Einladung oder einen gültigen Raumcode verwenden.');return null}throw e}
  if(!same())return null;
  if(!target){toast('Raum nicht gefunden oder nicht mehr geöffnet.');return null}
  if(target!==game){toast('Dieser Raum gehört zu einem anderen Spiel.');return null}
  for(let i=1;i<max;i++){
    if(!same()||OL.firebaseConnected===false){toast('Verbindung oder Konto wurde gewechselt.');return null}
    try{
      const stamp=olTS();
      await db.ref().update({
        ['rooms/'+code+'/seats/'+i]:{k:'p',uid,name},
        ['rooms/'+code+'/pings/'+uid]:stamp,
        ['expiry/rooms/'+code]:stamp
      });
      if(!same())return null;
      return {ref,seat:i};
    }catch(e){if(!/PERMISSION/i.test(String(e&&(e.code||e.message))))throw e}
  }
  toast('Kein freier Platz oder Zugriff verweigert. Der Host muss einen offenen Platz und gegebenenfalls eine neue Einladung bereitstellen.');return null
}
function luCopyCode(){
  const field=$('#luroomcode');
  if(!field)return;
  field.focus();field.select();
  if(navigator.clipboard)navigator.clipboard.writeText(field.value).then(()=>toast('Raumcode kopiert.')).catch(()=>{});
}
async function luLogin(){
  try{if(!OL.db)await olInit()}catch(e){}
  if(!OL.db){toast('Der Online-Modus ist nicht verfügbar.');return 0}
  // OL.me is set before asynchronous account initialization finishes.
  for(let i=0;i<50&&!olLobbyAccount();i++){
    if(OL.profileState==='error'||OL.deleting)break;
    await new Promise(r=>setTimeout(r,160))
  }
  if(!OL.me||!OL.auth?.currentUser){olOpen();toast('Bitte zuerst anmelden.');return 0}
  if(!olLobbyAccount()){olOpen();toast('Kontoprofil oder Blockierliste noch nicht bereit.');return 0}
  if(OL.firebaseConnected===false){toast('Keine Verbindung zur Online-Datenbank.');return 0}
  return 1
}
const luErr=e=>{const m=String(e&&(e.code||e.message)||e);return /PERMISSION/i.test(m)?'Kein Zugriff auf diese Online-Aktion. Der Raum ist möglicherweise geschlossen.':'Online-Fehler: '+m};
const ROOM_IDLE=15*60*1000;
const GUEST_GRACE=10*60*1000;
function luCreate(code,data){
  const time=olTS();
  return OL.db.ref().update({
    ['rooms/'+code]:{...data,pings:{[OL.me]:time}},
    ['expiry/rooms/'+code]:time
  });
}
function luObserveRoom(room){
  const previous=LUN.room;
  LUN.room=room;
  if(room?.status==='play'){
    const peers=r=>Object.values(r?.seats||{}).filter(p=>p?.k==='p'&&p.uid).map(p=>p.uid).sort();
    const ids=peers(room);
    if(ids.includes(OL.me)&&(previous?.status!=='play'||JSON.stringify(peers(previous))!==JSON.stringify(ids)))olRememberPeers(ids);
  }
  luRememberGuest(room);
  if(typeof olLobbyShareButton==='function')olLobbyShareButton();
  let snap=null;
  try{snap=JSON.parse(room?.snap||'null')?.snap}catch(_){}
  const ended=snap?.ph==='end';
  window.gameChat?.room(room,snap);
  if(ended){if(!LUN.endedAt)LUN.endedAt=olNow()}else LUN.endedAt=0;
}
function luPulse(){
  if(!LUN.ref||!LUN.code||LUN.left||!OL.me)return;
  const {code,room,role,endedAt}=LUN,me=OL.me,now=olNow();
  if(endedAt&&now-endedAt>=GUEST_GRACE){
    toast('Die beendete Runde wurde geschlossen.');toMenu();return;
  }
  if(role==='guest'&&room&&now-Number(room.pings?.[room.host]||room.ts)>=ROOM_IDLE){
    toast('Der Host war zu lange offline. Der Raum wurde verlassen.');
    toMenu();return;
  }
  const health=LUN.health?.ref===LUN.ref?LUN.health:(LUN.health={ref:LUN.ref,attempt:0,ack:null,ms:null,error:false,pending:0});
  if(OL.firebaseConnected===true&&!health.pending){
    const stamp=Date.now(),db=OL.db;health.attempt=stamp;health.pending=stamp;
    const valid=()=>LUN.health===health&&LUN.ref===health.ref&&OL.me===me&&OL.db===db;
    db.ref().update({['rooms/'+code+'/pings/'+me]:olTS(),['expiry/rooms/'+code]:olTS()}).then(()=>{
      if(valid()){health.ack=Date.now();health.ms=Math.max(0,health.ack-stamp);health.error=false}
    },()=>{if(valid())health.error=true}).finally(()=>{
      if(valid()){health.pending=0;if(typeof olRoomConnectionPaint==='function')olRoomConnectionPaint()}
    });
  }
  if(typeof olRoomConnectionPaint==='function')olRoomConnectionPaint();
  if(role==='host'&&room)for(const [i,seat] of Object.entries(room.seats||{})){
    if(i==='0'||seat?.k!=='p'||now-Number(room.pings?.[seat.uid]||room.ts)<GUEST_GRACE)continue;
    LUN.ref.child('seats/'+i).set({k:'gone',uid:seat.uid,name:seat.name}).catch(()=>{});
  }
}
function luCleanup(){
  window.gameChat?.stop();
  const {ref:r,code,role,seat}=LUN,me=OL.me,db=OL.db;
  if(r&&code)luForgetResume(me,code);
  if(LUN.hr){LUN.hr.off();LUN.hr=null}
  LUN.ref=null;LUN.health=null;LUN.role='';LUN.seat=-1;LUN.room=null;LUN.lastAct={};LUN.lastSeq=0;LUN.code='';LUN.endedAt=0;
  if(typeof olLobbyShareButton==='function')olLobbyShareButton();
  if(!db||!me)return;
  const changes={};
  for(const u in LUN.inv)changes['invites/'+u+'/'+me]=null;
  LUN.inv={};
  if(r){
    r.off();
    if(role==='host'){
      changes['rooms/'+code]=null;changes['hands/'+code]=null;changes['expiry/rooms/'+code]=null;
    }else if(role==='guest'&&seat>=0){
      r.child('seats/'+seat).set({k:'gone',uid:me,name:OL.name}).catch(()=>{});
    }
  }
  if(Object.keys(changes).length)db.ref().update(changes).catch(()=>{});
}

const luSeatsOf=room=>[0,1,2,3].map(i=>(room&&room.seats&&room.seats[i])||{k:'off'});
const luHtml=s=>olEsc(s);

/* @deferred:ludo */
GAMES.push({id:'fabrik',n:'Factory Empire',ic:'🏭',th:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20480%22%3E%3Cdefs%3E%0A%3ClinearGradient%20id%3D%22bg%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23101e2d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23304354%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22steel%22%20x2%3D%22.8%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23c8d8df%22%2F%3E%3Cstop%20offset%3D%22.48%22%20stop-color%3D%22%238298a5%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23364956%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22amber%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffe5a0%22%2F%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23ffb43d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23bc5819%22%2F%3E%3C%2FlinearGradient%3E%0A%3CradialGradient%20id%3D%22glow%22%3E%3Cstop%20stop-color%3D%22%23ffb54a%22%20stop-opacity%3D%22.34%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ffb54a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3ClinearGradient%20id%3D%22shade%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2307131e%22%20stop-opacity%3D%22.97%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2307131e%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%0A%3Cpattern%20id%3D%22grid%22%20width%3D%2252%22%20height%3D%2252%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M52%200H0V52%22%20fill%3D%22none%22%20stroke%3D%22%2391b1c0%22%20stroke-opacity%3D%22.15%22%2F%3E%3C%2Fpattern%3E%0A%3Cpattern%20id%3D%22hazard%22%20width%3D%2220%22%20height%3D%2220%22%20patternUnits%3D%22userSpaceOnUse%22%20patternTransform%3D%22rotate(45)%22%3E%3Crect%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23f1b34b%22%2F%3E%3Crect%20x%3D%2210%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%2317232c%22%2F%3E%3C%2Fpattern%3E%0A%3Cg%20id%3D%22crate%22%20stroke%3D%22%2317222b%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M0%200L25%20-12%2052%200%2027%2013Z%22%20fill%3D%22%23e0b577%22%2F%3E%3Cpath%20d%3D%22M0%200V26L27%2039V13Z%22%20fill%3D%22%23a77942%22%2F%3E%3Cpath%20d%3D%22M27%2013L52%200V26L27%2039Z%22%20fill%3D%22%23755235%22%2F%3E%3Cpath%20d%3D%22M11%20-5L38%207M11%206V31M38%207V33%22%20stroke%3D%22%23f3cf92%22%20stroke-width%3D%224%22%20opacity%3D%22.65%22%2F%3E%3C%2Fg%3E%0A%3Cg%20id%3D%22machine%22%20stroke%3D%22%23192b37%22%20stroke-width%3D%222.5%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M0%2010L65%20-20%20128%2010%2064%2042Z%22%20fill%3D%22%23b0c3cb%22%2F%3E%3Cpath%20d%3D%22M0%2010V78L64%20111V42Z%22%20fill%3D%22url(%23steel)%22%2F%3E%3Cpath%20d%3D%22M64%2042L128%2010V78L64%20111Z%22%20fill%3D%22%23425966%22%2F%3E%3Cpath%20d%3D%22M8%2021L56%2045V84L8%2060Z%22%20fill%3D%22%23162d3b%22%2F%3E%3Cpath%20d%3D%22M16%2034L47%2049V69L16%2054Z%22%20fill%3D%22%23284755%22%2F%3E%3Cpath%20d%3D%22M18%2043L45%2056%22%20stroke%3D%22%2361e7db%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M73%2049L120%2025V43L73%2067Z%22%20fill%3D%22%23253b47%22%2F%3E%3Cpath%20d%3D%22M73%2077L120%2053V69L73%2093Z%22%20fill%3D%22url(%23hazard)%22%2F%3E%3Cpath%20d%3D%22M13%205L65%20-19%20114%205%2065%2029Z%22%20fill%3D%22%23536c7c%22%2F%3E%3Cpath%20d%3D%22M35%205L65%20-9%2094%205%2065%2019Z%22%20fill%3D%22%23142a37%22%2F%3E%3Cpath%20d%3D%22M52%205L65%20-1%2079%205%2065%2012Z%22%20fill%3D%22%2371e4d4%22%20stroke%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2218%22%20cy%3D%2276%22%20r%3D%224%22%20fill%3D%22%23ffb43d%22%2F%3E%3C%2Fg%3E%0A%3Cg%20id%3D%22belt%22%3E%3Cpath%20d%3D%22M0%200L290%200%20321%2020%2031%2020Z%22%20fill%3D%22%23101b24%22%20stroke%3D%22%236a8493%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M31%2020H321V30H31Z%22%20fill%3D%22%23526573%22%2F%3E%3Cpath%20d%3D%22M0%200L31%2020V30L0%2010Z%22%20fill%3D%22%2332444f%22%2F%3E%3Cpath%20d%3D%22M5%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M20%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M35%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M50%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M65%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M80%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M95%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M110%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M125%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M140%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M155%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M170%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M185%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M200%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M215%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M230%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M245%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M260%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M275%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%200H290M31%2020H321%22%20stroke%3D%22%23b2c2c9%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M115%2010h40l-8%20-5m8%205-8%205%22%20stroke%3D%22%23ffbb4a%22%20stroke-width%3D%222.5%22%20fill%3D%22none%22%2F%3E%3C%2Fg%3E%0A%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22480%22%20fill%3D%22url(%23bg)%22%2F%3E%0A%3Cpath%20d%3D%22M0%200H800V250L0%20335Z%22%20fill%3D%22%23263948%22%2F%3E%3Cg%20stroke%3D%22%2342596a%22%20stroke-width%3D%223%22%3E%3Cpath%20d%3D%22M0%20180L400%2060%20800%20180M0%20235L400%20113%20800%20235M80%200V285M250%200V255M550%200V255M720%200V285%22%2F%3E%3C%2Fg%3E%0A%3Cg%20fill%3D%22%231b3546%22%20stroke%3D%22%23718b99%22%20stroke-width%3D%223%22%3E%3Cpath%20d%3D%22M20%20115L155%2078V170L20%20207Z%22%2F%3E%3Cpath%20d%3D%22M174%2072L305%2036V128L174%20164Z%22%2F%3E%3Cpath%20d%3D%22M495%2036L626%2072V164L495%20128Z%22%2F%3E%3Cpath%20d%3D%22M645%2078L780%20115V207L645%20170Z%22%2F%3E%3C%2Fg%3E%0A%3Cg%20stroke%3D%22%239fd3df%22%20opacity%3D%22.45%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M85%2098V189M239%2055V145M560%2055V145M710%2098V189%22%2F%3E%3C%2Fg%3E%0A%3Cpath%20d%3D%22M0%20285L400%20170%20800%20285V480H0Z%22%20fill%3D%22%23344753%22%2F%3E%3Cpath%20d%3D%22M0%20285L400%20170%20800%20285V480H0Z%22%20fill%3D%22url(%23grid)%22%2F%3E%0A%3Cg%20stroke%3D%22%23c7a663%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20opacity%3D%22.7%22%3E%3Cpath%20d%3D%22M0%20384L400%20231%20800%20384M0%20429L400%20276%20800%20429%22%2F%3E%3C%2Fg%3E%0A%3Cellipse%20cx%3D%22470%22%20cy%3D%22329%22%20rx%3D%22315%22%20ry%3D%22125%22%20fill%3D%22url(%23glow)%22%2F%3E%0A%3C!--%20Bunker%20access%20behind%20the%20production%20hall%20--%3E%0A%3Cg%20transform%3D%22translate(565%20163)%22%3E%3Cpath%20d%3D%22M0%2025L74%200%20143%2026V113L0%2095Z%22%20fill%3D%22%23172630%22%20stroke%3D%22%237a8e98%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M17%2033L75%2014%20125%2033V91L17%2079Z%22%20fill%3D%22%23364e59%22%20stroke%3D%22%23526b78%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M48%2029L75%2020%20101%2030V87L48%2082Z%22%20fill%3D%22%23101e28%22%2F%3E%3Cpath%20d%3D%22M48%2053L101%2056%22%20stroke%3D%22%23ffb43d%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M18%2091L125%20104%22%20stroke%3D%22url(%23hazard)%22%20stroke-width%3D%228%22%2F%3E%3Ctext%20x%3D%2272%22%20y%3D%228%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23d3e1e7%22%20text-anchor%3D%22middle%22%3EBUNKER%3C%2Ftext%3E%3C%2Fg%3E%0A%3C!--%20Production%20cells%2C%20connected%20conveyor%20lines%20--%3E%0A%3Cg%20transform%3D%22translate(83%20205)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(400%20252)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(49%20341)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(363%20386)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(113%20162)%20scale(.78)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(290%20197)%20scale(.95)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(465%20220)%20scale(.9)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(165%20293)%20scale(1.07)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(414%20322)%20scale(1.12)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(49%20292)%20scale(.7)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(226%20230)%20scale(.55)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(360%20252)%20scale(.65)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(592%20271)%20scale(.7)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(91%20328)%20scale(.8)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(316%20335)%20scale(.8)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(573%20371)%20scale(.9)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(646%20364)%20scale(1.1)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%0A%3C!--%20Mechanical%20overhead%20gantry%20and%20industrial%20arm%20--%3E%0A%3Cpath%20d%3D%22M17%20259V148L156%20105%20290%20148V222%22%20fill%3D%22none%22%20stroke%3D%22%2319242d%22%20stroke-width%3D%2219%22%2F%3E%3Cpath%20d%3D%22M17%20259V148L156%20105%20290%20148V222%22%20fill%3D%22none%22%20stroke%3D%22%23d39b44%22%20stroke-width%3D%2211%22%2F%3E%3Cpath%20d%3D%22M156%20105V172%22%20stroke%3D%22%23c8d3d9%22%20stroke-width%3D%225%22%2F%3E%3Cpath%20d%3D%22M141%20170H171V185L161%20194M141%20185L151%20194%22%20stroke%3D%22%23d0dce0%22%20stroke-width%3D%224%22%20fill%3D%22none%22%2F%3E%0A%3Cg%20transform%3D%22translate(674%20290)%22%20stroke%3D%22%2322343f%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%2291%22%20rx%3D%2238%22%20ry%3D%2213%22%20fill%3D%22%2314232c%22%2F%3E%3Cpath%20d%3D%22M-23%2061H23V88H-23Z%22%20fill%3D%22url(%23steel)%22%2F%3E%3Cpath%20d%3D%22M-12%2064L-5%2015%2012%208%2020%2026%209%2068Z%22%20fill%3D%22url(%23amber)%22%2F%3E%3Ccircle%20cx%3D%224%22%20cy%3D%2217%22%20r%3D%2213%22%20fill%3D%22%23b6c5cb%22%2F%3E%3Cpath%20d%3D%22M4%2017L-52%20-9%20-60%206%20-3%2034Z%22%20fill%3D%22url(%23amber)%22%2F%3E%3Ccircle%20cx%3D%22-56%22%20cy%3D%22-1%22%20r%3D%2210%22%20fill%3D%22%23b6c5cb%22%2F%3E%3Cpath%20d%3D%22M-56%204V36M-67%2037L-65%2049M-45%2037L-47%2049%22%20fill%3D%22none%22%20stroke%3D%22%23d5e2e7%22%20stroke-width%3D%225%22%2F%3E%3C%2Fg%3E%0A%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%22202%22%20fill%3D%22url(%23shade)%22%2F%3E%3Cpath%20d%3D%22M0%200H800V12H0Z%22%20fill%3D%22url(%23hazard)%22%2F%3E%3Cg%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%3E%3Ctext%20x%3D%22400%22%20y%3D%2282%22%20font-size%3D%2260%22%20font-weight%3D%22900%22%20letter-spacing%3D%225%22%20fill%3D%22%2309131a%22%20stroke%3D%22%2309131a%22%20stroke-width%3D%227%22%20paint-order%3D%22stroke%22%3EFACTORY%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%2282%22%20font-size%3D%2260%22%20font-weight%3D%22900%22%20letter-spacing%3D%225%22%20fill%3D%22%23edf4f5%22%3EFACTORY%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22136%22%20font-size%3D%2257%22%20font-weight%3D%22900%22%20letter-spacing%3D%2211%22%20fill%3D%22url(%23amber)%22%20stroke%3D%22%23111b24%22%20stroke-width%3D%222%22%20paint-order%3D%22stroke%22%3EEMPIRE%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22163%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20letter-spacing%3D%223%22%20fill%3D%22%23c5d7df%22%3EBUILD%20%E2%80%A2%20AUTOMATE%20%E2%80%A2%20EXPAND%3C%2Ftext%3E%3C%2Fg%3E%3Cpath%20d%3D%22M82%20145H206M594%20145H718%22%20stroke%3D%22%23edae4a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%20476H800%22%20stroke%3D%22%23e8ab46%22%20stroke-width%3D%228%22%2F%3E%3C%2Fsvg%3E',d:'Baue aus einer Garage einen Industriekonzern – und einen Bunker für die Menschheit: Hallen, Produktionsketten, Splitter, Engpässe und eine Story.',cat:'Idle',solo:true,h:'Ziehen = Kamera · Mausrad / Pinch = Zoom · unten Maschinen wählen und tippen · Bewegen & Löschen unten links · 🏭 Hallen und 📖 Bunker oben',sub:'Solo · Idle-Tycoon · Cloud-Speicher',mk:(...args)=>fabrik(...args)});
RULES.fabrik='Ziel: Baue einen Bunker für die gesamte Menschheit – in sieben Phasen mit schweren Quests, einer sehr großzügigen Frist und ohne Strafen. Neue Produktlinien schaltest du durch den Kauf von Hallen frei. Baue eine Produktionslinie: Das Holzlager liefert Rohholz, Förderbänder bringen es zu Säge, Formmaschine, Montage, Lackierstation und Verpackung. Der Versand verkauft automatisch zu festen Stückpreisen. Unter „Verkauf“ findest du Preise, Stückzahlen, Erlöse und Aufträge. Die Engpassanzeige oben zeigt, wo du upgraden solltest. Dein Spielstand läuft bis zu 8 Stunden offline weiter.';
GAMES.push({id:'ludo',n:'Mensch ärgere dich nicht',ic:'\ud83c\udfb2',d:'Würfeln, ziehen, rauswerfen: 2–4 Spieler, auch online.',cat:'Geschick',h:'Würfeln und mit allen vier Figuren ins Ziel kommen',sub:'2–4 Spieler · Computer · Online',mk:()=>luMk()});
RULES.ludo='Jeder hat vier Figuren (in den Spieleinstellungen auch nur zwei für kürzere Runden). Mit einer 6 kommt eine Figur aufs Startfeld; nach jeder 6 würfelst du nochmal. Ohne Figur auf dem Feld hast du drei Versuche. Wer auf ein besetztes Feld zieht, schmeißt die Figur raus – das ist freiwillig, du darfst den anderen auch verschonen (Computer schlagen meistens). Bei einer 6 darfst du wählen: rauskommen oder mit einer Figur ziehen. Rauskommen geht nicht, solange eine eigene Figur auf dem Startfeld steht. Im Zielhaus wird nicht gesprungen, du brauchst die genaue Augenzahl. Wer zuerst alle vier Figuren im Ziel hat, gewinnt.';
ICON.maumau=GI(`<rect x="6" y="9" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(-12 16 24)"/><rect x="20" y="9" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(10 30 24)"/><path d="M31 17c-3-4-8 0-5 5l5 5 5-5c3-5-2-9-5-5z" fill="${Rd}" stroke="none" transform="rotate(10 30 24)"/>`);
NM.maumau=['Mau-Mau','Das Kartenspiel für 2–10 Spieler, auch online.'];
ICON.sudoku=GI(`<rect x="5" y="5" width="38" height="38" rx="5" fill="${Wh}"/><path d="M17.7 5v38M30.3 5v38M5 17.7h38M5 30.3h38" stroke-width="1.6"/><text x="11.3" y="15.3" text-anchor="middle" font-size="11" font-weight="800" fill="${Bl}" stroke="none" style="font-family:system-ui">5</text><text x="24" y="27.9" text-anchor="middle" font-size="11" font-weight="800" fill="${Ik}" stroke="none" style="font-family:system-ui">3</text><text x="36.7" y="40.5" text-anchor="middle" font-size="11" font-weight="800" fill="${Rd}" stroke="none" style="font-family:system-ui">9</text>`);
NM.sudoku=['Sudoku','Allein auf Bestzeit oder abwechselnd im Duell – knifflige Felder bringen mehr Punkte.'];
const ROOMG=['ludo','maumau','poker','blackjack','fabrik','nereid'];
GAMES.push({id:'nereid',n:'Abyss Protocol',ic:'◈',th:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20480%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sea%22%20x2%3D%22.3%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23167c91%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23031522%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22floor%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2327495a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2307121e%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22metal%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23e0e8e8%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23839ba5%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23344a59%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22light%22%3E%3Cstop%20stop-color%3D%22%2363f4ff%22%20stop-opacity%3D%22.45%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2363f4ff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3Cg%20id%3D%22bot%22%20stroke%3D%22%23091923%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M-39%2018L-54%2042-48%2064-35%2060-31%2039M39%2018L54%2042%2048%2064%2035%2060%2031%2039%22%20fill%3D%22url(%23metal)%22%2F%3E%3Cpath%20d%3D%22M-28%2056L-31%2083-10%2083-6%2060M28%2056L31%2083%2010%2083%206%2060%22%20fill%3D%22%23526875%22%2F%3E%3Crect%20x%3D%22-34%22%20y%3D%226%22%20width%3D%2268%22%20height%3D%2257%22%20rx%3D%2213%22%20fill%3D%22url(%23metal)%22%2F%3E%3Cpath%20d%3D%22M-26%2034H26L19%2048H-19Z%22%20fill%3D%22currentColor%22%2F%3E%3Crect%20x%3D%22-46%22%20y%3D%22-42%22%20width%3D%2292%22%20height%3D%2261%22%20rx%3D%2218%22%20fill%3D%22url(%23metal)%22%2F%3E%3Crect%20x%3D%22-37%22%20y%3D%22-33%22%20width%3D%2274%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23081e2a%22%2F%3E%3Cpath%20d%3D%22M-17%20-23V-7M17%20-23V-7%22%20stroke%3D%22currentColor%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M28%20-42L35%20-57%22%20stroke%3D%22%23849da9%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22-57%22%20r%3D%224%22%20fill%3D%22currentColor%22%20stroke%3D%22none%22%2F%3E%3C%2Fg%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22%23071521%22%20d%3D%22M0%200H800V480H0Z%22%2F%3E%3Cpath%20fill%3D%22url(%23sea)%22%20d%3D%22M90%2025H710V310H90Z%22%2F%3E%3Cg%20fill%3D%22%2380efff%22%20opacity%3D%22.12%22%3E%3Cpath%20d%3D%22M140%200H220L410%20310H330Z%22%2F%3E%3Cpath%20d%3D%22M380%200H430L510%20310H465Z%22%2F%3E%3Cpath%20d%3D%22M620%200H650L610%20310H560Z%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23062b3b%22%20opacity%3D%22.8%22%3E%3Cpath%20d%3D%22M480%20145Q550%2090%20630%20135L670%20112%20657%20151%20675%20176%20628%20160Q550%20190%20480%20145Z%22%2F%3E%3Cpath%20d%3D%22M150%20240Q190%20208%20225%20235L250%20222%20243%20249%20225%20245Q180%20260%20150%20240Z%22%2F%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23162d3c%22%20stroke-width%3D%2213%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M90%2025H710V310H90ZM295%2025V310M505%2025V310M90%20195H710%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%200H90V310L0%20390ZM800%200H710V310L800%20390Z%22%20fill%3D%22%23172c39%22%2F%3E%3Cpath%20d%3D%22M0%20390L90%20310H710L800%20390V480H0Z%22%20fill%3D%22url(%23floor)%22%2F%3E%3Cg%20stroke%3D%22%2345606b%22%20opacity%3D%22.6%22%3E%3Cpath%20d%3D%22M0%20440H800M45%20360H755M160%20310L40%20480M320%20310L280%20480M480%20310L520%20480M640%20310L760%20480%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%2018H800M12%20295L78%20250M788%20295L722%20250%22%20stroke%3D%22%2307131d%22%20stroke-width%3D%2218%22%2F%3E%3Cpath%20d%3D%22M20%2028H180M620%2028H780%22%20stroke%3D%22%23b6f5ff%22%20stroke-width%3D%225%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22338%22%20rx%3D%22260%22%20ry%3D%22105%22%20fill%3D%22url(%23light)%22%2F%3E%3Cg%20transform%3D%22translate(580%20305)%20scale(.83)%22%20color%3D%22%23f5c66e%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(420%20300)%20scale(1.15)%22%20color%3D%22%2368e4db%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(690%20340)%20scale(.65)%22%20color%3D%22%23aeb5ff%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(115%20365)%20rotate(-12)%20scale(1.55)%22%20color%3D%22%23f05b61%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%200H800V175H0Z%22%20fill%3D%22%2303111e%22%20opacity%3D%22.55%22%2F%3E%3Cg%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%3E%3Ctext%20x%3D%22400%22%20y%3D%2293%22%20font-size%3D%2267%22%20font-weight%3D%22900%22%20letter-spacing%3D%229%22%20fill%3D%22%23effaff%22%3EABYSS%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22132%22%20font-size%3D%2225%22%20font-weight%3D%22700%22%20letter-spacing%3D%2212%22%20fill%3D%22%2368e4db%22%3EPROTOCOL%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22158%22%20font-size%3D%2211%22%20letter-spacing%3D%223%22%20fill%3D%22%23b5d6df%22%3ETRUST%20NO%20SIGNAL%3C%2Ftext%3E%3C%2Fg%3E%3Cpath%20d%3D%22M110%20124H215M585%20124H690%22%20stroke%3D%22%2368e4db%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E',d:'Social Deduction auf einer versunkenen Forschungsstation: Aufgaben, geheime Rollen, Systemalarme und Abstimmungen.',cat:'Strategie',sub:'4–10 Teilnehmer · Online · Bot-Training',solo:true,mk:()=>nereidGame(),h:'WASD / Pfeile oder Touch-Joystick · E Aufgabe · R Melden · M Karte · F Sonderaktion'});
/* ===== Karten-Bibliothek (für alle Kartenspiele) =====
   Karte = Zahl 0..51: Farbe = id/13 (0 Pik, 1 Herz, 2 Karo, 3 Kreuz), Rang = id%13 (0 = 2 ... 8 = 10, 9 = Bube, 10 = Dame, 11 = König, 12 = Ass).
   cdSprite() zeichnet jede Karte einmal vektorscharf in ein Bild, drawCard() stempelt sie in beliebiger Größe (Rückseite: id -1). */
const CD={W:100,H:140,SN:['Pik','Herz','Karo','Kreuz'],RK:['2','3','4','5','6','7','8','9','10','B','D','K','A'],COL:['#1d2430','#d23c3c','#d23c3c','#1d2430']};
const cdS=id=>id/13|0,cdR=id=>id%13,cdName=id=>CD.SN[cdS(id)]+' '+CD.RK[cdR(id)];
const CD_SU=(()=>{const P=d=>new Path2D(d),club=new Path2D();[[50,30,20],[27,64,20],[73,64,20],[50,56,13]].forEach(([x,y,r])=>{club.moveTo(x+r,y);club.arc(x,y,r,0,7)});club.addPath(P('M50 52 C50 78 46 90 35 96 L65 96 C54 90 50 78 50 52Z'));
return[P('M50 5 C64 28 92 40 92 62 C92 76 81 84 69 84 C62 84 56 81 53 76 C54 86 58 92 67 96 L33 96 C42 92 46 86 47 76 C44 81 38 84 31 84 C19 84 8 76 8 62 C8 40 36 28 50 5Z'),
P('M50 90 C18 66 6 48 6 31 C6 17 17 8 30 8 C39 8 46 13 50 21 C54 13 61 8 70 8 C83 8 94 17 94 31 C94 48 82 66 50 90Z'),
P('M50 4 C57 24 75 40 94 50 C75 60 57 76 50 96 C43 76 25 60 6 50 C25 40 43 24 50 4Z'),club]})();
const cdSuit=(g,s,x,y,sz)=>{g.save();g.translate(x-sz/2,y-sz/2);g.scale(sz/100,sz/100);g.fill(CD_SU[s]);g.restore()};
const cdCache={};
function cdSprite(id){
  if(cdCache[id])return cdCache[id];
  const K=2,k=document.createElement('canvas');k.width=CD.W*K;k.height=CD.H*K;const g=k.getContext('2d');g.scale(K,K);
  const W=CD.W,H=CD.H,R=9;g.textAlign='center';g.textBaseline='alphabetic';
  if(id<0){
    const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2f3f5c');gr.addColorStop(1,'#182131');
    g.fillStyle=gr;g.beginPath();g.roundRect(.5,.5,W-1,H-1,R);g.fill();g.strokeStyle='#0b101a';g.lineWidth=1;g.stroke();
    g.save();g.beginPath();g.roundRect(8,8,W-16,H-16,5);g.clip();g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;
    for(let i=-H;i<W+H;i+=11){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke();g.beginPath();g.moveTo(i+H,0);g.lineTo(i,H);g.stroke()}g.restore();
    g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.2;g.beginPath();g.roundRect(8,8,W-16,H-16,5);g.stroke();
    g.fillStyle='#1d2a40';g.beginPath();g.arc(W/2,H/2,21,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.6;g.stroke();
    g.fillStyle='rgba(255,255,255,.78)';cdSuit(g,2,W/2,H/2,20);
  }else{
    const s=cdS(id),r=cdR(id),col=CD.COL[s],rk=CD.RK[r];
    g.fillStyle='#fcfbf8';g.beginPath();g.roundRect(.5,.5,W-1,H-1,R);g.fill();g.strokeStyle='#d8d4cb';g.lineWidth=1;g.stroke();
    g.fillStyle=col;
    const idx=()=>{g.font=(rk=='10'?'700 21px':'700 25px')+' ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif';g.fillText(rk,14,27);cdSuit(g,s,14,43,15)};
    idx();g.save();g.translate(W,H);g.rotate(Math.PI);idx();g.restore();
    if(r==12)cdSuit(g,s,W/2,H/2+1,58);
    else if(r>=9){
      /* Bildkarte: Büste im Rahmen (Flat-Design). Figur wird am Rahmen abgeschnitten, oben steht die Kartenfarbe – nichts berührt den Eckindex */
      const GOLD='#e2ac35',GD='#b9801a',CR='#fcfbf8',SK='#f6dfc7',INK='#2a2f3a';
      g.save();
      g.fillStyle=col;g.globalAlpha=.07;g.beginPath();g.roundRect(26,24,48,92,8);g.fill();g.globalAlpha=1;
      g.beginPath();g.roundRect(26,24,48,92,8);g.clip();
      const P=(d,f)=>{g.fillStyle=f;g.fill(new Path2D(d))};
      const hairC=r==11?'#e8e4da':r==10?'#6b4430':'#4a3426';
      /* Haare hinten (Dame) */
      if(r==10)P('M38 66C36 80 37 93 42 98L58 98C63 93 64 80 62 66C60 55 40 55 38 66Z',hairC);
      /* Schultern / Gewand */
      P('M22 122L25 102C28 92 38 87 50 87C62 87 72 92 75 102L78 122Z',col);
      g.fillStyle='#000';g.globalAlpha=.14;g.beginPath();g.moveTo(50,87);g.bezierCurveTo(62,87,72,92,75,102);g.lineTo(78,122);g.lineTo(50,122);g.closePath();g.fill();g.globalAlpha=1;
      /* Hals */
      P('M45 78H55V90C55 93 45 93 45 90Z','#e9c9ab');
      if(r==11){ /* Hermelinkragen */
        P('M27 101C32 91 41 88 50 91C59 88 68 91 73 101C66 98 58 99 50 102C42 99 34 98 27 101Z',CR);
        [[35,97],[43,96],[57,96],[65,97]].forEach(([x,y])=>P('M'+(x-1.2)+' '+y+'l1.2 4l1.2-4Z',INK));
        P('M47 102h6v20h-6Z',GOLD);
      }else if(r==10){ /* Kragen + Kette */
        P('M30 104C35 93 43 89 50 95C57 89 65 93 70 104C62 99 56 100 50 106C44 100 38 99 30 104Z',CR);
        g.strokeStyle=GOLD;g.lineWidth=1.6;g.beginPath();g.moveTo(40,95);g.quadraticCurveTo(50,108,60,95);g.stroke();
        g.fillStyle=GOLD;g.beginPath();g.arc(50,104.5,2.4,0,7);g.fill();
      }else{ /* Kragen + Knöpfe */
        P('M40 88L50 101L60 88L56 86L50 93L44 86Z',CR);
        [106,112].forEach(y=>{g.fillStyle=GOLD;g.beginPath();g.arc(50,y,1.7,0,7);g.fill()});
      }
      /* Gesicht */
      g.fillStyle=SK;g.beginPath();g.ellipse(50,70,9.6,11.2,0,0,7);g.fill();
      /* Haare vorn / Bart */
      if(r==11){
        P('M40.4 64C38.6 70 39.6 75 41 77L42.6 66Z',hairC);P('M59.6 64C61.4 70 60.4 75 59 77L57.4 66Z',hairC);
        P('M41 72C41 84 46 89 50 89C54 89 59 84 59 72C57.4 77 54 78.4 50 78.4C46 78.4 42.6 77 41 72Z',hairC);
        P('M44.4 74.6Q50 71.6 55.6 74.6Q50 77.4 44.4 74.6Z',hairC);
      }else if(r==10){
        P('M39.6 66C41 57 59 57 60.4 66C56 61.4 46 61.4 39.6 66Z',hairC);
      }else{
        P('M40.4 64C38.8 69 40 73 41.4 75L42.6 66Z',hairC);P('M59.6 64C61.2 69 60 73 58.6 75L57.4 66Z',hairC);
      }
      /* Augen, Mund */
      g.fillStyle=INK;[[45.6,69.6],[54.4,69.6]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,1.1,0,7);g.fill()});
      g.strokeStyle=r==11?'#b9805f':'#c4685a';g.lineWidth=1.1;g.lineCap='round';
      if(r!=11){g.beginPath();g.moveTo(47.6,76.2);g.quadraticCurveTo(50,78,52.4,76.2);g.stroke()}
      g.strokeStyle='#d9b79a';g.lineWidth=1;g.beginPath();g.moveTo(50,70.5);g.lineTo(49.2,73.6);g.lineTo(50.6,73.8);g.stroke();
      /* Kopfschmuck */
      if(r==11){
        P('M39 63L37.6 46L44.4 53.6L50 43L55.6 53.6L62.4 46L61 63Z',GOLD);
        P('M39 58.5H61L61.2 63H38.8Z',GD);
        [[37.6,45.4],[50,42.4],[62.4,45.4]].forEach(([x,y])=>{g.fillStyle=GOLD;g.beginPath();g.arc(x,y,1.7,0,7);g.fill()});
        g.fillStyle=CR;g.beginPath();g.arc(50,60.8,1.6,0,7);g.fill();
      }else if(r==10){
        P('M42 60L43 51L46.6 56L50 47.6L53.4 56L57 51L58 60Z',GOLD);
        P('M42 57.4H58L58.1 60H41.9Z',GD);
        g.fillStyle=CR;g.beginPath();g.arc(50,55,1.5,0,7);g.fill();
      }else{
        P('M37.4 64C35 52 43 45.6 53 46.4C62 47 65.6 54 62.4 61.6C57 57.6 46 58.4 37.4 64Z',col);
        g.fillStyle='#000';g.globalAlpha=.16;g.beginPath();g.moveTo(37.4,64);g.bezierCurveTo(46,58.4,57,57.6,62.4,61.6);g.bezierCurveTo(63,59,62,56,60,54);g.bezierCurveTo(56,58,46,58,37.4,64);g.fill();g.globalAlpha=1;
        g.strokeStyle=GOLD;g.lineWidth=2.8;g.lineCap='round';g.beginPath();g.moveTo(57,50.6);g.bezierCurveTo(63,43,70.4,46,70.6,54.6);g.stroke();
        g.strokeStyle=GD;g.lineWidth=.9;g.beginPath();g.moveTo(58,49.8);g.bezierCurveTo(63.6,44.2,69,46.6,69.4,53.6);g.stroke();
      }
      g.restore();
      g.strokeStyle=col;g.globalAlpha=.32;g.lineWidth=1.2;g.beginPath();g.roundRect(26,24,48,92,8);g.stroke();g.globalAlpha=1;
      g.fillStyle=col;cdSuit(g,s,50,35.5,11);
    }else cdSuit(g,s,W/2,H/2+1,r>=6?46:42);
  }
  return cdCache[id]=k
}
/* Karte zeichnen: x,y = linke obere Ecke, w = Breite (Höhe = 1,4 w). o: rot (Bogenmaß um die Mitte), a (Deckkraft), dim (0..1 abdunkeln), hl (Rahmenfarbe), sh:0 = ohne Schatten */
function drawCard(x,y,w,id,o){o=o||{};const h=w*1.4,rd=w*.09;c.save();c.translate(x+w/2,y+h/2);if(o.rot)c.rotate(o.rot);if(o.a!=null)c.globalAlpha=o.a;
  if(o.sh!==0){c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.roundRect(-w/2,-h/2+w*.05,w,h,rd);c.fill();c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.roundRect(-w/2-1,-h/2+w*.09,w+2,h,rd+1);c.fill()}
  c.drawImage(cdSprite(id),-w/2,-h/2,w,h);
  if(o.dim){c.fillStyle='rgba(18,26,38,'+o.dim+')';c.beginPath();c.roundRect(-w/2,-h/2,w,h,rd);c.fill()}
  if(o.hl){c.strokeStyle=o.hl;c.lineWidth=3;c.beginPath();c.roundRect(-w/2,-h/2,w,h,rd);c.stroke()}
  c.restore()}

/* @deferred:maumau */
GAMES.push({id:'maumau',n:'Mau-Mau',ic:'🃏',d:'Das Kartenspiel für 2–10 Spieler, auch online.',cat:'Karten',h:'Karte antippen zum Ausspielen · Stapel antippen zum Ziehen · nach der vorletzten Karte „Mau!“, nach der letzten „Mau Mau!“ rufen · 15 s pro Zug',sub:'2–10 Spieler · Computer · Online',mk:()=>mmMk()});
RULES.maumau='Gespielt wird mit 52 Karten (2 bis Ass), jeder bekommt 7. Du legst eine Karte, die zur obersten in Farbe oder Zahl passt – wer nichts hat, zieht eine Karte und darf sie sofort legen, wenn sie passt. 7: Der Nächste muss 2 Karten ziehen, kann aber mit einer eigenen 7 weitergeben (dann +2 mehr). Wer keine 7 hat, muss selbst vom Stapel ziehen – die Ulti-Energie aller gelegten Siebenen entlädt sich dann auf ihn. Danach ist er trotzdem noch mit einem vollen Zug dran: eine passende Karte legen oder, wenn keine passt, noch eine Karte ziehen. 6: Richtungswechsel (zu zweit darfst du nochmal). 8: Der Nächste setzt aus. Bube: darf auch auf einen Buben gelegt werden (außer bei offenen +2-Strafen), du wünschst dir erneut eine Farbe – auch als letzte Karte. Das Ass ist eine ganz normale Karte. Zeitlimit: Du hast 15 Sekunden pro Zug; ab 10 Sekunden erscheint die Uhr, bei 3 Sekunden blinkt sie rot. Wer zu langsam ist, bekommt eine Strafkarte und der Nächste ist dran. Erst die Karte legen, dann rufen: Bleibt dir nur noch eine Karte, musst du innerhalb von 3 Sekunden „Mau!“ rufen (sonst 1 Strafkarte), nach der letzten Karte „Mau Mau!“ (sonst 2 Strafkarten und du bist noch nicht fertig). Es wird bis zum letzten Platz gespielt: Wer keine Karten mehr hat, ist fertig und schaut zu (oder verlässt die Gruppe); wer zuerst fertig wird, gewinnt. Nach dem ersten Sieger hat jeder, der noch spielt, einen kleinen „Aufgeben“-Knopf (an- und ausschaltbar). Haben alle noch Spielenden aufgegeben, endet die Runde und der Endstand erscheint. Ab 5 Spielern werden mehrere Kartensätze gemischt. Online: Nach der Runde bleiben nur diejenigen in der Gruppe, die „Bereit fürs nächste Spiel“ wählen; alle anderen verlassen den Raum.';

GAMES.push({id:'poker',n:'Poker',ic:'♠',d:'Texas Hold’em mit Spielchips für 2–10 Spieler.',cat:'Karten',
  h:'Zwei eigene Karten · Fünf Gemeinschaftskarten · Blinds 5/10',sub:'2–10 Spieler · Computer · Online',mk:()=>window.createPokerGame()});
RULES.poker='No-Limit Texas Hold’em mit Spielchips. Jeder beginnt mit 500 Chips und erhält pro Hand zwei eigene Karten. Die fünf Gemeinschaftskarten kommen als Flop, Turn und River. Die beste Kombination aus fünf Karten gewinnt. Bei Gleichstand wird der Pot geteilt. Blinds: 5 und 10. Check klopft, Call geht mit, Fold steigt aus. Mit Bet oder Raise wählst du deinen Einsatz im angezeigten Bereich, mit All-in setzt du deinen gesamten Stack. Gegen einen kurzen All-in-Einsatz kann ein bereits abgeschlossener Zug unter Umständen nur mitgehen oder folden. Side Pots trennen unterschiedlich hohe Einsätze. Wer als Letzter Chips hat, gewinnt.';

GAMES.push({id:'blackjack',n:'Blackjack',ic:'♣',d:'Play against the dealer with the Mau-Mau deck.',cat:'Karten',
  h:'Get as close to 21 as you can · Dealer stands on 17 · Play chips',sub:'1–10 seats · Bots · Online',mk:()=>window.createBlackjackGame()});
RULES.blackjack='Tap one or more play chips, then confirm your bet. All-in selects your entire chip balance. Try to get closer to 21 than the dealer. Face cards count as 10 and aces as 1 or 11. Hit draws a card. Stand keeps your total. Double adds a second bet and draws one card. You may split matching values once if you have enough chips. Split aces receive one card each. A natural blackjack pays 3:2, rounded down to a whole chip. A tie returns your bet. The dealer hits through 16 and stands on any 17.';


