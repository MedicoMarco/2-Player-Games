import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
await fs.mkdir('build/screenshots',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.previewReady,{},{timeout:90000});
 for(const d of [0,3500,8500,13000,18000]){
   await page.evaluate(d=>window.preview.move(d),d);
   await page.waitForFunction(()=>!document.getElementById('status').textContent.startsWith('Lade'),{},{timeout:90000});
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const stats=await page.evaluate(()=>window.preview.stats());
   console.log(d,stats);assert.ok(stats.ready&&stats.errors===0&&stats.ground>0&&stats.scene>0&&stats.triangles>1000);
   await page.screenshot({path:'build/screenshots/station-'+d+'.png'});
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
