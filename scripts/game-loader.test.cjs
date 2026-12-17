'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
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
 vm.runInNewContext(fs.readFileSync('service-worker.js','utf8'),{self:{registration:{scope:origin+'/'},location:{origin},addEventListener:(name,fn)=>listeners[name]=fn},URL,Request,Response,caches:{open:async()=>{throw Error('cache denied')}},fetch:async()=>{network++;return new Response('game script',{headers:{'Content-Type':'application/javascript'}})}});
 listeners.fetch({request:new Request(origin+'/app/games/pong.js'),respondWith:p=>result=p});
 assert.ok(result);assert.equal(await (await result).text(),'game script');assert.equal(network,1);
});
