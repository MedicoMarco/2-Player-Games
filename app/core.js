
const $=s=>document.querySelector(s),W=800,H=480,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),now=()=>performance.now();
let S={vm:'auto',cpu:0,d:1,t:5,snd:1,anim:1,theme:'auto',ori:'a',side:0,st:{},fav:[],rec:[],cat:'all',ach:{},pl:0,sk:[0,0]},B='#3b82f6',R='#ef4444';
try{Object.assign(S,JSON.parse(localStorage.getItem('2pg')||'{}'))}catch(e){}
const catalogIds=ids=>Array.isArray(ids)?[...new Set(ids.map(id=>id==='driftrace'?'driftduell':id))]:[];
S.rec=catalogIds(S.rec);S.fav=catalogIds(S.fav);
if(!S.oriM){S.ori='a';S.oriM=1}/* einmalig: Ausrichtung auf Automatisch */
let ON=null;const save=()=>{try{localStorage.setItem('2pg',JSON.stringify(ON&&ON.s0?{...S,...ON.s0}:S))}catch(e){}try{progPush()}catch(e){}window.GameSaves?.schedule()};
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
  PT[id]={x,y,x0:x,y0:y,p};T[p]={x,y,x0:x,y0:y,d:1,id,m:now()};
  if(okp(p))Object.assign(L,{x,y,x0:x,y0:y,d:1,id,m:now(),dn:now()});
  if(cur&&!over&&!idle&&okp(p)){cur.click?.(x,y,p,id,pointerType);cur.dragStart?.(x,y,p,id)}
}
function pMove(p,id,x,y,mo,ending=false){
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
const ONLINE_DUEL_GAMES=Object.freeze(["tennis","pong","hockey","snakes","sumo","ttt","react","tug","curling","blocks","target","spot","spinner","clash","memory","chess","pool","mini","micro","ice","racing","bball","elf","kicker","volley","viergewinnt","schiffeversenken","driftduell","garagerepublic"]);
const ONLINE_ROOM_GAMES=Object.freeze(["ludo","maumau","poker","blackjack","nereid","driftrace"]);
const olDuelGame=id=>ONLINE_DUEL_GAMES.includes(id);
const olRoomGame=id=>ONLINE_ROOM_GAMES.includes(id);
const olOnlineGame=id=>id==='puzzleatlas'||olDuelGame(id)||olRoomGame(id);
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
addEventListener('keydown',e=>{if(window.FriendRanks?.isOpen()||!cur||ON?.role===1)return;if(gdef?.id==='garagerepublic'&&e.target.closest?.('button,select')&&/^(Enter|Space|Arrow)/.test(e.code))return;if(ON?.role===0&&olSport(gdef?.id)){
 if(olSportInputBlocked(e.target)||OL.open||idle||over||e.ctrlKey||e.metaKey||e.altKey)return;
 const ss=OL.sess;if(ss&&olSportKeyEdge(ss.sportHostKeys||(ss.sportHostKeys={}),gdef.id,e.code,0,true,(k,d)=>{K[k]=1;if(!e.repeat)cur.key?.(k)})){e.preventDefault()}return;
 }if(/Arrow|Space|Enter/.test(e.code))e.preventDefault();const k=ON?(HM[e.code]||e.code):e.code;K[k]=1;if(idle){if(!ON&&(e.code=='Enter'||e.code=='Space'))go();return}if(ON&&/^Digit/.test(k)&&!okp(0))return;cur.key&&!over&&!e.repeat&&(gdef.id==='elf'?cur.key(k,ON?0:undefined):cur.key(k))});
addEventListener('keyup',e=>{if(ON?.role===0&&olSport(gdef?.id)){const ss=OL.sess;if(ss)olSportKeyEdge(ss.sportHostKeys||(ss.sportHostKeys={}),gdef.id,e.code,0,false,k=>{delete K[k]});return}if(ON?.role===1)return;delete K[e.code];if(ON)delete K[HM[e.code]]});
addEventListener('blur',()=>{const ss=typeof OL!=='undefined'&&OL.sess;if(ss?.role===0&&olSport(olSportId(ss)))olSportRelease(ss.sportHostKeys||{},k=>{delete K[k]})});
/* ===== Ping Pong ===== */
const pong=()=>{const G=S.t,s=[0,0],p=[H/2,H/2],PH=90,PMAX=1500,PINC=40;let b,w,tr=[],pv=0,ht=0,hs=0,hx=0,hy=0;
const rs=d=>{b={x:W/2,y:H/2,vx:d*340,vy:rnd(-200,200)};w=.8};rs(1);
return{first(f){if(f)b.vx=-b.vx},update(dt){if(w>0){w-=dt;return}
const rk=1+.35*cl((Math.hypot(b.vx,b.vy)-340)/1000,0,1);
for(let i=0;i<2;i++){
if(i&&S.cpu){const sp=LV([190,310,470])*rk,tg=b.vx>0?b.y+Math.sin(now()/350)*LV([60,25,4]):H/2;p[1]+=cl(tg-p[1],-sp*dt,sp*dt)}
else{const t=inp(i),v=ky(i);p[i]+=v*470*rk*dt;if(t&&!v)p[i]+=cl(t.y-p[i],-850*rk*dt,850*rk*dt)}
p[i]=cl(p[i],PH/2,H-PH/2)}
{const nS=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/8));for(let q=0;q<nS;q++){const h=dt/nS;b.x+=b.vx*h;b.y+=b.vy*h;
if(b.y<33||b.y>H-33){b.y=cl(b.y,33,H-33);b.vy=b.y<H/2?Math.abs(b.vy):-Math.abs(b.vy);snd(300,.04)}
for(let i=0;i<2;i++){const px=i?W-30:30;if((i?b.vx>0:b.vx<0)&&Math.abs(b.x-px)<16&&Math.abs(b.y-p[i])<PH/2+9){const o=cl((b.y-p[i])/(PH/2),-1,1),sp0=Math.hypot(b.vx,b.vy),sp=Math.min(sp0+PINC*Math.max(0,1-(sp0-340)/(PMAX-340)),PMAX),a=o*.85;b.vx=(i?-1:1)*Math.cos(a)*sp;b.vy=Math.sin(a)*sp;snd(520,.05);spark(b.x,b.y,i?R:B,8)}}}}
if(b.x<-10||b.x>W+10){const i=b.x<0?1:0;s[i]++;snd(800,.2);spark(i?0:W,b.y,i?R:B,30);if(s[i]>=G)fin(i+1);else rs(i?-1:1)}},
draw(){const t=now(),sp=Math.hypot(b.vx,b.vy),k=cl((sp-340)/1000,0,1),hue=200-150*k,ac='hsl('+hue+',90%,62%)';
if(pv&&Math.sign(b.vx)!=Math.sign(pv)&&Math.abs(pv)>50){ht=t;hs=b.vx>0?0:1;hx=b.x;hy=b.y}pv=b.vx;
const sh=t-ht<140?(1-(t-ht)/140)*4:0;c.save();c.textAlign='center';if(S.anim&&sh)c.translate(rnd(-sh,sh),rnd(-sh,sh));
bg('#050816','#0b1230');c.strokeStyle='rgba(255,255,255,'+(.03+k*.07)+')';c.lineWidth=2;const off=(t*(.03+k*.2))%60;for(let x=-60;x<W;x+=60){c.beginPath();c.moveTo(x+off,0);c.lineTo(x+off,H);c.stroke()}
c.fillStyle='#0e1636';c.beginPath();c.roundRect(24,24,W-48,H-48,32);c.fill();c.fillStyle=B+'14';c.beginPath();c.roundRect(24,24,W/2-24,H-48,[32,0,0,32]);c.fill();c.fillStyle=R+'14';c.beginPath();c.roundRect(W/2,24,W/2-24,H-48,[0,32,32,0]);c.fill();
c.font='800 170px system-ui';c.textBaseline='middle';c.fillStyle=B+'1c';c.fillText(s[0],W/4,H/2);c.fillStyle=R+'1c';c.fillText(s[1],W*3/4,H/2);c.textBaseline='alphabetic';
gl(ac,16+k*22);c.strokeStyle=ac;c.lineWidth=3;c.beginPath();c.roundRect(24,24,W-48,H-48,32);c.stroke();ng();
c.strokeStyle='#ffffff22';c.lineWidth=2;c.beginPath();c.arc(W/2,H/2,70,0,7);c.stroke();
for(let y=38;y<H-38;y+=12){c.fillStyle=((y/12)|0)%2?'#e5e7eb':'#8b93aa';c.fillRect(W/2-3,y,6,10)}rr(W/2-7,24,14,14,4,'#cbd5e1');rr(W/2-7,H-38,14,14,4,'#cbd5e1');
tr.push([b.x,b.y]);if(tr.length>(S.anim?8+sp/40|0:0))tr.shift();tr.forEach((q,i)=>{const f=(i+1)/tr.length;c.fillStyle='hsla('+hue+',90%,70%,'+f*.5+')';c.beginPath();c.arc(q[0],q[1],9*f,0,7);c.fill()});
for(let i=0;i<2;i++){const col=i?R:B,x=i?W-36:24,hit=hs==i&&t-ht<180,f=hit?1-(t-ht)/180:0;gl(hit?'#fff':col,22+f*20);rr(x-2-f*2,p[i]-PH/2-f*3,16+f*4,PH+f*6,8,col);ng();rr(x+3,p[i]-PH/2+8,4,PH-16,2,'#ffffff80')}
if(t-ht<300){const f=(t-ht)/300;c.strokeStyle='rgba(255,255,255,'+(1-f)+')';c.lineWidth=3;c.beginPath();c.arc(hx,hy,10+f*40,0,7);c.stroke()}
if(w>0){c.strokeStyle='#ffffff88';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,16+Math.sin(t/120)*3,0,7);c.stroke()}
gl(ac,12+sp/30);circ(b.x,b.y,9,'#fff');ng();circ(b.x,b.y,4,ac);
if(!portHud(s,G,'#ffffffcc')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,30,104,34,17,(i?R:B)+'dd');c.fillStyle='#fff';c.fillText(s[i],x,55)});c.font='bold 13px system-ui';c.fillStyle='#ffffffb0';c.fillText('Ziel '+G,W/2,52);c.fillText(n1,100,H-34);c.fillText(n2(),W-100,H-34);}
c.restore();LS=[s[0],s[1]];
}}};
/* ===== Air Hockey ===== */
const hockey=()=>{const G=S.t,s=[0,0],PR=17,MR=30,GH=85;let pk,m,w,hr=[],pvx=0,pvy=0,gf=0,gs=0,ps=0,bs=0,bn=-1,bz=0,za=0,zb=0;
const rs=d=>{pk={x:W/2+d*80,y:H/2,vx:0,vy:0};m=[{x:90,y:H/2,vx:0,vy:0},{x:W-90,y:H/2,vx:0,vy:0}];w=.9};rs(0);
const mv=(M,tx,ty,sp,dt)=>{const dx=tx-M.x,dy=ty-M.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,sp*dt/d);M.x+=dx*k;M.y+=dy*k};
return{first(f){pk.x=W/2+(f?80:-80)},update(dt){if(w>0)w-=dt;
for(let i=0;i<2;i++){const M=m[i],ox=M.x,oy=M.y,lo=i?W/2+MR:MR,hi=i?W-MR:W/2-MR;
if(i&&S.cpu){let sp=LV([260,430,680]);let tx,ty,nd=0;const sp0=Math.hypot(pk.vx,pk.vy);
if(bn>=0){bn+=dt;if(bn<.65&&sp0<300){nd=1;if(bn<.5){const ddy=Math.abs(pk.y-H/2)<30?0:-Math.sign(pk.y-H/2),dl=Math.hypot(1,ddy);tx=pk.x-95/dl;ty=pk.y+ddy*95/dl;sp=Math.max(sp,500)}else{tx=pk.x;ty=pk.y;sp=520}}else{bn=-1;bs=0}}
else{bs=pk.x>W-80&&sp0<160&&w<=0?bs+dt:0;if(bs>.5)bn=0}
if(!nd){if(pk.x>W/2+10&&(sp0<200||pk.vx>0)){tx=pk.x+20;ty=pk.y}else{tx=W-70;ty=cl(pk.y,H/2-GH,H/2+GH)}
ty+=Math.sin(now()/300)*LV([40,15,0])}mv(M,tx,ty,sp,dt)}
else{const t=inp(i),a=kx(i),b=ky(i);if(a||b){M.x+=a*620*dt;M.y+=b*620*dt}else if(t){M.x=t.x;M.y=t.y}}
M.x=cl(M.x,lo,hi);M.y=cl(M.y,MR,H-MR);M.ox=ox;M.oy=oy;M.vx=(M.x-ox)/dt;M.vy=(M.y-oy)/dt;M.c0=M.c1;M.c1=0;M.he=Math.max(0,(M.he||0)-dt)}
if(w>0)return;
const steps=Math.max(4,Math.ceil((Math.hypot(pk.vx,pk.vy)+Math.max(...m.map(M=>Math.hypot(M.vx,M.vy))))*dt/10));
for(let k=0;k<steps;k++){const h=dt/steps;pk.x+=pk.vx*h;pk.y+=pk.vy*h;
if(pk.y<PR){pk.y=PR;pk.vy=Math.abs(pk.vy)*.96}if(pk.y>H-PR){pk.y=H-PR;pk.vy=-Math.abs(pk.vy)*.96}
const gl=Math.abs(pk.y-H/2)<GH;
if(pk.x<PR&&!gl){pk.x=PR;pk.vx=Math.abs(pk.vx)*.96}if(pk.x>W-PR&&!gl){pk.x=W-PR;pk.vx=-Math.abs(pk.vx)*.96}
for(let i=0;i<2;i++){const M=m[i],mx=M.ox+(M.x-M.ox)*(k+1)/steps,my=M.oy+(M.y-M.oy)*(k+1)/steps,dx=pk.x-mx,dy=pk.y-my,d=Math.hypot(dx,dy)||.01;if(d<PR+MR){const nx=dx/d,ny=dy/d;pk.x=mx+nx*(PR+MR);pk.y=my+ny*(PR+MR);const vr=(pk.vx-M.vx)*nx+(pk.vy-M.vy)*ny;if(vr<0){const E=1.9+Math.min(.22,Math.max(0,-vr)/5000);pk.vx-=E*vr*nx;pk.vy-=E*vr*ny}M.c1=1;if(!M.c0&&M.he<=0){M.he=.12;const im=Math.hypot(pk.vx,pk.vy);snd(220+Math.min(200,im/5),.05);spark(pk.x,pk.y,i?R:B,Math.min(8,3+Math.round(im/200)));hr.push({x:pk.x,y:pk.y,t:now()})}}}}
const sp=Math.hypot(pk.vx,pk.vy);if(sp>1250){pk.vx*=1250/sp;pk.vy*=1250/sp}
const f=Math.exp(-.42*dt);pk.vx*=f;pk.vy*=f;
if(S.cpu&&pk.x>W-85&&(pk.y<85||pk.y>H-85)){if(Math.hypot(pk.x-za,pk.y-zb)>45){za=pk.x;zb=pk.y;bz=0}else bz+=dt}else{za=pk.x;zb=pk.y;bz=0}
if(bz>2.6){bz=0;bn=-1;bs=0;pk.x=W/2+90;pk.y=H/2;pk.vx=pk.vy=0;spark(pk.x,pk.y,'#fb923c',10)}
if(pk.x<-PR||pk.x>W+PR){const i=pk.x<0?1:0;s[i]++;snd(800,.25);spark(i?0:W,pk.y,i?R:B,34);if(s[i]>=G)fin(i+1);else rs(i?-1:1)}},
draw(){c.textAlign='center';const t=now();
hr=hr.filter(r=>t-r.t<350);
if(s[0]+s[1]!=ps){ps=s[0]+s[1];gf=t;gs=pk.x<W/2?0:1}
bg('#dff3ff','#86cdf3');c.fillStyle='#ffffff55';c.beginPath();for(let x=18;x<W;x+=22)for(let y=14;y<H;y+=22)c.rect(x,y,2,2);c.fill();
c.strokeStyle='#3b9ad680';c.lineWidth=4;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();c.beginPath();c.arc(W/2,H/2,70,0,7);c.stroke();
[0,1].forEach(i=>{c.strokeStyle=(i?R:B)+'66';c.lineWidth=4;c.beginPath();c.arc(i?W:0,H/2,GH+22,i?Math.PI/2:-Math.PI/2,i?Math.PI*1.5:Math.PI/2);c.stroke()});
c.strokeStyle='#0b3a5a';c.lineWidth=26;c.beginPath();c.roundRect(0,0,W,H,34);c.stroke();c.strokeStyle='#7dd3fc';c.lineWidth=3;c.beginPath();c.roundRect(13,13,W-26,H-26,24);c.stroke();
const gfl=Math.max(0,1-(t-gf)/900);[0,1].forEach(i=>{const col=i?R:B,x=i?W-24:0;c.fillStyle='#03233a';c.fillRect(x,H/2-GH,24,GH*2);gl(col,18+(gs==i?gfl*40:0));c.fillStyle=col;c.fillRect(i?W-6:0,H/2-GH,6,GH*2);ng();if(gs==i&&gfl>0){c.fillStyle='rgba(255,255,255,'+gfl*.5+')';c.fillRect(i?W-60:0,H/2-GH,60,GH*2)}});
hr.forEach(r=>{const f=(t-r.t)/350;c.strokeStyle='rgba(255,255,255,'+.8*(1-f)+')';c.lineWidth=3;c.beginPath();c.arc(r.x,r.y,PR+f*38,0,7);c.stroke()});
m.forEach((M,i)=>{const col=i?R:B;circ(M.x+5,M.y+8,MR,'#0b3a5a55');circ(M.x,M.y,MR,col);const g=c.createRadialGradient(M.x-9,M.y-10,2,M.x,M.y,MR);g.addColorStop(0,'#ffffffcc');g.addColorStop(.3,'#ffffff00');g.addColorStop(1,'#00000066');c.fillStyle=g;c.beginPath();c.arc(M.x,M.y,MR,0,7);c.fill();circ(M.x,M.y,MR*.55,col);c.strokeStyle='#ffffff66';c.lineWidth=2;c.beginPath();c.arc(M.x,M.y,MR*.55,0,7);c.stroke();circ(M.x-5,M.y-6,5,'#ffffffcc')});
const ps_=Math.hypot(pk.vx,pk.vy);circ(pk.x+3,pk.y+5,PR,'#0b3a5a55');gl('#fb923c',14+ps_/22);circ(pk.x,pk.y,PR,'#141a2e');ng();c.strokeStyle='#fb923c';c.lineWidth=3;c.beginPath();c.arc(pk.x,pk.y,PR-3,0,7);c.stroke();circ(pk.x-4,pk.y-5,4,'#ffffff80');
c.fillStyle='#ffffff38';c.beginPath();c.moveTo(14,14);c.lineTo(W*.4,14);c.lineTo(W*.18,H-14);c.lineTo(14,H-14);c.fill();c.fillStyle='#ffffff22';c.beginPath();c.moveTo(W*.55,14);c.lineTo(W*.62,14);c.lineTo(W*.4,H-14);c.lineTo(W*.33,H-14);c.fill();
if(gfl>.01&&t-gf<900){c.font='800 88px system-ui';c.globalAlpha=Math.min(1,gfl*1.6);gl(gs?R:B,24);c.fillStyle='#fff';c.fillText('TOR!',W/2,H/2+30);ng();c.globalAlpha=1}
if(!portHud(s,G,'#0b3a5a')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,18,104,34,17,(i?R:B)+'ee');c.fillStyle='#fff';c.fillText(s[i],x,43)});c.font='bold 13px system-ui';c.fillStyle='#0b3a5a';c.fillText('Ziel '+G+' · '+n1+' : '+n2(),W/2,H-22);}LS=[s[0],s[1]]}}};
/* ===== Sumo: Lava-Arena (bröckelnder Boden, Stampfen, Meteore) ===== */
const sumo=()=>{const G=Math.ceil(S.t/2),s=[0,0],RA=226,PR=26,cx=W/2,cy=240,ED=[0,56,117,173,226],NS=[1,8,12,16],BS=[0,1,9,21],TT=5.5,SR=100,SCD=2.4,AIR=.6,FALL=.12;
let p,w,out,ot=0,tl,mt,fxs=[],shake=0,tmM,ts={},ai={t:0,dx:0,dy:0},lastW=0;
const TAU=Math.PI*2,mixc=(a,b,f)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),h=(v,i)=>(v>>i)&255,r=i=>Math.round(h(x,i)+(h(y,i)-h(x,i))*f);return'rgb('+r(16)+','+r(8)+','+r(0)+')'};
const build=()=>{tl=[];for(let k=0;k<4;k++)for(let j=0;j<NS[k];j++){const a0=k?j*TAU/NS[k]+k*.2:0,a1=k?a0+TAU/NS[k]:TAU,rm=(ED[k]+ED[k+1])/2,am=(a0+a1)/2;tl.push({k,j,a0,a1,st:0,t:0,x:k?cx+Math.cos(am)*rm:cx,y:k?cy+Math.sin(am)*rm:cy})}};
const tileAt=(x,y)=>{const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r>=RA)return null;const k=r<ED[1]?0:r<ED[2]?1:r<ED[3]?2:3;if(!k)return tl[0];let a=(Math.atan2(dy,dx)-k*.2)%TAU;if(a<0)a+=TAU;return tl[BS[k]+Math.min(NS[k]-1,Math.floor(a/(TAU/NS[k])))]};
const safe=(x,y,m=.4)=>{const t=tileAt(x,y);return!!t&&(t.st==0||(t.st==1&&t.t>m))};
const rs=()=>{build();p=[{x:cx-110,y:cy,vx:0,vy:0,cd:1,sw:0,air:0,vt:0},{x:cx+110,y:cy,vx:0,vy:0,cd:1,sw:0,air:0,vt:0}];w=1.2;out=-1;mt=null;fxs=[];shake=0;tmM=rnd(3.5,5);ai.t=0};rs();
const ring=(x,y,r,col,d=.5)=>fxs.push({x,y,t:d,d,r,col});
const stomp=i=>{const q=p[i];if(w>0||out>=0||q.cd>0||q.air>0||over)return;q.air=AIR;q.cd=SCD;const sp=Math.hypot(q.vx,q.vy);if(sp>20){q.vx+=q.vx/sp*230;q.vy+=q.vy/sp*230}q.vt=0;snd(420,.14,'triangle');spark(q.x,q.y,'#e9c98a',8);ring(q.x,q.y,40,'#fff',.3)};
const boom=t=>{t.st=2;t.t=.45;mt=null;tmM=rnd(5,7.5);shake=Math.max(shake,15);ring(t.x,t.y,95,'#ff8a1f',.55);ring(t.x,t.y,45,'#fff',.3);snd(80,.4,'sawtooth');spark(t.x,t.y,'#ff9a2a',30);
p.forEach(q=>{const dx=q.x-t.x,dy=q.y-t.y,d=Math.hypot(dx,dy)||1;if(d<95){const f=380*(1-d/160);q.vx+=dx/d*f;q.vy+=dy/d*f}})};
const aiThink=(q,o,i)=>{const kd=LV([.3,.2,.13]),dirs=[];let ph=null;
for(let a=0;a<16;a++){const an=a*TAU/16,px=o.x+Math.cos(an)*62,py=o.y+Math.sin(an)*62;if(!safe(px,py,.15))dirs.push(an)}
let pa;if(dirs.length){const base=Math.atan2(o.y-cy,o.x-cx);pa=dirs.reduce((b,a)=>Math.abs(Math.atan2(Math.sin(a-base),Math.cos(a-base)))<Math.abs(Math.atan2(Math.sin(b-base),Math.cos(b-base)))?a:b,dirs[0])}else pa=Math.atan2(o.y-cy,o.x-cx);
const ux=Math.cos(pa),uy=Math.sin(pa),sx=o.x-ux*44,sy=o.y-uy*44;let tx,ty;
if(Math.hypot(q.x-sx,q.y-sy)>60){tx=sx;ty=sy}else{tx=o.x+ux*40;ty=o.y+uy*40}
const here=tileAt(q.x,q.y),bad=!here||here.st>1||(here.st==1&&here.t<.75);
let mx=tx-q.x,my=ty-q.y,l=Math.hypot(mx,my)||1;mx/=l;my/=l;
const la=safe(q.x+q.vx*.28+mx*30,q.y+q.vy*.28+my*30,.35),careful=DI()==0?Math.random()<.55:1;
if((bad||!la)&&careful){let best=null,bv=1e9;tl.forEach(t=>{if(t.st==0||(t.st==1&&t.t>1)){const d=Math.hypot(t.x-q.x,t.y-q.y)+(t.st==1?60:0)+(DI()?Math.hypot(t.x-o.x,t.y-o.y)*.25:0);if(d<bv&&!(t===here&&bad)){bv=d;best=t}}});
if(best){mx=best.x-q.x;my=best.y-q.y;l=Math.hypot(mx,my)||1;mx/=l;my/=l}}
if(DI()==0&&Math.sin(now()/450)>.7){mx*=-.4;my*=-.4}
ai.dx=mx;ai.dy=my;ai.t=kd;
if(q.cd<=0&&q.air<=0&&DI()>0&&(!la||(here&&here.st==1&&here.t<.5))&&Math.random()<LV([0,.6,.9]))stomp(i);else if(q.cd<=0&&q.air<=0&&DI()>0&&Math.hypot(o.x-q.x,o.y-q.y)<75&&Math.hypot(o.vx,o.vy)>200&&Math.random()<LV([0,.25,.45]))stomp(i)};
return{dbg:()=>({p,tl,out,w}),key(k){if(k=='Space'||k=='ShiftLeft'||k=='KeyE'){if(S.cpu||!ON||1)stomp(0)}else if(!S.cpu&&(k=='Enter'||k=='ShiftRight'||k=='Slash'||k=='Numpad0'))stomp(1);else if(S.cpu&&k=='Enter')stomp(0)},
dragStart(x,y,pl,id){ts[id]={t:now(),x,y}},dragEnd(x,y,pl,id){const u=ts[id];delete ts[id];if(u&&now()-u.t<260&&Math.hypot(x-u.x,y-u.y)<16)stomp(S.cpu?0:pl)},dragCancel(pl,id){delete ts[id]},
update(dt){if(w>0)w-=dt;shake*=Math.exp(-7*dt);
for(let i=0;i<2;i++){const q=p[i];if(q.cd>0)q.cd-=dt;if(q.air>0)q.air-=dt;
let dx=0,dy=0;const fall=out==i||out==2;
if(w<=0&&!fall){
if(i&&S.cpu){ai.t-=dt;if(ai.t<=0)aiThink(q,p[0],i);const k=LV([.5,.75,.92]);dx=ai.dx*k;dy=ai.dy*k}
else{const t=inp(i),a=kx(i),b=ky(i);if(a||b){const l=Math.hypot(a,b);dx=a/l;dy=b/l}else if(t&&t.d){dx=t.x-t.x0;dy=t.y-t.y0;const l=Math.hypot(dx,dy);if(l>10){const k=Math.min(1,l/60);dx=dx/l*k;dy=dy/l*k}else dx=dy=0}}}
q.vx+=dx*380*dt;q.vy+=dy*380*dt;const f=Math.exp(-2*dt);q.vx*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt}
const a=p[0],b=p[1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
if(d<PR*2&&d>0&&out<0&&!(a.air>0)&&!(b.air>0)){const nx=dx/d,ny=dy/d,ov=PR*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const j=-(2.15)*vr/2;a.vx-=j*nx;a.vy-=j*ny;b.vx+=j*nx;b.vy+=j*ny;snd(180,.06);spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',8);shake=Math.max(shake,Math.min(8,-vr/50))}}
if(w<=0){
tl.forEach(t=>{if(t.st==1){t.t-=dt;if(t.t<=0){t.st=2;t.t=.45;snd(140,.08,'sawtooth');spark(t.x,t.y,'#c9a76a',6)}}else if(t.st==2){t.t-=dt;if(t.t<=0)t.st=3}});
const fl=[];p.forEach((q,i)=>{if(out>=0)return;if(q.air>0){q.vt=0;return}const t=tileAt(q.x,q.y);if(t&&t.st==0){t.st=1;t.t=TT}if(!t||t.st>=2)q.vt+=dt;else q.vt=0;if(q.vt>FALL)fl.push(i)});
if(fl.length&&out<0){out=fl.length==2?(p[0].vt!=p[1].vt?(p[0].vt>p[1].vt?0:1):(Math.hypot(p[0].x-cx,p[0].y-cy)>Math.hypot(p[1].x-cx,p[1].y-cy)?0:1)):fl[0];ot=1.1;snd(200,.3,'sawtooth');const q=p[fl[0]];spark(q.x,q.y,'#ff7a1a',16)}
if(out<0){tmM-=dt;if(!mt&&tmM<=0){const live=tl.filter(t=>t.st<2);if(live.length>3){const q=p[Math.random()*2|0];let best=null,bv=1e9;for(let n=0;n<6;n++){const t=live[Math.random()*live.length|0],d=Math.hypot(t.x-q.x,t.y-q.y);if(d<bv){bv=d;best=t}}mt={t:best,e:1.5,e0:1.5};snd(520,.12,'square')}}
if(mt){mt.e-=dt;if(mt.e<=0)boom(mt.t)}}
else{ot-=dt;if(ot<=0){if(out==2)rs();else{const wn=1-out;s[wn]++;if(s[wn]>=G)fin(wn+1);else rs()}}}}
fxs=fxs.filter(f=>(f.t-=dt)>0)},
draw(){const T=now(),sh=S.anim?shake:0;c.save();bg('#2a1208','#14080a');c.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
circ(cx+4,cy+10,RA+20,'#0007');
const g=c.createRadialGradient(cx,cy,10,cx,cy,RA+12);g.addColorStop(0,'#ffd24a');g.addColorStop(.45,'#ff7a1a');g.addColorStop(1,'#a3210a');circ(cx,cy,RA+12,g);
for(let i=0;i<9;i++){const a=T/1900*(i%2?1:-1)+i*2.1,r=40+(i*37)%130,x=cx+Math.cos(a)*r,y=cy+Math.sin(a*1.3)*r*.9;circ(x,y,16+8*Math.sin(T/600+i),'#ffe27a38')}
const pth=(t,ins)=>{c.beginPath();if(!t.k){c.arc(cx,cy,ED[1]-ins,0,TAU)}else{const r0=ED[t.k]+ins,r1=ED[t.k+1]-ins,da=ins/ED[t.k+1];c.arc(cx,cy,r1,t.a0+da,t.a1-da);c.arc(cx,cy,r0,t.a1-ins/Math.max(r0,1),t.a0+ins/Math.max(r0,1),true);c.closePath()}};
tl.forEach(t=>{if(t.st==3)return;const base=(t.k+t.j)%2?'#e4c283':'#ebcf92';c.save();
if(t.st==2){const f=t.t/.45;c.translate(t.x,t.y+(1-f)*14);c.scale(.55+.45*f,.55+.45*f);c.translate(-t.x,-t.y);c.globalAlpha=f}
else if(t.st==1){const f=1-Math.min(1,t.t/TT);if(f>.5)c.translate((Math.random()-.5)*2.4*f,(Math.random()-.5)*2.4*f)}
pth(t,1.5);c.fillStyle=t.st==2?'#c2410c':t.st==1?mixc('#ebcf92','#e0551e',Math.min(1,(1-t.t/TT)*1.15)):base;c.fill();
if(t.st<2){c.strokeStyle=t.st?'#7a2a0a':'#b8975a';c.lineWidth=1.5;c.stroke();if(t.st==1&&t.t<TT*.6){c.strokeStyle='#4a1a06';c.lineWidth=1.5;c.beginPath();c.moveTo(t.x-9,t.y-6);c.lineTo(t.x-1,t.y+1);c.lineTo(t.x+8,t.y-3);c.moveTo(t.x-1,t.y+1);c.lineTo(t.x+3,t.y+9);c.stroke()}}
c.restore()});
if(mt){const t=mt.t,f=mt.e/mt.e0,bl=.5+.5*Math.sin(T/70);c.save();pth(t,1.5);c.fillStyle='rgba(255,40,10,'+(.25+.35*bl)+')';c.fill();c.restore();c.strokeStyle='#ff4b1f';c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,16+f*50,0,TAU);c.stroke();c.beginPath();c.moveTo(t.x-18,t.y);c.lineTo(t.x+18,t.y);c.moveTo(t.x,t.y-18);c.lineTo(t.x,t.y+18);c.stroke();circ(t.x,t.y-f*f*260,12,'#ff9a2a');circ(t.x,t.y-f*f*260,6,'#fff3b0')}
c.strokeStyle='#a16207';c.lineWidth=12;c.beginPath();c.arc(cx,cy,RA+7,0,TAU);c.stroke();c.strokeStyle='#713f12';c.lineWidth=5;c.beginPath();c.arc(cx,cy,RA+14,0,TAU);c.stroke();
fxs.forEach(f=>{const u=1-f.t/f.d;c.globalAlpha=1-u;c.strokeStyle=f.col;c.lineWidth=6*(1-u)+2;c.beginPath();c.arc(f.x,f.y,f.r*u,0,TAU);c.stroke();c.globalAlpha=1});
p.forEach((q,i)=>{const fall=out==i||out==2,k=fall?Math.max(0,ot/1.1):1,lift=q.air>0?Math.sin((1-q.air/AIR)*Math.PI)*34:0,r=PR*k*(1+lift/120),yy=q.y-lift;
circ(q.x+4+lift*.3,q.y+7+lift*.2,PR*k*(1-lift/150),'#0005');
if(!fall&&q.cd<=0&&w<=0){c.strokeStyle=(i?R:B)+'88';c.lineWidth=3;c.beginPath();c.arc(q.x,q.y,PR+6+Math.sin(T/160)*1.5,0,TAU);c.stroke()}
else if(!fall&&q.cd>0){c.strokeStyle='#ffffff66';c.lineWidth=3;c.beginPath();c.arc(q.x,q.y,PR+6,-Math.PI/2,-Math.PI/2+TAU*(1-q.cd/SCD));c.stroke()}
circ(q.x,yy,r,'#f2c18d');c.strokeStyle=i?R:B;c.lineWidth=10*k;c.beginPath();c.arc(q.x,yy,r*.78,0,7);c.stroke();circ(q.x,yy-r*.12,r*.5,'#f2c18d');circ(q.x,yy-r*.6,r*.2,'#1f1308');circ(q.x-6*k,yy-r*.18,2.5*k,'#1f1308');circ(q.x+6*k,yy-r*.18,2.5*k,'#1f1308');
if(fall){c.globalAlpha=1-k;circ(q.x,yy,r*1.05,'#ff5a1f');c.globalAlpha=1}});
c.restore();
[0,1].forEach(i=>{const t=inp(i);if(t&&t.d){const jx=t.x-t.x0,jy=t.y-t.y0,l=Math.hypot(jx,jy)||1,k=Math.min(1,60/l);c.strokeStyle='#fff4';c.lineWidth=4;c.beginPath();c.arc(t.x0,t.y0,60,0,7);c.stroke();circ(t.x0+jx*k,t.y0+jy*k,22,i?R:B)}});
LS=[s[0],s[1]];ng();c.textAlign='center';[0,1].forEach(i=>{const x=i?W-70:70;rr(x-50,12,100,40,20,(i?R:B)+'dd');c.font='bold 28px system-ui';c.fillStyle='#fff';c.fillText(s[i],x,42)});c.font='12px system-ui';c.fillStyle='#ffd9b0cc';c.fillText('Erster mit '+G,70,68);c.fillText('Siegen',70,82);c.fillText('Erster mit '+G,W-70,68);c.fillText('Siegen',W-70,82);
[0,1].forEach(i=>{const q=p[i],x=i?W-134:14,y=H-34,f=q.cd>0?1-q.cd/SCD:1;rr(x,y,120,22,11,'#0008');rr(x+3,y+3,Math.max(0,114*f),16,8,q.cd>0?'#ffffff55':(i?R:B));c.font='bold 11px system-ui';c.fillStyle='#fff';c.fillText(q.cd>0?'lädt …':'SPRINGEN '+(i&&!S.cpu?'⏎':'␣'),x+60,y+15)});
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#fff';gl('#ff7a1a',24);c.fillText(Math.ceil(w*2.5),W/2,cy+28);ng();c.font='bold 14px system-ui';rr(W/2-235,H-30,470,22,11,'#000a');c.fillStyle='#ffd9b0';c.fillText('Bleib in Bewegung! Springen: Leertaste / Enter / antippen',W/2,H-14)}}}};
/* ===== Tischtennis (2,5D, fester Zeitschritt, Spin, Netz, Aufschlag) ===== */
const ttP=()=>V.td?{sx:V.sw?2.7:2.72}:V.por?{cx:240,sx:3,kp:.001,hz:-2008,A:2698,zk:2.3}:{cx:400,sx:4.4,kp:.001,hz:-1048,A:1488,zk:3},
ttProj=(x,y,z)=>{if(V.td){const q=1+z*.005,k=(V.sw?2.7:2.72)*q;return V.sw?[400+(y-137)*k,262+x*k,q]:[234+x*k,404-(y-137)*k,q]}const P=ttP(),q=1/(1+y*P.kp);return[P.cx+x*P.sx*q,P.hz+P.A*q-z*P.zk*q,q]},
ttInv=(sx,sy)=>{if(V.td){const k=V.sw?2.7:2.72;return V.sw?[(sy-262)/k,137+(sx-400)/k]:[(sx-234)/k,137-(sy-404)/k]}const P=ttP(),q=cl((sy-P.hz)/P.A,.5,1.3);return[(sx-P.cx)/(P.sx*q),(1/q-1)/P.kp]};
/* Statische Ebenen (Hintergrund, Tisch, Netz) und Schläger-Sprites werden einmal pro Ansicht vorgerendert – spart auf älteren Geräten viel Zeichenzeit */
const ttCache={};const ttMake=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const ttLayers=(P,PW,PH,ps,pr,pz,L,NH)=>{const key=[V.td?1:0,V.sw?1:0,V.por?1:0,PW,PH].join();if(ttCache.key==key)return ttCache;ttCache.key=key;
 {const k=ttMake(PW,PH),c=k.getContext('2d');const poly=(pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((q,k)=>{const a=(q[2]>0?pz:pr)(q[0],q[1],q[2]);k?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});c.closePath();c.fill()},ln=(a,e)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.stroke()};
let g0=c.createLinearGradient(0,0,0,PH);g0.addColorStop(0,'#141b2b');g0.addColorStop(1,'#2d3c55');c.fillStyle=g0;c.fillRect(0,0,PW,PH);
poly([[-84,-6,-72],[84,-6,-72],[84,280,-72],[-84,280,-72]],'#0007');
c.strokeStyle='#0b1220';c.lineWidth=7*ps;[[-68,12],[68,12],[-68,262],[68,262]].forEach(q=>ln(pr(q[0],q[1],-4),pr(q[0],q[1],-72)));
poly([[-76,0,0],[76,0,0],[76,0,-7],[-76,0,-7]],'#0b1d3f');
if(V.td){const q0=pr(-76,0,0),q1=pr(76,L,0),X=Math.min(q0[0],q1[0])-6,Y=Math.min(q0[1],q1[1])-6,w=Math.abs(q1[0]-q0[0])+12,hh=Math.abs(q1[1]-q0[1])+12,dx=11,dy=14,qd=(P0,P1,P2,P3,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(...P0);c.lineTo(...P1);c.lineTo(...P2);c.lineTo(...P3);c.closePath();c.fill()};
c.fillStyle='#0007';c.fillRect(X+dx*2,Y+dy*2+10,w,hh);
c.fillStyle='#0a1224';c.fillRect(X+dx+10,Y+hh+dy-4,15,30);c.fillRect(X+w+dx-25,Y+hh+dy-4,15,30);
qd([X,Y+hh],[X+w,Y+hh],[X+w+dx,Y+hh+dy],[X+dx,Y+hh+dy],'#0a1a38');qd([X+w,Y],[X+w,Y+hh],[X+w+dx,Y+hh+dy],[X+w+dx,Y+dy],'#07122a');
c.fillStyle='#0b1d3f';c.fillRect(X,Y,w,hh);c.fillStyle='#ffffff22';c.fillRect(X,Y,w,2);c.fillRect(X,Y,2,hh)}
const A0=pr(0,0,0),A1=pr(0,L,0);let tg=c.createLinearGradient(V.sw?A0[0]:0,V.sw?0:A0[1],V.sw?A1[0]:0,V.sw?0:A1[1]);tg.addColorStop(0,'#2f6be0');tg.addColorStop(1,'#1a4396');poly([[-76,0,0],[76,0,0],[76,L,0],[-76,L,0]],tg);
c.strokeStyle='#fff';c.lineWidth=3;let a=pr(-76,0,0),e=pr(76,0,0),f=pr(76,L,0),d=pr(-76,L,0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.lineTo(f[0],f[1]);c.lineTo(d[0],d[1]);c.closePath();c.stroke();
c.lineWidth=1.5;ln(pr(0,0,0),pr(0,L,0));
if(!V.td)poly([[-76,139,0],[76,139,0],[76,147,0],[-76,147,0]],'#0004');

 ttCache.a=k}
 {const k=ttMake(PW,PH),c=k.getContext('2d');const poly=(pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((q,k)=>{const a=(q[2]>0?pz:pr)(q[0],q[1],q[2]);k?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});c.closePath();c.fill()},ln=(a,e)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.stroke()};
if(V.td){const u=pr(-78,137,0),w2=pr(78,137,0);c.fillStyle='#0006';c.beginPath();c.moveTo(u[0],u[1]);c.lineTo(w2[0],w2[1]);c.lineTo(w2[0]+10,w2[1]+12);c.lineTo(u[0]+10,u[1]+12);c.closePath();c.fill()}
poly([[-78,137,0],[78,137,0],[78,137,NH],[-78,137,NH]],'#e2e8f044');c.strokeStyle='#ffffff2a';c.lineWidth=1;for(let x=-78;x<=78;x+=6)ln(pr(x,137,0),pz(x,137,NH));
c.strokeStyle='#222';c.lineWidth=5*ps;[-80,80].forEach(x=>ln(pr(x,137,0),pz(x,137,NH+3)));[-80,80].forEach(x=>{const a=pz(x,137,NH+3);c.fillStyle='#111827';c.beginPath();c.arc(a[0],a[1],4*ps,0,7);c.fill()});
c.strokeStyle='#fff';c.lineWidth=3;ln(pz(-78,137,NH),pz(78,137,NH));

 ttCache.n=k}
 return ttCache};
/* Schläger-Sprite einmal zeichnen (Farbverlauf, Holz, Gummi) und danach nur noch skaliert stempeln */
const ttPad=i=>{ttCache.pad=ttCache.pad||[];if(ttCache.pad[i])return ttCache.pad[i];const k=ttMake(150,226),c=k.getContext('2d');c.translate(75,72);c.scale(64,64);
const bl=k=>{c.beginPath();c.moveTo(-.3*k,1.02*k);c.bezierCurveTo(-.95*k,.85*k,-1.02*k,.2*k,-1*k,-.15*k);c.bezierCurveTo(-1*k,-.75*k,-.55*k,-1.05*k,0,-1.05*k);c.bezierCurveTo(.55*k,-1.05*k,1*k,-.75*k,1*k,-.15*k);c.bezierCurveTo(1.02*k,.2*k,.95*k,.85*k,.3*k,1.02*k);c.closePath()};
/* Griff mit Auslauf */
let gh=c.createLinearGradient(-.3,0,.3,0);gh.addColorStop(0,'#e0b070');gh.addColorStop(.5,'#c98f4e');gh.addColorStop(1,'#8a5a2b');c.fillStyle=gh;
c.beginPath();c.moveTo(-.27,.9);c.lineTo(-.2,1.7);c.quadraticCurveTo(-.36,1.82,-.32,2.2);c.lineTo(.32,2.2);c.quadraticCurveTo(.36,1.82,.2,1.7);c.lineTo(.27,.9);c.closePath();c.fill();
c.fillStyle='#5a3a1a';c.fillRect(-.33,2.12,.66,.1);c.strokeStyle='#ffffff40';c.lineWidth=.03;c.beginPath();c.moveTo(-.1,1.1);c.lineTo(-.12,1.75);c.stroke();
/* Holzrand, Gummi mit Schwamm-Kante und Glanz */
bl(1.09);c.fillStyle='#d9a566';c.fill();bl(1.03);c.fillStyle='#8a5a2b';c.fill();
const gr=c.createRadialGradient(-.3,-.4,.1,0,0,1.15);gr.addColorStop(0,i?'#4d4d56':'#ff5656');gr.addColorStop(1,i?'#0b0b0d':'#8d0f1b');
bl(1);c.fillStyle=gr;c.fill();bl(.96);c.strokeStyle='#00000040';c.lineWidth=.025;c.stroke();
c.strokeStyle='#ffffff40';c.lineWidth=.05;c.lineCap='round';c.beginPath();c.arc(0,-.12,.7,3.6,4.9);c.stroke();
c.fillStyle='#e0b070';c.beginPath();c.moveTo(-.3,.99);c.lineTo(.3,.99);c.lineTo(.22,1.12);c.lineTo(-.22,1.12);c.closePath();c.fill();
return ttCache.pad[i]=k};
const tennisScene=v=>{const{pd,b,s,sv,st,msg,G,first,nm}=v,L=274,NH=15.25,P=ttP(),PW=V.por?480:800,PH=V.por?800:480,ps=P.sx/3.3,pr=ttProj,pz=(x,y,z)=>{const a=pr(x,y,z);if(V.td){a[0]+=z*.8;a[1]-=z*.9}return a};
const LY=ttLayers(P,PW,PH,ps,pr,pz,L,NH);c.drawImage(LY.a,0,0);
const sh=(x,y,r)=>{const a=pr(x,y,0);c.fillStyle='#0006';c.beginPath();c.ellipse(a[0]+2,a[1]+2,r*a[2]*ps,r*.45*a[2]*ps,0,0,7);c.fill()};
(v.rp||[]).forEach(r=>{const a=pr(r.x,r.y,0),k=r.t/.45;c.strokeStyle='rgba(255,255,255,'+(.8*(1-k)).toFixed(2)+')';c.lineWidth=2.5;c.beginPath();c.ellipse(a[0],a[1],(7+k*30)*ps*a[2],(7+k*30)*ps*a[2]*(V.td?1:.45),0,0,7);c.stroke()});
sh(b.x,b.y,8);pd.forEach(p=>sh(p.x,p.y,16));
const pad=(p,i)=>{const a=pr(p.x,p.y,p.z),r=36*a[2]*ps;c.save();c.translate(a[0],a[1]);if(V.td)c.rotate(V.sw?(i?-1:1)*Math.PI/2:i?Math.PI:0);c.rotate(p.vx*.002+(i?.2:-.2));c.scale(r,r);c.drawImage(ttPad(i),-75/64,-72/64,150/64,226/64);c.restore()};
const ball=()=>{const a=pr(b.x,b.y,b.z),r=Math.max(5,3.4*P.sx*a[2]*(V.td?1+b.z*.008:1));if(V.td){a[0]+=b.z*.8;a[1]-=b.z*.9}let gr=c.createRadialGradient(a[0]-r*.35,a[1]-r*.35,r*.1,a[0],a[1],r);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#ecd4b0');c.globalAlpha=.28;circ(a[0],a[1],r*1.55,'#fff');c.globalAlpha=1;circ(a[0],a[1],r,gr);c.strokeStyle='#f97316';c.lineWidth=2;c.beginPath();c.arc(a[0],a[1],r*.6,b.rot,b.rot+1.3);c.stroke()};
pad(pd[1],1);if(b.y>137)ball();
c.drawImage(LY.n,0,0);
if(b.y<=137)ball();pad(pd[0],0);
LS=[s[0],s[1]];ng();if(V.td)rr(PW/2-120,8,240,66,10,'#000a');c.textAlign='center';c.font='bold 40px system-ui';c.fillStyle=B;c.fillText(s[0],PW/2-50,46);c.fillStyle='#888';c.fillText(':',PW/2,44);c.fillStyle=R;c.fillText(s[1],PW/2+50,46);c.font='13px system-ui';c.fillStyle='#9aa7bd';c.fillText('Aufschlag: '+nm[sv]+' · bis '+G+', 2 Punkte Vorsprung',PW/2,68);
c.font='bold 15px system-ui';c.fillStyle='#e2e8f0';
if(st=='srv')c.fillText(sv&&v.opp?'Aufschlag…':'Bewegen = Aufschlag',PW/2,104);
if(first>0){c.font='bold 12px system-ui';c.fillText(v.opp&&!v.two?'Schläger mit Maus/Finger führen · Treffer automatisch':'Spieler 1: WASD / eigene Hälfte · Spieler 2: Pfeiltasten / eigene Hälfte',PW/2,PH-14)}
if(st=='pt'){c.font='bold 38px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,PW/2,136);ng()}};
/* Draufsicht für 2 Spieler am selben Gerät: Spieler 1 links, Spieler 2 rechts – Bildschirmrichtungen = Steuerrichtungen */
const TTS=2,TTC=276,tsx=y=>400+(y-137)*TTS,tsy=x=>TTC+x*TTS;
const tennisTop=v=>{const{pd,b,s,sv,st,msg,G,first,nm}=v,NH=15.25,X0=tsx(0),X1=tsx(274),Y0=tsy(-76),Y1=tsy(76);
bg('#c39560','#a97d49');c.strokeStyle='#00000012';c.lineWidth=2;for(let y=96;y<H;y+=44){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
c.fillStyle='#1f2a3d';c.fillRect(0,0,W,80);c.fillStyle='#ffffff30';c.fillRect(0,80,W,3);
[0,1].forEach(i=>{rr(i?W-196:26,20,170,44,10,i?R:B);c.font='bold 17px system-ui';c.fillStyle='#fff';c.textAlign='center';c.fillText(String(nm[i]).slice(0,14),i?W-111:111,48)});
rr(X0-4,Y0+10,X1-X0+8,Y1-Y0+4,8,'#0004');
rr(X0-14,Y0-14,X1-X0+28,Y1-Y0+28,6,'#0b1d3f');rr(X0,Y0,X1-X0,Y1-Y0,2,'#1e4fb3');
c.fillStyle='rgba(96,165,250,.16)';c.fillRect(X0,Y0,400-X0,Y1-Y0);c.fillStyle='rgba(248,113,113,.16)';c.fillRect(400,Y0,X1-400,Y1-Y0);
c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(X0,Y0,X1-X0,Y1-Y0);c.lineWidth=1.5;c.beginPath();c.moveTo(X0,tsy(0));c.lineTo(X1,tsy(0));c.stroke();
const near=Math.abs(b.y-137)<22&&b.z<NH+3&&st=='play';
c.fillStyle=near?'#ff6b6bcc':'#e2e8f0cc';c.fillRect(397,tsy(-80),6,160*TTS/2);c.fillStyle='#0003';for(let k=0;k<16;k++)c.fillRect(397,tsy(-80)+k*10,6,2);
[-82,82].forEach(x=>circ(400,tsy(x),6,'#111827'));
const sh=(x,y,r,al)=>{circ(tsx(y)+3+b.z*.08,tsy(x)+4+b.z*.1,r,'rgba(0,0,0,'+al+')')};
const pad=(p,i)=>{const px=tsx(p.y),py=tsy(p.x),dir=i?1:-1,col=i?R:B;
c.save();c.strokeStyle=col+'66';c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.ellipse(px,py,16*TTS,26*TTS,0,0,7);c.stroke();c.setLineDash([]);c.restore();
circ(px+3,py+5,17,'#0005');
c.fillStyle='#c98f4e';c.beginPath();c.roundRect(dir>0?px+10:px-34,py-5,24,10,3);c.fill();c.fillStyle='#8a5a2b';c.fillRect(dir>0?px+30:px-34,py-5,4,10);
circ(px,py,18,'#d9a566');circ(px,py,16,col);const g=c.createRadialGradient(px-5,py-6,2,px,py,16);g.addColorStop(0,'#ffffff88');g.addColorStop(1,'#00000055');c.fillStyle=g;c.beginPath();c.arc(px,py,16,0,7);c.fill()};
pad(pd[0],0);pad(pd[1],1);
const bx=tsx(b.y),by=tsy(b.x),r=5+b.z*.11;sh(b.x,b.y,r*.9,.35);gl('#ffffff',8);circ(bx,by,r,'#fff');ng();c.strokeStyle='#f97316';c.lineWidth=2;c.beginPath();c.arc(bx,by,r*.6,b.rot,b.rot+1.3);c.stroke();
hud(s[0],s[1],'Aufschlag: '+nm[sv]+' · bis '+G+', 2 Punkte Vorsprung');c.font='bold 15px system-ui';c.fillStyle='#fff';
if(st=='srv'){c.fillStyle=sv?R:B;c.fillText((sv?'Pfeiltasten':'WASD')+' / antippen = Aufschlag',sv?560:240,104)}
if(first>0){rr(W/2-300,H-34,600,24,12,'#000a');c.font='bold 13px system-ui';c.fillStyle='#fff';c.fillText('Spieler 1: WASD · Spieler 2: Pfeiltasten · oder Finger/Maus auf der eigenen Hälfte führen',W/2,H-17)}
if(st=='pt'){c.font='bold 30px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,W/2,102);ng()}};
let TNS=null,CHS=null,GCH=null;
/* Online: Der Gast bekommt den Zustand und zeichnet die Szene selbst – er steht immer unten, der Gegner oben */
/* Online-Schach: Der Gast zeichnet das Brett selbst (Figuren aufrecht, Seite nach Einstellung) */
const chessGuest=g=>{if(!GCH)GCH=chess(1);if(GCH.src!==CHS){GCH.src=CHS;GCH.load(CHS)}if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;GCH.draw();g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
const tennisGuest=g=>{const m=TNS,fl=a=>({x:-a[0],y:274-a[1],z:a[2],vx:-(a[3]||0)}),q=m.p,bb=m.b;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;
tennisScene({pd:[fl(q[1]),fl(q[0])],b:{x:-bb[0],y:274-bb[1],z:bb[2],rot:bb[3]},s:[m.s[1],m.s[0]],sv:1-m.sv,st:m.st,msg:m.msg,G:m.G,first:0,nm:[m.nm[1],m.nm[0]],opp:1});g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
const tennis=()=>{const G={3:7,5:11,7:21}[S.t]||11,s=[0,0],L=274,NH=15.25,g=981,pd=[{x:0,y:20,tx:0,ty:20,z:10,vx:0,vy:0},{x:0,y:254,tx:0,ty:254,z:10,vx:0,vy:0}],ai={t:0,tx:0,e:0},rp=[],tv=0;let rl=0;
const pr=ttProj;
const nm=i=>{try{const v=i?n2():n1;return typeof v=='function'?v():v}catch(e){return 'Spieler '+(i+1)}};
let b={x:0,y:0,z:20,vx:0,vy:0,vz:0,tp:0,rot:0,last:0,bs:0},st='srv',sv=0,tm=0,ac=0,msg='',mt=0,first=4;
const aim=(tp,pw,tx,ty)=>{let v=(340+220*pw)*(V.td?.72:1),T,vz;for(let k=0;k<9;k++){T=Math.hypot(ty-b.y,tx-b.x)/v;vz=(490.5*T*T-b.z)/T;const tn=T*Math.abs(137-b.y)/Math.abs(ty-b.y);if(b.z+vz*tn-490.5*tn*tn>=20)break;v*=.88}b.vx=(tx-b.x)/T;b.vy=(ty-b.y)/T;b.vz=vz;b.tp=tp};
const pt=w=>{rl=0;s[w]++;if(s[w]>=G&&s[w]-s[1-w]>=2){fin(w+1);return}st='pt';mt=1.3;msg=nm(w)+' punktet!';snd(w?500:700,.2,'triangle')};
const nxt=()=>{const t=s[0]+s[1];sv=(s[0]>=G-1&&s[1]>=G-1?t:t>>1)%2;st='srv';tm=0};
// Input velocity is measured in table coordinates from actual pointer samples,
 // not from how far the paddle still has to travel to catch the cursor.
 const readSwipe=(p,t,ux,uy,h)=>{
  p.swipeAge=(p.swipeAge??1)+h;
  if(!t){p.sample=null;return}
  const prev=p.sample,stamp=t.m;
  if(!Number.isFinite(stamp))return;
  const view=[V.td,V.sw,V.por].join('/');
  if(!prev||prev.view!==view||prev.id!==t.id||(t.d&&!prev.down)){p.sample={x:ux,y:uy,m:stamp,id:t.id,down:!!t.d,view};p.svx=p.svy=0;p.swipeAge=1;return}
  if(stamp>prev.m){const dt=(stamp-prev.m)/1000,dx=ux-prev.x,dy=uy-prev.y;
   if(dt>.25){p.svx=p.svy=0;p.swipeAge=1}
   else if(Math.hypot(dx,dy)>.15){const sec=Math.max(.006,dt);p.svx=dx/sec;p.svy=dy/sec;p.swipeAge=0}
   p.sample={x:ux,y:uy,m:stamp,id:t.id,down:!!t.d,view}
  }else if(!t.d)prev.down=false;
 };
 const strokeVector=(p)=>p.pointerControl?(p.swipeAge<=.105?{x:p.svx||0,y:p.svy||0}:{x:0,y:0}):{x:p.vx,y:p.vy};
 // Preserve the measured direction and scale horizontal speed with the gesture.
 // Gravity is solved for a useful landing depth, but never changes the horizontal vector.
 const swipeShot=(ball,i,vx,vy)=>{
  const d=i?-1:1,mag=Math.hypot(vx,vy),power=cl(mag/620,0,1);
  const speed=230+Math.min(mag,850)*.48;
  const ux=mag>=18?vx/mag:0,uy=mag>=18?vy/mag:d;
  const forward=uy*d,depth=58+67*power,goal=137+d*depth;
  const distance=(goal-ball.y)*d,along=speed*forward;
  // Account for the same horizontal drag used by the fixed-step simulation.
  const fraction=.1*distance/Math.max(1,along);
  const T=forward>.12&&distance>0&&fraction<.95?cl(-Math.log1p(-fraction)/.1,.20,1.30):.42;
  return {vx:ux*speed,vy:uy*speed,vz:(490.5*T*T-ball.z)/T,tp:0,pw:power}
 };
 const humanShot=(p,i)=>{const v=strokeVector(p),q=swipeShot(b,i,v.x,v.y);b.vx=q.vx;b.vy=q.vy;b.vz=q.vz;b.tp=q.tp;return q.pw};
const step=h=>{
pd.forEach((p,i)=>{let M=250,dir=0;
if(i&&S.cpu){ai.t-=h;if(ai.t<=0){ai.t=LV([.45,.3,.17]);const t=b.vy>0&&b.last==0?(262-b.y)/b.vy:0;ai.tx=t>0?cl(b.x+b.vx*t,-80,80):0}
p.tx=ai.tx+ai.e;p.ty=262;M=LV([130,170,210])}
else{const t=inp(i),a=kx(i),k=ky(i);p.pointerControl=!!t&&(!(a||k)||(i&&ON));if(p.pointerControl){let [ux,uy]=ttInv(t.x,t.y);if(i&&ON){ux=-ux;uy=274-uy}readSwipe(p,t,ux,uy,h)}else readSwipe(p,null,0,0,h);
if(V.sw){if(a||k){p.tx+=k*190*h;p.ty+=a*190*h}else if(t){const[ux,uy]=ttInv(t.x,t.y);p.tx=ux;p.ty=uy;M=700;dir=1}}
else if(!(i&&ON)&&(a||k)){p.tx+=a*190*h;p.ty-=k*190*h}
else if(t){/* direkte Steuerung: Schläger folgt Maus/Finger */const[ux,uy]=ttInv(t.x,t.y);if(i&&ON){p.tx=-ux;p.ty=274-uy}else{p.tx=ux;p.ty=uy}M=700;dir=1}
else{}}
p.tx=cl(p.tx,-95,95);p.ty=cl(p.ty,i?149:-50,i?324:125);
const f=dir?1:Math.min(1,h*30),k2=dir?1/h:12;p.vx+=(cl((p.tx-p.x)*k2,-M,M)-p.vx)*f;p.vy+=(cl((p.ty-p.y)*k2,-M,M)-p.vy)*f;p.x=cl(p.x+p.vx*h,-95,95);p.y=cl(p.y+p.vy*h,i?149:-50,i?324:125);
p.z+=(cl(b.z,6,38)-p.z)*Math.min(1,h*10)});
if(st=='pt'){mt-=h;if(mt<=0)nxt();return}
if(st=='srv'){const p=pd[sv],d=sv?-1:1;b.x=p.x;b.y=p.y+d*12;b.z=20+Math.sin(tm*5)*1.5;b.vx=b.vy=b.vz=0;tm+=h;
if(sv&&S.cpu?tm>.9:tm>.5&&((sv&&ON?0:kx(sv)||ky(sv))||inp(sv))){b.last=sv;b.bs=0;if(sv&&S.cpu)aim(0,.3,rnd(-35,35),137+d*rnd(70,110));else humanShot(p,sv);st='play';snd(500,.05)}return}
const oy=b.y;b.vx*=1-.1*h;b.vy*=1-.1*h;b.vz-=g*h+b.tp*35*h*Math.abs(b.vy)/400;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;b.rot+=h*(b.vy*(b.tp>=0?1:-1)*.05+b.vx*.03);
if((oy-137)*(b.y-137)<0&&b.z<NH+2&&Math.abs(b.x)<80){b.y=137+(oy>137?2:-2);b.vy*=-.3;b.vx*=.5;snd(160,.08)}
if(b.z<=0&&b.vz<0&&Math.abs(b.x)<76.25&&b.y>=0&&b.y<=L){b.z=0;b.vz*=-.87;b.vy+=(b.vy>0?1:-1)*b.tp*30;b.tp*=.5;snd(300,.04,'triangle');rp.push({x:b.x,y:b.y,t:0});const sd=b.y<137?0:1;if(sd==b.last){pt(1-b.last);return}if(++b.bs>=2){pt(b.last);return}}
if(b.z<-40||Math.abs(b.y-137)>420||Math.abs(b.x)>400){b.bs>0?pt(b.last):pt(1-b.last);return}
pd.forEach((p,i)=>{const d=i?-1:1;if(st!='play'||b.last==i||b.bs<1||b.vy*d>=0||Math.abs(b.y-p.y)>16||Math.abs(b.x-p.x)>26||Math.abs(b.z-p.z)>22)return;
let pw=cl(Math.hypot(p.vx,p.vy)/250,0,1);const fw=cl(p.vy*d/250,-1,1);if(++rl>=10&&!window.NOFIN&&(!ON||ON.role==0))ach('tt_rally','Tischtennis: 10er-Ballwechsel');b.last=i;b.bs=0;
if(i&&S.cpu)aim(fw*1.2,pw,cl((b.x-p.x)*2+p.vx*.45-b.x*.2+ai.e,-62,62),137+d*(50+70*pw));else pw=humanShot(p,i);ai.e=rnd(-1,1)*LV([50,32,14]);
const a=pr(b.x,b.y,b.z);spark(a[0],a[1],'#fff',9);snd(420+pw*300,.06)})};
return{update(dt){if(!window.NOFIN){const td=!ON&&!S.cpu,por=!ON&&S.cpu!==2&&wantPor();if(!!V.td!=td||!!V.por!=por)setView()}rp.forEach(r=>r.t+=dt);while(rp.length&&rp[0].t>.45)rp.shift();ac+=Math.min(dt,.05);while(ac>=1/120){step(1/120);ac-=1/120}if(first>0)first-=dt;if(ON&&ON.role==0&&ON.send){const k=v=>Math.round(v*10)/10;ON.send({tn:{b:[k(b.x),k(b.y),k(b.z),k(b.rot)],p:pd.map(q=>[k(q.x),k(q.y),k(q.z),k(q.vx)]),s,sv,st,msg,G,nm:[nm(0),nm(1)]}})}},
inputPlayer:(x,y)=>S.cpu?0:V.sw?(x<400?0:1):y>ttProj(0,137,0)[1]?0:1,
draw(){tennisScene({pd,b,s,sv,st,msg,G,first,nm:[nm(0),nm(1)],opp:S.cpu||ON?1:0,two:!S.cpu&&!ON,rp})}}};
/* ===== Snakes ===== */
const snakes=()=>{
  const solo=isSolo(),GW=30,GH=16,CW=23,X=55,Y=89,DX=[1,0,-1,0],DY=[0,1,0,-1],wins=[0,0],G=Math.ceil(S.t/2),gestures={};
  let sn,food,tm=0,wait=1,score=0,flash='',roundWait=0,ivC=.2;
  const free=(x,y)=>!sn.some(q=>q.b.some(v=>v[0]===x&&v[1]===y));
  const foodNew=()=>{const cells=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(free(x,y))cells.push([x,y]);food=cells[Math.floor(Math.random()*cells.length)]||null;if(!food&&solo)finSolo(score+500,'Das ganze Feld gefüllt!')};
  const reset=()=>{sn=[{b:[[6,8],[5,8],[4,8]],d:0,queue:[]}];if(!solo)sn.push({b:[[23,8],[24,8],[25,8]],d:2,queue:[]});tm=0;wait=1;foodNew()};reset();
  const steer=(i,d)=>{const q=sn[i];if(!q||q.queue.length>=2)return;const previous=q.queue.length?q.queue[q.queue.length-1]:q.d;if(d!==previous&&d!==(previous+2)%4)q.queue.push(d)};
  const ai=()=>{const q=sn[1],head=q.b[0],occupied=new Set(sn.flatMap(z=>z.b.map(v=>v.join(','))));let best=q.d,bv=-Infinity;
    for(let d=0;d<4;d++){if(d===(q.d+2)%4)continue;const x=head[0]+DX[d],y=head[1]+DY[d];if(x<0||y<0||x>=GW||y>=GH||occupied.has(x+','+y))continue;
      const seen=new Set([x+','+y]),queue=[[x,y]];for(let n=0;n<queue.length&&n<LV([10,50,140]);n++){const[a,b]=queue[n];for(let k=0;k<4;k++){const u=a+DX[k],v=b+DY[k],key=u+','+v;if(u>=0&&v>=0&&u<GW&&v<GH&&!occupied.has(key)&&!seen.has(key)){seen.add(key);queue.push([u,v])}}}
      const value=seen.size*.5-Math.abs(x-food[0])-Math.abs(y-food[1])+rnd(0,LV([5,1,0]));if(value>bv){bv=value;best=d}}
    steer(1,best);
  };
  const swipe=(x,y,p,id)=>{const z=gestures[id];if(!z)return;const dx=x-z.x,dy=y-z.y;if(Math.hypot(dx,dy)<16)return;steer(S.cpu?0:p,Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3);z.x=x;z.y=y};
  return{
    key(k){for(let i=0;i<sn.length;i++){if(i&&S.cpu)break;const map={KeyD:0,KeyS:1,KeyA:2,KeyW:3,ArrowRight:0,ArrowDown:1,ArrowLeft:2,ArrowUp:3};if(k in map&&((i===0&&(k.startsWith('Key')||S.cpu))||(i===1&&k.startsWith('Arrow'))))steer(i,map[k])}},
    dragStart(x,y,p,id){gestures[id]={x,y}},dragMove:swipe,dragEnd(x,y,p,id){swipe(x,y,p,id);delete gestures[id]},dragCancel(p,id){delete gestures[id]},
    update(dt){if(roundWait>0){roundWait-=dt;if(roundWait<=0)reset();return}if(wait>0){wait-=dt;return}tm+=dt;const iv=Math.max(.075,LV([.21,.16,.115])-(solo?score/10:sn[0].b.length+sn[1].b.length-6)*.0015);ivC=iv;if(tm<iv)return;tm-=iv;
      if(S.cpu&&!solo)ai();const heads=sn.map(q=>{if(q.queue.length)q.d=q.queue.shift();return[q.b[0][0]+DX[q.d],q.b[0][1]+DY[q.d]]});const eat=heads.map(h=>food&&h[0]===food[0]&&h[1]===food[1]);
      const dead=heads.map((h,i)=>h[0]<0||h[1]<0||h[0]>=GW||h[1]>=GH||sn.some((q,j)=>q.b.slice(0,q.b.length-(eat[j]?0:1)).some(v=>v[0]===h[0]&&v[1]===h[1]))||heads.some((v,j)=>i!==j&&v[0]===h[0]&&v[1]===h[1]));
      if(dead.some(Boolean)){snd(160,.2);if(solo){finSolo(score,'Länge '+sn[0].b.length);return}if(dead[0]&&dead[1])flash='Gleichstand';else{const winner=dead[0]?1:0;wins[winner]++;flash=(winner?n2():n1)+' gewinnt die Runde';if(wins[winner]>=G){fin(winner+1);return}}roundWait=1.2;return}
      sn.forEach((q,i)=>{q.b.unshift(heads[i]);if(!eat[i])q.tail=q.b.pop();else{q.tail=null;score+=10;if(score>=100&&(i==0||(!S.cpu&&!ON)))ach('snake','Snake: 100 Punkte');if(score>=200&&(i==0||(!S.cpu&&!ON)))ach('snake200','Snake: 200 Punkte');spark(X+food[0]*CW+CW/2,Y+food[1]*CW+CW/2,'#f47262',9);snd(650,.05)}});if(eat.some(Boolean))foodNew();
    },
    draw(){bg('#142a27','#0b171b');rr(42,76,716,394,18,'#223f37');rr(X-4,Y-4,GW*CW+8,GH*CW+8,9,'#91ad79');
      for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){c.fillStyle=(x+y)%2?'#d7e7bb':'#ccdfaf';c.fillRect(X+x*CW,Y+y*CW,CW,CW)}
      if(food){const x=X+food[0]*CW+CW/2,y=Y+food[1]*CW+CW/2;circ(x,y+2,8,'#d94d4b');circ(x-3,y-1,2,'#ffbeb0');c.strokeStyle='#426e42';c.lineWidth=3;c.beginPath();c.moveTo(x,y-5);c.lineTo(x+3,y-11);c.stroke()}
      sn.forEach((q,i)=>{const co=i?'#d85e48':'#236859',lt=i?'#f08a74':'#4fae8f',b=q.b,n=b.length,f=(wait>0||roundWait>0)?1:Math.min(1,tm/ivC);
        const pc=v=>[X+v[0]*CW+CW/2,Y+v[1]*CW+CW/2],lp=(a,d,t)=>[a[0]+(d[0]-a[0])*t,a[1]+(d[1]-a[1])*t];
        const P=[lp(pc(b[1]||b[0]),pc(b[0]),f)];for(let k=1;k<n;k++)P.push(pc(b[k]));if(q.tail)P.push(lp(pc(q.tail),pc(b[n-1]),f));
        const Q=[P[0]];for(let k=1;k<P.length;k++)if(Math.hypot(P[k][0]-Q[Q.length-1][0],P[k][1]-Q[Q.length-1][1])>.5)Q.push(P[k]);
        const path=()=>{c.beginPath();c.moveTo(Q[0][0],Q[0][1]);if(Q.length==1){c.lineTo(Q[0][0]+.01,Q[0][1])}else{const m=(a,b2)=>[(a[0]+b2[0])/2,(a[1]+b2[1])/2];let a=m(Q[0],Q[1]);c.lineTo(a[0],a[1]);for(let k=1;k<Q.length-1;k++){a=m(Q[k],Q[k+1]);c.quadraticCurveTo(Q[k][0],Q[k][1],a[0],a[1])}c.lineTo(Q[Q.length-1][0],Q[Q.length-1][1])}};
        c.save();c.lineCap='round';c.lineJoin='round';
        c.translate(2,3);path();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=CW*.8;c.stroke();c.translate(-2,-3);
        path();c.strokeStyle=co;c.lineWidth=CW*.8;c.stroke();
        path();c.strokeStyle=lt;c.globalAlpha=.55;c.lineWidth=CW*.36;c.stroke();c.globalAlpha=1;
        path();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=CW*.2;c.setLineDash([3,CW*.8]);c.stroke();c.setLineDash([]);
        c.restore();
        const hx=Q[0][0],hy=Q[0][1],dx=n>1?Math.sign(b[0][0]-b[1][0]):DX[q.d],dy=n>1?Math.sign(b[0][1]-b[1][1]):DY[q.d];
        circ(hx,hy,CW*.5,co);circ(hx-dx*2-dy*0+0,hy-dy*2,CW*.3,lt+'88');
        [-1,1].forEach(sign=>{const ex=hx+dx*4+dy*sign*5,ey=hy+dy*4+dx*sign*5;circ(ex,ey,3.8,'#fff');circ(ex+dx,ey+dy,1.8,'#162c29')})})
      if(solo)soloHud(score,'Länge '+sn[0].b.length);else hud(wins[0],wins[1],'SNAKE GARDEN · Erster mit '+G+' Siegen');
      if(wait>0||roundWait>0){rr(195,206,410,67,14,'#142a27ed');textAt(roundWait>0?flash:'Bereit? Wische in deine Richtung.',400,247,20)}
    }
  };
};

/* ===== Tic-Tac-Toe ===== */
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=b=>{for(const l of LN)if(b[l[0]]&&b[l[0]]==b[l[1]]&&b[l[0]]==b[l[2]])return l};
const mm=(b,p,me)=>{const w=win(b);if(w)return b[w[0]]==me?1:-1;if(b.every(x=>x))return 0;let best=p==me?-2:2;for(let i=0;i<9;i++)if(!b[i]){b[i]=p;const v=mm(b,3-p,me);b[i]=0;best=p==me?Math.max(best,v):Math.min(best,v)}return best};
const ttt=()=>{const G=Math.ceil(S.t/2),s=[0,0],X=220,Y=90,Z=120;let b,t,st=0,wl,w=0,ad=0,ts=[];
const rs=()=>{b=Array(9).fill(0);t=st+1;wl=null;w=0;ad=0};rs();
const mv=i=>{if(b[i]||w>0||over)return;b[i]=t;ts[i]=now();snd(t==1?520:420,.06);const l=win(b);if(l){wl=l;s[t-1]++;snd(800,.2);spark(W/2,H/2,t==1?B:R,30);if(s[t-1]>=G)fin(t);else w=1.2}else if(b.every(x=>x))w=1.2;else t=3-t};
const am=()=>{const e=[];b.forEach((v,i)=>!v&&e.push(i));if(e.length==9||Math.random()<LV([.5,.15,0]))return e[Math.random()*e.length|0];let best=-2,bs=[];for(const i of e){b[i]=2;const v=mm(b,1,2);b[i]=0;if(v>best){best=v;bs=[i]}else if(v==best)bs.push(i)}return bs[Math.random()*bs.length|0]};
return{first(f){st=f;t=f+1},who(){return w>0?9:t-1},click(x,y){if(S.cpu&&t==2)return;if(x>=X&&x<X+3*Z&&y>=Y&&y<Y+3*Z)mv(Math.floor((x-X)/Z)+3*Math.floor((y-Y)/Z))},
update(dt){if(w>0){w-=dt;if(w<=0){st=1-st;rs()}return}if(S.cpu&&t==2){ad+=dt;if(ad>.55){ad=0;mv(am())}}else ad=0},
draw(){bg('#eef2ff','#dbe4ff');c.lineCap='round';c.strokeStyle='#cbd5e1';c.lineWidth=6;
for(let i=1;i<3;i++){c.beginPath();c.moveTo(X+i*Z,Y+8);c.lineTo(X+i*Z,Y+3*Z-8);c.moveTo(X+8,Y+i*Z);c.lineTo(X+3*Z-8,Y+i*Z);c.stroke()}
c.lineWidth=12;b.forEach((v,i)=>{const x=X+(i%3)*Z+Z/2,y=Y+(i/3|0)*Z+Z/2,k=Math.min(1,(now()-(ts[i]||0))/200),e=30*k;if(v)gl(v==1?B:R,12);if(v==1){c.strokeStyle=B;c.beginPath();c.moveTo(x-e,y-e);c.lineTo(x+e,y+e);c.moveTo(x+e,y-e);c.lineTo(x-e,y+e);c.stroke()}if(v==2){c.strokeStyle=R;c.beginPath();c.arc(x,y,32,-1.57,-1.57+6.3*k);c.stroke()}});
if(wl){gl('#22c55e',16);const a=wl[0],z=wl[2];c.strokeStyle='#22c55e';c.lineWidth=8;c.beginPath();c.moveTo(X+(a%3)*Z+Z/2,Y+(a/3|0)*Z+Z/2);c.lineTo(X+(z%3)*Z+Z/2,Y+(z/3|0)*Z+Z/2);c.stroke()}
hud(s[0],s[1],w>0?(wl?'Runde gewonnen!':'Unentschieden'):(t==1?'Spieler 1 (X)':S.cpu?'Computer (O)':'Spieler 2 (O)')+' ist dran · Erster mit '+G+' Siegen')}}};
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
GOALS.driftduell=DriftDuel.sectionName;
const goalLbl=(g,v)=>(g.id=='snakes'||g.id=='sudoku')&&isSolo()?null:goalOf(g.id,v);
function driftModeNav(mode){
  return `<div class="seg drift-modes" role="group" aria-label="Spielmodus">${[['endless','Endlos'],['race','Race']].map(([value,label])=>`<button type="button" class="${value===mode?'on':''}" data-drift-mode="${value}" aria-pressed="${value===mode}">${label}</button>`).join('')}</div>`;
}
function intro(){if(gdef.campaign||gdef.id==='pulsecircuit'){idle=0;$('#ov').style.display='none';$('#hint').textContent=gdef.h;return}if(gdef.id=='fabrik'){idle=0;$('#hint').textContent=gdef.h;cur.boot();return}if(ROOMG.includes(gdef.id)||gdef.id==='driftduell'&&cur.showSetup){idle=0;$('#hint').textContent=gdef.id==='driftduell'?'A/D oder ←/→ lenken · S/↓ bremst':gdef.h;cur.showSetup();return}idle=1;const g=gdef,again=()=>{clearInput();PA=[];cur=g.mk();intro();$('#hint').textContent=g.h+(isSolo()?' · Solo: spiele auf Highscore':'')};
showOv(`<div class=intro style='--k:${KC[g.cat]||"#888"}'><div class=ipic>${g.th?'<img alt="" src="'+g.th+'">':g.ic}</div><div class=itx><div class=kick>${g.cat} · ${g.soloOnly?'Solo':'1–2 Spieler'}</div><h2>${g.n}</h2>${g.id==='driftduell'&&!ON?driftModeNav('endless'):''}<p class=lead>${g.d}</p><h4>So funktioniert’s</h4><p>${isSolo()?(g.soloRules||RULES[g.id]):RULES[g.id]}</p><h4>Steuerung</h4><p>${g.h}</p><h4>Einstellungen</h4><div class=bar style='justify-content:flex-start'><div class=seg id=im></div><div class=seg id=id></div><div class=seg id=it${goalLbl(g,3)?'':' style=display:none'}></div></div><button class=btn id=ig>Spiel starten</button>${olDuelGame(g.id)?'<button class="btn g" id=igonline>🌐 Online gegen Freunde</button>':''}</div></div>`);
seg('im','cpu',g.soloOnly?[[2,'Solo']]:[[0,'2 Spieler'],[1,'Gegen Computer'],...(g.solo&&!cup?[[2,'Solo']]:[])],again);seg('id','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],again);if(goalLbl(g,3))seg('it','t',[3,5,7].map(v=>[v,goalLbl(g,v)]),again);bd('ig',go);bd('igonline',()=>olOpenGame(g.id))}
/* Spielansicht: Auto = auf Touch-Geräten (Handy/Tablet/iPad) Bildschirm ausfüllen + Scrollen/Zoomen sperren, am PC Vollbild */
const isTouchDev=()=>{try{return matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1}catch(e){return false}};
const vmFit=()=>S.vm=='fit'||(S.vm!='full'&&isTouchDev());
const LOCK={meta:null,last:0,on:0};
(function(){const stop=e=>{if(LOCK.on)e.preventDefault()};
  ['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,stop,{passive:false}));
  document.addEventListener('touchmove',e=>{if(LOCK.on&&(e.touches.length>1||(e.scale&&e.scale!==1)))e.preventDefault()},{passive:false});
  document.addEventListener('touchend',e=>{if(!LOCK.on)return;const n=Date.now();if(n-LOCK.last<320&&!/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||''))e.preventDefault();LOCK.last=n},{passive:false});
  document.addEventListener('wheel',e=>{if(LOCK.on&&e.ctrlKey)e.preventDefault()},{passive:false});
})();
function lockOn(){
  if(LOCK.on)return;LOCK.on=1;document.body.classList.add('lock');document.documentElement.classList.add('lock');
  const m=document.querySelector('meta[name=viewport]');if(m){LOCK.meta=m.content;m.content='width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover'}
  try{window.scrollTo(0,0)}catch(e){}
}
function lockOff(){
  if(!LOCK.on)return;LOCK.on=0;document.body.classList.remove('lock');document.documentElement.classList.remove('lock');
  const m=document.querySelector('meta[name=viewport]');if(m&&LOCK.meta)m.content=LOCK.meta;LOCK.meta=null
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
const fsOn=()=>{document.body.classList.add('playing');rotChk();if(vmFit()){lockOn();return}const e=document.documentElement;try{if(!document.fullscreenElement&&e.requestFullscreen)e.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(e.webkitRequestFullscreen&&!document.webkitFullscreenElement)e.webkitRequestFullscreen()}catch(x){}};
const fsOff=()=>{worldLayout='';$('#game').style.removeProperty('background');document.body.classList.remove('playing');rotChk();lockOff();try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.webkitFullscreenElement)document.webkitExitFullscreen()}catch(x){}};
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
function thumbs(){window.NOFIN=1;const sv=[S.snd,S.cpu,S.t],oc=cur,og=gdef,oo=over,oi=idle,op=PA;S.snd=0;S.cpu=0;S.t=5;
GAMES.forEach(g=>{if(PV.has(g.id)){g.th='./previews/'+g.id+'.webp';return}if(window.LazyGames.has(g.id)&&!window.LazyGames.ready(g.id)&&!g.cover)return;if(g.cover){try{g.th=g.cover()}catch(error){console.warn('Game cover fallback',g.id,error)}return}if(g.id==='bball'){try{g.th=basketballCover();return}catch(error){console.warn('Basketball cover fallback',error)}}if(['nereid','fabrik'].includes(g.id)){try{g.th=actualGameCover(g)}catch(error){console.warn('Game cover fallback',g.id,error)}return;}try{gdef=g;over=0;idle=0;PA=[];const o=g.mk();cur=o;for(let f=0;f<240;f++)o.update(.016);o.draw();const t=document.createElement('canvas');t.width=480;t.height=288;t.getContext('2d').drawImage(cv,0,0,480,288);g.th=t.toDataURL('image/jpeg',.82)}catch(e){g.th=''}
c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowBlur=0;c.shadowOffsetY=0;c.setLineDash([]);c.lineWidth=1;c.textAlign='center'});
S.snd=sv[0];S.cpu=sv[1];S.t=sv[2];cur=oc;gdef=og;over=oo;idle=oi;PA=op;window.NOFIN=0}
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
/* ===== Reaction Rush ===== */
const react=()=>{const s=[0,0];let n=0,ph=0,tm=0,el=0,ff=0,goT=0,aiD=0,aiF=0,pz=0,msg='',lw=-1;
const nr=()=>{ph=0;el=0;tm=rnd(1.8,4);ff=tm*rnd(.3,.6);aiF=DI()==0&&Math.random()<.07?rnd(.4,tm*.8):0;msg='';lw=-1};nr();
const end=(wn,m)=>{s[wn]++;ph=2;pz=1.4;n++;msg=m;lw=wn;snd(wn?400:600,.15);spark(wn?W*.75:W*.25,H/2,wn?R:B,24)};
const press=i=>{if(ph==2)return;const nm=i?n2():n1;if(ph==0)return end(1-i,nm+' war zu früh!');
const ms=Math.round(now()-goT);if(!window.NOFIN&&!ON&&S.cpu===1&&i===0&&ms>0&&ms<100000)window.FriendRanks?.recordBest(S,'fr-react',100000-ms,save);if(!S.cpu||!i){if(!S.rc||ms<S.rc){S.rc=ms;save()}if(ms<250)ach('fast','Reaktion unter 250 ms');if(ms<200)ach('fast200','Reaktion unter 200 ms')}end(i,nm+': '+ms+' ms')};
return{key(k){if(k=='Space')press(0);if(k=='Enter')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
update(dt){if(ph==2){pz-=dt;if(pz<=0){if(n>=10&&s[0]!=s[1])fin(s[0]>s[1]?1:2);else nr()}return}
if(ph==0){el+=dt;if(el>=tm){ph=1;goT=now();aiD=LV([.55,.36,.24])+rnd(0,.12);snd(900,.1)}else if(S.cpu&&aiF&&el>aiF)press(1)}
else if(S.cpu&&(now()-goT)/1000>aiD)press(1)},
draw(){c.fillStyle='#0b1020';c.fillRect(0,0,W,H);[0,1].forEach(i=>{c.fillStyle=(i?R:B)+(lw==i&&ph==2?'77':'22');c.fillRect(i*W/2,0,W/2,H)});
c.strokeStyle='#fff3';c.lineWidth=2;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();const x=W/2,y=H/2+10;
if(ph==1){circ(x,y,95,'#22c55e');c.fillStyle='#fff';c.font='bold 120px system-ui';c.fillText('★',x,y+40)}
else if(ph==0){const f=el>ff&&el<ff+.5;circ(x,y,95,'#1e293b');c.fillStyle=f?'#f59e0b':'#64748b';c.font='bold 100px system-ui';c.fillText(f?'▲':'…',x,y+32)}
else{c.fillStyle='#fff';c.font='bold 26px system-ui';c.fillText(msg,x,y+8)}
c.font='bold 18px system-ui';c.fillStyle='#fff9';c.fillText('Leertaste / links tippen',W/4,H-24);c.fillText('Enter / rechts tippen',W*.75,H-24);
hud(s[0],s[1],'Runde '+Math.min(ph==2?n:n+1,10)+'/10'+(n>=10?' · Verlängerung':''))}}};
/* ===== Tug of War ===== */
const tug=()=>{const G=Math.ceil(S.t/2),s=[0,0],lp=[0,0],st=[1,1],ex=[0,0],pr=[0,0],bn=[0,0];let m=0,bw=0,nb=rnd(2,4),ai=.5,out=0;
const nr=()=>{m=0;st[0]=st[1]=1;ex[0]=ex[1]=0;bw=0;nb=rnd(2,4);out=0};
const press=i=>{if(out)return;lp[i]=now()/1000;let p=.04;
if(bw>0&&!bn[i]){bn[i]=1;p+=.12;snd(900,.08);spark(W/2+m*120,292,'#fde047',10)}
m+=(i?1:-1)*p;pr[i]=1;snd(i?260:300,.03)};
return{key(k){if(k=='KeyA')press(0);if(k=='ArrowLeft')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
update(dt){[0,1].forEach(i=>{ex[i]=Math.max(0,ex[i]-dt);st[i]=Math.min(1,st[i]+dt*.5);pr[i]=Math.max(0,pr[i]-dt*5)});
if(out){out-=dt;if(out<=0)nr();return}
nb-=dt;if(nb<=0&&!bw){bw=.4;bn[0]=bn[1]=0}if(bw>0){bw-=dt;if(bw<=0){bw=0;nb=rnd(2,4)}}
if(S.cpu){ai-=dt;if(ai<=0){ai=LV([.2,.14,.1])+rnd(-.02,.04)+(DI()==0&&Math.random()<.15?.3:0);press(1)}if(DI()==2&&bw>0&&!bn[1]&&now()/1000-lp[1]>.08)press(1)}
if(Math.abs(m)>=1){const wn=m<0?0:1;s[wn]++;out=1.2;snd(700,.3);spark(W/2+m*120,292,wn?R:B,30);if(s[wn]>=G)fin(wn+1)}},
draw(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bae6fd');g.addColorStop(1,'#fef9c3');c.fillStyle=g;c.fillRect(0,0,W,H);
c.fillStyle=B+'44';c.fillRect(0,330,W/2,H-330);c.fillStyle=R+'44';c.fillRect(W/2,330,W/2,H-330);c.fillStyle='#65a30d';c.fillRect(0,326,W,8);
const mx=W/2+m*120;c.strokeStyle='#92400e';c.lineWidth=7;c.beginPath();c.moveTo(mx-170,292);c.lineTo(mx+170,292);c.stroke();
c.fillStyle='#475569';c.fillRect(W/2-2,250,4,80);rr(mx-5,262,10,60,4,bw>0?'#facc15':'#f59e0b');
[0,1].forEach(i=>{const d=i?1:-1,col=ex[i]>0?'#94a3b8':i?R:B,bx=i?W/2+20:20;c.save();c.translate(mx+d*170,330);c.rotate(d*(.3+pr[i]*.2));rr(-16,-72,32,64,12,col);circ(0,-86,16,'#fed7aa');c.restore();
rr(bx,370,W/2-40,90,24,(i?R:B)+'55');c.font='bold 28px system-ui';c.fillStyle='#fff';c.fillText(i?'← / TIPPEN':'A / TIPPEN',bx+(W/2-40)/2,432)});
hud(s[0],s[1],'Erster mit '+G+' Siegen · so schnell wie möglich tippen!')}}};
const GAMES=[
{id:'tennis',n:'Tischtennis',ic:'🏓',d:'Echtes Tischtennis mit Netz, Spin und Aufschlag.',mk:tennis,h:'Spieler 1: WASD oder untere/linke Hälfte ziehen · Spieler 2: Pfeiltasten oder obere/rechte Hälfte ziehen · Gegen die KI führt die Maus oder dein Finger den Schläger direkt · Treffer passieren automatisch'},
{id:'pong',n:'Ping Pong',ic:'🏓',d:'Schlag den Ball zurück und punkte.',mk:pong,h:'Spieler 1: W/S oder links ziehen · Spieler 2: ↑/↓ oder rechts ziehen'},
{id:'hockey',n:'Air Hockey',ic:'🏒',d:'Schieß den Puck ins gegnerische Tor.',mk:hockey,h:'Spieler 1: WASD oder links ziehen · Spieler 2: Pfeiltasten oder rechts ziehen'},
{id:'snakes',n:'Snakes',ic:'🐍',d:'Friss Äpfel und überlebe den Gegner.',mk:snakes,h:'Links/rechts drehen – Spieler 1: A/D oder linke Hälfte tippen · Spieler 2: ←/→ oder rechte Hälfte tippen'},
{id:'sumo',n:'Sumo',ic:'🤼',d:'Der Boden bröckelt: Spring über Lücken und wirf den Gegner in die Lava.',mk:sumo,h:'Spieler 1: WASD + Leertaste (Springen) · Spieler 2: Pfeiltasten + Enter · Touch: ziehen = laufen, antippen = Springen'},
{id:'ttt',n:'Tic-Tac-Toe',ic:'❌',d:'Drei in einer Reihe gewinnt.',mk:ttt,h:'Tippe oder klicke auf ein freies Feld – abwechselnd'},
{id:'react',n:'Reaction Rush',ic:'⚡',d:'Wer zuerst auf ★ reagiert, punktet.',mk:react,h:'Spieler 1: Leertaste oder linke Hälfte · Spieler 2: Enter oder rechte Hälfte – nicht zu früh drücken, nicht auf ▲!'},
{id:'tug',n:'Tug of War',ic:'🪢',d:'Zieh die Markierung auf deine Seite.',mk:tug,h:'Spieler 1: A oder linke Hälfte tippen · Spieler 2: ← oder rechte Hälfte tippen – so schnell wie möglich spammen!'}];
const CAT={pong:'Sport',tennis:'Sport',hockey:'Sport',snakes:'Arcade',sumo:'Arcade',ttt:'Puzzle',tug:'Geschick',react:'Reaktion'};GAMES.forEach(g=>g.cat=CAT[g.id]);
/* ===== Ice Curling ===== */
const curling=()=>{const RB=14,DEC=35,HX=640,HY=280,HR=110,HOG=300,nm=i=>i?n2():n1;
let st=[],turn=0,thrown=0,ph=0,ang=0,pwr=.5,dr=0,pt=now(),ai=null,rw=[0,0],rd=0,first=0,msg='',mt=0,rtm=0;
const rs=()=>{st=[];thrown=0;turn=first;ph=0;ang=0;pwr=.5;dr=0;ai=null;pt=now()};rs();
const dist=s=>Math.hypot(s.x-HX,s.y-HY),inHouse=()=>st.filter(s=>!s.out&&dist(s)<HR+RB).sort((a,b)=>dist(a)-dist(b));
const shoot=()=>{if(ph!=0)return;const v=70+pwr*230;st.push({x:90,y:280,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,own:turn,out:0});thrown++;ph=1;snd(300,.06)};
const settle=()=>{st.forEach(s=>{if(!s.out&&s.x<HOG)s.out=1});if(thrown<8){turn=(first+thrown)%2;ph=0;ai=null;pt=now();dr=0;ang=0;pwr=.5}
else{const h=inHouse();if(!h.length){msg='Kein Stein im Haus \u2013 kein Punkt';first=1-first}else{const w=h[0].own;rw[w]++;first=1-w;msg=nm(w)+' gewinnt den Durchgang'}rd++;ph=2;rtm=2.6;mt=2.6}};
const aiShot=()=>{const e=LV([.1,.05,.022]),pe=LV([.22,.12,.055]),h=inHouse(),opp=h.length&&h[0].own==0?h[0]:null;let tx=HX,ty=HY;const takeout=opp&&DI()>0&&Math.random()<(DI()==2?.55:.3);if(takeout){tx=opp.x;ty=opp.y}
const d=Math.hypot(tx-90,ty-280);let v=takeout?Math.min(300,Math.sqrt(2*DEC*d)+110):Math.sqrt(2*DEC*d);v*=1+rnd(-pe,pe);return{a:cl(Math.atan2(ty-280,tx-90)+rnd(-e,e),-.6,.6),p:cl((v-70)/230,.05,1),t:1+rnd(0,.6)}};
return{first(f){first=f;turn=f},who(){return turn},key(k){if(ph!=0||(S.cpu&&turn==1))return;if(k=='Space'||k=='Enter'){if(S.cpu||k==(turn?'Enter':'Space'))shoot()}},
update(dt){mt-=dt;
if(ph==0){if(S.cpu&&turn==1){if(!ai)ai=aiShot();ai.t-=dt;ang+=(ai.a-ang)*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
ang=cl(ang+ky(turn)*.9*dt,-.6,.6);pwr=cl(pwr+kx(turn)*.6*dt,.05,1);
if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=cl(Math.atan2(py,Math.max(px,1)),-.6,.6);pwr=cl(l/160,.05,1)}}else if(dr){dr=0;shoot()}return}
if(ph==1){const live=st.filter(s=>!s.out);for(let k=0;k<3;k++){const h=dt/3;for(const s of live){s.x+=s.vx*h;s.y+=s.vy*h}
for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],b=live[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*RB&&d>0){const nx=dx/d,ny=dy/d,ov=2*RB-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const q=-1.95*vr/2;a.vx-=q*nx;a.vy-=q*ny;b.vx+=q*nx;b.vy+=q*ny;snd(300+Math.min(300,-vr),.04);spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',5)}}}
for(const s of live){const sp=Math.hypot(s.vx,s.vy);if(sp>0){const n=Math.max(0,sp-DEC*h);if(n<4){s.vx=s.vy=0}else{s.vx*=n/sp;s.vy*=n/sp}}if(s.x>766||s.x<30||s.y<124||s.y>436){s.out=1;snd(200,.08)}}}
if(st.filter(s=>!s.out).every(s=>s.vx==0&&s.vy==0))settle();return}
rtm-=dt;if(rtm<=0){if(rw[0]>=2||rw[1]>=2||rd>=3)fin(rw[0]>rw[1]?1:rw[0]<rw[1]?2:0);else rs()}},
draw(){bg('#0a1626','#12233a');c.textAlign='center';const g=c.createLinearGradient(0,110,0,450);g.addColorStop(0,'#eaf6ff');g.addColorStop(1,'#cfe6f8');c.fillStyle=g;c.beginPath();c.roundRect(40,110,740,340,18);c.fill();
for(let k=0;k<140;k++)circ(60+(k*97)%700,120+(k*53)%320,1.2,'#ffffffcc');c.strokeStyle='#94a3b8';c.lineWidth=3;c.beginPath();c.roundRect(40,110,740,340,18);c.stroke();
c.strokeStyle='#ef444499';c.lineWidth=6;c.beginPath();c.moveTo(HOG,114);c.lineTo(HOG,446);c.stroke();c.strokeStyle='#64748b66';c.lineWidth=2;c.beginPath();c.moveTo(60,280);c.lineTo(770,280);c.moveTo(HX,114);c.lineTo(HX,446);c.stroke();
[[HR,'#3b82f6'],[HR*.72,'#f8fafc'],[HR*.45,'#ef4444'],[HR*.16,'#f8fafc']].forEach(a=>circ(HX,HY,a[0],a[1]));circ(90,280,18,'#94a3b855');
st.forEach(s=>{if(s.out)return;const sp=Math.hypot(s.vx,s.vy);if(sp>5){c.strokeStyle='#ffffff99';c.lineWidth=RB*1.4;c.lineCap='round';c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.08,s.y-s.vy*.08);c.stroke()}
circ(s.x+3,s.y+5,RB,'#0004');const g2=c.createRadialGradient(s.x-4,s.y-4,2,s.x,s.y,RB);g2.addColorStop(0,'#e5e7eb');g2.addColorStop(1,'#6b7280');c.fillStyle=g2;c.beginPath();c.arc(s.x,s.y,RB,0,7);c.fill();circ(s.x,s.y,RB*.55,s.own?R:B);circ(s.x-2,s.y-2,RB*.2,'#ffffff99')});
if(ph!=1){const h=inHouse();if(h.length){const s=h[0];c.setLineDash([5,5]);c.strokeStyle='#0f172a88';c.lineWidth=2;c.beginPath();c.moveTo(HX,HY);c.lineTo(s.x,s.y);c.stroke();c.setLineDash([]);c.font='bold 13px system-ui';c.fillStyle='#0f172a';c.fillText(Math.round(dist(s)*.9)+' cm',(HX+s.x)/2,(HY+s.y)/2-6)}}
if(ph==0){circ(90,280,RB,turn?R:B);{const L=26+pwr*54,ca=Math.cos(ang),sa=Math.sin(ang),x0=90+ca*(RB+4),y0=280+sa*(RB+4),x1=90+ca*(RB+4+L),y1=280+sa*(RB+4+L),hl=10;c.strokeStyle='#0f172a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.moveTo(x1,y1);c.lineTo(x1-Math.cos(ang-.5)*hl,y1-Math.sin(ang-.5)*hl);c.moveTo(x1,y1);c.lineTo(x1-Math.cos(ang+.5)*hl,y1-Math.sin(ang+.5)*hl);c.stroke();c.lineCap='butt'}rr(300,462,200,8,4,'#0008');rr(300,462,200*pwr,8,4,pwr>.8?'#ef4444':'#22c55e')}
const used=[0,1].map(i=>st.filter(s=>s.own==i).length);[0,1].forEach(i=>{for(let k=0;k<4;k++){const x=i?740-k*26:60+k*26;c.strokeStyle=i?R:B;c.lineWidth=3;c.beginPath();c.arc(x,92,9,0,7);if(k>=used[i]){c.fillStyle=i?R:B;c.fill()}else c.stroke()}});
if(mt>0&&msg){c.font='bold 28px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,W/2,98);ng()}
hud(rw[0],rw[1],'Durchgang '+Math.min(rd+1,3)+'/3 \u00b7 '+nm(turn)+' wirft \u00b7 n\u00e4chster Stein am Zentrum gewinnt')}}};
RULES.curling='Jeder wirft abwechselnd vier Steine in Richtung Haus. Steine, die die rote Linie nicht erreichen oder das Eis verlassen, sind raus. Der Stein, der nach dem letzten Wurf am n\u00e4chsten zur Mitte liegt, gewinnt den Durchgang (Best of 3). Gegnerische Steine kann man aus dem Haus schie\u00dfen. Der Verlierer wirft im n\u00e4chsten Durchgang zuerst.';
GAMES.push({id:'curling',n:'Ice Curling',ic:'\ud83e\udd4c',d:'Schiebe deine Steine am n\u00e4chsten zur Mitte.',cat:'Sport',mk:curling,h:'Maus/Finger: vom Stein weg ziehen, loslassen wirft (Zugl\u00e4nge = Kraft) \u00b7 Tastatur: W/S zielen, A/D Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* ===== Block Battle ===== */
const blocks=()=>{const solo=isSolo(),CZ=20,BXs=solo?[300]:[100,500],BY=72,SH=['....|####|....|....','##|##','.#.|###|...','.##|##.|...','##.|.##|...','#..|###|...','..#|###|...'].map(s=>s.split('|').map(r=>r.split(''))),CO=['#22d3ee','#facc15','#a855f7','#22c55e','#ef4444','#3b82f6','#f97316'];
const rot=m=>m.map((_,y)=>m.map((_,x)=>m[m.length-1-x][y])),seq=[];let tm=0;const lvl=()=>1+(solo?DI():0)+Math.floor(tm/25);
const sq=n=>{while(seq.length<=n+4){const b=[0,1,2,3,4,5,6];for(let i=6;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}seq.push(...b)}return seq[n]};
const P=(solo?[0]:[0,1]).map(()=>({g:Array(200).fill(0),n:0,p:null,tm:0,lt:0,sc:0,ln:0,inc:0,dead:0,hd:0,ht:0,fl:[],ap:null,ar:0,at:.3}));
const col=(q,m,x,y)=>{for(let r=0;r<m.length;r++)for(let c0=0;c0<m[r].length;c0++)if(m[r][c0]=='#'){const gx=x+c0,gy=y+r;if(gx<0||gx>9||gy>19)return 1;if(gy>=0&&q.g[gy*10+gx])return 1}return 0};
const spawn=q=>{const t=sq(q.n++),m=SH[t].map(r=>r.slice());q.p={t,m,x:Math.floor((10-m.length)/2),y:0};q.tm=0;q.lt=0;q.ap=null;q.ar=0;q.at=LV([.9,.65,.4]);q.nf=0;q.al=0;if(col(q,m,q.p.x,q.p.y))q.dead=1};
const mv=(q,dx,dy)=>{if(!col(q,q.p.m,q.p.x+dx,q.p.y+dy)){q.p.x+=dx;q.p.y+=dy;if(dy==0)q.lt=0;return 1}return 0};
const rt=q=>{if(q.dead||!q.p)return;const m2=rot(q.p.m);for(const k of[0,-1,1,-2,2])if(!col(q,m2,q.p.x+k,q.p.y)){q.p.m=m2;q.p.x+=k;q.lt=0;snd(420,.02);return}};
const lock=i=>{const q=P[i],o=P[1-i],p=q.p;
for(let r=0;r<p.m.length;r++)for(let c0=0;c0<p.m[r].length;c0++)if(p.m[r][c0]=='#'){const gy=p.y+r;if(gy<0){q.dead=1;return}q.g[gy*10+p.x+c0]=p.t+1}
const rows=[];for(let r=0;r<20;r++)if(q.g.slice(r*10,r*10+10).every(v=>v))rows.push(r);
if(rows.length){const n=rows.length;if(n>=4&&(i==0||(!S.cpu&&!ON)))ach('tetris','4 Reihen auf einmal');rows.forEach(r=>{q.fl.push({r,t:.25});for(let k=0;k<10;k+=3)spark(BXs[i]+k*CZ+10,BY+r*CZ+10,CO[q.g[r*10+k]-1]||'#fff',2)});const keep=[];for(let r=0;r<20;r++)if(!rows.includes(r))keep.push(...q.g.slice(r*10,r*10+10));q.g=Array(n*10).fill(0).concat(keep);q.ln+=n;q.sc+=[0,100,300,500,800][n]*lvl();let a=[0,0,1,2,4][n];const c1=Math.min(a,q.inc);q.inc-=c1;a-=c1;if(o)o.inc+=a;snd(500+n*120,.12,'triangle')}
else{snd(250,.03);if(q.inc>0){for(let k=0;k<q.inc;k++){if(q.g.slice(0,10).some(v=>v))q.dead=1;const h=Math.random()*10|0,row=Array(10).fill(8);row[h]=0;q.g=q.g.slice(10).concat(row)}q.inc=0}}
if(!q.dead)spawn(q)};
const plan=q=>{let best=null,m=SH[q.p.t].map(r=>r.slice());for(let rr0=0;rr0<4;rr0++){for(let x=-2;x<10;x++){if(col(q,m,x,0))continue;let y=0;while(!col(q,m,x,y+1))y++;const g=q.g.slice();let ok=1;for(let a=0;a<m.length;a++)for(let b=0;b<m.length;b++)if(m[a][b]=='#'){const gy=y+a;if(gy<0)ok=0;else g[gy*10+x+b]=1}if(!ok)continue;
let lines=0;for(let r2=0;r2<20;r2++)if(g.slice(r2*10,r2*10+10).every(v=>v))lines++;const h=[];let holes=0;for(let cx=0;cx<10;cx++){let top=20;for(let r2=0;r2<20;r2++)if(g[r2*10+cx]){top=r2;break}h.push(20-top);for(let r2=top;r2<20;r2++)if(!g[r2*10+cx])holes++}
let bump=0;for(let k=0;k<9;k++)bump+=Math.abs(h[k]-h[k+1]);const sc=-.51*h.reduce((a,b)=>a+b,0)+.76*lines-.36*holes-.18*bump+rnd(0,LV([5,3,1.5]));if(!best||sc>best.sc)best={sc,rot:rr0,x}}m=rot(m)}return best};
const held=i=>{let d=kx(i),sd=ky(i)>0;for(const id in PT){const o=PT[id];if(!S.cpu&&(i?o.x<400:o.x>=400))continue;const u=solo?o.x/2:o.x%400;if(u<133)d-=1;else if(u>267)d+=1;else if(o.y>260)sd=true}return[cl(d,-1,1),sd]};
P.forEach(spawn);
return{key(k){if(k=='Space'||k=='Enter'){const i=S.cpu?0:k=='Enter'?1:0;if(P[i]&&!P[i].dead){while(mv(P[i],0,1));lock(i)}return}for(let i=0;i<P.length;i++){if(i&&S.cpu)break;if(k==KM[i][2]||(S.cpu&&k==KM[1][2]))rt(P[i])}},
click(x,y,h){const u=solo?x/2:x%400;if(u>=133&&u<=267&&y<=260)rt(P[S.cpu?0:h])},
update(dt){tm+=dt;for(let i=0;i<P.length;i++){const q=P[i];if(q.dead)continue;q.fl.forEach(f=>f.t-=dt);q.fl=q.fl.filter(f=>f.t>0);
if(i&&S.cpu){if(!q.ap){q.ap=plan(q)||{rot:0,x:q.p.x};if(Math.random()<LV([.35,.2,.08]))q.ap={rot:Math.random()*4|0,x:q.p.x+(Math.random()*9|0)-4};q.ar=0}q.at-=dt;if(q.at<=0){q.at=LV([.4,.26,.16]);if(q.ar<q.ap.rot){rt(q);q.ar++}else if(q.p.x!=q.ap.x&&!q.nf){const d=q.p.x<q.ap.x?1:-1;if(Math.random()<LV([.15,.08,.03]))mv(q,-d,0);else if(!mv(q,d,0))q.nf=1}else if(!q.al){q.al=1;q.at=LV([.7,.45,.28])}else{while(mv(q,0,1));lock(i)}}continue}
const hh=held(i),d=hh[0],sd=hh[1];if(d!=q.hd){q.hd=d;q.ht=0;if(d)mv(q,d,0)}else if(d){q.ht+=dt;if(q.ht>.16){q.ht-=.05;mv(q,d,0)}}
q.tm+=dt;const iv=sd?.045:Math.max(.07,.8-(lvl()-1)*.07);if(q.tm>=iv){q.tm=0;mv(q,0,1)}
if(col(q,q.p.m,q.p.x,q.p.y+1)){q.lt+=dt;if(q.lt>(sd?.05:.35))lock(i)}else q.lt=0}
if(solo&&P[0].dead){finSolo(P[0].sc,'Linien: '+P[0].ln);return}if(P[0].dead||P[1]?.dead){const a=P[0].dead,b=P[1].dead;fin(a&&b?(P[0].sc>=P[1].sc?1:2):a?2:1)}},
draw(){bg('#0a0e1f','#141a38');c.textAlign='center';
for(let i=0;i<P.length;i++){const q=P[i],bx=BXs[i],cc=i?R:B;gl(cc,18);c.strokeStyle=cc;c.lineWidth=3;c.strokeRect(bx-3,BY-3,10*CZ+6,20*CZ+6);ng();c.fillStyle='#05070f';c.fillRect(bx,BY,10*CZ,20*CZ);
c.strokeStyle='#ffffff0d';c.lineWidth=1;c.beginPath();for(let k=1;k<10;k++){c.moveTo(bx+k*CZ,BY);c.lineTo(bx+k*CZ,BY+20*CZ)}for(let k=1;k<20;k++){c.moveTo(bx,BY+k*CZ);c.lineTo(bx+10*CZ,BY+k*CZ)}c.stroke();
const cell=(x,y,v,a)=>{c.globalAlpha=a;rr(x+1,y+1,CZ-2,CZ-2,4,v==8?'#64748b':CO[v-1]);c.fillStyle='#ffffff40';c.fillRect(x+3,y+3,CZ-8,3);c.globalAlpha=1};
for(let k=0;k<200;k++)if(q.g[k])cell(bx+(k%10)*CZ,BY+(k/10|0)*CZ,q.g[k],1);
if(q.p&&!q.dead){let gy=q.p.y;while(!col(q,q.p.m,q.p.x,gy+1))gy++;q.p.m.forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#'){const gx=q.p.x+c0;if(gy+r>=0)cell(bx+gx*CZ,BY+(gy+r)*CZ,q.p.t+1,.22);if(q.p.y+r>=0)cell(bx+gx*CZ,BY+(q.p.y+r)*CZ,q.p.t+1,1)}}))}
q.fl.forEach(f=>{c.fillStyle='rgba(255,255,255,'+Math.min(1,f.t*3)+')';c.fillRect(bx,BY+f.r*CZ,10*CZ,CZ)});
const gx2=i?bx+10*CZ+8:bx-14,gh=Math.min(20,q.inc)*CZ;rr(gx2,BY,8,20*CZ,4,'#0008');if(gh)rr(gx2,BY+20*CZ-gh,8,gh,4,'#ef4444');
const nxp=sq(q.n),nx0=solo?550:i?408:338;c.font='bold 12px system-ui';c.fillStyle='#fff9';c.fillText('NEXT',nx0+28,100);SH[nxp].forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#')rr(nx0+c0*14,110+r*14,13,13,3,CO[nxp])}));
c.font='bold 14px system-ui';c.fillStyle=cc;c.fillText('Linien '+q.ln,nx0+28,200);c.font='bold 16px system-ui';if(!solo)c.fillText(i?n2():n1,bx+100,66);
if(q.dead){c.fillStyle='#000b';c.fillRect(bx,BY,10*CZ,20*CZ);c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('Voll!',bx+100,BY+200)}}
if(solo){soloHud(P[0].sc,'Level '+lvl()+' · '+P[0].ln+' Linien');c.fillStyle='#cbd5e1';c.font='15px system-ui';c.fillText('MARATHON',160,180);c.fillText('W / ↑ drehen',160,225);c.fillText('A D / ← → bewegen',160,252);c.fillText('S / ↓ schneller',160,279);c.fillText('Leertaste: fallen',160,306)}else hud(P[0].sc,P[1].sc,'Level '+lvl()+' · 2+ Reihen schicken Müll zum Gegner')}}};
RULES.blocks='Beide Spieler bekommen dieselbe Blockfolge. Vollst\u00e4ndige Reihen verschwinden; 2, 3 oder 4 Reihen auf einmal schicken 1, 2 bzw. 4 M\u00fcllreihen zum Gegner. Wer zuerst bis nach oben gef\u00fcllt ist, verliert. Das Tempo steigt mit der Zeit.';
GAMES.push({id:'blocks',n:'Block Battle',ic:'\ud83e\uddf1',d:'Fallende Bl\u00f6cke im direkten Duell.',cat:'Arcade',mk:blocks,h:'Spieler 1: A/D bewegen, W drehen, S schneller \u00b7 Spieler 2: \u2190/\u2192, \u2191 drehen, \u2193 schneller \u00b7 Touch: linkes/rechtes Drittel der eigenen H\u00e4lfte bewegt, Mitte oben dreht, Mitte unten l\u00e4sst schneller fallen'});
/* ===== Target Rush ===== */
const target=()=>{const T=S.t==3?30:S.t==5?45:60;let sd=777+(S.pl||0)*13;const rn=()=>(sd=sd*16807%2147483647)/2147483647,ev=[];
/* Aim-Trainer: viele Ziele, Schwierigkeit erhoeht Spawnrate und Maximalzahl; Ziele verschwinden nach kurzer Zeit wieder */
const D0=LV([.65,.5,.38]),D1=LV([.32,.24,.17]),MAX=Math.round(LV([4,6,8])),act=[];
for(let t=1.2;t<T-.8;t+=Math.max(D1,D0-t/T*(D0-D1)*1.1)){for(let q=act.length-1;q>=0;q--)if(act[q].t+act[q].life<=t)act.splice(q,1);if(act.length>=MAX)continue;
const k=rn(),bo=k>=.9,r=bo?20:k<.35?34:k<.7?24:14,st=rn()<.4;let x=40+rn()*320,y=110+rn()*320;
if(st)for(let n=0;n<10&&act.some(o=>o.st&&Math.hypot(o.x-x,o.y-y)<o.r+r+14);n++){x=40+rn()*320;y=110+rn()*320}
const e={t,x,y,st,dir:rn()<.5?1:-1,sp:st?0:90+rn()*120+(bo?100:0),r,pts:bo?75:r==34?10:r==24?20:40,bo,life:(st?LV([2.2,1.8,1.4]):LV([2.8,2.2,1.7]))+rn()*LV([1,.8,.6]),fr:1+rn()*2,am:st?rn()*8:rn()*40,hit:[0,0]};ev.push(e);act.push(e)}
const sc=[0,0],kc=[[200,260],[600,260]],kb=[0,0],fx=[];let w=1.8,tm=0,ai=1.5;
const rad=(e,a)=>e.r*(.4+.6*Math.min(1,a/.15))*(.55+.45*Math.min(1,(e.life-a)/.6));
const pos=(e,i,a)=>{if(e.st)return[i*400+e.x,cl(e.y+Math.sin(a*e.fr*2)*e.am,100,440)];const x=cl(e.dir>0?30+e.sp*a:370-e.sp*a,24,376);return[i*400+x,cl(e.y+Math.sin(a*e.fr)*e.am,100,440)]};
const shoot=(i,x,y)=>{let best=null;for(const e of ev){const a=tm-e.t;if(a<0||a>e.life||e.hit[i])continue;const p=pos(e,i,a);if(Math.hypot(x-p[0],y-p[1])<=rad(e,a)+5&&(!best||e.r<best.r))best=e}
if(best){best.hit[i]=1;sc[i]+=best.pts;fx.push({x,y,txt:'+'+best.pts,t:.8,col:best.bo?'#fbbf24':i?R:B});spark(x,y,best.bo?'#fbbf24':i?R:B,14);snd(best.pts>=40?950:650,.07)}else{fx.push({x,y,txt:'',t:.3,col:'#fff',ring:1});snd(180,.04)}};
return{key(k){if(w>0)return;const j=S.cpu?0:1;if(k=='Space')shoot(0,kc[0][0],kc[0][1]);if(k=='Enter')shoot(j,kc[j][0],kc[j][1])},
click(x,y,h){if(w>0||(S.cpu&&h==1))return;shoot(S.cpu?0:h,x,y)},
update(dt){if(w>0){w-=dt;return}tm+=dt;
for(let i=0;i<2;i++){if(i&&S.cpu)continue;const a=kx(i),b=ky(i);if(a||b){kc[i][0]=cl(kc[i][0]+a*380*dt,i*400+10,i*400+390);kc[i][1]=cl(kc[i][1]+b*380*dt,100,445);kb[i]=now()}}
fx.forEach(f=>f.t-=dt);for(let i=fx.length-1;i>=0;i--)if(fx[i].t<=0)fx.splice(i,1);
if(S.cpu){ai-=dt;if(ai<=0){ai=LV([.95,.62,.4])+rnd(0,.2);const dl=LV([1.1,.75,.45]),cs=ev.filter(e=>{const a=tm-e.t;return a>dl&&a<e.life-.3&&!e.hit[1]});if(cs.length){cs.sort((a,b)=>b.pts-a.pts);const e=cs[Math.random()*Math.min(2,cs.length)|0],a=tm-e.t,p=pos(e,1,a),pr=LV([.45,.66,.82])*(e.r<20?.75:1);if(Math.random()<pr)shoot(1,p[0],p[1]);else shoot(1,p[0]+rnd(-60,60),p[1]+rnd(-60,60))}}}
if(tm>=T)fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},
draw(){bg('#070b1f','#101636');c.textAlign='center';
[0,1].forEach(i=>{const col=i?R:B,x=i*400;c.fillStyle=col+'12';c.fillRect(x+8,92,384,380);gl(col,16);c.strokeStyle=col+'aa';c.lineWidth=3;c.beginPath();c.roundRect(x+8,92,384,380,18);c.stroke();ng();c.strokeStyle='#ffffff10';c.lineWidth=1;for(let g=x+48;g<x+392;g+=40){c.beginPath();c.moveTo(g,92);c.lineTo(g,472);c.stroke()}for(let g=132;g<472;g+=40){c.beginPath();c.moveTo(x+8,g);c.lineTo(x+392,g);c.stroke()}});
ev.forEach(e=>{const a=tm-e.t;if(a<0||a>e.life)return;[0,1].forEach(i=>{if(e.hit[i])return;if(e.life-a<.5&&Math.floor(now()/80)%2)return;const p=pos(e,i,a),x=p[0],y=p[1],col=e.bo?'#fbbf24':i?R:B,r=rad(e,a);gl(col,14);circ(x,y,r,col);ng();circ(x,y,r*.72,'#fff');circ(x,y,r*.46,col);circ(x,y,r*.2,'#fff');if(e.bo){c.font='bold '+((r*.9)|0)+'px system-ui';c.fillStyle='#fff';c.fillText('\u2605',x,y+r*.3)}})});
[0,1].forEach(i=>{if(now()-kb[i]<3000&&!(i&&S.cpu)){const x=kc[i][0],y=kc[i][1];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,14,0,7);c.moveTo(x-22,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+22,y);c.moveTo(x,y-22);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+22);c.stroke()}});
fx.forEach(f=>{c.globalAlpha=Math.min(1,f.t*2);if(f.ring){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(f.x,f.y,10+(.3-f.t)*40,0,7);c.stroke()}else{c.font='bold 24px system-ui';c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-(.8-f.t)*30)}c.globalAlpha=1});
rr(250,74,300,8,4,'#0008');rr(250,74,300*Math.max(0,1-tm/T),8,4,'#22d3ee');
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#fff';gl('#22d3ee',20);c.fillText(Math.ceil(w*1.5),W/2,H/2+20);ng()}
hud(sc[0],sc[1],'Zeit '+Math.max(0,Math.ceil(T-tm))+' s \u00b7 klein = mehr Punkte, \u2605 = Bonus')}}};
RULES.target='Jeder Spieler hat seine eigene Zielzone mit exakt denselben Zielmustern. Es erscheinen viele Ziele gleichzeitig (je nach Schwierigkeit mehr), feststehende und bewegte. Jedes verschwindet nach kurzer Zeit wieder. Kleine Ziele geben mehr Punkte, goldene Sterne sind Bonusziele. Daneben schie\u00dfen kostet nichts. Ziel 3 / 5 / 7 = 30 / 45 / 60 Sekunden. Wer mehr Punkte hat, gewinnt.';
GAMES.push({id:'target',n:'Target Rush',ic:'\ud83c\udfaf',d:'Triff bewegte Ziele schneller als dein Gegner.',cat:'Reaktion',mk:target,h:'Tippen/Klicken auf die Ziele in der eigenen H\u00e4lfte \u00b7 Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
/* ===== Fehlersuche ===== */
const SDW=768,SDH=576;
const sdRnd=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const sdHash=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const sdMk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const sdBad=new Set(),sdSeen=()=>new Set(S.sdn||[]),sdMark=k=>{S.sdn=S.sdn||[];if(!S.sdn.includes(k)){S.sdn.push(k);save()}};
const sdDay=(back=0)=>new Date(Date.now()-back*864e5).toISOString().slice(0,10);
const sdTimeout=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);
const sdLoad=url=>sdTimeout(new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>ok(im);im.onerror=()=>no(new Error('img'));im.src=url}),10000);
const sdCover=im=>{const k=sdMk(SDW,SDH),g=k.getContext('2d'),iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.max(SDW/iw,SDH/ih);g.drawImage(im,(SDW-iw*s)/2,(SDH-ih*s)/2,iw*s,ih*s);return k};
const sdJson=url=>sdTimeout(fetch(url,{mode:'cors'}).then(r=>{if(!r.ok){const e=new Error('http'+r.status);e.status=r.status;throw e}return r.json()}),10000);
/* Notfall-Bilder: zufaellige gemalte Landschaften, damit das Spiel auch offline geht */
function sdScene(seed){const r=sdRnd(sdHash(seed)),k=sdMk(SDW,SDH),g=k.getContext('2d'),night=r()<.25,H0=r()*360;
  let gr=g.createLinearGradient(0,0,0,SDH*.7);gr.addColorStop(0,night?'#16204a':`hsl(${195+r()*35},70%,${52+r()*14}%)`);gr.addColorStop(1,night?'#53407d':`hsl(${25+r()*35},85%,${74+r()*10}%)`);g.fillStyle=gr;g.fillRect(0,0,SDW,SDH);
  if(night)for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;g.fillRect(r()*SDW,r()*SDH*.5,1+r()*2,1+r()*2)}
  g.fillStyle=night?'#f5f2d8':'#fff4b8';g.beginPath();g.arc(90+r()*580,70+r()*110,32+r()*24,0,7);g.fill();
  if(!night)for(let i=0;i<5;i++){const x=r()*SDW,y=40+r()*150;g.fillStyle='rgba(255,255,255,.85)';[[0,0,40],[34,6,30],[-32,8,28],[10,-12,26]].forEach(q=>{g.beginPath();g.arc(x+q[0],y+q[1],q[2]*(.7+r()*.5),0,7);g.fill()})}
  for(let L=0;L<3;L++){const base=300+L*50,a1=40+r()*40,f1=.004+r()*.006,p1=r()*9,col=`hsl(${(H0+L*18)%360},${28+L*10}%,${(night?18:40)+L*9}%)`;g.fillStyle=col;g.beginPath();g.moveTo(0,SDH);for(let x=0;x<=SDW;x+=8)g.lineTo(x,base-a1*Math.sin(x*f1+p1)-a1*.4*Math.sin(x*f1*2.3+p1*2));g.lineTo(SDW,SDH);g.fill()}
  const gy=400;g.fillStyle=`hsl(${95+r()*30},${night?22:45}%,${night?20:42}%)`;g.fillRect(0,gy,SDW,SDH-gy);
  if(r()<.6){g.fillStyle=night?'#2c4d86':'#62b6d4';g.beginPath();g.ellipse(180+r()*400,gy+90+r()*40,110+r()*60,26+r()*10,0,0,7);g.fill()}
  for(let i=0;i<4+(r()*3|0);i++){const x=40+r()*680,y=gy-8+r()*100,w=60+r()*30,h=44+r()*24;g.fillStyle=`hsl(${r()*360},45%,${night?32:70}%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${r()*30},50%,${night?22:38}%)`;g.beginPath();g.moveTo(x-6,y);g.lineTo(x+w/2,y-38);g.lineTo(x+w+6,y);g.fill();g.fillStyle=night?'#ffd36b':'#8fd0ee';g.fillRect(x+10,y+12,14,14);g.fillRect(x+w-24,y+12,14,14);g.fillStyle='#5a3b28';g.fillRect(x+w/2-7,y+h-22,14,22)}
  for(let i=0;i<14;i++){const x=20+r()*730,y=gy+10+r()*150,s=.7+r()*.8;g.fillStyle='#5b3a24';g.fillRect(x-4*s,y,8*s,26*s);g.fillStyle=`hsl(${110+r()*40},${night?28:50}%,${night?22:34}%)`;g.beginPath();g.arc(x,y-4*s,24*s,0,7);g.arc(x-14*s,y+6*s,17*s,0,7);g.arc(x+14*s,y+6*s,17*s,0,7);g.fill()}
  for(let i=0;i<40;i++){g.fillStyle=`hsl(${r()*360},85%,65%)`;g.beginPath();g.arc(r()*SDW,gy+20+r()*150,2.5+r()*2,0,7);g.fill()}
  for(let i=0;i<4;i++){const x=r()*SDW,y=60+r()*140;g.strokeStyle=night?'#ddd':'#223';g.lineWidth=2;g.beginPath();g.moveTo(x-8,y);g.quadraticCurveTo(x-4,y-6,x,y);g.quadraticCurveTo(x+4,y-6,x+8,y);g.stroke()}
  return k}
/* Bild holen: Picsum (grosser Pool, taeglich neu gemischt) oder Wikipedia-Bild des Tages (jeden Tag ein neues, rueckwaerts durch das Archiv). Jedes Bild nur einmal. */
async function sdIds(){try{const c=JSON.parse(localStorage.getItem('sd_ids')||'null');if(c&&c.ids&&c.ids.length>200&&Date.now()-c.t<6048e5)return c.ids}catch(e){}
  try{const ids=[];for(let p=1;p<=12;p++){const l=await sdJson(`https://picsum.photos/v2/list?page=${p}&limit=100`);if(!l.length)break;l.forEach(x=>ids.push(String(x.id)))}if(ids.length>200){try{localStorage.setItem('sd_ids',JSON.stringify({t:Date.now(),ids}))}catch(e){}return ids}}catch(e){}
  return Array.from({length:1085},(_,i)=>String(i))}
async function sdPicsum(){const ids=await sdIds(),seen=sdSeen(),rn=sdRnd(sdHash(sdDay())),a=ids.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rn()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  let tries=0;for(const id of a){const key='p'+id;if(seen.has(key)||sdBad.has(key))continue;if(++tries>3)break;try{const im=await sdLoad(`https://picsum.photos/id/${id}/${SDW}/${SDH}`);sdMark(key);return{canvas:sdCover(im),key,src:'Picsum Photos'}}catch(e){sdBad.add(key)}}return null}
async function sdWiki(){const seen=sdSeen();for(let back=0;back<500;back++){const day=sdDay(back),key='w'+day;if(seen.has(key))continue;const[y,m,d]=day.split('-');
    let j;try{j=await sdJson(`https://en.wikipedia.org/api/rest_v1/feed/featured/${y}/${m}/${d}`)}catch(e){if(e.status==404){sdMark(key);continue}return null}
    const t=j&&j.image&&j.image.thumbnail&&j.image.thumbnail.source;sdMark(key);if(!t)continue;
    for(const u of[t.replace(/\/\d+px-/,'/960px-'),t]){try{const im=await sdLoad(u);if((im.naturalWidth||0)<400)continue;return{canvas:sdCover(im),key,src:'Wikipedia / Wikimedia Commons · Bild des Tages '+day}}catch(e){}}}return null}
const sdGen=(()=>{
/* ===== Engine: Licht, Schatten, Tiefe, Textur ===== */
let FL=1,FOG=0,MOOD=0,SHL=.25,SNOW=0;
const cl_=(v,a,b)=>v<a?a:v>b?b:v;
const K=(h,s,l,a=1)=>{if(FOG>0){s*=1-.5*FOG;l+=([82,74,26][MOOD]-l)*.45*FOG}return`hsla(${(((h%360)+360)%360).toFixed(0)},${cl_(s,0,100).toFixed(0)}%,${cl_(l,0,99).toFixed(0)}%,${a})`};
const KC=(c,dl=0,ds=0,a=1)=>K(c[0],c[1]+ds,c[2]+dl,a);
const pick=(rn,a)=>a[Math.floor(rn()*a.length)];
const sph=(g,x,y,r,c,hl=16)=>{const q=g.createRadialGradient(x-.34*r*FL,y-.38*r,r*.06,x,y,r*1.12);q.addColorStop(0,KC(c,hl,-4));q.addColorStop(.55,KC(c));q.addColorStop(1,KC(c,-17,4));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const ell=(g,x,y,a,b,c,rot=0,hl=14)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(1,b/a);sph(g,0,0,a,c,hl);g.restore()};
const box=(g,x,y,w,h,r,c,dl=12,vert=0)=>{const q=vert?g.createLinearGradient(0,y,0,y+h):g.createLinearGradient(FL>0?x:x+w,0,FL>0?x+w:x,0);q.addColorStop(0,KC(c,dl));q.addColorStop(1,KC(c,-dl*1.1));g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const cyl=(g,x,y,w,h,c,r=2)=>{const q=g.createLinearGradient(x,0,x+w,0),a=FL>0?0:1;q.addColorStop(0,KC(c,a?-14:10));q.addColorStop(.45,KC(c,a?-3:4));q.addColorStop(1,KC(c,a?10:-16));g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,p,c,dl=12)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;p.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const q=g.createLinearGradient(FL>0?x0:x1,y0,FL>0?x1:x0,y1);q.addColorStop(0,KC(c,dl));q.addColorStop(1,KC(c,-dl*1.1));g.fillStyle=q;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()};
const flat=(g,p,col)=>{g.fillStyle=col;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()};
const fr=(g,x,y,w,h,col,r=0)=>{g.fillStyle=col;g.beginPath();r?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const fc=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const fe=(g,x,y,a,b,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill()};
const ln=(g,x1,y1,x2,y2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const shad=(g,w,a=.3)=>{const q=g.createRadialGradient(0,0,0,0,0,w);const A=a*[1,.8,.45][MOOD];q.addColorStop(0,`rgba(10,12,30,${A})`);q.addColorStop(.55,`rgba(10,12,30,${A*.55})`);q.addColorStop(1,'rgba(10,12,30,0)');g.save();g.translate(w*SHL*.8*FL,0);g.scale(1+SHL*.5,.24);g.fillStyle=q;g.beginPath();g.arc(0,0,w,0,7);g.fill();g.restore()};
const glow=(g,x,y,r,h,s,l,a=.6)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`hsla(${h},${s}%,${l}%,${a})`);q.addColorStop(1,`hsla(${h},${s}%,${l}%,0)`);g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()};
const blob=(g,P,c,rn,ds=0)=>{let y0=1e9,y1=-1e9;P.forEach(p=>{y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});P.slice().sort((a,b)=>b[1]-a[1]).forEach(p=>{const t=y1>y0?(p[1]-y0)/(y1-y0):.5;sph(g,p[0],p[1],p[2],[c[0]+(rn()-.5)*8,c[1]+ds,c[2]+7-t*12],11)});
  for(let i=0;i<P.length*2;i++){const p=P[i%P.length],a=rn()*6.28,d=rn()*p[2]*.7;fe(g,p[0]+Math.cos(a)*d-3*FL,p[1]+Math.sin(a)*d-p[2]*.25,2.5+rn()*2,1.6+rn()*1.2,KC(c,18,-4,.5),rn()*3)}};
let GRAIN=null;const grain=()=>{if(GRAIN)return GRAIN;const k=document.createElement('canvas');k.width=k.height=192;const x=k.getContext('2d'),d=x.createImageData(192,192);let a=12345;for(let i=0;i<d.data.length;i+=4){a=(Math.imul(a,1664525)+1013904223)>>>0;const v=(a>>>24);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return GRAIN=k};
const post=(g,mood,tn)=>{const W=SDW,H=SDH;
  if(tn){g.save();g.globalCompositeOperation=tn[0];g.fillStyle=tn[1];g.fillRect(0,0,W,H);g.restore()}
  const v=g.createRadialGradient(W/2,H*.5,H*.38,W/2,H*.5,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(8,6,20,.34)');g.fillStyle=v;g.fillRect(0,0,W,H);
  g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.05;g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,W,H);g.restore()};
const Star=(g,x,y,R,r,n,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r:R;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()};

/* ===== Objekte 1: Natur & Gebäude ===== */
const T_={};
const GR=[88,98,108,118,128,138,148];
const WOOD=[28,38,30];
Object.assign(T_,{
tree:{n:'Baum',mods:'remove recolor scale move variant detail',pal:[98,108,116,124,132,142,100,26,44],vn:3,det:'Äpfel',r:46,cy:66,
 d(g,o,rn){const au=o.h<60,c=[o.h,au?72:44,au?50:34];shad(g,32);
  cyl(g,-5,-46,10,46,WOOD,2);ln(g,0,-34,-11,-52,3.5,KC(WOOD));ln(g,0,-30,10,-50,3.5,KC(WOOD));
  fe(g,0,-1,10,3,KC(WOOD,-6));const P=[];
  if(o.v==0)for(let i=0;i<10;i++){const a=rn()*6.28,d=Math.sqrt(rn());P.push([Math.cos(a)*d*28,-74+Math.sin(a)*d*22,15+rn()*8])}
  else if(o.v==1)for(let i=0;i<10;i++)P.push([(rn()-.5)*22,-48-i*8.4+rn()*4,11+rn()*5]);
  else for(let i=0;i<12;i++){const a=rn()*6.28,d=Math.sqrt(rn());P.push([Math.cos(a)*d*40,-64+Math.sin(a)*d*15,14+rn()*7])}
  blob(g,P,c,rn);
  if(o.dt)for(let i=0;i<6;i++){const p=P[(i*2+1)%P.length],a=rn()*6.28,d=rn()*p[2]*.6;sph(g,p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d+3,3.2,[o.h<60?20:2,78,50],14)}}},
pine:{n:'Tanne',mods:'remove recolor scale move flip count',pal:[96,126,150,168,186],cn:'Etagen',nr:[3,5],r:36,cy:52,
 d(g,o,rn){const c=[o.h,SNOW?42:46,SNOW?30:26];shad(g,26);cyl(g,-4,-16,8,16,WOOD);
  for(let i=0;i<o.n;i++){const y=-10-i*24,w=36-i*(17/o.n),h=40,J=[];for(let j=0;j<=8;j++)J.push([w*(j/4-1),y+(j%2?-5:3)]);
   const apex=[0,y-h];flat(g,[apex,...J.slice(0,5)],KC(c,8-i*2));flat(g,[apex,...J.slice(4)],KC(c,-9-i*2));
   if(SNOW){g.fillStyle=`hsla(210,35%,${FOG?90:96}%,1)`;g.beginPath();g.moveTo(0,y-h);g.lineTo(w*.62,y-h*.38);for(let j=5;j>=-5;j--)g.lineTo(j/5*w*.6,y-h*.38+(Math.abs(j)%2?5:1));g.lineTo(-w*.62,y-h*.38);g.closePath();g.fill();fe(g,-w*.2,y-h*.5,w*.2,3,'rgba(255,255,255,.7)')}
   ln(g,-w*.55,y-6,-w*.25,y-h*.42,1.4,KC(c,-10,0,.5))}}},
bush:{n:'Busch',mods:'remove recolor scale move flip detail',pal:[100,112,124,136,148],det:'Beeren',r:26,cy:14,ok:(o,m)=>(m!='detail'&&m!='recolor')||!SNOW,
 d(g,o,rn){shad(g,26);const c=[o.h,SNOW?10:46,SNOW?78:32];const P=[[-14,-12,12],[14,-11,12],[0,-18,15],[-5,-8,12],[8,-7,11]];blob(g,P,c,rn);
  if(o.dt&&!SNOW)for(let i=0;i<7;i++){const p=P[i%5],a=rn()*6.28,d=rn()*p[2]*.7;sph(g,p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d,2.6,[350,70,48],14)}}},
flower:{n:'Blume',mods:'remove recolor accent scale move variant count',pal:[0,330,48,280,20,350,195],pal2:[48,52,320],acc:'Blütenmitte',vn:2,cn:'Blütenblätter',nr:[5,8],r:17,cy:22,ok:(o,m)=>(m!='count'&&m!='accent')||o.v==0,
 d(g,o,rn){const sw=(rn()-.5)*5;ln(g,0,0,sw,-26,2.6,KC([118,45,34]));fe(g,sw*.5+6,-11,7,2.8,KC([118,45,38]),-.6);
  if(o.v==0){for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.3;g.save();g.translate(sw,-30);g.rotate(a);fe(g,0,-7,3.6,7,KC([o.h,70,68]));fe(g,-.8,-8,1.5,4,KC([o.h,60,82],0,0,.6));g.restore()}sph(g,sw,-30,4.6,[o.h2,90,56],10)}
  else{g.save();g.translate(sw,-30);poly(g,[[-7,-6],[7,-6],[5,6],[0,9],[-5,6]],[o.h,70,56],14);flat(g,[[-7,-6],[-3,-13],[0,-6],[3,-13],[7,-6]],KC([o.h,66,62]));g.restore()}}},
mush:{n:'Pilz',mods:'remove recolor scale move variant count',pal:[4,14,24],vn:2,cn:'Punkte',nr:[2,5],r:16,cy:14,ok:(o,m)=>m!='count'||o.v==0,
 d(g,o,rn){shad(g,14);cyl(g,-4,-15,8,15,[40,28,88],3);const c=o.v==0?[o.h,72,46]:[28,42,42];g.save();g.beginPath();g.ellipse(0,-15,16,11,0,Math.PI,0);g.clip();ell(g,0,-15,16,11,c);g.restore();
  fr(g,-16,-16,32,3,KC([40,28,84]),1.5);if(o.v==0)for(let i=0;i<o.n;i++)fe(g,-9+i*(18/Math.max(1,o.n-1)),-19-(i%2)*3,2.6,2,'rgba(255,255,255,.92)')}},
rock:{n:'Stein',mods:'remove scale move detail',det:'Moos',vn:0,r:24,cy:12,ok:(o,m)=>m!='detail'||!SNOW,
 d(g,o,rn){shad(g,24);const c=SNOW?[210,14,82]:[215,8,60];poly(g,[[-22,0],[-18,-13],[-8,-22],[6,-23],[18,-15],[23,-3],[18,0]],c,16);flat(g,[[6,-23],[18,-15],[23,-3],[18,0],[8,-2],[10,-12]],KC(c,-14,0,.55));ln(g,-8,-14,-2,-7,1.2,KC(c,-18,0,.5));
  if(SNOW){fe(g,-4,-21,13,4,'rgba(255,255,255,.95)',-.1)}if(o.dt&&!SNOW){fe(g,-8,-18,9,3.2,KC([100,46,40],0,0,.95),-.3);fe(g,-12,-12,4,2,KC([100,46,46]))}}},
cloud:{n:'Wolke',sky:1,z:1,mods:'remove scale move flip variant count',vn:3,cn:'Wolkenberge',nr:[3,5],r:54,cy:0,
 d(g,o,rn){const c=MOOD==0?[212,22,98]:MOOD==1?[14,62,88]:[230,26,48],n=o.n;
  fe(g,0,8,50,8,KC(c,-10,3,.4));const P=[];for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5,rad=[15,21,25,19,14][(i+o.v)%5]+(o.v==2?5:0);P.push([-40+t*80,-Math.sin(t*3.14)*(o.v==2?19:10)+(o.v==1?(i%2)*7:0)+4,rad]);if(i%2==0)P.push([-40+t*80+(i-1)*3,8,rad*.62])}
  P.sort((a,b)=>b[1]-a[1]).forEach(p=>{const q=g.createRadialGradient(p[0]-p[2]*.25,p[1]-p[2]*.5,p[2]*.05,p[0],p[1],p[2]*1.1);q.addColorStop(0,KC(c,2));q.addColorStop(.7,KC(c,-2,1));q.addColorStop(1,KC(c,-9,4));g.fillStyle=q;g.beginPath();g.arc(p[0],p[1],p[2],0,7);g.fill()})}},
bird:{n:'Vogel',sky:1,z:3,mods:'remove scale move variant tilt',vn:3,r:18,cy:0,
 d(g,o,rn){g.strokeStyle=MOOD==2?'#0a0f26':'#2a3350';g.lineWidth=2.6;g.lineCap='round';g.lineJoin='round';const u=[[-4,-10],[-9,-2],[-8,5]][o.v];g.beginPath();g.moveTo(-17,u[1]+3);g.quadraticCurveTo(-9,u[0],0,0);g.quadraticCurveTo(9,u[0],17,u[1]+3);g.stroke();fe(g,0,1,3.4,2.4,g.strokeStyle)}},
balloon:{n:'Heißluftballon',sky:1,mods:'remove recolor accent scale move variant count',pal:[0,200,28,330,270],pal2:[48,200,120,0],acc:'Streifen',vn:2,cn:'Streifen',nr:[4,7],r:36,cy:50,
 d(g,o,rn){ln(g,-13,-9,-8,3,1.4,'#4a3a2c');ln(g,13,-9,8,3,1.4,'#4a3a2c');box(g,-9,2,18,12,2,[28,48,36],8,1);
  g.save();g.beginPath();const R=o.v==0?[28,34]:[24,40];g.ellipse(0,-46,R[0],R[1],0,0,7);g.clip();const n=o.n,w=R[0]*2/n;for(let i=0;i<n;i++)fr(g,-R[0]+i*w,-90,w+.6,100,i%2?KC([o.h2,72,60]):KC([o.h,72,52]));
  const q=g.createRadialGradient(-R[0]*.4*FL,-60,4,0,-46,R[1]*1.1);q.addColorStop(0,'rgba(255,255,255,.4)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(10,10,40,.34)');g.fillStyle=q;g.fillRect(-40,-96,80,100);g.restore();
  flat(g,[[-9,-12],[9,-12],[7,-8],[-7,-8]],KC([28,40,30]))}},
sun:{n:'Sonne',sky:1,z:0,mods:'remove scale move count',cn:'Strahlen',nr:[10,14],r:46,cy:0,
 d(g,o,rn){const h=[48,22,48][MOOD];glow(g,0,0,120,h,100,60,.34);glow(g,0,0,64,h,100,70,.5);for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.2;g.save();g.rotate(a);flat(g,[[0,-30],[-4,-47],[4,-47]],`hsla(${h},100%,64%,.95)`);g.restore()}
  const q=g.createRadialGradient(-6,-7,2,0,0,30);q.addColorStop(0,`hsl(${h+6},100%,88%)`);q.addColorStop(.6,`hsl(${h},100%,64%)`);q.addColorStop(1,`hsl(${h-6},96%,54%)`);g.fillStyle=q;g.beginPath();g.arc(0,0,29,0,7);g.fill()}},
moon:{n:'Mond',sky:1,z:0,mods:'remove scale move variant',vn:3,r:38,cy:0,
 d(g,o,rn){glow(g,0,0,100,50,40,80,.3);g.save();g.beginPath();g.arc(0,0,30,0,7);g.clip();if(o.v<2){g.beginPath();g.rect(-60,-60,120,120);const ic=o.v==0?[15,-4,27]:[34,0,34];g.arc(ic[0],ic[1],ic[2],0,7);g.clip('evenodd')}
  sph(g,0,0,30,[50,30,90],10);for(const q of[[-9,-6,5],[6,8,4],[-4,12,3],[12,-10,3.4]])fc(g,q[0],q[1],q[2],'rgba(120,110,80,.22)');g.restore()}},
house:{n:'Haus',mods:'remove recolor accent scale move flip variant detail count lit',pal:[18,30,42,50,196,340,100,158],pal2:[8,12,350,210,24,200],acc:'Dach',vn:3,det:'Schornstein',cn:'Fenster',nr:[1,3],r:54,cy:46,
 d(g,o,rn){shad(g,56);const wc=[o.h,o.h==196?30:38,SNOW?84:80],rc=[o.h2,48,SNOW?44:40];box(g,-34,-46,68,46,2,wc,8);
  fr(g,-34,-3,68,3,KC(wc,-20,0,.55));
  const win=(x,y,w,h)=>{box(g,x-1.6,y-1.6,w+3.2,h+3.2,2,[40,20,94],4);const q=g.createLinearGradient(0,y,0,y+h);if(o.lit){q.addColorStop(0,'hsl(46,100%,78%)');q.addColorStop(1,'hsl(36,96%,62%)')}else{q.addColorStop(0,KC([208,60,76]));q.addColorStop(1,KC([212,50,52]))}g.fillStyle=q;g.fillRect(x,y,w,h);
    if(!o.lit)flat(g,[[x,y+h*.62],[x+w*.55,y],[x+w,y],[x,y+h]],'rgba(255,255,255,.24)');fr(g,x+w/2-.8,y,1.6,h,KC([40,20,94]));fr(g,x,y+h/2-.8,w,1.6,KC([40,20,94]));fr(g,x-3,y+h+1.4,w+6,2.6,KC([40,16,86]),1);if(o.lit)glow(g,x+w/2,y+h/2,26,44,100,60,.3)};
  const rf=o.v==0?[[-46,-46],[0,-90],[46,-46]]:o.v==1?[[-46,-46],[-26,-82],[26,-82],[46,-46]]:[[-40,-46],[0,-88],[40,-46]];
  if(o.v==2){flat(g,[[-34,-46],[0,-84],[34,-46]],KC(wc,2))}
  poly(g,rf,rc,10);
  g.save();g.beginPath();rf.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.clip();for(let y=-84;y<-46;y+=5)fr(g,-50,y,100,1,'rgba(0,0,0,.13)');
  if(SNOW){g.fillStyle='hsl(208,40%,95%)';g.beginPath();const t=o.v==1?-82:o.v==0?-90:-88;g.moveTo(rf[0][0]+3,-47);g.lineTo(rf[1][0],t+2);if(o.v==1)g.lineTo(rf[2][0],t+2);g.lineTo(rf[rf.length-1][0]-3,-47);for(let x=40;x>=-40;x-=8)g.lineTo(x,-52+((x/8)&1?4:0));g.fill()}g.restore();
  if(o.v==2)fc(g,0,-62,6.5,KC([40,20,94])),fc(g,0,-62,4.6,o.lit?'hsl(44,100%,70%)':KC([208,56,66]));
  if(o.dt){const x=16,yr=o.v==0?-70:o.v==1?-82:-64;box(g,x,yr-14,9,22,1,[10,40,44],10);fr(g,x-2,yr-17,13,4,KC([10,10,60]),1);if(!SNOW)for(let i=0;i<3;i++)fc(g,x+6+i*6,yr-26-i*11,5+i*2.2,`rgba(235,235,240,${.5-i*.14})`)}
  const n=o.n;box(g,-8,-27,16,27,2,[o.h2+20,42,38],10);fc(g,4,-14,1.3,'#e8d9a0');fr(g,-11,-1,22,3,KC([30,10,62]),1);
  if(n==1)win(14,-36,14,16);else{win(-28,-36,14,16);win(14,-36,14,16)}if(n==3&&o.v!=2)win(-6.5,-66,13,14)}},
barn:{n:'Scheune',mods:'remove recolor accent scale move detail',pal:[2,8,354,20,30],pal2:[215,28,100],acc:'Dach',det:'Wetterfahne',r:58,cy:42,
 d(g,o,rn){shad(g,58);const wc=[o.h,58,SNOW?40:40],tr=[40,20,92];const body=[[-42,0],[-42,-52],[-32,-78],[0,-92],[32,-78],[42,-52],[42,0]];poly(g,body,wc,10);
  g.save();g.beginPath();body.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.clip();for(let x=-42;x<42;x+=6)fr(g,x,-96,.9,100,'rgba(0,0,0,.14)');g.restore();
  g.strokeStyle=KC([o.h2,34,SNOW?70:40]);g.lineWidth=5.5;g.lineJoin='round';g.beginPath();body.slice(1,6).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  if(SNOW){g.strokeStyle='hsl(208,40%,95%)';g.lineWidth=5;g.beginPath();body.slice(1,6).forEach((p,i)=>i?g.lineTo(p[0],p[1]-3):g.moveTo(p[0],p[1]-3));g.stroke()}
  g.strokeStyle=KC(tr);g.lineWidth=2.6;g.strokeRect(-17,-38,34,38);ln(g,-17,-38,0,0,2.2,KC(tr));ln(g,0,-38,17,0,2.2,KC(tr));ln(g,17,-38,0,0,2.2,KC(tr));ln(g,0,-38,-17,0,2.2,KC(tr));fr(g,-1,-38,2,38,KC(tr));
  box(g,-9,-70,18,16,1,[0,0,16],4);g.strokeStyle=KC(tr);g.lineWidth=2.2;g.strokeRect(-9,-70,18,16);ln(g,-9,-70,9,-54,1.6,KC(tr));
  if(o.dt){ln(g,0,-93,0,-112,2,'#3a3a40');flat(g,[[-8,-106],[8,-106],[11,-109],[8,-112],[-8,-112]],'#2f3238');fc(g,0,-100,3.5,'#2f3238')}}},
silo:{n:'Silo',mods:'remove recolor accent scale move count detail',pal:[210,200,35,100],pal2:[0,215,40],acc:'Kuppel',cn:'Ringe',nr:[3,5],det:'Leiter',r:34,cy:54,
 d(g,o,rn){shad(g,26);const c=[o.h,o.h<100?30:10,70];cyl(g,-20,-92,40,92,c,3);
  for(let i=1;i<=o.n;i++)fr(g,-20,-i*(88/(o.n+1))-4,40,2.2,'rgba(0,0,0,.16)');
  g.save();g.beginPath();g.ellipse(0,-92,20,15,0,Math.PI,0);g.clip();ell(g,0,-92,20,15,[o.h2,50,46]);g.restore();fr(g,-21,-94,42,4,KC([o.h2,30,38]),2);
  if(o.dt){const x=-FL*0+13;fr(g,x,-86,3.6,86,'rgba(60,60,70,.8)');for(let y=-82;y<0;y+=9)fr(g,x-1.5,y,7,1.4,'rgba(60,60,70,.8)')}}},
windmill:{n:'Windmühle',mods:'remove recolor accent scale move variant count',pal:[38,48,208,18],pal2:[4,200,28],acc:'Dach',vn:4,cn:'Flügel',nr:[3,5],r:56,cy:66,
 d(g,o,rn){shad(g,26);const wc=[o.h,24,84];poly(g,[[-20,0],[20,0],[11,-74],[-11,-74]],wc,10);for(let y=-12;y>-74;y-=11)ln(g,-17+(74+y)*.1,y,17-(74+y)*.1,y,.9,'rgba(0,0,0,.1)');
  box(g,-6,-24,12,24,5,[28,40,34],8);box(g,-3,-54,6,10,3,[208,60,70],6);
  g.save();g.beginPath();g.ellipse(0,-74,14,8,0,Math.PI,0);g.lineTo(14,-74);g.closePath();g.restore();poly(g,[[-15,-74],[15,-74],[0,-92]],[o.h2,50,40],10);
  g.save();g.translate(0,-80);g.rotate(.25+o.v*.45);const w=42;for(let i=0;i<o.n;i++){g.save();g.rotate(i/o.n*6.283);ln(g,0,0,0,-w-4,2.4,KC(WOOD,-8));box(g,3,-w-2,12,w-6,1,[40,30,92],6);g.strokeStyle=KC(WOOD,-8);g.lineWidth=1;for(let y=-w;y<-8;y+=7)ln(g,3,y,15,y,.9,KC(WOOD,-8));ln(g,9,-w-2,9,-10,.9,KC(WOOD,-8));g.restore()}sph(g,0,0,5,[28,40,30]);g.restore()}},
fence:{n:'Zaun',mods:'remove recolor scale move variant count',pal:[32,36,208,96,10],vn:2,cn:'Pfosten',nr:[4,7],r:60,cy:12,re:o=>({rr:(o.n-1)*6+16}),
 d(g,o,rn){const n=o.n,sp=12,w=(n-1)*sp,c=[o.h,o.h==32||o.h==36?38:30,o.h==32||o.h==36?52:64];shad(g,w/2+10,.2);
  for(let i=0;i<n;i++){const x=-w/2+i*sp,top=o.v==0?[[x-3.5,-22],[x,-27],[x+3.5,-22]]:[[x-3.5,-24],[x+3.5,-24]];poly(g,[[x-3.5,0],...top,[x+3.5,0]],c,10)}
  fr(g,-w/2-4,-16,w+8,3.2,KC(c,4));fr(g,-w/2-4,-7,w+8,3.2,KC(c,4));fr(g,-w/2-4,-13,w+8,1,'rgba(0,0,0,.18)')}}
});

/* ===== Objekte 2: Tiere, Fahrzeuge, Stadt, Strand ===== */
const SK_=[[28,48,76],[24,44,66],[22,38,52],[30,54,86]];
const spotC=h=>h==0?[0,0,14]:[h,48,32];
Object.assign(T_,{
cow:{n:'Kuh',mods:'remove accent scale move flip variant detail count',pal:[40],pal2:[0,28,38],acc:'Flecken',vn:2,det:'Glocke',cn:'Flecken',nr:[2,5],r:40,cy:26,
 d(g,o,rn){shad(g,38);const w=[40,10,96],sp=spotC(o.h2),gz=o.v==1;
  for(const x of[-22,-12,10,20])cyl(g,x-3,-16,6,16,[40,8,86],2);for(const x of[-22,-12,10,20])fr(g,x-3.2,-3,6.4,3,'#2a2a30',1);
  g.save();g.beginPath();g.roundRect(-30,-52,58,32,12);g.clip();box(g,-30,-52,58,32,12,w,7,1);for(let i=0;i<o.n;i++){const px=-22+i*(40/Math.max(1,o.n-1))+(rn()-.5)*5,py=-42+(rn()-.5)*14;fe(g,px,py,7+rn()*3,5.5+rn()*2,KC(sp),rn()*3)}
  const q=g.createLinearGradient(0,-52,0,-20);q.addColorStop(.5,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(30,20,40,.22)');g.fillStyle=q;g.fillRect(-32,-54,62,36);g.restore();
  fe(g,-4,-21,6,5,KC([350,50,80]));ln(g,-30,-46,-36,-30,2.8,KC([40,10,80]));fe(g,-37,-28,3,5,KC(sp));
  const hx=gz?32:34,hy=gz?-32:-52;g.save();g.translate(hx,hy);g.rotate(gz?.7:-.15);box(g,-2,-9,20,18,7,w,8,1);fe(g,17,3,5.5,6,KC([350,48,80]));fc(g,17,1,1,'#7a4a52');fc(g,12,-4,1.7,'#1a1a1a');fe(g,3,-6,3,6,KC(sp),.8);fe(g,-1,-10,5,2.4,KC([40,10,92]),.6);ln(g,2,-10,0,-16,1.8,'#e8dcc0');g.restore();
  if(o.dt){const bx=gz?26:28,by=gz?-26:-40;ln(g,bx-4,by-1,bx+3,by+3,2.4,'#5a3a28');sph(g,bx+1,by+6,3.6,[46,80,52],14)}}},
sheep:{n:'Schaf',mods:'remove accent scale move flip variant',pal:[40],pal2:[28,0,350],acc:'Gesicht',vn:2,r:28,cy:20,
 d(g,o,rn){shad(g,26);const dk=[o.h2,o.h2?38:0,o.h2?22:16];for(const x of[-10,-3,8,14])ln(g,x,-9,x,0,2.8,KC(dk));
  const P=[[-16,-24,10],[-6,-28,11],[6,-28,11],[16,-24,10],[-12,-17,9],[0,-17,10],[12,-17,9],[-6,-22,10],[6,-22,10]];blob(g,P,[40,12,92],rn,-4);
  const gz=o.v==1,hx=gz?26:24,hy=gz?-12:-26;g.save();g.translate(hx,hy);g.rotate(gz?.9:0);ell(g,0,0,7,8.5,dk,0,10);fe(g,-2,-6,4,2.4,KC([40,12,90]));fe(g,-6,-3,6,2.4,KC(dk,-4),-.5);fc(g,3,-2,1.2,'#e8e8e8');g.restore()}},
tractor:{n:'Traktor',mods:'remove recolor accent scale move flip detail',pal:[118,2,206,48],pal2:[48,208,0],acc:'Felgen',det:'Auspuff',r:46,cy:30,
 d(g,o,rn){shad(g,44);const c=[o.h,70,46],rim=[o.h2,o.h2==0?0:80,o.h2==0?85:52];
  box(g,-18,-32,40,15,3,c,10,1);box(g,-8,-58,26,30,4,c,10);g.fillStyle='rgba(180,220,245,.9)';g.beginPath();g.roundRect(-5,-54,20,20,2);g.fill();flat(g,[[-5,-34],[1,-54],[7,-54],[-1,-34]],'rgba(255,255,255,.4)');fr(g,-10,-61,30,4,KC(c,-14),2);
  fr(g,20,-28,8,6,KC([0,0,30]),1);fr(g,26,-30,4,10,'#e8e8e8',1);
  if(o.dt){fr(g,10,-46,3.4,20,'#4a4a52',1);if(!SNOW)for(let i=0;i<3;i++)fc(g,12+i*3,-50-i*9,3+i*1.8,`rgba(90,90,100,${.45-i*.12})`)}
  const wh=(x,y,r)=>{sph(g,x,y,r,[0,0,16],6);fc(g,x,y,r*.55,KC([0,0,34]));sph(g,x,y,r*.42,rim,12);for(let i=0;i<10;i++){const a=i/10*6.283;fc(g,x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,1.2,'rgba(255,255,255,.14)')}};wh(-14,-18,18);wh(24,-12,11)}},
hay:{n:'Heuballen',mods:'remove scale move variant',vn:2,r:26,cy:15,
 d(g,o,rn){shad(g,26);const c=[44,60,62];if(o.v==0){ell(g,0,-14,16,15,c,0,14);g.save();g.beginPath();g.arc(0,-14,15,0,7);g.clip();for(let i=1;i<5;i++){g.strokeStyle='rgba(120,80,20,.28)';g.lineWidth=1.2;g.beginPath();g.arc(0,-14,i*3.3,0,7);g.stroke()}g.restore()}
  else{box(g,-22,-22,44,22,2,c,10,1);for(let x=-14;x<=14;x+=14)fr(g,x-1,-22,2.2,22,'rgba(60,40,20,.55)');for(let i=0;i<9;i++)ln(g,-20+i*5,-21,-17+i*5,-1,.8,'rgba(150,100,20,.35)')}}},
car:{n:'Auto',mods:'remove recolor accent scale move flip variant detail lit',pal:[0,24,48,100,200,214,270,330,170],pal2:[48,0,210],acc:'Streifen',vn:3,det:'Dachträger',vl:'hat eine andere Karosserie',r:46,cy:20,
 d(g,o,rn){shad(g,44);const c=[o.h,72,48],gl=q=>{const l=g.createLinearGradient(0,-48,0,-26);l.addColorStop(0,'hsl(205,50%,78%)');l.addColorStop(1,'hsl(212,46%,48%)');g.fillStyle=l;return q};
  const cab=o.v==0?[[-24,-28],[-16,-44],[14,-44],[26,-28]]:o.v==1?[[-30,-28],[-26,-45],[14,-45],[28,-28]]:[[-36,-28],[-34,-50],[22,-50],[30,-28]];
  box(g,-40,-30,80,18,7,c,12,1);poly(g,cab,c,10);
  const wi=cab.map((p,i)=>[p[0]+(i<2?(i?2:3):(i==2?-2:-3)),p[1]+(i==0||i==3?-2:3)]);gl();g.beginPath();wi.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();flat(g,[[wi[0][0]+4,wi[0][1]],[wi[1][0],wi[1][1]],[wi[1][0]+8,wi[1][1]],[wi[0][0]+12,wi[0][1]]],'rgba(255,255,255,.3)');fr(g,-3,-46,2.4,19,KC(c,-12));
  if(o.h2!=undefined)fr(g,-38,-23,76,3.2,KC([o.h2,o.h2?80:0,o.h2?56:92]),1.5);
  fr(g,-40,-14,80,3,'rgba(0,0,0,.22)');fr(g,36,-26,5,5,KC([50,100,82]),1.5);fr(g,-41,-26,4,6,KC([0,90,48]),1.5);
  if(o.lit){glow(g,40,-24,26,50,100,70,.5)}
  if(o.dt){ln(g,-14,cab[1][1]-2,12,cab[1][1]-2,1.8,'#33363c');ln(g,-10,cab[1][1]-2,-10,cab[1][1]+1,1.4,'#33363c');ln(g,8,cab[1][1]-2,8,cab[1][1]+1,1.4,'#33363c')}
  for(const x of[-24,24]){fc(g,x,-10,10,'#1a1b20');sph(g,x,-10,6,[210,8,70],10);fc(g,x,-10,2,'#444')}}},
build:{n:'Hochhaus',mods:'remove recolor accent scale move count detail variant lit',pal:[18,28,200,210,350,96,40,260],pal2:[0,210,28,96,48],acc:'Markise',cn:'Stockwerke',nr:[3,7],det:'Antenne',vn:2,vl:'hat ein anderes Dach',
 mk:(o,rn)=>({w:54+Math.floor(rn()*30)}),re:o=>({rr:Math.max(34,(o.n*24+28)/2),cyy:(o.n*24+22)/2}),r:40,cy:0,
 d(g,o,rn){const n=o.n,w=o.w,hh=n*24+22,c=[o.h,26,SNOW?78:58];box(g,-w/2,-hh,w,hh,2,c,9);const q=g.createLinearGradient(0,-hh,0,0);q.addColorStop(0,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=q;g.fillRect(-w/2,-hh,w,hh);
  fr(g,-w/2-2,-hh-5,w+4,6,KC(c,-10),1);if(o.v==1)poly(g,[[-w/2-2,-hh-5],[-w/2+8,-hh-14],[w/2-8,-hh-14],[w/2+2,-hh-5]],[c[0],18,40],8);
  if(o.dt){ln(g,w/4,-hh-(o.v?14:5),w/4,-hh-34,2,'#555a62');fc(g,w/4,-hh-35,2.4,MOOD?'#ff5050':'#a33')}
  const cols=Math.floor((w-10)/16),hs_=sdHash(o.sd);for(let r=0;r<n;r++)for(let k=0;k<cols;k++){const x=-w/2+8+k*16,y=-hh+9+r*24,on=o.lit&&((hs_>>((r*5+k*3)%20))&3)>0;fr(g,x-1.5,y-1.5,13,17,KC([40,16,92]),1.5);const l=g.createLinearGradient(0,y,0,y+14);if(on){l.addColorStop(0,'hsl(48,100%,76%)');l.addColorStop(1,'hsl(38,96%,60%)')}else{l.addColorStop(0,KC([206,56,78]));l.addColorStop(1,KC([212,48,50]))}g.fillStyle=l;g.fillRect(x,y,10,14);if(!on)flat(g,[[x,y+9],[x+6,y],[x+10,y],[x,y+14]],'rgba(255,255,255,.2)');if(on)glow(g,x+5,y+7,16,44,100,60,.25)}
  box(g,-w/2,-14,w,14,0,[o.h,18,38],6);fr(g,-6,-14,12,14,KC([210,20,28]),1);const aw=[o.h2,o.h2==0?0:70,o.h2==0?92:52];for(let i=0;i<6;i++)fr(g,-w/2+i*(w/6),-20,w/6+.3,6,i%2?KC([0,0,96]):KC(aw));fr(g,-w/2-1,-15,w+2,2,'rgba(0,0,0,.2)')}},
lamp:{n:'Laterne',mods:'remove accent scale move variant lit',pal:[210],pal2:[220,160,30],acc:'Mast',vn:2,r:32,cy:56,litl:['Licht aus','Licht an'],
 d(g,o,rn){shad(g,10,.2);const c=[o.h2,18,22];cyl(g,-2.2,-100,4.4,100,c,2);fr(g,-5,-6,10,6,KC(c),2);ln(g,0,-98,9,-104,3,KC(c));
  const on=o.lit&&MOOD>0||o.lit&&o.lit==2;const hx=9,hy=-106;if(o.v==0){sph(g,hx,hy,7.5,on?[48,100,78]:[44,40,86],on?20:8);}else{box(g,hx-6,hy-8,12,16,2,on?[48,100,76]:[44,30,82],8,1);poly(g,[[hx-8,hy-8],[hx+8,hy-8],[hx,hy-15]],c,6)}
  if(o.lit)glow(g,hx,hy,MOOD?46:20,48,100,66,MOOD?.55:.2)}},
person:{n:'Person',mods:'remove recolor accent scale move flip variant detail',pal:[0,24,48,120,200,280,330],pal2:[215,30,200,260],acc:'Hose',vn:3,det:'Mütze',vl:'hat eine andere Haltung',r:22,cy:32,
 d(g,o,rn){shad(g,14);const sk=pick(rn,SK_),hair=pick(rn,[[28,50,20],[40,60,36],[10,40,18],[48,80,60]]),pa=[o.h2,46,34],tp=[o.h,66,52];
  const w=o.v==1?5:0;cyl(g,-6+w*-.4,-22,5.4,22,pa,2);cyl(g,.8+w*.4,-22,5.4,22,pa,2);fr(g,-7-w*.4,-2,7,3,'#2a2a30',1);fr(g,.5+w*.4,-2,7,3,'#2a2a30',1);
  box(g,-9,-46,18,28,6,tp,10,1);if(o.v==2){ln(g,7,-42,14,-56,3.6,KC(sk));fc(g,14.5,-57,2.6,KC(sk))}else ln(g,8,-42,10,-26,3.6,KC(sk));ln(g,-8,-42,-10,-26,3.6,KC(sk));
  sph(g,0,-55,8,sk,12);flat(g,[[-8.5,-55],[-7,-62],[0,-65],[7,-62],[8.5,-55],[6,-58],[-6,-58]],KC(hair));fc(g,3,-55,1,'#222');
  if(o.dt){g.fillStyle=KC([o.h2+90,60,48]);g.beginPath();g.ellipse(0,-61,8.6,5.4,0,Math.PI,0);g.fill();fr(g,-9,-62,14,2.4,KC([o.h2+90,60,38]),1)}}},
traffic:{n:'Ampel',mods:'remove scale move variant',vn:3,vl:'zeigt eine andere Farbe',r:26,cy:44,
 d(g,o,rn){shad(g,8,.2);cyl(g,-2,-80,4,80,[210,10,26],1);box(g,-8,-100,16,36,3,[210,8,18],6);const C=['hsl(0,90%,52%)','hsl(48,100%,56%)','hsl(130,70%,46%)'];for(let i=0;i<3;i++){const on=i==o.v;fc(g,0,-92+i*11,4.2,on?C[i]:'rgba(40,40,46,1)');if(on)glow(g,0,-92+i*11,22,[0,48,130][i],100,60,.6)}}},
bench:{n:'Bank',mods:'remove recolor accent scale move',pal:[28,30,100,210],pal2:[210,0],acc:'Gestell',r:34,cy:14,
 d(g,o,rn){shad(g,32,.22);const c=[o.h,40,50];for(const x of[-26,24]){fr(g,x,-14,3.4,14,KC([o.h2,10,26]),1);fr(g,x-2,-22,3,10,KC([o.h2,10,26]),1)}for(let i=0;i<3;i++)box(g,-30,-18-i*0,60,4,1.5,c,8,1);g.save();for(let i=0;i<3;i++)box(g,-30,-18+i*0,60,0,0,c,0);g.restore();for(let i=0;i<3;i++)box(g,-30,-18,60,4,1.5,c,8,1);box(g,-30,-30,60,4,1.5,c,8,1);box(g,-30,-24,60,4,1.5,c,8,1)}},
bus:{n:'Bus',mods:'remove recolor accent scale move flip count lit',pal:[0,48,210,130,24],pal2:[0,210,48],acc:'Streifen',cn:'Fenster',nr:[3,5],r:66,cy:30,
 d(g,o,rn){shad(g,64);const c=[o.h,70,50];box(g,-62,-54,124,46,7,c,11,1);fr(g,-62,-26,124,5,KC([o.h2,o.h2?78:0,o.h2?58:90]),0);fr(g,-62,-18,124,2.4,'rgba(0,0,0,.2)');
  const n=o.n,ww=(100)/n;for(let i=0;i<n;i++){const x=-52+i*ww,l=g.createLinearGradient(0,-48,0,-30);if(o.lit){l.addColorStop(0,'hsl(48,100%,74%)');l.addColorStop(1,'hsl(40,96%,58%)')}else{l.addColorStop(0,'hsl(205,50%,80%)');l.addColorStop(1,'hsl(212,46%,50%)')}g.fillStyle=l;g.beginPath();g.roundRect(x,-48,ww-5,18,3);g.fill();if(!o.lit)flat(g,[[x,-32],[x+10,-48],[x+16,-48],[x+4,-32]],'rgba(255,255,255,.25)')}
  box(g,44,-48,14,32,2,[205,40,60],8);fr(g,-61,-42,9,22,'rgba(255,255,255,.1)');fr(g,-62,-10,124,3,'rgba(0,0,0,.25)');fr(g,56,-18,5,5,KC([50,100,80]),1);if(o.lit)glow(g,60,-16,30,50,100,70,.45);
  for(const x of[-38,34]){fc(g,x,-8,11,'#1a1b20');sph(g,x,-8,6.6,[210,8,72],10);fc(g,x,-8,2,'#444')}}},
palm:{n:'Palme',mods:'remove scale move flip count detail',cn:'Wedel',nr:[6,9],det:'Kokosnüsse',r:56,cy:70,
 d(g,o,rn){shad(g,24);const bend=(rn()-.5)*10+9;g.strokeStyle=KC([30,40,38]);g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(bend+6,-50,bend,-104);g.stroke();g.strokeStyle=KC([30,40,48]);g.lineWidth=4;g.beginPath();g.moveTo(-1,-2);g.quadraticCurveTo(bend+3,-50,bend-2,-104);g.stroke();
  for(let i=0;i<10;i++){const t=i/10,x=bend*t*t*1.6+1*(1-t),y=-104*t;ln(g,x-4.6,y,x+4.6,y,1.1,'rgba(0,0,0,.18)')}
  for(let i=0;i<o.n;i++){const a=-Math.PI*1.05+i/(o.n-1)*Math.PI*1.1,L=44+(i%2)*8;g.save();g.translate(bend,-104);g.strokeStyle=KC([128,52,i%2?32:38]);g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*L*.55,Math.sin(a)*L*.55-14,Math.cos(a)*L,Math.sin(a)*L*.7+16);g.stroke();g.strokeStyle=KC([128,52,48],0,0,.8);g.lineWidth=1.6;g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(Math.cos(a)*L*.55,Math.sin(a)*L*.55-15,Math.cos(a)*L,Math.sin(a)*L*.7+14);g.stroke();g.restore()}
  if(o.dt){sph(g,bend-3,-100,4,[28,50,30],10);sph(g,bend+4,-99,4,[28,50,30],10)}}},
umbrella:{n:'Sonnenschirm',mods:'remove recolor accent scale move count tilt',pal:[0,330,200,48,170],pal2:[0],acc:'Streifen',cn:'Streifen',nr:[4,8],r:40,cy:60,
 ok:(o,m)=>m!='count'||o.n%2==0||true,
 d(g,o,rn){shad(g,16,.2);ln(g,0,0,0,-74,3,'#e9e2d4');const R=42,n=o.n;for(let i=0;i<n;i++){const a0=Math.PI+i/n*Math.PI,a1=Math.PI+(i+1)/n*Math.PI,m=(a0+a1)/2;g.fillStyle=i%2?KC([40,20,97]):KC([o.h,78,54]);g.beginPath();g.moveTo(0,-74);g.arc(0,-74,R,a0,a1);g.lineTo(0,-74);g.fill()}
  const q=g.createLinearGradient(-R,0,R,0);q.addColorStop(0,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(10,10,40,.22)');g.fillStyle=q;g.beginPath();g.arc(0,-74,R,Math.PI,0);g.fill();fr(g,-R,-75,R*2,2.2,KC([o.h,70,40]),1)}},
sboat:{n:'Segelboot',mods:'remove recolor accent scale move flip count detail',pal:[28,10,350,210],pal2:[0,48,210,330],acc:'Segel',cn:'Segel',nr:[1,2],det:'Flagge',r:46,cy:40,
 d(g,o,rn){fe(g,0,3,40,5,'rgba(255,255,255,.28)');fe(g,2,5,32,2.4,'rgba(255,255,255,.35)');poly(g,[[-34,-8],[34,-8],[24,3],[-22,3]],[o.h,48,40],10);fr(g,-34,-9,68,2.4,KC([40,20,92]),1);
  ln(g,0,-8,0,-76,3,KC(WOOD));flat(g,[[3,-72],[3,-14],[34,-14]],KC([40,14,96]));flat(g,[[3,-72],[3,-14],[18,-14]],'rgba(0,0,0,.08)');
  if(o.n==2)flat(g,[[-3,-60],[-3,-14],[-26,-14]],KC([o.h2,o.h2?76:0,o.h2?58:94]));else flat(g,[[-3,-52],[-3,-14],[-20,-14]],KC([40,14,90]));
  if(o.dt){flat(g,[[0,-76],[0,-86],[12,-81]],'#d33')}}},
lighthouse:{n:'Leuchtturm',mods:'remove recolor accent scale move count lit',pal:[0,210,350],pal2:[0,215,28],acc:'Dach',cn:'Streifen',nr:[2,4],r:54,cy:72,litl:['Licht aus','Licht an'],
 d(g,o,rn){shad(g,24);g.save();g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.lineTo(11,-108);g.lineTo(-11,-108);g.closePath();g.clip();box(g,-20,-110,40,112,0,[40,12,96],10);for(let i=0;i<o.n;i++){const hh=104/(o.n*2),y=-6-i*hh*2;fr(g,-20,y-hh,40,hh,KC([o.h,72,48]))}const q=g.createLinearGradient(-18,0,18,0);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(10,10,40,.26)');g.fillStyle=q;g.fillRect(-20,-110,40,112);g.restore();
  box(g,-14,-112,28,6,1,[210,10,30],6);box(g,-10,-124,20,14,2,o.lit?[48,100,72]:[200,30,82],8);if(o.lit)glow(g,0,-117,MOOD?54:24,48,100,70,MOOD?.65:.25);poly(g,[[-14,-124],[14,-124],[0,-138]],[o.h2,50,38],8);fr(g,-3,-30,6,10,KC([210,50,70]),1);fr(g,-4,-8,8,8,KC([28,40,30]),1)}},
sandc:{n:'Sandburg',mods:'remove accent scale move count detail',pal:[40],pal2:[0,210,48,330],acc:'Flagge',cn:'Türme',nr:[2,4],det:'Muschel',r:32,cy:24,
 d(g,o,rn){shad(g,34,.24);const c=[40,52,74];box(g,-30,-18,60,18,4,c,8,1);for(let i=0;i<o.n;i++){const x=-24+i*(48/Math.max(1,o.n-1)),hh=16+(i%2)*6;cyl(g,x-6,-18-hh,12,hh,c,2);for(let k=0;k<3;k++)fr(g,x-6+k*4.4,-18-hh-4,3,4,KC(c));if(i==1||o.n==2&&i==0){ln(g,x,-18-hh-4,x,-18-hh-16,1.4,KC(WOOD));flat(g,[[x,-18-hh-16],[x+9,-18-hh-13],[x,-18-hh-10]],KC([o.h2,80,52]))}}
  fr(g,-3,-14,6,14,KC([40,40,56]),3);if(o.dt)sph(g,22,-4,4.6,[20,40,86],10)}},
crab:{n:'Krebs',mods:'remove recolor scale move variant',pal:[8,16,0],vn:2,vl:'hat die Scheren woanders',r:20,cy:11,
 d(g,o,rn){shad(g,16,.2);const c=[o.h,76,50];for(const s of[-1,1]){for(let i=0;i<3;i++)ln(g,s*(5+i*3),-4,s*(12+i*3),1,1.8,KC(c,-10));const cx=s*17,cy=o.v?-6:-18;ln(g,s*10,-8,cx,cy+3,2.2,KC(c));sph(g,cx,cy,5,c,10);flat(g,[[cx,cy],[cx+s*3,cy-6],[cx+s*6,cy-2]],KC(c,6))}ell(g,0,-9,12,8,c);for(const s of[-1,1]){ln(g,s*3,-14,s*3,-19,1.2,KC(c));fc(g,s*3,-20,2.2,'#fff');fc(g,s*3,-20,1,'#111')}}},
starf:{n:'Seestern',mods:'remove recolor scale move count',pal:[14,336,36,300],cn:'Arme',nr:[5,6],r:18,cy:7,
 d(g,o,rn){shad(g,14,.15);const c=[o.h,80,54];g.save();g.translate(0,-6);Star(g,0,0,17,6.5,o.n,KC(c,-10));g.scale(.86,.86);Star(g,-.5,-.6,17,6.5,o.n,KC(c,6));for(let i=0;i<o.n*2;i++){const a=i/(o.n*2)*6.283;fc(g,Math.cos(a)*9,Math.sin(a)*9,1,KC(c,22,-6,.8))}g.restore()}},
ball:{n:'Wasserball',mods:'remove recolor accent scale move',pal:[0,200,48,330],pal2:[210,48,120,0],acc:'Streifen',r:18,cy:15,
 d(g,o,rn){shad(g,14,.2);g.save();g.beginPath();g.arc(0,-14,14,0,7);g.clip();fr(g,-14,-28,28,28,KC([40,10,97]));for(let i=0;i<3;i++){g.fillStyle=KC(i==1?[o.h2,76,52]:[o.h,78,52]);g.beginPath();g.moveTo(0,-14);g.arc(0,-14,24,i*2.09-.3,i*2.09+.75);g.closePath();g.fill()}const q=g.createRadialGradient(-5,-20,1,0,-14,17);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.4,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(10,10,40,.3)');g.fillStyle=q;g.fillRect(-16,-30,32,32);g.restore()}},
towel:{n:'Handtuch',mods:'remove recolor accent scale move count',pal:[0,200,48,330,170],pal2:[40,200,330,120],acc:'Grundfarbe',cn:'Streifen',nr:[2,5],r:34,cy:8,
 d(g,o,rn){shad(g,32,.15);g.save();g.beginPath();g.moveTo(-32,-2);g.lineTo(-24,-18);g.lineTo(36,-18);g.lineTo(28,-2);g.closePath();g.clip();fr(g,-40,-20,80,20,KC([o.h2,o.h2==40?10:60,o.h2==40?94:84]));for(let i=0;i<o.n;i++)fr(g,-36+i*(70/o.n)+3,-20,70/o.n/2,20,KC([o.h,70,56]));const q=g.createLinearGradient(0,-18,0,-2);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=q;g.fillRect(-40,-20,80,20);g.restore();ln(g,-32,-2,28,-2,1.2,'rgba(0,0,0,.2)')}},
shell:{n:'Muschel',mods:'remove recolor scale move count',pal:[340,30,200,270],cn:'Rillen',nr:[5,8],r:14,cy:8,
 d(g,o,rn){shad(g,11,.18);const c=[o.h,70,70];g.save();g.translate(0,-2);g.beginPath();g.moveTo(0,0);g.arc(0,0,13,Math.PI*1.12,Math.PI*1.88);g.closePath();g.clip();g.translate(0,0);fr(g,-14,-14,28,14,KC(c));for(let i=0;i<=o.n;i++){const a=Math.PI*1.12+i/o.n*Math.PI*.76;ln(g,0,0,Math.cos(a)*14,Math.sin(a)*14,1.2,KC([o.h,50,58]))}g.restore();fr(g,-3,-3,6,3,KC([o.h,50,64]),1)}}
});

/* ===== Objekte 3: Unterwasser, Weltraum, Zimmer, Winter ===== */
Object.assign(T_,{
fish:{sky:1,n:'Fisch',mods:'remove recolor accent scale move flip variant count tilt',pal:[18,48,200,330,160,280,350,100],pal2:[48,200,0,330],acc:'Flossen',vn:3,cn:'Streifen',nr:[0,3],r:28,cy:0,
 d(g,o,rn){const c=[o.h,80,54],fn=[o.h2,o.h2?78:0,o.h2?56:90],sh=[[24,13],[28,9],[19,17]][o.v];flat(g,[[-sh[0]+2,0],[-sh[0]-14,-12],[-sh[0]-14,12]],KC(fn));
  if(o.v==2){flat(g,[[-6,-sh[1]+2],[2,-sh[1]-12],[10,-sh[1]+3]],KC(fn));flat(g,[[-6,sh[1]-2],[2,sh[1]+11],[10,sh[1]-3]],KC(fn))}else flat(g,[[-6,-sh[1]+1],[4,-sh[1]-10],[8,-sh[1]+2]],KC(fn));
  ell(g,0,0,sh[0],sh[1],c,0,18);g.save();g.beginPath();g.ellipse(0,0,sh[0],sh[1],0,0,7);g.clip();for(let i=0;i<o.n;i++)fr(g,-8+i*8,-sh[1],3.4,sh[1]*2,'rgba(255,255,255,.55)');fe(g,2,sh[1]*.5,sh[0]*.8,sh[1]*.5,'rgba(255,255,255,.2)');g.restore();fc(g,sh[0]*.55,-sh[1]*.2,3.4,'#fff');fc(g,sh[0]*.6,-sh[1]*.2,1.8,'#111');ln(g,sh[0]*.8,sh[1]*.25,sh[0]*.62,sh[1]*.3,1,'rgba(0,0,0,.3)')}},
coral:{n:'Koralle',mods:'remove recolor scale move count variant',pal:[340,20,300,6,180],vn:2,cn:'Äste',nr:[3,6],r:34,cy:34,
 d(g,o,rn){const c=[o.h,72,58];if(o.v==0){for(let i=0;i<o.n;i++){const a=-Math.PI/2+(i-(o.n-1)/2)*.45,L=40+(i%2)*14;g.save();g.translate(0,0);g.strokeStyle=KC(c,-4);g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(Math.cos(a)*L*.6,Math.sin(a)*L*.6);g.lineTo(Math.cos(a+.7)*L*.9,Math.sin(a+.7)*L*.9);g.stroke();sph(g,Math.cos(a)*L,Math.sin(a)*L,6,c,12);g.restore()}}
  else{g.save();g.translate(0,-2);const R=34;g.beginPath();g.moveTo(0,0);g.arc(0,0,R,Math.PI*1.1,Math.PI*1.9);g.closePath();g.fillStyle=KC(c,6);g.fill();g.clip();for(let i=0;i<=o.n+3;i++){const a=Math.PI*1.1+i/(o.n+3)*Math.PI*.8;ln(g,0,0,Math.cos(a)*R,Math.sin(a)*R,1.6,KC(c,-16))}g.restore()}}},
weed:{n:'Seegras',mods:'remove recolor scale move count',pal:[120,140,100,90],cn:'Halme',nr:[3,6],r:30,cy:40,
 d(g,o,rn){for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*8,hh=64+(i%3)*10;g.strokeStyle=KC([o.h,56,30+(i%2)*10]);g.lineWidth=5.5;g.lineCap='round';g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x-14,-hh*.35,x+14,-hh*.7,x+(i%2?4:-4),-hh);g.stroke()}}},
bubble:{n:'Blase',sky:1,mods:'remove scale move',r:12,cy:0,
 d(g,o,rn){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.8;g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.stroke();fe(g,-3,-3,2.4,1.6,'rgba(255,255,255,.9)',-.6)}},
jelly:{sky:1,n:'Qualle',mods:'remove recolor scale move count',pal:[300,330,190,260],cn:'Fangarme',nr:[4,7],r:30,cy:22,
 d(g,o,rn){glow(g,0,0,40,o.h,80,70,.22);g.strokeStyle=KC([o.h,60,74],0,0,.8);g.lineWidth=2.4;g.lineCap='round';for(let i=0;i<o.n;i++){const x=-14+i*(28/(o.n-1));g.beginPath();g.moveTo(x,2);g.bezierCurveTo(x-7,12,x+7,22,x+(i%2?3:-3),34);g.stroke()}
  g.save();g.beginPath();g.moveTo(-20,2);g.arc(0,2,20,Math.PI,0);g.quadraticCurveTo(10,8,0,5);g.quadraticCurveTo(-10,8,-20,2);g.closePath();const q=g.createRadialGradient(-6,-8,2,0,0,24);q.addColorStop(0,KC([o.h,70,86],0,0,.95));q.addColorStop(1,KC([o.h,70,58],0,0,.85));g.fillStyle=q;g.fill();g.restore();fe(g,-6,-9,5,3,'rgba(255,255,255,.5)',-.5)}},
sub:{sky:1,n:'U-Boot',mods:'remove recolor accent scale move flip count detail',pal:[48,0,200],pal2:[0,210,330],acc:'Propeller',cn:'Bullaugen',nr:[2,4],det:'Periskop',r:48,cy:22,
 d(g,o,rn){const c=[o.h,92,54];if(o.dt){ln(g,-6,-18,-6,-36,3,'#4a4e58');ln(g,-6,-36,2,-36,3,'#4a4e58')}ell(g,0,0,44,19,c,0,16);box(g,-14,-32,24,16,5,c,12,1);fr(g,-18,-18,32,3,KC(c,-18),1);flat(g,[[-42,0],[-54,-12],[-54,12]],KC([o.h2,70,48]));
  for(let i=0;i<o.n;i++){const x=-22+i*(44/Math.max(1,o.n-1))*.9;sph(g,x,-2,5.6,[200,60,36],-4);sph(g,x,-2,4.2,[190,60,76],10)}fc(g,44,0,0,'#fff')}},
chest:{n:'Schatzkiste',mods:'remove recolor scale move variant',pal:[28,0,200,110],vn:2,vl:'ist offen/zu',r:30,cy:18,
 d(g,o,rn){shad(g,28);const c=[o.h,50,34];box(g,-26,-24,52,24,3,c,10,1);for(const x of[-20,18])fr(g,x,-24,4,24,KC([46,80,52]));
  if(o.v==0){g.fillStyle=KC(c,2);g.beginPath();g.moveTo(-26,-24);g.arc(0,-24,26,Math.PI,0);g.lineTo(26,-24);g.fill();for(const x of[-20,18]){fr(g,x,-50,4,26,KC([46,80,52]))}fr(g,-4,-30,8,12,KC([46,90,64]),2)}
  else{flat(g,[[-26,-24],[-22,-46],[22,-46],[26,-24]],KC(c,-8));for(let i=0;i<9;i++)sph(g,-18+i*4.6+(i%2)*2,-26-(i%3)*3,4,[46,96,58],14);glow(g,0,-34,30,48,100,66,.4)}}},
turtle:{sky:1,n:'Schildkröte',mods:'remove recolor accent scale move flip',pal:[110,140,80],pal2:[48,28,90],acc:'Panzermuster',r:34,cy:14,
 d(g,o,rn){const c=[o.h,46,40];for(const q of[[-14,6,-.5],[14,6,.5]])ell(g,q[0],q[1],9,4.6,KC([o.h,36,52]).length?[o.h,36,52]:c,q[2]);ell(g,-26,-2,3.6,5.8,[o.h,36,52],-.3);ell(g,-5,-4,22,14,c,0,10);g.save();g.beginPath();g.ellipse(-5,-4,22,14,0,0,7);g.clip();for(const q of[[-5,-6],[-17,-6],[7,-6],[-11,3],[1,3]]){g.strokeStyle=KC([o.h2,60,62]);g.lineWidth=1.8;g.beginPath();for(let i=0;i<6;i++){const a=i/6*6.283;g.lineTo(q[0]+Math.cos(a)*6,q[1]+Math.sin(a)*5)}g.closePath();g.stroke()}g.restore();ell(g,22,-8,8,6,[o.h,36,52],.2);fc(g,25,-10,1.4,'#111');flat(g,[[-26,-2],[-34,0],[-26,2]],KC([o.h,36,48]))}},
anchor:{n:'Anker',mods:'remove scale move tilt',r:22,cy:22,
 d(g,o,rn){const c='#3a4350';ln(g,0,-36,0,-4,4,c);g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,-6,18,.15*Math.PI,.85*Math.PI);g.stroke();ln(g,-8,-28,8,-28,3.4,c);g.beginPath();g.arc(0,-38,4,0,7);g.stroke();flat(g,[[-19,-10],[-14,-16],[-12,-6]],c);flat(g,[[19,-10],[14,-16],[12,-6]],c)}},
planet:{n:'Planet',sky:1,mods:'remove recolor scale move variant count detail',pal:[20,200,280,340,140,40],vn:2,vl:'hat einen anderen Ring',cn:'Streifen',nr:[2,4],det:'Mond',r:42,cy:0,
 d(g,o,rn){const R=28,c=[o.h,60,52];if(o.v==1){g.save();g.rotate(-.35);g.strokeStyle=KC([o.h+30,40,72],0,0,.8);g.lineWidth=6;g.beginPath();g.ellipse(0,0,46,12,0,Math.PI,0);g.stroke();g.restore()}
  g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();sph(g,0,0,R,c,22);for(let i=0;i<o.n;i++){const y=-R*.6+i*(R*1.2/o.n)+3;fr(g,-R,y,R*2,R*.22,KC([o.h+24,50,44],0,0,.55))}const sh=g.createRadialGradient(-R*.4,-R*.4,R*.4,R*.3,R*.3,R*1.5);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(5,5,30,.55)');g.fillStyle=sh;g.fillRect(-R,-R,R*2,R*2);g.restore();
  if(o.v==1){g.save();g.rotate(-.35);g.strokeStyle=KC([o.h+30,40,78],0,0,.9);g.lineWidth=6;g.beginPath();g.ellipse(0,0,46,12,0,0,Math.PI);g.stroke();g.restore()}
  if(o.dt)sph(g,34,-26,5,[40,10,76],10)}},
rocket:{n:'Rakete',sky:1,mods:'remove recolor accent scale move variant detail tilt',pal:[0,200,28,330],pal2:[210,0,48],acc:'Flossen',vn:2,vl:'hat eine andere Spitze',det:'Flagge',r:52,cy:0,
 d(g,o,rn){g.rotate(.55);glow(g,0,34,30,28,100,60,.5);flat(g,[[-6,20],[6,20],[0,46]],'hsl(32,100%,62%)');flat(g,[[-3,20],[3,20],[0,36]],'hsl(50,100%,80%)');
  for(const s of[-1,1])flat(g,[[s*10,2],[s*23,26],[s*10,20]],KC([o.h2,70,48]));
  cyl(g,-11,-32,22,54,[210,12,90],8);poly(g,o.v?[[-11,-32],[11,-32],[0,-60]]:[[-11,-32],[11,-32],[6,-50],[0,-58],[-6,-50]],[o.h,76,52],10);fr(g,-11,-30,22,3.4,KC([210,10,60]));sph(g,0,-12,6.6,[210,10,40],-6);sph(g,0,-12,5,[200,70,72],14);
  if(o.dt){ln(g,0,-58,0,-70,1.6,'#555');flat(g,[[0,-70],[9,-67],[0,-64]],'#e33')}}},
ufo:{n:'Ufo',sky:1,mods:'remove recolor scale move count detail',pal:[210,150,280,0],cn:'Lichter',nr:[3,6],det:'Lichtstrahl',r:44,cy:0,
 d(g,o,rn){if(o.dt){const q=g.createLinearGradient(0,6,0,70);q.addColorStop(0,'rgba(190,255,230,.55)');q.addColorStop(1,'rgba(190,255,230,0)');g.fillStyle=q;g.beginPath();g.moveTo(-14,6);g.lineTo(14,6);g.lineTo(34,70);g.lineTo(-34,70);g.fill()}
  g.save();g.beginPath();g.arc(0,-6,17,Math.PI,0);g.clip();const q=g.createRadialGradient(-5,-16,2,0,-6,20);q.addColorStop(0,'rgba(220,255,255,.95)');q.addColorStop(1,'rgba(90,190,220,.85)');g.fillStyle=q;g.fillRect(-20,-26,40,24);fc(g,0,-12,3,'rgba(120,255,140,.9)');g.restore();ell(g,0,0,40,11,[o.h,24,66],0,18);ell(g,0,4,22,5,[o.h,20,36],0,6);
  for(let i=0;i<o.n;i++){const x=-28+i*(56/(o.n-1));fc(g,x,1,3,`hsl(${i*70},95%,64%)`);glow(g,x,1,9,i*70,95,64,.7)}}},
sat:{n:'Satellit',sky:1,mods:'remove recolor accent scale move flip detail tilt',pal:[210,28,0],pal2:[210,200,0],acc:'Solarzellen',det:'Antenne',r:36,cy:0,
 d(g,o,rn){g.rotate(-.4);for(const s of[-1,1]){box(g,s>0?10:-36,-8,26,16,1,[o.h2,70,34],12);for(let i=1;i<4;i++)fr(g,(s>0?10:-36)+i*6.5,-8,.8,16,'rgba(255,255,255,.3)')}box(g,-10,-10,20,20,3,[0,0,84],10);fr(g,-10,-3,20,5,KC([o.h,70,52]));ln(g,0,-10,0,-18,1.8,'#bbb');
  if(o.dt){g.strokeStyle='#ddd';g.lineWidth=2;g.beginPath();g.arc(0,-24,8,Math.PI*1.05,Math.PI*1.95);g.stroke();ln(g,0,-18,0,-24,1.6,'#bbb')}fc(g,0,-4,1.6,'#e33')}},
comet:{n:'Komet',sky:1,mods:'remove recolor scale move flip tilt',pal:[190,40,300,330],r:36,cy:0,
 d(g,o,rn){const q=g.createLinearGradient(8,0,-52,0);q.addColorStop(0,KC([o.h,80,74],0,0,.85));q.addColorStop(1,KC([o.h,80,74],0,0,0));g.fillStyle=q;g.beginPath();g.moveTo(8,-8);g.lineTo(8,8);g.lineTo(-52,0);g.fill();glow(g,8,0,24,o.h,80,70,.5);sph(g,8,0,9,[o.h,26,90],8)}},
astro:{n:'Astronaut',sky:1,mods:'remove recolor accent scale move flip detail tilt',pal:[0],pal2:[210,0,48,330],acc:'Anzugstreifen',det:'Flagge',r:30,cy:0,
 d(g,o,rn){g.rotate(.2);box(g,-15,-8,10,22,4,[210,10,74],6,1);box(g,-12,-6,24,28,8,[210,8,94],10);fr(g,-12,6,24,4,KC([o.h2,76,54]));ln(g,10,-2,19,-10,5,KC([210,8,90]));ln(g,-10,-2,-18,6,5,KC([210,8,90]));
  box(g,-9,24,8,9,3,[210,10,84],8);box(g,2,22,8,9,3,[210,10,84],8);sph(g,0,-16,13,[210,8,96],8);box(g,-8,-22,16,12,5,[222,50,22],8,1);flat(g,[[-6,-20],[0,-22],[-3,-16]],'rgba(255,255,255,.35)');
  if(o.dt){ln(g,20,-10,20,-34,1.6,'#aaa');flat(g,[[20,-34],[36,-30],[20,-25]],KC([0,70,50]))}}},
star:{n:'Stern',sky:1,mods:'remove recolor scale move count variant',pal:[48,200,330,160,20],vn:2,cn:'Zacken',nr:[4,6],vl:'hat eine andere Form',r:16,cy:0,
 d(g,o,rn){glow(g,0,0,18,o.h,90,70,.4);if(o.v==0)Star(g,0,0,12,5,o.n,KC([o.h,95,72]));else{for(let i=0;i<o.n;i++){g.save();g.rotate(i/o.n*Math.PI);flat(g,[[0,-13],[2,0],[0,13],[-2,0]],KC([o.h,95,76]));g.restore()}fc(g,0,0,3,'#fff')}}},
aster:{n:'Asteroid',sky:1,mods:'remove scale move flip count',cn:'Krater',nr:[1,4],r:24,cy:0,
 d(g,o,rn){poly(g,[[-20,-4],[-10,-18],[8,-16],[20,-3],[12,15],[-8,13]],[225,10,50],14);for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.5;const x=Math.cos(a)*7,y=Math.sin(a)*6;fc(g,x,y,3.6-i*.3,'rgba(30,30,50,.35)');fc(g,x-1,y-1,2.4-i*.3,'rgba(255,255,255,.12)')}}},
window:{n:'Fenster',wall:1,mods:'remove accent scale move variant detail count tilt',pal:[40],pal2:[200,340,48,120],acc:'Vorhang',vn:2,vl:'zeigt etwas anderes',det:'Pflanze',cn:'Scheiben',nr:[2,4],r:48,cy:44,
 d(g,o,rn){box(g,-40,-88,80,88,3,[40,24,94],6);const q=g.createLinearGradient(0,-82,0,-6);q.addColorStop(0,'hsl(205,70%,72%)');q.addColorStop(1,'hsl(196,60%,88%)');g.fillStyle=q;g.fillRect(-34,-82,68,74);
  if(o.v==0){fe(g,-10,-40,16,6,'rgba(255,255,255,.9)');fe(g,-4,-44,12,6,'rgba(255,255,255,.9)');fc(g,16,-64,8,'hsl(46,100%,66%)')}else{flat(g,[[-34,-8],[-14,-34],[2,-20],[16,-40],[34,-8]],'hsl(130,34%,50%)');fe(g,-8,-58,14,5,'rgba(255,255,255,.9)')}
  for(let i=1;i<o.n;i++)fr(g,-34+i*(68/o.n)-1.4,-82,2.8,74,KC([40,24,94]));fr(g,-34,-46,68,2.8,KC([40,24,94]));fr(g,-44,-9,88,5,KC([40,20,88]),1);
  const cc=[o.h2,56,62];poly(g,[[-42,-92],[-18,-92],[-24,-8],[-42,-8]],cc,10);poly(g,[[42,-92],[18,-92],[24,-8],[42,-8]],cc,10);fr(g,-46,-94,92,4,KC([30,30,40]),2);
  if(o.dt){box(g,-12,-20,0,0,0,[0,0,0]);ell(g,0,-14,6,3,[20,40,50]);for(const q of[[-6,-24],[0,-30],[6,-24]])ell(g,q[0],q[1],4,6,[120,50,40],q[0]/10)}}},
poster:{n:'Bild',wall:1,mods:'remove accent scale move variant tilt',pal:[200],pal2:[28,0,350,210],acc:'Rahmen',vn:4,vl:'zeigt ein anderes Motiv',pv:1,r:32,cy:32,
 d(g,o,rn){box(g,-26,-64,52,64,2,[o.h2,o.h2?40:0,o.h2?42:20],10);fr(g,-21,-59,42,54,KC([40,20,95]));const x0=-21,y0=-59;g.save();g.beginPath();g.rect(x0,y0,42,54);g.clip();
  if(o.v==0){fr(g,x0,y0,42,54,KC([205,60,82]));fc(g,-8,-44,6,KC([48,100,62]));flat(g,[[-21,-5],[-8,-30],[2,-18],[10,-34],[21,-5]],KC([130,34,46]))}
  else if(o.v==1){fr(g,x0,y0,42,54,KC([50,60,92]));for(let i=0;i<3;i++){ln(g,-10+i*10,-6,-10+i*10,-24,1.6,KC([120,40,34]));fc(g,-10+i*10,-28,5,KC([340+i*30,70,60]))}}
  else if(o.v==2){fr(g,x0,y0,42,54,KC([210,40,24]));for(let i=0;i<5;i++)fc(g,-14+i*7,-45+((i*13)%20),3+(i%3),`hsl(${i*60},85%,62%)`)}
  else{fr(g,x0,y0,42,54,KC([190,60,80]));fr(g,x0,-24,42,20,KC([210,70,46]));flat(g,[[-8,-26],[8,-26],[4,-20],[-6,-20]],KC([20,60,40]));ln(g,0,-26,0,-42,1.2,'#333');flat(g,[[0,-42],[0,-28],[10,-28]],'#fff')}g.restore()}},
shelf:{n:'Regal',wall:1,mods:'remove accent scale move detail count',pal:[28],pal2:[28,0,200],acc:'Brett',cn:'Bücher',nr:[3,6],det:'Globus',r:48,cy:30,
 d(g,o,rn){const bc=[o.h2,o.h2?40:0,o.h2?42:80];for(let i=0;i<o.n;i++){const w=80/o.n-1.4,hh=22+((sdHash(o.sd)>>i)&3)*3;box(g,-40+i*(80/o.n),-6-hh,w,hh,1,[(i*57+o.sd)%360,55,48],10);fr(g,-40+i*(80/o.n)+1,-6-hh+4,w-2,1.2,'rgba(255,255,255,.4)')}
  if(o.dt){sph(g,28,-17,9,[210,50,54],12);ln(g,28,-8,28,-3,2,'#555')}box(g,-48,-6,96,6,2,bc,8,1);ln(g,-44,0,-44,10,3,KC(bc,-12));ln(g,44,0,44,10,3,KC(bc,-12))}},
bed:{n:'Bett',mods:'remove recolor accent scale move flip variant',pal:[200,340,100,48,270],pal2:[0,210,48],acc:'Kissen',vn:3,vl:'hat ein anderes Muster',r:62,cy:32,
 d(g,o,rn){shad(g,62,.3);box(g,-58,-14,116,14,3,[28,40,40],8,1);box(g,-58,-52,10,52,3,[28,40,36],8);box(g,-52,-30,106,18,6,[40,12,94],8,1);const c=[o.h,60,58];g.save();g.beginPath();g.roundRect(-44,-34,98,22,7);g.clip();box(g,-44,-34,98,22,7,c,10,1);
  if(o.v==1)for(let x=-40;x<54;x+=12)fr(g,x,-34,5,22,'rgba(255,255,255,.35)');if(o.v==2)for(let x=-38;x<54;x+=12)for(let y=-28;y<-12;y+=9)fc(g,x+(y%2?5:0),y,2.4,'rgba(255,255,255,.45)');g.restore();
  box(g,-46,-44,28,14,7,[o.h2,o.h2?56:0,o.h2?64:96],8,1);ln(g,-58,0,-58,8,4,'#4a3220');ln(g,54,0,54,8,4,'#4a3220')}},
rug:{n:'Teppich',mods:'remove recolor scale move count variant',pal:[0,200,48,330,160],vn:2,vl:'hat eine andere Form',cn:'Ringe',nr:[2,4],r:58,cy:6,
 d(g,o,rn){for(let i=0;i<o.n;i++){const k=1-i/(o.n+.3),L=i%2?70:50;if(o.v==0)fe(g,0,-6,58*k,17*k,KC([o.h+i*40,56,L]));else{g.fillStyle=KC([o.h+i*40,56,L]);g.beginPath();g.roundRect(-56*k,-6-16*k,112*k,32*k,5);g.fill()}}fe(g,0,-6,58,17,'rgba(0,0,0,.08)');if(o.v==0){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.beginPath();g.ellipse(0,-6,58,17,0,0,7);g.stroke()}}},
plant:{n:'Zimmerpflanze',mods:'remove accent scale move count variant',pal:[120],pal2:[16,200,48,330],acc:'Topf',vn:2,vl:'ist ein Kaktus/Blattpflanze',cn:'Blätter',nr:[4,7],ok:(o,m)=>m!='count'||o.v==0,r:34,cy:32,
 d(g,o,rn){shad(g,16,.22);if(o.v==0){for(let i=0;i<o.n;i++){const a=(i-(o.n-1)/2)*.5;g.save();g.translate(0,-18);g.rotate(a);ell(g,0,-22-(i%2)*4,7,22+(i%2)*4,[o.h,52,34+(i%2)*10],0,14);ln(g,0,0,0,-40,1,'rgba(255,255,255,.25)');g.restore()}}
  else{cyl(g,-7,-52,14,40,[110,40,38],6);cyl(g,-18,-40,6,16,[110,40,38],3);fr(g,-18,-28,18,5,KC([110,40,36]),2);cyl(g,12,-34,6,16,[110,40,38],3);fr(g,6,-22,10,5,KC([110,40,36]),2);fc(g,0,-54,3.2,'hsl(330,80%,64%)')}
  poly(g,[[-13,-18],[13,-18],[10,0],[-10,0]],[o.h2,52,50],10);fr(g,-14,-21,28,5,KC([o.h2,52,44]),2)}},
clock:{n:'Uhr',wall:1,mods:'remove recolor scale move variant tilt',pal:[0,48,200,330],vn:4,vl:'zeigt eine andere Zeit',pv:1,r:26,cy:26,
 d(g,o,rn){sph(g,0,-26,24,[o.h,60,48],10);fc(g,0,-26,19,KC([40,20,97]));for(let i=0;i<12;i++){const a=i/12*6.283;ln(g,Math.cos(a)*15,-26+Math.sin(a)*15,Math.cos(a)*17.5,-26+Math.sin(a)*17.5,i%3?1.2:2,'#444')}
  const T=[[0.5,3.2],[1.6,.4],[2.7,1.9],[4.2,5.1]][o.v];ln(g,0,-26,Math.cos(T[0])*9,-26+Math.sin(T[0])*9,3,'#222');ln(g,0,-26,Math.cos(T[1])*14,-26+Math.sin(T[1])*14,2,'#222');fc(g,0,-26,2,'#c33')}},
teddy:{n:'Teddy',mods:'remove recolor scale move flip variant detail',pal:[28,20,36,340],pal2:[0,210,120,48],acc:'Schleife',vn:2,vl:'hat eine andere Haltung',det:'Schleife',r:26,cy:26,
 d(g,o,rn){shad(g,18,.22);const c=[o.h,50,50],b=[o.h,38,68];ell(g,-12,-4,5,7,c,.3);ell(g,12,-4,5,7,c,-.3);ell(g,0,-14,13,15,c);ell(g,0,-12,8,10,b);
  ell(g,-13,-20,4.6,4.6,c,0,8);if(o.v==1){ell(g,15,-28,4.6,8,c,-.7)}else ell(g,14,-18,4.6,6,c,-.4);ell(g,-14,-18,4.6,6,c,.5);
  sph(g,0,-38,12,c);sph(g,-10,-48,5,c,10);sph(g,10,-48,5,c,10);fc(g,-10,-48,2.4,KC(b));fc(g,10,-48,2.4,KC(b));ell(g,0,-34,6,4.6,b);fc(g,0,-35,1.8,'#2a1a14');fc(g,-4.6,-40,1.4,'#111');fc(g,4.6,-40,1.4,'#111');
  if(o.dt){flat(g,[[0,-26],[-8,-30],[-8,-22]],KC([o.h2,70,52]));flat(g,[[0,-26],[8,-30],[8,-22]],KC([o.h2,70,52]));fc(g,0,-26,2.4,KC([o.h2,70,42]))}}},
blocks:{n:'Bauklötze',mods:'remove recolor scale move count',pal:[0,48,200,330],cn:'Klötze',nr:[2,5],r:30,cy:22,
 d(g,o,rn){shad(g,26,.22);const n=o.n,pos=[[-14,0],[14,0],[0,-24],[-26,-24*0],[30,0]].slice(0,n>3?3:n);const P=n==2?[[-14,0],[14,0]]:n==3?[[-14,0],[14,0],[0,-24]]:n==4?[[-26,0],[0,0],[26,0],[-13,-24]]:[[-26,0],[0,0],[26,0],[-13,-24],[13,-24]];P.forEach((p,i)=>{const c=[(o.h+i*70)%360,70,56];box(g,p[0]-12,p[1]-24,24,24,2,c,12);fr(g,p[0]-12,p[1]-24,24,4,'rgba(255,255,255,.3)',2);fr(g,p[0]-4,p[1]-16,8,8,'rgba(255,255,255,.35)',1)})}},
lampt:{n:'Tischlampe',mods:'remove accent scale move lit',pal:[210],pal2:[48,330,200,16],acc:'Schirm',litl:['Licht aus','Licht an'],r:24,cy:34,
 d(g,o,rn){shad(g,14,.2);if(o.lit)glow(g,0,-44,46,46,100,64,.5);cyl(g,-2,-34,4,34,[30,10,40],1);fr(g,-12,-4,24,4,KC([30,10,36]),2);const c=[o.h2,64,o.lit?76:62];poly(g,[[-15,-30],[15,-30],[9,-56],[-9,-56]],c,10);if(o.lit)fe(g,0,-30,13,3,'rgba(255,240,170,.9)')}},
ball2:{n:'Ball',mods:'remove recolor accent scale move',pal:[0,48,200,330,120],pal2:[210,48,0,120],acc:'Streifen',r:16,cy:14,
 d(g,o,rn){shad(g,12,.2);g.save();g.beginPath();g.arc(0,-13,12.5,0,7);g.clip();sph(g,0,-13,12.5,[o.h,80,54],14);g.strokeStyle=KC([o.h2,80,70]);g.lineWidth=3.4;g.beginPath();g.arc(0,-13,12,.3,2.8);g.stroke();g.restore()}},
toycar:{n:'Spielzeugauto',mods:'remove recolor accent scale move flip',pal:[0,48,200,120,330],pal2:[210,0],acc:'Dach',r:22,cy:12,
 d(g,o,rn){shad(g,18,.2);box(g,-16,-12,32,8,3,[o.h,76,52],10,1);box(g,-8,-20,16,9,3,[o.h2,o.h2?60:0,o.h2?58:90],8,1);sph(g,-9,-4,4,[0,0,20],4);sph(g,9,-4,4,[0,0,20],4);fr(g,-6,-18,5,5,'rgba(190,230,250,.9)');fr(g,1,-18,5,5,'rgba(190,230,250,.9)')}},
snowman:{n:'Schneemann',mods:'remove accent scale move flip variant detail count',pal:[210],pal2:[0,210,48,120],acc:'Schal',vn:2,vl:'hat andere Arme',det:'Hut',cn:'Knöpfe',nr:[2,4],r:30,cy:38,
 d(g,o,rn){shad(g,26,.22);const w=[210,30,97];sph(g,0,-14,16,w,4);sph(g,0,-40,12.5,w,4);sph(g,0,-60,9.4,w,4);
  ln(g,-10,-42,-26,o.v?-54:-40,2.2,KC(WOOD));ln(g,10,-42,26,o.v?-34:-50,2.2,KC(WOOD));for(let i=0;i<o.n;i++)fc(g,0,-44+i*9,1.7,'#2a2a30');
  flat(g,[[0,-60],[11,-58],[0,-57]],'hsl(24,100%,52%)');fc(g,-3.4,-63,1.2,'#111');fc(g,3.4,-63,1.2,'#111');
  box(g,-10,-52,20,5,2,[o.h2,76,50],8,1);box(g,3,-52,5,14,2,[o.h2,76,44],6);if(o.dt){box(g,-9,-76,18,12,1,[0,0,16],6);fr(g,-12,-69,24,3,KC([0,0,20]),1)}}},
sled:{n:'Schlitten',mods:'remove recolor accent scale move flip',pal:[0,28,200,120],pal2:[210,0],acc:'Kufen',r:30,cy:14,
 d(g,o,rn){shad(g,26,.18);g.strokeStyle=KC([o.h2,10,40]);g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(-26,-3);g.lineTo(24,-3);g.quadraticCurveTo(34,-3,32,-12);g.stroke();for(const x of[-14,12]){ln(g,x,-3,x,-11,2,KC([o.h2,10,40]))}for(let i=0;i<4;i++)box(g,-24+i*11,-16,9,5,1,[o.h,60,50],8,1);ln(g,32,-12,40,-16,1.4,'#7a5a3a')}},
gift:{n:'Geschenk',mods:'remove recolor accent scale move detail',pal:[0,200,120,280,48],pal2:[48,0,210],acc:'Schleife',det:'Karte',r:20,cy:12,
 d(g,o,rn){shad(g,16,.2);box(g,-13,-22,26,22,1,[o.h,66,50],12);fr(g,-2.4,-22,4.8,22,KC([o.h2,o.h2?80:0,o.h2?60:92]));fr(g,-13,-12,26,4.4,KC([o.h2,o.h2?80:0,o.h2?60:92]));sph(g,-4,-26,4,[o.h2,o.h2?80:0,o.h2?60:92],10);sph(g,4,-26,4,[o.h2,o.h2?80:0,o.h2?60:92],10);if(o.dt)fr(g,5,-9,6,5,KC([40,20,96]),1)}},
fir:{n:'Eisblock',mods:'remove scale move',r:20,cy:12,d(g,o,rn){}}
});
delete T_.fir;

/* ===== Layout, Rendering, Fehlerlogik ===== */
const TH_={};
const CY=o=>o.cyy!=null?o.cyy:T_[o.t].cy,RR=o=>o.rr||T_[o.t].r;
const hd_=(a,b)=>{const d=Math.abs(((a-b)%360+360)%360);return Math.min(d,360-d)};
const skyG=(g,y1,mood,rn)=>{const q=g.createLinearGradient(0,0,0,y1);
  if(mood==0){q.addColorStop(0,'hsl(208,78%,56%)');q.addColorStop(.7,'hsl(203,74%,80%)');q.addColorStop(1,'hsl(198,70%,92%)')}
  else if(mood==1){q.addColorStop(0,'hsl(252,42%,44%)');q.addColorStop(.45,'hsl(332,62%,66%)');q.addColorStop(.8,'hsl(24,96%,76%)');q.addColorStop(1,'hsl(40,100%,84%)')}
  else{q.addColorStop(0,'hsl(238,64%,8%)');q.addColorStop(.7,'hsl(248,50%,22%)');q.addColorStop(1,'hsl(262,42%,34%)')}
  g.fillStyle=q;g.fillRect(0,0,SDW,y1+1);
  if(mood==2)for(let i=0;i<120;i++){const x=rn()*SDW,y=Math.pow(rn(),1.3)*y1*.95,a=.25+rn()*.75,s=.5+rn()*1.3;g.fillStyle=`rgba(255,250,236,${a})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();if(s>1.5)glow(g,x,y,7,50,60,90,.25)}};
const hillsL=(g,rn,base,amp,h,s,l,fr_,mood)=>{const L=[1,.9,.36][mood],f1=.004+rn()*.004,p1=rn()*9,f2=f1*2.7,p2=rn()*9,pts=[];
  const q=g.createLinearGradient(0,base-amp,0,base+amp*2);q.addColorStop(0,`hsl(${h},${s}%,${(l+8)*L}%)`);q.addColorStop(1,`hsl(${h},${s}%,${(l-6)*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(0,SDH);
  for(let x=0;x<=SDW;x+=6){const y=base-amp*(.62*Math.sin(x*f1+p1)+.38*Math.sin(x*f2+p2));pts.push([x,y]);g.lineTo(x,y)}g.lineTo(SDW,SDH);g.fill();
  if(fr_)pts.forEach((p,i)=>{if(i%2)return;const r=3+rn()*4.5;fc(g,p[0],p[1]-r*.4,r,`hsl(${h+6},${s+6}%,${(l-8)*L}%)`)});return pts};
const mountains=(g,rn,base,hgt,mood,snow)=>{const L=[1,.88,.4][mood],pts=[[-20,base+10]];let x=-20,up=1;while(x<SDW+40){x+=40+rn()*60;pts.push([x,up?base-hgt*(.45+rn()*.55):base-hgt*rn()*.25]);up=!up}pts.push([SDW+40,base+10]);
  const q=g.createLinearGradient(0,base-hgt,0,base);q.addColorStop(0,`hsl(222,26%,${60*L}%)`);q.addColorStop(1,`hsl(210,34%,${80*L}%)`);g.fillStyle=q;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineTo(SDW+40,SDH);g.lineTo(-20,SDH);g.fill();
  if(snow)for(let i=1;i<pts.length-1;i++){const p=pts[i];if(p[1]<base-hgt*.55&&p[1]<pts[i-1][1]&&p[1]<pts[i+1][1]){flat(g,[[p[0],p[1]],[p[0]-18,p[1]+19],[p[0]-8,p[1]+14],[p[0]-2,p[1]+22],[p[0]+6,p[1]+13],[p[0]+17,p[1]+19]],`hsl(210,40%,${96*L}%)`)}}};
const haze=(g,y0,y1,mood,a=.55)=>{const q=g.createLinearGradient(0,y0,0,y1);const c=['238,246,252','255,226,196','70,60,120'][mood];q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=q;g.fillRect(0,y0,SDW,y1-y0)};
const grass=(g,rn,y0,n,h,s,l,mood,sc=1)=>{const L=[1,.88,.38][mood];for(let i=0;i<n;i++){const y=y0+Math.pow(rn(),.8)*(SDH-y0),x=rn()*SDW,t=(y-y0)/(SDH-y0),len=(3+t*11)*sc*(.6+rn()*.8),lean=(rn()-.5)*(2+t*5);g.strokeStyle=`hsla(${h+(rn()-.5)*18},${s}%,${(l+(rn()-.35)*16)*L}%,${.35+rn()*.4})`;g.lineWidth=.8+t*1.4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.4,y-len*.6,x+lean,y-len);g.stroke()}};
function persp(T,y){return T.pm[0]+(T.pm[1]-T.pm[0])*cl_((y-T.hy)/(SDH-T.hy),0,1.2)}
function sdFits(o,items,Z,skip){const R=RR(o)*o.s,cx=o.x,cy=o.y-CY(o)*o.s;
  if(cx-R<8||cx+R>SDW-8||cy-R<4||o.y>SDH-3)return false;
  if(!o.sky)for(const z of Z)if(Math.pow((o.x-z.x)/(z.rx+R*.3),2)+Math.pow((o.y-z.y)/(z.ry+8),2)<1)return false;
  for(const p of items){if(p===skip||p.gone)continue;if(!!p.sky!=!!o.sky)continue;const D=T_[p.t];if(!!D.wall!=!!T_[o.t].wall)continue;const pr=RR(p)*p.s,d=Math.hypot(p.x-cx,(p.y-CY(p)*p.s)-cy),ov=Math.min(o.ovl,p.ovl);if(d<(R+pr)*ov)return false}return true}
function sdNew(T,t,x,y,opt,rn,mood){const D=T_[t],o={t,x,y,sd:Math.floor(rn()*1e9),f:rn()<.5,sky:!!D.sky,band:null,ovl:opt.ovl??.6};
  o.s=D.sky||D.wall?(opt.sc?opt.sc[0]+rn()*(opt.sc[1]-opt.sc[0]):1):persp(T,y)*(opt.j?opt.j[0]+rn()*(opt.j[1]-opt.j[0]):1)*(opt.sm||1);
  o.h=D.pal?pick(rn,D.pal):0;o.h2=D.pal2?pick(rn,D.pal2):0;o.v=D.vn?Math.floor(rn()*D.vn):0;o.dt=rn()<.5?1:0;o.lit=mood>0?rn()<.85?1:0:rn()<.2?1:0;o.a=0;
  if(D.nr)o.n=D.nr[0]+Math.floor(rn()*(D.nr[1]-D.nr[0]+1));if(D.mk)Object.assign(o,D.mk(o,rn));if(D.re)Object.assign(o,D.re(o));o.fog=D.sky||D.wall||!T.fogk?0:cl_(1-(y-T.hy)/(SDH-T.hy),0,1)*T.fogk;return o}
function sdLayout(th,seed,mood){SNOW=th=='winter'?1:0;MOOD=mood;const T=TH_[th],rn=sdRnd(sdHash(seed+'L')),Z=T.zones?T.zones(sdRnd(sdHash(seed+'z')),mood):[],items=[];
  T.spec(mood,rn).forEach(row=>{const[t,cnt,xr,yr,opt={}]=row;let gc=null;for(let i=0;i<cnt;i++){for(let tr=0;tr<70;tr++){let x,y;
    if(opt.grp){if(!gc||(i%opt.grp==0&&tr==0))gc=[xr[0]+rn()*(xr[1]-xr[0]),yr[0]+rn()*(yr[1]-yr[0])];x=gc[0]+(rn()-.5)*(opt.gr||70);y=gc[1]+(rn()-.5)*(opt.gh||26)}else{x=xr[0]+rn()*(xr[1]-xr[0]);y=yr[0]+rn()*(yr[1]-yr[0])}
    const o=sdNew(T,t,x,y,opt,rn,mood);o.band=[xr[0]-25,xr[1]+25,yr[0]-10,yr[1]+10];if(sdFits(o,items,Z)){items.push(o);break}}}});
  return{items,Z,rn}}
function sdRender(th,seed,mood,items,Z){const T=TH_[th];MOOD=mood;SHL=[.22,.55,.14][mood];SNOW=th=='winter'?1:0;FL=1;FOG=0;
  const k=sdMk(SDW,SDH),g=k.getContext('2d');T.bg(g,sdRnd(sdHash(seed+'bg')),mood,Z);
  const ord=o=>o.sky?(T_[o.t].z??2)*1e3+o.s*50:(T_[o.t].wall?1e4:2e4)+o.y;
  items.filter(o=>!o.gone).sort((a,b)=>ord(a)-ord(b)).forEach(o=>{const D=T_[o.t];FL=o.f?-1:1;FOG=o.fog||0;g.save();g.translate(o.x,o.y);if(o.a){const pv=D.pv?CY(o)*o.s:0;g.translate(0,-pv);g.rotate(o.a);g.translate(0,pv)}g.scale(o.s*FL,o.s);D.d(g,o,sdRnd(o.sd));g.restore();FOG=0;FL=1});
  post(g,mood,T.tint&&T.tint[mood]);return k}
const KL={remove:'fehlt',add:'ist neu',recolor:'hat eine andere Farbe',scale:'hat eine andere Größe',move:'steht woanders',flip:'ist gespiegelt',variant:'hat eine andere Form',tilt:'steht schief',lit:'leuchtet anders'};
let LASTTH='';
function sdGen1(lvl,nd,force){const seed='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),R0=sdRnd(sdHash(seed)),ths=Object.keys(TH_).filter(t=>t!=LASTTH),th=force||ths[Math.floor(R0()*ths.length)];LASTTH=th;
  const T=TH_[th],mood=window.FM!=null?window.FM:T.moods?T.moods[Math.floor(R0()*T.moods.length)]:0,{items:A,Z}=sdLayout(th,seed,mood),Bl=A.map(o=>({...o})),rnd=Math.random;
  const KS=[['remove','add','recolor','accent','scale','move','variant','tilt','lit'],['remove','add','recolor','accent','scale','move','variant','tilt','lit','count','detail','flip'],['remove','add','recolor','accent','scale','move','variant','tilt','lit','count','detail','flip']][lvl];
  const minR=[26,15,7][lvl],MAG={sc:[[1.55,.62],[1.34,.74],[1.22,.83]][lvl],mv:[[34,52],[20,32],[12,18]][lvl],tl:[.44,.3,.18][lvl],hu:[88,38,16][lvl]};
  const diffs=[],used=new Set(),kc={},tc={},qc=[0,0,0,0],added=[];
  const nearD=(x,y,r,gap)=>diffs.every(d=>Math.hypot(d.x-x,d.y-y)>d.r+r+gap);
  const hue=(cur,pal)=>{const c=pal.filter(p=>hd_(p,cur)>=MAG.hu);if(c.length)return lvl==2?c.sort((a,b)=>hd_(a,cur)-hd_(b,cur))[0]:pick(rnd,c);const m=pal.filter(p=>hd_(p,cur)>=10).sort((a,b)=>hd_(b,cur)-hd_(a,cur));return m.length?m[0]:null};
  const mods=(o)=>{const D=T_[o.t],mm=D.mods.split(' '),out=[],r=RR(o)*o.s;
    for(const m of KS){if(m=='add')continue;if(m=='accent'?!mm.includes('accent'):m=='lit'?!mm.includes('lit'):!mm.includes(m))continue;
      if(m=='recolor'&&(!D.pal||!hue(o.h,D.pal)))continue;if(m=='accent'&&!hue(o.h2,D.pal2||D.pal))continue;if(m=='variant'&&!(D.vn>1))continue;if(D.ok&&!D.ok(o,m))continue;if(m=='count'&&!D.nr)continue;if(m=='detail'&&r<minR*1.3)continue;if(m=='lit'&&r<minR*1.2)continue;out.push(m)}return out};
  const apply=(i,m)=>{const o=A[i],b=Bl[i],D=T_[o.t];let lab,mag=.5;
    if(m=='remove'){b.gone=1;lab=D.n+' fehlt';mag=.4}
    else if(m=='recolor'){const h=hue(o.h,D.pal);b.h=h;lab=D.n+' hat eine andere Farbe';mag=1-hd_(h,o.h)/180}
    else if(m=='accent'){const p=D.pal2||D.pal,h=hue(o.h2,p);b.h2=h;lab=D.n+': '+D.acc+' hat eine andere Farbe';mag=1-hd_(h,o.h2)/180}
    else if(m=='scale'){const up=rnd()<.5,f=up?MAG.sc[0]:MAG.sc[1];b.s=o.s*f;b.sd=o.sd;lab=D.n+(up?' ist größer':' ist kleiner');mag=1-Math.abs(Math.log(f))/.5;if(!sdFits(b,Bl,Z,b))return null}
    else if(m=='move'){const d=MAG.mv[0]+rnd()*(MAG.mv[1]-MAG.mv[0]);let ok=0;for(let tr=0;tr<8&&!ok;tr++){const sx=rnd()<.5?-1:1,ang=D.sky||D.wall?(rnd()-.5)*2.4:(rnd()-.5)*.5;b.x=o.x+sx*Math.cos(ang)*d;b.y=o.y+Math.sin(ang)*d*(D.sky||D.wall?1:.4);if(b.band&&(b.x<b.band[0]||b.x>b.band[1]||b.y<b.band[2]||b.y>b.band[3]))continue;ok=sdFits(b,Bl,Z,b)&&(b.x>20&&b.x<SDW-20)}if(!ok)return null;lab=D.n+' steht woanders';mag=1-(d-10)/60}
    else if(m=='flip'){b.f=!o.f;lab=D.n+' ist gespiegelt';mag=.6}
    else if(m=='count'){const[lo,hi]=D.nr;b.n=o.n<=lo?o.n+1:o.n>=hi?o.n-1:o.n+(rnd()<.5?-1:1);if(D.re)Object.assign(b,D.re(b));lab=D.n+': '+D.cn+' – Anzahl anders';mag=.2}
    else if(m=='variant'){let v;do{v=Math.floor(rnd()*D.vn)}while(v==o.v);b.v=v;lab=D.n+' '+(D.vl||'hat eine andere Form');mag=.5}
    else if(m=='detail'){b.dt=o.dt?0:1;lab=D.n+': '+D.det+(o.dt?' fehlt':' ist neu');mag=.1}
    else if(m=='tilt'){b.a=(rnd()<.5?-1:1)*MAG.tl;lab=D.n+' steht schief';mag=1-MAG.tl/.5}
    else if(m=='lit'){b.lit=o.lit?0:1;lab=D.n+(D.litl?': '+(o.lit?D.litl[1]:D.litl[0]):': Licht '+(o.lit?'aus':'an'));mag=.3}
    return{lab,mag}};
  const hard=(kind,mag,r,x,y)=>{const B={remove:.26,add:.32,recolor:.2,accent:.46,scale:.4,move:.42,flip:.6,count:.7,variant:.48,detail:.76,tilt:.46,lit:.4}[kind];let nb=0;A.forEach(p=>{if(Math.hypot(p.x-x,p.y-y)<110)nb++});return cl_(B+(1-mag)*.28*(kind=='count'||kind=='detail'?0:1)+cl_((50-r)/60,0,1)*.3+Math.min(.16,nb*.02),.05,1)};
  let guard=0;const gaps=[78,60,44,30];
  while(diffs.length<nd&&guard++<400){const gap=gaps[Math.min(3,Math.floor(guard/40))],cand=[];
    A.forEach((o,i)=>{if(used.has(i))return;const D=T_[o.t],r=RR(o)*o.s,cy=o.y-CY(o)*o.s;if(r<minR&&lvl<2||r<minR*.6)return;if(!nearD(o.x,cy,r,gap))return;mods(o).forEach(m=>cand.push({i,m,s:rnd()-(kc[m]||0)*1.5-(tc[o.t]||0)*.9-qc[(o.x>SDW/2?1:0)+(cy>SDH/2?2:0)]*.7+(lvl==0?Math.min(.8,r/70):0)}))});
    const addOk=KS.includes('add')&&(!(kc.add>=Math.ceil(nd/4))||guard>220);
    if(addOk&&(rnd()<.2||!cand.length)){ /* neues Objekt */
      const ts=T.add.slice().sort(()=>rnd()-.5).sort((a,b)=>(tc[a]||0)-(tc[b]||0));let done=0;for(const t of ts){const D=T_[t],rows=T.spec(mood,rnd).filter(q=>q[0]==t),row=rows[0];if(!row)continue;for(let tr=0;tr<30&&!done;tr++){const x=row[2][0]+rnd()*(row[2][1]-row[2][0]),y=row[3][0]+rnd()*(row[3][1]-row[3][0]),o=sdNew(T,t,x,y,row[4]||{},rnd,mood);o.band=null;const rr=RR(o)*o.s,cy=y-CY(o)*o.s;
          if(rr<minR&&lvl<2||rr<minR*.6)continue;if(!nearD(x,cy,rr,gap))continue;if(!sdFits(o,A.concat(added),Z))continue;added.push(o);diffs.push({x,y:cy,r:Math.max(rr,minR*.8),by:-1,t:0,kind:'add',label:D.n+' ist neu dazugekommen',hd:hard('add',.5,rr,x,y)});kc.add=(kc.add||0)+1;tc[t]=(tc[t]||0)+1;qc[(x>SDW/2?1:0)+(cy>SDH/2?2:0)]++;done=1}if(done)break}
      if(done)continue;if(!cand.length)continue}
    if(!cand.length)continue;cand.sort((a,b)=>b.s-a.s);const pk=cand[Math.floor(rnd()*Math.min(4,cand.length))],res=apply(pk.i,pk.m);if(!res){used.add(pk.i);continue}
    const o=A[pk.i],D=T_[o.t],r=RR(o)*o.s,cy=o.y-CY(o)*o.s;used.add(pk.i);kc[pk.m]=(kc[pk.m]||0)+1;tc[o.t]=(tc[o.t]||0)+1;qc[(o.x>SDW/2?1:0)+(cy>SDH/2?2:0)]++;
    diffs.push({x:o.x,y:cy,r:Math.max(pk.m=='detail'?r*.55:r,minR*.7),by:-1,t:0,kind:pk.m,label:res.lab,hd:hard(pk.m,res.mag,r,o.x,cy)})}
  const a=sdRender(th,seed,mood,A,Z),b=sdRender(th,seed,mood,Bl.concat(added),Z),bad=sdMeasure(a,b,diffs,lvl)+(diffs.length<nd?1:0);
  return{a,b,swap:Math.random()<.5,diffs,src:'Gezeichnet · '+T.n+['',' (Abend)',' (Nacht)'][mood],seed,bad}}
function sdMeasure(a,b,diffs,lvl){const W=SDW,H=SDH,A=a.getContext('2d').getImageData(0,0,W,H).data,B=b.getContext('2d').getImageData(0,0,W,H).data,n=diffs.length,S=diffs.map(()=>({c:0,sx:0,sy:0,px:[]}));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,d=Math.abs(A[k]-B[k])+Math.abs(A[k+1]-B[k+1])+Math.abs(A[k+2]-B[k+2]);if(d<=24)continue;let bj=-1,bv=1e9;
    for(let j=0;j<n;j++){const q=diffs[j],dd=Math.hypot(x-q.x,y-q.y),v=dd/(q.r+25);if(v<bv&&dd<q.r*1.7+90){bv=v;bj=j}}
    if(bj>=0){const s=S[bj];s.c++;s.sx+=x;s.sy+=y;if(s.px.length<8000)s.px.push(x,y)}}
  const mn=[90,40,14][lvl];let bad=0;
  diffs.forEach((q,j)=>{const s=S[j];q.px=s.c;if(s.c<mn){bad++;return}const cx=s.sx/s.c,cy=s.sy/s.c,ds=[];for(let i=0;i<s.px.length;i+=2)ds.push(Math.hypot(s.px[i]-cx,s.px[i+1]-cy));ds.sort((p,r)=>p-r);
    q.x=cx;q.y=cy;q.r=cl_(ds[Math.floor(ds.length*.93)]+6,12,95);q.hd=cl_(q.hd*.78+.22*(1-cl_(Math.log(s.c/25)/Math.log(160),0,1)),.05,1)});
  return bad}
function sdGen(lvl,nd,force){let best=null;for(let i=0;i<8;i++){const r=sdGen1(lvl,nd,force);if(!best||r.bad<best.bad)best=r;if(!r.bad)break}sdMark(best.seed);return best}

/* ===== Welten 1: Wiese, Bauernhof ===== */
const groundG=(g,y0,c0,c1,mood)=>{const L=[1,.88,.4][mood],q=g.createLinearGradient(0,y0,0,SDH);q.addColorStop(0,`hsl(${c0[0]},${c0[1]}%,${c0[2]*L}%)`);q.addColorStop(1,`hsl(${c1[0]},${c1[1]}%,${c1[2]*L}%)`);g.fillStyle=q;g.fillRect(0,y0,SDW,SDH-y0)};
const patches=(g,rn,y0,n,col,a)=>{for(let i=0;i<n;i++){const x=rn()*SDW,y=y0+rn()*(SDH-y0),r=60+rn()*120,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col.replace('A',a));q.addColorStop(1,col.replace('A',0));g.fillStyle=q;g.save();g.translate(x,y);g.scale(1,.32);g.translate(-x,-y);g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}};
const pathG=(g,rn,mood,x0,xt,y1)=>{const L=[1,.9,.42][mood],w=120+rn()*40,s1=(rn()-.5)*200,s2=(rn()-.5)*200;
  const q=g.createLinearGradient(0,y1,0,SDH);q.addColorStop(0,`hsl(38,38%,${74*L}%)`);q.addColorStop(1,`hsl(32,36%,${58*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(x0-w/2,SDH+4);g.bezierCurveTo(x0-w/2+s1,SDH-120,xt-8+s2,y1+80,xt-7,y1);g.lineTo(xt+7,y1);g.bezierCurveTo(xt+8+s2,y1+80,x0+w/2+s1,SDH-120,x0+w/2,SDH+4);g.fill();
  for(let i=0;i<70;i++){const t=Math.pow(rn(),.7),y=y1+t*(SDH-y1),cx=xt+(x0-xt)*t+(s1*Math.sin(t*3.1)*.4),hw=(7+t*(w/2-7))*.8;fe(g,cx+(rn()-.5)*hw*2,y,1+t*2.4,.7+t*1,`hsla(30,20%,${(42+rn()*30)*L}%,.7)`)}
  for(const sd of[-1,1]){g.strokeStyle=`hsla(100,40%,${28*L}%,.35)`;g.lineWidth=2;g.beginPath();g.moveTo(x0+sd*w/2,SDH+4);g.bezierCurveTo(x0+sd*w/2+s1,SDH-120,xt+sd*8+s2,y1+80,xt+sd*7,y1);g.stroke()}};
const pondG=(g,rn,mood,z)=>{const L=[1,.9,.4][mood],q=g.createLinearGradient(0,z.y-z.ry,0,z.y+z.ry);q.addColorStop(0,`hsl(200,60%,${72*L}%)`);q.addColorStop(1,`hsl(206,58%,${40*L}%)`);
  fe(g,z.x,z.y+3,z.rx+6,z.ry+4,`rgba(60,50,30,.35)`);fe(g,z.x,z.y,z.rx,z.ry,q);
  for(let i=0;i<9;i++)fe(g,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,8+rn()*18,1.2,'rgba(255,255,255,.4)');
  fe(g,z.x-z.rx*.25,z.y-z.ry*.35,z.rx*.35,z.ry*.22,'rgba(255,255,255,.22)');
  for(let i=0;i<9;i++){const a=rn()*6.28,x=z.x+Math.cos(a)*z.rx*.98,y=z.y+Math.sin(a)*z.ry*.9;if(Math.sin(a)<-.2||rn()<.4){ln(g,x,y,x+(rn()-.5)*5,y-16-rn()*14,1.6,`hsl(100,40%,${34*L}%)`);if(rn()<.5){fe(g,x,y-22,2,6,`hsl(24,50%,${30*L}%)`)}}}
  for(let i=0;i<3;i++){const x=z.x+(rn()-.5)*z.rx,y=z.y+(rn()-.2)*z.ry*.5;fe(g,x,y,8,3,`hsl(110,50%,${38*L}%)`);if(rn()<.5)fc(g,x+2,y-1,2,'#fff')}};
TH_.meadow={n:'Wiese',hy:300,pm:[.64,1.62],fogk:.6,moods:[0,0,0,0,1,2],add:['flower','mush','bird','bush','rock','cloud','tree'],
 tint:[null,['soft-light','rgba(255,140,60,.45)'],['multiply','rgba(150,165,240,.6)']],
 zones:(rn)=>{const l=rn()<.5;return[{x:l?170+rn()*90:520+rn()*90,y:470+rn()*50,rx:85+rn()*30,ry:17}]},
 bg(g,rn,mood,Z){skyG(g,330,mood,rn);mountains(g,rn,284,74,mood,1);haze(g,210,310,mood,.5);hillsL(g,rn,302,20,138,34,62,1,mood);hillsL(g,rn,324,16,124,42,52,1,mood);
  groundG(g,318,[112,46,56],[104,50,33],mood);patches(g,rn,318,14,'hsla(80,60%,70%,A)',.18);patches(g,rn,318,10,'hsla(120,50%,20%,A)',.14);
  grass(g,rn,318,900,106,50,40,mood);pathG(g,rn,mood,SDW*(.3+rn()*.4),SDW*(.45+rn()*.3),318);pondG(g,rn,mood,Z[0]);grass(g,rn,440,160,110,56,48,mood,1.1)},
 spec(m,rn){const night=m==2;return[
  [night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,210],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,240],{sc:[.8,1.3]}],['balloon',1,[100,680],[160,240],{sc:[.7,1]}]]),
  ['windmill',1,[80,700],[304,322],{ovl:1}],['house',2,[40,730],[330,380],{ovl:.9}],['pine',5,[30,740],[316,392],{grp:3,gr:130,gh:30,ovl:.45}],['tree',6,[30,740],[362,500],{ovl:.35}],
  ['fence',2,[50,700],[430,545],{}],['bush',4,[20,750],[400,548]],['rock',3,[20,750],[420,556]],['flower',16,[20,750],[420,568],{grp:4,gr:70,gh:22,ovl:.3}],['mush',3,[20,750],[440,560],{ovl:.4}]]}};

/* ===== Welten 2: Bauernhof, Strand, Stadt ===== */
const furrows=(g,vx,vy,x0,x1,col1,col2,n,mood,rn,bot=SDH)=>{const L=[1,.88,.4][mood];for(let i=0;i<n;i++){const xa=x0+(x1-x0)*i/n,xb=x0+(x1-x0)*(i+1)/n,q=g.createLinearGradient(0,vy,0,bot);const c=i%2?col1:col2;q.addColorStop(0,`hsl(${c[0]},${c[1]}%,${c[2]*L}%)`);q.addColorStop(1,`hsl(${c[0]},${c[1]}%,${(c[2]-10)*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(vx+(xa-vx)*.06,vy);g.lineTo(vx+(xb-vx)*.06,vy);g.lineTo(xb,bot);g.lineTo(xa,bot);g.closePath();g.fill()}};
TH_.farm={n:'Bauernhof',hy:300,pm:[.55,1.4],fogk:.6,moods:[0,0,0,0,1,2],add:['flower','hay','bird','bush','rock','sheep','cloud'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,330,mood,rn);mountains(g,rn,284,64,mood,0);haze(g,210,310,mood,.5);hillsL(g,rn,304,18,128,34,56,1,mood);hillsL(g,rn,322,14,110,40,48,1,mood);
  groundG(g,318,[104,44,52],[98,48,33],mood);patches(g,rn,318,12,'hsla(80,60%,70%,A)',.16);
  g.save();g.beginPath();g.rect(0,318,SDW,SDH);g.clip();const vx=SDW/2;furrows(g,vx,318,-420,300,[46,62,58],[44,64,50],14,mood,rn);furrows(g,vx,318,470,1190,[100,46,46],[96,50,40],14,mood,rn);g.restore();
  const L=[1,.9,.4][mood],q=g.createLinearGradient(0,330,0,SDH);q.addColorStop(0,`hsl(34,34%,${68*L}%)`);q.addColorStop(1,`hsl(30,34%,${48*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(330,318);g.lineTo(440,318);g.lineTo(SDW+60,SDH);g.lineTo(-60,SDH);g.closePath();g.fill();
  for(let i=0;i<120;i++){const t=Math.pow(rn(),.7),y=318+t*(SDH-318),x=SDW/2+(rn()-.5)*(100+t*820);fe(g,x,y,1+t*2.4,.6+t,`hsla(30,20%,${(36+rn()*36)*L}%,.6)`)}
  grass(g,rn,318,350,104,50,40,mood)},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,210],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,240],{sc:[.8,1.3]}]]),
  ['barn',1,[70,300],[330,372],{ovl:.5}],['silo',1,[330,430],[330,372],{ovl:.5}],['house',1,[470,700],[330,372],{ovl:.5}],['pine',3,[30,740],[316,350],{grp:3,gr:130,gh:20,ovl:.45}],['tree',3,[30,740],[350,430],{ovl:.4}],
  ['cow',3,[40,740],[420,520],{}],['sheep',4,[40,740],[420,540],{grp:2,gr:90,gh:30,ovl:.4}],['tractor',1,[420,700],[450,540],{}],['hay',4,[30,740],[410,556],{ovl:.45}],['fence',3,[40,700],[420,560]],['bush',3,[20,750],[400,556]],['flower',8,[20,750],[430,566],{grp:4,gr:60,gh:20,ovl:.3}],['rock',2,[20,750],[430,560]]]}};
TH_.beach={n:'Strand',hy:400,pm:[.6,1.5],fogk:.35,moods:[0,0,0,0,1,2],add:['starf','crab','ball','bird','shell','sandc','cloud'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,272,mood,rn);const L=[1,.9,.4][mood];
  g.fillStyle=`hsl(210,24%,${56*L}%)`;g.beginPath();const ix=rn()<.5?120+rn()*160:520+rn()*160;g.moveTo(ix-110,274);g.quadraticCurveTo(ix-40,246,ix,254);g.quadraticCurveTo(ix+50,240,ix+120,274);g.fill();haze(g,230,280,mood,.4);
  const sg=g.createLinearGradient(0,270,0,400);sg.addColorStop(0,`hsl(204,62%,${34*L}%)`);sg.addColorStop(.5,`hsl(190,66%,${46*L}%)`);sg.addColorStop(1,`hsl(172,62%,${62*L}%)`);g.fillStyle=sg;g.fillRect(0,270,SDW,134);
  for(let i=0;i<150;i++){const t=Math.pow(rn(),1.2),y=272+t*124,x=rn()*SDW;fe(g,x,y,(4+t*22)*(.5+rn()),.5+t*1.2,`rgba(255,255,255,${.12+rn()*.3})`)}
  const wy=[396,404,412];const sd=g.createLinearGradient(0,386,0,SDH);sd.addColorStop(0,`hsl(40,52%,${72*L}%)`);sd.addColorStop(.12,`hsl(38,46%,${58*L}%)`);sd.addColorStop(.3,`hsl(40,58%,${80*L}%)`);sd.addColorStop(1,`hsl(36,56%,${64*L}%)`);
  g.fillStyle=sd;g.beginPath();g.moveTo(0,SDH);g.lineTo(0,394);for(let x=0;x<=SDW;x+=12)g.lineTo(x,394+Math.sin(x*.016+1)*6+Math.sin(x*.05)*2);g.lineTo(SDW,SDH);g.fill();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.beginPath();for(let x=0;x<=SDW;x+=12){const y=393+Math.sin(x*.016+1)*6+Math.sin(x*.05)*2;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=12){const y=384+Math.sin(x*.02+2)*5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  for(let i=0;i<520;i++){const t=rn(),y=420+t*(SDH-420),x=rn()*SDW;fc(g,x,y,.5+t*1.1,`rgba(${rn()<.5?'150,110,60':'255,250,230'},${.18+rn()*.3})`)}
  for(let i=0;i<9;i++){const y=440+i*16+rn()*6;g.strokeStyle='rgba(150,110,60,.1)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=16)g.lineTo(x,y+Math.sin(x*.03+i)*3);g.stroke()}},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[50,190],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,220],{sc:[.8,1.3]}]]),
  ['sboat',2,[80,700],[296,362],{sm:.9,ovl:.5}],['lighthouse',1,[460,700],[402,416],{sm:.7}],['palm',3,[30,740],[430,540],{ovl:.4}],['umbrella',2,[80,700],[450,540]],['towel',2,[60,720],[480,568]],['sandc',2,[60,720],[470,568],{ovl:.5}],['crab',3,[30,740],[470,570],{ovl:.4}],['starf',2,[30,740],[470,570],{ovl:.4}],['ball',2,[30,740],[460,570],{ovl:.4}],['shell',3,[30,740],[440,570],{ovl:.4}]]}};
TH_.city={n:'Stadt',hy:400,pm:[.92,1.35],fogk:.35,moods:[0,0,0,0,1,2],add:['bird','person','lamp','bush','cloud','car'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,400,mood,rn);const L=[1,.9,.4][mood];
  for(let k=0;k<2;k++){let x=-20;g.fillStyle=`hsl(${214+k*6},${24-k*6}%,${(70-k*10)*L}%)`;while(x<SDW){const w=34+rn()*48,h=(k?60:100)+rn()*(k?80:130);g.fillRect(x,404-h,w,h+10);if(rn()<.4)g.fillRect(x+w*.3,404-h-14,4,14);x+=w+rn()*6}haze(g,404-250+k*60,404,mood,.3+k*.1)}
  const sw=g.createLinearGradient(0,404,0,444);sw.addColorStop(0,`hsl(210,8%,${72*L}%)`);sw.addColorStop(1,`hsl(210,8%,${64*L}%)`);g.fillStyle=sw;g.fillRect(0,404,SDW,40);for(let x=0;x<SDW;x+=48)fr(g,x,404,1,40,'rgba(0,0,0,.08)');fr(g,0,440,SDW,6,`hsl(210,8%,${82*L}%)`);fr(g,0,446,SDW,3,'rgba(0,0,0,.3)');
  const rd=g.createLinearGradient(0,449,0,SDH);rd.addColorStop(0,`hsl(220,8%,${34*L}%)`);rd.addColorStop(1,`hsl(220,8%,${24*L}%)`);g.fillStyle=rd;g.fillRect(0,449,SDW,SDH-449);for(let i=0;i<500;i++)fc(g,rn()*SDW,449+rn()*(SDH-449),.6+rn()*.8,`rgba(255,255,255,${.05+rn()*.1})`);
  for(let x=-20;x<SDW;x+=96)fr(g,x,516,52,6,`hsla(52,90%,70%,${.85})`,2);for(let i=0;i<8;i++)fr(g,500+i*20,462,10,40,'rgba(255,255,255,.55)');
  fr(g,0,SDH-12,SDW,12,`hsl(210,8%,${58*L}%)`)},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,190],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,230],{sc:[.8,1.3]}]]),
  ['build',7,[40,730],[398,412],{ovl:.5,sm:1}],['lamp',3,[60,720],[430,450],{ovl:.5}],['traffic',1,[60,700],[432,448]],['tree',3,[40,730],[430,446],{ovl:.5,j:[.8,.95]}],['bench',1,[60,700],[430,448]],['person',4,[40,730],[424,444],{ovl:.5,j:[.95,1.1]}],['bus',1,[100,680],[520,552],{ovl:.9}],['car',3,[60,700],[470,556],{ovl:.9}]]}};

/* ===== Welten 3: Unterwasser, Weltraum, Zimmer, Winter ===== */
TH_.sea={n:'Unterwasserwelt',hy:420,pm:[.8,1.4],fogk:0,moods:[0],add:['bubble','fish','starf','weed','shell','coral'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const q=g.createLinearGradient(0,0,0,SDH);q.addColorStop(0,'hsl(190,80%,58%)');q.addColorStop(.35,'hsl(200,80%,40%)');q.addColorStop(1,'hsl(220,76%,20%)');g.fillStyle=q;g.fillRect(0,0,SDW,SDH);
  for(let i=0;i<7;i++){const x=40+i*110+rn()*40,w=30+rn()*40,l=g.createLinearGradient(x,0,x-60,SDH*.8);l.addColorStop(0,'rgba(220,255,255,.22)');l.addColorStop(1,'rgba(220,255,255,0)');g.fillStyle=l;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w-120,SDH*.8);g.lineTo(x-140,SDH*.8);g.fill()}
  for(let i=0;i<4;i++){const x=rn()*SDW,h=60+rn()*60,w=100+rn()*120;g.fillStyle='rgba(8,50,90,.45)';g.beginPath();g.moveTo(x-w,SDH);g.quadraticCurveTo(x-w*.3,SDH-h*1.3,x,SDH-h);g.quadraticCurveTo(x+w*.4,SDH-h*1.1,x+w,SDH);g.fill()}
  for(let i=0;i<70;i++){fc(g,rn()*SDW,rn()*SDH*.8,.6+rn()*1.5,`rgba(255,255,255,${.08+rn()*.2})`)}
  const sd=g.createLinearGradient(0,480,0,SDH);sd.addColorStop(0,'hsl(42,48%,62%)');sd.addColorStop(1,'hsl(36,44%,40%)');g.fillStyle=sd;g.beginPath();g.moveTo(0,SDH);for(let x=0;x<=SDW;x+=10)g.lineTo(x,492+Math.sin(x*.012)*14+Math.sin(x*.04)*3);g.lineTo(SDW,SDH);g.fill();
  for(let i=0;i<8;i++){const y=506+i*9;g.strokeStyle='rgba(255,240,200,.12)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=10)g.lineTo(x,y+Math.sin(x*.03+i*2)*3);g.stroke()}
  for(let i=0;i<260;i++)fc(g,rn()*SDW,500+rn()*76,.6+rn()*1.2,`rgba(${rn()<.5?'255,240,200':'110,80,40'},${.2+rn()*.3})`);
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,SDW,8)},
 spec(m,rn){return[['fish',9,[50,720],[90,400],{sc:[.8,1.5],ovl:.7}],['bubble',8,[50,720],[90,420],{sc:[.8,1.6],ovl:.6}],['jelly',2,[80,700],[130,330],{sc:[1,1.5]}],['sub',1,[110,660],[150,300],{sc:[1,1.25]}],['turtle',1,[120,640],[180,360],{sc:[1.05,1.3]}],
  ['coral',4,[30,740],[500,565],{ovl:.4}],['weed',4,[30,740],[500,570],{ovl:.35}],['starf',3,[30,740],[510,570],{ovl:.4}],['chest',1,[120,640],[500,560]],['crab',1,[40,730],[510,570]],['shell',2,[30,740],[510,570],{ovl:.4}],['anchor',1,[100,680],[500,565]]]}};
TH_.space={n:'Weltraum',hy:300,pm:[1,1],fogk:0,moods:[0],add:['star','aster','planet','comet'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const q=g.createLinearGradient(0,0,SDW,SDH);q.addColorStop(0,'hsl(236,70%,6%)');q.addColorStop(1,'hsl(266,60%,12%)');g.fillStyle=q;g.fillRect(0,0,SDW,SDH);
  for(let i=0;i<7;i++){const x=rn()*SDW,y=rn()*SDH,h=200+rn()*140;for(let k=0;k<6;k++){const xx=x+(rn()-.5)*160,yy=y+(rn()-.5)*110,rad=90+rn()*130,r=g.createRadialGradient(xx,yy,0,xx,yy,rad);r.addColorStop(0,`hsla(${h+rn()*30},80%,50%,.15)`);r.addColorStop(1,`hsla(${h},80%,40%,0)`);g.fillStyle=r;g.fillRect(0,0,SDW,SDH)}}
  g.save();g.translate(rn()*SDW,rn()*SDH);g.rotate(rn()*3);for(let i=0;i<4;i++){const r=g.createRadialGradient(0,0,0,0,0,90);r.addColorStop(0,'rgba(255,230,200,.3)');r.addColorStop(1,'rgba(255,230,200,0)');g.fillStyle=r;g.save();g.scale(1,.28);g.rotate(i*.6);g.beginPath();g.arc(0,0,90,0,7);g.fill();g.restore()}g.restore();
  for(let i=0;i<260;i++){const x=rn()*SDW,y=rn()*SDH,s=.4+Math.pow(rn(),3)*2.2;g.fillStyle=`rgba(255,${240+rn()*15|0},${220+rn()*35|0},${.25+rn()*.75})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();if(s>1.9){glow(g,x,y,10,50,60,90,.35);ln(g,x-7,y,x+7,y,.6,'rgba(255,255,255,.5)');ln(g,x,y-7,x,y+7,.6,'rgba(255,255,255,.5)')}}},
 spec(m,rn){return[['planet',3,[70,700],[100,420],{sc:[1,1.7],ovl:.8}],['rocket',2,[80,700],[130,430],{sc:[1,1.4]}],['ufo',1,[100,680],[110,300],{sc:[1,1.3]}],['sat',1,[80,700],[110,400],{sc:[1,1.3]}],['comet',1,[100,700],[90,300],{sc:[1,1.3]}],['astro',1,[80,700],[200,440],{sc:[1,1.35]}],['aster',3,[40,730],[80,520],{sc:[1,1.6]}],['star',9,[30,740],[40,540],{sc:[.9,1.9],ovl:.6}]]}};
TH_.room={n:'Kinderzimmer',hy:400,pm:[1,1.7],fogk:0,moods:[0],add:['ball2','teddy','blocks','plant','toycar','gift'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const wh=[20,200,340,100,48,270][Math.floor(rn()*6)],pat=Math.floor(rn()*3);g.fillStyle=`hsl(${wh},48%,84%)`;g.fillRect(0,0,SDW,SDH);
  if(pat==0)for(let x=0;x<SDW;x+=48){g.fillStyle=`hsla(${wh},48%,74%,.5)`;g.fillRect(x,0,24,400)}else if(pat==1)for(let y=10;y<400;y+=30)for(let x=(y/30%2)*18;x<SDW;x+=36)fc(g,x,y,3.6,`hsla(${wh},40%,98%,.7)`);
  const sh=g.createLinearGradient(0,0,0,400);sh.addColorStop(0,'rgba(0,0,0,.14)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.08)');g.fillStyle=sh;g.fillRect(0,0,SDW,400);
  fr(g,0,386,SDW,16,`hsl(${wh},20%,96%)`);fr(g,0,400,SDW,3,'rgba(0,0,0,.18)');fr(g,0,0,SDW,10,`hsl(${wh},20%,94%)`);
  const fl=g.createLinearGradient(0,403,0,SDH);fl.addColorStop(0,'hsl(30,48%,58%)');fl.addColorStop(1,'hsl(26,48%,38%)');g.fillStyle=fl;g.fillRect(0,403,SDW,SDH-403);
  for(let i=0;i<14;i++){const y=403+Math.pow(i/14,1.3)*(SDH-403);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y,SDW,1.4)}
  for(let r=0;r<14;r++){const y0=403+Math.pow(r/14,1.3)*(SDH-403),y1=403+Math.pow((r+1)/14,1.3)*(SDH-403);for(let k=0;k<3;k++){const x=rn()*SDW;g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x,y0,1.4,y1-y0)}for(let k=0;k<4;k++){g.strokeStyle=`rgba(${rn()<.5?'90,50,20':'255,230,190'},.12)`;g.lineWidth=1;g.beginPath();const y=y0+rn()*(y1-y0),x=rn()*SDW;g.moveTo(x,y);g.lineTo(x+60+rn()*160,y);g.stroke()}}
  const lq=g.createLinearGradient(0,403,0,SDH);lq.addColorStop(0,'rgba(255,240,190,.28)');lq.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=lq;g.beginPath();g.moveTo(240,403);g.lineTo(460,403);g.lineTo(560,SDH);g.lineTo(200,SDH);g.fill()},
 spec(m,rn){return[['window',1,[200,560],[262,280],{sc:[1.3,1.5]}],['poster',3,[60,720],[225,262],{sc:[1.2,1.5],ovl:.8}],['clock',1,[80,700],[110,150],{sc:[1.2,1.5],ovl:.8}],['shelf',2,[60,720],[300,350],{sc:[1.2,1.4],ovl:.8}],
  ['bed',1,[90,300],[470,520],{ovl:.6}],['rug',1,[320,520],[510,545]],['plant',2,[40,730],[430,550]],['lampt',1,[400,720],[430,480]],['teddy',2,[300,720],[470,555],{ovl:.5}],['blocks',2,[300,720],[470,558],{ovl:.5}],['ball2',2,[300,720],[480,562],{ovl:.5}],['toycar',1,[300,720],[480,560]]]}};
TH_.winter={n:'Winterlandschaft',hy:300,pm:[.52,1.42],fogk:.5,moods:[0,0,1,2],add:['bird','rock','bush','gift','pine','cloud'],
 tint:[null,['soft-light','rgba(255,150,100,.4)'],['multiply','rgba(140,160,240,.6)']],zones:(rn)=>{const l=rn()<.5;return[{x:l?190+rn()*80:500+rn()*80,y:480+rn()*40,rx:90+rn()*30,ry:18}]},
 bg(g,rn,mood,Z){const L=[1,.9,.5][mood];skyG(g,320,mood,rn);
  if(mood==0){const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'hsl(212,50%,72%)');q.addColorStop(1,'hsl(205,50%,94%)');g.fillStyle=q;g.fillRect(0,0,SDW,320)}
  mountains(g,rn,286,80,mood,1);haze(g,200,310,mood,.5);
  hillsL(g,rn,304,18,214,30,90,0,mood);hillsL(g,rn,326,15,210,36,86,0,mood);
  const gq=g.createLinearGradient(0,320,0,SDH);gq.addColorStop(0,`hsl(210,40%,${92*L}%)`);gq.addColorStop(1,`hsl(214,38%,${80*L}%)`);g.fillStyle=gq;g.fillRect(0,320,SDW,SDH-320);
  for(let i=0;i<16;i++){const x=rn()*SDW,y=330+rn()*240,r=40+rn()*110;fe(g,x,y+8,r,r*.14,`hsla(220,50%,60%,${.12+rn()*.1*L})`);fe(g,x-6,y,r,r*.12,'rgba(255,255,255,.55)')}
  const z=Z[0],iq=g.createLinearGradient(0,z.y-z.ry,0,z.y+z.ry);iq.addColorStop(0,`hsl(195,60%,${80*L}%)`);iq.addColorStop(1,`hsl(205,56%,${58*L}%)`);fe(g,z.x,z.y+3,z.rx+7,z.ry+4,'rgba(255,255,255,.9)');fe(g,z.x,z.y,z.rx,z.ry,iq);for(let i=0;i<7;i++)ln(g,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,1,'rgba(255,255,255,.55)');fe(g,z.x-z.rx*.3,z.y-z.ry*.3,z.rx*.3,z.ry*.2,'rgba(255,255,255,.5)');
  for(let i=0;i<260;i++)fc(g,rn()*SDW,322+rn()*254,.5+rn()*1.1,`rgba(255,255,255,${.3+rn()*.5})`);
  for(let i=0;i<70;i++){const x=rn()*SDW,y=rn()*SDH*.95,s=1+rn()*2.2;fc(g,x,y,s,`rgba(255,255,255,${mood==2?.7:.8})`);if(s>2.4)glow(g,x,y,8,200,40,90,.3)}},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,200],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',2,[60,720],[90,230],{sc:[.8,1.2]}]]),
  ['house',2,[40,730],[318,376],{ovl:.5}],['pine',8,[30,740],[316,420],{grp:3,gr:130,gh:30,ovl:.4}],['lamp',1,[60,700],[390,470],{}],['snowman',2,[60,720],[420,520]],['sled',1,[60,720],[450,540]],['person',2,[60,720],[430,540]],['bush',3,[20,750],[400,556]],['rock',3,[20,750],[420,556]],['gift',2,[40,740],[440,560],{ovl:.5}]]}};

return sdGen})();
async function sdFetchImage(){const order=Math.random()<.6?[sdPicsum,sdWiki]:[sdWiki,sdPicsum];
  try{return await sdTimeout((async()=>{for(const f of order){try{const r=await f();if(r)return r}catch(e){}}return null})(),22000)||null}catch(e){return null}}
function sdProc(){const key='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);sdMark(key);return{canvas:sdScene(key),key,src:'gemalt (offline)'}}
/* Unterschiede einbauen */
function sdPatch(ag,src,sx,sy,dx,dy,r,mod){const s=Math.ceil(r*2),t=sdMk(s,s),tg=t.getContext('2d');tg.drawImage(src,sx-r,sy-r,s,s,0,0,s,s);if(mod)mod(tg,s);tg.globalCompositeOperation='destination-in';const m=tg.createRadialGradient(r,r,r*.6,r,r,r);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');tg.fillStyle=m;tg.fillRect(0,0,s,s);ag.drawImage(t,dx-r,dy-r)}
function sdApply(type,ag,og,x,y,r,lvl,W,H){const hue=Math.random()*360,al=[.92,.78,.55][lvl];
  if(type=='shape'){const k=Math.random()*4|0,col=`hsl(${hue},90%,55%)`;ag.save();ag.translate(x,y);ag.shadowColor='#0007';ag.shadowBlur=8;ag.shadowOffsetY=3;ag.fillStyle=col;ag.strokeStyle='#fff';ag.lineWidth=3;ag.beginPath();
    if(k==0)ag.arc(0,0,r*.7,0,7);else if(k==1)for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.34:r*.78;ag.lineTo(Math.cos(a)*q,Math.sin(a)*q)}else if(k==2)ag.rect(-r*.6,-r*.6,r*1.2,r*1.2);else{ag.moveTo(0,-r*.7);ag.lineTo(r*.7,r*.6);ag.lineTo(-r*.7,r*.6)}
    ag.closePath();ag.fill();ag.stroke();ag.restore()}
  else if(type=='tint')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{tg.globalCompositeOperation='color';tg.globalAlpha=al;tg.fillStyle=`hsl(${hue},95%,52%)`;tg.fillRect(0,0,s,s);tg.globalAlpha=1;tg.globalCompositeOperation='source-over'});
  else if(type=='dark'||type=='bright')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{tg.globalAlpha=[.5,.38,.26][lvl];tg.fillStyle=type=='dark'?'#000':'#fff';tg.fillRect(0,0,s,s);tg.globalAlpha=1});
  else if(type=='clone'){let sx,sy,n=0;do{sx=r+10+Math.random()*(W-2*r-20);sy=r+10+Math.random()*(H-2*r-20)}while(Math.hypot(sx-x,sy-y)<r*2.6&&++n<40);sdPatch(ag,og,sx,sy,x,y,r)}
  else if(type=='flip')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{const c2=sdMk(s,s);c2.getContext('2d').drawImage(tg.canvas,0,0);tg.clearRect(0,0,s,s);tg.save();tg.scale(-1,1);tg.drawImage(c2,-s,0);tg.restore()});
  else if(type=='shift')sdPatch(ag,og,x,y,x+r*.55,y+r*.35,r*.9)}
function sdPair(src,lvl,nd){const og=src,alt=sdMk(SDW,SDH),ag=alt.getContext('2d');ag.drawImage(og,0,0);
  const rr=[[44,58],[30,42],[20,30]][lvl],types=[['shape','tint','clone','dark'],['shape','tint','clone','dark','bright','shift'],['tint','clone','flip','shape','shift','bright']][lvl],diffs=[];
  for(let i=0;i<nd;i++){for(let n=0;n<80;n++){const r=rr[0]+Math.random()*(rr[1]-rr[0]),x=r+30+Math.random()*(SDW-2*r-60),y=r+30+Math.random()*(SDH-2*r-60);if(diffs.some(o=>Math.hypot(o.x-x,o.y-y)<r+o.r+70))continue;
      const type=types[Math.random()*types.length|0];sdApply(type,ag,og,x,y,r,lvl,SDW,SDH);diffs.push({x,y,r,by:-1,t:0,type});break}}
  return{a:og,b:alt,swap:Math.random()<.5,diffs}}
const spot=()=>{
  const rounds={3:2,5:3,7:4}[S.t]||3,lvl=cl(DI(),0,2),nd=Math.round(LV([4,6,8])),tlim=Math.round(LV([80,68,56])),pMiss=LV([.26,.17,.1]);
  const sc=[0,0],kc=[[200,300],[600,300]],kb=[0,0],locks=[0,0],fx=[];const labs=[];const bot={tg:null,t:0,need:9,wt:0,cx:600,cy:300,wx:600,wy:300};
  let ri=0,phase='load',pair=null,src='',tl=tlim,rev=0,spin=0,nextP=null,fnd=[0,0];
  const IY=104,IS=.5,IX=[8,408];
  const gen1=()=>{const p=sdGen(lvl,nd);return{pair:p,src:p.src}};
  const want=()=>(navigator.onLine===false||Math.random()<.85)?Promise.resolve().then(gen1):sdFetchImage().then(r=>r?{img:r,src:r.src}:gen1());
  const begin=r=>{pair=r.pair||sdPair(r.img.canvas,lvl,nd);src=r.src;labs.length=0;phase='play';tl=tlim;fnd=[0,0];bot.tg=null;bot.t=-rnd(1,2.5);bot.cx=600;bot.cy=300;bot.wt=0;if(ri+1<rounds&&!window.NOFIN)nextP=want()};
  if(window.NOFIN){pair=sdGen(1,6);phase='play'}
  else{want().then(r=>{if(phase=='load')begin(r)})}
  const left=()=>pair.diffs.filter(d=>d.by<0);
  const endRound=()=>{phase='reveal';rev=left().length?5:3.2;snd(left().length?330:880,.2,'triangle')};
  const claim=(h,d)=>{d.by=h;d.t=0;sc[h]++;fnd[h]++;const col=h?R:B,px=IX[0]+d.x*IS,py=IY+d.y*IS;fx.push({x:px,y:py,txt:'+1',t:.9,col});fx.push({x:IX[1]+d.x*IS,y:py,txt:'',t:.9,col,ring:1});spark(px,py,col,14);spark(IX[1]+d.x*IS,py,col,14);if(d.label)labs.push({x:IX[1]+d.x*IS,y:py,txt:d.label,t:2.2,col});snd(760+fnd[h]*40,.09);if(!left().length)endRound()};
  const tap=(h,x,y)=>{if(phase!='play'||locks[h]>0)return;let ix=x<400?0:1;const lx=(x-IX[ix])/IS,ly=(y-IY)/IS;if(lx<0||lx>SDW||ly<0||ly>SDH)return;
    let best=null,bd=1e9;for(const d of left()){const v=Math.hypot(lx-d.x,ly-d.y);if(v<=d.r+26&&v<bd){bd=v;best=d}}
    if(best)claim(h,best);else{locks[h]=1.1;fx.push({x,y,txt:'',t:.5,col:'#ff4d4d',miss:1});snd(160,.08,'sawtooth')}};
  return{dbg:()=>({pair,phase,sc,src,ri}),key(k){const j=S.cpu?0:1;if(k=='Space')tap(0,kc[0][0],kc[0][1]);if(k=='Enter')tap(j,kc[j][0],kc[j][1])},
    click(x,y,h){if(S.cpu&&h==1)return;tap(S.cpu?0:h,x,y)},
    update(dt){spin+=dt;fx.forEach(f=>f.t-=dt);labs.forEach(l=>l.t-=dt);for(let i=labs.length-1;i>=0;i--)if(labs[i].t<=0)labs.splice(i,1);for(let i=fx.length-1;i>=0;i--)if(fx[i].t<=0)fx.splice(i,1);locks[0]=Math.max(0,locks[0]-dt);locks[1]=Math.max(0,locks[1]-dt);
      if(phase=='load'||!pair)return;pair.diffs.forEach(d=>d.t+=dt);
      for(let i=0;i<2;i++){if(i&&S.cpu)continue;const a=kx(i),b=ky(i);if(a||b){kc[i][0]=cl(kc[i][0]+a*340*dt,8,792);kc[i][1]=cl(kc[i][1]+b*340*dt,IY,IY+288);kb[i]=now()}}
      if(phase=='play'){tl-=dt;if(tl<=0){tl=0;endRound();return}
        if(S.cpu){const l=left();if(l.length){
          if(!bot.tg||bot.tg.by>=0){let bw=-1;l.forEach(d=>{const w=Math.pow(1.25-(d.hd??.5),2)*(.55+Math.random());if(w>bw){bw=w;bot.tg=d}});bot.t=Math.max(0,bot.t)*.3;bot.need=(LV([7,5,3.6])+LV([17,13,10])*(bot.tg.hd??.5))*rnd(.75,1.35)*(1+.04*fnd[1])}
          bot.t+=dt;const pr=cl(bot.t/bot.need,0,1);bot.wt-=dt;
          if(bot.wt<=0){bot.wt=rnd(.7,1.6)*(1-pr*.5);const ix=Math.random()<.5?0:1,k=Math.pow(pr,1.6),rx=Math.random()*SDW,ry=Math.random()*SDH;bot.wx=IX[ix]+((1-k)*rx+k*(bot.tg.x+(Math.random()-.5)*44*(1-pr)))*IS;bot.wy=IY+((1-k)*ry+k*(bot.tg.y+(Math.random()-.5)*44*(1-pr)))*IS}
          const ddx=bot.wx-bot.cx,ddy=bot.wy-bot.cy,dl=Math.hypot(ddx,ddy)||1,sp=Math.min(dl,300*dt*(1+pr));bot.cx+=ddx/dl*sp;bot.cy+=ddy/dl*sp;
          if(bot.t>=bot.need&&locks[1]<=0){if(Math.random()<pMiss){const mx=IX[1]+Math.random()*SDW*IS,my=IY+Math.random()*SDH*IS;locks[1]=1.1;fx.push({x:mx,y:my,txt:'',t:.5,col:'#ff4d4d',miss:1});snd(160,.06,'sawtooth');bot.t=bot.need*.55}else{claim(1,bot.tg);bot.tg=null;bot.t=0}}}}}
      else if(phase=='reveal'){rev-=dt;if(rev<=0){if(ri+1>=rounds){fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0);return}ri++;phase='load';pair=null;const go=r=>{if(phase=='load')begin(r)};(nextP||want()).then(go);nextP=null}}},
    draw(){bg('#10142a','#1b2147');c.textAlign='center';
      if(!pair){c.save();c.translate(400,270);c.strokeStyle='#ffffff30';c.lineWidth=6;c.beginPath();c.arc(0,0,34,0,7);c.stroke();c.strokeStyle='#22d3ee';c.beginPath();c.arc(0,0,34,spin*5,spin*5+1.6);c.stroke();c.restore();textAt('Bilder werden geladen …',400,348,20,'#cfd6ff');textAt('Bild '+(ri+1)+' von '+rounds,400,376,14,'#8a93c8');hud(sc[0],sc[1],'Fehlersuche');return}
      const imgs=pair.swap?[pair.b,pair.a]:[pair.a,pair.b];
      [0,1].forEach(i=>{const x=IX[i];c.save();gl(i?R:B,14);rr(x-3,IY-3,SDW*IS+6,SDH*IS+6,10,(i?R:B)+'55');ng();c.beginPath();c.roundRect(x,IY,SDW*IS,SDH*IS,7);c.clip();c.drawImage(imgs[i],x,IY,SDW*IS,SDH*IS);
        pair.diffs.forEach(d=>{const px=x+d.x*IS,py=IY+d.y*IS,rd=d.r*IS+6;if(d.by>=0){const col=d.by?R:B,k=Math.min(1,d.t/.35),e=1-Math.pow(1-k,3);c.strokeStyle=col;c.lineWidth=4;c.globalAlpha=.95;c.beginPath();c.arc(px,py,rd*(1.5-.5*e),0,7);c.stroke();c.fillStyle=col+'33';c.fill();c.globalAlpha=1}
          else if(phase=='reveal'){c.setLineDash([6,5]);c.strokeStyle='#fff';c.lineWidth=3;c.globalAlpha=.55+.4*Math.sin(spin*7);c.beginPath();c.arc(px,py,rd,0,7);c.stroke();c.setLineDash([]);c.globalAlpha=1}});c.restore()});
      fx.forEach(f=>{c.globalAlpha=Math.min(1,f.t*2);if(f.ring){c.strokeStyle=f.col;c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,10+(.9-f.t)*50,0,7);c.stroke()}else if(f.miss){c.strokeStyle=f.col;c.lineWidth=5;c.beginPath();c.moveTo(f.x-9,f.y-9);c.lineTo(f.x+9,f.y+9);c.moveTo(f.x+9,f.y-9);c.lineTo(f.x-9,f.y+9);c.stroke()}else{c.font='bold 26px system-ui';c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-(.9-f.t)*34)}c.globalAlpha=1});
      const pill=(txt,x,y,col,al)=>{c.font='bold 12px system-ui';const w=c.measureText(txt).width+16;x=cl(x,w/2+4,796-w/2);c.globalAlpha=al;rr(x-w/2,y-11,w,22,11,'#0b1030e6');c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,y-11,w,22,11);c.stroke();c.fillStyle='#fff';c.textAlign='center';c.fillText(txt,x,y+4.5);c.globalAlpha=1};
      labs.slice(-3).reverse().forEach((l,k)=>pill(l.txt,IX[1]+SDW*IS/2,IY+SDH*IS-20-k*28,l.col,Math.min(1,l.t*2)*(1-k*.25)));
      if(phase=='reveal'&&pair)pair.diffs.forEach(d=>{if(d.by<0&&d.label)pill(d.label,IX[1]+d.x*IS,IY+d.y*IS+d.r*IS+22,'#fff',.95)});
      [0,1].forEach(i=>{if(now()-kb[i]<3000&&!(i&&S.cpu)){const x=kc[i][0],y=kc[i][1];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,14,0,7);c.moveTo(x-22,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+22,y);c.moveTo(x,y-22);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+22);c.stroke()}});
      if(S.cpu&&phase=='play'){const x=bot.cx,y=bot.cy;c.save();c.globalAlpha=.7;c.strokeStyle=R;c.lineWidth=2;c.beginPath();c.arc(x,y,13,0,7);c.moveTo(x-20,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+20,y);c.moveTo(x,y-20);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+20);c.stroke();c.restore()}
      [0,1].forEach(i=>{if(locks[i]>0){const x=IX[i];rr(x,IY,SDW*IS,SDH*IS,7,'#ff000026');rr(x+20,IY+SDH*IS-18,(SDW*IS-40)*locks[i]/1.1,6,3,'#ff6b6b')}});
      rr(250,78,300,8,4,'#0008');rr(250,78,300*Math.max(0,tl/tlim),8,4,tl<10?'#ff6b6b':'#22d3ee');
      const n=pair.diffs.length,sp=26,x0=400-(n-1)*sp/2;pair.diffs.forEach((d,i)=>{const x=x0+i*sp;c.beginPath();c.arc(x,424,9,0,7);c.fillStyle=d.by<0?'#ffffff1c':d.by?R:B;c.fill();c.strokeStyle='#ffffff55';c.lineWidth=2;c.stroke()});
      textAt(phase=='reveal'?(left().length?'Zeit abgelaufen – weiß markierte Unterschiede hast du verpasst':'Alle Unterschiede gefunden!'):'Wer einen Unterschied zuerst antippt, bekommt den Punkt · Fehlklick sperrt kurz',400,452,13,'#aab3e6');
      textAt('Bildquelle: '+src,400,471,10,'#6f78ad');
      hud(sc[0],sc[1],'Bild '+(ri+1)+'/'+rounds+' · '+(fnd[0]+fnd[1])+'/'+n+' gefunden · '+Math.ceil(tl)+' s')}}};
RULES.spot='Zwei gezeichnete Bilder sehen fast gleich aus, doch es sind echte Fehler eingebaut: Ein Gegenstand fehlt, ist neu dazugekommen, hat eine andere Farbe, Größe oder Form, steht woanders, ist gespiegelt oder schief, hat ein anderes Detail (z. B. Schornstein, Schleife, Flagge), eine andere Teilfarbe (z. B. Dach, Schal, Streifen) oder eine andere Anzahl (Fenster, Strahlen, Streifen). Auch Licht an/aus oder ein anderes Motiv, eine andere Uhrzeit oder Ampelfarbe kommen vor. Je nach Schwierigkeit gibt es 4, 6 oder 8 Fehler, auf Schwer sind sie klein und unauffällig. Tippe einen Fehler an: Wer ihn zuerst trifft, bekommt den Punkt und sieht, was anders war. Ein Fehlklick sperrt dich kurz. Es gibt 8 Welten (Wiese, Bauernhof, Strand, Stadt, Unterwasser, Weltraum, Kinderzimmer, Winter) teils mit Tag, Abend und Nacht, jedes Bild entsteht neu und erscheint nur ein einziges Mal. Der Computergegner sucht sichtbar mit einem roten Fadenkreuz und braucht für schwere Fehler länger. Manchmal kommt auch ein Foto aus dem Internet. Ziel 3 / 5 / 7 = 2 / 3 / 4 Bilder. Wer am Ende mehr Fehler gefunden hat, gewinnt. Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2).';
GAMES.push({id:'spot',n:'Fehlersuche',ic:'🔍',d:'Finde die Unterschiede in zwei Bildern schneller als dein Gegner.',cat:'Puzzle',mk:spot,h:'Unterschiede antippen/klicken · Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
/* ===== Spinner War ===== */
const spinner=()=>{const G=Math.ceil(S.t/2),s=[0,0],cx=W/2,cy=262,RR_=26;let p,w,out,ot,rad,tm,pickups=[],spawnIn=2;
const rs=()=>{p=[{x:cx-110,y:cy,vx:0,vy:0,sp:1,a:0},{x:cx+110,y:cy,vx:0,vy:0,sp:1,a:0}];w=1.5;out=-1;ot=0;rad=200;tm=0;pickups=[];spawnIn=2;p.forEach(q=>{q.buff=null;q.buffTime=0})};rs();
return{update(dt){if(w>0)w-=dt;else{tm+=dt;rad=Math.max(125,200-tm*2.6);spawnIn-=dt;if(spawnIn<=0&&out<0){const a=rnd(0,Math.PI*2),r=rnd(25,rad-55);pickups.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,type:Math.floor(rnd(0,3)),life:7});spawnIn=rnd(4,6)}pickups.forEach(u=>u.life-=dt);pickups=pickups.filter(u=>u.life>0)}
for(let i=0;i<2;i++){const q=p[i],o=p[1-i];q.buffTime=Math.max(0,q.buffTime-dt);if(!q.buffTime)q.buff=null;for(const u of pickups)if(w<=0&&u.life>0&&Math.hypot(q.x-u.x,q.y-u.y)<RR_+14){q.buff=u.type;q.buffTime=4.5;u.life=0;spark(u.x,u.y,['#fbbf24','#a78bfa','#4ade80'][u.type],20);snd(880,.12)}let dx=0,dy=0;
if(w<=0&&out!=i){
if(i&&S.cpu){const k=LV([.55,.8,1]),d0=Math.hypot(q.x-cx,q.y-cy),d1=Math.hypot(o.x-q.x,o.y-q.y);
if(q.rest){if(q.sp>=LV([.8,.9,.95])||d1<95||d0>rad-60)q.rest=0}else if(q.sp<LV([.55,.5,.45])&&d1>130&&d0<rad-80&&!(pickups.some(u=>u.life>0&&Math.hypot(u.x-q.x,u.y-q.y)<110)))q.rest=1;
if(d0>rad-55){dx=cx-q.x;dy=cy-q.y}else if(q.rest){dx=dy=0}else if(q.buff===null&&pickups.some(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]))){const u=pickups.find(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]));dx=u.x-q.x;dy=u.y-q.y;q.pu=1}else if(q.sp<.3&&d1>150){dx=dy=0}else{const od=Math.hypot(o.x-cx,o.y-cy)||1;dx=o.x+(o.x-cx)/od*28-q.x;dy=o.y+(o.y-cy)/od*28-q.y}
const l=Math.hypot(dx,dy);if(l>1){const kk=q.pu?k*.7:k;dx=dx/l*kk;dy=dy/l*kk}else dx=dy=0;q.pu=0;if(DI()==0&&Math.sin(tm*1.7+1)>.7){dx*=-.4;dy*=-.4}}
else{dx=kx(i);dy=ky(i);for(const id in PT){const u=PT[id];if(!S.cpu&&(i?u.x0<400:u.x0>=400))continue;const jx=u.x-u.x0,jy=u.y-u.y0,jl=Math.hypot(jx,jy);if(jl>10){const k=Math.min(1,jl/60);dx+=jx/jl*k;dy+=jy/jl*k}}const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}}}
const mg=Math.hypot(dx,dy);q.sp=cl(q.sp+(mg<.15?.12:-.05*mg)*dt-.03*dt,0,1);
if(q.buff===2)q.sp=cl(q.sp+dt*.55,0,1);const ctl=(.4+.6*q.sp)*(q.buff===0?1.55:1);if(q.sp<.2&&w<=0){dx+=Math.sin(tm*9+i*3)*.7;dy+=Math.cos(tm*7+i)*.7}
q.vx+=dx*620*ctl*dt;q.vy+=dy*620*ctl*dt;const f=Math.exp(-1.7*dt);q.vx*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=(2+q.sp*14)*dt*(i?-1:1)}
const a=p[0],b=p[1],ex=b.x-a.x,ey=b.y-a.y,d=Math.hypot(ex,ey);
if(d<RR_*2&&d>0){const nx=ex/d,ny=ey/d,ov=RR_*2-d,ma=(1+a.sp*1.2)*(a.buff===1?2:1),mb=(1+b.sp*1.2)*(b.buff===1?2:1);a.x-=nx*ov*mb/(ma+mb);a.y-=ny*ov*mb/(ma+mb);b.x+=nx*ov*ma/(ma+mb);b.y+=ny*ov*ma/(ma+mb);const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
if(vr<0){const j=-2.1*vr/(1/ma+1/mb);a.vx-=j*nx/ma;a.vy-=j*ny/ma;b.vx+=j*nx/mb;b.vy+=j*ny/mb;const ls=Math.min(.12,-vr/3200);a.sp=Math.max(0,a.sp-ls*(.5+b.sp*.5));b.sp=Math.max(0,b.sp-ls*(.5+a.sp*.5));snd(200+b.sp*300,.06);spark((a.x+b.x)/2,(a.y+b.y)/2,'#67e8f9',10)}}
if(out<0){for(let i=0;i<2;i++)if(Math.hypot(p[i].x-cx,p[i].y-cy)>rad){out=i;ot=1.1;snd(200,.3,'sawtooth');break}}
else{ot-=dt;if(ot<=0){const wn=1-out;s[wn]++;if(s[wn]>=G)fin(wn+1);else rs()}}},
draw(){bg('#05060f','#0b1030');c.textAlign='center';const g=c.createRadialGradient(cx,cy,10,cx,cy,rad);g.addColorStop(0,'#1e2a5c');g.addColorStop(1,'#0f1738');
c.fillStyle='#0006';c.beginPath();c.arc(cx+6,cy+12,rad+8,0,7);c.fill();gl('#22d3ee',22);c.fillStyle=g;c.beginPath();c.arc(cx,cy,rad,0,7);c.fill();c.strokeStyle='#22d3ee';c.lineWidth=5;c.stroke();ng();
c.strokeStyle='#22d3ee33';c.lineWidth=2;for(let r=40;r<rad;r+=40){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}for(let k=0;k<8;k++){const a=k*Math.PI/4+tm*.1;c.beginPath();c.moveTo(cx+Math.cos(a)*20,cy+Math.sin(a)*20);c.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);c.stroke()}
pickups.filter(u=>u.life>0).forEach(u=>{const co=['#fbbf24','#a78bfa','#4ade80'][u.type];circ(u.x,u.y,18+Math.sin(tm*5)*2,co);c.font='bold 19px system-ui';c.fillStyle='#0b1030';c.fillText(['↯','◆','+'][u.type],u.x,u.y+7)});
p.forEach((q,i)=>{if(q.buff!==null){c.strokeStyle=['#fbbf24','#a78bfa','#4ade80'][q.buff];c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,34,-Math.PI/2,-Math.PI/2+Math.PI*2*q.buffTime/4.5);c.stroke()}const k=out==i?Math.max(0,ot/1.1):1,r=RR_*k,col=i?R:B;circ(q.x+4,q.y+8,r,'#0006');gl(col,14+q.sp*14);circ(q.x,q.y,r,col);ng();c.save();c.translate(q.x,q.y);c.rotate(q.a);c.strokeStyle='#e2e8f0';c.lineWidth=5*k;for(let n=0;n<6;n++){c.beginPath();c.arc(0,0,r*.92,n*1.047,n*1.047+.55);c.stroke()}c.restore();circ(q.x,q.y,r*.55,'#0f172a');circ(q.x,q.y,r*.3,col);circ(q.x-r*.12,q.y-r*.12,r*.1,'#fff9')});
[0,1].forEach(i=>{const x=i?560:40;rr(x,80,200,10,5,'#0008');rr(x,80,200*p[i].sp,10,5,i?R:B);c.font='11px system-ui';c.fillStyle='#fff9';c.textAlign='left';c.fillText(p[i].buff===null?'Spin':['Turbo','Panzer','Spin-Regeneration'][p[i].buff]+' · '+p[i].buffTime.toFixed(1)+' s',x,76);c.textAlign='center'});
for(const id in PT){const u=PT[id];c.strokeStyle='#ffffff55';c.lineWidth=3;c.beginPath();c.arc(u.x0,u.y0,50,0,7);c.stroke();const jx=u.x-u.x0,jy=u.y-u.y0,l=Math.hypot(jx,jy)||1,k=Math.min(1,50/l);circ(u.x0+jx*k,u.y0+jy*k,18,'#ffffff55')}
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#67e8f9';c.fillText(Math.ceil(w*2),cx,cy+28)}
hud(s[0],s[1],'Erster mit '+G+' Siegen · Stillstehen lädt Spin auf, Bewegen kostet Spin')}}};
RULES.spinner='Zwei Kreisel in einer schrumpfenden Arena. Dein Spin gibt Wucht, Masse und Kontrolle: Er sinkt mit der Zeit und beim Fahren, lädt sich aber auf, wenn du ruhig stehst. Wer die Arena verlässt, verliert die Runde. Sammle Upgrades: Gelb = Turbo, Violett = doppelte Masse, Grün = Spin-Regeneration. Jeder Buff hält 4,5 Sekunden.';
GAMES.push({id:'spinner',n:'Spinner War',ic:'🌀',d:'Kreisel-Duell mit Spin-Energie.',cat:'Arcade',mk:spinner,h:'Spieler 1: WASD · Spieler 2: Pfeiltasten · Touch: Finger auf der eigenen Seite ziehen (Joystick)'});
/* ===== Color Clash ===== */
const clash=()=>{
  const N=7,CELL=48,X=54,Y=110,COL=['#ef766c','#f6c85c','#67c99c','#65b9ed','#ae91e8'],LT=['#ffa59c','#ffe59a','#a0f0c8','#9bdcff','#d6bfff'],MARK=['●','◆','▲','■','✦'],sc=[0,0],moves=[0,0],limit=S.t*2,Z=S.anim?1:.35;
  let board=[],turn=0,selected=-1,hint=-1,phase=0,clearing=[],combo=0,message='Stein antippen, dann einen Nachbarn.',aiTime=.8,done=false,elapsed=0,gesture=null,pt=0,pend=null,lastSw=null,lsT=9,turnT=9,shake=0,aiPick=null,burst=false,initDrop=false,shown=[0,0];
  const NN=N*N,fy=Array(NN).fill(0),vy=Array(NN).fill(0),sq=Array(NN).fill(0),tw=Array(NN).fill(null),pops=[];
  const px=i=>X+i%N*CELL,py=i=>Y+(i/N|0)*CELL,adj=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))===1;
  const matches=b=>{const marked=new Set();for(let axis=0;axis<2;axis++)for(let line=0;line<N;line++){let start=0;while(start<N){let end=start+1,idx=axis?start*N+line:line*N+start;while(end<N&&b[axis?end*N+line:line*N+end]===b[idx])end++;if(end-start>=3&&b[idx]>=0){for(let n=start;n<end;n++)marked.add(axis?n*N+line:line*N+n);if(end-start>=4)for(let n=0;n<N;n++)marked.add(axis?n*N+line:line*N+n)}start=end}}return[...marked]};
  const options=()=>{const result=[];for(let i=0;i<N*N;i++)for(const j of[i%N<N-1?i+1:-1,i+N<N*N?i+N:-1]){if(j<0)continue;const b=board.slice();[b[i],b[j]]=[b[j],b[i]];const m=matches(b);if(m.length)result.push({i,j,value:m.length+m.filter(k=>b[k]===mission()).length*.6})}return result};
  const mission=()=>Math.floor((moves[0]+moves[1])/2)%5;
  const refillBoard=()=>{for(let tries=0;tries<100;tries++){board=[];for(let i=0;i<N*N;i++){let choices=[0,1,2,3,4];if(i%N>1&&board[i-1]===board[i-2])choices=choices.filter(v=>v!==board[i-1]);if(i>=N*2&&board[i-N]===board[i-N*2])choices=choices.filter(v=>v!==board[i-N]);board.push(choices[Math.floor(Math.random()*choices.length)])}if(options().length)return}};
  /* Das ganze Feld faellt von oben ein (Spielstart / neues Feld) */
  const dropIn=()=>{refillBoard();for(let i=0;i<NN;i++){fy[i]=S.anim?-(N+1)*CELL-(i%N)*26:0;vy[i]=0;tw[i]=null}phase=3;initDrop=true;selected=-1;hint=-1};
  dropIn();
  let activeMission=mission();
  const beginClear=m=>{clearing=m;phase=2;pt=0;burst=false;combo++;const bonus=m.filter(i=>board[i]===activeMission).length,gain=(m.length*10+bonus*10)*combo;sc[turn]+=gain;message=combo>1?'KASKADE ×'+combo+'!':m.length>=7?'REIHEN-BLAST!':'MATCH!';snd(430+combo*120,.12);
    let cx=0,cy=0;m.forEach(i=>{cx+=px(i)+24;cy+=py(i)+24});pops.push({x:cx/m.length,y:cy/m.length,t:0,txt:'+'+gain,big:combo>1||m.length>=7,combo,col:LT[board[m[0]]]})};
  const resolve=()=>{clearing.forEach(i=>board[i]=-1);for(let x=0;x<N;x++){const col=[];for(let y=N-1;y>=0;y--)if(board[y*N+x]>=0)col.push([board[y*N+x],y]);const cnt=N-col.length;for(let y=N-1;y>=0;y--){const k=N-1-y,idx=y*N+x;if(k<col.length){board[idx]=col[k][0];fy[idx]=(col[k][1]-y)*CELL}else{board[idx]=Math.floor(rnd(0,5));fy[idx]=-cnt*CELL}vy[idx]=0;if(!S.anim)fy[idx]=0}}clearing=[];phase=3};
  const swap=(i,j)=>{if(phase||done||!adj(i,j))return;const b=board.slice();[b[i],b[j]]=[b[j],b[i]];const m=matches(b),dx=px(j)-px(i),dy=py(j)-py(i);lastSw=[i,j];lsT=0;hint=-1;pt=0;
    if(!m.length){tw[i]={x:dx*.55,y:dy*.55,t:0,d:.3*Z,k:'bad'};tw[j]={x:-dx*.55,y:-dy*.55,t:0,d:.3*Z,k:'bad'};pend={bad:1,j};phase=1;message='Kein Treffer – mindestens drei gleiche verbinden.';snd(180,.08);return}
    board=b;tw[i]={x:dx,y:dy,t:0,d:.24*Z,k:'in'};tw[j]={x:-dx,y:-dy,t:0,d:.24*Z,k:'in'};selected=-1;combo=0;activeMission=mission();pend={m};phase=1;snd(520,.05)};
  const endTurn=()=>{moves[turn]++;turn=1-turn;turnT=0;aiTime=.8;aiPick=null;message='Stein antippen, dann einen Nachbarn.';if(moves[0]>=limit&&moves[1]>=limit){done=true;LS=[sc[0],sc[1]];window.RX='Match-3 · ';fin(sc[0]>sc[1]?1:sc[1]>sc[0]?2:0);return}if(!options().length){dropIn();message='Keine Züge mehr · neues Feld!'}};
  const index=(x,y)=>{const a=Math.floor((x-X)/CELL),b=Math.floor((y-Y)/CELL);return a>=0&&a<N&&b>=0&&b<N?b*N+a:-1};
  const human=()=>!phase&&!done&&!(S.cpu&&turn===1);
  const E=u=>{u=Math.max(0,Math.min(1,u));const a=u-1;return 1+2.2*a*a*a+1.2*a*a};
  const off=i=>{const w=tw[i];if(!w)return[0,0];const u=Math.min(1,w.t/w.d);if(w.k=='bad'){const b=Math.sin(Math.PI*u);return[w.x*b,w.y*b]}const p=E(u);return[w.x*(1-p),w.y*(1-p)]};
  const tile=(x,y,v,sx=1,sy=1,a=1,glow=0,flash=0,mis=0)=>{const w=CELL-6;c.save();c.globalAlpha=a;c.translate(x+24,y+24);c.scale(sx,sy);if(glow&&S.anim){c.shadowColor=COL[v];c.shadowBlur=glow}const g=c.createLinearGradient(0,-w/2,0,w/2);g.addColorStop(0,LT[v]);g.addColorStop(1,COL[v]);c.fillStyle=g;c.beginPath();c.roundRect(-w/2,-w/2,w,w,11);c.fill();c.shadowBlur=0;
    c.strokeStyle='#00000030';c.lineWidth=2;c.beginPath();c.roundRect(-w/2+1,-w/2+1,w-2,w-2,10);c.stroke();rr(-w/2+5,-w/2+4,w-10,w*.36,8,'#ffffff3a');textAt(MARK[v],0,8,24,'#172338');
    if(mis){c.strokeStyle='#ffffffaa';c.lineWidth=2;c.globalAlpha=a*(.25+.2*Math.sin(elapsed*4));c.beginPath();c.roundRect(-w/2+3,-w/2+3,w-6,w-6,9);c.stroke()}
    if(flash>0){c.globalAlpha=Math.min(1,flash)*.8*a;rr(-w/2,-w/2,w,w,11,'#fff')}c.restore()};
  const ring=(i,col,al,grow=0,dash=0,lw=3)=>{c.save();c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=lw;if(dash)c.setLineDash([6,5]);c.beginPath();c.roundRect(px(i)+1-grow,py(i)+1-grow,CELL-2+grow*2,CELL-2+grow*2,12);c.stroke();c.restore()};
  return{first(f){turn=f},who(){return phase||done?9:turn},click(x,y){if(!human())return;const i=index(x,y);if(i<0)return;if(selected===i){selected=-1;return}if(selected>=0&&adj(selected,i))swap(selected,i);else selected=i},
    dragStart(x,y){if(human())gesture={i:index(x,y),x,y}},dragEnd(x,y){if(gesture&&human()&&Math.hypot(x-gesture.x,y-gesture.y)>22){const j=index(x,y);if(j>=0&&gesture.i>=0)swap(gesture.i,j)}gesture=null},dragCancel(){gesture=null},
    key(k){if(!human())return;if(selected<0)selected=24;const d={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,ArrowUp:-N,KeyW:-N,ArrowDown:N,KeyS:N}[k];if(d){const j=selected+d;if(j>=0&&j<N*N&&adj(selected,j)){if(K.Space||K.Enter)swap(selected,j);else selected=j}}},
    update(dt){elapsed+=dt;lsT+=dt;turnT+=dt;shake=Math.max(0,shake-dt*2.5);
      for(let i=0;i<NN;i++){const w=tw[i];if(w){w.t+=dt;if(w.t>=w.d)tw[i]=null}if(sq[i]>0)sq[i]=Math.max(0,sq[i]-dt*.6);if(fy[i]!==0||vy[i]!==0){vy[i]=Math.min(vy[i]+2400*dt,1500);fy[i]+=vy[i]*dt;if(fy[i]>=0){if(vy[i]>380){sq[i]=.13;vy[i]=-vy[i]*.2}else vy[i]=0;fy[i]=0}}}
      for(let k=pops.length-1;k>=0;k--){pops[k].t+=dt;if(pops[k].t>1.2)pops.splice(k,1)}
      [0,1].forEach(p=>{shown[p]+=(sc[p]-shown[p])*Math.min(1,dt*9);if(Math.abs(sc[p]-shown[p])<.5)shown[p]=sc[p]});
      if(done)return;
      if(phase==1){pt+=dt;if(pt>=(pend.bad?.3*Z:.24*Z)){if(pend.bad){phase=0;selected=pend.j}else beginClear(pend.m)}return}
      if(phase==2){pt+=dt;const T=.42*Z;if(!burst&&pt>=.12*Z){burst=true;clearing.forEach(i=>spark(px(i)+24,py(i)+24,COL[board[i]],7));if(combo>1||clearing.length>=7)shake=.5}if(pt>=T)resolve();return}
      if(phase==3){for(let i=0;i<NN;i++)if(fy[i]!==0||vy[i]!==0||tw[i])return;if(initDrop){initDrop=false;phase=0;return}const m=matches(board);if(m.length)beginClear(m);else{phase=0;endTurn()}return}
      if(S.cpu&&turn===1){aiTime-=dt;
        if(!aiPick&&aiTime<=.6){const opts=options().sort((a,b)=>b.value-a.value),o=opts[DI()===0?Math.floor(rnd(0,opts.length)):0];if(o){aiPick=o;selected=o.i;snd(380,.04)}else{dropIn();aiTime=.8}}
        if(aiPick){if(aiTime<=.3)hint=aiPick.j;if(aiTime<=0){const o=aiPick;aiPick=null;hint=-1;selected=-1;swap(o.i,o.j)}}}},
    draw(){bg('#171c31','#292443');c.save();if(shake>0&&S.anim)c.translate(rnd(-1,1)*shake*7,rnd(-1,1)*shake*7);
      const tc=turn?R:B,live=!phase&&!done;rr(42,98,360,360,18,'#ffffff0c');
      c.save();c.globalAlpha=live?.55+.3*Math.sin(elapsed*4):.3;c.strokeStyle=tc;c.lineWidth=3;c.beginPath();c.roundRect(41,97,362,362,19);c.stroke();c.restore();
      c.save();c.beginPath();c.roundRect(42,98,360,360,18);c.clip();
      const mis=activeMission,T=.42*Z,order=[];
      for(let i=0;i<NN;i++)if(i!==selected)order.push(i);if(selected>=0)order.push(selected);
      order.sort((a,b)=>((tw[a]?1:0)-(tw[b]?1:0))||0);
      if(selected>=0&&human()){for(const j of[selected-1,selected+1,selected-N,selected+N])if(j>=0&&j<NN&&adj(selected,j))ring(j,'#ffffff',.3+.25*Math.sin(elapsed*7),0,1,2)}
      for(const i of order){const v=board[i];if(v<0)continue;let x=px(i),y=py(i)+fy[i],sx=1,sy=1,a=1,glow=0,fl=0;const[ox,oy]=off(i);x+=ox;y+=oy;
        if(sq[i]>0){sx=1+sq[i];sy=1-sq[i];y+=(1-sy)*CELL*.4}
        if(clearing.includes(i)){const u=Math.min(1,pt/T);if(u<.3){const q=u/.3;sx=sy=1+.22*q;fl=q;glow=16}else{const q=(u-.3)/.7;sx=sy=1.22*Math.pow(1-q,1.4);a=1-q*q;fl=1-q*.6;glow=16}}
        else if(i===selected){sx=sy=1.1+.03*Math.sin(elapsed*8);glow=20;y-=3}
        else if(tw[i])glow=14;
        tile(x,y,v,sx,sy,a,glow,fl,v===mis&&!clearing.includes(i));
        if(tw[i]&&tw[i].k=='bad'){const u=tw[i].t/tw[i].d;c.save();c.globalAlpha=Math.sin(Math.PI*u)*.55;rr(x+3,y+3,CELL-6,CELL-6,11,'#ff3b3b');c.restore()}}
      if(selected>=0&&human()){ring(selected,'#fff',.9,2+Math.sin(elapsed*8)*1.5,0,3)}
      if(hint>=0){ring(hint,tc,.9,2+Math.sin(elapsed*12)*2,1,3)}
      if(lastSw&&lsT<.7&&phase&&phase<3){const al=1-lsT/.7;lastSw.forEach(i=>ring(i,'#fff',al*.9,3*(1-al)+1,0,3))}
      c.restore();
      pops.forEach(p=>{const u=p.t/1.2,s=(p.big?1.5:1)*(u<.15?.6+u/.15*.6:1.2-.2*Math.min(1,(u-.15)*3));c.save();c.globalAlpha=Math.min(1,(1-u)*2);c.translate(p.x,p.y-u*46);c.scale(s,s);c.lineWidth=5;c.strokeStyle='#172338';c.font='800 24px system-ui';c.textAlign='center';c.strokeText(p.txt,0,0);c.fillStyle=p.col;c.fillText(p.txt,0,0);if(p.combo>1){c.font='800 14px system-ui';c.strokeText('KASKADE ×'+p.combo,0,18);c.fillStyle='#fff';c.fillText('KASKADE ×'+p.combo,0,18)}c.restore()});
      c.restore();
      const tp=turnT<.35?1+.18*Math.sin(turnT/.35*Math.PI):1;c.save();c.translate(594,168);c.scale(tp,tp);textAt((turn?n2():n1)+' ist dran',0,0,21,tc);c.restore();
      rr(560,176,68,4,2,tc+'aa');
      textAt('COLOR CLASH',594,132,26,'#f8eee5','800');rr(450,191,288,93,15,'#ffffff0c');textAt('FARBAUFTRAG · DOPPELTE PUNKTE',594,216,12,'#c3b9db');c.save();c.shadowColor=COL[mission()];c.shadowBlur=S.anim?10+6*Math.sin(elapsed*4):0;circ(548,250,18,COL[mission()]);c.restore();textAt(MARK[mission()],548,257,20,'#172338');textAt('Kombos planen',643,255,17);
      textAt('3 verbinden → Punkte',594,316,16,'#d1d5e6');textAt('4 verbinden → ganze Reihe',594,345,16,'#d1d5e6');textAt('Kaskaden → Multiplikator',594,374,16,'#d1d5e6');
      c.save();c.globalAlpha=message.startsWith('Kein')?.6+.4*Math.sin(elapsed*14):1;textAt(message,594,421,13,message.startsWith('Kein')?'#ff8a80':'#f6c85c');c.restore();
      hud(Math.round(shown[0]),Math.round(shown[1]),'Zug '+Math.min(moves[turn]+1,limit)+' / '+limit+' · Tauschen, kombinieren, Kaskaden auslösen');
    }
  };
};
RULES.clash='Tausche zwei benachbarte Steine und bilde mindestens drei gleiche Farben. Vierer-Reihen sprengen die ganze Reihe oder Spalte. Fallende Steine können Kaskaden mit Multiplikator auslösen. Die Auftragsfarbe zählt doppelt und wechselt nach je zwei Zügen. Beide haben Ziel × 2 gültige Züge; die meisten Punkte gewinnen. Ungültige Tausche kosten keinen Zug.';
GAMES.push({id:'clash',n:'Color Clash',ic:'🎨',d:'Match-3-Duell mit Kaskaden und Farbaufträgen.',cat:'Puzzle',mk:clash,h:'Zwei Nachbarsteine antippen oder einen Stein auf seinen Nachbarn wischen · Tastatur: Pfeile/WASD wählen; Leertaste/Enter halten + Richtung tauscht'});

/* ===== Memory Duel ===== */
const memory=()=>{const SY=['🦊','🐙','🦋','🍓','🌵','🚀','🎸','🍄','🐳','🌈','🍩','🦉','🐢','🎲','🌻','🍋','⚡','🔔'],PC=['#fb923c','#38bdf8','#a78bfa','#f87171','#4ade80','#facc15','#f472b6','#2dd4bf','#818cf8','#fb7185','#fbbf24','#34d399','#c084fc','#60a5fa','#f97316','#a3e635','#e879f9','#fde047'],nm=i=>i?n2():n1;
const NC=S.t<4?16:S.t<6?24:36,cols=NC==16?4:6,rows=NC/cols,cell=Math.min((W-80)/cols,(H-110)/rows)|0,gx=(W-cols*cell)/2,gy=84+(H-100-rows*cell)/2;
const cards=[];for(let i=0;i<NC/2;i++)cards.push({s:i,f:0,up:0,own:-1},{s:i,f:0,up:0,own:-1});for(let i=cards.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[cards[i],cards[j]]=[cards[j],cards[i]]}
const sc=[0,0],known={};let turn=0,open=[],wait=0,aiT=1,found=0;
const flip=i=>{const k=cards[i];if(k.up||k.own>=0||open.length>1)return;k.up=1;open.push(i);snd(520,.05);if(Math.random()<LV([.3,.55,.8]))known[i]=k.s;{const fg=LV([.34,.24,.15])*(1+(NC-16)/40);for(const j in known)if(+j!=i&&!open.includes(+j)&&Math.random()<fg)delete known[j]}if(open.length==2)wait=cards[open[0]].s==cards[open[1]].s?.6:1.1};
const resolve=()=>{const[a,b]=open;if(cards[a].s==cards[b].s){cards[a].own=cards[b].own=turn;sc[turn]++;found++;snd(800,.25,'triangle');[a,b].forEach(i=>spark(gx+(i%cols)*cell+cell/2,gy+Math.floor(i/cols)*cell+cell/2,turn?R:B,14));delete known[a];delete known[b];open=[];aiT=.8;if(found==NC/2)setTimeout(()=>{if(cur===api&&!over)fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},500)}else{cards[a].up=cards[b].up=0;turn=1-turn;snd(200,.15);open=[];aiT=.8}};
const aiPick=()=>{const free=cards.map((k,i)=>i).filter(i=>!cards[i].up&&cards[i].own<0);if(!free.length)return;let pick=-1;
if(Math.random()<LV([.3,.15,.06]))pick=free[Math.random()*free.length|0];
else if(!open.length){const kn=Object.keys(known).map(Number).filter(i=>free.includes(i));for(const i of kn)for(const j of kn)if(i<j&&known[i]==known[j])pick=i;if(pick<0){const un=free.filter(i=>!(i in known)),pl=un.length?un:free;pick=pl[Math.random()*pl.length|0]}}
else{const f=open[0],m=Object.keys(known).map(Number).find(i=>i!=f&&free.includes(i)&&known[i]==cards[f].s);if(m!=null)pick=m;else{const un=free.filter(i=>i!=f&&!(i in known)),pl=un.length?un:free.filter(i=>i!=f);pick=pl[Math.random()*pl.length|0]}}
flip(pick)};
const api={first(f){turn=f},who(){return turn},click(x,y){if(open.length>1||(S.cpu&&turn==1))return;const c0=Math.floor((x-gx)/cell),r0=Math.floor((y-gy)/cell);if(c0>=0&&c0<cols&&r0>=0&&r0<rows)flip(r0*cols+c0)},
update(dt){cards.forEach(k=>{const t=k.up?1:0;k.f+=Math.sign(t-k.f)*Math.min(Math.abs(t-k.f),dt*5)});
if(open.length==2){wait-=dt;if(wait<=0)resolve();return}
if(S.cpu&&turn==1){aiT-=dt;if(aiT<=0){aiPick();aiT=.7+rnd(0,.3)}}},
draw(){bg('#20103a','#0e0a20');const col=turn?R:B;gl(col,26);c.strokeStyle=col+'aa';c.lineWidth=3;c.beginPath();c.roundRect(gx-10,gy-8,cols*cell+20,rows*cell+16,22);c.stroke();ng();
cards.forEach((k,i)=>{const x=gx+(i%cols)*cell+cell/2,y=gy+Math.floor(i/cols)*cell+cell/2,w2=cell-10,sx=Math.abs(Math.cos(k.f*Math.PI));c.save();c.translate(x,y);c.scale(Math.max(.02,sx),1);
if(k.f>.5){c.globalAlpha=k.own>=0?.88:1;rr(-w2/2,-w2/2,w2,w2,12,'#fffbeb');c.lineWidth=5;c.strokeStyle=k.own>=0?(k.own?R:B):PC[k.s];c.beginPath();c.roundRect(-w2/2,-w2/2,w2,w2,12);c.stroke();c.font=((w2*.55)|0)+'px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';c.fillStyle='#000';c.fillText(SY[k.s],0,w2*.2)}
else{const g=c.createLinearGradient(-w2/2,-w2/2,w2/2,w2/2);g.addColorStop(0,'#6366f1');g.addColorStop(1,'#3730a3');c.fillStyle=g;c.beginPath();c.roundRect(-w2/2,-w2/2,w2,w2,12);c.fill();c.strokeStyle='#fbbf24aa';c.lineWidth=2;c.beginPath();c.roundRect(-w2/2+6,-w2/2+6,w2-12,w2-12,8);c.stroke();c.font='bold '+((w2*.4)|0)+'px system-ui';c.fillStyle='#fbbf24cc';c.fillText('✦',0,w2*.14)}
c.restore()});
hud(sc[0],sc[1],nm(turn)+' ist dran · Paare '+found+'/'+NC/2)}};return api};
RULES.memory='Decke abwechselnd zwei Karten auf. Ein Paar gibt einen Punkt und noch einen Zug, sonst wird verdeckt und der andere ist dran. Wer mehr Paare findet, gewinnt. Ziel 3 / 5 / 7 = 16 / 24 / 36 Karten.';
GAMES.push({id:'memory',n:'Memory Duel',ic:'🃏',d:'Finde mehr Paare als dein Gegner.',cat:'Puzzle',mk:memory,h:'Karte antippen oder anklicken – abwechselnd, wer ein Paar findet, bleibt am Zug · Ziel 3 / 5 / 7 wählt 16 / 24 / 36 Karten'});
/* ===== Sudoku ===== */
const SUDO=(()=>{
 const U=[];for(let r=0;r<9;r++){const a=[];for(let k=0;k<9;k++)a.push(r*9+k);U.push(a)}
 for(let k=0;k<9;k++){const a=[];for(let r=0;r<9;r++)a.push(r*9+k);U.push(a)}
 for(let b=0;b<9;b++){const a=[],r0=b-b%3,c0=b%3*3;for(let i=0;i<3;i++)for(let j=0;j<3;j++)a.push((r0+i)*9+c0+j);U.push(a)}
 const P=[];for(let i=0;i<81;i++){const s=new Set();for(const u of U)if(u.includes(i))for(const j of u)if(j!=i)s.add(j);P.push([...s])}
 const pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},dg=m=>32-Math.clz32(m&-m);
 const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const cands=g=>{const m=new Int16Array(81);for(let i=0;i<81;i++)if(!g[i]){let x=511;for(const p of P[i])if(g[p])x&=~(1<<(g[p]-1));m[i]=x}return m};
 const fill=g=>{let bi=-1,bm=0,bc=10;for(let i=0;i<81;i++)if(!g[i]){let x=511;for(const p of P[i])if(g[p])x&=~(1<<(g[p]-1));const n=pc(x);if(n<bc){bc=n;bi=i;bm=x;if(n<2)break}}if(bi<0)return true;if(!bc)return false;const ds=[];for(let d=1;d<10;d++)if(bm&(1<<(d-1)))ds.push(d);sh(ds);for(const d of ds){g[bi]=d;if(fill(g))return true}g[bi]=0;return false};
 /* sichere Züge: Naked Singles (ein Kandidat im Feld) und Hidden Singles (Ziffer passt in der Zeile/Spalte/dem Block nur in ein Feld) */
 const sure=(g,cm)=>{const o=new Map();
  for(let i=0;i<81;i++)if(!g[i]&&pc(cm[i])==1)o.set(i,{i,d:dg(cm[i]),h:0});
  for(const u of U)for(let d=1;d<10;d++){const b=1<<(d-1);let n=0,w=-1;for(const i of u)if(!g[i]&&cm[i]&b){n++;w=i;if(n>1)break}if(n==1&&!o.has(w))o.set(w,{i:w,d,h:1})}
  return[...o.values()]};
 const solves=g0=>{const g=Int8Array.from(g0);for(;;){const cm=cands(g);let e=0;for(let i=0;i<81;i++)if(!g[i]){e++;if(!cm[i])return false}if(!e)return true;const s=sure(g,cm);if(!s.length)return false;for(const m of s)g[m.i]=m.d}};
 /* Rätsel: punktsymmetrisch, eindeutig lösbar und ganz ohne Raten (nur Singles) – E = gewünschte Zahl leerer Felder */
 const make=E=>{let best=null;
  for(let t=0;t<12;t++){const sol=new Int8Array(81);fill(sol);const pz=Int8Array.from(sol);let rem=0;
   for(const i of sh([...Array(41).keys()])){if(rem>=E)break;const j=80-i,a=pz[i],b=pz[j];pz[i]=0;pz[j]=0;if(solves(pz))rem+=i==j?1:2;else{pz[i]=a;pz[j]=b}}
   if(!best||rem>best.rem)best={sol,pz,rem};if(rem>=E)break}
  return best};
 return{U,P,pc,dg,sh,cands,sure,make}})();
const sudoku=()=>{const{U,P,pc,cands,sure,make}=SUDO,nm=i=>i?n2():n1,CO=i=>i?R:B,INK='#1b1a17',PAPER='#fffdf5';
const solo=isSolo(),NE=solo?LI([34,42,50]):({3:30,5:40,7:50}[S.t]||40),pz=make(NE),sol=pz.sol,g=Int8Array.from(pz.pz),giv=Int8Array.from(pz.pz),own=new Int8Array(81).fill(-1),pop=new Float32Array(81);
const sc=[0,0],mis=[0,0];let pt=0,turn=0,sel=-1,hd=0,bad=null,ai=null,aiT=1.4,notes=0,fl=[],done=0,tt=0,cm=cands(g),th=!!window.NOFIN;
const left=()=>{let n=0;for(let i=0;i<81;i++)if(!g[i])n++;return n},cnt=d=>{let n=0;for(let i=0;i<81;i++)if(g[i]==d)n++;return n};
const pencil=new Int16Array(81);
const recalc=()=>{cm=cands(g)};
/* Layout: Querformat 800x480, Hochformat 480x800 (nur lokal) */
const lay=()=>{const por=V.por&&!ON;
 if(por){const cs=48,bx=24,by=170,pw=43.5,gp=5,py=by+cs*9+22,pad=[];for(let d=1;d<10;d++)pad.push({d,x:bx+(d-1)*(pw+gp),y:py,w:pw,h:66});
  return{por,cs,bx,by,pad,note:{x:bx,y:py+84,w:176,h:44},cards:[{x:84,y:46,w:154,h:84},{x:242,y:46,w:154,h:84}],PW:480,PH:800}}
 const cs=47,bx=189,by=28,pad=[];for(let d=1;d<10;d++)pad.push({d,x:628+((d-1)%3)*54,y:150+Math.floor((d-1)/3)*64,w:48,h:58});
 return{por,cs,bx,by,pad,note:{x:628,y:352,w:156,h:44},cards:[{x:16,y:34,w:156,h:96},{x:16,y:146,w:156,h:96}],PW:800,PH:480}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const cellXY=(i,L)=>[L.bx+(i%9)*L.cs+L.cs/2,L.by+Math.floor(i/9)*L.cs+L.cs/2];
const endTurn=()=>{sel=-1;hd=0;ai=null;if(solo)return;turn=1-turn;aiT=LV([2.8,1.9,1.1])+rnd(0,.8)};
const finish=()=>{done=1;sel=-1;hd=0;setTimeout(()=>{if(cur!==api||over)return;if(solo){const secs=Math.round(pt),bonus=Math.max(0,Math.round((NE*8-secs)/4));finSolo(Math.max(0,sc[0])+bonus,'Zeit '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')+' · Fehler '+mis[0]+' · Zeitbonus '+bonus)}else fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},1000)};
const place=(i,d)=>{if(done||bad||g[i]||d<1||d>9)return;const L=lay(),[x,y]=cellXY(i,L),col=CO(turn),k=pc(cm[i]);
 if(d==sol[i]){g[i]=d;pencil[i]=0;for(const p of P[i])pencil[p]&=~(1<<(d-1));own[i]=turn;pop[i]=1;sc[turn]+=k;recalc();fl.push({x,y,txt:'+'+k,col,t:1.2});spark(x,y,col,10);snd(560+k*40,.12,'triangle');setTimeout(()=>snd(840,.1,'triangle'),70);
  if(!left())finish();else endTurn()}
 else{mis[turn]++;sc[turn]-=2;bad={i,d,t:1,who:turn};fl.push({x,y,txt:'−2',col:'#dc2626',t:1.2});snd(150,.3,'sawtooth');sel=i}};
const press=d=>{if(done||bad)return;if(sel>=0&&!g[sel]){if(notes){pencil[sel]^=1<<(d-1);snd(500,.03)}else place(sel,d)}else if(cnt(d)<9){hd=hd==d?0:d;snd(500,.03)}};
const pick=i=>{if(done||bad)return;sel=i;hd=g[i]||0;snd(420,.03)};
/* Computer-Gegner: wählt sichere Züge (Naked/Hidden Singles), je nach Stufe mit Fehlgriffen und unterschiedlich geschickter Feldwahl */
const aiPick=()=>{const em=[];for(let i=0;i<81;i++)if(!g[i])em.push(i);if(!em.length)return null;
 const ss=sure(g,cm).map(m=>({i:m.i,d:sol[m.i],k:pc(cm[m.i])}));
 if(!ss.length||Math.random()<LV([.2,.09,.025])){const hard=em.filter(i=>pc(cm[i])<=3),pl=hard.length?hard:em,i=pl[Math.random()*pl.length|0],ds=[];for(let d=1;d<10;d++)if(cm[i]&(1<<(d-1)))ds.push(d);return{i,d:ds[Math.random()*ds.length|0]||1+(Math.random()*9|0)}}
 ss.sort((a,b)=>b.k-a.k);const r=Math.random(),n=ss.length,q=LV([.0,.55,.9]);
 /* schwer: fast immer das wertvollste Feld, einfach: eher zufällig */
 const idx=r<q?Math.min(n-1,Math.floor(Math.random()*Math.min(2,n))):Math.floor(Math.random()*n);return ss[idx]};
const mv=k=>{if(sel<0){sel=lastSel();hd=g[sel]||0;return}let r=Math.floor(sel/9),c0=sel%9;if(k=='L')c0=(c0+8)%9;if(k=='R')c0=(c0+1)%9;if(k=='U')r=(r+8)%9;if(k=='D')r=(r+1)%9;sel=r*9+c0;hd=g[sel]||0};
const lastSel=()=>{for(let i=0;i<81;i++)if(!g[i])return i;return 40};
const first=f=>{turn=f;aiT=1.5};
const api={first,who(){return turn},
 click(x,y){if(done||bad||(S.cpu&&turn==1))return;const L=lay();
  if(x>=L.bx&&x<L.bx+L.cs*9&&y>=L.by&&y<L.by+L.cs*9){pick(Math.floor((y-L.by)/L.cs)*9+Math.floor((x-L.bx)/L.cs));return}
  for(const b of L.pad)if(hit(b,x,y)){if(cnt(b.d)<9)press(b.d);return}
  if(hit(L.note,x,y)){notes=1-notes;snd(480,.04)}},
 key(k){if(done||bad||(S.cpu&&turn==1))return;let m=/^(?:Digit|Numpad)([1-9])$/.exec(k);if(m){if(cnt(+m[1])<9)press(+m[1]);return}
  if(k=='ArrowLeft'||k=='KeyA')mv('L');else if(k=='ArrowRight'||k=='KeyD')mv('R');else if(k=='ArrowUp'||k=='KeyW')mv('U');else if(k=='ArrowDown'||k=='KeyS')mv('D');
  else if(k=='Escape'||k=='Backspace'||k=='Delete'){sel=-1;hd=0}else if(k=='KeyN'){notes=1-notes}},
 update(dt){tt+=dt;if(!idle&&!done)pt+=dt;if(!window.NOFIN&&!ON&&!!V.por!=wantPor())setView();
  for(let i=0;i<81;i++)if(pop[i]>0)pop[i]=Math.max(0,pop[i]-dt*4);
  fl=fl.filter(f=>(f.t-=dt)>0);
  if(bad){bad.t-=dt;if(bad.t<=0){bad=null;endTurn()}return}
  if(done)return;
  if(S.cpu&&turn==1){aiT-=dt;if(aiT<=0){if(!ai){ai=aiPick();if(!ai)return;sel=ai.i;hd=0;aiT=.55}else{const a=ai;ai=null;place(a.i,a.d)}}}},
 draw(){const L=lay(),{por,cs,bx,by}=L,col=CO(turn);bg('#f6eed9','#e4d8ba');LS=solo?[Math.max(0,sc[0]),0]:[sc[0],sc[1]];
  c.save();if(th&&!por)c.translate(-86,0);c.textAlign='center';c.textBaseline='middle';
  const bw=cs*9,sh=(x,y,w,h,r,f)=>{rr(x+4,y+4,w,h,r,INK);rr(x,y,w,h,r,f)};
  /* Brett */
  sh(bx-8,by-8,bw+16,bw+16,12,PAPER);
  const sp=new Set();if(sel>=0){const r0=Math.floor(sel/9),c0=sel%9;for(let i=0;i<81;i++)if(Math.floor(i/9)==r0||i%9==c0||(Math.floor(Math.floor(i/9)/3)==Math.floor(r0/3)&&Math.floor(i%9/3)==Math.floor(c0/3)))sp.add(i)}
  for(let i=0;i<81;i++){const r=Math.floor(i/9),q=i%9,x=bx+q*cs,y=by+r*cs;
   c.fillStyle=((Math.floor(r/3)+Math.floor(q/3))&1)?'#f6efd9':PAPER;c.fillRect(x,y,cs,cs);
   if(own[i]>=0){c.fillStyle=CO(own[i])+'1c';c.fillRect(x,y,cs,cs)}
   if(sp.has(i)){c.fillStyle=col+'1f';c.fillRect(x,y,cs,cs)}
   if(hd&&g[i]==hd){c.fillStyle='#fbbf2477';c.fillRect(x,y,cs,cs)}
   if(i==sel){c.fillStyle=col+'44';c.fillRect(x,y,cs,cs)}
   if(bad&&bad.i==i){c.fillStyle='#ef444466';c.fillRect(x,y,cs,cs)}}
  c.strokeStyle='#cdbf9b';c.lineWidth=1;c.beginPath();for(let k=1;k<9;k++){if(k%3==0)continue;c.moveTo(bx+k*cs,by);c.lineTo(bx+k*cs,by+bw);c.moveTo(bx,by+k*cs);c.lineTo(bx+bw,by+k*cs)}c.stroke();
  c.strokeStyle=INK;c.lineWidth=3;c.beginPath();for(let k=0;k<=9;k+=3){c.moveTo(bx+k*cs,by);c.lineTo(bx+k*cs,by+bw);c.moveTo(bx,by+k*cs);c.lineTo(bx+bw,by+k*cs)}c.stroke();
  if(sel>=0){const x=bx+(sel%9)*cs,y=by+Math.floor(sel/9)*cs;gl(col,10);c.strokeStyle=col;c.lineWidth=3.5;c.strokeRect(x+2,y+2,cs-4,cs-4);ng()}
  /* Ziffern und Notizen */
  for(let i=0;i<81;i++){const x=bx+(i%9)*cs+cs/2,y=by+Math.floor(i/9)*cs+cs/2;
   if(bad&&bad.i==i){const sx=Math.sin(tt*60)*3*bad.t;c.font='bold '+(cs*.62|0)+'px system-ui';c.fillStyle='#dc2626';c.fillText(bad.d,x+sx,y+2);continue}
   if(g[i]){const pp=pop[i],s=1+pp*.45;c.save();c.translate(x,y+2);c.scale(s,s);c.font='bold '+(cs*.62|0)+'px system-ui';c.fillStyle=giv[i]?INK:CO(own[i]);if(!giv[i]){gl(CO(own[i]),pp*18)}c.fillText(g[i],0,0);ng();c.restore()}
   else if(pencil[i]){const m=pencil[i];c.font=(cs*.23|0)+'px system-ui';for(let d=1;d<10;d++)if(m&(1<<(d-1))){const hl=hd==d;c.fillStyle=hl?col:'#8f866c';if(hl)c.font='bold '+(cs*.27|0)+'px system-ui';c.fillText(d,x+((d-1)%3-1)*cs*.27,y+(Math.floor((d-1)/3)-1)*cs*.27+1);if(hl)c.font=(cs*.23|0)+'px system-ui'}}}
  /* Ziffernblock */
  for(const b of L.pad){const n=cnt(b.d),dead=n>=9,act=hd==b.d;c.globalAlpha=dead?.3:1;sh(b.x,b.y,b.w,b.h,10,act?'#fde68a':PAPER);
   c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.stroke();
   c.font='bold '+(por?28:30)+'px system-ui';c.fillStyle=INK;c.fillText(b.d,b.x+b.w/2,b.y+b.h/2-3);
   c.font='bold 11px system-ui';c.fillStyle='#6d665a';c.fillText(dead?'✓':9-n,b.x+b.w/2,b.y+b.h-10);c.globalAlpha=1}
  if(!th){const b=L.note;sh(b.x,b.y,b.w,b.h,10,notes?'#d9f2e6':PAPER);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.stroke();c.font='bold 15px system-ui';c.fillStyle=INK;c.fillText('✎ Notizmodus '+(notes?'an':'aus'),b.x+b.w/2,b.y+b.h/2+1)}
  /* Spielerkarten */
  if(!th)for(let i=0;i<2;i++){const k=L.cards[i],cc=CO(i),act=!solo&&turn==i&&!done,tm=solo&&i==1,ps=Math.round(pt);
   if(act){gl(cc,18+6*Math.sin(tt*5));c.fillStyle=cc;c.beginPath();c.roundRect(k.x-5,k.y-5,k.w+10,k.h+10,16);c.fill();ng()}
   sh(k.x,k.y,k.w,k.h,12,PAPER);c.fillStyle=tm?'#4b4a44':cc;c.beginPath();c.roundRect(k.x,k.y,k.w,26,[12,12,0,0]);c.fill();
   let t=tm?'Zeit':String(nm(i));if(t.length>13)t=t.slice(0,12)+'…';c.font='bold 14px system-ui';c.fillStyle='#fff';c.fillText(t,k.x+k.w/2,k.y+14);
   c.font='bold '+(por?36:42)+'px system-ui';c.fillStyle=tm?INK:cc;c.fillText(tm?Math.floor(ps/60)+':'+String(ps%60).padStart(2,'0'):solo?Math.max(0,sc[0]):sc[i],k.x+k.w/2,k.y+53);
   c.font='12px system-ui';c.fillStyle='#6d665a';c.fillText(tm?'Beste '+(highScore()||'–'):'Fehler '+mis[i]+(act?'  ·  am Zug':''),k.x+k.w/2,k.y+k.h-11)}
  /* Statuszeile */
  if(!th){let st=done?'Geschafft!':bad?'Falsch! −2 Punkte':sel>=0&&!g[sel]&&notes?'Notiz hinzufügen / entfernen':sel>=0&&!g[sel]?'Dieses Feld: +'+pc(cm[sel])+(pc(cm[sel])==1?' Punkt':' Punkte'):hd?'Ziffer '+hd+' markiert':(S.cpu&&turn==1?'Computer denkt …':'Feld wählen, dann Ziffer');
  c.font='bold 15px system-ui';c.fillStyle=INK;const info='Offen: '+left()+' Felder';
  if(por){c.fillStyle=done?INK:col;c.fillText(st,240,150);c.font='13px system-ui';c.fillStyle='#6d665a';c.textAlign='right';c.fillText(info,bx+bw,L.note.y+22);c.textAlign='center'}
  else{c.fillStyle=done?INK:col;c.font='bold 14px system-ui';const w=c.measureText(st).width;c.font='bold '+Math.min(14,14*150/w).toFixed(1)+'px system-ui';c.fillText(st,94,268);c.font='13px system-ui';c.fillStyle='#6d665a';c.fillText(info,94,292)}}
  /* Punktanzeigen */
  for(const f of fl){c.globalAlpha=Math.min(1,f.t*2);c.font='bold 24px system-ui';c.fillStyle=f.col;gl(f.col,8);c.fillText(f.txt,f.x,f.y-(1.2-f.t)*40);ng()}c.globalAlpha=1;
  c.restore()}};
if(window.NOFIN){const em=[];for(let i=0;i<81;i++)if(!g[i])em.push(i);SUDO.sh(em);const n=Math.floor(em.length*.45);for(let k=0;k<n;k++){const i=em[k];g[i]=sol[i];own[i]=k&1;sc[k&1]+=2}recalc();sel=em[n];turn=0}
return api};
RULES.sudoku='Ein gemeinsames Sudoku, ohne Raten lösbar. Ihr setzt abwechselnd genau eine Ziffer: Feld antippen, dann die Ziffer wählen. Richtig gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte – knifflige Felder sind mehr wert. Eine falsche Ziffer kostet 2 Punkte und der Gegner ist dran. Wer am Ende die meisten Punkte hat, gewinnt. Ziel 3 / 5 / 7 = 30 / 40 / 50 leere Felder.';
GAMES.push({id:'sudoku',solo:true,soloRules:'Löse das Sudoku allein und möglichst schnell – ohne Raten, jedes Rätsel hat genau eine Lösung. Feld antippen, dann Ziffer wählen. Eine richtige Ziffer gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte, ein Fehler kostet 2 Punkte; am Ende gibt es einen Zeitbonus. Die Schwierigkeit bestimmt die Zahl leerer Felder (34 / 42 / 50), der Highscore gilt je Schwierigkeit.',n:'Sudoku',ic:'🔢',d:'Allein auf Bestzeit oder abwechselnd im Duell – knifflige Felder bringen mehr Punkte.',cat:'Puzzle',mk:sudoku,h:'Feld antippen, dann Ziffer wählen · Tastatur: Pfeile/WASD + 1–9, N = manueller Notizmodus · Ziel 3 / 5 / 7 wählt 30 / 40 / 50 leere Felder'});
const api_=0;
/* ===== Schach ===== */
const chess=(gst)=>{const SQ=56;let X0=176,Y0=16;const PO=()=>V.por&&!ON&&!gst,lay=()=>{if(PO()){X0=16;Y0=176}else{X0=176;Y0=16}};const ysP=i=>(i?!FL():FL())?12:636;const VAL={P:100,N:320,B:330,R:500,Q:900,K:0},PV={P:1,N:3,B:3,R:5,Q:9,K:0},D8=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],ND=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const ok=(y,x)=>y>=0&&y<8&&x>=0&&x<8,isW=p=>p==p.toUpperCase();
const att=(b,s,by)=>{const r=s>>3,c0=s&7,w=by=='w',pr=w?r+1:r-1,pp=w?'P':'p';for(const dc of[-1,1])if(ok(pr,c0+dc)&&b[pr*8+c0+dc]==pp)return 1;
const N=w?'N':'n',K=w?'K':'k';for(const[d,e]of ND)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==N)return 1;for(const[d,e]of D8)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==K)return 1;
for(const[d,e]of D8){let y=r+d,x=c0+e;const dg=d&&e;while(ok(y,x)){const p=b[y*8+x];if(p){const u=p.toUpperCase();if(isW(p)==w&&(u=='Q'||(dg?u=='B':u=='R')))return 1;break}y+=d;x+=e}}return 0};
const gen=g=>{const{b,t,ca,ep}=g,w=t=='w',ms=[];for(let s=0;s<64;s++){const p=b[s];if(!p||isW(p)!=w)continue;const u=p.toUpperCase(),r=s>>3,c0=s&7,add=(to,pr)=>ms.push({f:s,t:to,p:pr||''});
if(u=='P'){const d=w?-1:1,r1=r+d,st=w?6:1,pk=w?0:7;if(r1>=0&&r1<8){if(!b[r1*8+c0]){if(r1==pk)'QRBN'.split('').forEach(q=>add(r1*8+c0,w?q:q.toLowerCase()));else{add(r1*8+c0);if(r==st&&!b[(r+2*d)*8+c0])add((r+2*d)*8+c0)}}
for(const dc of[-1,1]){const cc=c0+dc;if(cc<0||cc>7)continue;const ts=r1*8+cc,q=b[ts];if(q&&isW(q)!=w){if(r1==pk)'QRBN'.split('').forEach(z=>add(ts,w?z:z.toLowerCase()));else add(ts)}else if(!q&&ts==ep)add(ts)}}}
else if(u=='N'||u=='K'){for(const[d,e]of(u=='N'?ND:D8)){const y=r+d,x=c0+e;if(!ok(y,x))continue;const q=b[y*8+x];if(!q||isW(q)!=w)add(y*8+x)}
if(u=='K'){const opp=w?'b':'w',ks=w?60:4;if(s==ks&&!att(b,s,opp)){if(ca.includes(w?'K':'k')&&!b[ks+1]&&!b[ks+2]&&b[ks+3]==(w?'R':'r')&&!att(b,ks+1,opp))add(ks+2);if(ca.includes(w?'Q':'q')&&!b[ks-1]&&!b[ks-2]&&!b[ks-3]&&b[ks-4]==(w?'R':'r')&&!att(b,ks-1,opp))add(ks-2)}}}
else{for(const[d,e]of D8){const dg=d&&e;if((u=='B'&&!dg)||(u=='R'&&dg))continue;let y=r+d,x=c0+e;while(ok(y,x)){const q=b[y*8+x];if(!q)add(y*8+x);else{if(isW(q)!=w)add(y*8+x);break}y+=d;x+=e}}}}return ms};
const mk=(g,m)=>{const b=g.b.slice(),p=b[m.f],u=p.toUpperCase(),w=isW(p);let ca=g.ca,ep=-1,cap=b[m.t];b[m.f]='';if(u=='P'&&m.t==g.ep&&!cap&&(m.t&7)!=(m.f&7)){b[m.t+(w?8:-8)]='';cap='x'}b[m.t]=m.p||p;
if(u=='K'){const dc=(m.t&7)-(m.f&7);if(dc==2){b[m.t-1]=b[m.t+1];b[m.t+1]=''}if(dc==-2){b[m.t+1]=b[m.t-2];b[m.t-2]=''}ca=ca.replace(w?/[KQ]/g:/[kq]/g,'')}
if(u=='P'&&Math.abs(m.t-m.f)==16)ep=(m.f+m.t)/2;const rm={0:'q',7:'k',56:'Q',63:'K'};if(rm[m.f])ca=ca.replace(rm[m.f],'');if(rm[m.t])ca=ca.replace(rm[m.t],'');
return{b,t:g.t=='w'?'b':'w',ca,ep,hm:(u=='P'||cap)?0:g.hm+1}};
const legal=g=>{const w=g.t=='w',o=w?'b':'w';return gen(g).filter(m=>{const n=mk(g,m);return!att(n.b,n.b.indexOf(w?'K':'k'),o)})};
const inChk=g=>att(g.b,g.b.indexOf(g.t=='w'?'K':'k'),g.t=='w'?'b':'w');
const isEp=(g,m)=>g.b[m.f].toUpperCase()=='P'&&m.t==g.ep&&!g.b[m.t]&&(m.t&7)!=(m.f&7);
/* ---- Bewertung: Material + Figurentabellen, Läuferpaar, König mittel/endspiel ---- */
const PS={P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
E:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
const ev=g=>{let s=0,mat=0,wk=0,bk=0,wb=0,bb=0;for(let i=0;i<64;i++){const p=g.b[i];if(!p)continue;const u=p.toUpperCase(),w=isW(p),ix=w?i:i^56;if(u=='K'){if(w)wk=ix;else bk=ix;continue}mat+=VAL[u];if(u=='B'){if(w)wb++;else bb++}const v=VAL[u]+PS[u][ix];s+=w?v:-v}
const ph=Math.min(1,mat/4800);s+=PS.K[wk]*ph+PS.E[wk]*(1-ph)-(PS.K[bk]*ph+PS.E[bk]*(1-ph));if(wb>1)s+=30;if(bb>1)s-=30;return s};
let nodes=0,dl=0,ab=0;
const ord=(g,ms)=>{const sc=m=>(g.b[m.t]?VAL[g.b[m.t].toUpperCase()]*10-VAL[g.b[m.f].toUpperCase()]:0)+(m.p?800:0)+(isEp(g,m)?900:0);return ms.sort((a,b)=>sc(b)-sc(a))};
const qs=(g,al,be,qd)=>{const sp=ev(g)*(g.t=='w'?1:-1);if(qd<=0||sp>=be)return sp;if(sp>al)al=sp;if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
const ms=ord(g,legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m)));for(const m of ms){const v=-qs(mk(g,m),-be,-al,qd-1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const search=(g,d,al,be)=>{const ms=legal(g);if(!ms.length)return inChk(g)?-99999-d:0;if(d<=0)return qs(g,al,be,4);if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
for(const m of ord(g,ms)){const v=-search(mk(g,m),d-1,-be,-al);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
let G={b:[],t:'w',ca:'KQkq',ep:-1,hm:0};'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'.split('').forEach(ch=>{if(ch=='/')return;if(ch>='1'&&ch<='8')for(let i=0;i<+ch;i++)G.b.push('');else G.b.push(ch)});
let LM=legal(G),sel=-1,tg=[],pm=null,anim=null,last=null,res=null,cw=[],cb=[],rep={},th=0,rg=[0,0],hist=[],ck=0,LA=null,pn=-1,hf=0,cmv=0,nm=null,lj='',lt=0;
/* Brettdrehung: eigene Figuren unten (oder oben, je nach Einstellung 'Meine Seite'); Figuren selbst stehen immer aufrecht. Der Gast zeichnet lokal und dreht nur das Brett. */
const FL=()=>gst?S.side!=1:(ON?S.side==1:(S.cpu===1&&S.side==1)),px=s=>{const q=FL()?63-s:s;return[X0+(q&7)*SQ,Y0+(q>>3)*SQ]},rot=()=>!!gst&&(FL()?1:0)!=hf,N1=()=>nm?nm[0]:n1,N2=()=>nm?nm[1]:n2();
/* Stellungsschlüssel: en-passant-Feld zählt nur, wenn der Schlag wirklich möglich ist (FIDE-Regel für Wiederholungen) */
const key=g=>g.b.map(q=>q||'.').join('')+g.t+g.ca+(g.ep>=0&&legal(g).some(m=>isEp(g,m))?g.ep:-1);rep[key(G)]=1;
const sq=s=>'abcdefgh'[s&7]+(8-(s>>3));
const claimable=()=>!res&&!anim&&(G.hm>=100||rep[key(G)]>=3);
/* Zu wenig Material: König allein, König+Leichtfigur gegen König, oder nur Läufer auf gleichfarbigen Feldern */
const insuf=g=>{const p=[];g.b.forEach((q,i)=>{if(q&&q.toUpperCase()!='K')p.push([q.toUpperCase(),(i>>3)+(i&7)&1])});if(!p.length)return 1;if(p.length==1)return 'NB'.includes(p[0][0]);return p.every(q=>q[0]=='B'&&q[1]==p[0][1])};
/* Zugnotation (SAN) */
const san=(g,m,n,lm)=>{const p=g.b[m.f],u=p.toUpperCase(),cap=g.b[m.t]||isEp(g,m);let s;
if(u=='K'&&Math.abs((m.t&7)-(m.f&7))==2)s=(m.t&7)>(m.f&7)?'O-O':'O-O-O';
else if(u=='P')s=(cap?'abcdefgh'[m.f&7]+'x':'')+sq(m.t)+(m.p?'='+m.p.toUpperCase():'');
else{const o=lm.filter(x=>x!==m&&x.t==m.t&&g.b[x.f]==p);let d='';if(o.length){const sf=o.some(x=>(x.f&7)==(m.f&7)),sr=o.some(x=>(x.f>>3)==(m.f>>3));d=!sf?'abcdefgh'[m.f&7]:!sr?String(8-(m.f>>3)):sq(m.f)}s=u+d+(cap?'x':'')+sq(m.t)}
const ch=inChk(n);return s+(ch?(legal(n).length?'+':'#'):'')};
const doMove=m=>{const p=G.b[m.f],w=G.t=='w',ep=isEp(G,m),cap=ep?(w?'p':'P'):G.b[m.t],nx=mk(G,m),sn=san(G,m,nx,LM);if(cap)(w?cw:cb).push(cap);
const cs=p.toUpperCase()=='K'&&Math.abs((m.t&7)-(m.f&7))==2;anim={f:m.f,t:m.t,p:m.p||p,t0:now(),r:cs?((m.t&7)>(m.f&7)?{f:m.t+1,t:m.t-1}:{f:m.t-2,t:m.t+1}):null};last=[m.f,m.t];LA={f:anim.f,t:anim.t,p:anim.p,r:anim.r};
hist.push({w,n:Math.floor(hist.length/2)+1,s:sn});
G=nx;sel=-1;tg=[];pm=null;LM=legal(G);const k=key(G);rep[k]=(rep[k]||0)+1;{const zk=zh(G);hz.set(zk,(hz.get(zk)||0)+1)}ck=inChk(G);snd(cap?200:330,.06);if(cap)spark(X0+(m.t&7)*SQ+SQ/2,Y0+(m.t>>3)*SQ+SQ/2,w?B:R,10);
if(!LM.length)res={w:ck?(w?1:2):0,msg:ck?'Schachmatt':'Patt',t:1.1};else if(G.hm>=150)res={w:0,msg:'Remis (75-Z\u00fcge-Regel)',t:1.1};else if(rep[k]>=5)res={w:0,msg:'Remis (f\u00fcnfmalige Wiederholung)',t:1.1};else if(insuf(G))res={w:0,msg:'Remis (zu wenig Material)',t:1.1};else if(ck)snd(600,.15,'triangle')};
/* Computer: Iterative Tiefensuche mit Alpha-Beta und Schlagzug-Nachsuche; Einfach macht Fehler, Schwer rechnet bis ca. 0,7 s */
const aiMove=()=>{const lv=DI();if(lv==0&&Math.random()<.2)return LM[Math.random()*LM.length|0];if(lv==2)return hard();
const maxD=[1,2,5][lv],noise=[40,12,2][lv],budget=lv==2?700:0;let ms=ord(G,LM.slice()),best=null,t0=now();ab=0;nodes=0;dl=budget?t0+budget:0;
for(let d=1;d<=maxD;d++){const sc=[];let al=-1e9;for(const m of ms){const v=-search(mk(G,m),d-1,-1e9,lv==2?-al:1e9);if(ab)break;sc.push({m,v});if(v>al&&lv==2)al=v}
if(ab||sc.length<ms.length)break;sc.forEach(x=>x.v+=rnd(0,noise));sc.sort((a,b)=>b.v-a.v);best=sc;ms=sc.map(x=>x.m);if(sc[0].v>90000)break;if(budget&&now()-t0>budget*.5)break}
dl=0;ab=0;if(!best)return ms[0];return(lv==0?best[Math.min(best.length-1,Math.random()*3|0)]:best[0]).m};
/* ---- Stufe Schwer: Zobrist-Hash, Transpositionstabelle, Nullzug, Zugreduktion, Killer-/History-Sortierung, Schachverlängerung, Wiederholungs-Erkennung, erweiterte Bewertung ---- */
const ZR=(()=>{let s=2463534242;const r=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0};return Array.from({length:800},()=>[r(),r()])})(),PIX={P:0,N:1,B:2,R:3,Q:4,K:5},MATE=30000,MT=29000;
const zh=g=>{let a=0,b=0;for(let i=0;i<64;i++){const p=g.b[i];if(p){const z=ZR[((isW(p)?0:6)+PIX[p.toUpperCase()])*64+i];a^=z[0];b^=z[1]}}
if(g.t=='b'){a^=ZR[768][0];b^=ZR[768][1]}for(let i=0;i<4;i++)if(g.ca.includes('KQkq'[i])){a^=ZR[769+i][0];b^=ZR[769+i][1]}if(g.ep>=0){const z=ZR[773+(g.ep&7)];a^=z[0];b^=z[1]}return(a>>>0)*2097152+(b>>>11)};
const hz=new Map();hz.set(zh(G),1);
/* Bauernstruktur, Freibäuer, Türme auf offenen Linien, Königsschutz, Könige im Endspiel näherbringen */
const PP=[0,5,10,20,35,60,100,0],WN=new Int8Array(8),WX=new Int8Array(8),BN=new Int8Array(8),BX=new Int8Array(8),WC=new Int8Array(8),BC=new Int8Array(8);
const evx=g=>{const b=g.b;let s=0,mw=0,mb=0,wk=0,bk=0;WN.fill(9);BN.fill(9);WX.fill(-1);BX.fill(-1);WC.fill(0);BC.fill(0);
for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const f=i&7,r=i>>3,u=p.toUpperCase(),w=isW(p);if(u=='P'){if(w){WC[f]++;if(r<WN[f])WN[f]=r;if(r>WX[f])WX[f]=r;mw+=100}else{BC[f]++;if(r<BN[f])BN[f]=r;if(r>BX[f])BX[f]=r;mb+=100}}else if(u=='K'){if(w)wk=i;else bk=i}else if(w)mw+=VAL[u];else mb+=VAL[u]}
const ph=Math.min(1,(mw+mb)/4800);
for(let f=0;f<8;f++){
if(WC[f]){if(WC[f]>1)s-=10*(WC[f]-1);if((f==0||!WC[f-1])&&(f==7||!WC[f+1]))s-=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(BN[g2]<WN[f])pass=0;if(pass)s+=PP[7-WN[f]]*(1+(1-ph)*.6)}
if(BC[f]){if(BC[f]>1)s+=10*(BC[f]-1);if((f==0||!BC[f-1])&&(f==7||!BC[f+1]))s+=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(WX[g2]>BX[f])pass=0;if(pass)s-=PP[BX[f]]*(1+(1-ph)*.6)}}
for(let i=0;i<64;i++){const p=b[i];if(p=='R'){const f=i&7;if(!WC[f])s+=BC[f]?9:18}else if(p=='r'){const f=i&7;if(!BC[f])s-=WC[f]?9:18}}
if(ph>.35){const wf=wk&7,bf=bk&7;if(wk>>3>=6)for(let f=Math.max(0,wf-1);f<=Math.min(7,wf+1);f++)if(!WC[f])s-=14*ph;if(bk>>3<=1)for(let f=Math.max(0,bf-1);f<=Math.min(7,bf+1);f++)if(!BC[f])s+=14*ph}
if(ph<.45){const d=Math.abs((wk>>3)-(bk>>3))+Math.abs((wk&7)-(bk&7)),adv=mw-mb;if(adv>200)s+=(14-d)*5*(1-ph);else if(adv<-200)s-=(14-d)*5*(1-ph)}
return s};
const stat=g=>(ev(g)+evx(g))*(g.t=='w'?1:-1)+8;
let tt=new Map(),kil=[],hh=new Int32Array(4096),pathH=[];
const nonP=(g,w)=>{for(let i=0;i<64;i++){const p=g.b[i];if(p&&isW(p)==w&&'NBRQ'.includes(p.toUpperCase()))return 1}return 0};
const mvs=(g,ms,tm,ply)=>{const k=kil[ply]||[];for(const m of ms){const v=g.b[m.t],a=g.b[m.f];let s;
if(tm&&m.f==tm[0]&&m.t==tm[1]&&m.p==tm[2])s=1e7;else if(v)s=1e6+VAL[v.toUpperCase()]*10-VAL[a.toUpperCase()]/10;else if(m.p)s=9e5+VAL[m.p.toUpperCase()];else if(a.toUpperCase()=='P'&&(m.f&7)!=(m.t&7))s=1e6+900;
else if(k[0]&&k[0].f==m.f&&k[0].t==m.t)s=8e5;else if(k[1]&&k[1].f==m.f&&k[1].t==m.t)s=7.9e5;else s=hh[m.f*64+m.t];m.s=s}return ms.sort((a,b)=>b.s-a.s)};
const Q2=(g,al,be,ply,qd)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g),sp=stat(g);let ms;if(inC){if(qd>=8)return sp;ms=legal(g);if(!ms.length)return-MATE+ply}else{if(sp>=be)return sp;if(sp>al)al=sp;if(qd>=8)return sp;ms=legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m))}
for(const m of mvs(g,ms,null,ply)){if(!inC&&!m.p){const v=g.b[m.t];if(v&&sp+VAL[v.toUpperCase()]+220<al)continue}
const v=-Q2(mk(g,m),-be,-al,ply+1,qd+1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const S2=(g,d,al,be,ply,np)=>{const h=zh(g);if(ply>0){if(g.hm>=100||pathH.indexOf(h)>=0||hz.get(h)>=1)return 0}
pathH.push(h);const v=S2i(g,h,d,al,be,ply,np);pathH.pop();return v};
const S2i=(g,h,d,al,be,ply,np)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g);if(inC&&ply<40)d++;if(d<=0)return Q2(g,al,be,ply,0);
const al0=al,e=tt.get(h);let tm=null;if(e){tm=e.m;if(e.d>=d&&ply>0){let v=e.v;if(v>MT)v-=ply;else if(v<-MT)v+=ply;if(e.f==0||(e.f==1&&v>=be)||(e.f==2&&v<=al))return v}}
if(np&&!inC&&d>=3&&be<MT&&ply>0&&nonP(g,g.t=='w')&&stat(g)>=be){const n={b:g.b,t:g.t=='w'?'b':'w',ca:g.ca,ep:-1,hm:g.hm+1},v=-S2(n,d-3,-be,-be+1,ply+1,0);if(ab)return 0;if(v>=be)return v>MT?be:v}
const ms=legal(g);if(!ms.length)return inC?-MATE+ply:0;mvs(g,ms,tm,ply);let bm=null,bv=-1e9;
for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(g,m),q=!g.b[m.t]&&!m.p&&!isEp(g,m);let v;
if(i==0)v=-S2(n,d-1,-be,-al,ply+1,1);
else{let r=0;if(i>=4&&d>=3&&q&&!inC)r=i>=10&&d>=5?2:1;v=-S2(n,d-1-r,-al-1,-al,ply+1,1);if(!ab&&v>al&&r)v=-S2(n,d-1,-al-1,-al,ply+1,1);if(!ab&&v>al&&v<be)v=-S2(n,d-1,-be,-al,ply+1,1)}
if(ab)return 0;if(v>bv){bv=v;bm=m;if(v>al){al=v;if(al>=be){if(q){const k=kil[ply]||(kil[ply]=[]);if(!k[0]||k[0].f!=m.f||k[0].t!=m.t){k[1]=k[0];k[0]=m}hh[m.f*64+m.t]+=d*d}break}}}}
let sv=bv;if(sv>MT)sv+=ply;else if(sv<-MT)sv-=ply;tt.set(h,{d,v:sv,f:bv<=al0?2:bv>=be?1:0,m:[bm.f,bm.t,bm.p]});return bv};
/* Wurzelsuche mit Iterative Deepening; Zeitbudget ca. 1,2 s */
const hard=()=>{const t0=now(),budget=1200;nodes=0;ab=0;dl=t0+budget;if(tt.size>4e5)tt.clear();kil=[];hh.fill(0);pathH.length=0;
let ms=legal(G);if(ms.length==1){dl=0;return ms[0]}
const rh=zh(G);ms.forEach(m=>m.s=0);let best=ms[0];
if(hist.length<9){/* Eröffnungsvielfalt: unter den fast gleich guten Zügen (Tiefe 3) zufällig wählen */
 const sc=ms.map(m=>{pathH.length=0;pathH.push(rh);return{m,v:-S2(mk(G,m),2,-1e9,1e9,1,1)}});sc.sort((a,b)=>b.v-a.v);const top=sc.filter(x=>x.v>=sc[0].v-12);if(!ab&&sc[0].v<MT&&top.length>1&&Math.random()<.85){dl=0;ab=0;return top[Math.random()*top.length|0].m}ab=0}
for(let d=1;d<=14;d++){pathH.length=0;pathH.push(rh);ms.sort((a,b)=>b.s-a.s);let al=-1e9,ib=null,iv=-1e9,full=1;
 for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(G,m);let v;
  if(i==0)v=-S2(n,d-1,-1e9,-al,1,1);else{v=-S2(n,d-1,-al-1,-al,1,1);if(!ab&&v>al)v=-S2(n,d-1,-1e9,-al,1,1)}
  if(ab){full=0;break}m.s=v;if(i==0||v>iv){iv=v;ib=m}if(v>al)al=v}
 if(ib)best=ib;
 if(!full||Math.abs(iv)>MT||now()-t0>budget*.5)break}
dl=0;ab=0;return best};
const hu=()=>!(S.cpu&&G.t=='b');
const resign=i=>{if(!rg[i]){rg[i]=now();snd(300,.05);return}res={w:i?1:2,msg:'Aufgabe',t:.6}};
/* ---- Figuren: ruhige, eigene Vektor-Silhouetten (48x48-Raster, Mitte 0/0) ---- */
const dp=(p,x,y,sc=1.1,lite)=>{const al=1;
  const type=p.toUpperCase(),white=isW(p),fill=white?'#fbf8f0':'#2c3643',edge=white?'#2a3441':lite?'#8fa3bd':'#0c1015';
  c.save();c.translate(x,y);c.scale(sc,sc);c.globalAlpha=al;c.lineWidth=1.7;c.lineJoin='round';c.lineCap='round';c.strokeStyle=edge;c.fillStyle=fill;
  c.fillStyle='#0003';c.beginPath();c.ellipse(0,17.5,14,3,0,0,7);c.fill();c.fillStyle=fill;
  const P=d=>{const q=new Path2D(d);c.fill(q);c.stroke(q)},ball=(a,b,r)=>{c.beginPath();c.arc(a,b,r,0,7);c.fill();c.stroke()};
  /* Sockel */
  P('M-13,17 L13,17 Q14,17 14,15.5 L14,13.5 Q14,12 12.5,12 L-12.5,12 Q-14,12 -14,13.5 L-14,15.5 Q-14,17 -13,17Z');
  if(type=='P'){P('M-5.5,-3 Q-3.5,4 -9,12 L9,12 Q3.5,4 5.5,-3Z');P('M-7,-4.5 h14 a1.5,1.5 0 0 1 0,3 h-14 a1.5,1.5 0 0 1 0,-3Z');ball(0,-11,6.6)}
  else if(type=='R'){P('M-8.5,12 L-7.5,-8 L-11,-11 L-11,-20 L-6.2,-20 L-6.2,-16 L-2.4,-16 L-2.4,-20 L2.4,-20 L2.4,-16 L6.2,-16 L6.2,-20 L11,-20 L11,-11 L7.5,-8 L8.5,12Z');c.beginPath();c.moveTo(-11,-11);c.lineTo(11,-11);c.stroke()}
  else if(type=='N'){P('M-10,12 C-10,3 -3,1 -1.5,-5 C-5,-4 -8,-1 -11.5,1.5 C-14.5,-1.5 -10,-8 -6.5,-11.5 C-5.5,-15 -4,-18 -3,-21 L0,-17.5 C8,-17 14,-9 12.5,12Z');c.fillStyle=edge;ball(-3.4,-12.5,1.3);c.fillStyle=fill;c.beginPath();c.moveTo(-11.6,-1);c.lineTo(-9,-3);c.stroke()}
  else if(type=='B'){P('M-8.5,12 Q-3,5 -4,-1 C-9.5,-4.5 -8.5,-14 0,-20 C8.5,-14 9.5,-4.5 4,-1 Q3,5 8.5,12Z');P('M-6,-1 h12 a1.4,1.4 0 0 1 0,2.8 h-12 a1.4,1.4 0 0 1 0,-2.8Z');ball(0,-22,2.4);c.beginPath();c.moveTo(-1.6,-13);c.lineTo(3,-8.5);c.stroke()}
  else if(type=='Q'){P('M-9,12 Q-5,3 -8.5,-6 L-13,-17 L-6.5,-11 L-6.5,-20 L0,-12 L6.5,-20 L6.5,-11 L13,-17 L8.5,-6 Q5,3 9,12Z');[-13,-6.5,0,6.5,13].forEach((v,i)=>ball(v,[-18.5,-21.5,-23.5,-21.5,-18.5][i],2));P('M-7,-3 h14 a1.4,1.4 0 0 1 0,2.8 h-14 a1.4,1.4 0 0 1 0,-2.8Z')}
  else if(type=='K'){P('M-9,12 Q-5,3 -9,-5 C-12.5,-11 -6.5,-15 0,-15 C6.5,-15 12.5,-11 9,-5 Q5,3 9,12Z');P('M-7.5,-3 h15 a1.4,1.4 0 0 1 0,2.8 h-15 a1.4,1.4 0 0 1 0,-2.8Z');P('M-1.7,-16 L-1.7,-19.5 L-5,-19.5 L-5,-23 L-1.7,-23 L-1.7,-26.5 L1.7,-26.5 L1.7,-23 L5,-23 L5,-19.5 L1.7,-19.5 L1.7,-16Z')}
  c.restore()};
const SAN_LIST=(i)=>hist.filter(h=>h.w==(i==0)).slice(-6);
const api={free:1,rot,who(){return res?9:G.t=='w'?0:1},click(x,y,pl){if(gst||res||th||anim)return;lay();const own=!ON||pl===(G.t=='w'?0:1);
const bi=[0,1].find(i=>(PO()?(x>352&&x<464&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>414&&y<454))&&!(i&&S.cpu)&&(!ON||pl===i));if(bi!=null){resign(bi);return}
if(own&&claimable()&&hu()){const i=G.t=='w'?0:1;if(PO()?(x>236&&x<344&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>350&&y<374)){res={w:0,msg:'Remis auf Antrag',t:.6};snd(500,.06);return}}
if(!own)return;
if(pm){const k=Math.floor((x-(X0+2*SQ))/SQ);if(y>Y0+3.5*SQ&&y<Y0+4.5*SQ&&k>=0&&k<4)doMove(pm[k]);else pm=null;return}
if(!hu())return;const c0=Math.floor((x-X0)/SQ),r0=Math.floor((y-Y0)/SQ);if(c0<0||c0>7||r0<0||r0>7){sel=-1;tg=[];return}let s=r0*8+c0;if(FL())s=63-s;const mv=tg.filter(m=>m.t==s);
if(sel>=0&&mv.length){if(mv.length>1)pm=mv;else doMove(mv[0]);return}const p=G.b[s];if(p&&isW(p)==(G.t=='w')){if(sel==s){sel=-1;tg=[];return}sel=s;tg=LM.filter(m=>m.f==s);snd(420,.03)}else{sel=-1;tg=[]}},
load(s){if(!gst||!s)return;if(pn>=0&&s.n>pn&&s.an)anim={...s.an,t0:now()};else if(s.n<pn||pn<0)anim=null;pn=s.n;G={b:s.G.b,t:s.G.t,ca:s.G.ca,ep:s.G.ep,hm:s.G.hm};tg=s.tg.map(a=>({f:a[0],t:a[1],p:''}));sel=s.sel;last=s.last;ck=!!s.ck;res=s.res;cw=s.cw;cb=s.cb;hist=s.hist;rg=s.rg;pm=s.pm&&s.pm.map(q=>({p:q}));hf=s.hf;cmv=s.cm;nm=s.nm},
update(dt){if(anim&&now()-anim.t0>220)anim=null;if(ON&&ON.role==0&&ON.send){const o={G:{b:G.b,t:G.t,ca:G.ca,ep:G.ep,hm:G.hm},tg:tg.map(m=>[m.f,m.t]),sel,last,an:LA,n:hist.length,ck:ck?1:0,res:res&&{w:res.w,msg:res.msg},cw,cb,hist:hist.slice(-14),rg:rg.map(v=>v?1:0),pm:pm&&pm.map(m=>m.p),hf:FL()?1:0,cm:claimable()?1:0,nm:[n1,n2()]},j=JSON.stringify(o);if(j!==lj||now()-lt>1000){lj=j;lt=now();ON.send({ch:o})}}if(res){res.t-=dt;if(res.t<=0&&!over){window.RX=res.msg+' \u00b7 ';fin(res.w)}return}
if(!anim&&!th&&S.cpu&&G.t=='b'){th=1;setTimeout(()=>{if(cur!==api||res||over)return;doMove(aiMove());th=0},380)}rg.forEach((v,i)=>{if(v&&now()-v>2500)rg[i]=0})},
draw(){lay();if(gst&&anim&&now()-anim.t0>220)anim=null;c.textAlign='center';c.textBaseline='alphabetic';bg('#161b24','#0e1218');const BX=X0-10,BY=Y0-10,BW=8*SQ+20;
c.save();c.shadowColor='#0008';c.shadowBlur=S.anim?24:0;c.shadowOffsetY=6;rr(BX,BY,BW,BW,14,'#222a37');c.restore();
c.save();c.beginPath();c.roundRect(X0,Y0,8*SQ,8*SQ,6);c.clip();
for(let s=0;s<64;s++){const r=s>>3,c0=s&7;c.fillStyle=(r+c0)%2?'#6f8499':'#ebe7dc';c.fillRect(X0+c0*SQ,Y0+r*SQ,SQ,SQ)}
if(last)last.forEach(s=>{const[a,b]=px(s);c.fillStyle='#f2c94c66';c.fillRect(a,b,SQ,SQ)});
if(sel>=0){const[a,b]=px(sel);c.fillStyle='#ffffff55';c.fillRect(a,b,SQ,SQ)}
if(ck&&!res){const k=G.b.indexOf(G.t=='w'?'K':'k'),kp=px(k),x=kp[0]+SQ/2,y=kp[1]+SQ/2,g=c.createRadialGradient(x,y,3,x,y,SQ*.62);g.addColorStop(0,'#ef4444ee');g.addColorStop(1,'#ef444400');c.fillStyle=g;c.fillRect(x-SQ,y-SQ,2*SQ,2*SQ)}
c.font='600 10px system-ui';for(let i=0;i<8;i++){c.textAlign='right';c.fillStyle=i%2?'#6f8499':'#ebe7dc';c.fillText((FL()?'hgfedcba':'abcdefgh')[i],X0+i*SQ+SQ-4,Y0+8*SQ-4);c.textAlign='left';c.fillStyle=i%2?'#ebe7dc':'#6f8499';c.fillText(FL()?i+1:8-i,X0+4,Y0+i*SQ+12)}c.textAlign='center';
c.restore();
const place=(s,fromS,t0)=>{const pp=px(s);let x=pp[0]+SQ/2,y=pp[1]+SQ/2;if(fromS!=null){const u=Math.min(1,(now()-t0)/200),e=1-(1-u)*(1-u),pf=px(fromS),fx=pf[0]+SQ/2,fy=pf[1]+SQ/2;x=fx+(x-fx)*e;y=fy+(y-fy)*e}return[x,y]};
for(let s=0;s<64;s++){const p=G.b[s];if(!p)continue;let q;if(anim&&s==anim.t)q=place(s,anim.f,anim.t0);else if(anim&&anim.r&&s==anim.r.t)q=place(s,anim.r.f,anim.t0);else q=place(s);dp(p,q[0],q[1])}
tg.forEach(m=>{const pt=px(m.t),x=pt[0]+SQ/2,y=pt[1]+SQ/2;if(G.b[m.t]||isEp(G,m)){c.strokeStyle='#1e293bcc';c.lineWidth=4;c.beginPath();c.arc(x,y,SQ*.44,0,7);c.stroke()}else circ(x,y,SQ*.15,'#1e293b77')});
if(pm){c.fillStyle='#0b0f16b0';c.fillRect(X0,Y0,8*SQ,8*SQ);rr(X0+2*SQ-8,Y0+3.5*SQ-8,4*SQ+16,SQ+16,16,'#1d2430');pm.forEach((m,k0)=>{const k=rot()?3-k0:k0;rr(X0+2*SQ+k*SQ+4,Y0+3.5*SQ+4,SQ-8,SQ-8,10,'#ffffff12');dp(m.p,X0+2*SQ+k*SQ+SQ/2,Y0+4*SQ)})}
const panelP=i=>{const Ys=ysP(i),tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw,nmS=String(i?N2():N1()),nt=nmS.length>12?nmS.slice(0,11)+'…':nmS;
rr(16,Ys,448,152,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(17,Ys+1,446,150,15);c.stroke()}
circ(52,Ys+40,22,tc);dp(i?'k':'K',52,Ys+40,.52);c.textAlign='left';c.font='700 17px system-ui';c.fillStyle='#fff';c.fillText(nt,86,Ys+36);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Weiß',86,Ys+55);
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,32+(k%12)*15,Ys+92+Math.floor(k/12)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 13px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,222,Ys+36)}
const L=SAN_LIST(i).slice(-2);c.textAlign='left';L.forEach((h,k)=>{const nw=k==L.length-1;c.fillStyle=nw?'#fff':'#ffffffa0';c.font=(nw?'700 ':'')+'15px system-ui';c.fillText(h.n+'. '+h.s,244,Ys+34+k*22)});
if(ck&&G.t==(i?'b':'w')&&!res){rr(372,Ys+14,80,26,13,'#ef4444');c.textAlign='center';c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',412,Ys+32)}
c.textAlign='center';
if(act&&(gst?cmv:claimable())&&!(i&&S.cpu)){rr(236,Ys+100,108,40,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(236.5,Ys+100.5,107,39,11.5);c.stroke();c.font='600 13px system-ui';c.fillStyle='#fff';c.fillText('Remis',290,Ys+118);c.font='10px system-ui';c.fillText('beanspruchen',290,Ys+132)}
if(!(i&&S.cpu)){rr(352,Ys+100,112,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich?':'Aufgeben',408,Ys+125)}return pts}; const P2=[0,1].map(i=>{if(PO())return panelP(i);const x=i?636:12,tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw;rr(x,16,152,448,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(x+1,17,150,446,15);c.stroke()}
circ(x+76,56,22,tc);dp(i?'k':'K',x+76,56,.52);c.font='700 16px system-ui';c.fillStyle='#fff';c.fillText(i?N2():N1(),x+76,102);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Wei\u00df',x+76,119);
/* Geschlagene Figuren, nach Wert sortiert, mit Vorsprung */
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,x+22+(k%8)*15,146+Math.floor(k/8)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 12px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,x+144,Math.min(146+Math.floor((sorted.length-1)/8)*20,186)+4);c.textAlign='center'}
c.strokeStyle='#ffffff18';c.lineWidth=1;c.beginPath();c.moveTo(x+14,196);c.lineTo(x+138,196);c.stroke();
c.font='600 11px system-ui';c.fillStyle='#ffffff77';c.fillText('ZÜGE',x+76,214);
const L=SAN_LIST(i);c.font='14px system-ui';c.textAlign='left';L.forEach((h,k)=>{const y=238+k*21,nw=k==L.length-1;c.fillStyle=nw?'#fff':'#ffffffa0';c.font=(nw?'700 ':'')+'14px system-ui';c.fillText(h.n+'.',x+18,y);c.fillText(h.s,x+54,y)});c.textAlign='center';
if(ck&&G.t==(i?'b':'w')&&!res){rr(x+36,378,80,24,12,'#ef4444');c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',x+76,395)}
if(act&&(gst?cmv:claimable())&&!(i&&S.cpu)){rr(x+4,350,144,24,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(x+4.5,350.5,143,23,11.5);c.stroke();c.font='600 12px system-ui';c.fillStyle='#fff';c.fillText('Remis beanspruchen',x+76,366)}
if(!(i&&S.cpu)){rr(x+4,414,144,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich aufgeben?':'Aufgeben',x+76,439)}return pts});
if(!gst)LS=[P2[0],P2[1]];
if(res){c.fillStyle='#0b0f16aa';c.fillRect(X0,Y0,8*SQ,8*SQ);const who=res.w==1?N1()+' gewinnt':res.w==2?(S.cpu?'Computer gewinnt':N2()+' gewinnt'):'Unentschieden';rr(X0+44,Y0+3*SQ-4,8*SQ-88,2*SQ+8,16,'#1d2430');c.font='700 30px system-ui';c.fillStyle='#fff';c.fillText(res.msg,X0+4*SQ,Y0+3.5*SQ+18);c.font='600 16px system-ui';c.fillStyle='#ffffffbb';c.fillText(who,X0+4*SQ,Y0+4.5*SQ+2)}}};return api};
RULES.chess='Vollst\u00e4ndiges Schach: Rochade, en passant, Umwandlung, Schach, Schachmatt, Patt sowie Remis bei zu wenig Material, f\u00fcnfmaliger Wiederholung und 75 Z\u00fcgen; 50-Z\u00fcge-Regel und dreifache Wiederholung kannst du mit \u201eRemis beanspruchen\u201c verlangen. Eigene Figuren stehen unten (Einstellung \u201eMeine Seite\u201c: Oben dreht das Brett). Figur antippen, dann ein markiertes Zielfeld antippen. Wei\u00df (Spieler 1) beginnt.';
GAMES.push({id:'chess',n:'Schach',ic:'\u265f\uFE0F',d:'Klassisches Schach mit allen Regeln.',cat:'Puzzle',mk:chess,h:'Figur antippen/anklicken, dann Zielfeld \u2013 Wei\u00df (Spieler 1) und Schwarz (Spieler 2) wechseln sich ab \u00b7 Gegen den Computer spielst du Wei\u00df'});
/* ===== Pool ===== */
const pool=()=>{const R=11,CL=80,CR=720,CT=105,CB=425,PR=22,PK=[[CL,CT],[400,CT],[CR,CT],[CL,CB],[400,CB],[CR,CB]],COL=['','#facc15','#2563eb','#ef4444','#7c3aed','#f97316','#16a34a','#7f1d1d','#111'],nm=i=>i?n2():n1;
let bs=[],grp=[null,null],st=[0,0],turn=0,ph=1,bih=0,brk=1,ang=0,pwr=.5,dr=0,pt=now(),ai=null,shot=null,msg='',mt=0,end=0,rt=0,tray=[];
const lc=document.createElement('canvas');lc.width=W;lc.height=H;{const g=lc.getContext('2d');g.fillStyle='#1c0f08';g.fillRect(0,0,W,H);const wd=g.createLinearGradient(0,75,0,455);wd.addColorStop(0,'#a16a36');wd.addColorStop(1,'#5b3a1a');g.fillStyle=wd;g.beginPath();g.roundRect(50,75,700,380,26);g.fill();g.fillStyle='#0a3d2a';g.fillRect(CL-14,CT-14,668,348);
const cg=g.createRadialGradient(400,265,40,400,265,380);cg.addColorStop(0,'#1a8a5c');cg.addColorStop(1,'#0b5a3b');g.fillStyle=cg;g.fillRect(CL,CT,640,320);
g.fillStyle='#fde68acc';for(let i=1;i<8;i++){[83,447].forEach(y=>{g.beginPath();g.arc(CL+i*80,y,3,0,7);g.fill()})}for(let i=1;i<4;i++){[58,742].forEach(x=>{g.beginPath();g.arc(x,CT+i*80,3,0,7);g.fill()})}
g.strokeStyle='#ffffff22';g.lineWidth=2;g.beginPath();g.moveTo(240,CT);g.lineTo(240,CB);g.stroke();g.fillStyle='#ffffff33';g.beginPath();g.arc(560,265,3,0,7);g.fill();
PK.forEach(p=>{g.fillStyle='#050505';g.beginPath();g.arc(p[0],p[1],PR,0,7);g.fill();g.strokeStyle='#3a2410';g.lineWidth=4;g.stroke()})}
const rack=()=>{bs=[{n:0,x:240,y:265,vx:0,vy:0,pk:0}];[[1],[10,2],[3,8,11],[12,4,13,5],[6,14,7,15,9]].forEach((r,i)=>r.forEach((n,k)=>bs.push({n,x:560+i*19.6,y:265+(k-i/2)*22.4,vx:0,vy:0,pk:0})))};
const dball=(n,x,y,r)=>{c.fillStyle='#0005';c.beginPath();c.ellipse(x+3,y+4,r,r*.8,0,0,7);c.fill();const col=n==0?'#fff':n<=8?COL[n]:COL[n-8];c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=n>8||n==0?'#f8fafc':col;c.fillRect(x-r,y-r,2*r,2*r);if(n>8){c.fillStyle=col;c.fillRect(x-r,y-r*.55,2*r,r*1.1)}
if(n>0){c.fillStyle='#fff';c.beginPath();c.arc(x,y,r*.48,0,7);c.fill();c.fillStyle='#111';c.font='bold '+((r*.8)|0)+'px system-ui';c.fillText(n,x,y+r*.28)}
const g2=c.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);g2.addColorStop(0,'#ffffff99');g2.addColorStop(.35,'#ffffff00');g2.addColorStop(1,'#00000066');c.fillStyle=g2;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const own=(p,n)=>grp[p]&&(grp[p]=='s'?n<8:n>8),onT=()=>bs.filter(b=>!b.pk&&b.n>0);
const legal=(p,n)=>grp[p]?(onT().some(b=>own(p,b.n))?own(p,n):n==8):n!=8;
const aim0=()=>{const cb=bs[0];let m=1e9,t=null;onT().forEach(b=>{const d=Math.hypot(b.x-cb.x,b.y-cb.y);if(d<m&&legal(turn,b.n)){m=d;t=b}});if(t)ang=Math.atan2(t.y-cb.y,t.x-cb.x);pwr=.5};
const ray=()=>{const cb=bs[0],dx=Math.cos(ang),dy=Math.sin(ang);let t=1e9,hit=null;bs.forEach(b=>{if(b===cb||b.pk)return;const fx=b.x-cb.x,fy=b.y-cb.y,pr=fx*dx+fy*dy;if(pr<=0)return;const d2=fx*fx+fy*fy-pr*pr,m=2*R;if(d2>m*m)return;const tt=pr-Math.sqrt(m*m-d2);if(tt<t){t=tt;hit=b}});
const tx=dx>0?(CR-R-cb.x)/dx:dx<0?(CL+R-cb.x)/dx:1e9,ty=dy>0?(CB-R-cb.y)/dy:dy<0?(CT+R-cb.y)/dy:1e9,tw=Math.min(tx,ty);if(tw<t){t=tw;hit=null}return{t:Math.max(0,t),hit}};
const mvc=(x,y)=>{const cb=bs[0],nx=cl(x,CL+R,CR-R),ny=cl(y,CT+R,CB-R);if(bs.every(b=>b===cb||b.pk||Math.hypot(b.x-nx,b.y-ny)>2*R+1)){cb.x=nx;cb.y=ny}};
const shoot=()=>{if(ph!=1)return;const cb=bs[0],v=60+pwr*pwr*1500;cb.vx=Math.cos(ang)*v;cb.vy=Math.sin(ang)*v;shot={first:null,pk:[],cue:0,ob:grp[turn]?onT().filter(b=>own(turn,b.n)).length:99};ph=2;bih=0;snd(300,.06)};
const step=h=>{for(const b of bs){if(b.pk)continue;b.x+=b.vx*h;b.y+=b.vy*h}
for(const b of bs){if(b.pk)continue;for(const p of PK)if(Math.hypot(b.x-p[0],b.y-p[1])<PR){b.pk=1;b.pt=.3;b.px=p[0];b.py=p[1];b.vx=b.vy=0;if(b.n==0)shot.cue=1;else shot.pk.push(b.n);snd(120,.2);break}if(b.pk)continue;
if(b.x<CL+R){b.x=CL+R;b.vx=Math.abs(b.vx)*.82;snd(200,.02)}if(b.x>CR-R){b.x=CR-R;b.vx=-Math.abs(b.vx)*.82;snd(200,.02)}if(b.y<CT+R){b.y=CT+R;b.vy=Math.abs(b.vy)*.82;snd(200,.02)}if(b.y>CB-R){b.y=CB-R;b.vy=-Math.abs(b.vy)*.82;snd(200,.02)}}
for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];if(a.pk||b.pk)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,ov=2*R-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const k=-1.96*vr/2;a.vx-=k*nx;a.vy-=k*ny;b.vx+=k*nx;b.vy+=k*ny;if(shot.first==null&&(a.n==0||b.n==0))shot.first=a.n==0?b.n:a.n;snd(500+Math.min(300,-vr*.3),.03);if(-vr>150)spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',3)}}}};
const ev=()=>{const p=turn,o=1-p,s=shot;let foul=0,why='',w=0;
if(s.cue){foul=1;why='Weiße versenkt'}else if(s.first==null){foul=1;why='Keine Kugel getroffen'}else if(grp[p]){if(s.ob>0?!own(p,s.first):s.first!=8){foul=1;why='Falsche Kugel zuerst'}}else if(s.first==8){foul=1;why='Schwarze zuerst getroffen'}
let pk=s.pk.slice();
if(pk.includes(8)){if(brk){const e=bs.find(b=>b.n==8);e.pk=0;e.x=600;e.y=265;e.vx=e.vy=0;pk=pk.filter(n=>n!=8);msg='Schwarze zurückgelegt'}else w=(grp[p]&&s.ob==0&&!foul)?p+1:o+1}
if(!w){if(!grp[p]&&!foul){const f=pk.find(n=>n!=8);if(f){grp[p]=f<8?'s':'h';grp[o]=f<8?'h':'s'}}
pk.forEach(n=>{if(grp[0])st[(n<8?'s':'h')==grp[0]?0:1]++;tray.push(n)});
const keep=!foul&&pk.some(n=>own(p,n));
if(foul){turn=o;bih=1;msg=why+' – Ball in Hand';const cb=bs[0];if(cb.pk){cb.pk=0;cb.x=240;cb.y=265;cb.vx=cb.vy=0}}else if(!keep){turn=o;if(!msg)msg=''}else msg=pk.length?'Weiter am Tisch!':''}
brk=0;mt=1.8;if(w){end=w;ph=3;rt=1.4;msg=w==p+1?'Schwarze versenkt!':'Schwarze regelwidrig!'}else{ph=bih?0:1;pt=now();dr=0;ai=null;aim0()}};
const clear=(ax,ay,bx,by,ign,m)=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;return bs.every(q=>{if(q===bs[0]||q===ign||q.pk)return true;const t=cl(((q.x-ax)*dx+(q.y-ay)*dy)/l2,0,1);return Math.hypot(q.x-(ax+dx*t),q.y-(ay+dy*t))>m})};
const plan=(cx,cy,p)=>{let bst=null;for(const t of onT().filter(b=>legal(p,b.n)))for(const k of PK){const px=k[0]+(400-k[0])*.05,py=k[1]+(265-k[1])*.05,dx=px-t.x,dy=py-t.y,d2=Math.hypot(dx,dy),ux=dx/d2,uy=dy/d2,gx=t.x-ux*2*R,gy=t.y-uy*2*R;if(gx<CL+R||gx>CR-R||gy<CT+R||gy>CB-R)continue;
const qx=gx-cx,qy=gy-cy,d1=Math.hypot(qx,qy);if(d1<1)continue;const cut=(qx/d1)*ux+(qy/d1)*uy;if(cut<.35||!clear(cx,cy,gx,gy,t,2*R*.98)||!clear(t.x,t.y,px,py,t,2*R*.98))continue;const sc=cut*100-(d1+d2)*.05;if(!bst||sc>bst.sc)bst={sc,a:Math.atan2(qy,qx),d:d1+d2}}return bst};
const aiShot=()=>{const cb=bs[0],e=LV([.05,.022,.005]);if(brk)return{a:Math.atan2(265-cb.y,560-cb.x),p:.97,t:1};const b=plan(cb.x,cb.y,1);if(b)return{a:b.a+rnd(-e,e),p:cl(Math.sqrt((cl(300+b.d*1.35,300,1250)*(1+rnd(-e,e)*2)-60)/1500),.15,1),t:1.1};
let m=1e9,t=null;onT().forEach(q=>{const d=Math.hypot(q.x-cb.x,q.y-cb.y);if(d<m&&legal(1,q.n)){m=d;t=q}});return{a:Math.atan2(t.y-cb.y,t.x-cb.x)+rnd(-e,e),p:.5,t:1}};
const aiPlace=()=>{let bst=null;for(let x=110;x<420;x+=35)for(let y=130;y<410;y+=35){if(!bs.every(b=>b===bs[0]||b.pk||Math.hypot(b.x-x,b.y-y)>2*R+2))continue;const r=plan(x,y,1);if(r&&(!bst||r.sc>bst.sc))bst={sc:r.sc,x,y}}if(bst)mvc(bst.x,bst.y);else mvc(240,265)};
rack();aim0();
return{first(f){turn=f},who(){return turn},key(k){if(S.cpu&&turn==1)return;if(k==(turn?'Enter':'Space')||(S.cpu&&(k=='Space'||k=='Enter'))){if(ph==0){ph=1;pt=now();aim0()}else shoot()}},
update(dt){mt-=dt;const hu=!(S.cpu&&turn==1);
if(ph==0){if(!hu){if(!ai){ai={t:.8}}ai.t-=dt;if(ai.t<=0){aiPlace();ph=1;pt=now();ai=null;aim0()}return}
const cb=bs[0],a=kx(turn),b2=ky(turn);if(a||b2)mvc(cb.x+a*200*dt,cb.y+b2*200*dt);
if(L.d&&L.dn>pt){mvc(L.x,L.y);dr=1}else if(dr){dr=0;ph=1;pt=now();aim0()}return}
if(ph==1){if(!hu){if(!ai)ai=aiShot();ai.t-=dt;ang+=Math.atan2(Math.sin(ai.a-ang),Math.cos(ai.a-ang))*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
ang+=kx(turn)*1.1*dt;pwr=cl(pwr-ky(turn)*.6*dt,.05,1);
if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=Math.atan2(py,px);pwr=cl(l/150,.05,1)}}else if(dr){dr=0;shoot()}return}
if(ph==2){for(let k=0;k<6;k++)step(dt/6);let mv=0;for(const b of bs){if(b.pk){b.pt-=dt;continue}const sp=Math.hypot(b.vx,b.vy);if(sp>0){const n=Math.max(0,sp*Math.exp(-dt)-25*dt),f=n<6?0:n/sp;b.vx*=f;b.vy*=f;if(f)mv=1}}
if(!mv&&bs.every(b=>!b.pk||b.pt<=0))ev();return}
rt-=dt;if(rt<=0)fin(end)},
draw(){c.drawImage(lc,0,0);c.textAlign='center';
bs.forEach(b=>{if(b.pk&&b.pt<=0)return;if(b.pk){const u=Math.max(0,b.pt/.3);dball(b.n,b.px+(b.x-b.px)*u,b.py+(b.y-b.py)*u,R*u)}else dball(b.n,b.x,b.y,R)});
const cb=bs[0];
if(ph==1){const r=ray(),ex=cb.x+Math.cos(ang)*r.t,ey=cb.y+Math.sin(ang)*r.t;c.setLineDash([8,8]);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(cb.x,cb.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([]);c.strokeStyle='#ffffffaa';c.beginPath();c.arc(ex,ey,R,0,7);c.stroke();
if(r.hit){const dx=r.hit.x-ex,dy=r.hit.y-ey,l=Math.hypot(dx,dy)||1;c.strokeStyle='#fde047';c.beginPath();c.moveTo(r.hit.x,r.hit.y);c.lineTo(r.hit.x+dx/l*50,r.hit.y+dy/l*50);c.stroke()}
const d0=R+8+pwr*60,bx=cb.x-Math.cos(ang)*d0,by=cb.y-Math.sin(ang)*d0;c.lineCap='round';c.strokeStyle='#d6a45f';c.lineWidth=6;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(ang)*230,by-Math.sin(ang)*230);c.stroke();c.strokeStyle='#fde68a';c.lineWidth=3;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(ang)*12,by-Math.sin(ang)*12);c.stroke();
rr(300,462,200,8,4,'#0008');rr(300,462,200*pwr,8,4,pwr>.8?'#ef4444':'#22c55e')}
if(ph==0){c.strokeStyle='#fde047';c.lineWidth=3;c.beginPath();c.arc(cb.x,cb.y,R+6+Math.sin(now()/150)*2,0,7);c.stroke();c.font='bold 18px system-ui';c.fillStyle='#fff';gl('#000',8);c.fillText('Weiße platzieren: ziehen/Pfeile · loslassen oder Leertaste/Enter bestätigt',W/2,92);ng()}
tray.forEach((n,k)=>dball(n,100+k*20,468,8));
c.font='bold 16px system-ui';[0,1].forEach(i=>{c.fillStyle=i?R:B;c.fillText(nm(i)+': '+(grp[i]?(grp[i]=='s'?'Volle':'Halbe'):'offen'),i?650:150,62)});
if(mt>0&&msg){c.font='bold 32px system-ui';c.globalAlpha=Math.min(1,mt*2);gl('#000',12);c.fillStyle='#fff';c.fillText(msg,W/2,96);ng();c.globalAlpha=1}
hud(st[0],st[1],nm(turn)+' ist dran'+(bih?' · Ball in Hand':''))}}};
RULES.pool='8-Ball: Nach dem Anstoss bekommt, wer zuerst legal eine Kugel versenkt, Volle (1–7) oder Halbe (9–15). Du bleibst am Zug, solange du eine eigene Kugel versenkst. Fouls (Weiße versenkt, falsche Kugel zuerst, nichts getroffen) geben dem Gegner Ball in Hand. Die 8 kommt erst zum Schluss – zu früh versenkt, heißt verloren.';
GAMES.push({id:'pool',n:'Pool',ic:'🎱',d:'8-Ball mit Fouls, Gruppen und Ball in Hand.',cat:'Sport',mk:pool,h:'Maus/Finger: vom Ball weg ziehen, loslassen stößt (Zuglänge = Kraft) · Tastatur: A/D zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2) · Ball in Hand: Weiße ziehen'});
/* ===== Minigolf ===== */
/* ===== Minigolf: 18 Bahnen im Pool, pro Spiel zufällig gewählt und teils gespiegelt; Anzahl = Zielwert ===== */
const MG_POOL=[
{n:'Mauer',t:[110,260],c:[690,260],par:2,w:[[380,170,28,200]]},
{n:'Zickzack',t:[100,120],c:[700,400],par:4,w:[[250,70,30,250],[520,200,30,250]],s:[[560,300,100,80]]},
{n:'Wasserbrücke',t:[100,260],c:[700,260],par:3,w:[[330,218,140,8],[330,294,140,8]],wt:[[330,70,140,380]],sf:[[330,226,140,68]]},
{n:'Windmühle',t:[100,400],c:[700,110],par:4,w:[[385,70,30,130],[385,320,30,130]],s:[[150,150,120,90]],wms:[[400,260,55,1.3]]},
{n:'Sandfalle',t:[100,400],c:[700,110],par:5,w:[[220,70,30,260],[400,190,30,260],[580,70,30,260]],s:[[250,340,130,90]],wt:[[470,70,90,100]]},
{n:'Treppe',t:[100,110],c:[700,410],par:4,w:[[30,170,530,24],[240,290,530,24]],s:[[470,350,150,70]]},
{n:'Bumper-Park',t:[100,260],c:[700,260],par:3,bp:[[300,190,28],[300,330,28],[460,260,34],[610,180,26],[610,340,26]]},
{n:'Portal',t:[100,260],c:[700,260],par:3,w:[[385,70,30,380]],po:[[300,140,500,380]],s:[[240,320,120,100]]},
{n:'Eisbahn',t:[100,260],c:[735,260],par:4,ic:[[190,70,420,380]],w:[[300,130,24,90],[300,300,24,90],[460,215,24,90]],wt:[[640,70,70,150],[640,300,70,150]]},
{n:'Turbo',t:[90,260],c:[735,260],par:3,w:[[220,196,380,12],[220,312,380,12]],bo:[[300,210,140,100,0,700]],wt:[[620,200,90,120]],sf:[[620,240,90,40]]},
{n:'Doppelmühle',t:[100,260],c:[700,260],par:3,wms:[[290,260,60,1.5],[510,260,60,-1.5]],s:[[640,330,120,100]]},
{n:'Trichter',t:[100,260],c:[710,260],par:3,dg:[[180,70,396,236],[180,450,396,284]],w:[[395,70,30,166],[395,284,30,166]],bp:[[560,260,22]]},
{n:'Insel',t:[100,260],c:[630,260],par:3,wt:[[500,100,250,320]],sf:[[500,242,80,36],[560,200,150,120]],s:[[250,360,150,70]]},
{n:'Schiebetüren',t:[100,260],c:[700,260],par:3,mb:[[250,200,26,100,0,1,120,1.1,0],[420,200,26,100,0,1,120,1.1,2.5],[590,200,26,100,0,1,120,1.1,1]]},
{n:'Flipper',t:[100,400],c:[720,110],par:4,bp:[[250,300,24],[360,200,26],[470,310,24],[580,200,26]],w:[[300,70,24,110],[560,330,24,120]]},
{n:'Mühlenteich',t:[100,260],c:[700,260],par:3,wt:[[300,70,200,380]],sf:[[300,210,200,80]],wms:[[400,250,34,1.8]]},
{n:'Sandkasten',t:[100,400],c:[700,110],par:4,s:[[200,70,150,250],[350,200,150,250],[500,70,150,250]],w:[[620,300,24,150]]},
{n:'Portal-Labyrinth',t:[100,260],c:[710,260],par:4,w:[[270,70,24,380],[530,70,24,380]],po:[[190,150,400,390],[400,130,640,380]]}
];
const mini=()=>{const NH=Math.min(S.t,MG_POOL.length),RB=7,FD=120,MS=8,BD=[[0,40,800,30],[0,450,800,30],[0,40,30,440],[770,40,30,440]],nm=i=>i?n2():n1;
  /* Bahnen wählen: zufällig, zusammen aufsteigend nach Schwierigkeit, zufällig gespiegelt */
  const prep=(m)=>{const fx=Math.random()<.5,fy=Math.random()<.5,g=JSON.parse(JSON.stringify(m));
    for(const k of['w','s','wt','sf','wms','bp','dg','mb','ic','bo','po'])g[k]=g[k]||[];
    const X=x=>fx?800-x:x,Y=y=>fy?520-y:y,R=(r)=>[fx?800-r[0]-r[2]:r[0],fy?520-r[1]-r[3]:r[1],r[2],r[3]];
    g.t=[X(g.t[0]),Y(g.t[1])];g.c=[X(g.c[0]),Y(g.c[1])];
    g.w=g.w.map(R);g.s=g.s.map(R);g.wt=g.wt.map(R);g.sf=g.sf.map(R);g.ic=g.ic.map(R);
    g.wms=g.wms.map(q=>[X(q[0]),Y(q[1]),q[2],q[3]*(fx!=fy?-1:1)]);
    g.bp=g.bp.map(q=>[X(q[0]),Y(q[1]),q[2]]);
    g.dg=g.dg.map(q=>[X(q[0]),Y(q[1]),X(q[2]),Y(q[3])]);
    g.po=g.po.map(q=>[X(q[0]),Y(q[1]),X(q[2]),Y(q[3])]);
    g.mb=g.mb.map(q=>{const r=R(q);return[r[0],r[1],r[2],r[3],fx?-q[4]:q[4],fy?-q[5]:q[5],q[6],q[7],q[8]]});
    g.bo=g.bo.map(q=>{const r=R(q);let a=q[4];if(fx)a=Math.PI-a;if(fy)a=-a;return[r[0],r[1],r[2],r[3],a,q[5]]});
    return g};
  const pool=MG_POOL.map((m,i)=>({m,k:m.par+Math.random()*1.6})).sort(()=>Math.random()-.5).slice(0,NH).sort((a,b)=>a.k-b.k);
  const HL=pool.map(o=>prep(o.m));
  const P=[0,1].map(()=>({x:0,y:0,vx:0,vy:0,done:0,st:0,tot:0,h:[],lx:0,ly:0,pz:-1}));
  let hi=0,fo=0,turn=0,ph=0,ang=0,pwr=.5,tmr=0,pt=now(),dr=0,ai=null,msg='',mt=0,rt=0,sim=0,DF=null;const lc=document.createElement('canvas');lc.width=W;lc.height=H;
  const snd2=(...a)=>{if(!sim)snd(...a)};
  const inR=(r,x,y)=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3];
  const rcol=(p,r)=>{const cx=cl(p.x,r[0],r[0]+r[2]),cy=cl(p.y,r[1],r[1]+r[3]),dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy);if(d<RB){const nx=d>.001?dx/d:0,ny=d>.001?dy/d:-1;p.x=cx+nx*RB;p.y=cy+ny*RB;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.8*vn*nx;p.vy-=1.8*vn*ny;if(vn<-60)snd2(260,.04)}}};
  const seg=(p,ax,ay,bx,by,r)=>{const dx=bx-ax,dy=by-ay,t=cl(((p.x-ax)*dx+(p.y-ay)*dy)/(dx*dx+dy*dy),0,1),px=ax+dx*t,py=ay+dy*t,ex=p.x-px,ey=p.y-py,d=Math.hypot(ex,ey)||1;if(d<RB+r){const nx=ex/d,ny=ey/d;p.x=px+nx*(RB+r);p.y=py+ny*(RB+r);const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.8*vn*nx;p.vy-=1.8*vn*ny;snd2(300,.04)}}};
  const mbR=(b,t)=>{const o=Math.sin(t*b[7]+b[8])*b[6];return[b[0]+b[4]*o,b[1]+b[5]*o,b[2],b[3]]};
  /* Physik eines Schritts (4 Teilschritte). Gibt 'water', 'sink' oder 0 zurück. */
  function phys(p,dt,tm,h){
    for(let k=0;k<4;k++){
      const s4=dt/4,tk=tm+k*s4;p.x+=p.vx*s4;p.y+=p.vy*s4;
      for(const r of BD)rcol(p,r);for(const r of h.w)rcol(p,r);
      for(const b of h.mb)rcol(p,mbR(b,tk));
      for(const l of h.dg)seg(p,l[0],l[1],l[2],l[3],5);
      for(const m of h.wms){const a=tk*m[3],dx=Math.cos(a)*m[2],dy=Math.sin(a)*m[2];seg(p,m[0]-dx,m[1]-dy,m[0]+dx,m[1]+dy,4)}
      for(const b of h.bp){const dx=p.x-b[0],dy=p.y-b[1],d=Math.hypot(dx,dy);if(d<RB+b[2]){const nx=dx/(d||1),ny=d?dy/d:-1;p.x=b[0]+nx*(RB+b[2]);p.y=b[1]+ny*(RB+b[2]);const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=2*vn*nx;p.vy-=2*vn*ny;p.vx+=nx*160;p.vy+=ny*160;snd2(520,.05,'triangle')}}}
      for(const b of h.bo)if(inR(b,p.x,p.y)){p.vx+=Math.cos(b[4])*b[5]*s4;p.vy+=Math.sin(b[4])*b[5]*s4}
      for(let i=0;i<h.po.length;i++){const q=h.po[i];for(let e=0;e<2;e++){const id=i*2+e;if(p.pz!==id&&Math.hypot(p.x-q[e*2],p.y-q[e*2+1])<13){p.x=q[(1-e)*2];p.y=q[(1-e)*2+1];p.pz=i*2+1-e;snd2(700,.12,'sine')}}}
      if(p.pz>=0){const q=h.po[p.pz>>1],e=p.pz&1;if(Math.hypot(p.x-q[e*2],p.y-q[e*2+1])>26)p.pz=-1}
      let sp=Math.hypot(p.vx,p.vy);const dec=h.ic.some(r=>inR(r,p.x,p.y))?40:h.s.some(r=>inR(r,p.x,p.y))?560:FD;
      if(sp>0){const n=Math.max(0,sp-dec*s4);p.vx*=n/sp;p.vy*=n/sp;sp=n}
      if(h.wt.some(r=>inR(r,p.x,p.y))&&!h.sf.some(r=>inR(r,p.x,p.y)))return'water';
      const d=Math.hypot(p.x-h.c[0],p.y-h.c[1]);if(d<11&&sp<420)return'sink';if(d<18&&sp<200){p.vx+=(h.c[0]-p.x)*8*s4;p.vy+=(h.c[1]-p.y)*8*s4}
    }
    return 0
  }
  /* Entfernungsfeld zum Loch (für den Computer) */
  const GS=12,GX=Math.ceil(W/GS),GY=Math.ceil(H/GS);
  function field(h){
    const blk=new Uint8Array(GX*GY);
    const segD=(x,y,l)=>{const dx=l[2]-l[0],dy=l[3]-l[1],t=cl(((x-l[0])*dx+(y-l[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-l[0]-dx*t,y-l[1]-dy*t)};
    for(let gy=0;gy<GY;gy++)for(let gx=0;gx<GX;gx++){
      const x=gx*GS+GS/2,y=gy*GS+GS/2;let b=0;
      for(const r of BD)if(x>r[0]-RB&&x<r[0]+r[2]+RB&&y>r[1]-RB&&y<r[1]+r[3]+RB)b=1;
      for(const r of h.w)if(x>r[0]-RB&&x<r[0]+r[2]+RB&&y>r[1]-RB&&y<r[1]+r[3]+RB)b=1;
      for(const l of h.dg)if(segD(x,y,l)<RB+5)b=1;
      for(const q of h.bp)if(Math.hypot(x-q[0],y-q[1])<RB+q[2])b=1;
      if(h.wt.some(r=>inR(r,x,y))&&!h.sf.some(r=>inR(r,x,y)))b=1;
      blk[gy*GX+gx]=b
    }
    const df=new Float32Array(GX*GY).fill(1e4),cell=(x,y)=>cl(Math.floor(y/GS),0,GY-1)*GX+cl(Math.floor(x/GS),0,GX-1);
    const link=new Map();h.po.forEach(q=>{const a=cell(q[0],q[1]),b=cell(q[2],q[3]);link.set(a,b);link.set(b,a)});
    const qu=[cell(h.c[0],h.c[1])];df[qu[0]]=0;
    for(let i=0;i<qu.length;i++){const c0=qu[i],gx=c0%GX,gy=c0/GX|0;
      const nb=[];if(gx>0)nb.push(c0-1);if(gx<GX-1)nb.push(c0+1);if(gy>0)nb.push(c0-GX);if(gy<GY-1)nb.push(c0+GX);if(link.has(c0))nb.push(link.get(c0));
      for(const n of nb)if(!blk[n]&&df[n]>df[c0]+GS+.01){df[n]=df[c0]+GS;qu.push(n)}}
    return{df,cell}
  }
  const fieldAt=(x,y)=>DF.df[DF.cell(x,y)];
  const simShot=(h,x,y,a,pw,t0)=>{const v=60+pw*840,p={x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,pz:-1};let t=t0;sim=1;let r;
    for(let i=0;i<540;i++){const e=phys(p,1/60,t,h);t+=1/60;if(e=='sink'){r={k:'sink',t:i/60};break}if(e=='water'){r={k:'water'};break}if(Math.hypot(p.vx,p.vy)<14){r={k:'stop',x:p.x,y:p.y};break}}
    sim=0;return r||{k:'stop',x:p.x,y:p.y}};
  const paint=()=>{const h=HL[hi],sz=Math.round(W*KS);if(lc.width!=sz){lc.width=sz;lc.height=Math.round(H*KS)}const g=lc.getContext('2d');g.setTransform(KS,0,0,KS,0,0);g.fillStyle='#78350f';g.fillRect(0,0,W,H);
    for(let x=30;x<770;x+=40){g.fillStyle=((x-30)/40|0)%2?'#16a34a':'#22c55e';g.fillRect(x,70,40,380)}
    h.ic.forEach(r=>{g.fillStyle='#bae6fdcc';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#ffffff99';g.lineWidth=2;for(let k=0;k<22;k++){const x=r[0]+(k*67)%r[2],y=r[1]+(k*41)%r[3];g.beginPath();g.moveTo(x,y);g.lineTo(x+16,y-8);g.stroke()}});
    h.s.forEach(r=>{g.fillStyle='#fcd34d';g.beginPath();g.roundRect(r[0],r[1],r[2],r[3],24);g.fill();g.fillStyle='#f59e0b88';for(let k=0;k<14;k++)g.fillRect(r[0]+14+(k*37)%(r[2]-28),r[1]+12+(k*53)%(r[3]-24),3,3)});
    h.wt.forEach(r=>{g.fillStyle='#0ea5e9';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#bae6fd';g.lineWidth=2;for(let y=r[1]+14;y<r[1]+r[3]-6;y+=18){g.beginPath();g.moveTo(r[0]+10,y);g.quadraticCurveTo(r[0]+r[2]/2,y-8,r[0]+r[2]-10,y);g.stroke()}});
    h.sf.forEach(r=>{g.fillStyle='#a16207';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#78350f';g.lineWidth=2;for(let x=r[0]+10;x<r[0]+r[2];x+=14){g.beginPath();g.moveTo(x,r[1]);g.lineTo(x,r[1]+r[3]);g.stroke()}});
    h.bo.forEach(r=>{g.fillStyle='#1e293b';g.fillRect(r[0],r[1],r[2],r[3]);g.save();g.beginPath();g.rect(r[0],r[1],r[2],r[3]);g.clip();g.translate(r[0]+r[2]/2,r[1]+r[3]/2);g.rotate(r[4]);g.strokeStyle='#facc15';g.lineWidth=5;g.lineCap='round';for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*22-8,-14);g.lineTo(k*22+6,0);g.lineTo(k*22-8,14);g.stroke()}g.restore();g.strokeStyle='#facc15';g.lineWidth=2;g.strokeRect(r[0],r[1],r[2],r[3])});
    BD.concat(h.w).forEach(r=>{g.fillStyle='#0004';g.fillRect(r[0]+5,r[1]+7,r[2],r[3]);g.fillStyle='#b45309';g.fillRect(r[0],r[1],r[2],r[3]);g.fillStyle='#fbbf24';g.fillRect(r[0],r[1],r[2],3)});
    h.dg.forEach(l=>{g.lineCap='round';g.strokeStyle='#0004';g.lineWidth=11;g.beginPath();g.moveTo(l[0]+4,l[1]+6);g.lineTo(l[2]+4,l[3]+6);g.stroke();g.strokeStyle='#b45309';g.lineWidth=10;g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();g.strokeStyle='#fbbf24';g.lineWidth=3;g.stroke()});
    h.bp.forEach(q=>{g.fillStyle='#0004';g.beginPath();g.arc(q[0]+4,q[1]+6,q[2],0,7);g.fill();g.fillStyle='#ef4444';g.beginPath();g.arc(q[0],q[1],q[2],0,7);g.fill();g.fillStyle='#fecaca';g.beginPath();g.arc(q[0],q[1],q[2]*.62,0,7);g.fill();g.fillStyle='#ef4444';g.beginPath();g.arc(q[0],q[1],q[2]*.3,0,7);g.fill()});
    g.fillStyle='#ffffff55';g.beginPath();g.arc(h.t[0],h.t[1],16,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(h.c[0],h.c[1],10,0,7);g.fill();g.strokeStyle='#e5e7eb';g.lineWidth=2;g.stroke()};
  const aim0=()=>{const p=P[turn],q=HL[hi].c;ang=Math.atan2(q[1]-p.y,q[0]-p.x);pwr=.5};
  const startHole=()=>{const h=HL[hi];DF=field(h);P.forEach((p,i)=>{p.x=h.t[0];p.y=h.t[1]+(i?9:-9);p.vx=p.vy=0;p.done=0;p.st=0;p.pz=-1;p.lx=p.x;p.ly=p.y});turn=(hi+fo)%2;ph=0;pt=now();dr=0;ai=null;paint();aim0();msg=(hi+1)+'. '+h.n;mt=1.6};
  const holeEnd=()=>{P.forEach(p=>{p.h.push(p.st);p.tot+=p.st});ph=2;rt=2.4;msg='Bahn '+(hi+1)+': '+P[0].st+' : '+P[1].st;mt=2.4};
  const endTurn=()=>{const p=P[turn];if(!p.done&&p.st>=MS){p.done=1;msg='Maximal '+MS+' Schläge';mt=1.2}const o=1-turn;if(p.done&&P[o].done){holeEnd();return}turn=P[o].done?turn:o;ph=0;pt=now();dr=0;ai=null;aim0()};
  const shoot=()=>{if(ph!=0)return;const p=P[turn];p.lx=p.x;p.ly=p.y;p.pz=-1;p.st++;const v=60+pwr*840;p.vx=Math.cos(ang)*v;p.vy=Math.sin(ang)*v;ph=1;snd(400,.05)};
  const water=p=>{p.st++;msg='Wasser! +1 Strafschlag';mt=1.3;spark(p.x,p.y,'#7dd3fc',20);snd(160,.3,'sawtooth');p.x=p.lx;p.y=p.ly;p.vx=p.vy=0;p.pz=-1;endTurn()};
  const sink=p=>{const q=HL[hi].c;p.done=1;p.x=q[0];p.y=q[1];p.vx=p.vy=0;msg=p.st==1?'Hole in one!':'Eingelocht!';mt=1.3;spark(q[0],q[1],turn?R:B,30);snd(900,.3,'triangle');endTurn()};
  const roll=dt=>{const p=P[turn],h=HL[hi],e=phys(p,dt,tmr,h);if(e=='water'){water(p);return}if(e=='sink'){sink(p);return}if(Math.hypot(p.vx,p.vy)<14){p.vx=p.vy=0;endTurn()}};
  /* Computer: viele Schläge in der echten Physik simulieren und den besten nehmen */
  const aiShot=()=>{const p=P[1],h=HL[hi],t=1+rnd(0,.5),t0=tmr+t,C=[];
    const cost=(r,pw)=>r.k=='sink'?-1000+r.t*4+pw*30:r.k=='water'?3000:fieldAt(r.x,r.y);
    const tr=(a,pw)=>{C.push({a,p:pw,c:cost(simShot(h,p.x,p.y,a,pw,t0),pw)})};
    for(let i=0;i<72;i++)for(const pw of[.2,.35,.5,.65,.8,1])tr(i*Math.PI/36,pw);
    C.sort((a,b)=>a.c-b.c);
    C.slice(0,4).forEach(b=>{for(let da=-3;da<=3;da++)for(const dp of[-.05,0,.05])if(da||dp)tr(b.a+da*Math.PI/180,cl(b.p+dp,.05,1))});
    C.sort((a,b)=>a.c-b.c);
    const e=LV([.16,.07,.03]);let pk;
    if(DI()==0)pk=C[Math.random()*Math.min(10,C.length)|0];
    else{const R2=C.slice(0,8).map(b=>{let m=0;for(let k=0;k<4;k++)m+=cost(simShot(h,p.x,p.y,b.a+rnd(-e,e),cl(b.p*(1+rnd(-e,e)*2),.05,1),t0),b.p);return{a:b.a,p:b.p,c:m/4}});R2.sort((a,b)=>a.c-b.c);pk=DI()==1?R2[Math.random()*2|0]:R2[0]}
    let a=pk.a+rnd(-e,e);if(DI()==0&&Math.random()<.18)a+=rnd(-.3,.3);
    return{a,p:cl(pk.p*(1+rnd(-e,e)*2),.05,1),t}};
  startHole();
  return{first(f){fo=f;turn=f},who(){return turn},key(k){if(ph!=0||(S.cpu&&turn==1))return;if(k=='Space'||k=='Enter'){if(S.cpu||k==(turn?'Enter':'Space'))shoot()}},
  update(dt){tmr+=dt;mt-=dt;
    if(ph==0){if(S.cpu&&turn==1){if(!ai)ai=aiShot();ai.t-=dt;ang+=(ai.a-ang)*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
      ang+=kx(turn)*1.8*dt;pwr=cl(pwr-ky(turn)*.6*dt,.05,1);
      if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=Math.atan2(py,px);pwr=cl(l/150,.05,1)}}else if(dr){dr=0;shoot()}return}
    if(ph==1){roll(dt);return}
    rt-=dt;if(rt<=0){if(hi>=NH-1){const a=P[0].tot,b=P[1].tot,l0=P[0].h[NH-1],l1=P[1].h[NH-1],f0=P[0].h[0],f1=P[1].h[0];fin(a<b?1:a>b?2:l0<l1?1:l0>l1?2:f0<=f1?1:2)}else{hi++;startHole()}}},
  draw(){if(lc.width!=Math.round(W*KS))paint();c.drawImage(lc,0,0,W,H);const h=HL[hi],q=h.c;
    for(const b of h.mb){const r=mbR(b,tmr);c.fillStyle='#0004';c.fillRect(r[0]+5,r[1]+7,r[2],r[3]);c.fillStyle='#7c3aed';c.fillRect(r[0],r[1],r[2],r[3]);c.fillStyle='#c4b5fd';c.fillRect(r[0],r[1],r[2],3)}
    h.po.forEach((pp,i)=>{for(let e=0;e<2;e++){const x=pp[e*2],y=pp[e*2+1],col=['#a78bfa','#f472b6','#34d399'][i%3];c.save();c.translate(x,y);c.rotate(tmr*(e?-2:2));for(let k=0;k<3;k++){c.strokeStyle=col;c.globalAlpha=.9-k*.25;c.lineWidth=4;c.beginPath();c.arc(0,0,14-k*4,k,k+4.2);c.stroke()}c.restore();c.globalAlpha=1}});
    c.strokeStyle='#e5e7eb';c.lineWidth=3;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]-38);c.stroke();c.fillStyle='#ef4444';c.beginPath();c.moveTo(q[0],q[1]-38);c.lineTo(q[0]+20,q[1]-31);c.lineTo(q[0],q[1]-24);c.fill();
    for(const m of h.wms){const a=tmr*m[3],dx=Math.cos(a)*m[2],dy=Math.sin(a)*m[2];c.lineCap='round';c.strokeStyle='#0004';c.lineWidth=9;c.beginPath();c.moveTo(m[0]-dx+4,m[1]-dy+6);c.lineTo(m[0]+dx+4,m[1]+dy+6);c.stroke();c.strokeStyle='#f8fafc';c.lineWidth=8;c.beginPath();c.moveTo(m[0]-dx,m[1]-dy);c.lineTo(m[0]+dx,m[1]+dy);c.stroke();c.strokeStyle='#ef4444';c.lineWidth=3;c.stroke();circ(m[0],m[1],8,'#7c2d12')}
    P.forEach((p,i)=>{if(p.done)return;c.fillStyle='#0004';c.beginPath();c.ellipse(p.x+2,p.y+3,RB,RB*.7,0,0,7);c.fill();circ(p.x,p.y,RB,i?R:B);circ(p.x-2,p.y-2,2.5,'#ffffffcc')});
    if(ph==0){const p=P[turn];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,RB+5+Math.sin(now()/200)*2,0,7);c.stroke();
      c.setLineDash([8,8]);c.lineWidth=3;c.beginPath();c.moveTo(p.x,p.y);const L2=30+pwr*220;c.lineTo(p.x+Math.cos(ang)*L2,p.y+Math.sin(ang)*L2);c.stroke();c.setLineDash([]);
      rr(300,458,200,10,5,'#0008');rr(300,458,200*pwr,10,5,pwr>.8?'#ef4444':'#22c55e')}
    c.font='bold 16px system-ui';c.fillStyle=B;c.fillText(n1+': '+P[0].st,100,62);c.fillStyle=R;c.fillText(n2()+': '+P[1].st,700,62);
    if(mt>0){c.font='bold 38px system-ui';c.globalAlpha=Math.min(1,mt*2);gl('#000',12);c.fillStyle='#fff';c.fillText(msg,W/2,110);ng();c.globalAlpha=1}
    hud(P[0].tot,P[1].tot,'Bahn '+(hi+1)+'/'+NH+' · '+h.n+' · Par '+h.par+' · '+nm(turn)+' ist dran · weniger Schläge gewinnt')}}};
RULES.mini='Ihr spielt abwechselnd dieselben Bahnen, jedes Spiel mit anderen Maps aus einem Pool von 18 (der Zielwert bestimmt, wie viele). Ziehen bestimmt Richtung und Kraft. Sand bremst, Eis rutscht, Wasser kostet einen Strafschlag, Bumper schleudern den Ball weg, Portale teleportieren, Boost-Felder beschleunigen, Windmühlen und Schiebetüren blockieren. Maximal 8 Schläge pro Bahn. Wer insgesamt weniger Schläge braucht, gewinnt.';
GAMES.push({id:'mini',n:'Minigolf',ic:'⛳',d:'18 Bahnen mit Sand, Eis, Portalen, Bumpern und Windmühlen.',cat:'Geschick',mk:mini,h:'Maus/Finger: vom Ball weg ziehen, loslassen schlägt (Zuglänge = Kraft) · Tastatur: A/D oder ←/→ zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* ===== Micro Racers: Strecken ===== */
const MICRO_MAPS=(()=>{
  const ell=(rx,ry)=>()=>{const o=[];for(let i=0;i<360;i++){const a=i/360*Math.PI*2;o.push([Math.cos(a)*rx,Math.sin(a)*ry])}return o};
  const har=(am,ph)=>()=>{const o=[];for(let i=0;i<240;i++){const a=i/240*Math.PI*2;let r=1;for(let k=2;k<=7;k++)r+=am[k]*Math.cos(k*a+ph[k]);o.push([Math.cos(a)*345*r,Math.sin(a)*136*r])}return o};
  const rp=(P,rad)=>()=>{const o=[],n=P.length;for(let i=0;i<n;i++){const v=P[i],p=P[(i+n-1)%n],q=P[(i+1)%n],lp=Math.hypot(p[0]-v[0],p[1]-v[1]),lq=Math.hypot(q[0]-v[0],q[1]-v[1]),d=Math.min(rad,lp/2,lq/2),A=[v[0]+(p[0]-v[0])/lp*d,v[1]+(p[1]-v[1])/lp*d],B=[v[0]+(q[0]-v[0])/lq*d,v[1]+(q[1]-v[1])/lq*d];for(let k=0;k<=16;k++){const t=k/16,u=1-t;o.push([u*u*A[0]+2*u*t*v[0]+t*t*B[0],u*u*A[1]+2*u*t*v[1]+t*t*B[1]])}}return o};
  const R=[[0,0],[690,0],[690,272],[0,272]];
  return [
    {n:'Classic Oval',fix:1,g:ell(250,128)},
    {n:'Stadium',g:rp(R,136)},
    {n:'Rounded Box',g:rp(R,120)},
    {n:'Wedge',g:rp([[0,0],[690,50],[690,222],[0,272]],130)},
    {n:'Chicane',g:har([0, 0, -0.202, 0.006, -0.049, 0.017, 0.024, 0.003],[3.73, 1.43, 2.54, 4.52, 5.44, 1.59, 3.08, 3.82])},
    {n:'Bay',g:har([0, 0, -0.022, -0.031, -0.058, -0.044, -0.024, -0.014],[1.48, 2.54, 2.55, 5.35, 6.22, 1.94, 2.94, 4.92])},
    {n:'Lagoon',g:har([0, 0, 0.104, 0.035, 0.015, -0.027, -0.006, 0.024],[5.63, 0.92, 2.55, 2.73, 5.25, 4.29, 0.22, 4.78])},
    {n:'Peanut',g:har([0, 0, -0.081, -0.033, -0.099, -0.011, 0.021, -0.002],[3.78, 2.5, 3.09, 5.82, 6.25, 0.47, 0.08, 4.57])},
    {n:'Zigzag',g:har([0, 0, -0.018, 0.141, 0.108, 0.074, -0.048, 0.015],[0.3, 0.32, 3.58, 1.17, 3.51, 3.74, 3.62, 0.56])},
    {n:'Ridge',g:har([0, 0, 0.074, 0.097, -0.063, -0.003, 0.029, 0.022],[1.24, 4.04, 0.6, 4.09, 5.59, 1.54, 5.11, 1.74])},
    {n:'Hook',g:har([0, 0, 0.078, 0.031, 0.071, 0.057, -0.041, -0.034],[4.97, 4.84, 5.43, 3.79, 4.02, 6.1, 4.21, 5.67])},
    {n:'Pear',g:har([0, 0, -0.02, -0.129, 0.019, 0.079, -0.017, -0.015],[2.81, 5.69, 4.16, 3.47, 1.68, 3.44, 0.47, 3.26])}
  ]})();
let microLast=-1;
/* Strecke als gleichmaessig abgetastete Mittellinie (N Punkte) in die Spielflaeche einpassen */
function microBuild(m,N,flip,rev){
  const box={x:55,y:136,w:690,h:272},pts=m.g(),L=[0];for(let i=1;i<=pts.length;i++){const a=pts[i-1],b=pts[i%pts.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const per=L[pts.length],r=[];let j=0;
  for(let i=0;i<N;i++){const d=i/N*per;while(L[j+1]<d)j++;const a=pts[j],b=pts[(j+1)%pts.length],u=(d-L[j])/(L[j+1]-L[j]||1);r.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}
  let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;r.forEach(p=>{mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])});
  const k=m.fix?1:Math.min(1500/per,box.w/(mxx-mnx),box.h/(mxy-mny)),ox=box.x+box.w/2-(mnx+mxx)/2*k,oy=box.y+box.h/2-(mny+mxy)/2*k;
  let t=r.map(p=>({x:ox+p[0]*k,y:oy+p[1]*k}));
  if(flip)t=t.map(p=>({x:2*box.x+box.w-p.x,y:p.y}));
  if(rev)t.reverse();
  /* Start auf einem moeglichst geraden Stueck */
  const cv=t.map((_,i)=>{const a=t[(i+N-3)%N],b=t[i],c=t[(i+3)%N];return Math.abs(Math.atan2((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x),(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y)))}),
    sm=i=>{let s=0;for(let q=-7;q<=7;q++)s+=cv[(i+q+N)%N];return s};
  let best=0;for(let i=0;i<N;i++)if(sm(i)<sm(best))best=i;
  const out=t.map((_,i)=>t[(i+best)%N]);
  /* Turbo-Pad auf dem geradesten Stueck in der Rundenmitte */
  const cv2=out.map((_,i)=>cv[(i+best)%N]),sm2=i=>{let s=0;for(let q=-5;q<=5;q++)s+=cv2[(i+q+N)%N];return s};let pad=45;for(let i=45;i<=75;i++)if(sm2(i)<sm2(pad))pad=i;
  return{pts:out,pad}}
/* ===== Micro Racers ===== */
const micro=()=>{
  const width=LV([94,80,66]),laps={3:2,5:3,7:5}[S.t]||3,N=120;let mi;do mi=Math.floor(Math.random()*MICRO_MAPS.length);while(mi===microLast&&MICRO_MAPS.length>1);microLast=mi;
  const map=MICRO_MAPS[mi],built=microBuild(map,N,Math.random()<.5,Math.random()<.5),track=built.pts,padIdx=built.pad,cars=[],gestures={},marks=[],smoke=[];let countdown=1.7,elapsed=0;
  // Fest entworfene Baumgruppen, Blumenbeete und eine Teichlichtung.
  // Nur Motive mit genügend Abstand zu Fahrbahn und Bildrand werden gezeichnet.
  const scenery=[
    ['tree',52,134,19,.2],['tree',87,119,15,.8],['bush',49,176,10,.4],['flower',82,159,9,.2],
    ['tree',133,98,17,.4],['tree',281,105,19,.8],['tree',316,117,15,.2],['bush',260,125,9,.8],
    ['flower',362,112,9,.6],['tree',496,103,17,.2],['bush',532,127,11,.4],
    ['tree',667,111,19,.5],['tree',710,103,16,.8],['tree',750,136,18,.2],['bush',726,152,11,.2],
    ['rock',761,193,10,.7],['tree',752,258,20,.8],['tree',721,235,16,.4],['bush',755,297,11,.2],
    ['tree',754,380,19,.3],['tree',719,406,17,.8],['flower',750,434,9,.5],['rock',684,423,9,.4],
    ['tree',640,437,17,.3],['bush',605,452,11,.1],['flower',564,433,9,.2],
    ['tree',483,443,18,.8],['bush',440,449,11,.6],['tree',328,438,18,.3],
    ['rock',267,445,10,.6],['tree',194,432,20,.2],['tree',155,447,17,.6],['flower',255,419,9,.4],
    ['bush',75,433,12,.2],['tree',52,388,20,.8],['tree',88,404,17,.5],['flower',104,370,9,.6],
    ['tree',52,298,19,.3],['rock',83,276,8,.4],['bush',52,227,11,.8],
    ['tree',303,245,18,.2],['tree',337,225,17,.8],['bush',325,277,11,.4],
    ['rock',372,236,10,.2],['flower',357,289,9,.6],['bush',450,324,9,.4],
    ['tree',495,268,18,.8],['tree',523,304,16,.2],['flower',484,312,9,.3]
  ];
  const gap=(x,y)=>track.reduce((min,p)=>Math.min(min,Math.hypot(x-p.x,y-p.y)),Infinity);
  const clear=width/2+19;
  const pond=[[410,270,49,32],[443,254,36,23],[375,269,28,18]]
    .find(([x,y,rx])=>gap(x,y)>clear+rx+7);
  const deco=scenery.filter(([,x,y,r])=>
    x-r-6>=0&&x+r+6<=W&&y-r-8>=85&&y+r+8<=H&&gap(x,y)>clear+r+6&&
    (!pond||Math.hypot((x-pond[0])/(pond[2]+r+13),(y-pond[1])/(pond[3]+r+13))>=1)
  ).map(([t,x,y,r,v])=>({t,x,y,r,v}));
  if(pond){const [x,y,rx,ry]=pond;deco.push({t:'pond',x,y,rx,ry})}
  deco.sort((a,b)=>a.y-b.y);
  const tires=[];{
    /* Reifenstapel an den Aussenseiten enger Kurven */
    const cvx=track.map((_,i)=>{const a=track[(i+N-4)%N],b=track[i],c2=track[(i+4)%N],cr=(b.x-a.x)*(c2.y-b.y)-(b.y-a.y)*(c2.x-b.x),ang=Math.atan2(cr,(b.x-a.x)*(c2.x-b.x)+(b.y-a.y)*(c2.y-b.y));return ang});
    const idxs=cvx.map((v,i)=>[Math.abs(v),i]).sort((a,b)=>b[0]-a[0]),used=[];
    for(const[v,i]of idxs){if(tires.length>=7||v<.5)break;if(used.some(u=>Math.min(Math.abs(u-i),N-Math.abs(u-i))<14))continue;used.push(i);
      const a=track[(i+N-1)%N],b=track[(i+1)%N],tl=Math.atan2(b.y-a.y,b.x-a.x),side=cvx[i]>0?-1:1,ox=Math.sin(tl)*-side,oy=Math.cos(tl)*side,off=width/2+22;
      for(let k=-1;k<=1;k++){const bi=track[(i+k*3+N)%N],x=bi.x+ox*off,y=bi.y+oy*off;if(x>14&&x<786&&y>82&&y<468&&gap(x,y)>width/2+12)tires.push({x,y,c:k%2?'#e8e2d4':'#d85a47'})}}
  }
  const tangent=i=>Math.atan2(track[(i+2)%N].y-track[i].y,track[(i+2)%N].x-track[i].x);
  {const t0=Math.atan2(track[2].y-track[0].y,track[2].x-track[0].x);for(let i=0;i<2;i++){const o=i?17:-17;cars.push({x:track[0].x+Math.sin(t0)*o,y:track[0].y-Math.cos(t0)*o,a:t0,m:t0,slip:0,speed:0,next:1,lap:0,progress:0,boost:0,boostLap:-1,trail:[],wl:null})}}
  const nearest=q=>{let idx=0,d=Infinity;track.forEach((p,i)=>{const v=Math.hypot(q.x-p.x,q.y-p.y);if(v<d){d=v;idx=i}});return{idx,d}};
  const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const api={dbg:{track,cars,map},dragStart(x,y,p,id){gestures[id]={x,y,p}},dragMove(x,y,p,id){const u=gestures[id];if(u){u.dx=x-u.x;u.dy=y-u.y}},dragEnd(x,y,p,id){delete gestures[id]},dragCancel(p,id){delete gestures[id]},
    update(dt){marks.forEach(k=>k.t-=dt*.3);while(marks.length&&marks[0].t<=0)marks.shift();for(let k=smoke.length-1;k>=0;k--){const p=smoke[k];p.t-=dt*1.6;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t<=0)smoke.splice(k,1)}if(countdown>0){countdown-=dt;return}elapsed+=dt;cars.forEach((q,i)=>{const near=nearest(q);let dx=0,dy=0,desired=q.a,steering=false;
      if(i&&S.cpu){const target=track[(near.idx+Math.round(LV([6,7,8])))%N];dx=target.x-q.x;dy=target.y-q.y;steering=true}
      else{dx=kx(i);dy=ky(i);for(const u of Object.values(gestures))if(u.p===i||S.cpu&&i===0){dx+=(u.dx||0)/45;dy+=(u.dy||0)/45}steering=Math.hypot(dx,dy)>.16}
      if(steering)desired=Math.atan2(dy,dx);else if(DI()===0&&near.d>width*.32)desired=tangent(near.idx);
      const difference=angle(desired-q.a);q.a+=cl(difference,-LV([5.2,4.7,4.3])*dt,LV([5.2,4.7,4.3])*dt);
      /* Natuerliches Driften: Auto-Ausrichtung und Fahrtrichtung sind getrennt. In Kurven rutscht das Heck, beim Gegenlenken/Geradeaus greift der Grip wieder. */
      {let sl=angle(q.a-q.m);q.m+=sl*Math.min(1,(Math.abs(sl)<.2?4.6:2.3)*dt);sl=angle(q.a-q.m);if(Math.abs(sl)>1.15){q.m=q.a-Math.sign(sl)*1.15;sl=Math.sign(sl)*1.15}q.slip=sl}
      const offroad=near.d>width/2-8,brake=(!i||!S.cpu)&&(K[i?'Enter':'Space']);q.boost=Math.max(0,q.boost-dt);
      const base=i&&S.cpu?LV([150,192,230]):LV([196,224,254]),targetSpeed=(brake?70:base)*(offroad?.5:1)*(Math.abs(difference)>1?.65:1)*(q.boost>0?1.32:1)*(1-.08*Math.min(1,Math.abs(q.slip)/.6));q.speed+=(targetSpeed-q.speed)*Math.min(1,dt*4);q.x+=Math.cos(q.m)*q.speed*dt;q.y+=Math.sin(q.m)*q.speed*dt;
      if(S.anim&&Math.abs(q.slip)>.17&&q.speed>85){const bx=q.x-Math.cos(q.a)*11,by=q.y-Math.sin(q.a)*11,nx=-Math.sin(q.a)*8,ny=Math.cos(q.a)*8,w=[[bx+nx,by+ny],[bx-nx,by-ny]];if(q.wl)for(let k=0;k<2;k++)marks.push({x1:q.wl[k][0],y1:q.wl[k][1],x2:w[k][0],y2:w[k][1],t:1});q.wl=w;if(Math.random()<.6)smoke.push({x:bx,y:by,vx:rnd(-12,12),vy:rnd(-12,12),t:1});if(marks.length>420)marks.splice(0,marks.length-420)}else q.wl=null;
      if(near.d>width/2+22){const p=track[near.idx],f=Math.min(1,dt*5);q.x+=(p.x-q.x)*f;q.y+=(p.y-q.y)*f}
      const gate=track[(q.next*30)%N];if(Math.hypot(q.x-gate.x,q.y-gate.y)<width/2+10){q.progress++;q.next=(q.next+1)%4;if(q.next===1){q.lap++;snd(720,.12);if(q.lap>=laps){LS=cars.map(v=>v.lap);fin(i+1)}}}
      if(Math.abs(near.idx-padIdx)<=4&&near.d<width/3&&q.boostLap!==q.lap){q.boost=1;q.boostLap=q.lap;spark(q.x,q.y,'#ffe083',12)}q.x=cl(q.x,20,W-20);q.y=cl(q.y,90,H-20);
      q.trail.push([q.x,q.y]);if(q.trail.length>10)q.trail.shift();
    });const a=cars[0],b=cars[1];
    /* Hitbox: gedrehte Rechtecke (Separating Axis) in Fahrzeuggroesse statt eines Kreises */
    {const hw=9.5,hl=17,ax=[[Math.cos(a.a),Math.sin(a.a)],[-Math.sin(a.a),Math.cos(a.a)],[Math.cos(b.a),Math.sin(b.a)],[-Math.sin(b.a),Math.cos(b.a)]],dx=b.x-a.x,dy=b.y-a.y;let min=1e9,mx=0,my=0;
      for(const u of ax){const pa=Math.abs(Math.cos(a.a)*u[0]+Math.sin(a.a)*u[1])*hl+Math.abs(-Math.sin(a.a)*u[0]+Math.cos(a.a)*u[1])*hw,pb=Math.abs(Math.cos(b.a)*u[0]+Math.sin(b.a)*u[1])*hl+Math.abs(-Math.sin(b.a)*u[0]+Math.cos(b.a)*u[1])*hw,dist=dx*u[0]+dy*u[1],ov=pa+pb-Math.abs(dist);if(ov<=0){min=-1;break}if(ov<min){min=ov;const sg=dist<0?-1:1;mx=u[0]*sg;my=u[1]*sg}}
      if(min>0){const k=min/2+.3;a.x-=mx*k;a.y-=my*k;b.x+=mx*k;b.y+=my*k;const rv=(b.speed*Math.cos(b.m)-a.speed*Math.cos(a.m))*mx+(b.speed*Math.sin(b.m)-a.speed*Math.sin(a.m))*my;if(rv<0){a.speed*=.94;b.speed*=.94;if(S.anim&&rv<-40){spark((a.x+b.x)/2,(a.y+b.y)/2,'#ffe083',5);snd(150,.04)}}}}
    },
    draw(){bg('#b1c6aa','#7d9b88');
      c.beginPath();c.moveTo(0,113);c.bezierCurveTo(167,70,299,148,478,116);
      c.bezierCurveTo(600,95,669,77,800,104);c.lineTo(W,73);c.lineTo(0,73);
      c.fillStyle='#d3d5a333';c.fill();
      c.beginPath();c.moveTo(0,419);c.bezierCurveTo(175,382,267,477,448,447);
      c.bezierCurveTo(610,416,671,437,800,386);c.lineTo(W,H);c.lineTo(0,H);
      c.fillStyle='#526e5a31';c.fill();
      const road=(color,w)=>{c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.beginPath();track.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.stroke()};road('#526a5c',width+20);road('#f4e8cf',width+10);c.setLineDash([11,11]);road('#e0523f',width+10);c.setLineDash([]);road('#39454c',width);c.setLineDash([14,20]);road('#a3afb344',2);c.setLineDash([]);
      // Start line, boost pad, and a quiet infield keep the compact circuit readable.
      {const a0=Math.atan2(track[2].y-track[0].y,track[2].x-track[0].x);c.save();c.translate(track[0].x,track[0].y);c.rotate(a0-Math.PI/2);for(let x=0;x<6;x++)for(let y=0;y<2;y++){c.fillStyle=(x+y)%2?'#26343a':'#f8f3e8';c.fillRect(-width/2+x*width/6,y*8,width/6+1,8)}c.restore()}
      {const bp=track[padIdx],bq=track[(padIdx+2)%N],ba=Math.atan2(bq.y-bp.y,bq.x-bp.x);c.save();c.translate(bp.x,bp.y);c.rotate(ba-Math.PI/2);rr(-width*.32,-18,width*.64,36,8,'#f7cb65');textAt('▼',0,7,22,'#594b31');c.restore()}
      marks.forEach(k=>{c.globalAlpha=.4*k.t;c.strokeStyle='#10171b';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(k.x1,k.y1);c.lineTo(k.x2,k.y2);c.stroke()});c.globalAlpha=1;c.lineCap='butt';
      const drawDecoration=o=>{const x=o.x,y=o.y;if(o.t=='pond'){c.save();c.translate(x,y);c.fillStyle='#4f98a8';c.beginPath();c.ellipse(0,0,o.rx+5,o.ry+5,0,0,7);c.fill();c.fillStyle='#78c0d0';c.beginPath();c.ellipse(0,0,o.rx,o.ry,0,0,7);c.fill();c.strokeStyle='#ffffff88';c.lineWidth=2;c.beginPath();c.ellipse(-o.rx*.2,-o.ry*.25,o.rx*.45,o.ry*.3,0,3.4,5.2);c.stroke();c.fillStyle='#5ea96a';[[.45,.2],[.58,.38],[-.5,.3]].forEach(l=>{c.beginPath();c.ellipse(o.rx*l[0],o.ry*l[1],6,4,0,0,7);c.fill()});c.restore()}
        else if(o.t=='tree'){circ(x+4,y+6,o.r,'#0000002e');circ(x,y,o.r,o.v<.5?'#4e8a58':'#5a9a4a');circ(x-o.r*.22,y-o.r*.25,o.r*.66,o.v<.5?'#69a870':'#79b45c');circ(x-o.r*.35,y-o.r*.42,o.r*.28,'#ffffff30')}
        else if(o.t=='bush'){circ(x+2,y+3,o.r,'#00000028');circ(x,y,o.r,'#5c9566');circ(x-o.r*.3,y-o.r*.3,o.r*.5,'#7fb985')}
        else if(o.t=='rock'){circ(x+2,y+3,o.r,'#00000028');circ(x,y,o.r,'#8c968f');circ(x-1,y-1.5,o.r*.55,'#b4bdb6')}
        else{[[0,0],[7,3],[-5,5],[3,-6]].forEach((f,k)=>circ(x+f[0],y+f[1],2.4,['#ffe083','#ffb8c8','#fff','#ffd36b'][(k+((o.v*9)|0))%4]))}};deco.forEach(drawDecoration);
      tires.forEach(t=>{circ(t.x+1.5,t.y+2.5,8,'#00000030');circ(t.x,t.y,8,'#1c2529');circ(t.x,t.y,6.5,t.c);circ(t.x,t.y,3.8,'#1c2529')});
      smoke.forEach(p=>{c.globalAlpha=.35*p.t;circ(p.x,p.y,4+(1-p.t)*9,'#e6e9ea')});c.globalAlpha=1;
      cars.forEach((q,i)=>{if(q.boost>0)q.trail.forEach((v,k)=>circ(v[0],v[1],3*k/10,'#ffe08380'));c.save();c.translate(q.x,q.y);c.rotate(q.a+Math.PI/2);rr(-13,-16,26,37,7,'#0003');rr(-13,-11,5,10,2,'#17212c');rr(8,-11,5,10,2,'#17212c');rr(-13,7,5,10,2,'#17212c');rr(8,7,5,10,2,'#17212c');rr(-10,-18,20,36,6,i?R:B);rr(-7,-9,14,11,3,'#b5e4ea');rr(-6,7,12,7,2,'#20303b');rr(-7,-17,4,3,1,'#ffe9a1');rr(3,-17,4,3,1,'#ffe9a1');c.restore()});
      rr(18,12,764,61,14,'#172d32');textAt(n1+' · Runde '+Math.min(laps,cars[0].lap+1)+'/'+laps,171,38,17,'#b9dcff');textAt(n2()+' · Runde '+Math.min(laps,cars[1].lap+1)+'/'+laps,629,38,17,'#ffb8a8');textAt(elapsed.toFixed(1)+' s',400,38,20);textAt(map.n+' · Richtung ziehen · Auto-Gas · Leertaste / Enter bremst',400,60,11,'#c3d4d2');LS=cars.map(q=>q.lap);
      Object.values(gestures).forEach(u=>{c.strokeStyle='#ffffff80';c.lineWidth=2;c.beginPath();c.arc(u.x,u.y,35,0,Math.PI*2);c.stroke();const l=Math.hypot(u.dx||0,u.dy||0)||1;circ(u.x+(u.dx||0)*Math.min(1,35/l),u.y+(u.dy||0)*Math.min(1,35/l),10,'#fff8')});if(countdown>0){rr(300,276,200,34,12,'#172d32');textAt(map.n.toUpperCase(),400,299,17,'#ffe083','800');rr(340,331,120,58,12,'#172d32');textAt(Math.ceil(countdown),400,371,36)}
    }
  };return api;
};
RULES.micro='Je nach Ziel 2, 3 oder 5 Runden auf einem kompakten Rundkurs. Dein Auto gibt automatisch Gas. Halte oder ziehe in die gewünschte Bildschirmrichtung. Auf Einfach hilft am Fahrbahnrand eine sanfte Lenkkorrektur. Das Auto driftet von Natur aus: schnell einlenken lässt das Heck rutschen, geradeaus lenken oder gegenlenken fängt es wieder. Es gibt viele Strecken, jedes Rennen wird zufällig eine gewählt (auch gespiegelt oder rückwärts). Gras bremst, gelbe Pads geben Turbo. Einfach hat breite Straßen und langsamere Gegner, Schwer schmalere Straßen. Alle Kontrollpunkte müssen der Reihe nach passiert werden.';
GAMES.push({id:'micro',n:'Micro Racers',ic:'🏁',d:'Kompakte Rennstrecken mit direkter Lenkung.',cat:'Arcade',mk:micro,h:'WASD / Pfeile: direkt in Bildschirmrichtung lenken · Touch: auf der eigenen Hälfte in die gewünschte Richtung ziehen · Automatisch Gas, Leertaste / Enter bremst'});

/* ===== Ice Slide ===== */
const ice=()=>{const LS=9000,PR=14,CPS=[0,2250,4500,6750];let sd=4242+(S.pl||0)*31;const rn=()=>(sd=sd*16807%2147483647)/2147483647,el=[];
for(let x=520;x<LS-380;x+=190+rn()*70){const r=rn();if(r<.4){if(rn()<.3)el.push({t:0,x,y:28,w:44,h:44},{t:0,x,y:146,w:44,h:44});else el.push({t:0,x,y:30+rn()*130,w:44,h:44})}else if(r<.6)el.push({t:1,x,y:30+rn()*100,w:70,h:90});else if(r<.8)el.push({t:2,x,y:30+rn()*80,w:170,h:110});else el.push({t:3,x,y:40+rn()*120,w:60,h:44})}
const P=[0,1].map(()=>({x:80,y:120,vx:0,vy:0,fl:0,cp:0,bt:0}));let w=3.2;
/* Bot: wählt eine freie Bahn (y) vor sich, meidet Eisblöcke/Löcher mit Sicherheitsabstand, Schnee nur im Notfall, Boost-Pads gern */
/* Neustart nach dem Sturz: nie mitten in ein Eisloch oder in einen Block setzen (sonst Endlos-Sturz) */
const safeSpot=x0=>{for(let dx=0;dx<600;dx+=20)for(const y of [120,80,160,50,190,100,140]){const x=x0+dx;
if(!el.some(e=>(e.t==0||e.t==1)&&x+PR+12>e.x&&x-PR-12<e.x+e.w&&y+PR+12>e.y&&y-PR-12<e.y+e.h))return[x,y]}return[x0,120]};
const aiY=p=>{const look=260+Math.max(0,p.vx)*.9;let best=120,bc=1e18;
for(let y=40;y<=202;y+=6){let c0=Math.abs(y-p.y)*.25;
for(const e of el){if(e.x+e.w<p.x-PR-4||e.x>p.x+look)continue;const dx=Math.max(0,e.x-p.x),f=1/Math.pow(1+dx/150,2),m=e.t==1?-6+6*f:PR+6+8*f;
if(y+m>e.y&&y-m<e.y+e.h){if(e.t==0||e.t==1)c0+=1e5*f;else if(e.t==2)c0+=60*f;else c0-=25*f}}
if(y<22+PR+6||y>218-PR-6)c0+=40;if(c0<bc){bc=c0;best=y}}
return best};
const lane=i=>{const p=P[i],cx=p.x-250;c.save();c.translate(0,i*240);c.beginPath();c.rect(0,0,W,240);c.clip();
const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#dbeafe');g.addColorStop(1,'#bfdbfe');c.fillStyle=g;c.fillRect(0,0,W,240);
c.strokeStyle='#ffffff99';c.lineWidth=2;for(let k=-1;k<14;k++){const x=k*70-((cx%70)+70)%70;c.beginPath();c.moveTo(x,22);c.lineTo(x+30,218);c.stroke()}
c.fillStyle='#f8fafc';c.fillRect(0,0,W,22);c.fillRect(0,218,W,22);c.fillStyle='#93c5fd';c.fillRect(0,22,W,3);c.fillRect(0,215,W,3);
for(let k=1;k<4;k++){const x=CPS[k]-cx;if(x>-30&&x<W+30){c.fillStyle='#64748b';c.fillRect(x,22,3,40);rr(x+3,24,24,14,3,p.cp>=k?'#22c55e':'#f59e0b')}}
const fx=LS-cx;if(fx<W+40)for(let r=0;r<10;r++)for(let k=0;k<2;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx+k*14,22+r*19.6,14,20)}
el.forEach(e=>{const x=e.x-cx;if(x<-200||x>W+50)return;
if(e.t==0){rr(x,e.y,e.w,e.h,8,'#7dd3fc');rr(x+4,e.y+4,e.w-8,12,4,'#e0f2fe');c.strokeStyle='#38bdf8';c.lineWidth=2;c.beginPath();c.roundRect(x,e.y,e.w,e.h,8);c.stroke()}
else if(e.t==1){c.fillStyle='#1e3a8a';c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,7);c.fill();c.strokeStyle='#60a5fa';c.lineWidth=2;c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2-8+Math.sin(now()/300)*3,e.h/2-8,0,0,7);c.stroke()}
else if(e.t==2){rr(x,e.y,e.w,e.h,45,'#f8fafce6');for(let k=0;k<8;k++)circ(x+20+(k*37)%(e.w-30),e.y+18+(k*29)%(e.h-30),3,'#cbd5e1')}
else{rr(x,e.y,e.w,e.h,10,'#fb923c');c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('»»',x+e.w/2,e.y+e.h/2+9)}});
for(let k=0;k<22;k++)circ((((k*113-cx*.4-now()*.02*(1+k%3))%W)+W)%W,(k*57+now()*.05*(1+k%2))%240,2,'#fff');
const sx=p.x-cx,k=p.fl>0?Math.max(0,p.fl/.9):1;
if(p.bt>0){c.strokeStyle='#fb923c';c.lineWidth=3;for(let j=-1;j<2;j++){c.beginPath();c.moveTo(sx-20,p.y+j*8);c.lineTo(sx-60,p.y+j*8);c.stroke()}}
c.save();c.translate(sx,p.y);c.scale(k,k);c.rotate(p.fl>0?(.9-p.fl)*6:0);c.fillStyle='#0003';c.beginPath();c.ellipse(3,6,PR,PR*.55,0,0,7);c.fill();circ(0,0,PR,i?R:B);circ(3,2,PR*.62,'#fff');circ(5,-4,3,'#111');circ(6,-5,1,'#fff');c.fillStyle='#fb923c';c.beginPath();c.moveTo(PR-2,0);c.lineTo(PR+7,3);c.lineTo(PR-2,6);c.fill();c.restore();
c.font='bold 16px system-ui';c.textAlign='left';c.fillStyle=i?R:B;c.fillText(i?n2():n1,12,40);c.fillStyle='#1e3a8a';c.fillText(Math.round(Math.hypot(p.vx,p.vy)/3.3)+' km/h',12,236);c.textAlign='center';c.restore()};
return{update(dt){if(w>0){w-=dt;return}
P.forEach((p,i)=>{if(p.fl>0){if(p.fl>.89&&i){p.ff=(p.ff||0)+1;p.fx=p.x}p.fl-=dt;if(p.fl<=0){let sx=CPS[p.cp]+80;if(i&&S.cpu&&(p.ff||0)>=3){sx=Math.max(sx,p.fx+110);p.ff=0}/* Bot hängt an einer Stelle fest: ein Stück hinter die Gefahr setzen */const q=safeSpot(sx);p.x=q[0];p.y=q[1];p.vx=p.vy=0}return}
let ix=0,iy=0;
if(i&&S.cpu){const q=LV([.6,.85,1]);ix=p.vx<310*q*Math.max(.3,1-.22*(p.ff||0))?1:0;const ty=aiY(p);iy=cl((ty+Math.sin(now()/500)*LV([14,6,0])-p.y)*.045-p.vy*.02,-1,1);
/* Zu knapp zum Ausweichen? Dann rechtzeitig bremsen statt ins Loch/gegen den Block zu rutschen */
let bd=null;for(const e of el){if((e.t!=0&&e.t!=1)||e.x+e.w<p.x||e.x-p.x>420)continue;if(p.y>e.y-PR-6&&p.y<e.y+e.h+PR+6)bd=bd==null?e.x-p.x:Math.min(bd,e.x-p.x)}
if(bd!=null&&p.vx>70){const t=Math.max(.05,(bd-PR)/p.vx),reach=150*t*t+Math.abs(p.vy)*t*.3;if(Math.abs(ty-p.y)>reach*.85)ix=-1}}
else{ix=kx(i);iy=ky(i);for(const id in PT){const o=PT[id];if(!S.cpu&&(o.y0>=240?1:0)!=i)continue;const dx=o.x-o.x0,dy=o.y-o.y0,l=Math.hypot(dx,dy);if(l>10){const k=Math.min(1,l/55);ix+=dx/l*k;iy+=dy/l*k}}ix=cl(ix,-1,1);iy=cl(iy,-1,1)}
let fr=.9;for(const e of el)if(e.t==2&&p.x>e.x-PR&&p.x<e.x+e.w+PR&&p.y>e.y-PR&&p.y<e.y+e.h+PR)fr=4.2;
p.vx+=ix*(ix>0?300:450)*dt;p.vy+=iy*300*dt;const f=Math.exp(-fr*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.y<22+PR){p.y=22+PR;p.vy=Math.abs(p.vy)*.5}if(p.y>218-PR){p.y=218-PR;p.vy=-Math.abs(p.vy)*.5}if(p.x<PR){p.x=PR;p.vx=0}
for(const e of el){if(Math.abs(e.x-p.x)>200)continue;
if(e.t==0){const cx=cl(p.x,e.x,e.x+e.w),cy=cl(p.y,e.y,e.y+e.h),dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy);if(d<PR){const nx=d?dx/d:-1,ny=d?dy/d:0;p.x=cx+nx*PR;p.y=cy+ny*PR;const vr=p.vx*nx+p.vy*ny;if(vr<0){p.vx-=1.5*vr*nx;p.vy-=1.5*vr*ny;snd(220,.05)}}}
else if(e.t==1){if(p.x>e.x+10&&p.x<e.x+e.w-10&&p.y>e.y+10&&p.y<e.y+e.h-10){p.fl=.9;snd(120,.4,'sawtooth')}}
else if(e.t==3&&p.x>e.x&&p.x<e.x+e.w&&p.y>e.y&&p.y<e.y+e.h&&!(p.bt>0)){p.vx+=350;p.bt=.5;snd(900,.1)}}
if(p.bt>0)p.bt-=dt;while(p.cp<3&&p.x>CPS[p.cp+1]){p.cp++;p.ff=0;snd(700,.08)}
if(p.x>=LS&&!over)fin(i+1)})},
draw(){lane(0);lane(1);c.fillStyle='#1e293b';c.fillRect(0,238,W,4);
if(w>0){c.font='bold 90px system-ui';c.fillStyle='#fff';gl('#1e3a8a',14);c.fillText(Math.ceil(w),W/2,H/2+30);ng()}
hud(Math.round(P[0].x/LS*100)+'%',Math.round(P[1].x/LS*100)+'%','Eisbahn · Checkpoints bei 25 / 50 / 75 %')}}};
RULES.ice='Zwei parallele Eisbahnen: Du rutschst mit Trägheit, Eisblöcke prallen dich ab, Schneefelder bremsen, orange Pads beschleunigen. Wer in ein Eisloch fällt, startet am letzten Checkpoint.';
GAMES.push({id:'ice',n:'Ice Slide',ic:'🐧',d:'Rutsch-Rennen mit Trägheit, Eislöchern und Boost-Pads.',cat:'Geschick',mk:ice,h:'Spieler 1: D beschleunigen, A bremsen, W/S lenken · Spieler 2: → beschleunigen, ← bremsen, ↑/↓ lenken · Touch: Finger in der eigenen Bahn ziehen (Joystick)'});
/* ===== Racing ===== */
const racing=()=>{const LL=S.t==3?8000:S.t==5?14000:20000,RW=100,TY=Math.random()*3|0,NM=['Küstenpiste','Wüstenrallye','Eispass'],TC=[['#2f855a','#38a169','#374151'],['#c98b3b','#d89a4a','#4b4540'],['#a8c0d9','#c3d6ea','#3d4856']][TY],HW=[20,26,40,30,24],P5=rnd(0,6.3);
/* Zufällige Strecke: wechselnde Kurvenradien und Straßenbreite */
const N=LL+700,XT=new Float32Array(N+2);{let x=0,n=0,s0=0,s1=0,ly=0,ll=0;for(let y=0;y<=N+1;y++){if(y>=ly+ll){s0=s1;ly=y;ll=rnd(380,620);n++;const dir=x>120?-1:x<-120?1:Math.random()<.5?-1:1;s1=y<500||n%3==0?0:dir*rnd(.18,.45)}x+=s0+(s1-s0)*(.5-.5*Math.cos(Math.PI*(y-ly)/ll));XT[y]=x}}
const tc=y=>{y=cl(y,0,N);const i=y|0;return XT[i]+(XT[i+1]-XT[i])*(y-i)},hw=y=>RW*(.85+.15*Math.sin(y/900+P5));
/* Objekte: 0 Pylone, 1 Öl, 2 Schranke, 3 Turbo-Pad, 4 Item-Box */
const ob=[];for(let y=800;y<LL-400;y+=rnd(320,560)){const r=Math.random(),h=hw(y),sg=Math.random()<.5?-1:1;
if(r<.5)ob.push({y,x:rnd(-.55,.55)*h,t:[0,0,1,2][Math.random()*4|0]});
else if(r<.85)ob.push({y,x:rnd(-.4,.4)*h,t:Math.random()<.6?3:4});
else ob.push({y,x:sg*.5*h,t:2},{y:y+60,x:-sg*.45*h,t:4})}
const car=[0,1].map(()=>({X:0,y:0,v:0,st:0,sl:0,bo:0,mg:'',mt:0,hits:new Set()}));let w=3.2;
const note=(C,t)=>{C.mg=t;C.mt=1.3};
const band=(pts,ex,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0]-p[3]-ex,p[1]):c.moveTo(p[0]-p[3]-ex,p[1]));for(let k=pts.length-1;k>=0;k--)c.lineTo(pts[k][0]+pts[k][3]+ex,pts[k][1]);c.fill()};
const geo=()=>{const P=V.por;return{CW:(P?240:(V.pw||800)/2),Hh:P?(V.ph||800):480,sc:P?.75:1}};
const view=i=>{const C=car[i],{CW,Hh,sc}=geo(),VW=CW/sc,VH=Hh/sc,cy=VH-120,hx=VW/2;c.save();c.beginPath();c.rect(i*CW,0,CW,Hh);c.clip();c.translate(i*CW,0);c.save();c.scale(sc,sc);
for(let sy=-20;sy<VH+20;sy+=20){c.fillStyle=Math.floor((C.y+cy-sy)/100)%2?TC[0]:TC[1];c.fillRect(0,sy,VW,21)}
const pts=[];for(let sy=VH+10;sy>=-10;sy-=10){const wy=C.y+cy-sy;pts.push([hx+tc(wy)-C.X,sy,wy,hw(wy)])}
for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1];c.fillStyle=Math.floor(a[2]/45)%2?'#ef4444':'#f1f5f9';c.beginPath();c.moveTo(a[0]-a[3]-9,a[1]);c.lineTo(b[0]-b[3]-9,b[1]);c.lineTo(b[0]+b[3]+9,b[1]);c.lineTo(a[0]+a[3]+9,a[1]);c.fill()}
band(pts,0,TC[2]);c.strokeStyle='#e5e7ebcc';c.lineWidth=4;
for(let k=0;k<pts.length-1;k++)if(Math.floor(pts[k][2]/80)%2){c.beginPath();c.moveTo(pts[k][0],pts[k][1]);c.lineTo(pts[k+1][0],pts[k+1][1]);c.stroke()}
const fs=cy-(LL-C.y);if(fs>-20&&fs<VH+20){const fx=hx+tc(LL)-C.X,h=hw(LL),q=h*2/12;for(let r=0;r<3;r++)for(let k=0;k<12;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx-h+k*q,fs-12+r*8,q,8)}}
ob.forEach(o=>{const sy=cy-(o.y-C.y);if(sy<-30||sy>VH+30||C.hits.has(o))return;const px=hx+tc(o.y)+o.x-C.X;
if(o.t==1){c.fillStyle='#0b0f1acc';c.beginPath();c.ellipse(px,sy,26,14,0,0,7);c.fill();c.strokeStyle='#6366f1';c.lineWidth=2;c.stroke()}
else if(o.t==0){c.fillStyle='#f97316';c.beginPath();c.moveTo(px,sy-16);c.lineTo(px+12,sy+10);c.lineTo(px-12,sy+10);c.fill();c.fillStyle='#fff';c.fillRect(px-6,sy-2,12,4)}
else if(o.t==2){rr(px-40,sy-8,80,16,4,'#ef4444');c.fillStyle='#f1f5f9';for(let k=-30;k<30;k+=20)c.fillRect(px+k,sy-8,10,16)}
else if(o.t==3){rr(px-30,sy-18,60,36,8,'#facc15');c.fillStyle='#92400e';for(let k=-1;k<2;k++){c.beginPath();c.moveTo(px+k*16,sy-10);c.lineTo(px+k*16+8,sy+6);c.lineTo(px+k*16-8,sy+6);c.fill()}}
else{const a=Math.sin(now()/400)*3;gl('#a855f7',12);rr(px-16,sy-16+a,32,32,8,'#a855f7');ng();c.font='bold 22px system-ui';c.fillStyle='#fff';c.fillText('?',px,sy+8+a)}});
c.save();c.translate(hx,cy);c.rotate(C.st*.22);if(C.bo>0)rr(-6,24,12,14+rnd(0,10),4,'#fb923c');c.fillStyle='#0004';c.beginPath();c.ellipse(4,6,15,24,0,0,7);c.fill();[[-15,-16],[10,-16],[-15,8],[10,8]].forEach(q=>rr(q[0],q[1],5,12,2,'#111'));rr(-12,-24,24,48,9,i?R:B);rr(-8,-10,16,12,4,'#bae6fd');rr(-3,-24,6,48,2,'#ffffff55');c.restore();
if(C.v>420||C.bo>0){c.strokeStyle='#ffffff55';c.lineWidth=2;for(let k=0;k<6;k++){const x=(k*67+now()*.9)%VW,y=(k*91+now()*1.4)%VH;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+30+(C.bo>0?30:0));c.stroke()}}
c.restore();const nm=String(i?n2():n1),nt=nm.length>(sc<1?9:20)?nm.slice(0,8)+'…':nm;
rr(10,Hh-44,120,32,10,'#000a');c.fillStyle='#fff';c.font='bold 18px system-ui';c.textAlign='left';c.fillText(Math.round(C.v/560*200)+' km/h',22,Hh-22);c.font=(sc<1?'bold 14px':'bold 16px')+' system-ui';c.textAlign='right';c.fillStyle=i?R:B;c.fillText(nt,CW/2-5,26);c.textAlign='left';c.fillStyle='#fff';c.fillText('PLATZ '+(C.y>=car[1-i].y?1:2),CW/2+5,26);c.textAlign='center';
if(C.mt>0){c.globalAlpha=Math.min(1,C.mt*2);c.font='bold 24px system-ui';gl('#000',8);c.fillStyle=C.bo>0?'#fde047':'#fff';c.fillText(C.mg,CW/2,(cy-90)*sc);ng();c.globalAlpha=1}
c.restore()};
return{update(dt){if(w>0){w-=dt;return}
car.forEach((C,i)=>{const O=car[1-i];C.mt-=dt;let gas,br,sd;
if(i&&S.cpu){/* Bot: weicht Hindernissen aus, sammelt Pads/Boxen, bremst vor Kurven, holt auf wenn zurückgefallen */
const q=LV([.8,.92,1]),la=90+C.v*.4;let tx=tc(C.y+la)+Math.sin(now()/700)*LV([24,8,0]),dg=0,gd=null;
for(const o of ob){if(C.hits.has(o)||o.y<C.y+8||o.y>C.y+70+C.v*.5)continue;const ox=tc(o.y)+o.x;
if(o.t<3){if(!dg&&Math.abs(ox-C.X)<HW[o.t]+24){const c0=tc(o.y),h=hw(o.y)-22;tx=cl(ox+(ox>c0?-1:1)*(HW[o.t]+28),c0-h,c0+h);dg=1}}
else if(DI()>0&&gd===null&&Math.abs(ox-C.X)<115)gd=ox}
if(!dg&&gd!==null)tx=gd;sd=cl((tx-C.X)/20,-1,1);
const cv=Math.abs(tc(C.y+300)-tc(C.y+80))/220,vm=q*560*(1-Math.min(.5,cv*.45))*(1+cl((O.y-C.y)/700,-.04,.08));gas=C.v<vm;br=C.v>vm*1.1}
else{let a=0,g=0,b2=0;const{CW}=geo();for(const id in PT){const p=PT[id];if(i?p.x<CW:p.x>=CW)continue;const u=(p.x-i*CW)/CW;if(u<.375){a=-1;g=1}else if(u>.625){a=1;g=1}else b2=1}
sd=cl(kx(i)+a,-1,1);gas=ky(i)<0||g;br=ky(i)>0||b2}
if(C.sl>0)sd=cl(sd+Math.sin(now()/70+i)*.9,-1,1);
const rel=C.X-tc(C.y),off=Math.abs(rel)>hw(C.y)-6;let vm=off?190:560;if(C.sl>0){C.sl-=dt;vm=Math.min(vm,250)}
if(C.bo>0){C.bo-=dt;vm*=1.32;C.v+=260*dt}
if(gas)C.v+=270*dt;if(br)C.v-=520*dt;C.v-=90*dt;if(C.v>vm)C.v=Math.max(vm,C.v-450*dt);C.v=Math.max(0,C.v);
C.st+=(sd-C.st)*Math.min(1,dt*10);C.X+=sd*(110+C.v*.45)*dt*Math.min(1,C.v/25);C.y+=C.v*dt;
const r2=C.X-tc(C.y),hh=hw(C.y)+70;if(Math.abs(r2)>hh){C.X=tc(C.y)+Math.sign(r2)*hh;if(C.v>80){C.v*=.5;snd(150,.08)}}
for(const o of ob)if(!C.hits.has(o)&&Math.abs(o.y-C.y)<18&&Math.abs(C.X-tc(o.y)-o.x)<HW[o.t]){C.hits.add(o);
if(o.t==0){C.v*=.35;note(C,'AUA!')}else if(o.t==1){C.sl=1.3;C.X+=rnd(-30,30);note(C,'ÖL!')}else if(o.t==2){C.v*=.2;C.X+=(C.X>tc(o.y)+o.x?1:-1)*25;note(C,'CRASH!')}else if(o.t==3){C.bo=1.4;note(C,'TURBO!')}
else if(Math.random()<.5){C.bo=2.2;note(C,'NITRO!')}else{O.sl=1.6;O.v*=.75;note(O,'ÖL-ANGRIFF!');note(C,'GEGNER AUSGEBREMST!')}
snd(o.t>2?900:150,.1)}
if(C.y>=LL&&!over)fin(i+1)})},
 worldVariant:TY,
 draw(){const{CW,Hh}=geo();view(0);view(1);c.fillStyle='#0f172a';c.fillRect(CW-4,0,8,Hh);
rr(CW-150,72,300,8,4,'#0008');car.forEach((C,i)=>circ(CW-150+300*Math.min(1,C.y/LL),76,7,i?R:B));
if(w>0||car[0].y<5){c.font='bold 90px system-ui';c.fillStyle='#fff';gl('#000',14);c.fillText(w>0?Math.ceil(w):'',CW,Hh/2+20);ng()}
const h1=Math.round(car[0].y/LL*100)+'%',h2=Math.round(car[1].y/LL*100)+'%';LS=[h1,h2];ng();c.font='bold 15px system-ui';c.textAlign='right';c.fillStyle=B;c.fillText(h1,CW-158,81);c.textAlign='left';c.fillStyle=R;c.fillText(h2,CW+158,81);c.textAlign='center';c.font='12px system-ui';c.fillStyle='#fff';c.globalAlpha=.8;c.fillText('Strecke: '+NM[TY],CW,100);c.globalAlpha=1}}};
RULES.racing='Beide fahren gleichzeitig dieselbe Zufallsstrecke (Split-Screen) mit wechselnden Kurven, Straßenbreiten und Landschaften. Bleib auf dem Asphalt – Gras bremst. Weiche Pylonen, Öl und Schranken aus. Gelbe Pads geben Turbo, lila Boxen geben Nitro für dich oder schleudern den Gegner mit Öl aus der Bahn. Das Ziel bestimmt die Streckenlänge (0,8 / 1,4 / 2,0 km). Wer zuerst die Ziellinie erreicht, gewinnt.';
GAMES.push({id:'racing',n:'Racing',ic:'🏎️',d:'Split-Screen-Rennen über drei Strecken.',cat:'Arcade',mk:racing,h:'Spieler 1: W Gas, S Bremse, A/D lenken · Spieler 2: ↑ Gas, ↓ Bremse, ←/→ lenken · Touch: linke/rechte Seite der eigenen Hälfte lenkt und gibt Gas, Mitte bremst'});
/* ===== Basketball Duel ===== */
const bball=()=>{
  // Shared-court 1v1 streetball. Horizontal ground plane + independent ball height.
  const solo=isSolo(),cpu=!!S.cpu,ai=cpu?1:-1,STEP=1/120,seconds=30+S.t*5;
  const X0=46,X1=754,Y0=105,Y1=369,CY=237,GR=850,RAD=15;
  const colors=['#52a9fa','#f27572'],sc=[0,0],stats=[0,1].map(()=>({shots:0,made:0,steals:0,blocks:0,rebounds:0,perfect:0}));
  const P=[0,1].map(i=>({x:i?510:290,y:CY,vx:0,vy:0,energy:100,sprint:false,action:false,charge:0,cd:0,jump:0,protect:0,aiDelay:0,aiTarget:0,aiThink:0,aiX:0,aiY:0,aiRun:false,aiState:null}));
  const hoops=[{x:713,y:CY,z:64},{x:87,y:CY,z:64}],ball={owner:0,x:0,y:0,z:13,vx:0,vy:0,vz:0,shot:null,lock:0,last:0};
  const touches=new Map(),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),attack=i=>i===0?1:-1,opp=i=>1-i;
  let time=seconds,shotClock=12,elapsed=0,acc=0,finished=false,ot=false,check=0,checkOwner=0,lastPoss=0,notice='LOS!',noticeT=1,possessions=0,turnovers=0;
  const say=(s,t=1)=>{notice=s;noticeT=t};
  function held(i){const p=P[i];ball.x=p.x+attack(i)*9;ball.y=p.y+Math.sin(elapsed*15)*5;ball.z=12+9*Math.abs(Math.sin(elapsed*11))}
  function give(i,rebound=false){
    if(rebound)stats[i].rebounds++;
    if(lastPoss!==i||rebound){shotClock=12;lastPoss=i;possessions++}
    ball.owner=i;ball.last=i;ball.shot=null;ball.lock=0;ball.vx=ball.vy=ball.vz=0;P[i].protect=.52;P[i].charge=0;P[i].action=false;if(i===ai){P[i].aiDelay=LV([.51,.35,.22]);P[i].aiThink=0;P[i].aiState=null}held(i);
  }
  function inbound(i,message){
    check=.85;checkOwner=i;lastPoss=i;shotClock=12;ball.owner=-1;ball.shot=null;ball.lock=0;ball.x=400;ball.y=CY;ball.z=12;ball.vx=ball.vy=ball.vz=0;
    for(let j=0;j<2;j++){const p=P[j];p.x=j===i?400-attack(i)*43:400+attack(i)*70;p.y=CY+(j===i?0:24);p.vx=p.vy=0;p.charge=0;p.action=false;p.jump=0;p.protect=0;p.aiDelay=.45;p.aiThink=0;p.aiState=null;p.aiRun=false}
    say(message,1);
  }
  give(0);
  const rating=i=>{
    const p=P[i],h=hoops[i],d=dist(p,h),def=P[opp(i)],gap=dist(p,def),front=(def.x-p.x)*attack(i)>-10;
    const pressure=front?cl((83-gap)/83,0,1):cl((42-gap)/70,0,.4);
    const target=.43+cl(d/610,0,1)*.39;
    const window=cl(.14-d*.000115-pressure*.05,.035,.135)*(i===ai?1:LV([1.3,1,.85]));
    return {d,pressure,target,window,points:d>=247?3:2,dunk:d<42&&gap>37};
  };
  function loose(x,y,vx,vy,vz,lock=.18){ball.owner=-1;ball.shot=null;ball.x=x;ball.y=y;ball.vx=vx;ball.vy=vy;ball.vz=vz;ball.lock=lock}
  function shoot(i){
    const p=P[i],h=hoops[i];if(finished||check>0||ball.owner!==i||(!ot&&time<=0))return false;
    const r=rating(i),timing=Math.abs(p.charge-r.target),perfect=timing<=r.window*.38;
    const error=timing/r.window,good=error<=1;
    const quality=cl(1-error*.38-r.pressure*.46-r.d/1500,0,1);
    // A perfectly timed open shot is deterministic; poor timing or a contest
    // displaces the target, rather than rolling an unexplained random miss.
    const make=r.dunk||(r.d<=405&&good&&quality>=.28&&!(r.pressure>.8&&r.d>105));
    const early=p.charge<r.target,missSide=early?-1:1;
    const offset=make?0:missSide*(21+Math.min(43,error*6)+r.pressure*16);
    const tx=h.x,ty=cl(h.y+offset,Y0+20,Y1-20),T=cl(.56+r.d*.00105,.60,1.18),z=18;
    ball.owner=-1;ball.last=i;ball.x=p.x;ball.y=p.y;ball.z=z;
    ball.vx=(tx-p.x)/T;ball.vy=(ty-p.y)/T;ball.vz=(h.z-z+.5*GR*T*T)/T;
    ball.lock=.2;ball.shot={i,T,age:0,points:r.points,perfect:perfect&&make,make,tx,ty};
    stats[i].shots++;p.charge=0;p.action=false;p.cd=.22;p.protect=0;p.jump=r.dunk?.32:0;
    say(r.dunk?'DUNK!':perfect?'PERFEKT':good?(r.pressure>.45?'BEDRÄNGT':'GUTER WURF'):(early?'ZU FRÜH':'ZU SPÄT'),.65);
    snd(280,.045,'triangle');return true;
  }
  function defend(i){
    const p=P[i],other=P[opp(i)];if(p.cd>0||check>0||finished||(!ot&&time<=0))return false;
    p.cd=.68;p.jump=.34;p.energy=Math.max(0,p.energy-7);
    if(ball.owner===opp(i)&&other.protect<=0&&dist(p,other)<34&&other.charge<.7){
      stats[i].steals++;turnovers++;give(i);say('STEAL!',.75);snd(490,.08);return true;
    }
    return true;
  }
  function actionDown(i){
    const p=P[i];if(finished||check>0||(!ot&&time<=0)||p.action)return;
    if(ball.owner===i){p.action=true;p.charge=0}else defend(i);
  }
  function actionUp(i){
    const p=P[i];if(p.action){if(ball.owner===i)shoot(i);p.action=false;p.charge=0}
  }
  const touchLayout=i=>cpu&&i===0?{jx:95,ax:625,sx:712}:{jx:i*400+66,ax:i*400+248,sx:i*400+338};
  function input(i){
    const p=P[i],v={x:0,y:0,run:false};
    if(i===ai)return bot(i);
    v.x=kx(i);v.y=ky(i);
    v.run=i?!!(K.ShiftRight||K.BasketGuestSprint):!!(K.ShiftLeft||cpu&&K.ShiftRight);
    for(const t of touches.values())if(t.i===i){if(t.kind==='move'){v.x=cl((t.x-t.x0)/37,-1,1);v.y=cl((t.y-t.y0)/37,-1,1)}if(t.kind==='sprint')v.run=true}
    return v;
  }
  function bot(i){
    const p=P[i],o=P[opp(i)],h=hoops[i],r=rating(i),d=DI(),v={x:0,y:0,run:false};
    const state=ball.owner===i?'attack':ball.owner===opp(i)?'defend':ball.shot?'flight':'loose';
    // Think at human-scale intervals, rather than perfectly tracking each physics step.
    if(p.aiState!==state){
      p.aiState=state;p.aiThink=LV([.30,.20,.13]);p.aiX=p.x;p.aiY=p.y;p.aiRun=false;
    }
    p.aiThink-=STEP;p.aiDelay=Math.max(0,p.aiDelay-STEP);
    if(p.action&&state==='attack'){
      if(p.charge>=cl(p.aiTarget,.15,1.08))actionUp(i);
      return v;
    }
    if(p.aiThink<=0){
      p.aiThink=LV([.31,.22,.14]);p.aiRun=false;
      if(state==='attack'){
        const side=o.y<CY?1:-1;
        p.aiX=h.x-attack(i)*(shotClock<4?85:150);
        p.aiY=cl(CY+side*(52+Math.sin(elapsed*.9)*18),Y0+30,Y1-30);
        if(r.pressure>.4){p.aiY=cl(p.y+side*90,Y0+25,Y1-25);p.aiRun=d>0&&p.energy>50}
        if((r.d<190&&r.pressure<.33||r.d<310&&shotClock<3||shotClock<1.6)&&p.aiDelay<=0){
          actionDown(i);
          // Aim error scales with the actual timing window; both early and late misses are possible.
          p.aiTarget=r.target+(rnd(0,1)<.5?-1:1)*r.window*rnd(LV([.35,.20,.08]),LV([1.64,1.27,1.01]));
          return v;
        }
      }else if(state==='defend'){
        const target=hoops[opp(i)],len=Math.max(1,dist(o,target)),gap=LV([63,51,40]);
        p.aiX=o.x+(target.x-o.x)/len*gap;p.aiY=o.y+(target.y-o.y)/len*gap;
        if(dist(p,o)<LV([32,33,34])&&o.protect<=0&&p.cd<=0&&p.aiDelay<=0&&(!o.action||d===2)){
          if(rnd(0,1)<LV([.34,.52,.71])){defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]))}
          p.aiDelay=LV([.80,.58,.38]);
        }
        p.aiRun=d===2&&dist(p,o)>170&&p.energy>65;
      }else if(state==='flight'){
        // Do not chase a shot with perfect knowledge of its future landing point.
        p.aiX=cl(ball.x,X0+RAD,X1-RAD);p.aiY=cl(ball.y,Y0+RAD,Y1-RAD);
        if(ball.shot.i!==i&&ball.shot.age>LV([.32,.24,.16])&&dist(p,ball)<34&&ball.z<58&&ball.z>20&&p.cd<=0&&rnd(0,1)<LV([.21,.39,.63])){
          defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]));
        }
      }else{
        p.aiX=cl(ball.x+ball.vx*.035,X0+RAD,X1-RAD);p.aiY=cl(ball.y+ball.vy*.035,Y0+RAD,Y1-RAD);
        p.aiRun=d===2&&dist(p,ball)>145&&p.energy>60;
      }
    }
    const dx=p.aiX-p.x,dy=p.aiY-p.y,len=Math.hypot(dx,dy);
    if(len>8){v.x=dx/len;v.y=dy/len;v.run=p.aiRun}return v;
  }
  function move(i,dt){
    const p=P[i];p.cd=Math.max(0,p.cd-dt);p.jump=Math.max(0,p.jump-dt);p.protect=Math.max(0,p.protect-dt);
    const v=input(i),len=Math.hypot(v.x,v.y),scale=len>1?1/len:1;
    p.sprint=v.run&&p.energy>4&&len>.15&&!p.action;
    p.energy=cl(p.energy+(p.sprint?-30:18)*dt,0,100);
    const speed=(i===ai?LV([126,151,174]):184)*(p.sprint?1.38:1)*(ball.owner===i?.88:1)*(p.action?.29:1);
    const blend=Math.min(1,dt*15);p.vx+=(v.x*scale*speed-p.vx)*blend;p.vy+=(v.y*scale*speed-p.vy)*blend;
    p.x=cl(p.x+p.vx*dt,X0+RAD,X1-RAD);p.y=cl(p.y+p.vy*dt,Y0+RAD,Y1-RAD);
    if(p.action&&ball.owner===i)p.charge=Math.min(1.15,p.charge+dt);
    else if(p.action){p.action=false;p.charge=0}
  }
  function separate(){
    const a=P[0],b=P[1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),gap=RAD*2;
    if(d>=gap)return;const nx=d>1e-5?dx/d:1,ny=d>1e-5?dy/d:0,k=(gap-d)/2;
    a.x=cl(a.x-nx*k,X0+RAD,X1-RAD);b.x=cl(b.x+nx*k,X0+RAD,X1-RAD);
    a.y=cl(a.y-ny*k,Y0+RAD,Y1-RAD);b.y=cl(b.y+ny*k,Y0+RAD,Y1-RAD);
  }
  function score(s){
    const i=s.i;sc[i]+=s.points;stats[i].made++;if(s.perfect)stats[i].perfect++;
    spark(hoops[i].x,hoops[i].y-hoops[i].z,colors[i],26);snd(760,.12,'triangle');
    if(ot){ball.shot=null;finish();return}inbound(opp(i),s.points+' PUNKTE'+(s.perfect?' · GREEN!':''));
  }
  function updateBall(dt){
    if(ball.owner>=0){held(ball.owner);return}
    if(check>0)return;
    ball.lock=Math.max(0,ball.lock-dt);ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt-.5*GR*dt*dt;ball.vz-=GR*dt;
    const s=ball.shot;
    if(s){
      s.age+=dt;const i=opp(s.i),p=P[i];
      if(p.jump>0&&ball.z>=18&&ball.z<=55&&s.age>.09&&s.age<s.T-.06&&dist(p,ball)<29){
        stats[i].blocks++;loose(ball.x,ball.y,attack(i)*90,ball.y<p.y?-90:90,110);say('BLOCK!',.85);snd(150,.08);return;
      }
      if(s.age+1e-8>=s.T){
        if(s.make){score(s);return}
        ball.z=64;loose(ball.x,ball.y,-attack(s.i)*rnd(85,145),ball.y<CY?-65:65,55,.12);say('RING · REBOUND',.85);snd(195,.06);return;
      }
    }else{
      if(ball.z<=8){ball.z=8;ball.vz=Math.abs(ball.vz)*.48;if(ball.vz<22)ball.vz=0;ball.vx*=.76;ball.vy*=.76}
      ball.vx*=Math.pow(.985,dt*60);ball.vy*=Math.pow(.985,dt*60);
      if(ball.x<X0+8||ball.x>X1-8){ball.x=cl(ball.x,X0+8,X1-8);ball.vx*=-.65}
      if(ball.y<Y0+8||ball.y>Y1-8){ball.y=cl(ball.y,Y0+8,Y1-8);ball.vy*=-.65}
      if(ball.lock<=0&&ball.z<32){const order=[0,1].sort((a,b)=>dist(P[a],ball)-dist(P[b],ball)||((a===ball.last?1:0)-(b===ball.last?1:0)));const i=order[0];if(dist(P[i],ball)<25){give(i,true);say('REBOUND',.6)}}
    }
  }
  function finish(){
    if(finished)return;finished=true;touches.clear();
    if(solo){const q=stats[0];finSolo(sc[0],sc[0]+':'+sc[1]+' gegen KI · '+q.made+'/'+q.shots+' Treffer · '+q.steals+' Steals · '+q.blocks+' Blocks')}
    else fin(sc[0]>sc[1]?1:2);
  }
  function step(dt){
    if(finished)return;elapsed+=dt;noticeT=Math.max(0,noticeT-dt);
    // The global input reset also clears pointer state on focus loss.
    if(typeof PT!=='undefined')for(const [id,t] of touches)if(!PT[id]){if(t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)}
    if(!ot)time=Math.max(0,time-dt);
    if(check>0){check=Math.max(0,check-dt);if(check===0)give(checkOwner)}
    else if(time>0||ot){
      // A held keyboard action is released only by its corresponding key.
      for(let i=0;i<2;i++){if(i!==ai){const p=P[i],key=i?'Enter':'Space',down=!!K[key]||!!(cpu&&i===0&&K.Enter);
        if(down&&!p.keyWas)actionDown(i);
        if(!down&&p.keyWas)actionUp(i);p.keyWas=down}
        move(i,dt)}
      separate();
      shotClock=Math.max(0,shotClock-dt);
      if(shotClock===0&&!ball.shot){turnovers++;inbound(opp(lastPoss),'SHOT CLOCK · BALLWECHSEL')}
      else updateBall(dt);
    }else if(ball.shot)updateBall(dt);
    if(!ot&&time<=0&&!ball.shot){
      if(solo||sc[0]!==sc[1])finish();
      else{ot=true;inbound(opp(lastPoss),'GOLDEN BASKET · NÄCHSTER KORB GEWINNT')}
    }
  }
  function drawHoop(i){
    const h=hoops[i],x=h.x,y=h.y,z=h.z,edge=x+attack(i)*23;
    circ(x,y,17,'#16273e30');c.strokeStyle='#4b596a';c.lineWidth=5;c.beginPath();c.moveTo(edge,y+17);c.lineTo(edge,y-z-15);c.stroke();
    rr(edge-6,y-z-31,12,56,4,'#e1e9ee');c.strokeStyle='#9baebd';c.lineWidth=1.5;c.strokeRect(edge-4,y-z-22,8,33);
    c.strokeStyle='#fff9';c.lineWidth=1.3;for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x+j*6,y-z);c.lineTo(x+j*4,y-z+19);c.stroke()}
    c.strokeStyle='#f17b43';c.lineWidth=4;c.beginPath();c.ellipse(x,y-z,15,7,0,0,Math.PI*2);c.stroke();
  }
  function drawPlayer(i){
    const p=P[i],z=p.jump>0?Math.sin(p.jump/.34*Math.PI)*15:0,x=p.x,y=p.y,co=colors[i],dir=attack(i),stride=Math.sin(elapsed*19)*Math.min(4,Math.hypot(p.vx,p.vy)/35);
    circ(x,y+3,17,'#12203145');if(ball.owner===i){c.strokeStyle=co;c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,Math.PI*2);c.stroke()}
    c.strokeStyle='#17273b';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-6,y-z+4);c.lineTo(x-7+stride,y-z+13);c.moveTo(x+6,y-z+4);c.lineTo(x+7-stride,y-z+13);c.stroke();c.lineCap='butt';
    rr(x-11,y-z-17,22,25,7,co);rr(x-8,y-z-15,16,5,2,'#fff5');circ(x,y-z-24,8,i?'#c58e71':'#dbad89');
    c.strokeStyle=i?'#c58e71':'#dbad89';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-10,y-z-11);c.lineTo(x-14,y-z-(p.jump>0?24:2));c.moveTo(x+10,y-z-11);c.lineTo(x+14,y-z-(p.jump>0?24:2));c.stroke();c.lineCap='butt';
    textAt(String(i+1),x,y-z+1,11,'#172839','900');rr(x-16,y+21,32,3,1,'#243348');rr(x-16,y+21,32*p.energy/100,3,1,p.energy<25?'#fa8b64':'#8de6bd');
    if(p.action&&ball.owner===i){
      const r=rating(i),bx=x-35,by=y-z-45,w=70;rr(bx,by,w,8,3,'#182435');rr(bx+w*cl((r.target-r.window)/1.15,0,1),by,w*Math.min(1,r.window*2/1.15),8,2,'#8de6bd');
      c.fillStyle='#fff';c.fillRect(bx+w*cl(p.charge/1.15,0,1)-1,by-2,3,12);
      textAt(r.points+' PT'+(r.pressure>.45?' · CONTEST':''),x,by-5,10,'#fff','800');
    }
  }
  function draw(cover=false){
    if(cover){const backdrop=c.createLinearGradient(0,0,0,480);backdrop.addColorStop(0,'#101d2c');backdrop.addColorStop(1,'#233447');c.fillStyle=backdrop;c.fillRect(0,0,800,480)}else bg('#101d2c','#233447');const floor=c.createLinearGradient(0,Y0,0,Y1);floor.addColorStop(0,'#d0a16c');floor.addColorStop(1,'#a16a49');rr(30,84,740,302,18,'#32465b');rr(X0,Y0,X1-X0,Y1-Y0,3,floor);
    c.save();c.beginPath();c.rect(X0,Y0,X1-X0,Y1-Y0);c.clip();for(let x=X0,j=0;x<X1;x+=28,j++){c.fillStyle=j%3===0?'#fff5c315':'#623d2710';c.fillRect(x,Y0,28,Y1-Y0);c.strokeStyle='#66463230';c.beginPath();c.moveTo(x,Y0);c.lineTo(x,Y1);c.stroke()}
    c.fillStyle='#456b8e3b';c.fillRect(X0,CY-51,133,102);c.fillStyle='#a7544d3b';c.fillRect(X1-133,CY-51,133,102);
    c.strokeStyle='#fff3d3cc';c.lineWidth=2.2;c.strokeRect(X0+2,Y0+2,X1-X0-4,Y1-Y0-4);c.beginPath();c.moveTo(400,Y0);c.lineTo(400,Y1);c.stroke();c.beginPath();c.arc(400,CY,39,0,Math.PI*2);c.stroke();
    for(let i=0;i<2;i++){const h=hoops[i],dir=attack(i);c.strokeRect(i?X0:X1-133,CY-51,133,102);c.beginPath();c.arc(h.x,CY,247,dir>0?Math.PI/2:-Math.PI/2,dir>0?Math.PI*1.5:Math.PI/2);c.stroke();c.beginPath();c.arc(h.x,CY,49,0,Math.PI*2);c.stroke()}
    c.restore();textAt('STREET  /  1V1',400,CY+5,16,'#66473375','900');
    drawHoop(0);drawHoop(1);const order=[0,1].sort((a,b)=>P[a].y-P[b].y);for(const i of order)drawPlayer(i);
    circ(ball.x,ball.y,8,'#17233445');drawBall(ball.x,ball.y-ball.z,7.5,'#ee8944');
    rr(12,9,776,65,13,'#0e1928');const short=s=>String(s).slice(0,15);
    textAt(cover?'SPIELER 1':solo?'DU':short(n1),148,27,11,colors[0],'800');textAt(sc[0],148,58,29,'#c5e1ff','900');
    textAt(cover?'SPIELER 2':cpu?'CPU':short(n2()),652,27,11,colors[1],'800');textAt(sc[1],652,58,29,'#ffd1cd','900');
    textAt(ot?'GOLDEN BASKET':Math.ceil(time)+' s',400,33,23,'#fff','900');textAt('SHOT CLOCK  '+Math.ceil(shotClock),400,58,12,shotClock<4?'#ff8b76':'#b8cbdc','800');
    if(!cover&&noticeT>0){rr(260,79,280,23,6,'#162535ee');textAt(notice,400,95,11,'#ffe0a2','800')}
    if(!cover)for(let i=0;i<2;i++){
      if(i===ai)continue;const l=touchLayout(i),p=P[i],co=colors[i],y=431;
      const t=[...touches.values()].find(t=>t.i===i&&t.kind==='move');circ(l.jx,y,34,'#1b2b3e');circ(l.jx,y,28,'#42566b');
      circ(l.jx+(t?cl(t.x-t.x0,-25,25):0),y+(t?cl(t.y-t.y0,-25,25):0),13,'#9bafc3');textAt('MOVE',l.jx,478,10,'#b7c8db','700');
      circ(l.ax,y,34,p.action?'#4f906f':co);textAt(ball.owner===i?'WURF':'BLOCK',l.ax,y+4,11,'#142537','900');textAt(ball.owner===i?'HALTEN':'STEAL',l.ax,478,10,'#b7c8db','700');
      circ(l.sx,y,28,p.sprint?'#8de6bd':'#304359');textAt('SPRINT',l.sx,y+4,10,p.sprint?'#142537':'#fff','800');
    }
    if(!cover&&cpu){textAt('Treffer '+stats[0].made+'/'+stats[0].shots+'  ·  Steals '+stats[0].steals+'  ·  Blocks '+stats[0].blocks,385,421,11,'#c4d2e2','700');if(solo)textAt('BESTE '+Math.max(highScore(),sc[0]),385,442,11,'#f3d09c','800')}
    if(!cover)LS=[...sc];
  }
  function renderCover(){
    // Staged gameplay moment on this throwaway instance. The real court,
    // players, hoop, ball and scoreboard are drawn by the gameplay renderer.
    P[0].x=583;P[0].y=244;P[0].jump=.17;P[0].energy=82;
    P[1].x=633;P[1].y=227;P[1].jump=.13;P[1].energy=68;
    ball.owner=-1;ball.x=652;ball.y=237;ball.z=81;
    sc[0]=6;sc[1]=4;time=18;shotClock=7;noticeT=0;
    draw(true);
  }
  return {
    renderCover,
    inputPlayer(x,y){return cpu?0:x<400?0:1},
    dragStart(x,y,p,id){
      if(finished||p===ai||!P[p]||touches.has(id))return;const l=touchLayout(p);if(y<387)return;
      const kind=Math.abs(x-l.ax)<40?'action':Math.abs(x-l.sx)<34?'sprint':'move';
      if([...touches.values()].some(t=>t.i===p&&t.kind===kind))return;
      touches.set(id,{i:p,kind,x,y,x0:x,y0:y});if(kind==='action')actionDown(p);
    },
    dragMove(x,y,p,id){const t=touches.get(id);if(t){t.x=x;t.y=y}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(t&&t.kind==='action')actionUp(t.i);touches.delete(id)},
    dragCancel(p,id){const t=touches.get(id);if(t&&t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)},
    key(){},update(dt){if(!Number.isFinite(dt)||dt<=0||finished)return;acc+=Math.min(.25,dt);while(acc+1e-9>=STEP&&!finished){acc-=STEP;step(STEP)}},draw,
    dbg:()=>({time,ot,check,shotClock,finished,score:[...sc],players:P.map(p=>({...p})),ball:{...ball,shot:ball.shot&&{...ball.shot}},stats:stats.map(s=>({...s})),possessions,turnovers})
  };
};
RULES.bball='Echtes Arcade-Streetball: Beide Spieler bewegen sich auf einem gemeinsamen Feld und greifen jeweils den gegenüberliegenden Korb an. Halte die Wurftaste, bis die Anzeige im grünen Bereich ist, und lasse los. Die Trefferchance hängt von Distanz, Timing und Verteidigerdruck ab. Nahe Körbe zählen 2, außerhalb der Dreierlinie 3 Punkte. Ohne Ball: Aktion zum Stehlen oder Springen/Blocken. Sprint verbraucht Ausdauer; nach einem Fehlwurf ist der Ball frei für Rebounds. 12 Sekunden pro Ballbesitz, nach einem Treffer erhält der Gegner den Ball. Im Duell entscheidet bei Gleichstand der nächste Korb. Solo spielst du gegen die KI auf Highscore.';
GAMES.push({id:'bball',n:'Basketball',ic:'🏀',d:'1v1 Streetball mit Dribbling, Würfen, Steals und Blocks.',cat:'Geschick',mk:bball,sub:'Solo · Lokal · Online',h:'P1: WASD, Leertaste Wurf/Block, linke Shift-Taste Sprint · P2: Pfeile, Enter Wurf/Block, rechte Shift-Taste Sprint · Touch: Joystick, Wurf/Block und Sprint'});

/* ===== Elfmeterschießen: Precision Shootout ===== */
const elf=()=>{
  const G=Math.max(1,S.t|0),score=[0,0],attempts=[0,0],results=[[],[]],stats=[{saves:0,posts:0},{saves:0,posts:0}];
  const types=[{name:'PLATZIERT',speed:.79,ideal:.68,window:.20,curve:0,desc:'Präzise · kontrolliert'},{name:'VOLLSPANN',speed:.59,ideal:.86,window:.12,curve:0,desc:'Schnell · riskanter'},{name:'HEBER',speed:1.04,ideal:.58,window:.17,curve:0,desc:'Langsam · hohe Flugbahn'},{name:'EFFET',speed:.85,ideal:.72,window:.15,curve:47,desc:'Kurve · täuscht den Keeper'}];
  let turn=0,phase='ready',elapsed=0,clock=12,style=0,aim={x:400,y:205},gesture=null,charge=null,power=0,shot=null,keeper=null,flight=0,wait=0,aiDelay=0,aiDone=false,message='',detail='',trail=[],lastBall=null,net=0,runTotal=0,keeperTarget=400,outcome='',impact=null,aiBias=0;
  const sh=()=>turn%2,df=()=>1-sh(),human=p=>!(S.cpu&&p===1),owner=()=>phase==='ready'?sh():df(),color=p=>p?R:B;
  const meter=t=>{const f=(Math.max(0,t)/1.12)%2;return f<=1?f:2-f};
  const aimFrom=(x,y)=>({x:cl(400+(x-400)*1.25,145,655),y:cl(290+(y-405)*.83,91,325)});
  function reset(){phase='ready';elapsed=0;clock=12;style=0;aim={x:400,y:205};gesture=null;charge=null;power=0;shot=null;keeper={x:400,y:238,base:400,dive:null};flight=0;wait=rnd(.8,2);aiDone=false;message='Ziele, lade und lass im grünen Bereich los';detail='';trail=[];lastBall=null;net=0;keeperTarget=400;outcome='';impact=null;aiBias=rnd(-1,1)}
  function shoot(a,p,kind){if(phase!=='ready')return;const t=types[kind],q=cl(p,0,1),err=q-t.ideal,miss=Math.max(0,Math.abs(err)-t.window*.55),side=a.x>=400?1:-1;const x=a.x+side*miss*(kind===1?150:96),y=a.y+(err>0?-1:1)*miss*155;
    shot={x,y,p:q,kind,curve:t.curve*(a.x>=400?-1:1),duration:t.speed+(1-q)*.31+(typeof ON!=='undefined'&&ON?.role===0?.12:0),quality:Math.abs(err)<=t.window*.55?'PERFEKT':Math.abs(err)<=t.window?'GUT':'UNGENAU'};power=q;phase='runup';elapsed=0;wait=rnd(.68,.92);runTotal=wait;gesture=null;charge=null;message='Anlauf · Torwart darf sich positionieren';snd(190,.08)}
  function moveKeeper(x){if((phase==='runup'||phase==='flight')&&!keeper.dive)keeperTarget=cl(x,326,474)}
  function shuffle(dt){if(!keeper.dive){keeper.x+=cl(keeperTarget-keeper.x,-155*dt,155*dt);keeper.base=keeper.x}}
  function diveTo(x,y){if(phase!=='flight'||keeper.dive)return;keeper.dive={from:keeper.x,x:cl(x,Math.max(206,keeper.x-183),Math.min(594,keeper.x+183)),y:cl(y,143,267),t:flight};gesture=null;snd(370,.06)}
  function diveDir(dx,dy){if(!dx&&!dy)return;const l=Math.hypot(dx,dy);diveTo(keeper.x+dx/l*190,238+dy/l*112)}
  function ballAt(u){const v=cl(u,0,1),arc=shot.kind===2?76:shot.kind===0?19:shot.kind===3?25:10;return{x:400+(shot.x-400)*v+shot.curve*Math.sin(Math.PI*v),y:405+(shot.y-405)*v-arc*Math.sin(Math.PI*v),r:16-8*v}}
  function updateKeeper(){const d=keeper.dive;if(!d)return;const f=cl((flight-d.t)/.36,0,1),e=f*f*(3-2*f);keeper.x=d.from+(d.x-d.from)*e;keeper.y=238+(d.y-238)*e}
  function contact(p){const d=keeper.dive,angle=d?cl((keeper.x-d.from)/140,-1,1)*1.12:0,dx=p.x-keeper.x,dy=p.y-keeper.y,co=Math.cos(angle),si=Math.sin(angle),x=dx*co+dy*si,y=-dx*si+dy*co;const overlap=(cx,cy,rx,ry)=>((x-cx)/(rx+p.r))**2+((y-cy)/(ry+p.r))**2<=1;return overlap(0,-4,16,24)||overlap(0,-40,11,11)||overlap(-36,d?-28:-12,10,10)||overlap(36,d?-28:-12,10,10)||overlap(-24,d?-24:-15,15,8)||overlap(24,d?-24:-15,15,8)||overlap(-10,26,8,19)||overlap(10,26,8,19)}
  function finish(reason){if(phase==='result')return;const p=sh(),goal=reason==='goal';attempts[p]++;results[p].push(goal);if(goal){score[p]++;net=1}if(reason==='save')stats[df()].saves++;if(reason==='post')stats[p].posts++;
    outcome=reason;impact=lastBall?{...lastBall}:null;message={goal:'TOOOR!',save:'PARADE!',post:'ALUMINIUM!',out:'DANEBEN!',timeout:'ZEIT ABGELAUFEN'}[reason];detail=shot?types[shot.kind].name+' · '+shot.quality+' · '+Math.round(shot.p*100)+'% Kraft':'Kein Schuss abgegeben';phase='result';elapsed=0;gesture=null;charge=null;snd(goal?850:230,.23,goal?'triangle':'sawtooth');const b=lastBall||{x:400,y:405};spark(b.x,b.y,goal?'#b8f57c':'#f1e7bb',20)}
  function next(){const left=attempts.map(v=>Math.max(0,G-v));if(attempts[0]<=G&&attempts[1]<=G&&(score[0]>score[1]+left[1]||score[1]>score[0]+left[0])){fin(score[0]>score[1]?1:2);return}if(attempts[0]>=G&&attempts[0]===attempts[1]&&score[0]!==score[1]){fin(score[0]>score[1]?1:2);return}turn++;reset()}
  function cpuShot(){const k=Math.floor(rnd(0,3.999)),t=types[k],side=rnd(0,1)<.5?-1:1;const edge=LV([115,150,175]),spread=LV([.30,.20,.12]);shoot({x:400+side*rnd(65,edge),y:rnd(144,275)},cl(t.ideal+rnd(-1,1)*spread,.12,1),k)}
  function setStyle(x,y){if(y>=424&&y<=477&&x>=24&&x<=776){style=cl(Math.floor((x-24)/188),0,3);return true}return false}
  reset();
  return {dbg(){return {phase,turn,score:[...score],attempts:[...attempts],shot:shot&&{...shot},keeper:{...keeper},outcome,aim:{...aim},power}},first(f){turn=f;reset()},who(){return phase==='result'?9:owner()},inputPlayer(){return owner()},
    dragStart(x,y,p,id){if(!human(p)||p!==owner()||phase==='result')return;if(phase==='ready'){if(setStyle(x,y))return;if(Math.hypot(x-400,y-405)>67&&!(x>=140&&x<=660&&y>=90&&y<=325))return;const direct=y<=325;gesture={id,x,y,t:0,phase,direct};if(direct)aim={x,y};power=0}
      else{gesture={id,x,y,phase};if(phase==='runup')moveKeeper(x);else if(y<310&&x>=190&&x<=610)diveTo(x,y)}},
    dragMove(x,y,p,id){if(!gesture||gesture.id!==id||p!==owner()||gesture.phase!==phase)return;if(phase==='ready'){aim=gesture.direct?{x:cl(x,145,655),y:cl(y,91,325)}:aimFrom(400+x-gesture.x,405+y-gesture.y)}
      else if(phase==='runup')moveKeeper(x);else if(Math.hypot(x-gesture.x,y-gesture.y)>17)diveDir(x-gesture.x,y-gesture.y)},
    dragEnd(x,y,p,id){if(!gesture||gesture.id!==id||p!==owner()||gesture.phase!==phase)return;const g=gesture;gesture=null;if(phase==='ready'){if(!g.direct&&Math.hypot(x-g.x,y-g.y)<18&&g.t<.15)return;const a=g.direct?{x:cl(x,145,655),y:cl(y,91,325)}:Math.hypot(x-g.x,y-g.y)<18?aim:aimFrom(400+x-g.x,405+y-g.y);shoot(a,meter(g.t),style)}else if(phase==='flight'){if(Math.hypot(x-g.x,y-g.y)>15)diveDir(x-g.x,y-g.y);else diveTo(x,y)}},
    dragCancel(p,id){if(gesture?.id===id)gesture=null},
    key(k,source){const p=owner();if(source!==undefined&&source!==p)return;if(!human(p)||phase==='result')return;const m=KM[p],alias=S.cpu&&p===0,act=k===(p?'Enter':'Space')||alias&&k==='Enter';if(phase==='ready'){if(/^Digit[1-4]$/.test(k)){style=+k.slice(-1)-1;return}if(act&&!charge){charge={key:k,t:0};power=0}}
      else if(phase==='flight'&&!keeper.dive){let dx=(k===m[1]||alias&&k==='ArrowRight'?1:0)-(k===m[0]||alias&&k==='ArrowLeft'?1:0),dy=(k===m[3]||alias&&k==='ArrowDown'?1:0)-(k===m[2]||alias&&k==='ArrowUp'?1:0);if(act)diveTo(keeper.x,175);else if(dx||dy)diveDir(kx(p)||dx,ky(p)||dy)}},
    update(dt){dt=Math.max(0,Math.min(dt,.1));elapsed+=dt;if(phase==='ready'){clock-=dt;if(!human(sh())){wait-=dt;if(wait<=0)cpuShot()}else{if(!gesture){aim.x=cl(aim.x+kx(sh())*235*dt,145,655);aim.y=cl(aim.y+ky(sh())*180*dt,91,325)}if(gesture){gesture.t+=dt;power=meter(gesture.t)}if(charge){charge.t+=dt;power=meter(charge.t);if(!K[charge.key])shoot(aim,power,style)}}if(clock<=0&&phase==='ready')finish('timeout');return}
      if(phase==='runup'){if(human(df())){if(kx(df()))moveKeeper(keeperTarget+kx(df())*140*dt)}else moveKeeper(400+aiBias*LV([14,25,40]));shuffle(dt);wait-=dt;if(wait<=0){phase='flight';elapsed=0;flight=0;gesture=null;aiDelay=LV([.34,.26,.19])+rnd(0,.095);message='BALL IM FLUG · Jetzt parieren!';snd(600,.06)}return}
      if(phase==='flight'){const old=flight;flight+=dt;const u=cl(flight/shot.duration,0,1);if(!human(df())&&!aiDone&&flight>=aiDelay){aiDone=true;const prev=ballAt(Math.max(0,u-.12)),cur=ballAt(u),f=(.94-u)/Math.max(.05,Math.min(.12,u)),noise=LV([95,64,36]);const px=cur.x+(cur.x-prev.x)*f+rnd(-noise,noise),py=cur.y+(cur.y-prev.y)*f+rnd(-noise,noise);diveTo(px-Math.sign(px-keeper.x)*22,py+20);}
        if(human(df())&&!keeper.dive&&kx(df()))moveKeeper(keeperTarget+kx(df())*140*dt);shuffle(dt);const end=flight,steps=Math.max(1,Math.ceil(dt/.005));for(let j=1;j<=steps;j++){flight=old+(end-old)*j/steps;updateKeeper();const v=cl(flight/shot.duration,0,1);lastBall=ballAt(v);if(v>=.83&&contact(lastBall)){finish('save');return}}flight=end;trail.push(lastBall);if(trail.length>8)trail.shift();if(u>=1){const x=shot.x,y=shot.y,post=(Math.abs(x-210)<=9||Math.abs(x-590)<=9)&&y>=124&&y<=291||Math.abs(y-125)<=9&&x>=201&&x<=599;finish(post?'post':x>219&&x<581&&y>134&&y<292?'goal':'out')}return}
      if(phase==='result'){net=Math.max(0,net-dt*1.6);if(impact){const t=Math.min(elapsed,.55),sign=impact.x<400?-1:1;if(outcome==='post'||outcome==='save')lastBall={x:impact.x+sign*t*95,y:impact.y+t*90+60*t*t,r:impact.r+t*4};else if(outcome==='goal')lastBall={x:impact.x,y:impact.y+t*28,r:Math.max(5,impact.r-t*3)};else if(outcome==='out')lastBall={x:impact.x+sign*t*75,y:impact.y-t*30,r:Math.max(3,impact.r-t*6)}}if(elapsed>1.75)next()}},
    draw(){bg('#111b2b','#26384b');c.fillStyle='#192b3b';c.fillRect(0,72,800,41);for(let y=76;y<111;y+=10)for(let x=8;x<800;x+=14)circ(x+(y%3)*3,y,2,['#7d9bb5','#e3c18d','#506b82'][(x+y)%3]);c.fillStyle='#246b42';c.fillRect(0,112,800,368);for(let j=0;j<7;j++){c.fillStyle=j%2?'#ffffff08':'#00000009';c.fillRect(0,112+j*53,800,53)}
      c.strokeStyle='#d5ead9a0';c.lineWidth=2;c.beginPath();c.moveTo(40,310);c.lineTo(760,310);c.moveTo(130,310);c.lineTo(45,480);c.moveTo(670,310);c.lineTo(755,480);c.stroke();rr(202,122,396,173,3,'#102b2b9c');c.strokeStyle='#d7eee65b';c.lineWidth=1;for(let x=210;x<=590;x+=19){c.beginPath();c.moveTo(x,125);c.lineTo(x+Math.sin(net*5)*8,292);c.stroke()}for(let y=125;y<=292;y+=17){c.beginPath();c.moveTo(210,y);c.lineTo(590,y);c.stroke()}c.strokeStyle='#f0f5e9';c.lineWidth=8;c.beginPath();c.moveTo(210,294);c.lineTo(210,125);c.lineTo(590,125);c.lineTo(590,294);c.stroke();
      c.save();c.translate(keeper.x,keeper.y);const d=keeper.dive;c.rotate(d?cl((keeper.x-d.from)/140,-1,1)*1.12:0);c.fillStyle='#0004';c.beginPath();c.ellipse(0,38,26,8,0,0,Math.PI*2);c.fill();const col=color(df());c.strokeStyle='#243749';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-8,12);c.lineTo(-14,39);c.moveTo(8,12);c.lineTo(14,39);c.stroke();rr(-15,-29,30,46,8,col);circ(0,-40,11,'#edc3a0');c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(-12,-19);c.lineTo(-35,d?-28:-12);c.moveTo(12,-19);c.lineTo(35,d?-28:-12);c.stroke();circ(-36,d?-28:-12,8,'#f8da83');circ(36,d?-28:-12,8,'#f8da83');c.restore();
      if(phase==='ready'&&human(sh())){c.strokeStyle='#f4edb9';c.lineWidth=2;c.beginPath();c.arc(aim.x,aim.y,13,0,Math.PI*2);c.moveTo(aim.x-20,aim.y);c.lineTo(aim.x-7,aim.y);c.moveTo(aim.x+7,aim.y);c.lineTo(aim.x+20,aim.y);c.stroke()}
      if(phase==='runup'||phase==='flight'||phase==='ready'){const t=phase==='runup'?1-wait/runTotal:phase==='flight'?1:0,sx=339+48*t,sy=390-9*t,step=phase==='runup'?Math.sin(t*5*Math.PI)*13:0;c.save();c.translate(sx,sy);c.rotate(-.24*t);c.fillStyle='#0004';c.beginPath();c.ellipse(0,36,23,7,0,0,Math.PI*2);c.fill();c.strokeStyle='#263444';c.lineCap='round';c.lineWidth=10;c.beginPath();c.moveTo(-7,8);c.lineTo(-13-step,30);c.moveTo(7,8);c.lineTo(phase==='flight'?30:12+step,phase==='flight'?16:32);c.stroke();rr(-15,-27,30,40,8,color(sh()));circ(0,-39,10,'#edc3a0');c.strokeStyle=color(sh());c.lineWidth=8;c.beginPath();c.moveTo(-12,-19);c.lineTo(-27,-3-step*.4);c.moveTo(12,-19);c.lineTo(25,-4+step*.4);c.stroke();c.restore()}
      const b=lastBall||{x:400,y:405,r:16};if(phase==='flight'){trail.forEach((v,i)=>circ(v.x,v.y,Math.max(2,v.r*.62),'rgba(255,255,255,'+(.03+i*.025)+')'))}circ(b.x+2,b.y+8,b.r*.75,'#0004');circ(b.x,b.y,b.r,'#f8f6eb');circ(b.x,b.y,b.r*.36,'#233043');for(let j=0;j<5;j++)circ(b.x+Math.cos(j*1.257+flight*7)*b.r*.75,b.y+Math.sin(j*1.257+flight*7)*b.r*.75,b.r*.17,'#233043');
      rr(80,309,640,30,8,'#102e2be8');textAt(phase==='ready'&&!human(sh())?'Gegner bereitet den Schuss vor':message,400,330,15,'#f4f4e3');
      if(phase==='ready'&&human(sh())){const t=types[style];rr(244,349,312,17,7,'#102c28');rr(244+312*(t.ideal-t.window),349,312*t.window*2,17,5,'#4e9862');rr(244+312*(t.ideal-t.window*.55),349,312*t.window*1.1,17,4,'#a8e77a');rr(244+312*power-2,346,5,23,2,'#fff');textAt(t.desc+' · '+Math.ceil(clock)+' s',400,385,12,'#e1eadc');for(let i=0;i<4;i++){const x=24+i*188;rr(x+3,429,182,43,9,i===style?'#e4ce85':'#15362e');textAt((i+1)+' · '+types[i].name,x+94,455,13,i===style?'#192921':'#edf3e6','800')}}
      else if(phase==='runup'||phase==='flight'){textAt(phase==='runup'?'Torwart: seitlich positionieren':'Tippe ins Tor oder wische in die Sprungrichtung',400,450,15,'#f0f5d9');if(keeper.dive)textAt('SPRUNG VERBRAUCHT',400,472,11,'#f3c988')}
      if(phase==='result'){rr(185,163,430,89,13,'#122c36ed');textAt(message,400,205,35,'#f5db8a','900');textAt(detail,400,232,13,'#e5e9e1')}
      hud(score[0],score[1],(attempts[0]>=G&&attempts[1]>=G?'Stechen '+(Math.min(...attempts)-G+1):'Schuss '+Math.min(G,attempts[sh()]+(phase==='result'?0:1))+' / '+G)+' · '+(sh()?n2():n1)+' schießt');[0,1].forEach(i=>{results[i].slice(-9).forEach((v,j)=>circ(i?766-j*18:34+j*18,37,5,v?'#b7e883':'#f58b7d'));textAt('Paraden '+stats[i].saves,i?720:80,62,11,'#c7d7de')});
    }
  };
};
RULES.elf='Vier Schussarten: platziert, Vollspann, Heber und Effet. Wähle eine Art, halte den Ball und ziehe in Zielrichtung oder halte direkt einen Punkt im Tor. Lass im grünen Kraftbereich los. Tastatur: 1–4 für Schussart, WASD/Pfeile zum Zielen, Leertaste/Enter zum Laden und Loslassen. Torwart: beim Anlauf seitlich bewegen, im Ballflug einmal gezielt springen (Tippen/Wischen oder Richtungstaste, Aktion für hohen Mittelsprung). Ballkurve, Reichweite, Timing und Pfosten entscheiden. Online wird der Ballflug leicht verlängert, damit beide mehr Reaktionszeit haben. Beide schießen abwechselnd; bei Gleichstand folgt Stechen.';
GAMES.push({id:'elf',n:'Elfmeterschießen',ic:'⚽',d:'Vier Schussarten, Präzisionstiming und echte Torwartduelle.',cat:'Sport',mk:elf,h:'Schussart 1–4 · Zielen und im grünen Bereich loslassen · Torwart: beim Anlauf positionieren, im Flug springen'});

/* ===== Tischkicker ===== */
const kicker=()=>{
  const L=63,RX=737,T0=91,B0=385,CY=238,GH=61,BR=8,G=Math.max(1,S.t|0),scores=[0,0],shots=[0,0],hits=[0,0],touches=new Map(),team=[0,1].map(()=>({pos:0,target:0,cd:0,swing:0,hit:false}));
  const specs=[[110,1],[190,2],[350,5],[510,3]],spacing={1:[0],2:[-65,65],3:[-84,0,84],5:[-96,-48,0,48,96]};
  const rods=[0,1].map(p=>specs.map(([x,n],i)=>({p,i,x:p?800-x:x,ys:spacing[n],y:CY,goal:CY,vy:0,cd:0,swing:0,hit:false})));
  const all=rods.flat(),col=p=>p?R:B,dir=p=>p?-1:1,travel=[112,66,36,47],SW=.32,CD=.54;
  const rodY=(r,pos)=>CY+travel[r.i]*pos;
  let ball={x:400,y:CY,vx:0,vy:0},phase='serve',timer=.85,serveP=0,stuck=0,last=-1,aiT=0,elapsed=0,acc=0,trail=[],flash=0,goalP=-1,serveCount=0;
  const human=p=>!S.cpu||p===0;
  function aim(p,v){team[p].target=cl(v,-1,1)}
  function setServe(p){phase='serve';timer=.78;serveP=p;stuck=0;last=-1;trail=[];acc=0;ball={x:400+dir(p)*rnd(-12,12),y:CY+rnd(-61,61),vx:0,vy:0};serveCount++;for(const q of team)Object.assign(q,{pos:0,target:0,cd:0,swing:0,hit:false});for(const r of all){r.goal=r.y=CY;r.vy=r.cd=r.swing=0;r.hit=false}touches.clear()}
  function launch(){phase='play';ball.vx=dir(1-serveP)*210;ball.vy=(serveCount%2?1:-1)*rnd(48,85);timer=0;snd(420,.055)}
  function kick(p){const q=team[p];if(phase!=='play'||q.cd>0)return false;q.cd=CD;q.swing=SW;q.hit=false;shots[p]++;snd(210,.035,'triangle');return true}
  function canHit(p,margin=0){return rods[p].some(r=>Math.abs(ball.x-r.x)<36+margin&&r.ys.some(z=>Math.abs(r.y+z-ball.y)<26+margin))}
  function goal(p){if(phase!=='play')return;scores[p]++;goalP=p;phase='goal';timer=1.35;ball.vx=ball.vy=0;touches.clear();spark(p?L:RX,CY,col(p),26);snd(780,.22,'triangle')}
  function step(h){
    for(const q of team){q.pos+=cl(q.target-q.pos,-3.3*h,3.3*h);q.cd=Math.max(0,q.cd-h);q.swing=Math.max(0,q.swing-h)}
    for(const r of all){const q=team[r.p],prev=r.y;r.goal=rodY(r,q.target);r.y=rodY(r,q.pos);r.vy=(r.y-prev)/h;r.cd=q.cd;r.swing=q.swing;r.hit=q.hit}
    if(phase!=='play')return;
    const b=ball;b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.y<T0+BR){b.y=T0+BR;b.vy=Math.abs(b.vy)*.83}if(b.y>B0-BR){b.y=B0-BR;b.vy=-Math.abs(b.vy)*.83}
    // End boards and two goal openings. The entire ball must cross the line.
    if(b.x<L+BR||b.x>RX-BR){const left=b.x<400,edge=left?L:RX,opening=Math.abs(b.y-CY)<GH-BR;if(opening){if(left?b.x<=L-BR:b.x>=RX+BR){goal(left?1:0);return}}else{b.x=edge+(left?BR:-BR);b.vx=(left?1:-1)*Math.abs(b.vx)*.84}}
    for(const r of all){const active=r.swing>0&&!team[r.p].hit,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0,fx=r.x+dir(r.p)*ext;
      if(Math.abs(b.x-fx)>(active?32:25))continue;
      for(const off of r.ys){const fy=r.y+off,dx=b.x-fx,dy=b.y-fy,d=Math.hypot(dx,dy),rad=BR+11+(active?7:0);if(d>=rad)continue;
        const nx=d>.001?dx/d:dir(r.p),ny=d>.001?dy/d:0;b.x=fx+nx*(rad+.12);b.y=fy+ny*(rad+.12);
        if(active){team[r.p].hit=true;hits[r.p]++;const a=cl(dy/rad,-.9,.9);b.x=fx+dir(r.p)*(rad+.3);b.vx=dir(r.p)*(375+85*(1-Math.abs(a)));b.vy=a*225+r.vy*.24;last=r.p;flash=.12;spark(b.x,b.y,col(r.p),5);snd(310,.045,'triangle')}
        else{const rvx=b.vx,rvy=b.vy-r.vy,dot=rvx*nx+rvy*ny;if(dot<0){b.vx-=1.65*dot*nx;b.vy-=1.65*dot*ny;b.vy+=r.vy*.19;last=r.p}if(Math.hypot(b.vx,b.vy)<32){b.vx+=nx*23;b.vy+=ny*23}}
      }
    }
    const speed=Math.hypot(b.vx,b.vy),drag=Math.exp(-.22*h),cap=Math.min(1,490/Math.max(1,speed));b.vx*=drag*cap;b.vy*=drag*cap;
    stuck=speed<25?stuck+h:0;
    if(stuck>1.65){phase='dead';timer=.8;serveP=last<0?1-serveP:1-last;touches.clear()}
  }
  function cpu(dt){aiT-=dt;if(aiT>0||phase!=='play')return;aiT=LV([.34,.21,.115])+rnd(0,.07);
    const p=1,b=ball,q=team[p],fx=cl(b.x+b.vx*LV([.10,.17,.22]),L,RX);
    const r=rods[p].reduce((a,z)=>Math.abs(z.x-fx)<Math.abs(a.x-fx)?z:a);
    const t=cl((r.x-b.x)/(Math.abs(b.vx)>30?b.vx:30),0,.38),height=B0-T0-2*BR,raw=((b.y+b.vy*t-(T0+BR))%(2*height)+2*height)%(2*height),fy=T0+BR+(raw>height?2*height-raw:raw)+rnd(-1,1)*LV([55,31,15]);
    const options=r.ys.map(z=>cl((fy-CY-z)/travel[r.i],-1,1));const cost=v=>Math.min(...r.ys.map(z=>Math.abs(rodY(r,v)+z-fy)))+Math.abs(v-q.pos)*LV([12,8,4]);
    aim(p,options.reduce((a,v)=>cost(v)<cost(a)?v:a));
    if(canHit(p,LV([-5,0,5]))&&rnd(0,1)<LV([.43,.68,.89]))kick(p)
  }
  function inputPlayer(x,y){return S.cpu?0:x<400?0:1}
  setServe(0);
  return{free:true,inputPlayer,first(p){setServe(p)},dbg(){return{phase,ball:{...ball},scores:[...scores],shots:[...shots],hits:[...hits],team:team.map(q=>({...q})),rods:all.map(r=>({...r,ys:[...r.ys]})),goalP}},
    dragStart(x,y,p,id){if(!human(p))return;if(y>=402&&y<=475){const xx=x-p*400;if(xx<0||xx>400)return;if(xx>=240){kick(p);return}touches.set(id,{p,kind:'move',v:xx<125?-1:1});return}
      if(y<T0-12||y>B0+12)return;aim(p,(y-CY)/(B0-T0)*2);touches.set(id,{p,kind:'field',x,y,moved:false});},
    dragMove(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p||t.kind!=='field')return;aim(p,(y-CY)/(B0-T0)*2);if(Math.abs(x-t.x)>28&&!t.moved){kick(p);t.moved=true}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p)return;touches.delete(id);if(t.kind==='field'&&!t.moved&&Math.hypot(x-t.x,y-t.y)<12)kick(p)},
    dragCancel(p,id){touches.delete(id)},
    key(k){for(let p=0;p<2;p++){if(!human(p))continue;const alias=S.cpu&&p===0;if(k===(p?'Enter':'Space')||alias&&k==='Enter')kick(p)}},
    update(dt){dt=cl(dt,0,.06);elapsed+=dt;flash=Math.max(0,flash-dt);
      if(phase==='done')return;
      if(phase==='goal'||phase==='dead'){timer-=dt;if(timer<=0){if(phase==='goal'&&scores[goalP]>=G){phase='done';fin(goalP+1);return}setServe(phase==='goal'?1-goalP:serveP)}return}
      if(phase==='serve'){timer-=dt;if(timer<=0)launch()}
      for(let p=0;p<2;p++)if(human(p)){const touch=[...touches.values()].find(z=>z.p===p&&z.kind==='move'),v=ky(p)||(touch?.v||0);if(v)aim(p,team[p].target+v*2.9*dt)}
      if(S.cpu)cpu(dt);
      acc+=dt;while(acc>=1/240){step(1/240);acc-=1/240;if(phase==='goal'||phase==='dead')break}
      if(phase==='play'){trail.push({x:ball.x,y:ball.y});if(trail.length>6)trail.shift()}
    },
    draw(){
      bg('#111c28','#22384a');rr(25,70,750,326,18,'#0c141c');rr(32,74,736,318,15,'#92633e');rr(38,80,724,306,12,'#ba8b57');
      const turf=c.createLinearGradient(0,T0,0,B0);turf.addColorStop(0,'#2c774b');turf.addColorStop(1,'#205d40');c.fillStyle=turf;c.fillRect(L,T0,RX-L,B0-T0);
      for(let i=0;i<10;i++){c.fillStyle=i%2?'#ffffff07':'#00000006';c.fillRect(L+i*(RX-L)/10,T0,(RX-L)/10,B0-T0)}
      c.strokeStyle='#e2f0d7a0';c.lineWidth=2;c.strokeRect(L+1,T0+1,RX-L-2,B0-T0-2);c.beginPath();c.moveTo(400,T0);c.lineTo(400,B0);c.arc(400,CY,47,-Math.PI/2,Math.PI*1.5);c.stroke();circ(400,CY,3,'#e1f1dc');
      for(const p of [0,1]){const x=p?RX:L,sign=p?-1:1;c.strokeStyle='#e2f0d7a0';c.strokeRect(p?RX-89:L,CY-86,89,172);c.strokeRect(p?RX-39:L,CY-55,39,110);rr(p?RX: L-24,CY-GH,24,GH*2,4,'#10252b');c.strokeStyle='#b8d7d36b';c.lineWidth=1;for(let y=CY-GH+8;y<CY+GH;y+=12){c.beginPath();c.moveTo(x,y);c.lineTo(x-sign*21,y);c.stroke()}c.strokeStyle='#eef2dc';c.lineWidth=4;c.beginPath();c.moveTo(x,CY-GH);c.lineTo(x-sign*21,CY-GH);c.lineTo(x-sign*21,CY+GH);c.lineTo(x,CY+GH);c.stroke()}
      for(const r of all){const own=team[r.p].swing>0,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0;c.fillStyle='#061d2470';c.fillRect(r.x+3,T0,5,B0-T0);const steel=c.createLinearGradient(r.x-3,0,r.x+4,0);steel.addColorStop(0,'#627b83');steel.addColorStop(.45,'#e7edf0');steel.addColorStop(1,'#63757d');c.fillStyle=steel;c.fillRect(r.x-3,82,6,311);rr(r.x-8,r.p?81:376,16,13,4,'#293943');rr(r.x-7,r.p?72:387,14,10,3,col(r.p));if(own){rr(r.x-13,76,26,10,4,col(r.p));rr(r.x-13,390,26,8,4,col(r.p))}
        for(const z of r.ys){const y=r.y+z,fx=r.x+dir(r.p)*ext;circ(fx+3,y+4,12,'#0004');rr(Math.min(r.x,fx)-7,y-7,Math.abs(fx-r.x)+14,14,5,col(r.p));circ(fx,y,11,col(r.p));circ(fx-2,y-2,5,'#eaf1e58a');if(own){c.strokeStyle='#ffffffb0';c.lineWidth=1.5;c.beginPath();c.arc(fx,y,13,0,Math.PI*2);c.stroke()}}
      }
      for(let i=0;i<trail.length;i++)circ(trail[i].x,trail[i].y,BR*(i+1)/trail.length,'rgba(255,255,255,'+(.025+i*.028)+')');circ(ball.x+2,ball.y+4,BR,'#0005');circ(ball.x,ball.y,BR,flash?'#fff5b4':'#faf2dc');circ(ball.x-2,ball.y-2,2.4,'#aaa99d');
      for(let p=0;p<2;p++){const x=p*400,q=team[p],ready=canHit(p)&&q.cd<=0,ai=S.cpu&&p===1;rr(x+12,405,104,43,8,'#2a3945');rr(x+126,405,104,43,8,'#2a3945');textAt('▲',x+64,432,20,'#fff','800');textAt('▼',x+178,432,20,'#fff','800');rr(x+240,405,148,43,8,ready?'#d8b54d':q.cd>0?'#34434a':col(p));textAt(ready?'JETZT SCHIESSEN':q.cd>0?'LÄDT':'SCHUSS',x+314,431,12,ready?'#17232b':'#fff','800');if(q.cd>0)rr(x+248,441,132*(1-q.cd/CD),3,2,col(p));textAt(ai?'COMPUTER':p?'↑ ↓ Team · Enter Schuss':'W / S Team · Space Schuss',x+200,465,12,'#d7e3e7');}
      hud(scores[0],scores[1],'TISCHKICKER · TEAMSTEUERUNG · '+G+' Tore');
      if(phase==='serve'||phase==='dead'||phase==='goal'||phase==='done'){rr(271,192,258,76,12,'#101e2deb');textAt(phase==='serve'?'EINWURF':phase==='dead'?'BALL BLOCKIERT':'TOOOR!',400,225,25,'#f5e5bb','900');textAt(phase==='goal'||phase==='done'?(goalP?n2():n1)+' trifft':phase==='dead'?'Neuer Einwurf':'Bereit machen',400,248,13,'#dbe6dd')}
    }
  };
};
RULES.kicker='Steuere alle vier Stangen deiner Mannschaft gleichzeitig. Hoch und runter verschiebt das gesamte Team; beim Schießen schwingen alle Stangen gemeinsam nach vorne. Du musst den Schuss selbst im richtigen Moment auslösen. Der Ball bleibt frei beweglich und prallt von Figuren und Banden ab. Eine kurze gemeinsame Abklingzeit verhindert Dauerschüsse. Maus/Touch: auf deiner Feldhälfte ziehen oder die Hoch-/Runter-Schaltflächen halten; tippen, horizontal wischen oder SCHUSS drücken. Tastatur: W/S + Leertaste bzw. Pfeile hoch/runter + Enter. Gegen Computer kannst du auf dem gesamten Feld ziehen. Wer zuerst die eingestellte Torzahl erreicht, gewinnt.';
GAMES.push({id:'kicker',n:'Tischkicker',ic:'⚽',d:'Steuere dein gesamtes Team mit zwei Richtungen und einer Schusstaste.',cat:'Sport',mk:kicker,sub:'Lokal · Computer · Online',h:'W/S oder ↑/↓: alle Stangen verschieben · Space/Enter: gemeinsamer Schuss · Touch: ziehen oder Pfeile halten, SCHUSS drücken'});

/* ===== Volleyball ===== */
const volley=()=>{const G=S.t,FL=410,RB=18,RP=46,GR=1500,BG=1050,NX=400,NT=260,JY=300,s=[0,0];let b,p,w,sv=0,ht=0;
const rs=sd=>{b={x:sd?600:200,y:170,vx:0,vy:0,a:0};p=[{x:200,y:FL,vx:0,vy:0},{x:600,y:FL,vx:0,vy:0}];w=.9;sv=sd};rs(0);
const pred=()=>{let x=b.x,y=b.y,vx=b.vx,vy=b.vy;for(let i=0;i<150;i++){vy+=BG*.02;x+=vx*.02;y+=vy*.02;if(x<RB||x>W-RB)vx*=-1;if(y>FL-80)return x}return x};
const hit=(cx,cy,r,ux,uy,e)=>{const dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy)||.01,m=r+RB;if(d>=m)return 0;const nx=dx/d,ny=dy/d;b.x=cx+nx*m;b.y=cy+ny*m;const vr=(b.vx-ux)*nx+(b.vy-uy)*ny;if(vr<0){b.vx-=(1+e)*vr*nx;b.vy-=(1+e)*vr*ny}return 1};
/* Touch: Finger in der eigenen Hälfte ziehen = dorthin laufen (unterer Bereich), Finger im oberen Bereich = springen. Ein Finger reicht, zwei gehen auch. */
const tz=i=>{let tx=null,ty=-1,j=0,jx=null;for(const id in PT){const q=PT[id];if(i?q.x<400:q.x>=400)continue;if(q.y<JY){j=1;jx=q.x}else if(q.y>ty){ty=q.y;tx=q.x}}return[tx==null?jx:tx,j]};
return{first(f){rs(f)},update(dt){
for(let i=0;i<2;i++){const P=p[i];let a=kx(i),j=ky(i)<0;
if(i&&S.cpu){const q=LV([.55,.8,1]),px=pred()+Math.sin(now()/500)*LV([60,28,4]),inz=b.x>NX||(b.vx>0&&px>NX);a=cl(((inz?px+22:600)-P.x)/25,-1,1)*q;j=inz&&Math.abs(b.x-P.x)<75&&b.y<P.y-40&&b.y>P.y-210&&b.vy>-150}
else{const[tx,u]=tz(i);if(tx!=null){const d=tx-P.x;a=Math.abs(d)<6?0:cl(d/22,-1,1)}j=j||!!u}
P.vx=a*340;P.x=cl(P.x+P.vx*dt,i?NX+6+RP:RP,i?W-RP:NX-6-RP);
if(j&&P.y>=FL)P.vy=-660;P.vy+=GR*dt;P.y+=P.vy*dt;if(P.y>=FL){P.y=FL;P.vy=0}}
if(w>0){w-=dt;return}
b.vy+=BG*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/RB*.5;
if(b.x<RB){b.x=RB;b.vx=Math.abs(b.vx)*.9}if(b.x>W-RB){b.x=W-RB;b.vx=-Math.abs(b.vx)*.9}if(b.y<RB){b.y=RB;b.vy=Math.abs(b.vy)*.7}
if(hit(NX,cl(b.y,NT,FL),4,0,0,.7))snd(200,.04);
for(let i=0;i<2;i++){const P=p[i];if(b.y<P.y+10&&hit(P.x,P.y,RP,P.vx,P.vy,1)){const q=Math.hypot(b.vx,b.vy);if(Math.abs(b.vx)<30)b.vx+=(i?-1:1)*110;if(q>1&&q<340){b.vx*=340/q;b.vy*=340/q}snd(330,.06);spark(b.x,b.y,i?R:B,8)}}
const q=Math.hypot(b.vx,b.vy);if(q>720){b.vx*=720/q;b.vy*=720/q}
if(b.y>=FL-RB){const k=b.x<NX?1:0;s[k]++;snd(k?400:600,.25);spark(b.x,FL,k?R:B,26);if((s[k]>=G&&s[k]-s[1-k]>=2)||s[k]>=G+4)fin(k+1);else rs(k)}},
draw(){const g=c.createLinearGradient(0,0,0,FL);g.addColorStop(0,'#38bdf8');g.addColorStop(.75,'#bae6fd');g.addColorStop(1,'#fef3c7');c.fillStyle=g;c.fillRect(0,0,W,FL);
gl('#fde047',40);circ(660,86,30,'#fde047');ng();c.fillStyle='#0ea5e9';c.fillRect(0,330,W,22);c.strokeStyle='#ffffff99';c.lineWidth=2;for(let x=-40;x<W;x+=40){c.beginPath();c.arc(x+(now()/60%40),338,10,3.4,6);c.stroke()}
const sg=c.createLinearGradient(0,FL,0,H);sg.addColorStop(0,'#fcd34d');sg.addColorStop(1,'#f59e0b');c.fillStyle=sg;c.fillRect(0,FL,W,H-FL);c.fillStyle='#ffffffaa';c.fillRect(NX-3,FL,6,H-FL);c.fillRect(0,FL+3,W,3);
const sh=(x,y,r,h)=>{c.fillStyle='#78350f40';c.beginPath();c.ellipse(x,FL+14,r*cl(1-(FL-h)/450,.35,1),r*.22,0,0,7);c.fill()};
sh(b.x,0,RB*1.4,b.y+RB);p.forEach(P=>sh(P.x,0,RP,P.y));
c.fillStyle='#94a3b8';c.fillRect(NX-4,NT,8,FL-NT);c.fillStyle='#e2e8f0';for(let y=NT+10;y<FL;y+=14)c.fillRect(NX-4,y,8,2);rr(NX-6,NT-4,12,9,4,'#fff');
p.forEach((P,i)=>{const col=i?R:B,ex=P.x+(i?-20:20),ey=P.y-26,dx=b.x-ex,dy=b.y-ey,d=Math.hypot(dx,dy)||1;c.fillStyle=col;c.beginPath();c.arc(P.x,P.y,RP,Math.PI,0);c.closePath();c.fill();c.fillStyle='#ffffff30';c.beginPath();c.arc(P.x-14,P.y-28,15,0,7);c.fill();rr(P.x-RP,P.y-4,RP*2,7,3,'#0003');circ(ex,ey,11,'#fff');circ(ex+dx/d*4,ey+dy/d*4,5,'#0f172a')});
c.save();c.translate(b.x,b.y);c.rotate(b.a);circ(0,0,RB,'#fff');c.lineWidth=3;c.strokeStyle='#3b82f6';c.beginPath();c.arc(0,0,RB-1,.2,1.6);c.stroke();c.strokeStyle='#f59e0b';c.beginPath();c.arc(0,0,RB-1,2.3,3.7);c.stroke();c.strokeStyle='#cbd5e1';c.beginPath();c.moveTo(-RB,0);c.quadraticCurveTo(0,-9,RB,0);c.stroke();c.restore();
{ht+=.016;const al=Math.max(.3,1-ht/9),mine=i=>!i||!S.cpu;c.textAlign='center';c.font='bold 15px system-ui';
[0,1].forEach(i=>{if(!mine(i))return;const x0=i?NX:0;c.setLineDash([8,8]);c.strokeStyle='rgba(120,53,15,'+(.28*al)+')';c.lineWidth=2;c.beginPath();c.moveTo(x0+16,JY);c.lineTo(x0+NX-16,JY);c.stroke();c.setLineDash([]);
c.fillStyle='rgba(120,53,15,'+(.55*al)+')';c.fillText('\u25B2 oben tippen = springen',x0+NX/2,JY-10);c.fillText('\u25C0  unten ziehen = laufen  \u25B6',x0+NX/2,H-18)});
for(const id in PT){const q=PT[id];if(S.cpu&&q.x>=NX)continue;const up=q.y<JY;c.strokeStyle=up?'#f59e0bcc':'#0ea5e9cc';c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,26,0,7);c.stroke();c.fillStyle=up?'#f59e0b33':'#0ea5e933';c.fill()}}
if(w>0){c.font='bold 24px system-ui';c.fillStyle='#0f172a';c.fillText('Aufschlag: '+(sv?n2():n1),W/2,125)}
hud(s[0],s[1],'Ziel '+G+' · 2 Punkte Vorsprung')}}};
RULES.volley='Spiele den Ball über das Netz. Landet er in der gegnerischen Hälfte, gibt es einen Punkt. Wer das Ziel erreicht und 2 Punkte Vorsprung hat, gewinnt.';
GAMES.push({id:'volley',n:'Volleyball',ic:'🏐',d:'Baggere, spring und punkte am Netz.',cat:'Sport',mk:volley,h:'Spieler 1: A/D laufen, W springen · Spieler 2: ←/→ laufen, ↑ springen · Touch: in der eigenen Hälfte unten ziehen = laufen, oben tippen = springen'});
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


/* ===== Kristallfeld: eigenes Stein-Puzzle (nur Solo) =====
   Eigene Spielidee mit eigenem Namen, eigener Optik (facettierte Kristalle), eigenem Steinsatz,
   eigenem Punktesystem (Serien mit Toleranz, Stufen) und eigenem Joker. */
let soloBack=null;
const kristall=()=>{
const N=8,FONT='"Avenir Next","Segoe UI",system-ui,sans-serif',thumb=!!window.NOFIN;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixc=(h,t,p)=>{const a=hx(h),b=hx(t);return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*p)).join(',')+')'};
const PAL=['#ef476f','#f9a826','#7bd23f','#17c3b2','#3da5ff','#8f6bff','#e55fcf'].map(b=>({b,l:mixc(b,'#ffffff',.55),m:mixc(b,'#10122e',.22),d:mixc(b,'#10122e',.5)}));
/* Steinformen: Muster ('#' = Kristall) und Häufigkeit */
const PATS=[['#',.55],['##',1],['#/#',1],['###',1],['#/#/#',1],['####',.9],['#/#/#/#',.9],['#####',.5],['#/#/#/#/#',.5],
['##/##',1.1],['###/###/###',.5],['###/###',.8],['##/##/##',.8],
['#./##',.9],['.#/##',.9],['##/#.',.9],['##/.#',.9],
['#../#../###',.6],['..#/..#/###',.6],['###/#../#..',.6],['###/..#/..#',.6],
['#./#./##',.8],['.#/.#/##',.8],['##/#./#.',.8],['##/.#/.#',.8],['###/#..',.8],['###/..#',.8],['#../###',.8],['..#/###',.8],
['###/.#.',.8],['.#./###',.8],['#./##/#.',.8],['.#/##/.#',.8],
['.##/##.',.8],['##./.##',.8],['#./##/.#',.8],['.#/##/#.',.8],
['.#./###/.#.',.5],['#.#/###',.45],['###/#.#',.45],['##/#./##',.45],['##/.#/##',.45]];
const SH=PATS.map(([p,wt],id)=>{const rows=p.split('/'),cells=[];rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch=='#')cells.push([x,y])}));return{id,cells,sw:rows[0].length,sh:rows.length,n:cells.length,wt}});
const LBL=['','','Doppelt!','Dreifach!','Vierfach!','Fünffach!','Sechsfach!','Siebenfach!','Perfekt!'];
const BASE=[0,40,110,200,320,460,620,800,1000];

/* ---- Spielfeld-Logik ---- */
const canAt=(g,s,gx,gy)=>{for(const[x,y]of s.cells){const X=gx+x,Y=gy+y;if(X<0||Y<0||X>=N||Y>=N||g[Y*N+X])return false}return true};
const fitsAny=(g,s)=>{for(let y=0;y<=N-s.sh;y++)for(let x=0;x<=N-s.sw;x++)if(canAt(g,s,x,y))return true;return false};
const fullLines=g=>{const r=[],cc=[];for(let i=0;i<N;i++){let a=1,b=1;for(let j=0;j<N;j++){if(!g[i*N+j])a=0;if(!g[j*N+i])b=0}if(a)r.push(i);if(b)cc.push(i)}return{r,c:cc}};
const applyP=(g,s,gx,gy,col)=>{const h=Int8Array.from(g);for(const[x,y]of s.cells)h[(gy+y)*N+gx+x]=col;const f=fullLines(h);f.r.forEach(r=>{for(let j=0;j<N;j++)h[r*N+j]=0});f.c.forEach(k=>{for(let j=0;j<N;j++)h[j*N+k]=0});return h};
/* Prüft, ob sich alle Steine der Reihe nach unterbringen lassen (mit Budget, damit es nie ruckelt) */
const solvable=(g,list,bud)=>{if(!list.length||bud.n<=0)return true;const seen=new Set();
 for(let i=0;i<list.length;i++){const s=list[i];if(seen.has(s.id))continue;seen.add(s.id);const rest=list.filter((_,j)=>j!=i);
  for(let y=0;y<=N-s.sh;y++)for(let x=0;x<=N-s.sw;x++){if(!canAt(g,s,x,y))continue;if(--bud.n<=0)return true;if(solvable(applyP(g,s,x,y,1),rest,bud))return true}}
 return false};

let g=new Int8Array(N*N),tray=[],fits=[0,0,0],score=0,shown=0,lines=0,streak=0,gap=0,mx=0,moves=0,joker=LI([2,1,0]);
let pop=new Float32Array(N*N),fx=[],clr=[],dr=null,ret=null,sel=null,shake=0,endT=0,stuck=0,tm=0,trayT=1,ptype='mouse';
const lvl=()=>1+Math.floor(lines/6);
const pick=()=>{const sm=LV([1.5,1.05,.75]),lg=LV([.7,1,1.2])*(1+Math.min(.7,(lvl()-1)*.07));let tot=0;const ws=SH.map(s=>{const w=s.wt*(s.n<=3?sm:s.n>=5?lg:1);tot+=w;return w});let r=Math.random()*tot;for(let i=0;i<SH.length;i++){r-=ws[i];if(r<=0)return SH[i]}return SH[0]};
const mkTray=()=>{const need=Math.random()<LV([.98,.9,.72]);let fb=null,res=null;
 for(let t=0;t<70&&!res;t++){const a=[pick(),pick(),pick()];if(a[0].id==a[1].id&&a[1].id==a[2].id&&Math.random()<.9)continue;if(!a.some(s=>fitsAny(g,s)))continue;if(!fb)fb=a;if(!need||solvable(g,a,{n:700}))res=a}
 res=res||fb||[pick(),pick(),pick()];return res.map(s=>({s,col:1+(Math.random()*7|0),used:false}))};
const recalc=()=>{fits=tray.map(t=>t.used?false:fitsAny(g,t.s))};
const refill=()=>{tray=mkTray();trayT=0;recalc()};
if(thumb){for(let y=0;y<N;y++)for(let x=0;x<N;x++){if((y>=5&&x!=5)||(y>=3&&y<5&&(x*3+y)%4==0))g[y*N+x]=1+((x+y*2)%7)}}
refill();

/* ---- Layout: Hochformat 480x800, Querformat 800x480 ---- */
const lay=()=>{const por=V.por&&!ON;
 if(por)return{por,PW:480,PH:800,bx:24,by:150,cs:54,slots:[0,1,2].map(i=>({x:24+i*148,y:610,w:136,h:130,ts:26})),jk:{x:24,y:752,w:208,h:38}};
 return{por,PW:800,PH:480,bx:40,by:40,cs:50,slots:[0,1,2].map(i=>({x:470,y:190+i*74,w:310,h:68,ts:21})),jk:{x:470,y:424,w:310,h:40}}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const tsOf=(L,i)=>{const sl=L.slots[i],s=tray[i].s;return Math.min(sl.ts,(sl.w-16)/s.sw,(sl.h-12)/s.sh)};
const pbox=(L,i,sc)=>{const sl=L.slots[i],s=tray[i].s;return{x:sl.x+(sl.w-s.sw*sc)/2,y:sl.y+(sl.h-s.sh*sc)/2}};
const dpos=()=>({x:dr.x,y:dr.y-dr.lift*Math.min(1,dr.z)});
const target=(s,cx,cy,L)=>{const fx0=(cx-L.bx-s.sw*L.cs/2)/L.cs,fy0=(cy-L.by-s.sh*L.cs/2)/L.cs,x0=Math.round(fx0),y0=Math.round(fy0);let b=null,bd=9;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x0+dx,Y=y0+dy;if(!canAt(g,s,X,Y))continue;const d=Math.hypot(X-fx0,Y-fy0);if(d<bd){bd=d;b={x:X,y:Y}}}
 return bd<=.8?b:null};
const initSel=i=>{const s=tray[i].s;return{i,gx:(N-s.sw)>>1,gy:(N-s.sh)>>1}};

/* ---- Spielablauf ---- */
const say=(txt,col,sz,dy)=>{const L=lay();fx.push({x:L.bx+N*L.cs/2,y:L.by+N*L.cs/2+(dy||0),txt,col,sz,t:0,life:1.3})};
const check=()=>{if(tray.some((t,i)=>!t.used&&fits[i])){stuck=0;return}if(joker>0)stuck=1;else{stuck=0;endT=1.3}};
const useJoker=()=>{if(joker<=0||over||endT>0)return;joker--;stuck=0;sel=null;dr=null;refill();say('Neue Steine!','#b9a3ff',26,-70);snd(700,.1,'triangle');setTimeout(()=>snd(940,.12,'triangle'),90);check()};
const place=(i,gx,gy)=>{const t=tray[i],s=t.s,L=lay(),cs=L.cs,g2=Int8Array.from(g);
 for(const[x,y]of s.cells){const k=(gy+y)*N+gx+x;g2[k]=t.col;pop[k]=1}
 const f=fullLines(g2),n=f.r.length+f.c.length;let add=s.n;
 snd(240+s.n*28,.05,'triangle');
 if(n){const mark=new Set();f.r.forEach(r=>{for(let j=0;j<N;j++)mark.add(r*N+j)});f.c.forEach(k=>{for(let j=0;j<N;j++)mark.add(j*N+k)});
  mark.forEach(k=>{const X=k%N,Y=k/N|0;clr.push({gx:X,gy:Y,col:g2[k],t:-(X+Y)*.012});spark(L.bx+(X+.5)*cs,L.by+(Y+.5)*cs,PAL[g2[k]-1].b,2);g2[k]=0});
  streak++;gap=0;mx=Math.max(mx,streak);
  const mult=Math.min(3.5,1+(streak-1)*.5),pts=Math.round(BASE[Math.min(n,8)]*mult/5)*5;add+=pts;
  const before=lines;lines+=n;shake=Math.min(9,3+n*1.6);
  say('+'+add,'#ffffff',n>=3?44:34,0);if(n>=2)say(LBL[Math.min(n,8)],'#ffd166',30,-52);if(streak>=2)say('Serie ×'+streak,'#7be0ff',22,44);
  if(Math.floor(lines/6)>Math.floor(before/6)&&joker<3){joker++;say('+1 Joker','#b9a3ff',22,78)}
  [0,1,2].forEach(k=>setTimeout(()=>snd(520*Math.pow(2,(k*4+Math.min(streak,6))/12),.1,'triangle'),k*70))}
 else{if(streak&&++gap>=3){streak=0;gap=0}fx.push({x:L.bx+(gx+s.sw/2)*cs,y:L.by+(gy+s.sh/2)*cs,txt:'+'+add,col:'#cfd6ff',sz:20,t:0,life:.8})}
 g=g2;
 if(n&&!g.some(v=>v)){add+=400;say('Kristall-rein! +400','#7bd23f',26,-96);shake=10;snd(900,.2,'triangle')}
 score+=add;t.used=true;moves++;sel=null;
 if(tray.every(q=>q.used))refill();else recalc();
 check()};

const api={
 click(x,y,p,id,pt){ptype=pt||'mouse'},
 key(k){if(endT>0)return;
  const nm={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};
  if(k in nm){const i=nm[k];if(tray[i]&&!tray[i].used){sel=initSel(i);snd(480,.03,'triangle')}return}
  const d={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[k];
  if(d){if(!sel||!tray[sel.i]||tray[sel.i].used){const i=tray.findIndex(t=>!t.used);if(i<0)return;sel=initSel(i)}
   const s=tray[sel.i].s;sel.gx=cl(sel.gx+d[0],0,N-s.sw);sel.gy=cl(sel.gy+d[1],0,N-s.sh);return}
  if(k=='Space'||k=='Enter'){if(!sel)return;const t=tray[sel.i];if(t&&!t.used&&canAt(g,t.s,sel.gx,sel.gy))place(sel.i,sel.gx,sel.gy);else snd(150,.1,'sawtooth');return}
  if(k=='Escape'){sel=null;return}
  if(k=='KeyJ')useJoker()},
 dragStart(x,y,p,id){if(over||endT>0||dr)return;const L=lay();
  if(hit(L.jk,x,y)){useJoker();return}
  for(let i=0;i<3;i++){const t=tray[i],sl=L.slots[i];if(t&&!t.used&&hit({x:sl.x-4,y:sl.y-4,w:sl.w+8,h:sl.h+8},x,y)){
    dr={i,id,x,y,x0:x,y0:y,mv:0,z:0,lift:ptype=='mouse'?L.cs*.5:L.cs*1.8,t0:now(),wasSel:!!(sel&&sel.i==i)};sel=null;snd(520,.03,'triangle');return}}
  if(sel){const t=tray[sel.i];if(!t||t.used){sel=null;return}
   const cx=Math.floor((x-L.bx)/L.cs),cy=Math.floor((y-L.by)/L.cs);if(cx<0||cy<0||cx>=N||cy>=N)return;
   const inG=t.s.cells.some(([a,b])=>sel.gx+a==cx&&sel.gy+b==cy);
   if(inG&&canAt(g,t.s,sel.gx,sel.gy))place(sel.i,sel.gx,sel.gy);
   else{sel.gx=cl(cx-((t.s.sw-1)>>1),0,N-t.s.sw);sel.gy=cl(cy-((t.s.sh-1)>>1),0,N-t.s.sh);snd(420,.02)}}},
 dragMove(x,y,p,id){if(dr&&dr.id===id){dr.x=x;dr.y=y;dr.mv=Math.max(dr.mv,Math.hypot(x-dr.x0,y-dr.y0))}},
 dragEnd(x,y,p,id){if(!dr||dr.id!==id)return;dr.x=x;dr.y=y;const d=dr;dr=null;const t=tray[d.i];if(!t||t.used)return;
  if(d.mv<12&&now()-d.t0<450){sel=d.wasSel?null:initSel(d.i);snd(480,.03,'triangle');return}
  const L=lay(),cy=d.y-d.lift*Math.min(1,d.z),tg=target(t.s,d.x,cy,L);
  if(tg)place(d.i,tg.x,tg.y);else{ret={i:d.i,x:d.x,y:cy,t:0};snd(150,.1,'sawtooth')}},
 dragCancel(p,id){if(dr&&dr.id===id)dr=null},
 update(dt){LS=[Math.round(score),0];tm+=dt;trayT+=dt;shown+=(score-shown)*Math.min(1,dt*9);if(Math.abs(score-shown)<.6)shown=score;shake=Math.max(0,shake-dt*22);
  for(let i=0;i<pop.length;i++)if(pop[i]>0)pop[i]=Math.max(0,pop[i]-dt*5);
  clr.forEach(q=>q.t+=dt);clr=clr.filter(q=>q.t<.42);fx.forEach(f=>f.t+=dt);fx=fx.filter(f=>f.t<f.life);
  if(dr)dr.z=Math.min(1,dr.z+dt*9);if(ret){ret.t+=dt;if(ret.t>=.2)ret=null}
  if(endT>0){endT-=dt;if(endT<=0)finSolo(score,'Reihen '+lines+' · Stufe '+lvl()+' · beste Serie ×'+mx)}},
 draw:()=>draw()};

/* ---- Zeichnen ---- */
function tx(t,x,y,sz,col,wt,al){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
const poly=(pts,fill,a)=>{c.globalAlpha=a;c.fillStyle=fill;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()};
/* ein facettierter Kristall */
function gem(x,y,s,ci,a,sc){const p=PAL[ci-1],m=s*(1-sc)/2;x+=m;y+=m;s*=sc;const r=s*.22,i0=s*.06;
 c.globalAlpha=a;rrs(x,y,s,s,r,p.d);
 c.save();c.beginPath();c.roundRect(x+i0,y+i0,s-2*i0,s-2*i0,r*.8);c.clip();
 c.globalAlpha=a;c.fillStyle=p.b;c.fillRect(x,y,s,s);
 const q=s*.22,e=s-q;
 poly([x,y,x+s,y,x+e,y+q,x+q,y+q],p.l,a*.75);poly([x,y,x+q,y+q,x+q,y+e,x,y+s],p.l,a*.4);
 poly([x+s,y,x+s,y+s,x+e,y+e,x+e,y+q],p.m,a*.85);poly([x,y+s,x+s,y+s,x+e,y+e,x+q,y+e],p.d,a*.7);
 const gr=c.createLinearGradient(x+q,y+q,x+e,y+e);gr.addColorStop(0,p.l);gr.addColorStop(1,p.b);c.globalAlpha=a*.55;c.fillStyle=gr;c.fillRect(x+q,y+q,e-q,e-q);
 c.restore();
 c.globalAlpha=a*.85;c.fillStyle='#fff';c.beginPath();c.arc(x+s*.31,y+s*.29,s*.055,0,7);c.fill();c.globalAlpha=1}
const shards=[];{let sd=11;const r=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<16;i++)shards.push({x:r(),y:r(),s:.05+r()*.12,a:r()*6.28,o:.03+r()*.05})}
function streakChip(cx,cy){if(streak>0){const mult=Math.min(3.5,1+(streak-1)*.5),w=262;rrs(cx-w/2,cy-18,w,26,13,'#ffffff14','#ffd16688',1.5);
  tx('Serie ×'+streak+' · Punkte ×'+mult.toFixed(1).replace('.',','),cx-14,cy,13,'#ffd166','700');
  for(let k=0;k<3;k++){c.fillStyle=k<3-gap?'#ffd166':'#ffffff30';c.beginPath();c.arc(cx+w/2-34+k*12,cy-5,4,0,7);c.fill()}}
 else if(moves<4)tx('Stein ziehen, Reihen abräumen',cx,cy,13,'#8f9bd6','600')}
function hud(L){const best=Math.max(score,highScore());
 if(L.por){tx('PUNKTE',24,42,13,'#8f9bd6','700','left');tx(String(Math.round(shown)),24,92,50,'#fff','800','left');tx('BESTE',456,42,13,'#8f9bd6','700','right');tx(String(best),456,76,28,'#ffd166','800','right');tx('Stufe '+lvl()+' · '+lines+' Reihen',456,104,13,'#8f9bd6','600','right');streakChip(240,134)}
 else{tx('PUNKTE',470,44,13,'#8f9bd6','700','left');tx(String(Math.round(shown)),470,100,54,'#fff','800','left');tx('BESTE '+best,780,44,13,'#ffd166','700','right');tx('Stufe '+lvl()+' · '+lines+' Reihen',780,70,13,'#8f9bd6','600','right');streakChip(625,156)}}
function hl(L,x,y,col){const X=L.bx+x*L.cs,Y=L.by+y*L.cs,u=.5+.5*Math.sin(tm*10);rrs(X+2,Y+2,L.cs-4,L.cs-4,9,'rgba(255,255,255,'+(.18+.14*u)+')',PAL[col-1].l,2)}
function draw(){const L=lay(),{PW,PH,bx,by,cs}=L;bg('#0d1033','#26195e');
 c.save();
 for(const s of shards){const X=s.x*PW,Y=s.y*PH,R=s.s*PW;c.globalAlpha=1;c.fillStyle='rgba(150,170,255,'+s.o+')';c.beginPath();c.moveTo(X+Math.cos(s.a)*R,Y+Math.sin(s.a)*R);c.lineTo(X+Math.cos(s.a+2.3)*R*.8,Y+Math.sin(s.a+2.3)*R*.8);c.lineTo(X+Math.cos(s.a+4.2)*R*.6,Y+Math.sin(s.a+4.2)*R*.6);c.closePath();c.fill()}
 if(shake>.2)c.translate(rnd(-shake,shake),rnd(-shake,shake));
 hud(L);
 /* Feld */
 rrs(bx-9,by-9,N*cs+18,N*cs+18,20,'#121744','#4b52b8',2);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,X=bx+x*cs,Y=by+y*cs;if(g[k])gem(X,Y,cs,g[k],1,1+.18*pop[k]);else rrs(X+2,Y+2,cs-4,cs-4,9,((x+y)&1)?'#1c2268':'#202772')}
 /* Vorschau */
 let gh=null;
 if(dr&&tray[dr.i]&&!tray[dr.i].used){const t=tray[dr.i],p=dpos(),tg=target(t.s,p.x,p.y,L);if(tg)gh={s:t.s,col:t.col,x:tg.x,y:tg.y}}
 else if(sel&&tray[sel.i]&&!tray[sel.i].used){const t=tray[sel.i];gh={s:t.s,col:t.col,x:sel.gx,y:sel.gy,bad:!canAt(g,t.s,sel.gx,sel.gy)}}
 if(gh){if(!gh.bad){const g2=Int8Array.from(g);for(const[x,y]of gh.s.cells)g2[(gh.y+y)*N+gh.x+x]=gh.col;const f=fullLines(g2);
   f.r.forEach(r=>{for(let j=0;j<N;j++)hl(L,j,r,gh.col)});f.c.forEach(k=>{for(let j=0;j<N;j++)hl(L,k,j,gh.col)});
   for(const[x,y]of gh.s.cells)gem(bx+(gh.x+x)*cs,by+(gh.y+y)*cs,cs,gh.col,.6+.1*Math.sin(tm*8),1)}
  else for(const[x,y]of gh.s.cells){const X=bx+(gh.x+x)*cs,Y=by+(gh.y+y)*cs;if(gh.x+x>=0&&gh.y+y>=0&&gh.x+x<N&&gh.y+y<N)rrs(X+3,Y+3,cs-6,cs-6,9,'rgba(255,90,122,.25)','#ff5a7a',2)}}
 /* zerspringende Kristalle */
 for(const q of clr){const X=bx+q.gx*cs,Y=by+q.gy*cs;if(q.t<0){gem(X,Y,cs,q.col,1,1);continue}const p=Math.min(1,q.t/.42),fl=p<.3?1-p/.3:0;gem(X,Y,cs,q.col,1-p,1+.15*Math.sin(p*3.14)-p*.5);if(fl>0)rrs(X+2,Y+2,cs-4,cs-4,9,'rgba(255,255,255,'+fl*.8+')')}
 c.globalAlpha=1;
 /* Steinleiste */
 for(let i=0;i<3;i++){const sl=L.slots[i],isSel=sel&&sel.i==i;rrs(sl.x,sl.y,sl.w,sl.h,14,isSel?'#ffffff1c':'#ffffff0c',isSel?'#ffd166':'#ffffff1c',isSel?2.5:1.5);
  const t=tray[i];if(!t||t.used||(dr&&dr.i==i)||(ret&&ret.i==i))continue;
  const e=1-Math.pow(1-Math.min(1,trayT/.3),3),sc=tsOf(L,i)*(.7+.3*e),b=pbox(L,i,sc),a=(fits[i]?1:.4)*e;
  for(const[x,y]of t.s.cells)gem(b.x+x*sc,b.y+y*sc,sc,t.col,a,1);c.globalAlpha=1}
 /* zurückfliegender Stein */
 if(ret&&tray[ret.i]){const t=tray[ret.i],p=Math.min(1,ret.t/.2),e=p*(2-p),ts=tsOf(L,ret.i),sc=L.cs+(ts-L.cs)*e,b=pbox(L,ret.i,ts),X=ret.x+(b.x+t.s.sw*ts/2-ret.x)*e-t.s.sw*sc/2,Y=ret.y+(b.y+t.s.sh*ts/2-ret.y)*e-t.s.sh*sc/2;
  for(const[x,y]of t.s.cells)gem(X+x*sc,Y+y*sc,sc,t.col,1,1)}
 /* gezogener Stein */
 if(dr&&tray[dr.i]&&!tray[dr.i].used){const t=tray[dr.i],ts=tsOf(L,dr.i),z=Math.min(1,dr.z),sc=ts+(L.cs-ts)*z*(2-z),p=dpos(),X=p.x-t.s.sw*sc/2,Y=p.y-t.s.sh*sc/2;
  for(const[x,y]of t.s.cells)rrs(X+x*sc+4,Y+y*sc+9,sc-2,sc-2,9,'rgba(0,0,0,.3)');
  for(const[x,y]of t.s.cells)gem(X+x*sc,Y+y*sc,sc,t.col,1,1)}
 /* Joker */
 {const jb=L.jk,on=joker>0,pu=stuck?.5+.5*Math.sin(tm*8):0;
  rrs(jb.x,jb.y,jb.w,jb.h,12,on?'#3b2a86':'#ffffff0c',on?(stuck?'#ffd166':'#8f6bff'):'#ffffff22',on?2+pu*2.5:1.5);
  const ic=on?'#ffd166':'#8f9bd6';c.strokeStyle=ic;c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.arc(jb.x+24,jb.y+jb.h/2-2,8,.5,4.4);c.stroke();c.beginPath();c.arc(jb.x+24,jb.y+jb.h/2-2,8,3.6+Math.PI,7.5);c.stroke();c.lineCap='butt';c.fillStyle=ic;[[jb.x+24+Math.cos(4.4)*8,jb.y+jb.h/2-2+Math.sin(4.4)*8,4.4],[jb.x+24+Math.cos(7.5)*8,jb.y+jb.h/2-2+Math.sin(7.5)*8,7.5]].forEach(([X,Y,a])=>{c.save();c.translate(X,Y);c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(0,-5);c.lineTo(4.5,3);c.lineTo(-4.5,3);c.closePath();c.fill();c.restore()});
  tx(L.por?'Neue Steine':'Joker: neue Steine',jb.x+jb.w/2,jb.y+jb.h/2+1,15,on?'#fff':'#8f9bd6','700');tx('×'+joker,jb.x+jb.w-16,jb.y+jb.h/2+1,15,ic,'800','right');
  rrs(jb.x+12,jb.y+jb.h-8,jb.w-24,3,2,'#ffffff18');const pr=(lines%6)/6;if(pr>0)rrs(jb.x+12,jb.y+jb.h-8,(jb.w-24)*pr,3,2,ic);
  if(L.por)tx('Alle 6 Reihen: +1 Joker',456,jb.y+jb.h/2+5,13,'#8f9bd6','600','right')}
 /* schwebende Texte */
 for(const f of fx){const p=f.t/f.life,sc=1+(p<.15?(.15-p)*3:0);c.globalAlpha=Math.max(0,1-Math.pow(p,2.2));c.font='800 '+f.sz*sc+'px '+FONT;c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle='rgba(13,16,51,.85)';c.strokeText(f.txt,f.x,f.y-p*46);c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-p*46)}
 c.globalAlpha=1;
 /* Hinweise */
 if(stuck&&!endT){const cx=bx+N*cs/2,cy=by+N*cs/2;rrs(bx,cy-38,N*cs,76,14,'#0d1033ee','#ffd166',2);tx('Kein Zug mehr möglich',cx,cy-6,22,'#fff','800');tx('Nutze deinen Joker!',cx,cy+22,15,'#ffd166','700')}
 if(endT>0){const a=Math.min(1,(1.3-endT)*2),cx=bx+N*cs/2,cy=by+N*cs/2;c.globalAlpha=a;rrs(bx-9,by-9,N*cs+18,N*cs+18,20,'rgba(13,16,51,.82)');tx('Feld voll!',cx,cy+10,36,'#fff','800');c.globalAlpha=1}
 c.restore()}
return api;
};
ICON.kristall=GI(`<rect x="6" y="6" width="17" height="17" rx="4" fill="${Bl}"/><rect x="25" y="6" width="17" height="17" rx="4" fill="${Rd}"/><rect x="6" y="25" width="17" height="17" rx="4" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="4" fill="${Ye}"/><path d="M10 12l4-3M29 12l4-3M10 31l4-3M29 31l4-3" stroke="#fff" stroke-width="2"/>`);
RULES.kristall='Ziehe einen der drei Kristallsteine auf das 8×8-Feld und lass ihn los. Jede volle Reihe und jede volle Spalte zerspringt und gibt Punkte – mehrere Linien gleichzeitig zählen deutlich mehr. Räumst du in Folge Linien ab, baust du eine Serie mit Punkte-Multiplikator auf; sie hält bis zu zwei Züge ohne Treffer. Steine lassen sich nicht drehen. Alle 6 abgeräumten Linien gibt es einen Joker (max. 3), der drei neue Steine bringt. Die Runde endet, wenn kein Stein mehr passt und kein Joker übrig ist. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'kristall',soloOnly:true,solo:true,n:'Kristallfeld',ic:'💎',d:'Zieh Kristallsteine aufs Feld, zerspringe Reihen und Spalten und jage Serien.',cat:'Puzzle',sub:'Solo · Highscore-Puzzle',mk:kristall,
 soloRules:'Ziehe einen der drei Kristallsteine auf das 8×8-Feld. Volle Reihen und Spalten zerspringen und geben Punkte; mehrere Linien auf einmal und Serien bringen Multiplikatoren. Alle 6 Linien gibt es einen Joker für neue Steine. Die Runde endet, wenn nichts mehr passt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Maus/Finger: Stein aus der Leiste ziehen und auf dem Feld loslassen · Tippen wählt einen Stein, dann Feld antippen · Tastatur: 1–3 wählen, Pfeile/WASD bewegen, Enter/Leertaste setzen, J = Joker'});

/* ===== Höllenwacht: Tower Defense (nur Solo) =====
   Du bist der Höllenfürst und hältst Kreuzritter und Engel vom Höllenherz fern.
   7 Türme, zwei Meisterpfade, 11 Gegnertypen und individuelle Bossphasen, 12 handgestaltete Karten. */
const tdefense=()=>{
const FONT='"Avenir Next","Segoe UI",system-ui,sans-serif',thumb=!!window.NOFIN;
const GW=20,GH=13,CS=40,MW=GW*CS,MH=GH*CS,TAU=Math.PI*2,GOLD='#ffd166';
const dist=(a,b,x,y)=>Math.hypot(a-x,b-y),lerp=(a,b,t)=>a+(b-a)*t;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;

/* ---------- Türme ---------- */
const TW=[
 {id:'imp',n:'Imp-Nest',cost:60,up:[50,90,160],d:'Schnelle Feuerbälle auf ein Ziel. Billig und vielseitig.',
  lv:[{d:11,r:105,f:.55},{d:18,r:115,f:.48},{d:30,r:125,f:.40},{d:48,r:140,f:.34}]},
 {id:'bal',n:'Knochenballista',cost:120,up:[110,190,320],d:'Große Reichweite, mächtige Bolzen, ignoriert Rüstung.',
  lv:[{d:55,r:190,f:1.7},{d:92,r:205,f:1.6},{d:150,r:220,f:1.5},{d:260,r:240,f:1.35}]},
 {id:'mor',n:'Lavamörser',cost:150,up:[130,210,350],d:'Lavageschosse mit Flächenschaden gegen Gruppen.',
  lv:[{d:40,r:150,f:2.0,s:50},{d:62,r:160,f:1.95,s:58},{d:96,r:170,f:1.85,s:66},{d:152,r:185,f:1.8,s:76}]},
 {id:'chn',n:'Seelenkette',cost:90,up:[70,120,200],d:'Verlangsamt Feinde. Auf Stufe 4 lädt Höllenfeuer 50% schneller.',
  lv:[{d:3,r:95,f:.5,sl:.28},{d:5,r:105,f:.5,sl:.35},{d:8,r:115,f:.5,sl:.43},{d:14,r:125,f:.5,sl:.50}]},
 {id:'blt',n:'Dunkelblitz',cost:150,up:[130,210,350],d:'Kettenblitz springt auf mehrere Feinde über.',
  lv:[{d:24,r:120,f:1.2,c:3},{d:36,r:130,f:1.1,c:4},{d:54,r:140,f:1.0,c:5},{d:84,r:150,f:.9,c:7}]},
 {id:'ptn',n:'Pestturm',cost:130,up:[110,180,300],d:'Gift ignoriert Rüstung und wirkt weiter, auch nach dem Treffer.',
  lv:[{d:4,r:115,f:.9,p:12,pt:4},{d:5,r:125,f:.85,p:20,pt:4.5},{d:8,r:135,f:.8,p:34,pt:5},{d:10,r:150,f:.75,p:57,pt:5.5}]},
 {id:'alt',n:'Opferaltar',cost:115,up:[110,180,300],d:'Erzeugt Seelen.',
  lv:[{g:.48,r:0},{g:.85,r:0},{g:1.35,r:0},{g:2.1,r:0}]}
];
const FUSION=[
 {n:'Impschwarm',desc:'3 Feuerimps verfolgen Gegner.',cd:12,col:'#ff9860'},
 {n:'Knochenlanze',desc:'Durchschlägt Schilde und trifft bis zu 4 Gegner.',cd:8,col:'#f0dfb8'},
 {n:'Vulkankern',desc:'Glühendes Feld mit 4 Sekunden Nachschaden.',cd:10,col:'#ff7840'},
 {n:'Zeitfessel',desc:'Stoppt Gegner kurz; bremst Bosse stark.',cd:12,col:'#c9a0ff'},
 {n:'Gewitterkrone',desc:'Entlädt Blitze auf bis zu 8 Gegner.',cd:9,col:'#9bd8ff'},
 {n:'Seuchenherz',desc:'Verteilt ansteckendes Gift im Umkreis.',cd:11,col:'#a4e668'},
 {n:'Seelenfürst',desc:'3 Seelengeister sammeln zusätzliche Seelen.',cd:15,col:'#ffd166'}
];
const SHORT=['Schnell · günstig','Weit · Rüstungsbrecher','Flächenschaden','Verlangsamt alle','Kettenblitz','Gift · ignoriert Rüstung','Seelen pro Sekunde'];
const TMODE=['Erster','Letzter','Stärkster','Schwächster'];

/* ---------- Gegner ---------- */
const UN={
 knappe:{n:'Knappe',hp:40,sp:38,ar:0,g:4,u:1,gp:.9,r:8,l:1},
 spaeher:{n:'Späher',hp:26,sp:68,ar:0,g:4,u:1,gp:.55,r:6.5,l:1},
 ritter:{n:'Ritter',hp:135,sp:33,ar:5,g:11,u:3,gp:1.5,r:10,l:2},
 priester:{n:'Priester',hp:75,sp:36,ar:0,g:9,u:2,gp:1.3,r:8.5,l:1,heal:1},
 engel:{n:'Engel',hp:105,sp:50,ar:2,g:13,u:3,gp:1.2,r:9,l:2,sr:.5},
 ramme:{n:'Rammbock',hp:520,sp:23,ar:8,g:32,u:8,gp:3,r:13,l:4},
 schild:{n:'Schildwächter',hp:125,sp:30,ar:3,g:13,u:3,gp:1.4,r:11,l:2,shield:0.45},
 chor:{n:'Chorwächter',hp:100,sp:37,ar:1,g:15,u:3,gp:1.4,r:10,l:2,aura:true},
 aegis:{n:'Aegis-Golem',hp:390,sp:29,ar:12,g:28,u:6,gp:1.9,r:13,l:3,shield:.55},
 phantom:{n:'Phantom',hp:95,sp:79,ar:1,g:11,u:2,gp:.75,r:8,l:2,sr:.28},
 herald:{n:'Sternenherold',hp:240,sp:34,ar:3,g:22,u:5,gp:1.8,r:12,l:3,heal:1.5,aura:true},
 boss:{n:'Erzengel',hp:2600,sp:26,ar:10,g:250,u:0,r:17,l:10,sr:.6}
};
const WEIGHT={knappe:5,spaeher:3,ritter:2.2,priester:1.3,engel:1.6,ramme:.6,schild:1.4,chor:1.1,aegis:1.1,phantom:1.7,herald:.8};
const ORDER=['spaeher','phantom','knappe','priester','ritter','engel','schild','chor','herald','aegis','ramme'];

/* ---------- Level ---------- */
const LEVELS=[
 {n:'Aschepfad',sub:'Die gebrochene Bastion',waves:16,gap:42,hp:1,cm:1,gold:290,seed:11,boss:'Seraph-Hauptmann',trait:'Zorn · Tempo',
 paths:[[[-1,2],[5,2],[5,6],[2,6],[2,10],[10,10],[10,4],[15,4],[15,9],[20,9]]],pool:{knappe:1,spaeher:2,ritter:4,priester:7,schild:9},
 decor:[[0,0,"ruin"],[1,0,"ruin"],[2,0,"pillar"],[8,0,"rock"],[9,0,"rock"],[10,0,"crystal"],[11,1,"rock"],[7,4,"lava"],[7,5,"lava"],[8,5,"lava"],[7,6,"lava"],[1,8,"bones"],[0,9,"rock"],[5,12,"ruin"],[6,12,"pillar"],[7,12,"ruin"],[12,7,"pillar"],[13,7,"brazier"],[13,8,"pillar"],[17,1,"ruin"],[18,1,"pillar"],[18,2,"ruin"],[19,3,"rock"],[17,11,"lava"],[18,11,"lava"],[19,11,"lava"],[18,12,"lava"],[11,12,"bones"]],runes:[[4,3,"power"],[3,7,"range"],[6,9,"tempo"],[9,5,"power"],[14,5,"range"],[16,8,"tempo"]],
 th:{g1:'#292323',g2:'#382d29',path:'#766052',glow:'#f6a052',pool:'#ff742e'}},
 {n:'Lavafluss',sub:'Brücken über den Feuerstrom',waves:17,gap:42,hp:1.25,cm:1.04,gold:330,seed:23,boss:'Gnadenrichter',trait:'Schutzschild',
 paths:[[[-1,1],[6,1],[6,5],[13,5],[13,2],[17,2],[17,10],[10,10],[10,8],[4,8],[4,11],[20,11]]],pool:{knappe:1,spaeher:2,ritter:3,priester:5,engel:7,schild:9,ramme:11},
 decor:[[0,3,"lava"],[1,3,"lava"],[2,3,"lava"],[3,3,"lava"],[4,3,"lava"],[5,3,"lava"],[7,3,"lava"],[8,3,"lava"],[9,3,"lava"],[10,3,"lava"],[11,3,"lava"],[12,3,"lava"],[14,3,"lava"],[15,3,"lava"],[16,3,"lava"],[18,3,"lava"],[19,3,"lava"],[0,4,"lava"],[1,4,"lava"],[2,4,"lava"],[3,4,"lava"],[8,4,"lava"],[9,4,"lava"],[10,4,"lava"],[11,4,"lava"],[18,4,"lava"],[19,4,"lava"],[0,7,"lava"],[1,7,"lava"],[1,8,"lava"],[2,8,"lava"],[1,9,"lava"],[0,10,"rock"],[8,7,"crystal"],[9,7,"rock"],[14,7,"lava"],[14,8,"lava"],[15,8,"lava"],[15,9,"lava"],[18,5,"brazier"],[19,5,"rock"],[6,12,"rock"],[7,12,"crystal"],[18,12,"rock"]],runes:[[5,2,"range"],[7,6,"power"],[12,4,"tempo"],[16,7,"power"],[11,9,"range"],[5,9,"tempo"]],
 th:{g1:'#291916',g2:'#422820',path:'#746052',glow:'#ff8b36',pool:'#ff5b17'}},
 {n:'Knochenkathedrale',sub:'Zwei Portale · eine Krypta',waves:17,gap:43,hp:1.48,cm:1.08,gold:370,seed:37,boss:'Kathedralen-Wächter',trait:'Beschwörung',
 paths:[[[-1,1],[6,1],[6,5],[11,5],[11,3],[16,3],[16,7],[20,7]],[[-1,11],[4,11],[4,7],[8,7],[8,10],[14,10],[14,7],[20,7]]],pool:{knappe:1,spaeher:1,ritter:3,priester:4,engel:6,schild:7,chor:9,ramme:11},
 decor:[[1,3,"pillar"],[3,3,"pillar"],[1,5,"pillar"],[3,5,"pillar"],[1,7,"pillar"],[3,7,"pillar"],[1,9,"pillar"],[3,9,"pillar"],[9,1,"pillar"],[10,1,"obelisk"],[11,1,"pillar"],[13,1,"ruin"],[15,1,"ruin"],[17,1,"pillar"],[18,1,"brazier"],[18,2,"pillar"],[10,8,"bones"],[11,8,"ruin"],[12,8,"bones"],[17,10,"pillar"],[18,10,"obelisk"],[19,10,"pillar"],[17,11,"ruin"],[19,11,"ruin"],[6,12,"bones"],[7,12,"bones"]],runes:[[5,2,"tempo"],[7,6,"range"],[10,6,"power"],[13,8,"power"],[15,4,"range"],[5,8,"tempo"]],
 th:{g1:'#242331',g2:'#383343',path:'#766b79',glow:'#b799ef',pool:'#9265d9'}},
 {n:'Seelenmoor',sub:'Versunkene Ruinen',waves:18,gap:42,hp:1.7,cm:1.12,gold:400,seed:51,boss:'Lichtbringer',trait:'Heilung',
 paths:[[[-1,5],[3,5],[3,1],[12,1],[12,5],[7,5],[7,10],[16,10],[16,6],[20,6]]],pool:{knappe:1,spaeher:1,ritter:2,priester:3,engel:4,schild:6,chor:7,ramme:9},
 decor:[[0,0,"tree"],[1,0,"tree"],[0,1,"tree"],[1,2,"lava"],[0,2,"lava"],[1,3,"lava"],[2,3,"tree"],[5,3,"lava"],[6,3,"lava"],[6,4,"lava"],[9,2,"tree"],[10,3,"ruin"],[0,8,"tree"],[1,8,"lava"],[2,8,"lava"],[3,8,"lava"],[1,9,"lava"],[2,9,"lava"],[3,9,"tree"],[4,10,"tree"],[10,8,"lava"],[11,8,"lava"],[12,8,"lava"],[12,9,"lava"],[13,8,"tree"],[13,12,"tree"],[14,12,"tree"],[17,1,"tree"],[18,1,"lava"],[19,1,"lava"],[18,2,"lava"],[19,2,"lava"],[18,3,"tree"],[19,11,"ruin"],[18,12,"tree"]],runes:[[4,2,"range"],[8,4,"tempo"],[11,6,"power"],[8,9,"range"],[15,9,"tempo"],[17,7,"power"]],
 th:{g1:'#142b2a',g2:'#25403a',path:'#627469',glow:'#64d9bc',pool:'#32bda4'}},
 {n:'Thron des Fürsten',sub:'Die letzte Zitadelle',waves:18,gap:43,hp:1.9,cm:1.16,gold:430,seed:67,boss:'Der Reine',trait:'Drei Phasen',
 paths:[[[-1,2],[5,2],[5,9],[10,9],[10,5],[15,5],[15,10],[20,10]],[[9,-1],[9,2],[13,2],[13,7],[17,7],[17,10],[20,10]]],pool:{knappe:1,spaeher:1,ritter:2,priester:3,engel:4,schild:5,chor:6,ramme:8},
 decor:[[0,0,"pillar"],[2,0,"pillar"],[4,0,"pillar"],[6,0,"pillar"],[12,0,"pillar"],[14,0,"pillar"],[16,0,"pillar"],[18,0,"pillar"],[1,5,"lava"],[2,5,"lava"],[1,6,"lava"],[2,6,"lava"],[0,7,"spikes"],[1,8,"ruin"],[2,8,"obelisk"],[3,8,"ruin"],[7,4,"pillar"],[8,4,"brazier"],[7,5,"obelisk"],[8,5,"pillar"],[16,3,"pillar"],[17,3,"brazier"],[18,3,"pillar"],[16,4,"ruin"],[18,4,"ruin"],[2,12,"pillar"],[4,12,"pillar"],[6,12,"pillar"],[8,12,"pillar"],[11,12,"pillar"],[13,12,"pillar"],[16,12,"pillar"],[18,12,"pillar"]],runes:[[4,3,"power"],[6,8,"tempo"],[9,6,"range"],[12,6,"power"],[14,8,"tempo"],[16,9,"range"]],
 th:{g1:'#301c25',g2:'#422632',path:'#8a666e',glow:'#f47791',pool:'#e33b64'}},
 {n:'Frostgruft',sub:'Zwei Pfade durch das Kristalleis',waves:18,gap:41,hp:2.02,cm:1.13,gold:490,seed:79,boss:'Eisarchon',trait:'Aegis · Frostpanzer',
 paths:[[[-1,2],[4,2],[4,6],[9,6],[9,3],[15,3],[15,7],[20,7]],[[-1,10],[6,10],[6,8],[12,8],[12,11],[17,11],[17,7],[20,7]]],
 pool:{knappe:1,spaeher:1,ritter:2,schild:3,engel:4,priester:5,phantom:6,chor:8,aegis:10,ramme:12},
 decor:[[0,0,'crystal'],[1,0,'rock'],[2,0,'crystal'],[6,0,'crystal'],[7,0,'pillar'],[8,0,'crystal'],[12,0,'ruin'],[13,0,'ruin'],[17,1,'crystal'],[18,1,'rock'],[19,1,'crystal'],[1,4,'lava'],[2,4,'lava'],[1,5,'lava'],[2,5,'lava'],[6,4,'crystal'],[7,4,'crystal'],[11,5,'pillar'],[12,5,'brazier'],[13,5,'pillar'],[1,8,'ruin'],[2,8,'pillar'],[3,8,'ruin'],[8,11,'crystal'],[9,11,'lava'],[9,12,'lava'],[10,12,'crystal'],[18,12,'ruin'],[19,12,'pillar']],
 runes:[[3,3,'power'],[5,5,'tempo'],[10,7,'range'],[14,4,'power'],[13,10,'tempo'],[18,8,'range']],
 th:{g1:'#202c3b',g2:'#354754',path:'#849aa7',glow:'#9dddfc',pool:'#52a9dc'}},
 {n:'Sternenbruch',sub:'Drei Portale am Rand des Abgrunds',waves:18,gap:42,hp:2.16,cm:1.17,gold:530,seed:97,boss:'Astralrichter',trait:'Herolde · Heilung',
 paths:[[[-1,1],[5,1],[5,5],[10,5],[10,2],[15,2],[15,6],[20,6]],[[-1,11],[4,11],[4,7],[9,7],[9,10],[14,10],[14,6],[20,6]],[[8,-1],[8,3],[12,3],[12,8],[17,8],[17,6],[20,6]]],sp:'012',
 pool:{knappe:1,spaeher:1,ritter:2,engel:3,schild:4,phantom:5,priester:6,chor:7,aegis:9,herald:11,ramme:12},
 decor:[[0,3,'crystal'],[1,3,'obelisk'],[2,3,'crystal'],[0,4,'lava'],[1,4,'lava'],[2,4,'lava'],[6,7,'pillar'],[7,7,'brazier'],[7,8,'pillar'],[10,0,'crystal'],[11,0,'crystal'],[17,0,'ruin'],[18,0,'pillar'],[19,0,'ruin'],[18,2,'lava'],[19,2,'lava'],[18,3,'lava'],[19,3,'lava'],[1,9,'rock'],[2,9,'rock'],[6,11,'crystal'],[7,11,'crystal'],[11,12,'obelisk'],[12,12,'crystal'],[16,11,'ruin'],[17,11,'pillar'],[18,11,'ruin'],[19,12,'crystal']],
 runes:[[4,2,'power'],[6,4,'tempo'],[8,6,'range'],[13,5,'power'],[13,9,'tempo'],[16,7,'range']],
 th:{g1:'#221f39',g2:'#3c3354',path:'#837698',glow:'#c9afff',pool:'#9265df'}},
 {n:'Ewige Zitadelle',sub:'Das letzte Tor der Heerscharen',waves:19,gap:40,hp:2.30,cm:1.22,gold:570,seed:113,boss:'Ewiger Seraph',trait:'Schild · Verstärkung · Tempo',
 paths:[[[-1,3],[4,3],[4,8],[8,8],[8,4],[13,4],[13,9],[17,9],[17,5],[20,5]],[[10,-1],[10,2],[16,2],[16,5],[20,5]],[[-1,11],[6,11],[6,6],[11,6],[11,11],[19,11],[19,5],[20,5]]],sp:'012',
 pool:{knappe:1,spaeher:1,ritter:2,phantom:3,schild:4,engel:5,priester:6,aegis:7,chor:8,herald:10,ramme:11},
 decor:[[0,0,'pillar'],[2,0,'pillar'],[4,0,'pillar'],[6,0,'pillar'],[8,0,'pillar'],[12,0,'pillar'],[14,0,'pillar'],[16,0,'pillar'],[18,0,'pillar'],[0,6,'lava'],[1,6,'lava'],[2,6,'lava'],[1,7,'lava'],[2,7,'lava'],[6,3,'obelisk'],[7,3,'brazier'],[8,3,'obelisk'],[14,6,'pillar'],[15,6,'brazier'],[16,6,'pillar'],[14,7,'ruin'],[15,7,'ruin'],[2,12,'pillar'],[4,12,'pillar'],[8,12,'pillar'],[10,12,'pillar'],[14,12,'pillar'],[16,12,'pillar'],[18,12,'pillar']],
 runes:[[3,4,'power'],[5,9,'tempo'],[9,5,'range'],[12,7,'power'],[15,4,'tempo'],[18,8,'range']],
 th:{g1:'#302b28',g2:'#4a4236',path:'#a18b70',glow:'#ffd187',pool:'#e4a044'}},
{"n":"Jadegarten","sub":"Terrassen zwischen Lotusteichen","waves":18,"gap":41,"hp":2.35,"cm":1.24,"gold":620,"seed":137,"boss":"Jadewächter","trait":"Heilung · Phantom-Echos","biome":"jade","bossKit":{"heal":true,"adds":"phantom"},"paths":[[[-1,10],[3,10],[3,7],[8,7],[8,3],[13,3],[13,8],[17,8],[17,5],[20,5]],[[6,-1],[6,2],[2,2],[2,5],[8,5],[8,3],[13,3],[13,8],[17,8],[17,5],[20,5]]],"sp":"0011","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":3,"phantom":4,"engel":5,"schild":6,"chor":7,"aegis":9,"herald":11,"ramme":12},"runes":[[4,9,"power"],[7,6,"range"],[9,4,"tempo"],[12,4,"power"],[14,7,"range"],[16,6,"tempo"],[4,3,"power"]],"decor":[[0,0,"bamboo"],[1,0,"bamboo"],[3,0,"bamboo"],[4,0,"bamboo"],[16,1,"bamboo"],[18,1,"bamboo"],[19,1,"bamboo"],[5,4,"bamboo"],[0,12,"bamboo"],[1,12,"bamboo"],[12,11,"bamboo"],[13,11,"bamboo"],[14,1,"pagoda"],[5,3,"pagoda"],[4,12,"pagoda"],[15,11,"pagoda"],[9,0,"lotus"],[10,0,"lotus"],[11,0,"lotus"],[10,1,"lotus"],[0,4,"lotus"],[0,5,"lotus"],[0,6,"lotus"],[10,6,"lotus"],[11,6,"lotus"],[10,7,"lotus"],[11,7,"lotus"],[7,11,"lotus"],[8,11,"lotus"],[9,11,"lotus"],[8,12,"lotus"],[18,10,"lotus"],[19,10,"lotus"],[18,11,"lotus"],[19,11,"lotus"]],"th":{"g1":"#315b4a","g2":"#759d65","path":"#c6b79a","glow":"#9df0b5","pool":"#37b4a6"},"palette":["#335c4c","#7c9e6d","#e5d7b6"]},
{"n":"Dünenarchiv","sub":"Der verschlungene Sonnenkorridor","waves":19,"gap":38,"hp":2.55,"cm":1.27,"gold":635,"seed":151,"boss":"Sonnenkoloss","trait":"Panzer · Zorn","biome":"sand","bossKit":{"shield":true,"speed":true},"paths":[[[-1,2],[6,2],[6,5],[2,5],[2,10],[10,10],[10,2],[16,2],[16,9],[13,9],[13,12],[20,12]]],"sp":"0","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":8,"phantom":9,"engel":7,"schild":3,"chor":10,"aegis":5,"herald":12,"ramme":6},"runes":[[5,3,"power"],[3,6,"range"],[4,9,"tempo"],[9,5,"power"],[11,3,"range"],[15,8,"tempo"],[14,11,"power"]],"decor":[[0,0,"sandstone"],[2,0,"sandstone"],[4,0,"sandstone"],[7,0,"sandstone"],[12,0,"sandstone"],[14,0,"sandstone"],[0,6,"sandstone"],[7,6,"sandstone"],[7,7,"sandstone"],[5,12,"sandstone"],[7,12,"sandstone"],[12,5,"sandstone"],[14,5,"sandstone"],[13,6,"sandstone"],[18,8,"sandstone"],[18,10,"sandstone"],[9,0,"palm"],[18,0,"palm"],[0,4,"palm"],[5,7,"palm"],[6,8,"palm"],[11,12,"palm"],[18,4,"palm"],[19,4,"palm"],[19,10,"palm"],[4,4,"scarab"],[0,11,"scarab"],[13,5,"scarab"],[18,6,"scarab"]],"th":{"g1":"#9a7245","g2":"#d6b77c","path":"#886348","glow":"#ffe2a1","pool":"#e99a47"},"palette":["#a47b4d","#e1bd7f","#f4d6a0"]},
{"n":"Mondhafen","sub":"Drei Landungsstege im Nebel","waves":19,"gap":39,"hp":2.38,"cm":1.27,"gold":700,"seed":173,"boss":"Gezeitenarchon","trait":"Schild · Herolde","biome":"harbor","bossKit":{"shield":true,"adds":"herald"},"paths":[[[-1,6],[3,6],[3,3],[10,3],[10,6],[16,6],[20,6]],[[7,-1],[7,1],[14,1],[14,4],[16,4],[16,6],[20,6]],[[5,13],[5,9],[12,9],[12,11],[16,11],[16,6],[20,6]]],"sp":"00120212","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":6,"phantom":2,"engel":4,"schild":5,"chor":7,"aegis":10,"herald":9,"ramme":12},"runes":[[4,4,"power"],[8,2,"range"],[11,5,"tempo"],[6,8,"power"],[13,8,"range"],[15,5,"tempo"],[17,7,"power"]],"decor":[[0,0,"water"],[1,0,"water"],[2,0,"water"],[0,1,"water"],[1,1,"water"],[2,1,"water"],[0,2,"water"],[1,2,"water"],[18,1,"water"],[19,1,"water"],[18,2,"water"],[19,2,"water"],[5,5,"water"],[6,5,"water"],[7,5,"water"],[5,6,"water"],[6,6,"water"],[7,6,"water"],[0,9,"water"],[1,9,"water"],[2,9,"water"],[0,10,"water"],[1,10,"water"],[2,10,"water"],[8,11,"water"],[9,11,"water"],[10,11,"water"],[9,12,"water"],[10,12,"water"],[18,11,"water"],[19,11,"water"],[5,0,"beacon"],[17,0,"beacon"],[8,6,"beacon"],[18,9,"beacon"],[9,0,"crate"],[11,0,"crate"],[3,11,"crate"],[19,9,"crate"]],"th":{"g1":"#173345","g2":"#365a6a","path":"#b68e64","glow":"#9de8ef","pool":"#2a9aae"},"palette":["#193745","#52798a","#7899a5"]},
{"n":"Uhrwerkbastion","sub":"Die drei Kammern des Uhrwerks","waves":20,"gap":36,"hp":2.62,"cm":1.32,"gold":760,"seed":197,"boss":"Chronos-Golem","trait":"Tempo · Schild · Aegis","biome":"clock","bossKit":{"speed":true,"shield":true,"adds":"aegis"},"paths":[[[-1,1],[4,1],[4,4],[9,4],[9,2],[15,2],[15,6],[20,6]],[[-1,11],[4,11],[4,8],[9,8],[9,10],[15,10],[15,6],[20,6]],[[-1,6],[6,6],[6,5],[12,5],[12,6],[20,6]]],"sp":"012021","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":8,"phantom":3,"engel":6,"schild":4,"chor":7,"aegis":5,"herald":9,"ramme":10},"runes":[[3,3,"power"],[7,3,"range"],[7,7,"tempo"],[10,6,"power"],[10,9,"range"],[14,4,"tempo"],[16,5,"power"],[16,7,"range"]],"decor":[[0,0,"gear"],[5,0,"gear"],[11,0,"gear"],[16,0,"gear"],[19,0,"gear"],[0,3,"gear"],[1,4,"gear"],[6,2,"gear"],[12,3,"gear"],[0,8,"gear"],[1,9,"gear"],[6,10,"gear"],[12,8,"gear"],[17,2,"gear"],[19,2,"gear"],[17,10,"gear"],[19,10,"gear"],[0,12,"gear"],[7,12,"gear"],[14,12,"gear"],[2,0,"coil"],[7,0,"coil"],[13,0,"coil"],[18,0,"coil"],[1,3,"coil"],[5,2,"coil"],[11,3,"coil"],[13,3,"coil"],[1,8,"coil"],[5,10,"coil"],[11,8,"coil"],[13,8,"coil"],[18,2,"coil"],[18,10,"coil"],[3,12,"coil"],[11,12,"coil"],[18,12,"coil"]],"th":{"g1":"#3f3d37","g2":"#77604c","path":"#ad9b7a","glow":"#ffcc78","pool":"#df8f3c"},"palette":["#333c40","#6f6251","#d5a77a"]}
];
const RUNES={power:{n:'Kraft',col:'#ffae62',desc:'+20% Schaden / Ertrag'},range:{n:'Weitsicht',col:'#75dcd4',desc:'+18% Angriffsreichweite'},tempo:{n:'Tempo',col:'#bca0ff',desc:'+18% Feuerrate / Ertrag'}};
const runeAt=(x,y)=>CL?.runes.find(q=>q[0]===x&&q[1]===y)?.[2];
/* ---------- Zustand ---------- */
let selectPage=-1,scene='select',lvI=0,CL=null,P=[],grid=null,mapImg=null,lavaC=[];
let gold=0,lives=0,maxLives=0,wave=0,timer=0,spawnQ=[],E=[],TS=[],PR=[],FX=[],TXT=[],tm=0,mana=0,spell=null,spellMode=false;
let sel=null,shop=0,speed=1,paused=false,res=null,msg='',msgT=0,kills=0,leaked=0,stTime=0,ptype='mouse',ui=[],shake=0,flash=0,bonusAll=0;
let sinceTap=0,pendingWaves=new Set(),completedWaves=0,guide=false,guidePage=0,guideWeapon=-1;
let selectEndless=false,endless=false,recordAtStart=0,fusing=false;
const canNext=()=>endless||wave<CL.waves;
const isBossWave=(Lv,k)=>endless?k%10===0:k===Lv.waves;
const endlessKey=i=>'td-endless-'+i+'-'+S.d;
const endlessBest=i=>S.high?.[endlessKey(i)]||0;
function storeEndlessBest(){if(!endless||thumb||completedWaves<=endlessBest(lvI))return;S.high=S.high||{};S.high[endlessKey(lvI)]=completedWaves;save()}
const endlessScale=w=>1+.004*Math.pow(Math.max(0,w-16),2);
const openGuide=(i=-1)=>{guide=true;guidePage=0;guideWeapon=i};
const prog=()=>S.high?.['td-prog']||0;
const stars=i=>S.high?.['td-s-'+i+'-'+S.d]||0;
const say=(t,s)=>{msg=t;msgT=s||2.6};

function startLevel(i,mode=selectEndless){tm=0;lvI=i;endless=!!mode;selectEndless=endless;recordAtStart=endlessBest(i);CL=LEVELS[i];buildMap(CL);gold=Math.round(CL.gold*LV([1.3,1,.8]));maxLives=lives=Math.round(LV([28,20,13]));wave=0;timer=22;pendingWaves=new Set();completedWaves=0;guide=false;bonusAll=0;spawnQ=[];E=[];TS=[];PR=[];FX=[];TXT=[];mana=0;spell=null;spellMode=false;sel=null;fusing=false;shop=0;speed=1;paused=false;res=null;kills=0;leaked=0;stTime=0;scene='play';
 say(endless?'Endlosmodus · Boss alle 10 Wellen':'Turm wählen, dann ein freies Feld antippen',5)}
/* ---------- Karte bauen ---------- */
function buildMap(Lv){
 if(Lv._m){({P,grid,mapImg,lavaC}=Lv._m);return}
 const g=new Uint8Array(GW*GH),paths=[];
 Lv.paths.forEach(wp=>{const pts=wp.map(([x,y])=>[x*CS+CS/2,y*CS+CS/2]),cum=[0];
  for(let k=1;k<pts.length;k++)cum.push(cum[k-1]+dist(pts[k-1][0],pts[k-1][1],pts[k][0],pts[k][1]));
  paths.push({pts,cum,len:cum[cum.length-1]});
  for(let k=1;k<wp.length;k++){const[x0,y0]=wp[k-1],[x1,y1]=wp[k],dx=Math.sign(x1-x0),dy=Math.sign(y1-y0);let x=x0,y=y0;
   for(let n=0;n<40;n++){if(x>=0&&y>=0&&x<GW&&y<GH)g[y*GW+x]=1;if(x==x1&&y==y1)break;x+=dx;y+=dy}}});
 const r=rng(Lv.seed),decor=[],lava=[];
 for(const [x,y,k] of Lv.decor){if(g[y*GW+x]||Lv.runes.some(q=>q[0]===x&&q[1]===y))continue;g[y*GW+x]=2;decor.push([x,y,k,r()]);if(['lava','lotus','water'].includes(k))lava.push([x,y])}
 const oc=document.createElement('canvas'),Z=2;oc.width=MW*Z;oc.height=MH*Z;const o=oc.getContext('2d');o.scale(Z,Z);
 const th=Lv.th,r2=rng(Lv.seed*7+3);
 /* Boden: Karten besitzen eigene Materialmuster. Das Bauraster bleibt bewusst dezent. */
 const mi=LEVELS.indexOf(Lv);o.fillStyle=th.g1;o.fillRect(0,0,MW,MH);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){
  const X=x*CS,Y=y*CS;const tone=r2();o.fillStyle=th.g2;o.globalAlpha=.13+tone*.43;o.fillRect(X,Y,CS,CS);o.globalAlpha=1;
  if(mi===2||mi===4){for(let j=0;j<2;j++){const yy=Y+j*20;o.fillStyle='#08070d33';o.fillRect(X,yy,40,1);o.fillRect(X+((y+j)%2?13:27),yy,1,20);o.fillStyle='#ffffff0e';o.fillRect(X,yy+1,40,1)}}
  else{for(let j=0;j<4;j++){const xx=X+3+r2()*31,yy=Y+4+r2()*29;o.fillStyle=mi===3?'#88caa313':'#d5a18b10';o.fillRect(xx,yy,2+r2()*9,1+r2()*3);o.strokeStyle='#08070a38';o.lineWidth=.8;o.beginPath();o.moveTo(xx,yy+3);o.lineTo(xx+5,yy+6);o.lineTo(xx+11,yy+4);o.stroke()}}
  if(!g[y*GW+x]){o.strokeStyle='#dbc5af1b';o.lineWidth=.7;o.strokeRect(X+.5,Y+.5,39,39);o.fillStyle='#dbc5af33';for(const [dx,dy] of [[3,3],[35,3],[3,35],[35,35]])o.fillRect(X+dx,Y+dy,2,2)}
 }
 // Irregular, low-contrast patches of ash, stone or moss under the grid.
 for(let j=0;j<64;j++){const x=r2()*MW,y=r2()*MH,rx=13+r2()*45,ry=6+r2()*20;const gg=o.createRadialGradient(x,y,1,x,y,rx);gg.addColorStop(0,mi===3?'#7eb68b14':'#100a162e');gg.addColorStop(1,'#00000000');o.fillStyle=gg;o.beginPath();o.ellipse(x,y,rx,ry,0,0,TAU);o.fill()}
 for(let j=0;j<420;j++){o.fillStyle=mi===3?'#b1d9b01e':'#e7bd8a20';o.fillRect(r2()*MW,r2()*MH,1+r2()*2,1)}
 // Individuelle Bodenreliefs, Gravuren und verwitterte Kanten, ohne das Bauraster zu verdecken.
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(!g[y*GW+x]){
  const X=x*CS,Y=y*CS,z=r2();o.save();o.translate(X+20,Y+20);
  if(mi===2||mi===4){if((x+y)%3===0){o.strokeStyle=th.glow+'23';o.lineWidth=1;o.beginPath();o.moveTo(-11,0);o.lineTo(0,-11);o.lineTo(11,0);o.lineTo(0,11);o.closePath();o.stroke();o.strokeRect(-3,-3,6,6)}if(z>.7){o.strokeStyle='#100c1780';o.beginPath();o.moveTo(-20,8);o.lineTo(-9,5);o.lineTo(-5,-3);o.lineTo(8,-5);o.stroke()}}
  else if(mi===3){for(let k=0;k<4;k++){let xx=r2()*30-15,yy=r2()*30-15;o.strokeStyle='#7aa89c38';o.beginPath();o.moveTo(xx,yy+3);o.lineTo(xx-3,yy-3);o.moveTo(xx,yy+3);o.lineTo(xx+3,yy-4);o.stroke()}}
  else if(z>.42){o.strokeStyle=th.glow+'30';o.lineWidth=1.1;o.beginPath();o.moveTo(-18,8);o.lineTo(-6,1);o.lineTo(-2,5);o.lineTo(4,-3);o.lineTo(15,-9);o.stroke();o.strokeStyle='#10090b80';o.translate(0,1.5);o.stroke()}
  o.restore();}
 /* Weg */
 const stroke=(w,col)=>{o.strokeStyle=col;o.lineWidth=w;o.lineCap='round';o.lineJoin='round';paths.forEach(p=>{o.beginPath();p.pts.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.stroke()})};
 o.globalAlpha=.3;stroke(50,th.glow);o.globalAlpha=1;stroke(42,'#120707');stroke(37,th.path);stroke(29,'rgba(0,0,0,.14)');
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(g[y*GW+x]===1){const X=x*CS,Y=y*CS;for(let j=0;j<3;j++){o.strokeStyle='#130e1240';o.lineWidth=1;o.beginPath();o.moveTo(X+3,Y+6+j*13);o.lineTo(X+37,Y+6+j*13);o.stroke();o.fillStyle='#ffffff13';o.fillRect(X+5,Y+7+j*13,29,1);o.fillStyle='#130e123d';o.fillRect(X+10+(j%2)*14,Y+7+j*13,1,11)}}
 for(const pa of paths)for(let d=65;d<pa.len-25;d+=100){const q=posAt(pa,d);if(q[0]<16||q[0]>MW-16||q[1]<16||q[1]>MH-16)continue;o.save();o.translate(q[0],q[1]);o.rotate(q[2]);o.strokeStyle='#f4d8ad66';o.lineWidth=1.5;o.beginPath();o.moveTo(-4,-5);o.lineTo(2,0);o.lineTo(-4,5);o.stroke();o.restore()}
 for(const [x,y,k] of Lv.runes){if(g[y*GW+x])continue;const X=x*CS+20,Y=y*CS+20,col=RUNES[k].col;o.save();o.translate(X,Y);o.fillStyle='#10131aaa';o.strokeStyle=col;o.lineWidth=1.4;o.beginPath();o.roundRect(-17,-17,34,34,5);o.fill();o.stroke();o.globalAlpha=.6;o.rotate(Math.PI/4);o.strokeRect(-9,-9,18,18);o.strokeRect(-5,-5,10,10);o.restore()}
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(g[y*GW+x]==1)for(let k=0;k<4;k++){o.fillStyle='rgba(255,255,255,'+(.03+r2()*.05)+')';o.beginPath();o.roundRect(x*CS+4+r2()*26,y*CS+4+r2()*26,4+r2()*6,3+r2()*4,2);o.fill();o.fillStyle='rgba(0,0,0,.12)';o.fillRect(x*CS+4+r2()*30,y*CS+4+r2()*30,5,2)}
 /* Deko */
 for(const[x,y,k,q]of decor){const X=x*CS,Y=y*CS;o.save();o.translate(X+CS/2,Y+CS/2);
  if(k=='lava'){
   const wet=mi===3,dirs=[[-1,0],[1,0],[0,-1],[0,1]],linked=(dx,dy)=>lava.some(([a,b])=>a===x+dx&&b===y+dy);
   o.fillStyle=wet?'#0b2526':'#160f16';o.beginPath();o.roundRect(-19,-19,38,38,9);o.fill();for(const [dx,dy] of dirs)if(linked(dx,dy))o.fillRect(dx?dx*14-6:-16,dy?dy*14-6:-16,dx?12:32,dy?12:32);
   const gr=o.createRadialGradient(-5,-5,1,0,0,27);gr.addColorStop(0,wet?'#32796d':'#e9a14d');gr.addColorStop(.5,wet?'#245c56':'#b34227');gr.addColorStop(1,wet?'#183d3e':'#682b27');o.fillStyle=gr;o.beginPath();o.roundRect(-15,-15,30,30,8);o.fill();for(const [dx,dy] of dirs)if(linked(dx,dy))o.fillRect(dx?dx*15-5:-13,dy?dy*15-5:-13,dx?10:26,dy?10:26);
   o.strokeStyle=wet?'#76d1b26b':'#ffd38b9a';o.lineWidth=1.2;for(let j=0;j<3;j++){const z=-11+j*8;o.beginPath();o.moveTo(-11,z);o.lineTo(-5+q*3,z-3);o.lineTo(3,z+2);o.lineTo(12,z-1);o.stroke()}
   o.fillStyle=wet?'#9bd6b957':'#ffd99a9b';o.fillRect(-8+q*8,-2,4,1);o.fillRect(6,8,3,1)}
  else if(k==='rock'){o.fillStyle='#07070d88';o.beginPath();o.ellipse(2,12,17,6,0,0,TAU);o.fill();o.fillStyle='#17161c';o.beginPath();o.moveTo(-16,11);o.lineTo(-11,-8);o.lineTo(-2,-17);o.lineTo(10,-12);o.lineTo(16,10);o.closePath();o.fill();o.fillStyle='#63545a';o.beginPath();o.moveTo(-13,9);o.lineTo(-9,-8);o.lineTo(-2,-15);o.lineTo(4,-7);o.lineTo(0,9);o.closePath();o.fill();o.fillStyle='#978078';o.beginPath();o.moveTo(-9,-8);o.lineTo(-2,-15);o.lineTo(10,-11);o.lineTo(4,-7);o.closePath();o.fill();o.strokeStyle='#27232a';o.beginPath();o.moveTo(-7,-4);o.lineTo(-3,0);o.lineTo(-8,7);o.stroke()}
  else if(k==='bones'){o.fillStyle='#1a151b99';o.beginPath();o.ellipse(1,6,15,8,0,0,TAU);o.fill();o.strokeStyle='#aaa396';o.lineWidth=3;o.lineCap='round';o.beginPath();o.moveTo(-12,8);o.lineTo(10,-4);o.moveTo(-10,-6);o.lineTo(12,9);o.stroke();o.strokeStyle='#d7c9ae';o.lineWidth=1.4;o.beginPath();o.moveTo(-12,7);o.lineTo(10,-5);o.moveTo(-10,-7);o.lineTo(12,8);o.stroke();o.fillStyle='#d7c9ae';o.beginPath();o.roundRect(-8,-10,15,16,6);o.fill();o.fillStyle='#534a4b';o.fillRect(-5,-5,4,4);o.fillRect(1,-5,4,4);o.fillRect(-2,2,3,3)}
  else if(k==='spikes'){for(let i=-1;i<=1;i++){const xx=i*10;o.fillStyle='#18141d';o.beginPath();o.moveTo(xx-6,13);o.lineTo(xx,-17+Math.abs(i)*6);o.lineTo(xx+6,13);o.fill();o.fillStyle='#9b817f';o.beginPath();o.moveTo(xx-4,10);o.lineTo(xx,-17+Math.abs(i)*6);o.lineTo(xx+1,10);o.fill();o.fillStyle='#514047';o.fillRect(xx-6,11,12,3)}}
  else if(k==='pillar'){o.fillStyle='#07070d99';o.beginPath();o.ellipse(3,13,17,6,0,0,TAU);o.fill();o.fillStyle='#252330';o.fillRect(-14,8,28,8);o.fillStyle='#867884';o.fillRect(-12,7,24,3);o.fillStyle='#514959';o.fillRect(-9,-13,18,23);o.fillStyle='#82717e';o.fillRect(-9,-13,5,23);o.fillStyle='#383443';o.fillRect(5,-13,4,23);o.fillStyle='#a19199';o.fillRect(-12,-15,24,4);o.fillStyle='#524757';o.fillRect(-12,-11,24,2);o.strokeStyle='#272633';o.lineWidth=1.2;o.beginPath();o.moveTo(-1,-8);o.lineTo(3,-1);o.lineTo(0,6);o.stroke();o.fillStyle=th.glow;o.globalAlpha=.65;o.fillRect(-2,-7,3,3);o.globalAlpha=1}
  else if(k==='ruin'||k==='obelisk'||k==='crystal'||k==='brazier'){
   o.fillStyle='#08060c99';o.beginPath();o.ellipse(3,12,17,7,0,0,TAU);o.fill();
   const poly=(pts,col)=>{o.beginPath();pts.forEach(([a,b],i)=>i?o.lineTo(a,b):o.moveTo(a,b));o.closePath();o.fillStyle=col;o.fill();o.strokeStyle='#18131d';o.lineWidth=1;o.stroke()};
   if(k==='ruin'){poly([[-16,12],[-16,-8],[-9,-15],[-2,-8],[-2,1],[10,1],[10,-8],[16,-11],[16,12]],'#56515a');poly([[-16,-8],[-9,-15],[-2,-8],[-8,-5]],'#a09597');o.fillStyle='#302b33';for(let j=0;j<3;j++)o.fillRect(-15,1+j*4,30,1);o.fillStyle='#85747a';o.fillRect(-12,-4,4,7);o.fillRect(12,-5,3,8)}
   if(k==='obelisk'){poly([[-15,12],[-9,5],[9,5],[15,12],[0,17]],'#6c5866');poly([[-9,6],[-7,-11],[0,-18],[7,-11],[9,6],[0,11]],'#493e50');poly([[-9,6],[-7,-11],[0,-18],[0,11]],'#847084');o.strokeStyle=th.glow;o.lineWidth=1.3;o.beginPath();o.moveTo(0,-11);o.lineTo(4,-4);o.lineTo(0,3);o.lineTo(-4,-4);o.closePath();o.stroke()}
   if(k==='crystal'){for(let j=0;j<3;j++){const xx=(j-1)*9,hh=12+((j+1)%2)*7;poly([[xx-5,10],[xx-5,-hh+5],[xx,-hh],[xx+6,-hh+6],[xx+5,10]],th.glow+'b0');poly([[xx-5,10],[xx-5,-hh+5],[xx,-hh],[xx,9]],'#f0d8c67a')}}
   if(k==='brazier'){poly([[-12,13],[-8,3],[8,3],[12,13]],'#61515a');poly([[-15,-3],[-9,6],[9,6],[15,-3]],'#8f7372');poly([[-11,-3],[-6,-11],[-2,-7],[3,-18],[10,-8],[11,-3]],th.glow);poly([[-5,-3],[1,-11],[5,-3]],'#fff0ba')}
  }
  else if(k==='tree'){o.fillStyle='#080f16aa';o.beginPath();o.ellipse(2,13,17,6,0,0,TAU);o.fill();o.strokeStyle='#122a2c';o.lineWidth=6;o.lineCap='round';o.beginPath();o.moveTo(0,15);o.lineTo(0,-3);o.moveTo(0,4);o.lineTo(-13,-9);o.moveTo(0,0);o.lineTo(12,-13);o.moveTo(-8,-5);o.lineTo(-10,-16);o.stroke();o.strokeStyle='#72938b';o.lineWidth=2.2;o.beginPath();o.moveTo(-1,15);o.lineTo(-1,-3);o.moveTo(-1,4);o.lineTo(-13,-9);o.moveTo(-1,0);o.lineTo(12,-13);o.moveTo(-8,-5);o.lineTo(-10,-16);o.stroke();o.fillStyle='#7ab5a8';o.fillRect(-3,10,4,2);o.fillRect(9,-10,3,2)}
  o.restore()}
 const m={P:paths,grid:g,mapImg:oc,lavaC:lava};Lv._m=m;({P,grid,mapImg,lavaC}=m);
}
const posAt=(p,d)=>{d=Math.max(0,Math.min(p.len,d));const c0=p.cum;let i=1;while(i<c0.length-1&&c0[i]<d)i++;const a=p.pts[i-1],b=p.pts[i],t=(d-c0[i-1])/Math.max(1,c0[i]-c0[i-1]);return[lerp(a[0],b[0],t),lerp(a[1],b[1],t),Math.atan2(b[1]-a[1],b[0]-a[0])]};

/* ---------- Wellen ---------- */
const waveMod=k=>k%5===0?'Elite':k%4===0?'Ansturm':k%3===0?'Formation':'Standard';
function genWave(Lv,k){
 const r=rng(endless?(Lv.seed*131+k*17)%2147483646+1:Lv.seed*131+k*17),last=isBossWave(Lv,k);
 const pool=endless?{...Lv.pool,phantom:Lv.pool.phantom??12,aegis:Lv.pool.aegis??15,herald:Lv.pool.herald??18,chor:Lv.pool.chor??14,engel:Lv.pool.engel??10,ramme:Lv.pool.ramme??13}:Lv.pool;
 const mod=waveMod(k);let units=Math.round((8+2.1*k)*Lv.cm*(mod==='Elite'?1.04:1));if(endless)units=Math.min(145,units);const cnt={};
 const av=Object.keys(pool).filter(t=>pool[t]<=k);
 for(const ty of av)if(pool[ty]===k&&ty!=='knappe'){cnt[ty]=1;units-=UN[ty].u}
 while(units>0){let tot=0;av.forEach(t=>tot+=WEIGHT[t]*(1+(pool[t]>k-3&&pool[t]>1?.6:0)));let q=r()*tot,t=av[0];for(const a of av){q-=WEIGHT[a]*(1+(pool[a]>k-3&&pool[a]>1?.6:0));if(q<=0){t=a;break}}
  if(UN[t].u>units)t='knappe';cnt[t]=(cnt[t]||0)+1;units-=UN[t].u}
 let t=0;const evs=[];let n=0;const spp=Lv.sp||(Lv.paths.length>1?'01':'0');
 const ord=k%3===0?['ritter','schild','aegis','chor','herald','priester','knappe','ramme','engel','phantom','spaeher']:k%2?ORDER:ORDER.slice().reverse();
 for(const ty of ord){for(let j=0;j<(cnt[ty]||0);j++){evs.push({t,ty,p:+spp[n++%spp.length],mod});t+=UN[ty].gp*(mod==='Formation'?.68:1)}t+=1.2}
 const tot=t;if(tot>34)evs.forEach(e=>e.t*=34/tot);
 if(last)evs.push({t:(evs.length?evs[evs.length-1].t:0)+3,ty:'boss',p:0});
 return evs}

const earlyBonus=seconds=>seconds>0?5+Math.round(15*Math.min(1,seconds/8)):0;
function startWave(early){
 if(!canNext()||res||paused||guide)return;
 if(early&&wave>0&&timer>8)return;
 if(early&&timer>0){const b=earlyBonus(timer);gold+=b;bonusAll+=b;say('Frühstart-Bonus +'+b+' Seelen',2)}
 wave++;pendingWaves.add(wave);const evs=genWave(CL,wave);spawnQ.push(...evs.map(e=>({...e,t:e.t+stTimeOffset(),w:wave})));
 timer=canNext()?(endless?CL.gap:Math.max(0,22+wave*CL.gap-tm)):0;snd(110,.35,'sawtooth');setTimeout(()=>snd(82,.5,'sawtooth'),160);
 TXT.push({x:MW/2,y:MH/2-30,s:isBossWave(CL,wave)?CL.boss+' · Welle '+wave:'Welle '+wave+' · '+waveMod(wave),col:isBossWave(CL,wave)?'#ff6a5a':GOLD,t:0,life:1.8,big:1})}
const stTimeOffset=()=>tm;
const hpOf=(ty,w)=>{const u=UN[ty],dm=LV([.8,1,1.25]);return ty=='boss'?u.hp*CL.hp*dm*(1+.02*(endless?w:CL.waves))*(endless?endlessScale(w):1):u.hp*(1+.16*(w-1))*CL.hp*dm*(endless?endlessScale(w):1)};
function spawn(ev){const u=UN[ev.ty],hp=hpOf(ev.ty,ev.w)*(ev.mod==='Elite'&&ev.ty!=='boss'?1.22:1);const q=posAt(P[ev.p],0),shield=u.shield?hp*u.shield:0;E.push({ty:ev.ty,u,p:ev.p,d:0,hp,mx:hp,ar:u.ar*(1+.025*ev.w),sp:u.sp*(ev.mod==='Ansturm'&&ev.ty!=='boss'?1.15:1),x:q[0],y:q[1],sl:0,slT:0,pz:null,heal:rnd(0,2),w:ev.w,ang:q[2],ph:Math.random()*6,shield,shieldMax:shield,phase:0})}

/* ---------- Türme ---------- */
const st=(t,raw=false)=>{const s={...(t.lv===4?t.fused:TW[t.i].lv[t.lv])},r=runeAt(t.gx,t.gy),id=TW[t.i].id;
 if(t.lv===3&&t.branch==='master'){if(s.d)s.d=Math.round(s.d*.82);if(s.f)s.f*=.72;if(s.r)s.r=Math.round(s.r*1.15);if(s.sl)s.sl=Math.min(.65,s.sl+.10);if(s.s)s.s+=12;if(s.c)s.c+=2;if(s.p)s.p*=.82;if(s.g)s.g*=.72}
 else if(t.lv===3&&t.branch==='power'){if(s.d)s.d=Math.round(s.d*1.18);if(s.p)s.p*=1.18;if(s.g)s.g*=1.18}
 if(raw)return s;
 if(r==='power'){if(s.d)s.d*=1.2;if(s.p)s.p*=1.2;if(s.g)s.g*=1.2}if(r==='range'&&s.r)s.r*=1.18;if(r==='tempo'){if(s.f)s.f/=1.18;else if(s.g)s.g*=1.18}
 if(id!=='alt'&&TS.some(q=>q!==t&&TW[q.i].id==='alt'&&q.branch==='master'&&dist(q.x,q.y,t.x,t.y)<=100)){if(s.d)s.d*=1.10;if(s.p)s.p*=1.10}
 return s};
const costOf=i=>TW[i].cost;
// Either max-level branch grants one non-stacking passive recharge bonus.
const spellChargeRate=()=>TS.some(t=>TW[t.i].id==='chn'&&t.lv>=3)?1.65:1.1;
function canBuild(gx,gy){return gx>=0&&gy>=0&&gx<GW&&gy<GH&&grid[gy*GW+gx]==0&&!TS.some(t=>t.gx==gx&&t.gy==gy)}

function build(i,gx,gy,free){if(!canBuild(gx,gy))return false;if(!free){if(gold<costOf(i)){say('Nicht genug Seelen',1.6);snd(150,.1,'sawtooth');return false}gold-=costOf(i)}
 const t={i,gx,gy,x:gx*CS+CS/2,y:gy*CS+CS/2,lv:0,cd:.3,tg:0,ang:-1.57,spent:costOf(i),t0:tm,pu:0,tick:0,fl:0};TS.push(t);
 FX.push({k:'ring',x:t.x,y:t.y,r:6,R:28,t:0,life:.4,col:'#ffb36b'});snd(300,.06,'triangle');setTimeout(()=>snd(420,.08,'triangle'),60);return t}
const fusionCost=t=>Math.ceil(TW[t.i].up[2]/2);
const fusionPartner=(t,q)=>!!(t&&q&&t!==q&&TS.includes(t)&&TS.includes(q)&&t.i===q.i&&t.lv===3&&q.lv===3);
const fusionStats=(t,q)=>{const a=st(t,true),b=st(q,true),s={};for(const k of Object.keys(a))s[k]=k==='f'?1/(1/a.f+1/b.f):k==='sl'?Math.min(.8,a.sl+b.sl):a[k]+b[k];return s};
function beginFusion(t){if(!t||t.lv!==3||res||paused||guide)return;if(fusing){fusing=false;return}if(!TS.some(q=>fusionPartner(t,q))){say('Zwei gleiche Türme auf Stufe 4 erforderlich',3);return}if(gold<fusionCost(t)){say('Nicht genug Seelen',2);return}sel=t;shop=-1;spellMode=false;fusing=true;say('Markierten Partnerturm antippen',4)}
function fuse(t,q){if(res||paused||guide||!fusionPartner(t,q)||gold<fusionCost(t))return false;
 const price=fusionCost(t),s=fusionStats(t,q);gold-=price;t.spent+=q.spent+price;t.fused=s;t.lv=4;t.branch=t.branch==='master'||q.branch==='master'?'master':'power';t.tick=(t.tick||0)+(q.tick||0);t.cd=Math.min(t.cd,q.cd);t.fcd=0;t.allies=[];t.zone=null;TS=TS.filter(x=>x!==q);sel=t;fusing=false;shop=-1;
 FX.push({k:'ring',x:t.x,y:t.y,r:12,R:70,t:0,life:.8,col:FUSION[t.i].col},{k:'ring',x:q.x,y:q.y,r:5,R:35,t:0,life:.6,col:FUSION[t.i].col});say(FUSION[t.i].n+' freigeschaltet!',3);snd(780,.15,'triangle');return true}
function upgrade(t,branch='power'){if(!t||res||paused||guide)return;if(t.lv===3){beginFusion(t);return}if(t.lv>3)return;const c=TW[t.i].up[t.lv];if(gold<c){say('Nicht genug Seelen',1.6);snd(150,.1,'sawtooth');return}gold-=c;t.spent+=c;t.lv++;if(t.lv===3)t.branch=branch;
 FX.push({k:'ring',x:t.x,y:t.y,r:8,R:34,t:0,life:.5,col:GOLD});spark(...toScr(t.x,t.y),GOLD,10);snd(520,.07,'triangle');setTimeout(()=>snd(780,.1,'triangle'),70)}
function sell(t){if(res||paused||guide)return;const back=tm-t.t0<6&&t.spent===costOf(t.i)?t.spent:Math.floor(t.spent*.7);gold+=back;TS=TS.filter(q=>q!==t);sel=null;fusing=false;TXT.push({x:t.x,y:t.y-10,s:'+'+back,col:GOLD,t:0,life:1});snd(260,.1,'triangle')}

function pickTarget(t,r){let b=null,bv=0;const mode=t.tg;
 for(const e of E){if(e.dead||e.x<-5||e.y<-5||e.x>MW+5||e.y>MH+5)continue;if(dist(t.x,t.y,e.x,e.y)>r+e.u.r*.6)continue;
  const remaining=P[e.p].len-e.d;const v=mode==0?-remaining:mode==1?remaining:mode==2?e.hp+(e.shield||0):-e.hp;if(!b||v>bv){b=e;bv=v}}return b}
function hurt(e,dmg,pierce){if(e.dead)return;const a=pierce?0:e.ar;dmg=Math.max(dmg*.25,dmg-a);
 if(!pierce&&!e.u.aura&&E.some(q=>q!==e&&!q.dead&&q.u.aura&&dist(q.x,q.y,e.x,e.y)<64))dmg*=.78;
 if(e.shield>0){const used=Math.min(e.shield,dmg);e.shield-=used;dmg-=used;if(e.shield<=0)FX.push({k:'ring',x:e.x,y:e.y,r:8,R:25,t:0,life:.35,col:'#8bdcff'})}
 e.hp-=dmg;e.fl=.08;if(e.hp<=0)die(e)}
function die(e){if(e.dead)return;e.dead=true;kills++;const gv=Math.round(e.u.g*(1+.03*e.w));gold+=gv;mana=Math.min(100,mana+(e.ty=='boss'?30:2.2));
 TXT.push({x:e.x,y:e.y-8,s:'+'+gv,col:GOLD,t:0,life:.9});FX.push({k:'ring',x:e.x,y:e.y,r:4,R:e.u.r*2.2,t:0,life:.3,col:'#ffe6a0'});spark(...toScr(e.x,e.y),'#ffe6a0',e.ty=='boss'?30:6);
 if(e.ty=='boss'){shake=12;snd(200,.5,'sawtooth')}}
let toScr=(x,y)=>{const L2=lay(),s=L2.cs/CS;return[L2.mx+(tdX+tdA*x+tdB*y)*s,L2.my+(tdY+tdD*y)*s]};

function fire(t,e){const s=st(t),id=TW[t.i].id;t.ang=Math.atan2(e.y-t.y,e.x-t.x);t.fl=.12;
 if(id=='imp')PR.push({k:'bolt',x:t.x,y:t.y,tg:e,sp:380,dmg:s.d,col:'#ff8a3a'});
 else if(id=='bal')PR.push({k:'arrow',x:t.x,y:t.y,tg:e,sp:820,dmg:s.d,pierce:1,ang:t.ang});
 else if(id=='ptn')PR.push({k:'glob',x:t.x,y:t.y,tg:e,sp:280,dmg:s.d,p:s.p,pt:s.pt});
 else if(id=='mor'){const d0=dist(t.x,t.y,e.x,e.y),T=Math.max(.45,d0/230),pa=P[e.p],sp=e.sp*(1-Math.min(.8,e.sl*(e.u.sr||1))),q=posAt(pa,e.d+sp*T);
  PR.push({k:'shell',x0:t.x,y0:t.y,x1:q[0],y1:q[1],t:0,T,dmg:s.d,rad:s.s,x:t.x,y:t.y})}
 else if(id=='blt'){const hit=[e];let cx=e.x,cy=e.y,from=e;const pts=[[t.x,t.y],[e.x,e.y]];
  for(let k=1;k<s.c;k++){let nb=null,nd=75;for(const q of E){if(q.dead||hit.includes(q))continue;const d=dist(from.x,from.y,q.x,q.y);if(d<nd){nd=d;nb=q}}if(!nb)break;hit.push(nb);pts.push([nb.x,nb.y]);from=nb}
  hit.forEach((q,i)=>hurt(q,s.d*Math.pow(.88,i),false));FX.push({k:'bolt',pts,t:0,life:.22})}
 snd(id=='bal'?200:id=='mor'?120:id=='blt'?600:380+TW.findIndex(q=>q.id==id)*20,.03,'triangle')}

/* Fusion abilities */
function fusionStep(t,s,dt){
 const id=TW[t.i].id,F=FUSION[t.i];t.fcd=Math.max(0,(t.fcd||0)-dt);
 if(t.zone){const z=t.zone;z.life-=dt;for(const e of E)if(!e.dead&&dist(z.x,z.y,e.x,e.y)<=z.r)hurt(e,z.dps*dt,false);if(z.life<=0)t.zone=null}
 for(const a of t.allies||[]){a.life-=dt;a.cd-=dt;if(a.life<=0)continue;
  if(a.kind==='soul'){const d=dist(a.x,a.y,t.x,t.y),m=60*dt;if(d<=m+4){gold+=a.value;a.life=0;TXT.push({x:t.x,y:t.y-18,s:'+'+a.value,col:GOLD,t:0,life:.9})}else{a.x+=(t.x-a.x)*m/d;a.y+=(t.y-a.y)*m/d}continue}
  let e=a.target;if(!e||e.dead||dist(t.x,t.y,e.x,e.y)>s.r){e=pickTarget(t,s.r);a.target=e}if(!e)continue;const d=dist(a.x,a.y,e.x,e.y);if(d>17){const m=Math.min(d-17,95*dt);a.x+=(e.x-a.x)*m/d;a.y+=(e.y-a.y)*m/d}else if(a.cd<=0){a.cd=.65;hurt(e,s.d*.24,false);FX.push({k:'ring',x:e.x,y:e.y,r:2,R:10,t:0,life:.2,col:F.col})}
 }
 t.allies=(t.allies||[]).filter(a=>a.life>0);if(t.fcd>0)return;const e=id==='alt'?null:pickTarget(t,s.r);if(id!=='alt'&&!e)return;t.fcd=F.cd;
 const ring=(x,y,R)=>FX.push({k:'ring',x,y,r:5,R,t:0,life:.65,col:F.col});
 if(id==='imp'){for(let i=0;i<3;i++)t.allies.push({kind:'imp',x:t.x+(i-1)*12,y:t.y+8,life:8,cd:0,target:e});ring(t.x,t.y,40)}
 else if(id==='bal'){const dx=e.x-t.x,dy=e.y-t.y,d=Math.max(1,Math.hypot(dx,dy));const hits=E.filter(q=>!q.dead&&((q.x-t.x)*dx+(q.y-t.y)*dy)/d>=0&&Math.abs((q.x-t.x)*dy-(q.y-t.y)*dx)/d<24&&dist(t.x,t.y,q.x,q.y)<=s.r).sort((a,b)=>dist(t.x,t.y,a.x,a.y)-dist(t.x,t.y,b.x,b.y)).slice(0,4);for(const q of hits){q.shield=Math.max(0,q.shield-s.d*.5);hurt(q,s.d*1.35,true)}FX.push({k:'bolt',pts:[[t.x,t.y],[t.x+dx/d*s.r,t.y+dy/d*s.r]],t:0,life:.25})}
 else if(id==='mor'){t.zone={x:e.x,y:e.y,r:Math.min(110,s.s*.65),life:4,dps:s.d*.18};ring(e.x,e.y,t.zone.r)}
 else if(id==='chn'){for(const q of E)if(!q.dead&&dist(t.x,t.y,q.x,q.y)<=s.r){q.freeze=Math.max(q.freeze||0,q.ty==='boss'?.65:2);ring(q.x,q.y,15)}ring(t.x,t.y,s.r)}
 else if(id==='blt'){const hits=E.filter(q=>!q.dead&&dist(t.x,t.y,q.x,q.y)<=s.r).sort((a,b)=>dist(t.x,t.y,a.x,a.y)-dist(t.x,t.y,b.x,b.y)).slice(0,8);for(const q of hits){hurt(q,s.d*.9,false);FX.push({k:'bolt',pts:[[t.x,t.y],[q.x,q.y]],t:0,life:.28})}}
 else if(id==='ptn'){for(const q of E)if(!q.dead&&dist(e.x,e.y,q.x,q.y)<=90){q.pz={dps:Math.max(q.pz?.dps||0,s.p*.8),t:Math.max(q.pz?.t||0,s.pt)};q.contagion=3}ring(e.x,e.y,90)}
 else if(id==='alt'){for(let i=0;i<3;i++){const a=i*TAU/3;t.allies.push({kind:'soul',x:t.x+Math.cos(a)*44,y:t.y+Math.sin(a)*44,life:4,cd:0,value:Math.max(1,Math.round(s.g*1.5))})}ring(t.x,t.y,48)}
}
function drawFusionAlly(a,T){c.save();c.translate(a.x,a.y);tdUpright();const y=Math.sin(T*8+a.x)*2;tdShadow(6);if(a.kind==='soul'){tdCrystal(0,y-3,4,10,'#ffd166')}else{tdFlame(0,y,5,T,'#ff8b4a');oval(0,y-5,5,4,'#a23b39','#391e26');for(const d of [-1,1]){tdPoly([[d*3,y-7],[d*8,y-11],[d*5,y-3]],'#ebbc8e');oval(d*2,y-5,1.3,1.3,'#fff2a1')}}c.restore()}
/* ---------- Update ---------- */
function step(dt){
 tm+=dt;if(!res){stTime+=dt;
 if(canNext()){timer-=dt;if(timer<=0)startWave(false)}
 mana=Math.min(100,mana+dt*spellChargeRate());
 spawnQ.sort((a,b)=>a.t-b.t);while(spawnQ.length&&spawnQ[0].t<=tm)spawn(spawnQ.shift());
 /* Gegner */
 for(const e of E){if(e.dead)continue;e.slT-=dt;if(e.slT<=0)e.sl=0;e.fl=Math.max(0,(e.fl||0)-dt);
  if(e.pz){e.pz.t-=dt;hurt(e,e.pz.dps*dt,true);if(e.pz.t<=0)e.pz=null;if(e.dead)continue}if(e.contagion>0){e.contagion-=dt;if(e.pz){for(const q of E)if(q!==e&&!q.dead&&dist(e.x,e.y,q.x,q.y)<32&&(!q.pz||q.pz.dps<e.pz.dps*.55))q.pz={dps:e.pz.dps*.55,t:3}}}
  if(e.ty==='boss'){const f=e.hp/e.mx;const phase=f<=.32?2:f<=.65?1:0;if(phase>e.phase){e.phase=phase;
  if(CL.bossKit?.speed||lvI===0||lvI===4||lvI===7){e.sp=e.u.sp*(1+.18*phase)}
  if(CL.bossKit?.shield||lvI===1||lvI===4||lvI===5||lvI===7){e.shield=e.mx*.10;e.shieldMax=e.shield}
  if(CL.bossKit?.adds||lvI===2||lvI===4||lvI===6||lvI===7){for(let j=0;j<2;j++){spawn({ty:CL.bossKit?.adds||(lvI===6?'herald':lvI===7?'aegis':'ritter'),p:e.p,w:e.w});const q=E[E.length-1];q.d=Math.max(0,e.d-25-j*23);[q.x,q.y,q.ang]=posAt(P[q.p],q.d)}}
  if(CL.bossKit?.heal||lvI===3||lvI===6){e.hp=Math.min(e.mx,e.hp+e.mx*.08)}
  say(CL.boss+' · Phase '+(phase+1),3);FX.push({k:'ring',x:e.x,y:e.y,r:10,R:75,t:0,life:.6,col:GOLD})}}
 if(e.u.heal){e.heal-=dt;if(e.heal<=0){e.heal=2;let any=0;for(const q of E){if(!q.dead&&q.hp<q.mx&&dist(e.x,e.y,q.x,q.y)<85){q.hp=Math.min(q.mx,q.hp+Math.min(32*e.u.heal,q.mx*.055*e.u.heal));any=1}}if(any)FX.push({k:'ring',x:e.x,y:e.y,r:6,R:85,t:0,life:.5,col:'#8ef08a'})}}
  e.freeze=Math.max(0,(e.freeze||0)-dt);const sp=e.sp*(1-Math.min(.8,e.sl*(e.u.sr||1)))*(e.freeze>0?(e.ty==='boss'?.25:0):1);e.d+=sp*dt;const pa=P[e.p];
  if(e.d>=pa.len){e.dead=true;e.leak=1;lives-=e.u.l;leaked+=e.u.l;shake=Math.max(shake,6);flash=.35;snd(100,.25,'sawtooth');TXT.push({x:Math.min(MW-14,e.x),y:Math.min(MH-14,e.y),s:'-'+e.u.l,col:'#ff5a5a',t:0,life:1.1,big:1});if(lives<=0){lives=0;endLevel(false);return}continue}
  const q=posAt(pa,e.d);e.x=q[0];e.y=q[1];e.ang=q[2]}
 E=E.filter(e=>!e.dead);
 /* Türme */
 for(const t of TS){const s=st(t),id=TW[t.i].id;t.cd-=dt;t.fl=Math.max(0,t.fl-dt);t.pu+=dt;if(t.lv===4)fusionStep(t,s,dt);
  if(id=='alt'){t.tick+=dt*s.g;if(t.tick>=1){const n=Math.floor(t.tick);t.tick-=n;gold+=n;if(Math.random()<.5)TXT.push({x:t.x,y:t.y-14,s:'+'+n,col:GOLD,t:0,life:.8,sm:1})}continue}
  if(id=='chn'){if(t.cd<=0){t.cd=s.f;let n=0;for(const e of E){if(e.dead)continue;if(dist(t.x,t.y,e.x,e.y)<=s.r){e.sl=Math.max(e.sl,s.sl);e.slT=.7;hurt(e,s.d*TW[t.i].lv[Math.min(t.lv,3)].f,true);n++}}if(n)t.fl=.2;if(!t.ring||t.ring>=1)t.ring=0}if(t.ring!=null&&t.ring<1)t.ring+=dt*1.4;continue}
  if(t.cd<=0){const e=pickTarget(t,s.r);if(e){fire(t,e);t.cd=s.f}else t.cd=.05}}
 /* Geschosse */
 for(const p of PR){if(p.k=='shell'){p.t+=dt;const u=Math.min(1,p.t/p.T);p.x=lerp(p.x0,p.x1,u);p.y=lerp(p.y0,p.y1,u)-Math.sin(u*Math.PI)*46;
   if(u>=1){p.done=1;for(const e of E)if(!e.dead&&dist(p.x1,p.y1,e.x,e.y)<=p.rad)hurt(e,p.dmg,false);FX.push({k:'boom',x:p.x1,y:p.y1,R:p.rad,t:0,life:.4});spark(...toScr(p.x1,p.y1),'#ff9a3a',8);shake=Math.max(shake,1.5);snd(90,.12,'sawtooth')}continue}
  const e=p.tg;if(e&&!e.dead){p.lx=e.x;p.ly=e.y}const tx2=p.lx!=null?p.lx:p.x,ty2=p.ly!=null?p.ly:p.y,d=dist(p.x,p.y,tx2,ty2),m=p.sp*dt;
  if(d<=m+4){p.done=1;if(e&&!e.dead){hurt(e,p.dmg,!!p.pierce);if(p.p)e.pz={dps:Math.max(e.pz?e.pz.dps:0,p.p),t:p.pt};FX.push({k:'ring',x:p.x,y:p.y,r:2,R:11,t:0,life:.2,col:p.k=='glob'?'#9be04a':p.k=='arrow'?'#fff2c9':'#ffb35a'})}}
  else{p.ang=Math.atan2(ty2-p.y,tx2-p.x);p.x+=Math.cos(p.ang)*m;p.y+=Math.sin(p.ang)*m;if(p.k!='arrow'&&Math.random()<.5&&S.anim)FX.push({k:'dot',x:p.x,y:p.y,t:0,life:.25,col:p.k=='glob'?'#7be04a':'#ff8a3a'})}}
 PR=PR.filter(p=>!p.done);
 /* Höllenfeuer */
 if(spell){spell.t+=dt;spell.tk-=dt;if(spell.tk<=0){spell.tk=.12;for(let k=0;k<2;k++){const a=Math.random()*TAU,rr=Math.sqrt(Math.random())*spell.r;FX.push({k:'boom',x:spell.x+Math.cos(a)*rr,y:spell.y+Math.sin(a)*rr,R:18+Math.random()*10,t:0,life:.35})}}
  for(const e of E)if(!e.dead&&dist(spell.x,spell.y,e.x,e.y)<=spell.r)hurt(e,95*dt*(e.ty=='boss'?.6:1),true);if(spell.t>=spell.T)spell=null}
 /* Wellenabschluss erst, wenn keine Einheiten der Welle mehr leben. */
 const activeWaves=new Set();for(const q of spawnQ)activeWaves.add(q.w);for(const q of E)if(!q.dead)activeWaves.add(q.w);
 for(const w of pendingWaves)if(!activeWaves.has(w)){pendingWaves.delete(w);completedWaves++;const b=20+4*w;gold+=b;TXT.push({x:MW/2,y:MH/2+10,s:'Welle '+w+' beendet  +'+b,col:'#9be08a',t:0,life:1.5});storeEndlessBest()}
 /* Sieg */
 if(!endless&&wave>=CL.waves&&!spawnQ.length&&!E.length&&!res)endLevel(true)}
 FX.forEach(f=>f.t+=dt);FX=FX.filter(f=>f.t<f.life);TXT.forEach(f=>f.t+=dt);TXT=TXT.filter(f=>f.t<f.life);
 shake=Math.max(0,shake-dt*20);flash=Math.max(0,flash-dt);msgT-=dt}

function endLevel(win){if(res)return;if(endless){win=false;storeEndlessBest()}const pct=lives/maxLives,sc=win?(pct>=.9?3:pct>=.5?2:1):0;res={win,sc,t:0,newRecord:endless&&completedWaves>recordAtStart};
 if(win){S.high=S.high||{};S.high['td-prog']=Math.max(S.high['td-prog']||0,lvI+1);const k='td-s-'+lvI+'-'+S.d;S.high[k]=Math.max(S.high[k]||0,sc);S.high[gdef.id+'-'+S.d]=Math.max(highScore(),(S.high['td-prog']||0)*10+Object.keys(S.high).filter(q=>q.startsWith('td-s-')&&q.endsWith('-'+S.d)).reduce((a,q)=>a+S.high[q],0));
  ach('solo','Solo-Runde beendet');if(lvI==LEVELS.length-1)ach('td_all','Tower Defense: alle Level geschafft');
  [523,659,784,1047].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle'),i*120))}
 else{[300,240,190,140].forEach((f,i)=>setTimeout(()=>snd(f,.3,'sawtooth'),i*180))}
 S.pl=(S.pl||0)+1;save()}

/* ---------- Layout ---------- */
function lay(){
 if(thumb){const cs=36;return{por:false,PW:800,PH:480,mx:40,my:6,cs,th:1}}
 const por=V.por&&!ON;
 if(por)return{por,PW:480,PH:800,mx:0,my:54,cs:24,top:{x:0,y:0,w:480,h:46},ctl:{x:0,y:378,w:480,h:48},pan:{x:0,y:432,w:480,h:368}};
 return{por,PW:800,PH:480,mx:0,my:45,cs:30,top:{x:0,y:0,w:800,h:40},ctl:{x:0,y:440,w:800,h:40},pan:{x:600,y:40,w:200,h:400}}}
const inR=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const cellAt=(x,y)=>{const l=lay(),s=l.cs;const [wx,wy]=tdPoint(l,x,y),gx=Math.floor(wx/CS),gy=Math.floor(wy/CS);return(x>=l.mx&&y>=l.my&&gx>=0&&gy>=0&&gx<GW&&gy<GH)?[gx,gy]:null};

/* ---------- Eingabe ---------- */
function castSpell(x,y){const l=lay(),s=l.cs/CS,[wx,wy]=tdPoint(l,x,y);spell={x:wx,y:wy,t:0,T:3.4,tk:0,r:78};mana=0;spellMode=false;shake=5;snd(160,.4,'sawtooth');say('Höllenfeuer!',1.4)}
function toggleSpell(){if(paused||guide||res)return;if(mana<100){say('Höllenfeuer lädt noch… ('+Math.floor(mana)+'%)',1.6);return}spellMode=!spellMode;sel=null;fusing=false;if(spellMode)say('Ziel auf der Karte antippen',3)}
function doClick(x,y){
 for(let i=ui.length-1;i>=0;i--){const b=ui[i];if(!b.dis&&inR(b,x,y)){b.fn();snd(440,.03,'triangle');return}}
 if(scene!='play'||res||paused||guide)return;
 const cell=cellAt(x,y);if(!cell){return}
 const[gx,gy]=cell;
 if(spellMode){castSpell(x,y);return}
 const t=TS.find(q=>q.gx==gx&&q.gy==gy);
 if(fusing){if(fusionPartner(sel,t)){if(!fuse(sel,t))say('Fusion nicht möglich',2)}else if(t===sel){fusing=false}else say('Wähle einen markierten Turm desselben Typs',2);return}
 if(t){sel=sel===t?null:t;shop=-1;return}
 if(shop>=0){if(canBuild(gx,gy)){const t=build(shop,gx,gy);const rk=runeAt(gx,gy);if(t&&rk)say(RUNES[rk].n+' · '+RUNES[rk].desc,2)}else say(grid[gy*GW+gx]==1?'Auf dem Weg kann nicht gebaut werden':'Hier ist kein Platz',1.4);return}
 sel=null}
const api={
 click(x,y,p,id,pt){ptype=pt||'mouse';doClick(x,y)},
 key(k){if(scene=='select'||res)return;if(k=='KeyI'){if(guide)guide=false;else openGuide();return}if(guide){if(k=='Escape')guide=false;return}
  const dn=/^(Digit|Numpad)([1-7])$/.exec(k);if(dn){fusing=false;shop=+dn[2]-1;sel=null;say(TW[shop].n+' – '+TW[shop].d,3);return}
  if(k=='Escape'){fusing=false;sel=null;shop=-1;spellMode=false;return}
  if(k=='Space'||k=='Enter'){if(!res&&!paused&&canNext())startWave(true);return}
  if(k=='KeyP')paused=!paused;
  if(k=='KeyF')speed=speed%3+1;
  if(k=='KeyH'&&!paused)toggleSpell();
  if(sel&&!paused){if(k=='KeyU')upgrade(sel);if(k=='KeyQ'&&sel.lv===2)upgrade(sel,'master');if(k=='KeyX'||k=='Delete'||k=='Backspace')sell(sel);if(k=='KeyT'&&!['alt','chn'].includes(TW[sel.i].id))sel.tg=(sel.tg+1)%4}},
 update(dt){sinceTap+=dt;if(scene!='play'){tm+=dt;return}if(paused||guide)return;if(res){res.t+=dt}
  for(let i=0;i<(res?1:speed);i++){const n=Math.max(1,Math.ceil(dt/.033));for(let j=0;j<n;j++)step(dt/n)}LS=[0,0]},
 leave(){try{$('#game').style.removeProperty('background')}catch(e){}},
 draw:()=>draw(),
 dbg:{st:()=>({scene,gold,lives,wave,timer,E:E.length,TS:TS.length,res,kills,tm,endless,completedWaves,pending:pendingWaves.size}),start:startLevel,wavePlan:(w)=>genWave(CL,w),enemyHP:(ty,w)=>hpOf(ty,w),build:(i,x,y)=>!!build(i,x,y),up:i=>upgrade(TS[i]),fusion:(i,j)=>fuse(TS[i],TS[j]),fusionStats:(i,j)=>fusionStats(TS[i],TS[j]),towerStats:i=>st(TS[i]),towers:()=>TS,free:()=>{const o=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(canBuild(x,y))o.push([x,y]);return o},step:(n,dt)=>{for(let i=0;i<n;i++)step(dt||.033)},next:()=>startWave(true),P:()=>P,cost:costOf,setSpeed:v=>speed=v,end:w=>endLevel(w),scr:i=>{const t=TS[i],l=lay(),q=l.cs/CS;return[l.mx+(tdX+tdA*t.x+tdB*t.y)*q,l.my+(tdY+tdD*t.y)*q,l.PW,l.PH]},cast:()=>{mana=100;castSpell(300,200)}}
};

/* ---------- Zeichnen: Helfer ---------- */
function tx(t,x,y,sz,col,wt,al,sh,mw){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';if(sh){c.lineWidth=3;c.lineJoin='round';c.strokeStyle='rgba(10,2,4,.9)';mw?c.strokeText(t,x,y,mw):c.strokeText(t,x,y)}c.fillStyle=col;mw?c.fillText(t,x,y,mw):c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
const ptrOK=()=>ptype=='mouse'&&Number.isFinite(L.x)&&Number.isFinite(L.y);
function btn(x,y,w,h,label,o,fn){o=o||{};const hov=ptrOK()&&!o.dis&&inR({x,y,w,h},L.x,L.y),col=o.col||'#7a1f1a';
 const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,o.dis?'#2a1a1b':hov?lighten(col,.25):lighten(col,.1));gr.addColorStop(1,o.dis?'#1c1112':col);
 rrs(x,y,w,h,5,gr,o.on?GOLD:o.dis?'#35333e':'#73717f',o.on?1.8:1);c.fillStyle=o.on?'#ffd16680':'#ffffff22';c.fillRect(x+6,y+2,w-12,1);
 const fs=o.fs||Math.min(15,h*.42);tx(label,x+w/2,y+h/2+(o.sub?-1:fs*.36),fs,o.dis?'#7d6a6a':o.tc||'#fff','800');
 if(o.sub)tx(o.sub,x+w/2,y+h/2+fs*.95,Math.max(10,fs*.78),o.dis?'#6a5656':o.sc||GOLD,'700');
 if(fn)ui.push({x,y,w,h,fn,dis:o.dis})}
function lighten(h,p){const n=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return'rgb('+n.map(v=>Math.round(v+(255-v)*p)).join(',')+')'}
function icoHeart(x,y,s){c.fillStyle='#ff4d5e';c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.4,y-s*.1,x-s*.5,y-s*1.0,x,y-s*.3);c.bezierCurveTo(x+s*.5,y-s*1.0,x+s*1.4,y-s*.1,x,y+s*.9);c.fill();c.strokeStyle='#3a0a10';c.lineWidth=1.5;c.stroke()}
function icoSoul(x,y,s){c.fillStyle=GOLD;c.beginPath();c.moveTo(x,y-s);c.bezierCurveTo(x+s*1.1,y-s*.2,x+s*.8,y+s*.9,x,y+s*.9);c.bezierCurveTo(x-s*.8,y+s*.9,x-s*1.1,y-s*.2,x,y-s);c.fill();c.strokeStyle='#5a3a08';c.lineWidth=1.5;c.stroke();c.fillStyle='#fff6d0';c.beginPath();c.arc(x-s*.25,y,s*.22,0,TAU);c.fill()}

/* ---------- Türme & Gegner zeichnen ---------- */
// Shared vector primitives: bevelled silhouettes with a restrained material palette.
function shape(points,fill,edge='#100e15',lw=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}}
function oval(x,y,rx,ry,fill,edge){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke()}}
function line(points,col,w=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function gem(x,y,r,col,light){shape([[x,y-r],[x+r*.72,y],[x,y+r],[x-r*.72,y]],col);shape([[x,y-r],[x,y+r],[x-r*.72,y]],light,null)}
const TCOL=['#f7834e','#e8d7b2','#f6ad45','#c39df7','#91c9ff','#9fd677','#e8c36a'];
function drawTower(i,x,y,lv,ang,sc,tt,fl){
 c.save();c.translate(x,y);c.scale(sc,sc);const id=TW[i].id,col=TCOL[i],p=.5+.5*Math.sin(tt*5);oval(2,8,18,11,'#09070b88');
 const oct=[[-13,-13],[10,-13],[17,-6],[17,8],[10,15],[-13,15],[-18,8],[-18,-6]];
 shape(oct.map(([x,y])=>[x,y+3]),'#17161e');shape(oct,'#45404a');shape([[-13,-13],[10,-13],[17,-6],[-10,-6],[-18,-6]],'#70646a',null);shape([[-18,8],[-13,15],[10,15],[17,8],[12,6],[-12,6]],'#28252e',null);
 for(const [xx,yy] of [[-13,-7],[13,-7],[-13,8],[13,8]]){oval(xx,yy,2.3,2.1,'#181620');oval(xx-.4,yy-.5,1,1,col)}
 if(lv>0){line([[-14,10],[-9,13],[9,13],[14,10]],col,1.5);if(lv>1)line([[-14,-8],[-9,-11],[9,-11],[14,-8]],col,1.5)}
 if(id==='imp'){shape([[-11,7],[-11,-6],[-6,-13],[6,-13],[11,-6],[11,7]],'#813d37');shape([[-11,-6],[-6,-13],[6,-13],[11,-6],[5,-3],[-5,-3]],'#c8664d');oval(0,1,8,8,'#271820','#140d14');shape([[-8,-6],[-14,-19],[-5,-13],[-2,-8]],'#d9b58d');shape([[8,-6],[14,-19],[5,-13],[2,-8]],'#d9b58d');c.save();c.rotate(ang);rrs(-3,-4,17,8,3,'#773b31','#24151b',1);oval(12,0,4,4,fl>0?'#fff4b3':'#ff8645');c.restore();gem(0,-4,5,col,'#ffd58d')}
 else if(id==='bal'){c.save();c.rotate(ang);rrs(-12,-5,27,10,2,'#655143','#211a1e');line([[-12,-3],[12,-3]],'#a68c6e',2);line([[3,-15],[-3,-9],[-5,0],[-3,9],[3,15]],'#291b21',6);line([[3,-15],[-3,-9],[-5,0],[-3,9],[3,15]],'#ddc6a1',3.5);line([[3,-15],[fl>0?8:-7,0],[3,15]],'#8a7571',1);line([[-11,0],[18,0]],'#f8e7c5',2);shape([[20,0],[13,-3],[13,3]],'#db8055');c.restore()}
 else if(id==='mor'){oval(0,0,12,11,'#261d24','#110e14');for(let j=0;j<8;j++){const a=j*TAU/8;oval(Math.cos(a)*10,Math.sin(a)*9,2.5,2.5,'#a97951','#38251e')}c.save();c.rotate(ang);shape([[-8,-7],[9,-7],[15,-5],[15,5],[9,7],[-8,7]],'#75574c');shape([[-8,-7],[9,-7],[15,-5],[0,-2],[-8,-2]],'#c08b64',null);rrs(8,-6,9,12,2,'#292331','#170f13');oval(16,0,4,5,fl>0?'#fff7c2':'#f79b45');c.restore()}
 else if(id==='chn'){for(const sg of [-1,1]){shape([[sg*5,8],[sg*12,5],[sg*10,-13],[sg*5,-17]],'#655174');line([[sg*7,-13],[sg*9,5]],'#b7a5d3',1.5)}gem(0,-3,11,'#8264ba','#d8c2ff');oval(0,-3,3+p,3+p,'#f1e1ff');c.strokeStyle='#bca3ff99';c.lineWidth=1.5;c.beginPath();c.ellipse(0,1,13+p*2,9+p*2,tt*.5,0,TAU);c.stroke()}
 else if(id==='blt'){shape([[-10,9],[-6,-8],[0,-19],[6,-8],[10,9]],'#414b71');shape([[-10,9],[-6,-8],[0,-19],[0,6]],'#7a86aa',null);gem(0,-11,8,'#65a9e9','#d3edff');line([[-4,8],[2,2],[-1,-2],[3,-7]],'#a9dcff',1.5);if(fl>0)oval(0,-11,10,10,'#c9e7ff55')}
 else if(id==='ptn'){rrs(-10,-10,20,22,5,'#334d39','#151c1c');rrs(-7,-7,14,15,4,'#6a9b59','#192b23');oval(0,0,6,6,'#a1d56b');for(let j=0;j<4;j++){const q=(tt*1.5+j*.25)%1;oval(-5+j*3,-3-q*8,1.2+q,1.2+q,'#c8f599')};line([[-10,4],[-14,3],[-14,-8],[-9,-8]],'#91a787',2.6);line([[10,4],[14,3],[14,-8],[9,-8]],'#91a787',2.6)}
 else {shape([[-12,8],[-9,-5],[9,-5],[12,8]],'#6f5b65');shape([[-9,-5],[0,-10],[9,-5],[0,0]],'#a48c91');for(const sg of [-1,1]){shape([[sg*5,5],[sg*11,4],[sg*13,-10],[sg*7,-7]],'#4c394d');gem(sg*10,-6,4,'#c7a05a','#ffdd91')}gem(0,-10-p*2,9,'#e69b52','#fff1ac')}
 if(lv===3){for(const xx of[-12,12])gem(xx,12,3.5,col,'#fff2cf')}if(fl>0&&id!=='alt')oval(0,0,15,13,'#ffffff10');c.restore()}
function drawEnemy(e,t){
 const ty=e.ty,r=e.u.r,boss=ty==='boss',bob=Math.sin(t*8+(e.ph||0))*1.1,scale=r/10;
 c.save();c.translate(e.x,e.y);oval(1,r*.8,r*1.05,r*.45,'#09070b88');if(e.sl>0){c.strokeStyle='#c3a2ffb0';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r+4,0,TAU);c.stroke()}
 c.translate(0,bob);c.scale(scale,scale);const side=Math.cos(e.ang||0)<-.1?-1:1;c.scale(side,1);
 const steel=ty==='ritter'||ty==='schild'?'#bcc6d5':'#dedbd1',cloth=ty==='spaeher'?'#517fa2':ty==='priester'?'#a8915d':ty==='chor'?'#9279b6':boss?'#e2b55f':'#b58a78';
 if(ty==='ramme'){rrs(-13,-5,26,13,3,'#4c4651','#17151b');rrs(-10,-9,20,13,2,'#77717b','#221b22');line([[-9,-6],[9,-6]],'#b1a5a1',2);for(const xx of[-9,7]){oval(xx,8,4,4,'#201d26','#0d0a10');oval(xx,8,1.8,1.8,'#a59b8b')}shape([[10,-5],[16,-3],[16,3],[10,6]],'#c2c4cf');gem(1,-6,4,'#c28754','#f3ca8e')}
 else {if(ty==='engel'||boss){for(const sg of[-1,1]){const flap=Math.sin(t*8+(e.ph||0))*2;shape([[sg*4,1],[sg*(10+flap),-10],[sg*19,-13],[sg*17,-4],[sg*13,3],[sg*6,6]],boss?'#dfc183':'#d9e1ef','#423945');line([[sg*7,1],[sg*15,-8],[sg*13,-2],[sg*10,3]],boss?'#a68b58':'#8c9bb9',1.3)}}
  const stride=Math.sin(t*10+(e.ph||0))*2;rrs(-5,4,4,7+stride,1.5,'#3b3440','#16131a');rrs(1,4,4,7-stride,1.5,'#3b3440','#16131a');
  shape([[-6,-5],[-9,3],[-5,8],[5,8],[9,3],[6,-5]],cloth);shape([[-5,-4],[5,-4],[6,3],[0,6],[-6,3]],steel);line([[-4,0],[4,0]],'#7f7480',1.2);oval(0,-6,5.8,5.6,ty==='spaeher'?'#87aaca':steel,'#38313c');shape([[-5,-7],[-3,-11],[3,-11],[5,-7],[0,-5]],boss?'#f7db9b':'#919aaa',null);line([[-3,-5],[3,-5]],'#282631',1.7);
  if(ty==='knappe'||ty==='ritter'){shape([[5,-2],[10,-2],[11,3],[8,7],[5,4]],'#b4a3a2');line([[8,0],[8,4]],'#9a534e',1.6);if(ty==='ritter')shape([[-2,-11],[0,-16],[3,-13],[2,-10]],'#b76454')}
  if(ty==='spaeher')shape([[-3,-2],[-12,2],[-10,7],[-3,5]],'#537c9b');
  if(ty==='priester'||ty==='chor'){line([[9,7],[9,-11]],'#bda774',2);gem(9,-12,3.6,ty==='chor'?'#ab8ee5':'#f1cf80','#f8eee1')}
  if(ty==='schild'){shape([[4,-6],[12,-4],[12,4],[8,9],[4,4]],'#657b99','#272c3c');gem(8,0,3,'#7cc2e6','#d8f5ff')}
  if(boss||ty==='engel'){c.strokeStyle='#f6d894';c.lineWidth=1.6;c.beginPath();c.ellipse(0,-13,6,2.4,0,0,TAU);c.stroke();if(boss){const bc=['#e99b5e','#9bd6f0','#c3a5ee','#9ee3c0','#f29aad'][lvI]||'#e9a749';gem(0,1,4,bc,'#fff3b9');if(!e.iconOnly){if(lvI===1)shape([[5,-4],[12,-5],[13,4],[8,9],[4,5]],bc);if(lvI===2)for(const sg of[-1,1])gem(sg*12,-4,3,bc,'#f3e4ff');if(lvI===3){line([[10,8],[10,-13]],bc,2);gem(10,-14,4,bc,'#e9fff2')}if(lvI===4){shape([[-6,-11],[-8,-17],[-3,-14],[0,-19],[3,-14],[8,-17],[6,-11]],bc);if(e.phase>0)for(const sg of[-1,1])gem(sg*14,0,3,bc,'#fff2e6')}}}}
 }
 if(e.fl>0)oval(0,0,8,8,'#ffffff30');c.restore();
 if(e.shield>0){c.strokeStyle='#80d8ffb8';c.lineWidth=1.5;c.beginPath();c.arc(e.x,e.y,r+3,0,TAU);c.stroke()}
 if(e.u.aura||e.u.heal){c.strokeStyle=e.u.aura?'#bda1ff66':'#a7e69b66';c.lineWidth=1;c.beginPath();c.arc(e.x,e.y,r+5+Math.sin(t*4),0,TAU);c.stroke()}
 if(e.pz){for(let k=0;k<3;k++)oval(e.x+Math.sin(t*5+k*2)*r*.7,e.y-r*.6-((t*14+k*6)%9),1.4,1.4,'#b5eb83')}
 if(!e.iconOnly&&(e.hp<e.mx||boss||e.shield>0)){const w=boss?48:r*2+6,x=e.x-w/2,y=e.y-r-(boss?19:10)-bob*.3;rrs(x-1,y-1,w+2,6,2,'#15121a');const f=Math.max(0,e.hp/e.mx);rrs(x,y,w*f,4,1,f>.55?'#94d89b':f>.25?'#e4bf65':'#e98171');if(e.shield>0){c.fillStyle='#7ac9ed';c.fillRect(x,y-3,w*e.shield/e.shieldMax,2)}if(boss){tx(String((e.phase||0)+1)+'/3',e.x,y-5,8,'#ffe5a3','800','center',1)}}}

/* ---------- Zeichnen: Spielfeld ---------- */
function drawWorld(l){
 const s=l.cs/CS;c.save();c.beginPath();c.rect(l.mx,l.my,MW*s,MH*s);c.clip();
 c.translate(l.mx,l.my);c.scale(s,s);
 const sky=c.createRadialGradient(MW*.52,MH*.52,20,MW*.52,MH*.52,MW*.68);sky.addColorStop(0,CL.th.g2);sky.addColorStop(1,'#0a0e18');c.fillStyle=sky;c.fillRect(0,0,MW,MH);c.transform(tdA,0,tdB,tdD,tdX,tdY);tdWorld=true;
 // Raised, symmetric map foundation. Keep every terrain edge inside the viewport.
 c.fillStyle='#05060c99';c.fillRect(-8,4,MW+16,MH+23);c.fillStyle='#24232d';c.fillRect(-4,-4,MW+8,MH+24);c.fillStyle=tdGrad(MH,20,'#504650','#201e29');c.fillRect(-4,MH,MW+8,20);for(let i=0;i<GW;i++){c.fillStyle='#100f1880';c.fillRect(i*CS,MH+4,1.5,14);c.fillStyle='#c1a69620';c.fillRect(i*CS+3,MH+4,CS-6,1)}c.drawImage(tdTerrain(CL),0,0,MW,MH);c.strokeStyle='#a1958070';c.lineWidth=1.5;c.strokeRect(-1,-1,MW+2,MH+2);c.fillStyle='#d4bba65c';c.fillRect(0,MH,MW,2);
 const T=tm;
 for(const[x,y]of lavaC){c.save();c.globalAlpha=.14+.10*Math.sin(T*2+x*1.7+y);c.strokeStyle=CL.th.glow;c.lineWidth=1;for(let j=0;j<2;j++){const q=(T*.4+j*.5+x*.17+y*.11)%1;c.beginPath();c.ellipse(x*CS+20,y*CS+20,3+q*12,1+q*5,0,0,TAU);c.stroke()}c.restore()}
 /* Ein- und Ausgang */
 P.forEach((pa,i)=>{const a=pa.pts[0],b=pa.pts[pa.pts.length-1];
  const ca=[Math.max(14,Math.min(MW-14,a[0])),Math.max(14,Math.min(MH-14,a[1]))],cb=[Math.max(18,Math.min(MW-18,b[0])),Math.max(18,Math.min(MH-18,b[1]))];
  const pu=.5+.5*Math.sin(T*3+i);const g1=c.createRadialGradient(ca[0],ca[1],2,ca[0],ca[1],24);g1.addColorStop(0,'rgba(255,250,210,.95)');g1.addColorStop(.5,'rgba(255,225,130,'+(.4+pu*.2)+')');g1.addColorStop(1,'rgba(255,225,130,0)');c.fillStyle=g1;c.beginPath();c.arc(ca[0],ca[1],24,0,TAU);c.fill();
  const g2=c.createRadialGradient(cb[0],cb[1],2,cb[0],cb[1],28);g2.addColorStop(0,'rgba(255,60,40,.95)');g2.addColorStop(.5,'rgba(200,20,30,'+(.45+pu*.25)+')');g2.addColorStop(1,'rgba(120,0,20,0)');c.fillStyle=g2;c.beginPath();c.arc(cb[0],cb[1],28,0,TAU);c.fill();
  // Distinct entrance seal and Höllenherz shrine; duplicate shared gates are harmless.
  c.save();c.translate(ca[0],ca[1]);oval(0,0,12,12,'#2b2830','#b5a17b');c.strokeStyle='#e7d4a3';c.lineWidth=1.5;c.beginPath();c.arc(0,0,9+pu*2,0,TAU);c.stroke();for(let j=0;j<4;j++){const q=j*TAU/4+T*.15;gem(Math.cos(q)*9,Math.sin(q)*9,2.5,'#e5c994','#fff1d3')}c.restore();
  c.save();c.translate(cb[0],cb[1]);shape([[-12,9],[-10,-7],[0,-13],[10,-7],[12,9],[0,14]],'#302630','#120d18',1.4);shape([[-12,9],[0,14],[12,9],[8,5],[-8,5]],'#80606a');gem(0,-3,11+pu*1.2,'#dc4d61','#ffb6a0');for(const sg of[-1,1])shape([[sg*9,7],[sg*13,-8],[sg*6,-4],[sg*5,7]],'#7c535d');c.restore()});
 const[hx,hy]=ptrOK()?[L.x,L.y]:[NaN,NaN],hc=ptrOK()?cellAt(hx,hy):null;
 if(hc&&scene==='play'){c.fillStyle='#ffe1aa14';c.strokeStyle='#f3d5a65c';c.lineWidth=1.5;c.fillRect(hc[0]*CS+1,hc[1]*CS+1,CS-2,CS-2);c.strokeRect(hc[0]*CS+1,hc[1]*CS+1,CS-2,CS-2)}
 /* Reichweite */
 const ring=(x,y,r,col,a)=>{c.fillStyle=col.replace('A',a*.25);c.strokeStyle=col.replace('A',a);c.lineWidth=1.8;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke()};
 if(fusing)for(const t of TS)if(fusionPartner(sel,t)){c.strokeStyle='#7ff0c0';c.lineWidth=2.5;c.beginPath();c.roundRect(t.x-19,t.y-19,38,38,7);c.stroke()}
 if(sel){const q=st(sel);if(q.r)ring(sel.x,sel.y,q.r,'rgba(255,230,160,A)',.9);else if(sel.branch==='master')ring(sel.x,sel.y,100,'rgba(230,190,120,A)',.8)}
 if(scene=='play'&&!sel&&shop>=0&&hc&&canBuild(hc[0],hc[1])){const x=hc[0]*CS+CS/2,y=hc[1]*CS+CS/2,q=st({i:shop,lv:0,gx:hc[0],gy:hc[1],x,y});if(q.r)ring(x,y,q.r,'rgba(255,230,160,A)',.7);c.globalAlpha=.7;drawTower(shop,x,y,0,-1.57,1,T,0);c.globalAlpha=1}
 else if(shop>=0&&hc&&!sel&&scene=='play'){c.fillStyle='rgba(255,60,60,.25)';c.fillRect(hc[0]*CS,hc[1]*CS,CS,CS)}
 if(spellMode&&hc){const [wx,wy]=tdPoint(l,hx,hy);ring(wx,wy,78,'rgba(255,90,40,A)',.9);}
 /* Türme + Gegner */
 const objects=[...TS.map(t=>({y:t.y,t})),...TS.flatMap(t=>(t.allies||[]).map(a=>({y:a.y,a}))),...E.filter(e=>e.x>-12).map(e=>({y:e.y,e})),...CL.decor.filter(([x,y,k])=>!['lava','lotus','water'].includes(k)&&grid[y*GW+x]===2).map(([x,y,k])=>({y:y*CS+20,d:[x*CS+20,y*CS+20,k]}))].sort((a,b)=>a.y-b.y);
 for(const ob of objects){if(ob.d){tdDecor(...ob.d);continue}if(ob.e){drawEnemy(ob.e,T);continue}if(ob.a){drawFusionAlly(ob.a,T);continue}const t=ob.t;if(t.zone){c.fillStyle='#ff713328';c.strokeStyle='#ff9860';c.lineWidth=1;c.beginPath();c.arc(t.zone.x,t.zone.y,t.zone.r,0,TAU);c.fill();c.stroke()}drawTower(t.i,t.x,t.y,t.lv,t.ang,1,T+t.x,t.fl);if(t.branch){c.fillStyle=t.branch==='master'?'#c1adff':'#ffd166';c.fillRect(t.x-3,t.y+13,6,2)}
  for(let k=0;k<t.lv;k++){c.fillStyle=GOLD;c.strokeStyle='#4a2a08';c.lineWidth=1;c.beginPath();const px=t.x-(t.lv-1)*4.5+k*9,py=t.y+19;c.moveTo(px,py-3.5);c.lineTo(px+3.5,py);c.lineTo(px,py+3.5);c.lineTo(px-3.5,py);c.closePath();c.fill();c.stroke()}
  if(t===sel){c.strokeStyle=GOLD;c.lineWidth=2;c.setLineDash([5,4]);c.lineDashOffset=-T*14;c.beginPath();c.roundRect(t.x-20,t.y-20,40,40,8);c.stroke();c.setLineDash([])}
  if(TW[t.i].id=='chn'&&t.ring!=null&&t.ring<1){const q=st(t);c.strokeStyle='rgba(190,110,255,'+(.6*(1-t.ring))+')';c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,q.r*t.ring,0,TAU);c.stroke()}}

 /* Geschosse */
 for(const p of PR){if(p.k=='shell'){c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(lerp(p.x0,p.x1,p.t/p.T),lerp(p.y0,p.y1,p.t/p.T),5,2.5,0,0,TAU);c.fill();c.fillStyle='#ff7a2a';c.beginPath();c.arc(p.x,p.y,5,0,TAU);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(p.x,p.y,2.4,0,TAU);c.fill()}
  else if(p.k=='arrow'){c.save();c.translate(p.x,p.y);c.rotate(p.ang);c.fillStyle='#f4ead0';c.fillRect(-10,-1.3,15,2.6);c.fillStyle='#d83a22';c.beginPath();c.moveTo(9,0);c.lineTo(4,-3);c.lineTo(4,3);c.fill();c.restore()}
  else{c.fillStyle=p.k=='glob'?'#8ae04a':'#ff8a3a';c.beginPath();c.arc(p.x,p.y,p.k=='glob'?4.5:4,0,TAU);c.fill();c.fillStyle=p.k=='glob'?'#e4ffc0':'#fff0b0';c.beginPath();c.arc(p.x,p.y,1.8,0,TAU);c.fill()}}
 /* Effekte */
 for(const f of FX){const u=f.t/f.life;
  if(f.k=='ring'){c.globalAlpha=1-u;c.strokeStyle=f.col;c.lineWidth=2.5;c.beginPath();c.arc(f.x,f.y,lerp(f.r,f.R,u),0,TAU);c.stroke()}
  else if(f.k=='boom'){c.globalAlpha=1-u;const g3=c.createRadialGradient(f.x,f.y,1,f.x,f.y,Math.max(2,f.R*(.4+.6*u)));g3.addColorStop(0,'#fff6c0');g3.addColorStop(.4,'#ff9a3a');g3.addColorStop(1,'rgba(200,40,10,0)');c.fillStyle=g3;c.beginPath();c.arc(f.x,f.y,f.R*(.4+.6*u),0,TAU);c.fill()}
  else if(f.k=='dot'){c.globalAlpha=(1-u)*.7;c.fillStyle=f.col;c.beginPath();c.arc(f.x,f.y,2.2*(1-u)+.5,0,TAU);c.fill()}
  else if(f.k=='bolt'){c.globalAlpha=1-u;c.strokeStyle='#e6ccff';c.lineWidth=3;c.lineJoin='round';c.beginPath();f.pts.forEach((q,i)=>{if(!i)c.moveTo(q[0],q[1]);else{const a=f.pts[i-1],n=4;for(let k=1;k<=n;k++){const tt=k/n;c.lineTo(lerp(a[0],q[0],tt)+(k<n?Math.sin(k*7+i+f.t*60)*5:0),lerp(a[1],q[1],tt)+(k<n?Math.cos(k*5+i)*5:0))}}});c.stroke();c.strokeStyle='#8a4bff';c.lineWidth=1.2;c.stroke()}
  c.globalAlpha=1}
 if(spell){const u=spell.t/spell.T,a=Math.min(1,(1-u)*2.5);c.globalAlpha=a*.5;const g4=c.createRadialGradient(spell.x,spell.y,5,spell.x,spell.y,spell.r);g4.addColorStop(0,'rgba(255,200,80,.8)');g4.addColorStop(.7,'rgba(255,80,20,.45)');g4.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=g4;c.beginPath();c.arc(spell.x,spell.y,spell.r,0,TAU);c.fill();c.globalAlpha=1}
 for(const f of TXT){const u=f.t/f.life;c.globalAlpha=Math.min(1,(1-u)*2.2);const y=f.y-u*(f.big?16:26);tx(f.s,f.x,y,f.big?24:f.sm?11:14,f.col,'800','center',1)}
 c.globalAlpha=1;tdWorld=false;c.restore();
 if(flash>0){c.fillStyle='rgba(255,40,30,'+flash*.5+')';c.fillRect(l.mx,l.my,MW*s,MH*s)}}

/* ---------- Zeichnen: Oberfläche ---------- */
function drawBg(l){const g=c.createLinearGradient(0,0,0,l.PH);g.addColorStop(0,'#242633');g.addColorStop(.45,'#121822');g.addColorStop(1,'#090d16');c.fillStyle=g;c.fillRect(0,0,l.PW,l.PH)}
function statsOf(i,lv,s=TW[i].lv[lv]){const id=TW[i].id,o=[];const num=v=>Number(v.toFixed(1));
 if(id=='alt')o.push(['Seelen / Sek.',s.g.toFixed(2)]);
 else{o.push(['Schaden',id=='chn'?num(s.d*TW[i].lv[Math.min(lv,3)].f/s.f)+' / Sek.':id=='mor'?num(s.d)+' (Fläche)':id=='blt'?num(s.d)+' ×'+s.c:String(num(s.d))]);
  if(id!='chn')o.push(['Tempo',(1/s.f).toFixed(1)+'/s']);o.push(['Reichweite',String(num(s.r))]);
  if(id=='mor')o.push(['Radius',String(s.s)]);if(id=='chn')o.push(['Verlangsamung',Math.round(s.sl*100)+'%']);if(id=='ptn')o.push(['Gift',num(s.p)+'/s · '+s.pt+'s']);if(id=='bal')o.push(['Besonderheit','Ignoriert Rüstung'])}
 return o}
function drawShop(px,py,pw,ph,por){
 rrs(px,py,pw,ph,0,tdGrad(py,ph,'#222636','#101520'));c.fillStyle='#72615e';c.fillRect(px,py,1,ph);tx('ARSENAL  /  TÜRME',px+pw/2,py+16,12,'#e6ccab','800','center');
 const cols=por?2:1,rows=Math.ceil(TW.length/cols),top=py+24,rh=Math.min(por?69:44,(ph-72)/rows),rw=(pw-12)/cols;
 TW.forEach((t,i)=>{const cx=px+6+(i%cols)*rw,cy=top+Math.floor(i/cols)*rh,can=gold>=t.cost,on=shop===i;
  rrs(cx,cy,rw-4,rh-4,5,tdGrad(cy,rh,on?'#554037':'#303545',on?'#302622':'#1a202e'),on?GOLD:'#505665',on?1.8:1);c.fillStyle=TCOL[i];c.fillRect(cx+2,cy+5,2,rh-14);
  ui.push({x:cx,y:cy,w:rw-4,h:rh-4,fn:()=>{shop=on?-1:i;sel=null;fusing=false;spellMode=false;if(!on)say(t.n+' – '+t.d,3.4)}});
  drawTower(i,cx+(por?28:24),cy+(rh-4)/2+9,0,-1.57,por?.75:.62,tm+i,0);
  const lx=cx+(por?56:48);tx(t.n,lx,cy+(por?24:20),por?15:12.5,'#ffe9d2','800','left',0,rw-(por?66:60));
  icoSoul(lx+6,cy+(por?43:31),5.5);tx(String(t.cost),lx+16,cy+(por?48:35.5),por?15:13,can?GOLD:'#ff6a5a','800','left');
  if(por)tx(SHORT[i],lx,cy+61,11,'#a8877c','600','left',0,rw-lx+cx-33)
  tx(String(i+1),cx+rw-14,cy+13,10,'#a8877c','700','right');btn(cx+rw-31,cy+rh-25,23,18,'?',{col:'#443745',fs:12},()=>openGuide(i))});
 const preview=canNext()?genWave(CL,wave+1):[], types=[...new Set(preview.map(q=>q.ty))];const yy=py+ph-44;
 tx(canNext()?(isBossWave(CL,wave+1)?'BOSS':waveMod(wave+1).toUpperCase())+' · '+preview.length+' Gegner':'LETZTE WELLE LÄUFT',px+pw/2,yy,10,'#c4aaa0','800');
 tx(types.map(k=>UN[k].n).join(' · ')||'Haltet durch',px+pw/2,yy+13,10,'#fff1d9','600','center',0,pw-16);
 btn(px+8,yy+18,pw-16,23,'Waffen & Handbuch · I',{col:'#3c333f',fs:11},()=>openGuide())} 
function drawUpgrade(t,px,py,pw,ph,por){
 const T=TW[t.i],s=st(t),nx=t.lv<3?T.lv[t.lv+1]:null,a=statsOf(t.i,t.lv,s),b=nx&&t.lv<2?statsOf(t.i,t.lv+1,st({...t,lv:t.lv+1})):null;
 rrs(px+6,py+4,pw-12,ph-8,12,'#231d28','#51404c',1.5);
 drawTower(t.i,px+34,py+47,t.lv,-1.57,.85,tm,0);tx(T.n,px+62,py+30,por?19:15,'#ffe9d2','800','left',0,pw-94);btn(px+pw-31,py+12,23,20,'?',{col:'#443745',fs:13},()=>openGuide(t.i));
 for(let k=0;k<5;k++){c.fillStyle=k<=t.lv?GOLD:'#3a2426';c.beginPath();const x=px+68+k*14,y=py+46;c.moveTo(x,y-5);c.lineTo(x+5,y);c.lineTo(x,y+5);c.lineTo(x-5,y);c.fill()}
 tx('Stufe '+(t.lv+1)+'/5',px+62+76,py+50,11,'#c98a7a','700','left');
 const rk=runeAt(t.gx,t.gy);if(rk)tx(RUNES[rk].n+' · '+RUNES[rk].desc,px+pw/2,py+68,10,RUNES[rk].col,'700','center',0,pw-20);let y=py+87;const rh=por?24:19;
 a.forEach((r,i)=>{tx(r[0],px+18,y,por?14:12,'#a8877c','700','left');const ch=b&&b[i][1]!=r[1];const nt=ch?'→ '+b[i][1]:'';c.font='800 '+(por?14:12)+'px '+FONT;const nw=ch?c.measureText(nt).width+10:0;tx(r[1],px+pw-18-nw,y,por?14:12,'#fff','800','right');
  if(ch)tx(nt,px+pw-18,y,por?14:12,'#8ef08a','800','right');y+=rh});
 const bh=por?42:36,bx=px+12,bw=pw-24;let yb=py+ph-12;const place=h=>{yb-=h;const y0=yb;yb-=6;return y0};
 const full=tm-t.t0<6&&t.spent===costOf(t.i),back=full?t.spent:Math.floor(t.spent*.7);
 btn(bx,place(bh),bw,bh,full?'Abreißen':'Verkaufen',{col:'#5a2a2a',sub:'+'+back+' Seelen',fs:14},()=>sell(t));
 if(!['alt','chn'].includes(TW[t.i].id))btn(bx,place(bh-6),bw,bh-6,'Ziel: '+TMODE[t.tg],{col:'#3a2a4a',fs:13},()=>{t.tg=(t.tg+1)%4});
 if(nx){const c1=T.up[t.lv],yy=place(bh+4);if(t.lv===2){const w=(bw-5)/2;btn(bx,yy,w,bh+4,'Kraft',{col:'#864623',sub:c1+' · U',fs:13,dis:gold<c1},()=>upgrade(t,'power'));btn(bx+w+5,yy,w,bh+4,'Meister',{col:'#474073',sub:c1+' · Q',fs:13,dis:gold<c1},()=>upgrade(t,'master'));tx(T.id==='alt'?'Mehr Seelen / Aura +10%':'+18% Schaden / schneller & weiter',px+pw/2,yy-8,10,'#d8c7ba','700','center',0,pw-20)}else btn(bx,yy,bw,bh+4,'Verbessern',{col:gold>=c1?'#a8541a':'#4a2a20',sub:c1+' Seelen',sc:gold>=c1?GOLD:'#ff6a5a',fs:15},()=>upgrade(t))} 
 else if(t.lv===3){const count=TS.filter(q=>fusionPartner(t,q)).length,price=fusionCost(t),yy=place(bh+4);btn(bx,yy,bw,bh+4,fusing?'Abbrechen':'Fusion · Stufe 5',{col:'#654b83',sub:count+' Partner · '+price+' Seelen',fs:13,dis:!fusing&&(!count||gold<price)},()=>beginFusion(t));tx(FUSION[t.i].n,px+pw/2,yy-7,11,FUSION[t.i].col,'800','center',0,pw-20)}else{const F=FUSION[t.i];tx(F.n,px+pw/2,Math.max(y+5,yb-45),13,F.col,'800','center',0,pw-20);tx(t.fcd>0?'Fähigkeit · '+Math.ceil(t.fcd)+'s':'Fähigkeit bereit',px+pw/2,Math.max(y+20,yb-29),11,GOLD,'700','center',0,pw-20);btn(bx,place(25),bw,25,'Fähigkeit / Info',{col:'#57426b',fs:11},()=>say(F.desc,5))}}

function drawHud(l){
 const tp=l.top,por=l.por;
 rrs(0,0,tp.w,tp.h,0,tdGrad(0,tp.h,'#303443','#161a27'));c.fillStyle='#a58c72';c.fillRect(0,tp.h-2,tp.w,2);
 const cy=tp.h/2+1,fs=por?15:16;
 icoHeart(por?66:62,cy-1,por?7:7.5);tx(String(lives),por?80:76,cy+5,fs+1,'#fff','800','left');
 icoSoul(por?132:150,cy-1,por?6.5:7);tx(String(Math.floor(gold)),por?144:164,cy+5,fs+1,GOLD,'800','left');
 tx('Welle '+(endless?wave+'/∞':Math.min(wave,CL.waves)+'/'+CL.waves),por?250:292,cy+5,fs,'#ffe9d2','800','center');
 const nxt=canNext()?(wave==0?'Start in '+Math.ceil(timer)+'s':'Nächste: '+Math.ceil(timer)+'s · '+(E.length+spawnQ.length)):(E.length+spawnQ.length)+' Gegner übrig';
 tx(nxt,por?364:480,cy+5,por?12.5:13.5,!canNext()?'#ff9a8a':'#c98a7a','700','center');
 const clock=Math.floor(stTime/60)+':'+String(Math.floor(stTime%60)).padStart(2,'0');tx(clock,por?468:788,cy+5,por?11:14,'#e1c8a7','800','right');if(!por)tx(endless?'∞ · '+CL.n:CL.n,720,cy+5,12,'#8f6a60','700','right');
 /* Steuerleiste */
 const ct=l.ctl;rrs(ct.x,ct.y,ct.w,ct.h,0,tdGrad(ct.y,ct.h,'#262a38','#111621'));c.fillStyle='#a58c72';c.fillRect(ct.x,ct.y,ct.w,2);
 const bh=por?38:32,by=ct.y+(ct.h-bh)/2+(por?0:1),can=!res&&!paused&&canNext()&&(wave===0||timer<=8),bonus=earlyBonus(timer);
 const row=por?[[8,152],[166,70],[244,70],[322,150]]:[[10,190],[210,84],[304,84],[398,230]];
 btn(row[0][0],by,row[0][1],bh,wave==0?'Welle starten':'Nächste Welle',{col:'#8a2a1a',dis:!can,sub:can&&bonus>0?'+'+bonus+' Seelen Bonus':!can&&canNext()&&!paused?'Bereit in '+Math.max(0,Math.ceil(timer-8))+'s':null,fs:por?13:14},()=>startWave(true));
 btn(row[1][0],by,row[1][1],bh,'Tempo ×'+speed,{col:'#3a2a4a',fs:14,on:speed>1},()=>{speed=speed%3+1});
 btn(row[2][0],by,row[2][1],bh,paused?'▶ Weiter':'❚❚ Pause',{col:'#2a3040',fs:13,on:paused},()=>{paused=!paused});
 const sp=row[3],rdy=mana>=100;btn(sp[0],by,sp[1],bh,'Höllenfeuer',{col:rdy?'#c0401a':'#3a1a1a',on:spellMode||rdy,fs:14,tc:rdy?'#fff':'#b89a90'},toggleSpell);
 c.fillStyle='rgba(0,0,0,.5)';c.fillRect(sp[0]+10,by+bh-8,sp[1]-20,4);c.fillStyle=rdy?'#ffd166':'#ff7a3a';c.fillRect(sp[0]+10,by+bh-8,(sp[1]-20)*Math.min(1,mana/100),4);
}
function drawToast(l){if(msgT<=0||!msg)return;const w=Math.min(l.PW-20,Math.max(160,msg.length*7.6+30)),x=l.mx+Math.min(l.PW,MW*l.cs/CS)/2-w/2,y=l.my+MH*l.cs/CS-40,a=Math.min(1,msgT*3);c.globalAlpha=a;rrs(x,y,w,28,14,'#000d','#ffffff33',1);tx(msg,x+w/2,y+19,13,'#fff','700');c.globalAlpha=1}

const WEAPON_INFO=[
 ['Schneller Einzelangriff','Feuerbälle treffen jeweils einen Gegner. Günstig und mit hoher Feuerrate.','Gut gegen: Knappen und Späher. Schwächer gegen Rüstung und große Gruppen.','Kraft: mehr Schaden. Meister: schneller und weiter, weniger Schaden je Treffer.'],
 ['Rüstungsbrechender Einzelangriff','Bolzen ignorieren gegnerische Rüstung. Hoher Schaden je Treffer, große Reichweite.','Gut gegen: Ritter, Rammböcke und Bosse. Schwächer gegen viele kleine Gegner.','Kraft: stärkere Bolzen. Meister: höhere Frequenz und Reichweite.'],
 ['Explosiver Flächenangriff','Lavageschosse landen zeitversetzt auf der vorausberechneten Position. Alle Gegner im Radius werden getroffen.','Gut gegen: Formationen und Engstellen. Schwächer gegen einzelne schnelle Gegner.','Kraft: stärkere Explosion. Meister: größerer Radius, mehr Tempo und Reichweite.'],
 ['Kontrolle und Flächenschaden','Verlangsamt alle Gegner in Reichweite und verursacht kleinen rüstungsunabhängigen Schaden.','Gut an Kurven und neben anderen Türmen. Engel und Bosse widerstehen der Verlangsamung teilweise.','Kraft: mehr Schaden. Meister: stärkere Verlangsamung, größere Reichweite. Beide: +50% passive Höllenfeuer-Laderate (nicht stapelbar).'],
 ['Springender Kettenangriff','Blitze springen auf nahe Gegner über. Jeder weitere Treffer verursacht 12% weniger Schaden als der vorherige.','Gut gegen: dicht stehende Gegner. Bei weit auseinanderstehenden Gegnern springen weniger Blitze.','Kraft: mehr Schaden. Meister: zwei zusätzliche Ziele, mehr Tempo und Reichweite.'],
 ['Anhaltender Giftschaden','Ein Treffer vergiftet den Gegner. Gift ignoriert Rüstung; erneute Treffer erneuern die Dauer, stapeln aber nicht den Schaden.','Gut gegen: langlebige, gepanzerte Gegner. Weniger wirksam, wenn Gegner schnell fallen.','Kraft: stärkeres Gift. Meister: schneller und weiter, schwächeres Gift je Sekunde.'],
 ['Wirtschaft und Unterstützung','Erzeugt fortlaufend Seelen, greift aber nicht an.','Gut auf freien Feldern abseits der Wege. Nicht zu früh zu viel in Wirtschaft investieren.','Kraft: höherer Ertrag. Meister: weniger Ertrag, +10% Schaden für nahe Türme; Auren stapeln nicht.']
];
function wrapGuide(str,x,y,w,size,col,lh=15){c.font='600 '+size+'px '+FONT;let line='';for(const word of str.split(' ')){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>w){tx(line,x,y,size,col,'600','left');y+=lh;line=word}else line=next}if(line){tx(line,x,y,size,col,'600','left');y+=lh}return y}
function drawGuide(l){ui=[];const w=Math.min(700,l.PW-24),h=l.por?720:452,x=(l.PW-w)/2,y=(l.PH-h)/2;
 c.fillStyle='#08060be8';c.fillRect(0,0,l.PW,l.PH);rrs(x,y,w,h,8,tdGrad(y,h,'#293041','#151b28'),'#a48a72',1.5);tx('FELDHANDBUCH',x+w/2,y+27,21,GOLD,'900');
 const tabw=(w-30)/2;btn(x+12,y+38,tabw,29,'Türme & Waffen',{col:'#59413d',on:guidePage===0},()=>{guidePage=0;guideWeapon=-1});btn(x+18+tabw,y+38,tabw,29,'Gegner & Runen',{col:'#413a58',on:guidePage===1},()=>{guidePage=1;guideWeapon=-1});
 if(guidePage===0){if(guideWeapon>=0){const i=guideWeapon,T=TW[i],info=WEAPON_INFO[i],s=T.lv[0];let yy=y+92;drawTower(i,x+42,yy+30,0,-1.57,1.0,tm,0);tx(T.n,x+80,yy+9,20,'#fff0dd','900','left');tx(info[0]+' · '+T.cost+' Seelen',x+80,yy+29,13,TCOL[i],'700','left');yy+=58;
 for(const [j,str] of info.slice(1).entries()){tx(['FUNKTION','EINSATZ','SPEZIALISIERUNG'][j],x+20,yy,12,GOLD,'800','left');yy=wrapGuide(str,x+20,yy+18,w-40,13,'#e7d8ce',17)+13}
 tx('GRUNDWERTE · STUFE 1',x+20,yy,12,GOLD,'800','left');yy+=18;wrapGuide(statsOf(i,0,s).map(q=>q.join(': ')).join('   ·   '),x+20,yy,w-40,12,'#e7d8ce',16);
 btn(x+12,y+h-78,w-24,29,'Alle Waffen anzeigen',{col:'#443745'},()=>guideWeapon=-1);
 }else{const rh=l.por?83:46;for(let i=0;i<TW.length;i++){const xx=x+12,yy=y+76+i*rh;rrs(xx,yy,w-24,rh-4,7,'#2c2630','#4e404d');drawTower(i,xx+26,yy+(rh-4)/2+9,0,-1.57,.65,tm,0);tx(TW[i].n,xx+50,yy+17,13,'#fff0dd','800','left');tx(TW[i].cost+' Seelen',x+w-28,yy+17,12,GOLD,'800','right');wrapGuide(l.por?WEAPON_INFO[i][1]:WEAPON_INFO[i][0]+' · '+TW[i].d,xx+50,yy+34,w-91,l.por?12:11,'#d5c5bf',14);ui.push({x:xx,y:yy,w:w-24,h:rh-4,fn:()=>guideWeapon=i})}}
 }else{const notes={knappe:'Standardgegner',spaeher:'Sehr schnell',ritter:'Hohe Rüstung',priester:'Heilt nahe Verbündete',engel:'Resistent gegen Verlangsamung',ramme:'Viele Leben · hoher Durchbruchschaden',schild:'Zusätzlicher Schutzschild',chor:'Nahen Verbündeten 22% Schadensschutz',aegis:'Starker Schild und schwere Rüstung',phantom:'Sehr schnell · geringe Verlangsamung',herald:'Verstärkte Heilung und Schutz-Aura',boss:'Neue Kräfte bei 65% und 32% Leben'};
 const cols=l.por?1:2,rh=l.por?40:36,cw=(w-24)/cols;Object.keys(UN).forEach((k,i)=>{const xx=x+12+i%cols*cw,yy=y+76+Math.floor(i/cols)*rh;rrs(xx,yy,cw-5,rh-4,6,'#2c2630');drawEnemy({ty:k,u:{...UN[k],r:Math.min(10,UN[k].r)},x:xx+26,y:yy+27,hp:100,mx:100,ph:0,ang:0,iconOnly:true},tm);tx(UN[k].n,xx+49,yy+16,12,'#fff0dd','800','left');tx(notes[k],xx+49,yy+30,10,'#c8b7b3','600','left',0,cw-56)});
 let yy=y+76+Math.ceil(Object.keys(UN).length/cols)*rh+14;tx('RUNENFELDER',x+16,yy,12,GOLD,'800','left');yy+=18;Object.values(RUNES).forEach((r,i)=>{const xx=l.por?x+16:x+16+i*(w-32)/3;const y2=l.por?yy+i*16:yy;tx(r.n+' · '+r.desc,xx,y2,11,r.col,'700','left')});yy+=l.por?60:25;tx('Elite: +22% LP · Ansturm: +15% Tempo · Formation: dichter.',x+16,yy,11,'#d0b7e9','600','left',0,w-32);tx('Wellen starten automatisch; bis zu 8 Sekunden früher möglich.',x+16,yy+18,11,'#e1d1c5','600','left',0,w-32)}
 btn(x+12,y+h-40,w-24,30,'Zurück zum Spiel',{col:'#6b465c'},()=>guide=false)}
function drawResult(l){
 ui=[];
 const w=Math.min(l.PW-30,380),h=270,x=(l.PW-w)/2,y=(l.PH-h)/2,u=Math.min(1,res.t*2.5);c.globalAlpha=u;c.fillStyle='rgba(8,2,4,.72)';c.fillRect(0,0,l.PW,l.PH);
 rrs(x,y,w,h,8,tdGrad(y,h,'#2d3342','#151a27'),res.win?GOLD:'#ff4a3a',2);
 tx(endless?(res.newRecord?'Neuer Endlosrekord!':'Endlosrunde beendet'):res.win?'Sieg!':'Das Höllenherz ist gefallen',x+w/2,y+44,res.win?32:24,res.win?GOLD:'#ff6a5a','800','center',1);
 if(res.win)for(let k=0;k<3;k++){const px=x+w/2+(k-1)*44,py=y+86;c.fillStyle=k<res.sc?GOLD:'#3a2a2a';c.strokeStyle='#5a3a08';c.lineWidth=2;c.beginPath();for(let q=0;q<10;q++){const a=-1.57+q*Math.PI/5,r=q%2?8:18;c.lineTo(px+Math.cos(a)*r,py+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
 else if(endless){tx(completedWaves+' Wellen geschafft · Welle '+wave+' erreicht',x+w/2,y+84,15,'#e1c8a7','800','center');tx('Bestleistung: '+endlessBest(lvI)+' Wellen',x+w/2,y+103,12,GOLD,'700','center')}
 else tx('Welle '+wave+' von '+CL.waves+' erreicht',x+w/2,y+84,15,'#c98a7a','700','center');
 const mm=Math.floor(stTime/60),ss=Math.floor(stTime%60);
 tx(CL.n+' · '+mm+':'+String(ss).padStart(2,'0')+' Min. · '+kills+' Besiegte · '+lives+'/'+maxLives+' Leben',x+w/2,y+124,12.5,'#ffe9d2','700','center');
 const bw=w-40,bh=38;let by=y+146;
 if(res.win&&lvI<LEVELS.length-1){btn(x+20,by,bw,bh,'Nächstes Level',{col:'#a8541a'},()=>startLevel(lvI+1));by+=bh+8}
 else if(res.win){tx('Alle Level geschafft – du bist der Höllenfürst!',x+w/2,by+20,14,GOLD,'800','center');by+=bh+8}
 btn(x+20,by,(bw-8)/2,bh-4,'Nochmal',{col:'#3a2a4a'},()=>startLevel(lvI,endless));btn(x+20+(bw-8)/2+8,by,(bw-8)/2,bh-4,'Levelwahl',{col:'#2a3040'},()=>{selectPage=Math.floor(lvI/5);scene='select'});
 c.globalAlpha=1}

function drawSelect(l){
 drawBg(l);const por=l.por,W2=l.PW;
 tx('HÖLLENWACHT',W2/2,por?64:60,por?40:44,'#f2c091','900','center',1);tx('Verteidige das Höllenherz gegen die Heerscharen des Lichts',W2/2,por?88:84,por?12.5:14,'#c98a7a','700','center');
 btn(por?W2/2-110:W2-188,por?6:14,por?220:176,34,selectEndless?'∞ Endlos · zur Kampagne':'∞ Zum Endlosmodus',{col:selectEndless?'#795125':'#443745',on:selectEndless,fs:13},()=>{selectEndless=!selectEndless});
 const pr=prog();if(selectPage<0)selectPage=Math.min(Math.ceil(LEVELS.length/5)-1,Math.floor(pr/5));const offset=selectPage*5,shown=LEVELS.slice(offset,offset+5),n=shown.length;
 shown.forEach((Lv,j)=>{const i=offset+j,lock=!selectEndless&&i>pr;let x,y,w,h;
  if(por){w=W2-36;h=108;x=18;y=108+j*(h+8)}else{w=140;h=270;x=(W2-(n*w+(n-1)*10))/2+j*(w+10);y=112}
  rrs(x,y,w,h,7,tdGrad(y,h,lock?'#20222e':'#353746','#161a26'),lock?'#47414f':Lv.th.glow,lock?1:1.5);
  const pw=por?132:w-16,ph=por?86:81,px=x+8,py=y+8;rrs(px,py,pw,ph,8,Lv.th.g1);
  if(!Lv._m)buildMap(Lv);c.save();c.beginPath();c.roundRect(px,py,pw,ph,8);c.clip();c.fillStyle='#111521';c.fillRect(px,py,pw,ph);const fit=Math.min(pw/MW,ph/MH);c.translate(px+(pw-MW*fit)/2,py+(ph-MH*fit)/2);c.scale(fit,fit);c.transform(tdA,0,tdB,tdD,tdX,tdY);c.drawImage(tdTerrain(Lv),0,0,MW,MH);const prevCL=CL;CL=Lv;tdWorld=true;for(const [gx,gy,k] of Lv.decor.filter(([gx,gy,k])=>!['lava','lotus','water'].includes(k)&&Lv._m.grid[gy*GW+gx]===2).sort((a,b)=>a[1]-b[1]))tdDecor(gx*40+20,gy*40+20,k);tdWorld=false;CL=prevCL;c.restore();
  const tx0=por?px+pw+14:x+w/2,al=por?'left':'center',ty=por?y+30:y+ph+34;
  tx((i+1)+'. '+Lv.n,tx0,ty,por?18:14,lock?'#7d6a6a':'#ffe9d2','800',al,0,por?W2-tx0-24:w-16);
  if(!lock){tx(Lv.sub,tx0,ty+(por?20:18),por?12.5:11,'#c98a7a','600',al,0,w-16);
  tx(selectEndless?'∞ Wellen · Boss alle 10':Lv.waves+' Wellen · 10–15 Min.',tx0,ty+(por?40:38),por?12:10.5,'#a8877c','700',al,0,por?W2-tx0-28:w-12);if(!por){tx(selectEndless?'BOSS ALLE 10 WELLEN':'BOSS',tx0,ty+66,10,'#a8877c','800');tx(Lv.boss,tx0,ty+83,11,'#e8d8bc','800','center',0,w-12);tx(Lv.trait,tx0,ty+99,10,Lv.th.glow,'700','center',0,w-12)}}
  const s0=stars(i);if(selectEndless){tx('Rekord: '+endlessBest(i)+' Wellen',por?tx0:x+w/2,por?y+h-12:y+h-21,por?12:11,GOLD,'800',por?'left':'center',0,por?W2-tx0-20:w-12)}else for(let k=0;k<3;k++){const sx=por?tx0+10+k*22:x+w/2-22+k*22,sy=por?y+h-18:y+h-24;c.fillStyle=k<s0?GOLD:'#3a2a2a';c.beginPath();for(let q=0;q<10;q++){const a=-1.57+q*Math.PI/5,r=q%2?4:9;c.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}c.closePath();c.fill()}
  if(lock){c.fillStyle='rgba(8,2,4,.55)';c.beginPath();c.roundRect(x,y,w,h,14);c.fill();const ly=por?y+h-30:y+h-62;tx('Gesperrt',por?x+w-70:x+w/2,ly,15,'#a8877c','800','center');tx('Level '+i+' abschließen',por?x+w-70:x+w/2,ly+17,11,'#7d6a6a','600','center',0,por?120:w-12)}
  else ui.push({x,y,w,h,fn:()=>startLevel(i,selectEndless)})});
 const navY=por?700:400,pages=Math.ceil(LEVELS.length/5);btn(W2/2-170,navY,115,34,'‹ Zurück',{col:'#443745',dis:selectPage===0},()=>selectPage=Math.max(0,selectPage-1));tx((selectPage+1)+'/'+pages,W2/2,navY+22,14,GOLD,'800');btn(W2/2+55,navY,115,34,'Weiter ›',{col:'#443745',dis:selectPage===pages-1},()=>selectPage=Math.min(pages-1,selectPage+1));
 tx('Schwierigkeit: '+['Einfach','Normal','Schwer','Adaptiv'][S.d]+' · im Menü änderbar',W2/2,l.PH-(por?22:20),12,'#8f6a60','700','center')}

function draw(){
 const l=lay();ui=[];
 if(thumb){drawBg(l);if(mapImg)drawWorld(l);return}
 if(scene=='select'){drawSelect(l);return}
 drawBg(l);drawWorld(l);drawHud(l);
 const pn=l.pan;
 if(sel&&TS.includes(sel))drawUpgrade(sel,pn.x,pn.y,pn.w,pn.h,l.por);else{if(sel)sel=null;drawShop(pn.x,pn.y,pn.w,pn.h,l.por)}
 drawToast(l);
 if(spellMode)tx('Ziel für das Höllenfeuer wählen',l.mx+MW*l.cs/CS/2,l.my+22,15,'#ffb07a','800','center',1);
 if(paused&&!res){c.fillStyle='rgba(8,2,4,.6)';c.fillRect(l.mx,l.my,MW*l.cs/CS,MH*l.cs/CS);tx('PAUSE',l.mx+MW*l.cs/CS/2,l.my+MH*l.cs/CS/2,40,'#fff','900','center',1)}
 if(guide&&!res)drawGuide(l);if(res)drawResult(l)}

/* Höllenwacht — oblique orthographic 2.5D renderer */
let tdWorld=false;
const tdA=.92,tdB=0,tdD=.82,tdX=32,tdY=64;
function tdPoint(l,x,y){const s=l.cs/CS;return [( (x-l.mx)/s-tdX-tdB*((y-l.my)/s-tdY)/tdD)/tdA,((y-l.my)/s-tdY)/tdD]}
function tdUpright(){if(tdWorld)c.transform(1/tdA,0,-tdB/(tdA*tdD),1/tdD,0,0)}
function tdGrad(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function tdPoly(p,f,e='#14141c',w=.65){shape(p,f,e,w)}
function tdGlow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'ac');g.addColorStop(.35,col+'45');g.addColorStop(1,col+'00');oval(x,y,r,r,g)}
function tdShadow(r=18){oval(4,5,r+3,r*.42,'#03040a66');oval(1,2,r*.83,r*.29,'#03040a88')}
function tdBlock(x,y,w,d,h,top='#777781',front='#42414e',right='#292a35'){const a=x-w/2,b=x+w/2,q=d*.28;tdPoly([[a,y],[b,y],[b+q,y-q],[b+q,y-q-h],[b,y-h],[a,y-h]],right);tdPoly([[a,y],[b,y],[b,y-h],[a,y-h]],tdGrad(y-h,h,front,'#22232d'));tdPoly([[a,y-h],[b,y-h],[b+q,y-h-q],[a+q,y-h-q]],top);line([[a+1,y-h+1],[b-1,y-h+1]],'#ffffff30',.8)}
function tdCrystal(x,y,r,h,col){tdGlow(x,y-h*.5,r*2,col);tdPoly([[x-r,y-h*.35],[x-r*.6,y-h*.8],[x,y-h],[x+r*.7,y-h*.75],[x+r,y-h*.35],[x,y]],col);tdPoly([[x-r,y-h*.35],[x-r*.6,y-h*.8],[x,y-h],[x,y]],'#effaff85',null);tdPoly([[x,y-h],[x+r*.7,y-h*.75],[x+r,y-h*.35],[x,y]],'#16243c65',null);line([[x-r*.6,y-h*.8],[x,y-h],[x+r*.7,y-h*.75]],'#ffffffb0',.8)}
function tdColumn(x,y,r,h,col){oval(x,y,r,r*.36,'#1b1b25','#090a0f');rrs(x-r,y-h,r*2,h,1,tdGrad(y-h,h,'#716c79','#2a2934'),'#15141b');const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,'#b5b0b955');g.addColorStop(.45,'#ffffff13');g.addColorStop(1,'#00000077');rrs(x-r,y-h,r*2,h,1,g);oval(x,y-h,r,r*.38,col,'#16151d')}
function tdFlame(x,y,s,t,col='#ff9b46'){tdGlow(x,y-s*.5,s*1.8,col);const a=Math.sin(t*8+x)*s*.15;tdPoly([[x-s*.52,y],[x-s*.45,y-s*.65],[x+a,y-s*1.5],[x+s*.15,y-s*.65],[x+s*.52,y-s*.45],[x+s*.42,y]],col,null);tdPoly([[x-s*.24,y],[x+a*.5,y-s*.8],[x+s*.24,y]],'#fff0b6',null)}
function tdTerrain(Lv){if(Lv._25)return Lv._25;const oc=document.createElement('canvas');oc.width=MW*2;oc.height=MH*2;const o=oc.getContext('2d');o.scale(2,2);const r=rng(Lv.seed*919),th=Lv.th,mi=LEVELS.indexOf(Lv);const pal=Lv.palette||[['#30292c','#50403b','#8e7560'],['#2e252b','#473038','#a17b5a'],['#292a38','#454353','#8e8796'],['#183332','#304a45','#80978a'],['#302536','#4f3544','#a17b80'],['#263746','#405664','#a6bfcd'],['#27243e','#433959','#9d89b9'],['#37302a','#55483d','#b39b7c']][mi];
 o.fillStyle=pal[0];o.fillRect(0,0,MW,MH);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const X=x*CS,Y=y*CS,k=Lv._m.grid[y*GW+x];o.fillStyle=pal[1];o.globalAlpha=.36+.10*Math.sin(x*.53+y*.37)+r()*.14;o.fillRect(X,Y,40,40);o.globalAlpha=1;
 if(!Lv.biome&&(mi===2||mi===4||r()>.84)&&(k===0||k===2)){o.strokeStyle='#10111b77';o.lineWidth=1;for(let z=0;z<2;z++){const yy=Y+z*20;o.strokeRect(X+.5,yy+.5,39,19);o.beginPath();o.moveTo(X+(z%2?12:27),yy);o.lineTo(X+(z%2?12:27),yy+20);o.stroke();o.strokeStyle='#ffffff12';o.beginPath();o.moveTo(X+2,yy+2);o.lineTo(X+38,yy+2);o.stroke();o.strokeStyle='#10111b77'}}
 if(Lv.biome&&k!==1){
 if(Lv.biome==='jade'){for(let j=0;j<5;j++){const xx=X+4+r()*32,yy=Y+6+r()*30;o.strokeStyle='#c2df9d55';o.lineWidth=.9;o.beginPath();o.moveTo(xx,yy);o.quadraticCurveTo(xx-5,yy-5,xx-2,yy-10);o.moveTo(xx,yy);o.quadraticCurveTo(xx+5,yy-5,xx+5,yy-9);o.stroke()}}
 if(Lv.biome==='sand'){for(let j=0;j<3;j++){const yy=Y+8+j*12;o.strokeStyle=j%2?'#ffebbd66':'#7b58374d';o.lineWidth=1.2;o.beginPath();o.moveTo(X,yy+Math.sin(x)*3);o.bezierCurveTo(X+12,yy-5,X+26,yy+6,X+40,yy+Math.sin(x+1)*3);o.stroke()}}
 if(Lv.biome==='harbor'||Lv.biome==='clock'){o.strokeStyle=Lv.biome==='clock'?'#1f292ddd':'#9dc4ce44';o.lineWidth=1;o.strokeRect(X+2,Y+2,36,36);o.strokeRect(X+5,Y+5,30,30);for(const dx of [7,33])for(const dy of [7,33]){o.fillStyle=Lv.biome==='clock'?'#d5b17b':'#ced8d166';o.beginPath();o.arc(X+dx,Y+dy,1.5,0,TAU);o.fill()}if(Lv.biome==='clock'&&(x+y)%3===0){o.strokeStyle='#be956955';o.beginPath();o.arc(X+20,Y+20,10,0,TAU);o.stroke()}}
 }
 for(let j=0;j<10;j++){const xx=X+r()*40,yy=Y+r()*40;o.fillStyle=j%2?'#ffffff0b':'#00000024';o.fillRect(xx,yy,1+r()*5,1+r()*2)}
 if(k===0){o.strokeStyle='#d9c9b21e';o.lineWidth=.75;o.strokeRect(X+.5,Y+.5,39,39);for(let j=0;j<3;j++){const a=X+5+r()*30,b=Y+5+r()*30;o.fillStyle='#11101944';o.beginPath();o.ellipse(a,b,2+r()*2,1+r(),0,0,TAU);o.fill();o.fillStyle='#d8c7b02b';o.fillRect(a-1,b-1,2,1)}}}
 const stroke=(w,col)=>{o.strokeStyle=col;o.lineWidth=w;o.lineJoin='round';o.lineCap='round';for(const pa of Lv._m.P){o.beginPath();pa.pts.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.stroke()}};
 stroke(48,'#11121c');stroke(44,'#29252d');stroke(41,pal[2]);stroke(36,th.path);stroke(29,pal[2]);stroke(25,th.path);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(Lv._m.grid[y*GW+x]===1){const X=x*40,Y=y*40;if(Lv.biome==='harbor'){for(let j=0;j<5;j++){o.fillStyle=j%2?'#76523755':'#f8d2a03a';o.fillRect(X+3,Y+3+j*7,34,5);o.strokeStyle='#422b265f';o.strokeRect(X+3,Y+3+j*7,34,5)}continue}
 if(Lv.biome==='clock'){o.strokeStyle='#4b4c4599';o.lineWidth=2;o.strokeRect(X+4,Y+4,32,32);o.strokeStyle='#eed3a055';o.strokeRect(X+7,Y+7,26,26);o.fillStyle='#fff0c166';o.fillRect(X+18,Y+18,4,4);continue}
 for(let j=0;j<6;j++){const xx=X+6+j%2*14,yy=Y+6+Math.floor(j/2)*10;o.fillStyle=j%3?'#16151d20':'#fff2d522';o.fillRect(xx,yy,12,7);o.strokeStyle='#211e284a';o.strokeRect(xx,yy,12,7);o.fillStyle='#fff2d51a';o.fillRect(xx+1,yy+1,10,1)}}
 for(const [x,y,k]of Lv.decor)if(['lava','lotus','water'].includes(k)&&Lv._m.grid[y*GW+x]===2){const X=x*40,Y=y*40,g=o.createRadialGradient(X+17,Y+15,2,X+20,Y+20,30);g.addColorStop(0,th.pool);g.addColorStop(.55,th.pool+'aa');g.addColorStop(1,'#10131d');o.fillStyle='#10131d';o.fillRect(X,Y,40,40);o.fillStyle=g;o.fillRect(X+2,Y+2,36,36);o.strokeStyle=th.glow+'b0';o.lineWidth=.8;for(let j=0;j<4;j++){const yy=Y+5+j*9;o.beginPath();o.moveTo(X+2,yy);o.lineTo(X+10,yy-2);o.lineTo(X+19,yy+2);o.lineTo(X+35,yy-1);o.stroke()}
 if(k==='lotus'){for(let j=0;j<3;j++){const xx=X+9+j*10,yy=Y+12+((j*13+x*5+y)%17);o.fillStyle='#4d8053';o.beginPath();o.arc(xx,yy,5,0,TAU);o.fill();o.fillStyle='#a5d19c';o.beginPath();o.arc(xx-1,yy-1,3,0,TAU);o.fill();if(j===1){o.fillStyle='#f6d2e7';for(let n=0;n<5;n++){const a=n*TAU/5;o.beginPath();o.ellipse(xx+Math.cos(a)*3,yy+Math.sin(a)*3,3,1.7,a,0,TAU);o.fill()}o.fillStyle='#ffdb83';o.fillRect(xx-1,yy-1,2,2)}}}
 }
 for(const [x,y,k]of Lv.runes){const X=x*40+20,Y=y*40+20,col=RUNES[k].col;o.fillStyle='#171925';o.strokeStyle=col;o.lineWidth=1.5;o.beginPath();o.roundRect(X-17,Y-17,34,34,5);o.fill();o.stroke();o.save();o.translate(X,Y);o.rotate(Math.PI/4);o.strokeRect(-9,-9,18,18);o.strokeRect(-5,-5,10,10);o.restore()}
 // Theme-specific weathering, engraved stones, moss and volcanic cracks.
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){if(Lv._m.grid[y*GW+x]!==0||Lv.runes.some(q=>q[0]===x&&q[1]===y))continue;const X=x*40,Y=y*40;
 if(mi===3){for(let j=0;j<7;j++){const a=X+3+r()*32,b=Y+4+r()*31;o.strokeStyle=j%2?'#8dc5a34a':'#162f2caa';o.lineWidth=.9;o.beginPath();o.moveTo(a,b);o.lineTo(a-2,b-4-r()*4);o.moveTo(a,b);o.lineTo(a+3,b-5);o.stroke()}}
 else if(mi===2||mi===4){if((x+y)%4===0){o.strokeStyle=th.glow+'36';o.beginPath();o.arc(X+20,Y+20,11,0,TAU);o.stroke();o.beginPath();o.moveTo(X+20,Y+7);o.lineTo(X+33,Y+20);o.lineTo(X+20,Y+33);o.lineTo(X+7,Y+20);o.closePath();o.stroke()}}
 else if(!Lv.biome&&r()>.68){o.strokeStyle='#15121e75';o.lineWidth=1.8;o.beginPath();o.moveTo(X+2,Y+9);o.lineTo(X+13,Y+15);o.lineTo(X+17,Y+11);o.lineTo(X+26,Y+27);o.lineTo(X+37,Y+32);o.stroke();o.strokeStyle=th.glow+'3c';o.lineWidth=.75;o.stroke()}}
 // Directional soft lighting is baked into the terrain, not simulated each frame.
 for(const [x,y,k]of Lv.decor){if(!['lava','brazier','crystal','lotus','water','beacon','coil'].includes(k))continue;const X=x*40+20,Y=y*40+20,R=k==='lava'?34:57,g=o.createRadialGradient(X,Y,2,X,Y,R);g.addColorStop(0,th.glow+'38');g.addColorStop(1,th.glow+'00');o.fillStyle=g;o.fillRect(X-R,Y-R,R*2,R*2)}
 for(let i=0;i<1000;i++){o.fillStyle=i%3?'#00000015':'#fff3d014';o.fillRect(r()*MW,r()*MH,1+r()*2,1+r()*2)}return Lv._25=oc}
function tdDecor(x,y,k){c.save();c.translate(x,y);tdUpright();const col=CL.th.glow;tdShadow(15);
 if(k==='bamboo'){for(const [dx,h] of [[-11,28],[-4,40],[5,34],[12,25]]){line([[dx,7],[dx+2,-h]],'#224a37',5);line([[dx-1,6],[dx+1,-h]],'#84bd75',2.4);for(let j=1;j<4;j++)line([[dx-2,7-h*j/4],[dx+4,7-h*j/4]],'#d2db9a',1);for(const side of [-1,1])tdPoly([[dx,-h+6],[dx+side*13,-h-1],[dx+side*9,-h+8],[dx,-h+9]],'#79a95d',null)}}
 else if(k==='pagoda'){tdBlock(0,9,29,14,5,'#c7c7a6','#9a9b7b');tdBlock(0,4,18,11,23,'#d7c6a0','#9e8971');for(const [yy,w] of [[-9,28],[-21,22],[-32,15]]){tdPoly([[-w/2,yy],[0,yy-9],[w/2,yy],[w/2-4,yy+3],[-w/2+4,yy+3]],'#417c69','#233e38');line([[-w/2,yy],[w/2,yy]],'#9bc09b',1.2)}gem(0,-42,2.4,'#ffe2a4','#fff4d2')}
 else if(k==='sandstone'){tdBlock(0,9,28,15,7,'#e1bf85','#b59366');tdBlock(0,2,19,12,24,'#e7cb99','#bba071');tdPoly([[-10,-22],[0,-36],[10,-22]],'#f6d9a8','#a78859');line([[-6,-12],[0,-18],[6,-12],[0,-6],[-6,-12]],'#8b6038',1.3)}
 else if(k==='palm'){line([[-2,7],[0,-10],[3,-29]],'#79573d',6);line([[-2,5],[1,-10],[3,-29]],'#c5a77a',2);for(let i=0;i<6;i++){const a=i*TAU/6,dx=Math.cos(a)*18,dy=Math.sin(a)*8;tdPoly([[3,-29],[3+dx*.5,-35+dy],[3+dx,-26+dy],[3+dx*.4,-26]],i%2?'#7b9852':'#4c764c','#385f45',.6)}}
 else if(k==='scarab'){tdBlock(0,7,30,13,6,'#e6c28a','#ac7f50');oval(0,-1,8,7,'#438e88','#324b48');line([[-12,-2],[-7,-1],[0,-5],[7,-1],[12,-2]],'#d5ac57',2);gem(0,-8,3,'#f1cb66','#fff0ba')}
 else if(k==='beacon'){tdBlock(0,7,25,14,8,'#92a2a4','#647477');tdColumn(0,1,7,29,'#c2bbab');tdBlock(0,-28,20,10,5,'#a5bac1');tdGlow(0,-35,16,col);rrs(-6,-42,12,12,2,'#d6f6ed','#466a76');tdPoly([[-10,-42],[0,-51],[10,-42]],'#46616f','#253d49')}
 else if(k==='crate'){tdBlock(-5,7,17,11,16,'#c4a279','#876443');tdBlock(8,4,12,9,11,'#aa8d66','#78573d');line([[-13,-7],[3,6]],'#d7b48a',1.3);line([[-13,6],[3,-7]],'#d7b48a',1.3)}
 else if(k==='gear'){tdBlock(0,8,28,13,7,'#8e7965','#4a4541');const yy=-9;for(let i=0;i<10;i++){const a=i*TAU/10;c.save();c.translate(0,yy);c.rotate(a);rrs(-3,-16,6,6,1,'#c49865','#4b3b32');c.restore()}oval(0,yy,12,12,'#ba8f61','#594636');oval(0,yy,6,6,'#514b47','#d2ad79');gem(0,yy,2.5,col,'#fff0c0')}
 else if(k==='coil'){tdBlock(0,8,26,14,7,'#7f7970','#484d4e');tdColumn(0,1,7,28,'#b3a08a');for(let j=0;j<5;j++)oval(0,-5-j*5,10,3,'#c28d56','#694b39');tdCrystal(0,-26,5,14,col)}
 else if(k==='pillar'||k==='obelisk'){tdBlock(0,7,26,12,5,'#8f838b');tdBlock(0,2,17,9,k==='obelisk'?24:32,'#88838e');if(k==='obelisk')tdCrystal(1,-20,8,15,col);else{tdBlock(0,-29,24,12,5,'#a69ba3');line([[-5,-25],[-5,-5]],'#ffffff35',1.5);gem(0,-18,4,col,'#fff1cb')}}else if(k==='ruin'){tdBlock(-4,7,26,12,12,'#777581');tdBlock(-11,-5,12,10,13,'#92909a');tdBlock(8,-5,9,8,7,'#716d79');line([[-16,1],[5,1]],'#a9a1a448',1)}else if(k==='tree'){tdColumn(0,6,4,25,'#72645b');for(const [a,b]of [[-15,-25],[10,-32],[-7,-39],[5,-18]]){line([[0,-10],[a*.5,b+7],[a,b]],'#776d65',3);line([[a*.5,b+7],[a,b]],'#b0a09555',1)}for(let i=0;i<3;i++)oval(-12+i*10,-30-i%2*8,9,6,'#3b66605c')}else if(k==='crystal'){tdCrystal(-9,5,6,22,col);tdCrystal(0,5,9,33,col);tdCrystal(10,7,5,18,col)}else if(k==='brazier'){tdColumn(0,7,5,15,'#8c7770');oval(0,-9,12,5,'#87736e','#28202b');oval(0,-10,9,3,'#281b23');tdFlame(0,-11,9,tm+x,col)}else if(k==='bones'){for(const a of[-1,1])line([[-12*a,3],[10*a,-6]],'#aaa49d',3);oval(0,-4,7,5,'#c7c1ad','#4e4851')}else if(k==='spikes'){for(let i=-1;i<=1;i++)tdCrystal(i*10,7,4,16+6*(i===0),'#a393a2')}else{tdPoly([[-15,5],[-11,-9],[-3,-17],[10,-12],[15,4],[3,9]],'#49444e');tdPoly([[-11,-9],[-3,-17],[10,-12],[2,-5]],'#96909b');tdPoly([[2,-5],[10,-12],[15,4],[3,9]],'#262733')}c.restore()}
function tdTower(i,x,y,lv,ang,sc,t,fl){c.save();c.translate(x,y);tdUpright();c.scale(sc,sc);const col=TCOL[i],h=lv*3;tdShadow();tdBlock(-1,10,30,18,5,'#736875','#514651');tdBlock(-1,5,25,14,5,'#93838a','#49434e');line([[-12,7],[10,7]],col,1.5);for(let k=0;k<=lv;k++)gem(-10+k*6,3,2,col,'#fff3d0');
 if(i===0){tdBlock(-1,0,23,13,17+h,'#8b5348','#713f42');for(const a of[-1,1])tdCrystal(a*10,-12-h,4,13,col);oval(0,-14-h,8,5,'#271b26','#a65d4d');tdFlame(0,-13-h,7,t,col)}
 if(i===1){tdColumn(0,1,7,15+h,'#857665');c.save();c.translate(0,-15-h);c.scale(1,.65);c.rotate(ang);rrs(-13,-4,27,8,2,tdGrad(-4,8,'#d2b99b','#614c46'),'#211b25');line([[1,-17],[-5,-10],[-7,0],[-5,10],[1,17]],'#ead8b7',4);line([[1,-17],[-8,0],[1,17]],'#aca0a1',1);line([[-8,0],[17,0]],'#fff3d0',2);c.restore()}
 if(i===2){tdColumn(0,1,12,12+h,'#9b6951');oval(0,-13-h,13,7,'#b67d58','#2e2530');oval(0,-14-h,10,5,'#35232b');tdFlame(0,-14-h,8,t,col);for(const a of[-1,1])tdBlock(a*10,-2,5,7,8,'#b28b6d')}
 if(i===3||i===4){tdColumn(0,0,7,17+h,'#72758c');for(const a of[-1,1]){tdBlock(a*10,-1,5,7,19+h,'#9d91a9');line([[a*10,-21-h],[a*5,-27-h]],col,1.7)}tdCrystal(0,-13-h,9,21+Math.sin(t*3)*2,col);if(i===3){for(const a of[-1,1]){for(let j=0;j<3;j++)oval(a*(7+j*2),-15-h+j*4,2.3,1.8,'#6e587d','#d4b7f4')}}if(i===4)for(let j=0;j<3;j++){const a=t*2+j*2;line([[0,-20-h],[Math.cos(a)*9,-26-h],[Math.cos(a)*13,-20-h]],'#c1e7ff',.9)}}
 if(i===5){for(const a of[-1,1]){tdColumn(a*7,0,6,20+h,'#93ad70');rrs(a*7-3,-16-h,6,12,3,tdGrad(-16-h,12,'#c0e79a','#446e4c'),'#22382b');for(let j=0;j<3;j++)oval(a*7+Math.sin(j*5)*2,-6-h-(t*10+j*4)%10,1,1,'#d5f8a9')}tdBlock(0,-20-h,18,8,4,'#839879')}
 if(i===6){tdBlock(0,0,24,13,11+h,'#a58a79','#635469');for(const a of[-1,1])tdCrystal(a*10,-9-h,4,14,col);tdCrystal(0,-12-h,9,23+Math.sin(t*3)*2,col)}
 if(lv>=3){gem(-13,6,3,col,'#fff3cf');gem(13,6,3,col,'#fff3cf')}if(lv===4){tdGlow(0,-29,24,col);oval(0,-39,12,4,'#ffe9b530',GOLD);gem(0,-40,4,col,'#fff8dd');line([[-16,4],[0,10],[16,4]],GOLD,1.5)}if(fl>0)tdGlow(0,-15-h,19,col);c.restore()}
function tdEnemy(e,t){const ty=e.ty,boss=ty==='boss',r=e.u.r,sc=r/10,walk=Math.sin(t*11+(e.ph||0)),fly=ty==='engel'||ty==='phantom'||ty==='herald'||boss,col=({knappe:'#c38c80',spaeher:'#76a9ce',ritter:'#c3cbdc',priester:'#e5c88d',engel:'#c8e1f8',ramme:'#aaa1af',schild:'#82cce9',chor:'#bca0e8',aegis:'#89cbe8',phantom:'#b4a5ff',herald:'#e4ba85',boss:CL?.biome?CL.th.glow:['#e9b376','#94d6ed','#bc9aeb','#97e4c5','#f19bb7','#9dddfc','#c9afff','#ffd187'][lvI]})[ty];c.save();c.translate(e.x,e.y);tdUpright();c.scale(sc,sc);tdShadow(10);if(e.sl>0||e.shield>0||e.u.aura||e.u.heal)oval(0,1,13,5,'#ffffff08',e.shield>0?'#85d9ff':e.sl>0?'#bba0ff':col);c.translate(0,fly?-5+walk:0);c.scale(Math.cos(e.ang||0)<-.1?-1:1,1);
 if(ty==='aegis'){tdBlock(0,4,22,14,24,'#a4ccdf','#4f7189');tdCrystal(0,-10,7,17,col);for(const a of[-1,1]){tdBlock(a*13,3,8,10,17,'#83adc6','#3c536a');oval(a*8,6,5,3,'#35475a')}}else if(ty==='ramme'){tdBlock(-1,3,23,13,14,'#ada6af','#625c6b');for(const a of[-1,1]){oval(a*8,4,4,4,'#282632','#11111a');oval(a*8,4,2,2,'#b6a89a')}tdCrystal(4,-8,4,8,col)}else{if(fly)for(const a of[-1,1]){const w=walk*2;tdPoly([[a*3,-6],[a*10,-20+w],[a*20,-24+w],[a*17,-12],[a*12,-3],[a*5,0]],tdGrad(-24,24,boss?'#f3d8a3':'#e6efff','#65718f'));for(let j=0;j<4;j++)line([[a*5,-7],[a*(9+j*2),-17-j*1.3+w]],'#ffffff85',.8)}
 line([[-3,-1],[-4+walk*2,5]],'#3f3c4c',3.6);line([[3,-1],[4-walk*2,5]],'#555365',3.6);oval(-4+walk*2,5,3,1.4,'#282631');oval(4-walk*2,5,3,1.4,'#282631');tdPoly([[-6,-12],[-8,-2],[0,3],[8,-2],[6,-12]],tdGrad(-12,15,col,'#3b3a50'));tdPoly([[-5,-11],[0,-13],[6,-10],[4,-4],[0,-2],[-5,-4]],tdGrad(-13,11,'#e8e5e4','#747c91'));oval(0,-15,5.8,6,tdGrad(-21,12,'#eee9db','#73798a'),'#343442');line([[-4,-14],[4,-14]],'#292b39',1.5);if(ty==='ritter'){tdPoly([[-5,-19],[0,-26],[4,-22],[2,-19]],'#c77b70');oval(-5,-10,3,3,col,'#3d4354')}if(ty==='phantom'){tdPoly([[-9,-14],[0,-25],[9,-14],[6,-4],[-6,-4]],tdGrad(-25,25,'#d7d1ff','#51477e'));line([[-5,-14],[5,-14]],'#f2efff',2)}if(ty==='spaeher')tdPoly([[-3,-11],[-12,-6],[-9,2],[-3,-3]],col);if(ty==='ritter'||ty==='schild'){tdPoly([[6,-12],[12,-10],[12,-3],[8,1],[5,-4]],tdGrad(-12,13,col,'#43576e'));gem(9,-6,2.5,'#7bc9ed','#f1faff')}if(ty==='priester'||ty==='chor'||ty==='herald'){line([[9,4],[9,-20]],'#b9a487',2);tdCrystal(9,-18,3.5,8,col)}if(fly){oval(0,-23,7,2.4,'#ffffff08',col);if(boss){tdCrystal(0,-4,4,9,col);if(CL?.biome==='jade'){for(const a of [-1,1])tdPoly([[a*5,-21],[a*11,-27],[a*9,-18]],'#9ae8bd')}if(CL?.biome==='sand')tdPoly([[-7,-22],[0,-30],[7,-22],[0,-19]],'#e9bc67');if(CL?.biome==='harbor')for(const a of [-1,1])tdCrystal(a*10,-8,3,12,col);if(CL?.biome==='clock')for(const a of [-1,1])oval(a*8,-10,5,5,'#ad845c',col)}}}c.restore();if(!e.iconOnly&&(e.hp<e.mx||boss||e.shield>0)){c.save();c.translate(e.x,e.y);tdUpright();const w=boss?43:20,y=-r*2.5-(fly?10:3);rrs(-w/2-1,y-1,w+2,5,2,'#10131d');rrs(-w/2,y,w*Math.max(0,e.hp/e.mx),3,1,'#92d4a7');if(e.shield>0)rrs(-w/2,y-3,w*e.shield/e.shieldMax,2,1,'#80c9ef');if(boss)tx('PHASE '+((e.phase||0)+1)+'/3',0,y-6,8,col,'800','center',1);c.restore()}}
/* Reuse the established game, hit testing, handbooks and state; only rendering changes. */
drawTower=tdTower;drawEnemy=tdEnemy;

/* ---------- Start ---------- */
if(thumb){const Lv=LEVELS[0];CL=Lv;buildMap(Lv);startLevel(0);scene='play';
 [[4,3,0],[6,3,1],[3,7,3],[6,9,2],[9,5,4],[14,5,5],[16,8,0],[17,3,6]].forEach(([x,y,i])=>{const t=build(i,x,y,true);if(t){t.lv=Math.min(3,1+(x%3))}});
 for(let k=0;k<11;k++)E.push({ty:['knappe','ritter','spaeher','priester','engel'][k%5],u:UN[['knappe','ritter','spaeher','priester','engel'][k%5]],p:0,d:60+k*55,hp:30,mx:60,ar:0,sp:0,x:0,y:0,sl:0,slT:0,pz:null,heal:9,w:1,ang:0,ph:k});
 for(const e of E){const q=posAt(P[0],e.d);e.x=q[0];e.y=q[1]}timer=999;
 api.update=dt=>{tm+=dt};}
else{try{$('#game').style.background='radial-gradient(ellipse at 50% 40%,#2a0a0c 0%,#0b0304 80%)'}catch(e){}}
return api;
};
ICON.tdefense=GI(`<path d="M6 40V20l6-5 5 5 7-7 7 7 5-5 6 5v20z" fill="#49394b"/><path d="M6 40h36M9 32h30" stroke="#a77b74"/><path d="M15 30l9-15 9 15-9 9z" fill="#db6552" stroke="#251a27"/><path d="M24 15v24l-9-9z" fill="#ffb373" stroke="none"/><path d="M24 4l4 6-4 4-4-4z" fill="${Ye}"/>`);
RULES.tdefense='Verteidige das Höllenherz auf zwölf handgestalteten Karten. Sieben Türme mit vier Stufen und zwei Meisterpfaden, Runenfelder mit Standortboni, elf Gegnertypen, Wellenmodifikatoren und zwölf Bossvarianten verlangen unterschiedliche Strategien. Level dauern bei Tempo ×1 etwa 10–15 Minuten. Wellen starten automatisch oder bis zu acht Sekunden früher für 5–20 zusätzliche Seelen (erste Welle sofort möglich). Der Abschlussbonus kommt erst nach dem Ende der jeweiligen Welle. Das Höllenfeuer lädt über Zeit und Abschüsse. Mindestens eine voll ausgebaute Seelenkette (Kraft oder Meister) erhöht die passive Laderate um 50%; der Bonus stapelt nicht. Das Feldhandbuch (I) erklärt alle Waffen, Gegner, Runen und Spezialisierungen; die Fragezeichen öffnen direkt die jeweilige Waffenbeschreibung. Fortschritt und Sterne bleiben wie bisher gespeichert. Im Endlosmodus sind alle zwölf Karten sofort spielbar. Die Wellen laufen bis zur Niederlage weiter; alle zehn Wellen erscheint der Kartenboss, Gegner werden zunehmend stärker. Rekorde werden je Karte und Schwierigkeit getrennt gespeichert.';
GAMES.push({id:'tdefense',soloOnly:true,solo:true,n:'Höllenwacht',ic:'🔥',d:'Strategisches Tower Defense: Runen, Meisterpfade, zwölf Karten, Bossphasen und Endlosmodus.',cat:'Strategie',sub:'Solo · 12 Level + Endlos',mk:tdefense,
 soloRules:RULES.tdefense,
 h:'Turm wählen, freies Feld antippen · 1–7 Türme · Leertaste Welle · U Kraft/Upgrade · Q Meister (Stufe 3) · X Verkauf · T Ziel · P Pause · F Tempo · H Höllenfeuer · I Handbuch'});

/* ===== Solitär (Klondike), nur Solo, mit der gemeinsamen Karten-Bibliothek (drawCard, Karten 0–51, Rückseite -1) ===== */
const solitaire=()=>{
const th=!!window.NOFIN,FONT='"Avenir Next","Segoe UI",system-ui,sans-serif';
const DRAW=LI([1,3,3]),MAXP=LI([99,99,3]);
const v13=id=>{const r=id%13;return r==12?1:r+2},isRed=id=>{const s=id/13|0;return s==1||s==2},suit=id=>id/13|0;
const sfx=(a,b,d)=>{if(!th)snd(a,b,d)};
let stock=[],waste=[],found=[[],[],[],[]],tab=[[],[],[],[],[],[],[]],wShow=0,score=0,moves=0,passes=1,tm=0,started=false,won=false,wonT=0,endT=0,ended=false;
let moved=false,stale=0,hist=[],fl=[],flips={},hint=null,dr=null,auto=false,autoT=0,cas=[],casT=0,giveArm=0,msg=null;

/* ---- Regeln ---- */
const canTab=(c,i)=>{const t=tab[i];if(!t.length)return v13(c)==13;const q=t[t.length-1];return q.u&&isRed(q.c)!=isRed(c)&&v13(q.c)==v13(c)+1};
const canFound=(c,k)=>{const f=found[k];if(!f.length)return v13(c)==1;const t=f[f.length-1];return suit(t)==suit(c)&&v13(c)==v13(t)+1};
const cardsOf=s=>s.t=='tab'?tab[s.i].slice(s.j).map(q=>q.c):s.t=='waste'?[waste[waste.length-1]]:[found[s.i][found[s.i].length-1]];
const toast=(txt,t)=>{msg={txt,t:t||2.2}};
const nFound=()=>found.reduce((a,p)=>a+p.length,0);
const fmt=s=>{s=s|0;return(s/60|0)+':'+String(s%60).padStart(2,'0')};

/* ---- Layout: Hochformat 480x800, Querformat 800x480 ---- */
const lay=()=>{const por=V.por&&!ON;
 if(por){const cw=58,gm=(480-7*cw)/8,ch=cw*1.4,ty=58+ch+16;return{por,PW:480,PH:800,cw,ch,xs:[0,1,2,3,4,5,6].map(i=>gm+i*(cw+gm)),topY:58,tabY:ty,tabH:742-ty,btn:[0,1,2].map(i=>({x:24+i*148,y:752,w:136,h:38}))}}
 const cw=66,ch=cw*1.4,ty=22+ch+14;return{por,PW:800,PH:480,cw,ch,xs:[0,1,2,3,4,5,6].map(i=>22+i*(cw+12)),topY:22,tabY:ty,tabH:468-ty,btn:[0,1,2].map(i=>({x:590,y:310+i*52,w:190,h:42}))}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
function colYs(i,L){const col=tab[i],n=col.length,ys=[];let dn=L.ch*.17,up=L.ch*.30,nd=0,nu=0;
 col.forEach((q,j)=>{if(j<n-1){q.u?nu++:nd++}});
 const need=nd*dn+nu*up+L.ch;if(need>L.tabH){const f=Math.max(.5,(L.tabH-L.ch)/Math.max(1,nd*dn+nu*up));dn*=f;up*=f}
 let y=L.tabY;col.forEach(q=>{ys.push(y);y+=q.u?up:dn});return ys}
function buildPos(L){const P=new Map(),wl=waste.length,sh=Math.max(1,Math.min(wShow,wl)),fan=L.cw*.28;
 stock.forEach(c=>P.set(c,{x:L.xs[0],y:L.topY,u:false}));
 waste.forEach((c,i)=>{const k=i-(wl-sh);P.set(c,{x:L.xs[1]+(k>0?k*fan:0),y:L.topY,u:true})});
 found.forEach((p,k)=>p.forEach(c=>P.set(c,{x:L.xs[3+k],y:L.topY,u:true})));
 tab.forEach((col,i)=>{const ys=colYs(i,L);col.forEach((q,j)=>P.set(q.c,{x:L.xs[i],y:ys[j],u:q.u}))});
 return P}

/* ---- Zustand ---- */
const snapshot=()=>{hist.push({stock:stock.slice(),waste:waste.slice(),found:found.map(p=>p.slice()),tab:tab.map(col=>col.map(q=>({c:q.c,u:q.u}))),score,moves,passes,wShow});if(hist.length>300)hist.shift()};
const undo=()=>{if(!hist.length||won||auto||ended)return;const h=hist.pop();stock=h.stock;waste=h.waste;found=h.found;tab=h.tab;score=Math.max(0,h.score-10);moves=h.moves;passes=h.passes;wShow=h.wShow;fl=[];hint=null;sfx(360,.05,'triangle')};
function deal(){const deck=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
 for(let i=0;i<7;i++){tab[i]=[];for(let k=0;k<=i;k++)tab[i].push({c:deck.pop(),u:k==i})}stock=deck;
 if(!th){const L=lay();tab.forEach((col,i)=>col.forEach((q,j)=>fl.push({c:q.c,x0:L.xs[0],y0:L.topY,t:-(j*7+i)*.03,dur:.28})))}}

function findMoves(){const out=[],tops=[];
 tab.forEach((col,i)=>{if(col.length&&col[col.length-1].u)tops.push({t:'tab',i,j:col.length-1,c:col[col.length-1].c})});
 if(waste.length)tops.push({t:'waste',c:waste[waste.length-1]});
 tops.forEach(s=>{for(let k=0;k<4;k++)if(canFound(s.c,k)){out.push({src:s,dst:{t:'found',i:k},n:1,pr:0});break}});
 if(waste.length){const c=waste[waste.length-1];for(let i=0;i<7;i++)if(canTab(c,i)){out.push({src:{t:'waste',c},dst:{t:'tab',i},n:1,pr:2});break}}
 tab.forEach((col,i)=>col.forEach((q,j)=>{if(!q.u)return;for(let d=0;d<7;d++){if(d==i||!canTab(q.c,d))continue;
  const reveal=j>0&&!col[j-1].u,king=v13(q.c)==13&&j>0&&tab[d].length==0;
  if(reveal||king){out.push({src:{t:'tab',i,j,c:q.c},dst:{t:'tab',i:d},n:col.length-j,pr:reveal?1:3});break}}}));
 out.sort((a,b)=>a.pr-b.pr);return out}
const deadEnd=()=>{if(stock.length)return false;if(waste.length&&passes<MAXP)return false;return findMoves().length==0};

function move(src,dst,from){const L=lay(),P=from||buildPos(L);snapshot();
 let cards;
 if(src.t=='tab')cards=tab[src.i].splice(src.j).map(q=>q.c);
 else if(src.t=='waste'){cards=[waste.pop()];wShow=Math.max(0,wShow-1)}
 else cards=[found[src.i].pop()];
 if(dst.t=='tab')cards.forEach(c=>tab[dst.i].push({c,u:true}));else found[dst.i].push(cards[0]);
 if(dst.t=='found')score+=10;else if(src.t=='waste')score+=5;else if(src.t=='found')score=Math.max(0,score-15);
 if(src.t=='tab'){const col=tab[src.i];if(col.length&&!col[col.length-1].u){col[col.length-1].u=true;score+=5;flips[col[col.length-1].c]=0}}
 moves++;started=true;hint=null;moved=true;stale=0;
 cards.forEach((c,k)=>{const f=P.get(c);if(f)fl.push({c,x0:f.x,y0:f.y,t:-k*.02,dur:.2})});
 sfx(dst.t=='found'?620:300,.05,'triangle');
 if(!th)after()}
function after(){
 if(found.every(p=>p.length==13)){win();return}
 if(!auto&&!stock.length&&!waste.length&&tab.some(c=>c.length)&&tab.every(col=>col.every(q=>q.u))){auto=true;autoT=.3;toast('Automatisch abschließen …',2)}
 else if(!auto&&endT<=0&&deadEnd()){endT=1.8;toast('Keine Züge mehr',1.8)}}
function win(){won=true;wonT=0;casT=0;const bonus=500+Math.max(0,Math.round(1500-tm*3));score+=bonus;toast('Geschafft! +'+bonus+' Bonus',3.2);[0,1,2,3].forEach(k=>setTimeout(()=>sfx(520*Math.pow(2,k*4/12),.15,'triangle'),k*120))}
function autoStep(){let best=null;tab.forEach((col,i)=>{if(!col.length)return;const c=col[col.length-1].c;for(let k=0;k<4;k++)if(canFound(c,k)){const v=v13(c);if(!best||v<best.v)best={i,k,v};break}});
 if(best)move({t:'tab',i:best.i,j:tab[best.i].length-1},{t:'found',i:best.k});else auto=false}
function drawStock(){const L=lay();
 if(stock.length){snapshot();const P0=buildPos(L),n=Math.min(DRAW,stock.length),mv=[];for(let k=0;k<n;k++)mv.push(stock.pop());
  waste.push(...mv);wShow=n;moves++;started=true;hint=null;mv.forEach((c,k)=>fl.push({c,x0:L.xs[0],y0:L.topY,t:-k*.06,dur:.2}));sfx(420,.04,'triangle');if(!th)after()}
 else if(waste.length&&passes<MAXP){if(moved)stale=0;else stale++;moved=false;if(stale>=3){endT=1.8;toast('Keine Fortschritte mehr',1.8);return}if(stale==2)toast('Kein Fortschritt – ggf. Aufgeben',2.6);snapshot();stock=waste.reverse();waste=[];passes++;wShow=0;score=Math.max(0,score-(DRAW==1?50:20));moves++;hint=null;sfx(260,.06,'triangle');if(!th)after()}
 else if(waste.length)toast('Keine weiteren Durchgänge')}
function tapMove(h){const src=h.t=='tab'?{t:'tab',i:h.i,j:h.j}:h.t=='waste'?{t:'waste'}:{t:'found',i:h.i},cards=cardsOf(src),c0=cards[0];
 if(cards.length==1)for(let k=0;k<4;k++){if(h.t=='found'&&k==h.i)continue;if(canFound(c0,k)){move(src,{t:'found',i:k});return}}
 for(let d=0;d<7;d++){if(h.t=='tab'&&d==h.i)continue;if(!canTab(c0,d))continue;if(v13(c0)==13&&h.t=='tab'&&h.j==0)continue;move(src,{t:'tab',i:d});return}
 sfx(150,.08,'sawtooth')}
function showHint(){if(won||auto||ended)return;const m=findMoves()[0];
 if(m){hint={c:m.src.c,n:m.n,dst:m.dst,t:2.4};return}
 if(stock.length||(waste.length&&passes<MAXP)){hint={stock:true,t:2};return}
 toast('Kein Zug mehr möglich')}
function btn(i){if(i==0)undo();else if(i==1)showHint();else if(!won&&!ended){if(giveArm>0){endT=.01;giveArm=0;toast('Aufgegeben',1)}else{giveArm=2.5}}}

/* ---- Eingabe ---- */
function hitCard(x,y,L){const inR=(rx,ry)=>x>=rx&&x<=rx+L.cw&&y>=ry&&y<=ry+L.ch;
 if(inR(L.xs[0],L.topY))return{t:'stock'};
 if(waste.length){const tp=buildPos(L).get(waste[waste.length-1]);if(inR(tp.x,tp.y))return{t:'waste'}}
 for(let k=0;k<4;k++)if(found[k].length&&inR(L.xs[3+k],L.topY))return{t:'found',i:k};
 for(let i=0;i<7;i++){const col=tab[i];if(!col.length||x<L.xs[i]||x>L.xs[i]+L.cw)continue;const ys=colYs(i,L);
  for(let j=col.length-1;j>=0;j--){const bot=j==col.length-1?ys[j]+L.ch:ys[j+1];if(y>=ys[j]&&y<=bot)return col[j].u?{t:'tab',i,j}:null}}
 return null}
function dropTarget(d,L){const px=d.x-d.ox,py=d.y-d.oy,cx=px+L.cw/2,cy=py+L.ch/2,c0=d.cards[0],opts=[];
 if(d.cards.length==1)for(let k=0;k<4;k++){if(d.t=='found'&&d.i==k)continue;const dist=Math.hypot(cx-(L.xs[3+k]+L.cw/2),cy-(L.topY+L.ch/2));if(dist<L.cw*.9&&canFound(c0,k))opts.push({t:'found',i:k,dist})}
 for(let i=0;i<7;i++){if(d.t=='tab'&&d.i==i)continue;const dx=Math.abs(cx-(L.xs[i]+L.cw/2));
  if(dx<L.cw*.7&&py>L.topY+L.ch*.4&&canTab(c0,i)){const ys=colYs(i,L),ty=tab[i].length?ys[tab[i].length-1]:L.tabY;opts.push({t:'tab',i,dist:dx+Math.abs(py-ty)*.2})}}
 opts.sort((a,b)=>a.dist-b.dist);return opts[0]||null}

deal();
if(th){for(let n=0;n<45;n++){const m=findMoves()[0];if(m)move(m.src,m.dst);else if(stock.length)drawStock();else break}fl=[];hist=[];flips={};score=0;moves=0;passes=1}
const api={
 key(k){if(ended||won)return;if(k=='KeyU'||k=='KeyZ')undo();else if(k=='KeyH')showHint();else if(k=='Space'&&!auto)drawStock()},
 dragStart(x,y,p,id){if(over||ended||won||dr)return;const L=lay();
  for(let i=0;i<3;i++)if(hit(L.btn[i],x,y)){btn(i);return}
  if(auto||endT>0)return;const h=hitCard(x,y,L);if(!h)return;
  if(h.t=='stock'){drawStock();return}
  const P=buildPos(L),cards=cardsOf(h),p0=P.get(cards[0]),p1=cards.length>1?P.get(cards[1]):null;
  dr={...h,id,cards,ox:x-p0.x,oy:y-p0.y,sp:p1?p1.y-p0.y:0,x,y,x0:x,y0:y,mv:0,t0:now()};hint=null},
 dragMove(x,y,p,id){if(dr&&dr.id===id){dr.x=x;dr.y=y;dr.mv=Math.max(dr.mv,Math.hypot(x-dr.x0,y-dr.y0))}},
 dragEnd(x,y,p,id){if(!dr||dr.id!==id)return;dr.x=x;dr.y=y;const d=dr;dr=null;
  if(d.mv<8&&now()-d.t0<500){tapMove(d);return}
  const L=lay(),tg=dropTarget(d,L),at=k=>({x:d.x-d.ox,y:d.y-d.oy+k*d.sp});
  if(tg){const from=new Map();d.cards.forEach((c,k)=>from.set(c,at(k)));move({t:d.t,i:d.i,j:d.j},tg,from)}
  else d.cards.forEach((c,k)=>{const a=at(k);fl.push({c,x0:a.x,y0:a.y,t:0,dur:.18})})},
 dragCancel(p,id){if(dr&&dr.id===id)dr=null},
 update(dt){LS=[Math.round(score),0];if(started&&!won&&!ended)tm+=dt;
  fl.forEach(f=>f.t+=dt);fl=fl.filter(f=>f.t<f.dur);
  for(const k in flips){flips[k]+=dt;if(flips[k]>.26)delete flips[k]}
  if(hint&&(hint.t-=dt)<=0)hint=null;if(msg&&(msg.t-=dt)<=0)msg=null;if(giveArm>0)giveArm-=dt;
  if(auto&&!won){autoT-=dt;if(autoT<=0){autoStep();autoT=.09}}
  if(won&&!ended){const L=lay();wonT+=dt;casT+=dt;
   while(casT>.1){casT-=.1;const k=[0,1,2,3].filter(i=>found[i].length).sort((a,b)=>v13(found[b][found[b].length-1])-v13(found[a][found[a].length-1]))[0];if(k==null)break;
    cas.push({c:found[k].pop(),x:L.xs[3+k],y:L.topY,vx:(Math.random()-.5)*340,vy:-120-Math.random()*260})}
   cas.forEach(q=>{q.vy+=900*dt;q.y+=q.vy*dt;q.x+=q.vx*dt;if(q.y>L.PH-L.ch){q.y=L.PH-L.ch;q.vy*=-.78}});cas=cas.filter(q=>q.x>-L.cw&&q.x<L.PW);
   if(wonT>4.2){ended=true;finSolo(score,'Gewonnen in '+fmt(tm)+' · '+moves+' Züge')}}
  if(endT>0&&!won){endT-=dt;if(endT<=0&&!ended){ended=true;finSolo(score,'Keine Züge mehr · '+nFound()+'/52 Karten abgelegt')}}},
 draw:()=>draw()};

/* ---- Zeichnen ---- */
function tx(t,x,y,sz,col,wt,al){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
function slot(x,y,L,t){rrs(x,y,L.cw,L.ch,L.cw*.09,'rgba(255,255,255,.07)','rgba(255,255,255,.26)',2);if(t)tx(t,x+L.cw/2,y+L.ch/2+L.cw*.17,L.cw*.5,'rgba(255,255,255,.24)','800')}
function card(x,y,L,id,o,sx){if(sx!=null&&sx<1){const cx=x+L.cw/2,cy=y+L.ch/2;c.save();c.translate(cx,cy);c.scale(Math.max(.02,sx),1);c.translate(-cx,-cy);drawCard(x,y,L.cw,id,o);c.restore()}else drawCard(x,y,L.cw,id,o)}
function hud(L){const best=Math.max(score,highScore()),info='Ziehen ×'+DRAW+(MAXP<99?' · Durchgang '+passes+'/'+MAXP:'');
 if(L.por){tx('PUNKTE',24,15,11,'#a8d8bf','700','left');tx(String(score),24,38,20,'#fff','800','left');tx('ZEIT',240,15,11,'#a8d8bf','700');tx(fmt(tm),240,38,20,'#fff','800');tx('ZÜGE',456,15,11,'#a8d8bf','700','right');tx(String(moves),456,38,20,'#fff','800','right');tx(info+' · Beste '+best,240,52,11,'#a8d8bf','600')}
 else{tx('PUNKTE',590,40,12,'#a8d8bf','700','left');tx(String(score),590,88,46,'#fff','800','left');tx('BESTE '+best,780,40,12,'#ffd166','700','right');tx('ZEIT',590,128,12,'#a8d8bf','700','left');tx(fmt(tm),590,156,24,'#fff','800','left');tx('ZÜGE',780,128,12,'#a8d8bf','700','right');tx(String(moves),780,156,24,'#fff','800','right');tx(info,590,190,13,'#a8d8bf','600','left')}
 const lb=['Zurück','Tipp',giveArm>0?'Sicher?':'Aufgeben'];
 L.btn.forEach((b,i)=>{const dis=i==0&&!hist.length;rrs(b.x,b.y,b.w,b.h,12,dis?'rgba(255,255,255,.06)':i==2&&giveArm>0?'rgba(220,80,80,.45)':'rgba(255,255,255,.14)','rgba(255,255,255,.28)',1.5);tx(lb[i],b.x+b.w/2,b.y+b.h/2+5,15,dis?'rgba(255,255,255,.35)':'#fff','700')})}
function draw(){const L=lay(),{cw,ch}=L;bg('#0f6a43','#07382a');c.save();
 hud(L);const P=buildPos(L),hid=new Set();fl.forEach(f=>hid.add(f.c));if(dr)dr.cards.forEach(x=>hid.add(x));
 /* Stapel */
 if(stock.length){card(L.xs[0]+1.5,L.topY+1.5,L,-1,{sh:0});card(L.xs[0],L.topY,L,-1);rrs(L.xs[0]+cw/2-13,L.topY+ch-21,26,16,8,'rgba(5,20,40,.8)');tx(String(stock.length),L.xs[0]+cw/2,L.topY+ch-8,12,'#fff','800')}
 else{slot(L.xs[0],L.topY,L);const rec=waste.length&&passes<MAXP;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();if(rec){c.arc(L.xs[0]+cw/2,L.topY+ch/2,cw*.2,.5,5.4);c.stroke()}else{const x=L.xs[0]+cw/2,y=L.topY+ch/2,r=cw*.15;c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x+r,y-r);c.lineTo(x-r,y+r);c.stroke()}}
 /* Ablage */
 slot(L.xs[1],L.topY,L);
 waste.slice(-4).forEach(id=>{if(hid.has(id))return;const p=P.get(id);card(p.x,p.y,L,id)});
 for(let k=0;k<4;k++){slot(L.xs[3+k],L.topY,L,'A');const pile=found[k];for(let j=pile.length-1;j>=0;j--){if(!hid.has(pile[j])){card(L.xs[3+k],L.topY,L,pile[j]);break}}}
 /* Tableau */
 for(let i=0;i<7;i++){const col=tab[i];if(!col.length)slot(L.xs[i],L.tabY,L,'K');
  col.forEach(q=>{if(hid.has(q.c))return;const p=P.get(q.c),ft=flips[q.c];let id=q.u?q.c:-1,sx=1;if(ft!=null){const t=ft/.26;if(t<.5){id=-1;sx=1-2*t}else sx=2*t-1}card(p.x,p.y,L,id,null,sx)})}
 /* Tipp */
 if(hint){const a=.6+.4*Math.sin(tm*10+now()/90);c.globalAlpha=a;
  if(hint.stock)rrs(L.xs[0]-3,L.topY-3,cw+6,ch+6,cw*.1,'rgba(255,209,102,.2)','#ffd166',3);
  else{const p=P.get(hint.c);if(p){let h2=ch;if(hint.n>1){const col=tab.find(cl=>cl.some(q=>q.c==hint.c)),lp=P.get(col[col.length-1].c);h2=lp.y-p.y+ch}rrs(p.x-3,p.y-3,cw+6,h2+6,cw*.1,0,'#ffd166',3)}
   const d=hint.dst;let dx,dy;if(d.t=='found'){dx=L.xs[3+d.i];dy=L.topY}else if(tab[d.i].length){const q=P.get(tab[d.i][tab[d.i].length-1].c);dx=q.x;dy=q.y}else{dx=L.xs[d.i];dy=L.tabY}
   rrs(dx-3,dy-3,cw+6,ch+6,cw*.1,'rgba(255,209,102,.2)','#ffd166',3)}
  c.globalAlpha=1}
 /* Flüge */
 for(const f of fl){if(f.t<0)continue;const tg=P.get(f.c);if(!tg)continue;const e=1-Math.pow(1-Math.min(1,f.t/f.dur),3);card(f.x0+(tg.x-f.x0)*e,f.y0+(tg.y-f.y0)*e,L,tg.u?f.c:-1)}
 /* gezogene Karten */
 if(dr)dr.cards.forEach((id,k)=>card(dr.x-dr.ox,dr.y-dr.oy+k*dr.sp,L,id));
 /* Gewinn-Kaskade */
 cas.forEach(q=>card(q.x,q.y,L,q.c,{sh:0}));
 /* Meldung */
 if(msg){const a=Math.min(1,msg.t*2),w=L.por?300:196,x=L.por?L.PW/2:685,y=L.por?L.PH-84:236;c.globalAlpha=a;rrs(x-w/2,y-20,w,36,18,'rgba(5,30,22,.88)','rgba(255,255,255,.3)',1.5);tx(msg.txt,x,y+4,L.por?16:14,'#fff','700');c.globalAlpha=1}
 c.restore()}
return api;
};
ICON.solitaire=GI(`<rect x="7" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(-9 18 24)"/><rect x="18" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(8 29 24)"/><text x="29" y="31" font-size="17" text-anchor="middle" fill="#d23c3c" transform="rotate(8 29 24)">♥</text><text x="17" y="30" font-size="15" text-anchor="middle" fill="#222" transform="rotate(-9 18 24)">♠</text>`);
RULES.solitaire='Klassisches Klondike mit 52 Karten. Ziel: alle Karten nach Farbe vom Ass bis zum König auf die vier Ablagen oben rechts legen. Im Tableau legst du Karten abwechselnd rot und schwarz absteigend übereinander (z. B. rote 6 auf schwarze 7); mehrere Karten einer Reihe lassen sich zusammen verschieben. Auf leere Spalten darf nur ein König. Der Stapel oben links gibt Karten in die Ablage, bei Einfach eine, sonst drei auf einmal. Ist er leer, tippst du ihn an und mischst die Ablage neu (auf Schwer nur zweimal). Tippen auf eine Karte schickt sie automatisch auf die Ablage oder in eine passende Spalte, Ziehen setzt sie gezielt. Zurück kostet 10 Punkte. Punkte gibt es für Ablegen und Aufdecken, wer gewinnt, bekommt einen Zeitbonus. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'solitaire',soloOnly:true,solo:true,n:'Solitär',ic:'♠',d:'Klassisches Klondike mit den bekannten Karten: aufdecken, sortieren, alle 52 ablegen.',cat:'Karten',sub:'Solo · Klondike · Highscore',mk:solitaire,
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
function loop(t){requestAnimationFrame(loop);if(!cur)return;const dt=Math.min(Math.max((t-last)/1000||.016,.001),.033);last=t;if(!over&&!idle&&!document.hidden&&!window.FriendRanks?.isOpen()){cur.update(dt);adTick(dt)}
PA.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});PA=PA.filter(p=>p.l>0);const tw=turnW();if(tw!==TBw){TBw=tw;pageTurn(tw);ON&&ON.role==0&&ON.send&&ON.send({tw})}cur.draw();for(const p of PA){c.globalAlpha=Math.min(1,p.l*2);circ(p.x,p.y,4,p.c)}c.globalAlpha=1;if(gdef.id!=='fabrik'&&gdef.id!=='pulsecircuit')paintGameWorld(gdef.id,cv,cur.worldVariant)}
const cs=()=>{if(!cup){$('#cs').textContent='';return}const v=cup.i+(over?0:1);$('#cs').textContent=`Cup · Spiel ${v}${v<=cup.n?'/'+cup.n:''} · ${cup.w[0]} : ${cup.w[1]}`};
const cupAll=()=>GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.localOnly&&!g.boardDuel&&!g.endless).map(g=>g.id),newCup=(pool,n)=>({n,i:0,w:[0,0],pool:pool.length?pool:cupAll(),bag:[],last:null});
function cupNext(){const c=cup;if(!c.bag.length){const b=c.pool.slice().sort(()=>Math.random()-.5);if(b.length>1&&b[b.length-1]==c.last){const t=b[0];b[0]=b[b.length-1];b[b.length-1]=t}c.bag=b}c.last=c.bag.pop();return c.last}
const cupInfo=()=>'Cup: '+S.t+' zufällige Spiele, jederzeit beendbar · Haken wählt die Spiele ('+sel.size+')';
let factoryPreviewEnabled=false;
function start(id,sk,{preview=false,mode}={}){if(window.LazyGames.has(id)&&!window.LazyGames.ready(id)){if(preview)return;const ticket=++window.LazyGames.ticket;toast('Spiel wird geladen …');return window.LazyGames.load(id).then(()=>{if(ticket===window.LazyGames.ticket&&$('#menu').style.display!=='none')return start(id,sk,{preview,mode})}).catch(()=>toast('Spiel konnte nicht geladen werden. Bitte erneut versuchen.'))}window.LazyGames.ticket++;if(!preview&&['trafficcontrol','precisionparking','puzzleatlas','driftduell','driftrace','garagerepublic','spot','pulsecircuit'].includes(id)&&(window.GameSaves?.loading||window.GameSaves?.ownerReady===false)){toast('Spielstand wird geladen oder Kontowechsel ist noch nicht sicher abgeschlossen.');return}gdef=GAMES.find(g=>g.id==id);AD.lo=0;if(gdef.soloOnly&&!ON&&!cup){if(S.cpu!==2&&soloBack===null)soloBack=S.cpu;S.cpu=2}if(S.cpu===2&&(!gdef.solo||cup))S.cpu=1;clearInput();if(!ON)n1=S.cpu===1&&typeof OL!='undefined'&&OL.name?OL.name:'Spieler 1';S.rec=[id,...S.rec.filter(x=>x!=id)].slice(0,4);save();window.RX='';over=0;PA=[];TBw=-1;if(!ON)$('#ov').style.display='none';setView();
cur=id==='driftduell'&&mode==='race'?makeDriftRace():id==='fabrik'&&preview&&factoryPreviewEnabled?gdef.mk({preview:true}):gdef.mk();
$('#menu').style.display='none';$('#game').style.display='block';fsOn();setView();$('#gt').textContent=gdef.n;$('#fr-game-btn').hidden=!!ON||!window.FriendRanks?.eligible(id)||id==='fabrik';$('#hint').textContent=gdef.h+(isSolo()?' · Solo: spiele auf Highscore':S.cpu?' (gegen Computer: du bist Spieler 1)':'');cs();intro();olUpdateGame();if(sk)go()}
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
function toMenu(){window.FriendRanks?.close();clearInput();if(ON&&ON.leave){ON.leave();return}$('#ov').style.display='none';fsOff();if(cur&&cur.leave)cur.leave();cur=null;window.GameSaves?.schedule();olUpdateGame();TBw=9;pageTurn(9);setView(1);cup=null;$('#game').style.display='none';$('#menu').style.display='block';if(soloBack!==null){S.cpu=soloBack;soloBack=null;save()}menu();const y=MENUY,go=()=>{try{window.scrollTo(0,y)}catch(e){}};go();requestAnimationFrame(go);setTimeout(go,120)}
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
  {id:'viergewinnt',engine:VierGewinnt,n:'Vier gewinnt',ic:'🟡',d:'Lass Steine fallen und bring vier in eine Reihe.',
    rules:'Wählt abwechselnd eine Spalte. Der Stein fällt nach unten. Vier eigene Steine waagerecht, senkrecht oder diagonal gewinnen. Ist das Brett voll, endet die Partie unentschieden.',
    h:'Spalte antippen · 1–7 · oder Pfeiltasten und Enter'},
  {id:'schiffeversenken',engine:SchiffeVersenken,n:'Schiffe versenken',ic:'⚓',d:'Verstecke deine Flotte und finde die fünf Schiffe deines Gegners.',
    rules:'Platziere fünf Schiffe waagerecht oder senkrecht. Bis zur Bestätigung kannst du jedes Schiff ziehen und drehen. Wähle im Gefecht erst ein Zielfeld und bestätige den Schuss. Lies den gegnerischen Trefferbericht, bevor du neu zielst. Wer die gegnerische Flotte zuerst versenkt, gewinnt.',
    h:'Aufstellung: ziehen · R drehen · F bereit. Gefecht: Zielfeld antippen oder mit Enter wählen · F feuern.'}
];
for(const game of newDuels){
  RULES[game.id]=game.rules;
  GAMES.push({...game,cat:'Strategie',boardDuel:true,sub:'2 Spieler · Computer · Online',mk:()=>makeNewDuel(game.engine)});
}

GAMES.push({id:'puzzleatlas',n:'Puzzle Atlas',ic:'✷',cat:'Puzzle',
  d:'Erkundet gemeinsam 384 unterschiedliche Rätselräume pro Expedition. Findet Hinweise und versteckte Gegenstände für euren Partner.',
  cover:PuzzleAtlas.cover,sub:'Online-Koop · 2 Spieler · 12 Gebiete',search:'karte rätsel hinweise logik escape room koop',
  solo:false,localOnly:true,campaign:true,h:'Wähle einen Freund und eine gemeinsame Expedition. Hinweise tauscht ihr im Partnerchat aus.',
  mk:()=>AtlasCoop.create({stage:document.querySelector('#game .stage'),sound:snd,account:()=>OL.me&&OL.db&&OL.auth?.currentUser?.uid===OL.me?{uid:OL.me,db:OL.db,friends:Object.keys(OL.F).filter(olAllowed).map(uid=>({uid,name:olNameOf(uid)}))}:null,openChat:uid=>window.directChat?.open(uid),login:()=>olOpen()})});

for(const game of [
  {id:'trafficcontrol',engine:()=>TrafficControl,n:'Traffic Control',ic:'🚦',cat:'Strategie',
    d:'Regle den Verkehr in acht Stadtteilen, verhindere Rückstau und lass Rettungswagen durch.',h:'Kreuzung antippen oder 1–6 · X Zeitraffer · P Pause · R Neustart · L Levelwahl'},
  {id:'precisionparking',engine:()=>PrecisionParking,n:'Precision Parking',ic:'🅿️',cat:'Geschick',
    d:'24 Parkkurse mit je einem eigenen Fahrzeug. Fahre Formelwagen, Linienbus, Gabelstapler und mehr durch Boxengassen, Baustellen und enge Zufahrten.',h:'WASD oder Pfeile · Leertaste bremst · C für langsames Rangieren · Kettenbagger: im Stand lenken · R Neustart'}
]) GAMES.push({...game,solo:true,soloOnly:true,localOnly:true,campaign:true,sub:'Solo · Levelkampagne',
  mk:()=>game.engine().create({ctx:c,settings:S,save,sound:snd,keys:()=>K,pointerActive:id=>!!PT[id],preview:!!window.NOFIN})});

GAMES.push({id:'garagerepublic',n:'Garage Republic',ic:'🔧',cat:'Geschick',
  d:'Baue deine Werkstatt auf, montiere deine Upgrades von Hand und fahre aus dem Cockpit gegen Bots oder online.',
  cover:GarageRepublicArt.cover,sub:'Solo-Karriere · Online-Showgaragen',search:'autos tuning garage motorsport rennen rallye schlagschrauber',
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
    db:()=>OL.db,session:LUN,cleanup:luCleanup,code:luCode,time:()=>olTS(),reserve:luReserve,createRoom:luCreate,copy:luCopyCode,
    blocked:uid=>!!OL.BL[uid],friends:()=>Object.keys(OL.F).filter(uid=>olAllowed(uid)).map(uid=>({uid,name:olNameOf(uid)})),invite:olWriteInvite});
}

const sel=new Set(cupAll());S.lu=S.lu||{sp:['h','c','c','c'],force:1,all:1,np:4};S.mm=S.mm||{n:3,mau:1};
function seg(id,key,o,cb){const el=$('#'+id);el.innerHTML='';o.forEach(([v,l])=>{const b=document.createElement('button');b.textContent=l;b.className=S[key]==v?'on':'';b.onclick=()=>{S[key]=v;save();(cb||menu)()};el.append(b)})}
function menu(){tabs();seg('sm','cpu',[[0,'2 Spieler'],[1,'Gegen Computer'],[2,'Solo']]);seg('sd','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']]);seg('st','t',[[3,'Ziel 3'],[5,'Ziel 5'],[7,'Ziel 7']]);
$('#bo').textContent='Ausrichtung: '+({a:'Auto',l:'Quer',p:'Hochkant'}[S.ori]||'Auto');$('#bi').textContent='Meine Seite: '+(wantPor()?(S.side?'Oben':'Unten'):(S.side?'Rechts':'Links')+' (Schach: '+(S.side?'Oben':'Unten')+')');$('#bs').textContent='Ton '+(S.snd?'an':'aus');$('#ba').textContent='Effekte '+(S.anim?'an':'aus');document.body.classList.toggle('noanim',!S.anim);
$('#cup').disabled=S.cpu===2;$('#cinfo').textContent=S.cpu===2?'Solo: Snake, Block Battle, Basketball, Sudoku und Kristallfeld mit persönlichen Highscores.':cupInfo();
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
  +spRow('Effekte','Partikel, Wackeln, Leuchten und Animationen.','anim',[[0,'Aus'],[1,'An']],['#9a9384','#2fa84f'])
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
  $('#spn').innerHTML=[['set','⚙ Einstellungen'],['ach','🏆 Erfolge '+spDone()+'/'+n]].map(([k,t])=>`<button role=tab aria-selected=${SP.tab==k} class="${SP.tab==k?'on':''}" data-t=${k}>${t}</button>`).join('');
  $('#spt').textContent=SP.tab=='set'?'Einstellungen':'Erfolge';
  const v=$('#spv');v.innerHTML=SP.tab=='set'?spSet():spAch();
  if(SP.tab=='set'){v.offsetWidth;v.querySelectorAll('.spsl[data-to]').forEach(e=>{e.style.setProperty('--i',e.dataset.to);e.style.setProperty('--c',e.dataset.cto)})}
  spBadge();
}
function spRe(ix){spRender();const b=$('#spv').querySelectorAll('button')[ix];if(b)b.focus()}
function spOpen(tab){SP.tab=tab;SP.rst=0;SP.from=document.activeElement;const e=$('#sp');e.classList.add('on');e.setAttribute('aria-hidden','false');spRender();$('#spv').scrollTop=0;$('#spx').focus()}
function spClose(){const e=$('#sp');e.classList.remove('on');e.setAttribute('aria-hidden','true');SP.rst=0;clearTimeout(SP.t);try{SP.from&&SP.from.focus()}catch(x){}}
$('#setb').onclick=()=>spOpen('set');$('#acb').onclick=()=>spOpen('ach');
$('#spx').onclick=spClose;
$('#sp').onclick=e=>{if(e.target===$('#sp'))spClose()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#sp').classList.contains('on')){e.preventDefault();spClose()}});
$('#spn').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;SP.tab=b.dataset.t;spRender();$('#spv').scrollTop=0};
$('#spv').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const ix=[...$('#spv').querySelectorAll('button')].indexOf(b);
  if(b.dataset.k){const k=b.dataset.k,v=JSON.parse(b.dataset.v);S[k]=v;save();if(k=='theme')applyTheme();if(k=='snd'&&v)snd(600,.08);menu();spRe(ix);return}
  if(b.dataset.c!==undefined){const k=b.dataset.c,i=+b.dataset.i;
    if(!colOK(i)){toast('Gesperrt – Erfolg: '+accName(PAL[i].u));return}
    if(k!='o'&&S.sk[1-k]==i){toast(PAL[i].n+' nutzt der andere Spieler schon.');return}
    if(k=='o')S.oc=i;else S.sk[+k]=i;skin();save();if(i>1)ach('color','Eigene Farbe gewählt');menu();spRe(ix);return}
  if(b.dataset.fs!==undefined){const fs=!!(document.fullscreenElement||document.webkitFullscreenElement);if((b.dataset.fs=='1')!=fs)$('#bf').click();setTimeout(()=>{if($('#sp').classList.contains('on'))spRe(ix)},350);return}
  if(b.id=='sprs'){
    if(!SP.rst){SP.rst=1;clearTimeout(SP.t);SP.t=setTimeout(()=>{SP.rst=0;if($('#sp').classList.contains('on'))spRender()},4000);spRe(ix);return}
    clearTimeout(SP.t);SP.rst=0;S.ach={};S.st={};S.pl=0;S.high={};delete S.trafficCleared;delete S.trafficStars;delete S.parkingCleared;delete S.puzzleAtlas;delete S.driftJourney;delete S.driftGhost;delete S.driftRace;delete S.garageRepublic;delete S.garageCamera;delete S.garageOpen;delete S.rc;S.stk=0;S.gw={};S.hw=0;S.sp=0;S.rec=[];S.fav=[];S.sk=[0,0];S.ar={};S.am={};delete S.ag;S.ucol=[];S.oc=0;S.prs=Date.now();try{if(typeof OL!='undefined'&&OL.me&&OL.db)OL.db.ref('users/'+OL.me+'/ad').remove().catch(()=>{})}catch(e){}save();try{progPush(1)}catch(e){}skin();menu();spRe(ix);toast('Fortschritt zurückgesetzt');
  }
};

{let dg=null;
$('#spv').addEventListener('pointerdown',e=>{const t=e.target.closest('.spsl');dg=t?{t,x:e.clientX,m:0,i:null}:null});
addEventListener('pointermove',e=>{if(!dg)return;if(Math.abs(e.clientX-dg.x)>6)dg.m=1;if(!dg.m)return;const r=dg.t.getBoundingClientRect(),n=+getComputedStyle(dg.t).getPropertyValue('--n');dg.i=Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n)));dg.t.style.setProperty('--i',dg.i)});
addEventListener('pointerup',()=>{const d=dg;dg=null;if(d&&d.m&&d.i!=null){const b=d.t.querySelectorAll('button')[d.i];setTimeout(()=>b&&b.click(),0)}});
}
{const _m=menu;menu=function(){_m();spBadge()}}
/* Vorschaubilder (WebP, eingebettet) */
const PV=new Set(["blocks","chess","clash","curling","elf","hockey","ice","ludo","memory","micro","mini","pong","pool","racing","react","snakes","spinner","sumo","target","tennis","ttt","tug","volley"]);
applyTheme();skin();thumbs();menu();requestAnimationFrame(loop);
