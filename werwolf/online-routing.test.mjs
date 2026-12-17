import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import worker from '../_worker.js';

const routes = JSON.parse(readFileSync(new URL('../_routes.json', import.meta.url), 'utf8'));
const matches = (pattern, path) => pattern.endsWith('*') ? path.startsWith(pattern.slice(0,-1)) : path === pattern;
const routed = path => routes.include.some(p => matches(p,path)) && !routes.exclude.some(p => matches(p,path));
const origin = 'https://2-player-games.pages.dev';
const request = (path, options) => new Request(origin+path, options);

test('all Werwolf API requests reach the worker instead of the static HTML fallback', async () => {
  const env = { ASSETS: { fetch() { assert.fail('API fell through to static assets'); } } };
  for (const endpoint of ['config','create','join','rooms','state','action','unknown']) {
    const path = '/api/werwolf/'+endpoint;
    assert.ok(routed(path),path);
    const res = await worker.fetch(request(path),env,{});
    assert.match(res.headers.get('content-type'),/^application\/json/);
    const data = await res.json();
    assert.equal(typeof data.error,'string');
    assert.equal(res.status,endpoint==='config'?503:endpoint==='unknown'?404:415);
  }
  const options = await worker.fetch(request('/api/werwolf/create',{method:'OPTIONS',headers:{Origin:origin}}),env,{});
  assert.equal(options.status,204);
  assert.equal(options.headers.get('Access-Control-Allow-Origin'),origin);
});

test('Werwolf game pages are routed for same-origin embedding', async () => {
  const env = { ASSETS: {fetch: async () => new Response('<!doctype html>',{headers:{'Content-Type':'text/html','X-Frame-Options':'DENY','Content-Security-Policy':"frame-ancestors 'none'"}})} };
  for (const path of ['/werwolf/','/werwolf/index.html','/werwolf/online.html','/werwolf/online']) {
    assert.ok(routed(path),path);
    const res = await worker.fetch(request(path),env,{});
    assert.equal(res.headers.get('X-Frame-Options'),'SAMEORIGIN');
    assert.match(res.headers.get('Content-Security-Policy'),/frame-ancestors 'self'/);
  }
});

test('Werwolf client distinguishes HTML failures from actual JSON session errors', async () => {
  const window = {};
  vm.runInNewContext(readFileSync(new URL('./account.js',import.meta.url),'utf8'),{window,location:{origin}});
  const account = window.WWAccount;
  for (const status of [200,403,404,503]) {
    const res = new Response('<!doctype html><title>Error</title>',{status,headers:{'Content-Type':'text/html'}});
    await assert.rejects(account.readResponse(res),e=>e.message.includes('Werwolf-Server nicht erreichbar') && e.status===undefined);
  }
  await assert.rejects(account.readResponse(new Response('{',{headers:{'Content-Type':'application/json'}})),e=>e.message.includes('Werwolf-Server nicht erreichbar'));
  const good = await account.readResponse(Response.json({account:true}));
  assert.equal(good.account,true);
  await assert.rejects(account.readResponse(Response.json({error:'Bitte anmelden.'},{status:401})),e=>e.message==='Bitte anmelden.'&&e.status===401);
});
