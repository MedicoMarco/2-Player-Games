import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
await fs.mkdir('build/screenshots',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('Page error',e.message);});
 await page.route('http://127.0.0.1:8765/__gp.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><iframe id="game" style="border:0;width:98vw;height:95vh"></iframe>'}));
 await page.goto('http://127.0.0.1:8765/__gp.html');
 const profile={model:1,color:2,wear:0,setup:'grip',upgrades:['engine','tires']};
 await page.locator('#game').evaluate((f,h)=>f.src='/index.html#'+h,new URLSearchParams({vehicle:JSON.stringify(profile)}).toString());
 const child=await (await page.locator('#game').elementHandle()).contentFrame();
 const stats=()=>child.evaluate(()=>window.preview.stats());
 const wait=fn=>child.waitForFunction(fn,{},{timeout:120000});
 await wait(()=>window.previewReady&&document.getElementById('gp-race-view').style.display==='block');
 assert.equal((await stats()).raceRenderer,'native-gp');
 assert.ok(await child.locator('#gp-race-view').isVisible());
 assert.ok(await child.locator('#view canvas').first().isHidden());
 assert.deepEqual(errors,[]);
 const projection=await child.evaluate(()=>window.preview.gpProjectionProbe());
 assert.ok(projection.depthLeft>0&&projection.depthRight>0&&projection.left<projection.right,JSON.stringify(projection));
 console.log('Native GP entry verified',JSON.stringify(projection));
 await child.locator('#graphics-quality').selectOption('balanced');
 await child.locator('#drive').click();
 await wait(()=>window.preview.stats().gpFrameCount>=3);
 // Read actual canvas pixels, not just a renderer label or stale screenshot.
 const pixels=await child.locator('#gp-race-view').evaluate(c=>{
  const ctx=c.getContext('2d'),d=ctx.getImageData(0,0,c.width,c.height).data;
  const colors=new Set();for(let i=0;i<d.length;i+=257*4)colors.add((d[i]<<16)|(d[i+1]<<8)|d[i+2]);
  return {width:c.width,height:c.height,colors:colors.size};
 });
 assert.ok(pixels.width>=960&&pixels.height>=540&&pixels.colors>80,JSON.stringify(pixels));
 const key=(type,code)=>child.evaluate(([type,code])=>window.dispatchEvent(new KeyboardEvent(type,{code})),[type,code]);
 await key('keydown','ArrowUp');
 try{
  await wait(()=>window.preview.stats().driveDistance>3&&window.preview.stats().driveSpeed>2);
  await key('keydown','ArrowLeft');
  try{await wait(()=>window.preview.stats().steeringInput<-.05);}
  finally{await key('keyup','ArrowLeft');}
  await key('keydown','ArrowRight');
  try{await wait(()=>window.preview.stats().steeringInput>.05);}
  finally{await key('keyup','ArrowRight');}
 }finally{await key('keyup','ArrowUp');}
 const driven=await stats();
 assert.ok(driven.errors===0&&driven.contactReady&&driven.contactError<.0001);
 assert.ok(Math.abs(driven.driveLength-20832)<35);
 assert.deepEqual(errors,[]);
 console.log('Native GP driving verified',JSON.stringify({pixels,frames:driven.gpFrameCount,distance:driven.driveDistance,contactError:driven.contactError}));
 // Save the actual Canvas output without waiting for browser compositor
 // screenshot synchronization. This is the exact displayed frame.
 const data=await child.locator('#gp-race-view').evaluate(c=>c.toDataURL('image/png').split(',')[1]);
 await fs.writeFile('build/screenshots/native-gp-drive.png',Buffer.from(data,'base64'));
 await child.locator('#drive').click();
 await wait(()=>!window.preview.stats().driving);
 for(const d of [3500,8500,13000,18000]){
  await child.evaluate(d=>window.preview.move(d),d);
  await wait(()=>!window.preview.stats().streamBusy);
  // Wait for entry canvas to be redrawn after the new scene is loaded.
  await child.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const s=await stats();
  assert.equal(s.errors,0);assert.ok(s.groundedTrees>0);
  const png=await child.locator('#gp-race-view').evaluate(c=>c.toDataURL('image/png').split(',')[1]);
  await fs.writeFile('build/screenshots/native-gp-'+d+'.png',Buffer.from(png,'base64'));
  console.log('Native GP station',d);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
