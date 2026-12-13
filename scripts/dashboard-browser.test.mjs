import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
try{
 // Hold the final dashboard script to exercise the exact slow-load first-paint window.
 const slow=await browser.newPage({serviceWorkers:'block',viewport:{width:1024,height:768}});
 try{
  let release,requested;
  const gate=new Promise(r=>release=r),arrived=new Promise(r=>requested=r);
  await slow.route('**/app/dashboard.js',async route=>{requested();await gate;await route.continue()});
  await slow.route('https://**/*',r=>r.abort());
  await slow.goto('http://127.0.0.1:8765/',{waitUntil:'commit'});
  await arrived;
  assert.equal(await slow.locator('html').getAttribute('data-pd-boot'),'pending');
  assert.equal(await slow.locator('#pd-startup').isVisible(),true);
  assert.equal(await slow.locator('#menu').isVisible(),false);
  assert.equal(await slow.locator('#grid .card').count(),0,'legacy grid must not be built');
  release();
  await slow.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready');
  assert.equal(await slow.locator('#pd-startup').isVisible(),false);
  assert.equal(await slow.locator('#menu').isVisible(),true);
  assert.equal(await slow.locator('#menu').getAttribute('inert'),null);
 }finally{await slow.close()}
 const failed=await browser.newPage({serviceWorkers:'block'});
 try{
  await failed.route('**/app/dashboard.js',r=>r.abort());
  await failed.route('https://**/*',r=>r.abort());
  await failed.goto('http://127.0.0.1:8765/');
  assert.equal(await failed.locator('html').getAttribute('data-pd-boot'),'failed');
  assert.equal(await failed.locator('#menu').isVisible(),false);
  assert.equal(await failed.locator('#pd-startup-retry').isVisible(),true);
 }finally{await failed.close()}
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:900},colorScheme:'dark'});
 page.on('pageerror',e=>errors.push(String(e)));
 await page.addInitScript(()=>{window.__testPad=null;Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>window.__testPad?[window.__testPad]:[]});Object.defineProperty(document,'hasFocus',{configurable:true,value:()=>true});Object.defineProperty(Element.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.resolve()});localStorage.setItem('2pg',JSON.stringify({cpu:0,d:1,t:5,rec:['fabrik','tdefense','pulsecircuit'],high:{'fr-fabrik-units':250,'td-prog':3,'fr-pulse-0':80},fav:[]}))});
 await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 await page.goto('http://127.0.0.1:8765/');
 await page.waitForFunction(()=>!!window.PlatformDashboard);
 const updates=page.getByRole('button',{name:'Alles gelesen'});if(await updates.isVisible())await updates.click();
 assert.equal(await page.locator('.pd-title').textContent(),'Entdecke deine Spiele');
 assert.equal(await page.locator('.pd-home-grid').first().locator('.pd-card').count(),1);
 assert.equal(await page.locator('.pd-home-grid').first().locator('.pd-card').getAttribute('data-id'),'fabrik');
 assert.equal(await page.locator('.pd-home-grid').first().locator('progress').count(),0);
 assert.match(await page.locator('.pd-home-grid').first().innerText(),/250 verkaufte Einheiten/);
 assert.equal(await page.locator('.pd-nav button').count(),7);
 assert.equal(await page.locator('[data-pd-route="friends"]').count(),0);
 await page.evaluate(()=>{PlatformDashboard.recordLaunch('pulsecircuit');PlatformDashboard.recordLaunch('pulsecircuit');PlatformDashboard.recordLaunch('fabrik');PlatformDashboard.render()});
 assert.match(await page.locator('.pd-hero').first().innerText(),/Pulse Circuit/);
 assert.equal(await page.locator('.pd-focus-grid .pd-hero').count(),2);
 assert.match(await page.locator('.pd-hero-trend').innerText(),/Melde dich an/);
 assert.equal(await page.locator('.pd-nav svg').count(),7);
 await page.evaluate(()=>{const old={me:OL.me,blocksReady:OL.blocksReady,directoryReady:OL.directoryReady,directory:OL.directory,P:OL.P,BL:OL.BL};try{Object.assign(OL,{me:'test',blocksReady:true,directoryReady:true,directory:{a:{g:'pong'},b:{g:'pong'},c:{g:'fabrik'},test:{g:'fabrik'},blocked:{g:'fabrik'}},P:{a:{g:'pong'}},BL:{blocked:1}});PlatformDashboard.render();window.__trendText=document.querySelector('.pd-hero-trend').innerText;}finally{Object.assign(OL,old);PlatformDashboard.render()}});
 assert.match(await page.evaluate(()=>window.__trendText),/\bPong\b/);
 assert.match(await page.evaluate(()=>window.__trendText),/2 andere sichtbare Personen/);
 assert.equal(await page.locator('.pd-home-grid').first().locator('.pd-card').getAttribute('data-id'),'fabrik');
 await fs.mkdir('dashboard-browser-report',{recursive:true});
 await page.screenshot({path:'dashboard-browser-report/home-desktop.png',fullPage:true});
 const nav=id=>page.locator('[data-pd-route="'+id+'"]');
 await nav('all').click();
 assert.equal(await page.locator('#grid .pd-card').count(),44);
 const accents=await page.locator('#grid .pd-card').evaluateAll(cards=>cards.map(card=>getComputedStyle(card).getPropertyValue('--game-accent').trim()));
 assert.ok(accents.every(Boolean)&&new Set(accents).size>=6,'game cards retain distinct genre accents');
 const tabletop=await page.locator('#menu').evaluate(menu=>getComputedStyle(menu).backgroundImage);
 assert.match(tabletop,/repeating-linear-gradient/,'subtle linen texture remains visible');
 assert.doesNotMatch(tabletop,/radial-gradient/,'the old dot grid is removed');
 for(const width of [1920,1280,1024,768,390,320]){
  await page.setViewportSize({width,height:900});
  const data=await page.evaluate(()=>({cols:getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length,viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(data.cols<=4,'too many columns at '+width);assert.ok(data.scroll<=data.viewport+1,'horizontal overflow at '+width+': '+JSON.stringify(data));
 }
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:'dashboard-browser-report/catalog-mobile.png',fullPage:true});
 await page.setViewportSize({width:1280,height:900});
 await page.locator('[data-pd-mode="coop"]').click();assert.equal(await page.locator('#grid .pd-card').count(),1);assert.equal(await page.locator('#grid .pd-card').first().getAttribute('data-id'),'puzzleatlas');
 await page.locator('[data-pd-mode="solo"]').click();assert.ok(await page.locator('#grid .pd-card').count()>5);assert.equal(await page.locator('#grid [data-id="fabrik"]').count(),1);
 await page.locator('[data-pd-mode="all"]').click();
 await page.locator('#q').fill('Höllenwacht');assert.equal(await page.locator('#grid .pd-card').count(),1);
 await page.locator('#grid .pd-card-main').click();
 await page.waitForSelector('dialog.pd-detail[open]');
 assert.match(await page.locator('.pd-detail').innerText(),/3 \/ 12 Karten abgeschlossen/);
 assert.equal(await page.locator('.pd-detail progress').getAttribute('value'),'25');
 await page.screenshot({path:'dashboard-browser-report/detail-desktop.png'});
 await page.getByRole('button',{name:'Details schließen'}).click();
 for(const [query,id] of [['Factory Empire','fabrik'],['Pulse Circuit','pulsecircuit']]){
  await page.locator('#q').fill(query);await page.locator('#grid [data-id="'+id+'"] .pd-card-main').click();
  assert.equal(await page.locator('.pd-detail label').filter({hasText:'Schwierigkeit'}).count(),0);
  await page.getByRole('button',{name:'Details schließen'}).click();
 }
 await page.locator('#q').fill('Pong');
 await page.locator('#grid [data-id="pong"] .pd-card-main').click();
 const difficulty=page.locator('.pd-detail label').filter({hasText:'Schwierigkeit'}).locator('select');
 await difficulty.selectOption('2');
 assert.equal(await page.getByRole('button',{name:'Startwerte speichern'}).count(),0);
 assert.equal(await page.getByRole('button',{name:'Standardwerte',exact:true}).count(),0);
 assert.equal(await page.evaluate(()=>S.d),1);
 await page.locator('.pd-detail .pd-primary').click();
 await page.waitForFunction(()=>gdef?.id==='pong'&&!!cur);
 assert.equal(await page.evaluate(()=>S.d),2);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('play2gether.dashboard.options.guest')).pong.d),2);
 assert.equal(await page.locator('#ov .intro').count(),1);
 assert.equal(await page.locator('#ov .intro').isVisible(),false);
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('2pg')).d),1);
 await page.evaluate(()=>toMenu());
 assert.equal(await page.evaluate(()=>S.d),1);
 await page.locator('#q').fill('');
 const first=page.locator('#grid .pd-card-main').first();await first.focus();await page.keyboard.press('ArrowRight');
 assert.notEqual(await page.evaluate(()=>document.activeElement?.closest('[data-id]')?.dataset.id),await first.evaluate(e=>e.closest('[data-id]').dataset.id));
 await page.evaluate(()=>{window.__testPad={connected:true,mapping:'standard',axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false}))};window.dispatchEvent(new Event('gamepadconnected'));});
 await page.locator('#grid .pd-card-main').first().focus();
 await page.evaluate(()=>{window.__testPad.buttons[0].pressed=true});
 await page.waitForSelector('dialog.pd-detail[open]');
 await page.evaluate(()=>{window.__testPad.buttons[0].pressed=false});await page.waitForTimeout(100);
 await page.evaluate(()=>{window.__testPad.buttons[1].pressed=true});await page.waitForSelector('dialog.pd-detail[open]',{state:'detached'});
 await page.evaluate(()=>{window.__testPad=null;window.dispatchEvent(new Event('gamepaddisconnected'))});
 await nav('updates').click();assert.ok(await page.locator('.pd-update').count()>10);
 await nav('settings').click();assert.ok(await page.locator('.pd-setting-row').count()===44);
 // Exercise the real save manager with an isolated account and database double.
 await page.getByRole('button',{name:'Spielstände verwalten'}).click();
 const manager=page.locator('dialog.save-manager-dialog');
 await manager.waitFor({state:'visible'});
 assert.match(await manager.innerText(),/Bitte zuerst anmelden/);
 await manager.getByRole('button',{name:'Schließen',exact:true}).click();
 await page.evaluate(async()=>{
  const uid='browser-test-account',partner='browser-test-partner',id='-0123456789012345678';
  const shared=new Map(),fixture={v:1,seed:'123456789012',created:Date.now(),players:{p0:{solved:{r0:true}},p1:{solved:{r0:true,r1:true}}}};
  shared.set('atlasPairs/'+[uid,partner].sort().join('/'),{[id]:fixture});
  shared.set('atlasPairs/'+[uid,partner].sort().join('/')+'/'+id,fixture);
  const ref=path=>({child:id=>ref(path+'/'+id),once:async()=>({val:()=>shared.get(path)??null}),transaction:async fn=>{
   const value=fn(shared.get(path)??null);
   if(value===undefined)return {committed:false,snapshot:{val:()=>shared.get(path)??null}};
   if(value===null)shared.delete(path);else shared.set(path,value);
   return {committed:true,snapshot:{val:()=>value}};
  }});
  window.__managerFixture={parkingCleared:3,garageRepublic:{cash:100}};
  await GameSaves.attach({s:window.__managerFixture,uid,db:{ref},active:()=>true,notify:()=>{},coopFriends:()=>[{uid:partner,name:'Testpartner'}]});
  await GameSaves.flush();
 });
 try{
  await page.getByRole('button',{name:'Spielstände verwalten'}).click();await manager.waitFor({state:'visible'});
  const selector=manager.getByLabel('Spielstand auswählen');
  await selector.selectOption('parking');
  await manager.getByRole('button',{name:/Lokales Tagesbackup/}).waitFor();
  await manager.getByRole('button',{name:/Cloud-Backup/}).waitFor();
  const exported=JSON.stringify({format:'play2gether-game-saves',version:1,games:{parking:{parkingCleared:5}}});
  await manager.locator('input[type=file]').setInputFiles({name:'fixture.json',mimeType:'application/json',buffer:Buffer.from(exported)});
  await manager.getByRole('button',{name:'Precision Parking',exact:true}).click();
  await manager.getByRole('button',{name:'Bestätigen und vorherigen Stand sichern'}).click();
  await page.waitForFunction(()=>window.__managerFixture.parkingCleared===5);
  assert.equal(await page.evaluate(()=>window.__managerFixture.garageRepublic.cash),100);
  await selector.selectOption('factory');
  await manager.getByRole('button',{name:'Aktuellen Cloud-Stand öffnen'}).waitFor();
  await selector.selectOption('coop');
  assert.equal(await manager.getByRole('button',{name:'Spielstände aus Datei importieren'}).isDisabled(),true);
  await manager.getByLabel('Rätselpartner auswählen').selectOption('browser-test-partner');
  await manager.getByRole('button',{name:'Eigenen Fortschritt exportieren'}).waitFor();
  assert.ok((await manager.innerText()).includes('Du: 1/192 · Partner: 2/192'));
  assert.equal(await manager.locator('progress').getAttribute('value'),'3');
  await manager.getByRole('button',{name:'Schließen',exact:true}).click();
 }finally{await page.evaluate(()=>GameSaves.detach())}

 await nav('home').click();assert.match(await page.locator('.pd-home-presence-summary').innerText(),/Melde dich an/);
 assert.equal(await page.locator('#dm-launch').isVisible(),true);assert.equal(await page.locator('#olb').isVisible(),true);
 await nav('profile').click();assert.match(await page.locator('.pd-profile').innerText(),/Gastprofil/);
 await nav('ranks').click();assert.ok(await page.locator('.pd-page[data-pd-page="ranks"] .pd-card').count()>0);
 await nav('multi').click();assert.ok(await page.locator('.pd-page[data-pd-page="multi"] .pd-card').count()>5);
 const lobby=page.getByRole('region',{name:'Online-Lobbys'});
 const publicLobby=page.getByRole('region',{name:'Öffentliche Lobbys'});
 const historyPanel=page.getByRole('region',{name:'Spielverlauf'});
 assert.equal(await historyPanel.getByRole('button',{name:'Verlauf löschen'}).isDisabled(),true);
 assert.match(await historyPanel.innerText(),/Melde dich an/);
 assert.equal(await publicLobby.getByRole('button',{name:'Aktualisieren'}).isDisabled(),true);
 assert.match(await publicLobby.innerText(),/Melde dich an/);
 await lobby.getByLabel('Online-Spiel auswählen').selectOption('driftrace');
 assert.equal(await lobby.getByRole('button',{name:'Lobby einrichten'}).isVisible(),true);
 await lobby.getByLabel('Raumcode').fill('bad');await lobby.getByRole('button',{name:'Beitreten',exact:true}).click();
 await lobby.getByText('Bitte einen gültigen 20-stelligen Raumcode eingeben.').waitFor();
 await page.evaluate(()=>location.hash='room='+'A'.repeat(20));
 await page.waitForFunction(()=>document.querySelector('.pd-lobby-block input').value==='A'.repeat(20));
 assert.ok((await lobby.innerText()).includes('Einladungslink erkannt'));

 assert.deepEqual(errors,[]);
 console.log('Dashboard routes, mobile widths, actual progress, filters, settings isolation, keyboard and game launch passed.');
}finally{await browser.close()}
