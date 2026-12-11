/* ===== Mensch ärgere dich nicht: 2–4 Spieler, lokal und online (Firebase-Raum, Host berechnet, alle sehen dasselbe) ===== */
const LU={
  TR:[[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],[10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10],[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5]],
  GL:[[[1,5],[2,5],[3,5],[4,5]],[[5,1],[5,2],[5,3],[5,4]],[[9,5],[8,5],[7,5],[6,5]],[[5,9],[5,8],[5,7],[5,6]]],
  HS:[[[0,0],[1,0],[0,1],[1,1]],[[9,0],[10,0],[9,1],[10,1]],[[9,9],[10,9],[9,10],[10,10]],[[0,9],[1,9],[0,10],[1,10]]],
  COL:['#e0533d','#3a7bd5','#3f9b4f','#f2c94c'],NAME:['Rot','Blau','Grün','Gelb']
};
const luAbs=(s,p)=>(10*s+p)%40;
const luDone=(st,s)=>st.pw[s].every(q=>q>=40);
const luCell=(s,q,p)=>q<0?LU.HS[s][p]:q<40?LU.TR[luAbs(s,q)]:LU.GL[s][q-40];
/* Nur Figuren im Haus oder ganz hinten im Ziel (nicht mehr bewegbar) -> 3 Würfe */
const luTries=(st,s)=>{const pw=st.pw[s];return pw.every(q=>{if(q<0)return true;if(q<40)return false;for(let k=q+1;k<44;k++)if(!pw.includes(k))return false;return true})?3:1};
function luOcc(st){const o={};for(let s=0;s<4;s++)for(let p=0;p<st.pw[s].length;p++){const q=st.pw[s][p];if(q>=0&&q<40)o[luAbs(s,q)]=[s,p]}return o}
function luMoves(st,s,d){
  const occ=luOcc(st),pw=st.pw[s],out=[];
  for(let p=0;p<pw.length;p++){
    const q=pw[p];let to,cap=null;
    if(q<0){if(d!=6)continue;to=0}else{to=q+d;if(to>43)continue}
    if(to>=40){let bad=0;for(let k=Math.max(q+1,40);k<=to;k++)if(pw.includes(k))bad=1;if(bad)continue}
    else{const o=occ[luAbs(s,to)];if(o){if(o[0]==s)continue;cap=o}}
    out.push({p,from:q,to,cap})
  }
  /* Freie Wahl: bei einer 6 rauskommen ODER ziehen, Schlagen ist freiwillig, das Startfeld muss nicht freigemacht werden.
     Rauskommen geht nur, wenn dort keine eigene Figur steht (oben bereits ausgeschlossen). */
  return out
}
function luNew(sp,nm,cfg){
  const act=[0,1,2,3].filter(s=>sp[s]!='x');
  const st={seq:0,sp:sp.slice(),nm:nm.slice(),pw:[0,1,2,3].map(()=>Array(cfg.np==2?2:4).fill(-1)),t:act[Math.random()*act.length|0],ph:'roll',d:0,tr:3,lg:[],rk:[],msg:'',cfg:{force:cfg.force?1:0,all:cfg.all?1:0,d:cfg.d|0,np:cfg.np==2?2:4}};
  st.msg=st.nm[st.t]+' beginnt';return st
}
function luPick(st,s,mv){
  const caps=mv.filter(m=>m.cap);
  if(caps.length){if(Math.random()<.75)mv=caps;else if(caps.length<mv.length)mv=mv.filter(m=>!m.cap)}
  const d=st.cfg.d;if(d==0&&Math.random()<.3)return mv[Math.random()*mv.length|0];
  const noise=[40,14,3][d];
  const danger=a=>{let n=0;for(let o=0;o<4;o++){if(o==s||st.sp[o]=='x')continue;for(const q of st.pw[o])if(q>=0&&q<40){const dd=(a-luAbs(o,q)+40)%40;if(dd>=1&&dd<=6)n++}}return n};
  const kw=[4,16,30][d];let best=mv[0],bs=-1e9;
  for(const m of mv){
    let sc=Math.random()*noise;
    if(m.cap)sc+=100+st.pw[m.cap[0]][m.cap[1]]*1.5;
    if(m.from<0)sc+=70;
    if(m.to>=40)sc+=45+(m.to-40)*3;else{sc+=m.to*.6;sc-=danger(luAbs(s,m.to))*kw}
    if(m.from>=0&&m.from<40){const dg=danger(luAbs(s,m.from));if(dg&&(m.to>=40||danger(luAbs(s,m.to))<dg))sc+=dg*kw*.9}
    if(m.from==0)sc+=15;
    if(sc>bs){bs=sc;best=m}
  }
  return best
}
/* Host: Spielablauf. emit(snapshot, event) wird nach jeder Zustandsänderung aufgerufen. */
function luHostMake(st,emit){
  let tm=null,stopped=0;
  const later=(f,ms)=>{clearTimeout(tm);tm=setTimeout(()=>{if(!stopped)f()},ms)};
  const out=ev=>{st.seq++;emit(JSON.parse(JSON.stringify(st)),ev||null)};
  const nm=s=>st.nm[s];
  const finishAll=()=>{
    const rest=[0,1,2,3].filter(s=>st.sp[s]!='x'&&!st.rk.includes(s)).sort((a,b)=>st.pw[b].reduce((x,y)=>x+y,0)-st.pw[a].reduce((x,y)=>x+y,0));
    st.rk.push(...rest);st.ph='end';st.lg=[];
    st.msg=nm(st.rk[0])+' gewinnt!'
  };
  const advance=()=>{
    const live=[0,1,2,3].filter(s=>st.sp[s]!='x'&&!luDone(st,s));
    if(live.length<=1||(!st.cfg.all&&st.rk.length>=1)){finishAll();return}
    let n=st.t;for(let i=0;i<4;i++){n=(n+1)%4;if(st.sp[n]!='x'&&!luDone(st,n))break}
    st.t=n;st.ph='roll';st.tr=luTries(st,n);st.lg=[];st.msg=nm(n)+' ist dran'
  };
  const prompt=()=>{if(stopped||st.ph!='roll')return;if(st.sp[st.t]=='c')later(roll,[1000,800,650][st.cfg.d])};
  function roll(){
    if(st.ph!='roll')return;
    const s=st.t,d=1+(Math.random()*6|0);st.d=d;
    const mv=luMoves(st,s,d);st.lg=mv.map(m=>m.p);
    if(!mv.length){
      st.tr--;st.ph='anim';st.msg='Kein Zug möglich';out({k:'roll',s,d,none:1});
      later(()=>{if(st.tr>0){st.ph='roll';st.msg=nm(s)+' würfelt nochmal ('+st.tr+(st.tr==1?' Versuch':' Versuche')+' übrig)'}else advance();out();prompt()},1700);
    }else{
      st.ph='move';st.msg=mv.length>1?'Wähle eine Figur':'';out({k:'roll',s,d});
      if(mv.length==1)later(()=>move(mv[0].p),1400);
      else if(st.sp[s]=='c')later(()=>move(luPick(st,s,mv).p),1500)
    }
  }
  function move(p){
    if(st.ph!='move')return;
    const s=st.t,mv=luMoves(st,s,st.d).find(m=>m.p==p);if(!mv)return;
    st.pw[s][p]=mv.to;let cap=null;
    if(mv.cap){cap=[mv.cap[0],mv.cap[1],st.pw[mv.cap[0]][mv.cap[1]]];st.pw[mv.cap[0]][mv.cap[1]]=-1}
    const six=st.d==6,fin=luDone(st,s)&&!st.rk.includes(s);if(fin)st.rk.push(s);
    const steps=mv.from<0?1:mv.to-mv.from;
    st.ph='anim';st.lg=[];
    st.msg=cap?nm(s)+' schmeißt '+nm(cap[0])+' raus!':fin?nm(s)+' ist im Ziel! ('+st.rk.length+'. Platz)':nm(s)+' zieht';
    out({k:'move',s,p,from:mv.from,to:mv.to,cap});
    later(()=>{
      const live=[0,1,2,3].filter(x=>st.sp[x]!='x'&&!luDone(st,x));
      if(!(live.length<=1||(!st.cfg.all&&st.rk.length>=1))&&six&&!luDone(st,s)){st.ph='roll';st.tr=luTries(st,s);st.lg=[];st.msg=nm(s)+' darf nochmal würfeln'}
      else advance();
      out();prompt()
    },steps*150+(cap?750:0)+350)
  }
  return{
    start(){out({k:'start'});later(()=>{prompt()},900)},
    act(seat,a,p){
      if(stopped||st.ph=='end'||seat!==st.t||st.sp[seat]=='c')return;
      if(a=='roll'&&st.ph=='roll')roll();
      else if(a=='move'&&st.ph=='move'&&st.lg.includes(p)){clearTimeout(tm);move(p)}
    },
    gone(s){
      if(st.sp[s]!='o')return;st.sp[s]='c';st.nm[s]=st.nm[s]+' (Bot)';out();
      if(st.t==s){if(st.ph=='roll')later(roll,900);else if(st.ph=='move')later(()=>{const mv=luMoves(st,s,st.d);if(mv.length)move(luPick(st,s,mv).p)},900)}
    },
    stop(){stopped=1;clearTimeout(tm)}
  }
}

/* ---- Online-Raum ---- */
const LUN={code:'',role:'',seat:-1,ref:null,g:null,room:null,left:0,lastAct:{},actN:0,lastSeq:0,inv:{},endedAt:0};
const LU_CODES='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const luCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>LU_CODES[b&31]).join('');
async function luReserve(code,game,max){
  const ref=OL.db.ref('rooms/'+code);
  const target=(await ref.child('game').once('value')).val();
  if(!target){toast('Raum nicht gefunden oder nicht mehr geöffnet.');return null}
  if(target!==game){toast('Dieser Raum gehört zu einem anderen Spiel.');return null}
  // Der Raumcode erlaubt eine Platzanfrage. Erst der vergebene Platz gibt
  // Zugriff auf Teilnehmer und Spielzustand. Die Datenbank entscheidet atomar.
  for(let i=1;i<max;i++){
    try{
      await OL.db.ref().update({
        ['rooms/'+code+'/seats/'+i]:{k:'p',uid:OL.me,name:OL.name},
        ['rooms/'+code+'/pings/'+OL.me]:olTS(),
        ['expiry/rooms/'+code]:olTS()
      });
      return {ref,seat:i};
    }catch(e){if(!/PERMISSION/i.test(String(e&&(e.code||e.message))))throw e}
  }
  toast('Kein freier Platz oder kein Zugriff auf den Raum.');return null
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
  for(let i=0;i<25&&!OL.me;i++)await new Promise(r=>setTimeout(r,160));
  if(!OL.me){olOpen();toast('Bitte zuerst anmelden.');return 0}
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
  LUN.room=room;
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
  OL.db.ref().update({['rooms/'+code+'/pings/'+me]:olTS(),['expiry/rooms/'+code]:olTS()}).catch(()=>{});
  if(role==='host'&&room)for(const [i,seat] of Object.entries(room.seats||{})){
    if(i==='0'||seat?.k!=='p'||now-Number(room.pings?.[seat.uid]||room.ts)<GUEST_GRACE)continue;
    LUN.ref.child('seats/'+i).set({k:'gone',uid:seat.uid,name:seat.name}).catch(()=>{});
  }
}
function luCleanup(){
  window.gameChat?.stop();
  const {ref:r,code,role,seat}=LUN,me=OL.me,db=OL.db;
  if(LUN.hr){LUN.hr.off();LUN.hr=null}
  LUN.ref=null;LUN.role='';LUN.seat=-1;LUN.room=null;LUN.lastAct={};LUN.lastSeq=0;LUN.code='';LUN.endedAt=0;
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

function luMk(){
  let st=null,mode='setup',host=null,my=-1,rot=0,ani=[],dv=1,dice={t:0,d:1},tick=0,endShown=0,lastTurn=-1,hover=null,lobbyRoom=null;
  const CS=40,X0=20,Y0=20;
  const demo=()=>{const s=luNew(['h','c','c','c'],LU.NAME.slice(),{force:1,all:1,d:1});s.pw=[[-1,5,12,-1],[-1,-1,3,22],[0,-1,-1,30],[8,-1,41,-1]];s.t=1;s.msg='Mensch ärgere dich nicht';return s};
  st=demo();
  const cfgOf=()=>{const L=S.lu;return{force:L.force,all:L.all,d:DI(),np:L.np==2?2:4}};
  const mine=s=>mode=='local'?st.sp[s]=='h':(mode=='host'||mode=='guest')&&s==my;
  const P=(u,v)=>{for(let i=0;i<rot;i++){const t=u;u=11-v;v=t}return[X0+u*CS,Y0+v*CS]};
  const cellP=(s,q,p)=>{const k=luCell(s,q,p);return P(k[0]+.5,k[1]+.5)};
  /* ----- Zustand empfangen (alle Modi) ----- */
  function onSnap(snap,ev){
    snap.lg=snap.lg||[];snap.rk=snap.rk||[];
    const first=!st||mode=='setup'||!st.seq,jump=st&&snap.seq>st.seq+1;
    st=snap;
    if(ev&&ev.k=='roll'){dice={t:now(),d:ev.d};dv=ev.d;snd(300,.05,'square')}
    if(ev&&ev.k=='move'&&!first&&!jump){
      const pts=[];
      if(ev.from<0){pts.push(luCell(ev.s,-1,ev.p),luCell(ev.s,0,ev.p))}
      else for(let q=ev.from;q<=ev.to;q++)pts.push(luCell(ev.s,q,ev.p));
      const dur=(pts.length-1)*150,t0=now();
      ani.push({s:ev.s,p:ev.p,k:'walk',pts,t0,dur,i:0});
      if(ev.cap){const cs=ev.cap[0],cp=ev.cap[1];ani.push({s:cs,p:cp,k:'fly',from:luCell(cs,ev.cap[2],cp),to:luCell(cs,-1,cp),t0:t0+dur,dur:650})}
    }
    if(snap.ph=='end'){endShown=0}
    lastTurn=-1
  }
  const send=(a,p)=>{
    if(mode=='guest'){LUN.actN++;LUN.ref.child('act/'+OL.me).set(JSON.stringify({n:LUN.actN,a,p:p|0})).catch(e=>toast(luErr(e)))}
    else if(host){const s=mode=='local'?st.t:my;host.act(s,a,p)}
  };
  const canAct=()=>st&&mine(st.t)&&now()-dice.t>700&&!ani.some(a=>now()<a.t0+a.dur+50);
  /* ----- Overlays ----- */
  const ovHide=()=>{$('#ov').style.display='none'};
  function setupHTML(){
    const L=S.lu,sg=(cls,k,arr,cur)=>arr.map(([v,l])=>`<button data-lu=${cls} data-v="${v}" ${k!=null?`data-s=${k}`:''} class="${cur==v?'on':''}">${l}</button>`).join('');
    const rows=[0,1,2,3].map(s=>`<div class=lurow><i style="background:${LU.COL[s]}"></i><b>${LU.NAME[s]}</b><div class=seg>${sg('seat',s,[['h','Mensch'],['c','Computer'],['x','Aus']],L.sp[s])}</div></div>`).join('');
    return`<div class=luwrap><h2>Mensch ärgere dich nicht</h2><div class=lusetup>${rows}
<div class=lurow><b>Computer</b><div class=seg>${sg('diff',null,[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],S.d)}</div></div>
<div class=lurow><b>Ende</b><div class=seg>${sg('all',null,[[1,'Alle platzieren'],[0,'Erster gewinnt']],L.all)}</div></div>
<div class=lurow><b>Figuren</b><div class=seg>${sg('np',null,[[4,'4 Figuren'],[2,'2 Figuren (kürzer)']],L.np==2?2:4)}</div></div></div>
<div><button class=btn data-lu=go>Spiel starten</button></div>
<div class=luon><b>🌐 Online</b><button class=btn data-lu=create>Raum erstellen</button><input id=lucode maxlength=20 placeholder="RAUMCODE" autocomplete=off autocapitalize=characters><button class="btn r" data-lu=join>Beitreten</button></div>
<p class=luhint>Mit einer 6 kommst du raus. Ohne Figur auf dem Feld hast du 3 Versuche. Wer schlagen kann, muss schlagen.</p></div>`
  }
  const showSetup=()=>{mode='setup';st=demo();ani=[];showOv(setupHTML())};
  function frHTML(room){
    const seats=luSeatsOf(room||LUN.room),inRoom=seats.filter(x=>x.k=='p').map(x=>x.uid),fr=Object.keys(OL.F||{}).filter(u=>!inRoom.includes(u)&&olAllowed(u));
    if(!fr.length)return Object.keys(OL.F||{}).length?'<span class=luhint>Alle deine Freunde sind schon im Raum.</span>':'<span class=luhint>Noch keine Freunde. <button class=mini data-lu=frs>Freunde hinzufügen</button></span>';
    const st_=u=>!OL.P[u]?0:OL.P[u].g?1:2;
    return fr.sort((a,b)=>st_(b)-st_(a)||olNameOf(a).localeCompare(olNameOf(b))).map(u=>{
      const k=st_(u),sent=LUN.inv[u]&&olNow()-LUN.inv[u]<45000,col=['#9ca3af','#f59e0b','#22c55e'][k];
      const btn=k!=1?(sent?'<button class=mini disabled>Eingeladen ✓</button>':`<button class=mini data-lu=inv data-u=${u}>Einladen</button>`):'<button class=mini disabled>Beschäftigt</button>';
      return`<div class=lurow><i style="background:${col}"></i><b>${luHtml(olNameOf(u))}</b>${btn}</div>`}).join('')
  }
  const refreshFr=()=>{const e=$('#lufr');if(e&&mode=='lobby'&&LUN.role=='host'&&LUN.room&&LUN.room.status=='lobby')e.innerHTML=frHTML(LUN.room)};
  window.luFr=refreshFr;
  async function invite(u){
    if(!olCanContact(u))return;
    if(LUN.role!='host'||!LUN.room||LUN.room.status!='lobby'||!u)return;
    if(!OL.F[u]||OL.P[u]?.g){toast(olNameOf(u)+' ist gerade nicht frei.');refreshFr();return}
    try{
      await olWriteInvite(u,{mid:'room:'+LUN.code,code:LUN.code,name:OL.name,game:'ludo',t:0,ts:olTS()});
      LUN.inv[u]=olNow();
      toast('Einladung an '+olNameOf(u)+' gesendet');refreshFr();setTimeout(refreshFr,45500)
    }catch(e){toast(luErr(e))}
  }
  function lobbyHTML(room){
    const seats=luSeatsOf(room),isHost=LUN.role=='host',L=room.cfg||{};
    const rows=seats.map((x,s)=>{
      let lab,ctl='';
      if(x.k=='p'){lab=luHtml(x.name||'Spieler')+(x.uid==room.host?' <small>(Host)</small>':'');if(isHost&&x.uid!=room.host)ctl=`<button class=mini data-lu=sk data-s=${s} data-v=open>Entfernen</button>`}
      else{lab=x.k=='open'?'<em>wartet auf Spieler …</em>':x.k=='cpu'?'Computer':'<span style="opacity:.5">Aus</span>';
        if(isHost&&s>0)ctl=`<div class=seg>${[['open','Offen'],['cpu','Computer'],['off','Aus']].map(([v,l])=>`<button data-lu=sk data-s=${s} data-v=${v} class="${x.k==v?'on':''}">${l}</button>`).join('')}</div>`}
      return`<div class=lurow><i style="background:${LU.COL[s]}"></i><b>${lab}</b>${ctl}</div>`}).join('');
    const nAct=seats.filter(x=>x.k=='p'||x.k=='cpu').length,nOpen=seats.filter(x=>x.k=='open').length;
    const ok=nAct>=2&&!nOpen;
    return`<div class=luwrap><div class=kick>Online-Raum</div><div class=lucode><input id=luroomcode readonly aria-label="Raumcode" value="${LUN.code}" size=20> <button class=mini data-lu=copycode>Kopieren</button></div><p class=luhint>${isHost?'Lade Freunde unten direkt ein – oder sie geben diesen Code unter „Beitreten“ ein.':'Freunde öffnen das Spiel, wählen „Beitreten“ und geben diesen Code ein.'}</p><div class=lusetup>${rows}</div>
${isHost&&nOpen?`<div class=lufrw><b>Freunde einladen</b><div id=lufr>${frHTML(room)}</div></div>`:''}
${isHost?`<div><button class=btn data-lu=start ${ok?'':'disabled'}>Spiel starten</button></div><p class=luhint>${ok?'Alle Plätze sind belegt.':nOpen?'Offene Plätze auf „Computer“ oder „Aus“ stellen, sobald niemand mehr kommt.':'Mindestens 2 Spieler nötig.'}</p>`:'<p class=luhint>Warte auf den Host …</p>'}
<div><button class="btn r" data-lu=leave>Raum verlassen</button></div></div>`
  }
  function endHTML(){
    const med=['🥇','🥈','🥉','4.'],h=st.rk.map((s,i)=>`<div class=lurow style="border-color:${LU.COL[s]}"><i style="background:${LU.COL[s]}"></i><b>${med[i]||i+1+'.'} ${luHtml(st.nm[s])}</b></div>`).join('');
    let b='';
    if(mode=='local')b='<button class=btn data-lu=again>Nochmal spielen</button> <button class="btn r" data-lu=menu>Menü</button>';
    else if(mode=='host')b='<button class=btn data-lu=rematch>Revanche (Lobby)</button> <button class="btn r" data-lu=menu>Beenden</button>';
    else b='<p class=luhint>Warte auf den Host …</p><button class="btn r" data-lu=menu>Verlassen</button>';
    return`<div class=luwrap><div class=kick>Spiel beendet</div><h2 style="color:${LU.COL[st.rk[0]]}">${luHtml(st.nm[st.rk[0]])} gewinnt!</h2><div class=lusetup>${h}</div><div>${b}</div></div>`
  }
  /* ----- Starten ----- */
  function startLocal(){
    const L=S.lu,sp=L.sp.slice();
    if(sp.filter(x=>x!='x').length<2){toast('Mindestens 2 Spieler wählen.');return}
    const nm=[0,1,2,3].map(s=>LU.NAME[s]+(sp[s]=='c'?' (Computer)':''));
    const n=sp.filter(x=>x=='h').length;if(n>1)nm.forEach((x,i)=>{if(sp[i]=='h')nm[i]=LU.NAME[i]});
    mode='local';ani=[];endShown=0;rot=0;
    st=luNew(sp,nm,cfgOf());host=luHostMake(st,onSnap);
    ovHide();onSnap(JSON.parse(JSON.stringify(st)),null);host.start()
  }
  function startHostOnline(room){
    const seats=luSeatsOf(room),sp=seats.map(x=>x.k=='p'?(x.uid==OL.me?'h':'o'):x.k=='cpu'?'c':'x');
    const nm=seats.map((x,i)=>x.k=='p'?x.name:x.k=='cpu'?'Computer '+LU.NAME[i]:LU.NAME[i]);
    mode='host';my=LUN.seat;rot=(3-my+4)%4;ani=[];endShown=0;LUN.lastAct={};
    const cfg=room.cfg||{};
    st=luNew(sp,nm,{force:cfg.force,all:cfg.all,d:cfg.d,np:cfg.np});
    host=luHostMake(st,(snap,ev)=>{onSnap(snap,ev);if(LUN.ref)LUN.ref.child('snap').set(JSON.stringify({snap,ev})).catch(e=>toast(luErr(e)))});
    LUN.ref.update({status:'play'}).catch(e=>toast(luErr(e)));
    ovHide();onSnap(JSON.parse(JSON.stringify(st)),null);
    LUN.ref.child('snap').set(JSON.stringify({snap:st,ev:null}));
    host.start();
    try{for(const u in LUN.inv)OL.db.ref('invites/'+u+'/'+OL.me).remove()}catch(e){}LUN.inv={}
  }
  async function create(){
    if(!await luLogin())return;
    const cfg=cfgOf(),code=luCode(),ref=OL.db.ref('rooms/'+code);
    try{
      await luCreate(code,{host:OL.me,hn:OL.name,ts:olTS(),status:'lobby',game:'ludo',cfg,seats:{0:{k:'p',uid:OL.me,name:OL.name},1:{k:'open'},2:{k:'open'},3:{k:'open'}}});
    }catch(e){toast(luErr(e));return}
    LUN.code=code;LUN.role='host';LUN.seat=0;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.lastAct={};
    mode='lobby';listen()
  }
  async function join(codeArg){
    const code=String(codeArg||(($('#lucode')||{}).value)||'').trim().toUpperCase();
    if(host&&mode!='lobby'){host.stop();host=null}
    if(!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(code)){toast('Bitte den vollständigen Raumcode eingeben.');return false}
    if(!await luLogin())return false;
    try{
      const claim=await luReserve(code,'ludo',4);
      if(!claim)return false;
      const {ref,seat}=claim;
      LUN.code=code;LUN.role='guest';LUN.seat=seat;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.actN=0;
      mode='lobby';listen();
      return true
    }catch(e){toast(luErr(e));return false}
  }
  function listen(){
    LUN.ref.on('value',s=>{
      const v=s.val();if(LUN.left||!LUN.ref)return;luObserveRoom(v);
      if(!v){exit('Der Raum wurde geschlossen.');return}
      const seats=luSeatsOf(v);
      if(v.status!=='play'&&seats.some(x=>x.uid&&x.uid!==OL.me&&OL.BL[x.uid])){exit('Der Raum enthält einen blockierten Spieler.');return}
      if(LUN.role=='guest'){
        const i=seats.findIndex(x=>x.k=='p'&&x.uid==OL.me);
        if(i<0){exit('Du wurdest aus dem Raum entfernt.');return}
        LUN.seat=i;
        if(v.status=='lobby'){if(mode!='lobby'){mode='lobby';st=demo();ani=[]}showOv(lobbyHTML(v));return}
        if(v.status=='play'&&v.snap){
          let o;try{o=JSON.parse(v.snap)}catch(e){return}
          if(mode!='guest'){mode='guest';my=i;rot=(3-my+4)%4;ani=[];endShown=0;ovHide();st=null;LUN.lastSeq=0}
          if(o.snap.seq>LUN.lastSeq){LUN.lastSeq=o.snap.seq;onSnap(o.snap,o.ev)}
        }
      }else{
        if(v.status=='lobby'){
          const fix={};seats.forEach((x,i)=>{if(x.k=='gone')fix['seats/'+i]={k:'open'}});
          if(Object.keys(fix).length){LUN.ref.update(fix);return}
          if(mode!='lobby'){mode='lobby';st=demo();ani=[];if(host){host.stop();host=null}}
          showOv(lobbyHTML(v))
        }else if(v.status=='play'&&host){
          seats.forEach((x,i)=>{if(x.k=='gone')host.gone(i)});
          const a=v.act||{};
          for(const uid in a){let o;try{o=JSON.parse(a[uid])}catch(e){continue}
            if(!(o.n>(LUN.lastAct[uid]||0)))continue;LUN.lastAct[uid]=o.n;
            const si=seats.findIndex(x=>x.k=='p'&&x.uid==uid);if(si>=0)host.act(si,o.a,o.p)}
        }
      }
    },e=>{if(!LUN.left)exit(luErr(e))})
  }
  function exit(msg){LUN.left=1;if(msg)toast(msg);toMenu()}
  /* ----- Klicks in den Overlays ----- */
  function luClick(b){
    const a=b.dataset.lu,v=b.dataset.v,s=b.dataset.s;
    if(a=='seat'){S.lu.sp[+s]=v;save();showOv(setupHTML())}
    else if(a=='diff'){S.d=+v;save();showOv(setupHTML())}
    else if(a=='force'){S.lu.force=+v;save();showOv(setupHTML())}
    else if(a=='all'){S.lu.all=+v;save();showOv(setupHTML())}
    else if(a=='np'){S.lu.np=+v==2?2:4;save();showOv(setupHTML())}
    else if(a=='go')startLocal();
    else if(a=='again')startLocal();
    else if(a=='create')create();
    else if(a=='join')join();
    else if(a=='copycode')luCopyCode();
    else if(a=='inv')invite(b.dataset.u);
    else if(a=='frs')olOpen();
    else if(a=='sk'&&LUN.role=='host'){LUN.ref.child('seats/'+s).set({k:v})}
    else if(a=='start'&&LUN.role=='host'&&LUN.room)startHostOnline(LUN.room);
    else if(a=='rematch'&&LUN.role=='host'){LUN.ref.update({status:'lobby',snap:null,act:null,chat:null})}
    else if(a=='leave'||a=='menu')toMenu()
  }
  /* ----- Eingaben im Spiel ----- */
  const pawnScreen=(s,p)=>{const q=st.pw[s][p],pt=cellP(s,q,p);return pt};
  function click(x,y){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(st.ph=='roll'&&canAct()){
      if(x>500&&y>290)return send('roll');
      return
    }
    if(st.ph=='move'&&canAct()){
      let best=-1,bd=30;
      for(const p of st.lg){
        const a=pawnScreen(st.t,p),mv=luMoves(st,st.t,st.d).find(m=>m.p==p),t=mv?cellP(st.t,mv.to,p):a;
        const d1=Math.hypot(x-a[0],y-a[1]+8),d2=Math.hypot(x-t[0],y-t[1]);
        const d=Math.min(d1,d2);if(d<bd){bd=d;best=p}
      }
      if(best>=0)send('move',best)
    }
  }
  function key(k){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if((k=='Space'||k=='Enter')&&st.ph=='roll'&&canAct())send('roll');
    const m=/^(Digit|Numpad)([1-4])$/.exec(k);
    if(m&&st.ph=='move'&&canAct()){const p=+m[2]-1;if(st.lg.includes(p))send('move',p)}
  }
  /* ----- Zeichnen ----- */
  function wrap(t,w,size){c.font='700 '+size+'px system-ui';const ws=String(t).split(' '),l=[];let cur='';for(const x of ws){if(c.measureText(cur+' '+x).width>w&&cur){l.push(cur);cur=x}else cur=cur?cur+' '+x:x}if(cur)l.push(cur);return l}
  function pawn(x,y,s,lift,hl,label,dim){
    const col=LU.COL[s];
    c.save();c.globalAlpha=dim?.5:1;
    c.fillStyle='#0004';c.beginPath();c.ellipse(x,y+9,12-lift*.15,4.5,0,0,7);c.fill();
    y-=lift;
    if(hl){c.strokeStyle='#fff';c.lineWidth=3;c.globalAlpha=.55+.45*Math.sin(now()/160);c.beginPath();c.ellipse(x,y+9+lift,17,7,0,0,7);c.stroke();c.globalAlpha=1}
    c.fillStyle=col;c.strokeStyle='#0008';c.lineWidth=2;
    c.beginPath();c.moveTo(x-12,y+9);c.quadraticCurveTo(x-10,y-3,x-5,y-4);c.lineTo(x+5,y-4);c.quadraticCurveTo(x+10,y-3,x+12,y+9);c.closePath();c.fill();c.stroke();
    c.beginPath();c.arc(x,y-11,9,0,7);c.fill();c.stroke();
    c.fillStyle='#fff6';c.beginPath();c.ellipse(x-3,y-14,3.2,4.5,-.5,0,7);c.fill();
    if(label){c.fillStyle='#fff';c.font='800 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+2,y+3);c.textBaseline='alphabetic'}
    c.restore()
  }
  function diceDraw(x,y,sz,val,rolling,col){
    c.save();c.translate(x+sz/2,y+sz/2);
    if(rolling)c.rotate(Math.sin(now()/45)*.35);
    c.shadowColor='#0007';c.shadowBlur=14;c.shadowOffsetY=5;rr(-sz/2,-sz/2,sz,sz,sz*.2,'#fbf7ee');c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.roundRect(-sz/2,-sz/2,sz,sz,sz*.2);c.stroke();
    const o=sz*.27,pp={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[val]||[];
    pp.forEach(([a,b])=>circ(a*o,b*o,sz*.085,'#1d2230'));
    c.restore()
  }
  function draw(){
    bg('#232a3d','#12151f');
    const T=now();
    /* Brett */
    rr(X0-12,Y0-12,11*CS+24,11*CS+24,24,'#2b2418');rr(X0-6,Y0-6,11*CS+12,11*CS+12,19,'#f2e3bd');
    const corner=[[0,0],[9,0],[9,9],[0,9]];
    for(let s=0;s<4;s++){
      const [u0,v0]=corner[s],A=P(u0+.05,v0+.05),B=P(u0+1.95,v0+1.95);
      const x=Math.min(A[0],B[0]),y=Math.min(A[1],B[1]),w=Math.abs(A[0]-B[0]),h=Math.abs(A[1]-B[1]);
      c.save();c.globalAlpha=.3;rr(x,y,w,h,18,LU.COL[s]);c.restore();
      c.strokeStyle=LU.COL[s];c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,18);c.stroke()
    }
    // Hausplätze (Position im Eck: Mitte der 2x2-Felder +1.. )
    for(let s=0;s<4;s++)for(let p=0;p<st.pw[s].length;p++){const [x,y]=cellP(s,-1,p);circ(x,y,16,'#ffffffa0');c.strokeStyle=LU.COL[s];c.lineWidth=2;c.beginPath();c.arc(x,y,16,0,7);c.stroke()}
    // Laufbahn
    for(let i=0;i<40;i++){const [x,y]=P(LU.TR[i][0]+.5,LU.TR[i][1]+.5);circ(x,y,15.5,'#fffaf0');c.strokeStyle='#a8926a';c.lineWidth=2;c.beginPath();c.arc(x,y,15.5,0,7);c.stroke()}
    for(let s=0;s<4;s++){
      const [x,y]=P(LU.TR[10*s][0]+.5,LU.TR[10*s][1]+.5);circ(x,y,15.5,LU.COL[s]);c.strokeStyle='#0006';c.lineWidth=2;c.beginPath();c.arc(x,y,15.5,0,7);c.stroke();
      circ(x,y,5,'#fff9');
      for(let k=0;k<4;k++){const [gx,gy]=P(LU.GL[s][k][0]+.5,LU.GL[s][k][1]+.5);circ(gx,gy,15.5,LU.COL[s]+'55');c.strokeStyle=LU.COL[s];c.lineWidth=2.5;c.beginPath();c.arc(gx,gy,15.5,0,7);c.stroke()}
    }
    // Mitte
    const C=P(5.5,5.5);
    for(let s=0;s<4;s++){
      const E=P(LU.GL[s][3][0]+.5,LU.GL[s][3][1]+.5),dx=E[0]-C[0],dy=E[1]-C[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=-uy,py=ux,h=CS*.5;
      c.fillStyle=LU.COL[s];c.beginPath();c.moveTo(C[0],C[1]);c.lineTo(C[0]+(ux+px)*h,C[1]+(uy+py)*h);c.lineTo(C[0]+(ux-px)*h,C[1]+(uy-py)*h);c.closePath();c.fill()
    }
    c.strokeStyle='#0005';c.lineWidth=1.5;c.strokeRect(C[0]-CS/2,C[1]-CS/2,CS,CS);
    /* Ziel-Markierungen (legale Züge) */
    const showHL=st.ph=='move'&&mine(st.t)&&canAct();
    if(showHL){
      for(const p of st.lg){const mv=luMoves(st,st.t,st.d).find(m=>m.p==p);if(!mv)continue;const [x,y]=cellP(st.t,mv.to,p);
        c.save();c.globalAlpha=.5+.3*Math.sin(T/200);c.strokeStyle=LU.COL[st.t];c.lineWidth=4;c.setLineDash([5,5]);c.beginPath();c.arc(x,y,17,0,7);c.stroke();c.restore()}
    }
    /* Figuren */
    ani=ani.filter(a=>T<a.t0+a.dur+20);
    const items=[];
    for(let s=0;s<4;s++){if(st.sp[s]=='x')continue;for(let p=0;p<st.pw[s].length;p++){
      let pos=cellP(s,st.pw[s][p],p),lift=0,top=0;
      const a=ani.find(z=>z.s==s&&z.p==p);
      if(a){
        if(a.k=='walk'){
          const f=Math.max(0,(T-a.t0)/150),i=Math.min(a.pts.length-2,Math.floor(f)),fr=Math.min(1,f-i);
          if(i>a.i){a.i=i;const q=cellP(s,0,p);snd(380+i*25,.04,'triangle')}
          const A=P(a.pts[i][0]+.5,a.pts[i][1]+.5),B=P(a.pts[i+1][0]+.5,a.pts[i+1][1]+.5);
          pos=[A[0]+(B[0]-A[0])*fr,A[1]+(B[1]-A[1])*fr];lift=Math.sin(fr*Math.PI)*9;top=1
        }else{
          const A=P(a.from[0]+.5,a.from[1]+.5),B=P(a.to[0]+.5,a.to[1]+.5),f=Math.max(0,Math.min(1,(T-a.t0)/a.dur));
          if(T<a.t0){pos=A}else{const e=f*f*(3-2*f);pos=[A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e];lift=Math.sin(f*Math.PI)*60;top=1;
            if(f>.97&&!a.b){a.b=1;snd(200,.1,'sawtooth');spark(B[0],B[1],LU.COL[s],8)}}
        }
      }
      items.push({s,p,x:pos[0],y:pos[1],lift,top})
    }}
    items.sort((a,b)=>(a.top-b.top)||(a.y-b.y));
    for(const it of items){
      const hl=showHL&&it.s==st.t&&st.lg.includes(it.p);
      pawn(it.x,it.y,it.s,it.lift,hl,mine(it.s)&&st.ph!='end'&&mode!='setup'?it.p+1:'',false)
    }
    /* Seitenleiste */
    const px=500;
    for(let s=0;s<4;s++){
      const y=18+s*68,on=st.sp[s]!='x',cur=on&&st.t==s&&st.ph!='end'&&mode!='setup';
      c.save();c.globalAlpha=on?1:.35;
      rr(px,y,292,60,12,cur?'#ffffff22':'#ffffff0e');
      if(cur){c.strokeStyle=LU.COL[s];c.lineWidth=3;c.shadowColor=LU.COL[s];c.shadowBlur=S.anim?14:0;c.beginPath();c.roundRect(px,y,292,60,12);c.stroke();c.shadowBlur=0}
      rr(px+10,y+10,8,40,4,LU.COL[s]);
      c.fillStyle='#f8fafc';c.font='700 16px system-ui';c.textAlign='left';c.textBaseline='alphabetic';
      let nmx=on?st.nm[s]:LU.NAME[s]+' – frei';if(c.measureText(nmx).width>180){while(nmx.length>3&&c.measureText(nmx+'…').width>180)nmx=nmx.slice(0,-1);nmx+='…'}
      c.fillText((cur?'▶ ':'')+nmx,px+28,y+25);
      if(on){
        c.font='600 11px system-ui';c.fillStyle='#cbd5e1';
        c.fillText(st.sp[s]=='c'?'Computer':st.sp[s]=='o'?'Online':'Mensch'+(mode!='local'&&s==my?' (du)':''),px+28,y+44);
        for(let p=0;p<st.pw[s].length;p++){const q=st.pw[s][p],cx=px+150+p*22;
          circ(cx,y+40,7,q>=40?LU.COL[s]:q>=0?LU.COL[s]+'88':'#ffffff22');c.strokeStyle=LU.COL[s];c.lineWidth=1.5;c.beginPath();c.arc(cx,y+40,7,0,7);c.stroke()}
        const rk=st.rk.indexOf(s);if(rk>=0){c.font='24px system-ui';c.textAlign='right';c.fillText(['🥇','🥈','🥉','4.'][rk],px+282,y+38)}
      }
      c.restore()
    }
    /* Würfel + Meldung */
    const rolling=T-dice.t<650,dcol=LU.COL[st.t];
    const val=rolling?1+((T/70|0)%6):dv;
    const myTurn=st.ph=='roll'&&mine(st.t)&&canAct()&&mode!='setup';
    if(myTurn){c.save();c.globalAlpha=.4+.3*Math.sin(T/180);rr(px+4,300,112,112,26,dcol);c.restore()}
    diceDraw(px+10,306,100,val,rolling,dcol);
    c.fillStyle='#f8fafc';c.textAlign='left';
    const lines=wrap(st.msg||'',150,15);
    c.font='700 15px system-ui';lines.slice(0,4).forEach((l,i)=>c.fillText(l,px+128,330+i*20));
    c.font='600 11px system-ui';c.fillStyle='#94a3b8';
    c.fillText(myTurn?'Würfel anklicken / Leertaste':showHL?'Figur anklicken / Taste 1–4':'',px+128,330+Math.min(4,lines.length)*20+6);
    if(mode=='setup'||mode=='lobby'){c.fillStyle='#0008';c.fillRect(0,0,W,H)}
  }
  function update(dt){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(st.t!==lastTurn){lastTurn=st.t;if(st.ph!='end')setTb(LU.COL[st.t])}
    if(st.ph=='end'&&!endShown&&!ani.length&&now()-dice.t>800){endShown=1;
      const f=[0,1,2,3].filter(s=>st.sp[s]!='x');snd(520,.2,'triangle');setTimeout(()=>snd(660,.2,'triangle'),200);setTimeout(()=>snd(800,.35,'triangle'),400);
      spark(250,240,LU.COL[st.rk[0]],40);showOv(endHTML())}
  }
  const api={update,draw,click,key,luClick,showSetup,
    chatAnchors(){return Object.fromEntries([0,1,2,3].map(i=>[i,{x:500,y:18+i*68,w:292,h:60,side:'left'}]));},
    canJoin(){return !LUN.ref&&(mode=='setup'||mode=='local')},joinCode(c){return join(c)},
    leave(){window.luFr=null;if(host){host.stop();host=null}LUN.left=1;luCleanup();setTb(null)}};
  return api
}

if(typeof fabrik==='function'&&typeof createFactoryCatalog==='function'&&typeof createFactoryAudio==='function'&&typeof createFactoryDrawing==='function'&&typeof createFactoryCanvasScope==='function'&&typeof FactoryGrid!=='undefined'&&typeof FactoryRuntime!=='undefined'&&typeof FactoryTelemetry!=='undefined'&&typeof createFactoryTransport==='function'&&typeof FactoryLayout!=='undefined')GAMES.push({id:'fabrik',n:'Factory Empire',ic:'🏭',th:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20480%22%3E%3Cdefs%3E%0A%3ClinearGradient%20id%3D%22bg%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23101e2d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23304354%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22steel%22%20x2%3D%22.8%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23c8d8df%22%2F%3E%3Cstop%20offset%3D%22.48%22%20stop-color%3D%22%238298a5%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23364956%22%2F%3E%3C%2FlinearGradient%3E%0A%3ClinearGradient%20id%3D%22amber%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffe5a0%22%2F%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23ffb43d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23bc5819%22%2F%3E%3C%2FlinearGradient%3E%0A%3CradialGradient%20id%3D%22glow%22%3E%3Cstop%20stop-color%3D%22%23ffb54a%22%20stop-opacity%3D%22.34%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ffb54a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%3ClinearGradient%20id%3D%22shade%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2307131e%22%20stop-opacity%3D%22.97%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2307131e%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%0A%3Cpattern%20id%3D%22grid%22%20width%3D%2252%22%20height%3D%2252%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M52%200H0V52%22%20fill%3D%22none%22%20stroke%3D%22%2391b1c0%22%20stroke-opacity%3D%22.15%22%2F%3E%3C%2Fpattern%3E%0A%3Cpattern%20id%3D%22hazard%22%20width%3D%2220%22%20height%3D%2220%22%20patternUnits%3D%22userSpaceOnUse%22%20patternTransform%3D%22rotate(45)%22%3E%3Crect%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23f1b34b%22%2F%3E%3Crect%20x%3D%2210%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%2317232c%22%2F%3E%3C%2Fpattern%3E%0A%3Cg%20id%3D%22crate%22%20stroke%3D%22%2317222b%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M0%200L25%20-12%2052%200%2027%2013Z%22%20fill%3D%22%23e0b577%22%2F%3E%3Cpath%20d%3D%22M0%200V26L27%2039V13Z%22%20fill%3D%22%23a77942%22%2F%3E%3Cpath%20d%3D%22M27%2013L52%200V26L27%2039Z%22%20fill%3D%22%23755235%22%2F%3E%3Cpath%20d%3D%22M11%20-5L38%207M11%206V31M38%207V33%22%20stroke%3D%22%23f3cf92%22%20stroke-width%3D%224%22%20opacity%3D%22.65%22%2F%3E%3C%2Fg%3E%0A%3Cg%20id%3D%22machine%22%20stroke%3D%22%23192b37%22%20stroke-width%3D%222.5%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M0%2010L65%20-20%20128%2010%2064%2042Z%22%20fill%3D%22%23b0c3cb%22%2F%3E%3Cpath%20d%3D%22M0%2010V78L64%20111V42Z%22%20fill%3D%22url(%23steel)%22%2F%3E%3Cpath%20d%3D%22M64%2042L128%2010V78L64%20111Z%22%20fill%3D%22%23425966%22%2F%3E%3Cpath%20d%3D%22M8%2021L56%2045V84L8%2060Z%22%20fill%3D%22%23162d3b%22%2F%3E%3Cpath%20d%3D%22M16%2034L47%2049V69L16%2054Z%22%20fill%3D%22%23284755%22%2F%3E%3Cpath%20d%3D%22M18%2043L45%2056%22%20stroke%3D%22%2361e7db%22%20stroke-width%3D%224%22%2F%3E%3Cpath%20d%3D%22M73%2049L120%2025V43L73%2067Z%22%20fill%3D%22%23253b47%22%2F%3E%3Cpath%20d%3D%22M73%2077L120%2053V69L73%2093Z%22%20fill%3D%22url(%23hazard)%22%2F%3E%3Cpath%20d%3D%22M13%205L65%20-19%20114%205%2065%2029Z%22%20fill%3D%22%23536c7c%22%2F%3E%3Cpath%20d%3D%22M35%205L65%20-9%2094%205%2065%2019Z%22%20fill%3D%22%23142a37%22%2F%3E%3Cpath%20d%3D%22M52%205L65%20-1%2079%205%2065%2012Z%22%20fill%3D%22%2371e4d4%22%20stroke%3D%22none%22%2F%3E%3Ccircle%20cx%3D%2218%22%20cy%3D%2276%22%20r%3D%224%22%20fill%3D%22%23ffb43d%22%2F%3E%3C%2Fg%3E%0A%3Cg%20id%3D%22belt%22%3E%3Cpath%20d%3D%22M0%200L290%200%20321%2020%2031%2020Z%22%20fill%3D%22%23101b24%22%20stroke%3D%22%236a8493%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M31%2020H321V30H31Z%22%20fill%3D%22%23526573%22%2F%3E%3Cpath%20d%3D%22M0%200L31%2020V30L0%2010Z%22%20fill%3D%22%2332444f%22%2F%3E%3Cpath%20d%3D%22M5%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M20%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M35%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M50%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M65%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M80%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M95%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M110%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M125%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M140%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M155%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M170%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M185%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M200%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M215%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M230%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M245%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M260%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M275%202l27%2016%22%20stroke%3D%22%23627888%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%200H290M31%2020H321%22%20stroke%3D%22%23b2c2c9%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M115%2010h40l-8%20-5m8%205-8%205%22%20stroke%3D%22%23ffbb4a%22%20stroke-width%3D%222.5%22%20fill%3D%22none%22%2F%3E%3C%2Fg%3E%0A%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22480%22%20fill%3D%22url(%23bg)%22%2F%3E%0A%3Cpath%20d%3D%22M0%200H800V250L0%20335Z%22%20fill%3D%22%23263948%22%2F%3E%3Cg%20stroke%3D%22%2342596a%22%20stroke-width%3D%223%22%3E%3Cpath%20d%3D%22M0%20180L400%2060%20800%20180M0%20235L400%20113%20800%20235M80%200V285M250%200V255M550%200V255M720%200V285%22%2F%3E%3C%2Fg%3E%0A%3Cg%20fill%3D%22%231b3546%22%20stroke%3D%22%23718b99%22%20stroke-width%3D%223%22%3E%3Cpath%20d%3D%22M20%20115L155%2078V170L20%20207Z%22%2F%3E%3Cpath%20d%3D%22M174%2072L305%2036V128L174%20164Z%22%2F%3E%3Cpath%20d%3D%22M495%2036L626%2072V164L495%20128Z%22%2F%3E%3Cpath%20d%3D%22M645%2078L780%20115V207L645%20170Z%22%2F%3E%3C%2Fg%3E%0A%3Cg%20stroke%3D%22%239fd3df%22%20opacity%3D%22.45%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M85%2098V189M239%2055V145M560%2055V145M710%2098V189%22%2F%3E%3C%2Fg%3E%0A%3Cpath%20d%3D%22M0%20285L400%20170%20800%20285V480H0Z%22%20fill%3D%22%23344753%22%2F%3E%3Cpath%20d%3D%22M0%20285L400%20170%20800%20285V480H0Z%22%20fill%3D%22url(%23grid)%22%2F%3E%0A%3Cg%20stroke%3D%22%23c7a663%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20opacity%3D%22.7%22%3E%3Cpath%20d%3D%22M0%20384L400%20231%20800%20384M0%20429L400%20276%20800%20429%22%2F%3E%3C%2Fg%3E%0A%3Cellipse%20cx%3D%22470%22%20cy%3D%22329%22%20rx%3D%22315%22%20ry%3D%22125%22%20fill%3D%22url(%23glow)%22%2F%3E%0A%3C!--%20Bunker%20access%20behind%20the%20production%20hall%20--%3E%0A%3Cg%20transform%3D%22translate(565%20163)%22%3E%3Cpath%20d%3D%22M0%2025L74%200%20143%2026V113L0%2095Z%22%20fill%3D%22%23172630%22%20stroke%3D%22%237a8e98%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M17%2033L75%2014%20125%2033V91L17%2079Z%22%20fill%3D%22%23364e59%22%20stroke%3D%22%23526b78%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M48%2029L75%2020%20101%2030V87L48%2082Z%22%20fill%3D%22%23101e28%22%2F%3E%3Cpath%20d%3D%22M48%2053L101%2056%22%20stroke%3D%22%23ffb43d%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M18%2091L125%20104%22%20stroke%3D%22url(%23hazard)%22%20stroke-width%3D%228%22%2F%3E%3Ctext%20x%3D%2272%22%20y%3D%228%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20fill%3D%22%23d3e1e7%22%20text-anchor%3D%22middle%22%3EBUNKER%3C%2Ftext%3E%3C%2Fg%3E%0A%3C!--%20Production%20cells%2C%20connected%20conveyor%20lines%20--%3E%0A%3Cg%20transform%3D%22translate(83%20205)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(400%20252)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(49%20341)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(363%20386)%22%3E%3Cuse%20href%3D%22%23belt%22%2F%3E%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(113%20162)%20scale(.78)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(290%20197)%20scale(.95)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(465%20220)%20scale(.9)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(165%20293)%20scale(1.07)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(414%20322)%20scale(1.12)%22%3E%3Cuse%20href%3D%22%23machine%22%2F%3E%3C%2Fg%3E%0A%3Cg%20transform%3D%22translate(49%20292)%20scale(.7)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(226%20230)%20scale(.55)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(360%20252)%20scale(.65)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(592%20271)%20scale(.7)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(91%20328)%20scale(.8)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(316%20335)%20scale(.8)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(573%20371)%20scale(.9)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(646%20364)%20scale(1.1)%22%3E%3Cuse%20href%3D%22%23crate%22%2F%3E%3C%2Fg%3E%0A%3C!--%20Mechanical%20overhead%20gantry%20and%20industrial%20arm%20--%3E%0A%3Cpath%20d%3D%22M17%20259V148L156%20105%20290%20148V222%22%20fill%3D%22none%22%20stroke%3D%22%2319242d%22%20stroke-width%3D%2219%22%2F%3E%3Cpath%20d%3D%22M17%20259V148L156%20105%20290%20148V222%22%20fill%3D%22none%22%20stroke%3D%22%23d39b44%22%20stroke-width%3D%2211%22%2F%3E%3Cpath%20d%3D%22M156%20105V172%22%20stroke%3D%22%23c8d3d9%22%20stroke-width%3D%225%22%2F%3E%3Cpath%20d%3D%22M141%20170H171V185L161%20194M141%20185L151%20194%22%20stroke%3D%22%23d0dce0%22%20stroke-width%3D%224%22%20fill%3D%22none%22%2F%3E%0A%3Cg%20transform%3D%22translate(674%20290)%22%20stroke%3D%22%2322343f%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cellipse%20cx%3D%220%22%20cy%3D%2291%22%20rx%3D%2238%22%20ry%3D%2213%22%20fill%3D%22%2314232c%22%2F%3E%3Cpath%20d%3D%22M-23%2061H23V88H-23Z%22%20fill%3D%22url(%23steel)%22%2F%3E%3Cpath%20d%3D%22M-12%2064L-5%2015%2012%208%2020%2026%209%2068Z%22%20fill%3D%22url(%23amber)%22%2F%3E%3Ccircle%20cx%3D%224%22%20cy%3D%2217%22%20r%3D%2213%22%20fill%3D%22%23b6c5cb%22%2F%3E%3Cpath%20d%3D%22M4%2017L-52%20-9%20-60%206%20-3%2034Z%22%20fill%3D%22url(%23amber)%22%2F%3E%3Ccircle%20cx%3D%22-56%22%20cy%3D%22-1%22%20r%3D%2210%22%20fill%3D%22%23b6c5cb%22%2F%3E%3Cpath%20d%3D%22M-56%204V36M-67%2037L-65%2049M-45%2037L-47%2049%22%20fill%3D%22none%22%20stroke%3D%22%23d5e2e7%22%20stroke-width%3D%225%22%2F%3E%3C%2Fg%3E%0A%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22800%22%20height%3D%22202%22%20fill%3D%22url(%23shade)%22%2F%3E%3Cpath%20d%3D%22M0%200H800V12H0Z%22%20fill%3D%22url(%23hazard)%22%2F%3E%3Cg%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%3E%3Ctext%20x%3D%22400%22%20y%3D%2282%22%20font-size%3D%2260%22%20font-weight%3D%22900%22%20letter-spacing%3D%225%22%20fill%3D%22%2309131a%22%20stroke%3D%22%2309131a%22%20stroke-width%3D%227%22%20paint-order%3D%22stroke%22%3EFACTORY%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%2282%22%20font-size%3D%2260%22%20font-weight%3D%22900%22%20letter-spacing%3D%225%22%20fill%3D%22%23edf4f5%22%3EFACTORY%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22136%22%20font-size%3D%2257%22%20font-weight%3D%22900%22%20letter-spacing%3D%2211%22%20fill%3D%22url(%23amber)%22%20stroke%3D%22%23111b24%22%20stroke-width%3D%222%22%20paint-order%3D%22stroke%22%3EEMPIRE%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22163%22%20font-size%3D%2211%22%20font-weight%3D%22bold%22%20letter-spacing%3D%223%22%20fill%3D%22%23c5d7df%22%3EBUILD%20%E2%80%A2%20AUTOMATE%20%E2%80%A2%20EXPAND%3C%2Ftext%3E%3C%2Fg%3E%3Cpath%20d%3D%22M82%20145H206M594%20145H718%22%20stroke%3D%22%23edae4a%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%20476H800%22%20stroke%3D%22%23e8ab46%22%20stroke-width%3D%228%22%2F%3E%3C%2Fsvg%3E',d:'Baue aus einer Garage einen Industriekonzern – und einen Bunker für die Menschheit: Hallen, Produktionsketten, Splitter, Engpässe und eine Story.',cat:'Idle',solo:true,h:'Ziehen = Kamera · Mausrad / Pinch = Zoom · unten Maschinen wählen und tippen · Bewegen & Löschen unten links · 🏭 Hallen und 📖 Bunker oben',sub:'Solo · Idle-Tycoon · Cloud-Speicher',mk:fabrik});
RULES.fabrik='Ziel: Baue einen Bunker für die gesamte Menschheit – in sieben Phasen mit schweren Quests, einer sehr großzügigen Frist und ohne Strafen. Neue Produktlinien schaltest du durch den Kauf von Hallen frei. Baue eine Produktionslinie: Das Holzlager liefert Rohholz, Förderbänder bringen es zu Säge, Formmaschine, Montage, Lackierstation und Verpackung. Der Versand verkauft automatisch zu festen Stückpreisen. Unter „Verkauf“ findest du Preise, Stückzahlen, Erlöse und Aufträge. Die Engpassanzeige oben zeigt, wo du upgraden solltest. Dein Spielstand läuft bis zu 8 Stunden offline weiter.';
GAMES.push({id:'ludo',n:'Mensch ärgere dich nicht',ic:'\ud83c\udfb2',d:'Würfeln, ziehen, rauswerfen: 2–4 Spieler, auch online.',cat:'Geschick',h:'Würfeln und mit allen vier Figuren ins Ziel kommen',sub:'2–4 Spieler · Computer · Online',mk:luMk});
RULES.ludo='Jeder hat vier Figuren (in den Spieleinstellungen auch nur zwei für kürzere Runden). Mit einer 6 kommt eine Figur aufs Startfeld; nach jeder 6 würfelst du nochmal. Ohne Figur auf dem Feld hast du drei Versuche. Wer auf ein besetztes Feld zieht, schmeißt die Figur raus – das ist freiwillig, du darfst den anderen auch verschonen (Computer schlagen meistens). Bei einer 6 darfst du wählen: rauskommen oder mit einer Figur ziehen. Rauskommen geht nicht, solange eine eigene Figur auf dem Startfeld steht. Im Zielhaus wird nicht gesprungen, du brauchst die genaue Augenzahl. Wer zuerst alle vier Figuren im Ziel hat, gewinnt.';
ICON.maumau=GI(`<rect x="6" y="9" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(-12 16 24)"/><rect x="20" y="9" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(10 30 24)"/><path d="M31 17c-3-4-8 0-5 5l5 5 5-5c3-5-2-9-5-5z" fill="${Rd}" stroke="none" transform="rotate(10 30 24)"/>`);
NM.maumau=['Mau-Mau','Das Kartenspiel für 2–10 Spieler, auch online.'];
ICON.sudoku=GI(`<rect x="5" y="5" width="38" height="38" rx="5" fill="${Wh}"/><path d="M17.7 5v38M30.3 5v38M5 17.7h38M5 30.3h38" stroke-width="1.6"/><text x="11.3" y="15.3" text-anchor="middle" font-size="11" font-weight="800" fill="${Bl}" stroke="none" style="font-family:system-ui">5</text><text x="24" y="27.9" text-anchor="middle" font-size="11" font-weight="800" fill="${Ik}" stroke="none" style="font-family:system-ui">3</text><text x="36.7" y="40.5" text-anchor="middle" font-size="11" font-weight="800" fill="${Rd}" stroke="none" style="font-family:system-ui">9</text>`);
NM.sudoku=['Sudoku','Allein auf Bestzeit oder abwechselnd im Duell – knifflige Felder bringen mehr Punkte.'];
const ROOMG=['ludo','maumau','poker','blackjack','fabrik','nereid'];
GAMES.push({id:'nereid',n:'Abyss Protocol',ic:'◈',th:'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20480%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22sea%22%20x2%3D%22.3%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23167c91%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23031522%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22floor%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2327495a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2307121e%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22metal%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23e0e8e8%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23839ba5%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23344a59%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22light%22%3E%3Cstop%20stop-color%3D%22%2363f4ff%22%20stop-opacity%3D%22.45%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2363f4ff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3Cg%20id%3D%22bot%22%20stroke%3D%22%23091923%22%20stroke-width%3D%225%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M-39%2018L-54%2042-48%2064-35%2060-31%2039M39%2018L54%2042%2048%2064%2035%2060%2031%2039%22%20fill%3D%22url(%23metal)%22%2F%3E%3Cpath%20d%3D%22M-28%2056L-31%2083-10%2083-6%2060M28%2056L31%2083%2010%2083%206%2060%22%20fill%3D%22%23526875%22%2F%3E%3Crect%20x%3D%22-34%22%20y%3D%226%22%20width%3D%2268%22%20height%3D%2257%22%20rx%3D%2213%22%20fill%3D%22url(%23metal)%22%2F%3E%3Cpath%20d%3D%22M-26%2034H26L19%2048H-19Z%22%20fill%3D%22currentColor%22%2F%3E%3Crect%20x%3D%22-46%22%20y%3D%22-42%22%20width%3D%2292%22%20height%3D%2261%22%20rx%3D%2218%22%20fill%3D%22url(%23metal)%22%2F%3E%3Crect%20x%3D%22-37%22%20y%3D%22-33%22%20width%3D%2274%22%20height%3D%2240%22%20rx%3D%2212%22%20fill%3D%22%23081e2a%22%2F%3E%3Cpath%20d%3D%22M-17%20-23V-7M17%20-23V-7%22%20stroke%3D%22currentColor%22%20stroke-width%3D%229%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M28%20-42L35%20-57%22%20stroke%3D%22%23849da9%22%2F%3E%3Ccircle%20cx%3D%2235%22%20cy%3D%22-57%22%20r%3D%224%22%20fill%3D%22currentColor%22%20stroke%3D%22none%22%2F%3E%3C%2Fg%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22%23071521%22%20d%3D%22M0%200H800V480H0Z%22%2F%3E%3Cpath%20fill%3D%22url(%23sea)%22%20d%3D%22M90%2025H710V310H90Z%22%2F%3E%3Cg%20fill%3D%22%2380efff%22%20opacity%3D%22.12%22%3E%3Cpath%20d%3D%22M140%200H220L410%20310H330Z%22%2F%3E%3Cpath%20d%3D%22M380%200H430L510%20310H465Z%22%2F%3E%3Cpath%20d%3D%22M620%200H650L610%20310H560Z%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23062b3b%22%20opacity%3D%22.8%22%3E%3Cpath%20d%3D%22M480%20145Q550%2090%20630%20135L670%20112%20657%20151%20675%20176%20628%20160Q550%20190%20480%20145Z%22%2F%3E%3Cpath%20d%3D%22M150%20240Q190%20208%20225%20235L250%20222%20243%20249%20225%20245Q180%20260%20150%20240Z%22%2F%3E%3C%2Fg%3E%3Cg%20stroke%3D%22%23162d3c%22%20stroke-width%3D%2213%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M90%2025H710V310H90ZM295%2025V310M505%2025V310M90%20195H710%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%200H90V310L0%20390ZM800%200H710V310L800%20390Z%22%20fill%3D%22%23172c39%22%2F%3E%3Cpath%20d%3D%22M0%20390L90%20310H710L800%20390V480H0Z%22%20fill%3D%22url(%23floor)%22%2F%3E%3Cg%20stroke%3D%22%2345606b%22%20opacity%3D%22.6%22%3E%3Cpath%20d%3D%22M0%20440H800M45%20360H755M160%20310L40%20480M320%20310L280%20480M480%20310L520%20480M640%20310L760%20480%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%2018H800M12%20295L78%20250M788%20295L722%20250%22%20stroke%3D%22%2307131d%22%20stroke-width%3D%2218%22%2F%3E%3Cpath%20d%3D%22M20%2028H180M620%2028H780%22%20stroke%3D%22%23b6f5ff%22%20stroke-width%3D%225%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22338%22%20rx%3D%22260%22%20ry%3D%22105%22%20fill%3D%22url(%23light)%22%2F%3E%3Cg%20transform%3D%22translate(580%20305)%20scale(.83)%22%20color%3D%22%23f5c66e%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(420%20300)%20scale(1.15)%22%20color%3D%22%2368e4db%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(690%20340)%20scale(.65)%22%20color%3D%22%23aeb5ff%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(115%20365)%20rotate(-12)%20scale(1.55)%22%20color%3D%22%23f05b61%22%3E%3Cuse%20href%3D%22%23bot%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M0%200H800V175H0Z%22%20fill%3D%22%2303111e%22%20opacity%3D%22.55%22%2F%3E%3Cg%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%3E%3Ctext%20x%3D%22400%22%20y%3D%2293%22%20font-size%3D%2267%22%20font-weight%3D%22900%22%20letter-spacing%3D%229%22%20fill%3D%22%23effaff%22%3EABYSS%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22132%22%20font-size%3D%2225%22%20font-weight%3D%22700%22%20letter-spacing%3D%2212%22%20fill%3D%22%2368e4db%22%3EPROTOCOL%3C%2Ftext%3E%3Ctext%20x%3D%22400%22%20y%3D%22158%22%20font-size%3D%2211%22%20letter-spacing%3D%223%22%20fill%3D%22%23b5d6df%22%3ETRUST%20NO%20SIGNAL%3C%2Ftext%3E%3C%2Fg%3E%3Cpath%20d%3D%22M110%20124H215M585%20124H690%22%20stroke%3D%22%2368e4db%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E',d:'Social Deduction auf einer versunkenen Forschungsstation: Aufgaben, geheime Rollen, Systemalarme und Abstimmungen.',cat:'Strategie',sub:'4–10 Teilnehmer · Online · Bot-Training',solo:true,mk:nereidGame,h:'WASD / Pfeile oder Touch-Joystick · E Aufgabe · R Melden · M Karte · F Sonderaktion'});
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

/* ===== Mau-Mau: 2–10 Spieler, lokal gegen Computer oder online (Host berechnet, Hände bleiben privat) =====
   52 Karten (2 bis Ass). 6 = Richtungswechsel, 7 = nächster zieht 2 (weitergeben mit einer 7), 8 = nächster setzt aus, Bube = Farbe wünschen (auch auf Bube), Ass = normale Karte.
   15 s pro Zug (sonst Strafkarte). Erst legen, dann innerhalb von 3 s „Mau“ (vorletzte Karte, 1 Strafkarte) bzw. „Mau Mau“ (letzte Karte, 2 Strafkarten) rufen. */
const MM_HAND_SIZE=7,MM_DEAL_MS=1500;
const MMN=10,MMS=[0,1,2,3,4,5,6,7,8,9],MMC=['#e0533d','#3a7bd5','#3f9b4f','#f2c94c','#9b59b6','#e67e22','#16a5a5','#e75480','#8d6e63','#7f8c8d'];
const mmSeats=room=>MMS.map(i=>(room&&room.seats&&room.seats[i])||{k:'off'});
const mmShuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mmDeck=k=>{const d=[];for(let q=0;q<k;q++)for(let s=0;s<4;s++)for(let r=0;r<=12;r++)d.push(s*13+r);return mmShuf(d)};
/* Darf Karte c auf den Stapel? st = öffentlicher Zustand (top, suit, pend, dr), hand = Hand des Spielers, drc = soeben gezogene Karte */
function mmOK(st,hand,c,drc){
  const r=cdR(c),s=cdS(c);
  if(st.dr&&c!==drc)return false;
  if(st.pend>0)return r==5;
  if(r==9)return true;
  return s==st.suit||r==cdR(st.top)
}
function mmNew(sp,nm,cfg,seq0,rn){
  const act=MMS.filter(s=>sp[s]!='x'),nd=act.length<=4?1:act.length<=7?2:3,deck=mmDeck(nd),H=MMS.map(()=>[]);
  const topAt=deck.findLastIndex(card=>[7,8,10,11].includes(cdR(card)));
  const [top]=deck.splice(topAt,1);
  for(let k=0;k<MM_HAND_SIZE;k++)for(const s of act)H[s].push(deck.pop());
  const st={seq:seq0|0,rn:rn|0,sp:sp.slice(),nm:nm.slice(),hu:sp.map(x=>x=='h'||x=='o'?1:0),n:H.map(h=>h.length),t:act[Math.random()*act.length|0],top,suit:cdS(top),pend:0,dr:0,nd,mau:MMS.map(()=>0),mm:MMS.map(()=>0),fin:[],gu:MMS.map(()=>0),lf:MMS.map(()=>0),ab:0,aft:0,dir:1,cw:-1,ck:0,tl:-1,cwl:-1,dk:deck.length,dcn:0,ph:'play',msg:'',rk:[],rm:MMS.map(()=>0),cfg:{d:cfg.d|0,mau:cfg.mau?1:0}};
  st.msg=st.nm[st.t]+' beginnt';
  return{st,H,deck,disc:[]}
}
/* Host: Spielablauf. emit(snapshot, event) nach jeder Änderung; hooks.onRematch(sitze) wenn alle über die Revanche entschieden haben.
   Es wird bis zum letzten Platz gespielt: Wer keine Karten mehr hat, ist fertig (st.fin = Reihenfolge) und schaut zu. Die Runde endet, wenn nur noch einer übrig ist
   oder alle noch spielenden Menschen „Aufgeben“ (st.gu) gewählt haben.
   Zeitlimit: 15 s pro Zug für Menschen (st.tl = Restzeit in ms), danach +1 Strafkarte und der Nächste ist dran.
   Mau/Mau Mau: erst die Karte legen, dann hat der Spieler 3 s (st.cw = Spieler im Zeitfenster, st.ck = Restkarten 1/0), sonst 1 bzw. 2 Strafkarten. */
function mmHostMake(G,emit,hooks){
  const st=G.st,H=G.H;let deck=G.deck,disc=G.disc,drc=-1,tm=null,tmo=null,tmb=null,rmT=null,stopped=0,rmDone=0,botOnly=0,dlT=0,cwEnd=0,cwCalled=0,pc=null;
  const TURN=15000,CALL=3000;
  const pn=H.map(h=>h.length);
  const later=(f,ms)=>{clearTimeout(tm);tm=setTimeout(()=>{if(!stopped&&st.ph!='end')f()},ms)};
  const out=ev=>{
    st.n=H.map(h=>h.length);st.dk=deck.length;st.dcn=disc.length;
    for(let s=0;s<MMN;s++){const l=H[s].length;
      if(l>=3||!l||l>pn[s])st.mau[s]=0;
      pn[s]=l}
    st.tl=dlT?Math.max(0,dlT-Date.now()):-1;
    st.cwl=st.cw>=0?Math.max(0,cwEnd-Date.now()):-1;
    st.seq++;emit(JSON.parse(JSON.stringify(st)),ev||null)
  };
  const nm=s=>st.nm[s];
  const isFin=s=>st.fin.includes(s);
  const live=s=>st.sp[s]!='x'&&!isFin(s);
  const lives=()=>MMS.filter(live);
  /* nächster Spieler in Spielrichtung (st.dir) */
  const nextOf=s=>{let n=s;for(let i=0;i<MMN;i++){n=(n+st.dir+MMN)%MMN;if(live(n))return n}return s};
  /* noch spielende Menschen (Computer-Plätze und ausgestiegene Spieler zählen nicht) */
  const actH=()=>lives().filter(s=>st.hu[s]&&st.sp[s]!='c');
  /* sind nur noch Computer im Spiel, läuft es schneller ab */
  const tt=ms=>actH().length?ms:Math.round(ms*.5);
  const human=s=>!!st.hu[s]&&st.sp[s]!='c';
  const disarm=()=>{clearTimeout(tmo);tmo=null;dlT=0};
  const arm=s=>{disarm();if(human(s)&&st.ph=='play'){dlT=Date.now()+TURN;tmo=setTimeout(()=>timeout(s),TURN)}};
  const drawN=(s,n)=>{let got=0;for(let i=0;i<n;i++){if(!deck.length&&disc.length){deck=mmShuf(disc);disc=[]}if(!deck.length)break;H[s].push(deck.pop());got++}return got};
  const ok=(s,c)=>mmOK(st,H[s],c,drc);
  const legalOf=s=>H[s].filter(c=>ok(s,c));
  const wishOf=(s,c)=>{const cnt=[0,0,0,0];H[s].forEach(x=>{if(x!==c)cnt[cdS(x)]++});let b=0;for(let i=1;i<4;i++)if(cnt[i]>cnt[b]||(cnt[i]==cnt[b]&&Math.random()<.5))b=i;return b};
  function pick(s,lg){
    const d=st.cfg.d,hand=H[s];if(d==0)return lg[Math.random()*lg.length|0];
    const nx=nextOf(s),nn=H[nx].length,cnt=[0,0,0,0];hand.forEach(c=>cnt[cdS(c)]++);
    let best=lg[0],bs=-1e9;
    for(const c of lg){
      const r=cdR(c),su=cdS(c);let sc=Math.random()*(d==1?5:1.5);
      sc+=cnt[su]*1.2;
      if(hand.some(x=>x!==c&&cdR(x)==r))sc+=1.5;
      if(r==5)sc+=nn<=3?9:3;
      if(r==6)sc+=nn<=2?8:2;
      if(r==4)sc+=nn<=2?4:1;
      if(r==9)sc+=hand.length<=1?12:hand.length<=3?2:-7;
      if(st.pend>0)sc+=50;
      if(sc>bs){bs=sc;best=c}
    }
    return best
  }
  function prompt(){
    if(stopped||st.ph!='play'||chkAbort())return;const s=st.t;
    if(st.sp[s]=='c')later(()=>bot(s),tt(650+Math.random()*750+(st.cfg.d==0?350:0)))
  }
  function bot(s){
    if(stopped||st.ph!='play'||st.t!=s)return;
    if(!actH().length&&++botOnly>700){endGame(1,null);return}
    const lg=legalOf(s);
    if(!lg.length){if(st.dr)endTurn(s);else draw(s);return}
    const c=pick(s,lg);play(s,c,cdR(c)==9?(st.cfg.d==0?Math.random()*4|0:wishOf(s,c)):-1)
  }
  /* Computer rufen „Mau“/„Mau Mau“ meist nach 0,5–1,4 s – manchmal vergessen sie es */
  function botCallSched(s){
    clearTimeout(tmb);if(st.sp[s]!='c')return;
    if(Math.random()<([.6,.88,1][st.cfg.d]??1))tmb=setTimeout(()=>{if(!stopped)doCall(s)},tt(450+Math.random()*900))
  }
  function doCall(s){
    if(!pc||pc.s!=s||!pc.need||cwCalled||st.ph!='anim')return;
    cwCalled=1;clearTimeout(tmb);st.cw=-1;
    if(st.ck==1)st.mau[s]=1;
    out({k:st.ck==1?'mau':'maumau',s});
    if(pc.base)later(settle,tt(350))
  }
  function play(s,c,w){
    disarm();
    const h=H[s];h.splice(h.indexOf(c),1);
    disc.push(st.top);st.top=c;const r=cdR(c);
    st.suit=r==9?(w>=0&&w<4?w:wishOf(s,c)):cdS(c);
    st.dr=0;drc=-1;st.aft=0;
    const ev={k:'play',s,c,w:r==9?st.suit:-1,pe:r==5?st.pend+2:0};
    if(r==5)st.pend+=2;
    /* vorletzte Karte → „Mau“ (1 Karte übrig), letzte Karte → „Mau Mau“ (0 Karten) – gerufen wird NACH dem Legen */
    const need=!!st.cfg.mau&&h.length<=1;
    pc={s,r,need,base:0};cwCalled=0;st.ck=h.length;
    if(need){st.cw=s;cwEnd=Date.now()+tt(CALL);botCallSched(s)}else st.cw=-1;
    st.ph='anim';st.msg=nm(s)+' legt '+cdName(c)+(r==9?' und wünscht '+CD.SN[st.suit]:'')+(need?' – „'+(h.length?'Mau':'Mau Mau')+'“ rufen!':'');
    out(ev);
    later(()=>{if(pc)pc.base=1;settle()},tt(r==9?950:800))
  }
  /* Nach der Karten-Animation: ggf. auf den Ruf warten, sonst Strafe, dann weiter */
  function settle(){
    const p=pc;if(!p)return;
    if(p.need&&!cwCalled&&Date.now()<cwEnd-30){p.base=1;later(settle,cwEnd-Date.now());return}
    clearTimeout(tmb);pc=null;st.cw=-1;
    const s=p.s,r=p.r;
    if(p.need&&!cwCalled){
      const g=drawN(s,st.ck==1?1:2);
      st.msg=nm(s)+' hat „'+(st.ck==1?'Mau':'Mau Mau')+'“ vergessen: +'+g+(g==1?' Karte':' Karten');
      out({k:'draw',s,n:g,pen:1});
      later(()=>complete(s,r),tt(700+g*160))
    }
    else complete(s,r)
  }
  /* Hat der Spieler keine Karten mehr (und ggf. „Mau Mau“ gerufen), ist er fertig – danach geht es weiter */
  function complete(s,r){
    if(!H[s].length){
      st.fin.push(s);const ev={k:'fin',s,fin:st.fin.length};
      if(lives().length<=1){endGame(0,ev);return}
      st.msg=nm(s)+' ist fertig (Platz '+st.fin.length+')';out(ev);
      later(()=>step(s,r),tt(600));return
    }
    step(s,r)
  }
  function step(s,r){
    let t,ev=null;
    if(r==4){
      /* 6 = Richtungswechsel; zu zweit darf der Spieler nochmal */
      st.dir=-st.dir;ev={k:'rev',s};
      if(lives().length==2&&live(s)){t=s;st.msg=nm(s)+' dreht um und ist nochmal dran'}
      else{t=nextOf(s);st.msg='Richtungswechsel: '+nm(t)+' ist dran'}
    }
    else if(r==6){const sk=nextOf(s);t=nextOf(sk);st.msg=nm(sk)+' setzt aus';ev={k:'skip',s:sk}}
    else{t=nextOf(s);st.msg=nm(t)+(st.pend?': +'+st.pend+' ziehen oder eine 7 legen':' ist dran')}
    st.t=t;st.ph='play';arm(t);out(ev);prompt()
  }
  function draw(s){
    if(st.ph!='play'||st.t!=s||st.dr)return;
    disarm();
    if(st.pend>0){
      /* 7 abbekommen: Karten ziehen – danach ist man trotzdem noch mit einem vollen Zug dran */
      const sv=st.pend/2,g=drawN(s,st.pend);st.pend=0;st.ph='anim';st.msg=nm(s)+' zieht '+g+' Karten – danach voller Zug';out({k:'draw',s,n:g,sv:sv});
      later(()=>{st.ph='play';st.aft=1;st.msg=nm(s)+' ist noch einmal ganz normal dran';arm(s);out();prompt()},tt(650+g*150));return
    }
    const g=drawN(s,1);st.aft=0;
    if(!g){st.ph='anim';st.msg='Der Stapel ist leer';out();later(()=>endTurn(s),tt(800));return}
    drc=H[s][H[s].length-1];st.ph='anim';
    if(ok(s,drc)){st.dr=1;st.msg=nm(s)+' zieht – die Karte passt';out({k:'draw',s,n:1});later(()=>{st.ph='play';arm(s);out();prompt()},tt(560))}
    else{st.msg=nm(s)+' zieht eine Karte';out({k:'draw',s,n:1});later(()=>endTurn(s),tt(800))}
  }
  function endTurn(s){
    disarm();st.dr=0;drc=-1;st.aft=0;st.t=nextOf(s);st.ph='play';arm(st.t);
    st.msg=nm(st.t)+(st.pend?': +'+st.pend+' ziehen oder eine 7 legen':' ist dran');out();prompt()
  }
  /* Zeit abgelaufen: Strafkarte (zusätzlich zu offenen 7er-Karten), dann ist der Nächste dran */
  function timeout(s){
    tmo=null;
    if(stopped||st.ph!='play'||st.t!=s)return;
    dlT=0;
    const sv=st.pend/2;let g=0;
    if(st.pend>0){g+=drawN(s,st.pend);st.pend=0}
    g+=drawN(s,1);
    st.dr=0;drc=-1;st.aft=0;st.ph='anim';
    st.msg=nm(s)+' war zu langsam: +'+g+(g==1?' Karte':' Karten');
    out({k:'draw',s,n:g,pen:1,sv:sv});
    later(()=>endTurn(s),tt(700+g*150))
  }
  /* Runde beenden: ab=1 → abgebrochen (alle haben aufgegeben), sonst ist nur noch einer übrig. Rangfolge: erst die Fertigen, dann die übrigen nach Restkarten. */
  function endGame(ab,ev){
    clearTimeout(tm);clearTimeout(tmb);disarm();pc=null;st.cw=-1;
    const rest=lives().sort((a,b)=>H[a].length-H[b].length||a-b);
    st.rk=st.fin.concat(rest);st.ab=ab?1:0;st.ph='end';st.dr=0;drc=-1;
    st.msg=ab?'Runde abgebrochen':nm(st.rk[0])+' gewinnt!';
    st.rm=MMS.map(x=>st.hu[x]?(st.sp[x]=='c'||st.lf[x]?2:0):1);
    out(ev);
    if(hooks&&hooks.onRematch){rmT=setTimeout(()=>{if(!stopped)rmCheck(1)},60000);rmCheck()}
  }
  /* Sind alle noch spielenden Menschen auf „Aufgeben“, wird abgebrochen (erst ab dem ersten Sieger) */
  function chkAbort(){
    if(st.ph=='end'||!st.fin.length)return false;
    const a=actH();
    if(a.length&&a.every(s=>st.gu[s])){endGame(1,{k:'abort'});return true}
    return false
  }
  const humans=()=>MMS.filter(s=>st.hu[s]&&st.sp[s]!='x');
  function rmCheck(force){
    if(rmDone||!hooks||!hooks.onRematch)return;
    const hs=humans();
    if(force||hs.every(s=>st.rm[s])){rmDone=1;clearTimeout(rmT);hooks.onRematch(hs.filter(s=>st.rm[s]==1))}
  }
  return{
    start(dealMs){
      const begin=()=>{st.ph='play';st.msg=nm(st.t)+' beginnt';arm(st.t);out();prompt()};
      if(!dealMs){begin();return}
      st.ph='deal';st.msg='Karten werden ausgeteilt …';out({k:'start'});later(begin,dealMs)
    },
    act(seat,a,p,w){
      if(stopped)return;
      if(st.ph=='end'){
        if((a=='rematch'||a=='leave')&&st.hu[seat]&&!st.rm[seat]){st.rm[seat]=a=='rematch'?1:2;out();rmCheck()}
        return
      }
      if(a=='giveup'){
        if(st.fin.length&&st.hu[seat]&&st.sp[seat]!='c'&&live(seat)){st.gu[seat]=st.gu[seat]?0:1;out({k:'gu',s:seat});chkAbort()}
        return
      }
      if(a=='mau'||a=='maumau'){doCall(seat);return}
      if(st.ph!='play'||seat!==st.t||st.sp[seat]=='c')return;
      if(a=='play'){if(!H[seat].includes(p)||!ok(seat,p))return;clearTimeout(tm);play(seat,p,w|0);return}
      if(a=='draw'){clearTimeout(tm);draw(seat);return}
      if(a=='pass'&&st.dr){clearTimeout(tm);endTurn(seat)}
    },
    gone(s){
      if(st.ph=='end'){if(st.hu[s]&&st.rm[s]!=2){st.rm[s]=2;out();rmCheck()}return}
      if(st.sp[s]!='o')return;
      /* schon fertiger Zuschauer verlässt die Gruppe: einfach merken */
      if(isFin(s)){if(!st.lf[s]){st.lf[s]=1;out()}return}
      st.sp[s]='c';st.nm[s]=st.nm[s]+' (Bot)';st.gu[s]=0;
      if(st.t==s)disarm();
      out();
      if(chkAbort())return;
      if(pc&&pc.s==s&&pc.need&&!cwCalled)botCallSched(s);
      if(st.t==s&&st.ph=='play')later(()=>bot(s),900)
    },
    hand:s=>H[s].slice(),
    dr:s=>s==st.t&&st.dr?drc:-1,
    stop(){stopped=1;clearTimeout(tm);clearTimeout(tmo);clearTimeout(tmb);clearTimeout(rmT)}
  }
}

function mmMk(){
  let ulS=0,ulV=0,ulBolts=[],ulBurst=[],ulP=[],ulShk=0,ulLast=0,st=null,mode='setup',host=null,my=0,myH=[],myDr=-1,ani=[],pile=[],dTop=0,endShown=0,rmSig='',lastTurn=-1,flash={},shake={},wishFor=-1,lastPlay=null,dlT=0,cwT=0,hsent={};
  const DXc=340,PXc=430,PYc=176,PW=78,HW=84,HY=352;
  let dealStart=0,handRound=null;
  const animateDeal=()=>S.anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sortH=h=>h.slice().sort((a,b)=>a-b);
  const demo=()=>{
    const G=mmNew(MMS.map((_,i)=>i<4?(i?'c':'h'):'x'),['Du','Computer 1','Computer 2','Computer 3',...MMS.slice(4).map(i=>'Platz '+(i+1))],{d:1,mau:1},0,0);
    G.st.t=0;G.st.msg='Mau-Mau';myH=sortH(G.H[0]);myDr=-1;
    pile=[{c:G.deck[0],rot:-.22,dx:-6,dy:4},{c:G.deck[1],rot:.17,dx:5,dy:-3},{c:G.st.top,rot:.04,dx:0,dy:0}];dTop=G.st.top;
    return G.st
  };
  st=demo();
  const mine=s=>(mode=='local'||mode=='host'||mode=='guest')&&s==my;
  const myTurn=()=>!!st&&mine(st.t)&&st.ph=='play';
  const inGame=()=>mode=='local'||mode=='host'||mode=='guest';
  const amFin=()=>!!st&&inGame()&&st.fin.includes(my);
  /* „Aufgeben“-Knopf: erst nach dem ersten Sieger, nur für Menschen, die noch spielen */
  const canGU=()=>!!st&&inGame()&&st.ph!='end'&&st.fin.length>0&&!amFin()&&st.sp[my]!='x'&&st.sp[my]!='c'&&wishFor<0;
  const guBtn=()=>canGU()?{x:660,y:300,w:132,h:26}:null;
  const guInfo=()=>{const a=MMS.filter(q=>st.sp[q]!='x'&&st.hu[q]&&st.sp[q]!='c'&&!st.fin.includes(q));return[a.filter(q=>st.gu[q]).length,a.length]};
  const leaveBtn=()=>{const others=MMS.some(q=>q!=my&&st.sp[q]!='x'&&st.hu[q]&&st.sp[q]!='c'&&!st.fin.includes(q));return{x:320,y:414,w:160,h:32,others,t:mode=='host'&&others?'Raum schließen':mode=='guest'?'Gruppe verlassen':'Zum Menü'}};
  const ok=c=>mmOK(st,myH,c,myDr);
  const actSeats=()=>MMS.filter(x=>st.sp[x]!='x');
  /* Platz am Tisch: 0 unten (ich), 1 links, 2 oben, 3 rechts */
  const posOf=s=>{const a=actSeats(),n=a.length,i=a.indexOf(s),j=Math.max(0,a.indexOf(my));return({1:[0],2:[0,2],3:[0,1,3],4:[0,1,2,3]}[n]||[0,1,2,3])[(i-j+n)%n]};
  const handLay=h=>{const n=h.length,sp=n>1?Math.min(HW*.74,(724-HW)/(n-1)):0,x0=400-(sp*(n-1)+HW)/2;return h.map((c,i)=>({c,x:x0+i*sp,y:HY,w:HW,vis:i<n-1?sp:HW}))};
  /* Gegner als Kacheln oben (1 oder 2 Reihen), passt für 1–9 Gegner */
  const TILE_H=50;
  function tiles(){
    const opp=actSeats(),j=Math.max(0,opp.indexOf(my)),o=[];
    for(let i=1;i<opp.length;i++)o.push(opp[(j+i)%opp.length]);
    const k=o.length,rows=k>5?2:1,per=rows==2?Math.ceil(k/2):k,R={};
    o.forEach((s,i)=>{const row=i<per?0:1,cnt=row==0?per:k-per,idx=row==0?i:i-per,w=Math.min(176,(780-(cnt-1)*8)/cnt);R[s]={x:400-(cnt*w+(cnt-1)*8)/2+idx*(w+8),y:6+row*(TILE_H+6),w,h:TILE_H}});
    return R
  }
  const anchor=s=>{if(s==my)return[400,410];const t=tiles()[s];return t?[t.x+t.w/2,t.y+t.h/2]:[400,40]};
  /* ----- Zustand empfangen ----- */
  const syncMine=()=>{if(host){myH=sortH(host.hand(my));myDr=host.dr(my)}};
  function onSnap(snap,ev){
    snap.rk=snap.rk||[];snap.rm=snap.rm||MMS.map(()=>0);snap.fin=snap.fin||[];snap.gu=snap.gu||MMS.map(()=>0);snap.mm=snap.mm||MMS.map(()=>0);snap.lf=snap.lf||MMS.map(()=>0);
    const first=!st||mode=='setup'||!st.seq||st.rn!==snap.rn,jump=!!st&&snap.seq>st.seq+1;
    let from=null;
    if(ev&&ev.k=='play'&&ev.s==my&&!first&&!jump){const i=myH.indexOf(ev.c),L=handLay(myH);from=i>=0?L[i]:(lastPlay&&lastPlay.c==ev.c?lastPlay.p:null)}
    if(snap.ph==='deal'&&(!st||st.ph!=='deal'||st.rn!==snap.rn))dealStart=now();
    st=snap;syncMine();
    dlT=st.tl>=0?now()+st.tl:0;cwT=st.cwl>=0?now()+st.cwl:0;
    if(first||jump){ulS=ulV=st.pend/2;ulBolts=[];ulBurst=[];ulP=[];ani=[];dTop=st.top;pile=[{c:st.top,rot:rnd(-.12,.12),dx:0,dy:0}];flash={};wishFor=-1}
    else if(ev){
      const T=now();
      if(ev.k=='play'){
        const an=anchor(ev.s);
        const sx=from?from.x+from.w/2:an[0],sy=from?from.y+from.w*.7:an[1],sw=from?from.w:ev.s==my?HW:30,rot=0;
        const e={k:'play',c:ev.c,x0:sx,y0:sy,w0:sw,x1:PXc,y1:PYc,w1:PW,r0:rot,r1:rnd(-.16,.16),t0:T,dur:430,done(){dTop=ev.c;pile.push({c:ev.c,rot:e.r1,dx:rnd(-4,4),dy:rnd(-3,3)});if(pile.length>5)pile.shift();snd(520+(ev.c%13)*8,.05,'triangle');if(ev.w>=0){flash.wish={t:now(),s:ev.w}}if(ev.fin){flash[ev.s]={t:now(),txt:'Fertig · Platz '+ev.fin};snd(660,.12,'triangle');setTimeout(()=>snd(880,.22,'triangle'),130)}if(ev.pe)ultiHit(ev.pe/2)}};
        ani.push(e)
      }else if(ev.k=='draw'){
        const an=anchor(ev.s);
        if(ev.sv)ultiPay(ev.sv,an,ev.n);
        for(let i=0;i<Math.min(ev.n,6);i++)ani.push({k:'draw',c:-1,x0:DXc,y0:PYc,w0:PW,x1:an[0],y1:an[1],w1:ev.s==my?HW:30,r0:0,r1:0,t0:T+i*130,dur:380,done(){snd(260,.03,'square')}});
        if(ev.pen)flash[ev.s]={t:T,txt:'+'+ev.n+' Strafe'}
      }else if(ev.k=='mau'){flash[ev.s]={t:T,txt:'MAU!'};snd(660,.12,'triangle')}
      else if(ev.k=='maumau'){flash[ev.s]={t:T,txt:'MAU MAU!'};snd(660,.12,'triangle');setTimeout(()=>snd(790,.16,'triangle'),120)}
      else if(ev.k=='rev'){flash[ev.s]={t:T,txt:'Richtungswechsel'};snd(420,.1,'triangle')}
      else if(ev.k=='fin'){flash[ev.s]={t:T,txt:'Fertig · Platz '+ev.fin};snd(660,.12,'triangle');setTimeout(()=>snd(880,.22,'triangle'),130)}
      else if(ev.k=='skip'){flash[ev.s]={t:T,txt:'setzt aus'};snd(200,.12,'sawtooth')}
    }
    if(st.ph=='end')wishFor=-1;
    if(st.ph!='end'&&endShown){endShown=0;rmSig='';ovHide()}
  }
  const hostEmit=(snap,ev)=>{pushHands(snap);onSnap(snap,ev);if(LUN.ref)LUN.ref.child('snap').set(JSON.stringify({snap,ev})).catch(e=>toast(luErr(e)))};
  function pushHands(snap){
    if(mode!='host'||!LUN.ref||!host||!LUN.room)return;const seats=mmSeats(LUN.room);
    for(let s=0;s<MMN;s++){
      if(snap.sp[s]!='o')continue;const u=seats[s].uid;if(!u)continue;
      const str=JSON.stringify({h:host.hand(s),dr:host.dr(s),rn:snap.rn});
      if(hsent[u]!==str){hsent[u]=str;OL.db.ref('hands/'+LUN.code+'/'+u).set(str).catch(e=>toast(luErr(e)))}
    }
  }
  const send=(a,p,w)=>{
    if(mode=='guest'){LUN.actN++;LUN.ref.child('act/'+OL.me).set(JSON.stringify({n:LUN.actN,a,p:p|0,w:w==null?-1:w})).catch(e=>toast(luErr(e)))}
    else if(host)host.act(my,a,p,w)
  };
  /* ----- Overlays ----- */
  const ovHide=()=>{$('#ov').style.display='none'};
  const diffTxt=['Einfach','Normal','Schwer'];
  function setupHTML(){
    const M=S.mm,sg=(cls,arr,cur)=>arr.map(([v,l])=>`<button data-lu=${cls} data-v="${v}" class="${cur==v?'on':''}">${l}</button>`).join('');
    return`<div class=luwrap><h2>Mau-Mau</h2><div class=lusetup>
<div class=lurow><b>Computer-Gegner</b><div class=seg>${sg('mn',[1,2,3,4,5,6,7,8,9].map(v=>[v,v]),M.n)}</div></div>
<div class=lurow><b>Stärke</b><div class=seg>${sg('diff',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],S.d)}</div></div>
<div class=lurow><b>„Mau“ rufen</b><div class=seg>${sg('mauopt',[[1,'Pflicht'],[0,'Aus']],M.mau)}</div></div></div>
<div><button class=btn data-lu=go>Spiel starten</button> <button class=mini data-lu=poker>Poker spielen</button></div>
<div class=luon><b>🌐 Online</b><button class=btn data-lu=create>Raum erstellen</button><input id=lucode maxlength=20 placeholder="RAUMCODE" autocomplete=off autocapitalize=characters><button class="btn r" data-lu=join>Beitreten</button></div>
<p class=luhint>Passende Farbe oder Zahl legen. 6: Richtungswechsel · 7: nächster zieht 2 (mit einer 7 weitergeben) und ist danach trotzdem noch voll dran · 8: nächster setzt aus · Bube: auch auf Bube, neue Farbe wünschen · 15 s pro Zug · Nach dem Legen der vorletzten Karte „Mau“, nach der letzten „Mau Mau“ rufen (3 s Zeit)! Gespielt wird bis zum letzten Platz.</p></div>`
  }
  const showSetup=()=>{mode='setup';st=demo();ani=[];showOv(setupHTML())};
  function frHTML(room){
    const seats=mmSeats(room||LUN.room),inRoom=seats.filter(x=>x.k=='p').map(x=>x.uid),fr=Object.keys(OL.F||{}).filter(u=>!inRoom.includes(u)&&olAllowed(u));
    if(!fr.length)return Object.keys(OL.F||{}).length?'<span class=luhint>Alle deine Freunde sind schon im Raum.</span>':'<span class=luhint>Noch keine Freunde. <button class=mini data-lu=frs>Freunde hinzufügen</button></span>';
    const st_=u=>!OL.P[u]?0:OL.P[u].g?1:2;
    return fr.sort((a,b)=>st_(b)-st_(a)||olNameOf(a).localeCompare(olNameOf(b))).map(u=>{
      const k=st_(u),sent=LUN.inv[u]&&olNow()-LUN.inv[u]<45000,col=['#9ca3af','#f59e0b','#22c55e'][k];
      const btn=k!=1?(sent?'<button class=mini disabled>Eingeladen ✓</button>':`<button class=mini data-lu=inv data-u=${u}>Einladen</button>`):'<button class=mini disabled>Beschäftigt</button>';
      return`<div class=lurow><i style="background:${col}"></i><b>${luHtml(olNameOf(u))}</b>${btn}</div>`}).join('')
  }
  const refreshFr=()=>{const e=$('#lufr');if(e&&mode=='lobby'&&LUN.role=='host'&&LUN.room&&LUN.room.status=='lobby')e.innerHTML=frHTML(LUN.room)};
  window.luFr=refreshFr;
  async function invite(u){
    if(!olCanContact(u))return;
    if(LUN.role!='host'||!LUN.room||LUN.room.status!='lobby'||!u)return;
    if(!OL.F[u]||OL.P[u]?.g){toast(olNameOf(u)+' ist gerade nicht frei.');refreshFr();return}
    try{
      await olWriteInvite(u,{mid:'room:'+LUN.code,code:LUN.code,name:OL.name,game:'maumau',t:0,ts:olTS()});
      LUN.inv[u]=olNow();
      toast('Einladung an '+olNameOf(u)+' gesendet');refreshFr();setTimeout(refreshFr,45500)
    }catch(e){toast(luErr(e))}
  }
  function lobbyHTML(room){
    const seats=mmSeats(room),isHost=LUN.role=='host',L=room.cfg||{};
    const rows=seats.map((x,s)=>{
      let lab,ctl='';
      if(x.k=='p'){lab=luHtml(x.name||'Spieler')+(x.uid==room.host?' <small>(Host)</small>':'');if(isHost&&x.uid!=room.host)ctl=`<button class=mini data-lu=sk data-s=${s} data-v=open>Entfernen</button>`}
      else{lab=x.k=='open'?'<em>wartet auf Spieler …</em>':x.k=='cpu'?'Computer':'<span style="opacity:.5">Aus</span>';
        if(isHost&&s>0)ctl=`<div class=seg>${[['open','Offen'],['cpu','Computer'],['off','Aus']].map(([v,l])=>`<button data-lu=sk data-s=${s} data-v=${v} class="${x.k==v?'on':''}">${l}</button>`).join('')}</div>`}
      return`<div class=lurow><i style="background:${MMC[s]}"></i><b>${lab}</b>${ctl}</div>`}).join('');
    const nAct=seats.filter(x=>x.k=='p'||x.k=='cpu').length,nOpen=seats.filter(x=>x.k=='open').length;
    const ok=nAct>=2&&!nOpen;
    return`<div class=luwrap><div class=kick>Mau-Mau · Online-Raum</div><div class=lucode><input id=luroomcode readonly aria-label="Raumcode" value="${LUN.code}" size=20> <button class=mini data-lu=copycode>Kopieren</button></div><p class=luhint>${isHost?'Lade Freunde unten direkt ein – oder sie geben diesen Code unter „Beitreten“ ein.':'Freunde öffnen Mau-Mau, wählen „Beitreten“ und geben diesen Code ein.'}</p><div class=lusetup style="max-height:38vh;overflow:auto">${rows}</div>
<p class=luhint>Computer: ${diffTxt[L.d|0]||'Normal'} · „Mau“ rufen: ${L.mau?'Pflicht':'aus'}</p>
${isHost&&nOpen?`<div class=lufrw><b>Freunde einladen</b><div id=lufr>${frHTML(room)}</div></div>`:''}
${isHost?`<div><button class=btn data-lu=start ${ok?'':'disabled'}>Spiel starten</button></div><p class=luhint>${ok?'Alle Plätze sind belegt.':nOpen?'Offene Plätze auf „Computer“ oder „Aus“ stellen, sobald niemand mehr kommt.':'Mindestens 2 Spieler nötig.'}</p>`:'<p class=luhint>Warte auf den Host …</p>'}
<div><button class="btn r" data-lu=leave>Raum verlassen</button></div></div>`
  }
  function endHTML(){
    const med=['🥇','🥈','🥉'],online=mode=='host'||mode=='guest',w=st.rk[0];
    const h=st.rk.map((s,i)=>{
      let tag='';
      if(online&&st.hu[s]){tag=st.rm[s]==1?'<small style="color:#4ade80">✓ bereit</small>':st.rm[s]==2?'<small style="opacity:.6">'+(st.lf&&st.lf[s]?'hat die Gruppe verlassen':'verlässt den Raum')+'</small>':'<small style="opacity:.7">überlegt …</small>'}
      const inf=st.fin.includes(s)?'alle abgelegt':st.n[s]+(st.n[s]==1?' Karte':' Karten')+' übrig';
      return`<div class=lurow style="border-color:${MMC[s]}"><i style="background:${MMC[s]}"></i><b>${med[i]||i+1+'.'} ${luHtml(st.nm[s])}</b><span class=luhint style="margin:0">${inf}</span>${tag}</div>`}).join('');
    let b='';
    if(mode=='local')b='<button class=btn data-lu=again>Nochmal spielen</button> <button class="btn r" data-lu=menu>Menü</button>';
    else if(st.rm[my]==0)b='<button class=btn data-lu=rm>Bereit fürs nächste Spiel</button> <button class="btn r" data-lu=menu>'+(mode=='host'?'Beenden':'Verlassen')+'</button><p class=luhint>Nur wer bereit ist, bleibt in der Gruppe – alle anderen verlassen den Raum.</p>';
    else b='<p class=luhint>Du bist bereit – warte auf die anderen …</p><button class="btn r" data-lu=menu>Verlassen</button>';
    return`<div class=luwrap><div class=kick>${st.ab?'Runde abgebrochen':'Runde beendet'}</div><h2 style="color:${MMC[w]}">${w==my&&mode!='setup'?'Du gewinnst!':luHtml(st.nm[w])+' gewinnt!'}</h2><p class=luhint style="margin:0 0 6px">Endstand${st.ab?' · alle haben aufgegeben':''}</p><div class=lusetup style="max-height:38vh;overflow:auto">${h}</div><div>${b}</div></div>`
  }
  /* ----- Starten ----- */
  function launch(G,emitFn){
    ani=[];endShown=0;rmSig='';wishFor=-1;hsent={};st=null;
    host=mmHostMake(G,emitFn,mode=='host'?{onRematch:doRematch}:null);
    ovHide();host.start(mode==='host'||animateDeal()?MM_DEAL_MS:0)
  }
  function startLocal(){
    const M=S.mm,n=Math.max(1,Math.min(9,M.n|0)),sp=MMS.map((_,i)=>i?'x':'h'),nm=MMS.map((_,i)=>i?'Platz '+(i+1):(OL&&OL.name)||'Du');
    for(let i=1;i<=n;i++){sp[i]='c';nm[i]='Computer '+i}
    const d=S.d==3?Math.max(0,Math.min(2,Math.round(adEff()+rnd(-.4,.4)))):S.d;
    mode='local';my=0;
    launch(mmNew(sp,nm,{d,mau:M.mau},0,0),onSnap)
  }
  function startHostOnline(room){
    const seats=mmSeats(room),sp=seats.map(x=>x.k=='p'?(x.uid==OL.me?'h':'o'):x.k=='cpu'?'c':'x');
    const nm=seats.map((x,i)=>x.k=='p'?x.name:x.k=='cpu'?'Computer '+(i+1):'Platz '+(i+1));
    const cfg=room.cfg||{};
    mode='host';my=LUN.seat;LUN.lastAct={};
    LUN.ref.update({status:'play'}).catch(e=>toast(luErr(e)));
    launch(mmNew(sp,nm,{d:cfg.d,mau:cfg.mau},1,0),hostEmit);
    try{for(const u in LUN.inv)OL.db.ref('invites/'+u+'/'+OL.me).remove()}catch(e){}LUN.inv={}
  }
  /* Revanche: alle, die zugestimmt haben (plus Computer-Plätze), spielen weiter; die anderen fliegen aus dem Raum */
  function doRematch(yes){
    if(mode!='host'||!host||!st||!LUN.room)return;
    const prev=st,seats=mmSeats(LUN.room);
    if(!yes.includes(my))yes=yes.concat(my);
    const sp=MMS.map(s=>prev.hu[s]?(yes.includes(s)?(s==my?'h':'o'):'x'):(prev.sp[s]=='c'?'c':'x'));
    if(sp.filter(x=>x!='x').length<2){const f=sp.findIndex(x=>x=='x');if(f>=0)sp[f]='c'}
    const nm=MMS.map(s=>sp[s]=='h'||sp[s]=='o'?(seats[s].name||'Spieler '+(s+1)):sp[s]=='c'?'Computer '+(s+1):'Platz '+(s+1));
    const upd={};
    for(let s=0;s<MMN;s++){const k=sp[s]=='x'?'off':sp[s]=='c'?'cpu':'p';if(k!='p'&&seats[s].k!=k)upd['seats/'+s]={k}}
    const cfg=prev.cfg;host.stop();
    const run=()=>launch(mmNew(sp,nm,cfg,prev.seq+5,prev.rn+1),hostEmit);
    if(Object.keys(upd).length)LUN.ref.update(upd).then(run,e=>toast(luErr(e)));else run()
  }
  async function create(){
    if(!await luLogin())return;
    const M=S.mm,cfg={d:S.d==3?Math.max(0,Math.min(2,Math.round(adEff()))):S.d,mau:M.mau},code=luCode(),ref=OL.db.ref('rooms/'+code);
    try{
      await luCreate(code,{host:OL.me,hn:OL.name,ts:olTS(),status:'lobby',game:'maumau',cfg,seats:Object.fromEntries(MMS.map(i=>[i,i?{k:i<4?'open':'off'}:{k:'p',uid:OL.me,name:OL.name}]))});
    }catch(e){toast(luErr(e));return}
    LUN.code=code;LUN.role='host';LUN.seat=0;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.lastAct={};
    mode='lobby';listen()
  }
  async function join(codeArg){
    const code=String(codeArg||(($('#lucode')||{}).value)||'').trim().toUpperCase();
    if(host&&mode!='lobby'){host.stop();host=null}
    if(!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(code)){toast('Bitte den vollständigen Raumcode eingeben.');return false}
    if(!await luLogin())return false;
    try{
      const claim=await luReserve(code,'maumau',10);
      if(!claim)return false;
      const {ref,seat}=claim;
      LUN.code=code;LUN.role='guest';LUN.seat=seat;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.actN=0;
      mode='lobby';listen();
      return true
    }catch(e){toast(luErr(e));return false}
  }
  function listen(){
    LUN.ref.on('value',s=>{
      const v=s.val();if(LUN.left||!LUN.ref)return;luObserveRoom(v);
      if(!v){exit('Der Raum wurde geschlossen.');return}
      const seats=mmSeats(v);
      if(v.status!=='play'&&seats.some(x=>x.uid&&x.uid!==OL.me&&OL.BL[x.uid])){exit('Der Raum enthält einen blockierten Spieler.');return}
      if(LUN.role=='guest'){
        const i=seats.findIndex(x=>x.k=='p'&&x.uid==OL.me);
        if(i<0){exit(st&&st.ph=='end'&&mode=='guest'?'Du bist nicht mehr in der Gruppe, weil du keine Revanche gewählt hast.':'Du wurdest aus dem Raum entfernt.');return}
        LUN.seat=i;
        if(v.status=='lobby'){if(mode!='lobby'){mode='lobby';st=demo();ani=[]}showOv(lobbyHTML(v));return}
        if(v.status=='play'&&v.snap){
          let o;try{o=JSON.parse(v.snap)}catch(e){return}
          if(mode!='guest'){
            mode='guest';my=i;ani=[];endShown=0;ovHide();st=null;LUN.lastSeq=0;myH=[];myDr=-1;handRound=null;
            LUN.hr=OL.db.ref('hands/'+LUN.code+'/'+OL.me);
            LUN.hr.on('value',hs=>{const t=hs.val();if(!t)return;try{const q=JSON.parse(t);myH=sortH(q.h||[]);myDr=q.dr==null?-1:q.dr;handRound=q.rn??null}catch(e){}},e=>{if(!LUN.left)toast(luErr(e))})
          }
          if(o.snap.seq>LUN.lastSeq){LUN.lastSeq=o.snap.seq;onSnap(o.snap,o.ev)}
        }
      }else{
        if(v.status=='lobby'){
          const fix={};seats.forEach((x,i)=>{if(x.k=='gone')fix['seats/'+i]={k:'open'}});
          if(Object.keys(fix).length){LUN.ref.update(fix);return}
          if(mode!='lobby'){mode='lobby';st=demo();ani=[];if(host){host.stop();host=null}}
          showOv(lobbyHTML(v))
        }else if(v.status=='play'&&host){
          seats.forEach((x,i)=>{if(x.k=='gone')host.gone(i)});
          const a=v.act||{};
          for(const uid in a){let o;try{o=JSON.parse(a[uid])}catch(e){continue}
            if(!(o.n>(LUN.lastAct[uid]||0)))continue;LUN.lastAct[uid]=o.n;
            const si=seats.findIndex(x=>x.k=='p'&&x.uid==uid);if(si>=0)host.act(si,o.a,o.p,o.w)}
        }
      }
    },e=>{if(!LUN.left)exit(luErr(e))})
  }
  function exit(msg){LUN.left=1;if(msg)toast(msg);toMenu()}
  /* ----- Klicks in den Overlays ----- */
  function luClick(b){
    const a=b.dataset.lu,v=b.dataset.v,s=b.dataset.s;
    if(a=='poker'&&mode==='setup'){api.leave();start('poker')}
    else if(a=='mn'){S.mm.n=+v;save();showOv(setupHTML())}
    else if(a=='diff'){S.d=+v;save();showOv(setupHTML())}
    else if(a=='mauopt'){S.mm.mau=+v;save();showOv(setupHTML())}
    else if(a=='go'||a=='again')startLocal();
    else if(a=='create')create();
    else if(a=='join')join();
    else if(a=='copycode')luCopyCode();
    else if(a=='inv')invite(b.dataset.u);
    else if(a=='frs')olOpen();
    else if(a=='sk'&&LUN.role=='host'){LUN.ref.child('seats/'+s).set({k:v})}
    else if(a=='start'&&LUN.role=='host'&&LUN.room)startHostOnline(LUN.room);
    else if(a=='rm'){send('rematch')}
    else if(a=='leave'||a=='menu')toMenu()
  }
  /* ----- Eingaben im Spiel ----- */
  const btns=()=>{
    const o=[];
    if(mode=='setup')return o;
    /* „Mau“/„Mau Mau“ wird nach dem Legen gerufen (3 s Zeit) */
    if(st.cw===my)o.push({a:'mau',t:st.ck==1?'Mau!':'Mau Mau!',w:st.ck==1?116:150,hot:1,call:1});
    if(myTurn()&&st.dr&&myDr>=0)o.push({a:'pass',t:'Behalten',w:124});
    const tot=o.reduce((x,q)=>x+q.w+14,-14);let x=400-tot/2;o.forEach(q=>{q.x=x;q.y=302;q.h=36;x+=q.w+14});return o
  };
  function playSent(c,w){lastPlay={c,p:handLay(myH).find(q=>q.c==c)};send('play',c,w)}
  function tapCard(q){
    if(!ok(q.c)){snd(150,.08,'sawtooth');shake[q.c]=now();return}
    if(cdR(q.c)==9){wishFor=q.c;return}
    playSent(q.c,-1)
  }
  function click(x,y){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if(wishFor>=0){const i=[0,1,2,3].findIndex(k=>Math.hypot(x-(250+k*100),y-PYc)<40);const c=wishFor;wishFor=-1;if(i>=0)playSent(c,i);return}
    if(amFin()){const lb=leaveBtn();if(x>=lb.x&&x<=lb.x+lb.w&&y>=lb.y&&y<=lb.y+lb.h)toMenu();return}
    {const g=guBtn();if(g&&x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h){send('giveup');return}}
    for(const b of btns())if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){send(b.a);return}
    if(!myTurn())return;
    if(Math.abs(x-DXc)<PW/2+6&&Math.abs(y-PYc)<PW*.7+6){
      if(st.dr){toast('Du hast schon gezogen – lege die Karte oder wähle „Behalten“.');return}
      send('draw');return
    }
    const L=handLay(myH);
    for(let i=L.length-1;i>=0;i--){const q=L[i];if(x>=q.x&&x<=q.x+q.vis&&y>=q.y-16&&y<=q.y+HW*1.4){tapCard(q);return}}
  }
  function key(k){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if(k=='KeyM'&&st.cw===my){send('mau');return}
    if(!myTurn())return;
    if(k=='Space'||k=='Enter'){if(!st.dr)send('draw');else send('pass')}
    else{const m=/^(Digit|Numpad)([1-9])$/.exec(k);if(m){const q=handLay(myH)[+m[2]-1];if(q)tapCard(q)}}
  }
  /* ----- Zeichnen ----- */
  const fitText=(t,w,size,wt)=>{c.font=(wt||700)+' '+size+'px system-ui';while(size>10&&c.measureText(t).width>w){size--;c.font=(wt||700)+' '+size+'px system-ui'}};
  /* Spieler-Kachel: Name (eigene Zeile, passt sich an), darunter Mini-Kartenfächer und Anzahl */
  function tile(t,s,n=st.n[s]){
    const on=st.sp[s]!='x',cur=on&&st.t==s&&st.ph!=='end'&&st.ph!=='deal'&&mode!='setup',x=t.x,y=t.y,w=t.w,h=t.h,fp=st.fin.indexOf(s),bds=[];
    if(st.mm&&st.mm[s]&&n==1)bds.push(['MAU MAU',58,'#ff9f1c']);else if(st.mau&&st.mau[s]&&fp<0)bds.push(['MAU',36,'#ffd24a']);
    if(st.gu&&st.gu[s]&&fp<0)bds.push(['AUFGABE',56,'#e6e9f2']);
    const mw=bds.reduce((q,b)=>q+b[1]+4,0);
    c.save();if(fp>=0)c.globalAlpha=.75;rr(x,y,w,h,12,cur?'#ffffff2e':'#0000004d');
    if(cur){c.strokeStyle=MMC[s];c.lineWidth=2.5;c.shadowColor=MMC[s];c.shadowBlur=S.anim?10:0;c.beginPath();c.roundRect(x,y,w,h,12);c.stroke();c.shadowBlur=0}
    circ(x+12,y+14,5,MMC[s]);
    c.fillStyle='#f4f7f2';c.textAlign='left';c.textBaseline='middle';
    const nmx=st.nm[s]||'';fitText(nmx,w-30-mw,13);c.fillText(nmx,x+23,y+14.5);
    if(fp>=0){c.font='800 13px system-ui';c.fillStyle='#ffd24a';c.textAlign='left';c.fillText((['🥇','🥈','🥉'][fp]||'🏁')+' Platz '+(fp+1)+' · fertig'+(st.lf&&st.lf[s]?' · weg':''),x+9,y+36)}
    else{
      const m=Math.min(n,6),sp=m>1?Math.min(7,(w*.45-18)/(m-1)):0;
      for(let i=0;i<m;i++)drawCard(x+9+i*sp,y+25,17,-1,{sh:0});
      c.textAlign='right';c.font='700 12px system-ui';c.fillStyle=n<=1?'#ffd24a':'#cfe0d8';c.fillText(n+(n==1?' Karte':' Karten'),x+w-9,y+36)
    }
    let bx=x+w-6;for(const[tx,bw,col]of bds){bx-=bw;rr(bx,y+5,bw,17,8,col);c.fillStyle='#3a2a00';c.textAlign='center';c.font='800 10px system-ui';c.fillText(tx,bx+bw/2,y+14);bx-=4}
    const f=flash[s];if(f&&f.txt&&now()-f.t<1500){const a=Math.min(1,(1500-(now()-f.t))/500);c.globalAlpha=a;rr(x+4,y+h/2-11,w-8,22,11,'#000c');c.fillStyle='#ffd24a';c.textAlign='center';c.font='800 13px system-ui';c.fillText(f.txt,x+w/2,y+h/2+.5)}
    c.restore()
  }
  /* ---- Ulti-Effekt der 7er-Kette ---- */
  const ulCol=L=>L<1.5?'#ffb02e':L<2.5?'#ff7a2e':L<3.5?'#ff3d3d':L<4.5?'#ff3da8':'#c23cff';
  function ultiHit(L){
    ulS=L;ulShk=Math.max(ulShk,Math.min(10,2+L*1.7));ulBurst.push({t:now(),x:PXc,y:PYc,L,r:1});
    snd(110-L*6,.22,'sawtooth');snd(60+L*25,.3,'square');
    if(S.anim)for(let i=0;i<10+L*6;i++){const a=rnd(0,6.3),v=rnd(80,170+L*40);ulP.push({x:PXc,y:PYc,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.4,.9),t0:now(),col:ulCol(L),z:rnd(2,3.5)})}
  }
  function ultiPay(L,an,n){
    const T=now();ulBolts.push({t0:T,L,x:an[0],y:an[1],hit:0});
    ulLast=L;ulS=0;
    for(let i=0;i<4;i++)setTimeout(()=>snd(180+i*110+L*20,.1,'sawtooth'),i*110)
  }
  function jag(x0,y0,x1,y1,amp,n){c.beginPath();c.moveTo(x0,y0);for(let i=1;i<n;i++){const f=i/n,nx=-(y1-y0),ny=x1-x0,l=Math.hypot(nx,ny)||1,o=(Math.random()-.5)*amp*(1-Math.abs(f-.5)*.6);c.lineTo(x0+(x1-x0)*f+nx/l*o,y0+(y1-y0)*f+ny/l*o)}c.lineTo(x1,y1);c.stroke()}
  function ultiFx(T,dt){
    ulV+=(ulS-ulV)*Math.min(1,dt*6);
    const anim=S.anim,L=ulV;
    c.save();c.globalCompositeOperation='lighter';
    if(L>.05){
      const col=ulCol(L),R=56+L*14,p=.8+.2*Math.sin(T/(230-Math.min(L,6)*24));
      const g=c.createRadialGradient(PXc,PYc,8,PXc,PYc,R*1.7*p);g.addColorStop(0,col+'bb');g.addColorStop(.45,col+'55');g.addColorStop(1,col+'00');
      c.fillStyle=g;c.beginPath();c.arc(PXc,PYc,R*1.7*p,0,7);c.fill();
      if(anim){
        const na=Math.min(2+Math.round(L),10);c.strokeStyle=col;c.lineWidth=2+L*.7;c.globalAlpha=.85;
        for(let i=0;i<na;i++){const a=T/320*(1+L*.18)*(i%2?-1:1)+i*6.283/na;c.beginPath();c.arc(PXc,PYc,R*.8+Math.sin(T/160+i*2)*3+(i%2)*9,a,a+.55+L*.06);c.stroke()}
        c.globalAlpha=1;
        if(L>=1.5&&(T/70|0)%2==0){c.lineWidth=1.5+L*.4;c.strokeStyle='#fff';for(let i=0;i<Math.min(1+Math.floor(L),6);i++){const a=rnd(0,6.3);jag(PXc+Math.cos(a)*30,PYc+Math.sin(a)*30,PXc+Math.cos(a)*(R+20+L*8),PYc+Math.sin(a)*(R+20+L*8),16+L*4,6)}}
        if(Math.random()<.3+L*.2)ulP.push({x:PXc+rnd(-40,40),y:PYc+30,vx:rnd(-20,20),vy:-rnd(50,120+L*20),l:rnd(.6,1.1),t0:T,col:col,z:rnd(1.5,3)});
      }
    }
    /* Entladung auf den Spieler, der ziehen muss */
    ulBolts=ulBolts.filter(b=>{
      const f=(T-b.t0)/1100;if(f>1.15)return false;const col=ulCol(b.L),Lb=b.L;
      const gather=Math.min(1,f/.55);
      if(f<.6){ /* Energie sammelt sich am Stapel und schießt zum Ziel */
        const hx=PXc+(b.x-PXc)*Math.pow(gather,2),hy=PYc+(b.y-PYc)*Math.pow(gather,2);
        const g=c.createRadialGradient(hx,hy,2,hx,hy,26+Lb*12);g.addColorStop(0,'#fff');g.addColorStop(.3,col+'cc');g.addColorStop(1,col+'00');c.fillStyle=g;c.beginPath();c.arc(hx,hy,26+Lb*12,0,7);c.fill();
        if(anim){c.strokeStyle=col;c.lineWidth=2+Lb;c.globalAlpha=.8;jag(PXc,PYc,hx,hy,22+Lb*5,9);c.strokeStyle='#fff';c.lineWidth=1;jag(PXc,PYc,hx,hy,14,9);c.globalAlpha=1}
      }else{
        if(!b.hit){b.hit=1;ulShk=Math.max(ulShk,Math.min(12,4+Lb*2.2));ulBurst.push({t:T,x:b.x,y:b.y,L:Lb*1.6,r:1});snd(70,.4,'sawtooth');snd(140+Lb*20,.25,'square');
          if(anim)for(let i=0;i<16+Lb*10;i++){const a=rnd(0,6.3),v=rnd(100,260+Lb*50);ulP.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.5,1.2),t0:T,col:i%3?col:'#ffffff',z:rnd(2,4)})}}
        const k=(f-.6)/.55,rr_=(30+Lb*14)*(1-k*.5);
        const g=c.createRadialGradient(b.x,b.y,2,b.x,b.y,rr_*2);g.addColorStop(0,'#fff');g.addColorStop(.35,col+'bb');g.addColorStop(1,col+'00');c.globalAlpha=1-k;c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,rr_*2,0,7);c.fill();c.globalAlpha=1;
      }
      return true});
    /* Stoßwellen */
    ulBurst=ulBurst.filter(b=>{const f=(T-b.t)/650;if(f>1)return false;c.globalAlpha=(1-f)*.9;c.strokeStyle=ulCol(b.L);c.lineWidth=3+b.L*1.5*(1-f);c.beginPath();c.arc(b.x,b.y,10+f*(70+b.L*26),0,7);c.stroke();c.globalAlpha=1;return true});
    /* Funken */
    ulP=ulP.filter(q=>{const a=(T-q.t0)/1000;if(a>q.l)return false;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt;c.globalAlpha=1-a/q.l;c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.z,0,7);c.fill();return true});
    c.restore();c.globalAlpha=1
  }
  function suitBadge(x,y,s,r){circ(x,y,r,'#fcfbf8');c.save();c.fillStyle=CD.COL[s];cdSuit(c,s,x,y+1,r*1.15);c.restore()}
  function draw(){
    const T=now(),dim=(mode=='setup'||mode=='lobby')&&!window.NOFIN,dtF=Math.min(.05,Math.max(.001,(T-(draw.lt||T))/1000));draw.lt=T;
    c.save();
    {const amp=ulShk+(S.anim&&ulV>=3?Math.min(2.5,(ulV-2)*.6):0);if(amp>.15&&S.anim)c.translate(rnd(-amp,amp),rnd(-amp,amp));ulShk*=Math.pow(.02,dtF)}
    /* Tisch */
    const g=c.createRadialGradient(400,210,40,400,240,520);g.addColorStop(0,'#2b6a55');g.addColorStop(1,'#0e2a23');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='#ffffff10';c.lineWidth=2;c.beginPath();c.ellipse(385,178,162,104,0,0,7);c.stroke();
    const seats=actSeats(),R=tiles(),dealing=st.ph==='deal'&&animateDeal();
    const privateHand=mode==='guest'&&handRound!==null&&handRound!==st.rn?[]:myH;
    const hand=handLay(dealing?Array.from({length:st.n[my]},(_,i)=>privateHand[i]??-1):privateHand);
    const arrived=st.n.slice(),flights=[];
    if(dealing){
      const step=900/(MM_HAND_SIZE*seats.length);
      for(let i=0;i<MM_HAND_SIZE;i++)seats.forEach((s,j)=>{
        if(i>=st.n[s])return;
        const progress=(T-dealStart-(i*seats.length+j)*step)/300;
        if(progress>=1)return;
        arrived[s]--;
        if(progress<0)return;
        const q=s===my?hand[i]:null,[x,y]=q?[q.x+q.w/2,q.y+q.w*.7]:anchor(s);
        flights.push({progress,x,y,w:q?q.w:22})
      });
    }
    /* Gegner */
    for(const s of seats)if(R[s])tile(R[s],s,arrived[s]);
    /* Stapel */
    const dk=st.dk+st.n.reduce((count,n,s)=>count+n-arrived[s],0);
    if(dk>0){for(let i=Math.min(3,dk)-1;i>=0;i--)drawCard(DXc-PW/2-i*1.6,PYc-PW*.7-i*1.6,PW,-1,{sh:i==0?1:0})}
    else{c.strokeStyle='#ffffff40';c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();c.roundRect(DXc-PW/2,PYc-PW*.7,PW,PW*1.4,PW*.09);c.stroke();c.setLineDash([])}
    c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(dk+' im Stapel',DXc,PYc+PW*.7+16);
    const canDraw=myTurn()&&!st.dr&&mode!='setup';
    if(canDraw&&!myH.some(q=>ok(q))||(canDraw&&st.pend>0)){c.save();c.globalAlpha=.55+.35*Math.sin(T/200);c.strokeStyle='#ffd24a';c.lineWidth=3;c.beginPath();c.roundRect(DXc-PW/2-3,PYc-PW*.7-3,PW+6,PW*1.4+6,PW*.1);c.stroke();c.restore()}
    for(const q of pile)drawCard(PXc-PW/2+q.dx,PYc-PW*.7+q.dy,PW,q.c,{rot:q.rot,sh:1});
    /* gewünschte / aktuelle Farbe */
    const wished=cdR(dTop)==9||st.suit!=cdS(dTop);
    suitBadge(PXc+PW/2+44,PYc-12,st.suit,20);
    c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textAlign='center';c.fillText(wished?'Wunsch':'Farbe',PXc+PW/2+44,PYc+30);
    ultiFx(T,dtF);
    if(st.pend>0){const L=st.pend/2,sc=1+Math.min(L,6)*.07,cx=DXc,cy=PYc-PW*.7-20;c.save();c.translate(cx,cy);c.scale(sc,sc);rr(-52,-14,104,28,14,ulCol(L));c.fillStyle='#fff';c.font='800 13px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('+'+st.pend+' ziehen',0,.5);c.restore();
      if(L>=1){c.save();c.textAlign='center';c.font='900 '+(11+Math.min(L,6)*2)+'px system-ui';c.fillStyle=ulCol(L);c.shadowColor=ulCol(L);c.shadowBlur=8+L*3;c.fillText('ULTI ×'+L,DXc,cy-20-Math.min(L,6));c.restore()}}
    /* Richtung */
    c.fillStyle='#cfe0d8';c.font='700 22px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(st.dir==-1?'↺':'↻',PXc+PW/2+44,PYc+58);
    /* Zeitlimit: ab 10 s sichtbar, bei 3 s rot blinkend */
    if(mode!='setup'&&dlT&&st.ph=='play'){
      const rem=Math.max(0,dlT-T)/1000;
      if(rem<=10){
        const red=rem<=3,al=red?1:Math.min(1,(10-rem)/6),bl=red&&Math.floor(T/250)%2==0,col=red?(bl?'#ff2d1f':'#ff9a90'):'#ffd24a',cx=650,cy=196,rad=30;
        c.save();c.globalAlpha=al;c.lineWidth=7;c.lineCap='round';
        c.strokeStyle='#ffffff22';c.beginPath();c.arc(cx,cy,rad,0,7);c.stroke();
        c.strokeStyle=col;c.beginPath();c.arc(cx,cy,rad,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.001,rem/15));c.stroke();
        c.fillStyle=col;c.font='900 24px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(Math.ceil(rem),cx,cy+1);
        c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textBaseline='alphabetic';c.fillText(mine(st.t)?'Deine Zeit':'Zeit',cx,cy+rad+20);
        c.restore()
      }
    }
    /* Meldung */
    c.textAlign='center';c.fillStyle='#f4f7f2';fitText(st.msg||'',460,16,700);c.fillText(st.msg||'',400,272);
    const my_t=myTurn()&&mode!='setup';
    c.font='600 11px system-ui';c.fillStyle='#9fbfb2';
    c.fillText(my_t?(st.aft&&st.pend==0&&!st.dr?'Nach der 7: noch ein voller Zug – Karte legen oder ziehen':st.pend>0?(myH.some(q=>ok(q))?'Lege eine 7 weiter – oder ziehe +'+st.pend+' vom Stapel':'Keine 7 – ziehe +'+st.pend+' vom Stapel'):st.dr?'Gezogene Karte legen oder behalten':myH.some(q=>ok(q))?'Karte antippen · oder vom Stapel ziehen':'Keine passende Karte – ziehe vom Stapel'):'',400,290);
    /* Buttons */
    for(const b of btns()){
      c.save();if(b.hot){c.shadowColor='#ffd24a';c.shadowBlur=14+6*Math.sin(T/160)}
      rr(b.x,b.y,b.w,b.h,19,b.hot?'#ffd24a':'#ffffff26');c.restore();
      c.fillStyle=b.hot?'#3a2a00':'#f4f7f2';c.font='800 15px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(b.t,b.x+b.w/2,b.y+b.h/2+1);c.textBaseline='alphabetic';
      if(b.call){const f=Math.max(0,Math.min(1,(cwT-T)/3000));c.save();rr(b.x,b.y+b.h+6,b.w,5,2.5,'#ffffff30');rr(b.x,b.y+b.h+6,b.w*f,5,2.5,f<.4?'#ff5a4d':'#ffd24a');c.restore()}
    }
    /* Aufgeben (erst nach dem ersten Sieger) */
    {const gb=guBtn();if(gb){const on=st.gu[my],[cn,tot]=guInfo();c.save();rr(gb.x,gb.y,gb.w,gb.h,13,on?'#e6e9f2':'#ffffff1f');c.fillStyle=on?'#1b2230':'#dfe8e3';c.font='700 12px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText((on?'✓ Aufgegeben':'Aufgeben')+' · '+cn+'/'+tot,gb.x+gb.w/2,gb.y+gb.h/2+.5);c.restore()}}
    /* meine Hand – oder, wenn ich fertig bin, das Zuschauer-Feld */
    if(st.sp[my]!='x'&&amFin()){
      tile({x:14,y:300,w:176,h:TILE_H},my);
      const pl=st.fin.indexOf(my)+1,lb=leaveBtn();
      c.save();rr(190,348,420,120,18,'#0000006e');
      c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#ffd24a';c.font='800 21px system-ui';c.fillText((['🥇','🥈','🥉'][pl-1]||'🏁')+' Platz '+pl+' – du bist fertig',400,380);
      c.fillStyle='#cfe0d8';c.font='600 13px system-ui';c.fillText('Du schaust zu · am Ende siehst du den Endstand.',400,402);
      rr(lb.x,lb.y,lb.w,lb.h,16,'#ffffff26');c.fillStyle='#f4f7f2';c.font='800 14px system-ui';c.textBaseline='middle';c.fillText(lb.t,lb.x+lb.w/2,lb.y+lb.h/2+1);c.textBaseline='alphabetic';
      if(lb.t=='Raum schließen'){c.fillStyle='#9fbfb2';c.font='600 11px system-ui';c.fillText('Als Host beendest du damit die Runde für alle.',400,lb.y+lb.h+16)}
      c.restore()
    }
    else if(st.sp[my]!='x'){
      tile({x:14,y:300,w:176,h:TILE_H},my,arrived[my]);
      hand.slice(0,arrived[my]).forEach(q=>{
        const lg=my_t&&ok(q.c),dm=my_t&&!lg?.45:0;
        const sk=shake[q.c]&&T-shake[q.c]<260?Math.sin((T-shake[q.c])/22)*5:0;
        drawCard(q.x+sk,q.y+(lg?-14:0),q.w,q.c,{dim:dm,hl:my_t&&st.dr&&q.c==myDr?'#ffd24a':0})
      })
    }
    for(const {progress,x,y,w} of flights){
      const e=progress*progress*(3-2*progress),width=PW+(w-PW)*e;
      drawCard(DXc+(x-DXc)*e-width/2,PYc+(y-PYc)*e-width*.7-Math.sin(progress*Math.PI)*18,width,-1,{rot:.18*Math.sin(progress*Math.PI)});
    }
    /* Karten im Flug */
    ani=ani.filter(a=>{
      if(T<a.t0)return true;
      const f=Math.min(1,(T-a.t0)/a.dur),e=f*f*(3-2*f),w=a.w0+(a.w1-a.w0)*e;
      drawCard(a.x0+(a.x1-a.x0)*e-w/2,a.y0+(a.y1-a.y0)*e-w*.7-Math.sin(f*Math.PI)*16,w,a.c,{rot:a.r0+(a.r1-a.r0)*e});
      if(f>=1){a.done&&a.done();return false}return true
    });
    /* Wunsch-Auswahl */
    if(wishFor>=0){
      c.fillStyle='#000a';c.fillRect(0,0,W,H);c.fillStyle='#f4f7f2';c.font='800 20px system-ui';c.textAlign='center';c.fillText('Welche Farbe wünschst du dir?',400,PYc-64);
      for(let k=0;k<4;k++){const x=250+k*100;c.save();c.shadowColor='#0008';c.shadowBlur=14;suitBadge(x,PYc,k,34);c.restore()}
    }
    if(flash.wish&&T-flash.wish.t<1400){const a=Math.min(1,(1400-(T-flash.wish.t))/400);c.save();c.globalAlpha=a;c.fillStyle='#ffd24a';c.font='800 15px system-ui';c.textAlign='center';c.fillText('Wunsch: '+CD.SN[flash.wish.s],PXc+PW/2+44,PYc-46);c.restore()}
    c.restore();
    if(dim){c.fillStyle='#000b';c.fillRect(0,0,W,H)}
  }
  function update(dt){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(wishFor>=0&&!myTurn())wishFor=-1;
    if(st.t!==lastTurn){lastTurn=st.t;if(st.ph!='end')setTb(MMC[st.t])}
    if(st.ph=='end'){
      if(!endShown&&!ani.length){endShown=1;rmSig=JSON.stringify(st.rm);
        const won=st.rk[0]==my;snd(520,.2,'triangle');setTimeout(()=>snd(660,.2,'triangle'),200);setTimeout(()=>snd(800,.35,'triangle'),400);
        spark(400,200,MMC[st.rk[0]],40);
        if(mode=='local'&&S.d==3)adSet(adR()+(won?.22:-.22));
        showOv(endHTML())}
      else if(endShown&&rmSig!==JSON.stringify(st.rm)){rmSig=JSON.stringify(st.rm);showOv(endHTML())}
    }
  }
  const api={update,draw,click,key,luClick,showSetup,
    chatAnchors(){return st?{...tiles(),[my]:{x:14,y:300,w:176,h:TILE_H,side:'above'}}:{};},
    canJoin(){return !LUN.ref&&(mode=='setup'||mode=='local')},joinCode(c){return join(c)},
    leave(){window.luFr=null;if(host){host.stop();host=null}LUN.left=1;luCleanup();setTb(null)}};
  return api
}
GAMES.push({id:'maumau',n:'Mau-Mau',ic:'🃏',d:'Das Kartenspiel für 2–10 Spieler, auch online.',cat:'Karten',h:'Karte antippen zum Ausspielen · Stapel antippen zum Ziehen · nach der vorletzten Karte „Mau!“, nach der letzten „Mau Mau!“ rufen · 15 s pro Zug',sub:'2–10 Spieler · Computer · Online',mk:mmMk});
RULES.maumau='Gespielt wird mit 52 Karten (2 bis Ass), jeder bekommt 7. Du legst eine Karte, die zur obersten in Farbe oder Zahl passt – wer nichts hat, zieht eine Karte und darf sie sofort legen, wenn sie passt. 7: Der Nächste muss 2 Karten ziehen, kann aber mit einer eigenen 7 weitergeben (dann +2 mehr). Wer keine 7 hat, muss selbst vom Stapel ziehen – die Ulti-Energie aller gelegten Siebenen entlädt sich dann auf ihn. Danach ist er trotzdem noch mit einem vollen Zug dran: eine passende Karte legen oder, wenn keine passt, noch eine Karte ziehen. 6: Richtungswechsel (zu zweit darfst du nochmal). 8: Der Nächste setzt aus. Bube: darf auch auf einen Buben gelegt werden (außer bei offenen +2-Strafen), du wünschst dir erneut eine Farbe – auch als letzte Karte. Das Ass ist eine ganz normale Karte. Zeitlimit: Du hast 15 Sekunden pro Zug; ab 10 Sekunden erscheint die Uhr, bei 3 Sekunden blinkt sie rot. Wer zu langsam ist, bekommt eine Strafkarte und der Nächste ist dran. Erst die Karte legen, dann rufen: Bleibt dir nur noch eine Karte, musst du innerhalb von 3 Sekunden „Mau!“ rufen (sonst 1 Strafkarte), nach der letzten Karte „Mau Mau!“ (sonst 2 Strafkarten und du bist noch nicht fertig). Es wird bis zum letzten Platz gespielt: Wer keine Karten mehr hat, ist fertig und schaut zu (oder verlässt die Gruppe); wer zuerst fertig wird, gewinnt. Nach dem ersten Sieger hat jeder, der noch spielt, einen kleinen „Aufgeben“-Knopf (an- und ausschaltbar). Haben alle noch Spielenden aufgegeben, endet die Runde und der Endstand erscheint. Ab 5 Spielern werden mehrere Kartensätze gemischt. Online: Nach der Runde bleiben nur diejenigen in der Gruppe, die „Bereit fürs nächste Spiel“ wählen; alle anderen verlassen den Raum.';

GAMES.push({id:'poker',n:'Poker',ic:'♠',d:'Texas Hold’em mit Spielchips für 2–10 Spieler.',cat:'Karten',
  h:'Zwei eigene Karten · Fünf Gemeinschaftskarten · Blinds 5/10',sub:'2–10 Spieler · Computer · Online',mk:window.createPokerGame});
RULES.poker='No-Limit Texas Hold’em mit Spielchips. Jeder beginnt mit 500 Chips und erhält pro Hand zwei eigene Karten. Die fünf Gemeinschaftskarten kommen als Flop, Turn und River. Die beste Kombination aus fünf Karten gewinnt. Bei Gleichstand wird der Pot geteilt. Blinds: 5 und 10. Check klopft, Call geht mit, Fold steigt aus. Mit Bet oder Raise wählst du deinen Einsatz im angezeigten Bereich, mit All-in setzt du deinen gesamten Stack. Gegen einen kurzen All-in-Einsatz kann ein bereits abgeschlossener Zug unter Umständen nur mitgehen oder folden. Side Pots trennen unterschiedlich hohe Einsätze. Wer als Letzter Chips hat, gewinnt.';

GAMES.push({id:'blackjack',n:'Blackjack',ic:'♣',d:'Play against the dealer with the Mau-Mau deck.',cat:'Karten',
  h:'Get as close to 21 as you can · Dealer stands on 17 · Play chips',sub:'1–10 seats · Bots · Online',mk:window.createBlackjackGame});
RULES.blackjack='Tap one or more play chips, then confirm your bet. All-in selects your entire chip balance. Try to get closer to 21 than the dealer. Face cards count as 10 and aces as 1 or 11. Hit draws a card. Stand keeps your total. Double adds a second bet and draws one card. You may split matching values once if you have enough chips. Split aces receive one card each. A natural blackjack pays 3:2, rounded down to a whole chip. A tie returns your bet. The dealer hits through 16 and stands on any 17.';


