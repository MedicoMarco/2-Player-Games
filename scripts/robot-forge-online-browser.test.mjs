import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createForgeServer } from '../robot-forge/server/server.js';
import { SOCKET_PATH } from '../robot-forge/online-state.js';

const origin='http://127.0.0.1:8765';
const server=await createForgeServer({port:0,allowed:new Set([origin])});
const endpoint='ws://127.0.0.1:'+server.port+SOCKET_PATH;
let browser;
const pages=[];
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(fn,what,timeout=30000){
 const end=Date.now()+timeout;
 while(Date.now()<end){const result=await fn();if(result)return result;await sleep(50);}
 assert.fail('Timed out: '+what);
}
async function player(url){
 const page=await browser.newPage({viewport:{width:1000,height:760},serviceWorkers:'block'}),frames=[],errors=[];
 pages.push(page);
 page.on('pageerror',error=>errors.push(String(error)));
 page.on('websocket',socket=>{
  if(socket.url()!==endpoint)return;
  socket.on('framereceived',({payload})=>{try{const packet=JSON.parse(payload.toString());if(packet.kind!=='state'||frames.length<10000)frames.push(packet)}catch{}});
 });
 await page.addInitScript(()=>{
  window.Play2GetherRobotForgeServer='';
  const key='play2gether-robot-forge-v1';
  if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({version:1,revision:1,settings:{quality:'low',sound:false,commentator:false}}));
 });
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto(url);
 await page.waitForFunction(()=>document.getElementById('loading').hidden&&document.getElementById('save-status').dataset.state==='ok',undefined,{timeout:90000});
 return {page,frames,errors};
}
try{
 browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const host=await player(origin+'/robot-forge/index.html?v=206#modus=online');
 await host.page.locator('#online-endpoint').fill(endpoint);
 await host.page.locator('#online-server-check').click();
 await host.page.waitForFunction(()=>document.getElementById('online-server-status').textContent.includes('Ranked verfügbar'));
 await host.page.locator('#online-mode').selectOption('duel');
 await host.page.locator('#online-host').click();
 await host.page.locator('#online-room').waitFor();
 const invitation=await host.page.locator('#online-invite').inputValue();
 const code=new URLSearchParams(new URL(invitation).hash.slice(1)).get('raum');
 assert.match(code,/^[A-HJ-NP-Z2-9]{6}$/);
 const guest=await player(invitation);
 assert.equal(await guest.page.locator('#online-code').inputValue(),code);
 assert.equal(await guest.page.locator('#online-endpoint').inputValue(),endpoint);
 await guest.page.locator('#online-join').click();
 await guest.page.locator('#online-room').waitFor();
 await until(()=>host.page.locator('#online-start').isEnabled(),'both players connected');
 await host.page.locator('#online-start').click();
 for(const p of [host,guest]) {
  await p.page.waitForFunction(()=>document.getElementById('layout').dataset.mode==='arena');
  await until(()=>p.frames.find(f=>f.kind==='state'&&f.elapsed>0),'live states');
 }
 const round=host.frames.find(f=>f.kind==='start').round;
 assert.equal(guest.frames.find(f=>f.kind==='start').round,round);
 const seat=guest.frames.find(f=>f.kind==='seat');
 await guest.page.reload();
 await guest.page.waitForFunction(()=>document.getElementById('loading').hidden,undefined,{timeout:90000});
 await guest.page.locator('#online-resume').click();
 await guest.page.waitForFunction(()=>document.getElementById('layout').dataset.mode==='arena');
 const resumed=await until(()=>guest.frames.filter(f=>f.kind==='seat').length>=2&&guest.frames.filter(f=>f.kind==='seat').at(-1),'guest resumes reserved seat');
 assert.equal(resumed.seat,seat.seat);
 assert.equal(resumed.code,seat.code);
 assert.ok(guest.frames.filter(f=>f.kind==='start').every(f=>f.round===round));
 assert.deepEqual(host.errors,[]);assert.deepEqual(guest.errors,[]);
 console.log('Robot Forge: two real browser clients, server probe, room link, synchronized duel and reload/rejoin passed.');
}finally{
 for(const page of pages)await page.close().catch(()=>{});
 if(browser)await browser.close();
 await server.close();
}
