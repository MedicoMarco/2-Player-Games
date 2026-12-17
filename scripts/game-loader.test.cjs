'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {webcrypto}=require('node:crypto');
const html=fs.readFileSync('index.html','utf8');
const config=JSON.parse(html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
test('game files load in order and failed requests retry without replaying successful dependencies',async()=>{
 const requests=[],fail=new Set(['/games/a.js']);
 const document={baseURI:'https://example.test/',getElementById:()=>({textContent:JSON.stringify({pong:['./games/a.js','./games/b.js']})}),createElement:()=>({remove(){}}),head:{append(node){const u=new URL(node.src||node.href);requests.push(u);queueMicrotask(()=>fail.has(u.pathname)&&!u.searchParams.has('p2g-retry')?node.onerror():node.onload())}}};
 const root={document,location:{origin:'https://example.test'},URL};
 vm.runInNewContext(fs.readFileSync('app/lazy-games.js','utf8'),root);
 await root.LazyGames.load('pong');assert.equal(root.LazyGames.ready('pong'),true);
 assert.deepEqual(requests.map(u=>u.pathname),['/games/a.js','/games/a.js','/games/b.js']);
 assert.ok(requests[1].searchParams.has('p2g-retry'));
 await root.LazyGames.load('pong');assert.equal(requests.length,3);
});
test('failed file and start errors have distinct diagnostics',async()=>{
 const document={baseURI:'https://example.test/',getElementById:()=>({textContent:'{"pong":["./games/pong.js"]}'}),createElement:()=>({remove(){}}),head:{append(node){queueMicrotask(()=>node.onerror())}}};
 const root={document,location:{origin:'https://example.test'},URL};
 vm.runInNewContext(fs.readFileSync('app/lazy-games.js','utf8'),root);
 await assert.rejects(root.LazyGames.load('pong'),error=>root.LazyGames.describeError(error)==='Datei: pong.js');
 assert.equal(root.LazyGames.ready('pong'),false);assert.equal(root.LazyGames.describeError(Error('initialization')),'Startfehler');
});
test('service worker still serves game files if Cache Storage is denied',async()=>{
 const origin='https://example.test',listeners={};let result,network=0;
 vm.runInNewContext(fs.readFileSync('service-worker.js','utf8'),{self:{registration:{scope:origin+'/'},location:{origin},addEventListener:(name,fn)=>listeners[name]=fn},URL,Request,Response,TextEncoder,crypto:webcrypto,caches:{open:async()=>{throw Error('cache denied')}},fetch:async()=>{network++;return new Response(fs.readFileSync('app/games/pong.js'),{headers:{'Content-Type':'application/javascript'}})}});
 listeners.fetch({request:new Request(new URL(config.pong[0],origin+'/')),respondWith:p=>result=p});
 assert.ok(result);assert.equal(await (await result).text(),fs.readFileSync('app/games/pong.js','utf8'));assert.equal(network,1);
});

test('release boot refreshes a stale idle shell even if storage or notifications never starts',async()=>{
 const events={},navigations=[],saved=new Map(),root={dataset:{p2gRelease:'aaaaaaaaaaaaaaaaaaaa',pdBoot:'pending'}};
 const target={document:{documentElement:root,baseURI:'https://example.test/games/',hidden:false,body:{classList:{contains:()=>false}},addEventListener(){}},navigator:{onLine:true,serviceWorker:{register:async()=>({update:async()=>{}}),addEventListener:(k,v)=>events[k]=v}},location:{href:'https://example.test/games/?room=ABC',replace:v=>navigations.push(v)},sessionStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},URL,AbortSignal,fetch:async()=>new Response('<html data-p2g-release="bbbbbbbbbbbbbbbbbbbb">'),setTimeout:()=>0,addEventListener(){},Date};
 target.window=target;
 vm.runInNewContext(fs.readFileSync('app/release-boot.js','utf8'),target);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(navigations.length,1);const next=new URL(navigations[0]);assert.equal(next.searchParams.get('room'),'ABC');assert.equal(next.searchParams.get('p2g-repair'),'bbbbbbbbbbbbbbbbbbbb');
 await target.P2GRelease.check(true);assert.equal(navigations.length,1);
});
test('service worker rejects mixed-version executable bytes rather than running them',async()=>{
 const origin='https://example.test',listeners={};let result,network=0;
 vm.runInNewContext(fs.readFileSync('service-worker.js','utf8'),{self:{registration:{scope:origin+'/'},location:{origin},addEventListener:(name,fn)=>listeners[name]=fn},URL,Request,Response,TextEncoder,crypto:webcrypto,caches:{open:async()=>({match:async()=>undefined}),keys:async()=>[]},fetch:async()=>{network++;return new Response('wrong release',{headers:{'Content-Type':'application/javascript'}})}});
 listeners.fetch({request:new Request(new URL(config.pong[0],origin+'/')),respondWith:p=>result=p});
 assert.ok(result);assert.equal((await result).status,503);assert.equal(network,1);
});

test('inline repair only clears this app cache entries, preserves saves and reloads the same URL',async()=>{
 const removed=[],navigations=[],notices=[],calls=[],scope='https://example.test/games/';
 const own={url:scope+'app/core.js'},other={url:'https://example.test/other/app.js'};
 const root={dataset:{p2gRelease:'aaaaaaaaaaaaaaaaaaaa',pdBoot:'ready'}};
 const target={document:{documentElement:root,baseURI:scope,hidden:false,body:{classList:{contains:()=>false}},addEventListener(){}},navigator:{onLine:true,serviceWorker:{register:async()=>({update:async()=>{}}),addEventListener(){}}},location:{href:scope+'?room=ABC',replace:v=>navigations.push(v)},sessionStorage:{getItem:()=>null,setItem(){},removeItem:k=>calls.push(k)},URL,AbortSignal,fetch:async()=>new Response('<html data-p2g-release="aaaaaaaaaaaaaaaaaaaa">'),setTimeout:()=>0,addEventListener(){},Date,
  caches:{keys:async()=>['play2gether-pwa-old','unrelated-cache'],open:async name=>{assert.equal(name,'play2gether-pwa-old');return {keys:async()=>[own,other],delete:async request=>{removed.push(request.url);return true}}}},
  P2GStorage:{status:()=>({mode:'indexeddb'}),flush:async()=>{calls.push('save');return true}},GameSaves:{flush:async()=>calls.push('cloud')}
 };
 target.window=target;
 vm.runInNewContext(fs.readFileSync('app/release-boot.js','utf8'),target);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(await target.P2GRelease.repair(message=>notices.push(message)),true);
 assert.deepEqual(removed,[own.url]);assert.deepEqual(calls,['cloud','save','p2g-release-repair']);assert.equal(navigations.length,1);
 assert.equal(new URL(navigations[0]).searchParams.get('room'),'ABC');
});
test('inline repair refuses to clear cache during a game or after failed save flush',async()=>{
 const root={dataset:{p2gRelease:'aaaaaaaaaaaaaaaaaaaa',pdBoot:'ready'}},notices=[];
 const target={document:{documentElement:root,baseURI:'https://example.test/',hidden:false,body:{classList:{contains:()=>false}},addEventListener(){}},navigator:{onLine:true},location:{href:'https://example.test/',replace:()=>assert.fail('unexpected reload')},sessionStorage:{getItem:()=>null},URL,AbortSignal,fetch:async()=>new Response('<html data-p2g-release="aaaaaaaaaaaaaaaaaaaa">'),setTimeout:()=>0,addEventListener(){},Date,caches:{keys:async()=>assert.fail('unexpected cache cleanup')},P2GStorage:{status:()=>({mode:'indexeddb'}),flush:async()=>false},cur:{}};
 target.window=target;
 vm.runInNewContext(fs.readFileSync('app/release-boot.js','utf8'),target);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(await target.P2GRelease.repair(x=>notices.push(x)),false);assert.match(notices.at(-1),/Spiel/);
 target.cur=null;
 assert.equal(await target.P2GRelease.repair(x=>notices.push(x)),false);assert.match(notices.at(-1),/gespeichert/);
});
