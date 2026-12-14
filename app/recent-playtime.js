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
let getContext=()=>({}),getGame=()=>null,previous=performance.now(),previousId=null,previousOwner=null,lastFlush=0,busy=false;
const owner=c=>c?.uid||'guest';
const ownRows=uid=>clean(read(PREFIX+uid,{}));
const pendingRows=uid=>clean(read(PREFIX+'pending.'+uid,{}));
function sample(){
 const now=performance.now(),c=getContext(),uid=owner(c),id=document.hidden?null:getGame();
 const n=Math.floor((now-previous)/1000);
 if(n<1)return;
 previous=now;
 if(n<=6&&valid(id)&&id===previousId&&uid===previousOwner){
  write(PREFIX+uid,bump(ownRows(uid),id,n,Date.now()));
  if(uid!=='guest')write(PREFIX+'pending.'+uid,bump(pendingRows(uid),id,n,Date.now()));
 }
 previousId=id;previousOwner=uid;
}
async function flush(){
 const c=getContext(),uid=owner(c);if(busy||uid==='guest'||!c.db)return;
 const batch=pendingRows(uid);if(!Object.keys(batch).length)return;
 busy=true;
 try{
  for(const [d,row] of Object.entries(batch))for(const [id,n] of Object.entries(row)){
   if(owner(getContext())!==uid)return;
   const result=await c.db.ref('users/'+uid+'/recentPlaytime/'+d+'/'+id).transaction(old=>Math.min(86400,seconds(old)+n),undefined,false);
   if(!result.committed)continue;
   const pending=pendingRows(uid);if(pending[d]?.[id]){pending[d][id]=Math.max(0,pending[d][id]-n);write(PREFIX+'pending.'+uid,clean(pending))}
  }
 }catch(_){}finally{busy=false}
}
function start(context,activeGame){
 getContext=context;getGame=activeGame;previous=performance.now();previousOwner=owner(context());previousId=activeGame();
}
setInterval(()=>{try{sample();if(Date.now()-lastFlush>=30000){lastFlush=Date.now();void flush()}}catch(_){}},1000);
document.addEventListener('visibilitychange',()=>{previous=performance.now();previousId=null;if(document.hidden)void flush()});
root.addEventListener('pagehide',()=>{try{sample()}catch(_){}void flush()});
root.RecentPlaytime={start,flush,clean,merge,totals,ownRows};
})(globalThis);
