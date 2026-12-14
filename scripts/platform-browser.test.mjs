import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
async function setup(){
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:800}});
 const requests=[];
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('request',r=>requests.push(r.url()));
 await page.addInitScript(()=>{Object.defineProperty(Element.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.resolve()})});
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:90000});
 const update=page.getByRole('button',{name:'Alles gelesen'});if(await update.isVisible())await update.click();
 page.on('framenavigated',frame=>{if(frame===page.mainFrame())errors.push('Unexpected navigation: '+frame.url())});
 return {page,requests};
}
try{
 const {page,requests}=await setup();
 const config=await page.evaluate(()=>JSON.parse(document.getElementById('lazy-game-assets').textContent));
 for(const urls of Object.values(config))for(const url of urls)assert.ok(!requests.some(r=>r.endsWith(url.slice(1))),url+' downloaded before opening');
 await page.close();
 // Check each group independently, and verify switching back to menu.
 for(const id of Object.keys(config)){
  console.log('Opening deferred game:',id);
  const {page,requests}=await setup();
  assert.equal(await page.evaluate(id=>LazyGames.ready(id),id),false);
  assert.equal(await page.evaluate(id=>start(id),id),true,id+' startup');
  await page.waitForFunction(id=>LazyGames.ready(id)&&gdef?.id===id&&document.querySelector('#game').style.display==='block',id,{timeout:30000});
  for(const url of config[id])assert.ok(requests.some(r=>r.endsWith(url.slice(1))),url+' not loaded');
  if(id==='robotforge'){
   await page.locator('.rf-panel').waitFor();
   await page.getByRole('button',{name:'Modul einsetzen',exact:true}).click();
   await page.getByText('Entwurf lokal gespeichert.',{exact:true}).waitFor();
   await page.getByRole('button',{name:'Rückgängig',exact:true}).click();
   await page.getByRole('button',{name:'KI-Duell',exact:true}).click();
   await page.locator('.rf-hud').waitFor();
   await page.keyboard.down('KeyW');await page.waitForTimeout(100);await page.keyboard.up('KeyW');
   await page.getByRole('button',{name:'Zur Werkstatt',exact:true}).click();
  }
  if(id==='driftduell'){
   await page.evaluate(()=>{cur?.leave?.();return start('driftduell',0,{mode:'race'})});
   await page.waitForFunction(()=>gdef?.id==='driftduell'&&typeof cur?.showSetup==='function');
  }
  await page.evaluate(()=>toMenu());
  assert.equal(await page.evaluate(()=>document.querySelector('#menu').style.display),'block');
  if(id==='robotforge')assert.equal(await page.locator('.rf-panel').count(),0);
  await page.close();
 }
 const {page:savePage}=await setup();
 const decision=savePage.evaluate(()=>GameSaveConflictUI.choose({id:'garage',local:'{"garageRepublic":{"cash":20}}',remote:'{"garageRepublic":{"cash":30}}',isActive:()=>true}));
 await savePage.getByRole('button',{name:/Cloud-Stand laden/}).click();
 assert.equal(await decision,'2');
 assert.deepEqual(errors,[]);
 console.log('All deferred game entries and save-conflict dialog passed Chromium smoke test.');
}finally{await browser.close()}
