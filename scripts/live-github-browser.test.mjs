import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const base='https://medicomarco.github.io/2-Player-Games/';
const failures=[];
for(const [name,engine] of [['Chromium',chromium],['WebKit',webkit]]){
 const browser=await engine.launch({headless:true});
 try{
  const context=await browser.newContext({serviceWorkers:'allow',viewport:{width:1024,height:768},isMobile:name==='WebKit',hasTouch:name==='WebKit'});
  const page=await context.newPage();
  page.on('pageerror',e=>console.error(name,'PAGE ERROR',e.stack||e.message));
  page.on('console',m=>{if(m.type()==='error'&&m.text().includes('Play2Gether'))console.error(name,'APP ERROR',m.text())});
  page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)console.error(name,'HTTP',r.status(),r.url())});
  page.on('requestfailed',r=>{if(r.url().startsWith(base))console.error(name,'REQUEST FAILED',r.url(),r.failure()?.errorText)});
  async function boot(path){
   await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded',timeout:45000});
   await page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:45000});
   const update=page.getByRole('button',{name:'Alles gelesen'});if(await update.isVisible())await update.click();
   console.log(name,'BOOT',page.url(),await page.evaluate(()=>({release:document.documentElement.dataset.p2gRelease,controller:!!navigator.serviceWorker?.controller,base:document.baseURI})));
  }
  async function game(id){
   const result=await page.evaluate(async id=>{try{const opened=await start(id,1);return {opened,current:gdef?.id,toast:document.querySelector('#toast')?.textContent}}catch(e){return {error:e.stack||String(e)}}},id);
   console.log(name,id,JSON.stringify(result));assert.equal(result.opened,true);
   await page.evaluate(()=>toMenu());
  }
  await boot('./');
  await game('chess');await game('pong');
  await page.waitForFunction(()=>!!navigator.serviceWorker?.controller,undefined,{timeout:45000});
  await boot('./');
  await game('chess');await game('ludo');await game('fabrik');
  await page.goto(new URL('repair.html',base).href,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.getElementById('report')?.textContent?.includes('OK: chess.js'),undefined,{timeout:30000});
  console.log(name,'REPAIR DIAGNOSTICS',await page.locator('#report').textContent());
  await page.locator('#reset').click();
  await page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:60000});
  await game('chess');
  console.log(name,'GitHub Pages ordinary navigation, controlled repeat visit and cache repair passed');
 }catch(e){failures.push(name+': '+e.message);console.error(name,e.stack||e)}finally{await browser.close()}
}
assert.deepEqual(failures,[]);
