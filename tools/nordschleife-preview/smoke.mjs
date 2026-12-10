import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
await fs.mkdir('build/screenshots',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const profile={model:1,color:2,wear:7,setup:'grip',upgrades:['engine','tires']};
 const hash=new URLSearchParams({vehicle:JSON.stringify(profile)});
 await page.goto('http://127.0.0.1:8765/#'+hash,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.previewReady,{},{timeout:90000});
 const init=await page.evaluate(()=>window.preview.stats());
 assert.ok(init.streamRequests>=1&&!init.streamBusy);
 assert.equal(init.smallSceneryCount,33,'Expected all mapped small scenery objects');
 assert.ok(init.visibleSmallScenery<=init.smallSceneryCount);
 assert.equal(init.quality,'high');assert.ok(init.nearTrees+init.farTrees>0);
 await page.locator('#graphics-quality').selectOption('low');
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const low=await page.evaluate(()=>window.preview.stats());
 assert.equal(low.quality,'low');assert.ok(low.pixelRatio<=1);
 assert.equal(low.nearTrees+low.farTrees,init.nearTrees+init.farTrees);
 assert.ok(low.nearTrees<=init.nearTrees);
 await page.locator('#graphics-quality').selectOption('high');
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 console.log('Graphics quality comparison',JSON.stringify({high:{triangles:init.triangles,nearTrees:init.nearTrees,farTrees:init.farTrees,pixelRatio:init.pixelRatio},low:{triangles:low.triangles,nearTrees:low.nearTrees,farTrees:low.farTrees,pixelRatio:low.pixelRatio}}));
 assert.equal(init.vehicleModel,1);assert.equal(init.vehicleUpgradeCount,2);
 assert.equal(init.vehicleWheelCount,4);assert.ok(init.vehicleBounds.every(Number.isFinite));
 assert.ok(init.vehicleBounds[0]>1.6&&init.vehicleBounds[0]<2.3,'Vehicle width must be in metres');
 assert.ok(init.vehicleBounds[1]>.8&&init.vehicleBounds[1]<2,'Vehicle height must be in metres');
 assert.ok(init.vehicleBounds[2]>3.5&&init.vehicleBounds[2]<5.5,'Vehicle length must be in metres');
 assert.ok(init.groundedTrees>0&&init.groundedBarrierPoints>0,'Expected scenery attached to final terrain');
 assert.ok(Math.abs(init.driveLength-20832)<35,'Full lap must retain real-world length');
 assert.ok((await page.locator('#vehicle-info').textContent()).includes('2 Upgrades'));
 let terrainProbes=0;
 assert.equal(init.landmarkCount,31);assert.ok(init.sectorOptions>=31);
 assert.ok(init.groundColorTiles===30&&init.texturedGround>0&&init.cutoutTiles>0);
 assert.equal(init.visualStyle,'gp-materials');assert.equal(init.aerialSurfaceTextures,0);
 assert.ok(init.pavementTextures>0,'Game asphalt must be visible by default');
 assert.ok(init.auxiliaryRacewayChunks>0,'Expected mapped auxiliary circuit surfaces');
 assert.equal(init.pavementChunks,84);
 assert.equal(init.centerlineComparisonWindows,208);
 await page.evaluate(()=>window.preview.move(250));
 await page.waitForFunction(()=>!window.preview.stats().streamBusy);
 await page.locator('#aerial-open').click();
 await page.waitForFunction(()=>document.getElementById('aerial-caption').textContent.includes('40 m Ausschnitt'));
 assert.equal(await page.locator('#aerial-canvas').evaluate(c=>c.width),720);
 await page.locator('#aerial-next').click();
 await page.waitForFunction(()=>document.getElementById('aerial-caption').textContent.includes('290 m der Spielreferenz'));
 await page.screenshot({path:'build/screenshots/aerial-edge-review.png'});
 await page.locator('#aerial-close').click();
 assert.ok(await page.locator('#aerial-dialog').isHidden());
 await page.waitForFunction(()=>!window.preview.stats().streamBusy);
 assert.ok(init.grandstands>=6,'Expected mapped grandstand meshes');
 assert.ok(init.bridgeStructures>0,'Expected at least one reconstructed bridge');
 assert.ok(init.roadsideChunks>=80,'Expected full-lap roadside detail');
 assert.ok(init.detailProfiles>50,'Expected both refined Karussell profiles');
 assert.ok(init.mappedCollisionSamples>0,'Expected registered mapped collision limits');
 assert.ok(init.shoulderMaterialCounts?.asphaltLike>0&&init.shoulderMaterialCounts?.vegetationLike>0,'Expected registered material candidates');
 await page.locator('#pavement-mode').click();
 assert.equal((await page.evaluate(()=>window.preview.stats())).visualStyle,'review');
 await page.locator('#pavement-mode').click();
 await page.waitForFunction(()=>window.preview.stats().pavementTextures>0,{},{timeout:90000});
 assert.equal((await page.evaluate(()=>window.preview.stats())).realisticRoad,true);
 await page.waitForFunction(()=>window.preview.stats().visibleRoadside>0,{},{timeout:90000});
 for(const name of ['Caracciola-Karussell','Kleines Karussell','Pflanzgarten','Brünnchen']){
   const value=await page.locator('#sector optgroup').evaluateAll((groups,name)=>groups.find(g=>g.label===name)?.querySelector('option')?.value,name);
   assert.notEqual(value,undefined);
   await page.locator('#sector').selectOption(value);
   await page.waitForFunction(()=>!document.getElementById('status').textContent.startsWith('Lade'),{},{timeout:90000});
   assert.ok((await page.locator('#sector-review').textContent()).includes(name));
   assert.ok((await page.evaluate(()=>window.preview.stats())).errors===0);
   await page.waitForFunction(()=>window.preview.stats().pavementTextures>0,{},{timeout:90000});
   await page.screenshot({path:'build/screenshots/sector-'+name.replace(/[^a-zA-Z0-9-]/g,'_')+'.png'});
 }
 for(const d of [0,3500,8500,13000,18000]){
   await page.evaluate(d=>window.preview.move(d),d);
   await page.waitForFunction(()=>!document.getElementById('status').textContent.startsWith('Lade'),{},{timeout:90000});
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const stats=await page.evaluate(()=>window.preview.stats());
   assert.equal(stats.aerialSurfaceTextures,0,'No aerial textures during gameplay at any station');
   assert.ok(stats.groundedTrees>0,'Expected grounded woodland at sampled station');
   const probes=await page.evaluate(d=>[-12,12].map(x=>window.preview.groundProbe(d,x)),d);
   for(const p of probes){assert.ok(Number.isFinite(p.absoluteY));if(p.terrainContact)terrainProbes++;}
   console.log(d,stats);assert.ok(stats.ready&&stats.errors===0&&stats.ground>0&&stats.scene>0&&stats.triangles>1000);
   await page.screenshot({path:'build/screenshots/station-'+d+'.png'});
 }
 assert.ok(terrainProbes>=6,'Expected valid ground contact outside the road on multiple terrain tiles');
 await page.evaluate(()=>window.preview.move(0));
 await page.waitForFunction(()=>!document.getElementById('status').textContent.startsWith('Lade'),{},{timeout:90000});
 await page.locator('#drive').click();
 await page.waitForFunction(()=>window.preview.stats().driving);
 await page.keyboard.down('ArrowUp');
 try{await page.waitForFunction(()=>window.preview.stats().driveDistance>3&&window.preview.stats().driveSpeed>1,{},{timeout:90000});}
 finally{await page.keyboard.up('ArrowUp');}
 await page.waitForFunction(()=>window.preview.stats().gpFrameCount>=3,{},{timeout:90000});
 assert.ok(await page.locator('#gp-race-view').isVisible(),'The actual GP canvas must be visible while racing');
 assert.equal(await page.locator('#view canvas').first().isVisible(),false,'Do not display the old 3D renderer during gameplay');
 const drive=await page.evaluate(()=>window.preview.stats());
 assert.equal(drive.raceRenderer,'native-gp');
 await page.keyboard.down('ArrowLeft');
 try{await page.waitForFunction(()=>window.preview.stats().steeringInput<-.05,{},{timeout:90000});}
 finally{await page.keyboard.up('ArrowLeft');}
 await page.keyboard.down('ArrowRight');
 try{await page.waitForFunction(()=>window.preview.stats().steeringInput>.05,{},{timeout:90000});}
 finally{await page.keyboard.up('ArrowRight');}
 console.log('test drive',drive);
 assert.ok(drive.contactReady,'Loaded contact tiles must allow physics');
 assert.ok(drive.streamWaitSeconds<2,'Initial test drive must not stall on terrain');
 assert.ok(drive.driveLength>20700&&drive.driveLength<21050&&drive.contactError<.0001&&drive.errors===0);
 await page.screenshot({path:'build/screenshots/test-drive.png'});
 await page.locator('#drive').click();
 assert.equal((await page.evaluate(()=>window.preview.stats())).driving,false);
 await page.locator('#race-opponents').check();
 await page.waitForFunction(()=>!document.getElementById('status').textContent.startsWith('Lade'),{},{timeout:90000});
 await page.locator('#drive').click();
 await page.waitForFunction(()=>window.preview.stats().opponents===4&&window.preview.stats().visibleRivals>=2,{},{timeout:90000});
 await page.screenshot({path:'build/screenshots/exhibition-grid.png'});
 await page.locator('#drive').click();
 assert.equal((await page.evaluate(()=>window.preview.stats())).visibleRivals,0);
 assert.deepEqual(errors,[]);
 // Same-origin parent fixture; exercise the real embedded launch path
 // without altering a real user's save or simulating a fake finish.
 await page.route('http://127.0.0.1:8765/__career-test.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body><iframe id="career" style="width:100%;height:90vh"></iframe><script>window.results=[];addEventListener("message",e=>{if(e.data?.type==="gr-nordschleife-result")results.push(e.data)});</script></body></html>'}));
 await page.goto('http://127.0.0.1:8765/__career-test.html');
 const finalProfile={model:13,color:3,wear:4,setup:'grip',upgrades:['tires','brakes','chassis','engine','aero']};
 const cfg=JSON.parse(await fs.readFile('build/preview/assets/cutout/manifest.json','utf8'));
 const launch=new URLSearchParams({vehicle:JSON.stringify(finalProfile),career:'1',session:'test-session',surface:cfg.surfaceSha256});
 await page.locator('#career').evaluate((frame,hash)=>frame.src='/index.html#'+hash,launch.toString());
 const embedded=await page.locator('#career').elementHandle();
 const child=await embedded.contentFrame();
 await child.waitForFunction(()=>window.previewReady,{},{timeout:90000});
 assert.ok(await child.locator('#race-opponents').isChecked());
 assert.ok(await child.locator('#race-opponents').isDisabled());
 assert.ok(await child.locator('#distance').isHidden());
 assert.ok(await child.locator('#sector').isHidden());
 assert.equal((await child.evaluate(()=>window.preview.stats())).vehicleModel,13);
 await child.locator('#drive').click();
 await child.waitForFunction(()=>window.preview.stats().opponents===4&&window.preview.stats().visibleRivals>=2,{},{timeout:90000});
 await page.screenshot({path:'build/screenshots/career-grid.png'});
 await child.locator('#drive').click();
 assert.equal((await child.evaluate(()=>window.preview.stats())).driving,false);
 assert.equal(await page.evaluate(()=>window.results.length),0,'Aborted finale must not send a result');
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
