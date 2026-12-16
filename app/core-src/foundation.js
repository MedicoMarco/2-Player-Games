
const $=s=>document.querySelector(s),W=800,H=480,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),now=()=>performance.now();
let S={vm:'auto',cpu:0,d:1,t:5,snd:1,anim:1,menuAnim:1,theme:'auto',ori:'a',side:0,st:{},fav:[],rec:[],cat:'all',ach:{},pl:0,sk:[0,0]},B='#3b82f6',R='#ef4444';
try{Object.assign(S,JSON.parse((globalThis.P2GStorage||localStorage).getItem('2pg')||'{}'))}catch(e){}
const catalogIds=ids=>Array.isArray(ids)?[...new Set(ids.map(id=>id==='driftrace'?'driftduell':id))]:[];
S.rec=catalogIds(S.rec);S.fav=catalogIds(S.fav);
if(!S.oriM){S.ori='a';S.oriM=1}/* einmalig: Ausrichtung auf Automatisch */
let ON=null;const save=()=>{try{(globalThis.P2GStorage||localStorage).setItem('2pg',JSON.stringify({...S,...(ON&&ON.s0?ON.s0:{}),...(globalThis.PlatformDashboard?.globalPrefs?.()||{})}))}catch(e){}try{progPush()}catch(e){}window.GameSaves?.schedule()};
const cv=$('#cv');let c=cv.getContext('2d');
/* Ansicht (Ping Pong, Air Hockey): Hochkant und Seitenwahl – das Spiel rechnet weiter quer, nur die Darstellung wird gedreht/gespiegelt */
const V={on:0,por:0,fl:0};let KS=1;
const _ft=c.fillText.bind(c);
c.fillText=function(t,x,y,m){if(!V.on)return m===undefined?_ft(t,x,y):_ft(t,x,y,m);const T=c.getTransform(),px=T.a*x+T.c*y+T.e,py=T.b*x+T.d*y+T.f;c.save();c.setTransform(KS,0,0,KS,px,py);m===undefined?_ft(t,0,0):_ft(t,0,0,m);c.restore()};
/* Ausrichtung: 'a' = automatisch (Hochformat, wenn das Geraet hochkant gehalten wird), 'l' = immer quer, 'p' = immer hochkant */
const wantPor=()=>S.ori=='p'||(S.ori=='a'&&innerHeight>innerWidth*1.05);
/* Spiele mit echter Hochkant-Ansicht (Spielfeld wird gedreht, Texte bleiben aufrecht) */
const PORX=['curling','ice'];
function setView(off){
  const g=!off&&gdef&&(gdef.id=='pong'||gdef.id=='hockey')&&!ON&&!(S.cpu===2),tn=!off&&gdef&&gdef.id=='tennis'&&!ON&&S.cpu!==2,gx=!off&&gdef&&PORX.includes(gdef.id)&&!ON&&S.cpu!==2,rc=!off&&gdef&&!ON&&((gdef.id=='racing'||gdef.id=='chess')&&S.cpu!==2||gdef.id=='sudoku'||gdef.id=='kristall'||gdef.id=='solitaire'||gdef.id=='tdefense'||gdef.id=='nereid');
  V.factory=!!(!off&&gdef?.id==='fabrik');
  document.body.classList.toggle('fab',V.factory);
  if(V.factory){
    V.por=V.td=V.sw=V.fl=V.on=false;
    V.pw=V.ph=0;
    document.body.classList.remove('por');
    cv.style.aspectRatio='';
    rotChk();
    return;
  }
  const por=(g||tn||gx||rc)&&wantPor(),fl=g&&S.cpu===1&&S.side==1;
  V.por=!!por;V.td=!!(tn&&!S.cpu);V.sw=V.td&&!por;V.fl=!!fl;V.on=(g&&por)||fl||(gx&&por)?1:0;
  document.body.classList.toggle('por',!!por);rotChk();
  let lw=por?480:800,lh=por?800:480;
  /* Racing: Spielfeld passt sich dem Seitenverhaeltnis des Bildschirms an, damit es ihn ganz fuellt */
  {const st=document.querySelector('#game .stage');if(rc&&gdef.id=='racing'){const g=$('#game'),cs=getComputedStyle(g),aw=g.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=g.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),r=aw>0&&ah>0?aw/ah:lw/lh;if(por)lh=Math.max(640,Math.min(1100,Math.round(480/r)));else lw=Math.max(640,Math.min(1100,Math.round(480*r)));st.style.setProperty('--ar',(lw/lh).toFixed(4));cv.style.aspectRatio=lw+'/'+lh}else{st.style.removeProperty('--ar');cv.style.aspectRatio=''}V.pw=lw;V.ph=lh}
  /* Scharfe Darstellung: Zeichenfläche passt sich der echten Bildschirmgröße an (Spiellogik bleibt 800x480) */
  let k=1;if(!ON){const ow=cv.offsetWidth,d=Math.min(window.devicePixelRatio||1,2);if(ow>0)k=Math.max(1,Math.min(3,Math.round(ow*d/lw*4)/4))}
  if(!off&&gdef?.id==='pulsecircuit')k=Math.min(k,isTouchDev()?1.5:2);
  KS=k;const pw=Math.round(lw*k),ph=Math.round(lh*k);
  if(cv.width!=pw||cv.height!=ph){cv.width=pw;cv.height=ph}
  document.body.classList.toggle('por',!!por);rotChk();$('#game').classList.toggle('cmp',(cv.offsetHeight||$('#gv').offsetHeight)>0&&(cv.offsetHeight||$('#gv').offsetHeight)<440);
  const M=(tn||rc&&por)?[1,0,0,1,0,0]:por?(fl?[0,1,1,0,0,0]:[0,-1,1,0,0,800]):fl?[-1,0,0,1,800,0]:[1,0,0,1,0,0];
  V.M=M;c.setTransform(k*M[0],k*M[1],k*M[2],k*M[3],k*M[4],k*M[5]);c.textAlign='center';
}
try{let rt0=0;new ResizeObserver(()=>{clearTimeout(rt0);rt0=setTimeout(()=>{if(typeof gdef!='undefined')setView(typeof cur=='undefined'||!cur)},60)}).observe(cv)}catch(e){}
let cur,gdef,cup=null,over=0,last=0,PA=[],ac,idle=0,LS=[0,0],t0=0;
const K={},T=[{},{}],L={},PT={};
/* Adaptiver Bot (Stufe 'Adaptiv'): pro Spiel ein eigener Fähigkeitswert r (0 = Einfach ... 2 = Schwer), im Account gespeichert.
   Kalibrierung: nach jedem Match große Schritte (Sieg = Bot wird stärker, Niederlage = schwächer); bei jedem Richtungswechsel werden die Schritte
   kleiner. Hat sich der Wert eingependelt, bleibt es knapp: jedes Match bekommt eine zufällige 'Tagesform' plus eine langsame Welle, und im Match
   gleicht der Bot Vorsprünge aus (Spieler vorn -> Bot legt zu, Bot vorn -> Bot lässt nach). Drei Siege/Niederlagen in Folge vergrößern die Schritte wieder. */
const AD={lo:0};
const adNum=(v,d)=>Number.isFinite(v)?v:d;
const adM=()=>{const id=gdef&&gdef.id;if(!id)return null;S.am=S.am||{};return S.am[id]||(S.am[id]={s:.45,d:0,n:0,k:0,v:0})};
const adR=()=>{const a=S.ar&&gdef&&S.ar[gdef.id];return adNum(a!=null?a:(S.ag!=null?S.ag:1),1)};
const adEff=()=>Math.max(0,Math.min(2,adNum(adR()+adNum(AD.lo,0),1)));
const adCal=()=>{const m=adM();return!m||m.v<2};
/* Vorsprung aus dem Spielstand LS (Zahlen oder Prozent-Texte wie '45%'), immer eine endliche Zahl in -1..1 */
const adLead=()=>{const n=v=>{const x=parseFloat(v);return Number.isFinite(x)?x:0},a=n(LS[0]),b=n(LS[1]),pc=typeof LS[0]=='string'&&LS[0].includes('%');return Math.max(-1,Math.min(1,(a-b)/(pc?25:Math.max(3,S.t))))};
const DI=()=>S.d==3?Math.round(adEff()):S.d;
const LV=a=>{if(S.d!=3)return a[S.d];const r=adEff(),i=Math.min(a.length-2,Math.floor(r)),f=r-i;return a[i]+(a[i+1]-a[i])*f};
const LI=a=>a[DI()];
const adSync=()=>{try{if(typeof OL!='undefined'&&OL.me&&OL.db&&gdef){const m=adM();OL.db.ref('users/'+OL.me+'/ad/'+gdef.id).set({r:Math.round(adR()*1000)/1000,s:Math.round(m.s*1000)/1000,d:m.d,n:m.n,k:m.k,v:m.v}).catch(()=>{})}}catch(e){}};
const adSet=v=>{if(!gdef||!Number.isFinite(v))return;S.ar=S.ar||{};v=Math.max(0,Math.min(2,v));S.ar[gdef.id]=v;S.ag=(S.ag!=null?S.ag:1)+(v-(S.ag!=null?S.ag:1))*.2;save();adSync()};
const adTick=dt=>{const st=gdef&&(gdef.id=='chess'||gdef.id=='ludo'||gdef.id=='maumau'||gdef.id=='sudoku');
  if(S.d!=3||S.cpu!==1||ON||over||idle||!gdef){if(AD.lo&&(over||S.d!=3))AD.lo*=.9;return}
  if(AD.cur!==cur){AD.cur=cur;AD.t=0;AD.ph=rnd(0,6.3);AD.form=rnd(-.3,.3);AD.lo=adCal()?0:(st?rnd(-.35,.35):0)}
  if(st)return; /* Schach/Mensch ärgere dich nicht: Stärke pro Partie fest (Tagesform), gelernt wird nach der Partie */
  AD.t+=dt;const cal=adCal();
  const tgt=Math.max(-.6,Math.min(.6,adLead()*(cal?.7:.55)))+(cal?0:AD.form+.15*Math.sin(AD.t*.4+AD.ph));
  AD.lo=adNum(AD.lo,0);AD.lo+=(tgt-AD.lo)*Math.min(1,dt/3)};
const adLearn=w=>{if(S.d!=3||S.cpu!==1||ON||!gdef||(w!=1&&w!=2))return;const m=adM(),mg=Math.abs(adLead()),d=w==1?1:-1;
  if(m.d&&d!=m.d){m.v++;m.s=Math.max(.1,m.s*.6);m.k=1}else m.k++;
  m.d=d;m.n++;if(m.k>=3)m.s=Math.max(m.s,.3);
  adSet(adR()+d*m.s*(.8+.4*mg));AD.lo=0;AD.cur=null};
const adSolo=(score,old)=>{if(S.d!=3||!gdef||!(old>0))return;adSet(adR()+Math.max(-.12,Math.min(.12,(score/old-.8)*.35)))};
const isSolo=()=>S.cpu===2&&!ON&&!!gdef?.solo;
const clearInput=()=>{Object.keys(K).forEach(k=>delete K[k]);Object.keys(PT).forEach(k=>delete PT[k]);T[0]={};T[1]={};Object.keys(L).forEach(k=>delete L[k])};
addEventListener('blur',clearInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput();last=0});
const textAt=(text,x,y,size=18,color='#f8fafc',weight='600')=>{c.font=weight+' '+size+'px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=color;c.fillText(text,x,y)};
const highScoreKey=()=>gdef.id==='bball'?'fr-bball-v2-'+S.d+'-'+S.t:gdef.id+'-'+(gdef.id==='driftduell'?S.t:S.d);
const highScore=()=>S.high?.[highScoreKey()]||0;
function friendRankOpen(id){if(!window.FriendRanks?.eligible(id))return;if(ON){toast('Ranglisten sind im Hauptmenü verfügbar.');return}if(cur&&!idle&&!over){let safe=false;try{if(id==='pulsecircuit'){safe=['home','grid','select','icons','pause','win'].includes(cur.dbg().mode)}else if(id==='tdefense'){const q=cur.dbg.st();safe=q.scene==='select'||!!q.res;}}catch(_){}if(!safe){toast('Rangliste nach der Runde oder im Spielmenü öffnen.');return}}let level=0;try{if(id==='pulsecircuit'&&cur&&gdef.id===id)level=cur.dbg().selected||0}catch(_){}window.FriendRanks.open(id,{defaults:{d:S.d,t:S.t,level},clearInput,state:()=>({uid:OL.me,name:OL.name,db:OL.db,ready:OL.pready&&OL.blocksReady,friends:OL.F,allowed:olAllowed,nameOf:olNameOf,high:S.high||{}})})}
const soloHud=(score,sub)=>{LS=[score,0];textAt(score,400,39,32,'#f8fafc','800');textAt('SOLO  ·  BESTE '+Math.max(score,highScore())+'  ·  '+sub,400,60,12,'#a8b9cf')};
function finSolo(score,detail=''){
  if(window.NOFIN||over)return;over=1;cur.draw();const old=highScore();adSolo(score,old);S.high=S.high||{};S.high[highScoreKey()]=Math.max(old,score);S.pl=(S.pl||0)+1;save();ach('solo','Solo-Runde beendet');if(score>old&&old>0)ach('newhs','Highscore gebrochen');S.sp=(S.sp||0)+1;if(S.sp>=10)ach('solo10','10 Solo-Runden');save();
  showOv(`<div class=kick>Solo · ${gdef.n}</div><h2>${score>old?'Neuer Highscore!':'Runde beendet'}</h2><p style="font-size:48px;font-weight:800;margin:0">${score} Punkte</p><p>${detail} · Bestleistung ${Math.max(old,score)}</p><div><button class=btn id=soloAgain>Nochmal spielen</button> <button class="btn r" id=soloMenu>Menü</button></div>`);
  bd('soloAgain',()=>start(gdef.id,1));bd('soloMenu',toMenu);snd(660,.2,'triangle');
}
const drawBall=(x,y,r,color='#ee8738')=>{circ(x+2,y+4,r,'#0004');circ(x,y,r,color);c.save();c.strokeStyle='#442a20';c.lineWidth=1.5;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke();c.restore()};

const KM=[['KeyA','KeyD','KeyW','KeyS'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']];
const kd=(i,j)=>(K[KM[i][j]]||(S.cpu&&i==0&&K[KM[1][j]]))?1:0,kx=i=>kd(i,1)-kd(i,0),ky=i=>kd(i,3)-kd(i,2);
const act=t=>t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&(t.d||Number.isFinite(t.m)&&now()-t.m<200)?t:null,inp=i=>S.cpu?(i?null:act(L)):act(T[i]);
function snd(f=440,d=.08,t='square'){if(ON&&ON.role==0&&!ON.localAudio&&ON.send)ON.send({s:[f,d,t]});if(!S.snd)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.value=.07;o.connect(g);g.connect(ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}}
const spark=(x,y,col,n=14)=>{if(S.anim)for(let i=0;i<n;i++){const a=rnd(0,6.3),s=rnd(40,260);PA.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rnd(.3,.7),c:col})}};
const circ=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()},rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
function portHud(s,G,ink){if(!V.por)return 0;const tp=V.fl?0:1,bp=1-tp,nn=i=>{const t=String(i?n2():n1);return t.length>10?t.slice(0,9)+'…':t};c.save();c.setTransform(KS,0,0,KS,0,0);c.textAlign='center';
const X=46,pill=(i,y)=>{rr(X-34,y,68,32,16,(i?R:B)+'ee');c.font='bold 22px system-ui';c.fillStyle='#fff';c.fillText(s[i],X,y+24)};
pill(tp,344);pill(bp,424);c.font='bold 12px system-ui';c.fillStyle=ink;c.fillText('Ziel '+G,X,500);c.font='bold 11px system-ui';c.fillText(nn(tp),X,334);c.fillText(nn(bp),X,480);c.restore();return 1}
/* Hochkant-Kopfzeile fuer gedrehte Spielfelder: Punkte-Pillen und Zusatztext in der linken Leiste */
function hudP(a,b,sub){const s=[a,b],bgl=BGC?BGC[0]:'#000',m=/rgb\((\d+),(\d+),(\d+)\)/.exec(bgl),hx=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(bgl),lum=m?(+m[1]*.3+ +m[2]*.6+ +m[3]*.1):hx?(parseInt(hx[1],16)*.3+parseInt(hx[2],16)*.6+parseInt(hx[3],16)*.1):0,ink=lum>150?'#1a2233':'#ffffffcc';
 c.save();c.setTransform(KS,0,0,KS,0,0);c.textAlign='center';const X=40,pill=(i,y)=>{rr(X-32,y,64,30,15,(i?R:B)+'ee');c.font='bold 20px system-ui';c.fillStyle='#fff';c.fillText(s[i],X,y+22)};
 pill(1,330);pill(0,430);c.font='bold 11px system-ui';c.fillStyle=ink;const nn=i=>{const t=String(i?n2():n1);return t.length>9?t.slice(0,8)+'…':t};c.fillText(nn(1),X,320);c.fillText(nn(0),X,478);
 if(sub){c.font='10px system-ui';const w=String(sub).split(/\s+/);let ln='',y=510;for(const t of w){if(c.measureText(ln+' '+t).width>70&&ln){c.fillText(ln,X,y);y+=13;ln=t}else ln=ln?ln+' '+t:t}if(ln)c.fillText(ln,X,y)}c.restore()}
function hud(a,b,sub){LS=[a,b];ng();if(V.por&&V.on)return hudP(a,b,sub);c.textAlign='center';c.font='bold 40px system-ui';c.fillStyle=B;c.fillText(a,W/2-50,46);c.fillStyle='#888';c.fillText(':',W/2,44);c.fillStyle=R;c.fillText(b,W/2+50,46);if(sub){c.font='14px system-ui';c.fillStyle='#888';c.fillText(sub,W/2,66)}}
/* Eingabe */
/* Zeigerposition -> Spielkoordinaten; beruecksichtigt die um 90° gedrehte Hochformat-Ansicht (body.rotg) */
const cpt=(e,el,w,h)=>{const r=el.getBoundingClientRect();let a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height;if(document.body.classList.contains('rotg')){const u=b;b=1-a;a=u}return[a*w,b*h]};
function pp(e){if(V.factory&&cur?.pointerPosition)return cur.pointerPosition(e);const[u,v]=cpt(e,cv,V.pw||(V.por?480:W),V.ph||(V.por?800:H));if(!V.on)return[u,v];if(V.por)return V.fl?[v,u]:[W-v,u];return[W-u,v]}
cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const[x,y]=pp(e);let p=ON?0:S.cpu?0:x<W/2?0:1;if(!ON&&cur?.inputPlayer)p=cur.inputPlayer(x,y);pDown(p,e.pointerId,x,y,e.pointerType)};
cv.onpointermove=e=>{const[x,y]=pp(e),p=PT[e.pointerId]?.p??(ON||S.cpu?0:cur?.inputPlayer&&gdef.id=='tennis'?cur.inputPlayer(x,y):x<W/2?0:1);pMove(p,e.pointerId,x,y,e.pointerType==='mouse')};
cv.onpointerup=e=>{const[x,y]=pp(e),p=PT[e.pointerId]?.p??0;pMove(p,e.pointerId,x,y,false,true);pUp(p,e.pointerId)};
cv.onpointercancel=e=>pUp(PT[e.pointerId]?.p??0,e.pointerId,true);
cv.onlostpointercapture=e=>{if(PT[e.pointerId])pUp(PT[e.pointerId].p,e.pointerId,true)};
cv.oncontextmenu=e=>e.preventDefault();
const okp=p=>!ON||!cur?.who||cur.free||cur.who()===p;
function pDown(p,id,x,y,pointerType){
  if(typeof OL!=='undefined'&&OL.sess?.reconnecting)return;
  PT[id]={x,y,x0:x,y0:y,p};T[p]={x,y,x0:x,y0:y,d:1,id,m:now()};
  if(okp(p))Object.assign(L,{x,y,x0:x,y0:y,d:1,id,m:now(),dn:now()});
  if(cur&&!over&&!idle&&okp(p)){cur.click?.(x,y,p,id,pointerType);cur.dragStart?.(x,y,p,id)}
}
function pMove(p,id,x,y,mo,ending=false){
  if(typeof OL!=='undefined'&&OL.sess?.reconnecting)return;
  if(PT[id]){PT[id].x=x;PT[id].y=y}const t=T[p].id===id||mo?T[p]:null;
  if(t){t.x=x;t.y=y;t.m=now()}if(okp(p)&&(mo||L.id===id)){L.x=x;L.y=y;L.m=now()}
  if(PT[id]&&cur&&!over&&!idle&&okp(p))cur.dragMove?.(x,y,p,id,ending);
}
function pUp(p,id,cancel=false){
  const u=PT[id];if(u&&cur&&!over&&!idle){if(cancel)cur.dragCancel?.(p,id);else if(okp(p))cur.dragEnd?.(u.x,u.y,p,id)}
  delete PT[id];if(T[p].id===id)T[p].d=0;if(L.id===id)L.d=0;
}

const olSport=id=>id==='bball'||id==='kicker'||id==='driftduell';
// Supported match types mirror the existing Firebase game allowlists.
const ONLINE_DUEL_GAMES=Object.freeze(["tennis","pong","hockey","snakes","sumo","ttt","react","tug","curling","blocks","target","spot","spinner","clash","memory","chess","pool","mini","micro","ice","racing","bball","elf","kicker","volley","viergewinnt","schiffeversenken","driftduell","garagerepublic","robotforge"]);
const ONLINE_ROOM_GAMES=Object.freeze(["ludo","maumau","poker","blackjack","nereid","driftrace"]);
const olDuelGame=id=>ONLINE_DUEL_GAMES.includes(id);
const olRoomGame=id=>ONLINE_ROOM_GAMES.includes(id);
const olOnlineGame=id=>id==='puzzleatlas'||id==='robotforge'||olDuelGame(id)||olRoomGame(id);
const olSportId=ss=>ss?.cur||ss?.gid;
function olSportKey(id,code,player){
 if(!olSport(id))return null;
 const dir=({KeyA:'Left',ArrowLeft:'Left',KeyD:'Right',ArrowRight:'Right',KeyW:'Up',ArrowUp:'Up',KeyS:'Down',ArrowDown:'Down'})[code];
 if(dir){if(id==='kicker'&&(dir==='Left'||dir==='Right'))return null;return player?'Arrow'+dir:({Left:'KeyA',Right:'KeyD',Up:'KeyW',Down:'KeyS'})[dir]}
 if(code==='Space'||code==='Enter')return player?'Enter':'Space';
 if(id==='bball'&&(code==='ShiftLeft'||code==='ShiftRight'))return player?'BasketGuestSprint':'ShiftLeft';
 return null;
}
function olSportKeyEdge(held,id,code,player,down,emit){
 const k=olSportKey(id,code,player);if(!k)return false;
 const already=Object.values(held).includes(k);
 if(down){if(Object.hasOwn(held,code))return true;held[code]=k;if(!already)emit(k,1)}
 else if(Object.hasOwn(held,code)){delete held[code];if(!Object.values(held).includes(k))emit(k,0)}
 return true;
}
function olSportRelease(held,emit){for(const k of new Set(Object.values(held)))emit(k,0);for(const code of Object.keys(held))delete held[code]}
function olSportInputBlocked(target){return !!target?.closest?.('input,textarea,select,button,[contenteditable="true"],#olp,.chat-input')}
function olSportsHostInput(ss,m){
 const gid=olSportId(ss);if(!olSport(gid)||!m||typeof m!=='object')return false;
 if(m.k!==undefined){
  const valid=['ArrowUp','ArrowDown','Enter',...(gid!=='kicker'?['ArrowLeft','ArrowRight']:[]),...(gid==='bball'?['BasketGuestSprint']:[])];
  if(!valid.includes(m.k)||!(m.d===0||m.d===1))return true;
  if(!m.d||(!idle&&!over&&cur)){if(!m.d||!K[m.k])rKey(m.k,m.d)}
  return true;
 }
 if(m.p){
  if(!['d','m','u','c'].includes(m.p)||!Number.isSafeInteger(m.i)||m.i<0||m.i>2147483647)return true;
  const pointers=ss.sportPointers||(ss.sportPointers=new Set()),id='g'+m.i;
  if(m.p==='c'){if(pointers.delete(id))pUp(1,id,true);return true}
  if(!Number.isFinite(m.x)||!Number.isFinite(m.y))return true;
  const x=cl(m.x,-60,W+60),y=cl(m.y,-60,H+60);
  if(m.p==='u'){if(pointers.delete(id)){pMove(1,id,x,y,false,true);pUp(1,id)}return true}
  if(idle||over||!cur)return true;
  if(m.p==='d'){if(!pointers.has(id)&&pointers.size<8){pointers.add(id);pDown(1,id,x,y,'touch')}}
  else if(pointers.has(id))pMove(1,id,x,y,false);
  return true;
 }
 return false;
}
function rKey(k,d){if(d){K[k]=1;if(idle||over||!cur||!cur.key)return;if(/^Digit/.test(k)&&!okp(1))return;gdef.id==='elf'?cur.key(k,1):cur.key(k)}else delete K[k]}
const HM={ArrowLeft:'KeyA',ArrowRight:'KeyD',ArrowUp:'KeyW',ArrowDown:'KeyS',Enter:'Space'};
addEventListener('keydown',e=>{if(window.FriendRanks?.isOpen()||!cur||ON?.role===1||(typeof OL!=='undefined'&&OL.sess?.reconnecting))return;if(['garagerepublic','robotforge'].includes(gdef?.id)&&e.target.closest?.('button,select')&&/^(Enter|Space|Arrow)/.test(e.code))return;if(ON?.role===0&&olSport(gdef?.id)){
 if(olSportInputBlocked(e.target)||OL.open||idle||over||e.ctrlKey||e.metaKey||e.altKey)return;
 const ss=OL.sess;if(ss&&olSportKeyEdge(ss.sportHostKeys||(ss.sportHostKeys={}),gdef.id,e.code,0,true,(k,d)=>{K[k]=1;if(!e.repeat)cur.key?.(k)})){e.preventDefault()}return;
 }if(/Arrow|Space|Enter/.test(e.code))e.preventDefault();const k=ON?(HM[e.code]||e.code):e.code;K[k]=1;if(idle){if(!ON&&(e.code=='Enter'||e.code=='Space'))go();return}if(ON&&/^Digit/.test(k)&&!okp(0))return;cur.key&&!over&&!e.repeat&&(gdef.id==='elf'?cur.key(k,ON?0:undefined):cur.key(k))});
addEventListener('keyup',e=>{if(ON?.role===0&&olSport(gdef?.id)){const ss=OL.sess;if(ss)olSportKeyEdge(ss.sportHostKeys||(ss.sportHostKeys={}),gdef.id,e.code,0,false,k=>{delete K[k]});return}if(ON?.role===1)return;delete K[e.code];if(ON)delete K[HM[e.code]]});
addEventListener('blur',()=>{const ss=typeof OL!=='undefined'&&OL.sess;if(ss?.role===0&&olSport(olSportId(ss)))olSportRelease(ss.sportHostKeys||{},k=>{delete K[k]})});
