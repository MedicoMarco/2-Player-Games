import { chromium } from 'playwright';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const output=resolve('previews');
const existing=new Set(await readdir(output));
const html=await readFile('index.html','utf8');
const manifest=JSON.parse(html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
const ids=new Set(Object.keys(manifest));
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const recovered=[],missing=[];
try{
 const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1280,height:800},colorScheme:'light'});
 // Historical source runs in an isolated, signed-out browser with no external requests.
 await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 page.on('pageerror',error=>console.warn('Historical page:',error.message));
 await page.goto('http://127.0.0.1:8766/',{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>typeof GAMES!=='undefined'&&document.querySelectorAll('#grid .card').length>5,undefined,{timeout:120000});
 const legacy=await page.evaluate(()=>GAMES.map(g=>({id:g.id,hasImage:typeof g.th==='string'&&g.th.startsWith('data:image/')})));
 assert.ok(legacy.length>=40,'Historical game catalog did not initialize');
 for(const id of ids){
  if(existing.has(id+'.webp'))continue;
  const entry=legacy.find(g=>g.id===id);
  if(!entry?.hasImage){missing.push(id);continue}
  try{
   const data=await page.evaluate(async id=>{
    const g=GAMES.find(g=>g.id===id);
    if(!g?.th?.startsWith('data:image/'))return null;
    // Existing historical WebP bytes are copied verbatim; historical JPEG/PNG
    // are converted to high-quality WebP without changing composition.
    if(g.th.startsWith('data:image/webp;base64,'))return g.th;
    const image=new Image();image.src=g.th;await image.decode();
    const canvas=document.createElement('canvas');
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    if(!canvas.width||!canvas.height)return null;
    canvas.getContext('2d').drawImage(image,0,0);
    return canvas.toDataURL('image/webp',0.96);
   },id);
   if(!data?.startsWith('data:image/webp;base64,'))throw Error('Missing historical image');
   const bytes=Buffer.from(data.split(',')[1],'base64');
   assert.equal(bytes.toString('ascii',0,4),'RIFF');
   assert.equal(bytes.toString('ascii',8,12),'WEBP');
   await writeFile(resolve(output,id+'.webp'),bytes,{flag:'wx'});
   recovered.push(id);
  }catch(error){console.warn(id,error.message);missing.push(id)}
 }
 console.log('Recovered original artwork:',recovered.join(', '));
 console.log('No image in historical catalog:',missing.join(', '));
 assert.ok(recovered.length||[...ids].every(id=>existing.has(id+'.webp')),'No historical images recovered');
}finally{await browser.close()}
