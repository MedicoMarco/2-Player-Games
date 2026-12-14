import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const errors=[];
async function setup(viewport){
 const page=await browser.newPage({viewport,serviceWorkers:'block'});
 page.on('pageerror',e=>errors.push(String(e)));
 await page.addInitScript(()=>{Object.defineProperty(Element.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.resolve()})});
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:90000});
 const update=page.getByRole('button',{name:'Alles gelesen'});if(await update.isVisible())await update.click();
 return page;
}
try{
 for(const viewport of [{width:1280,height:800},{width:800,height:1100}]){
  const page=await setup(viewport);
  assert.equal(await page.evaluate(()=>LazyGames.ready('robotforge')),false);
  assert.equal(await page.evaluate(()=>start('robotforge',1)),true);
  await page.locator('.rf-panel').waitFor();
  const canvas=page.locator('.rf-canvas');assert.ok((await canvas.boundingBox()).width>200);
  await page.getByText('Nur lokal · dieses Gerät',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Modul einsetzen',exact:true}).click();
  const draft=await page.evaluate(()=>JSON.parse(localStorage.getItem('robot-forge:v1:guest')));
  assert.equal(draft.blueprint.length,6);
  await page.evaluate(()=>toMenu());
  assert.equal(await page.locator('.rf-panel').count(),0);
  assert.equal(await page.evaluate(()=>start('robotforge',1)),true);
  await page.getByText(/6 Module/).waitFor();
  await page.getByRole('button',{name:'KI-Duell',exact:true}).click();
  await page.locator('.rf-hud').waitFor();
  await page.getByRole('button',{name:'Zur Werkstatt',exact:true}).click();
  await page.evaluate(()=>toMenu());
  await page.close();
 }
 // Actual local WebRTC data channel; no external signalling or production accounts.
 const page=await setup({width:1280,height:800});
 await page.evaluate(()=>LazyGames.load('robotforge'));
 const result=await page.evaluate(async()=>{
  const a=new RTCPeerConnection({iceServers:[]}),b=new RTCPeerConnection({iceServers:[]});
  const wait=(predicate,ms=12000)=>new Promise((resolve,reject)=>{const start=performance.now(),id=setInterval(()=>{if(predicate()){clearInterval(id);resolve()}else if(performance.now()-start>ms){clearInterval(id);reject(Error('WebRTC timeout'))}},20)});
  const ch=a.createDataChannel('ctl'),incoming=new Promise(resolve=>b.ondatachannel=e=>resolve(e.channel));
  const local=async(pc,desc)=>{await pc.setLocalDescription(desc);await wait(()=>pc.iceGatheringState==='complete');return pc.localDescription};
  let timer=0;
  try{
   await b.setRemoteDescription(await local(a,await a.createOffer()));
   await a.setRemoteDescription(await local(b,await b.createAnswer()));
   const peer=await incoming;await wait(()=>ch.readyState==='open'&&peer.readyState==='open');
   const M=RobotForgeModel,N=RobotForgeNet;
   const h=N.session({role:0,blueprint:M.starter(),send:p=>ch.send(JSON.stringify(p))});
   const g=N.session({role:1,blueprint:M.starter(),send:p=>peer.send(JSON.stringify(p))});
   ch.onmessage=e=>h.receive(JSON.parse(e.data));peer.onmessage=e=>g.receive(JSON.parse(e.data));
   let guestInput={x:0,z:1};
   timer=setInterval(()=>{h.update(.025,{x:0,z:0});g.update(.025,guestInput)},25);
   await wait(()=>h.match&&g.match&&!h.waiting&&!g.waiting&&h.match.bot.z>-4&&g.match.bot.z>-4);
   guestInput={x:0,z:0};
   h.match.seconds=180;h.match.finished=true;await wait(()=>g.match.finished);
   h.requestRematch();await new Promise(r=>setTimeout(r,200));if(h.round!==1)throw Error('Unilateral rematch');
   g.requestRematch();await wait(()=>h.round===2&&g.round===2&&!h.match.finished&&!g.match.finished);
   return {round:h.round,guestRound:g.round};
  }finally{clearInterval(timer);a.close();b.close()}
 });
 assert.deepEqual(result,{round:2,guestRound:2});
 assert.deepEqual(errors,[]);
 console.log('Robot Forge desktop/tablet, local saves, WebRTC and bilateral rematch passed.');
}finally{await browser.close()}
