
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
/* @deferred:pong */
/* @deferred:hockey */
/* @deferred:sumo */
let TNS=null,CHS=null,GCH=null;
/* Online: Der Gast bekommt den Zustand und zeichnet die Szene selbst – er steht immer unten, der Gegner oben */
/* Online-Schach: Der Gast zeichnet das Brett selbst (Figuren aufrecht, Seite nach Einstellung) */
const chessGuest=g=>{if(!GCH)GCH=chess(1);if(GCH.src!==CHS){GCH.src=CHS;GCH.load(CHS)}if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;GCH.draw();g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
/* @deferred:tennis */
/* @deferred:snakes */
/* @deferred:ttt */
const SKB=['#3a7bd5','#1fa5a0','#7a5cc7','#3f9b4f'],SKR=['#e0533d','#e08a2c','#c94f8a','#d1a31c'],TH=[0,5,15,30];
const AC=[['first','Erstes Match'],['ten','10 Matches'],['all','Alle Spiele probiert'],['hard','Computer (Schwer) besiegt'],['cup','Cup beendet'],['fast','Reaktion unter 250 ms'],['p25','25 Matches'],['p50','50 Matches'],['solo','Solo-Runde beendet'],['fav','Erster Favorit'],['color','Eigene Farbe gewählt'],['snake','Snake: 100 Punkte'],['tetris','4 Reihen auf einmal'],['shutout','Zu null gewonnen'],['chess','Schach gewonnen'],['online','Erstes Online-Match']];
/* Farbpalette: Blau und Rot sind frei, alle anderen werden durch Erfolge freigeschaltet */
const PAL=[{n:'Blau',c:'#3a7bd5'},{n:'Rot',c:'#e0533d'},
{n:'Grün',c:'#3f9b4f',u:'first'},{n:'Orange',c:'#e08a2c',u:'ten'},{n:'Türkis',c:'#1fa5a0',u:'all'},{n:'Violett',c:'#7a5cc7',u:'p25'},{n:'Pink',c:'#c94f8a',u:'fast'},{n:'Gold',c:'#d1a31c',u:'hard'},{n:'Anthrazit',c:'#4b5563',u:'cup'},{n:'Limette',c:'#7fa800',u:'snake'},{n:'Cyan',c:'#22a7d8',u:'tetris'},{n:'Karmin',c:'#a3162b',u:'shutout'},{n:'Indigo',c:'#3b3fb5',u:'online'},{n:'Braun',c:'#8a5a2b',u:'chess'},{n:'Silber',c:'#9aa3ad',u:'p50'}];
if(!S.skv){const mb=[0,4,5,2],mr=[1,3,6,7],o=S.sk||[0,0];S.sk=[mb[o[0]]??0,mr[o[1]]??1];S.skv=1;S.ucol=[...new Set([...(S.ucol||[]),...S.sk])]}
const colOK=i=>{const q=PAL[i];return!!q&&(!q.u||!!S.ach[q.u]||(S.ucol||[]).includes(i))};
const accName=id=>(AC.find(x=>x[0]==id)||[0,id])[1];
const ocI=()=>colOK(S.oc|0)?(S.oc|0):0;
const olCols=(h,g)=>{h=PAL[h]?h|0:0;g=PAL[g]?g|0:1;if(g==h)g=h==1?0:1;return[h,g]};
let TBw=9;
const turnW=()=>{if(over||!cur||!cur.who||isSolo())return 9;try{const w=cur.who();return w===0||w===1?w:9}catch(e){return 9}};
let TB0=null;
/* Zugfarbe: Hintergrund neben dem Spielfeld + Farbrahmen/Glow am Bildschirmrand + Ring um die Eck-Buttons; kurzer Puls beim Wechsel */
function setTb(col){const g=$('#game');if(!col){g.style.removeProperty('--tb');g.style.removeProperty('--tf');TB0=null;return}g.style.setProperty('--tb',col);g.style.setProperty('--tf',col);if(col!==TB0){TB0=col;g.classList.remove('tp');void g.offsetWidth;g.classList.add('tp')}}
function pageTurn(w){setTb(w===0?B:w===1?R:null)}
const skin=()=>{let a=S.sk[0]|0,b=S.sk[1]|0;if(!colOK(a))a=0;if(!colOK(b))b=1;if(a==b)b=a==1?0:1;if(ON&&ON.cols){B=ON.cols[0];R=ON.cols[1]}else{B=PAL[a].c;R=PAL[b].c}const r=document.documentElement.style;r.setProperty('--b',B);r.setProperty('--r',R)};
let BGC=null;
const bgc=(a,b)=>{BGC=[a||b,b||a]};

/* Separate Zeichenfläche hinter der Stage und dem Online-Videobild. */
const EXC=document.createElement('canvas');EXC.id='ex';EXC.setAttribute('aria-hidden','true');EXC.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block;border:0;border-radius:0;box-shadow:none;aspect-ratio:auto;background:none';
{const gm=document.getElementById('game');if(gm)gm.insertBefore(EXC,gm.firstChild)}
const EXX=EXC.getContext('2d');
/* Feste Spielumgebungen. Die vier Streifen liegen vollständig außerhalb der
   Stage. Ihre Motive bleiben quadratisch skaliert und innerhalb des sichtbaren Rands. */
const WORLD_ART={
  // Palette: Licht, Boden, Schatten, Akzent. Motive: oben, rechts, unten, links.
  tennis:  [['#ad794e','#76503c','#222b3c','#e3bc76'],'boards',[['benches','racket','bench'],['lamps','locker'],['locker','racket','locker'],['bench','lamps']]],
  pong:    [['#1a2656','#0c132e','#050816','#69cafa'],'circuits',[['panel','signal','panel'],['tower','signal'],['panel','grid','panel'],['signal','tower']]],
  hockey:  [['#a6d8ee','#457a9e','#153955','#ecf9ff'],'ice',[['seats','puck','seats'],['bench','puck'],['seats','skates','seats'],['skates','bench']]],
  snakes:  [['#527a61','#26463e','#13282a','#a7bc75'],'leaves',[['fern','log','fern'],['fern','mushrooms'],['log','mushrooms','fern'],['mushrooms','fern']]],
  sumo:    [['#64301d','#311716','#180e10','#fa9b49'],'faults',[['basalt','lava','basalt'],['lava','basalt'],['basalt','lava','basalt'],['basalt','lava']]],
  ttt:     [['#eee7f5','#d7d9ed','#989cc3','#6d6c9c'],'paper',[['pencil','doodles','pencil'],['clips','eraser'],['eraser','doodles','clips'],['pencil','clips']]],
  sudoku:  [['#f1e6c9','#dccba1','#ad9a6a','#7a8f6a'],'paper',[['pencil','doodles','pencil'],['eraser','clips'],['clips','pencil','eraser'],['doodles','pencil']]],
  react:   [['#394567','#1e2947','#0d1528','#f4be5c'],'circuits',[['lamps','beacon','lamps'],['beacon','panel'],['panel','wave','panel'],['wave','beacon']]],
  tug:     [['#d7e3ab','#87a66b','#4f7b50','#f4d18e'],'grass',[['flags','bench','flags'],['rope','crates'],['crates','rope','crates'],['bench','rope']]],
  curling: [['#517391','#284057','#101f32','#c8ebf8'],'ice',[['seats','stone','seats'],['brooms','bench'],['bench','brooms','stone'],['stone','brooms']]],
  blocks:  [['#303f70','#1d254e','#0f142d','#94a7fc'],'tiles',[['blockL','blockT','blockS'],['blockS','blockL'],['blockT','blockL','blockT'],['blockL','blockS']]],
  target:  [['#3f4164','#232943','#11162c','#e8a779'],'hatch',[['lamps','target','lamps'],['target','crates'],['crates','target','crates'],['crates','target']]],
  spot:    [['#514667','#302b46','#191b32','#ddbb84'],'paper',[['pictures','lamp','pictures'],['loupe','pictures'],['pictures','loupe','pictures'],['pictures','loupe']]],
  spinner: [['#3b3869','#202345','#0d1026','#75e3ef'],'circuits',[['turbine','lamps','turbine'],['ring','panel'],['panel','ring','panel'],['turbine','ring']]],
  clash:   [['#564464','#302943','#1b192e','#f2a088'],'paint',[['swatch','paintTin','swatch'],['brush','paintTin'],['paintTin','brush','paintTin'],['swatch','brush']]],
  memory:  [['#534174','#36264c','#1d142e','#d1aaea'],'velvet',[['frames','jewel','frames'],['cards','jewel'],['jewel','cards','jewel'],['frames','cards']]],
  chess:   [['#564a47','#302c31','#18191f','#c8a47a'],'boards',[['lamps','clock','lamps'],['books','chessPiece'],['chessPiece','books','chessPiece'],['clock','books']]],
  pool:    [['#67513f','#3b302d','#201e23','#e0b775'],'boards',[['poolLight','balls','poolLight'],['cueRack','balls'],['balls','cueRack','balls'],['cueRack','poolLight']]],
  mini:    [['#a2bb70','#6d9454','#386944','#e7ca85'],'grass',[['hedge','gazebo','hedge'],['pond','garden'],['garden','pond','gazebo'],['hedge','garden']]],
  micro:   [['#b1c6aa','#8cae8c','#567d69','#dcc991'],'grass',[['grove','paddock','grove'],['grove','pond'],['pond','paddock','grove'],['grove','paddock']]],
  ice:     [['#acd8e4','#6599ad','#30556f','#e3f7ff'],'ice',[['mountains','cabin','mountains'],['pines','iceFloes'],['iceFloes','pines','cabin'],['cabin','pines']]],
  racing:  [['#76a788','#48876a','#26594f','#f4d391'],'grass',[['cliffs','service','cliffs'],['pines','service'],['service','cliffs','pines'],['cliffs','service']]],
  bball:   [['#805a43','#4e403f','#252d3b','#f2b372'],'boards',[['seats','scoreLights','seats'],['lockers','bench'],['bench','basket','bench'],['basket','lockers']]],
  elf:     [['#557d71','#285845','#192b37','#efcf91'],'grass',[['floodlights','seats','floodlights'],['dugout','flags'],['flags','dugout','flags'],['dugout','floodlights']]],
  volley:  [['#f7d98f','#d4aa60','#6eaaa7','#fff2c4'],'sand',[['clouds','parasol','clouds'],['palms','surf'],['shells','parasol','shells'],['surf','palms']]],
  ludo:    [['#70554a','#493736','#282435','#ecd0a1'],'boards',[['lamps','dice','lamps'],['pawns','books'],['dice','pawns','dice'],['books','pawns']]],
  maumau:  [['#497b66','#275244','#132f2a','#e5bd75'],'velvet',[['lamp','cards','lamp'],['chips','cards'],['cards','chips','cards'],['lamp','chips']]]
};
const RACING_ART=[
  WORLD_ART.racing,
  [['#d7a15c','#a9683e','#633a31','#ffe1a0'],'sand',[['mesa','service','mesa'],['cactus','mesa'],['service','cactus','service'],['mesa','cactus']]],
  [['#a5c4db','#66869f','#304a62','#edf8ff'],'ice',[['mountains','service','mountains'],['pines','cabin'],['cabin','iceFloes','cabin'],['mountains','pines']]]
];

function worldBrush(ctx,p){
  const [light,mid,dark,accent]=p;
  const pale='#f4eedc',blue='#6aa9cf',red='#cb6f63',gold='#e8bd73',green='#508469';
  const rect=(x,y,w,h,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
  const oval=(x,y,rx,ry,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()};
  const path=(points,col,width=0)=>{
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(width){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
    else{ctx.closePath();ctx.fillStyle=col;ctx.fill()}
  };
  const arc=(x,y,r,a,b,width,col)=>{
    ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
  };
  const at=(x,y,a,s,draw)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);draw();ctx.restore()};
  return {light,mid,dark,accent,pale,blue,red,gold,green,rect,oval,path,arc,at};
}

function worldObjects(b){
  const {light,mid,dark,accent,pale,blue,red,gold,green,rect,oval,path,arc,at}=b;
  const panel=(col=accent)=>{
    rect(-42,-20,84,40,9,dark);rect(-39,-17,78,34,7,mid);
    rect(-31,-10,62,3,1,col);rect(-31,5,34,3,1,col);
    [-31,31].forEach(x=>oval(x,12,2,2,pale));
  };
  const bench=()=>{
    rect(-43,-14,86,33,6,'#0003');rect(-40,-17,80,30,4,dark);
    [-12,-4,4].forEach(y=>rect(-37,y,74,5,1,accent));
    [-29,29].forEach(x=>rect(x-3,-20,6,36,2,mid));
  };
  const seatRow=()=>{
    rect(-46,-17,92,34,6,dark);
    [-10,7].forEach((y,row)=>[-34,-17,0,17,34].forEach((x,i)=>{
      rect(x-6,y-5,12,10,3,[mid,light,accent][(i+row)%3]);
      rect(x-6,y+1,12,3,1,'#0003');
    }));
  };
  const broadleaf=(col=green)=>{
    oval(4,8,17,12,'#0003');oval(0,0,17,15,col);
    oval(-3,-4,12,10,light);oval(-6,-6,7,5,'#fff3');
  };
  const pine=()=>{
    rect(-2,8,4,13,1,dark);
    path([[-11,13],[-5,1],[-9,2],[0,-19],[9,2],[5,1],[11,13]],mid);
    path([[0,-19],[-6,-4],[2,-7],[6,-4]],pale);
  };
  const cards=(col=red)=>{
    [-.3,0,.28].forEach((a,i)=>at(-20+i*20,0,a,.8,()=>{
      rect(-13,-20,26,40,4,dark);rect(-12,-19,24,37,3,pale);
      rect(-9,-16,18,31,2,i===1?col:mid);
      path([[0,-7],[5,0],[0,7],[-5,0]],pale);
    }));
  };
  const flag=col=>{path([[0,-19],[0,18]],dark,3);path([[1,-18],[21,-16],[14,-7],[1,-5]],col)};
  const lightBar=()=>{
    rect(-36,-10,72,20,5,dark);rect(-32,-7,64,14,4,mid);
    [-24,-8,8,24].forEach(x=>{oval(x,0,7,7,accent+'55');oval(x,0,4,4,pale)});
  };
  const mountain=()=>{
    path([[-45,17],[-31,-8],[-15,5],[6,-23],[20,-6],[29,-13],[45,17]],dark);
    path([[-5,-10],[6,-23],[18,-8],[9,-11],[5,-7],[1,-12]],pale);
    path([[-45,17],[-31,-8],[-26,6],[-15,5],[-25,17]],mid);
  };
  const crate=()=>{
    rect(-16,-16,32,32,3,dark);rect(-13,-13,26,26,2,accent);
    path([[-10,-10],[10,10]],dark,2);path([[10,-10],[-10,10]],dark,2);
  };
  const building=(roof=dark)=>{
    rect(-29,-7,58,26,4,'#0003');rect(-25,-8,50,24,3,mid);
    path([[-30,-8],[-21,-19],[20,-19],[30,-8]],roof);
    rect(-18,-5,9,10,1,accent);rect(-4,-5,8,21,1,dark);rect(9,-5,9,10,1,accent);
  };
  const dice=col=>{
    rect(-13,-13,26,26,5,dark);rect(-12,-13,24,24,4,col);
    [[-6,-7],[6,-7],[0,-1],[-6,5],[6,5]].forEach(([x,y])=>oval(x,y,2,2,dark));
  };
  const paintBlock=(shape,col)=>{
    shape.forEach(([x,y])=>{
      rect(x*15-7,y*15-7,14,14,2,col);
      rect(x*15-5,y*15-5,10,3,1,'#fff4');
    });
  };
  return {
    bench,seats:seatRow,lamps:lightBar,panel,cabin:()=>building(red),cards,
    benches(){at(-22,-9,0,.48,bench);at(22,9,0,.48,bench)},
    locker(){rect(-43,-18,86,36,4,dark);[-28,0,28].forEach(x=>{rect(x-12,-15,24,30,2,mid);path([[x-6,-8],[x+6,-8]],accent,2);oval(x+7,2,2,2,pale)})},
    racket(){[-22,22].forEach((x,i)=>at(x,0,(i?1:-1)*.62,.8,()=>{rect(-3,4,6,16,2,accent);oval(0,-6,11,12,dark);oval(0,-7,9,10,i?red:blue);oval(10,9,4,4,pale)}))},
    signal(){path([[-40,8],[-24,8],[-16,-12],[4,-12],[12,8],[39,8]],dark,11);path([[-40,8],[-24,8],[-16,-12],[4,-12],[12,8],[39,8]],accent,3);oval(-39,8,4,4,pale);oval(39,8,4,4,pale)},
    tower(){rect(-38,-17,76,34,4,dark);[-26,-13,0,13,26].forEach((x,i)=>rect(x-3,8-i*4,6,5+i*4,2,i<3?blue:accent))},
    grid(){rect(-43,-19,86,38,5,dark);[-27,-9,9,27].forEach((x,i)=>[-9,9].forEach(y=>rect(x-5,y-4,10,8,2,i===1?accent:mid)))},
    puck(){oval(0,9,26,10,'#0003');oval(0,3,23,10,dark);oval(0,-2,23,9,mid);oval(-4,-4,15,4,light)},
    skates(){[-17,17].forEach(x=>at(x,0,-.15,.85,()=>{path([[-11,11],[11,11],[15,7]],pale,3);path([[-8,10],[-7,4],[8,4],[8,11]],accent,2);path([[-14,4],[-14,-12],[-4,-12],[-2,-3],[10,-3],[13,4]],dark);path([[-7,-7],[-1,-7],[-7,-2],[-1,-2]],pale,1)}))},
    fern(){[-29,3,31].forEach((x,i)=>at(x,2,(i-1)*.36,i===1?1:.72,()=>{path([[0,17],[0,-17]],dark,2);[-11,-4,3,10].forEach((y,j)=>{oval(-5-j*.6,y+2,7,3,mid);oval(5+j*.6,y,7,3,accent)})}))},
    log(){at(0,0,-.15,1,()=>{rect(-34,-12,68,24,9,dark);rect(-28,-9,52,16,6,'#805d42');path([[-22,-4],[15,-4]],accent,2);oval(25,0,10,12,accent);oval(25,0,6,8,'#805d42');oval(25,0,3,4,accent)})},
    mushrooms(){[-26,-6,18,35].forEach((x,i)=>{const y=i%2?7:-1;rect(x-2,y,4,12,1,pale);oval(x,y,8+i%2*4,5,i%2?gold:red);oval(x-3,y-1,2,1.4,pale)})},
    basalt(){[-29,-8,14,33].forEach((x,i)=>{const h=[10,18,14,9][i];path([[x-10,15],[x-11,-h+5],[x-5,-h-3],[x+4,-h-4],[x+10,-h+2],[x+11,15]],i%2?dark:mid);path([[x-11,-h+5],[x-5,-h-3],[x+4,-h-4],[x+10,-h+2],[x,-h+6]],light)})},
    lava(){oval(0,2,43,17,dark);path([[-36,3],[-25,-6],[-14,-5],[0,4],[14,2],[24,-8],[36,-3]],red,12);path([[-36,3],[-25,-6],[-14,-5],[0,4],[14,2],[24,-8],[36,-3]],gold,4)},
    pencil(){[-13,11].forEach((y,i)=>at(0,y,-.12+i*.26,.9,()=>{rect(-33,-4,61,8,2,i?red:blue);rect(-37,-4,10,8,2,mid);path([[27,-4],[39,0],[27,4]],gold);path([[34,-1.7],[39,0],[34,1.7]],dark)}))},
    doodles(){[[-28,0],[26,0]].forEach(([x,y],i)=>at(x,y,i?.12:-.12,1,()=>{rect(-16,-16,32,32,5,pale);if(i)arc(0,0,8,0,Math.PI*2,2.5,red);else{path([[-7,-7],[7,7]],blue,2.5);path([[7,-7],[-7,7]],blue,2.5)}}))},
    clips(){[-23,0,23].forEach((x,i)=>at(x,0,(i-1)*.38,.85,()=>{path([[1,-11],[-5,-11],[-7,-6],[-7,10],[-3,14],[4,14],[7,10],[7,-6],[3,-7],[0,-4],[0,8]],i%2?blue:accent,2.4)}))},
    eraser(){at(0,0,-.16,1,()=>{rect(-25,-13,50,28,5,'#0002');rect(-25,-15,50,28,5,red);rect(-15,-15,27,28,0,pale);path([[-8,-5],[6,-5]],mid,2)})},
    beacon(){rect(-29,-15,58,30,8,dark);[-17,0,17].forEach((x,i)=>{oval(x,0,6,6,[red,accent,'#7ecb9e'][i]);oval(x-1,-1,2,2,pale)})},
    wave(){rect(-44,-16,88,32,6,dark);path([[-37,0],[-22,0],[-15,-8],[-8,9],[0,-11],[7,3],[20,3],[26,0],[37,0]],accent,2.5)},
    flags(){[-23,2,27].forEach((x,i)=>at(x,0,0,.72,()=>flag([red,gold,blue][i])))},
    rope(){oval(0,8,34,11,'#0003');[8,12,16].forEach((r,i)=>arc(0,1,r,.1,6.1,2.3,i%2?light:accent));path([[15,0],[26,7],[38,6]],accent,2.7)},
    crates(){at(-18,1,-.12,.8,crate);at(18,-2,.12,.9,crate)},
    stone(){[-24,24].forEach((x,i)=>{oval(x,5,17,10,'#0003');oval(x,1,16,10,light);oval(x,-2,14,8,pale);rect(x-7,-7,14,5,2,i?red:blue)})},
    brooms(){[-13,11].forEach((y,i)=>at(0,y,i?-.12:.12,.95,()=>{path([[-35,3],[22,3]],accent,3);rect(18,-2,19,10,3,i?red:blue);rect(20,6,16,3,1,pale)}))},
    blockL(){paintBlock([[-2,-.5],[-1,-.5],[0,-.5],[0,.5]],blue);paintBlock([[1.3,-.5],[2.3,-.5],[1.3,.5],[2.3,.5]],gold)},
    blockT(){paintBlock([[-2,-.5],[-1,-.5],[0,-.5],[-1,.5]],'#ab91da');paintBlock([[1.3,.5],[2.3,.5],[2.3,-.5]],blue)},
    blockS(){paintBlock([[-2,.5],[-1,.5],[-1,-.5],[0,-.5]],green);paintBlock([[1.3,-.5],[1.3,.5],[2.3,.5]],red)},
    target(){[-24,24].forEach((x,i)=>{oval(x,0,17,17,dark);[13,10,6,3].forEach((r,j)=>oval(x,0,r,r,j%2?i?blue:red:pale))})},
    pictures(){[-27,0,27].forEach((x,i)=>{const y=i===1?-2:3;rect(x-11,y-13,22,26,2,dark);rect(x-9,y-11,18,22,2,accent);rect(x-7,y-9,14,18,1,[blue,mid,green][i]);path([[x-6,y+7],[x-2,y],[x+1,y+3],[x+4,y-2],[x+6,y+7]],pale)})},
    lamp(){rect(-20,12,40,4,2,dark);rect(-2,-3,4,16,1,dark);path([[-15,-4],[-10,-18],[10,-18],[15,-4]],accent);oval(0,-4,15,3,pale)},
    loupe(){at(0,0,.55,1,()=>{rect(8,-3,25,7,2,accent);oval(-5,0,16,16,dark);oval(-5,0,12,12,blue);arc(-5,0,8,3.8,5.1,2,pale)})},
    turbine(){[-23,23].forEach((x,i)=>at(x,0,i*.7,1,()=>{oval(0,0,18,18,dark);oval(0,0,15,15,mid);for(let a=0;a<6;a++)at(0,0,a*Math.PI/3,1,()=>path([[1,-2],[12,-9],[9,0],[3,4]],accent));oval(0,0,4,4,pale)}))},
    ring(){[-22,22].forEach(x=>{oval(x,0,17,17,dark);arc(x,0,12,0,6.28,3,accent);arc(x,0,8,.35,4.7,1.5,blue)})},
    swatch(){[-28,-9,10,29].forEach((x,i)=>at(x,0,(i-1.5)*.11,.84,()=>{rect(-11,-15,22,30,3,pale);rect(-8,-12,16,16,2,[blue,red,gold,green][i]);rect(-7,7,10,2,1,mid)}))},
    paintTin(){[-24,0,24].forEach((x,i)=>{rect(x-9,-3,18,17,2,dark);rect(x-7,3,14,6,1,pale);oval(x,-4,10,5,light);oval(x,-6,8,4,[blue,red,gold][i])})},
    brush(){at(0,0,-.2,1,()=>{rect(-37,-3,49,6,3,gold);rect(6,-6,13,12,2,light);path([[18,-6],[32,-4],[40,0],[32,5],[18,6]],red);path([[21,-2],[34,0]],pale,1)})},
    frames(){[-24,24].forEach((x,i)=>{rect(x-19,-16,38,32,5,dark);rect(x-15,-12,30,24,3,accent);rect(x-12,-9,24,18,2,mid);oval(x,0,6,7,i?blue:red)})},
    jewel(){[-25,0,25].forEach((x,i)=>{path([[x-10,-3],[x-5,-11],[x+5,-11],[x+10,-3],[x,10]],i%2?blue:accent);path([[x-5,-11],[x-10,-3],[x+10,-3]],pale)})},
    clock(){rect(-35,-15,70,30,6,dark);[-17,17].forEach(x=>{oval(x,0,11,11,pale);path([[x,-6],[x,0],[x+4,2]],dark,1.7);rect(x-4,-19,8,5,2,accent)})},
    books(){[-25,-13,1,16,28].forEach((x,i)=>at(x,0,i===3?.22:0,1,()=>{rect(-6,-14+i%3*2,12,30-i%3*2,2,[red,mid,green,accent,blue][i]);rect(-4,7,8,2,1,pale)}));rect(-39,16,78,3,1,dark)},
    chessPiece(){[-23,0,23].forEach((x,i)=>at(x,1,0,1,()=>{const col=i%2?accent:pale;oval(0,12,9,3,dark);path([[-7,10],[-4,3],[-3,-4],[3,-4],[4,3],[7,10]],col);oval(0,-7,5,5,col);rect(-8,9,16,4,2,col)}))},
    poolLight(){[-20,20].forEach((x,i)=>{oval(x,10,14,7,accent+'44');path([[x-12,7],[x-6,-9],[x+6,-9],[x+12,7]],i?green:mid);oval(x,7,12,3,pale);rect(x-2,-15,4,6,1,dark)})},
    balls(){[-23,-8,8,23].forEach((x,i)=>{oval(x+2,2,7,7,'#0003');oval(x,0,7,7,[gold,blue,red,pale][i]);oval(x-2,-2,2,2,pale)})},
    cueRack(){rect(-46,-14,92,28,5,dark);[-7,0,7].forEach((y,i)=>{path([[-37,y],[37,y]],i===1?red:accent,2.7);path([[31,y],[37,y]],pale,2.2)})},
    hedge(){[-31,-15,2,19,34].forEach((x,i)=>at(x,(i%2)*5-2,0,.76,()=>broadleaf(i%2?mid:green)))},
    gazebo(){oval(3,10,33,12,'#0003');[-19,19].forEach(x=>rect(x-2,-7,4,23,1,dark));path([[-30,-6],[0,-19],[30,-6],[24,1],[-24,1]],accent);path([[0,-19],[-12,-5],[11,-5]],pale)},
    pond(){oval(0,0,43,16,dark);oval(-3,-2,38,13,blue);path([[-26,-2],[-15,-6],[5,-8],[16,-6]],pale,1.6);[[13,3],[27,-3],[-24,3]].forEach(([x,y])=>oval(x,y,4,2,green))},
    garden(){rect(-43,-14,86,28,8,mid);[-30,-15,0,15,30].forEach((x,i)=>{oval(x,0,7,7,green);oval(x-2,-2,3.6,3.6,[gold,red,pale][i%3]);oval(x+3,3,2.5,2.5,pale)})},
    grove(){[[-30,4,.72],[-12,-5,.87],[13,3,1],[34,4,.7]].forEach(([x,y,s],i)=>at(x,y,0,s,()=>broadleaf(i%2?mid:green)))},
    paddock(){rect(-43,-16,86,33,6,dark);rect(-39,-13,78,27,4,'#6a756b');[-22,0,22].forEach((x,i)=>{path([[x-8,11],[x-8,-10]],pale,1);rect(x-4,-7,12,17,3,[blue,red,pale][i]);rect(x-3,-4,10,4,1,dark)});path([[31,10],[31,-10]],pale,1)},
    mountains:mountain,
    pines(){[-29,-9,13,34].forEach((x,i)=>at(x,2,0,[.72,1,.84,.68][i],pine))},
    iceFloes(){[-27,3,31].forEach((x,i)=>{const y=i%2?4:-3;path([[x-12,y],[x-5,y-9],[x+10,y-7],[x+13,y+1],[x+2,y+7],[x-11,y+5]],light);path([[x-8,y+1],[x,y-6],[x+7,y-4]],pale,1.2)})},
    cliffs(){path([[-44,9],[-36,-7],[-18,-4],[-5,-13],[11,-7],[25,-15],[43,-4],[43,15],[-44,15]],dark);path([[-42,8],[-35,-7],[-18,-4],[-5,-13],[11,-7],[25,-15],[42,-4]],accent,3);path([[-15,9],[-8,3],[7,6],[24,-2]],blue,2)},
    service(){at(-7,0,0,.9,()=>building(accent));rect(25,-3,17,15,3,dark);rect(27,-7,13,9,2,red);rect(29,-5,9,4,1,pale)},
    mesa(){path([[-44,16],[-27,4],[-18,-15],[8,-15],[18,-7],[31,-8],[44,16]],dark);path([[-25,4],[-18,-15],[8,-15],[18,-7],[31,-8],[37,4]],light);path([[-31,10],[-7,6],[15,10],[39,8]],accent,2)},
    cactus(){[-27,0,27].forEach((x,i)=>at(x,1,0,i===1?1:.75,()=>{path([[0,15],[0,-15]],green,5);path([[0,2],[-8,0],[-9,-7]],green,4);path([[0,7],[8,4],[9,-5]],green,4);oval(-1,-14,2,2,accent)}))},
    scoreLights(){rect(-39,-13,78,26,6,dark);[-27,-16,16,27].forEach((x,i)=>{rect(x-3,-5,6,10,1,i<2?red:gold);rect(x-2,-3,4,6,1,dark)});oval(0,0,3,3,pale)},
    lockers(){rect(-44,-17,88,34,4,dark);[-32,-11,11,32].forEach((x,i)=>{rect(x-9,-14,18,28,2,i%2?mid:light);path([[x-4,-8],[x+4,-8]],accent,1.5);oval(x+5,3,1.5,1.5,pale)})},
    basket(){rect(-29,-17,58,12,3,dark);rect(-26,-15,52,8,2,pale);path([[-13,-2],[-8,12],[8,12],[13,-2]],pale,2);path([[-6,-2],[1,12],[6,-2]],pale,1.5);oval(0,-2,15,4,red);oval(0,-2,11,2,dark)},
    floodlights(){[-22,22].forEach(x=>at(x,4,0,.68,()=>{path([[0,18],[0,-10]],dark,4);lightBar()}))},
    dugout(){rect(-39,-15,78,31,10,dark);rect(-35,-12,70,19,6,light);rect(-33,-7,66,21,6,mid);[-23,0,23].forEach(x=>rect(x-8,2,16,6,2,pale))},
    clouds(){[-22,22].forEach((x,i)=>{oval(x,4,23,8,pale);oval(x-8,-1,9,8,'#fff3');oval(x+5,-3,11,i?10:12,pale)})},
    parasol(){[-23,25].forEach((x,i)=>at(x,0,i?.18:-.18,.74,()=>{oval(5,16,17,5,'#0003');path([[0,16],[0,-13]],dark,3);path([[-23,-2],[-15,-12],[0,-18],[15,-12],[23,-2]],i?blue:red);path([[-8,-2],[0,-18],[8,-2]],pale)}))},
    palms(){[-23,23].forEach((x,i)=>at(x,-1,i?.14:-.1,.85,()=>{path([[-2,19],[2,4],[0,-8]],dark,4);path([[0,-8],[-9,-16],[-21,-12],[-13,-5],[0,-8],[13,-17],[22,-10],[11,-6],[0,-8],[8,0],[17,2],[12,5]],green);oval(0,-7,3,3,gold)}))},
    surf(){[-10,12].forEach((y,i)=>at(0,y,i?.12:-.12,.84,()=>{oval(0,0,40,8,i?blue:red);path([[-31,0],[30,0]],pale,2);rect(15,-3,7,6,2,dark)}))},
    shells(){[-29,-8,14,32].forEach((x,i)=>at(x,1,i*.38-.5,.82,()=>{oval(0,7,10,3,'#0002');path([[-10,0],[-9,-4],[-5,-8],[0,-9],[5,-8],[9,-4],[10,0],[0,8]],i%2?pale:gold);[-5,0,5].forEach(z=>path([[0,5],[z,-6]],mid,1))}))},
    dice(){at(-17,0,-.27,.95,()=>dice(pale));at(17,0,.26,.95,()=>dice(accent))},
    pawns(){[-29,-9,11,31].forEach((x,i)=>{const col=[red,blue,gold,green][i];oval(x,9,8,4,'#0003');path([[x-7,8],[x-3,1],[x-3,-3],[x+3,-3],[x+3,1],[x+7,8]],col);oval(x,-6,5,5,col);oval(x-2,-7,1.6,1.6,pale)})},
    chips(){[-26,-9,9,26].forEach((x,i)=>{[6,3,0,-3-i%2*3].forEach(y=>{oval(x,y,9,4,dark);oval(x,y-1,8,3,[red,gold,blue,green][i]);oval(x,y-1,4,1.6,pale)})})}
  };
}

function worldGround(ctx,w,h,style,b){
  const {light,mid,dark,accent,path,oval,rect}=b;
  const sky=ctx.createLinearGradient(0,0,w*.35,h);
  sky.addColorStop(0,dark);sky.addColorStop(.52,mid);sky.addColorStop(1,light);
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const mark=['grass','ice','sand','paint','leaves'].includes(style)?light:accent;
  ctx.save();
  switch(style){
    case 'grass':
    case 'sand':
    case 'ice':
    case 'leaves':
    case 'paint': {
      const field=style==='grass'||style==='leaves',spread=style==='paint';
      const curves=[
        [[0,.22],[.2,.09],[.34,.4],[.59,.24],[.79,.1],[.85,.35],[1,.21]],
        [[0,.75],[.19,.96],[.41,.56],[.57,.73],[.72,.92],[.88,.75],[1,.57]]
      ];
      curves.forEach((v,i)=>{
        ctx.beginPath();ctx.moveTo(v[0][0]*w,v[0][1]*h);
        ctx.bezierCurveTo(v[1][0]*w,v[1][1]*h,v[2][0]*w,v[2][1]*h,v[3][0]*w,v[3][1]*h);
        ctx.bezierCurveTo(v[4][0]*w,v[4][1]*h,v[5][0]*w,v[5][1]*h,v[6][0]*w,v[6][1]*h);
        ctx.lineWidth=Math.max(9,Math.min(w,h)*(spread?.19:field?.045:.06));
        ctx.strokeStyle=i===0?mark:dark;ctx.globalAlpha=spread?.32:.27;ctx.stroke();
        ctx.globalAlpha=.22;ctx.lineWidth=2;ctx.strokeStyle=accent;ctx.stroke();
      });
      [[.08,.44],[.17,.77],[.29,.2],[.4,.91],[.54,.12],[.67,.88],[.74,.22],[.88,.11],[.93,.79]].forEach(([x,y],i)=>{
        ctx.globalAlpha=.26;x*=w;y*=h;const unit=Math.max(2,Math.min(w,h)/110);
        if(field)path([[x-unit*2,y+unit],[x,y-unit],[x+unit*2,y]],accent,1.4);
        else if(style==='ice')path([[x-unit*2,y-unit],[x,y+unit],[x+unit*3,y-unit]],accent,1.4);
        else oval(x,y,unit*(2+i%3),unit*.8,accent);
      });
      break;
    }
    case 'boards':
    case 'tiles':
    case 'hatch':
    case 'circuits': {
      const pitch=style==='tiles'?48:style==='hatch'?34:38;
      ctx.globalAlpha=.24;
      for(let y=pitch*.5;y<h;y+=pitch){
        const row=Math.floor(y/pitch);
        if(style==='boards')path([[0,y],[w,y]],dark,2);
        for(let x=pitch*(row%2?.5:1);x<w;x+=pitch){
          if(style==='boards')path([[x,y],[x,y+pitch]],dark,1);
          else if(style==='tiles')rect(x-9,y-9,18,18,2,row%2?dark:accent);
          else if(style==='hatch')path([[x-7,y+6],[x+7,y-6]],accent,1.4);
          else{
            path([[x-8,y+6],[x,y+6],[x+6,y],[x+14,y]],accent,1);
            oval(x+14,y,1.4,1.4,accent);
          }
        }
      }
      break;
    }
    case 'faults':
      ctx.globalAlpha=.4;
      for(let i=0;i<5;i++){
        const x=w*(.12+i*.19),y=h*(i%2?.72:.27);
        path([[x-w*.1,y-h*.13],[x-w*.035,y],[x+w*.04,y-h*.07],[x+w*.095,y+h*.06]],'#ac482a',3);
        path([[x+w*.04,y-h*.07],[x+w*.065,y-h*.15]],accent,1.6);
      }
      break;
    case 'paper':
    case 'velvet':
      ctx.globalAlpha=style==='paper'?.16:.26;
      for(let x=18;x<w;x+=36){
        path([[x,0],[x,h]],style==='paper'?dark:light,style==='paper'?1:2);
      }
      if(style==='paper')for(let y=18;y<h;y+=36)path([[0,y],[w,y]],dark,1);
      break;
  }
  ctx.restore();
}

function worldStrip(ctx,box,features,objects,brush,vertical){
  const [x,y,w,h]=box;
  if(w<2||h<2)return;
  ctx.save();
  ctx.translate(x+w/2,y+h/2);
  if(vertical)ctx.rotate(Math.PI/2);
  const length=vertical?h:w,depth=vertical?w:h;
  const scale=Math.min(2.15,depth/61,length/(features.length*109));
  const {path,at,dark,accent}=brush;
  // Die Schienen, Wege und Einfassungen sind als Flächenkanten angelegt.
  ctx.lineCap='butt';
  ctx.fillStyle=dark;ctx.globalAlpha=.34;
  ctx.fillRect(-length/2,-depth*.31,length,depth*.62);
  ctx.globalAlpha=1;
  ctx.globalAlpha=.38;
  path([[-length/2,-depth*.34],[length/2,-depth*.34]],accent,Math.min(3,depth*.08));
  path([[-length/2,depth*.34],[length/2,depth*.34]],accent,Math.min(3,depth*.08));
  ctx.globalAlpha=1;
  features.forEach((name,i)=>{
    const x=(i+.5)*length/features.length-length/2;
    at(x,0,0,scale,objects[name]);
  });
  ctx.restore();
}

let worldLayout='';
function paintGameWorld(id,surface,variant){
  if(id==='garagerepublic')return;
  const art=id==='racing'?RACING_ART[variant]||WORLD_ART.racing:WORLD_ART[id];
  const game=document.getElementById('game'),w=game.clientWidth,h=game.clientHeight;
  if(!w||!h||!document.body.classList.contains('playing'))return;
  if(!art){if(worldLayout){EXX.setTransform(1,0,0,1,0,0);EXX.clearRect(0,0,EXC.width,EXC.height);worldLayout=''}return}
  const r=surface.getBoundingClientRect(),g=game.getBoundingClientRect();
  const x0=Math.max(0,r.left-g.left),x1=Math.min(w,r.right-g.left);
  const y0=Math.max(0,r.top-g.top),y1=Math.min(h,r.bottom-g.top);
  if(x1<=x0||y1<=y0)return;
  const scale=Math.min(2,devicePixelRatio||1),layout=[id,variant,w,h,x0,x1,y0,y1,scale].join('|');
  if(layout===worldLayout&&EXC.width===Math.round(w*scale)&&EXC.height===Math.round(h*scale))return;
  const pw=Math.round(w*scale),ph=Math.round(h*scale);
  if(EXC.width!==pw||EXC.height!==ph){EXC.width=pw;EXC.height=ph}
  EXX.setTransform(pw/w,0,0,ph/h,0,0);
  const [palette,ground,features]=art,brush=worldBrush(EXX,palette),objects=worldObjects(brush);
  worldGround(EXX,w,h,ground,brush);
  worldStrip(EXX,[0,0,w,y0],features[0],objects,brush,false);
  worldStrip(EXX,[x1,y0,w-x1,y1-y0],features[1],objects,brush,true);
  worldStrip(EXX,[0,y1,w,h-y1],features[2],objects,brush,false);
  worldStrip(EXX,[0,y0,x0,y1-y0],features[3],objects,brush,true);
  // Die Stage verdeckt die Umgebung. Kein transparentes Loch, das beim Drehen veralten kann.
  worldLayout=layout;
}

const bg=(a,b)=>{const nv=V.por&&!V.on,w_=nv?480:W,h_=nv?(V.ph||800):H,g=c.createLinearGradient(0,0,0,h_);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w_,h_);};
const gl=(col,b=18)=>{c.shadowColor=col;c.shadowBlur=S.anim?b:0},ng=()=>{c.shadowBlur=0};
const RULES={tennis:'Bewege deinen Schläger (Maus, Finger, WASD oder Pfeiltasten) in deiner Tischhälfte. Der Ball wird automatisch getroffen, sobald er nach dem Aufspringen in Reichweite ist. Ein schneller Schwung nach vorn gibt Tempo und Topspin, ein Zurückziehen Backspin. Der Ball muss übers Netz und auf der gegnerischen Hälfte aufspringen; springt er zweimal auf deiner Seite auf, geht der Punkt weg. Aufschlag wechselt alle 2 Punkte; bis 11 (Ziel 5) mit 2 Punkten Vorsprung. Zu zweit am selben Gerät siehst du den Tisch von oben, für beide gleich: Spieler 1 unten bzw. links, Spieler 2 oben bzw. rechts (WASD bzw. Pfeiltasten, oder du führst den Schläger mit dem Finger auf deiner Tischhälfte). Hochkant ist in den Einstellungen wählbar.',pong:'Lenke den Ball mit deinem Schläger zurück. Verpasst dein Gegner ihn, bekommst du einen Punkt – mit jedem Treffer wird der Ball schneller.',hockey:'Schieß den Puck ins gegnerische Tor. Er prallt von Banden und Schlägern ab – wer zuerst das Ziel erreicht, gewinnt.',snakes:'Sammle leuchtende Punkte und werde länger. Wer gegen Wand oder Schlange fährt, scheidet aus – der Überlebende gewinnt die Runde.',sumo:'Lava-Arena: Der Boden besteht aus Kacheln, die unter dir wegbröckeln, sobald du sie betrittst – bleib in Bewegung! Rammen schiebt den Gegner. Mit dem Sprung (Leertaste / Enter / antippen) fliegst du über Lücken und den Gegner hinweg – in der Luft bist du nicht rammbar und zerbrichst nichts. Meteore schlagen zufällig ein. Wer in die Lava fällt, verliert die Runde.',ttt:'Setze abwechselnd X und O. Drei in einer Reihe gewinnen die Runde.',react:'Warte auf das grüne ★ und drücke so schnell du kannst. Wer zu früh oder bei ▲ drückt, verliert die Runde.',tug:'Tippe so schnell du kannst (spammen!), um das Seil auf deine Seite zu ziehen. Wer in den gelben Moment trifft, bekommt einen Extra-Ruck.'};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let coinB=0;
function begin(){if(!idle)return;idle=0;t0=now();$('#ov').style.display='none';ON&&ON.role==0&&ON.send&&ON.send({o:null});snd(700,.1)}
function go(){if(!idle||coinB)return;
  if(!cur||!cur.first||isSolo()||(ON&&ON.role!=0))return begin();
  const c0=cur,f=Math.random()<.5?0:1,col=f?R:B,nm=esc(f?n2():n1),sp=(c,x)=>`<i style="transform:translateZ(${x}px)"></i>`;
  let th='';for(let z=-4;z<=4;z+=2)th+=sp(0,z);
  coinB=1;
  showOv(`<div class=coinw style='--b:${B};--r:${R}'><div class=kick>Münzwurf</div><div class=jump><div class=coin style='--end:${1800+f*180}deg;--c:${B}'>${th}<b class=fr style='--c:${B}'>1<small>${esc(n1)}</small></b><b class=bk style='--c:${R}'>2<small>${esc(n2())}</small></b></div></div><div class=cshadow></div><h2 class=coinres style='--c:${col}'><span>${nm} beginnt!</span></h2></div>`);
  [0,160,340,560,820,1130,1500].forEach(t=>setTimeout(()=>{if(cur===c0)snd(900-t/3,.03)},t));
  setTimeout(()=>snd(f?520:660,.25,'triangle'),2050);
  setTimeout(()=>{coinB=0;if(cur!==c0||!idle)return;try{c0.first(f)}catch(e){}begin()},3000);
}
/* Was der Zielwert (3/5/7) im jeweiligen Spiel konkret bedeutet */
const GOALS={kicker:v=>v+' Tore',pong:v=>v+' Punkte',tennis:v=>({3:7,5:11,7:21}[v])+' Punkte',hockey:v=>v+' Tore',volley:v=>v+' Punkte',snakes:v=>Math.ceil(v/2)+' Siege',sumo:v=>Math.ceil(v/2)+' Siege',cup:v=>v+' Spiele',ttt:v=>Math.ceil(v/2)+' Siege',tug:v=>Math.ceil(v/2)+' Siege',spinner:v=>Math.ceil(v/2)+' Siege',elf:v=>v+' Schüsse',mini:v=>Math.min(v,MG_POOL.length)+' Bahnen',memory:v=>(v<4?16:v<6?24:36)/2+' Paare',sudoku:v=>({3:30,5:40,7:50}[v]||40)+' Felder',clash:v=>v*2+' Züge',target:v=>(v==3?30:v==5?45:60)+' s',spot:v=>({3:2,5:3,7:4}[v])+' Bilder',bball:v=>(30+v*5)+' s',micro:v=>({3:2,5:3,7:5}[v])+' Runden',racing:v=>v==3?'0,8 km':v==5?'1,4 km':'2,0 km'};
const goalOf=(id,v)=>GOALS[id]?GOALS[id](v):null;
GOALS.driftduell=v=>`${[3,5,7].includes(v)?v:3} Kurven je Sektor`;
const goalLbl=(g,v)=>(g.id=='snakes'||g.id=='sudoku')&&isSolo()?null:goalOf(g.id,v);
function driftModeNav(mode){
  return `<div class="seg drift-modes" role="group" aria-label="Spielmodus">${[['endless','Endlos'],['race','Race']].map(([value,label])=>`<button type="button" class="${value===mode?'on':''}" data-drift-mode="${value}" aria-pressed="${value===mode}">${label}</button>`).join('')}</div>`;
}
function intro(){if(gdef.campaign||gdef.id==='pulsecircuit'){idle=0;$('#ov').style.display='none';$('#hint').textContent=gdef.h;return}if(gdef.id=='fabrik'){idle=0;$('#hint').textContent=gdef.h;cur.boot();return}if(ROOMG.includes(gdef.id)||gdef.id==='driftduell'&&cur.showSetup){idle=0;$('#hint').textContent=gdef.id==='driftduell'?'A/D oder ←/→ lenken · S/↓ bremst':gdef.h;cur.showSetup();return}idle=1;const g=gdef,again=()=>{clearInput();PA=[];cur=g.mk();intro();$('#hint').textContent=g.h+(isSolo()?' · Solo: spiele auf Highscore':'')};
showOv(`<div class=intro style='--k:${KC[g.cat]||"#888"}'><div class=ipic>${g.th?'<img alt="" src="'+g.th+'">':g.ic}</div><div class=itx><div class=kick>${g.cat} · ${g.soloOnly?'Solo':'1–2 Spieler'}</div><h2>${g.n}</h2>${g.id==='driftduell'&&!ON?driftModeNav('endless'):''}<p class=lead>${g.d}</p><h4>So funktioniert’s</h4><p>${isSolo()?(g.soloRules||RULES[g.id]):RULES[g.id]}</p><h4>Steuerung</h4><p>${g.h}</p><h4>Einstellungen</h4><div class=bar style='justify-content:flex-start'><div class=seg id=im></div><div class=seg id=id></div>${g.id==='chess'&&!ON&&S.cpu===1?'<div style="flex-basis:100%"><small>Deine Farbe</small><div class=seg id=ichess></div></div>':''}<div class=seg id=it${goalLbl(g,3)?'':' style=display:none'}></div></div><button class=btn id=ig>Spiel starten</button>${olDuelGame(g.id)?'<button class="btn g" id=igonline>🌐 Online gegen Freunde</button>':''}</div></div>`);
seg('im','cpu',g.soloOnly?[[2,'Solo']]:[[0,'2 Spieler'],[1,'Gegen Computer'],...(g.solo&&!cup?[[2,'Solo']]:[])],again);seg('id','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],again);if(goalLbl(g,3))seg('it','t',[3,5,7].map(v=>[v,goalLbl(g,v)]),again);if($('#ichess')){S.chessColor=S.chessColor==='b'?'b':'w';seg('ichess','chessColor',[['w','♔ Weiß'],['b','♚ Schwarz']],again)}bd('ig',go);bd('igonline',()=>olOpenGame(g.id))}
/* Spielansicht: Auto = auf Touch-Geräten (Handy/Tablet/iPad) Bildschirm ausfüllen + Scrollen/Zoomen sperren, am PC Vollbild */
const isTouchDev=()=>{try{return matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1}catch(e){return false}};
const vmFit=()=>S.vm=='fit'||(S.vm!='full'&&isTouchDev());
const LOCK={meta:null,on:0,zoom:0};
(function(){
  const stop=e=>{if(LOCK.zoom&&e.cancelable)e.preventDefault()};
  ['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,stop,{passive:false,capture:true}));
  document.addEventListener('touchmove',e=>{if(e.touches.length>1||(e.scale&&e.scale!==1))stop(e)},{passive:false,capture:true});
  // Do not swallow rapid taps: touch-action handles double-tap zoom.
  document.addEventListener('wheel',e=>{if(LOCK.zoom&&e.ctrlKey){stop(e);e.stopPropagation()}},{passive:false,capture:true});
  document.addEventListener('keydown',e=>{if(LOCK.zoom&&(e.ctrlKey||e.metaKey)&&(['+','-','=','0','Add','Subtract'].includes(e.key)||['NumpadAdd','NumpadSubtract','Numpad0'].includes(e.code)))stop(e)},{capture:true});
})();
function zoomOn(){
  if(LOCK.zoom)return;LOCK.zoom=1;
  const m=document.querySelector('meta[name=viewport]');if(m){LOCK.meta=m.content;m.content='width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover'}
}
function zoomOff(){
  if(!LOCK.zoom)return;LOCK.zoom=0;
  const m=document.querySelector('meta[name=viewport]');if(m&&LOCK.meta!==null)m.content=LOCK.meta;LOCK.meta=null
}
function lockOn(){
  if(LOCK.on)return;LOCK.on=1;document.body.classList.add('lock');document.documentElement.classList.add('lock');
  try{window.scrollTo(0,0)}catch(e){}
}
function lockOff(){
  if(!LOCK.on)return;LOCK.on=0;document.body.classList.remove('lock');document.documentElement.classList.remove('lock');
}
/* Hochformat-Handy: Querformat-Spiele werden um 90° gedreht, damit sie den ganzen Bildschirm nutzen (Einstellung 'Hochformat') */
function rotChk(){
 const b=document.body,allowRotation=!b.classList.contains('gr-playing')&&(V.factory?S.ori==='l':!V.por);
 const on=b.classList.contains('playing')&&isTouchDev()&&S.rot!==0&&allowRotation&&innerHeight>innerWidth*(V.factory?1:1.1);
 b.classList.toggle('rotg',on);
 V.factoryRotated=V.factory&&on;
}
// Mobile Browser melden den Orientierungswechsel teils vor der endgültigen Viewport-Größe.
let viewFrame=0,viewSettle=0;
function refreshGameView(){
 if(!document.body.classList.contains('playing'))return;
 worldLayout='';
 const guest=ON&&ON.role===1;
 if(cur&&gdef&&!guest)setView();else rotChk();
 if(guest){const ss=typeof OL!=='undefined'&&OL.sess;if(ss?.live)paintGameWorld(ss.cur||ss.gid,$('#gv'),ss.worldVariant)}
 else if(gdef&&!V.factory)paintGameWorld(gdef.id,cv,cur?.worldVariant);
}
function scheduleGameView(){
 if(!document.body.classList.contains('playing'))return;
 rotChk();worldLayout='';
 cancelAnimationFrame(viewFrame);viewFrame=requestAnimationFrame(refreshGameView);
 clearTimeout(viewSettle);viewSettle=setTimeout(refreshGameView,250);
}
addEventListener('resize',scheduleGameView);addEventListener('orientationchange',scheduleGameView);
addEventListener('fullscreenchange',scheduleGameView);
window.visualViewport?.addEventListener('resize',scheduleGameView);
window.screen.orientation?.addEventListener('change',scheduleGameView);
const fsOn=()=>{document.body.classList.add('playing');zoomOn();rotChk();if(vmFit()){lockOn();return}const e=document.documentElement;try{if(!document.fullscreenElement&&e.requestFullscreen)e.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(e.webkitRequestFullscreen&&!document.webkitFullscreenElement)e.webkitRequestFullscreen()}catch(x){}};
const fsOff=()=>{worldLayout='';$('#game').style.removeProperty('background');document.body.classList.remove('playing');rotChk();lockOff();zoomOff();try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.webkitFullscreenElement)document.webkitExitFullscreen()}catch(x){}};
// Render actual game artwork into a dedicated canvas, without using the visible game canvas.
function actualGameCover(g){
 const scene=document.createElement('canvas');scene.width=960;scene.height=576;
 const old=c;const oldNoFin=window.NOFIN;
 try{
  c=scene.getContext('2d');window.NOFIN=1;
  const game=g.id==='fabrik'?fabrik({preview:true}):nereidGame();
  game.renderCover();
 }finally{c=old;window.NOFIN=oldNoFin}
 const out=document.createElement('canvas');out.width=800;out.height=480;
 const d=out.getContext('2d'),factory=g.id==='fabrik',accent=factory?'#ffb34f':'#88f2e2';
 d.fillStyle=factory?'#15232a':'#071b29';d.fillRect(0,0,800,480);
 // A cinematic oblique crop of the original scene (not substituted concept art).
 d.save();d.translate(400,260);d.transform(1.13,-.065,.12,.96,0,0);d.drawImage(scene,-400,-240,800,480);d.restore();
 const vignette=d.createRadialGradient(430,280,115,400,240,520);vignette.addColorStop(0,'#0000');vignette.addColorStop(.7,'#050d1644');vignette.addColorStop(1,'#020810ed');d.fillStyle=vignette;d.fillRect(0,0,800,480);
 const wash=d.createLinearGradient(0,0,0,180);wash.addColorStop(0,'#06101bee');wash.addColorStop(.53,'#06101b98');wash.addColorStop(1,'#06101b00');d.fillStyle=wash;d.fillRect(0,0,800,180);
 d.textAlign='center';d.textBaseline='middle';d.font='900 54px system-ui,sans-serif';d.lineJoin='round';d.strokeStyle='#07131f';d.lineWidth=7;d.strokeText(factory?'FACTORY EMPIRE':'ABYSS PROTOCOL',400,58);d.fillStyle='#f2f7f8';d.fillText(factory?'FACTORY EMPIRE':'ABYSS PROTOCOL',400,58);
 d.fillStyle=accent;d.fillRect(326,96,148,3);
 d.font='700 13px system-ui,sans-serif';d.fillText(factory?'BUILD  /  AUTOMATE  /  EXPAND':'DEEP SEA  /  SOCIAL DEDUCTION',400,116);
 const bottom=d.createLinearGradient(0,415,0,480);bottom.addColorStop(0,'#06101b00');bottom.addColorStop(1,'#06101bba');d.fillStyle=bottom;d.fillRect(0,415,800,65);
 return out.toDataURL('image/jpeg',.92);
}
function basketballCover(){
 const scene=document.createElement('canvas');scene.width=800;scene.height=480;
 const old=c;try{c=scene.getContext('2d');bball().renderCover()}finally{c=old}
 const out=document.createElement('canvas');out.width=800;out.height=480;const d=out.getContext('2d');
 d.fillStyle='#182738';d.fillRect(0,0,800,480);
 // Retain the complete actual court and scoreboard; omit touch controls.
 d.drawImage(scene,0,0,800,394,0,43,800,394);
 d.textAlign='center';d.textBaseline='middle';d.font='800 24px system-ui,sans-serif';d.fillStyle='#f1d0a6';d.fillText('STREET BASKETBALL',400,24);
 return out.toDataURL('image/jpeg',.92);
}
function thumbs(){for(const g of GAMES)g.th='./previews/'+g.id+'.webp';}
const applyTheme=()=>{document.documentElement.dataset.theme=S.theme=='auto'?'':S.theme};
const KC={Strategie:'#b3261e',Idle:'#2a9db5',Sport:'#d9772b',Geschick:'#2c8c7e',Puzzle:'#7658c4',Arcade:'#cf4338',Reaktion:'#c99a12',Karten:'#2e6f95'};
$('#bt').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme]||'auto';save();applyTheme();menu()};
function xa(w){const id=gdef.id;
if(S.cpu===1&&!ON){S.stk=w==1?(S.stk||0)+1:0;if(S.stk>=3)ach('streak3','3 Siege in Folge');if(S.stk>=5)ach('streak5','5 Siege in Folge')}
if(!w||!((!S.cpu||w==1)&&(!ON||w==1)))return;
const tw=Object.values(S.st).reduce((a,x)=>a+x[0],0);[[10,'w10'],[25,'w25'],[50,'w50'],[100,'w100']].forEach(([n,k])=>{if(tw>=n)ach(k,n+' Siege')});
if(S.pl>=100)ach('p100','100 Matches');
if(ACI['win_'+id])ach('win_'+id,gdef.n+' gewonnen');
if(S.cpu===1&&!ON){S.gw=S.gw||{};S.gw[id]=1;const k=Object.keys(S.gw).length;if(k>=5)ach('g5','Siege in 5 Spielen');if(k>=10)ach('g10','Siege in 10 Spielen');if(S.d==2){S.hw=(S.hw||0)+1;if(S.hw>=5)ach('hard5','5 Siege gegen Schwer');if(id=='chess')ach('chess_hard','Schach (Schwer) gewonnen')}}
save()}
function fa(w){xa(w);if(!w)return;const o=w==1?LS[1]:LS[0],m=w==1?LS[0]:LS[1];if(gdef.id!='chess'&&o===0&&m>=3&&(!S.cpu||w==1)&&(!ON||w==1))ach('shutout','Zu null gewonnen');if(gdef.id=='chess'&&(!S.cpu||w==1)&&(!ON||w==1))ach('chess','Schach gewonnen')}
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2600)}
function ach(id,t){if(!S.ach[id]){S.ach[id]=1;save();const k=PAL.filter(q=>q.u==id).map(q=>q.n);toast('Erfolg: '+t+(k.length?' · Neue Farbe: '+k.join(', '):''))}}
function prog(w){adLearn(w);S.pl=(S.pl||0)+1;ach('first','Erstes Match');if(S.pl>=10)ach('ten','10 Matches');if(S.pl>=25)ach('p25','25 Matches');if(S.pl>=50)ach('p50','50 Matches');if(GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.endless).every(g=>S.st[g.id]))ach('all','Alle Spiele probiert');if(S.cpu&&S.d==2&&w==1)ach('hard','Computer (Schwer) besiegt');if(cup&&cup.i>=cup.n)ach('cup','Cup beendet');save()}
const list=()=>{const q=($('#q').value||'').toLowerCase();return GAMES.filter(g=>(S.cpu!==2||g.solo)&&(S.cat=='all'||(S.cat=='★'&&S.fav.includes(g.id))||g.cat==S.cat)&&(g.n+' '+g.d+' '+(g.search||'')).toLowerCase().includes(q)).sort((a,b)=>S.fav.includes(b.id)-S.fav.includes(a.id))};
function tabs(){$('#cnt').textContent=GAMES.length+' Spiele · solo, zu zweit oder gegen Computer · offline spielbar';$('#bt').textContent='Darstellung: '+({auto:'Auto',light:'Hell',dark:'Dunkel'}[S.theme]||'Auto');seg('sc','cat',['all','★','Sport','Geschick','Puzzle','Arcade','Strategie','Reaktion','Karten','Idle'].map(v=>[v,v=='all'?'Alle':v=='★'?'★ Favoriten':v]));
$('#rec').innerHTML=S.rec.length?'Zuletzt: '+S.rec.map(id=>{const g=GAMES.find(x=>x.id==id);return g?`<button class=chip data-r=${id}>${g.n}</button>`:''}).join(''):'';
const tot=Object.values(S.st).reduce((a,s)=>[a[0]+s[0],a[1]+s[1]],[0,0]);
$('#prog').innerHTML=`<p>Matches: <b>${S.pl}</b> · Siege ${tot[0]} : ${tot[1]}${S.rc?' · Beste Reaktion: <b>'+S.rc+' ms</b>':''}</p><div>${AC.map(a=>`<span class=chip style="opacity:${S.ach[a[0]]?1:.45}">${S.ach[a[0]]?'✓':'○'} ${a[1]}</span>`).join('')}</div><p>Spielerfarben (Freischaltung durch gespielte Matches):</p>${[0,1].map(p=>'<div>'+(p?SKR:SKB).map((col,i)=>`<button class="sw ${S.sk[p]==i?'on':''}" data-p=${p} data-i=${i} style="background:${col}">${S.pl<TH[i]?'×':''}</button>`).join('')+'</div>').join('')}`}
$('#q').oninput=()=>menu();
$('#rec').onclick=e=>{const b=e.target.closest('[data-r]');if(b){cup=null;start(b.dataset.r)}};
$('#prog').onclick=e=>{const b=e.target.closest('.sw');if(!b)return;const p=+b.dataset.p,i=+b.dataset.i;if(S.pl<TH[i])return toast('Ab '+TH[i]+' gespielten Matches freigeschaltet');S.sk[p]=i;skin();save();menu()};
/* @deferred:react */
/* @deferred:tug */
const GAMES=[
{id:'tennis',n:'Tischtennis',ic:'🏓',d:'Echtes Tischtennis mit Netz, Spin und Aufschlag.',mk:()=>tennis(),h:'Spieler 1: WASD oder untere/linke Hälfte ziehen · Spieler 2: Pfeiltasten oder obere/rechte Hälfte ziehen · Gegen die KI führt die Maus oder dein Finger den Schläger direkt · Treffer passieren automatisch'},
{id:'pong',n:'Ping Pong',ic:'🏓',d:'Schlag den Ball zurück und punkte.',mk:()=>pong(),h:'Spieler 1: W/S oder links ziehen · Spieler 2: ↑/↓ oder rechts ziehen'},
{id:'hockey',n:'Air Hockey',ic:'🏒',d:'Schieß den Puck ins gegnerische Tor.',mk:()=>hockey(),h:'Spieler 1: WASD oder links ziehen · Spieler 2: Pfeiltasten oder rechts ziehen'},
{id:'snakes',n:'Snakes',ic:'🐍',d:'Friss Äpfel und überlebe den Gegner.',mk:()=>snakes(),h:'Links/rechts drehen – Spieler 1: A/D oder linke Hälfte tippen · Spieler 2: ←/→ oder rechte Hälfte tippen'},
{id:'sumo',n:'Sumo',ic:'🤼',d:'Der Boden bröckelt: Spring über Lücken und wirf den Gegner in die Lava.',mk:()=>sumo(),h:'Spieler 1: WASD + Leertaste (Springen) · Spieler 2: Pfeiltasten + Enter · Touch: ziehen = laufen, antippen = Springen'},
{id:'ttt',n:'Tic-Tac-Toe',ic:'❌',d:'Drei in einer Reihe gewinnt.',mk:()=>ttt(),h:'Tippe oder klicke auf ein freies Feld – abwechselnd'},
{id:'react',n:'Reaction Rush',ic:'⚡',d:'Wer zuerst auf ★ reagiert, punktet.',mk:()=>react(),h:'Spieler 1: Leertaste oder linke Hälfte · Spieler 2: Enter oder rechte Hälfte – nicht zu früh drücken, nicht auf ▲!'},
{id:'tug',n:'Tug of War',ic:'🪢',d:'Zieh die Markierung auf deine Seite.',mk:()=>tug(),h:'Spieler 1: A oder linke Hälfte tippen · Spieler 2: ← oder rechte Hälfte tippen – so schnell wie möglich spammen!'}];
const CAT={pong:'Sport',tennis:'Sport',hockey:'Sport',snakes:'Arcade',sumo:'Arcade',ttt:'Puzzle',tug:'Geschick',react:'Reaktion'};GAMES.forEach(g=>g.cat=CAT[g.id]);
/* @deferred:curling */
RULES.curling='Jeder wirft abwechselnd vier Steine in Richtung Haus. Steine, die die rote Linie nicht erreichen oder das Eis verlassen, sind raus. Der Stein, der nach dem letzten Wurf am n\u00e4chsten zur Mitte liegt, gewinnt den Durchgang (Best of 3). Gegnerische Steine kann man aus dem Haus schie\u00dfen. Der Verlierer wirft im n\u00e4chsten Durchgang zuerst.';
GAMES.push({id:'curling',n:'Ice Curling',ic:'\ud83e\udd4c',d:'Schiebe deine Steine am n\u00e4chsten zur Mitte.',cat:'Sport',mk:()=>curling(),h:'Maus/Finger: vom Stein weg ziehen, loslassen wirft (Zugl\u00e4nge = Kraft) \u00b7 Tastatur: W/S zielen, A/D Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* @deferred:blocks */
RULES.blocks='Beide Spieler bekommen dieselbe Blockfolge. Vollst\u00e4ndige Reihen verschwinden; 2, 3 oder 4 Reihen auf einmal schicken 1, 2 bzw. 4 M\u00fcllreihen zum Gegner. Wer zuerst bis nach oben gef\u00fcllt ist, verliert. Das Tempo steigt mit der Zeit.';
GAMES.push({id:'blocks',n:'Block Battle',ic:'\ud83e\uddf1',d:'Fallende Bl\u00f6cke im direkten Duell.',cat:'Arcade',mk:()=>blocks(),h:'Spieler 1: A/D bewegen, W drehen, S schneller \u00b7 Spieler 2: \u2190/\u2192, \u2191 drehen, \u2193 schneller \u00b7 Touch: linkes/rechtes Drittel der eigenen H\u00e4lfte bewegt, Mitte oben dreht, Mitte unten l\u00e4sst schneller fallen'});
/* @deferred:target */
RULES.target='Jeder Spieler hat seine eigene Zielzone mit exakt denselben Zielmustern. Es erscheinen viele Ziele gleichzeitig (je nach Schwierigkeit mehr), feststehende und bewegte. Jedes verschwindet nach kurzer Zeit wieder. Kleine Ziele geben mehr Punkte, goldene Sterne sind Bonusziele. Daneben schie\u00dfen kostet nichts. Ziel 3 / 5 / 7 = 30 / 45 / 60 Sekunden. Wer mehr Punkte hat, gewinnt.';
GAMES.push({id:'target',n:'Target Rush',ic:'\ud83c\udfaf',d:'Triff bewegte Ziele schneller als dein Gegner.',cat:'Reaktion',mk:()=>target(),h:'Tippen/Klicken auf die Ziele in der eigenen H\u00e4lfte \u00b7 Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
RULES.spot='Zwei gezeichnete Bilder sehen fast gleich aus, doch es sind echte Fehler eingebaut: Ein Gegenstand fehlt, ist neu dazugekommen, hat eine andere Farbe, Größe oder Form, steht woanders, ist gespiegelt oder schief, hat ein anderes Detail (z. B. Schornstein, Schleife, Flagge), eine andere Teilfarbe (z. B. Dach, Schal, Streifen) oder eine andere Anzahl (Fenster, Strahlen, Streifen). Auch Licht an/aus oder ein anderes Motiv, eine andere Uhrzeit oder Ampelfarbe kommen vor. Je nach Schwierigkeit gibt es 4, 6 oder 8 Fehler, auf Schwer sind sie klein und unauffällig. Tippe einen Fehler an: Wer ihn zuerst trifft, bekommt den Punkt und sieht, was anders war. Ein Fehlklick sperrt dich kurz. Es gibt 8 Welten (Wiese, Bauernhof, Strand, Stadt, Unterwasser, Weltraum, Kinderzimmer, Winter) teils mit Tag, Abend und Nacht, jedes Bild entsteht neu und erscheint nur ein einziges Mal. Der Computergegner sucht sichtbar mit einem roten Fadenkreuz und braucht für schwere Fehler länger. Manchmal kommt auch ein Foto aus dem Internet. Ziel 3 / 5 / 7 = 2 / 3 / 4 Bilder. Wer am Ende mehr Fehler gefunden hat, gewinnt. Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2).';
GAMES.push({id:'spot',n:'Fehlersuche',ic:'🔍',d:'Finde die Unterschiede in zwei Bildern schneller als dein Gegner.',cat:'Puzzle',mk:()=>spot(),h:'Unterschiede antippen/klicken · Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
/* @deferred:spinner */
RULES.spinner='Zwei Kreisel in einer schrumpfenden Arena. Dein Spin gibt Wucht, Masse und Kontrolle: Er sinkt mit der Zeit und beim Fahren, lädt sich aber auf, wenn du ruhig stehst. Wer die Arena verlässt, verliert die Runde. Sammle Upgrades: Gelb = Turbo, Violett = doppelte Masse, Grün = Spin-Regeneration. Jeder Buff hält 4,5 Sekunden.';
GAMES.push({id:'spinner',n:'Spinner War',ic:'🌀',d:'Kreisel-Duell mit Spin-Energie.',cat:'Arcade',mk:()=>spinner(),h:'Spieler 1: WASD · Spieler 2: Pfeiltasten · Touch: Finger auf der eigenen Seite ziehen (Joystick)'});
/* @deferred:clash */
RULES.clash='Tausche zwei benachbarte Steine und bilde mindestens drei gleiche Farben. Vierer-Reihen sprengen die ganze Reihe oder Spalte. Fallende Steine können Kaskaden mit Multiplikator auslösen. Die Auftragsfarbe zählt doppelt und wechselt nach je zwei Zügen. Beide haben Ziel × 2 gültige Züge; die meisten Punkte gewinnen. Ungültige Tausche kosten keinen Zug.';
GAMES.push({id:'clash',n:'Color Clash',ic:'🎨',d:'Match-3-Duell mit Kaskaden und Farbaufträgen.',cat:'Puzzle',mk:()=>clash(),h:'Zwei Nachbarsteine antippen oder einen Stein auf seinen Nachbarn wischen · Tastatur: Pfeile/WASD wählen; Leertaste/Enter halten + Richtung tauscht'});

/* @deferred:memory */
RULES.memory='Decke abwechselnd zwei Karten auf. Ein Paar gibt einen Punkt und noch einen Zug, sonst wird verdeckt und der andere ist dran. Wer mehr Paare findet, gewinnt. Ziel 3 / 5 / 7 = 16 / 24 / 36 Karten.';
GAMES.push({id:'memory',n:'Memory Duel',ic:'🃏',d:'Finde mehr Paare als dein Gegner.',cat:'Puzzle',mk:()=>memory(),h:'Karte antippen oder anklicken – abwechselnd, wer ein Paar findet, bleibt am Zug · Ziel 3 / 5 / 7 wählt 16 / 24 / 36 Karten'});
/* @deferred:sudoku */
RULES.sudoku='Ein gemeinsames Sudoku, ohne Raten lösbar. Ihr setzt abwechselnd genau eine Ziffer: Feld antippen, dann die Ziffer wählen. Richtig gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte – knifflige Felder sind mehr wert. Eine falsche Ziffer kostet 2 Punkte und der Gegner ist dran. Wer am Ende die meisten Punkte hat, gewinnt. Ziel 3 / 5 / 7 = 30 / 40 / 50 leere Felder.';
GAMES.push({id:'sudoku',solo:true,soloRules:'Löse das Sudoku allein und möglichst schnell – ohne Raten, jedes Rätsel hat genau eine Lösung. Feld antippen, dann Ziffer wählen. Eine richtige Ziffer gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte, ein Fehler kostet 2 Punkte; am Ende gibt es einen Zeitbonus. Die Schwierigkeit bestimmt die Zahl leerer Felder (34 / 42 / 50), der Highscore gilt je Schwierigkeit.',n:'Sudoku',ic:'🔢',d:'Allein auf Bestzeit oder abwechselnd im Duell – knifflige Felder bringen mehr Punkte.',cat:'Puzzle',mk:()=>sudoku(),h:'Feld antippen, dann Ziffer wählen · Tastatur: Pfeile/WASD + 1–9, N = manueller Notizmodus · Ziel 3 / 5 / 7 wählt 30 / 40 / 50 leere Felder'});
const api_=0;
/* @deferred:chess */
RULES.chess='Vollst\u00e4ndiges Schach: Rochade, en passant, Umwandlung, Schach, Schachmatt, Patt sowie Remis bei zu wenig Material, f\u00fcnfmaliger Wiederholung und 75 Z\u00fcgen; 50-Z\u00fcge-Regel und dreifache Wiederholung kannst du mit \u201eRemis beanspruchen\u201c verlangen. Eigene Figuren stehen unten (Einstellung \u201eMeine Seite\u201c: Oben dreht das Brett). Figur antippen, dann ein markiertes Zielfeld antippen. Wei\u00df (Spieler 1) beginnt.';
GAMES.push({id:'chess',n:'Schach',ic:'\u265f\uFE0F',d:'Klassisches Schach mit allen Regeln.',cat:'Puzzle',mk:()=>chess(),h:'Figur antippen/anklicken, dann Zielfeld \u2013 Wei\u00df (Spieler 1) und Schwarz (Spieler 2) wechseln sich ab \u00b7 Gegen den Computer wählst du deine Farbe vor Spielbeginn'});
/* @deferred:pool */
RULES.pool='8-Ball: Nach dem Anstoss bekommt, wer zuerst legal eine Kugel versenkt, Volle (1–7) oder Halbe (9–15). Du bleibst am Zug, solange du eine eigene Kugel versenkst. Fouls (Weiße versenkt, falsche Kugel zuerst, nichts getroffen) geben dem Gegner Ball in Hand. Die 8 kommt erst zum Schluss – zu früh versenkt, heißt verloren.';
GAMES.push({id:'pool',n:'Pool',ic:'🎱',d:'8-Ball mit Fouls, Gruppen und Ball in Hand.',cat:'Sport',mk:()=>pool(),h:'Maus/Finger: vom Ball weg ziehen, loslassen stößt (Zuglänge = Kraft) · Tastatur: A/D zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2) · Ball in Hand: Weiße ziehen'});
/* @deferred:mini */
RULES.mini='Ihr spielt abwechselnd dieselben Bahnen, jedes Spiel mit anderen Maps aus einem Pool von 18 (der Zielwert bestimmt, wie viele). Ziehen bestimmt Richtung und Kraft. Sand bremst, Eis rutscht, Wasser kostet einen Strafschlag, Bumper schleudern den Ball weg, Portale teleportieren, Boost-Felder beschleunigen, Windmühlen und Schiebetüren blockieren. Maximal 8 Schläge pro Bahn. Wer insgesamt weniger Schläge braucht, gewinnt.';
GAMES.push({id:'mini',n:'Minigolf',ic:'⛳',d:'18 Bahnen mit Sand, Eis, Portalen, Bumpern und Windmühlen.',cat:'Geschick',mk:()=>mini(),h:'Maus/Finger: vom Ball weg ziehen, loslassen schlägt (Zuglänge = Kraft) · Tastatur: A/D oder ←/→ zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* @deferred:micro */
RULES.micro='Je nach Ziel 2, 3 oder 5 Runden auf einem kompakten Rundkurs. Dein Auto gibt automatisch Gas. Halte oder ziehe in die gewünschte Bildschirmrichtung. Auf Einfach hilft am Fahrbahnrand eine sanfte Lenkkorrektur. Das Auto driftet von Natur aus: schnell einlenken lässt das Heck rutschen, geradeaus lenken oder gegenlenken fängt es wieder. Es gibt viele Strecken, jedes Rennen wird zufällig eine gewählt (auch gespiegelt oder rückwärts). Gras bremst, gelbe Pads geben Turbo. Einfach hat breite Straßen und langsamere Gegner, Schwer schmalere Straßen. Alle Kontrollpunkte müssen der Reihe nach passiert werden.';
GAMES.push({id:'micro',n:'Micro Racers',ic:'🏁',d:'Kompakte Rennstrecken mit direkter Lenkung.',cat:'Arcade',mk:()=>micro(),h:'WASD / Pfeile: direkt in Bildschirmrichtung lenken · Touch: auf der eigenen Hälfte in die gewünschte Richtung ziehen · Automatisch Gas, Leertaste / Enter bremst'});

/* @deferred:ice */
RULES.ice='Zwei parallele Eisbahnen: Du rutschst mit Trägheit, Eisblöcke prallen dich ab, Schneefelder bremsen, orange Pads beschleunigen. Wer in ein Eisloch fällt, startet am letzten Checkpoint.';
GAMES.push({id:'ice',n:'Ice Slide',ic:'🐧',d:'Rutsch-Rennen mit Trägheit, Eislöchern und Boost-Pads.',cat:'Geschick',mk:()=>ice(),h:'Spieler 1: D beschleunigen, A bremsen, W/S lenken · Spieler 2: → beschleunigen, ← bremsen, ↑/↓ lenken · Touch: Finger in der eigenen Bahn ziehen (Joystick)'});
/* @deferred:racing */
RULES.racing='Beide fahren gleichzeitig dieselbe Zufallsstrecke (Split-Screen) mit wechselnden Kurven, Straßenbreiten und Landschaften. Bleib auf dem Asphalt – Gras bremst. Weiche Pylonen, Öl und Schranken aus. Gelbe Pads geben Turbo, lila Boxen geben Nitro für dich oder schleudern den Gegner mit Öl aus der Bahn. Das Ziel bestimmt die Streckenlänge (0,8 / 1,4 / 2,0 km). Wer zuerst die Ziellinie erreicht, gewinnt.';
GAMES.push({id:'racing',n:'Racing',ic:'🏎️',d:'Split-Screen-Rennen über drei Strecken.',cat:'Arcade',mk:()=>racing(),h:'Spieler 1: W Gas, S Bremse, A/D lenken · Spieler 2: ↑ Gas, ↓ Bremse, ←/→ lenken · Touch: linke/rechte Seite der eigenen Hälfte lenkt und gibt Gas, Mitte bremst'});
/* @deferred:bball */
RULES.bball='Echtes Arcade-Streetball: Beide Spieler bewegen sich auf einem gemeinsamen Feld und greifen jeweils den gegenüberliegenden Korb an. Halte die Wurftaste, bis die Anzeige im grünen Bereich ist, und lasse los. Die Trefferchance hängt von Distanz, Timing und Verteidigerdruck ab. Nahe Körbe zählen 2, außerhalb der Dreierlinie 3 Punkte. Ohne Ball: Aktion zum Stehlen oder Springen/Blocken. Sprint verbraucht Ausdauer; nach einem Fehlwurf ist der Ball frei für Rebounds. 12 Sekunden pro Ballbesitz, nach einem Treffer erhält der Gegner den Ball. Im Duell entscheidet bei Gleichstand der nächste Korb. Solo spielst du gegen die KI auf Highscore.';
GAMES.push({id:'bball',n:'Basketball',ic:'🏀',d:'1v1 Streetball mit Dribbling, Würfen, Steals und Blocks.',cat:'Geschick',mk:()=>bball(),sub:'Solo · Lokal · Online',h:'P1: WASD, Leertaste Wurf/Block, linke Shift-Taste Sprint · P2: Pfeile, Enter Wurf/Block, rechte Shift-Taste Sprint · Touch: Joystick, Wurf/Block und Sprint'});

/* @deferred:elf */
RULES.elf='Vier Schussarten: platziert, Vollspann, Heber und Effet. Wähle eine Art, halte den Ball und ziehe in Zielrichtung oder halte direkt einen Punkt im Tor. Lass im grünen Kraftbereich los. Tastatur: 1–4 für Schussart, WASD/Pfeile zum Zielen, Leertaste/Enter zum Laden und Loslassen. Torwart: beim Anlauf seitlich bewegen, im Ballflug einmal gezielt springen (Tippen/Wischen oder Richtungstaste, Aktion für hohen Mittelsprung). Ballkurve, Reichweite, Timing und Pfosten entscheiden. Online wird der Ballflug leicht verlängert, damit beide mehr Reaktionszeit haben. Beide schießen abwechselnd; bei Gleichstand folgt Stechen.';
GAMES.push({id:'elf',n:'Elfmeterschießen',ic:'⚽',d:'Vier Schussarten, Präzisionstiming und echte Torwartduelle.',cat:'Sport',mk:()=>elf(),h:'Schussart 1–4 · Zielen und im grünen Bereich loslassen · Torwart: beim Anlauf positionieren, im Flug springen'});

/* @deferred:kicker */
RULES.kicker='Steuere alle vier Stangen deiner Mannschaft gleichzeitig. Hoch und runter verschiebt das gesamte Team; beim Schießen schwingen alle Stangen gemeinsam nach vorne. Du musst den Schuss selbst im richtigen Moment auslösen. Der Ball bleibt frei beweglich und prallt von Figuren und Banden ab. Eine kurze gemeinsame Abklingzeit verhindert Dauerschüsse. Maus/Touch: auf deiner Feldhälfte ziehen oder die Hoch-/Runter-Schaltflächen halten; tippen, horizontal wischen oder SCHUSS drücken. Tastatur: W/S + Leertaste bzw. Pfeile hoch/runter + Enter. Gegen Computer kannst du auf dem gesamten Feld ziehen. Wer zuerst die eingestellte Torzahl erreicht, gewinnt.';
GAMES.push({id:'kicker',n:'Tischkicker',ic:'⚽',d:'Steuere dein gesamtes Team mit zwei Richtungen und einer Schusstaste.',cat:'Sport',mk:()=>kicker(),sub:'Lokal · Computer · Online',h:'W/S oder ↑/↓: alle Stangen verschieben · Space/Enter: gemeinsamer Schuss · Touch: ziehen oder Pfeile halten, SCHUSS drücken'});

/* @deferred:volley */
RULES.volley='Spiele den Ball über das Netz. Landet er in der gegnerischen Hälfte, gibt es einen Punkt. Wer das Ziel erreicht und 2 Punkte Vorsprung hat, gewinnt.';
GAMES.push({id:'volley',n:'Volleyball',ic:'🏐',d:'Baggere, spring und punkte am Netz.',cat:'Sport',mk:()=>volley(),h:'Spieler 1: A/D laufen, W springen · Spieler 2: ←/→ laufen, ↑ springen · Touch: in der eigenen Hälfte unten ziehen = laufen, oben tippen = springen'});
const GI=b=>'<svg class="gi" viewBox="0 0 48 48" fill="none" stroke="#1b1a17" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+b+'</svg>',Wh='#fffcf5',Bl='#3a7bd5',Rd='#e0533d',Ye='#f2c94c',Gr='#3f9b4f',Or='#ee8a3b',Ik='#1b1a17';
const ICON={
pong:GI(`<rect x="5" y="13" width="7" height="22" rx="3.5" fill="${Bl}"/><rect x="36" y="13" width="7" height="22" rx="3.5" fill="${Rd}"/><circle cx="24" cy="24" r="5" fill="${Wh}"/><path d="M16 24h2M30 24h2"/>`),
hockey:GI(`<circle cx="18" cy="29" r="12" fill="${Rd}"/><circle cx="18" cy="29" r="5.5" fill="${Wh}"/><ellipse cx="35" cy="15" rx="8" ry="5" fill="${Ik}"/>`),
snakes:GI(`<path d="M9 36C9 26 24 32 24 22S18 9 31 11" stroke-width="11"/><path d="M9 36C9 26 24 32 24 22S18 9 31 11" stroke="${Gr}" stroke-width="6.5"/><circle cx="38" cy="13" r="4.5" fill="${Rd}"/><circle cx="30" cy="10" r="1.6" fill="${Ik}" stroke="none"/>`),
tennis:GI(`<rect x="6" y="22" width="36" height="14" rx="2" fill="${Bl}"/><path d="M24 17v19" stroke="#fff" stroke-width="2"/><circle cx="15" cy="12" r="5" fill="${Rd}"/><circle cx="33" cy="11" r="2.5" fill="#fff"/>`),
sumo:GI(`<circle cx="15" cy="27" r="11" fill="${Bl}"/><circle cx="33" cy="22" r="11" fill="${Rd}"/><path d="M4 42h40"/><circle cx="12" cy="24" r="1.7" fill="${Wh}" stroke="none"/><circle cx="19" cy="24" r="1.7" fill="${Wh}" stroke="none"/><circle cx="30" cy="19" r="1.7" fill="${Wh}" stroke="none"/><circle cx="37" cy="19" r="1.7" fill="${Wh}" stroke="none"/>`),
ttt:GI(`<path d="M18 6v36M30 6v36M6 18h36M6 30h36"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="${Bl}" stroke-width="3.5"/><circle cx="36" cy="36" r="4.5" stroke="${Rd}" stroke-width="3.5"/>`),
react:GI(`<path d="M27 4L9 27h12l-3 17 20-26H26z" fill="${Ye}"/>`),
tug:GI(`<circle cx="9" cy="26" r="6" fill="${Bl}"/><circle cx="39" cy="26" r="6" fill="${Rd}"/><path d="M15 26h18" stroke-width="3.5"/><path d="M24 12v14"/><path d="M24 12l9 3.5-9 3.5z" fill="${Ye}"/>`),
volley:GI(`<circle cx="24" cy="21" r="14" fill="${Wh}"/><path d="M24 7c-5 6-5 22 0 28M10 21c7 3 21 3 28 0M14 11c5 7 15 19 20 22"/><path d="M4 43h40"/>`),
elf:GI(`<path d="M5 41V12h38v29"/><path d="M16 12v29M32 12v29M5 22h38M5 32h38" stroke-opacity=".3" stroke-width="1.5"/><circle cx="24" cy="33" r="7" fill="${Wh}"/><path d="M24 29l3.3 2.4-1.3 3.8h-4l-1.3-3.8z" fill="${Ik}"/>`),
bball:GI(`<circle cx="24" cy="24" r="17" fill="${Or}"/><path d="M7 24h34M24 7v34M12 11c6 7 6 19 0 26M36 11c-6 7-6 19 0 26"/>`),
racing:GI(`<path d="M8 4v40M40 4v40" stroke-dasharray="5 5" stroke-opacity=".5"/><rect x="17" y="7" width="14" height="34" rx="7" fill="${Rd}"/><rect x="20" y="16" width="8" height="8" rx="2" fill="${Wh}"/><rect x="12.5" y="12" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="31" y="12" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="12.5" y="30" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="31" y="30" width="4.5" height="9" rx="2" fill="${Ik}"/>`),
micro:GI(`<path d="M11 5v40"/><path d="M11 8h28l-5 8 5 8H11z" fill="${Wh}"/><path d="M11 8h7v8h-7zM25 8h7v8h-7zM18 16h7v8h-7zM32 16h4l-2 4 2 4h-4z" fill="${Ik}" stroke="none"/>`),
ice:GI(`<ellipse cx="24" cy="27" rx="13" ry="16" fill="${Bl}"/><ellipse cx="24" cy="31" rx="7.5" ry="10.5" fill="${Wh}"/><circle cx="19.5" cy="17" r="2.2" fill="${Wh}" stroke-width="1.8"/><circle cx="28.5" cy="17" r="2.2" fill="${Wh}" stroke-width="1.8"/><path d="M21 21.5l3 3 3-3z" fill="${Or}"/><path d="M15 42l-3 3M33 42l3 3"/>`),
mini:GI(`<path d="M18 40V7"/><path d="M18 7l15 5.5L18 18z" fill="${Rd}"/><ellipse cx="18" cy="41" rx="11" ry="4" fill="${Ik}"/><circle cx="36" cy="36" r="4.5" fill="${Wh}"/>`),
pool:GI(`<circle cx="24" cy="24" r="18" fill="${Ik}"/><circle cx="24" cy="23" r="8" fill="${Wh}" stroke="none"/><text x="24" y="27.5" text-anchor="middle" font-size="12" font-weight="800" fill="${Ik}" stroke="none" style="font-family:system-ui">8</text><path d="M13 14c2-3 5-5 8-5" stroke="${Wh}" stroke-opacity=".5"/>`),
chess:GI(`<circle cx="24" cy="12" r="6" fill="${Wh}"/><path d="M19 20h10c0 7 3 9 5 14H14c2-5 5-7 5-14z" fill="${Wh}"/><rect x="11" y="34" width="26" height="7" rx="2.5" fill="${Wh}"/>`),
memory:GI(`<rect x="5" y="10" width="21" height="29" rx="4" fill="${Bl}" transform="rotate(-10 15 25)"/><rect x="21" y="8" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(8 31 22)"/><path d="M31.5 17l3.5 6-3.5 6-3.5-6z" fill="${Rd}" transform="rotate(8 31 22)"/>`),
clash:GI(`<rect x="6" y="6" width="17" height="17" rx="3" fill="${Rd}"/><rect x="25" y="6" width="17" height="17" rx="3" fill="${Ye}"/><rect x="6" y="25" width="17" height="17" rx="3" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="3" fill="${Bl}"/>`),
spinner:GI(`<ellipse cx="24" cy="19" rx="18" ry="7" fill="${Bl}"/><path d="M8 20c2 9 11 12 16 23 5-11 14-14 16-23" fill="${Rd}"/><path d="M24 5v8"/><path d="M12 19c4 2 20 2 24 0" stroke="${Wh}" stroke-opacity=".6" stroke-width="1.8"/>`),
spot:GI(`<rect x="4" y="9" width="18" height="24" rx="3" fill="${Wh}"/><rect x="26" y="9" width="18" height="24" rx="3" fill="${Wh}"/><circle cx="13" cy="18" r="3.5" fill="${Bl}" stroke="none"/><circle cx="35" cy="18" r="3.5" fill="${Rd}" stroke="none"/><path d="M8 28l5-5 4 4M30 28l5-5 4 4"/><circle cx="30" cy="38" r="5" fill="${Ye}"/><path d="M34 42l7 5"/>`),
target:GI(`<circle cx="22" cy="26" r="17" fill="${Wh}"/><circle cx="22" cy="26" r="11" fill="${Rd}"/><circle cx="22" cy="26" r="5" fill="${Wh}"/><path d="M22 26L40 8M33 7h7v7"/>`),
blocks:GI(`<path d="M5 7h30v11H25v11H15V18H5z" fill="${Bl}"/><path d="M15 7v11M25 7v11M15 18h10" stroke-width="1.8"/><rect x="28" y="31" width="14" height="11" rx="2" fill="${Rd}"/>`),
curling:GI(`<ellipse cx="24" cy="33" rx="17" ry="9" fill="#9aa3ad"/><path d="M13 31c3 4 19 4 22 0" stroke-opacity=".5"/><rect x="18" y="15" width="12" height="9" rx="4" fill="${Rd}"/><path d="M20 24l-1 5M28 24l1 5"/>`)};
const NM={tennis:['Tischtennis','Echtes 3D-Tischtennis mit Netz, Spin und Aufschlag.'],ludo:['Mensch ärgere dich nicht','Würfeln, ziehen, rauswerfen: 2–4 Spieler, auch online.'],pong:['Pong','Tischtennis-Klassiker: Wer den Ball verpasst, verliert den Punkt.'],hockey:['Air Hockey','Schnelles Puck-Duell auf Eis.'],snakes:['Snake Duell','Zwei Schlangen, ein Feld – wer überlebt?'],sumo:['Sumo Lava-Arena','Bröckelnder Boden, Sprünge, Meteore: Wirf den Gegner in die Lava.'],ttt:['Tic Tac Toe','Drei in einer Reihe.'],react:['Reaktionsduell','Wer drückt zuerst auf das Signal?'],tug:['Tauziehen','Tippe so schnell du kannst und zieh ihn rüber.'],volley:['Beach Volleyball','Baggern, springen, punkten.'],elf:['Elfmeter','Präzision, Krafttiming und Torwartduelle.'],kicker:['Tischkicker','Gemeinsame Teamsteuerung und aktive Schüsse.'],bball:['Basketball','Echtes 1v1-Streetball mit Angriff, Verteidigung und Wurftiming.'],racing:['Straßenrennen','Zufallsstrecken, Turbo-Pads und Item-Boxen im Split-Screen.'],micro:['Micro Racers','Rundkurs mit Drift und Abkürzung.'],ice:['Eisbahn-Rennen','Rutschen, ausweichen, boosten.'],mini:['Minigolf','Fünf Bahnen mit Sand, Wasser und Windmühle.'],pool:['Billard','8-Ball mit allen Grundregeln.'],chess:['Schach','Klassisches Schach mit allen Regeln.'],memory:['Memory','Wer findet mehr Paare?'],clash:['Farbduell','Erobere das Raster Farbe für Farbe.'],spinner:['Kreisel-Kampf','Spin-Energie und schrumpfende Arena.'],target:['Zielscheiben-Duell','Triff bewegte Ziele schneller.'],spot:['Fehlersuche','Finde die Unterschiede in zwei Bildern – schneller als dein Gegner.'],blocks:['Block Battle','Block-Duell mit zusätzlichen Reihen.'],curling:['Curling','Schieb deine Steine zur Mitte.']};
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


/* ===== Kristallfeld: eigenes Stein-Puzzle (nur Solo) =====
   Eigene Spielidee mit eigenem Namen, eigener Optik (facettierte Kristalle), eigenem Steinsatz,
   eigenem Punktesystem (Serien mit Toleranz, Stufen) und eigenem Joker. */
let soloBack=null;
ICON.kristall=GI(`<rect x="6" y="6" width="17" height="17" rx="4" fill="${Bl}"/><rect x="25" y="6" width="17" height="17" rx="4" fill="${Rd}"/><rect x="6" y="25" width="17" height="17" rx="4" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="4" fill="${Ye}"/><path d="M10 12l4-3M29 12l4-3M10 31l4-3M29 31l4-3" stroke="#fff" stroke-width="2"/>`);
RULES.kristall='Ziehe einen der drei Kristallsteine auf das 8×8-Feld und lass ihn los. Jede volle Reihe und jede volle Spalte zerspringt und gibt Punkte – mehrere Linien gleichzeitig zählen deutlich mehr. Räumst du in Folge Linien ab, baust du eine Serie mit Punkte-Multiplikator auf; sie hält bis zu zwei Züge ohne Treffer. Steine lassen sich nicht drehen. Alle 6 abgeräumten Linien gibt es einen Joker (max. 3), der drei neue Steine bringt. Die Runde endet, wenn kein Stein mehr passt und kein Joker übrig ist. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'kristall',soloOnly:true,solo:true,n:'Kristallfeld',ic:'💎',d:'Zieh Kristallsteine aufs Feld, zerspringe Reihen und Spalten und jage Serien.',cat:'Puzzle',sub:'Solo · Highscore-Puzzle',mk:()=>kristall(),
 soloRules:'Ziehe einen der drei Kristallsteine auf das 8×8-Feld. Volle Reihen und Spalten zerspringen und geben Punkte; mehrere Linien auf einmal und Serien bringen Multiplikatoren. Alle 6 Linien gibt es einen Joker für neue Steine. Die Runde endet, wenn nichts mehr passt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Maus/Finger: Stein aus der Leiste ziehen und auf dem Feld loslassen · Tippen wählt einen Stein, dann Feld antippen · Tastatur: 1–3 wählen, Pfeile/WASD bewegen, Enter/Leertaste setzen, J = Joker'});

/* ===== Höllenwacht: Tower Defense (nur Solo) =====
   Du bist der Höllenfürst und hältst Kreuzritter und Engel vom Höllenherz fern.
   7 Türme, zwei Meisterpfade, 17 Gegnertypen und individuelle Bossphasen, 20 handgestaltete Karten. */
ICON.tdefense=GI(`<path d="M6 40V20l6-5 5 5 7-7 7 7 5-5 6 5v20z" fill="#49394b"/><path d="M6 40h36M9 32h30" stroke="#a77b74"/><path d="M15 30l9-15 9 15-9 9z" fill="#db6552" stroke="#251a27"/><path d="M24 15v24l-9-9z" fill="#ffb373" stroke="none"/><path d="M24 4l4 6-4 4-4-4z" fill="${Ye}"/>`);
RULES.tdefense='Verteidige das Höllenherz auf zwanzig handgestalteten Karten. Sieben Türme mit vier Stufen und zwei Meisterpfaden, Runenfelder mit Standortboni, 17 Gegnertypen, Wellenmodifikatoren und zwanzig Bossvarianten verlangen unterschiedliche Strategien. Level dauern bei Tempo ×1 etwa 10–15 Minuten. Wellen starten automatisch oder bis zu acht Sekunden früher für 5–20 zusätzliche Seelen (erste Welle sofort möglich). Der Abschlussbonus kommt erst nach dem Ende der jeweiligen Welle. Das Höllenfeuer lädt über Zeit und Abschüsse. Mindestens eine voll ausgebaute Seelenkette (Kraft oder Meister) erhöht die passive Laderate um 50%; der Bonus stapelt nicht. Ab dem Aschepfad kommen Frostwölfe hinzu. Später erwarten dich Glutkäfer, Mondfalter, Sporenbrüter mit Keimlingen und Leererochen. Das Feldhandbuch (I) erklärt alle Waffen, Gegner, Runen und Spezialisierungen; die Fragezeichen öffnen direkt die jeweilige Waffenbeschreibung. Fortschritt und Sterne bleiben wie bisher gespeichert. Im Endlosmodus sind alle zwanzig Karten sofort spielbar. Die Wellen laufen bis zur Niederlage weiter; alle zehn Wellen erscheint der Kartenboss, Gegner werden zunehmend stärker. Rekorde werden je Karte und Schwierigkeit getrennt gespeichert.';
GAMES.push({id:'tdefense',soloOnly:true,solo:true,n:'Höllenwacht',ic:'🔥',d:'Strategisches Tower Defense: 17 Gegnertypen, Runen, Meisterpfade und Bosse auf 20 Karten.',cat:'Strategie',sub:'Solo · 20 Level + Endlos',mk:()=>tdefense(),
 soloRules:RULES.tdefense,
 h:'Turm wählen, freies Feld antippen · 1–7 Türme · Leertaste Welle · U Kraft/Upgrade · Q Meister (Stufe 3) · X Verkauf · T Ziel · P Pause · F Tempo · H Höllenfeuer · I Handbuch'});

/* ===== Solitär (Klondike), nur Solo, mit der gemeinsamen Karten-Bibliothek (drawCard, Karten 0–51, Rückseite -1) ===== */
ICON.solitaire=GI(`<rect x="7" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(-9 18 24)"/><rect x="18" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(8 29 24)"/><text x="29" y="31" font-size="17" text-anchor="middle" fill="#d23c3c" transform="rotate(8 29 24)">♥</text><text x="17" y="30" font-size="15" text-anchor="middle" fill="#222" transform="rotate(-9 18 24)">♠</text>`);
RULES.solitaire='Klassisches Klondike mit 52 Karten. Ziel: alle Karten nach Farbe vom Ass bis zum König auf die vier Ablagen oben rechts legen. Im Tableau legst du Karten abwechselnd rot und schwarz absteigend übereinander (z. B. rote 6 auf schwarze 7); mehrere Karten einer Reihe lassen sich zusammen verschieben. Auf leere Spalten darf nur ein König. Der Stapel oben links gibt Karten in die Ablage, bei Einfach eine, sonst drei auf einmal. Ist er leer, tippst du ihn an und mischst die Ablage neu (auf Schwer nur zweimal). Tippen auf eine Karte schickt sie automatisch auf die Ablage oder in eine passende Spalte, Ziehen setzt sie gezielt. Zurück kostet 10 Punkte. Punkte gibt es für Ablegen und Aufdecken, wer gewinnt, bekommt einen Zeitbonus. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'solitaire',soloOnly:true,solo:true,n:'Solitär',ic:'♠',d:'Klassisches Klondike mit den bekannten Karten: aufdecken, sortieren, alle 52 ablegen.',cat:'Karten',sub:'Solo · Klondike · Highscore',mk:()=>solitaire(),
 soloRules:'Lege alle 52 Karten nach Farbe vom Ass bis zum König auf die vier Ablagen. Im Tableau wechseln sich rote und schwarze Karten absteigend ab. Tippen schickt eine Karte automatisch an den passenden Platz, Ziehen setzt sie gezielt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Karte antippen: automatisch ablegen · Ziehen: gezielt setzen · Stapel antippen: Karten ziehen · Tastatur: U = zurück, H = Tipp, Leertaste = ziehen'});

GAMES.forEach(g=>{const m=NM[g.id];if(m){g.n=m[0];g.d=m[1]}g.ic=ICON[g.id]||g.ic});
const revised={
  snakes:{n:'Snake Garden',d:'Wischen, Äpfel sammeln, immer länger werden.',solo:true,soloRules:'Eine Schlange, das ganze Feld: Sammle Äpfel für Punkte und wachse. Jede Schwierigkeit hat einen eigenen Highscore. Wände und dein eigener Körper beenden die Runde. Wische in die gewünschte Richtung; eine direkte Kehrtwende ist nicht möglich.',h:'Wischen: direkt in die gewünschte Richtung · Spieler 1: WASD, Spieler 2: Pfeile · Solo: ganzes Feld und beide Tastensätze'},
  blocks:{n:'Block Battle',d:'Solo-Marathon oder Duell mit Müllreihen.',solo:true,soloRules:'Spiele allein mit einem Feld und ohne Gegner. Volle Reihen geben Punkte, mehrere Reihen gleichzeitig einen Bonus. Das Tempo steigt mit jedem Level. Spiele bis das Feld voll ist; dein bester Punktestand wird je Schwierigkeit gespeichert.',h:'A/D oder ←/→ bewegen · W/↑ drehen · S/↓ schneller · Leertaste / Enter: sofort fallen · Touch: äußere Drittel bewegen, Mitte oben dreht, Mitte unten beschleunigt'},
  elf:{n:'Elfmeterschießen',d:'Vier Schussarten, präzises Krafttiming, Ballkurven und Torwartparaden.'},
  kicker:{n:'Tischkicker',d:'Alle vier Stangen gemeinsam steuern, aktiv schießen und den freien Ball ins Tor bringen.'},
  bball:{n:'Street Basketball',d:'Echtes 1v1: Dribbling, Wurftiming, Blocks und Rebounds.',solo:true,soloRules:'Spiele auf einem gemeinsamen Feld gegen die KI. Laufe dich frei, halte den Wurf bis zur grünen Zone und lasse los. Ohne Ball kannst du stehlen und blocken. Nutze Sprint, sichere Rebounds und beachte die 12-Sekunden-Shot-Clock. Sammle bis zum Buzzer möglichst viele Punkte.'},
  micro:{n:'Micro Racers',d:'Direkte Lenkung, natürliches Driften, viele zufällige Strecken.'},
  clash:{n:'Color Clash',d:'Match-3-Duell: Farbaufträge, Reihen-Blasts und Kaskaden.'},
  spinner:{n:'Spinner War',d:'Kreisel-Duell mit Turbo, Panzer und Spin-Upgrades.'}
};
GAMES.forEach(g=>{if(revised[g.id])Object.assign(g,revised[g.id])});
RULES.snakes='Sammle Äpfel und werde länger. Wische direkt nach oben, unten, links oder rechts. Im Duell verliert, wer Wand, Schlange oder Gegner trifft; Solo spielst du auf Highscore. Zwei schnelle Richtungswechsel werden gepuffert, direkte Kehrtwenden sind gesperrt.';

/* ===== Ablauf ===== */
let n1='Spieler 1';const n2=()=>S.cpu?'Computer':(ON&&ON.names?ON.names[1]:'Spieler 2');
function loop(t){requestAnimationFrame(loop);if(!cur)return;const dt=Math.min(Math.max((t-last)/1000||.016,.001),.033);last=t;if(!over&&!idle&&!document.hidden&&!window.FriendRanks?.isOpen()&&!(typeof OL!=='undefined'&&OL.sess?.reconnecting)){cur.update(dt);adTick(dt)}
PA.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});PA=PA.filter(p=>p.l>0);const tw=turnW();if(tw!==TBw){TBw=tw;pageTurn(tw);ON&&ON.role==0&&ON.send&&ON.send({tw})}cur.draw();if(typeof olStateTick==='function')olStateTick(t);for(const p of PA){c.globalAlpha=Math.min(1,p.l*2);circ(p.x,p.y,4,p.c)}c.globalAlpha=1;if(gdef.id!=='fabrik'&&gdef.id!=='pulsecircuit'&&gdef.id!=='robotforge')paintGameWorld(gdef.id,cv,cur.worldVariant)}
const cs=()=>{if(!cup){$('#cs').textContent='';return}const v=cup.i+(over?0:1);$('#cs').textContent=`Cup · Spiel ${v}${v<=cup.n?'/'+cup.n:''} · ${cup.w[0]} : ${cup.w[1]}`};
const cupAll=()=>GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.localOnly&&!g.boardDuel&&!g.endless).map(g=>g.id),newCup=(pool,n)=>({n,i:0,w:[0,0],pool:pool.length?pool:cupAll(),bag:[],last:null});
function cupNext(){const c=cup;if(!c.bag.length){const b=c.pool.slice().sort(()=>Math.random()-.5);if(b.length>1&&b[b.length-1]==c.last){const t=b[0];b[0]=b[b.length-1];b[b.length-1]=t}c.bag=b}c.last=c.bag.pop();return c.last}
const cupInfo=()=>'Cup: '+S.t+' zufällige Spiele, jederzeit beendbar · Haken wählt die Spiele ('+sel.size+')';
let factoryPreviewEnabled=false;
async function startQuizArena(mode){
 if(ON||OL.sess||OL.out||LUN.ref||cur){toast('Beende zuerst dein aktuelles Spiel.');return false}
 const ticket=++window.LazyGames.ticket;
 try{
  await window.LazyGames.load('quiz');
  if(ticket!==window.LazyGames.ticket||cur||ON||OL.sess||OL.out||LUN.ref)return false;
  void olInit();
  const opened=window.QuizArena.open({
   state:()=>({uid:OL.auth?.currentUser?.uid===OL.me?OL.me:null,name:OL.name,db:OL.db,ready:OL.pready&&OL.blocksReady&&!OL.deleting,friends:OL.F,allowed:olAllowed,nameOf:olNameOf,high:S.high||{},presence:olStatus,recentPeers:olRecentPeers()}),
   rememberPeer:(uid,at)=>olRememberPeers([uid],OL.me,at),
   login:()=>olOpen(),
   recordBest:(topic,value)=>{const key='quiz-'+topic;if(!Number.isSafeInteger(value)||value<1||value<=(S.high?.[key]||0))return;S.high=S.high||{};S.high[key]=value;save()}
  },mode);
  if(opened){S.rec=[ 'quiz',...S.rec.filter(x=>x!=='quiz')].slice(0,12);save();window.PlatformDashboard?.recordLaunch('quiz')}
  return opened;
 }catch(error){console.error(error);toast('Quiz Arena konnte nicht geladen werden.');return false}
}
function start(id,sk,{preview=false,mode}={}){if(localWerwolf){toast('Beende zuerst Werwolf.');return false}if(id==='werwolf')return preview?false:startWerwolf(mode);if(id==='quiz')return preview?false:startQuizArena(mode);if(id==='robotforge')return preview?false:startLocalRobotForge(mode);if(localForge){toast('Beende zuerst Robot Forge.');return false}if(window.LazyGames.has(id)&&!window.LazyGames.ready(id)){const ticket=++window.LazyGames.ticket,previous=cur,session=ON;toast('Spiel wird geladen …');return window.LazyGames.load(id).then(()=>{if(ticket===window.LazyGames.ticket&&cur===previous&&ON===session&&(!preview||factoryPreviewEnabled))return start(id,sk,{preview,mode});return false}).catch(error=>{console.error('Play2Gether Spielstart:',id,error);toast('Spiel konnte nicht geladen werden ('+(window.LazyGames.describeError?.(error)||'Startfehler')+').');return false})}window.LazyGames.ticket++;if(!preview&&['trafficcontrol','precisionparking','puzzleatlas','driftduell','driftrace','garagerepublic','spot','pulsecircuit','robotforge'].includes(id)&&(window.GameSaves?.loading||window.GameSaves?.ownerReady===false)){toast('Spielstand wird geladen oder Kontowechsel ist noch nicht sicher abgeschlossen.');return}gdef=GAMES.find(g=>g.id==id);AD.lo=0;if(gdef.soloOnly&&!ON&&!cup){if(S.cpu!==2&&soloBack===null)soloBack=S.cpu;S.cpu=2}if(S.cpu===2&&(!gdef.solo||cup))S.cpu=1;clearInput();if(!ON)n1=S.cpu===1&&typeof OL!='undefined'&&OL.name?OL.name:'Spieler 1';S.rec=[id,...S.rec.filter(x=>x!=id)].slice(0,12);save();window.RX='';over=0;PA=[];TBw=-1;if(!ON)$('#ov').style.display='none';setView();
cur=id==='driftduell'&&mode==='race'?makeDriftRace():id==='fabrik'&&preview&&factoryPreviewEnabled?gdef.mk({preview:true}):gdef.mk();
$('#menu').style.display='none';$('#game').style.display='block';fsOn();setView();$('#gt').textContent=gdef.n;$('#fr-game-btn').hidden=!!ON||!window.FriendRanks?.eligible(id)||id==='fabrik';$('#hint').textContent=gdef.h+(isSolo()?' · Solo: spiele auf Highscore':S.cpu?' (gegen Computer: du bist Spieler 1)':'');cs();if(id==='robotforge'){idle=0;$('#ov').style.display='none'}else{intro();if(sk)go()}olUpdateGame();if(!preview&&!window.NOFIN)window.PlatformDashboard?.recordLaunch(id);return true}
function showOv(h){const o=$('#ov');o.innerHTML=h;o.style.display='flex';ON&&ON.role==0&&ON.send&&ON.send({o:h})}
const bd=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
$('#ov').addEventListener('click',e=>{const b=e.target.closest('[data-lu]');if(b&&cur&&cur.luClick)cur.luClick(b)});
$('#ov').addEventListener('click',e=>{
  const b=e.target.closest('[data-drift-mode]');
  if(!b||b.getAttribute('aria-pressed')==='true'||gdef?.id!=='driftduell'||ON||OL.sess||OL.out||LUN.ref)return;
  cur?.leave?.();
  start('driftduell',0,{mode:b.dataset.driftMode});
  $('#ov [aria-pressed=true][data-drift-mode]')?.focus({preventScroll:true});
});
const cupPick=on=>`<p style="margin:12px 0 6px;opacity:.85;font-size:14px">Nächstes Spiel wählen:</p><div class=cpick>${cup.pool.map(id=>{const g=GAMES.find(x=>x.id==id);return g?`<button class=cpg ${on?'data-a=cg data-g':'data-cg'}="${id}">${g.ic&&g.ic.length<5?g.ic+' ':''}${g.n}</button>`:''}).join('')}</div>`;
function fin(w){if(window.NOFIN)return;over=1;cur.draw();[523,659,784,1047].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle'),i*120));let fw=0;const iv=setInterval(()=>{spark(rnd(100,700),rnd(80,400),w==1?B:R,26);if(++fw>5)clearInterval(iv)},170);
const s=S.st[gdef.id]=S.st[gdef.id]||[0,0];if(w)s[w-1]++;save();if(cup){if(w)cup.w[w-1]++;cup.i++;cs()}prog(w);fa(w);ON&&ON.fin&&ON.fin(w);
let h=`<div class=kick>Ergebnis</div><h2 style='color:${w==1?B:R};text-shadow:0 0 24px ${w==1?B:R}'>${w==0?'Unentschieden':(w==1?n1:n2())+' gewinnt!'}</h2><p style='font-size:44px;font-weight:800'><span style='color:${B}'>${LS[0]}</span> : <span style='color:${R}'>${LS[1]}</span></p><p style='opacity:.8'>${window.RX||''}${gdef.n} · ${Math.round((now()-t0)/1000)} s · Siege gesamt ${s[0]}:${s[1]}</p>`,b='';
if(cup){const a=cup.w,done=cup.i>=cup.n;h+=`<p>Cup-Stand <b style='color:${B}'>${a[0]}</b> : <b style='color:${R}'>${a[1]}</b> · ${cup.i} von ${cup.n} Spielen${done?' – Ziel erreicht':''}</p>`;b=(cup.pool.length>1?cupPick(!!ON):'')+(ON?'<button class=btn data-a=again>Zufälliges Spiel · bereit</button>':`<button class=btn id=nx>${cup.pool.length>1?'Zufälliges Spiel':done?'Weiterspielen':'Nächstes Spiel'}</button>`)}
else b=ON?'<button class=btn data-a=again>Revanche</button>':'<button class=btn id=ag>Nochmal spielen</button>';
setTimeout(()=>{if(!over)return;showOv(h+'<div>'+b+(cup&&!ON?' <button class="btn r" id=ce>Cup beenden</button>':' <button class="btn r" id=mn'+(ON?' data-a=leave>Beenden':'>Menü')+'</button>')+'</div>');bd('nx',()=>start(cupNext()));$('#ov').querySelectorAll('[data-cg]').forEach(x=>x.onclick=()=>{cup.last=x.dataset.cg;start(x.dataset.cg)});bd('ce',cupEnd);bd('ag',()=>start(gdef.id,1));bd('mn',toMenu)},900)
}
function cupEnd(){const a=cup.w;showOv(`<div class=kick>Cup beendet</div><h2>${a[0]==a[1]?'Unentschieden':(a[0]>a[1]?n1:n2())+' gewinnt den Cup!'}</h2><p style='font-size:44px;font-weight:800'><span style='color:${B}'>${a[0]}</span> : <span style='color:${R}'>${a[1]}</span></p><p style='opacity:.8'>${cup.i} ${cup.i==1?'Spiel':'Spiele'} gespielt</p><div><button class=btn id=nc>Neuer Cup</button> <button class="btn r" id=mn>Menü</button></div>`);bd('nc',()=>{cup=newCup(cup.pool,S.t);start(cupNext())});bd('mn',toMenu)}
/* Scrollposition der Spielliste merken, damit man nach dem Spiel wieder dort landet, wo man hineingegangen ist */
let MENUY=0;
addEventListener('scroll',()=>{const m=document.getElementById('menu'),g=document.getElementById('game');if(!document.body.classList.contains('playing')&&m&&m.style.display!='none'&&(!g||g.style.display=='none'))MENUY=window.scrollY||0},{passive:true});
function toMenu(){window.LazyGames.ticket++;window.FriendRanks?.close();clearInput();if(ON&&ON.leave){ON.leave();return}$('#ov').style.display='none';fsOff();if(cur&&cur.leave)cur.leave();cur=null;window.GameSaves?.schedule();olUpdateGame();TBw=9;pageTurn(9);setView(1);cup=null;$('#game').style.display='none';$('#menu').style.display='block';if(soloBack!==null){S.cpu=soloBack;soloBack=null;save()}menu();const y=MENUY,go=()=>{try{window.scrollTo(0,y)}catch(e){}};go();requestAnimationFrame(go);setTimeout(go,120)}
GAMES.push({id:'quiz',n:'Quiz Arena',ic:'<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg"><rect x="17" y="12" width="126" height="86" rx="14" fill="#284a47"/><rect x="27" y="22" width="49" height="34" rx="6" fill="#d4a348"/><rect x="84" y="22" width="49" height="34" rx="6" fill="#6b9fbb"/><rect x="27" y="64" width="49" height="24" rx="6" fill="#d16c5b"/><rect x="84" y="64" width="49" height="24" rx="6" fill="#6aa88e"/><g text-anchor="middle" fill="#fff8e9" font-family="system-ui,sans-serif" font-weight="800"><text x="51" y="48" font-size="29">?</text><text x="109" y="46" font-size="22">⚙</text><text x="51" y="82" font-size="18">⚑</text><text x="109" y="82" font-size="18">★</text></g></svg>',th:'./previews/quiz.webp',cat:'Puzzle',solo:true,soloOnly:true,localOnly:true,campaign:true,endless:true,sub:'Solo · Online-Duelle · 24 Themen',d:'Teste dein Wissen mit drei Herzen oder fordere Freunde zu einem rundenbasierten Quiz heraus. Gespeicherte Duelle lassen sich jederzeit fortsetzen.',h:'Themen auswählen und eine von vier Antworten antippen.',soloRules:'Solo: drei falsche Antworten beenden den Lauf. Online: sechs Runden mit je drei Fragen pro Spieler. Die Fragenbank wird separat ergänzt.',search:'quiz wissen technik flaggen allgemeinwissen fragen trivia',mk:()=>null});
GAMES.push({id:'robotforge',n:'Robot Forge',ic:'⚙️',cat:'Strategie',solo:true,soloOnly:true,localOnly:true,campaign:true,endless:true,sub:'3D · Karriere · Werkstatt · Freundesduelle',d:'Eine Boxfaust gegen Glut, eine Hebegabel gegen Roller. Schalte neun Bots fürs Werksteam frei oder baue in der 3D-Werkstatt deinen eigenen Champion für fünf Ligen.',h:'Fahre mit WASD oder dem Joystick. Kurz vor dem Treffer löst du Roccos Boxfaust mit E oder der Modultaste aus. Leertaste gibt Boost.',soloRules:'Bei deinem Debüt reichen 85 Punkte oder ein K. o. Nach dem ersten Duell tritt Komet deinem Team bei. Mit Sternen holst du weitere Bots und Lackierungen.',mk:()=>null});

GAMES.push({id:'werwolf',n:'Werwolf',ic:'🌙',th:'./previews/werwolf.webp?v=19dc5fd26a80',cat:'Strategie',solo:true,soloOnly:true,localOnly:true,sub:'Online · 6–12 Spieler · Solo',d:'Geheime Rollen, Dorfversammlungen und Nachtaktionen. Spiele mit 6–12 Freunden oder teste das Dorf allein gegen Bots.',h:'Wähle Bewohner direkt im Dorf aus und bestätige deine Aktionen.',soloRules:'Die eigene Rollenkarte erklärt Fähigkeit und Ziel. Jede Partie wechselt zwischen geheimen Nachtaktionen und öffentlichen Abstimmungen. Spielstände bleiben lokal.',search:'werwolf düsterwald rollen bluff dorf party social deduction',mk:()=>null});
let localWerwolf=null;
function startWerwolf(mode){
 const online=mode==='online';
 if(localWerwolf||localForge||cur||ON||OL.sess||OL.out||LUN.ref||window.QuizArena?.isOpen()){toast('Beende zuerst dein aktuelles Spiel.');return false}
 if(online&&(!OL.me||OL.auth?.currentUser?.uid!==OL.me||OL.deleting)){toast('Melde dich zuerst bei Play2Gether an.');olOpen();return false}
 window.LazyGames.ticket++;clearInput();window.FriendRanks?.close();
 const focus=document.activeElement,overflow=document.body.style.overflow;
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 const view=document.createElement('dialog');view.setAttribute('aria-label','Werwolf');
 view.style.cssText='position:fixed;inset:0;margin:0;padding:0;width:100%;height:100%;max-width:none;max-height:none;border:0;background:#18251e;color:#f3e7d0;overflow:hidden';
 const shell=document.createElement('div');shell.style.cssText='height:100%;display:flex;flex-direction:column;min-height:0';
 const bar=document.createElement('div');bar.style.cssText='flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px max(12px,env(safe-area-inset-right)) 8px max(12px,env(safe-area-inset-left));padding-top:max(8px,env(safe-area-inset-top));background:#18251e;border-bottom:1px solid #49564a';
 const back=document.createElement('button');back.type='button';back.textContent='← Play2Gether';back.style.cssText='min-height:44px;padding:8px 13px;border:1px solid #8a7b5c;border-radius:8px;background:#303c32;color:#f3e7d0;font:inherit;cursor:pointer';
 const direct=document.createElement('a');direct.href=online?'./werwolf/online.html':'./werwolf/index.html';direct.textContent='Separat öffnen';direct.target='_blank';direct.rel='noopener';direct.style.cssText='font-size:13px;color:#e5bc7a;padding:10px 0';
 const frame=document.createElement('iframe');frame.title=online?'Werwolf – Online':'Werwolf – Solo';frame.allow='fullscreen; clipboard-write';frame.allowFullscreen=true;frame.style.cssText='display:block;width:100%;flex:1;min-height:0;border:0;background:#18251e';frame.src=online?'./werwolf/online.html?v=38':'./werwolf/index.html?v=38';
 bar.append(back,direct);shell.append(bar,frame);view.append(shell);
 const close=()=>{if(localWerwolf?.view!==view)return;window.RecentPlaytime?.sample();localWerwolf=null;view.remove();document.body.style.overflow=overflow;clearInput();menu();window.dispatchEvent(new Event('p2g-playtime-changed'));if(focus?.isConnected)focus.focus({preventScroll:true})};
 back.onclick=()=>view.close();view.addEventListener('close',close,{once:true});document.body.append(view);localWerwolf={view,frame};
 try{view.showModal();document.body.style.overflow='hidden'}catch(error){localWerwolf=null;view.remove();document.body.style.overflow=overflow;toast('Werwolf konnte nicht geöffnet werden.');return false}
 S.rec=['werwolf',...S.rec.filter(x=>x!=='werwolf')].slice(0,12);save();window.PlatformDashboard?.recordLaunch('werwolf');window.RecentPlaytime?.sample();back.focus();return true
}
window.WerwolfView={isOpen:()=>!!localWerwolf,activeGame:()=>{try{return localWerwolf?.frame.contentWindow?.WerwolfSessionActive?.()?'werwolf':null}catch(_){return null}},
 account(source){const entry=localWerwolf;if(!entry||source!==entry.frame.contentWindow)return null;
  const current=()=>localWerwolf===entry&&OL.me&&OL.auth?.currentUser?.uid===OL.me&&!OL.deleting?OL.auth.currentUser:null;
  if(!current())return null;
  return {user(){const u=current();return u?{uid:u.uid,name:OL.name,email:u.email}:null},
   async token(){const u=current();if(!u)throw Error('Konto nicht verfügbar.');return u.getIdToken();}};
 }
};

// Mount the same-origin 3D view without leaving the platform.
let localForge=null;
function makeForgeFrame(title,hash){
  const frame=document.createElement('iframe');
  frame.title=title;frame.allow='fullscreen; autoplay';frame.allowFullscreen=true;
  frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483600;background:#101b46';
  frame.src='./robot-forge/index.html?v=211'+hash;
  return frame;
}
function startLocalRobotForge(mode,invitation=''){
  if(localForge)return false;
  if(cur||ON||OL.sess||OL.out||LUN.ref){toast('Beende zuerst dein aktuelles Spiel.');return false}
  if(window.GameSaves?.loading||window.GameSaves?.ownerReady===false){toast('Spielstand wird noch geladen.');return false}
  window.LazyGames.ticket++;clearInput();window.FriendRanks?.close();
  document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
  const menu=$('#menu'),focus=document.activeElement,overflow=document.body.style.overflow;
  const frame=makeForgeFrame('Robot Forge',invitation|| (mode==='online'?'#modus=online':''));
  const back=document.createElement('button');back.type='button';back.textContent='Zurück zum Menü';
  back.style.cssText='position:fixed;top:max(12px,env(safe-area-inset-top));left:12px;z-index:2147483601;padding:12px 16px;border:1px solid #71829a;border-radius:8px;background:#172238;color:#fff;font:inherit';
  localForge={frame,back,focus,overflow,inert:menu.inert,closing:false};
  menu.inert=true;document.body.style.overflow='hidden';document.body.append(frame,back);
  back.onclick=()=>closeLocalRobotForge(frame.contentWindow);
  S.rec=['robotforge',...S.rec.filter(x=>x!=='robotforge')].slice(0,12);save();
  window.PlatformDashboard?.recordLaunch('robotforge');
  return true;
}
async function closeLocalRobotForge(source,prepare,friends=false){
  const entry=localForge;if(!entry||entry.closing||source!==entry.frame.contentWindow)return;
  entry.closing=true;
  try{if(prepare)await Promise.race([Promise.resolve().then(prepare),new Promise(resolve=>setTimeout(resolve,2000))])}catch(_){}
  if(localForge!==entry)return;
  entry.frame.remove();entry.back.remove();localForge=null;
  document.body.style.overflow=entry.overflow;$('#menu').inert=entry.inert;
  clearInput();window.GameSaves?.schedule();menu();
  window.dispatchEvent(new Event('p2g-playtime-changed'));
  if(entry.focus?.isConnected)entry.focus.focus({preventScroll:true});
  if(friends)olOpenGame('robotforge');
}
window.connectForgeHome=(source)=>{
  if(!localForge||source!==localForge.frame.contentWindow)return null;
  return {
    ready(){if(localForge?.frame.contentWindow===source){localForge.back.hidden=true;localForge.frame.focus()}},
    leave:prepare=>closeLocalRobotForge(source,prepare),
    friends:prepare=>closeLocalRobotForge(source,prepare,true),
    invitation(hash){const url=new URL(location.href);url.hash='robotforge&'+hash;return url.href}
  };
};
if(typeof location!=='undefined'&&location.hash.startsWith('#robotforge&'))(window.P2GAfterBoot||=[]).push(()=>{
  const hash='#'+location.hash.slice('#robotforge&'.length);
  history.replaceState(null,'',location.pathname+location.search);
  startLocalRobotForge('online',hash);
});
// Keep the Play2Gether WebRTC session alive while the same 3D view is mounted.
function startOnlineRobotForge(ss){
  if(ss.forgeFrame||ss!==OL.sess)return;
  ss.cur='robotforge';
  document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
  const frame=ss.forgeFrame=makeForgeFrame('Robot Forge · Freundesduell','#modus=freund');
  document.body.append(frame);
  ss.forgeTimeout=setTimeout(()=>{if(OL.sess===ss)olLeave('Robot Forge konnte das Duell nicht starten.')},45000);
}
function receiveOnlineRobotForge(ss,packet){
  if(ss!==OL.sess||ss.dead||!packet)return;
  if(ss.forgeReceive)ss.forgeReceive(packet);
  else if(packet.kind==='join'&&!ss.role)ss.forgeJoin=packet;
}
window.connectForgeDuel=(source,receive)=>{
  const ss=OL.sess;
  if(!ss?.robotForge||ss.dead||source!==ss.forgeFrame?.contentWindow)return null;
  ss.forgeReceive=receive;
  if(ss.forgeJoin){const packet=ss.forgeJoin;delete ss.forgeJoin;queueMicrotask(()=>receiveOnlineRobotForge(ss,packet))}
  const venues=['forge','gates','foundry','yard','rail','dome','championship'];
  const venue=venues[(ss.mid?.charCodeAt(ss.mid.length-1)||0)%venues.length];
  return {seat:ss.role,uid:ss.accountUid,names:ss.names,venue,
    send(packet){
      if(ss!==OL.sess||ss.dead)return;
      if(packet.kind==='state'&&!packet.result&&ss.ctl.bufferedAmount>60000)return;
      olSend(ss.ctl,{rf:packet});
    },
    ready(){clearTimeout(ss.forgeTimeout);ss.forgeFrame?.focus()},
    leave(reason){if(ss===OL.sess)olLeave(reason)}
  }
};
GAMES.push({id:'pulsecircuit',n:'Pulse Circuit',ic:'◈',d:'Rhythmus-Plattformer mit 12 neuen Leveln, fünf Spielmodi, Icon-Galerie und Community-Editor.',cat:'Arcade',solo:true,soloOnly:true,h:'Leertaste, ↑ oder Tippen zum Springen · P: Pause · R: Neustart',soloRules:'Springe im Rhythmus über Hindernisse. Übe mit Kontrollpunkten und erreiche 100 % im normalen Modus.',mk:()=>PulseCircuit.create({ctx:c,settings:S,save,keys:()=>K,touch:()=>false,preview:!!window.NOFIN})});
{RULES.superbowling='Zehn Frames pro Spieler. Pro Frame hast du zwei Würfe; ein Strike beendet den Frame. Strike und Spare geben Bonuspunkte aus den folgenden Würfen. Im zehnten Frame gibt es Bonuswürfe. Maximal 300 Punkte.';GAMES.push({id:'superbowling',n:'Super Bowling',ic:'🎳',d:'Bowling auf einer perspektivischen Holzbahn. Zehn Frames, echte Strike- und Spare-Wertung und physikalische Pin-Kollisionen.',cat:'Sport',solo:true,localOnly:true,h:'Kugel nach unten ausholen, nach oben schwingen und im markierten Feld loslassen · Tastatur: Leertaste, ←/→ zielen, Q/E Drall',soloRules:RULES.superbowling,mk:()=>SuperBowling.create({ctx:c,settings:S,keys:()=>K,preview:!!window.NOFIN,sound:snd,best:()=>highScore(),setScores:(a,b)=>{LS=[a,b]},soloEnd:finSolo,end:fin})})}
function makeNewDuel(engine, ctx=c, session=null, onEnd=fin){
  const names=session?session.names:[n1,n2()];
  const peer=session?{role:session.role,send:packet=>olSend(session.ctl,{duel:packet,round:session.round})}:null;
  return engine.create({ctx,peer,names,cpu:!peer&&S.cpu===1,
    firstPlayer:session?(session.round-1)%2:0,
    difficulty:()=>Math.max(0,Math.min(2,Math.round(LV([0,1,2])))),
    end:onEnd,sound:snd,
    score:(a,b)=>{if(!session||!session.role)LS=[a,b]},preview:!!window.NOFIN});
}

const newDuels=[
  {id:'viergewinnt',engine:()=>VierGewinnt,n:'Vier gewinnt',ic:'🟡',d:'Lass Steine fallen und bring vier in eine Reihe.',
    rules:'Wählt abwechselnd eine Spalte. Der Stein fällt nach unten. Vier eigene Steine waagerecht, senkrecht oder diagonal gewinnen. Ist das Brett voll, endet die Partie unentschieden.',
    h:'Spalte antippen · 1–7 · oder Pfeiltasten und Enter'},
  {id:'schiffeversenken',engine:()=>SchiffeVersenken,n:'Schiffe versenken',ic:'⚓',d:'Verstecke deine Flotte und finde die fünf Schiffe deines Gegners.',
    rules:'Platziere fünf Schiffe waagerecht oder senkrecht. Bis zur Bestätigung kannst du jedes Schiff ziehen und drehen. Wähle im Gefecht erst ein Zielfeld und bestätige den Schuss. Lies den gegnerischen Trefferbericht, bevor du neu zielst. Wer die gegnerische Flotte zuerst versenkt, gewinnt.',
    h:'Aufstellung: ziehen · R drehen · F bereit. Gefecht: Zielfeld antippen oder mit Enter wählen · F feuern.'}
];
for(const game of newDuels){
  RULES[game.id]=game.rules;
  GAMES.push({...game,cat:'Strategie',boardDuel:true,sub:'2 Spieler · Computer · Online',mk:()=>makeNewDuel(game.engine())});
}

GAMES.push({id:'puzzleatlas',n:'Puzzle Atlas',ic:'✷',cat:'Puzzle',
  d:'Erkundet gemeinsam 384 unterschiedliche Rätselräume pro Expedition. Findet Hinweise und versteckte Gegenstände für euren Partner.',
  cover:()=>window.PuzzleAtlas?.cover(),sub:'Online-Koop · 2 Spieler · 12 Gebiete',search:'karte rätsel hinweise logik escape room koop',
  solo:false,localOnly:true,campaign:true,h:'Wähle einen Freund und eine gemeinsame Expedition. Hinweise tauscht ihr im Partnerchat aus.',
  mk:()=>AtlasCoop.create({stage:document.querySelector('#game .stage'),sound:snd,account:()=>OL.me&&OL.db&&OL.auth?.currentUser?.uid===OL.me?{uid:OL.me,db:OL.db,friends:olPeerOrder(Object.keys(OL.F).filter(olAllowed)).map(uid=>({uid,name:olNameOf(uid)}))}:null,openChat:uid=>window.directChat?.open(uid),login:()=>olOpen()})});

for(const game of [
  {id:'trafficcontrol',engine:()=>TrafficControl,n:'Traffic Control',ic:'🚦',cat:'Strategie',
    d:'Regle den Verkehr in acht Stadtteilen, verhindere Rückstau und lass Rettungswagen durch.',h:'Kreuzung antippen oder 1–6 · X Zeitraffer · P Pause · R Neustart · L Levelwahl'},
  {id:'precisionparking',engine:()=>PrecisionParking,n:'Precision Parking',ic:'🅿️',cat:'Geschick',
    d:'24 Parkkurse mit je einem eigenen Fahrzeug. Fahre Formelwagen, Linienbus, Gabelstapler und mehr durch Boxengassen, Baustellen und enge Zufahrten.',h:'WASD oder Pfeile · Leertaste bremst · C für langsames Rangieren · Kettenbagger: im Stand lenken · R Neustart'}
]) GAMES.push({...game,solo:true,soloOnly:true,localOnly:true,campaign:true,sub:'Solo · Levelkampagne',
  mk:()=>game.engine().create({ctx:c,settings:S,save,sound:snd,keys:()=>K,pointerActive:id=>!!PT[id],preview:!!window.NOFIN})});

GAMES.push({id:'garagerepublic',n:'Garage Republic',ic:'🔧',cat:'Geschick',
  d:'Baue deine Werkstatt auf, montiere deine Upgrades von Hand und fahre aus dem Cockpit gegen Bots oder online.',
  cover:()=>window.GarageRepublicArt?.cover(),sub:'Solo-Karriere · Online-Showgaragen',search:'autos tuning garage motorsport rennen rallye schlagschrauber',
  solo:true,campaign:true,endless:true,h:'Rennen: WASD, Pfeiltasten oder Touch · Werkstatt: Werkzeuge ansetzen und Teile ziehen',
  mk:()=>makeGarageRepublic()});
let garageOnlineTrack;
function garageVisibleCard(uid){
  const valid=GarageRepublicModel.validCard;
  const rows=[OL.directory?.[uid],OL.P?.[uid]].filter(row=>row?.g==='garagerepublic'&&valid(row.gr));
  return rows.sort((a,b)=>b.ts-a.ts)[0]||null;
}
function makeGarageRepublic(peer){
  const network={
    activate:()=>olInit(),
    signIn:()=>olOpen(),
    refresh:()=>OL.presence?.touch().catch(()=>{}),
    players:()=>{
      const others=[];
      if(OL.me)for(const id of new Set([...Object.keys(OL.directory||{}),...Object.keys(OL.P)])){
        if(id===OL.me||!olAllowed(id))continue;
        const row=garageVisibleCard(id);
        if(row)others.push({id,name:row.name,card:row.gr,friend:!!OL.F[id],requested:!!OL.sent[id]});
      }
      return {signedIn:!!OL.me,ready:!!OL.directoryReady||!!OL.pready,name:OL.name,others};
    },
    contact:uid=>olReq(uid).catch(error=>toast(olMsg(error))),
    challenge:(uid,track,mode)=>{
      if(!garageVisibleCard(uid)?.gr?.open){toast('Diese Garage nimmt gerade keine Herausforderungen an.');return}
      if(!OL.F[uid]){toast('Nimm zuerst die Kontaktanfrage an.');return}
      garageOnlineTrack=track;
      olInvite(uid,'garagerepublic',GarageRepublicRace.findMode(mode).value,{garage:true});
    }
  };
  return GarageRepublic.create({stage:document.querySelector('#game .stage'),settings:S,save,clearInput,sound:snd,peer,network,leaveOnline:()=>olLeave()});
}
function startOnlineGarage(ss){
  cur?.leave?.();clearInput();cup=null;
  gdef=GAMES.find(g=>g.id==='garagerepublic');ss.cur=gdef.id;over=0;idle=0;PA=[];TBw=-1;
  $('#ov').style.display='none';
  cur=makeGarageRepublic({role:ss.role,mode:GarageRepublicRace.MODES.find(row=>row.value===ss.t)?.id,track:ss.role?undefined:garageOnlineTrack,send:(packet,fast)=>{
    const channel=fast&&ss.mv?.readyState==='open'?ss.mv:ss.ctl;
    if(OL.sess===ss&&!ss.dead&&channel?.bufferedAmount<84000)olSend(channel,{gr:packet});
  }});
  for(const packet of ss.grPending||[])cur.receive(packet);
  ss.grPending=null;
  $('#menu').style.display='none';$('#game').style.display='block';fsOn();setView();
  $('#gt').textContent=gdef.n;$('#hint').textContent='';$('#fr-game-btn').hidden=true;cs();olUpdateGame();
}
function receiveOnlineGarage(ss,packet){
  if(ss.dead)return;
  if(gdef?.id==='garagerepublic'&&ss.live&&cur?.receive)cur.receive(packet);
  else if((ss.grPending||=[]).length<8)ss.grPending.push(packet);
}

let driftReplaySeed;
function restartDrift(seed,target){
  driftReplaySeed=seed;S.t=target;
  try{start('driftduell',1)}finally{driftReplaySeed=undefined}
}
RULES.driftduell='Lenke zum Losfahren. Wenn du mit Tempo kräftig einlenkst, verliert der Wagen Haftung. Fange ihn mit Gegenlenken ab. Punkte gibt es für anhaltende Drifts in markierten Zonen. Die Goldlinie bringt das 1,65-Fache. Abseits der Straße verlierst du Tempo und deine laufende Driftserie. Im Race kosten die ersten zwei fehlenden gewerteten Drifts je fünf Sekunden.';
GAMES.push({id:'driftduell',n:'Drift Duell',ic:'🏎️',cat:'Geschick',solo:true,endless:true,sub:'Endlos · Race bis 10 · Fahrserie',
  d:'Sammle auf einer endlosen Straße Driftpunkte und fahre gegen deinen Rekordgeist.',
  search:'race rennen fahrserie rivalentour',
  h:'A/D oder ←/→ lenken · S/↓ bremst · G Garage',
  mk:()=>DriftDuel.create({ctx:c,settings:S,online:!!ON,names:[n1,n2()],keys:()=>K,pointerActive:id=>!!PT[id],
    sound:snd,save,seed:driftReplaySeed,restart:restartDrift,botStrength:()=>LV([0,1,2]),preview:!!window.NOFIN,send:ON&&OL.sess?.drift?packet=>{
      const channel=OL.sess?.mv?.readyState==='open'?OL.sess.mv:OL.sess?.ctl;
      if(channel?.bufferedAmount<12000)olSend(channel,{driftFrame:packet});
    }:undefined})});

function makeDriftRace(){
  return DriftRace.create({ctx:c,settings:S,show:showOv,hide:()=>{$('#ov').style.display='none'},keys:()=>K,pointerActive:id=>!!PT[id],save,
    modeNav:()=>driftModeNav('race'),
    notify:toast,escape:value=>olEsc(value),error:luErr,now:()=>performance.now(),login:luLogin,user:()=>({uid:OL.me,name:OL.name}),
    db:()=>OL.db,session:LUN,cleanup:luCleanup,code:luCode,time:()=>olTS(),reserve:luReserve,resume:luResumeGuest,remember:luRememberGuest,observeRoom:luObserveRoom,createRoom:luCreate,copy:luCopyCode,
    blocked:uid=>!!OL.BL[uid],friends:()=>olPeerOrder(Object.keys(OL.F).filter(uid=>olAllowed(uid))).map(uid=>({uid,name:olNameOf(uid),status:olStat(uid),recent:!!olStatus(uid)&&Object.hasOwn(olRecentPeers(),uid)})),invite:olWriteInvite});
}

const sel=new Set(cupAll());S.lu=S.lu||{sp:['h','c','c','c'],force:1,all:1,np:4};S.mm=S.mm||{n:3,mau:1};
function seg(id,key,o,cb){const el=$('#'+id);el.innerHTML='';o.forEach(([v,l])=>{const b=document.createElement('button');b.textContent=l;b.className=S[key]==v?'on':'';b.onclick=()=>{S[key]=v;save();(cb||menu)()};el.append(b)})}
function menu(){tabs();seg('sm','cpu',[[0,'2 Spieler'],[1,'Gegen Computer'],[2,'Solo']]);seg('sd','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']]);seg('st','t',[[3,'Ziel 3'],[5,'Ziel 5'],[7,'Ziel 7']]);
$('#bo').textContent='Ausrichtung: '+({a:'Auto',l:'Quer',p:'Hochkant'}[S.ori]||'Auto');$('#bi').textContent='Meine Seite: '+(wantPor()?(S.side?'Oben':'Unten'):(S.side?'Rechts':'Links')+' (Schach: '+(S.side?'Oben':'Unten')+')');$('#bs').textContent='Ton '+(S.snd?'an':'aus');$('#ba').textContent='Effekte '+(S.anim?'an':'aus');document.body.classList.toggle('noanim',!S.anim);document.body.classList.toggle('pd-no-motion',S.menuAnim===0);
$('#cup').disabled=S.cpu===2;$('#cinfo').textContent=S.cpu===2?'Solo: Snake, Block Battle, Basketball, Sudoku und Kristallfeld mit persönlichen Highscores.':cupInfo();
if(window.PlatformDashboard){window.PlatformDashboard.render();return}
// Do not build a throwaway legacy game grid while the dashboard is booting.
if(document.documentElement.dataset.pdBoot==='pending')return;
$('#grid').innerHTML=list().map(g=>{const s=S.st[g.id]||[0,0];return`<div class=card data-id=${g.id} style='--k:${KC[g.cat]||"#888"}'>${ROOMG.includes(g.id)||g.soloOnly||g.localOnly||g.boardDuel||g.endless?'':`<label><input type=checkbox ${sel.has(g.id)?'checked':''}> Cup</label>`}<span class=fv>${S.fav.includes(g.id)?'★':'☆'}</span><div class=pic>${g.th?'<img alt="" loading="lazy" decoding="async" src="'+g.th+'">':g.ic}<b class=tg>${g.cat}</b></div><h3>${g.n}</h3><small>${g.sub||(g.solo?'Solo · 2 Spieler · Computer':'2 Spieler · Computer')}${s[0]+s[1]?' · Siege '+s[0]+':'+s[1]:''}</small>${olOnlineGame(g.id)?'<button type="button" class="fr-card-btn online-card-btn" data-online-game="'+g.id+'">🌐 Online spielen</button>':''}${window.FriendRanks?.eligible(g.id)?'<button type="button" class="fr-card-btn" data-fr-game="'+g.id+'">🏆 Freundesrangliste</button>':''}</div>`}).join('')}
$('#grid').onclick=e=>{const online=e.target.closest('[data-online-game]');if(online){e.preventDefault();e.stopPropagation();olOpenGame(online.dataset.onlineGame);return}const rank=e.target.closest('[data-fr-game]');if(rank){e.preventDefault();e.stopPropagation();friendRankOpen(rank.dataset.frGame);return}const k=e.target.closest('label'),cd=e.target.closest('.card');if(e.target.closest('.fv')){const id=cd.dataset.id;S.fav=S.fav.includes(id)?S.fav.filter(x=>x!=id):[...S.fav,id];save();if(S.fav.length)ach('fav','Erster Favorit');menu();return}if(k){const i=k.querySelector('input');setTimeout(()=>{i.checked?sel.add(cd.dataset.id):sel.delete(cd.dataset.id);$('#cinfo').textContent=cupInfo()});return}if(cd){cup=null;start(cd.dataset.id)}};
$('#cup').onclick=()=>{if(S.cpu===2){toast('Für den Cup bitte 2 Spieler oder Computer wählen.');return}cup=newCup(GAMES.filter(g=>sel.has(g.id)&&!ROOMG.includes(g.id)).map(g=>g.id),S.t);start(cupNext())};
$('#bs').onclick=()=>{S.snd^=1;save();menu();snd(600,.08)};$('#ba').onclick=()=>{S.anim^=1;save();menu()};$('#bo').onclick=()=>{S.ori={a:'l',l:'p',p:'a'}[S.ori]||'l';save();menu()};$('#bi').onclick=()=>{S.side=S.side?0:1;save();menu();if(S.cpu!==1)toast('Die Seitenwahl gilt gegen den Computer und im Online-Schach.')};
$('#bf').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}};
$('#fr-game-btn').onclick=()=>{if(gdef)friendRankOpen(gdef.id)};$('#back').onclick=$('#factory-back').onclick=toMenu;$('#rs').onclick=()=>{
  if(ON)return;
  const race=gdef.id==='driftduell'&&!!cur?.showSetup;
  if(race&&LUN.ref)return;
  if(gdef.endless)cur?.leave?.();
  start(gdef.id,1,{mode:race?'race':undefined});
};
/* ===== Einstellungen & Erfolge ===== */
const SP={tab:'set',rst:0,t:0,from:null,pv:{}};
const ACI={
  first:['🎮','Beende dein erstes Match.',()=>[Math.min(S.pl||0,1),1]],
  ten:['🔟','Spiele 10 Matches.',()=>[Math.min(S.pl||0,10),10]],
  p25:['🥉','Spiele 25 Matches.',()=>[Math.min(S.pl||0,25),25]],
  p50:['🥇','Spiele 50 Matches.',()=>[Math.min(S.pl||0,50),50]],
  all:['🧭','Probiere jedes Spiel mit Matchwertung mindestens einmal aus.',()=>{const games=GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.endless);return[games.filter(g=>S.st[g.id]).length,games.length]}],
  hard:['🔥','Besiege den Computer auf Schwer.'],
  cup:['🏆','Spiele einen kompletten Cup zu Ende.'],
  fast:['⚡','Reagiere in Reaction Rush schneller als 250 ms.',null,()=>S.rc?'Bestzeit '+S.rc+' ms':''],
  snake:['🐍','Erreiche in Snake 100 Punkte (im laufenden Spiel).'],
  tetris:['🧱','Räume in Block Battle 4 Reihen auf einmal ab.'],
  shutout:['🧤','Gewinne ein Match zu null (mindestens 3 Punkte).'],
  chess:['♟','Gewinne eine Partie Schach.'],
  online:['🌐','Beende dein erstes Online-Match.'],
  solo:['🎯','Beende eine Solo-Runde.'],
  fav:['★','Markiere ein Spiel als Favorit.'],
  color:['🎨','Wähle eine freigeschaltete Farbe.'],
  w10:['✌️','Gewinne insgesamt 10 Matches.',()=>[Math.min(Object.values(S.st).reduce((a,x)=>a+x[0],0),10),10]],
  w25:['💪','Gewinne insgesamt 25 Matches.',()=>[Math.min(Object.values(S.st).reduce((a,x)=>a+x[0],0),25),25]],
  w50:['👑','Gewinne insgesamt 50 Matches.',()=>[Math.min(Object.values(S.st).reduce((a,x)=>a+x[0],0),50),50]],
  w100:['🌟','Gewinne insgesamt 100 Matches.',()=>[Math.min(Object.values(S.st).reduce((a,x)=>a+x[0],0),100),100]],
  p100:['💯','Spiele 100 Matches.',()=>[Math.min(S.pl||0,100),100]],
  streak3:['🔥','Gewinne 3 Matches in Folge gegen den Computer.',()=>[Math.min(S.stk||0,3),3]],
  streak5:['☄️','Gewinne 5 Matches in Folge gegen den Computer.',()=>[Math.min(S.stk||0,5),5]],
  g5:['🎲','Gewinne gegen den Computer in 5 verschiedenen Spielen.',()=>[Math.min(Object.keys(S.gw||{}).length,5),5]],
  g10:['🎪','Gewinne gegen den Computer in 10 verschiedenen Spielen.',()=>[Math.min(Object.keys(S.gw||{}).length,10),10]],
  hard5:['🦾','Besiege den Computer auf Schwer 5-mal.',()=>[Math.min(S.hw||0,5),5]],
  chess_hard:['🧠','Gewinne Schach gegen den Computer auf Schwer.'],
  tt_rally:['🏓','Spiele in Tischtennis einen Ballwechsel mit mindestens 10 Schlägen.'],
  snake200:['🐉','Erreiche in Snake 200 Punkte (im laufenden Spiel).'],
  fast200:['🚀','Reagiere in Reaction Rush schneller als 200 ms.',null,()=>S.rc?'Bestzeit '+S.rc+' ms':''],
  newhs:['📈','Überbiete in einem Solo-Spiel deinen Highscore.'],
  solo10:['🎯','Beende 10 Solo-Runden.',()=>[Math.min(S.sp||0,10),10]]
};
GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.endless).forEach(g=>{ACI['win_'+g.id]=[g.ic||'🏅','Gewinne ein Match in '+g.n+'.'];AC.push(['win_'+g.id,g.n+' gewonnen'])});
[['w10','10 Siege'],['w25','25 Siege'],['w50','50 Siege'],['w100','100 Siege'],['p100','100 Matches'],['streak3','3 Siege in Folge'],['streak5','5 Siege in Folge'],['g5','Siege in 5 Spielen'],['g10','Siege in 10 Spielen'],['hard5','5 Siege gegen Schwer'],['chess_hard','Schach (Schwer) gewonnen'],['tt_rally','Tischtennis: 10er-Ballwechsel'],['snake200','Snake: 200 Punkte'],['fast200','Reaktion unter 200 ms'],['newhs','Highscore gebrochen'],['solo10','10 Solo-Runden']].forEach(x=>AC.push(x));
(()=>{let ch=0;const g=(id,c)=>{if(c&&!S.ach[id]){S.ach[id]=1;ch=1}};
  g('p25',S.pl>=25);g('p50',S.pl>=50);g('fav',S.fav.length>0);g('color',S.sk[0]>1||S.sk[1]>1||(S.oc|0)>1);g('solo',S.high&&Object.keys(S.high).length>0);
  if(ch)save()})();
const spDone=()=>Object.keys(ACI).filter(i=>S.ach[i]).length;
function spBadge(){const e=$('#acn');if(e)e.textContent=spDone()+'/'+Object.keys(ACI).length}
const spTrack=(key,ix,cl,items,aria)=>{const pv=SP.pv[key]!=null?Math.min(SP.pv[key],items.length-1):ix;SP.pv[key]=ix;return`<div class=spsl role=radiogroup aria-label="${aria}" data-to=${ix} data-cto="${cl[ix]}" style="--n:${items.length};--i:${pv};--c:${cl[pv]}">${items.map(([t,at],n)=>`<button role=radio aria-checked=${n==ix} ${at}${n==ix?' class=on':''}>${t}</button>`).join('')}</div>`};
const spRow=(l,h,k,o,cl)=>`<div class=spr><div class=spl><b>${l}</b>${h?'<small>'+h+'</small>':''}</div>${spTrack(k,Math.max(0,o.findIndex(x=>S[k]==x[0])),cl,o.map(([v,t])=>[t,`data-k=${k} data-v='${JSON.stringify(v)}'`]),l)}</div>`;
function spSet(){
  const por=wantPor(),full=!!(document.fullscreenElement||document.webkitFullscreenElement);
  const swRow=(key,label,hint)=>{const cu=key=='o'?(S.oc|0):S.sk[key],ot=key=='o'?-1:S.sk[1-key];
    return`<div class=spr><div class=spl><b>${label}</b><small>${hint} Gewählt: ${PAL[cu]?PAL[cu].n:'–'}</small></div><div class=spsw role=group aria-label="${label}">${PAL.map((q,i)=>{const lk=!colOK(i),tk=i==ot;return`<button class="sw${cu==i?' on':''}${lk||tk?' lk':''}" data-c=${key} data-i=${i} style="background:${q.c}" aria-pressed=${cu==i} aria-label="${q.n}${lk?' (gesperrt)':tk?' (vergeben)':''}" title="${q.n}${lk?' – Erfolg: '+accName(q.u):tk?' – vergeben':''}">${lk?'🔒':''}</button>`}).join('')}</div></div>`};
  return`<div class=spg>Spiel</div>`
  +spRow('Spielmodus','Zu zweit, gegen den Computer oder allein (Solo).','cpu',[[0,'2 Spieler'],[1,'Computer'],[2,'Solo']],['#3a7bd5','#2c8c7e','#8a5cd0'])
  +spRow('Schwierigkeit','Gilt für Computer und Solo. Adaptiv passt den Bot still an dein Können an.','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],['#2fa84f','#e6a522','#e0533d','#8a5cd0'])
  +spRow('Spielziel','Je nach Spiel Punkte, Siege, Bahnen oder Sekunden – die genaue Zahl steht vor jedem Spiel.','t',[[3,'Ziel 3'],[5,'Ziel 5'],[7,'Ziel 7']],['#3a9bd5','#3a7bd5','#5a52d5'])
  +`<div class=spg>Anzeige &amp; Ton</div>`
  +spRow('Darstellung','Hell, dunkel oder wie das Gerät.','theme',[['auto','Auto'],['light','Hell'],['dark','Dunkel']],['#8a5cd0','#e6a522','#4a5cc0'])
  +spRow('Menüanimationen','Sanfte Übergänge in der Spielebibliothek und in Menüs. Gilt nur auf diesem Gerät.','menuAnim',[[0,'Aus'],[1,'An']],['#9a9384','#2fa84f'])
  +spRow('Spieleffekte','Partikel, Wackeln, Leuchten und Animationen im Spiel.','anim',[[0,'Aus'],[1,'An']],['#9a9384','#2fa84f'])
  +spRow('Ton','Soundeffekte im Spiel.','snd',[[0,'Aus'],[1,'An']],['#9a9384','#2fa84f'])
  +`<div class=spr><div class=spl><b>Vollbild</b><small>Nicht auf allen Geräten verfügbar (z. B. iPhone).</small></div>${spTrack('fs',full?1:0,['#9a9384','#2fa84f'],[['Aus','data-fs=0'],['An','data-fs=1']],'Vollbild')}</div>`
  +spRow('Spielansicht','Auto: Handy/Tablet füllen den Bildschirm und sperren Scrollen/Zoomen, am PC Vollbild. „Anpassen“ erzwingt Bildschirmfüllung mit Sperre, „Vollbild“ den Browser-Vollbildmodus.','vm',[['auto','Auto'],['fit','Anpassen'],['full','Vollbild']],['#8a5cd0','#2c8c7e','#3a7bd5'])
  +spRow('Hochformat','Auf dem Handy im Hochformat werden Querformat-Spiele gedreht, damit sie den ganzen Bildschirm nutzen.','rot',[[1,'Drehen'],[0,'Aus']],['#2c8c7e','#9a9384'])
  +`<div class=spg>Ping Pong &amp; Air Hockey</div>`
  +spRow('Ausrichtung','Automatisch passt das Spielfeld zur Haltung deines Geräts. Hochkant gibt es bei Pong, Air Hockey, Tischtennis, Curling, Pool, Minigolf, Micro Racers, Ice Slide, Spinner, Sumo und Target Rush.','ori',[['a','Auto'],['l','Quer'],['p','Hochkant']],['#8a5cd0','#2c8c7e','#3a7bd5'])
  +spRow('Meine Seite','Gilt gegen den Computer.','side',[[0,por?'Unten':'Links'],[1,por?'Oben':'Rechts']],['#3a7bd5','#e0533d'])
  +`<div class=spg>Farben</div>`
  +swRow(0,'Spieler 1','Lokal am selben Gerät.')
  +swRow(1,'Spieler 2','Lokal und gegen den Computer.')
  +swRow('o','Online-Farbe','Deine Farbe im Online-Modus. Bei gleicher Farbe wechselt der Gast automatisch.')
  +`<p class=spnote>${PAL.filter((q,i)=>colOK(i)).length} von ${PAL.length} Farben freigeschaltet. Neue Farben gibt es durch Erfolge – tippe auf ein Schloss, um den Erfolg zu sehen.</p>`
  +`<div class=spg>Daten</div><div class=spr><div class=spl><b>Fortschritt zurücksetzen</b><small>Löscht Matches, Siege, Erfolge, Highscores und Favoriten. Einstellungen bleiben.</small></div><div class=spdanger style="padding:0"><button class=btn id=sprs>${SP.rst?'Wirklich löschen? Nochmal tippen':'Zurücksetzen'}</button></div></div>`;
}
function spAch(){
  const ids=Object.keys(ACI),done=spDone(),pct=Math.round(done/ids.length*100);
  const tot=Object.values(S.st).reduce((a,s)=>[a[0]+s[0],a[1]+s[1]],[0,0]);
  const hs=Object.entries(S.high||{}).map(([k,v])=>{const j=k.lastIndexOf('-'),g=GAMES.find(x=>x.id==k.slice(0,j));return g?`<span class=chip>${g.n} (${['Einfach','Normal','Schwer','Adaptiv'][+k.slice(j+1)]||'?'}): <b>${v}</b></span>`:''}).join('');
  const cards=ids.map(id=>{const a=ACI[id],nm=(AC.find(x=>x[0]==id)||[0,id])[1],ok=!!S.ach[id],p=a[2]&&a[2](),note=a[3]&&a[3]();
    const rw=PAL.filter(q=>q.u==id),rwh=rw.length?`<div class=sprw><i class=spdot style="background:${rw[0].c}"></i>Farbe: ${rw.map(q=>q.n).join(', ')}</div>`:'';
    const st=ok?`<span class=tg>✓ Freigeschaltet</span>${note?'<small>'+note+'</small>':''}`:p?`<div class=spp><i style="width:${p[0]/p[1]*100}%"></i></div><small>${p[0]} / ${p[1]}</small>`:`<small>Gesperrt${note?' · '+note:''}</small>`;
    return`<div class="spa${ok?'':' lk'}"><div class=spai>${a[0]}</div><div><b>${nm}</b><p>${a[1]}</p>${rwh}${st}</div></div>`}).join('');
  return`<div class=spsum><div><b>${done} von ${ids.length} Erfolgen</b><span>${PAL.filter((q,i)=>colOK(i)).length}/${PAL.length} Farben</span></div><div class=spp role=progressbar aria-valuemin=0 aria-valuemax=100 aria-valuenow=${pct}><i style="width:${pct}%"></i></div></div>`
  +`<div class=spg>Statistik</div><div class=spst><div><b>${S.pl||0}</b><small>Matches</small></div><div><b><span style="color:${B}">${tot[0]}</span> : <span style="color:${R}">${tot[1]}</span></b><small>Siege</small></div><div><b>${S.rc?S.rc+' ms':'–'}</b><small>Beste Reaktion</small></div><div><b>${S.fav.length}</b><small>Favoriten</small></div></div>`
  +`<div class=spg>Erfolge</div><div class=spag>${cards}</div>`
  +(hs?`<div class=spg>Solo-Highscores</div><div>${hs}</div>`:'');
}
function spRender(){
  const n=Object.keys(ACI).length;
  $('#spn').innerHTML=(window.PlatformDashboard?[['set','⚙ Einstellungen']]:[['set','⚙ Einstellungen'],['ach','🏆 Erfolge '+spDone()+'/'+n]]).map(([k,t])=>`<button role=tab aria-selected=${SP.tab==k} class="${SP.tab==k?'on':''}" data-t=${k}>${t}</button>`).join('');
  $('#spt').textContent=SP.tab=='set'?'Einstellungen':'Erfolge';
  const v=$('#spv');v.innerHTML=SP.tab=='set'?spSet():spAch();
  if(SP.tab=='set'){v.offsetWidth;v.querySelectorAll('.spsl[data-to]').forEach(e=>{e.style.setProperty('--i',e.dataset.to);e.style.setProperty('--c',e.dataset.cto)})}
  spBadge();
}
function spRe(ix){spRender();const b=$('#spv').querySelectorAll('button')[ix];if(b)b.focus()}
function spOpen(tab){if(window.PlatformDashboard&&tab==='ach'){if(document.body.classList.contains('playing')){toast('Deine Erfolge findest du nach dem Spiel im Profil.');return}spClose();window.PlatformDashboard.navigate('profile');return}if(tab==='set'&&window.PlatformDashboard&&!document.body.classList.contains('playing')){window.PlatformDashboard.navigate('settings');return}SP.tab=tab;SP.rst=0;SP.from=document.activeElement;const e=$('#sp');e.classList.add('on');e.setAttribute('aria-hidden','false');spRender();$('#spv').scrollTop=0;$('#spx').focus()}
function spClose(){const e=$('#sp');e.classList.remove('on');e.setAttribute('aria-hidden','true');SP.rst=0;clearTimeout(SP.t);try{SP.from&&SP.from.focus()}catch(x){}}
$('#setb').onclick=()=>spOpen('set');$('#acb').onclick=()=>spOpen('ach');
$('#spx').onclick=spClose;
$('#sp').onclick=e=>{if(e.target===$('#sp'))spClose()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#sp').classList.contains('on')){e.preventDefault();spClose()}});
$('#spn').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;if(b.dataset.t==='ach'&&window.PlatformDashboard){spOpen('ach');return}if(b.dataset.t==='set'&&window.PlatformDashboard&&!document.body.classList.contains('playing')){spClose();window.PlatformDashboard.navigate('settings');return}SP.tab=b.dataset.t;spRender();$('#spv').scrollTop=0};
function spHandle(e,container,redraw,visible){
  const b=e.target.closest('button');if(!b||!container.contains(b))return;
  const ix=[...container.querySelectorAll('button')].indexOf(b);
  const re=()=>redraw(ix);
  if(b.dataset.k){const k=b.dataset.k,v=JSON.parse(b.dataset.v);S[k]=v;save();if(k=='theme')applyTheme();if(k=='snd'&&v)snd(600,.08);menu();re();return}
  if(b.dataset.c!==undefined){const k=b.dataset.c,i=+b.dataset.i;
    if(!colOK(i)){toast('Gesperrt – Erfolg: '+accName(PAL[i].u));return}
    if(k!='o'&&S.sk[1-k]==i){toast(PAL[i].n+' nutzt der andere Spieler schon.');return}
    if(k=='o')S.oc=i;else S.sk[+k]=i;skin();save();if(i>1)ach('color','Eigene Farbe gewählt');menu();re();return}
  if(b.dataset.fs!==undefined){const fs=!!(document.fullscreenElement||document.webkitFullscreenElement);if((b.dataset.fs=='1')!=fs)$('#bf').click();setTimeout(()=>{if(visible())re()},350);return}
  if(b.id=='sprs'){
    if(!SP.rst){SP.rst=1;clearTimeout(SP.t);SP.t=setTimeout(()=>{SP.rst=0;if(visible())redraw()},4000);re();return}
    clearTimeout(SP.t);SP.rst=0;S.ach={};S.st={};S.pl=0;S.high={};delete S.trafficCleared;delete S.trafficStars;delete S.parkingCleared;delete S.puzzleAtlas;delete S.driftJourney;delete S.driftGhost;delete S.driftRace;delete S.garageRepublic;delete S.garageCamera;delete S.garageOpen;delete S.rc;S.stk=0;S.gw={};S.hw=0;S.sp=0;S.rec=[];S.fav=[];S.sk=[0,0];S.ar={};S.am={};delete S.ag;S.ucol=[];S.oc=0;S.prs=Date.now();try{if(typeof OL!='undefined'&&OL.me&&OL.db)OL.db.ref('users/'+OL.me+'/ad').remove().catch(()=>{})}catch(e){}save();try{progPush(1)}catch(e){}skin();menu();re();toast('Fortschritt zurückgesetzt');
  }
}
$('#spv').onclick=e=>spHandle(e,$('#spv'),ix=>ix===undefined?spRender():spRe(ix),()=>$('#sp').classList.contains('on'));

{let dg=null;
$('#spv').addEventListener('pointerdown',e=>{const t=e.target.closest('.spsl');dg=t?{t,x:e.clientX,m:0,i:null}:null});
addEventListener('pointermove',e=>{if(!dg)return;if(Math.abs(e.clientX-dg.x)>6)dg.m=1;if(!dg.m)return;const r=dg.t.getBoundingClientRect(),n=+getComputedStyle(dg.t).getPropertyValue('--n');dg.i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n)));dg.t.style.setProperty('--i',dg.i)});
addEventListener('pointerup',()=>{const d=dg;dg=null;if(d&&d.m&&d.i!=null){const b=d.t.querySelectorAll('button')[d.i];setTimeout(()=>b&&b.click(),0)}});
}
{const _m=menu;menu=function(){_m();spBadge()}}
/* All game previews are pre-rendered WebP files. */
applyTheme();skin();thumbs();menu();requestAnimationFrame(loop);
