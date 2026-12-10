import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const manifest=JSON.parse(await fs.readFile('build/preview/assets/cutout/manifest.json','utf8'));
const profiles=[{model:0,color:0,wear:0,setup:'grip',upgrades:[]},{model:13,color:3,wear:0,setup:'grip',upgrades:['engine','tires','brakes','chassis','aero']}];
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('Duel page error',e.message);});
 await page.route('http://127.0.0.1:8765/__duel.html',r=>r.fulfill({contentType:'text/html',body:`<!doctype html><body style="display:flex"><iframe id="a" style="width:49vw;height:90vh"></iframe><iframe id="b" style="width:49vw;height:90vh"></iframe><script>
 const frames=[document.getElementById('a'),document.getElementById('b')];window.loaded=[false,false];window.counts={input:0,frame:0};window.started=false;
 const send=(i,kind,payload={})=>frames[i].contentWindow.postMessage({type:'gr-nordschleife-duel',session:'test-'+i,kind,...payload},location.origin);
 addEventListener('message',e=>{
  const i=frames.findIndex(f=>f.contentWindow===e.source),m=e.data;
  if(i<0||e.origin!==location.origin||m?.type!=='gr-nordschleife-duel'||m.session!=='test-'+i)return;
  if(m.kind==='ready'){loaded[i]=true;if(loaded.every(Boolean)&&!started){started=true;send(0,'start');send(1,'start');}}
  if(started&&i===1&&m.kind==='input'){counts.input++;send(0,'input',{mask:m.mask});}
  if(started&&i===0&&m.kind==='frame'){counts.frame++;send(1,'frame',{state:m.state});}
 });
 </script>`}));
 await page.goto('http://127.0.0.1:8765/__duel.html');
 for(const [i,id] of ['a','b'].entries()){
  const hash=new URLSearchParams({duel:'1',seat:String(i),session:'test-'+i,surface:manifest.surfaceSha256,cars:JSON.stringify(profiles),raceMode:'sprint'});
  await page.locator('#'+id).evaluate((f,h)=>f.src='/index.html#'+h,hash.toString());
 }
 await page.waitForFunction(()=>window.started,{},{timeout:120000});
 const host=page.frameLocator('#a'),guest=page.frameLocator('#b');
 const h=await (await page.locator('#a').elementHandle()).contentFrame(),g=await (await page.locator('#b').elementHandle()).contentFrame();
 await h.waitForFunction(()=>window.preview.stats().duelStarted&&window.preview.stats().driving);
 await g.waitForFunction(()=>window.preview.stats().duelStarted&&window.preview.stats().driving);
 assert.equal((await h.evaluate(()=>window.preview.stats())).vehicleModel,0);
 assert.equal((await g.evaluate(()=>window.preview.stats())).vehicleModel,13);
 assert.ok(await guest.locator('#distance').isHidden());
 assert.ok(await host.locator('#drive').isHidden());
 // Use actual keyboard input with focus in guest iframe (pointer capture
 // is browser controlled; the keyboard event is the reliable path here).
 // Simulate two independent low-quality clients on one software-rendered
 // CI browser. Full single-player graphics are already checked separately.
 await host.locator('#graphics-quality').selectOption('low');
 await guest.locator('#graphics-quality').selectOption('low');
 await g.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'ArrowUp',key:'ArrowUp'})));
 try{
  await g.waitForFunction(()=>window.preview.stats().driveDistance>2&&window.preview.stats().driveSpeed>1,{},{timeout:120000});
 }catch(e){
  for(const [name,frame] of [['host',h],['guest',g]]){
   try{const s=await frame.evaluate(()=>window.preview.stats());console.log(name+' duel diagnostics',JSON.stringify({d:s.driveDistance,v:s.driveSpeed,elapsed:s.duelElapsed,frames:s.gpFrameCount,ms:s.gpRenderMs,quality:s.gpRenderQuality,errors:s.errors}));}catch{}
  }
  console.log('Duel message counters',JSON.stringify(await page.evaluate(()=>window.counts)));
  throw e;
 }finally{await g.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keyup',{code:'ArrowUp',key:'ArrowUp'})));}
 const a=await h.evaluate(()=>window.preview.stats()),b=await g.evaluate(()=>window.preview.stats());
 assert.ok(Math.abs(a.duelElapsed-b.duelElapsed)<2);
 const counts=await page.evaluate(()=>window.counts);assert.ok(counts.input>0&&counts.frame>0);
 console.log('Two embedded clients',JSON.stringify({host:a.driveDistance,guest:b.driveDistance,counts}));
 for(const [name,frame] of [['host',h],['guest',g]]){
  const png=await frame.locator('#gp-race-view').evaluate(c=>c.toDataURL('image/png').split(',')[1]);
  await fs.writeFile('build/screenshots/duel-'+name+'.png',Buffer.from(png,'base64'));
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
