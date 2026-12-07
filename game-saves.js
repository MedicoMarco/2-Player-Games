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
async function remember(q,id,r,raw){const m={r,h:await fingerprint(raw)};await put(key(q.uid,id)+':meta',m);q.meta.set(id,m)}
async function snapshot(q,id,raw){const d=await pack(raw);if(alive(q))await put(key(q.uid,id)+':local',d)}
async function recover(q,id){
 const v=await get(key(q.uid,id)+':local');
 if(typeof v!=='string')return;
 const old=await unpack(v),raw=capture(q.s,id,q.uid);
 // A browser snapshot may be newer than the asynchronous backup. Never replace it silently.
 if(alive(q)&&raw==='{}'&&old!=='{}'&&(fields[id]?q.recoverHub:localStorage.getItem(pulse[id]+q.uid)===null))apply(q.s,id,q.uid,old);
}
async function conflict(q,id,local,remote,r){
 q.blocked.add(id);
 warning(q,id,'Spielstand-Konflikt ('+id+'): lokaler und Cloud-Stand bleiben erhalten.');
 // Explicit choice only; retain a recoverable copy of the displaced state before changing either.
 if(typeof root.prompt!=='function')return;
 const choice=root.prompt('Spielstand-Konflikt: '+id+'\n1 = lokalen Stand behalten und hochladen\n2 = Cloud-Stand laden\nAbbrechen = beide unverändert behalten');
 if(!alive(q)||!['1','2'].includes(choice))return;
 await put(key(q.uid,id)+':backup:'+revision(),{d:await pack(choice==='1'?remote:local),ts:Date.now()});
 if(!alive(q))return;
 if(choice==='2'){
  apply(q.s,id,q.uid,remote);persistHub(q.s);await snapshot(q,id,remote);await remember(q,id,r,remote);
 }else{
  // Compare-and-swap against the exact remote revision selected by the player.
  await remember(q,id,r,remote);
 }
 q.blocked.delete(id);q.warned.delete(id);
}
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
 if(local===remote){await remember(q,id,wire.r,remote)}
 else if(m?.r===wire.r){/* Cloud unchanged: local edits may be uploaded. */}
 else if((m&&m.h===h)||(!m&&local==='{}')){
  apply(q.s,id,q.uid,remote);persistHub(q.s);await snapshot(q,id,remote);await remember(q,id,wire.r,remote);
 }else await conflict(q,id,local,remote,wire.r);
 q.ready.add(id);
}
async function push(q,id){
 if(!alive(q))return;
 let raw=capture(q.s,id,q.uid);
 if(q.last.get(id)===raw&&!q.retry.has(id))return;
 await snapshot(q,id,raw);
 if(!alive(q)||q.blocked.has(id))return;
 if(!q.ready.has(id)){await load(q,id);if(!alive(q)||q.blocked.has(id)||!q.ready.has(id))return;raw=capture(q.s,id,q.uid)}
 const m=q.meta.get(id),h=await fingerprint(raw);
 if(m?.h===h||(!m&&raw==='{}')){q.last.set(id,raw);q.retry.delete(id);return}
 const d=await pack(raw);
 if(byteSize(d)>8000000)throw Error('Save exceeds safe RTDB string size; local backup retained');
 if(!alive(q))return;
 const r=revision(),expected=m?.r||null;
 const result=await q.ref.child(id).transaction(current=>{
  if(!alive(q)||(current?.r||null)!==expected)return;
  return {r,d};
 },undefined,false);
 if(!alive(q))return;
 if(!result.committed){q.ready.delete(id);q.retry.add(id);warning(q,id,'Cloud-Stand geändert ('+id+'); kein Spielstand wurde überschrieben.');return}
 await remember(q,id,r,raw);q.last.set(id,raw);q.retry.delete(id);q.warned.delete(id);
}
async function flush(){
 const q=session;if(!q||loading||!q.ownerReady||!alive(q))return;
 if(q.busy){q.again=true;return q.busy}
 q.busy=(async()=>{
  await Promise.all(ids.map(async id=>{if(!alive(q))return;try{await push(q,id)}catch(e){q.retry.add(id);warning(q,id,'Spielstand nicht in Cloud gesichert ('+id+'); lokaler Stand bleibt erhalten.')}}));
 })();
 try{await q.busy}finally{q.busy=null;if(alive(q)&&q.again){q.again=false;schedule()}}
}
function schedule(){clearTimeout(timer);if(session)timer=setTimeout(flush,650)}
function detach(){clearTimeout(timer);session=null;loading=false}
async function leaveAccount(){
 const q=session;if(!q||!q.ownerReady)return;
 const archived=Object.keys(fields).map(id=>[id,capture(q.s,id,q.uid)]);
 const guest=await Promise.all(Object.keys(fields).map(async id=>{const d=await get(key('guest',id)+':local');return [id,d?await unpack(d):'{}']}));
 for(const [id,raw] of archived)await put(key(q.uid,id)+':local',await pack(raw));
 if(!alive(q))return;
 detach();for(const [id,raw] of guest)apply(q.s,id,'guest',raw);q.s.gameSaveOwner='guest';persistHub(q.s);
}
async function attach({s,uid,db,active,notify,canApply=()=>true}){
 detach();loading=true;
 const q={s,uid,active,notify,canApply,recoverHub:localStorage.getItem('2pg')===null,ownerReady:false,ref:db.ref('users/'+uid+'/gameSaves'),meta:new Map(),last:new Map(),ready:new Set(),blocked:new Set(),retry:new Set(),warned:new Set(),busy:null,again:false};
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
 finally{if(alive(q)){persistHub(s);loading=false;schedule()}}
}
root.GameSaves={pack,unpack,fields,pulse,attach,detach,leaveAccount,schedule,flush,get loading(){return loading},get ownerReady(){return !session||session.ownerReady}};
if(typeof module!=='undefined')module.exports=root.GameSaves;
if(root.addEventListener){
 root.addEventListener('online',schedule);
 root.addEventListener('pagehide',()=>{void flush()});
 root.addEventListener('visibilitychange',()=>{if(root.document?.hidden)void flush();else schedule()});
}
})(globalThis);
