import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:800}});
 const errors=[],requests=[];
 page.on('pageerror',e=>errors.push(String(e)));
 page.on('request',r=>requests.push(r.url()));
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForFunction(()=>document.querySelectorAll('#grid .card').length>5,{timeout:90000});
 const update=page.getByRole('button',{name:'Alles gelesen'});if(await update.isVisible())await update.click();
 assert.equal(await page.evaluate(()=>typeof window.SuperBowling),'undefined');
 assert.ok(!requests.some(url=>url.includes('/super-bowling/game.js')));
 for(const name of ['/factory-empire/game.js','/nereid/game.js','/new-games/garage-republic.js','/new-games/garage-republic-road.js','/new-games/vier-gewinnt.js','/new-games/schiffe-versenken.js','/new-games/drift-duel.js','/app/games/spot.js'])assert.ok(!requests.some(url=>url.includes(name)),name+' downloaded before opening');
 await page.evaluate(()=>start('superbowling'));
 await page.waitForFunction(()=>typeof window.SuperBowling!=='undefined'&&document.querySelector('#gt').textContent==='Super Bowling',{timeout:30000});
 assert.ok(requests.some(url=>url.includes('/super-bowling/game.js')));
 await page.evaluate(()=>toMenu());
 for(const id of ['trafficcontrol','precisionparking','pulsecircuit','fabrik','nereid','garagerepublic','viergewinnt','schiffeversenken','driftduell','spot']){
  assert.equal(await page.evaluate(id=>LazyGames.ready(id),id),false);
  await page.evaluate(id=>start(id),id);
  await page.waitForFunction(id=>LazyGames.ready(id)&&gdef?.id===id&&document.querySelector('#game').style.display==='block',id,{timeout:30000});
  await page.evaluate(()=>toMenu());
 }
 await page.evaluate(()=>start('driftduell',0,{mode:'race'}));
 await page.waitForFunction(()=>gdef?.id==='driftduell'&&typeof cur?.showSetup==='function');
 await page.evaluate(()=>toMenu());
 const decision=page.evaluate(()=>GameSaveConflictUI.choose({id:'garage',local:'{"garageRepublic":{"cash":20}}',remote:'{"garageRepublic":{"cash":30}}',isActive:()=>true}));
 await page.getByRole('button',{name:/Cloud-Stand laden/}).click();
 assert.equal(await decision,'2');
 assert.deepEqual(errors,[]);
 console.log('Main app, lazy Bowling and save-conflict dialog passed Chromium smoke test.');
}finally{await browser.close()}
