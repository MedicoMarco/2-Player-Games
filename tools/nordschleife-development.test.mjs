import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../new-games/garage-republic-model.js';
import '../new-games/garage-republic-race.js';
import '../new-games/garage-republic-nordschleife.js';
const R=globalThis.GarageRepublicRace,M=globalThis.GarageRepublicModel,N=globalThis.GarageRepublicNordschleife;
const profile={model:0,color:0,wear:0,setup:'grip',upgrades:[]};
const asset=JSON.parse(fs.readFileSync('build/preview/assets/road-surface-candidates.json','utf8'));
const collision=JSON.parse(fs.readFileSync('build/preview/assets/collision.json','utf8'));
const materials=JSON.parse(fs.readFileSync('build/preview/assets/shoulder-materials.json','utf8'));
const track=N.createTrack(asset,null,collision,materials);
test('real candidate track preserves scale, closed lap and finite cross sections',()=>{
 assert.ok(track.length>20700&&track.length<21050);
 assert.ok(track.length>track.planarLength);
 assert.equal(track.sampleCount,10392);
 assert.deepEqual(track.at(0),track.at(track.length));
 for(let d=0;d<track.length;d+=7){
  const s=track.section(d);
  assert.ok([s.x,s.y,s.z,s.heading,s.k,s.left,s.right,...s.heights].every(Number.isFinite));
  assert.ok(Math.abs(track.planarAt(track.distanceAtPlanar(track.planarAt(d)))-track.planarAt(d))<1e-5);
  for(const x of [-s.left,0,s.right]){
   const p=track.roadAt(d,x);assert.ok([p.x,p.y,p.z].every(Number.isFinite));
  }
  assert.equal(R.surfaceAt(track,d,-s.left+.01),'road');assert.equal(R.surfaceAt(track,d,s.right-.01),'road');
 }
});
test('road contact agrees with exact candidate vertices',()=>{
 for(let i=0;i<track.sampleCount;i+=17){
  const row=asset.rows[i],d=track.distanceAtPlanar(row[0]);
  for(let j=0;j<7;j++){
   const f=(j-3)/3,x=f<0?f*row[5]:f*row[6],p=track.roadAt(d,x);
   assert.ok(Math.abs(p.x-(row[1]+row[3]*x))<1e-5);
   assert.ok(Math.abs(p.z-(row[2]+row[4]*x))<1e-5);
   assert.ok(Math.abs(p.y-(row[7+j]-track.elevationOrigin))<1e-5);
  }
 }
});
test('development session uses existing physics, no bots or career mutation, allows long lap',()=>{
 const ids=M.COURSES.map(c=>c.name),count=R.tracks.length;
 const r=R.createDevelopmentRace(track,profile);assert.equal(r.cars.length,1);assert.equal(r.online,false);
 r.countdown=0;
 for(let i=0;i<300;i++)R.step(r,1/60,[R.FLAG.gas]);
 assert.ok(r.cars[0].d>1);assert.ok(r.cars[0].v>1);
 r.elapsed=321;R.step(r,.1,[0]);assert.equal(r.done,false);
 r.cars[0].d=track.length-.1;r.cars[0].v=12;r.cars[0].yaw=0;R.step(r,.1,[R.FLAG.gas]);assert.ok(r.done);assert.ok(r.cars[0].finish>320);
 assert.deepEqual(M.COURSES.map(c=>c.name),ids);assert.equal(R.tracks.length,count);
 const normal=R.create(8,[profile],false);normal.countdown=0;normal.elapsed=320;R.step(normal,.1,[0]);assert.ok(normal.done);
});

test('refined local road uses identical geometry in render and driving contact',()=>{
 const detail=JSON.parse(fs.readFileSync('build/preview/assets/road-detail.json','utf8'));
 const refined=N.createTrack(asset,detail,collision,materials);
 assert.equal(refined.length,track.length);
 assert.equal(detail.sectors.length,2);
 assert.ok(refined.detailProfileCount>50);
 for(const sector of detail.sectors){assert.ok(sector.changedProfiles>0);assert.equal(sector.verified,false);}
 for(const key of Object.keys(detail.profiles)){
  const i=Number(key),r=asset.rows[i],d=refined.distanceAtPlanar(r[0]);
  assert.equal(refined.columnsAt(i),25);
  for(let j=0;j<25;j++){
   const f=j/12-1,x=f<0?f*r[5]:f*r[6],p=refined.roadAt(d,x),v=refined.vertexAt(i,j,25);
   assert.ok(Math.abs(p.x-v[0])<1e-5&&Math.abs(p.z-v[2])<1e-5&&Math.abs(p.y+refined.elevationOrigin-v[1])<1e-5);
  }
  for(const x of [-r[5],0,r[6]])assert.ok(Math.abs(refined.roadAt(d,x).y-track.roadAt(d,x).y)<1e-5);
 }
 const malformed=structuredClone(detail),first=Object.keys(malformed.profiles)[0];malformed.profiles[first][0]+=1;
 assert.throws(()=>N.createTrack(asset,malformed),/Invalid detail profile/);
});

test('complete uninterrupted simulation lap on registered Nordschleife geometry',()=>{
 const detail=JSON.parse(fs.readFileSync('build/preview/assets/road-detail.json','utf8'));
 const refined=N.createTrack(asset,detail,collision,materials);
 const session=R.createDevelopmentRace(refined,profile),car=session.cars[0];
 session.countdown=0;car.bot=true;
 let previous=0,visited=0,offroad=0,frames=0;
 const visitedBins=new Set();
 // Run exactly the game simulation; do not jump forward or reset the car.
 while(!session.done&&session.elapsed<1799){
   R.step(session,.1,[0]);
   assert.ok([car.d,car.x,car.v,car.yaw,car.steering].every(Number.isFinite));
   assert.ok(car.d>=previous-1e-6,'Unexpected backwards movement');
   const d=Math.min(car.d,refined.length-.001),point=refined.roadAt(d,car.x);
   assert.ok([point.x,point.y,point.z].every(Number.isFinite));
   const bin=Math.floor(d/100);
   visitedBins.add(bin);
   if(R.surfaceAt(refined,d,car.x)!=='road')offroad++;
   previous=car.d;frames++;
 }
 visited=visitedBins.size;
 assert.ok(session.done&&car.finish>0,'Simulation must finish a complete lap');
 assert.equal(car.d,refined.length);
 assert.equal(visited,Math.ceil(refined.length/100));
 assert.ok(offroad/frames<.02,'Bot repeatedly leaves candidate asphalt');
 console.log('Full simulated lap',JSON.stringify({lengthM:refined.length,elapsedS:car.finish,visited100mBins:visited,offroadFrames:offroad,frames}));
});

test('ground contact samples actual triangle planes, seams and holes',async()=>{
 await import('../new-games/garage-republic-ground-contact.js');
 const {createHeightIndex}=globalThis.GarageRepublicGroundContact;
 const positions=new Float32Array([0,5,0,10,7,0,0,9,10,10,15,10]);
 const indices=new Uint16Array([0,2,1,1,2,3]);
 const sample=createHeightIndex(positions,indices);
 assert.equal(sample(0,0),5);
 assert.equal(sample(2.5,2.5),6.5);
 assert.equal(sample(5,5),8);
 assert.equal(sample(7.5,7.5),11.5);
 assert.equal(sample(10,10),15);
 assert.equal(sample(11,5),null);
 const hole=createHeightIndex(positions,new Uint16Array([0,2,1]));
 assert.equal(hole(8,8),null);
});

test('optional exhibition grid preserves valid vehicle profiles and completes a full five-car simulation',()=>{
 const session=R.createDevelopmentRace(track,profile,true);
 assert.equal(session.cars.length,5);assert.equal(session.online,false);
 assert.equal(session.cars.filter(c=>c.bot).length,4);
 for(const car of session.cars){
  assert.ok(M.validSpec(car.profile));
  assert.equal(car.profile.model,profile.model);
  assert.deepEqual(car.profile.upgrades,profile.upgrades);
 }
 assert.equal(new Set(session.cars.map(c=>c.d)).size,5);
 session.countdown=0;session.cars[0].bot=true;
 while(!session.done&&session.elapsed<1799){
  R.step(session,.2,[0]);
  for(const car of session.cars)assert.ok([car.d,car.x,car.v,car.yaw].every(Number.isFinite));
 }
 assert.ok(session.cars[0].finish>0);
 assert.equal(session.cars[0].d,track.length);
 assert.ok(R.verdict(session,0).place>=1&&R.verdict(session,0).place<=5);
 console.log('Exhibition simulation result',JSON.stringify(R.verdict(session,0)));
});

test('Nordschleife personal records are revision and model specific without changing career',()=>{
 const state=M.load(),before=JSON.stringify({cash:state.cash,results:state.results,races:state.races,cars:state.cars});
 const a='a'.repeat(64),b='b'.repeat(64);
 assert.equal(M.recordNordschleife(state,a,0,{time:100,slots:1,place:1}),false);
 assert.equal(M.recordNordschleife(state,a,0,{time:500,slots:1,place:2}),false);
 assert.equal(M.recordNordschleife(state,a,0,{time:500,slots:5,place:6}),false);
 assert.equal(M.recordNordschleife(state,'invalid',0,{time:500,slots:1,place:1}),false);
 for(const result of [{time:510.127,slots:1,place:1},{time:530,slots:1,place:1},{time:550,slots:5,place:3},{time:540,slots:5,place:1}]){
  assert.equal(M.recordNordschleife(state,a,0,result),true);
 }
 assert.equal(M.recordNordschleife(state,b,0,{time:600,slots:1,place:1}),true);
 assert.equal(M.recordNordschleife(state,a,1,{time:610,slots:1,place:1}),true);
 const loaded=M.load(JSON.parse(JSON.stringify(state)));
 assert.deepEqual(loaded.nordschleife[a][0],{solo:510.13,race:540,bestPlace:1,wins:1,finishes:2});
 assert.equal(loaded.nordschleife[b][0].solo,600);assert.equal(loaded.nordschleife[a][1].solo,610);
 assert.equal(JSON.stringify({cash:loaded.cash,results:loaded.results,races:loaded.races,cars:loaded.cars}),before);
});

test('mapped collision profiles retain a closed and usable gameplay corridor',()=>{
 assert.ok(collision.counts.leftMapped+collision.counts.rightMapped>0);
 assert.equal(track.collisionAt(0,-1).distance,track.collisionAt(track.length,-1).distance);
 assert.equal(track.collisionAt(0,1).distance,track.collisionAt(track.length,1).distance);
 for(let d=0;d<track.length;d+=3){
  for(const side of [-1,1]){
   const limit=track.collisionAt(d,side);
   assert.ok(Number.isFinite(limit.distance)&&limit.distance>=track.widthAt(d,side)+.148);
   assert.equal(R.barrier(track,d,side),limit.distance);
   assert.ok([0,1,2].includes(limit.source));
  }
 }
 const bad=structuredClone(collision);
 bad.rows[100][1]=0;
 assert.throws(()=>N.createTrack(asset,null,bad),/Invalid collision registration/);
 const carRace=R.createDevelopmentRace(track,profile);
 carRace.countdown=0;
 const car=carRace.cars[0];
 for(const side of [-1,1]){
  car.x=side*(R.barrier(track,car.d,side)+2);
  car.v=0;car.vx=0;car.yaw=0;
  R.step(carRace,.1,[0]);
  assert.ok(Math.abs(car.x)<R.barrier(track,car.d,side));
 }
 console.log('Collision coverage',JSON.stringify(collision.counts));
});

test('persistent shoulder material candidates affect only off-road handling',()=>{
 assert.ok(materials.counts.asphaltLike>0&&materials.counts.vegetationLike>0);
 let paved=0,grass=0,unknown=0;
 for(let i=0;i<track.sampleCount;i+=3){
  const d=track.distanceAtPlanar(asset.rows[i][0]);
  for(const side of [-1,1]){
   const w=track.widthAt(d,side);
   assert.equal(R.surfaceAt(track,d,side*(w-.01)),'road');
   for(let j=0;j<6;j++){
    const x=side*(w+.25+j*.5);
    const kind=track.shoulderMaterialAt(d,x);
    if(kind==='runoff'){paved++;assert.equal(R.surfaceAt(track,d,x),'runoff');}
    else if(kind==='grass'){grass++;assert.equal(R.surfaceAt(track,d,x),'grass');}
    else unknown++;
   }
  }
 }
 assert.ok(paved>0&&grass>0&&unknown>0);
 const bad=structuredClone(materials);bad.rows[10][1]=7;
 assert.throws(()=>N.createTrack(asset,null,collision,bad),/Invalid shoulder material registration/);
 console.log('Queried material coverage',JSON.stringify({paved,grass,unknown}));
});

test('career finale gates progression and preserves legacy course identities',()=>{
 const state=M.load(),before=JSON.stringify(state.results);
 assert.equal(M.nordschleifeEligible(state),false);
 assert.equal(M.settleNordschleifeFinal(state,state.selected,{slots:5,place:1,time:510}),0);
 assert.equal(JSON.stringify(state.results),before);
 for(const id of M.CAREER_ORDER)state.results[id].qualified=M.COURSES[id].required;
 assert.equal(M.nordschleifeEligible(state),false);
 state.cars.push({id:'car-11',model:11,color:0,wear:0,km:0,setup:'grip',parts:{tires:true,brakes:true,engine:true,chassis:true,aero:true}});
 state.selected='car-11';
 assert.equal(M.nordschleifeEligible(state),true);
 const cash=state.cash,legacy=JSON.stringify(state.results);
 assert.equal(M.settleNordschleifeFinal(state,state.selected,{slots:1,place:1,time:510}),0);
 assert.equal(M.settleNordschleifeFinal(state,state.selected,{slots:5,place:1,time:149}),0);
 assert.equal(M.settleNordschleifeFinal(state,state.selected,{slots:5,place:1,time:510}),M.NORDSCHLEIFE_FINAL.purse);
 assert.equal(state.cash,cash+M.NORDSCHLEIFE_FINAL.purse);
 assert.equal(state.nordschleifeFinal.wins,1);
 assert.equal(state.nordschleifeFinal.finishes,1);
 assert.equal(JSON.stringify(state.results),legacy);
 const loaded=M.load(JSON.parse(JSON.stringify(state)));
 assert.deepEqual(loaded.nordschleifeFinal,state.nordschleifeFinal);
 assert.equal(loaded.cars.find(c=>c.id===state.selected).wear,16);
 const race=R.createDevelopmentRace(track,M.spec(state.cars.at(-1)),true,true);
 assert.deepEqual(race.cars.slice(1).map(c=>c.profile.model),[11,12,11,13]);
 race.countdown=0;race.cars[0].bot=true;
 while(!race.done&&race.elapsed<1799)R.step(race,.2,[0]);
 assert.ok(race.cars[0].finish>0);
 console.log('Finale simulation',JSON.stringify(R.verdict(race,0)));
});

test('finale balance benchmark across eligible cars and equipment levels',()=>{
 const detail=JSON.parse(fs.readFileSync('build/preview/assets/road-detail.json','utf8'));
 const course=N.createTrack(asset,detail,collision,materials);
 const tiers=[['minimum',['tires','brakes','chassis','engine','aero']],['full',Object.keys(M.UPGRADES)]];
 const report=[];
 for(const model of [11,12,13])for(const [equipment,upgrades] of tiers){
  const spec={model,color:0,wear:0,setup:'grip',upgrades};
  const race=R.createDevelopmentRace(course,spec,true,true);
  race.countdown=0;race.cars[0].bot=true;
  let frames=0,offroad=0;
  while(!race.done&&race.elapsed<1799){
   R.step(race,.2,[0]);
   for(const c of race.cars)assert.ok([c.d,c.v,c.x,c.yaw].every(Number.isFinite));
   const car=race.cars[0];frames++;
   if(R.surfaceAt(course,car.d,car.x)!=='road')offroad++;
  }
  const result=R.verdict(race,0);
  assert.ok(result&&result.time>=150&&result.time<1800);
  report.push({model:M.MODELS[model].name,equipment,place:result.place,seconds:+result.time.toFixed(2),offroadFraction:+(offroad/frames).toFixed(4),
   rivals:R.order(race).filter(c=>c.id!==0).map(c=>({name:M.MODELS[c.profile.model].name,finish:c.finish?+c.finish.toFixed(2):null,remainingM:Math.round(course.length-c.d)}))});
 }
 console.log('Finale balance benchmark',JSON.stringify(report));
 fs.mkdirSync('build/screenshots',{recursive:true});
 fs.writeFileSync('build/screenshots/finale-balance.json',JSON.stringify({method:'AI surrogate for player; not a human handling or win-rate validation',report},null,2));
 assert.equal(report.length,6);
});

test('full-route detail preserves all original anchors and rejects unsupported profiles',()=>{
 const detail=JSON.parse(fs.readFileSync('build/preview/assets/road-detail.json','utf8'));
 const report=detail.fullRouteRefinement;
 assert.equal(report.examinedProfiles,track.sampleCount);
 assert.equal(report.verified,false);assert.equal(report.preservedAnchorCount,7);
 assert.ok(report.maxDeltaM<=.121);
 const original=JSON.parse(fs.readFileSync('build/local-road-detail.json','utf8'));
 for(const [key,h] of Object.entries(original.profiles))assert.deepEqual(detail.profiles[key],h);
 let added=0;
 for(const [key,h] of Object.entries(detail.profiles)){
  if(Object.hasOwn(original.profiles,key))continue;
  const r=asset.rows[Number(key)];
  assert.ok(r[14]>0&&r[15]===0);
  for(let j=0;j<7;j++)assert.ok(Math.abs(h[j*4]-r[7+j])<.0011);
  added++;
 }
 assert.equal(added,report.addedProfiles);
 assert.equal(N.createTrack(asset,detail,collision,materials).length,track.length);
 console.log('Full-route refinement coverage',JSON.stringify(report));
});

test('geometry audit covers every reference sample exactly once and links all named areas',()=>{
 const audit=JSON.parse(fs.readFileSync('build/preview/assets/curve-audit.json','utf8'));
 assert.equal(audit.sampleCount,track.sampleCount);
 assert.equal(audit.verifiedCount,0);
 assert.equal(audit.windows.length,Math.ceil(track.planarLength/100));
 assert.equal(audit.windows.reduce((sum,w)=>sum+w.sampleCount,0),track.sampleCount);
 assert.equal(audit.namedAreas.length,31);
 for(const [i,w] of audit.windows.entries()){
  assert.equal(w.startM,i*100);
  assert.ok(w.endM>w.startM&&w.endM<=w.startM+100+.001);
  assert.equal(w.verified,false);
  for(const [k,v] of Object.entries(w.reviewCounts))assert.ok(Number.isInteger(v)&&v>=0&&v<=w.sampleCount,k);
 }
 for(const area of audit.namedAreas)assert.ok(area.windowIndices.length&&area.windowIndices.every(i=>i>=0&&i<audit.windows.length));
});

test('two-player Nordschleife sessions replicate state after the legacy race limit',()=>{
 const cars=[profile,{model:13,color:3,wear:0,setup:'grip',upgrades:['engine','tires','brakes','aero','chassis']}];
 const host=R.createNordschleifeDuel(track,cars),guest=R.createNordschleifeDuel(track,cars);
 assert.equal(host.online,true);assert.equal(host.cars.length,2);
 assert.ok(host.cars.every(c=>!c.bot));assert.notEqual(host.cars[0].profile.model,host.cars[1].profile.model);
 assert.throws(()=>R.createNordschleifeDuel(track,cars,'drag'));
 host.countdown=0;host.elapsed=321;
 for(let i=0;i<30;i++)R.step(host,.1,[0,0]);
 assert.equal(host.done,false);
 const first=R.frame(host);assert.equal(R.receive(guest,first),true);
 assert.equal(guest.elapsed,first.elapsed/100);
 assert.equal(R.receive(guest,first),false);
 const invalid=structuredClone(first);invalid.seq++;invalid.elapsed=180003;
 assert.equal(R.receive(guest,invalid),false);
 const badPosition=structuredClone(first);badPosition.seq++;badPosition.cars[0][1]=1000;
 assert.equal(R.receive(guest,badPosition),false);
 const badFinish=structuredClone(first);badFinish.seq++;badFinish.cars[0][4]=1801;
 assert.equal(R.receive(guest,badFinish),false);
 // Explicitly test the result protocol after both participants finish;
 // these injected states are not a full multiplayer driving test.
 host.cars[0].d=track.length;host.cars[0].finish=500;
 host.cars[1].d=track.length;host.cars[1].finish=530;
 host.elapsed=530;R.step(host,.1,[0,0]);assert.ok(host.done);
 assert.ok(R.receive(guest,R.frame(host)));
 assert.deepEqual(R.verdict(guest,0),{place:1,time:500});
 assert.deepEqual(R.verdict(guest,1),{place:2,time:530});
 const legacy=R.create(8,cars,true);
 const legacyFrame=R.frame(legacy);legacyFrame.elapsed=32100;
 assert.equal(R.receive(legacy,legacyFrame),false);
});

test('rendering stations retain the full registered centerline and lap seam',()=>{
 const stations=track.stationsBetween(0,track.length);
 assert.equal(stations.length,track.sampleCount+1);
 assert.equal(stations[0],0);
 assert.equal(stations.at(-1),track.length);
 for(let i=0;i<stations.length-1;i++){
  const p=track.roadAt(stations[i],0),row=asset.rows[i];
  assert.ok(Math.hypot(p.x-row[1],p.z-row[2])<1e-5,'Centerline station '+i);
  assert.ok(Math.abs(p.y+track.elevationOrigin-row[10])<1e-5,'Elevation station '+i);
  assert.ok(stations[i+1]>stations[i]&&stations[i+1]-stations[i]<7);
 }
 for(const [from,to] of [[-25,35],[track.length-25,track.length+35]]){
  const window=track.stationsBetween(from,to);
  assert.equal(window[0],from);
  assert.equal(window.at(-1),to);
  assert.ok(window.some(d=>Math.abs(d-Math.round(d/track.length)*track.length)<1e-7));
  for(let i=1;i<window.length;i++)assert.ok(window[i]>window[i-1]&&window[i]-window[i-1]<7);
 }
});

test('native GP camera projects correctly oriented metric lanes across the entire Nordschleife',async()=>{
 for(const part of ['work','detail','car-render','art','scenery','road']){
  await import('../new-games/garage-republic-'+part+'.js');
 }
 const Road=globalThis.GarageRepublicRoad;
 const session=R.createDevelopmentRace(track,profile),car=session.cars[0];
 let count=0,minSeparation=Infinity,maxMetricError=0;
 for(let d=0;d<track.length;d+=25){
  car.d=d;car.x=0;car.yaw=0;car.v=30;
  const {project}=Road.space(session,car,'chase',{},1/60,false);
  const a=project(d+4,-1),b=project(d+4,1);
  assert.ok([a.x,b.x,a.z,b.z].every(Number.isFinite),'Projection at '+d);
  assert.ok(a.z>1.18&&b.z>1.18,'Road ahead must be in front of camera at '+d);
  assert.ok(a.x<b.x,'Inverted lateral projection at '+d);
  const left=track.roadAt(d+4,-1),right=track.roadAt(d+4,1);
  // Triangle interpolation across varying widths introduces centimetre-scale
  // deviations between cross sections, while registered vertices stay exact.
  const metricError=Math.abs(Math.hypot(right.x-left.x,right.z-left.z)-2);
  maxMetricError=Math.max(maxMetricError,metricError);
  assert.ok(metricError<.04,'Incorrect metric width at '+d+': '+metricError);
  minSeparation=Math.min(minSeparation,b.x-a.x);count++;
 }
 console.log('Native GP route projection',JSON.stringify({count,minSeparation,maxMetricError}));
});
