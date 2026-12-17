import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({serviceWorkers:'allow'});
const page=await context.newPage();
const base='http://127.0.0.1:8765/';
const boot=()=>page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:90000});
try{
 page.on('pageerror',error=>console.error('Browser error:',error.stack||error));
 await context.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await boot();
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,undefined,{timeout:90000});
 const update=page.getByRole('button',{name:'Alles gelesen'});if(await update.isVisible())await update.click();
 assert.equal(await page.evaluate(()=>start('pong',1)),true);
 const loaded=await page.evaluate(async()=>{
  const config=JSON.parse(document.getElementById('lazy-game-assets').textContent);
  const target=new URL(config.pong[0],document.baseURI);target.searchParams.set('rev','000000000000');
  const response=await fetch(target);
  return {badRevision:response.status,release:document.documentElement.dataset.p2gRelease,controller:!!navigator.serviceWorker.controller};
 });
 assert.equal(loaded.badRevision,503,'Wrong script revision must be rejected');
 assert.match(loaded.release,/^[a-f0-9]{20}$/);assert.equal(loaded.controller,true);
 await page.evaluate(()=>toMenu());
 await context.setOffline(true);
 await page.reload({waitUntil:'domcontentloaded'});
 await boot();
 assert.equal(await page.evaluate(()=>start('pong',1)),true,'Previously cached game must launch offline');
 console.log('Controlled Chromium browser: versioned script, wrong revision rejection, cached offline launch passed.');
}finally{await browser.close()}
