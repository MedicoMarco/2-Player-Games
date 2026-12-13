const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const source=fs.readFileSync(require('node:path').join(__dirname,'game-saves.js'),'utf8');
const factoryRuntimeSource=fs.readFileSync(require('node:path').join(__dirname,'factory-empire/runtime.js'),'utf8');
function client(shared=new Map(),storage=new Map(),choose=()=>null,{clock=()=>Date.now(),denyBackups=false,coopFriends=()=>[],beforeTransaction=async()=>{},coldCache=false}={}){
 const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
 const ref=path=>({child:id=>ref(path+'/'+id),once:async()=>{if(denyBackups&&path.includes('/gameSaveBackups/'))throw Object.assign(Error('Permission denied'),{code:'PERMISSION_DENIED'});return {val:()=>shared.get(path)??null}},transaction:async update=>{
  if(denyBackups&&path.includes('/gameSaveBackups/'))throw Object.assign(Error('Permission denied'),{code:'PERMISSION_DENIED'});
  await beforeTransaction(path);
  const old=shared.get(path)??null;
  if(coldCache&&old!==null&&path.includes('/gameSaves/')){
   const initial=update(null);
   if(initial===undefined)return {committed:false,snapshot:{val:()=>old}};
  }
  const next=update(old);
  if(next===undefined)return {committed:false,snapshot:{val:()=>old}};
  if(next===null)shared.delete(path);else shared.set(path,next);
  return {committed:true,snapshot:{val:()=>next}};

 }});
 const context={localStorage,TextEncoder,Blob,Response,CompressionStream,DecompressionStream,Uint8Array,btoa,atob,crypto:webcrypto,setTimeout,clearTimeout,console,AbortController,Date:class extends Date{static now(){return clock()}}};
 vm.runInNewContext(factoryRuntimeSource,context,{filename:'factory-empire/runtime.js'});
 vm.runInNewContext(source,context,{filename:'game-saves.js'});
 const api=context.GameSaves,db={ref},warnings=[];
 const attach=(s,uid='a')=>api.attach({s,uid,db,active:()=>true,notify:t=>warnings.push(t),chooseConflict:choose,coopFriends});
 return {api,attach,storage,warnings,shared};
}
const clone=v=>JSON.parse(JSON.stringify(v));
test('codec round trips unicode, exact numbers, nulls and nested arrays; uses smaller representation',async()=>{
 const {api}=client();
 for(const object of [{}, {x:'ä🚗',a:[null,0,false,1.2345678901234567],b:{empty:[],nested:{}}},{factory:Array.from({length:1000},(_,i)=>({id:i,kind:'conveyor',pos:[i,5],label:'Förderband'}))}]){
  const raw=JSON.stringify(object),packed=await api.pack(raw);
  assert.equal(await api.unpack(packed),raw);assert.ok(Buffer.byteLength(JSON.stringify(packed))<=Buffer.byteLength(JSON.stringify('j'+raw)));
  if(object.factory)assert.equal(packed[0],'g');
 }
 assert.rejects(api.unpack('xabc'));
});
test('existing local state migrates, separate games and pulse drafts load on another device',async()=>{
 const cloud=new Map(),a=client(cloud),b=client(cloud);
 try{
  a.storage.set('pulse-drafts-v1:guest',JSON.stringify([{d:{tiles:'123',name:'Ä'}}]));
  const state={garageRepublic:{cash:234,parts:[{id:'p',condition:0.123}]},puzzleAtlas:{solved:{r1:true},drafts:{r2:{board:[0,1]}}},trafficCleared:7};
  await a.attach(state);await a.api.flush();
  assert.ok(cloud.has('users/a/gameSaves/garage'));assert.ok(cloud.has('users/a/gameSaves/pulseDrafts'));
  const empty={};await b.attach(empty);await b.api.flush();
  assert.deepEqual(clone(empty.garageRepublic),state.garageRepublic);assert.deepEqual(clone(empty.puzzleAtlas),state.puzzleAtlas);assert.equal(empty.trafficCleared,7);
  assert.equal(b.storage.get('pulse-drafts-v1:a'),a.storage.get('pulse-drafts-v1:a'));
 }finally{a.api.detach();b.api.detach()}
});
test('concurrent changes never silently replace the other device',async()=>{
 const cloud=new Map(),a=client(cloud),b=client(cloud);
 try{
  const x={garageRepublic:{cash:10}};await a.attach(x);await a.api.flush();
  const y={};await b.attach(y);await b.api.flush();
  x.garageRepublic.cash=20;await a.api.flush();
  y.garageRepublic.cash=30;await b.api.flush();
  const wire=cloud.get('users/a/gameSaves/garage');assert.equal(JSON.parse(await a.api.unpack(wire.d)).garageRepublic.cash,20);assert.equal(y.garageRepublic.cash,30);
  assert.ok(b.warnings.length);
 }finally{a.api.detach();b.api.detach()}
});
test('account switch and logout do not leak game data into another account',async()=>{
 const cloud=new Map(),a=client(cloud);
 try{
  const s={garageRepublic:{cash:42}};await a.attach(s,'a');await a.api.flush();
  await a.attach(s,'b');assert.equal(s.garageRepublic,undefined);await a.api.flush();
  await a.attach(s,'a');assert.equal(s.garageRepublic.cash,42);
  await a.api.leaveAccount();assert.equal(s.garageRepublic,undefined);assert.equal(s.gameSaveOwner,'guest');
 }finally{a.api.detach()}
});
test('Firebase rule allowlist matches all saved game keys',async()=>{
 const {api}=client();const rules=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'firebase/database.rules.json'),'utf8'));
 const rule=rules.rules.users.$uid.gameSaves.$game['.validate'];
 for(const id of [...Object.keys(api.fields),...Object.keys(api.pulse)])assert.ok(rule.includes(id),id);
});

test('higher level progress survives migration in either direction and subsequent stale writes',async()=>{
 const cloud=new Map(),a=client(cloud),b=client(cloud),c=client(cloud);
 try{
  const x={trafficCleared:0,parkingCleared:0};await a.attach(x);await a.api.flush();
  const y={trafficCleared:3,trafficStars:{0:3,1:2,2:1},parkingCleared:5};await b.attach(y);await b.api.flush();
  await a.attach(x);await a.api.flush();assert.equal(x.trafficCleared,3);assert.equal(x.parkingCleared,5);
  x.trafficCleared=0;x.trafficStars={};await a.api.flush();assert.equal(x.trafficCleared,3);assert.equal(x.trafficStars[0],3);
  const z={trafficCleared:1,parkingCleared:2};await c.attach(z);await c.api.flush();assert.equal(z.trafficCleared,3);assert.equal(z.parkingCleared,5);
 }finally{a.api.detach();b.api.detach();c.api.detach()}
});
test('independent puzzle achievements, race best times and drift records merge without losing progress',()=>{
 const {api}=client(),merge=(id,a,b)=>JSON.parse(api.mergeProgress(id,JSON.stringify(a),JSON.stringify(b)));
 const atlas=merge('atlas',{puzzleAtlas:{solved:{a:true},drafts:{a:{board:[1]},c:{board:[2]}}}},{puzzleAtlas:{solved:{b:true},drafts:{d:{board:[3]}}}}).puzzleAtlas;
 assert.deepEqual(atlas.solved,{a:true,b:true});assert.deepEqual(atlas.drafts,{c:{board:[2]},d:{board:[3]}});
 const race=merge('race',{driftRace:{tour:3,school:[15000,0],free:[14000]}},{driftRace:{tour:1,school:[12000,19000],free:[16000]}}).driftRace;
 assert.equal(race.tour,3);assert.equal(race.school[0],12000);assert.equal(race.school[1],19000);assert.equal(race.free[0],14000);
 const drift=merge('drift',{driftJourney:{banks:20,biomes:['coast'],biomeBest:{coast:200}}},{driftJourney:{banks:10,biomes:['forest'],biomeBest:{coast:180}}}).driftJourney;
 assert.equal(drift.banks,20);assert.deepEqual(drift.biomes,['coast','forest']);assert.equal(drift.biomeBest.coast,200);
});

test('deferred conflict can be reopened and local choice keeps a backup of the displaced cloud save',async()=>{
 const shared=new Map(),a=client(shared);let choice=null,calls=0;
 const b=client(shared,new Map(),()=>{calls++;return choice});
 try{
  await a.attach({garageRepublic:{cash:10}});await a.api.flush();
  const local={garageRepublic:{cash:20}};await b.attach(local);await b.api.flush();
  assert.equal(calls,1);assert.equal(local.garageRepublic.cash,20);
  assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,10);
  choice='1';await b.api.resolveConflicts();await b.api.flush();
  assert.equal(calls,2);assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,20);
  const backup=[...b.storage.entries()].find(([k])=>k.startsWith('gs:v1:a:garage:backup:'));
  assert.ok(backup);assert.equal(JSON.parse(await b.api.unpack(JSON.parse(backup[1]).d)).garageRepublic.cash,10);
 }finally{a.api.detach();b.api.detach()}
});
test('choosing cloud applies the selected revision and backs up local progress',async()=>{
 const shared=new Map(),a=client(shared),b=client(shared,new Map(),()=> '2');
 try{
  await a.attach({garageRepublic:{cash:10}});await a.api.flush();
  const local={garageRepublic:{cash:20}};await b.attach(local);
  assert.equal(local.garageRepublic.cash,10);
  const backup=[...b.storage.entries()].find(([k])=>k.startsWith('gs:v1:a:garage:backup:'));
  assert.ok(backup);assert.equal(JSON.parse(await b.api.unpack(JSON.parse(backup[1]).d)).garageRepublic.cash,20);
 }finally{a.api.detach();b.api.detach()}
});
test('a remote revision changed during the conflict dialog is never applied silently',async()=>{
 const shared=new Map(),a=client(shared);
 const b=client(shared,new Map(),()=>{shared.set('users/a/gameSaves/garage',{r:'changed',d:'j{"garageRepublic":{"cash":30}}'});return '2'});
 try{
  await a.attach({garageRepublic:{cash:10}});await a.api.flush();
  const local={garageRepublic:{cash:20}};await b.attach(local);await b.api.flush();
  assert.equal(local.garageRepublic.cash,20);
  assert.equal(shared.get('users/a/gameSaves/garage').r,'changed');
 }finally{a.api.detach();b.api.detach()}
});

test('daily backup survives later edits, restore creates a safety copy and syncs via revision checks',async()=>{
 const cloud=new Map(),a=client(cloud);
 try{
  const s={garageRepublic:{cash:100}};await a.attach(s);await a.api.flush();
  const backups=(await a.api.listBackups('garage')).filter(b=>b.source==='local');assert.equal(backups.length,1);assert.match(backups[0].slot,/^daily:/);
  s.garageRepublic.cash=75;await a.api.flush();
  assert.equal((await a.api.listBackups('garage')).filter(b=>b.slot.startsWith('daily:')).length,1);
  await a.api.restoreBackup('garage',backups[0].slot);assert.equal(s.garageRepublic.cash,100);
  await a.api.flush();
  const before=JSON.parse(a.storage.get('gs:v1:a:garage:before'));
  assert.equal(JSON.parse(await a.api.unpack(before.d)).garageRepublic.cash,75);
  assert.equal(JSON.parse(await a.api.unpack(cloud.get('users/a/gameSaves/garage').d)).garageRepublic.cash,100);
 }finally{a.api.detach()}
});
test('portable export imports only a selected game, rejects foreign keys and invalid account',async()=>{
 const a=client();
 try{
  const s={garageRepublic:{cash:30},parkingCleared:5};await a.attach(s);await a.api.flush();
  const parsed=a.api.parseExport(JSON.stringify(await a.api.exportSaves()));
  assert.equal(parsed.garage.garageRepublic.cash,30);assert.equal(parsed.parking.parkingCleared,5);
  assert.throws(()=>a.api.parseExport(JSON.stringify({format:'play2gether-game-saves',version:2,games:{}})));
  assert.throws(()=>a.api.parseExport('{"format":"play2gether-game-saves","version":1,"games":{"garage":{"garageRepublic":{"cash":0,"__proto__":{}}}}}'));
  assert.throws(()=>a.api.parseExport(JSON.stringify({format:'play2gether-game-saves',version:1,games:{unknown:{}}})));
  assert.throws(()=>a.api.importSave('garage',parsed.garage,'b'),/Konto/);
  await a.api.importSave('parking',{parkingCleared:1},'a');assert.equal(s.parkingCleared,5);
  await a.api.importSave('garage',{garageRepublic:{cash:12}},'a');assert.equal(s.garageRepublic.cash,12);assert.equal(s.parkingCleared,5);
  await a.api.flush();
 }finally{a.api.detach()}
});
test('import refuses to change state after a remote revision changes',async()=>{
 const shared=new Map(),a=client(shared),b=client(shared);
 try{
  const x={garageRepublic:{cash:10}};await a.attach(x);await a.api.flush();
  const y={};await b.attach(y);await b.api.flush();
  x.garageRepublic.cash=20;await a.api.flush();
  await assert.rejects(b.api.importSave('garage',{garageRepublic:{cash:99}},'a'),/Cloud-Stand/);
  assert.equal(y.garageRepublic.cash,10);
  assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,20);
 }finally{a.api.detach();b.api.detach()}
});

test('cloud backups keep one acknowledged revision per day, rotate three slots and work on another device',async()=>{
 const shared=new Map();let now=Date.now();
 const a=client(shared,new Map(),()=>null,{clock:()=>now}),b=client(shared,new Map(),()=>null,{clock:()=>now});
 try{
  const x={garageRepublic:{cash:10}};await a.attach(x);await a.api.flush();
  const first=(await a.api.listBackups('garage')).find(v=>v.source==='cloud');assert.ok(first);
  x.garageRepublic.cash=20;await a.api.flush();
  assert.equal((await a.api.listBackups('garage')).find(v=>v.source==='cloud').r,first.r);
  const y={};await b.attach(y);await b.api.flush();
  assert.equal(y.garageRepublic.cash,20);
  assert.equal((await b.api.listBackups('garage')).find(v=>v.source==='cloud').r,first.r);
  await b.api.restoreBackup('garage',first.slot,first.ts,first.r);await b.api.flush();assert.equal(y.garageRepublic.cash,10);
  b.api.detach();a.api.detach();
  await a.attach(x); // retain conflict safely; use a separate game for slot rotation
  const p={parkingCleared:1};await a.attach(p,'b');p.parkingCleared=1;await a.api.flush();
  for(let i=1;i<=3;i++){now+=86400000;p.parkingCleared=i+1;await a.api.flush()}
  const history=(await a.api.listBackups('parking')).filter(v=>v.source==='cloud');
  assert.equal(history.length,3);assert.equal(new Set(history.map(v=>v.slot)).size,3);
  assert.ok(history.every(v=>v.ts>=now-2*86400000));
 }finally{a.api.detach();b.api.detach()}
});
test('unpublished backup rules never prevent live saves or local recovery',async()=>{
 const a=client(new Map(),new Map(),()=>null,{denyBackups:true});
 try{
  const s={garageRepublic:{cash:44}};await a.attach(s);await a.api.flush();
  assert.equal(JSON.parse(await a.api.unpack(a.shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,44);
  assert.equal(a.api.getStatus().cloudBackupsAvailable,false);
  assert.equal((await a.api.listBackups('garage')).filter(v=>v.source==='local').length,1);
 }finally{a.api.detach()}
});
test('cloud backup identity is checked before restoring',async()=>{
 const a=client();
 try{
  const s={garageRepublic:{cash:10}};await a.attach(s);await a.api.flush();
  const b=(await a.api.listBackups('garage')).find(v=>v.source==='cloud');assert.ok(b);
  await assert.rejects(a.api.restoreBackup('garage',b.slot,b.ts,'different'),/inzwischen geändert/);
  assert.equal(s.garageRepublic.cash,10);
 }finally{a.api.detach()}
});

test('Factory adapter lists native snapshots, reads the sharded cloud and stages without replacing either live save',async()=>{
 const shared=new Map(),storage=new Map(),a=client(shared,storage);
 const local={v:2,ts:1700000000000,rev:'local-a',m:100,o:[[2,3,'src',0,1]]};
 const remote={v:2,ts:1700000010000,rev:'cloud-b',m:500,o:[[4,5,'belt',0,1]]};
 const payload=JSON.stringify(remote);
 shared.set('users/a/factory',{format:'factory-shards-v2',rev:remote.rev,ts:remote.ts,codec:'json',count:1,bytes:Buffer.byteLength(payload)});
 shared.set('users/a/factoryChunks/cloud-b/p0',payload);
 storage.set('2pg_fe_a',JSON.stringify(local));
 try{
  await a.attach({});await a.api.flush();
  assert.equal((await a.api.factorySources()).find(x=>x.id==='local').r,'local-a');
  assert.equal((await a.api.factoryExport('cloud')).m,500);
  assert.equal((await a.api.factorySources()).filter(x=>x.id.startsWith('day:')).length,1);
  await a.api.recordFactoryBackup('a',{...remote,rev:'other-cloud',m:900});
  assert.equal((await a.api.factorySources()).filter(x=>x.id.startsWith('day:')).length,1);
  await assert.rejects(a.api.factoryExport('local','old'),/inzwischen geändert/);
  const requestId=await a.api.stageFactoryRestore(remote,'a');
  const request=await a.api.factoryRestoreRequest('a');assert.equal(request.id,requestId);assert.equal(request.value.m,500);
  assert.equal(JSON.parse(storage.get('2pg_fe_a')).m,100);
  assert.equal(shared.get('users/a/factory').rev,'cloud-b');
  assert.equal(await a.api.factoryRestoreRequest('b'),null);
  await assert.rejects(a.api.stageFactoryRestore(remote,'b'),/Konto/);
  await assert.rejects(a.api.stageFactoryRestore({...remote,o:[null]},'a'),/Bauteile/);
 }finally{a.api.detach()}
});

test('shared expedition manager exposes only allowed pairs and exports only the current player path',async()=>{
 const shared=new Map(),id='-0123456789012345678';
 let friends=[{uid:'b',name:'Partner'}];
 const a=client(shared,new Map(),()=>null,{coopFriends:()=>friends});
 const run={v:1,seed:'123456789012',created:1700000000000,players:{p0:{solved:{r0:true,r1:true,r192:true,r5:false},drafts:{r2:'0'.repeat(25)}},p1:{solved:{r0:true},items:{r1:true},drafts:{r2:'1'.repeat(25)}}}};
 shared.set('atlasPairs/a/b',{[id]:run,invalid:{...run}});
 shared.set('atlasPairs/a/b/'+id,run);
 try{
  await a.attach({});await a.api.flush();
  assert.equal(a.api.coopFriends()[0].uid,'b');
  const list=await a.api.coopSources('b');assert.equal(list.length,1);assert.equal(list[0].own,2);assert.equal(list[0].partner,1);
  const own=await a.api.coopExport('b',id);assert.equal(own.role,0);assert.equal(own.progress.drafts.r2,'0'.repeat(25));assert.equal(own.progress.solved.r192,undefined);
  assert.equal(own.players,undefined);assert.equal(own.progress.items,undefined);
  assert.throws(()=>a.api.parseExport(JSON.stringify(own)));
  await assert.rejects(a.api.coopSources('c'),/Freundschaft/);
  await assert.rejects(a.api.coopExport('b','../bad'),/Ungültige/);
  friends=[];await assert.rejects(a.api.coopExport('b',id),/Freundschaft/);
  assert.equal(shared.get('atlasPairs/a/b/'+id).players.p1.drafts.r2,'1'.repeat(25));
 }finally{a.api.detach()}
 const b=client(shared,new Map(),()=>null,{coopFriends:()=>[{uid:'a',name:'A'}]});
 try{
  await b.attach({},'b');
  const own=await b.api.coopExport('a',id);assert.equal(own.role,1);assert.equal(own.progress.drafts.r2,'1'.repeat(25));assert.equal(own.progress.solved.r1,undefined);
 }finally{b.api.detach()}
});

test('local snapshots continue while a cloud transaction is waiting for the network',async()=>{
 const shared=new Map();let release,started;
 const gate=new Promise(r=>release=r),entered=new Promise(r=>started=r);
 let hold=false;
 const a=client(shared,new Map(),()=>null,{beforeTransaction:async path=>{if(hold&&path.endsWith('/gameSaves/garage')){started();await gate}}});
 try{
  const s={garageRepublic:{cash:10}};await a.attach(s);await a.api.flush();
  hold=true;s.garageRepublic.cash=20;const pending=a.api.flush();await entered;
  s.garageRepublic.cash=30;s.parkingCleared=7;
  await a.api.flush();
  assert.equal(JSON.parse(await a.api.unpack(JSON.parse(a.storage.get('gs:v1:a:garage:local')))).garageRepublic.cash,30);
  assert.equal(JSON.parse(await a.api.unpack(JSON.parse(a.storage.get('gs:v1:a:parking:local')))).parkingCleared,7);
  assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,10);
  hold=false;release();await pending;await a.api.flush();
  assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,30);
 }finally{release();a.api.detach()}
});
test('cold transaction cache retries against the actual revision instead of aborting permanently',async()=>{
 const shared=new Map(),a=client(shared,new Map(),()=>null,{coldCache:true});
 try{
  const s={garageRepublic:{cash:10}};await a.attach(s);await a.api.flush();
  s.garageRepublic.cash=15;await a.api.flush();
  assert.equal(JSON.parse(await a.api.unpack(shared.get('users/a/gameSaves/garage').d)).garageRepublic.cash,15);
 }finally{a.api.detach()}
});
test('a missing remote revision cannot be acknowledged as a successful null transaction',async()=>{
 const shared=new Map(),a=client(shared);
 try{
  const s={garageRepublic:{cash:10}};await a.attach(s);await a.api.flush();
  const prior=JSON.parse(a.storage.get('gs:v1:a:garage:meta')).r;
  shared.delete('users/a/gameSaves/garage');s.garageRepublic.cash=20;
  await a.api.flush();await a.api.flush();
  assert.equal(shared.has('users/a/gameSaves/garage'),false);
  assert.equal(JSON.parse(a.storage.get('gs:v1:a:garage:meta')).r,prior);
  assert.equal(JSON.parse(await a.api.unpack(JSON.parse(a.storage.get('gs:v1:a:garage:local')))).garageRepublic.cash,20);
 }finally{a.api.detach()}
});

test('Robot Forge blueprint syncs between devices without leaking to another account',async()=>{const cloud=new Map(),a=client(cloud),b=client(cloud);const draft=JSON.stringify({version:1,blueprint:[{type:'core',x:0,y:0,z:0},{type:'wheel',x:1,y:0,z:0}]});try{a.storage.set('robot-forge:v1:guest','guest-only');a.storage.set('robot-forge:v1:a',draft);await a.attach({},'a');await a.api.flush();assert.ok(cloud.has('users/a/gameSaves/robotforge'));await b.attach({},'a');await b.api.flush();assert.equal(b.storage.get('robot-forge:v1:a'),draft);await b.attach({},'b');await b.api.flush();assert.equal(b.storage.get('robot-forge:v1:b'),undefined);assert.equal(cloud.has('users/b/gameSaves/robotforge'),false);assert.equal(a.storage.get('robot-forge:v1:guest'),'guest-only')}finally{a.api.detach();b.api.detach()}});
