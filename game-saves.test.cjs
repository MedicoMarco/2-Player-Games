const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const source=fs.readFileSync(require('node:path').join(__dirname,'game-saves.js'),'utf8');
function client(shared=new Map(),storage=new Map(),choose=()=>null){
 const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
 const ref=path=>({child:id=>ref(path+'/'+id),once:async()=>({val:()=>shared.get(path)??null}),transaction:async update=>{
  const next=update(shared.get(path)??null);if(next===undefined)return {committed:false};shared.set(path,next);return {committed:true};
 }});
 const context={localStorage,TextEncoder,Blob,Response,CompressionStream,DecompressionStream,Uint8Array,btoa,atob,crypto:webcrypto,setTimeout,clearTimeout,console,prompt:choose};
 vm.runInNewContext(source,context,{filename:'game-saves.js'});
 const api=context.GameSaves,db={ref},warnings=[];
 const attach=(s,uid='a')=>api.attach({s,uid,db,active:()=>true,notify:t=>warnings.push(t)});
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
