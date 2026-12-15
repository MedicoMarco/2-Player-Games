/* Seven-day game time; account-scoped, local first. */
(function(root){
'use strict';
const DAY=86400000,PREFIX='play2gether.playtime.v2.';
const day=now=>Math.floor(now/DAY);
const valid=id=>typeof id==='string'&&/^[a-z][a-z0-9]{0,39}$/.test(id);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch(_){return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(_){return false}};
const seconds=n=>Number.isFinite(n)?Math.min(86400,Math.max(0,Math.floor(n))):0;
function clean(rows,now=Date.now()){
 const today=day(now),result={};
 for(const [d,row] of Object.entries(rows||{})){if(!/^\d{5}$/.test(d)||+d<today-6||+d>today||!row||typeof row!=='object')continue;
  const games={};for(const [id,n] of Object.entries(row))if(valid(id)&&seconds(n))games[id]=seconds(n);if(Object.keys(games).length)result[d]=games;
 }return result;
}
function merge(a,b){const result=clean(a);for(const [d,row] of Object.entries(clean(b))){const dest=result[d]??={};for(const [id,n] of Object.entries(row))dest[id]=Math.max(dest[id]||0,n)}return result}
function totals(rows){const out={};for(const row of Object.values(clean(rows)))for(const [id,n] of Object.entries(row))out[id]=(out[id]||0)+n;return out}
function bump(rows,id,n,now){rows=clean(rows,now);const row=rows[day(now)]??={};row[id]=seconds((row[id]||0)+n);return rows}
const FLUSH_MS=5000;
let getContext=()=>({}),getGame=()=>null,previous=performance.now(),previousId=null,previousOwner=null,lastFlush=0,busy=false,remainder=0;
const changed=()=>root.dispatchEvent(new Event('p2g-playtime-changed'));
const owner=c=>c?.uid||'guest';
const ownRows=uid=>clean(read(PREFIX+uid,{}));
const pendingRows=uid=>clean(read(PREFIX+'pending.'+uid,{}));
function sample(){
 const now=performance.now(),c=getContext(),uid=owner(c),id=document.hidden?null:getGame();
 const elapsed=now-previous;previous=now;
 // Attribute the elapsed foreground interval to its previous game, preserving
 // fractional seconds between samples. Never count long suspended intervals.
 if(elapsed>=0&&elapsed<=6000&&valid(previousId)&&uid===previousOwner){
  remainder+=elapsed;
  const n=Math.floor(remainder/1000);remainder-=n*1000;
  if(n){
   write(PREFIX+uid,bump(ownRows(uid),previousId,n,Date.now()));
   if(uid!=='guest')write(PREFIX+'pending.'+uid,bump(pendingRows(uid),previousId,n,Date.now()));
   changed();
  }
 }else remainder=0;
 const transition=id!==previousId||uid!==previousOwner;
 if(transition)remainder=0;
 previousId=id;previousOwner=uid;
 if(transition&&valid(id)===false)void flush();
}
async function flush(){
 const c=getContext(),uid=owner(c);if(busy||uid==='guest'||!c.db)return;
 busy=true;
 try{
  // Avoid uploading the same pending batch from two tabs on supported browsers.
  const run=()=>flushBatch(c,uid);
  if(root.navigator?.locks?.request)await root.navigator.locks.request(PREFIX+uid,{ifAvailable:true},lock=>lock?run():undefined);
  else await run();
 }catch(_){}finally{busy=false}
}
async function flushBatch(c,uid){
 if(owner(getContext())!==uid)return;
 const batch=pendingRows(uid);if(!Object.keys(batch).length)return;
  for(const [d,row] of Object.entries(batch))for(const [id,n] of Object.entries(row)){
   if(owner(getContext())!==uid)return;
   const result=await c.db.ref('users/'+uid+'/recentPlaytime/'+d+'/'+id).transaction(old=>Math.min(86400,seconds(old)+n),undefined,false);
   if(!result.committed)continue;
   const pending=pendingRows(uid);if(pending[d]?.[id]){pending[d][id]=Math.max(0,pending[d][id]-n);write(PREFIX+'pending.'+uid,clean(pending))}
   // Reconcile the local total with the cloud transaction, including time
   // accumulated on other devices and new seconds during this request.
   const local=ownRows(uid),row=local[d]??={};
   row[id]=Math.max(row[id]||0,seconds(result.snapshot.val())+(pending[d]?.[id]||0));
   write(PREFIX+uid,clean(local));changed();
  }
}
function start(context,activeGame){
 getContext=context;getGame=activeGame;previous=performance.now();previousOwner=owner(context());previousId=document.hidden?null:activeGame();remainder=0;
}
setInterval(()=>{try{sample();if(Date.now()-lastFlush>=FLUSH_MS){lastFlush=Date.now();void flush()}}catch(_){}},500);
document.addEventListener('visibilitychange',()=>{try{sample()}catch(_){}if(document.hidden)void flush()});
root.addEventListener('pagehide',()=>{try{sample()}catch(_){}void flush()});
root.addEventListener('storage',e=>{if(e.key?.startsWith(PREFIX))changed()});
root.RecentPlaytime={start,flush,clean,merge,totals,ownRows,sample};
})(globalThis);
