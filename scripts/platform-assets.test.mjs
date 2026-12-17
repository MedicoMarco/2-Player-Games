import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
test('Pages routes both Robot Forge URLs to the same-origin friend duel view',async()=>{
 const routes=JSON.parse(readFileSync('_routes.json','utf8'));
 const worker=(await import('../_worker.js')).default;
 const env={ASSETS:{fetch:async()=>new Response('page',{headers:{
  'Content-Type':'text/html; charset=utf-8','X-Frame-Options':'DENY',
  'Content-Security-Policy':"object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
 }})}};
 for(const path of ['/robot-forge/','/robot-forge/index.html','/']){
  const game=path!=='/';
  if(game)assert.ok(routes.include.includes(path)&&!routes.exclude.includes(path));
  const result=await worker.fetch(new Request('https://example.test'+path+'?v=206'),env);
  assert.equal(result.headers.get('x-frame-options'),game?'SAMEORIGIN':'DENY');
  assert.equal(result.headers.get('content-security-policy'),"object-src 'none'; base-uri 'self'; frame-ancestors '"+(game?'self':'none')+"'");
 }
});

const html=readFileSync('index.html','utf8'),core=readFileSync('app/core.js','utf8'),sw=readFileSync('service-worker.js','utf8');
test('large embedded WebP map is replaced by original separate previews',()=>{
 assert.ok(Buffer.byteLength(html)<100000);
 const names=['bball','blackjack','blocks','chess','clash','curling','driftduell','elf','fabrik','garagerepublic','hockey','ice','kicker','kristall','ludo','maumau','memory','micro','mini','nereid','poker','pong','pool','precisionparking','pulsecircuit','puzzleatlas','racing','react','schiffeversenken','snakes','solitaire','spinner','spot','sudoku','sumo','superbowling','target','tdefense','tennis','trafficcontrol','ttt','tug','viergewinnt','volley'];
 assert.match(core,/g\.th='\.\/previews\/'\+g\.id\+'\.webp'/);
 assert.doesNotMatch(html,/data:image\/webp;base64,/);
 const previews=readdirSync('previews');
 for(const id of names)assert.ok(previews.includes(id+'.webp'),'original preview missing: '+id);
 for(const file of previews.filter(name=>name.endsWith('.webp'))){const b=readFileSync('previews/'+file);assert.equal(b.toString('ascii',0,4),'RIFF',file);assert.equal(b.toString('ascii',8,12),'WEBP',file)}
 assert.match(core,/loading="lazy" decoding="async"/);
});
test('lazy game script is absent from startup script tags and startup cache',()=>{
 assert.doesNotMatch(html,/<script\s+src="\.\/super-bowling\/game\.js/);
 const m=html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/);
 assert.match(JSON.parse(m[1]).superbowling[0],/^\.\/super-bowling\/game\.js\?v=4&rev=[a-f0-9]{12}$/);
 assert.doesNotMatch(sw.match(/const APP_ASSETS = .*?;\n/)[0],/super-bowling/);
 assert.match(sw.match(/const LAZY_ASSETS = .*?;\n/)[0],/super-bowling/);
});
test('service worker caches lazy assets only after requests; shell and asset URLs remain exact offline',async()=>{
 const app='https://example.test/games/',listeners={},map=new Map();let offline=false,job,network=0;
 const cache={add:async r=>map.set(r.url,new Response('precache '+r.url)),put:async(k,v)=>map.set(typeof k==='string'?k:k.url,v),match:async k=>map.get(typeof k==='string'?k:k.url)?.clone()};
 vm.runInNewContext(sw,{self:{registration:{scope:app},location:{origin:new URL(app).origin},addEventListener:(n,f)=>listeners[n]=f,skipWaiting:async()=>{}},URL,Request,Response,TextEncoder,crypto:webcrypto,caches:{keys:async()=>[],open:async()=>cache},fetch:async r=>{network++;if(offline)throw Error('offline');const u=new URL(typeof r==='string'?r:r.url),path=u.pathname.slice(new URL(app).pathname.length)||'index.html';return new Response(readFileSync(path),{headers:{'Content-Type':path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'application/javascript'}})}});
 listeners.install({waitUntil:v=>job=v});await job;
 const config=JSON.parse(html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
 const game=new URL(config.superbowling[0],app).href,preview=app+'previews/blocks.webp';
 assert.ok(map.has(app));for(const urls of Object.values(config))for(const url of urls)assert.ok(!map.has(new URL(url,app).href),url+' not precached');assert.ok([...map.keys()].some(k=>k.startsWith(app+'factory-empire/runtime.js?v=7&rev=')));assert.ok(!map.has(game));assert.ok(!map.has(preview));
 const get=async url=>{job=undefined;listeners.fetch({request:new Request(url),respondWith:v=>job=v});return job?await job:null};
 assert.equal(await (await get(game)).text(),readFileSync('super-bowling/game.js','utf8'));
 assert.deepEqual(Buffer.from(await (await get(preview)).arrayBuffer()),readFileSync('previews/blocks.webp'));
 offline=true;
 assert.equal(await (await get(game)).text(),readFileSync('super-bowling/game.js','utf8'));
 assert.deepEqual(Buffer.from(await (await get(preview)).arrayBuffer()),readFileSync('previews/blocks.webp'));
 assert.equal(await get(app+'api/push'),null);
});

test('all executable scripts are external and lazy groups have no eager duplicates',()=>{
 const config=JSON.parse(html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){assert.ok(/\bsrc=/.test(m[1])||/type="application\/json"/.test(m[1]));}
 assert.doesNotMatch(html.match(/content="script-src[^"]+/)[0],/unsafe-inline|unsafe-eval/);
 for(const urls of Object.values(config))for(const url of urls){assert.ok(!html.includes('<script src="'+url+'">'),url);assert.ok(!sw.match(/const APP_ASSETS = .*?;\n/)[0].includes(url.slice(2)),url)}
});

test('spot engine is absent from the startup bundle and retained as a deferred classic script',()=>{
 assert.doesNotMatch(core,/const SDW=768,SDH=576/);
 assert.match(readFileSync('app/games/spot.js','utf8'),/const SDW=768,SDH=576/);
 assert.match(core,/mk:\(\)=>spot\(\)/);
});


const recoverySource=()=>{
 const online=readFileSync('app/online.js','utf8');
 return online.slice(online.indexOf('const OL_AUTO_REPAIR_KEY='),online.indexOf('let olSessionRepairBusy='));
};
const failedConnection={rows:{connection:'nicht verbunden',appCheck:'Token erhalten (Serverannahme separat)',
 ...Object.fromEntries(['name','stats','ad','progress','blocked'].map(k=>[k,'Zeitüberschreitung · 12000 ms']))}};
const connectionTimeout={code:'profile-timeout'};
function recoveryHarness(options={}){
 const host='example.europe-west1.firebasedatabase.app',hostKey='firebase:host:'+host;
 const storage=(values=new Map())=>({
  values,getItem:k=>values.get(k)??null,
  setItem:(k,v)=>{if(options.storageDenied)throw Error('Storage unavailable');values.set(k,v)},
  removeItem:k=>values.delete(k)
 });
 const local=storage(options.localValues||new Map([[hostKey,'old-host'],['firebase:previous_websocket_failure','true'],['2pg','local-save'],['firebase:authUser:test','auth'],['unrelated','untouched']]));
 const session=storage(options.sessionValues||new Map());
 const navigations=[],OL={profileState:'error',...options.OL};
 const api=vm.runInNewContext(recoverySource()+'\n({olMaybeAutoRepair,olResetConnectionMetadata,olRepairUsed})',{
  OL,cur:options.cur||null,ON:null,olRepairBusy:false,olSessionRepairBusy:false,
  OL_CONFIG:{databaseURL:'https://'+host},localStorage:local,sessionStorage:session,URL,
  location:{href:'https://example.test/games/',replace:u=>navigations.push(u)},
  navigator:{onLine:!options.offline},document:{hidden:!!options.hidden},
  OL_SDK:options.sdk||'10.12.2',OL_BASE_SDK:'10.12.2',olDisconnectedFailures:0,
  olRepairError:'',olDiagCode:()=> 'error',olRender:()=>{}
 });
 return {api,local,session,navigations,hostKey};
}
test('online recovery clears only connection metadata after two full disconnections and persists its one-reset limit across reloads',()=>{
 const h=recoveryHarness();
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),true);
 assert.equal(h.navigations.length,1);
 assert.equal(h.local.values.has(h.hostKey),false);
 assert.equal(h.local.values.has('firebase:previous_websocket_failure'),false);
 assert.equal(h.local.values.get('2pg'),'local-save');
 assert.equal(h.local.values.get('firebase:authUser:test'),'auth');
 assert.equal(h.local.values.get('unrelated'),'untouched');
 assert.equal(h.session.values.get('2pg-firebase-auto-repair-v1'),'1');
 const reloaded=recoveryHarness({localValues:h.local.values,sessionValues:h.session.values});
 assert.equal(reloaded.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(reloaded.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(reloaded.navigations.length,0);
});
test('online recovery avoids unsafe reloads, partial failures and access errors',()=>{
 for(const options of [{offline:true},{hidden:true},{cur:{}},{OL:{sess:{}}},{OL:{deleting:true}},{OL:{transport:'polling'}},{sdk:'13.4.0'},{storageDenied:true}]){
  const h=recoveryHarness(options);
  assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
  assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
  assert.equal(h.navigations.length,0,JSON.stringify(options));
  assert.equal(h.local.values.get(h.hostKey),'old-host');
 }
 const h=recoveryHarness();
 const partial={rows:{...failedConnection.rows,name:'OK · 2 ms'}};
 for(const [error,diag] of [[connectionTimeout,partial],[{code:'PERMISSION_DENIED'},failedConnection],[connectionTimeout,{rows:{...failedConnection.rows,connection:'verbunden'}}],[connectionTimeout,{rows:{...failedConnection.rows,appCheck:'Fehler'}}]]){
  assert.equal(h.api.olMaybeAutoRepair(error,diag),false);
  assert.equal(h.api.olMaybeAutoRepair(error,diag),false);
 }
 assert.equal(h.navigations.length,0);
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(h.api.olMaybeAutoRepair({code:'PERMISSION_DENIED'},failedConnection),false);
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
});
test('manual recovery remains available without repeated automatic reloads',()=>{
 const h=recoveryHarness();
 assert.equal(h.api.olResetConnectionMetadata(),true);
 assert.equal(h.api.olRepairUsed(),true);
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(h.api.olMaybeAutoRepair(connectionTimeout,failedConnection),false);
 assert.equal(h.navigations.length,1);
 assert.equal(h.api.olResetConnectionMetadata(),true);
 assert.equal(h.navigations.length,2);
});
