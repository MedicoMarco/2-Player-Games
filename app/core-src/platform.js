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
