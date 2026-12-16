/* Independent, lossless account saves. Existing statistics and Factory Empire retain their own paths. */
(function(root){
'use strict';
const fields={traffic:['trafficCleared','trafficStars'],parking:['parkingCleared'],atlas:['puzzleAtlas'],drift:['driftJourney','driftGhost'],race:['driftRace'],garage:['garageRepublic','garageCamera','garageOpen'],spot:['sdn']};
const pulse={pulseDrafts:'pulse-drafts-v1:',pulseStructures:'pulse-structures-v1:',pulseIcons:'pulse-icons-v1:',robotforge:'robot-forge:v1:'};
const ids=[...Object.keys(fields),...Object.keys(pulse)];
const names={traffic:'Traffic Control',parking:'Precision Parking',atlas:'Puzzle Atlas',drift:'Drift Duell',race:'Drift Race',garage:'Garage Republic',spot:'Fehlersuche',pulseDrafts:'Pulse Circuit – Entwürfe',pulseStructures:'Pulse Circuit – Strukturen',pulseIcons:'Pulse Circuit – Icons',robotforge:'Robot Forge – Entwurf'};
const DAY=86400000,BACKUP_DAYS=7,EXPORT_FORMAT='play2gether-game-saves',MAX_IMPORT=8000000,CLOUD_BACKUP_DAYS=3,CLOUD_BACKUP_MAX=262144;
const byteSize=s=>new TextEncoder().encode(s).length;
const encode64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)};
async function pack(raw){
 let best='j'+raw;
 try{
  const bytes=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  const gzip='g'+encode64(bytes);
  if(byteSize(JSON.stringify(gzip))<byteSize(JSON.stringify(best)))best=gzip;
 }catch(_){}
 return best;
}
async function unpack(data){
 if(typeof data!=='string')throw Error('Invalid save');
 let raw;
 if(data[0]==='j')raw=data.slice(1);
 else if(data[0]==='g')raw=await new Response(new Blob([Uint8Array.from(atob(data.slice(1)),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 else throw Error('Unknown save format');
 const v=JSON.parse(raw);
 if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Invalid save object');
 return raw;
}
async function fingerprint(raw){
 try{return encode64(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw))))}
 catch(_){return raw}
}
const revision=()=>root.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
let session=null,loading=false,timer=0,storagePromise;
const disk=()=>storagePromise||=(typeof FactoryRuntime!=='undefined'?Promise.resolve(FactoryRuntime.openSaveStorage()).catch(()=>null):Promise.resolve(null));
async function get(key){
 const db=await disk();
 if(db){try{const found=await db.read([key]);if(found.has(key))return found.get(key)}catch(_){}}
 try{return JSON.parse((root.P2GStorage||localStorage).getItem(key)||'null')}catch(_){return null}
}
async function put(key,value){
 const db=await disk();
 if(db){try{await db.write(key,value);return}catch(_){}}
 if(root.P2GStorage){if(!await root.P2GStorage.write(key,JSON.stringify(value)))throw Error('Local backup could not be committed');}
 else localStorage.setItem(key,JSON.stringify(value));
}
const key=(uid,id)=>'gs:v1:'+uid+':'+id;
function capture(s,id,uid){
 if(fields[id])return JSON.stringify(Object.fromEntries(fields[id].filter(k=>s[k]!==undefined).map(k=>[k,s[k]])));
 const raw=(root.P2GStorage||localStorage).getItem(pulse[id]+uid);
 return raw===null?'{}':JSON.stringify({value:JSON.parse(raw)});
}
function apply(s,id,uid,raw){
 const v=JSON.parse(raw);
 if(fields[id]){
  for(const k of fields[id]){if(Object.hasOwn(v,k))s[k]=v[k];else delete s[k]}
 }else{
  if(Object.hasOwn(v,'value'))(root.P2GStorage||localStorage).setItem(pulse[id]+uid,JSON.stringify(v.value));
  else (root.P2GStorage||localStorage).removeItem(pulse[id]+uid);
 }
}
function persistHub(s){try{(root.P2GStorage||localStorage).setItem('2pg',JSON.stringify(s))}catch(_){/* IndexedDB retains the per-game snapshot. */}}
const alive=q=>session===q&&q.active();
function warning(q,id,message){if(!q.warned.has(id)){q.warned.add(id);q.notify(message)}}
const bounded=(p,ms=7000)=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Save request timed out')),ms);p.then(v=>{clearTimeout(t);resolve(v)},e=>{clearTimeout(t);reject(e)})});
async function remember(q,id,r,raw){const m={r,h:await fingerprint(raw)};await put(key(q.uid,id)+':meta',m);q.meta.set(id,m);if(mergeable.has(id))q.baseline.set(id,raw)}
// Seven rotating daily slots per game, plus a separate pre-change safety copy.
// Keep the original v1 local keys and wire format so existing clients still work.
async function dailyBackup(q,id,d,raw){
 if(raw==='{}'||!alive(q))return;
 const day=Math.floor(Date.now()/DAY),slot=key(q.uid,id)+':daily:'+(day%BACKUP_DAYS);
 if(q.backupDays.get(id)===day)return;
 const existing=await get(slot);
 if(!alive(q))return;
 if(existing?.day!==day)await put(slot,{d,ts:Date.now(),day});
 if(alive(q))q.backupDays.set(id,day);
}
// Cloud backup history is separate from the live save. One confirmed revision
// per UTC day, three bounded slots, never an uncommitted local inventory.
async function cloudBackup(q,id,raw,r,packed){
 if(!alive(q)||q.cloudBackupDisabled||raw==='{}'||!r)return;
 const day=Math.floor(Date.now()/DAY);
 if(q.cloudBackupDays.get(id)===day||q.cloudBackupBusy.has(id))return;
 if((q.cloudBackupRetry.get(id)||0)>Date.now())return;
 q.cloudBackupBusy.add(id);
 try{
  const d=packed||await pack(raw);
  if(!alive(q)||q.meta.get(id)?.r!==r)return;
  if(byteSize(d)>CLOUD_BACKUP_MAX){q.cloudBackupLarge.add(id);return}
  q.cloudBackupLarge.delete(id);
  const ts=Date.now(),ref=q.backupRef.child(id).child('s'+(day%CLOUD_BACKUP_DAYS));
  await bounded(ref.transaction(current=>{
   if(!alive(q)||q.meta.get(id)?.r!==r||current?.day>=day)return;
   return {day,ts,r,d};
  },undefined,false),4000);
  if(alive(q)){q.cloudBackupDays.set(id,day);q.cloudBackupRetry.delete(id)}
 }catch(e){
  if(!alive(q))return;
  if(/permission.denied/i.test(String(e?.code||e?.message||'')))q.cloudBackupDisabled=true;
  else q.cloudBackupRetry.set(id,Date.now()+60000);
 }finally{q.cloudBackupBusy.delete(id)}
}
async function safetyBackup(q,id,raw){
 if(!alive(q))throw Error('Account changed');
 const d=await pack(raw);
 if(!alive(q))throw Error('Account changed');
 await put(key(q.uid,id)+':before',{d,ts:Date.now()});
}
// Serialize local snapshots per game independently of the network queue.
// A delayed compression or IndexedDB write must not replace a newer snapshot.
function snapshot(q,id,raw){
 const previous=q.snapshotJobs.get(id);
 if(previous?.raw===raw)return previous.promise;
 if(!previous&&q.snapshotLast.get(id)===raw)return Promise.resolve();
 const job={raw,promise:null};
 job.promise=(previous?.promise.catch(()=>{})||Promise.resolve()).then(async()=>{
  if(!alive(q)||capture(q.s,id,q.uid)!==raw)return;
  const d=await pack(raw);
  if(!alive(q)||capture(q.s,id,q.uid)!==raw)return;
  await put(key(q.uid,id)+':local',d);
  q.snapshotLast.set(id,raw);
  try{await dailyBackup(q,id,d,raw)}catch(e){warning(q,id,'Tagesbackup konnte nicht gespeichert werden ('+id+').')}
 }).finally(()=>{if(q.snapshotJobs.get(id)===job)q.snapshotJobs.delete(id)});
 q.snapshotJobs.set(id,job);
 return job.promise;
}
async function snapshotDirty(q){
 await Promise.all(ids.map(async id=>{
  if(!alive(q))return;
  try{await snapshot(q,id,capture(q.s,id,q.uid))}
  catch(e){warning(q,id,'Lokaler Spielstand konnte nicht gesichert werden ('+id+').')}
 }));
}
async function recover(q,id){
 const v=await get(key(q.uid,id)+':local');
 if(typeof v!=='string')return;
 const old=await unpack(v),raw=capture(q.s,id,q.uid);
 // A browser snapshot may be newer than the asynchronous backup. Never replace it silently.
 if(alive(q)&&raw==='{}'&&old!=='{}'&&(fields[id]?q.recoverHub:(root.P2GStorage||localStorage).getItem(pulse[id]+q.uid)===null))apply(q.s,id,q.uid,old);
}
function showPending(q){const button=root.document?.getElementById('save-conflicts');if(button){button.hidden=!q||!q.pending.size;button.textContent='Spielstände klären'+(q?.pending.size?' ('+q.pending.size+')':'')}}
async function conflict(q,id,local,remote,r){
 q.blocked.add(id);q.pending.add(id);showPending(q);
 warning(q,id,'Spielstand-Konflikt ('+id+'): lokaler und Cloud-Stand bleiben erhalten.');
 // Never make account initialization wait for a human decision. Both versions
 // remain protected; the existing conflict button opens the chooser after login.
 if(loading)return;
 // Explicit choice only; retain a recoverable copy of the displaced state before changing either.
 const choice=await q.chooseConflict({id,local,remote,isActive:()=>alive(q),signal:q.controller?.signal});
 if(!alive(q)||!['1','2'].includes(choice)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
 const latest=(await bounded(q.ref.child(id).once('value'))).val();
 if(!alive(q))return;
 if(latest?.r!==r||!q.canApply()||capture(q.s,id,q.uid)!==local){q.notify('Spielstand wurde während der Auswahl geändert. Bitte erneut auswählen.');return;}
 await put(key(q.uid,id)+':backup:'+revision(),{d:await pack(choice==='1'?remote:local),ts:Date.now()});
 await safetyBackup(q,id,choice==='1'?remote:local);
 if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
 if(choice==='2'){
  apply(q.s,id,q.uid,remote);persistHub(q.s);await snapshot(q,id,remote);await remember(q,id,r,remote);
 }else{
  // Compare-and-swap against the exact remote revision selected by the player.
  await remember(q,id,r,remote);
 }
 q.blocked.delete(id);q.warned.delete(id);q.pending.delete(id);showPending(q);
}
// Monotonic achievements merge independently of device revision; mutable inventories do not.
function mergeProgress(id,local,remote,localEdits=false){
 const a=JSON.parse(local),b=JSON.parse(remote);
 const max=(x,y)=>Math.max(Number.isFinite(x)?x:0,Number.isFinite(y)?y:0);
 const best=(x,y)=>x>0&&y>0?Math.min(x,y):max(x,y);
 const maps=(x,y,fn)=>Object.fromEntries([...new Set([...Object.keys(x||{}),...Object.keys(y||{})])].sort().map(k=>[k,fn(x?.[k],y?.[k])]));
 if(id==='traffic')return JSON.stringify({trafficCleared:max(a.trafficCleared,b.trafficCleared),trafficStars:maps(a.trafficStars,b.trafficStars,max)});
 if(id==='parking')return JSON.stringify({parkingCleared:max(a.parkingCleared,b.parkingCleared)});
 if(id==='atlas'){
  if(!a.puzzleAtlas||!b.puzzleAtlas)return JSON.stringify(a.puzzleAtlas?a:b);
  const x=a.puzzleAtlas,y=b.puzzleAtlas,solved=maps(x.solved,y.solved,(u,v)=>u===true||v===true);
  const drafts=localEdits?{...x.drafts}:{...x.drafts,...y.drafts};for(const k of Object.keys(solved))if(solved[k])delete drafts[k];
  return JSON.stringify({puzzleAtlas:{...x,...y,...(localEdits?x:{}),solved,drafts}});
 }
 if(id==='race'){
  if(!a.driftRace||!b.driftRace)return JSON.stringify(a.driftRace?a:b);
  const x=a.driftRace,y=b.driftRace;
  return JSON.stringify({driftRace:{...x,...y,tour:max(x.tour,y.tour),school:Array.from({length:6},(_,i)=>best(x.school?.[i],y.school?.[i])),free:Array.from({length:3},(_,i)=>best(x.free?.[i],y.free?.[i]))}});
 }
 if(id==='spot')return JSON.stringify({sdn:[...new Set([...(a.sdn||[]),...(b.sdn||[])])].sort()});
 if(id==='drift'){
  const x=a.driftJourney,y=b.driftJourney,ga=a.driftGhost,gb=b.driftGhost;
  const out={};
  if(x&&y)out.driftJourney={...x,...y,...(localEdits?x:{}),banks:max(x.banks,y.banks),chain:max(x.chain,y.chain),best:max(x.best,y.best),distance:max(x.distance,y.distance),score:max(x.score,y.score),biomes:[...new Set([...(x.biomes||[]),...(y.biomes||[])])].sort(),biomeBest:maps(x.biomeBest,y.biomeBest,max)};
  else if(x||y)out.driftJourney=x||y;
  if(ga&&gb)out.driftGhost=ga.seed===gb.seed&&ga.target===gb.target?(ga.score>gb.score||ga.score===gb.score&&ga.time<gb.time?ga:gb):localEdits?ga:gb;
  else if(ga||gb)out.driftGhost=ga||gb;
  return JSON.stringify(out);
 }
 return null;
}
const mergeable=new Set(['traffic','parking','atlas','race','drift','spot']);

async function load(q,id){
 if(loading)await recover(q,id);
 if(!alive(q))return;
 const ref=q.ref.child(id),wire=(await bounded(ref.once('value'))).val();
 if(!alive(q))return;
 const local=capture(q.s,id,q.uid),m=await get(key(q.uid,id)+':meta');
 if(!alive(q))return;
 if(m)q.meta.set(id,m);
 if(!wire){
  if(m?.r){q.blocked.add(id);q.pending.add(id);showPending(q);warning(q,id,'Cloud-Stand fehlt ('+id+'); lokaler Stand bleibt erhalten.');return}
  q.ready.add(id);return;
 }
 if(typeof wire.r!=='string')throw Error('Invalid save revision');
 const remote=await unpack(wire.d),h=await fingerprint(local);
 if(!alive(q)||capture(q.s,id,q.uid)!==local)return;
 if(local!==remote&&!q.canApply())return;
 if(mergeable.has(id)&&local!==remote){
  const merged=mergeProgress(id,local,remote,m?.r===wire.r);
  if(merged!==local){
   if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
   await safetyBackup(q,id,local);
   if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
   apply(q.s,id,q.uid,merged);persistHub(q.s);await snapshot(q,id,merged)
  }
  await remember(q,id,wire.r,remote);q.blocked.delete(id);q.last.delete(id);
 }else if(local===remote){await remember(q,id,wire.r,remote);q.blocked.delete(id);q.warned.delete(id)}
 else if(m?.r===wire.r){/* Cloud unchanged: local edits may be uploaded. */q.blocked.delete(id);q.warned.delete(id)}
 else if((m&&m.h===h)||(!m&&local==='{}')){
  await safetyBackup(q,id,local);
  if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
  apply(q.s,id,q.uid,remote);persistHub(q.s);await snapshot(q,id,remote);await remember(q,id,wire.r,remote);q.blocked.delete(id);q.warned.delete(id);
 }else await conflict(q,id,local,remote,wire.r);
 if(!q.blocked.has(id)){q.pending.delete(id);showPending(q)}
 q.ready.add(id);
}
async function push(q,id){
 if(!alive(q))return;
 let raw=capture(q.s,id,q.uid);
 if(q.last.get(id)===raw&&!q.retry.has(id)&&q.ready.has(id)){
  await cloudBackup(q,id,raw,q.meta.get(id)?.r);return
 }
 await snapshot(q,id,raw);
 if(!alive(q)||(q.blocked.has(id)&&!mergeable.has(id)))return;
 if(!q.ready.has(id)){if(!q.canApply())return;await load(q,id);if(!alive(q)||q.blocked.has(id)||!q.ready.has(id))return;raw=capture(q.s,id,q.uid)}
 if(mergeable.has(id)&&q.baseline.has(id)){
  const merged=mergeProgress(id,raw,q.baseline.get(id),true);
  if(merged!==raw){if(!q.canApply())return;apply(q.s,id,q.uid,merged);persistHub(q.s);raw=merged;await snapshot(q,id,raw)}
 }
 const m=q.meta.get(id),h=await fingerprint(raw);
 if(m?.h===h||(!m&&raw==='{}')){
  q.last.set(id,raw);q.retry.delete(id);await cloudBackup(q,id,raw,m?.r);return
 }
 const d=await pack(raw);
 if(byteSize(d)>8000000)throw Error('Save exceeds safe RTDB string size; local backup retained');
 if(!alive(q)||capture(q.s,id,q.uid)!==raw){q.again=true;return}
 const r=revision(),expected=m?.r||null;
 const result=await q.ref.child(id).transaction(current=>{
  if(!alive(q))return;
  // Firebase may first call the updater with an empty cache. A null no-op
  // can only commit against an empty server node; never treat it as a save.
  if(current==null&&expected!==null)return null;
  if((current?.r||null)!==expected)return;
  return {r,d};
 },undefined,false);
 if(!alive(q))return;
 if(!result.committed||result.snapshot?.val()?.r!==r){
  q.ready.delete(id);q.retry.add(id);
  // A losing CAS must re-read even for complex saves, not wait for another edit.
  if(q.canApply())q.again=true;
  warning(q,id,'Cloud-Stand geändert ('+id+'); kein Spielstand wurde überschrieben.');return
 }
 await remember(q,id,r,raw);q.last.set(id,raw);q.retry.delete(id);q.warned.delete(id);
 await cloudBackup(q,id,raw,r,d);
}
async function flush(){
 const q=session;if(!q||loading||q.resolving||!q.ownerReady||!alive(q))return;
 if(q.busy){
  q.again=true;
  // Firebase may hold transactions while offline; keep saving locally regardless.
  await snapshotDirty(q);
  return;
 }
 q.busy=(async()=>{
  await Promise.all(ids.map(async id=>{if(!alive(q))return;try{await push(q,id)}catch(e){q.retry.add(id);warning(q,id,'Spielstand nicht in Cloud gesichert ('+id+'); lokaler Stand bleibt erhalten.')}}));
 })();
 try{await q.busy}finally{q.busy=null;if(alive(q)&&q.again){q.again=false;schedule()}}
}
function schedule(){clearTimeout(timer);if(session)timer=setTimeout(flush,650)}
function detach(){clearTimeout(timer);const q=session;session=null;loading=false;q?.controller?.abort();showPending(null);if(q?.watch)q.ref.off?.('value',q.watch)}
async function resolveConflicts(){const q=session;if(!q||loading||!alive(q)||!q.canApply()||q.resolving)return;q.resolving=true;try{if(q.busy)await q.busy;for(const id of [...q.pending]){if(!alive(q)||!q.canApply())break;q.ready.delete(id);try{await load(q,id);if(!q.blocked.has(id))q.pending.delete(id)}catch(e){q.notify('Spielstand konnte nicht geladen werden ('+id+').')}}}finally{q.resolving=false;if(alive(q)){showPending(q);schedule()}}}
async function leaveAccount(){
 const q=session;if(!q||!q.ownerReady)return;
 // Drain local writes before archiving the latest account snapshot.
 await Promise.all([...q.snapshotJobs.values()].map(job=>job.promise));
 if(!alive(q))return;
 const archived=Object.keys(fields).map(id=>[id,capture(q.s,id,q.uid)]);
 const guest=await Promise.all(Object.keys(fields).map(async id=>{const d=await get(key('guest',id)+':local');return [id,d?await unpack(d):'{}']}));
 for(const [id,raw] of archived)await put(key(q.uid,id)+':local',await pack(raw));
 if(!alive(q))return;
 detach();for(const [id,raw] of guest)apply(q.s,id,'guest',raw);q.s.gameSaveOwner='guest';persistHub(q.s);
}
async function attach({s,uid,db,active,notify,canApply=()=>true,coopFriends=()=>[],chooseConflict=options=>root.GameSaveConflictUI?.choose(options)??Promise.resolve(null)}){
 detach();loading=true;
 const q={s,uid,active,notify,canApply,coopFriends,chooseConflict,controller:typeof root.AbortController==='function'?new root.AbortController():null,pending:new Set(),backupDays:new Map(),snapshotJobs:new Map(),snapshotLast:new Map(),cloudBackupDays:new Map(),cloudBackupRetry:new Map(),cloudBackupBusy:new Set(),cloudBackupLarge:new Set(),cloudBackupDisabled:false,resolving:false,recoverHub:(root.P2GStorage||localStorage).getItem('2pg')===null,ownerReady:false,ref:db.ref('users/'+uid+'/gameSaves'),backupRef:db.ref('users/'+uid+'/gameSaveBackups'),db,meta:new Map(),baseline:new Map(),last:new Map(),ready:new Set(),blocked:new Set(),retry:new Set(),warned:new Set(),busy:null,again:false};
 session=q;
 try{
  const owner=s.gameSaveOwner||s.puid;
  if(owner&&owner!==uid){
   // Archive the previous account before touching any of its settings.
   for(const id of Object.keys(fields))await put(key(owner,id)+':local',await pack(capture(s,id,owner)));
   if(!alive(q))return;
   const restored=await Promise.all(Object.keys(fields).map(async id=>{const saved=await get(key(uid,id)+':local');return [id,saved?await unpack(saved):'{}']}));
   if(!alive(q))return;
   for(const [id,raw] of restored)apply(s,id,uid,raw);
  }
  // Initial guest drafts are copied, not moved; existing account slots take precedence.
  if(!owner)for(const id of Object.keys(pulse)){if(id==='robotforge')continue;const guest=(root.P2GStorage||localStorage).getItem(pulse[id]+'guest');if(guest!==null&&(root.P2GStorage||localStorage).getItem(pulse[id]+uid)===null)(root.P2GStorage||localStorage).setItem(pulse[id]+uid,guest)}
  s.gameSaveOwner=uid;persistHub(s);q.ownerReady=true;
  await Promise.all(ids.map(async id=>{if(!alive(q))return;try{await load(q,id)}catch(e){q.retry.add(id);warning(q,id,'Cloud-Speicher nicht erreichbar ('+id+'); lokaler Stand bleibt erhalten.')}}));
 }catch(e){if(alive(q)){q.blocked=new Set(ids);notify('Kontowechsel konnte nicht sicher gespeichert werden. Spielstände bleiben unverändert.');throw e}}
 finally{if(alive(q)){persistHub(s);loading=false;
  if(typeof q.ref.on==='function'){q.watch=snap=>{if(!alive(q))return;const values=snap.val()||{};for(const id of ids){const rev=values[id]?.r||null;if(rev!==(q.meta.get(id)?.r||null)){q.ready.delete(id);q.retry.add(id)}}if(q.canApply())schedule()};q.ref.on('value',q.watch,()=>{});}
  schedule()}}
}
function managerSession(){
 const q=session;
 if(!q||loading||!q.ownerReady||!alive(q)||!q.canApply())throw Error('Bitte im Menü anmelden und die Spielstand-Synchronisierung abwarten.');
 return q;
}
function validateImported(id,raw){
 if(!ids.includes(id)||typeof raw!=='string'||byteSize(raw)>MAX_IMPORT)throw Error('Ungültiger oder zu großer Spielstand.');
 const value=JSON.parse(raw);
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Ungültiges Speicherformat.');
 const allowed=fields[id]||['value'];
 if(Object.keys(value).some(k=>!allowed.includes(k)))throw Error('Unbekannte Felder im Spielstand.');
 // Restrict input to ordinary JSON data; prevent prototype keys and pathological nesting.
 const work=[[value,0]];let nodes=0;
 while(work.length){
  const [v,depth]=work.pop();
  if(++nodes>500000||depth>64)throw Error('Spielstand ist zu komplex.');
  if(v&&typeof v==='object'){
   for(const k of Object.keys(v)){
    if(['__proto__','constructor','prototype'].includes(k))throw Error('Ungültiger Datenschlüssel.');
    work.push([v[k],depth+1]);
   }
  }else if(typeof v==='number'&&!Number.isFinite(v))throw Error('Ungültige Zahl.');
 }
 for(const k of ['trafficCleared','parkingCleared'])if(Object.hasOwn(value,k)&&(!Number.isSafeInteger(value[k])||value[k]<0))throw Error('Ungültiger Levelfortschritt.');
 if(id==='garage'&&Object.hasOwn(value,'garageRepublic')){
  const g=value.garageRepublic;
  if(!g||typeof g!=='object'||Array.isArray(g)||!Number.isFinite(g.cash)||g.cash<0)throw Error('Ungültiger Garagen-Spielstand.');
 }
 if(id==='spot'&&Object.hasOwn(value,'sdn')&&!Array.isArray(value.sdn))throw Error('Ungültige Fehlersuche-Daten.');
 for(const k of ['puzzleAtlas','driftJourney','driftGhost','driftRace','trafficStars'])if(Object.hasOwn(value,k)&&(!value[k]||typeof value[k]!=='object'||Array.isArray(value[k])))throw Error('Ungültige Fortschrittsdaten.');
 if((id==='pulseDrafts'||id==='pulseStructures')&&Object.hasOwn(value,'value')&&!Array.isArray(value.value))throw Error('Ungültige Editor-Daten.');
 if(id==='robotforge'&&Object.hasOwn(value,'value')){const b=value.value?.blueprint;if(value.value?.version!==1||!Array.isArray(b)||b.length<1||b.length>32||b.some(p=>!p||!['core','frame','shell','wheel','track','leg','omni','cell','sensor','shield','trim'].includes(p.type)||![p.x,p.y,p.z].every(Number.isInteger)||Math.abs(p.x)>4||Math.abs(p.z)>4||p.y<0||p.y>4))throw Error('Ungültiger Robot-Forge-Entwurf.');}
 if(id==='pulseIcons'&&Object.hasOwn(value,'value')&&(!value.value||typeof value.value!=='object'||Array.isArray(value.value)))throw Error('Ungültige Icon-Daten.');
 return JSON.stringify(value);
}
async function exportSaves(){
 const q=managerSession(),games={};
 for(const id of ids){const raw=capture(q.s,id,q.uid);if(raw!=='{}')games[id]=JSON.parse(raw)}
 return {format:EXPORT_FORMAT,version:1,createdAt:Date.now(),games};
}
function parseExport(text){
 if(typeof text!=='string'||byteSize(text)>MAX_IMPORT)throw Error('Exportdatei ist zu groß.');
 const doc=JSON.parse(text);
 if(doc?.format!==EXPORT_FORMAT||doc.version!==1||!doc.games||typeof doc.games!=='object'||Array.isArray(doc.games))throw Error('Nicht unterstützte Play2Gether-Exportdatei.');
 const games={};
 for(const id of Object.keys(doc.games))games[id]=JSON.parse(validateImported(id,JSON.stringify(doc.games[id])));
 return games;
}
async function listBackups(id){
 const q=managerSession();
 if(!ids.includes(id))throw Error('Unbekanntes Spiel.');
 const slots=['before',...Array.from({length:BACKUP_DAYS},(_,i)=>'daily:'+i)];
 const records=await Promise.all(slots.map(async slot=>({slot,source:'local',record:await get(key(q.uid,id)+':'+slot)})));
 if(alive(q)&&!q.cloudBackupDisabled){
  try{
   const ref=q.backupRef.child(id);
   const cloud=await Promise.all(Array.from({length:CLOUD_BACKUP_DAYS},async(_,i)=>({slot:'cloud:'+i,source:'cloud',record:(await bounded(ref.child('s'+i).once('value'),4000)).val()})));
   records.push(...cloud);
  }catch(e){if(/permission.denied/i.test(String(e?.code||e?.message||'')))q.cloudBackupDisabled=true}
 }
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 return records.filter(x=>typeof x.record?.d==='string'&&Number.isFinite(x.record.ts)).map(x=>({slot:x.slot,ts:x.record.ts,source:x.source,r:x.record.r||null})).sort((a,b)=>b.ts-a.ts);
}
async function replaceSave(id,raw,expectedSession=null){
 const q=managerSession();
 if(expectedSession&&q!==expectedSession)throw Error('Konto wurde gewechselt.');
 if(q.resolving||q.blocked.has(id)||!q.ready.has(id))throw Error('Bitte zuerst die Cloud-Verbindung oder den offenen Konflikt klären.');
 raw=validateImported(id,raw);
 q.resolving=true;
 try{
  if(q.busy)await bounded(q.busy);
  if(!alive(q)||!q.canApply()||q.blocked.has(id)||!q.ready.has(id))throw Error('Spielstand ist nicht verfügbar.');
  const local=capture(q.s,id,q.uid),m=q.meta.get(id),wire=(await bounded(q.ref.child(id).once('value'))).val();
  if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local||(wire?.r||null)!==(m?.r||null)){
   q.ready.delete(id);q.retry.add(id);throw Error('Cloud-Stand wurde geändert. Bitte synchronisieren und erneut versuchen.');
  }
  // An older backup never lowers monotonic unlocks or best records.
  if(mergeable.has(id))raw=mergeProgress(id,raw,local,true);
  await safetyBackup(q,id,local);
  if(!alive(q)||!q.canApply()||capture(q.s,id,q.uid)!==local)throw Error('Spielstand wurde während der Auswahl geändert.');
  apply(q.s,id,q.uid,raw);persistHub(q.s);await snapshot(q,id,raw);
  q.last.delete(id);q.retry.add(id);
  return true;
 }finally{q.resolving=false;if(alive(q))schedule()}
}
async function restoreBackup(id,slot,expectedTs=null,expectedRevision=null){
 const q=managerSession();
 if(!ids.includes(id)||! /^(before|daily:[0-6]|cloud:[0-2])$/.test(slot))throw Error('Ungültiges Backup.');
 const cloud=slot.startsWith('cloud:');
 const record=cloud?(await bounded(q.backupRef.child(id).child('s'+slot.slice(6)).once('value'),4000)).val():await get(key(q.uid,id)+':'+slot);
 if(!alive(q)||!record?.d)throw Error('Backup nicht verfügbar.');
 if((expectedTs!==null&&record.ts!==expectedTs)||(cloud&&(expectedRevision===null||record.r!==expectedRevision)))throw Error('Backup wurde inzwischen geändert. Bitte neu auswählen.');
 const raw=await unpack(record.d);
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 return replaceSave(id,raw,q);
}
// Factory Empire adapter: preserve its native JSON/sharded cloud protocol.
const factoryKey=uid=>'2pg_fe_'+uid;
function factoryRuntime(){
 if(typeof FactoryRuntime==='undefined')throw Error('Factory-Empire-Speicher nicht verfügbar.');
 return FactoryRuntime;
}
async function factoryRead(q,suffix=''){
 const k=factoryKey(q.uid)+suffix,runtime=factoryRuntime();
 let browser=null,indexed=null;
 try{browser=JSON.parse((root.P2GStorage?root.P2GStorage.getCommittedItem(k):localStorage.getItem(k))||'null')}catch(_){}
 const db=await disk();
 if(db)try{indexed=(await db.read([k])).get(k)||null}catch(_){}
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 const values=[browser,indexed].filter(v=>runtime.validSave(v));
 // Equal timestamps with different revisions are not a safe automatic choice.
 if(values.length===2&&values[0].ts===values[1].ts&&runtime.revision(values[0])!==runtime.revision(values[1]))throw Error('Zwei unterschiedliche lokale Factory-Stände. Bitte im Spiel klären.');
 return values.sort((a,b)=>b.ts-a.ts)[0]||null;
}
async function factoryCloud(q){
 const runtime=factoryRuntime(),ref=q.db.ref('users/'+q.uid+'/factory');
 const read=async r=>(await bounded(r.once('value'),10000)).val();
 const first=await read(ref);
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 const result=await runtime.unpackCloudSave(first,async(rev,index)=>{
  if(!alive(q))throw Error('Konto wurde gewechselt.');
  return read(q.db.ref('users/'+q.uid+'/factoryChunks/'+rev+'/p'+index));
 });
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 const latest=await read(ref);
 if(!alive(q)||runtime.cloudRevision(latest)!==runtime.cloudRevision(first))throw Error('Cloud-Fabrik wurde inzwischen geändert. Bitte erneut laden.');
 if(result!==null&&!runtime.validSave(result))throw Error('Unbekannter Factory-Spielstand.');
 return result;
}
async function recordFactoryBackup(uid,value){
 const q=session;
 if(!q||!alive(q)||q.uid!==uid||!factoryRuntime().validSave(value))return;
 const day=Math.floor(Date.now()/DAY),slot=factoryKey(uid)+'.manager-day-'+day%BACKUP_DAYS;
 if(q.factoryBackupDay===day)return;
 const existing=await get(slot);
 if(!alive(q))return;
 if(existing?.day!==day)await put(slot,{day,ts:Date.now(),value});
 if(alive(q))q.factoryBackupDay=day;
}
async function factorySources(){
 const q=managerSession(),runtime=factoryRuntime();
 const entries=[];
 for(const [id,suffix,label] of [['local','','Lokale Fabrik'],['compatible','.compatible','Kompatibler lokaler Stand'],['recovery','.recovery','Lokaler Wiederherstellungspunkt'],['cloudCopy','.cloud-backup','Gesicherter früherer Cloud-Stand'],['before','.manager-before','Stand vor Wiederherstellung']]){
  const value=await factoryRead(q,suffix);
  if(value)entries.push({id,label,ts:value.ts,r:runtime.revision(value),cash:value.m});
 }
 for(let i=0;i<BACKUP_DAYS;i++){
  const record=await get(factoryKey(q.uid)+'.manager-day-'+i);
  if(runtime.validSave(record?.value))entries.push({id:'day:'+i,label:'Lokales Tagesbackup',ts:record.value.ts,r:runtime.revision(record.value),cash:record.value.m});
 }
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 // Do not download large factories or all shards on login or when listing local backups.
 return entries.sort((a,b)=>b.ts-a.ts);
}
async function factoryExport(source,expectedRevision=null){
 const q=managerSession(),runtime=factoryRuntime();
 let value;
 const suffixes={local:'',compatible:'.compatible',recovery:'.recovery',cloudCopy:'.cloud-backup',before:'.manager-before'};
 if(source==='cloud')value=await factoryCloud(q);
 else if(Object.hasOwn(suffixes,source))value=await factoryRead(q,suffixes[source]);
 else if(/^day:[0-6]$/.test(source))value=(await get(factoryKey(q.uid)+'.manager-day-'+source.slice(4)))?.value;
 else throw Error('Unbekannter Factory-Spielstand.');
 if(!alive(q)||!q.canApply()||!runtime.validSave(value))throw Error('Factory-Spielstand nicht verfügbar.');
 if(expectedRevision!==null&&runtime.revision(value)!==expectedRevision)throw Error('Spielstand wurde inzwischen geändert. Bitte neu auswählen.');
 if(source==='cloud')try{await recordFactoryBackup(q.uid,value)}catch(_){}
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 return value;
}
function validateFactoryImport(value){
 const runtime=factoryRuntime();
 if(!runtime.validSave(value)||!Array.isArray(value.o)||!Number.isFinite(value.m)||value.o.length>200000)throw Error('Ungültiger Factory-Empire-Spielstand.');
 if(value.o.some(row=>!Array.isArray(row)||!Number.isFinite(row[0])||!Number.isFinite(row[1])||typeof row[2]!=='string'))throw Error('Ungültige Fabrik-Bauteile.');
 const work=[[value,0]];let count=0;
 while(work.length){
  const [v,depth]=work.pop();
  if(++count>3000000||depth>64)throw Error('Factory-Spielstand ist zu komplex.');
  if(v&&typeof v==='object')for(const k of Object.keys(v)){
   if(['__proto__','constructor','prototype'].includes(k))throw Error('Ungültiger Datenschlüssel.');
   work.push([v[k],depth+1]);
  }else if(typeof v==='number'&&!Number.isFinite(v))throw Error('Ungültige Zahl.');
 }
 if(byteSize(JSON.stringify(value))>32000000)throw Error('Factory-Spielstand ist zu groß.');
 return value;
}
async function stageFactoryRestore(value,account){
 const q=managerSession();
 if(q.uid!==account)throw Error('Konto wurde gewechselt.');
 validateFactoryImport(value);
 const request={requestedAt:Date.now(),id:revision(),value};
 // Separate request, never write the current local factory or live cloud manifest.
 await put(factoryKey(q.uid)+'.manager-restore',request);
 if(!alive(q))throw Error('Konto wurde gewechselt.');
 return request.id;
}
async function factoryRestoreRequest(uid){
 const q=session;
 if(!q||!alive(q)||q.uid!==uid)return null;
 const request=await get(factoryKey(uid)+'.manager-restore');
 if(!alive(q)||!request||!factoryRuntime().validSave(request.value))return null;
 return request;
}
// Shared campaigns stay on their authoritative pair path. Never import or
// overwrite a partner's progress through the private save manager.
const COOP_TOTAL=192,COOP_UID=/^[A-Za-z0-9_-]{1,128}$/,COOP_EXP=/^[A-Za-z0-9_-]{20}$/;
function coopFriends(){
 const q=managerSession();
 return q.coopFriends().filter(f=>f&&typeof f.uid==='string'&&COOP_UID.test(f.uid)&&f.uid!==q.uid).map(f=>({uid:f.uid,name:String(f.name||'Partner')}));
}
function coopAllowed(q,partner){
 return alive(q)&&COOP_UID.test(q.uid)&&typeof partner==='string'&&COOP_UID.test(partner)&&partner!==q.uid&&q.coopFriends().some(f=>f.uid===partner);
}
function coopRef(q,partner){
 if(!coopAllowed(q,partner))throw Error('Keine aktive Freundschaft oder kein Zugriff auf diesen Spielstand.');
 return q.db.ref('atlasPairs/'+[q.uid,partner].sort().join('/'));
}
function coopRunValid(run){
 return run?.v===1&&typeof run.seed==='string'&&/^[A-Za-z0-9-]{12,80}$/.test(run.seed)&&Number.isFinite(run.created)&&run.created>0;
}
function coopCount(p){return Object.entries(p?.solved||{}).filter(([k,v])=>/^r(0|[1-9][0-9]{0,2})$/.test(k)&&Number(k.slice(1))<COOP_TOTAL&&v===true).length}
async function coopSources(partner){
 const q=managerSession(),ref=coopRef(q,partner),role=[q.uid,partner].sort().indexOf(q.uid);
 const rows=(await bounded(ref.once('value'),10000)).val()||{};
 if(!coopAllowed(q,partner))throw Error('Zugriff auf Expeditionen wurde geändert.');
 return Object.entries(rows).filter(([id,run])=>COOP_EXP.test(id)&&coopRunValid(run)).map(([id,run])=>({id,created:run.created,own:coopCount(run.players?.['p'+role]),partner:coopCount(run.players?.['p'+(1-role)]),total:COOP_TOTAL})).sort((a,b)=>b.created-a.created);
}
async function coopExport(partner,id){
 const q=managerSession();
 if(typeof id!=='string'||!COOP_EXP.test(id))throw Error('Ungültige Expedition.');
 const ref=coopRef(q,partner),role=[q.uid,partner].sort().indexOf(q.uid);
 const run=(await bounded(ref.child(id).once('value'),10000)).val();
 if(!coopAllowed(q,partner)||!q.canApply()||!coopRunValid(run))throw Error('Expedition nicht verfügbar.');
 // Own progress only: no partner drafts, inventory, private account data or chat.
 const own=run.players?.['p'+role]||{},progress={};
 for(const kind of ['solved','items','used','drafts']){
  const entries=Object.entries(own[kind]||{}).filter(([k,v])=>/^r(0|[1-9][0-9]{0,2})$/.test(k)&&Number(k.slice(1))<COOP_TOTAL&&(kind==='drafts'?typeof v==='string'&&/^[01]{25,49}$/.test(v):v===true));
  if(entries.length)progress[kind]=Object.fromEntries(entries);
 }
 return {format:'play2gether-atlas-own-progress',version:1,expedition:id,role,created:run.created,exportedAt:Date.now(),progress};
}
function getStatus(){
 const q=session;
 return {signedIn:!!q&&alive(q),account:q&&alive(q)?q.uid:null,loading,ready:!!q?.ownerReady,cloudBackupsAvailable:!!q&&!q.cloudBackupDisabled,items:ids.map(id=>({id,name:names[id],cloudBackupLarge:!!q?.cloudBackupLarge.has(id),state:!q?'offline':q.blocked.has(id)?'conflict':q.retry.has(id)?'pending':q.ready.has(id)?'ready':'pending'}))};
}
root.GameSaves={pack,unpack,fields,pulse,mergeProgress,attach,detach,leaveAccount,schedule,flush,resolveConflicts,exportSaves,parseExport,listBackups,restoreBackup,importSave:(id,value,account)=>{const q=managerSession();if(account!==q.uid)throw Error('Konto wurde gewechselt.');return replaceSave(id,JSON.stringify(value),q)},getStatus,coopFriends,coopSources,coopExport,factorySources,factoryExport,stageFactoryRestore,factoryRestoreRequest,recordFactoryBackup,validateFactoryImport,get loading(){return loading},get ownerReady(){return !session||session.ownerReady}};
if(typeof module!=='undefined')module.exports=root.GameSaves;
root.document?.getElementById('save-conflicts')?.addEventListener('click',()=>void resolveConflicts());
if(root.addEventListener){
 root.addEventListener('online',schedule);
 root.addEventListener('pagehide',()=>{void flush()});
 root.addEventListener('visibilitychange',()=>{if(root.document?.hidden)void flush();else schedule()});
}
})(globalThis);
