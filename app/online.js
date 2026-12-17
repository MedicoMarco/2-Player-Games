
/* ===== Online-Modus: Konto, Freunde, Herausfordern (Firebase) + Spiel per WebRTC =====
   Einrichtung: siehe ONLINE-SETUP.md. Ohne diese Werte bleibt der Online-Modus aus,
   alle Offline-Spiele funktionieren ganz normal weiter. */
const OL_CONFIG={
  apiKey:"AIzaSyAxc-cOxcn5cz18KVpnmby3znZgkTGQ8oc",
  authDomain:"play2gether-c4e05.firebaseapp.com",
  databaseURL:"https://play2gether-c4e05-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:"play2gether-c4e05",
  appId:"1:793044718330:web:78d2fa5447245265e06f43"
};
/* STUN reicht für die meisten Netze. Streng gesicherte Netze brauchen zusätzlich einen TURN-Server:
   {urls:'turn:DEIN-SERVER:443',username:'...',credential:'...'} */
const OL_ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
// The new SDK is opt-in until real-device verification; remove the URL parameter to restore the baseline.
const OL_BASE_SDK='10.12.2',OL_RECOVERY_SDK='13.4.0';
const OL_SDK=typeof location!=='undefined'&&typeof URLSearchParams!=='undefined'&&new URLSearchParams(location.search).get('firebase-recovery')==='1'?OL_RECOVERY_SDK:OL_BASE_SDK;
const OL={db:null,auth:null,me:null,name:'',stats:{},P:{},F:{},BL:{},blocksReady:false,RQ:{},INV:{},U:{},tab:'on',view:'main',err:'',busy:0,sent:{},loading:null,hooked:0,unl:null,seen:{},out:null,sess:null,pick:null};
const olEsc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const olOK=()=>!!(OL_CONFIG.apiKey&&OL_CONFIG.databaseURL);
const olTS=()=>firebase.database.ServerValue.TIMESTAMP;
const olMail=n=>n.toLowerCase()+'@spieler.2pg.invalid';
const olNameOf=u=>(OL.P[u]&&OL.P[u].name)||(OL.directory?.[u]?.name)||(OL.U[u]&&OL.U[u].name)||(OL.RQ[u]&&OL.RQ[u].name)||(OL.BL[u]&&OL.BL[u].name)||'…';
const olGameName=id=>{if(id=='cup')return'Cup (zufällige Spiele)';if(id==='driftrace')return'Drift Duell · Race';const g=GAMES.find(x=>x.id==id);return g?g.n:id};

/* ---- Fortschritt im Konto (users/<uid>/progress) ----
   Erfolge, Siege/Niederlagen, Highscores, Zähler, Favoriten, Farben und einige Einstellungen liegen im Konto.
   Beim Anmelden wird mit dem Gerät zusammengeführt (nichts geht verloren), danach wird bei jedem save() hochgeladen. */
const PROG_KEYS=['st','pl','ach','rc','high','stk','gw','hw','sp','ucol','sk','oc','fav','rec'],PREF_KEYS=['snd','anim','theme','d','t'];
var progT=0,progW=0,progState=null;
const progOut=()=>{const o={ts:Date.now(),rs:S.prs||0},source={...S,...(globalThis.PlatformDashboard?.globalPrefs?.()||{})};for(const k of PROG_KEYS.concat(PREF_KEYS))if(source[k]!==undefined&&source[k]!==null)o[k]=source[k];return JSON.parse(JSON.stringify(o))};
/* Compare canonical RTDB values, ignoring timestamps and absent empty nodes. */
function progValue(v){
 if(v==null)return null;
 if(typeof v!=='object')return v;
 const entries=Object.keys(v).sort().map(k=>[k,progValue(v[k])]).filter(([,x])=>x!==null);
 return entries.length?Object.fromEntries(entries):null;
}
const progSame=(a,b)=>JSON.stringify(progValue(a))===JSON.stringify(progValue(b));
function progDelta(previous,next){
 const out={};
 for(const k of ['rs',...PROG_KEYS,...PREF_KEYS]){
  const a=previous?.[k],b=next[k];
  if(progSame(a,b))continue;
  if(['st','ach','high','gw'].includes(k)){
   for(const id of Object.keys(b||{}))if(!progSame(a?.[id],b[id]))out[k+'/'+id]=b[id];
  }else out[k]=b??null;
 }
 if(Object.keys(out).length)out.ts=next.ts;
 return out;
}
// Keep the existing public progress path/schema. Transactions re-evaluate against
// the latest server value, rather than blindly replacing individual stale records.
const progNum=v=>Number.isFinite(v)&&v>=0?v:0;
const progArr=v=>Array.isArray(v)?v:v&&typeof v==='object'?Object.values(v):[];
const progEqual=(a,b)=>['rs',...PROG_KEYS,...PREF_KEYS].every(k=>progSame(a?.[k],b?.[k]));
function progCompose(remote,local,baseline){
 const a=remote&&typeof remote==='object'?remote:{},b=local||{},out={};
 const ar=progNum(a.rs),br=progNum(b.rs);
 // Reset generations are fences: a stale device must never resurrect old records.
 const source=ar>br?a:br>ar?b:!remote?b:null;
 if(source){for(const k of PROG_KEYS.concat(PREF_KEYS))if(source[k]!=null)out[k]=source[k];return {...out,rs:Math.max(ar,br),ts:progNum(source.ts)||Date.now()}}
 const maximum=(x,y)=>Math.max(progNum(x),progNum(y));
 const minimum=(x,y)=>progNum(x)&&progNum(y)?Math.min(x,y):maximum(x,y);
 const maps=(x,y,merge)=>Object.fromEntries([...new Set([...Object.keys(x||{}),...Object.keys(y||{})])].sort().map(k=>[k,merge(x?.[k],y?.[k])]));
 for(const k of ['pl','sp','hw','stk'])if(a[k]!=null||b[k]!=null)out[k]=maximum(a[k],b[k]);
 if(a.rc||b.rc)out.rc=minimum(a.rc,b.rc);
 for(const k of ['high','ach','gw','st']){
  if(a[k]==null&&b[k]==null)continue;
  const merge=k==='high'?maximum:k==='st'?(x,y)=>[maximum(x?.[0],y?.[0]),maximum(x?.[1],y?.[1])]:(x,y)=>x||y?1:0;
  out[k]=maps(a[k],b[k],merge);
 }
 if(a.ucol!=null||b.ucol!=null)out.ucol=[...new Set([...progArr(a.ucol),...progArr(b.ucol)].filter(Number.isFinite))].sort((x,y)=>x-y);
 // Only a deliberate change since the local baseline can replace a mutable field.
 // Unchanged preferences must not overwrite edits from another device.
 for(const k of ['sk','oc','fav','rec',...PREF_KEYS]){
  const changed=!progSame(b[k],baseline?.[k]);
  const v=changed?b[k]:Object.hasOwn(a,k)?a[k]:['fav','rec'].includes(k)?[]:b[k];
  if(v!=null)out[k]=v;
 }
 return {...out,rs:br,ts:Math.max(progNum(a.ts),progNum(b.ts),1)};
}
function progIsActive(state){return progState===state&&OL.me===state.uid&&OL.pready&&!OL.deleting}
function progCanApply(){return typeof cur==='undefined'||!cur}
function progApplyIncoming(state,remote,base){
 if(!progIsActive(state)||!progCanApply()||!remote)return;
 const local=progOut(),merged=progCompose(remote,local,base);
 if(progNum(remote.rs)>progNum(local.rs))progReset();
 S.prs=merged.rs;S.puid=state.uid;
 for(const k of PROG_KEYS.concat(PREF_KEYS)){
  if(Object.hasOwn(merged,k))S[k]=merged[k];
  else if(['rc'].includes(k))delete S[k];
 }
 // RTDB can return sparse arrays as objects. Normalise list-shaped settings.
 for(const k of ['ucol','fav','rec','sk'])if(S[k]&&!Array.isArray(S[k]))S[k]=progArr(S[k]);
 if(!progEqual(local,progOut())){
  try{(globalThis.P2GStorage||localStorage).setItem('2pg',JSON.stringify(S))}catch(_){}
  try{applyTheme();skin();menu()}catch(_){}
 }
}
function progStop(){
 clearTimeout(progT);progT=0;
 const old=progState;progState=null;
 if(old?.watch)try{old.ref.off('value',old.watch)}catch(_){}
}
function progWatch(state){
 if(typeof state.ref.on!=='function')return;
 state.watch=snapshot=>{
  if(!progIsActive(state))return;
  const value=snapshot.val();
  if(!value||progEqual(value,state.ack)&&!state.incoming)return;
  state.incoming=value;
  if(progCanApply())progPush();
 };
 state.ref.on('value',state.watch,()=>{});
}
function progPush(now){
 if(typeof OL==='undefined'||!OL.me||!OL.db||!OL.pready||OL.deleting)return;
 clearTimeout(progT);
 const state=progState;if(!state||!progIsActive(state))return;
 const go=()=>{
  progT=0;if(!progIsActive(state))return;
  if(state.busy){state.again=true;return}
  if(state.incoming&&progCanApply()){
   const remote=state.incoming;state.incoming=null;
   progApplyIncoming(state,remote,state.base??state.ack);
   state.ack=remote;state.base=remote;
  }
  const data=progOut(),base=state.base??state.ack;
  if(!progCanApply()&&state.incoming&&progNum(state.incoming.rs)>data.rs)return;
  if(state.ack?.ts&&progEqual(data,progCanApply()?state.ack:base)){globalThis.PlatformDashboard?.syncProfileStats?.();return}
  state.busy=true;state.again=false;
  const ref=state.ref||OL.db.ref('users/'+state.uid+'/progress');
  const before=state.incoming;
  Promise.resolve().then(()=>ref.transaction(current=>{
   if(!progIsActive(state))return;
   const next=progCompose(current,data,base);
   if(current&&progEqual(current,next))return;
   next.ts=Math.max(Date.now(),progNum(current?.ts)+1);
   return next;
  },undefined,false)).then(result=>{
   if(!progIsActive(state))return;
   const confirmed=result?.snapshot?.val();
   if(!confirmed)return;
   state.ack=confirmed;state.base=data;progW=0;
   // A summary write must never block or roll back the existing progress transaction.
   try{globalThis.PlatformDashboard?.syncProfileStats?.()}catch(_){}
   // If a newer live event arrived during the transaction, retain it for the next pass.
   const queued=state.incoming;
   state.incoming=queued&&queued!==before&&(progNum(queued.rs)>progNum(confirmed.rs)||progNum(queued.rs)===progNum(confirmed.rs)&&progNum(queued.ts)>progNum(confirmed.ts))?queued:confirmed;
   if(progCanApply()){
    const incoming=state.incoming;state.incoming=null;
    progApplyIncoming(state,incoming,data);state.ack=incoming;state.base=incoming;
    if(!progEqual(progOut(),state.ack))state.again=true;
   }
  },e=>{
   if(progIsActive(state)&&!progW){progW=1;toast(/PERMISSION/i.test(String(e&&(e.code||e.message)))?'Konto-Speicherung: Zugriff verweigert – bitte die Datenbank-Regeln prüfen.':'Konto-Speicherung fehlgeschlagen – lokaler Stand bleibt erhalten.')}
  }).finally(()=>{
   state.busy=false;
   if(progIsActive(state)&&state.again)progPush(1);
  });
 };
 if(now)go();else progT=setTimeout(go,1500);
}
addEventListener('visibilitychange',()=>{if(document.hidden&&progT)progPush(1)});
addEventListener('pagehide',()=>{if(progT)progPush(1)});
function progReset(){S.st={};S.pl=0;S.ach={};S.high={};delete S.rc;S.stk=0;S.gw={};S.hw=0;S.sp=0;S.ucol=[];S.sk=[0,0];S.oc=0;S.fav=[];S.rec=[]}
/* Konto-Stand c (oder null) mit lokalem Stand zusammenführen. Gehört der lokale Stand einem anderen Konto oder wurde der Fortschritt zurückgesetzt, gilt der Konto-Stand. */
function progMerge(c){
  c=c&&typeof c=='object'?c:{};
  const nu=v=>Number.isFinite(+v)?+v:0,mx=(a,b)=>Math.max(nu(a),nu(b)),arr=v=>Array.isArray(v)?v:v&&typeof v=='object'?Object.values(v):[];
  if(S.puid&&S.puid!==OL.me){progReset();S.prs=0}
  if(nu(c.rs)>nu(S.prs))progReset();
  if(nu(S.prs)>nu(c.rs)){S.puid=OL.me;try{(globalThis.P2GStorage||localStorage).setItem('2pg',JSON.stringify(S))}catch(_){}return}
  S.prs=mx(S.prs,c.rs);
  S.ach=S.ach||{};for(const k in (c.ach||{}))if(c.ach[k])S.ach[k]=1;
  S.st=S.st||{};for(const g in (c.st||{})){const a=S.st[g]||[0,0],b=c.st[g]||[];S.st[g]=[mx(a[0],b[0]),mx(a[1],b[1])]}
  S.pl=mx(S.pl,c.pl);S.sp=mx(S.sp,c.sp);S.hw=mx(S.hw,c.hw);S.stk=mx(S.stk,c.stk);
  if(nu(c.rc)>0&&(!S.rc||nu(c.rc)<S.rc))S.rc=nu(c.rc);
  S.high=S.high||{};for(const k in (c.high||{}))S.high[k]=mx(S.high[k],c.high[k]);
  S.gw=S.gw||{};for(const k in (c.gw||{}))if(c.gw[k])S.gw[k]=1;
  S.ucol=[...new Set([...arr(S.ucol),...arr(c.ucol)].map(nu))];
  S.fav=catalogIds([...arr(S.fav),...arr(c.fav)]);
  S.rec=catalogIds([...arr(S.rec),...arr(c.rec)]).slice(0,12);
  /* gewählte Farben und Einstellungen: Konto-Wert hat Vorrang, sonst bleibt der lokale */
  const ck=arr(c.sk);if(ck.length==2)S.sk=[nu(ck[0]),nu(ck[1])];
  if(c.oc!=null)S.oc=nu(c.oc);
  for(const k of PREF_KEYS)if(c[k]!==undefined&&c[k]!==null)S[k]=c[k];
  S.puid=OL.me;
  try{(globalThis.P2GStorage||localStorage).setItem('2pg',JSON.stringify(S))}catch(e){}
  try{applyTheme();skin();menu()}catch(e){}
}

// Firebase RTDB caches its redirect host and transport hint in DOM storage.
// If the origin quota is exhausted, a failed cache write must not interrupt
// the database handshake. Only these two disposable metadata keys are optional.
function olInstallStorageQuotaGuard(){
 if(OL.storageQuotaGuard)return;
 try{
  const storage=window.localStorage,proto=Object.getPrototypeOf(storage),original=proto.setItem;
  const hostKey='firebase:host:'+new URL(OL_CONFIG.databaseURL).hostname.toLowerCase();
  const isMetadata=key=>key===hostKey||key==='firebase:previous_websocket_failure';
  const isQuota=e=>e?.name==='QuotaExceededError'||e?.name==='NS_ERROR_DOM_QUOTA_REACHED'||e?.code===22||e?.code===1014;
  const wrapped=function(key,value){
   try{return original.call(this,key,value)}
   catch(error){
    if(this!==storage||!isMetadata(String(key))||!isQuota(error))throw error;
    OL.storageQuotaHit=true;
    // Remove only the stale connection hint, never a save or credential.
    // Retry once: the previous value may have used the remaining capacity.
    try{storage.removeItem(key);return original.call(this,key,value)}
    catch(second){if(!isQuota(second))throw second}
    // RTDB already maintains the active redirect host in memory.
    console.warn('Firebase connection metadata could not be cached: browser storage full.');
    if(typeof olDiag!=='undefined'&&olDiag)olDiagSet(olDiag,'storage','voll – Firebase-Verbindung ohne Cache');
   }
  };
  proto.setItem=wrapped;
  OL.storageQuotaGuard=proto.setItem===wrapped;
 }catch(error){console.warn('Firebase storage guard unavailable',error?.name||'error')}
}

function olLoad(){
  olInstallStorageQuotaGuard();
  if(OL.loading)return OL.loading;
  OL.loading=new Promise((res,rej)=>{
    if(!olOK())return rej(new Error('cfg'));
    const add=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.append(s)});
    const base='https://www.gstatic.com/firebasejs/'+OL_SDK+'/firebase-';
    (window.firebase?Promise.resolve():add(base+'app-compat.js'))
      .then(async()=>{
        if(!firebase.apps.length)firebase.initializeApp(OL_CONFIG);
        // Initialize App Check before Auth, Database and Functions are instantiated.
        try{
          if(!firebase.appCheck)await add(base+'app-check-compat.js');
          if(!OL.appCheck){const check=firebase.appCheck();check.activate(new firebase.appCheck.ReCaptchaEnterpriseProvider('6LecSkEuAAAAAF4-iz37-Po_I7o5r4N-rGQyTR4_'),true);OL.appCheck=check;}
        }catch(error){OL.appCheckInitError=String(error?.code||error?.name||'initialization-error');console.warn('App Check initialization failed',OL.appCheckInitError);}
        await Promise.all(['auth','database','functions'].filter(service=>!firebase[service]).map(service=>add(base+service+'-compat.js')));
        OL.auth=firebase.auth();OL.db=firebase.database();
        // User-selected transport fallback, scoped to this browser tab.
        try{if(sessionStorage.getItem('2pg-db-transport')==='polling'){
          if(typeof OL.db.INTERNAL?.forceLongPolling==='function'){OL.db.INTERNAL.forceLongPolling();OL.transport='polling'}
          else OL.transport='polling-unsupported';
        }}catch(e){OL.transport='polling-unsupported'}
        res();
      })
      .catch(rej)
  }).catch(e=>{OL.loading=null;throw e});
  return OL.loading;
}

async function olInit(){
  try{await olLoad()}catch(e){OL.err=e.message=='cfg'?'cfg':'net';olRender();return false}
  OL.err='';
  if(!OL.hooked){OL.hooked=1;OL.auth.onAuthStateChanged(u=>{if(OL.reg||OL.deleting)return;u?olIn(u):olGone()})}
  olRender();return true;
}

// Keep failed profile reads distinct from a genuinely empty account.
let olProfileTask=null,olProfileRetry=null,olProfileAttempts=0,olProfileEpoch=0;
let olDiag=null,olDisconnectedFailures=0;
const olDiagLabels={sdk:'Firebase SDK',browser:'Browser-Netzwerk',websocket:'WebSocket-Unterstützung',connection:'Firebase-Verbindung',appCheck:'App-Check-Token',name:'Benutzername',stats:'Statistik',ad:'Bot-Anpassung',progress:'Kontofortschritt',blocked:'Blockierliste',saves:'Cloud-Spielstände',session:'Sitzungserneuerung',policy:'Browser-Sicherheitsrichtlinie',storage:'Browserspeicher'};
function olDiagCode(error){
  const code=String(error?.code||error?.name||'unknown');
  return /^[a-z0-9_./-]{1,100}$/i.test(code)?code:'unknown';
}
function olDiagText(){
  if(!olDiag)return '';
  return Object.entries(olDiagLabels).map(([key,label])=>label+': '+(olDiag.rows[key]||'ausstehend')).join('\n');
}
function olDiagSet(diag,key,value){
  if(olDiag!==diag||diag.closed)return;
  diag.rows[key]=value;
  const target=document.getElementById('ol-diagnostic');
  if(target)target.textContent=olDiagText();
}
function olDiagStop(){
  if(!olDiag)return;
  olDiag.closed=true;
  for(const stop of [...olDiag.stops])stop();
  olDiag.stops.clear();olDiag=null;
}
// Repair only this application's cached resources. Never clear localStorage,
// IndexedDB, cookies, authentication, or game save data.
let olRepairBusy=false,olRepairError='';
async function olRepairApp(){
  if(olRepairBusy||!OL.profileState||OL.sess||OL.out||cur)return;
  olRepairBusy=true;olRepairError='';olRender();
  try{
    if(navigator.serviceWorker){
      const workerURL=new URL('service-worker.js',document.baseURI).href;
      const registration=await navigator.serviceWorker.getRegistration(document.baseURI);
      if(registration&&[registration.active,registration.waiting,registration.installing].some(w=>w?.scriptURL===workerURL)){
        // Update rather than unregister: preserves existing push subscriptions.
        await registration.update();
      }
    }
    if(typeof caches!=='undefined'){
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>/^play2gether-pwa-/.test(k)).map(k=>caches.delete(k)));
    }
    location.reload();
  }catch(error){olRepairError='App-Cache konnte nicht vollständig repariert werden ('+olDiagCode(error)+').';olRepairBusy=false;olRender()}
}
function olSwitchTransport(){
  if(!OL.profileState||OL.sess||OL.out||cur)return;
  try{
    if(OL.transport==='polling'||OL.transport==='polling-unsupported')sessionStorage.removeItem('2pg-db-transport');
    else sessionStorage.setItem('2pg-db-transport','polling');
    location.reload();
  }catch(error){olRepairError='Verbindungsmodus konnte nicht geändert werden ('+olDiagCode(error)+').';olRender()}
}
// RTDB remembers redirected hosts and transport failures independently of HTTP cache.
// Never reset account storage or reload an active game. The automatic marker must
// survive navigation; if sessionStorage is unavailable, only manual repair is allowed.
const OL_AUTO_REPAIR_KEY='2pg-firebase-auto-repair-v2';
function olRepairUsed(){
  try{return sessionStorage.getItem(OL_AUTO_REPAIR_KEY)==='1'}catch(_){return true}
}
function olResetConnectionMetadata(automatic=false){
  if(!OL.profileState||OL.sess||OL.out||cur||ON||OL.deleting||olRepairBusy||olSessionRepairBusy)return false;
  try{
    if(automatic){
      if(olRepairUsed())return false;
      sessionStorage.setItem(OL_AUTO_REPAIR_KEY,'1');
      if(!olRepairUsed())return false;
    }else{
      // A manual reset also prevents a subsequent automatic reload in this tab.
      try{sessionStorage.setItem(OL_AUTO_REPAIR_KEY,'1')}catch(_){}
    }
    const host=new URL(OL_CONFIG.databaseURL).hostname.toLowerCase();
    const keys=['firebase:host:'+host,'firebase:previous_websocket_failure'];
    for(const storage of [localStorage,sessionStorage])for(const key of keys)storage.removeItem(key);
    if(automatic)sessionStorage.setItem('2pg-db-transport','polling');
    else sessionStorage.removeItem('2pg-db-transport');
    const url=new URL(location.href);
    url.searchParams.delete('firebase-recovery');
    location.replace(url.href);
    return true;
  }catch(e){olRepairError='Verbindungsspeicher konnte nicht zurückgesetzt werden ('+olDiagCode(e)+').';olRender();return false}
}
function olMaybeAutoRepair(error,diag){
  const failed=error?.code==='profile-timeout'&&diag?.rows?.connection==='nicht verbunden'&&
    navigator.onLine!==false&&diag.rows.appCheck?.startsWith('Token erhalten')&&
    ['name','stats','ad','progress','blocked'].every(k=>diag.rows[k]?.startsWith('Zeitüberschreitung'));
  if(!failed){olDisconnectedFailures=0;return false}
  olDisconnectedFailures=Math.min(2,olDisconnectedFailures+1);
  if(olDisconnectedFailures<1||olRepairUsed()||document.hidden||OL_SDK!==OL_BASE_SDK||OL.transport==='polling')return false;
  return olResetConnectionMetadata(true);
}
let olSessionRepairBusy=false,olSessionRepairStatus='';
function olSwitchSdk(){
  if(!OL.profileState||OL.sess||OL.out||cur)return;
  try{
    const url=new URL(location.href);
    if(OL_SDK===OL_RECOVERY_SDK)url.searchParams.delete('firebase-recovery');
    else url.searchParams.set('firebase-recovery','1');
    location.assign(url.href);
  }catch(e){olRepairError='SDK-Testmodus konnte nicht geändert werden ('+olDiagCode(e)+').';olRender()}
}
async function olRefreshSession(){
  if(olSessionRepairBusy||!OL.profileState||OL.sess||OL.out||cur)return;
  const account=OL.auth?.currentUser;
  if(!account)return;
  olSessionRepairBusy=true;olSessionRepairStatus='Token werden erneuert';olRender();
  try{
    // Do not touch stored game data, use Firebase's supported token refresh methods.
    const probes=[
      ['Anmeldung',()=>account.getIdToken(true)],
      ['App Check',()=>{if(!OL.appCheck?.getToken)throw Object.assign(new Error('app-check-unavailable'),{code:'app-check-unavailable'});return OL.appCheck.getToken(true)}]
    ];
    const results=await Promise.allSettled(probes.map(([,run])=>olReadWithTimeout(Promise.resolve().then(run))));
    if(OL.auth?.currentUser?.uid!==account.uid||!OL.profileState)return;
    const descriptions=results.map((r,i)=>probes[i][0]+': '+(r.status==='fulfilled'?'erneuert':'Fehler ('+olDiagCode(r.reason)+')'));
    olSessionRepairStatus=descriptions.join(' · ');
    // Restart the existing connection only after confirming the account is unchanged.
    if(results.every(r=>r.status==='fulfilled')){
      OL.db.goOffline();OL.db.goOnline();
      olSessionRepairStatus+=' · Datenbank neu verbunden (Versuch)';
    }
    if(olDiag)olDiagSet(olDiag,'session',olSessionRepairStatus);
    clearTimeout(olProfileRetry);olProfileRetry=null;
    if(!olProfileTask)olIn(account);
  }catch(e){olSessionRepairStatus='Sitzungserneuerung fehlgeschlagen ('+olDiagCode(e)+')'}
  finally{olSessionRepairBusy=false;olRender()}
}
function olDiagStart(){
  olDiagStop();
  const diag=olDiag={rows:{},stops:new Set(),closed:false};
  olDiagSet(diag,'sdk',OL_SDK);
  olDiagSet(diag,'session',olSessionRepairStatus||'nicht angefordert');
  olDiagSet(diag,'browser',navigator.onLine===false?'offline':'online (Browser-Angabe)');
  olDiagSet(diag,'websocket',OL.transport==='polling'?'HTTPS-Long-Polling gewählt':OL.transport==='polling-unsupported'?'Long-Polling nicht verfügbar':typeof WebSocket==='function'?'verfügbar (Transport nicht bestätigt)':'nicht verfügbar');
  olDiagSet(diag,'storage',OL.storageQuotaHit?'voll – Firebase-Verbindung ohne Cache':'wird geprüft');
  if(!OL.storageQuotaHit){
   try{
    const probe='2pg-storage-probe:'+Math.random().toString(36).slice(2);
    localStorage.setItem(probe,'x'.repeat(1024));localStorage.removeItem(probe);
    olDiagSet(diag,'storage','mindestens 1 KB frei');
   }catch(error){olDiagSet(diag,'storage',error?.name==='QuotaExceededError'?'voll – Spielstände nicht löschen':'Speicherzugriff fehlgeschlagen')}
  }
  olDiagSet(diag,'policy','kein Firebase-Skript blockiert (bisher)');
  const policy=e=>{
    try{
      const url=new URL(e.blockedURI);
      if(url.hostname.endsWith('.firebasedatabase.app')||url.hostname.endsWith('.firebaseio.com'))olDiagSet(diag,'policy','Firebase-Verbindung durch Browser-Richtlinie blockiert');
    }catch(_){}
  };
  document.addEventListener('securitypolicyviolation',policy);
  diag.stops.add(()=>document.removeEventListener('securitypolicyviolation',policy));
  const ref=OL.db.ref('.info/connected');
  const changed=s=>{olDiagSet(diag,'connection',s.val()===true?'verbunden':'nicht verbunden');if(s.val()===true)olDisconnectedFailures=0};
  const denied=e=>olDiagSet(diag,'connection','Fehler ('+olDiagCode(e)+')');
  diag.stops.add(()=>ref.off('value',changed));
  try{ref.on('value',changed,denied)}catch(e){denied(e)}
  if(!OL.appCheck?.getToken)olDiagSet(diag,'appCheck','nicht initialisiert'+(OL.appCheckInitError?' ('+olDiagCode({code:OL.appCheckInitError})+')':''));
  else{
    olDiagSet(diag,'appCheck','wird geprüft');
    olReadWithTimeout(Promise.resolve().then(()=>OL.appCheck.getToken(false))).then(result=>{
      olDiagSet(diag,'appCheck',result?.token?'Token erhalten (Serverannahme separat)':'kein Token erhalten');
    },error=>olDiagSet(diag,'appCheck',error?.code==='profile-timeout'?'Zeitüberschreitung':'Fehler ('+olDiagCode(error)+')'));
  }
  return diag;
}
function olDiagRead(diag,key,path,ms=12000){
  olDiagSet(diag,key,'wird geladen');
  return new Promise((resolve,reject)=>{
    const started=Date.now();let settled=false,timer,ref;
    const finish=(error,snapshot)=>{
      if(settled)return;settled=true;clearTimeout(timer);diag.stops.delete(cancel);
      if(ref)try{ref.off('value',changed)}catch(_){}
      if(error){olDiagSet(diag,key,(error.code==='profile-timeout'?'Zeitüberschreitung':'Fehler ('+olDiagCode(error)+')')+' · '+(Date.now()-started)+' ms');reject(error)}
      else{olDiagSet(diag,key,(snapshot.exists()?'OK':'OK (kein Eintrag)')+' · '+(Date.now()-started)+' ms');resolve(snapshot)}
    };
    const changed=s=>finish(null,s),cancel=()=>finish(Object.assign(new Error('profile-cancelled'),{code:'profile-cancelled'}));
    diag.stops.add(cancel);
    timer=setTimeout(()=>finish(Object.assign(new Error('profile-timeout'),{code:'profile-timeout'})),ms);
    try{ref=OL.db.ref(path);ref.on('value',changed,e=>finish(e))}catch(e){finish(e)}
  });
}
function olStopProfileRetry(){
  olDiagStop();clearTimeout(olProfileRetry);olProfileRetry=null;olProfileTask=null;
  olProfileAttempts=0;olDisconnectedFailures=0;olProfileEpoch++;OL.profileState='';OL.profileError='';
}
function olProfileActive(u,epoch){
  return olProfileEpoch===epoch&&OL.auth?.currentUser?.uid===u.uid&&OL.me===u.uid&&!OL.deleting;
}
function olReadWithTimeout(promise,ms=12000){
  let timer;
  return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Object.assign(new Error('profile-timeout'),{code:'profile-timeout'})),ms)})]).finally(()=>clearTimeout(timer));
}
function olProfileMessage(error){
  const code=String(error?.code||error?.message||'unknown');
  if(/permission.denied/i.test(code))return 'Datenbankzugriff verweigert (PERMISSION_DENIED). App Check oder Datenbankregeln prüfen.';
  if(code==='profile-timeout')return 'Zeitüberschreitung beim Laden des Kontos (profile-timeout).';
  if(code==='profile-missing')return 'Das Kontoprofil enthält noch keinen bestätigten Benutzernamen.';
  return 'Kontoprofil konnte nicht geladen werden ('+code.slice(0,100)+').';
}
async function olIn(u){
  if(OL.me===u.uid&&OL.unl)return;
  if(olProfileTask&&OL.me===u.uid)return olProfileTask;
  if(OL.me!==u.uid)olStopProfileRetry();
  clearTimeout(olProfileRetry);olProfileRetry=null;
  OL.me=u.uid;OL.profileState='loading';OL.profileError='';OL.blocksReady=false;
  const epoch=olProfileEpoch,diag=olDiagStart();
  olRender();
  const task=olInProfile(u,epoch,diag).catch(error=>{
    if(!olProfileActive(u,epoch))return;
    OL.profileState='error';OL.profileError=olProfileMessage(error);
    console.warn('Online account initialization failed',error?.code||error?.message);
    try{olRender()}catch(e){console.warn('Online error rendering failed',e?.message)}
    if(olMaybeAutoRepair(error,diag))return;
    const delay=Math.min(30000,3000*2**Math.min(olProfileAttempts++,4));
    olProfileRetry=setTimeout(()=>{if(olProfileActive(u,epoch)&&!OL.unl)olIn(u)},delay);
  }).finally(()=>{if(olProfileTask===task)olProfileTask=null});
  olProfileTask=task;
  return task;
}
async function olInProfile(u,epoch,diag){
  window.GameSaves?.detach();
  OL.me=u.uid;
  OL.pready=0;progStop();
  // Do not download the Factory Empire save until the game needs it.
  const readAccount=async()=>{
    const keys=['name','stats','ad','progress','blocked'];
    const results=await Promise.allSettled(keys.map(key=>olDiagRead(diag,key,key==='blocked'?'blocked/'+u.uid:'users/'+u.uid+'/'+key)));
    const failure=results.find(r=>r.status==='rejected');
    if(failure)throw failure.reason;
    return [Object.fromEntries(keys.slice(0,4).map((key,i)=>[key,results[i].value.val()])),results[4].value];
  };
  let [p,blocks]=await readAccount();
  if(!p.name){await new Promise(r=>setTimeout(r,900));if(!olProfileActive(u,epoch))return;[p,blocks]=await readAccount()}
  if(!olProfileActive(u,epoch))return;
  if(typeof p.name!=='string'||!p.name.trim())throw Object.assign(new Error('profile-missing'),{code:'profile-missing'});
  // Finish an open local game before restoring account-owned state.
  if(cur&&!ON)toMenu();
  olDiagSet(diag,'saves','wird geladen');
  try{await window.GameSaves?.attach({s:S,uid:u.uid,db:OL.db,active:()=>olProfileActive(u,epoch),notify:toast,canApply:()=>!cur,coopFriends:()=>Object.keys(OL.F).filter(uid=>OL.F[uid]&&olAllowed(uid)).map(uid=>({uid,name:olNameOf(uid)}))});olDiagSet(diag,'saves','Initialisierung beendet')}catch(e){olDiagSet(diag,'saves','Fehler ('+olDiagCode(e)+')');toast('Spielstände konnten nicht sicher dem Konto zugeordnet werden.')}
  if(!olProfileActive(u,epoch))return;
  OL.name=p.name;OL.stats=p.stats||{};
  /* Adaptive Bot-Stärke pro Spiel: Wert aus dem Account hat Vorrang, lokale Werte ohne Gegenstück werden hochgeladen */
  try{const ad=(p&&p.ad)||{};S.ar=S.ar||{};S.am=S.am||{};for(const g in ad){const q=ad[g];if(q&&Number.isFinite(q.r)){S.ar[g]=Math.max(0,Math.min(2,q.r));S.am[g]={s:adNum(q.s,.45),d:adNum(q.d,0),n:adNum(q.n,0),k:adNum(q.k,0),v:adNum(q.v,0)}}}
    const up={};for(const g in S.ar){if(ad[g]||!Number.isFinite(S.ar[g]))continue;const m=S.am[g]||(S.am[g]={s:.3,d:0,n:0,k:0,v:0});up[g]={r:Math.round(S.ar[g]*1000)/1000,s:m.s,d:m.d,n:m.n,k:m.k,v:m.v}}
    if(Object.keys(up).length)OL.db.ref('users/'+u.uid+'/ad').update(up).catch(()=>{});save()}catch(e){}
  try{progMerge(p&&p.progress);progState={uid:u.uid,ack:p?.progress||null,base:p?.progress||null,ref:OL.db.ref('users/'+u.uid+'/progress'),incoming:null,busy:false,again:false};OL.pready=1;progWatch(progState);progPush(1)}catch(e){OL.pready=0;progStop()}
  try{localStorage.setItem('2pg_ol','1')}catch(e){}
  OL.BL=blocks.val()||{};OL.blocksReady=true;
  olUpdateGame();olPresence();olListen();
  OL.profileState='';OL.profileError='';olProfileAttempts=0;olDisconnectedFailures=0;
  olDiagStop();olRender();olBadge();window.chatModeration?.sync();window.gameNotifications?.signedIn();
}
function olGone(){
  if(OL.me)luForgetResume(OL.me);
  void olPublicStop();
  olSessionRepairStatus='';olStopProfileRetry();
  window.GameSaves?.detach();
  stopOutgoingRequests();
  window.gameNotifications?.signedOut();
  window.chatModeration?.logout();
  window.gameChat?.stop();
  window.directChat?.logout();
  if(progT)progPush(1);
  window.FriendRanks?.close();if(OL.unl)OL.unl();OL.unl=null;OL.presence?.stop(false);OL.game=null;OL.pready=0;progStop();OL.me=null;OL.name='';OL.P={};OL.directory={};OL.directoryReady=false;OL.F={};OL.BL={};OL.blocksReady=false;OL.U={};OL.stats={};OL.seen={};OL.view='main';OL.RQ={};OL.INV={};OL.sent={};
  olBadge();olRender();$('#oli').innerHTML='';
}

const PRESENCE_IDLE=10*60*1000;
const INVITE_IDLE=5*60*1000;
const ONLINE_PULSE=2*60*1000;
const PRESENCE_RETRY=5000;
const olNow=()=>Date.now()+(OL.clockOffset||0);
const olInviteValid=v=>v&&Number(v.ts)>olNow()-INVITE_IDLE;
function olPresence(){
  OL.presence?.stop(false);
  const db=OL.db,me=OL.me,connected=db.ref('.info/connected'),offset=db.ref('.info/serverTimeOffset');
  let session=null,closed=false,retry=null;
  const valid=()=>!closed&&OL.me===me&&!OL.deleting;
  const paths=id=>['presence/'+me+'/tabs/'+id,'expiry/presence/'+me+'/'+id];
  const directoryPath=id=>'onlineDirectory/'+me+'_'+id;
  const currentSession=current=>valid()&&session===current;
  const touch=async()=>{
    const current=session;
    if(!currentSession(current)||!current?.ready)return;
    const [row,lease]=paths(current.id);
    const game=OL.game;
    const write=(g,listed)=>{
      const ts=olTS(),data={name:OL.name,ts,g};
      const gr=g==='garagerepublic'?cur?.showroomProfile?.():null;
      if(gr)data.gr=gr;
      const updates={[row]:data,[lease]:ts};
      if(listed)updates[directoryPath(current.id)]={uid:me,tab:current.id,ts};
      return db.ref().update(updates);
    };
    try{
      if(!current.listed){
        await db.ref(directoryPath(current.id)).onDisconnect().remove();
        current.listed=true;
      }
      if(currentSession(current)&&OL.game===game)await write(game,true);
    }catch(error){
      if(error.code!=='PERMISSION_DENIED')throw error;
      if(!currentSession(current)||OL.game!==game)return;
      try{await write(game,false)}
      catch(error){
        if(!game||error.code!=='PERMISSION_DENIED')throw error;
        if(currentSession(current)&&OL.game===game)await write(null,false);
      }
    }
  };
  const retryPulse=current=>{
    if(!valid()||session!==current||retry!==null)return;
    retry=setTimeout(()=>{retry=null;pulse()},PRESENCE_RETRY);
  };
  const pulse=async()=>{
    const current=session;
    if(!valid()||!current||current.pending)return;
    current.pending=true;
    try{
      if(!current.ready){
        // Each connection uses its own tab ID, including after reconnecting.
        await db.ref(paths(current.id)[0]).onDisconnect().remove();
        if(!valid()||session!==current)return;
        current.ready=true;
      }
      await touch();
    }catch(_){retryPulse(current)}
    finally{current.pending=false}
  };
  const tick=()=>{
    if(!valid()||!session)return;
    pulse();luPulse();olInvites();olBadge();
  };
  const changed=snap=>{
    if(!valid())return;
    clearTimeout(retry);retry=null;
    OL.firebaseConnected=!!snap.val()&&valid();olRoomConnectionPaint();
    session=snap.val()&&valid()?{id:db.ref('presence/'+me+'/tabs').push().key,ready:false}:null;
    if(session)tick();
  };
  const skew=snap=>{OL.clockOffset=Number(snap.val())||0};
  const visible=()=>{if(!document.hidden)tick()};
  const timer=setInterval(tick,ONLINE_PULSE);
  const stop=remove=>{
    closed=true;OL.firebaseConnected=null;olRoomConnectionPaint();clearTimeout(retry);clearInterval(timer);connected.off('value',changed);offset.off('value',skew);
    document.removeEventListener('visibilitychange',visible);
    const old=session;session=null;
    if(OL.presence?.stop===stop)OL.presence=null;
    if(!remove||!old?.ready)return Promise.resolve();
    const [row,lease]=paths(old.id);
    const removePresence={[row]:null,[lease]:null};
    if(!old.listed)return db.ref().update(removePresence).catch(()=>{});
    return db.ref().update({...removePresence,[directoryPath(old.id)]:null})
      .catch(()=>db.ref().update(removePresence)).catch(()=>{});
  };
  OL.presence={touch,stop};
  document.addEventListener('visibilitychange',visible);
  offset.on('value',skew);
  connected.on('value',changed);
}
function olUpdateGame(){
  olLobbyShareButton();olRoomConnectionPaint();
  if(!cur&&!OL.sess&&progState?.incoming)progPush();
  const game=OL.sess?.cur||OL.sess?.gid||(cur&&gdef?.id)||null;
  if(OL.game===game)return;
  OL.game=game;
  OL.presence?.touch().catch(()=>{});
}
function olPaintChatDot(dot){
  dot.hidden=!(OL.F[dot.dataset.chatPresence]&&olAllowed(dot.dataset.chatPresence)&&OL.P[dot.dataset.chatPresence]);
}
function olChatDot(uid){
  const dot=document.createElement('span');
  dot.className='chat-presence';
  dot.dataset.chatPresence=uid||'';
  dot.title='Online';
  dot.setAttribute('role','img');
  dot.setAttribute('aria-label','Online');
  olPaintChatDot(dot);
  return dot;
}
function olPeerPresence(data){
  const tabs=Object.values(data?.tabs||{}).filter(v=>Number(v?.ts)>olNow()-PRESENCE_IDLE).sort((a,b)=>b.ts-a.ts);
  return tabs.find(v=>v.g==='garagerepublic'&&v.gr)||tabs.find(v=>v.g)||tabs[0]||null;
}

function olListen(){
  const d=OL.db,me=OL.me,offs=[];
  function onBlockSetup(){
    const r=d.ref('blocked/'+me);
    const changed=s=>{OL.BL=s.val()||{};OL.blocksReady=true;window.FriendRanks?.sync();window.gameChat?.refreshBlocks();syncPresence();directory.sync();olInvites();olBadge()};
    r.on('value',changed,()=>{OL.blocksReady=false;syncPresence();directory.sync();olCards()});
    offs.push(()=>r.off('value',changed))
  }
  const on=(p,f)=>{const r=d.ref(p),changed=s=>f(s.val()||{});r.on('value',changed);offs.push(()=>r.off('value',changed))};
  const presence=new Map(),retryAt=new Map();
  const raw={};
  let retryTimer=null,closed=false;
  const refresh=()=>{
    for(const [u,value] of Object.entries(raw)){
      const status=olPeerPresence(value);
      if(status)OL.P[u]=status;else delete OL.P[u];
    }
    olUpd();window.luFr&&luFr()
  };
  const syncPresence=()=>{
    if(closed||OL.me!==me)return;
    for(const u of retryAt.keys())if(!OL.F[u]||!olAllowed(u))retryAt.delete(u);
    for(const [u,stop] of presence){if(OL.F[u]&&olAllowed(u))continue;stop();presence.delete(u);delete raw[u];delete OL.P[u];delete OL.U[u]}
    for(const u of Object.keys(OL.F)){
      if(presence.has(u)||!olAllowed(u)||(retryAt.get(u)||0)>Date.now())continue;
      const ref=d.ref('presence/'+u);
      const changed=s=>{retryAt.delete(u);raw[u]=s.val();refresh()};
      const denied=()=>{
        delete raw[u];delete OL.P[u];presence.delete(u);refresh();
        if(closed||!OL.F[u]||!olAllowed(u))return;
        // A new friendship can arrive locally before the server accepts both entries.
        retryAt.set(u,Date.now()+PRESENCE_RETRY);
        if(retryTimer===null)retryTimer=setTimeout(()=>{retryTimer=null;syncPresence()},PRESENCE_RETRY);
      };
      presence.set(u,()=>ref.off('value',changed));
      ref.on('value',changed,denied)
    }
    olNames(Object.keys(OL.F).filter(olAllowed));
    refresh()
  };
  offs.push(()=>{closed=true;clearTimeout(retryTimer);for(const stop of presence.values())stop();presence.clear()});
  const directory=olDirectory(d,me);offs.push(directory.stop);
  onBlockSetup();
  on('friends/'+me,v=>{OL.F=v;window.FriendRanks?.sync();syncPresence()});
  on('requests/'+me,v=>{OL.RQ=v;olUpd();olBadge()});
  on('invites/'+me,v=>{OL.INV=v;olInvites();olBadge()});
  const expiryTimer=setInterval(syncPresence,30000);offs.push(()=>clearInterval(expiryTimer));
  OL.unl=()=>offs.forEach(f=>f());
}
function olDirectory(db,me){
  const peers=new Map();
  let rows={},query=null,changed=null,closed=false;
  OL.directory={};OL.directoryReady=false;
  const refresh=()=>{
    if(closed||OL.me!==me)return;
    const users={};
    for(const {uid,value} of peers.values()){
      if(!olAllowed(uid)||!(Number(value?.ts)>olNow()-PRESENCE_IDLE))continue;
      const old=users[uid];
      const rank=v=>v?.g==='garagerepublic'&&v.gr?2:v?.g?1:0;
      if(!old||rank(value)>rank(old)||rank(value)===rank(old)&&value.ts>old.ts)users[uid]=value;
    }
    OL.directory=users;olUpd(false);
  };
  const sync=()=>{
    if(closed||OL.me!==me)return;
    const eligible=({uid,tab,ts}={})=>uid&&uid!==me&&olAllowed(uid)&&typeof tab==='string'&&Number(ts)>olNow()-PRESENCE_IDLE;
    for(const [key,peer] of peers){
      if(eligible(rows[key]))continue;
      peer.ref.off('value',peer.changed);peers.delete(key);
    }
    for(const [key,row] of Object.entries(rows)){
      if(!eligible(row)||peers.has(key))continue;
      const {uid,tab}=row,ref=db.ref('presence/'+uid+'/tabs/'+tab);
      const peer={uid,ref,value:null,next:0};
      peer.changed=s=>{peer.value=s.val();refresh()};
      peers.set(key,peer);
    }
    for(const peer of peers.values()){
      if(peer.next>Date.now())continue;
      peer.next=Infinity;
      peer.ref.on('value',peer.changed,()=>{
        peer.value=null;peer.next=Date.now()+30000;refresh();
      });
    }
    refresh();
  };
  const subscribe=()=>{
    if(query)query.off('value',changed);
    const ref=query=db.ref('onlineDirectory').orderByChild('ts').startAt(olNow()-PRESENCE_IDLE);
    changed=s=>{if(query!==ref||closed)return;OL.directoryReady=true;rows=s.val()||{};sync()};
    ref.on('value',changed,()=>{if(query!==ref||closed)return;OL.directoryReady=false;rows={};sync()});
  };
  subscribe();
  const expire=setInterval(sync,30000),renew=setInterval(subscribe,60000);
  return {sync,stop(){
    closed=true;clearInterval(expire);clearInterval(renew);
    query?.off('value',changed);
    for(const peer of peers.values())peer.ref.off('value',peer.changed);
    peers.clear();
  }};
}
function olNames(ids){
  ids.filter(i=>!OL.U[i]).forEach(i=>{
    OL.U[i]={name:'…'};
    const me=OL.me;
    OL.db.ref('users/'+i+'/name').once('value').then(s=>{
      if(OL.me===me&&OL.F[i]&&olAllowed(i)){OL.U[i]={name:s.val()||'?'};olUpd()}
    }).catch(()=>{if(OL.me===me)delete OL.U[i]});
  });
}
function olBadge(){
  const n=Object.keys(OL.RQ).filter(olAllowed).length+Object.keys(OL.INV).filter(u=>olAllowed(u)&&olInviteValid(OL.INV[u])).length,b=$('#olbd');
  b.textContent=n>99?'99+':n;b.classList.toggle('on',n>0);const trigger=$('#olb');trigger.classList.toggle('pd-has-notice',n>0);trigger.setAttribute('aria-label',n?'Online, '+n+' offene Anfragen und Einladungen':'Online spielen');
}

/* ---- Konto ---- */
const olMsg=e=>({
  'functions/not-found':'Die Firebase-Funktion zum Löschen ist noch nicht bereitgestellt.',
  'functions/internal':'Serverfehler. Bitte erneut versuchen; es wurde kein erfolgreicher Abschluss bestätigt.',
  'auth/network-request-failed':'Keine Verbindung. Bitte erneut versuchen.',
  'functions/unauthenticated':'Bitte erneut anmelden und nochmals versuchen.',
  'auth/requires-recent-login':'Bitte bestätige dein aktuelles Passwort erneut.',
  'auth/email-already-in-use':'Dieser Name ist schon vergeben.',
  'registration-name-reserved':'Dieser Name ist bereits reserviert. Bitte wähle einen anderen.',
  'registration-auth-mismatch':'Die Anmeldung konnte nicht eindeutig bestätigt werden. Bitte erneut versuchen.',
  'auth/user-not-found':'Benutzername oder Passwort falsch.',
  'auth/wrong-password':'Benutzername oder Passwort falsch.',
  'auth/invalid-credential':'Benutzername oder Passwort falsch.',
  'auth/invalid-login-credentials':'Benutzername oder Passwort falsch.',
  'auth/weak-password':'Das Passwort braucht mindestens 6 Zeichen.',
  'auth/too-many-requests':'Zu viele Versuche. Bitte kurz warten.',
  'auth/network-request-failed':'Keine Verbindung zum Server.',
  'auth/operation-not-allowed':'Anmeldung ist im Firebase-Projekt noch nicht aktiviert (E-Mail/Passwort).',
  'PERMISSION_DENIED':'Zugriff verweigert – bitte die Datenbank-Regeln prüfen.'
}[e&&(e.code||e.message)]||('Fehler: '+(e&&(e.code||e.message)||e)));

async function olAuth(mode,name,pw){
  name=(name||'').trim();
  if(!/^[A-Za-z0-9_-]{3,16}$/.test(name))return OL.err='Name: 3–16 Zeichen (Buchstaben, Zahlen, _ und -).',olRender();
  if((pw||'').length<(mode==='login'?6:12))return OL.err=mode==='login'?'Das Passwort braucht mindestens 6 Zeichen.':'Neue Passwörter brauchen mindestens 12 Zeichen.',olRender();
  OL.busy=1;OL.err='';olRender();
  try{
    if(mode=='login'){await OL.auth.signInWithEmailAndPassword(olMail(name),pw)}
    else{
      const low=name.toLowerCase();
      OL.reg=1;
      const cr=await OL.auth.createUserWithEmailAndPassword(olMail(name),pw),uid=cr.user.uid;
      try{
        // Refresh credentials before the first RTDB write; Auth and RTDB use separate connections.
        const token=await cr.user.getIdTokenResult(true);
        if(token.claims.email!==olMail(name)||OL.auth.currentUser?.uid!==uid)throw new Error('registration-auth-mismatch');
        const profile=OL.db.ref('users/'+uid),reservation=OL.db.ref('names/'+low);
        // A successful authenticated read also synchronizes the database connection.
        const [existing,claimed]=await Promise.all([profile.once('value'),reservation.once('value')]);
        if(existing.exists()||claimed.exists())throw new Error('registration-name-reserved');
        await OL.db.ref().update({['names/'+low]:uid,['users/'+uid]:{name,lower:low,created:olTS()}});
      }catch(e){try{await cr.user.delete()}catch(_){}throw e}
      OL.reg=0;await olIn(cr.user);
    }
  }catch(e){OL.reg=0;OL.err=olMsg(e)}
  OL.busy=0;olRender();
}
async function olLogout(){
  if(OL.profileState){olStopProfileRetry();await OL.auth.signOut();try{localStorage.removeItem('2pg_ol')}catch(e){}return}
  try{if(progT)progPush(1)}catch(e){}
  olCancelOut();
  if(OL.sess)olLeave();
  if(LUN.ref)toMenu();
  await Promise.race([OL.presence?.stop(true)||Promise.resolve(),new Promise(resolve=>setTimeout(resolve,2500))]);
  try{localStorage.removeItem('2pg_ol')}catch(e){}
  await window.gameNotifications?.logout();
  if(cur&&!ON)toMenu();
  await Promise.race([window.GameSaves?.flush()||Promise.resolve(),new Promise(resolve=>setTimeout(resolve,2500))]);
  try{await window.GameSaves?.leaveAccount()}catch(e){toast('Lokaler Spielstand konnte nicht archiviert werden – Abmeldung abgebrochen.');return}
  window.GameSaves?.detach();
  await OL.auth.signOut();
}

/* ---- Panel (Konto, Online-Liste, Freunde, Anfragen, Spielwahl) ---- */
OL.open=0;OL.mode='login';OL.t=null;
function olOpen(){OL.open=1;OL.t=OL.t||S.t;$('#olp').classList.add('on');olInit();olRender()}
if(typeof location!=='undefined'&&location.hash==='#robotforge-friends')(window.P2GAfterBoot||=[]).push(()=>{
  history.replaceState(null,'',location.pathname+location.search);
  olOpenGame('robotforge');
});
function olOpenGame(id){
 if(!olOnlineGame(id)||!GAMES.some(g=>g.id===id))return;
 if(ON||OL.sess||OL.out||LUN.ref||OL.deleting){toast('Beende zuerst das laufende Online-Match oder die Einladung.');return false}

 if(id==='puzzleatlas'){if(!OL.me){toast('Melde dich zuerst an.');olOpen();return}if(cur)toMenu();cup=null;olClose();start(id);return}
 if(id==='garagerepublic'){
  if(!cur?.openShowrooms){if(cur)toMenu();const opened=start(id);if(opened?.then)return opened.then(ok=>{if(ok&&gdef?.id===id)cur?.openShowrooms?.()});}
  cur?.openShowrooms?.();return
 }
 if(cur)toMenu();cup=null;
 if(olRoomGame(id)){
  olClose();const highlight=()=>{const ov=$('#ov'),create=ov.querySelector('[data-lu="create"],[data-lu="bj-create"],[data-nr="create"]');
  if(create){const section=create.closest('.luon')||create.parentElement;section?.classList.add('online-entry-highlight');create.focus({preventScroll:true});section?.scrollIntoView?.({block:'nearest',behavior:'instant'})}};
  return olStartRoomGame(id).then(ok=>{if(ok)highlight();return ok})
 }
 OL.quickGame=id;OL.t=S.t;OL.tab='fr';OL.view='main';olOpen()
}
function olClose(){if(OL.deleting)return;OL.open=0;OL.quickGame=null;OL.view='main';$('#olp').classList.remove('on')}
const olStatus=u=>OL.P[u]||OL.directory?.[u];
// Recent teammates are account-scoped on this device. Only actual games, not invites.
const OL_RECENT_PEERS_LIMIT=100;
const olRecentPeerKey=uid=>'p2g:recent-peers:v1:'+uid;
function olRecentPeers(uid=OL.me){
 if(!uid||uid!==OL.me)return {};
 try{const rows=JSON.parse(localStorage.getItem(olRecentPeerKey(uid))||'{}');
  return Object.fromEntries(Object.entries(rows||{}).filter(([id,at])=>id!==uid&&id.length<=128&&Number.isFinite(at)&&at>0&&at<=Date.now()+60000));
 }catch(_){return {}}
}
function olRememberPeers(peers,uid=OL.me,at=Date.now()){
 if(!uid||uid!==OL.me||OL.auth?.currentUser?.uid!==uid||OL.deleting||!Number.isFinite(at)||at<=0)return;
 const recent=olRecentPeers(uid);let changed=false;
 for(const id of new Set(peers||[])){
  if(typeof id!=='string'||!id||id===uid||id.length>128||!olAllowed(id))continue;
  if(at>(Object.hasOwn(recent,id)?recent[id]:0)){Object.defineProperty(recent,id,{value:at,enumerable:true,writable:true,configurable:true});changed=true}
 }
 if(!changed)return;
 const bounded=Object.fromEntries(Object.entries(recent).sort((a,b)=>b[1]-a[1]).slice(0,OL_RECENT_PEERS_LIMIT));
 try{localStorage.setItem(olRecentPeerKey(uid),JSON.stringify(bounded))}catch(_){}
}
function olPeerOrder(ids){
 const recent=olRecentPeers(),presence=u=>olStatus(u),priority=u=>presence(u)?(Object.hasOwn(recent,u)?3:presence(u).g?1:2):0;
 return [...ids].sort((a,b)=>priority(b)-priority(a)||(priority(a)===3?(recent[b]||0)-(recent[a]||0):0)||olNameOf(a).localeCompare(olNameOf(b),'de')||a.localeCompare(b));
}
function olPeerSection(u,recent){
 const p=olStatus(u);return p?(Object.hasOwn(recent,u)?'Zuletzt gespielt':p.g?'Gerade im Spiel':'Online'):'Offline';
}
function olPeerCards(ids,render,headingClass='oi-peer-heading'){
 const recent=olRecentPeers(),result=[];let previous='';
 for(const u of olPeerOrder(ids)){const title=olPeerSection(u,recent);if(title!==previous){result.push('<h4 class="'+headingClass+'">'+title+'</h4>');previous=title}result.push(render(u))}
 return result.join('');
}
const olDot=u=>olStatus(u)?(olStatus(u).g?'busy':'on'):'';
const olStat=u=>olStatus(u)?(olStatus(u).g?'Spielt gerade: '+olGameName(olStatus(u).g):OL.F[u]?'Frei zum Spielen':'Online'):'Offline';

function olRender(){
  if(!OL.open)return;
  let h='',t='🌐 Online';
  if(OL.err=='cfg')h='<p>Der Online-Modus ist auf dieser Seite noch nicht eingerichtet.</p><p>Betreiber: Die Firebase-Werte in <b>OL_CONFIG</b> eintragen (Anleitung: ONLINE-SETUP.md). Alle Offline-Spiele funktionieren unverändert.</p>';
  else if(OL.err=='net')h='<p>Keine Verbindung zum Online-Dienst. Prüfe deine Internetverbindung.</p><button class=btn data-o=retry>Erneut versuchen</button>';
  else if(!OL.auth)h='<p>Verbinde…</p>';
  else if(!OL.me){
    const lg=OL.mode=='login';
    h=`<div class=seg><button data-o=m1 class="${lg?'on':''}">Anmelden</button><button data-o=m2 class="${lg?'':'on'}">Registrieren</button></div>
${lg?'':'<p>Keine E-Mail-Adresse nötig.</p>'}
<label>Benutzername<input id=olu maxlength=16 autocomplete=username autocapitalize=off spellcheck=false></label>
<label>Passwort<input id=olw type=password autocomplete="${lg?'current-password':'new-password'}"></label>
<div class=olerr>${olEsc(OL.err)}</div>
<button class=btn data-o=go ${OL.busy?'disabled':''}>${OL.busy?'Bitte warten…':lg?'Anmelden':'Konto erstellen'}</button>
${lg?'':'<p>Merke dir das Passwort gut – es gibt keine Zurücksetzen-Funktion.</p>'}`;
  }else if(OL.profileState){
    const loading=OL.profileState==='loading',name=String(OL.auth.currentUser?.email||'').split('@')[0];
    h='<p><b>'+olEsc(name||'Konto')+'</b> · Anmeldung bestätigt, Profil noch nicht geladen.</p><p role="status">'+olEsc(loading?'Kontodaten werden geladen …':OL.profileError)+'</p>'+
      '<p>Online-Kontakte und Cloud-Abgleich warten auf einen erfolgreichen, sicheren Profilabruf.</p><details open><summary>Verbindungsdiagnose</summary><pre id="ol-diagnostic" style="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:13px;line-height:1.55">'+olEsc(olDiagText())+'</pre></details>'+
      (loading?'':'<p>Automatischer Wiederholungsversuch folgt.</p><button class=btn data-o=profile-retry>Erneut versuchen</button>')+
      '<p style="font-size:13px">'+(olRepairUsed()?'Automatische Verbindungsreparatur in diesem Tab nicht erneut verfügbar.':'Bei einer vollständigen Verbindungs-Zeitüberschreitung wird einmal automatisch die alternative HTTPS-Verbindung getestet.')+'</p>'+
      '<button class="btn g" data-o=profile-reset-connection>Firebase-Verbindungsspeicher zurücksetzen</button><details><summary>Weitere Reparaturoptionen</summary>'+
      '<button class="btn g" data-o=profile-repair '+(olRepairBusy?'disabled':'')+'>'+(olRepairBusy?'App-Cache wird repariert …':'App-Cache reparieren')+'</button>'+
      '<button class="btn g" data-o=profile-transport>'+(OL.transport==='polling'||OL.transport==='polling-unsupported'?'Standardverbindung verwenden':'Alternative HTTPS-Verbindung testen')+'</button>'+
      '<button class="btn g" data-o=profile-session '+(olSessionRepairBusy?'disabled':'')+'>'+(olSessionRepairBusy?'Sitzung wird erneuert …':'Firebase-Sitzung erneuern')+'</button>'+
      '<button class="btn g" data-o=profile-sdk>'+(OL_SDK===OL_RECOVERY_SDK?'Standard-SDK verwenden':'Neueres Firebase-SDK testen')+'</button>'+
      '</details>'+(olSessionRepairStatus?'<p role="status">'+olEsc(olSessionRepairStatus)+'</p>':'')+
      (olRepairError?'<p role="alert">'+olEsc(olRepairError)+'</p>':'')+
      '<button class="btn g" data-o=out>Abmelden</button>';
  }else if(OL.view=='delete'){
    t='Account löschen';
    h=`<p><b>Deinen Account „${olEsc(OL.name)}“ endgültig löschen?</b></p><p>Gelöscht werden deine Anmeldung, dein Profil, dein Fortschritt (Erfolge, Siege usw.) und deine Statistik sowie Freunde, Anfragen, Einladungen und Blockierungen in Firebase. Für das Entfernen gespeicherter Chatnachrichten und Meldedaten kontaktiere den Betreiber. Spielräume mit deinen Daten werden geschlossen. Das kann nicht rückgängig gemacht werden.</p><label>Aktuelles Passwort<input id=oldpw type=password autocomplete=current-password ${OL.deleting?'disabled':''}></label><label style="display:block"><input id=oldconfirm type=checkbox style="width:auto"> Ich möchte meinen Account und die zugehörigen Daten endgültig löschen.</label><div class=olerr role=alert>${olEsc(OL.deleteError||'')}</div><button class="btn r" data-o=delete-confirm ${OL.deleting?'disabled':''}>${OL.deleting?'Account wird gelöscht…':'Endgültig löschen'}</button><button class=btn data-o=back ${OL.deleting?'disabled':''}>Abbrechen</button>`;
  }else if(OL.view=='games'){

    const u=OL.pick;t='1 gegen 1';
    const picked=OL.inviteGame&& (OL.inviteGame==='cup'||olDuelGame(OL.inviteGame))?OL.inviteGame:null;
    const games=[{id:'cup',n:'Cup'},...GAMES.filter(g=>olDuelGame(g.id))];
    const target=olNameOf(u);
    h=`<div class="oi-duel"><div class="oi-recipient"><span class="oi-avatar">${olEsc(target.slice(0,2).toUpperCase())}</span><div><small>Einladung an</small><strong>${olEsc(target)}</strong><small>${olEsc(olStat(u))}</small></div></div>
<label class="oi-search-label">Spiel suchen<input id="oi-game-search" type="search" placeholder="Spiel suchen …"></label>
<div class="olgames oi-game-grid">${games.map(g=>`<button type="button" class="oi-game${picked===g.id?' selected':''}" data-o="invite-pick" data-g="${olEsc(g.id)}" data-search="${olEsc(g.n.toLocaleLowerCase('de'))}" aria-pressed="${picked===g.id}">${olInviteArtwork(g.id)}<strong>${olEsc(g.n)}</strong></button>`).join('')}</div>
<div class="oi-duel-footer"><div class="oi-goal"><small>Spielziel</small><div class="seg">${[3,5,7].map(v=>`<button data-o="tt" data-v="${v}" class="${OL.t==v?'on':''}">${olEsc(picked?olInviteGoal(picked,v)||('Ziel '+v):'Ziel '+v)}</button>`).join('')}</div></div><div class="oi-send-row"><button class="btn g" data-o="back">Zurück</button><button class="btn oi-primary" data-o="invite-send" ${picked?'':'disabled'}>${picked?'Einladen · '+olEsc(olGameName(picked)):'Spiel auswählen'}</button></div></div></div>`;
  }else{
    const s=OL.stats||{},quick=olDuelGame(OL.quickGame)?OL.quickGame:null;
    h=`${quick?`<section class="oi-quick-panel"><div class="oi-room-summary">${olInviteArtwork(quick)}<div class="oi-card-copy"><small class="oi-kind">1 gegen 1</small><strong>${olEsc(olGameName(quick))}</strong><small>Mitspieler auswählen</small></div></div><div class=seg>${[3,5,7].map(v=>`<button data-o=qt data-v=${v} class="${OL.t==v?'on':''}">${olEsc(goalOf(quick,v)||String(v))}</button>`).join('')}</div><button class="btn g" data-o=quick-clear>Anderes Spiel wählen</button></section>`:''}<div class=olme><span class="dot on"></span><b>${olEsc(OL.name)}</b><span style="color:var(--mu);font-size:13px">${s.w||0} Siege · ${s.l||0} Niederlagen · ${s.d||0} Remis</span><button class="btn g" data-o=out style="margin-left:auto;padding:5px 10px;font-size:13px;background:var(--bg);color:var(--tx)">Abmelden</button></div>
<div><button class="btn g" data-o=push hidden>Benachrichtigungen einschalten</button><p class=luhint id=push-status role=status></p></div>
<div class=seg id=olt></div><div id=oll style="display:flex;flex-direction:column;gap:8px"></div>
<div style="display:flex;gap:8px"><input id=olf placeholder="Freund per Benutzername hinzufügen" maxlength=16 autocapitalize=off spellcheck=false><button class=btn data-o=addf style="white-space:nowrap">Hinzufügen</button></div>
<div class=olerr id=olm style="color:var(--mu)"></div><button class="btn r" data-o=delete-open style="align-self:flex-start">Account löschen</button>`;
  }
  $('#olp').innerHTML=`<div class="olc${OL.view==='games'?' oi-duel-dialog':''}"><div class=olh><h2>${t}</h2><button data-o=close aria-label="Schließen">✕</button></div><div class=olb>${h}</div></div>`;
  if(OL.me&&OL.view=='main'&&!OL.profileState){olUpd();window.gameNotifications?.render()}
  if(OL.view==='games'){
   const search=document.getElementById('oi-game-search');if(search){search.value=OL.inviteSearch||'';const filter=()=>{OL.inviteSearch=search.value;const term=search.value.trim().toLocaleLowerCase('de');document.querySelectorAll('.oi-game').forEach(b=>b.hidden=!b.dataset.search.includes(term));};search.oninput=filter;filter();}
  }
}

function olUpd(syncChat=true){
  window.FriendRanks?.sync();
  if(syncChat){
    window.directChat?.sync();window.PlatformDashboard?.refreshProfileAccess();
    document.querySelectorAll('.chat-presence').forEach(olPaintChatDot);
  }
  if(!OL.open||!OL.me||OL.view!='main')return;
  const box=$('#oll'),tb=$('#olt');if(!box||!tb)return;
  const me=OL.me,online=[...new Set([...Object.keys(OL.P),...Object.keys(OL.directory||{})])].filter(u=>u!=me&&olAllowed(u)),fr=Object.keys(OL.F).filter(olAllowed),rq=Object.keys(OL.RQ).filter(olAllowed);
  const nOn=online.length,nFr=fr.length;
  tb.innerHTML=[['on','Online ('+nOn+')'],['fr','Freunde ('+nFr+')'],['rq','Anfragen ('+rq.length+')'],['bl','Blockiert ('+Object.keys(OL.BL).length+')']].map(([k,l])=>`<button data-o=tab data-v=${k} class="${OL.tab==k?'on':''}${k==='rq'&&rq.length?' pd-has-notice':''}">${l}</button>`).join('');
  const picking=OL.tab==='fr'||OL.tab==='on';box.classList.toggle('oi-player-grid',picking);
  const row=(u,btns,sub)=>{
    const clickable=(OL.tab==='fr'||OL.tab==='on')&&OL.F[u]===true&&olAllowed(u);
    const name=olEsc(olNameOf(u)),uid=olEsc(u);
    const identity=clickable
      ?`<button type="button" class="nm ol-profile-link" data-o="friend-profile" data-u="${uid}" aria-label="Profil von ${name} öffnen"><span class="oi-player-avatar" aria-hidden="true">${olEsc(olNameOf(u).slice(0,2).toUpperCase())}<i class="dot ${olDot(u)}"></i></span><span class="ol-profile-name">${name}<small>${sub}</small></span><span class="ol-profile-chevron" aria-hidden="true">›</span></button>`
      :`<span class="dot ${olDot(u)}"></span><div class="nm">${name}<small>${sub}</small></div>`;
    const more=OL.tab==='bl'?'':picking?'<details class="oi-player-more"><summary aria-label="Weitere Optionen">⋯</summary><button type="button" class="btn g" data-o="block" data-u="'+uid+'">Blockieren</button></details>':'<button class="btn g" data-o="block" data-u="'+uid+'">Blockieren</button>';
    return `<div class="olrow${clickable?' ol-profile-row':''}"${clickable?' data-profile-uid="'+uid+'"':''}>${identity}<div class="acts">${btns}${more}</div></div>`;
  };
  const ch=u=>OL.F[u]&&!OL.P[u]?.g&&!OL.sess&&!OL.out?`<button class="btn oi-primary" data-o="ch" data-u="${olEsc(u)}">Einladen</button>`:`<button class="btn g" disabled>${OL.P[u]?.g?'Beschäftigt':'Nicht verfügbar'}</button>`;
  let h='';
  if(OL.tab=='on'){
    const l=online;
    h=olPeerCards(l,u=>row(u,OL.F[u]?ch(u):OL.sent[u]?'<button class="btn g" data-o=req data-u="'+olEsc(u)+'">Angefragt</button>':`<button class="btn g" data-o=req data-u="${olEsc(u)}">＋ Freund</button>`,olEsc(olStat(u))))
      ||'<div class=olempty>Gerade ist niemand sonst online.</div>';
    if(!OL.directoryReady)h+='<div class=olempty>Die vollständige Online-Liste ist momentan nicht verfügbar.</div>';
  }else if(OL.tab=='fr'){
    const l=fr;
    h=olPeerCards(l,u=>row(u,ch(u)+`<button class="btn g" data-o=dm data-u="${olEsc(u)}">Chat</button><button class="btn g oi-remove-friend" data-o=rm data-u="${olEsc(u)}" title="Entfernen" aria-label="Freund entfernen">×</button>`,olEsc(olStat(u))))
      ||'<div class=olempty>Noch keine Freunde. Füge unten jemanden per Benutzername hinzu oder klicke bei „Online“ auf „＋ Freund“.</div>';
  }else if(OL.tab=='bl'){
    h=Object.keys(OL.BL).map(u=>row(u,`<button class=btn data-o=unblock data-u="${olEsc(u)}">Entblockieren</button>`,'Blockiert')).join('')||'<div class=olempty>Keine blockierten Spieler.</div>';
  }else{
    h=rq.map(u=>row(u,`<button class=btn data-o=af data-u=${u}>Annehmen</button><button class="btn g" data-o=df data-u=${u}>✕</button>`,'möchte dein Freund sein')).join('')
      ||'<div class=olempty>Keine offenen Anfragen.</div>';
  }
  box.innerHTML=h;
}
const olNote=m=>{const e=$('#olm');if(e)e.textContent=m};

/* ---- Blockieren und Kontolöschung ---- */
const olAllowed=u=>OL.blocksReady&&!OL.deleting&&!OL.BL[u];
// Track only our own outgoing request entries, never another account's inbox.
const outgoingRequestWatches=new Map(),requestInFlight=new Set();
function stopOutgoingRequests(){
  for(const stop of outgoingRequestWatches.values())stop();
  outgoingRequestWatches.clear();requestInFlight.clear();
}
function watchOutgoingRequest(u,me,ref){
  if(outgoingRequestWatches.has(u))return;
  const stop=()=>ref.off('value',changed);
  const clear=()=>{stop();if(outgoingRequestWatches.get(u)===stop)outgoingRequestWatches.delete(u);if(OL.me===me){delete OL.sent[u];olUpd()}};
  const changed=s=>{if(OL.me!==me||!s.exists()||OL.F[u]||!olAllowed(u)){clear();return}OL.sent[u]=1;olUpd()};
  outgoingRequestWatches.set(u,stop);
  ref.on('value',changed,clear);
}
function olCanContact(u){
  if(!OL.me||!u||u===OL.me||!olAllowed(u)){toast('Kontakt ist nicht möglich. Prüfe deine Blockierliste.');return false}
  return true
}
async function olBlock(u,label){
  const name=label||olNameOf(u);
  if(!OL.me||!u||u===OL.me||!confirm(name+' blockieren? Die Freundschaft und offene Einladungen werden entfernt.'))return;
  const me=OL.me,changes={};
  changes['blocked/'+me+'/'+u]={name,ts:olTS()};
  for(const p of ['friends','requests','invites']){changes[p+'/'+me+'/'+u]=null;changes[p+'/'+u+'/'+me]=null}
  try{
    await OL.db.ref().update(changes);OL.BL[u]={name};delete OL.sent[u];
    if(OL.out&&OL.out.uid===u)olCancelOut();
    if(OL.sess&&OL.sess.peer===u&&!OL.sess.live)olLeave('Spieler wurde blockiert.');
    if(LUN.room&&LUN.room.status!=='play'&&Object.values(LUN.room.seats||{}).some(x=>x.uid===u))toMenu();
    window.gameChat?.refreshBlocks();
    olUpd();olCards();olBadge();toast(name+' wurde blockiert.');
  }catch(e){toast(olMsg(e))}
}
async function olUnblock(u){
  try{await OL.db.ref('blocked/'+OL.me+'/'+u).remove();delete OL.BL[u];window.gameChat?.refreshBlocks();olUpd();olCards();olBadge();toast('Spieler entblockiert. Eine Freundschaft muss neu angefragt werden.')}
  catch(e){toast(olMsg(e))}
}
async function olDeleteAccount(){
  if(OL.deleting||!OL.auth.currentUser)return;
  const pw=$('#oldpw'),check=$('#oldconfirm');
  if(!pw||!pw.value||!check.checked){OL.deleteError='Bitte Passwort eingeben und die Löschung bestätigen.';olRender();return}
  const password=pw.value,user=OL.auth.currentUser;pw.value='';
  OL.deleting=true;OL.deleteError='';olRender();
  let stopped=false;
  try{
    await user.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(user.email,password));
    await user.getIdToken(true);
    window.chatModeration?.logout();window.directChat?.logout();olCancelOut();if(OL.sess)olLeave();if(cur&&cur.leave)toMenu();
    if(OL.unl)OL.unl();OL.unl=null;stopped=true;
    const uid=user.uid,db=OL.db;
    await OL.presence?.stop(true);
    await window.gameNotifications?.logout();
    /* Ohne Cloud Function (kostenloser Spark-Plan): Daten im Browser entfernen, dann Account löschen. */
    const rm=[],low=(OL.name||'').toLowerCase();
    for(const p of ['friends','requests','invites','blocked']){
      const data=(await db.ref(p+'/'+uid).once('value')).val()||{};
      const changes={};
      for(const o of Object.keys(data)){
        changes[p+'/'+uid+'/'+o]=null;
        if(p!=='blocked')changes[p+'/'+o+'/'+uid]=null;
      }
      if(Object.keys(changes).length)rm.push(db.ref().update(changes));
    }
    /* Profil und Namensreservierung gemeinsam und erst nach erfolgreicher Bereinigung entfernen. */
    const tabs=(await db.ref('presence/'+uid+'/tabs').once('value')).val()||{};
    await Promise.all(Object.keys(tabs).map(tab=>db.ref('onlineDirectory/'+uid+'_'+tab).remove().catch(()=>{})));
    await db.ref('presence/'+uid).remove().catch(()=>{});
    await Promise.all(rm);
    await window.LazyGames.load('pulsecircuit');await window.PulseCircuit.removePublished(db,uid); /* Community-Level und eigene Entwürfe entfernen. */
    const ownRemoval={['users/'+uid]:null};
    if(low)ownRemoval['names/'+low]=null;
    await db.ref().update(ownRemoval); /* bei Fehler kein Auth-Konto löschen */
    await user.delete();
    try{localStorage.removeItem('2pg_ol');localStorage.removeItem(olRecentPeerKey(uid))}catch(e){}
    try{await OL.auth.signOut()}catch(_){}
    OL.deleting=false;olGone();toast('Dein Anmeldekonto wurde gelöscht.');
  }catch(e){
    OL.deleting=false;OL.deleteError=olMsg(e)+' Die Löschung ist nicht als abgeschlossen bestätigt. Du kannst sie erneut versuchen.';
    if(stopped){OL.blocksReady=false;/* Bei unklarem Serverstatus keine Präsenz/Daten neu anlegen. */}
    OL.view='delete';olRender();
  }
}

/* ---- Freunde ---- */
async function olAccFr(u){
  if(!olCanContact(u))return;
  const me=OL.me;
  const name=OL.RQ[u]?.name||olNameOf(u);
  try{
    await OL.db.ref().update({['friends/'+u+'/'+me]:true,['friends/'+me+'/'+u]:true,['requests/'+me+'/'+u]:null,['requests/'+u+'/'+me]:null});
    delete OL.sent[u];
    toast('Jetzt befreundet mit '+name);return true
  }
  catch(e){toast(olMsg(e));return false}
}
async function olReq(u){
  if(!olCanContact(u)||requestInFlight.has(u))return false;
  if(OL.F[u]){toast('Ihr seid bereits befreundet.');return true}
  if(OL.RQ[u])return olAccFr(u);
  const me=OL.me,ref=OL.db.ref('requests/'+u+'/'+me);
  requestInFlight.add(u);OL.sent[u]=1;olUpd();
  try{
    // Existing requests are immutable: treat them as pending, not a failed resend.
    let existing=null;
    try{existing=await ref.once('value')}catch(e){if(e.code!=='PERMISSION_DENIED')throw e}
    if(OL.me!==me)return false;
    if(OL.RQ[u])return await olAccFr(u);
    if(!existing?.exists()){
      try{await ref.set({name:OL.name,ts:olTS()})}
      catch(e){const current=await ref.once('value').catch(()=>null);if(!current?.exists())throw e;existing=current}
    }
    if(OL.me!==me)return false;
    watchOutgoingRequest(u,me,ref);
    toast(existing?.exists()?'Anfrage ist bereits offen.':'Anfrage gesendet');return true
  }catch(e){if(OL.me===me){delete OL.sent[u];olUpd();toast(olMsg(e))}return false}
  finally{requestInFlight.delete(u)}
}
async function olRm(u){
  const me=OL.me;
  try{await OL.db.ref().update({['friends/'+me+'/'+u]:null,['friends/'+u+'/'+me]:null})}catch(e){toast(olMsg(e))}
}
async function olAddName(){
  const el=$('#olf'),n=(el.value||'').trim().toLowerCase();
  if(!/^[a-z0-9_-]{3,16}$/.test(n))return olNote('Bitte einen vollständigen Benutzernamen eingeben.');
  try{
    const u=(await OL.db.ref('names/'+n).once('value')).val();
    if(!u)return olNote('Diesen Benutzer gibt es nicht.');
    if(u==OL.me)return olNote('Das bist du selbst 🙂');
    if(OL.F[u])return olNote('Ihr seid schon befreundet.');
    if(!olCanContact(u))return;
    if(await olReq(u)){el.value='';olNote('Kontakt zu '+n+' angefragt oder bestätigt.')};
  }catch(e){olNote(olMsg(e))}
}

/* ---- Herausfordern (Absender = Host = Spieler 1) ---- */
const olIsRoom=v=>!!v&&/^room:/.test(String(v.mid||''));
function olWriteInvite(to,invite){
  const me=OL.me;
  return OL.db.ref().update({['invites/'+to+'/'+me]:invite,['expiry/invites/'+to+'/'+me]:invite.ts})
    .then(()=>{if(OL.me===me)window.gameNotifications?.dispatch({kind:'invite',message:invite.mid},[to])});
}

// Shared visual language for incoming, outgoing and room invitations.
function olInviteArtwork(gid){
 const id=gid==='driftrace'?'driftduell':gid;
 const game=GAMES.find(g=>g.id===id);
 const src=/^[a-z]+$/.test(id)&&game?'./previews/'+id+'.webp':null;
 return '<span class="oi-art" aria-hidden="true">'+(src?'<img src="'+src+'" alt="" loading="lazy">':'<span>'+(gid==='cup'?'🏆':'🎮')+'</span>')+'</span>';
}
function olInviteGoal(gid,t){
 if(gid==='garagerepublic')return (typeof GarageRepublicRace!=='undefined'?GarageRepublicRace.MODES.find(m=>m.value===t)?.name:null)||'Streckenduell';
 try{return goalOf(gid,t)||''}catch(_){return ''}
}
function olCards(){
 const cards=[];
 const card=({gid,name,kind,detail,actions,state=''})=>'<section class="olinv oi-card" data-invite-state="'+state+'"><div class="oi-card-top">'+olInviteArtwork(gid)+'<div class="oi-card-copy"><small class="oi-kind">'+olEsc(kind)+'</small><strong>'+olEsc(olGameName(gid))+'</strong><span>'+olEsc(name)+'</span>'+(detail?'<small>'+olEsc(detail)+'</small>':'')+'</div></div><div class="oi-card-actions">'+actions+'</div></section>';
 if(OL.out)cards.push(card({gid:OL.out.gid,name:olNameOf(OL.out.uid),kind:'Einladung gesendet',detail:[olInviteGoal(OL.out.gid,OL.out.t),'Warte auf Antwort'].filter(Boolean).join(' · '),state:'waiting',actions:'<button class="btn g" data-o="cx">Abbrechen</button>'}));
 if(OL.sess&&!OL.sess.live)cards.push(card({gid:OL.sess.gid,name:OL.sess.names[OL.sess.role?0:1],kind:'Verbindung wird aufgebaut',state:'waiting',actions:'<button class="btn g" data-o="lv">Abbrechen</button>'}));
 for(const [u,v] of Object.entries(OL.INV)){
  if(!olAllowed(u)||!olInviteValid(v))continue;
  const room=olIsRoom(v),uid=olEsc(u);
  cards.push(card({gid:v.game,name:v.name,kind:room?(v.group?'Gruppeneinladung':'Lobby-Einladung'):'1 gegen 1',detail:room?'Online-Lobby':olInviteGoal(v.game,+v.t||5),state:'incoming',actions:'<button class="btn oi-primary" data-o="acc" data-u="'+uid+'">'+(room?'Beitreten':'Annehmen')+'</button><button class="btn g" data-o="dec" data-u="'+uid+'">Ablehnen</button><details class="oi-more"><summary aria-label="Weitere Optionen">⋯</summary><button class="btn g" data-o="block" data-u="'+uid+'">Blockieren</button></details>'}));
 }
 const box=$('#oli');if(!box)return;
 const html=cards.join('');if(box.dataset.inviteHTML!==html){box.dataset.inviteHTML=html;box.innerHTML=html;}
}
function olInvites(){
  for(const u in OL.INV){
    if(!olAllowed(u)||!olInviteValid(OL.INV[u]))continue;
    const k=u+OL.INV[u].mid;
    if(!OL.seen[k]){OL.seen[k]=1;snd(660,.12,'triangle');setTimeout(()=>snd(880,.15,'triangle'),130)}
  }
  olCards();
}
async function olPrepareGameAssets(gid){
 const ids=gid==='cup'?cupAll().filter(olDuelGame):[gid];
 await Promise.all(ids.filter(id=>window.LazyGames.has(id)&&!window.LazyGames.ready(id)).map(id=>window.LazyGames.load(id)));
}
async function olInvite(u,gid,t,{garage=false}={}){
  if(!olDuelGame(gid)&&gid!=='cup'){toast('Dieses Spiel unterstützt keine direkte Online-Herausforderung.');return}
  if(!olCanContact(u))return;
  if(gid==='robotforge'&&(window.GameSaves?.loading||window.GameSaves?.ownerReady===false)){toast('Spielstand wird noch geladen.');return}
  const account=OL.me;try{await olPrepareGameAssets(gid)}catch(error){console.error('Play2Gether Online-Spielstart:',gid,error);toast('Spiel konnte nicht geladen werden ('+(window.LazyGames.describeError?.(error)||'Startfehler')+').');return}if(OL.me!==account||!olCanContact(u))return;
  if(typeof RTCPeerConnection!=='function'||!['garagerepublic','robotforge'].includes(gid)&&typeof cv.captureStream!=='function'){toast('Dieser Browser kann keine Online-Spiele hosten. Versuche es mit einem anderen Browser.');return}
  t=gid==='garagerepublic'&&!garage?3:[3,5,7].includes(Number(t))?Number(t):5;
  if(OL.out||OL.sess)return;
  const showroom=gid==='garagerepublic'&&garageVisibleCard(u)?.gr?.open===true;
  if(!OL.F[u]||OL.P[u]?.g&&!showroom){toast(olNameOf(u)+' ist gerade nicht frei.');return}
  const me=OL.me,mid=OL.db.ref('matches').push().key;
  OL.out={mid,uid:u,gid,t,timer:setTimeout(()=>olCancelOut('Keine Antwort von '+olNameOf(u)+'.'),60000)};
  olClose();olCards();
  try{
    const ts=olTS();
    await OL.db.ref().update({['matches/'+mid]:{host:me,guest:u,hn:OL.name,gn:olNameOf(u),game:gid,t,state:'invited',ts,hc:ocI()},['expiry/matches/'+mid]:ts});
    if(OL.out?.mid!==mid)return;
    await olWriteInvite(u,{mid,name:OL.name,game:gid,t,ts:olTS()});
    if(OL.out?.mid!==mid)return;
    const r=OL.db.ref('matches/'+mid);OL.out.r=r;
    r.on('value',s=>{
      const v=s.val();if(!OL.out||OL.out.mid!=mid||!v)return;
      if(v.state=='declined')olCancelOut(olNameOf(u)+' hat abgelehnt.');
      else if(v.state=='accepted'){const o=OL.out;clearTimeout(o.timer);r.off();OL.out=null;olCards();olHost(o,v)}
    });
  }catch(e){olCancelOut(olMsg(e))}
}
function olCancelOut(msg){
  const o=OL.out;if(!o)return;
  clearTimeout(o.timer);if(o.r)o.r.off();OL.out=null;olCards();
  try{OL.db.ref('invites/'+o.uid+'/'+OL.me).remove();OL.db.ref('matches/'+o.mid).remove()}catch(e){}
  if(msg)toast(msg);
}
async function olDecline(u,quiet){
  const v=OL.INV[u];if(!v)return;
  const invite='invites/'+OL.me+'/'+u;
  try{
    if(olIsRoom(v))await OL.db.ref(invite).remove();
    else await OL.db.ref().update({[invite]:null,['matches/'+v.mid+'/state']:'declined'});
  }catch(e){
    // Eine bereits zurückgezogene Herausforderung hat keinen aktiven Match-Eintrag mehr.
    try{await OL.db.ref(invite).remove()}catch(_){if(!quiet)toast(olMsg(e))}
  }
  if(!quiet)olCards();
}
const olAccepting=new Set();
async function olAccept(u){
  if(!olCanContact(u)||olAccepting.size)return;
  olAccepting.add(u);
  try{await olAcceptOnce(u)}finally{olAccepting.delete(u)}
}
async function olAcceptOnce(u){
  if(!olCanContact(u))return;
  const v=OL.INV[u];if(!olInviteValid(v)||OL.sess||OL.out)return;
  const invite='invites/'+OL.me+'/'+u;
  if(olIsRoom(v)){
    olClose();olCards();
    if(await olJoinRoom(v.code||String(v.mid).slice(5),v.game)){
      try{await OL.db.ref(invite).remove()}catch(e){toast(olMsg(e))}
    }
    return
  }
  try{
    if(typeof RTCPeerConnection!=='function'){toast('Dieser Browser unterstützt keine direkte Online-Verbindung.');return}
    const path='matches/'+v.mid;
    const m=(await OL.db.ref(path).once('value')).val();
    if(!m||m.state!=='invited'){await OL.db.ref(invite).remove();toast('Die Herausforderung ist nicht mehr gültig.');return}
    if(m.guest!==OL.me||m.host!==u||m.game!==v.game){toast('Die Einladung passt nicht mehr zum Match.');return}
    if(m.game==='robotforge'&&(window.GameSaves?.loading||window.GameSaves?.ownerReady===false)){toast('Spielstand wird noch geladen.');return}
    const account=OL.me;await olPrepareGameAssets(m.game);if(OL.me!==account||OL.sess||OL.out||OL.INV[u]?.mid!==v.mid||!olCanContact(u))return;
    const gc=ocI();
    await OL.db.ref().update({[invite]:null,[path+'/gc']:gc,[path+'/state']:'accepted'});
    await olGuest(v.mid,Object.assign(m,{gc}));
  }catch(e){toast(olMsg(e))}
}

/* Shared room startup for creating, accepting invitations, and entering codes. */
async function olStartRoomGame(gid){
 const race=gid==='driftrace',game=race?'driftduell':gid;
 const account=OL.me,db=OL.db,previous=cur,ticket=++window.LazyGames.ticket;
 try{
  await olPrepareGameAssets(game);
 }catch(error){
  if(ticket===window.LazyGames.ticket){console.error('Room asset download failed:',game,error);toast('Spieldateien konnten nicht geladen werden. Bitte erneut versuchen.')}
  return false
 }
 if(ticket!==window.LazyGames.ticket||cur!==previous||OL.me!==account||OL.db!==db||ON||OL.sess||OL.out||LUN.ref)return false;
 try{
  const opened=await start(game,0,race?{mode:'race'}:undefined);
  if(opened!==true)return false;
  if(gdef?.id!==game||typeof cur?.joinCode!=='function'||typeof cur?.canJoin!=='function')throw Error('Room game API missing');
  return true
 }catch(error){
  console.error('Room initialization failed:',game,error);
  if(OL.me===account&&!ON&&!OL.sess&&!LUN.ref){
   try{toMenu()}catch(cleanupError){console.warn('Room startup cleanup failed:',cleanupError)}
   toast('Spiel konnte nicht gestartet werden. Bitte erneut versuchen.');
  }
  return false
 }
}
/* Einladung in einen Online-Raum annehmen */
async function olJoinRoom(code,gid,resume=null){
 if(!olRoomGame(gid))return false;
 if(ON||OL.sess||OL.out||LUN.ref){toast('Beende zuerst dein aktuelles Online-Spiel.');return false}
 const account=OL.me,db=OL.db,game=gid==='driftrace'?'driftduell':gid;
 if(cur&&gdef?.id===game&&cur.canJoin&&gid!=='driftrace'){
  if(!cur.canJoin()){toast('Öffne zuerst das Spielmenü oder verlasse den aktuellen Raum.');return false}
 }else{
  if(cur)toMenu();
  cup=null;if(!await olStartRoomGame(gid))return false;
 }
 if(OL.me!==account||OL.db!==db||ON||OL.sess||OL.out||LUN.ref||gdef?.id!==game||!cur?.canJoin?.()||typeof cur.joinCode!=='function')return false;
 if(resume&&(!olLobbyAccount()||OL.me!==resume.uid||!luResumeGame(gid)||resume.code!==code))return false;
 try{return (await (resume?cur.joinCode(code,resume):cur.joinCode(code)))===true}
 catch(error){console.warn('Room join failed:',gid,error);toast(olMsg(error));return false}
}

/* Central lobby entry: keep existing game-specific room ownership and rules. */
const olLobbyCode=value=>{
 const code=typeof value==='string'?value.trim().toUpperCase():'';
 return /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(code)?code:null
};
function olLobbyLink(value,base=location.href){
 const code=olLobbyCode(value);if(!code)return null;
 const url=new URL(base);url.search='';url.hash='room='+code;return url.href
}
function olLobbyLinkCode(hash){
 const m=/^#room=([A-Za-z0-9]{20})$/.exec(hash||'');return m?olLobbyCode(m[1]):null
}
function olLobbyGames(){
 return [...GAMES.filter(g=>olOnlineGame(g.id)).map(g=>({id:g.id,name:g.n,kind:g.id==='puzzleatlas'?'coop':olRoomGame(g.id)?'room':'duel'})),{id:'driftrace',name:'Drift Duell · Race',kind:'room'}].sort((a,b)=>a.name.localeCompare(b.name,'de'))
}
function olLobbyBlocked(){return !!(ON||OL.sess||OL.out||OL.deleting||(typeof LUN!=='undefined'&&LUN.ref))}
function olLobbyAccount(){return OL.me&&OL.auth?.currentUser?.uid===OL.me&&OL.db&&!OL.profileState&&OL.blocksReady}
function olLobbyOpen(id){
 if(!olLobbyGames().some(g=>g.id===id)||olLobbyBlocked())return false;
 if(!olLobbyAccount()){olOpen();toast('Bitte anmelden und das Profil vollständig laden.');return false}
 if(id==='driftrace'){olClose();if(cur)toMenu();cup=null;return olStartRoomGame(id)}
 return olOpenGame(id)
}
let olLobbyJoining=false;
async function olLobbyResume(){
 if(olLobbyJoining||olLobbyBlocked()||cur||!olLobbyAccount())throw Error('Beende zuerst das laufende Spiel und melde dich an.');
 const ticket=luResumeCandidate();if(!ticket)throw Error('Kein Wiederbeitritt verfügbar.');
 olLobbyJoining=true;
 try{
  const joined=await olJoinRoom(ticket.code,ticket.game,ticket);
  if(joined!==true)throw Error('Wiederbeitritt nicht möglich. Prüfe, ob die Partie noch läuft.');
  return true;
 }finally{olLobbyJoining=false}
}
async function olLobbyEnter(value){
 const code=olLobbyCode(value);
 if(!code)throw Error('Bitte einen gültigen 20-stelligen Raumcode eingeben.');
 if(olLobbyJoining||olLobbyBlocked()||cur)throw Error('Beende zuerst das laufende Spiel oder die Einladung.');
 if(!olLobbyAccount()){olOpen();throw Error('Bitte zuerst anmelden und das Profil vollständig laden.')}
 const me=OL.me,db=OL.db;
 olLobbyJoining=true;
 try{
  // Only the existing public-to-authenticated game identifier is requested.
  // Never query the rooms collection or expose a room snapshot to non-members.
  const snapshot=await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('Zeitüberschreitung beim Suchen der Lobby.')),8000);
   Promise.resolve(db.ref('rooms/'+code+'/game').once('value')).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
  });
  const gid=snapshot.val();
  if(OL.me!==me||OL.db!==db||!olLobbyAccount()||olLobbyBlocked()||cur)throw Error('Konto oder Spiel wurde gewechselt.');
  if(!olRoomGame(gid))throw Error('Lobby nicht gefunden oder nicht mehr geöffnet.');
  const joined=await olJoinRoom(code,gid);
  if(joined!==true)throw Error('Beitritt nicht möglich. Der Raum ist möglicherweise voll oder geschlossen.');
  return true;
 }catch(e){if(/permission|denied/i.test(String(e?.code||e?.message||'')))throw Error('Lobby nicht verfügbar oder kein Zugriff.');throw e}
 finally{olLobbyJoining=false}
}
function olLobbyShareRoom(){
 const r=typeof LUN!=='undefined'?LUN:null;
 if(!olLobbyAccount()||!r?.ref||r.room?.status!=='lobby'||!olLobbyCode(r.code))return;
 const link=olLobbyLink(r.code);
 if(!navigator.clipboard?.writeText){toast('Einladungslink kann hier nicht kopiert werden. Nutze den Raumcode.');return}
 navigator.clipboard.writeText(link).then(()=>toast('Einladungslink kopiert. Nur mit gewünschten Mitspielern teilen.')).catch(()=>toast('Link konnte nicht kopiert werden. Nutze den Raumcode.'));
}
// Public directory is opt-in per room, private by default. Only a host can
// advertise a waiting room; the existing room/seat rules still govern joining.
const OL_LOBBY_LEASE=120000;
let olPublicRoom=null,olPublicQueue=Promise.resolve();
function olPublicRoomInfo(){
 const r=typeof LUN!=='undefined'?LUN:null;
 if(!olLobbyAccount()||!r?.ref||r.role!=='host'||r.room?.host!==OL.me||r.room?.status!=='lobby'||r.room.access==='invite'||!olLobbyCode(r.code)||!olRoomGame(r.room.game))return null;
 const seats=Object.values(r.room.seats||{}),players=seats.filter(s=>s?.k==='p').length,open=seats.filter(s=>s?.k==='open').length;
 if(!open||!players)return null;
 return {code:r.code,game:r.room.game,players,open}
}
function olPublicQueueWork(fn){
 const result=olPublicQueue.then(fn,fn);olPublicQueue=result.catch(()=>{});return result
}
function olPublicStop(){
 const previous=olPublicRoom;if(!previous)return Promise.resolve();
 olPublicRoom=null;clearInterval(previous.timer);
 return olPublicQueueWork(async()=>{
  if(OL.me!==previous.uid||OL.db!==previous.db)throw Error('Konto wurde gewechselt.');
  // Do not remove a different room advertised by another tab of this account.
  await previous.ref.transaction(v=>v==null?null:v.code===previous.code?null:undefined,undefined,false);
 }).then(()=>true,()=>false);
}
function olPublicRefresh(state){
 if(olPublicRoom!==state||state.busy)return Promise.resolve(false);
 state.busy=true;
 return olPublicQueueWork(async()=>{
  const info=olPublicRoomInfo();
  if(olPublicRoom!==state||!info||info.code!==state.code||OL.me!==state.uid||OL.db!==state.db)return false;
  await state.ref.set({...info,ts:olTS()});
  return olPublicRoom===state;
 }).catch(error=>{
  if(olPublicRoom===state){
   if(/permission|denied/i.test(String(error?.code||error?.message||''))){void olPublicStop();toast('Öffentliche Lobbys sind nicht verfügbar. Der Raum bleibt über seinen Code erreichbar.')}
   else toast('Lobby-Verzeichnis vorübergehend nicht erreichbar.');
  }
  return false
 }).finally(()=>{state.busy=false;olLobbyShareButton()});
}
function olPublicToggle(){
 if(olPublicRoom){void olPublicStop().then(ok=>toast(ok?'Öffentliche Freigabe beendet.':'Freigabe konnte nicht bestätigt werden. Der Eintrag läuft automatisch ab.'));olLobbyShareButton();return}
 const info=olPublicRoomInfo();if(!info)return;
 const state={uid:OL.me,db:OL.db,code:info.code,ref:OL.db.ref('lobbyDirectory/'+OL.me),busy:false,timer:null};
 olPublicRoom=state;state.timer=setInterval(()=>{if(!olPublicRoomInfo()||olPublicRoomInfo().code!==state.code)void olPublicStop();else void olPublicRefresh(state)},45000);
 olLobbyShareButton();void olPublicRefresh(state).then(ok=>{if(ok)toast('Lobby ist öffentlich auffindbar.')});
}
async function olPublicList(){
 if(!olLobbyAccount())throw Error('Melde dich an, um öffentliche Lobbys zu sehen.');
 const me=OL.me,db=OL.db;
 const query=db.ref('lobbyDirectory').orderByChild('ts').startAt(olNow()-OL_LOBBY_LEASE).limitToLast(50);
 const snap=await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('Lobby-Verzeichnis antwortet nicht.')),8000);
  Promise.resolve(query.once('value')).then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
 });
 if(!olLobbyAccount()||OL.me!==me||OL.db!==db)throw Error('Konto wurde gewechselt.');
 return Object.entries(snap.val()||{}).filter(([uid,v])=>v&&uid!==me&&olAllowed(uid)&&olLobbyCode(v.code)===v.code&&olRoomGame(v.game)&&Number.isFinite(v.ts)&&v.ts>=olNow()-OL_LOBBY_LEASE&&Number.isInteger(v.players)&&v.players>=1&&Number.isInteger(v.open)&&v.open>=1&&v.players+v.open<=(v.game==='ludo'?4:10)).map(([,v])=>({code:v.code,game:v.game,players:v.players,open:v.open,ts:v.ts})).sort((a,b)=>b.ts-a.ts)
}
let olAccessBusy=false;
async function olLobbyAccess(){
 const r=typeof LUN!=='undefined'?LUN:null;
 if(olAccessBusy||!olLobbyAccount()||!r?.ref||r.role!=='host'||r.room?.host!==OL.me||r.room?.status!=='lobby')return;
 const ref=r.ref,uid=OL.me,code=r.code,mode=r.room.access==='invite'?'code':'invite';
 olAccessBusy=true;olLobbyShareButton();
 try{
  if(mode==='invite'&&olPublicRoom&&!(await olPublicStop()))throw Error('Öffentliche Freigabe konnte nicht beendet werden.');
  if(OL.me!==uid||LUN.ref!==ref||LUN.code!==code||LUN.room?.status!=='lobby')return;
  // Do not change the setting until Firebase has accepted it.
  await ref.child('access').set(mode);
  if(OL.me===uid&&LUN.ref===ref)toast(mode==='invite'?'Nur ausdrücklich eingeladene Spieler können beitreten.':'Beitritt mit Raumcode erlaubt.');
 }catch(e){if(OL.me===uid&&LUN.ref===ref)toast('Lobby-Zugriff konnte nicht geändert werden. '+olMsg(e))}
 finally{olAccessBusy=false;olLobbyShareButton()}
}
let olGroupInviteBusy=false;
function olGroupInviteRoom(){
 const r=typeof LUN!=='undefined'?LUN:null;
 if(!olLobbyAccount()||!r?.ref||r.role!=='host'||r.room?.host!==OL.me||r.room?.status!=='lobby'||!olLobbyCode(r.code)||!olRoomGame(r.room.game))return null;
 if(!Object.values(r.room.seats||{}).some(s=>s?.k==='open'))return null;
 return r;
}
function olLobbyGroupInvite(){
 const r=olGroupInviteRoom();if(!r||olGroupInviteBusy||document.querySelector('.ol-group-invite-dialog[open]'))return;
 window.directChat?.sync();
 const uid=OL.me,db=OL.db,code=r.code,roomRef=r.ref;
 const valid=()=>OL.me===uid&&OL.db===db&&olGroupInviteRoom()?.ref===roomRef&&LUN.code===code;
 const dialog=document.createElement('dialog');dialog.className='ol-group-invite-dialog oi-group-dialog';dialog.setAttribute('aria-label','Chatgruppe einladen');
 const node=(tag,cls,value)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(value!=null)e.textContent=value;return e};
 const heading=node('h3','','Chatgruppe einladen');
 const header=node('header','oi-group-header'),game=node('div','oi-room-summary');
 const art=node('div','');art.innerHTML=olInviteArtwork(r.room.game);
 const roomText=node('div','oi-card-copy');roomText.append(node('small','oi-kind','Online-Lobby'),node('strong','',olGameName(r.room.game)));const seats=node('small','');roomText.append(seats);game.append(art,roomText);
 const close=node('button','btn g oi-close','×');close.type='button';close.setAttribute('aria-label','Schließen');close.onclick=()=>dialog.close();header.append(heading,close);
 const search=node('input','oi-group-search');search.type='search';search.placeholder='Chatgruppen suchen …';search.setAttribute('aria-label','Chatgruppen suchen');
 const list=node('div','oi-group-list'),preview=node('section','oi-member-preview');list.setAttribute('aria-label','Chatgruppen');
 const message=node('p','oi-status');message.setAttribute('role','status');
 const actions=node('footer','ol-group-invite-actions');
 const cancel=node('button','btn g','Schließen');cancel.type='button';cancel.onclick=()=>dialog.close();
 const send=node('button','btn oi-primary','Alle einladen');send.type='button';
 let selected=null,lastSignature='',lastPreview='';
 function refresh(){
  if(!valid()){if(dialog.open)dialog.close();return;}
  if(olGroupInviteBusy)return;
  const groups=window.groupChat?.lobbyGroups?.()||[];
  const occupied=new Set(Object.values(LUN.room.seats||{}).filter(s=>s?.k==='p').map(s=>s.uid));
  const open=Object.values(LUN.room.seats||{}).filter(s=>s?.k==='open').length;
  seats.textContent=occupied.size+' Spieler · '+open+' frei';
  const term=search.value.trim().toLocaleLowerCase('de'),visible=groups.filter(g=>g.name.toLocaleLowerCase('de').includes(term));
  if(!groups.some(g=>g.id===selected))selected=null;
  const state=u=>occupied.has(u)?'Im Raum':!olAllowed(u)?'Nicht verfügbar':Number(LUN.inv[u])>olNow()-45000?'Eingeladen':OL.P[u]?(OL.P[u].g?'Spielt':'Online'):'Offline';
  const eligible=m=>olAllowed(m.uid)&&!occupied.has(m.uid)&&!(Number(LUN.inv[m.uid])>olNow()-45000);
  const signature=JSON.stringify([visible,selected,visible.map(g=>g.members.map(m=>state(m.uid)))]);
  if(signature!==lastSignature){
   lastSignature=signature;list.replaceChildren();
   for(const g of visible){
    const row=node('button','oi-group-option'+(selected===g.id?' selected':''));row.type='button';row.setAttribute('aria-pressed',String(selected===g.id));
    const avatar=node('span','oi-avatar');window.groupChat.paintAvatar(avatar,g);
    const copy=node('span','oi-group-copy');copy.append(node('strong','',g.name),node('small','',g.count+' Mitglieder · '+g.members.filter(eligible).length+' einladbar'));
    row.append(avatar,copy,node('span','oi-check',selected===g.id?'✓':'›'));row.onclick=()=>{selected=g.id;refresh()};list.append(row);
   }
   if(!visible.length)list.append(node('p','oi-empty',term?'Keine passenden Gruppen.':'Keine Chatgruppen.'));
  }
  const group=groups.find(g=>g.id===selected);
  const pSig=JSON.stringify([group?.id,group?.members?.map(m=>[m.uid,m.name,state(m.uid)]),group&&olPeerOrder(group.members.map(m=>m.uid))]);
  if(pSig!==lastPreview){
   lastPreview=pSig;preview.replaceChildren();preview.hidden=!group;
   if(group){preview.append(node('h4','','Mitglieder'));for(const uid of olPeerOrder(group.members.map(m=>m.uid))){const m=group.members.find(x=>x.uid===uid);const line=node('div','oi-member-row');line.append(node('span','oi-member-name',m.name),node('small','oi-member-status',state(m.uid)));preview.append(line)}}
  }
  const n=group?.members.filter(eligible).length||0;
  send.textContent=n?'Einladen ('+n+')':'Alle einladen';send.disabled=!n||OL.firebaseConnected===false;
 }
 search.oninput=refresh;
 send.onclick=async()=>{
  if(!valid()||olGroupInviteBusy||!selected)return;
  const gid=selected;olGroupInviteBusy=true;send.disabled=true;list.inert=true;
  message.textContent='Wird gesendet …';
  try{
   const members=await window.groupChat.lobbyMembers(gid);
   if(!valid())throw Error('Die Lobby ist nicht mehr verfügbar.');
   const seated=new Set(Object.values(LUN.room.seats||{}).filter(s=>s?.k==='p').map(s=>s.uid));
   const eligible=members.filter(u=>olAllowed(u)&&!seated.has(u)&&!(Number(LUN.inv[u])>olNow()-45000));
   let sent=0,failed=0;
   // Small batches keep notification fan-out bounded; individual failures do not cancel the group.
   for(let i=0;i<eligible.length;i+=5){
    if(!valid())throw Error('Lobby wurde geschlossen oder ist voll. '+sent+' Einladungen gesendet.');
    await Promise.all(eligible.slice(i,i+5).map(async u=>{
     if(!valid()||!olAllowed(u))return;
     try{
      await olWriteInvite(u,{mid:'room:'+code,code,group:gid,name:OL.name,game:LUN.room.game,t:0,ts:olTS()});
      if(OL.me===uid&&LUN.code===code&&LUN.ref===roomRef)LUN.inv[u]=olNow();
      sent++;
     }catch(_){failed++;}
    }));
   }
   message.textContent=sent+' Einladungen gesendet'+(members.length>eligible.length?' · '+(members.length-eligible.length)+' bereits im Raum, blockiert oder kürzlich eingeladen':'')+(failed?' · '+failed+' nicht zugestellt':'')+'.';
   if(sent)toast(sent+' Gruppen-Einladungen gesendet.');
   window.luFr?.();
  }catch(e){message.textContent=e.message||'Gruppeneinladung fehlgeschlagen.';}
  finally{olGroupInviteBusy=false;list.inert=false;if(dialog.open)refresh();olLobbyShareButton();}
 };
 actions.append(cancel,send);dialog.append(header,game,search,list,preview,message,actions);document.body.append(dialog);
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 const timer=setInterval(refresh,1000);dialog.addEventListener('close',()=>{clearInterval(timer);dialog.remove()},{once:true});
 dialog.showModal();refresh();close.focus({preventScroll:true});
}
// The actual in-game lobby, not the invitation notification.
function olRoomFriendCards(room){
 const occupied=new Set(Object.values(room.seats||{}).filter(p=>p.k==='p').map(p=>p.uid));
 const friends=Object.keys(OL.F||{}).filter(u=>!occupied.has(u)&&olAllowed(u));
 return olPeerCards(friends,u=>{
  const name=olNameOf(u),busy=!!OL.P[u]?.g,sent=Number(LUN.inv[u])>olNow()-45000;
  const status=sent?'Eingeladen':busy?'Im Spiel':OL.P[u]?'Online':'Offline';
  return '<div class="rl-friend"><span class="rl-avatar">'+olEsc(name.slice(0,2).toUpperCase())+'</span><div class="rl-person"><strong>'+olEsc(name)+'</strong><small><i class="rl-dot '+(OL.P[u]&&!busy?'online':busy?'busy':'')+'"></i>'+status+'</small></div><button type="button" class="btn rl-invite" data-lu="inv" data-u="'+olEsc(u)+'" '+(busy||sent?'disabled':'')+'>'+(sent?'✓':busy?'–':'Einladen')+'</button></div>';
 })||'<p class="rl-empty">'+(Object.keys(OL.F||{}).length?'Keine weiteren Freunde.':'Keine Freunde.')+'</p>'+(Object.keys(OL.F||{}).length?'':'<button type="button" class="btn g" data-lu="frs">Freunde hinzufügen</button>');
}
function olRoomLobbyHTML(room,seats,colors,ready,extra=''){
 const host=LUN.role==='host',players=seats.filter(p=>p.k==='p').length,open=seats.filter(p=>p.k==='open').length;
 const active=seats.filter(p=>p.k==='p'||p.k==='cpu').length;
 const slots=seats.map((p,i)=>{
  const occupied=p.k==='p',name=occupied?p.name||'Spieler':p.k==='cpu'?'Computer':p.k==='open'?'Freier Platz':'Deaktiviert';
  const role=occupied?(p.uid===room.host?'Host':p.uid===OL.me?'Du':'Verbunden'):p.k==='open'?'Offen':p.k==='cpu'?'KI':'Aus';
  const control=!host||i===0?'':occupied?'<button type="button" class="btn g rl-remove" data-lu="sk" data-s="'+i+'" data-v="open" aria-label="Spieler entfernen">×</button>':'<div class="rl-seat-controls" role="group" aria-label="Platz '+(i+1)+'">'+[['open','Offen'],['cpu','KI'],['off','Aus']].map(([v,label])=>'<button type="button" data-lu="sk" data-s="'+i+'" data-v="'+v+'" aria-pressed="'+(p.k===v)+'" class="'+(p.k===v?'selected':'')+'">'+label+'</button>').join('')+'</div>';
  return '<article class="rl-seat" data-seat-state="'+olEsc(p.k)+'" style="--seat-color:'+olEsc(colors[i]||'#9ca3af')+'"><div class="rl-seat-id"><span class="rl-avatar">'+(occupied?olEsc(name.slice(0,2).toUpperCase()):p.k==='cpu'?'KI':p.k==='open'?'+':'–')+'</span><div class="rl-person"><small>Platz '+(i+1)+'</small><strong>'+olEsc(name)+'</strong><small>'+role+'</small></div>'+ (occupied?control:'')+'</div>'+(!occupied?control:'')+'</article>';
 }).join('');
 const invite=host&&open?'<aside class="rl-panel rl-invite-panel"><div class="rl-section-head"><h3>Einladen</h3></div><button type="button" class="btn rl-group-btn" data-room-group-invite>Chatgruppe einladen <span>›</span></button><h4>Freunde</h4><div id="lufr" class="rl-friends">'+olRoomFriendCards(room)+'</div></aside>':'';
 return '<main class="p2g-room-lobby"><header class="rl-header">'+olInviteArtwork(room.game)+'<div class="rl-heading"><small>ONLINE-LOBBY</small><h2>'+olEsc(olGameName(room.game))+'</h2><span>'+players+' Spieler · '+open+' frei'+(active>players?' · '+(active-players)+' KI':'')+'</span></div><div class="rl-code"><label for="luroomcode">Raumcode</label><div><input id="luroomcode" readonly value="'+olEsc(LUN.code)+'" aria-label="Raumcode"><button type="button" class="btn g" data-lu="copycode">Kopieren</button></div></div></header><div class="rl-grid'+(invite?'':' rl-single')+'"><section class="rl-panel"><div class="rl-section-head"><h3>Spielerplätze</h3><span>'+players+' / '+seats.length+'</span></div><div class="rl-seats">'+slots+'</div>'+extra+'</section>'+invite+'</div><footer class="rl-footer"><button type="button" class="btn g" data-lu="leave">Verlassen</button>'+(host?'<div class="rl-footer-action"><small>'+(!ready?(open?'Offene Plätze besetzen oder schließen':'Mindestens 2 Spieler erforderlich'):'')+'</small><button type="button" class="btn rl-start" data-lu="start" '+(ready?'':'disabled')+'>Spiel starten</button></div>':'<span>Warte auf den Host</span>')+'</footer></main>';
}
// Keep the game toolbar out of the room lobby. The room-specific actions
// live in one compact options menu; all existing authorization checks remain.
function olInlineLobbyTools(){
 const ov=document.getElementById('ov'),room=typeof LUN!=='undefined'?LUN:null;
 const panel=ov?.querySelector('.p2g-room-lobby,.nr-lobby')||Array.from(ov?.querySelectorAll('.luwrap')||[]).find(el=>el.querySelector('#luroomcode'));
 const visible=!!(panel&&room?.ref&&room.room?.status==='lobby'&&ov.style.display!=='none'&&document.body.classList.contains('playing'));
 document.body.classList.toggle('p2g-clean-room-lobby',visible);
 if(!visible)return;
 const target=panel.querySelector('.rl-header,.nr-side,.lucode')||panel;
 let tools=panel.querySelector('.rl-lobby-tools');
 if(!tools){
  tools=document.createElement('div');tools.className='rl-lobby-tools';
  tools.innerHTML='<details class="rl-room-options"><summary aria-label="Lobbyoptionen">⋯ <span>Optionen</span></summary><div class="rl-room-options-menu"></div></details><span class="rl-room-warning" role="status" hidden></span>';
  target.append(tools);
 }
 const menu=tools.querySelector('.rl-room-options-menu'),details=tools.querySelector('details');
 const ids=['ol-lobby-share','ol-lobby-access','ol-lobby-publish','ol-lobby-group-invite'];
 let count=0;
 for(const id of ids){
  const original=document.getElementById(id);
  let btn=menu.querySelector('[data-lobby-control="'+id+'"]');
  const groupInline=id==='ol-lobby-group-invite'&&!!panel.querySelector('[data-room-group-invite]');
  if(!original||original.hidden||groupInline){if(btn)btn.hidden=true;continue;}
  if(!btn){btn=document.createElement('button');btn.type='button';btn.className='btn g';btn.dataset.lobbyControl=id;btn.onclick=()=>{details.open=false;original.click()};menu.append(btn);}
  btn.hidden=false;btn.disabled=original.disabled;btn.textContent=original.textContent;
  if(original.hasAttribute('aria-pressed'))btn.setAttribute('aria-pressed',original.getAttribute('aria-pressed'));
  count++;
 }
 details.hidden=!count;
 const warning=tools.querySelector('.rl-room-warning'),connection=document.getElementById('ol-connection');
 const showWarning=connection&&!connection.hidden&&connection.dataset.state!=='connected';
 warning.hidden=!showWarning;if(showWarning&&warning.textContent!==connection.textContent)warning.textContent=connection.textContent;
 tools.hidden=!count&&!showWarning;
}
function olLobbyShareButton(){
 const bar=document.getElementById('gt')?.parentElement;if(!bar)return;
 let b=document.getElementById('ol-lobby-share');
 if(!b){b=document.createElement('button');b.type='button';b.id='ol-lobby-share';b.className='btn g';b.textContent='Einladungslink';b.onclick=olLobbyShareRoom;bar.append(b)}
 const r=typeof LUN!=='undefined'?LUN:null;
 if(typeof olRoomConnectionPaint==='function')olRoomConnectionPaint();
 if(r?.ref&&r.room&&OL.firebaseConnected===true&&r.health?.ref!==r.ref&&typeof luPulse==='function')luPulse();
 b.hidden=!olLobbyAccount()||!r?.ref||r.room?.status!=='lobby'||r.room.access==='invite'||!olLobbyCode(r.code);
 let access=document.getElementById('ol-lobby-access');
 if(!access){access=document.createElement('button');access.type='button';access.id='ol-lobby-access';access.className='btn g';access.onclick=olLobbyAccess;bar.append(access)}
 access.hidden=!olLobbyAccount()||!r?.ref||r.role!=='host'||r.room?.host!==OL.me||r.room?.status!=='lobby';
 access.disabled=olAccessBusy||OL.firebaseConnected===false;access.textContent=r?.room?.access==='invite'?'Zugang: nur Einladung':'Zugang: Raumcode';access.setAttribute('aria-pressed',String(r?.room?.access==='invite'));
 let group=document.getElementById('ol-lobby-group-invite');
 if(!group){group=document.createElement('button');group.type='button';group.id='ol-lobby-group-invite';group.className='btn g';group.textContent='Chatgruppe einladen';group.onclick=olLobbyGroupInvite;bar.append(group)}
 group.hidden=!olGroupInviteRoom();group.disabled=olGroupInviteBusy||OL.firebaseConnected===false;
 const info=olPublicRoomInfo();
 if(olPublicRoom&&(!info||info.code!==olPublicRoom.code))void olPublicStop();
 let publish=document.getElementById('ol-lobby-publish');
 if(!publish){publish=document.createElement('button');publish.type='button';publish.id='ol-lobby-publish';publish.className='btn g';publish.onclick=olPublicToggle;bar.append(publish)}
 publish.hidden=!info;publish.textContent=olPublicRoom?'Nicht mehr öffentlich':'Öffentlich auflisten';
 publish.setAttribute('aria-pressed',String(!!olPublicRoom));
 olInlineLobbyTools();
}
// Room renderers replace the overlay after Firebase listeners run. Refresh the
// inline controls on the new root as well as on every room state change.
const olLobbyOverlay=document.getElementById('ov');
if(olLobbyOverlay)new MutationObserver(()=>olInlineLobbyTools()).observe(olLobbyOverlay,{childList:true,attributes:true,attributeFilter:['style']});

/* ---- Klick-Verteilung ---- */
document.addEventListener('click',e=>{
  if(e.target.closest('[data-room-group-invite]')){e.preventDefault();olLobbyGroupInvite();return;}
  const b=e.target.closest('[data-o]');
  if(!b){
    // Row padding is clickable too, but never turn an action or disabled control into navigation.
    const row=e.target.closest('#oll .ol-profile-row[data-profile-uid]');
    if(row&&!e.target.closest('.acts,button,a,input,select,textarea')&&!OL.deleting){
      if(window.PlatformDashboard?.openFriendProfile(row.dataset.profileUid))olClose();
      return;
    }
    if(e.target.id=='olp')olClose();return;
  }
  const o=b.dataset.o,u=b.dataset.u;
  if(OL.deleting)return;
  if(o=='dm'){olClose();directChat.open(u);return}
  if(o=='friend-profile'){if(window.PlatformDashboard?.openFriendProfile(u))olClose();return}
  if(o=='block')return olBlock(u);
  if(o=='unblock')return olUnblock(u);
  if(o=='delete-open'){OL.view='delete';OL.deleteError='';olRender();return}
  if(o=='delete-confirm')return olDeleteAccount();
  if(o=='close')olClose();
  else if(o=='retry'){OL.err='';olInit()}
  else if(o=='profile-retry'){const account=OL.auth?.currentUser;if(account)olIn(account)}
  else if(o=='profile-repair'){olRepairApp()}
  else if(o=='profile-transport'){olSwitchTransport()}
  else if(o=='profile-session'){olRefreshSession()}
  else if(o=='profile-reset-connection'){olResetConnectionMetadata()}
  else if(o=='profile-sdk'){olSwitchSdk()}
  else if(o=='m1'||o=='m2'){OL.mode=o=='m1'?'login':'reg';OL.err='';olRender()}
  else if(o=='go')olAuth(OL.mode,($('#olu')||{}).value,($('#olw')||{}).value);
  else if(o=='out')olLogout();
  else if(o=='push')window.gameNotifications?.toggle();
  else if(o=='tab'){OL.tab=b.dataset.v;olUpd()}
  else if(o=='req')olReq(u);
  else if(o=='af')olAccFr(u);
  else if(o=='df')OL.db.ref('requests/'+OL.me+'/'+u).remove();
  else if(o=='rm'){if(confirm('Freund '+olNameOf(u)+' entfernen?'))olRm(u)}
  else if(o=='addf')olAddName();
  else if(o=='ch'){OL.pick=u;OL.inviteGame=olDuelGame(OL.quickGame)?OL.quickGame:null;OL.inviteSearch='';OL.view='games';olRender()}
  else if(o=='qt'){OL.t=+b.dataset.v;olRender()}
  else if(o=='quick-clear'){OL.quickGame=null;olRender()}
  else if(o=='back'){OL.view='main';olRender()}
  else if(o=='tt'){const scroll=$('#olp .oi-game-grid')?.scrollTop||0;OL.t=+b.dataset.v;olRender();const grid=$('#olp .oi-game-grid');if(grid)grid.scrollTop=scroll;$('#olp .oi-goal button.on')?.focus({preventScroll:true})}
  else if(o=='invite-pick'){const scroll=$('#olp .oi-game-grid')?.scrollTop||0;OL.inviteGame=b.dataset.g;olRender();const grid=$('#olp .oi-game-grid');if(grid){grid.scrollTop=scroll;grid.querySelector('.selected')?.focus({preventScroll:true})}}
  else if(o=='invite-send'){if(OL.inviteGame)olInvite(OL.pick,OL.inviteGame,OL.t||S.t)}
  else if(o=='pg')olInvite(OL.pick,b.dataset.g,OL.t||S.t);
  else if(o=='cx')olCancelOut();
  else if(o=='lv')olLeave();
  else if(o=='acc')olAccept(u);
  else if(o=='dec')olDecline(u);
});
document.addEventListener('keydown',e=>{
  if(e.key!='Enter'||!OL.open)return;
  if(e.target.id=='olf')olAddName();
  else if(e.target.id=='olu'||e.target.id=='olw')olAuth(OL.mode,$('#olu').value,$('#olw').value);
  e.stopPropagation();
},true);

/* ---- Match: Host rechnet das Spiel und streamt das Canvas-Video, Gast sendet nur Eingaben ---- */
const olSend=(ch,o)=>{try{if(ch&&ch.readyState=='open')ch.send(JSON.stringify(o))}catch(e){}};
// Each ICE restart reuses the established peer connection and data channels.
// Generation-tagged SDP and candidate keys prevent an old answer or candidate
// from being mistaken for a restart. Generation zero remains legacy-compatible.
const OL_RECONNECT_GRACE=45000,OL_RESTART_DELAY=2500,OL_RESTART_MAX=2,OL_GENERATION_MAX=32;
const olSessionActive=ss=>OL.sess===ss&&!ss.dead&&ss.accountUid===OL.me;
function olSignalPacket(raw,type){
 try{
  const v=JSON.parse(raw),generation=v.generation??0;
  if(v.type!==type||typeof v.sdp!=='string'||!Number.isInteger(generation)||generation<0||generation>OL_GENERATION_MAX)return null;
  return {generation,description:{type:v.type,sdp:v.sdp}};
 }catch(_){return null}
}
function olSignalJSON(ss){return JSON.stringify({type:ss.pc.localDescription.type,sdp:ss.pc.localDescription.sdp,generation:ss.generation})}
function olCandidateGeneration(key){
 const m=/^g([0-9]+)_/.exec(key);return m?Number(m[1]):0
}
function olIce(ss,v,from){
 const l=v?.ice?.[from];if(!l)return;
 for(const k of Object.keys(l)){
  if(olCandidateGeneration(k)!==ss.generation||ss.seen[k])continue;
  ss.seen[k]=1;ss.pend.push({generation:ss.generation,candidate:l[k]});
 }
 if(ss.ready)void olFlush(ss);
}
function olFlush(ss){
 if(!ss.ready||ss.flushing)return ss.flushing;
 const generation=ss.generation;
 ss.flushing=(async()=>{
  while(ss.pend.length&&olSessionActive(ss)&&ss.ready&&ss.generation===generation){
   const item=ss.pend.shift();if(item.generation!==generation)continue;
   try{await ss.pc.addIceCandidate(item.candidate)}catch(e){console.warn('ICE candidate rejected',e?.name||'error')}
  }
 })().finally(()=>{ss.flushing=null;if(ss.ready&&ss.pend.length&&olSessionActive(ss))void olFlush(ss)});
 return ss.flushing;
}
function olSignalError(ss,stage,error){
 if(!olSessionActive(ss))return;
 console.warn('Online signaling failed:',stage,error?.code||error?.name||'error');
 if(ss.live&&ss.reconnecting&&!/permission|denied/i.test(String(error?.code||error?.message||'')))return;
 const message='Online-Verbindung fehlgeschlagen ('+stage+').';
 if(ss.live)olOppLeft(message);else olLeave(message+' '+olMsg(error));
}
// Room health describes Firebase, not WebRTC. No extra heartbeat writes.
function olRoomConnectionInfo(room,connected,health,now){
 if(!room)return null;
 if(connected===false)return {state:'reconnecting',label:'Firebase offline · Verbindung wird wiederhergestellt'};
 if(connected!==true)return {state:'connecting',label:'Firebase-Verbindungsaufbau …'};
 if(health?.error)return {state:'reconnecting',label:'Firebase verbunden · Synchronisierung fehlgeschlagen'};
 if(health?.pending&&now-health.pending>10000)return {state:'reconnecting',label:'Firebase verbunden · warte auf Bestätigung'};
 const fresh=Number.isFinite(health?.ack)&&now-health.ack<=180000;
 return {state:fresh?'connected':'connecting',label:fresh?'Firebase synchronisiert'+(Number.isFinite(health.ms)?' · '+health.ms+' ms DB-Antwort':''):'Firebase verbunden · noch nicht bestätigt'}
}
function olRoomConnectionPaint(){
 if(OL.sess)return;
 const room=typeof LUN!=='undefined'?LUN:null;
 let node=document.getElementById('ol-connection');
 const info=olRoomConnectionInfo(room?.ref,OL.firebaseConnected,room?.health,Date.now());
 if(!info){if(node)node.hidden=true;olInlineLobbyTools();return}
 if(!node){
  const bar=document.getElementById('gt')?.parentElement;if(!bar)return;
  node=document.createElement('span');node.id='ol-connection';node.setAttribute('role','status');bar.append(node);
 }
 node.hidden=false;node.dataset.state=info.state;node.textContent=info.label;
 node.title='Datenbank-Verbindung und letzte bestätigte Raum-Aktualisierung (kein WebRTC-Ping).';
 olInlineLobbyTools();
}
function olConnectionPaint(ss){
 if(OL.sess!==ss)return;
 let node=document.getElementById('ol-connection');
 if(!node){
  const bar=document.getElementById('gt')?.parentElement;if(!bar)return;
  node=document.createElement('span');node.id='ol-connection';node.setAttribute('role','status');bar.append(node);
 }
 const label=ss.dead?'Verbindung beendet':ss.reconnecting?'Verbindung wird wiederhergestellt …':ss.live?'Verbunden':'Verbindungsaufbau …';
 node.hidden=false;
 node.dataset.state=ss.dead?'failed':ss.reconnecting?'reconnecting':ss.live?'connected':'connecting';
 node.textContent=label+(ss.live&&!ss.reconnecting&&!ss.dead&&Number.isFinite(ss.rtt)?' · '+ss.rtt+' ms RTT':'');
 const details=[];if(Number.isFinite(ss.rttVariation))details.push('RTT-Schwankung: '+Math.round(ss.rttVariation)+' ms');
 if(ss.role&&ss.stateRendering){details.push('Lokale Zustandssynchronisierung');if(Number.isFinite(ss.stateDelay))details.push('Darstellungspuffer: '+Math.round(ss.stateDelay)+' ms');if(ss.stateFramesReceived>0)details.push('Übersprungene Zustandsnummern: '+(ss.stateSequenceGaps||0)+' (nicht identisch mit Paketverlust)')}
 node.title=details.join(' · ')||'Gemessene WebRTC-Rundlaufzeit (RTT).';
}
function olConnectionStop(ss){
 clearTimeout(ss.dc);clearTimeout(ss.restartTimer);clearInterval(ss.rttTimer);
 ss.dc=ss.restartTimer=ss.rttTimer=null;
 const node=document.getElementById('ol-connection');if(node)node.hidden=true;
}
function olConnectionHealthy(ss){
 return ss.remoteApplied===ss.generation&&ss.pc.connectionState==='connected'&&ss.ctl?.readyState==='open'&&!['failed','disconnected','closed'].includes(ss.pc.iceConnectionState)
}
function olRtt(stats){
 let selected=null,fallback=null;
 stats.forEach(row=>{if(row.type==='transport'&&row.selectedCandidatePairId)selected=row.selectedCandidatePairId;
  if(row.type==='candidate-pair'&&row.state==='succeeded'&&row.nominated)fallback=row});
 const pair=selected?stats.get(selected):fallback;
 return Number.isFinite(pair?.currentRoundTripTime)&&pair.currentRoundTripTime>=0?Math.round(pair.currentRoundTripTime*1000):null
}
function olConnectionMonitor(ss){
 if(ss.rttTimer)return;
 const tick=async()=>{
  if(!olSessionActive(ss)||ss.reconnecting||!ss.live||ss.rttBusy||!olConnectionHealthy(ss))return;
  ss.rttBusy=true;
  try{
   const rtt=olRtt(await ss.pc.getStats());
   if(olSessionActive(ss)&&!ss.reconnecting){if(Number.isFinite(rtt)&&Number.isFinite(ss.rtt)){const delta=Math.abs(rtt-ss.rtt);ss.rttVariation=(ss.rttVariation??0)*.75+delta*.25}else ss.rttVariation=null;ss.rtt=rtt;olConnectionPaint(ss)}
  }catch(_){if(olSessionActive(ss)){ss.rtt=null;olConnectionPaint(ss)}}
  finally{ss.rttBusy=false}
 };
 ss.rttTimer=setInterval(tick,2000);void tick();
}
function olConnectionRestored(ss){
 if(!olSessionActive(ss)||!olConnectionHealthy(ss))return;
 clearTimeout(ss.dc);clearTimeout(ss.restartTimer);ss.dc=ss.restartTimer=null;
 const was=ss.reconnecting;ss.reconnecting=false;ss.restartAttempts=0;
 if(was){ss.rtt=null;ss.rttVariation=null;try{clearInput();if(ss.robotForge)cur?.release?.()}catch(_){};if(ss.role&&typeof olStateGame==='function'&&olStateGame(ss.gid))olStateMode(ss,ss.stateFallback?'video':ss.stateRendering?'ready':'v1');toast('Online-Verbindung wiederhergestellt.')}
 olConnectionPaint(ss);olConnectionMonitor(ss);
}
function olRestartLater(ss){
 if(!olSessionActive(ss)||ss.role||!ss.reconnecting||ss.restartTimer||ss.restartBusy||ss.restartAttempts>=OL_RESTART_MAX||ss.generation>=OL_GENERATION_MAX)return;
 ss.restartTimer=setTimeout(async()=>{
  ss.restartTimer=null;
  if(!olSessionActive(ss)||!ss.reconnecting)return;
  if(olConnectionHealthy(ss)){olConnectionRestored(ss);return}
  if(ss.pc.signalingState!=='stable'||ss.signalBusy){olRestartLater(ss);return}
  ss.restartBusy=true;
  try{
   if(ss.flushing)await ss.flushing;
   if(!olSessionActive(ss)||!ss.reconnecting||ss.signalBusy||ss.pc.signalingState!=='stable')return;
   if(olConnectionHealthy(ss)){olConnectionRestored(ss);return}
   ss.restartAttempts++;ss.generation++;ss.ready=0;ss.pend=[];
   await ss.pc.setLocalDescription(await ss.pc.createOffer({iceRestart:true}));
   if(olSessionActive(ss))await ss.ref.child('offer').set(olSignalJSON(ss));
  }catch(e){olSignalError(ss,'Wiederverbindung',e)}
  finally{ss.restartBusy=false;if(olSessionActive(ss)&&ss.reconnecting)olRestartLater(ss)}
 },OL_RESTART_DELAY);
}
function olConnectionChanged(ss){
 if(!olSessionActive(ss))return;
 if(olConnectionHealthy(ss)){olConnectionRestored(ss);return}
 const bad=['disconnected','failed','closed'].includes(ss.pc.connectionState)||['disconnected','failed','closed'].includes(ss.pc.iceConnectionState)||ss.ctl?.readyState==='closed';
 if(!bad)return;
 if(!ss.live){if(ss.pc.connectionState==='failed'||ss.pc.connectionState==='closed')olLeave('Verbindung fehlgeschlagen. Möglicherweise blockiert das Netzwerk direkte Verbindungen (TURN-Server nötig).');return}
 if(ss.ctl?.readyState==='closed'||ss.pc.connectionState==='closed'){olOppLeft('Die direkte Verbindung wurde geschlossen.');return}
 if(!ss.reconnecting){
  ss.reconnecting=true;ss.rtt=null;ss.restartAttempts=0;
  try{
   for(const [id,p] of Object.entries(PT))cur?.dragCancel?.(p.p,id);
   clearInput()
  }catch(_){}
  ss.keys={};ss.sportKeys={};ss.sportTouches?.clear();ss.sportPointers?.clear();ss.sportHostKeys={};ss.statePointers?.clear();ss.pongKeys={};ss.pongPrediction=null;ss.positionPrediction=null;
  olConnectionPaint(ss);
  ss.dc=setTimeout(()=>{if(olSessionActive(ss)&&ss.reconnecting)olOppLeft('Die Verbindung konnte nicht wiederhergestellt werden.')},OL_RECONNECT_GRACE);
 }
 olRestartLater(ss);
}
function olWatchSignal(ss,from,description,apply){
 ss.ref.on('value',snap=>{
  if(!olSessionActive(ss))return;
  const v=snap.val();
  if(!v){if(ss.live)olOppLeft('Der Mitspieler hat das Match verlassen.');else olLeave('Die Einladung ist nicht mehr verfügbar.');return}
  ss.signalLatest=v;
  if(ss.signalBusy)return;
  ss.signalBusy=true;
  void (async()=>{
   try{
    while(olSessionActive(ss)&&ss.signalLatest){
     const current=ss.signalLatest;ss.signalLatest=null;
     const packet=olSignalPacket(current[description],description);
     if(packet&&packet.generation>ss.remoteApplied&&(ss.role?packet.generation>=ss.generation:packet.generation===ss.generation)){
      ss.ready=0;
      if(ss.flushing)await ss.flushing;
      if(!olSessionActive(ss))return;
      if(ss.role&&packet.generation!==ss.generation){ss.generation=packet.generation;ss.pend=[]}
      await ss.pc.setRemoteDescription(packet.description);
      if(!olSessionActive(ss))return;
      ss.remoteApplied=packet.generation;ss.ready=1;
      olIce(ss,current,from);await olFlush(ss);
      if(olSessionActive(ss)){await apply();olConnectionRestored(ss)}
     }else olIce(ss,current,from);
    }
   }catch(error){olSignalError(ss,description,error)}
   finally{ss.signalBusy=false}
  })();
 },error=>olSignalError(ss,'Signalisierung',error));
}

function olNew(role,mid,gid,names,t){
  const ss=OL.sess={role,mid,gid,names,t,accountUid:OL.me,guestResultArmed:true,guestResultRecorded:false,guestRematchRequested:false,hostResultRecorded:false,boardDuel:!!GAMES.find(g=>g.id===gid)?.boardDuel,drift:gid==='driftduell',garage:gid==='garagerepublic',robotForge:gid==='robotforge',round:0,generation:0,remoteApplied:-1,signalBusy:false,seen:{},pend:[],ready:0,live:0,reconnecting:false,restartAttempts:0,again:[0,0],keys:{}};
  ss.ref=OL.db.ref('matches/'+mid);
  ss.pc=new RTCPeerConnection({iceServers:OL_ICE});
  ss.pc.onicecandidate=e=>{
    if(!e.candidate||!olSessionActive(ss))return;
    const candidate=e.candidate.toJSON(),ref=ss.ref.child('ice/'+(role?'g':'h'));
    const key=ref.push().key;
    const id=ss.generation?'g'+ss.generation+'_'+key:key;
    Promise.resolve(ref.child(id).set(candidate)).catch(error=>olSignalError(ss,'ICE',error));
  };
  ss.pc.onconnectionstatechange=ss.pc.oniceconnectionstatechange=()=>olConnectionChanged(ss);
  ss.to=setTimeout(()=>{if(OL.sess===ss&&!ss.live)olLeave('Verbindung fehlgeschlagen. Möglicherweise blockiert das Netzwerk direkte Verbindungen (TURN-Server nötig).')},45000);
  olUpdateGame();olClose();olCards();
  return ss;
}

/* Shared direct-game state transport v1: the host remains the sole simulation authority.
   The video track is suspended only after the guest proves it can render. */
const OL_STATE_INTERVAL=1000/30,OL_STATE_DELAY=50;
const olStateGame=id=>['pong','hockey','bball','kicker','elf','volley','tug'].includes(id);
const olStateFactory=id=>id==='pong'?typeof pong==='function'&&pong:id==='hockey'?typeof hockey==='function'&&hockey:id==='bball'?typeof bball==='function'&&bball:id==='kicker'?typeof kicker==='function'&&kicker:id==='elf'?typeof elf==='function'&&elf:id==='volley'?typeof volley==='function'&&volley:id==='tug'?typeof tug==='function'&&tug:null;
const olStateModeKey=id=>id==='pong'?'pongMode':'stateMode';
const olStateFrameKey=id=>id==='pong'?'pongFrame':'stateFrame';
const olStateMode=(ss,mode)=>olSend(ss.ctl,{[olStateModeKey(ss.gid)]:mode});
function olStateValid(packet,target,game='pong'){
 const v=packet?.v, hockey=game==='hockey';
 if(!olStateGame(game)||packet?.version!==1||!Number.isSafeInteger(packet.round)||packet.round<1||!Number.isSafeInteger(packet.seq)||packet.seq<1||!Array.isArray(v)||v.length!==({pong:9,hockey:14,bball:38,kicker:16,elf:30,volley:13,tug:9}[game])||!v.every(Number.isFinite))return false;
 const range=(n,min,max)=>n>=min&&n<=max,score=n=>Number.isInteger(n)&&range(n,0,target);
 if(game==='tug')return range(v[0],-2,2)&&range(v[1],0,.4)&&range(v[2],-.1,1.2)&&[v[3],v[4]].every(n=>Number.isInteger(n)&&range(n,0,Math.ceil(target/2)))&&v.slice(5).every(n=>range(n,0,1));
 if(game==='elf'){
  const integer=(n,min,max)=>Number.isInteger(n)&&range(n,min,max);
  return range(v[0],0,800)&&range(v[1],0,480)&&range(v[2],3,20)&&range(v[3],0,2)&&integer(v[4],0,100000)&&integer(v[5],0,3)&&range(v[6],-.1,12)&&integer(v[7],0,3)&&range(v[8],140,660)&&range(v[9],90,325)&&range(v[10],0,1)&&range(v[11],206,594)&&range(v[12],143,267)&&[0,1].includes(v[13])&&range(v[14],206,594)&&range(v[15],-.1,2)&&range(v[16],0,1)&&range(v[17],0,1)&&[18,19,20,21,24,25].every(i=>integer(v[i],0,100000))&&v[18]<=v[20]&&v[19]<=v[21]&&integer(v[22],0,511)&&integer(v[23],0,511)&&integer(v[26],0,7)&&integer(v[27],-1,3)&&integer(v[28],-1,2)&&range(v[29],0,1)&&((v[27]===-1)===(v[28]===-1))&&(v[5]!==1||v[16]>0)
 }
 if(!range(v[0],-100,900)||!range(v[1],0,480)||!range(v[2],-1600,1600)||!range(v[3],-1600,1600))return false;
 if(game==='bball'){
  if(!range(v[4],0,300)||![-1,0,1].includes(v[5])||!range(v[6],0,30+target*5)||!range(v[7],0,12)||!range(v[8],0,86400)||![0,1].includes(v[9])||!Number.isInteger(v[10])||!range(v[10],0,16)||!range(v[11],0,2)||![v[12],v[13]].every(n=>Number.isInteger(n)&&range(n,0,10000)))return false;
  for(let i=14;i<38;i+=12)if(!range(v[i],61,739)||!range(v[i+1],120,354)||!range(v[i+2],-300,300)||!range(v[i+3],-300,300)||!range(v[i+4],0,100)||![0,1].includes(v[i+5])||!range(v[i+6],0,1.15)||!range(v[i+7],0,.34)||![0,1].includes(v[i+8])||!range(v[i+9],.02,.18)||!range(v[i+10],-25,25)||!range(v[i+11],-25,25))return false;
  return true
 }
 if(game==='volley')return range(v[4],-100000,100000)&&range(v[5],46,348)&&range(v[6],250,410)&&range(v[7],452,754)&&range(v[8],250,410)&&[v[9],v[10]].every(n=>Number.isInteger(n)&&range(n,0,target+4))&&range(v[11],-1,1)&&[0,1].includes(v[12]);
 if(game==='kicker')return score(v[4])&&score(v[5])&&Number.isInteger(v[6])&&range(v[6],0,4)&&range(v[7],-.1,1.35)&&[-1,0,1].includes(v[8])&&range(v[9],0,.12)&&[10,13].every(i=>range(v[i],-1,1)&&range(v[i+1],0,.54)&&range(v[i+2],0,.32));
 if(hockey)return range(v[4],30,370)&&range(v[5],30,450)&&range(v[6],430,770)&&range(v[7],30,450)&&score(v[8])&&score(v[9])&&range(v[10],-1,1)&&Number.isSafeInteger(v[11])&&v[11]>=0&&range(v[12],-100,900)&&range(v[13],-100,580);
 return range(v[4],45,435)&&range(v[5],45,435)&&score(v[6])&&score(v[7])&&range(v[8],-1,1)
}
function olStateSample(previous,current,time,game='pong'){
 if(!previous||previous.round!==current.round)return current.v.slice();
 const a=previous.v,b=current.v,hockey=game==='hockey';
 if(game==='tug'){
  const v=(time<current.at?a:b).slice();if(a[3]!==b[3]||a[4]!==b[4]||Math.abs(a[0]-b[0])>.5||(!a[2]!==!b[2]))return v;
  const mix=Math.max(0,Math.min(1,(time-previous.at)/Math.max(1,current.at-previous.at)));
  for(const i of [0,5,6])v[i]=a[i]+(b[i]-a[i])*mix;return v
 }
 if(game==='elf'||game==='volley'){
  const mix=Math.max(0,Math.min(1,(time-previous.at)/Math.max(1,current.at-previous.at))),v=(time<current.at?a:b).slice();
  const cut=game==='elf'?a[4]!==b[4]||a[5]!==b[5]||a[18]!==b[18]||a[19]!==b[19]||a[13]!==b[13]:a[9]!==b[9]||a[10]!==b[10]||a[12]!==b[12]||b[11]>a[11]+.2;
  if(cut||Math.hypot(a[0]-b[0],a[1]-b[1])>160)return v;
  for(const i of game==='elf'?[0,1,2,3,6,8,9,10,11,12,15,17]:[0,1,4,5,6,7,8,11])v[i]=a[i]+(b[i]-a[i])*mix;
  return v
 }
 if(game==='bball'||game==='kicker'){
  const mix=Math.max(0,Math.min(1,(time-previous.at)/Math.max(1,current.at-previous.at))),v=(time<current.at?a:b).slice();
  const basketball=game==='bball',cut=basketball?a[5]!==b[5]||a[9]!==b[9]||a[12]!==b[12]||a[13]!==b[13]:a[4]!==b[4]||a[5]!==b[5]||a[6]!==b[6];
  if(cut||Math.hypot(a[0]-b[0],a[1]-b[1])>160)return v;
  for(const i of basketball?[0,1,4,6,7,8,11,14,15,18,20,21,24,25,26,27,30,32,33,36,37]:[0,1,7,9,10,11,12,13,14,15])v[i]=a[i]+(b[i]-a[i])*mix;
  return v
 }
 const score=hockey?8:6,wait=hockey?10:8;
 if(a[score]!==b[score]||a[score+1]!==b[score+1]||Math.hypot(a[0]-b[0],a[1]-b[1])>160||b[wait]>a[wait]+.2)return (time<current.at?a:b).slice();
 const mix=Math.max(0,Math.min(1,(time-previous.at)/Math.max(1,current.at-previous.at)));
 const v=(time<current.at?a:b).slice();for(const i of hockey?[0,1,4,5,6,7]:[0,1,4,5])v[i]=a[i]+(b[i]-a[i])*mix;
 return v
}
function olStateHostControl(ss,m){
 if(!olStateGame(ss.gid)||ss.role||ss.dead)return false;
 if(m[olStateModeKey(ss.gid)]==='v1'){
  if(!ss.stateRequested){ss.stateRequested=true;ss.stateSeq=0}
  return true
 }
 if(m[olStateModeKey(ss.gid)]==='ready'){
  if(ss.stateRequested&&ss.stateSeq>0&&ss.snd?.track&&!ss.stateVideoPaused&&!ss.stateSwitching){
   const track=ss.snd.track;ss.stateVideoTrack=track;ss.stateSwitching=true;
   Promise.resolve(ss.snd.replaceTrack(null)).then(()=>{ss.stateVideoPaused=true}).catch(()=>{}).finally(()=>{
    ss.stateSwitching=false;if(!ss.stateRequested)olStateRestoreVideo(ss)
   })
  }
  return true
 }
 if(m[olStateModeKey(ss.gid)]==='video'){
  ss.stateRequested=false;olStateRestoreVideo(ss);return true
 }
 return false
}
function olStateRestoreVideo(ss){
 if(!ss.stateVideoPaused||ss.stateSwitching||!ss.stateVideoTrack||!olSessionActive(ss))return;
 ss.stateSwitching=true;
 Promise.resolve(ss.snd.replaceTrack(ss.stateVideoTrack)).then(()=>{ss.stateVideoPaused=false}).catch(()=>{}).finally(()=>{ss.stateSwitching=false})
}
function olStateTick(time){
 const ss=OL.sess;
 if(!ss||ss.role||!olStateGame(ss.gid)||!ss.live||ss.dead||ss.reconnecting)return;
 if(typeof olReplayCapture==='function'&&typeof idle!=='undefined'&&!idle&&!over&&cur?.netSnapshot&&ss.round&&(!ss.replayLog||time-ss.replayLog.start<=OL_REPLAY_MS)&&(!ss.replayLog?.frames.length||time-ss.replayLog.start-ss.replayLog.frames.at(-1).at>=OL_REPLAY_STEP))olReplayCapture(ss,ss.round,cur.netSnapshot().map(n=>Math.round(n*1000)/1000),time);
 if(ss.replayLog&&time-ss.replayLog.start>300000)ss.replayLog.truncated=true;
 if(!ss.stateRequested){if(ss.stateVideoPaused&&time-(ss.stateRestoreAt??-Infinity)>=1000){ss.stateRestoreAt=time;olStateRestoreVideo(ss)}return}
 if(!cur?.netSnapshot||!ss.round)return;
 if(time-(ss.stateSentAt??-Infinity)<OL_STATE_INTERVAL)return;
 const reliable=!ss.stateSeq||ss.stateLastRound!==ss.round||time-(ss.stateReliableAt??-Infinity)>=1000||ss.mv?.readyState!=='open';
 const ch=reliable?ss.ctl:ss.mv;
 if(ch?.readyState!=='open'||ch.bufferedAmount>16384)return;
 const packet={version:1,round:ss.round,seq:++ss.stateSeq,v:cur.netSnapshot().map(n=>Math.round(n*1000)/1000)};
 ss.stateSentAt=time;ss.stateLastRound=ss.round;if(reliable)ss.stateReliableAt=time;
 olSend(ch,{[olStateFrameKey(ss.gid)]:packet})
}
// Adaptive presentation buffer: estimate arrival jitter using sequence gaps.
// Long stalls and round changes reset the estimator instead of inflating delay.
function olStateTiming(ss,last,current){
 const initial=OL_STATE_DELAY;
 if(!last||last.round!==current.round||current.at-last.at>500){
  ss.stateJitter=0;ss.stateDelay=initial;ss.stateCadence=OL_STATE_INTERVAL;ss.statePlayout=null;return
 }
 const gap=current.at-last.at,steps=current.seq-last.seq;
 if(gap<=0||steps<=0||steps>15)return;
 const cadence=ss.stateCadence??OL_STATE_INTERVAL;
 const sample=gap/steps;
 // Smooth observed cadence to account for hosts running at reduced frame rates.
 ss.stateCadence=Math.max(OL_STATE_INTERVAL,Math.min(100,cadence+(sample-cadence)*.08));
 const jitter=ss.stateJitter??0;
 ss.stateJitter=jitter+(Math.min(150,Math.abs(gap-cadence*steps))-jitter)*.125;
 const goal=Math.max(35,Math.min(150,ss.stateCadence+12+ss.stateJitter*2));
 const delay=ss.stateDelay??initial;
 // Increase rapidly for bursts, reduce slowly when the connection stabilizes.
 ss.stateDelay=delay+(goal-delay)*(goal>delay?.25:.035);
}
function olStatePlayout(ss,time){
 const target=time-(ss.stateDelay??OL_STATE_DELAY);
 const old=ss.statePlayout;
 // Buffer adjustments may hold a frame but must never rewind a visible timeline.
 const next=old==null?target:Math.max(old,target);
 ss.statePlayout=next;return next
}
function olStateReceive(ss,packet,time=performance.now()){
 if(!olStateGame(ss.gid)||!ss.role||ss.stateFallback||!olStateValid(packet,ss.t,ss.gid))return false;
 const last=ss.stateCurrent;
 if(last&&(packet.round<last.round||packet.seq<=last.seq))return false;
 const current={...packet,v:packet.v.slice(),at:time};
 if(!last||last.round!==packet.round){ss.stateFramesReceived=0;ss.stateSequenceGaps=0}else ss.stateSequenceGaps=(ss.stateSequenceGaps||0)+Math.max(0,packet.seq-last.seq-1);
 ss.stateFramesReceived=(ss.stateFramesReceived||0)+1;
 olStateTiming(ss,last,current);
 if(!last||last.round!==packet.round||current.at-last.at>500)ss.stateFrames=[];
 if(typeof olReplayCapture==='function'&&ss.historyPlaying&&!ss.guestResultRecorded)olReplayCapture(ss,packet.round,current.v,time);
 ss.stateCurrent=current;const frames=ss.stateFrames||(ss.stateFrames=[]);frames.push(current);if(frames.length>16)frames.shift();return true
}
function olStateBufferedSample(frames,time,game='pong'){
 if(!frames?.length)return null;
 let i=1;while(i<frames.length&&frames[i].at<time)i++;
 if(i===frames.length)return frames.at(-1).v.slice();
 return olStateSample(frames[i-1],frames[i]||frames[0],time,game)
}
// End captured touches before hiding a surface; a delayed move must not leave
// a remote mallet held down. Keep the legacy pointer-up packet for old Pong hosts.
function olStateReleasePointers(ss){
 for(const q of ss.sportTouches?.values()||[])olSend(ss.ctl,{p:'c',i:q.i});ss.sportTouches?.clear();
 for(const [id,point] of ss.statePointers||[])olSend(ss.ctl,{p:ss.gid==='elf'?'c':'u',i:id,x:point[0],y:point[1]});
 ss.statePointers?.clear();olPongPredictReset(ss);
}
function olStateUseVideo(ss){
 olStateReleasePointers(ss);ss.stateFallback=true;ss.stateRendering=false;
 document.body.classList.remove('stateg');olStateMode(ss,'video');return false
}
// Presentation-only prediction for the guest's own Pong paddle. No predicted
// movement is sent as authority and neither the ball nor scoring is modified.
const olPredictGame=id=>['pong','hockey','volley'].includes(id);
function olPongPredictReset(ss){ss.pongPrediction=null;ss.positionPrediction=null}
function olPongPredict(ss,sample,time,enabled){
 const latest=ss.stateCurrent;
 if(ss.gid!=='pong'||!enabled||!latest||latest.v[8]>0||sample[8]>0||latest.v[6]!==sample[6]||latest.v[7]!==sample[7]||time-latest.at>250||time<latest.at){olPongPredictReset(ss);return sample}
 const bound=(v,a,b)=>Math.max(a,Math.min(b,v));
 const anchor=latest.v[5],dir=Number(!!ss.keys?.ArrowDown)-Number(!!ss.keys?.ArrowUp);
 const point=ss.statePointers?.size?[...ss.statePointers.values()].at(-1):null;
 const active=!!dir||!!point;
 let p=ss.pongPrediction;
 if(!p||p.round!==latest.round||p.score0!==latest.v[6]||p.score1!==latest.v[7]||time-p.at>100||time<p.at)
  p={y:sample[5],at:time-16,round:latest.round,score0:latest.v[6],score1:latest.v[7]};
 const dt=bound((time-p.at)/1000,0,.05);
 const rate=1+.35*bound((Math.hypot(latest.v[2],latest.v[3])-340)/1000,0,1);
 if(active){
  // Advance immediately from the last displayed position, then reconcile
  // toward a bounded projection of the latest authoritative sample.
  const velocity=dir*470*rate;
  const advance=dir?velocity*dt:bound(point[1]-p.y,-850*rate*dt,850*rate*dt);
  const horizon=bound((Number.isFinite(ss.rtt)?ss.rtt/2:25)+(ss.stateDelay??50),16,100)/1000;
  const goal=dir?anchor+velocity*horizon:anchor+bound(point[1]-anchor,-850*rate*horizon,850*rate*horizon);
  p.y+=advance+(bound(goal,45,435)-(p.y+advance))*(1-Math.exp(-7*dt));
 }else{
  p.y+=(sample[5]-p.y)*(1-Math.exp(-22*dt));
  if(Math.abs(p.y-sample[5])<.5)p.y=sample[5];
 }
 p.y=bound(p.y,Math.max(45,anchor-65),Math.min(435,anchor+65));
 p.at=time;ss.pongPrediction=p;
 const v=sample.slice();v[5]=p.y;return v
}
// Hockey: own mallet only. Volleyball: horizontal movement only; jumping
// remains authoritative because its velocity and grounded state are not transmitted.
function olPositionPredict(ss,sample,time,enabled){
 const game=ss.gid,latest=ss.stateCurrent,hockey=game==='hockey';
 if((!hockey&&game!=='volley')||!enabled||!latest||time-latest.at>250||time<latest.at){ss.positionPrediction=null;return sample}
 const x=hockey?6:7,y=hockey?7:8,score=hockey?8:9;
 if(sample[score]!==latest.v[score]||sample[score+1]!==latest.v[score+1]){ss.positionPrediction=null;return sample}
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),ax=latest.v[x],ay=latest.v[y];
 const minX=hockey?430:452,maxX=hockey?770:754;
 const keys=ss.keys||{},dx=Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft),dy=hockey?Number(!!keys.ArrowDown)-Number(!!keys.ArrowUp):0;
 const touches=[...(ss.statePointers?.values()||[])];
 const point=hockey?touches.at(-1):touches.filter(p=>p[0]>=400).sort((a,b)=>b[1]-a[1])[0];
 const active=!!(dx||dy||point),speed=hockey?620:340;
 let p=ss.positionPrediction;
 if(!p||p.round!==latest.round||p.a!==latest.v[score]||p.b!==latest.v[score+1]||time-p.at>100||time<p.at)
  p={x:sample[x],y:sample[y],at:time-16,round:latest.round,a:latest.v[score],b:latest.v[score+1]};
 const dt=clamp((time-p.at)/1000,0,.05);
 const horizon=clamp((Number.isFinite(ss.rtt)?ss.rtt/2:25)+(ss.stateDelay??50),16,100)/1000;
 const approach=(value,target,max)=>value+clamp(target-value,-max,max);
 if(active){
  // Volleyball touch takes precedence over horizontal keys, as in its engine.
  const touch=point&&(!hockey||(!dx&&!dy));
  if(touch&&hockey){
   p.x=approach(p.x,clamp(point[0],minX,maxX),1000*dt);
   p.y=approach(p.y,clamp(point[1],30,450),1000*dt);
  }else{
   const velocity=touch?(Math.abs(point[0]-p.x)<6?0:clamp((point[0]-p.x)/22,-1,1)*speed):dx*speed;
   const goal=touch?ax+clamp(point[0]-ax,-speed*horizon,speed*horizon):ax+velocity*horizon;
   p.x+=velocity*dt+(clamp(goal,minX,maxX)-(p.x+velocity*dt))*(1-Math.exp(-7*dt));
   if(hockey)p.y+=dy*speed*dt+(clamp(ay+dy*speed*horizon,30,450)-(p.y+dy*speed*dt))*(1-Math.exp(-7*dt));
  }
 }else{
  const k=1-Math.exp(-22*dt);p.x+=(sample[x]-p.x)*k;p.y+=(sample[y]-p.y)*k;
  if(Math.abs(p.x-sample[x])<.5)p.x=sample[x];if(Math.abs(p.y-sample[y])<.5)p.y=sample[y];
 }
 const limit=hockey?65:35;
 p.x=clamp(p.x,Math.max(minX,ax-limit),Math.min(maxX,ax+limit));
 if(hockey){
  p.y=clamp(p.y,30,450);
  const d=Math.hypot(p.x-ax,p.y-ay);
  if(d>limit){p.x=ax+(p.x-ax)*limit/d;p.y=ay+(p.y-ay)*limit/d}
 }else p.y=sample[y];
 p.at=time;ss.positionPrediction=p;
 const v=sample.slice();v[x]=p.x;if(hockey)v[y]=p.y;return v
}
function olPongKeyEdge(ss,code,down,emit){
 const key=({KeyW:'ArrowUp',ArrowUp:'ArrowUp',KeyS:'ArrowDown',ArrowDown:'ArrowDown',KeyA:'ArrowLeft',ArrowLeft:'ArrowLeft',KeyD:'ArrowRight',ArrowRight:'ArrowRight'})[code];
 if(ss.gid==='pong'&&(key==='ArrowLeft'||key==='ArrowRight'))return false;
 if(!key)return false;
 const held=ss.pongKeys||(ss.pongKeys={}),keys=ss.keys||(ss.keys={});
 const before=Object.values(held).includes(key);
 if(down)held[code]=key;else delete held[code];
 const after=Object.values(held).includes(key);
 if(before!==after){if(after)keys[key]=1;else delete keys[key];emit(key,after?1:0)}
 return true
}
function olPongClearKeys(ss){
 for(const key of new Set(Object.values(ss.pongKeys||{}))){delete ss.keys?.[key];olSend(ss.ctl,{k:key,d:0})}
 ss.pongKeys={};olPongPredictReset(ss);
}
function olStateDraw(ss,g,time){
 if(!ss.stateCurrent||ss.stateFallback)return false;
 const original=c,oldLS=LS;
 if(!ss.reconnecting&&!ss.dead&&!document.hidden&&time-ss.stateCurrent.at>3000){return olStateUseVideo(ss)}
 try{
  if(!ss.stateView||ss.stateViewRound!==ss.stateCurrent.round){ss.stateView=olStateFactory(ss.gid)(ss.t,true);ss.stateViewRound=ss.stateCurrent.round}
  c=g;g.setTransform(1,0,0,1,0,0);
  const sample=olStateBufferedSample(ss.stateFrames,olStatePlayout(ss,time),ss.gid);
  const predict=ss.stateRendering&&!ss.reconnecting&&!ss.dead&&!document.hidden&&!OL.open&&$('#ov').style.display==='none';
  ss.stateView.netLoad(ss.gid==='pong'?olPongPredict(ss,sample,time,predict):olPositionPredict(ss,sample,time,predict));
  ss.stateView.draw();
  if(!ss.stateRendering){
   olStateReleasePointers(ss);ss.stateRendering=true;document.body.classList.add('stateg');
   olStateMode(ss,'ready')
  }
  return true
 }catch(_){
  return olStateUseVideo(ss)
 }finally{c=original;LS=oldLS}
}

/* ---- Host (Spieler 1, blau, links) ---- */
async function olHost(o,m){
  const names=[m.hn||OL.name,m.gn||olNameOf(o.uid)];
  let ss;try{ss=olNew(0,o.mid,o.gid,names,o.t)}catch(e){if(OL.sess)olLeave('Online-Verbindung konnte nicht gestartet werden.');else toast(olMsg(e));return}ss.peer=o.uid;
  ON={role:0,names,cols:olCols(ocI(),m.gc).map(i=>PAL[i].c),s0:{cpu:S.cpu,t:S.t},localAudio:ss.boardDuel||ss.drift||ss.garage||ss.robotForge,send:x=>olSend(ss.ctl,x),fin:w=>olFin(w),leave:()=>olLeave()};
  S.cpu=0;S.t=o.t;n1=names[0];skin();document.body.classList.add('onl');
  try{
    ss.ctl=ss.pc.createDataChannel('ctl');
    const receive=e=>{if(OL.sess===ss)try{olHostMsg(JSON.parse(e.data))}catch(x){}};
    ss.ctl.onmessage=receive;
    if(!ss.boardDuel){
      if(!ss.drift&&!ss.garage&&!ss.robotForge){
        const st=cv.captureStream(60),tr=st.getVideoTracks()[0];try{tr.contentHint='motion'}catch(e){}
        ss.snd=ss.pc.addTrack(tr,st);
      }
      ss.mv=ss.pc.createDataChannel('mv',{ordered:false,maxRetransmits:0});
      ss.mv.onmessage=receive;
    }
    ss.ctl.onopen=()=>{if(olSessionActive(ss)){olLive();olConnectionRestored(ss)}};ss.ctl.onclose=()=>olConnectionChanged(ss);
    olWatchSignal(ss,'g','answer',async()=>{});
    await ss.pc.setLocalDescription(await ss.pc.createOffer());
    if(OL.sess===ss)await ss.ref.child('offer').set(olSignalJSON(ss));
  }catch(e){olSignalError(ss,'Angebot',e)}
}
function olLive(){
  const ss=OL.sess;if(!ss||ss.live)return;
  ss.live=1;olRememberPeers([ss.peer],ss.accountUid);clearTimeout(ss.to);olConnectionPaint(ss);olConnectionMonitor(ss);
  const keepReportContext=()=>{
    if(OL.sess!==ss||ss.dead||ss.ctl?.readyState!=='open')return;
    OL.db.ref().update({['matches/'+ss.mid+'/ts']:olTS(),['expiry/matches/'+ss.mid]:olTS()}).catch(()=>{});
  };
  keepReportContext();ss.reportPulse=setInterval(keepReportContext,120000);
  if(ss.snd)try{const p=ss.snd.getParameters();p.encodings=[{maxBitrate:3500000,maxFramerate:60}];ss.snd.setParameters(p).catch(()=>{})}catch(e){}
  olCards();olRound();
  window.gameChat?.peer(ss);
}
function olRound(){
  const ss=OL.sess;if(!ss||ss.dead)return;clearTimeout(ss.cd);ss.again=[0,0];ss.hostResultRecorded=false;ss.replayLog=null;clearInput();ss.sportHostKeys={};ss.sportPointers=new Set();
  if(ss.robotForge){startOnlineRobotForge(ss);return}
  if(ss.garage){startOnlineGarage(ss);return}
  if(ss.gid!='cup')cup=null;if(ss.gid=='cup'){if(!cup)cup=newCup(cupAll().filter(olDuelGame),ss.t);const nx=ss.nxt&&cup.pool.includes(ss.nxt)?ss.nxt:null;ss.nxt=null;if(nx)cup.last=nx;ss.cur=nx||cupNext();ON.send({g:ss.cur})}else {ss.cur=ss.gid;if(olSport(ss.cur))ON.send({g:ss.cur})}
  gdef=GAMES.find(g=>g.id==ss.cur);window.RX='';over=0;PA=[];TBw=-1;setView();
  if(ss.boardDuel){
    ss.round++;
    cur=makeNewDuel(gdef.engine(),c,ss);
    ON.send({duelStart:ss.round});
  }else cur=gdef.mk();
  if(olStateGame(ss.gid))ss.round++;
  if(ss.drift)ON.send({driftStart:cur.seed});
   if(ss.cur==='racing')ON.send({worldVariant:cur.worldVariant});
  $('#menu').style.display='none';$('#game').style.display='block';fsOn();$('#gt').textContent=gdef.n;$('#hint').textContent='';cs();olUpdateGame();
  if(ss.boardDuel){
    idle=0;t0=now();$('#hint').textContent=gdef.h;$('#ov').style.display='none';return;
  }
  idle=1;t0=now();let n=3;
  const tick=()=>{
    if(OL.sess!==ss||ss.dead)return;
    if(ss.reconnecting){ss.cd=setTimeout(tick,250);return}
    showOv(`<div class=kick>${cup?'Cup · Spiel '+(cup.i+1)+'/'+cup.n:'Online-Match'}</div><h2>${olEsc(gdef.n)}</h2><p style="font-size:18px"><b style="color:${B}">${olEsc(n1)}</b> (Spieler 1, links) gegen <b style="color:${R}">${olEsc(n2())}</b> (Spieler 2, rechts)</p><p style="opacity:.85;max-width:560px;font-size:14px">${olEsc(gdef.h)}</p><p style="font-size:64px;font-weight:800;margin:0">${n||'Los!'}</p>`);
    if(n--<=0){ss.cd=setTimeout(()=>{if(OL.sess===ss)go()},500);return}
    ss.cd=setTimeout(tick,900);
  };
  tick();
}
function olHostMsg(m){
  const ss=OL.sess;if(!ss||ss.role||ss.dead||!m||typeof m!=='object')return;
  if(ss.reconnecting&&!m.bye&&!Object.hasOwn(m,'chat'))return;
  if(Object.hasOwn(m,'chat')){window.gameChat?.receivePeer(ss,m.chat);return;}
  if(ss.boardDuel&&Object.hasOwn(m,'duel')){if(!over&&m.round===ss.round)cur?.receive(m.duel);return}
  if(ss.robotForge){if(m.bye===1)olOppLeft(olEsc(ss.names[1])+' hat das Spiel verlassen.');else if(Object.hasOwn(m,'rf'))receiveOnlineRobotForge(ss,m.rf);return}
  if(ss.garage&&Object.hasOwn(m,'gr')){receiveOnlineGarage(ss,m.gr);return}
  if(ss.drift&&Object.hasOwn(m,'driftPaint')){cur?.paint?.(1,m.driftPaint);return}
  if(olStateHostControl(ss,m))return;
  if(olSportsHostInput(ss,m))return;
  if(!ss.boardDuel&&m.k!==undefined)rKey(String(m.k),m.d?1:0);
  else if(!ss.boardDuel&&m.p){
    const id='g'+m.i,x=cl(+m.x||0,-60,W+60),y=cl(+m.y||0,-60,H+60);
    if(m.p=='d')pDown(1,id,x,y);else if(m.p=='m')pMove(1,id,x,y,!!m.mo);else if(m.p=='u'){pMove(1,id,x,y,false);pUp(1,id)}else if(m.p==='c'&&olStateGame(ss.gid))pUp(1,id,true)
  }else if(m.a=='again')olAgain(1,m.g);
  else if(m.bye)olOppLeft(olEsc(ss.names[1])+' hat das Spiel verlassen.');
}
function olAgain(p,g){
  const ss=OL.sess;if(!ss||ss.role||ss.dead)return;
  if(ss.drift)return;
  if(ss.boardDuel&&!over)return;
  if(g&&cup&&cup.pool.includes(g)&&!ss.nxt)ss.nxt=g;
  ss.again[p]=1;
  if(ss.again[0]&&ss.again[1])return olRound();
  const ov=$('#ov');if(!ov.querySelector('[data-a=again]'))return;
  const w=ov.querySelector('.olwait');if(w)w.remove();
  ov.insertAdjacentHTML('beforeend',`<p class=olwait>${ss.gid=='cup'?'Bereit'+(ss.nxt?' · Nächstes: '+olEsc((GAMES.find(x=>x.id==ss.nxt)||{}).n||''):''):'Revanche'}: ${olEsc(ss.names[0])} ${ss.again[0]?'✓':'…'} · ${olEsc(ss.names[1])} ${ss.again[1]?'✓':'…'}</p>`);
  ON.send({o:ov.innerHTML});
}
// Account-scoped local match history; store metadata separately from replay frames.
// Replays contain only validated public rendering state, never chat or video.
const OL_HISTORY_LIMIT=40,OL_REPLAY_LIMIT=5,OL_REPLAY_MS=300000,OL_REPLAY_STEP=100;
let olHistoryDB=null,olHistoryVersion=0;
function olHistoryOpen(){
 if(olHistoryDB)return olHistoryDB;
 olHistoryDB=new Promise((resolve,reject)=>{
  let request;try{request=indexedDB.open('2pg-match-history',1)}catch(e){reject(e);return}
  request.onupgradeneeded=()=>{
   const db=request.result;
   for(const name of ['history','replays'])db.createObjectStore(name,{keyPath:'key'}).createIndex('owner','uid');
  };
  request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();olHistoryDB=null};resolve(db)};
  request.onerror=()=>reject(request.error||Error('Spielverlauf nicht verfügbar'));
  request.onblocked=()=>reject(Error('Spielverlauf ist in einem anderen Tab geöffnet'));
 }).catch(e=>{olHistoryDB=null;throw e});
 return olHistoryDB
}
function olHistoryKey(uid,id){return uid+':'+id}
function olHistoryRead(store,uid,id){
 return olHistoryOpen().then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction(store,'readonly'),s=tx.objectStore(store);
  const req=id?s.get(olHistoryKey(uid,id)):s.index('owner').getAll(uid);
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.onabort=()=>reject(tx.error)
 }))
}
async function olHistoryList(uid=OL.me){
 if(!uid||uid!==OL.me)return [];
 const rows=await olHistoryRead('history',uid);
 return uid===OL.me?rows.sort((a,b)=>b.at-a.at):[]
}
async function olHistoryReplay(uid,id){
 if(!uid||uid!==OL.me)return null;
 const v=await olHistoryRead('replays',uid,id);
 return uid===OL.me&&v?.uid===uid&&v.id===id&&olReplayValid(v)?v:null
}
async function olHistoryClear(uid=OL.me){
 if(!uid||uid!==OL.me)return;
 const db=await olHistoryOpen();if(uid!==OL.me)return;
 await new Promise((resolve,reject)=>{
  const tx=db.transaction(['history','replays'],'readwrite');
  for(const name of ['history','replays']){
   const s=tx.objectStore(name),req=s.index('owner').openKeyCursor(IDBKeyRange.only(uid));
   req.onsuccess=()=>{const cur=req.result;if(cur){s.delete(cur.primaryKey);cur.continue()}}
  }
  tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)
 });if(uid===OL.me)try{localStorage.removeItem(olRecentPeerKey(uid))}catch(_){}olHistoryVersion++
}
function olHistoryWrite(row,replay){
 return olHistoryOpen().then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction(['history','replays'],'readwrite'),h=tx.objectStore('history'),r=tx.objectStore('replays');
  h.put(row);if(replay)r.put(replay);
  const req=h.index('owner').getAll(row.uid);
  req.onsuccess=()=>{
   const rows=req.result.sort((a,b)=>b.at-a.at||b.id.localeCompare(a.id));let replays=0;
   for(let i=0;i<rows.length;i++){
    const item=rows[i];
    if(i>=OL_HISTORY_LIMIT){h.delete(item.key);r.delete(item.key)}
    else if(item.replay&&++replays>OL_REPLAY_LIMIT){r.delete(item.key);h.put({...item,replay:false})}
   }
  };
  tx.oncomplete=()=>{olHistoryVersion++;resolve()};tx.onabort=()=>reject(tx.error)
 }))
}
function olReplayCapture(ss,round,v,time,force=false){
 if(!ss||ss.dead||!ss.accountUid||ss.accountUid!==OL.me||!olStateGame(ss.gid)||!Number.isFinite(time)||!olStateValid({version:1,round,seq:1,v},ss.t,ss.gid))return false;
 let log=ss.replayLog;
 if(!log||log.round!==round)log=ss.replayLog={round,start:time,frames:[],truncated:false};
 if(time<log.start)return false;
 const at=Math.round(time-log.start),prev=log.frames.at(-1);
 if(at>OL_REPLAY_MS||log.frames.length>=Math.ceil(OL_REPLAY_MS/OL_REPLAY_STEP)+1){log.truncated=true;return false}
 if(prev&&at<=prev.at)return false;
 if(prev&&!force&&at-prev.at<OL_REPLAY_STEP)return false;
 log.frames.push({at,round,v:v.slice()});return true
}
function olReplayValid(replay){
 if(!replay||!olStateGame(replay.gid)||![3,5,7].includes(replay.t)||!Array.isArray(replay.names)||replay.names.length!==2||replay.names.some(n=>typeof n!=='string'||n.length>80)||!Array.isArray(replay.frames)||replay.frames.length<2||replay.frames.length>OL_REPLAY_MS/OL_REPLAY_STEP+1)return false;
 let at=-1,round=replay.frames[0]?.round;
 for(const f of replay.frames){
  if(!f||!Number.isSafeInteger(f.at)||f.at<=at||f.at>OL_REPLAY_MS||f.round!==round||!olStateValid({version:1,round:f.round,seq:1,v:f.v},replay.t,replay.gid))return false;
  at=f.at
 }
 return replay.frames[0].at===0
}
function olReplaySample(frames,time,game){
 if(!frames?.length)return null;
 let lo=0,hi=frames.length-1;
 if(time<=frames[0].at)return frames[0].v.slice();
 if(time>=frames[hi].at)return frames[hi].v.slice();
 while(lo+1<hi){const m=(lo+hi)>>1;if(frames[m].at<=time)lo=m;else hi=m}
 if(frames[hi].at-frames[lo].at>500)return frames[lo].v.slice();
 return olStateSample(frames[lo],frames[hi],time,game)
}
function olMatchRecord(ss,w){
 if(!ss||!ss.accountUid||ss.accountUid!==OL.me||![0,1,2].includes(w))return;
 const uid=ss.accountUid,gid=ss.cur||ss.gid,id=ss.mid+':'+(ss.historyIndex=(ss.historyIndex||0)+1),key=olHistoryKey(uid,id);
 olRememberPeers([ss.peer],uid);
 const log=ss.replayLog;ss.replayLog=null;
 const replay=log?.frames.length>=2&&olStateGame(gid)&&gid===ss.gid?{key,uid,id,gid,t:ss.t,names:ss.names.map(n=>String(n).slice(0,80)),frames:log.frames,truncated:log.truncated,view:ss.role?'guest':'host'}:null;
 const row={key,uid,id,gid,at:Date.now(),opponent:String(ss.names?.[ss.role?0:1]||'Mitspieler').slice(0,80),result:w===0?'d':w===ss.role+1?'w':'l',replay:!!replay,duration:replay?replay.frames.at(-1).at:0,truncated:!!replay?.truncated};
 void olHistoryWrite(row,replay).catch(()=>{if(OL.me===uid)toast('Spielverlauf konnte lokal nicht gespeichert werden.')})
}

function olFin(w){
  const ss=OL.sess;if(!ss||ss.dead||ss.role||ss.hostResultRecorded||ss.accountUid!==OL.me||![0,1,2].includes(w))return;
  ss.hostResultRecorded=true;
  if(olStateGame(ss.gid)&&cur?.netSnapshot&&ss.round){
   const v=cur.netSnapshot().map(n=>Math.round(n*1000)/1000);
   olReplayCapture(ss,ss.round,v,performance.now(),true);
   if(ss.stateRequested&&ss.ctl?.readyState==='open'&&olStateValid({version:1,round:ss.round,seq:1,v},ss.t,ss.gid))olSend(ss.ctl,{[olStateFrameKey(ss.gid)]:{version:1,round:ss.round,seq:++ss.stateSeq,v}});
  }
  olMatchRecord(ss,w);ON.send({res:w});olRecord(w==0?'d':w==1?'w':'l');
}
function olRecord(k){
  OL.stats[k]=(OL.stats[k]||0)+1;ach('online','Erstes Online-Match');
  try{OL.db.ref('users/'+OL.me+'/stats/'+k).transaction(v=>(v||0)+1)}catch(e){}
}

/* ---- Gast (Spieler 2, rot, rechts) ---- */
async function olGuest(mid,m){
  const names=[m.hn,m.gn];let ss;try{ss=olNew(1,mid,m.game,names,m.t)}catch(e){if(OL.sess)olLeave('Online-Verbindung konnte nicht gestartet werden.');else toast(olMsg(e));return}ss.peer=m.host;
  ON={role:1,names,cols:olCols(m.hc,m.gc).map(i=>PAL[i].c),leave:()=>olLeave()};skin();
  document.body.classList.add('onl-guest');
  if(ss.boardDuel||ss.drift||ss.robotForge)document.body.classList.add('duelg');
  const pc=ss.pc;
  pc.ontrack=e=>{const v=$('#gv');v.srcObject=e.streams[0]||new MediaStream([e.track]);const p=v.play&&v.play();p&&p.catch&&p.catch(()=>{})};
  pc.ondatachannel=e=>{
    if(OL.sess!==ss)return;
    const ch=e.channel;
    if(ch.label=='ctl'){ss.ctl=ch;ch.onmessage=ev=>{if(OL.sess===ss)try{olGuestMsg(JSON.parse(ev.data))}catch(x){}};ch.onopen=()=>{if(olSessionActive(ss)){olGuestOpen();olConnectionRestored(ss)}};ch.onclose=()=>olConnectionChanged(ss);if(ch.readyState=='open')ch.onopen()}
    else {
      ss.mv=ch;
      if(olStateGame(ss.gid))ch.onmessage=ev=>{if(olSessionActive(ss))try{olStateReceive(ss,JSON.parse(ev.data)[olStateFrameKey(ss.gid)])}catch(_){}};
      if(ss.drift||ss.garage)ch.onmessage=ev=>{if(OL.sess===ss&&!ss.dead)try{const packet=JSON.parse(ev.data);if(ss.garage)receiveOnlineGarage(ss,packet.gr);else ss.driftGame?.receive(packet.driftFrame)}catch(_){}};
    }
  };
  olWatchSignal(ss,'h','offer',async()=>{
    await pc.setLocalDescription(await pc.createAnswer());
    if(OL.sess===ss&&!ss.dead)await ss.ref.child('answer').set(olSignalJSON(ss));
  });
}
function olGuestOpen(){
  const ss=OL.sess;if(!ss||ss.live)return;
  ss.live=1;olRememberPeers([ss.peer],ss.accountUid);clearTimeout(ss.to);ss.cur=ss.gid;olConnectionPaint(ss);olConnectionMonitor(ss);
  if(ss.robotForge){startOnlineRobotForge(ss);olCards();window.gameChat?.peer(ss);return}
  if(ss.garage){startOnlineGarage(ss);olCards();window.gameChat?.peer(ss);return}
  if(ss.boardDuel||ss.drift||olStateGame(ss.gid)){clearInput();cur?.leave?.();cur=null}
  setView(1);$('#menu').style.display='none';$('#game').style.display='block';fsOn();$('#gt').textContent=olGameName(ss.gid);$('#hint').textContent='';olUpdateGame();
  if(olStateGame(ss.gid)&&olStateFactory(ss.gid))olStateMode(ss,'v1');
  olCards();
  window.gameChat?.peer(ss);
}
// Remote game overlays are untrusted presentation data, never executable page markup.
function olRemoteOverlay(raw){
  if(typeof raw!=='string'||raw.length>64000)return false;
  const template=document.createElement('template');template.innerHTML=raw;
  const tags=new Set(['DIV','P','H2','H3','H4','B','STRONG','SPAN','SMALL','BUTTON','BR','EM','I','SECTION']);
  const styleKeys=new Set(['color','background-color','font-size','font-weight','margin','opacity','max-width','text-align','line-height','--b','--r','--c','--end']);
  const out=document.createDocumentFragment();let count=0;
  function copy(src,parent,depth){
    if(depth>20||++count>1500)return;
    if(src.nodeType===3){parent.append(document.createTextNode(src.textContent||''));return}
    if(src.nodeType!==1||!tags.has(src.tagName))return;
    const dest=document.createElement(src.tagName.toLowerCase());
    const cls=src.getAttribute('class')||'';
    if(/^[a-zA-Z0-9 _-]{0,160}$/.test(cls))dest.className=cls;
    for(const key of styleKeys){
      const value=src.style.getPropertyValue(key).trim();
      if(value&&value.length<=64&&/^[a-zA-Z0-9 #.%+-]+$/.test(value)&&!/url|expression|var|attr/i.test(value))dest.style.setProperty(key,value);
    }
    if(src.tagName==='BUTTON'){
      dest.type='button';
      const action=src.getAttribute('data-a'),game=src.getAttribute('data-g');
      if(action==='leave'||action==='again')dest.dataset.a=action;
      else if(action==='cg'&&GAMES.some(g=>g.id===game)){dest.dataset.a='cg';dest.dataset.g=game}
      else dest.disabled=true;
      if(src.hasAttribute('disabled'))dest.disabled=true;
    }
    parent.append(dest);
    for(const child of src.childNodes)copy(child,dest,depth+1);
  }
  for(const child of template.content.childNodes)copy(child,out,0);
  const ov=$('#ov');ov.replaceChildren(out);ov.style.display='flex';return true;
}
// A remote result is accepted once per round; a fresh round needs local consent.
function olGuestResult(ss,w){
  if(!ss||!ss.live||ss.dead||ss.role!==1||!ss.accountUid||ss.accountUid!==OL.me||!ss.guestResultArmed||![0,1,2].includes(w))return false;
  ss.guestResultArmed=false;ss.guestResultRecorded=true;ss.guestRematchRequested=false;
  if(typeof olMatchRecord==='function')olMatchRecord(ss,w);olRecord(w===0?'d':w===2?'w':'l');return true;
}
function olGuestRematch(ss){
  if(ss?.guestResultRecorded&&!ss.guestResultArmed&&!ss.dead&&ss.accountUid===OL.me)ss.guestRematchRequested=true;
}
function olGuestRoundStarted(ss){
  if(ss.guestRematchRequested&&ss.guestResultRecorded){
    ss.guestRematchRequested=false;ss.guestResultArmed=true;ss.guestResultRecorded=false;
  }
}
function olGuestMsg(m){if(!m||typeof m!=='object'||Array.isArray(m))return;if(m.tn){TNS=m.tn;return}if(m.ch){CHS=m.ch;return}
  const ss=OL.sess;if(!ss||!ss.role||ss.dead||ss.accountUid!==OL.me)return;
  if(Object.hasOwn(m,'chat')){window.gameChat?.receivePeer(ss,m.chat);return;}
  if(ss.robotForge){if(m.bye===1)olOppLeft(olEsc(ss.names[0])+' hat das Spiel verlassen.');else if(Object.hasOwn(m,'rf'))receiveOnlineRobotForge(ss,m.rf);return}
  if(ss.garage&&Object.hasOwn(m,'gr')){receiveOnlineGarage(ss,m.gr);return}
  if(olStateGame(ss.gid)&&Object.hasOwn(m,olStateFrameKey(ss.gid))){olStateReceive(ss,m[olStateFrameKey(ss.gid)]);return}
  if(ss.drift&&Object.hasOwn(m,'driftStart')){
    if(ss.dead||ss.driftGame||!Number.isInteger(m.driftStart)||m.driftStart<0||m.driftStart>4294967295)return;
    // Keep game-specific settings separate from the guest's saved menu choices.
    ss.driftGame=DriftDuel.create({ctx:$('#gc').getContext('2d'),settings:S,target:ss.t,names:ss.names,online:true,role:1,mirror:true,seed:m.driftStart,save,sound:snd});
    $('#hint').textContent=GAMES.find(g=>g.id===ss.gid).h;
    olSend(ss.ctl,{driftPaint:DriftDuel.paintChoice(S)});
    return;
  }
  if(ss.drift&&Object.hasOwn(m,'driftFrame')){if(!ss.dead)ss.driftGame?.receive(m.driftFrame);return}
  if(ss.boardDuel&&Object.hasOwn(m,'duelStart')){
    if(ss.dead||m.duelStart!==ss.round+1)return;
    ss.round=m.duelStart;olGuestRoundStarted(ss);
    const game=GAMES.find(g=>g.id===ss.gid);
    ss.duelGame=makeNewDuel(game.engine(),$('#gc').getContext('2d'),ss,()=>{});
    $('#ov').style.display='none';$('#hint').textContent=game.h;
    return;
  }
  if(ss.boardDuel&&Object.hasOwn(m,'duel')){if(!ss.dead&&m.round===ss.round)ss.duelGame?.receive(m.duel);return}
  if(m.tw!==undefined)pageTurn(m.tw);
  else if(m.g!==undefined){if(olSport(m.g)||olSport(olSportId(ss))){ss.sportKeys={};ss.sportTouches=new Map();ss.sportReady=false;}ss.cur=m.g;ss.worldVariant=undefined;$('#gt').textContent=olGameName(m.g);olUpdateGame()}
  else if((ss.cur||ss.gid)==='racing'&&[0,1,2].includes(m.worldVariant))ss.worldVariant=m.worldVariant;
  else if(m.o!==undefined){if(olPredictGame(ss.gid)&&m.o!==null){olPongClearKeys(ss);olStateReleasePointers(ss)}if(olSport(olSportId(ss)))ss.sportReady=m.o===null;if(m.o===null){ss.historyPlaying=true;olGuestRoundStarted(ss);$('#ov').style.display='none'}else{ss.historyPlaying=false;olRemoteOverlay(m.o)}}
  else if(m.s)snd(...m.s);
  else if(m.res!==undefined)olGuestResult(ss,m.res);
  else if(m.bye)olOppLeft(olEsc(ss.names[0])+' hat das Spiel verlassen.');
}

/* ---- Ende / Aufräumen ---- */
function olOppLeft(msg){
  if(OL.sess?.robotForge)return olLeave(msg);
  const ss=OL.sess;if(!ss||ss.dead)return;ss.dead=1;olConnectionStop(ss);olConnectionPaint(ss);clearTimeout(ss.cd);clearTimeout(ss.to);clearTimeout(ss.dc);clearInterval(ss.reportPulse);window.gameChat?.stop();ss.ref.off();ss.ref.remove().catch(()=>{});
  if(!ss.role){over=1;idle=0}
  $('#ov').innerHTML=`<div class=kick>Online-Match</div><h2>${msg}</h2><div><button class="btn r" data-a=leave>Zum Menü</button></div>`;$('#ov').style.display='flex';
}
function olLeave(msg){
  const ss=OL.sess;if(!ss)return;
  clearTimeout(ss.forgeTimeout);
  ss.forgeReceive=null;
  ss.forgeFrame?.remove();
  ss.driftGame?.leave();
  window.gameChat?.stop();
  OL.sess=null;olConnectionStop(ss);clearTimeout(ss.to);clearTimeout(ss.cd);clearTimeout(ss.dc);clearInterval(ss.reportPulse);
  if(!ss.dead)olSend(ss.ctl,{bye:1});
  try{ss.ref.off()}catch(e){}
  try{OL.db.ref('matches/'+ss.mid).remove().catch(()=>{})}catch(e){}
  setTimeout(()=>{try{ss.pc.close()}catch(e){}},300);
  const o=ON;ON=null;cup=null;TBw=9;skin();pageTurn(9);
  if(o&&o.s0){S.cpu=o.s0.cpu;S.t=o.s0.t}
  n1='Spieler 1';over=0;idle=0;
  document.body.classList.remove('onl','onl-guest','duelg','stateg');
  try{ss.stateVideoTrack?.stop()}catch(_){}
  const v=$('#gv');try{v.srcObject=null}catch(e){}
  olUpdateGame();olCards();
  if($('#game').style.display!='none'||cur)toMenu();
  else{fsOff();menu()}
  if(msg)toast(msg.replace(/<[^>]+>/g,''));
}

/* ---- Gast-Eingabe (Video-Fläche), Overlay-Buttons, Start ---- */
(()=>{
  const gv=$('#gv'),gc=$('#gc'),gs=()=>OL.sess&&OL.sess.role==1&&OL.sess.live?OL.sess:null;
  const duelInput=()=>{const s=gs();return s&&!s.dead&&!s.reconnecting&&!OL.open&&$('#ov').style.display==='none'?s.duelGame:null};
  const duelPointers=new Map();
  gc.addEventListener('pointerdown',e=>{
    const game=duelInput();if(!game)return;
    e.preventDefault();
    const point=cpt(e,gc,W,H);
    game.click(...point,0,e.pointerId);
    if(game.dragStart){
      duelPointers.set(e.pointerId,game);
      gc.setPointerCapture?.(e.pointerId);
      game.dragStart(...point,0,e.pointerId);
    }
  });
  gc.addEventListener('pointermove',e=>{
    const game=duelPointers.get(e.pointerId);
    if(game&&game===duelInput())game.dragMove?.(...cpt(e,gc,W,H),0,e.pointerId);
  });
  const endDuelPointer=(e,cancel)=>{
    const game=duelPointers.get(e.pointerId);if(!game)return;
    duelPointers.delete(e.pointerId);
    if(cancel||game!==duelInput())game.dragCancel?.(0,e.pointerId);
    else game.dragEnd?.(...cpt(e,gc,W,H),0,e.pointerId);
  };
  gc.addEventListener('pointerup',e=>endDuelPointer(e,false));
  gc.addEventListener('pointercancel',e=>endDuelPointer(e,true));
  gc.addEventListener('lostpointercapture',e=>endDuelPointer(e,true));
  const xy=e=>{const s=gs();let[x,y]=cpt(e,s?.drift||s?.stateRendering?gc:gv,W,H);if(s&&(s.cur||s.gid)=='tennis'){/* Gast-Ansicht wird lokal gezeichnet, keine Spiegelung nötig */}else if(s&&(s.cur||s.gid)=='chess'&&CHS&&GCH&&GCH.rot()&&x>162&&x<638&&y>4&&y<476){x=W-x;y=H-y}return[+x.toFixed(1),+y.toFixed(1)]};
  /* Schach online: Der Gast zeichnet lokal (chessGuest); Klicks werden nur gedreht, wenn Gast- und Host-Brett unterschiedlich orientiert sind */
  {
    const g=gc.getContext('2d');let lastDuelFrame=0;
    const fr=t=>{
      requestAnimationFrame(fr);
      const s=gs(),id=s&&(s.cur||s.gid),on=id==='chess',tn=id==='tennis';
      if(!tn)TNS=null;
      if(!on){CHS=null;GCH=null}
      document.body.classList.toggle('chessg',(on&&!!CHS)||(tn&&!!TNS));
      if(!s)return;
      if(s.boardDuel||s.drift){
        const dt=Math.min(.05,Math.max(0,(t-lastDuelFrame)/1000||0));lastDuelFrame=t;
        const display=s.driftGame||s.duelGame;
        if(!document.hidden&&!s.dead&&!s.reconnecting)display?.update(dt);
        display?.draw();return;
      }
      if(olStateGame(s.gid)&&olStateDraw(s,g,t)){paintGameWorld(id,gc,s.worldVariant);return}
      if(tn&&TNS&&typeof tennisGuest==='function')tennisGuest(g);
      if(on&&CHS&&typeof chess==='function')chessGuest(g);
      paintGameWorld(id,gv,s.worldVariant);
    };
    fr();
  }
  let lm=0;
  const sportSurface=e=>gs()?.drift||gs()?.stateRendering?(e.currentTarget===gc):(e.currentTarget===gv);
  const down=e=>{const s=gs();if(!s||s.reconnecting||!sportSurface(e))return;e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}const[x,y]=xy(e);
    if(olSport(olSportId(s))){if(!s.sportReady)return;const touches=s.sportTouches||(s.sportTouches=new Map());if(touches.has(e.pointerId)||touches.size>=8)return;const i=s.sportPointerSeq=(s.sportPointerSeq||0)+1;touches.set(e.pointerId,{i,t:0});olSend(s.ctl,{p:'d',i,x,y});return}
    if(olStateGame(s.gid)){if(s.dead||OL.open||$('#ov').style.display!=='none')return;const pointers=s.statePointers||(s.statePointers=new Map());if(pointers.has(e.pointerId)||pointers.size>=(['pong','hockey'].includes(s.gid)?1:8))return;pointers.set(e.pointerId,[x,y])}
    olSend(s.ctl,{p:'d',i:e.pointerId,x,y})};
  const move=e=>{const s=gs();if(!s||s.reconnecting||!sportSurface(e))return;const t=performance.now();const[x,y]=xy(e);
    if(olSport(olSportId(s))){const q=s.sportTouches?.get(e.pointerId);if(!q||t-q.t<14)return;q.t=t;olSend(s.mv?.readyState==='open'?s.mv:s.ctl,{p:'m',i:q.i,x,y});return}
    if(olStateGame(s.gid)){if(!s.statePointers?.has(e.pointerId))return;s.statePointers.set(e.pointerId,[x,y])}
    if(t-lm<14)return;lm=t;olSend(s.mv?.readyState==='open'?s.mv:s.ctl,{p:'m',i:e.pointerId,x,y,mo:e.pointerType=='mouse'?1:0})};
  const up=(e,cancel=false)=>{const s=gs();if(!s||!sportSurface(e))return;const[x,y]=xy(e);
    if(olSport(olSportId(s))){const q=s.sportTouches?.get(e.pointerId);if(!q)return;s.sportTouches.delete(e.pointerId);olSend(s.ctl,{p:cancel?'c':'u',i:q.i,x,y});return}
    if(olStateGame(s.gid)&&!s.statePointers?.delete(e.pointerId))return;
    olSend(s.ctl,{p:cancel&&s.gid==='elf'&&s.stateRendering?'c':'u',i:e.pointerId,x,y})};
  for(const surface of [gv,gc]){
    surface.addEventListener('pointerdown',down);surface.addEventListener('pointermove',move);
    surface.addEventListener('pointerup',e=>up(e));surface.addEventListener('pointercancel',e=>up(e,true));surface.addEventListener('lostpointercapture',e=>{if(olSport(olSportId(gs()))||olStateGame(gs()?.gid))up(e,true)});
    surface.addEventListener('contextmenu',e=>e.preventDefault());
  }
  /* Gast: WASD/Leertaste werden zu den Tasten von Spieler 2 (Pfeile/Enter) */
  const GM={KeyA:'ArrowLeft',KeyD:'ArrowRight',KeyW:'ArrowUp',KeyS:'ArrowDown',Space:'Enter'};
  addEventListener('keydown',e=>{
    const s=gs();
    if(s?.garage||s?.robotForge||s?.reconnecting)return;
    if(s?.boardDuel){
      const game=duelInput();if(!game||e.repeat||e.ctrlKey||e.metaKey||e.altKey||olSportInputBlocked(e.target))return;
      if(/^(Arrow|Space|Enter|Backspace)/.test(e.code))e.preventDefault();
      game.key(e.code);return;
    }
    if(s&&olPredictGame(s.gid)&&(s.gid==='pong'?/^(KeyW|KeyS|ArrowUp|ArrowDown)$/:/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/).test(e.code)){if(s.dead||OL.open||olSportInputBlocked(e.target)||e.ctrlKey||e.metaKey||e.altKey||$('#ov').style.display!=='none')return;olPongKeyEdge(s,e.code,true,(k,d)=>olSend(s.ctl,{k,d}));e.preventDefault();return}
    if(s&&olSport(olSportId(s))){if(!s.sportReady||olSportInputBlocked(e.target)||OL.open||e.ctrlKey||e.metaKey||e.altKey)return;if(olSportKeyEdge(s.sportKeys||(s.sportKeys={}),olSportId(s),e.code,1,true,(k,d)=>olSend(s.ctl,{k,d})))e.preventDefault();return}if(!s||e.repeat||e.ctrlKey||e.metaKey||e.altKey||(!/^(Arrow|Space|Enter|Key|Digit)/.test(e.code)&&!((s.cur||s.gid)==='bball'&&/^Shift(Left|Right)$/.test(e.code))))return;
    if((s.cur||s.gid)==='bball'&&/^Shift(Left|Right)$/.test(e.code)){const first=!s.keys.ShiftLeft&&!s.keys.ShiftRight;s.keys[e.code]=1;if(first)olSend(s.ctl,{k:'BasketGuestSprint',d:1});return}
    if(/^(Arrow|Space|Enter)/.test(e.code))e.preventDefault();
    const k=GM[e.code]||e.code;s.keys[k]=1;olSend(s.ctl,{k,d:1});
  });
  addEventListener('keyup',e=>{const s=gs();if(!s)return;if(olPredictGame(s.gid)&&olPongKeyEdge(s,e.code,false,(k,d)=>olSend(s.ctl,{k,d})))return;if(olSport(olSportId(s))){olSportKeyEdge(s.sportKeys||(s.sportKeys={}),olSportId(s),e.code,1,false,(k,d)=>olSend(s.ctl,{k,d}));return}if(/^Shift(Left|Right)$/.test(e.code)&&s.keys[e.code]){delete s.keys[e.code];if(!s.keys.ShiftLeft&&!s.keys.ShiftRight)olSend(s.ctl,{k:'BasketGuestSprint',d:0});return}const k=GM[e.code]||e.code;if(s.keys[k]){delete s.keys[k];olSend(s.ctl,{k,d:0})}});
  const releaseSports=()=>{const s=gs();if(!s||!olSport(olSportId(s)))return false;olSportRelease(s.sportKeys||{},(k,d)=>olSend(s.ctl,{k,d}));for(const q of s.sportTouches?.values()||[])olSend(s.ctl,{p:'c',i:q.i});s.sportTouches?.clear();return true};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){const s=gs();if(s&&olPredictGame(s.gid)){olPongClearKeys(s);olStateReleasePointers(s)}releaseSports()}});
  addEventListener('blur',()=>{const s=gs();if(!s||releaseSports())return;if(olStateGame(s.gid))olStateReleasePointers(s);if(olPredictGame(s.gid))olPongClearKeys(s);if(s.keys.ShiftLeft||s.keys.ShiftRight)olSend(s.ctl,{k:'BasketGuestSprint',d:0});for(const k in s.keys)if(!/^Shift(Left|Right)$/.test(k))olSend(s.ctl,{k,d:0});s.keys={}});
})();

$('#ov').addEventListener('click',e=>{
  const b=e.target.closest('[data-a]'),s=OL.sess;if(!b||!s)return;
  if(s.reconnecting&&b.dataset.a!=='leave')return;
  if(b.dataset.a=='leave')olLeave();
  else if(b.dataset.a=='again'){if(s.role==0)olAgain(0);else{olGuestRematch(s);olSend(s.ctl,{a:'again'});b.textContent='Warte auf Gegner…'}}
  else if(b.dataset.a=='cg'){if(s.role==0)olAgain(0,b.dataset.g);else{olGuestRematch(s);olSend(s.ctl,{a:'again',g:b.dataset.g});b.parentNode.parentNode.querySelectorAll('[data-a]').forEach(x=>x.disabled=true);b.style.outline='2px solid #fff'}}
});
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{try{if(ac&&ac.state=='suspended')ac.resume()}catch(e){}},true));
addEventListener('pagehide',()=>{const resumable=!!(LUN.ref&&LUN.role==='guest'&&luResumeGame(LUN.room?.game));if(resumable)luRememberGuest(LUN.room,true);if(!resumable&&gdef?.endless&&gdef.id!=='garagerepublic')cur?.leave?.();OL.sess?.driftGame?.leave();if(OL.sess)olSend(OL.sess.ctl,{bye:1})});
$('#olb').onclick=olOpen;
try{if(localStorage.getItem('2pg_ol')&&olOK())setTimeout(olInit,1200)}catch(e){}

