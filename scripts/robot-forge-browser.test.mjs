import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 for(const viewport of [{width:1280,height:800},{width:820,height:1180}]){
  const page=await browser.newPage({viewport,serviceWorkers:'block'}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  await page.goto('http://127.0.0.1:8765/');
  await page.waitForFunction(()=>document.documentElement.dataset.pdBoot==='ready',undefined,{timeout:90000});
  await Promise.all([page.waitForURL(/robot-forge\/index\.html\?v=206/),page.evaluate(()=>start('robotforge',1))]);
  await page.waitForFunction(()=>document.getElementById('loading').hidden&&document.getElementById('save-status').dataset.state==='ok',undefined,{timeout:90000});
  await page.locator('#fullscreen').click();
  await page.waitForFunction(()=>document.fullscreenElement===document.documentElement);
  assert.equal(await page.locator('#fullscreen').getAttribute('aria-pressed'),'true');
  await page.locator('#fullscreen').click();
  await page.waitForFunction(()=>!document.fullscreenElement);
  assert.equal(await page.locator('#fullscreen').getAttribute('aria-pressed'),'false');
  await page.locator('#quick-test').click();
  await page.waitForFunction(()=>document.getElementById('layout').dataset.mode==='practice'&&document.getElementById('loading').hidden,undefined,{timeout:90000});
  await page.locator('#arena-fullscreen').click();
  await page.waitForFunction(()=>document.fullscreenElement===document.documentElement);
  assert.equal(await page.locator('#arena-fullscreen').getAttribute('aria-pressed'),'true');
  await page.locator('#arena-fullscreen').click();
  await page.waitForFunction(()=>!document.fullscreenElement);
  assert.equal(await page.locator('#arena-fullscreen').getAttribute('aria-pressed'),'false');
  await page.locator('#battle-menu').click();
  await page.locator('#match-dialog [data-mode="garage"]').click();
  await page.waitForFunction(()=>document.getElementById('layout').dataset.mode==='garage');
  await page.locator('header [data-mode="workshop"]').click();
  assert.equal(await page.locator('#layout').getAttribute('data-mode'),'workshop');
  const book=await page.evaluate(()=>JSON.parse(localStorage.getItem('play2gether-robot-forge-v1')));
  assert.equal(book.version,1);assert.ok(book.builds.length);
  await page.reload();await page.waitForFunction(()=>document.getElementById('loading').hidden,undefined,{timeout:90000});
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Robot Forge v206 platform entry, WebGL, garage and local persistence verified.');
}finally{await browser.close()}
