import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
async function setup(){
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:800}});
 const requests=[];
 page.on('pageerror',e=>{errors.push(String(e));console.error('PAGE ERROR:',e.stack||String(e))});
 page.on('console',m=>{if(m.type()==='error'&&m.text().includes('Play2Gether'))console.error('APP ERROR:',m.text())});
 page.on('requestfailed',r=>{if(new URL(r.url()).hostname==='127.0.0.1')console.error('LOCAL REQUEST FAILED:',r.url(),r.failure()?.errorText)});
 page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).hostname==='127.0.0.1')console.error('HTTP ERROR:',r.status(),r.url())});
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
 const failures=[];
 // Test ordinary games first, independently, rather than stopping at the first failure.
 const ids=Object.keys(config).filter(id=>!id.startsWith('quiz-flag-pack-')&&id!=='quiz');
 for(const id of [...['pong','chess','ludo','tdefense','fabrik'].filter(id=>ids.includes(id)),...ids.filter(id=>!['pong','chess','ludo','tdefense','fabrik'].includes(id)),'quiz']){
  console.log('Opening deferred game:',id);
  let page;
  try{
   const setupResult=await setup();page=setupResult.page;const requests=setupResult.requests;
   assert.equal(await page.evaluate(id=>LazyGames.ready(id),id),false);
   const result=await page.evaluate(async id=>{
    try{const opened=await start(id,1);return {opened,loaded:LazyGames.ready(id),toast:document.querySelector('#toast')?.textContent,current:gdef?.id,playing:!!cur,quizOpen:window.QuizArena?.isOpen()}}catch(error){return {error:error.stack||String(error)}}
   },id);
   console.log('START RESULT:',id,JSON.stringify(result));
   assert.equal(result.opened,true,id+' startup '+JSON.stringify(result));
   if(id==='quiz'){
    assert.equal(result.quizOpen,true);
   }else{
    await page.waitForFunction(id=>LazyGames.ready(id)&&gdef?.id===id&&document.querySelector('#game').style.display==='block',id,{timeout:5000});
    if(id==='driftduell'){
     await page.evaluate(()=>{cur?.leave?.();return start('driftduell',0,{mode:'race'})});
     await page.waitForFunction(()=>gdef?.id==='driftduell'&&typeof cur?.showSetup==='function',undefined,{timeout:5000});
    }
    await page.evaluate(()=>toMenu());
    assert.equal(await page.evaluate(()=>document.querySelector('#menu').style.display),'block');
   }
   for(const url of config[id])assert.ok(requests.some(r=>r.endsWith(url.slice(1))),url+' not loaded');
  }catch(error){failures.push(id+': '+String(error));console.error('GAME FAILED:',id,error.stack||String(error))}
  finally{await page?.close()}
 }
 console.log('GAME START FAILURES:',JSON.stringify(failures));
 assert.deepEqual(failures,[]);
 const {page:savePage}=await setup();
 const decision=savePage.evaluate(()=>GameSaveConflictUI.choose({id:'garage',local:'{"garageRepublic":{"cash":20}}',remote:'{"garageRepublic":{"cash":30}}',isActive:()=>true}));
 await savePage.getByRole('button',{name:/Cloud-Stand laden/}).click();
 assert.equal(await decision,'2');
 assert.deepEqual(errors,[]);
 console.log('All deferred game entries and save-conflict dialog passed Chromium smoke test.');
}finally{await browser.close()}
