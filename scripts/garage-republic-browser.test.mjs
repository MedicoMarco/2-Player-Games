// Real Chromium rendering, isolated from production Firebase and account data.
// Run after: npm install --no-save --package-lock=false playwright@1.56.1
//            npx playwright install --with-deps chromium
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.resolve(process.env.GP_BROWSER_OUT||'gp-browser-report');
await fs.mkdir(output,{recursive:true});
const index=await fs.readFile(path.join(root,'index.html'),'utf8');
const worker=await fs.readFile(path.join(root,'service-worker.js'),'utf8');
const assetPattern=/new-games\/garage-republic(?:-[a-z-]+)?\.(?:js|css)\?v=\d+/g;
const assets=[...new Set(index.match(assetPattern)||[])];
assert.equal(assets.length,11);
assert.deepEqual([...assets].sort(),[...new Set(worker.match(assetPattern)||[])].sort(),'Service worker and HTML must use identical asset versions');
const manifest=JSON.parse(index.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
const eagerScripts=[...index.matchAll(/<script src="\.\/(new-games\/garage-republic(?:-[a-z-]+)?\.js\?v=\d+)"(?: defer)?><\/script>/g)].map(m=>m[1]);
const scripts=[...eagerScripts,...manifest.garagerepublic.filter(s=>s.includes('.js?')).map(s=>s.slice(2))].map(s=>s.split('?')[0]);
assert.equal(scripts.length,10,'All Garage Republic scripts must load in runtime dependency order');
const styles=assets.filter(s=>s.includes('.css?')).map(s=>s.split('?')[0]);
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const report={motion:[],renderer:'Chromium headless; software WebGL permitted; timings not representative of device FPS',scenes:[],ui:[],errors:[]};
async function setup(viewport,onlineFixture=false){
  const page=await browser.newPage({viewport,deviceScaleFactor:1});
  page.on('pageerror',err=>report.errors.push(String(err.stack||err)));
  await page.route('**/*',route=>route.abort()); // All assets loaded directly from checkout.
  const markup='<!doctype html><html lang="de"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>html,body{margin:0}body{background:#242a35}#game>.stage{width:100%;height:100dvh;overflow:auto;position:relative}canvas{display:block;max-width:100%;height:auto}</style></head><body class="playing"><div id="game"><div class="stage"></div></div></body></html>';
  if(onlineFixture){
    await page.route('http://localhost:8766/',r=>r.fulfill({contentType:'text/html',body:markup}));
    await page.route('http://localhost:8766/new-games/nordschleife-development/release.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({status:'development-only',sourceRun:48389995373,duelProtocol:1,surfaceSha256:'a'.repeat(64)})}));
    await page.route('http://localhost:8766/new-games/nordschleife-development/index.html*',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>Isolated duel frame fixture</title>'}));
    await page.goto('http://localhost:8766/');
  }else await page.setContent(markup);
  for(const style of styles)await page.addStyleTag({path:path.join(root,style)});
  for(const script of scripts)await page.addScriptTag({path:path.join(root,script)});
  return page;
}
const sections=[['start',0],['pit',160],['arena',804],['ford',1684],['dunlop',2476],['schumacher',2860],['bit',3635],['advan',4065],['ngk',4525],['finish',5100]];
try{
 const page=await setup({width:1280,height:800});
 // Pixel-level occlusion regression using the actual world painter.
 const pixelTest=await page.evaluate(()=>{
   const c=document.createElement('canvas');c.width=32;c.height=32;
   const ctx=c.getContext('2d'),square=[[0,0],[32,0],[32,32],[0,32]];
   const Road=window.GarageRepublicRoad;
   Road.gpPaintLayers(ctx,[{kind:'road',depth:10,xy:square,color:'#555555'},
     {kind:'vegetation',depth:30,xy:square,color:'#00ff00'},
     {kind:'furniture',depth:5,xy:[[0,0],[16,0],[16,16],[0,16]],color:'#ff0000'}]);
   return [Array.from(ctx.getImageData(24,24,1,1).data),Array.from(ctx.getImageData(8,8,1,1).data)];
 });
 assert.deepEqual(pixelTest,[[85,85,85,255],[255,0,0,255]],'Road must hide distant scenery but not nearer furniture');
 await page.evaluate(()=>{
   const R=window.GarageRepublicRace,profile={model:8,color:1,upgrades:[],wear:0,setup:'balance'};
   const race=R.create(8,[profile],false);
   const cv=document.createElement('canvas');cv.id='gp-capture';
   document.querySelector('.stage').append(cv);
   window.gpCapture={race,cv};
 });
 for(const quality of ['high','balanced','low'])for(const camera of ['chase','hood','cockpit'])for(const [name,d] of sections){
   const info=await page.evaluate(({quality,camera,d})=>{
     const R=window.GarageRepublicRace, Road=window.GarageRepublicRoad,{race,cv}=window.gpCapture;
     const scale=Road.gpQuality(quality).scale;
     cv.width=Math.round(960*scale);cv.height=Math.round(540*scale);
     const ctx=cv.getContext('2d',{alpha:false});ctx.setTransform(scale,0,0,scale,0,0);
     race.cars[0].d=d;race.cars[0].x=-1.85;race.cars[0].v=d===0?0:30;
     race.countdown=d===0?2:0;race.elapsed=d===0?0:20;
     for(let i=1;i<race.cars.length;i++)race.cars[i].d=d+22*i;
     const before=JSON.stringify(R.frame({...race}));
     const start=performance.now();
     const layerAudit={counts:{},invalid:0};
     Road.road(ctx,race,0,camera,{quality,reducedMotion:true,layerAudit});
     const ms=performance.now()-start;
     const after=JSON.stringify(R.frame({...race}));
     const sample=ctx.getImageData(0,0,cv.width,cv.height).data;
     const colors=new Set();let opaque=0,n=0;
     for(let i=0;i<sample.length;i+=4*97){colors.add((sample[i]<<16)|(sample[i+1]<<8)|sample[i+2]);opaque+=sample[i+3]===255?1:0;n++;}
     return {width:cv.width,height:cv.height,ms,colors:colors.size,opaque:opaque/n,unchanged:before===after,layerAudit};
   },{quality,camera,d});
   report.scenes.push({quality,camera,name,d,...info});
   assert(info.unchanged,'Rendering changed network state');
   assert.equal(info.layerAudit.invalid,0,'Invalid world depth order');
   assert(info.layerAudit.counts.road>0,'Missing local road layer '+name+' '+camera);
   assert(info.layerAudit.counts.margin>0,'Missing road margins '+name+' '+camera);
   assert(info.colors>80&&info.opaque>.99,'Blank or incomplete frame: '+name+' '+quality+' '+camera);
   if(quality==='high'||(camera==='chase'&&['start','dunlop','ngk'].includes(name))){
      await page.locator('#gp-capture').screenshot({path:path.join(output,quality+'-'+camera+'-'+name+'.png'),timeout:30000});
   }
 }
 // Render moving views through segment boundaries and close to barriers.
 for(const quality of ['high','low'])for(const camera of ['chase','hood','cockpit'])for(const d of [158,803,2476,2860,4525,5147]){
   const result=await page.evaluate(({quality,camera,d})=>{
     const Road=window.GarageRepublicRoad,{race,cv}=window.gpCapture;
     const scale=Road.gpQuality(quality).scale;cv.width=960*scale;cv.height=540*scale;
     const ctx=cv.getContext('2d',{alpha:false});ctx.setTransform(scale,0,0,scale,0,0);
     race.cars[0].v=25;race.cars[0].yaw=0;race.countdown=0;
     const rig={},frames=[],audits=[];
     for(let i=0;i<5;i++){
       race.cars[0].d=d+i*.35;race.cars[0].x=(i-2)*1.15;race.cars[0].yaw=(i-2)*.045;
       for(let j=1;j<race.cars.length;j++){
         race.cars[j].d=race.cars[0].d+6+j*3;
         race.cars[j].x=j%2?1.7:-1.7;race.cars[j].yaw=(j-2)*.06;
       }
       const layerAudit={counts:{},invalid:0};
       Road.road(ctx,race,0,camera,{quality,rig,dt:1/60,reducedMotion:true,layerAudit});
       audits.push(layerAudit);
       const data=ctx.getImageData(0,0,cv.width,cv.height).data;
       const colors=new Set();for(let j=0;j<data.length;j+=4*131)colors.add((data[j]<<16)|(data[j+1]<<8)|data[j+2]);
       frames.push(colors.size);
     }
     return {quality,camera,d,frames,audits};
   },{quality,camera,d});
   assert(result.frames.every(n=>n>80),'Incomplete moving frame at '+d);
   assert(result.audits.every(a=>a.invalid===0&&a.counts.road>0),'Invalid moving view depth at '+camera+' '+d);
   assert(result.audits.some(a=>(a.counts.car||0)>0),'Missing rendered cars at '+camera+' '+d);
   report.motion.push(result);
 }
 await page.close();
 // Exercise the real game UI with a local unlocked fixture, not user data.
 for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
   const page=await setup(viewport);
   await page.evaluate(()=>{
     const M=window.GarageRepublicModel;
     const settings={garageGraphics:'high',garageRepublic:{version:4,cars:[{model:8,color:1}],selected:'car-8',
       results:M.COURSES.slice(0,8).map(c=>({qualified:c.required,place:1,time:40}))}};
     window.gpSettings=settings;window.gpSaved=0;
     window.gpGame=window.GarageRepublic.create({stage:document.querySelector('.stage'),settings,save:()=>window.gpSaved++,clearInput:()=>{}});
   });
   await page.getByRole('button',{name:'Rennkalender',exact:true}).click();
   await page.locator('[data-course="8"]').click();
   await page.locator('[data-action="drive"]').click();
   const button=page.locator('[data-action="graphics"]');
   await button.waitFor({state:'visible'});
   for(const expected of ['high','balanced','low','auto','high']){
     if(expected!=='high'||(await button.textContent()).includes('Auto'))await button.click();
     const result=await page.evaluate(()=>{
       window.gpGame.draw();
       const cv=document.querySelector('.gr-race-view canvas'),r=cv.getBoundingClientRect();
       return {setting:window.gpSettings.garageGraphics,width:cv.width,height:cv.height,displayWidth:r.width,displayHeight:r.height,saved:window.gpSaved};
     });
     report.ui.push({viewport,...result});
     assert.equal(result.setting,expected);
     const scale=expected==='low'?1:expected==='balanced'?1.5:2;
     assert.equal(result.width,960*scale);assert.equal(result.height,540*scale);
     assert(result.displayWidth>0&&result.displayHeight>0&&result.displayWidth<=viewport.width+2);
     if(expected!=='high')assert(result.saved>0);
     if(expected==='low')await page.screenshot({path:path.join(output,'ui-'+viewport.width+'-low.png'),fullPage:true});
   }
   await page.evaluate(()=>window.gpGame.leave());
   await page.close();
 }
 // Real guest lobby with synthetic peer and package responses; never use
 // production Firebase or modify the user's actual account.
 const lobbyPage=await setup({width:1280,height:800},true);
 await lobbyPage.evaluate(()=>{
   window.lobbyMessages=[];
   const settings={garageRepublic:{version:4,cars:[{model:0,color:0},{model:1,color:1}],selected:'car-0'}};
   window.lobbyGame=window.GarageRepublic.create({stage:document.querySelector('.stage'),settings,save:()=>{},clearInput:()=>{},peer:{role:1,mode:'sprint',send:m=>window.lobbyMessages.push(m)}});
   window.lobbyKey='48389995373:'+'a'.repeat(64);
   window.lobbyGame.receive({type:'course',index:-1,mode:'sprint',version:window.GarageRepublicRace.VERSION,key:window.lobbyKey});
 });
 await lobbyPage.locator('[data-action="ready"]').waitFor({state:'visible'});
 await lobbyPage.waitForFunction(()=>!document.querySelector('[data-action="ready"]').disabled);
 await lobbyPage.locator('[data-car]').selectOption('car-1');
 await lobbyPage.waitForFunction(()=>!document.querySelector('[data-action="ready"]').disabled);
 await lobbyPage.locator('[data-action="ready"]').click();
 const ready=await lobbyPage.evaluate(()=>window.lobbyMessages.filter(m=>m.type==='ready'&&m.car).at(-1));
 assert.equal(ready.car.model,1);assert.equal(ready.key,'48389995373:'+'a'.repeat(64));
 await lobbyPage.evaluate(()=>{
   const guest=window.lobbyMessages.filter(m=>m.type==='ready'&&m.car).at(-1).car;
   const host={model:0,color:0,wear:0,setup:'balance',upgrades:[]};
   window.lobbyStart={type:'start',round:1,index:-1,mode:'sprint',cars:[host,guest],version:window.GarageRepublicRace.VERSION};
   window.lobbyGame.receive({...window.lobbyStart,key:'wrong'});
 });
 assert.equal(await lobbyPage.locator('[data-duel-holder]').count(),0);
 await lobbyPage.evaluate(()=>window.lobbyGame.receive({...window.lobbyStart,key:window.lobbyKey}));
 await lobbyPage.locator('[data-duel-holder] iframe').waitFor({state:'attached'});
 const src=await lobbyPage.locator('[data-duel-holder] iframe').getAttribute('src');
 assert.equal(new URLSearchParams(new URL(src).hash.slice(1)).get('seat'),'1');
 assert.equal(await lobbyPage.evaluate(()=>window.lobbyMessages.filter(m=>m.type==='duel-loaded').length),0);
 await lobbyPage.evaluate(()=>window.lobbyGame.leave());
 await lobbyPage.close();
 console.log('Nordschleife guest lobby: vehicle change, matching package and mismatched start rejection passed');
 assert.deepEqual(report.errors,[],'Browser page errors');
 console.log('Chromium: '+report.scenes.length+' real rendered scenes, '+report.ui.length+' UI quality checks, '+report.errors.length+' page errors');
}catch(err){
 report.failure=String(err.stack||err);throw err;
}finally{
 await fs.writeFile(path.join(output,'report.json'),JSON.stringify(report,null,2));
 await browser.close();
}
