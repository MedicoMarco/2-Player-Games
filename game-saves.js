/* Independent, lossless account saves. Existing statistics and Factory Empire retain their own paths. */
(function(root){
'use strict';
const fields={traffic:['trafficCleared','trafficStars'],parking:['parkingCleared'],atlas:['puzzleAtlas'],drift:['driftJourney','driftGhost'],race:['driftRace'],garage:['garageRepublic','garageCamera','garageOpen'],spot:['sdn']};
const pulse={pulseDrafts:'pulse-drafts-v1:',pulseStructures:'pulse-structures-v1:',pulseIcons:'pulse-icons-v1:'};
const ids=[...Object.keys(fields),...Object.keys(pulse)];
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
 try{return JSON.parse(localStorage.getItem(key)||'null')}catch(_){return null}
}
async function put(key,value){
 const db=await disk();
 if(db){try{await db.write(key,value);return}catch(_){}}
 localStorage.setItem(key,JSON.stringify(value));
}
const key=(uid,id)=>'gs:v1:'+uid+':'+id;
function capture(s,id,uid){
 if(fields[id])return JSON.stringify(Object.fromEntries(fields[id].filter(k=>s[k]!==undefined).map(k=>[k,s[k]])));
 const raw=localStorage.getItem(pulse[id]+uid);
 return raw===null?'{}':JSON.stringify({value:JSON.parse(raw)});
}
function apply(s,id,uid,raw){
 const v=JSON.parse(raw);
 if(fields[id]){
  for(const k of fields[id]){if(Object.hasOwn(v,k))s[k]=v[k];else delete s[k]}
 }else{
  if(Object.hasOwn(v,'value'))localStorage.setItem(pulse[id]+uid,JSON.stringify(v.value));
  else localStorage.removeItem(pulse[id]+uid);
 }
}
function persistHub(s){try{localStorage.setItem('2pg',JSON.stringify(s))}catch(_){/* IndexedDB retains the per-game snapshot. */}}
const alive=q=>session===q&&q.active();
function warning(q,id,message){if(!q.warned.has(id)){q.warned.add(id);q.notify(message)}}
const bounded=(p,ms=7000)=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Save request timed out')),ms);p.then(v=>{clearTimeout(t);resolve(v)},e=>{clearTimeout(t);reject(e)})});
async function remember(q,id,r,raw){const m={r,h:await fingerprint(raw)};await put(key(q.uid,id)+':meta',m);q.meta.set(id,m);if(mergeable.has(id))q.baseline.set(id,raw)}
async function snapshot(q,id,raw){const d=await pack(raw);if(alive(q))await put(key(q.uid,id)+':local',d)}
async function recover(q,id){
 const v=await get(key(q.uid,id)+':local');
 if(typeof v!=='string')return;
 const old=await unpack(v),raw=capture(q.s,id,q.uid);
 // A browser snapshot may be newer than the asynchronous backup. Never replace it silently.
 if(alive(q)&&raw==='{}'&&old!=='{}'&&(fields[id]?q.recoverHub:localStorage.getItem(pulse[id]+q.uid)===null))apply(q.s,id,q.uid,old);
}
function showPending(q){const button=root.document?.getElementById('save-conflicts');if(button){button.hidden=!q||!q.pending.size;button.textContent='Spielstände klären'+(q?.pending.size?' ('+q.pending.size+')':'')}}
async function conflict(q,id,local,remote,r){
 q.blocked.add(id);q.pending.add(id);showPending(q);
 warning(q,id,'Spielstand-Konflikt ('+id+'): lokaler und Cloud-Stand bleiben erhalten.');
 // Explicit choice only; retain a recoverable copy of the displaced state before changing either.
 const choice=await q.chooseConflict({id,local,remote,isActive:()=>alive(q),signal:q.controller?.signal});
 if(!alive(q)||!['1','2'].includes(choice)||!q.canApply()||capture(q.s,id,q.uid)!==local)return;
 const latest=(await bounded(q.ref.child(id).once('value'))).val();
 if(!alive(q))return;
 if(latest?.r!==r||!q.canApply()||capture(q.s,id,q.uid)!==local){q.notify('Spielstand wurde während der Auswahl geändert. Bitte erneut auswählen.');return;}
 await put(key(q.uid,id)+':backup:'+revision(),{d:await pack(choice==='1'?remote:local),ts:Date.now()});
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
  if(m?.r){q.blocked.add(id);warning(q,id,'Cloud-Stand fehlt ('+id+'); lokaler Stand bleibt erhalten.');return}
  q.ready.add(id);return;
 }
 if(typeof wire.r!=='string')throw Error('Invalid save revision');
 const remote=await unpack(wire.d),h=await fingerprint(local);
 if(!alive(q)||capture(q.s,id,q.uid)!==local)return;
 if(local!==remote&&m?.r!==wire.r&&!loading&&!q.canApply())return;
 if(mergeable.has(id)&&local!==remote){
  const merged=mergeProgress(id,local,remote,m?.r===wire.r);
  if(merged!==local){apply(q.s,id,q.uid,merged);persistHub(q.s);await snapshot(q,id,merged)}
  await remember(q,id,wire.r,remote);q.blocked.delete(id);q.last.delete(id);
 }else if(local===remote){await remember(q,id,wire.r,remote);q.blocked.delete(id);q.warned.delete(id)}
 else if(m?.r===wire.r){/* Cloud unchanged: local edits may be uploaded. */q.blocked.delete(id);q.warned.delete(id)}
 else if((m&&m.h===h)||(!m&&local==='{}')){
  apply(q.s,id,q.uid,remote);persistHub(q.s);await snapshot(q,id,remote);await remember(q,id,wire.r,remote);q.blocked.delete(id);q.warned.delete(id);
 }else await conflict(q,id,local,remote,wire.r);
 if(!q.blocked.has(id)){q.pending.delete(id);showPending(q)}
 q.ready.add(id);
}
async function push(q,id){
 if(!alive(q))return;
 let raw=capture(q.s,id,q.uid);
 if(q.last.get(id)===raw&&!q.retry.has(id)&&q.ready.has(id))return;
 await snapshot(q,id,raw);
 if(!alive(q)||(q.blocked.has(id)&&!mergeable.has(id)))return;
 if(!q.ready.has(id)){if(!q.canApply())return;await load(q,id);if(!alive(q)||q.blocked.has(id)||!q.ready.has(id))return;raw=capture(q.s,id,q.uid)}
 if(mergeable.has(id)&&q.baseline.has(id)){
  const merged=mergeProgress(id,raw,q.baseline.get(id),true);
  if(merged!==raw){if(!q.canApply())return;apply(q.s,id,q.uid,merged);persistHub(q.s);raw=merged;await snapshot(q,id,raw)}
 }
 const m=q.meta.get(id),h=await fingerprint(raw);
 if(m?.h===h||(!m&&raw==='{}')){q.last.set(id,raw);q.retry.delete(id);return}
 const d=await pack(raw);
 if(byteSize(d)>8000000)throw Error('Save exceeds safe RTDB string size; local backup retained');
 if(!alive(q)||capture(q.s,id,q.uid)!==raw){q.again=true;return}
 const r=revision(),expected=m?.r||null;
 const result=await q.ref.child(id).transaction(current=>{
  if(!alive(q)||(current?.r||null)!==expected)return;
  return {r,d};
 },undefined,false);
 if(!alive(q))return;
 if(!result.committed){q.ready.delete(id);q.retry.add(id);if(mergeable.has(id)&&q.canApply())q.again=true;else warning(q,id,'Cloud-Stand geändert ('+id+'); kein Spielstand wurde überschrieben.');return}
 await remember(q,id,r,raw);q.last.set(id,raw);q.retry.delete(id);q.warned.delete(id);
}
async function flush(){
 const q=session;if(!q||loading||q.resolving||!q.ownerReady||!alive(q))return;
 if(q.busy){q.again=true;return q.busy}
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
 const archived=Object.keys(fields).map(id=>[id,capture(q.s,id,q.uid)]);
 const guest=await Promise.all(Object.keys(fields).map(async id=>{const d=await get(key('guest',id)+':local');return [id,d?await unpack(d):'{}']}));
 for(const [id,raw] of archived)await put(key(q.uid,id)+':local',await pack(raw));
 if(!alive(q))return;
 detach();for(const [id,raw] of guest)apply(q.s,id,'guest',raw);q.s.gameSaveOwner='guest';persistHub(q.s);
}
async function attach({s,uid,db,active,notify,canApply=()=>true,chooseConflict=options=>root.GameSaveConflictUI?.choose(options)??Promise.resolve(null)}){
 detach();loading=true;
 const q={s,uid,active,notify,canApply,chooseConflict,controller:typeof root.AbortController==='function'?new root.AbortController():null,pending:new Set(),resolving:false,recoverHub:localStorage.getItem('2pg')===null,ownerReady:false,ref:db.ref('users/'+uid+'/gameSaves'),meta:new Map(),baseline:new Map(),last:new Map(),ready:new Set(),blocked:new Set(),retry:new Set(),warned:new Set(),busy:null,again:false};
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
  if(!owner)for(const id of Object.keys(pulse)){const guest=localStorage.getItem(pulse[id]+'guest');if(guest!==null&&localStorage.getItem(pulse[id]+uid)===null)localStorage.setItem(pulse[id]+uid,guest)}
  s.gameSaveOwner=uid;persistHub(s);q.ownerReady=true;
  await Promise.all(ids.map(async id=>{if(!alive(q))return;try{await load(q,id)}catch(e){q.retry.add(id);warning(q,id,'Cloud-Speicher nicht erreichbar ('+id+'); lokaler Stand bleibt erhalten.')}}));
 }catch(e){if(alive(q)){q.blocked=new Set(ids);notify('Kontowechsel konnte nicht sicher gespeichert werden. Spielstände bleiben unverändert.');throw e}}
 finally{if(alive(q)){persistHub(s);loading=false;
  if(typeof q.ref.on==='function'){q.watch=snap=>{if(!alive(q))return;const values=snap.val()||{};for(const id of ids){const rev=values[id]?.r||null;if(rev!==(q.meta.get(id)?.r||null)){q.ready.delete(id);q.retry.add(id)}}if(q.canApply())schedule()};q.ref.on('value',q.watch,()=>{});}
  schedule()}}
}
root.GameSaves={pack,unpack,fields,pulse,mergeProgress,attach,detach,leaveAccount,schedule,flush,resolveConflicts,get loading(){return loading},get ownerReady(){return !session||session.ownerReady}};
if(typeof module!=='undefined')module.exports=root.GameSaves;
root.document?.getElementById('save-conflicts')?.addEventListener('click',()=>void resolveConflicts());
if(root.addEventListener){
 root.addEventListener('online',schedule);
 root.addEventListener('pagehide',()=>{void flush()});
 root.addEventListener('visibilitychange',()=>{if(root.document?.hidden)void flush();else schedule()});
}
})(globalThis);
