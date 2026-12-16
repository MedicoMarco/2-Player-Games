/* IndexedDB-backed application storage. Firebase and unrelated origin keys are never touched. */
(function(root){
'use strict';
const DB='play2gether-storage-v1',MARKER='2pg-idb-v1';
const managed=key=>key==='2pg'||/^(?:pulse-(?:drafts|structures|icons)-v1:|robot-forge:v1:|play2gether:quiz:v1:|gs:v1:|2pg_fe_|play2gether-robot-forge-(?:v1|cloud-v1|cloud-undo-v1)(?::|$))/.test(key);
const cache=new Map(),committed=new Map(),pending=new Set(),failed=new Map(),latest=new Map(),jobs=new Map();
let db=null,initialized=false,mode='loading',sequence=0,reported=false,conflicts=0;
const native=()=>root.localStorage;
const archiveKey=key=>[key,Date.now(),root.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)];
function warn(error){
 if(reported)return;reported=true;
 console.error('Play2Gether storage:',error);
 const message='Lokaler Spielstand konnte nicht dauerhaft gespeichert werden. Seite nicht schließen; Speicherplatz prüfen oder Spielstand exportieren.';
 if(typeof root.toast==='function')root.toast(message);
 else if(root.document?.body){
  const node=root.document.createElement('div');node.setAttribute('role','alert');node.textContent=message;
  node.style.cssText='position:fixed;bottom:0;left:0;right:0;padding:12px;background:#992d23;color:white;z-index:10001;text-align:center';
  root.document.body.append(node);
 }
}
function open(){
 return new Promise((resolve,reject)=>{
  let request,ended=false;
  const finish=(error,value)=>{if(ended){value?.close();return}ended=true;clearTimeout(timer);error?reject(error):resolve(value)};
  const timer=setTimeout(()=>finish(Error('IndexedDB open timeout')),5000);
  try{
   request=root.indexedDB.open(DB,1);
   request.onupgradeneeded=()=>{const d=request.result;d.createObjectStore('values');d.createObjectStore('archive')};
   request.onsuccess=()=>finish(null,request.result);request.onerror=()=>finish(request.error||Error('IndexedDB open failed'));
   request.onblocked=()=>finish(Error('IndexedDB is blocked'));
  }catch(e){finish(e)}
 });
}
function snapshotLegacy(){
 const result=new Map(),ls=native();
 for(let i=0;i<ls.length;i++){
  const key=ls.key(i);
  if(!managed(key))continue;
  const value=ls.getItem(key);if(value!==null)result.set(key,value);
 }
 return result;
}
async function fingerprint(value){
 try{const hash=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')}
 catch(_){return value}
}
function transact(stores,work){
 return new Promise((resolve,reject)=>{
  let tx;
  try{
   tx=db.transaction(stores,'readwrite');
   tx.oncomplete=()=>resolve();tx.onabort=()=>reject(tx.error||Error('IndexedDB transaction aborted'));
   tx.onerror=()=>{};work(tx);
  }catch(e){try{tx?.abort()}catch(_){}reject(e)}
 });
}
async function migrate(){
 const legacy=snapshotLegacy(),fingerprints=new Map(await Promise.all([...legacy].map(async([k,v])=>[k,await fingerprint(v)])));
 // Single transaction: conflict backups, active record and migration marker commit together.
 await transact(['values','archive'],tx=>{
  const values=tx.objectStore('values'),archives=tx.objectStore('archive');
  for(const [key,value] of legacy){
   const req=values.get(key);
   req.onsuccess=()=>{
    const old=req.result,hash=fingerprints.get(key);
    if(old&&old.legacy===hash)return; // A prior cleanup may have been interrupted.
    if(old&&old.value!==value){
     // Prefer the existing IndexedDB record (it may be newer); preserve the legacy
     // version separately. Never silently replace a migrated account or save.
     archives.put({value,reason:'legacy-conflict',at:Date.now()},archiveKey(key));
     conflicts++;values.put({...old,legacy:hash},key);return;
    }
    values.put({value,legacy:hash},key);
   };
  }
 });
 // Deletion follows the successful transaction; only remove the identical source.
 for(const [key,value] of legacy)try{if(native().getItem(key)===value)native().removeItem(key)}catch(_){}
 try{native().setItem(MARKER,'1')}catch(_){}
 await new Promise((resolve,reject)=>{
  const tx=db.transaction('values','readonly'),req=tx.objectStore('values').openCursor();
  tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('IndexedDB read aborted'));
  req.onsuccess=()=>{const cursor=req.result;if(cursor){if(managed(cursor.key)&&cursor.value?.value!==null&&typeof cursor.value?.value==='string'){cache.set(cursor.key,cursor.value.value);committed.set(cursor.key,cursor.value.value)}cursor.continue()}};
 });
}
async function init(){
 let prior=false;try{prior=native().getItem(MARKER)==='1'}catch(_){}
 try{db=await open()}catch(error){
  if(prior)throw error;
  mode='legacy';initialized=true;return mode;
 }
 db.onversionchange=()=>{db.close();warn(Error('IndexedDB version changed'))};
 await migrate();
 mode='indexeddb';initialized=true;
 if(conflicts)console.warn('Play2Gether preserved '+conflicts+' differing legacy saves in IndexedDB archive.');
 return mode;
}
function getItem(key){
 key=String(key);
 if(!managed(key)||mode!=='indexeddb')return native().getItem(key);
 return cache.has(key)?cache.get(key):null;
}
function persist(op){
 if(latest.get(op.key)!==op.id)return Promise.resolve(false);
 let job;
 job=transact(['values','archive'],tx=>{
  const values=tx.objectStore('values'),archives=tx.objectStore('archive'),req=values.get(op.key);
  req.onsuccess=()=>{
   const old=req.result,current=old?.value??null;
   // Other tabs may have written since this tab read its cache. Retain the
   // competing version before committing the new one; no data is silently discarded.
   if(current!==op.expected&&current!==op.value&&current!==null)archives.put({value:current,reason:'concurrent-write',at:Date.now()},archiveKey(op.key));
   values.put({value:op.value,legacy:old?.legacy??null},op.key);
  };
 }).then(()=>{
  if(op.value===null)committed.delete(op.key);else committed.set(op.key,op.value);
  if(latest.get(op.key)===op.id)failed.delete(op.key);
  return true;
 },error=>{
  if(latest.get(op.key)===op.id)failed.set(op.key,op);
  warn(error);return false;
 }).finally(()=>{pending.delete(job);if(jobs.get(op.key)===job)jobs.delete(op.key)});
 pending.add(job);jobs.set(op.key,job);return job;
}
function change(key,value){
 key=String(key);
 if(!managed(key)||mode!=='indexeddb'){
  if(value===null)native().removeItem(key);else native().setItem(key,value);
  return Promise.resolve(true);
 }
 const expected=getItem(key);
 if(expected===value&&!failed.has(key))return jobs.get(key)||Promise.resolve(true);
 if(value===null)cache.delete(key);else cache.set(key,value);
 const op={key,value,expected,id:++sequence};latest.set(key,op.id);
 failed.delete(key);return persist(op);
}
const setItem=(key,value)=>{void change(key,String(value))};
const getCommittedItem=key=>managed(String(key))&&mode==='indexeddb'?(committed.get(String(key))??null):native().getItem(key);
const removeItem=key=>{void change(key,null)};
async function flush(){
 if(pending.size)await Promise.all([...pending]);
 if(failed.size)await Promise.all([...failed.values()].map(persist));
 if(pending.size)await Promise.all([...pending]);
 return !failed.size;
}
function status(){return {mode,pending:pending.size,failed:failed.size,conflicts,keys:cache.size}}
const ready=init();
root.P2GStorage={getItem,getCommittedItem,setItem,removeItem,write:(k,v)=>change(k,String(v)),delete:(k)=>change(k,null),flush,status,ready,managed};
root.addEventListener?.('beforeunload',event=>{
 if(mode==='indexeddb'&&(pending.size||failed.size)){event.preventDefault();event.returnValue=''}
});
root.addEventListener?.('online',()=>{if(initialized&&failed.size)void flush()});
root.document?.addEventListener('visibilitychange',()=>{if(initialized&&failed.size)void flush()});
})(globalThis);
