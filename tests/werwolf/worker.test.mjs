import assert from 'node:assert/strict';
import {createWerwolfHandler} from '../../functions/api/werwolf.js';import {mockDB,seed,mockAuth} from './mock-db.mjs';
const env={PLAY2GETHER_FIREBASE_SERVICE_ACCOUNT:'mock'};
const db=mockDB(),uids=seed(db,12);let clock=1780000000000;let handler=createWerwolfHandler({authenticate:mockAuth,databaseToken:async()=>'',databaseClient:()=>db.db,now:()=>clock});
async function call(action,body={},uid='p0',origin='https://medicomarco.github.io',method='POST'){
 const req=new Request('https://2-player-games.pages.dev/api/werwolf/'+action,{method,headers:{'Content-Type':'application/json',Origin:origin,...(uid?{Authorization:'Bearer '+uid}:{})},...(method==='POST'?{body:JSON.stringify(body)}:{})});const res=await handler(req,env);return {status:res.status,data:await res.json()};}
const ok=async(...args)=>{const r=await call(...args);assert.equal(r.status,200,JSON.stringify(r));return r.data};
const config=await ok('config',{},null,undefined,'GET');assert.equal(config.friendsOnly,true);
assert.equal((await call('config',{},null,'https://evil.example','GET')).status,403);
assert.equal((await call('create',{n:12},null)).status,401);
const {code}=await ok('create',{n:12,name:'Fake',uid:'p5'});
assert.equal((await call('state',{code},'stranger')).status,403);
assert.equal((await call('join',{code},'stranger')).status,403);
assert.equal((await call('join',{code},'blocked')).status,403);
// Concurrent joins exercise ETag retries and preserve all unique players.
for(let start=1;start<12;start+=3)await Promise.all(uids.slice(start,start+3).map(uid=>ok('join',{code},uid)));
let lobby=await ok('state',{code});assert.equal(lobby.people.length,12);assert.equal(lobby.people[0].name,'Spieler0');assert(!JSON.stringify(lobby).includes('"uid"'));
assert.equal((await call('action',{code,action:'start',match:0,lobbyRev:lobby.rev,mode:'human',discussionSeconds:60},'p1')).status,400);
assert.equal((await call('action',{code,action:'start',match:0,lobbyRev:lobby.rev-1,mode:'human',discussionSeconds:60})).status,409);
await ok('action',{code,action:'start',match:0,lobbyRev:lobby.rev,mode:'human',discussionSeconds:60});
async function all(){return await Promise.all(uids.map(uid=>ok('state',{code},uid)))}
function params(v,action,extra={}){return {code,action,match:v.match,phase:v.phase,round:v.round,stage:v.stage,closing:!!v.closing,turn:v.deadline,...extra}}
let states=await all(),roleById=Object.fromEntries(states.map(v=>[v.me,v.role]));assert.equal(states.length,12);
assert.equal(states.filter(v=>v.role==='wolf').length,3);assert(states.every(v=>v.people.every(p=>!p.bot)));for(const v of states){for(const p of v.people){assert.equal(p.role,p.id===v.me||v.role==='wolf'&&roleById[p.id]==='wolf'?roleById[p.id]:null)}assert(!JSON.stringify(v).includes('"uid"'));assert(!('ballots' in v));}
// Restart with the exact same database, not in-memory rooms.
handler=createWerwolfHandler({authenticate:mockAuth,databaseToken:async()=>'',databaseClient:()=>db.db,now:()=>clock});assert.equal((await ok('state',{code},'p5')).role,states[5].role);
let sawPack=false,sawCounting=false,sawVote=false,steps=0;
while(steps++<250){states=await all();let v=states[0];if(v.phase==='end')break;
 const live=states.filter(x=>x.alive);
 if(v.phase==='night'&&!v.closing){
  for(const [i,x] of states.entries())if(x.awake&&x.alive&&x.stage!=='bond'&&!x.own){let target=x.targets?.[0]??null;if(x.stage==='cupid'){await ok('action',params(x,'night',{target,target2:x.targets[1]}),uids[i]);}else if(x.stage==='heal'){await ok('action',params(x,'night',{heal:false,target:null}),uids[i]);}else if(target!==null){await ok('action',params(x,'night',{target}),uids[i]);}}
  if(v.stage==='wolf'&&!sawPack){const wolfIndex=states.findIndex(x=>x.role==='wolf'&&x.awake),villagerIndex=states.findIndex(x=>x.role!=='wolf');assert(wolfIndex>=0);await ok('action',params(states[wolfIndex],'wolfChat',{text:'Geheimer Test'}),uids[wolfIndex]);let a=await ok('state',{code},uids[wolfIndex]),b=await ok('state',{code},uids[villagerIndex]);assert(a.packChat.some(m=>m.text==='Geheimer Test'));assert.equal(b.packChat,null);assert(!JSON.stringify(b).includes('Geheimer Test'));assert.equal((await call('action',params(b,'wolfChat',{text:'Unzulässig'}),uids[villagerIndex])).status,403);sawPack=true;}
 }else if(v.phase==='discussion'){
  const first=states.findIndex(x=>x.alive);await ok('action',params(states[first],'chat',{text:'Diskussion'}),uids[first]);
  for(const [i,x] of states.entries())if(x.alive)await ok('action',params(x,'ready'),uids[i]);
  continue;
 }else if(v.phase==='vote'){
  sawVote=true;let firstVote=null;
  for(const [i,x] of states.entries())if(x.alive&&x.targets.length&&!x.voted){await ok('action',params(x,'vote',{target:x.targets[0]}),uids[i]);if(firstVote===null){firstVote=i;const other=(i+1)%12,probe=await ok('state',{code},uids[other]);assert(!('ballots' in probe));if(probe.phase==='vote'&&!probe.runoff)assert.equal(probe.lastVotes.length,0);}}
  // The vote phase may already have changed into counting.
  continue;
 }else if(v.phase==='counting'){sawCounting=true;assert(states.every(x=>x.lastVotes.length===0));}
 else if(v.phase==='hunter'){const i=states.findIndex(x=>x.me===x.hunter);if(i>=0){await ok('action',params(states[i],'hunter',{target:null}),uids[i]);continue;}}
 // Tick server deadlines while allowing all clients to renew online status.
 clock=v.deadline+1;
}
assert(steps<250,'match did not end');assert(sawPack&&sawCounting&&sawVote);assert(states.every(v=>v.phase==='end'));assert(states.every(v=>v.people.every(p=>p.role)));assert.equal((await ok('rooms',{},'p5')).rooms[0].code,code);assert(db.conflicts>0);
let end=states[0];await ok('action',params(end,'rematch'));let after=await ok('state',{code});assert.equal(after.phase,'lobby');assert.equal(after.match,1);assert.equal(after.role,undefined);assert.equal(after.people.length,12);
assert.equal((await call('action',params(end,'rematch'))).status,409);
await ok('action',{code,action:'leaveLobby',match:1});assert.equal((await call('state',{code},'p0')).status,403);let newHost=await allSettledHost();assert.equal(newHost.people.length,11);
async function allSettledHost(){const a=await Promise.all(uids.slice(1).map(uid=>ok('state',{code},uid)));return a.find(v=>v.host)}
assert(newHost.host);console.log('PASS: 12 account identities, private friends/blocked access, concurrent ETag joins ('+db.conflicts+' conflicts), private role/pack/vote projections, whole human-only match, restart, rematch, lobby departure and leadership.');
