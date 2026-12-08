import assert from 'node:assert/strict';
import './new-games/garage-republic-model.js';
import './new-games/garage-republic-work.js';
import './new-games/garage-republic-race.js';
import './new-games/garage-republic-car-render.js';
globalThis.GarageRepublicArt={VW:960,VH:540};
await import('./new-games/garage-republic-road.js');

const M=globalThis.GarageRepublicModel,W=globalThis.GarageRepublicWork,R=globalThis.GarageRepublicRace;
const initial=M.load();
assert.equal(initial.cash,4000);
const existing=M.load({version:1,cash:2400,cars:[{model:0,parts:{tires:true},km:14.2,wear:4}],results:[{points:11,times:[12.82,13.43]}]});
assert.equal(existing.cash,2400);assert.equal(existing.cars[0].km,14.2);
assert.equal(M.unlocked(existing),1);assert.deepEqual(existing.results[0].legacyTimes,[12.82,13.43]);
const oldProgress=M.load({version:3,results:[{place:3,time:70},{place:3,time:80}]});
assert.equal(M.unlocked(oldProgress),2);
assert.equal(oldProgress.results[1].qualified,M.COURSES[1].required);
assert.equal(oldProgress.results[1].time,80);
const savedJob={version:2,job:{id:'tires',car:'car-0',step:18,price:1600}};
const old=M.load(savedJob);
assert.equal(old.job.revision,1);
assert.equal(W.plan('tires',old.job.revision)[old.job.step].corner,1);

assert(M.orderJob(initial,initial.cars[0],'tires'));
assert.equal(initial.job.revision,2);
assert.equal(initial.cash,2400);assert.equal(initial.cars[0].parts.tires,undefined);
assert.equal(M.orderJob(initial,initial.cars[0],'engine'),false);
initial.job.step=11;
assert.equal(M.load(JSON.parse(JSON.stringify(initial))).job.step,11);
assert.equal(M.closeJob(initial,false),true);assert.equal(initial.cash,4000);
assert.equal(M.closeJob(initial,true),false);
assert(M.orderJob(initial,initial.cars[0],'tires'));
assert(M.closeJob(initial,true));assert.equal(initial.cash,2400);assert(initial.cars[0].parts.tires);
for(const id of [...Object.keys(M.UPGRADES),'service','paint']){
  const plan=W.plan(id);
  const duration=plan.reduce((sum,p)=>sum+(p.seconds??.33),0);
  assert(plan.length>=9);
  if(['tires','brakes','chassis'].includes(id))assert(duration<85&&duration>35,id);
  for(const step of plan) {
    assert(Object.hasOwn(W.tools,step.tool));
    assert(W.accepts(step,step.at));
    if(step.to){
      assert(!W.transfer(step,step.to,0,0));
      assert(W.transfer(step,step.to,4,Math.hypot(step.to[0]-step.at[0],step.to[1]-step.at[1])));
    }
  }
}
const tires=W.plan('tires');
assert.equal(new Set(tires.map(s=>s.area)).size,4);
assert.equal(tires.length,54);
assert.equal(tires.filter(s=>s.tool==='impact').length,20);
assert.equal(tires.filter(s=>s.tool==='torque').length,20);
assert.equal(tires.filter(s=>s.visual==='bolt-kit').length,4);
assert.deepEqual(M.validCard(M.cardOf(initial,true)),M.cardOf(initial,true));
assert.equal(M.validCard({...M.cardOf(initial,true),m:M.MODELS.length}),null);
assert.equal(M.validCard({...M.cardOf(initial,true),open:'on'}),null);

function pursue(race,car,lane){
  const track=race.track, v=car.v;
  const speedK=Math.max(...[v*.18,v*.44,v*.79,v*1.03].map(d=>Math.abs(track.at(car.d+d).k)));
  const grip=car.stats.turn*(track.scene===2?.78:1);
  const targetV=Math.sqrt(8.15*grip/Math.max(.0005,speedK));
  const targetYaw=Math.atan2((lane-car.x)*1.62,Math.max(14,v))*.62;
  const motion=track.at(car.d).k*v + (targetYaw-car.yaw)*(v>22?2.45:3.2);
  return (v>targetV?R.FLAG.brake:R.FLAG.gas)|(motion>.028?R.FLAG.right:motion<-.028?R.FLAG.left:0);
}
const driver=i=>({model:i,color:i,wear:0,upgrades:[],setup:'balance'});
const opening=M.COURSES[0];
M.settle(initial,0,'car-0',{place:2,time:opening.limit-1});
assert.equal(initial.results[0].qualified,0,'Fast second place is not a win');
assert.equal(M.unlocked(initial),0);
const slowWinner=M.load();
assert(M.settle(slowWinner,0,'car-0',{place:1,time:opening.limit+30})>0);
assert.equal(M.unlocked(slowWinner),1,'A win counts regardless of the previous time target');
assert(M.COURSES.every(c=>c.target===1));
assert(M.CAREER_ORDER.every((id,i)=>!i||M.COURSES[id].purse>M.COURSES[M.CAREER_ORDER[i-1]].purse));
assert(M.MODELS[11].cost>100*opening.purse,'Early-race farming cannot cheaply buy the top car');
assert(M.MODELS[11].cost<=8*M.COURSES[7].purse,'Late-career purchases remain attainable');
const tenWins=M.load();
for(let i=0;i<10;i++)M.settle(tenWins,0,'car-0',{place:1,time:70});
assert(tenWins.cash<M.MODELS[3].cost);
assert.equal(M.load({version:4,cash:48000,cars:[{model:11,parts:{aero:true}}],results:[{place:2,qualified:1,time:60}]}).results[0].qualified,1,'Preserve already earned licenses');
assert(M.load({version:4,cars:[{model:11,parts:{aero:true}}]}).cars.some(c=>c.model===11&&c.parts.aero),'Existing ownership survives repricing');
for(let i=0;i<5;i++){
  const course=M.COURSES[i];
  const profile=driver(i);
  if(i>0)profile.upgrades=Object.keys(M.UPGRADES);
  let race;
  for(let heat=1;heat<=course.required;heat++){
    assert.equal(M.unlocked(initial),i);
    race=R.create(i,[profile]);
    for(let j=0;j<race.cars.length;j++)for(const peer of race.cars.slice(0,j)){
      const car=race.cars[j];
      if(car.d!==peer.d)continue;
      const clearance=(M.MODELS[car.profile.model].size[0]+M.MODELS[peer.profile.model].size[0])/2;
      assert(Math.abs(car.x-peer.x)>clearance,'Cars on the same row must have room between their bodies');
    }
    while(!race.done)R.step(race,.02,[pursue(race,race.cars[0],-.9)]);
    const result=R.verdict(race,0);
    assert(M.qualifies(course,result),`${race.track.name}: place ${result?.place}, time ${result?.time}`);
    assert(M.settle(initial,i,'car-0',result)>0);
    assert.equal(initial.results[i].qualified,heat);
  }
  if(i>=3){
    const first=race.track.at(0),last=race.track.at(race.track.length);
    assert(Math.hypot(first.x-last.x,first.z-last.z)<.01,'Circuit has to close');
  }else assert(race.track.turns.length>=4);
}
assert.equal(M.unlocked(initial),5);

const camera=globalThis.GarageRepublicRoad.camera;
const cameraRace=R.create(0,[driver(0)]);
const pilot=cameraRace.cars[0];
const rig={};
pilot.d=180;
const parked=camera(cameraRace.track,pilot,'chase',rig,1/60);
pilot.v=37;
pilot.steering=.16;
const first=camera(cameraRace.track,pilot,'chase',rig,1/60);
const settled=camera(cameraRace.track,pilot,'chase',rig,1);
assert(first.focal<parked.focal&&settled.focal<first.focal,'Field of view must widen smoothly');
assert.notEqual(first.x,parked.x,'Steering must move the chase camera laterally');
assert.notEqual(first.roll,parked.roll);
const hood=camera(cameraRace.track,pilot,'hood',rig,1/60);
assert.deepEqual(hood,{...camera(cameraRace.track,pilot,'hood'),view:'hood'});
const atSpeed=camera(cameraRace.track,pilot,'chase');
const steady=camera(cameraRace.track,pilot,'chase',undefined,undefined,true);
assert(steady.focal>atSpeed.focal);
assert.equal(steady.roll,0);

function contactStart(mode){
  const race=R.create(0,[driver(0),driver(0)],true,mode);
  race.countdown=0;
  Object.assign(race.cars[0],{d:100,x:0,v:30});
  Object.assign(race.cars[1],{d:103.80,x:0,v:12});
  return race;
}
const contactRace=contactStart('sprint'),ghostRace=contactStart('time');
for(const race of [contactRace,ghostRace])R.step(race,1/120,[R.FLAG.gas,0]);
const [pushing,pushed]=contactRace.cars;
assert(pushing.v<ghostRace.cars[0].v-5&&pushed.v>ghostRace.cars[1].v+5,'A rear impact must transfer speed');
assert(pushed.d-pushing.d>=M.MODELS[0].size[1]*.97);
assert(pushing.hit>0&&pushed.hit>0);
assert(ghostRace.cars.every(car=>car.hit===0),'Time duels are contact-free');
const replica=R.create(0,[driver(0),driver(0)],true);
assert(R.receive(replica,R.frame(contactRace)));
assert(replica.cars[0].hit>0&&replica.cars[1].hit>0);

const sideRace=contactStart('sprint');
Object.assign(sideRace.cars[1],{d:100,x:1.75,v:26});
sideRace.cars[0].yaw=.24;
R.step(sideRace,1/120,[R.FLAG.gas,R.FLAG.gas]);
assert(sideRace.cars[0].impactX<0&&sideRace.cars[1].impactX>0,'Sideswipes must push the cars apart');

const railRace=contactStart('sprint');
const wall=R.barrier(railRace.track,100,1);
Object.assign(railRace.cars[0],{x:wall-1.10,yaw:.32});
R.step(railRace,1/120,[R.FLAG.gas,0]);
assert(railRace.cars[0].x<wall-1.25&&railRace.cars[0].hit>0&&railRace.cars[0].v<27,'Contact uses the visible rail');
const pitRace=R.create(3,[driver(3),driver(3)],true);
pitRace.countdown=0;
Object.assign(pitRace.cars[0],{d:100,x:pitRace.track.width+2.7,v:15});
R.step(pitRace,1/120,[R.FLAG.gas,R.FLAG.gas]);
assert(pitRace.cars[0].x>pitRace.track.width+2.5);
assert(R.receive(R.create(3,[driver(3),driver(3)],true),R.frame(pitRace)));

const noTurn=R.create(0,[driver(0)]);
let edge=false;
while(noTurn.elapsed<16){
  R.step(noTurn,.02,[R.FLAG.gas]);
  if(Math.abs(noTurn.cars[0].x)>noTurn.track.width)edge=true;
}
assert(edge,'Acceleration without steering must leave the road on the opening curve');
R.step(noTurn,.1,[R.FLAG.recover]);
assert.equal(noTurn.cars[0].x,0);
assert.equal(noTurn.cars[0].v,0);

const profiles=[{...driver(0),color:3,wear:12,upgrades:['tires']},
 {...driver(3),color:2,setup:'grip',upgrades:['tires','turbo']}];
for(const mode of ['sprint','drag','time']){
  const host=R.create(3,profiles,true,mode), guest=R.create(3,profiles,true,mode);
  while(!host.done){
    const inputs=host.cars.map((car,i)=>mode==='drag'?
      R.FLAG.gas|(car.rpm>.88&&!car.shiftHeld?R.FLAG.shift:0):pursue(host,car,i?1.38:-1.38));
    R.step(host,.03,inputs);
    const packet=R.frame(host);
    assert(R.receive(guest,packet));
    assert.equal(R.receive(guest,packet),false);
  }
  assert.equal(guest.cars[0].profile.model,0);assert.equal(guest.cars[1].profile.model,3);
  assert.equal(R.verdict(guest,1).place,1);assert.equal(guest.done,true);
  if(mode==='drag'){assert.equal(host.track.length,402.336);assert(host.cars.every(car=>car.gear>1));}
}
console.log('Garage Republic: migration, qualification, chase camera, steering, collisions and online modes passed.');

const warehouse=M.load();
assert(M.buyKit(warehouse,'tires'));
assert.equal(warehouse.cash,2400);
assert.equal(warehouse.inventory.new.tires,1);
assert(M.orderJob(warehouse,warehouse.cars[0],'tires',undefined,true));
assert.equal(warehouse.cash,2400);
const tirePlan=W.plan('tires');
assert.equal(W.inventory(warehouse.job,tirePlan).stock.wheel,4);
warehouse.job.step=tirePlan.findIndex(x=>x.transfer==='old')+1;
const resumed=M.load(JSON.parse(JSON.stringify(warehouse)));
assert.equal(W.inventory(resumed.job,tirePlan).old.wheel,1);
assert(M.closeJob(resumed,false));
assert.equal(resumed.inventory.new.tires,1);
assert.equal(resumed.inventory.old.wheel,undefined);
assert(M.orderJob(resumed,resumed.cars[0],'tires',undefined,true));
assert(M.closeJob(resumed,true));
assert.equal(resumed.inventory.old.wheel,4);
assert.equal(resumed.cash,2400);
assert.equal(M.load(JSON.parse(JSON.stringify(resumed))).inventory.old.wheel,4);
for(const [id,count] of [['tires',4],['brakes',8],['chassis',4],['engine',2],['turbo',1],['cooling',1],['diff',1],['gearbox',1],['weight',1],['service',1]]){
  const plan=W.plan(id), inv=W.inventory({id,step:plan.length},plan);
  assert.equal(Object.values(inv.old).reduce((a,b)=>a+b,0),count,id);
  assert.equal(Object.keys(inv.stock).length,0,id);
  for(const step of plan.filter(p=>p.transfer))assert.deepEqual(step.transfer==='old'?step.to:step.at,step.transfer==='old'?W.OLD_SLOT:W.NEW_SLOT);
}
assert.equal(M.MODELS.length,14);
assert.equal(M.capacity({...warehouse,garage:2}),14);
for(let model=0;model<M.MODELS.length;model++)assert(M.validSpec({model,color:model%M.COLORS.length,wear:0,setup:'balance',upgrades:[]}));
console.log('Garage inventory: stock, reserved kits, cancellation, resume, salvage and new vehicles passed.');

assert.equal(M.COURSES.length,11);
assert.equal(M.load({version:4,results:M.COURSES.slice(0,5).map(c=>({qualified:c.required,place:1,time:40}))}).results[5].qualified,0);
for(let i=5;i<8;i++){
  const track=R.tracks[i],profile={...driver(i===6?9:8),upgrades:Object.keys(M.UPGRADES)};
  const race=R.create(i,[profile]);
  for(let d=0;d<=track.length;d+=4){const p=track.at(d);assert([p.x,p.y,p.z,p.heading,p.k].every(Number.isFinite));}
  while(!race.done)R.step(race,.02,[pursue(race,race.cars[0],-.9)]);
  const result=R.verdict(race,0);
  assert(M.qualifies(track,result),track.name+': '+JSON.stringify(result));
}
for(const speed of [8,25,55]){
  const sim=R.create(0,[driver(0),driver(0)],true,'time');
  sim.countdown=0;const car=sim.cars[0];Object.assign(car,{d:20,v:speed,x:0});
  R.step(sim,.12,[R.FLAG.right,0]);assert(car.steering>0);
  R.step(sim,.18,[R.FLAG.left,0]);assert(car.steering<0);
  R.step(sim,.20,[0,0]);assert(Math.abs(car.steering)<.04);
}
console.log('Eight tracks, career migration and responsive steering checks passed.');

for(const track of [...R.tracks,...R.dragTracks]){const map=R.courseMap(track);assert.equal(map.points.length,161);assert(map.points.every(p=>p.every(n=>Number.isFinite(n)&&n>=7.99&&n<=84.01)));assert.deepEqual(map.at(0),map.points[0]);assert.deepEqual(map.at(track.length),map.points.at(-1));}

assert.deepEqual(W.NEW_SLOT,[1020,120]);assert.deepEqual(W.OLD_SLOT,[1020,367]);
for(const id of Object.keys(M.UPGRADES))for(const p of W.plan(id).filter(p=>p.transfer))assert(p.transfer==='new'?p.at[0]>960:p.to[0]>960,'Inventory hit targets are in the dedicated HUD panel');

for(const [width,height,expected] of [[320,568,'narrow'],[360,800,'narrow'],[390,844,'narrow'],[600,960,'narrow'],[768,1024,'narrow'],[844,390,'wide'],[568,320,'wide'],[1024,768,'wide'],[1920,1080,'wide'],[2560,1440,'wide']]){
  const layout=W.jobLayout(width,height);assert.equal(layout.id,expected);
  const displayWidth=Math.min(width,layout.width),rect={left:11,top:21,width:displayWidth,height:displayWidth*layout.height/layout.width};
  for(const id of [...Object.keys(M.UPGRADES),'service','paint']){
    const original=W.plan(id),adapted=W.adaptPlan(original,layout);assert.equal(adapted.length,original.length);
    adapted.forEach((p,i)=>{
      for(const point of [p.at,p.to].filter(Boolean)){
        assert(point[0]>=0&&point[0]<=layout.width&&point[1]>=0&&point[1]<=layout.height);
        const mapped=W.jobPoint(layout,rect,rect.left+point[0]*rect.width/layout.width,rect.top+point[1]*rect.height/layout.height);
        assert(Math.hypot(mapped[0]-point[0],mapped[1]-point[1])<1e-8);
      }
      assert.equal(p.title,original[i].title);
      if(p.transfer==='new')assert.deepEqual(p.at,layout.newSlot);
      if(p.transfer==='old')assert.deepEqual(p.to,layout.oldSlot);
    });
  }
  assert(W.hitSlop(layout,displayWidth,'touch')>=0);assert.equal(W.hitSlop(layout,displayWidth,'mouse'),0);
}
console.log('Responsive workshop: ten viewport classes, target mapping and touch tolerance passed.');

for(const layout of [W.jobLayout(320,568),W.jobLayout(844,390)]){
 for(const type of ['new','old']){
  const cards=W.inventoryCards(layout,type,4);
  assert.equal(cards.length,4);assert.deepEqual([cards[0].x,cards[0].y],type==='new'?layout.newSlot:layout.oldSlot);
  for(const card of cards){assert(card.x-card.width/2>=0&&card.x+card.width/2<=layout.width);assert(card.y-card.height/2>=0&&card.y+card.height/2<=layout.height);}
  for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++)assert(Math.abs(cards[i].x-cards[j].x)>=cards[i].width||Math.abs(cards[i].y-cards[j].y)>=cards[i].height);
 }
}

const CR=globalThis.GarageRepublicCarRender;
assert.equal(new Set(M.MODELS.map(car=>car.visualId)).size,14);
const signatures=new Set();
for(const car of M.MODELS.filter(c=>!c.formula)){
  const v=CR.blueprint(car),[width,length,height]=car.size;
  assert(v.wheel>.27&&v.wheel<.39);
  assert((v.axles[1]-v.axles[0])/2>.53&&(v.axles[1]-v.axles[0])/2<.75);
  assert(v.ride>.06&&v.ride<(v.kind.startsWith('rally')?.28:.24));
  assert(v.window-v.taper>.30);
  assert(v.cabin.every((z,i)=>i===0||z>v.cabin[i-1]));
  signatures.add(JSON.stringify([v.width,v.hood,v.cabin,v.open,v.axles,v.front,v.rear,v.wing,v.spokes]));
  for(const parts of [[],['tires','brakes','aero']]){
    const groups=CR.build(car,parts);
    let bounds=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
    for(const [key,data] of groups){
      assert(data.length%30===0&&data.every(Number.isFinite),car.name+' '+key);
      for(let i=0;i<data.length;i+=10)for(let k=0;k<3;k++){bounds[k]=Math.min(bounds[k],data[i+k]);bounds[k+3]=Math.max(bounds[k+3],data[i+k]);}
    }
    assert(bounds[1]>=-.006,car.name+' intersects ground '+bounds);
    assert(bounds[4]<height*1.16,car.name+' excess height '+bounds);
    assert(bounds[3]-bounds[0]<width*1.18,car.name+' excess width '+bounds);
    assert(bounds[5]-bounds[2]<length*1.10,car.name+' excess length '+bounds);
    assert(groups.has('head')&&groups.has('tail')&&groups.has('glass'));
    const low=CR.previewMesh(M.MODELS.indexOf(car),parts);
    assert(low.length>180&&low.length<4500,car.name+' low LOD '+low.length);
    assert(low.every(face=>face.points.every(point=>point.every(Number.isFinite))));
  }
}
assert.equal(signatures.size,13);
assert.equal(CR.blueprint(M.MODELS[6]).open,true);
console.log('Twelve independent vehicle blueprints, full and fallback geometry, dimensions and upgrades passed.');

const handlingSignatures=new Set(),perf=[];
function solo(index,track=0,upgrades=[]){
  const profile={...driver(index),color:index%M.COLORS.length,upgrades},sim=R.create(track,[profile,profile],true,'time');
  sim.countdown=0;return sim;
}
for(let i=0;i<M.MODELS.length;i++){
  const p=M.MODELS[i].physics;
  handlingSignatures.add(JSON.stringify(p));
  assert(p.mass>=780&&p.mass<=2100&&p.cg>=.25&&p.cg<=.65);
  assert(p.wheelbase>2.3&&p.wheelbase<3.6);
  assert(p.gears.length>=5&&p.gears.length<=7&&p.gears.every((v,j)=>j===0||v>p.gears[j-1]));
  const sim=solo(i),car=sim.cars[0];let time100=0;
  while(sim.elapsed<12&&car.v<100/3.6){R.step(sim,.02,[R.FLAG.gas,0]);if(car.v>=100/3.6)time100=sim.elapsed;}
  assert(time100>1.5&&time100<12,M.MODELS[i].name+' acceleration');
  const braking=solo(i),b=braking.cars[0];Object.assign(b,{d:20,x:0,v:100/3.6});
  while(b.v>.1&&braking.elapsed<12)R.step(braking,.02,[R.FLAG.brake,0]);
  assert(b.v<.1&&b.d-20>17&&b.d-20<65,M.MODELS[i].name+' plausible stopping distance');
  const turn=solo(i),c=turn.cars[0];Object.assign(c,{d:20,x:0,v:19});
  R.step(turn,.14,[R.FLAG.gas|R.FLAG.right,0]);assert(c.steering>0&&c.roll<0&&Number.isFinite(c.slip));
  const stock=M.tune(driver(i),R.tracks[0]),tuned=M.tune({...driver(i),upgrades:['tires','chassis','weight','aero','diff','gearbox']},R.tracks[0]);
  assert(tuned.physics.mass<stock.physics.mass&&tuned.physics.cg<stock.physics.cg&&tuned.physics.aero>stock.physics.aero&&tuned.physics.shift<stock.physics.shift);
  perf.push({name:M.MODELS[i].name,time100,brakeDistance:b.d-20,steering:c.steering,yaw:c.yaw});
}
assert.equal(handlingSignatures.size,14);
assert(perf[11].time100<perf[0].time100);
assert(perf[6].steering>perf[11].steering,'Light roadster reacts faster than heavy hybrid at low speed');
const gravelRally=solo(9,2).cars[0],gravelHyper=solo(11,2).cars[0];
assert(R.dynamics(gravelRally,R.tracks[2],false,true,true,false).grip>R.dynamics(gravelHyper,R.tracks[2],false,true,true,false).grip);
const hyper=solo(11).cars[0];hyper.v=10;const lowAero=R.dynamics(hyper,R.tracks[0],false,false,true,false);hyper.v=70;
assert(R.dynamics(hyper,R.tracks[0],false,false,true,false).grip>lowAero.grip);
console.log('Individual powertrain, mass, steering, braking, aero and upgrade regression checks passed.',JSON.stringify(perf));

const CR2=globalThis.GarageRepublicCarRender;
for(const car of M.MODELS.filter(c=>!c.formula)){
 const v=CR2.blueprint(car);
 assert(typeof v.reference==='string'&&v.reference.length>8);
 assert(v.shoulder.length===9&&v.center.length===9);
 for(let i=0;i<=400;i++){
  const z=-1+i/200,p=CR2.bodyProfile(car,z);
  assert(p.shoulder>=p.bottom+.019,car.name+' wheel opening intersects shoulder '+z+' '+JSON.stringify(p));
  assert(p.center<=p.shoulder+.001,car.name+' deck over shoulder');
  if(i>0&&i<400){
   const a=CR2.bodyProfile(car,z-.005),b=CR2.bodyProfile(car,z+.005);
   assert(Math.abs(a.shoulder+b.shoulder-2*p.shoulder)<.003,car.name+' abrupt shoulder bulge');
  }
 }
 for(const axle of v.axles){
  const at=CR2.bodyProfile(car,axle);
  assert(at.bottom>=v.wheel*2+v.gap,car.name+' radial clearance');
  assert(at.shoulder-at.bottom<.23,car.name+' too much body above tyre');
 }
 for(const coarse of [true,false]){
  const stations=CR2.bodyStations(car,coarse);
  assert(stations.length>=33&&stations.every((z,j)=>j===0||z>stations[j-1]));
  for(const axle of v.axles)assert(stations.some(z=>Math.abs(z-axle)<.00001));
 }
}
assert.equal(CR2.blueprint(M.MODELS[2]).wing,'wrc');
assert.equal(CR2.blueprint(M.MODELS[9]).wing,'wrc');
console.log('Reference-based body silhouettes, independent shoulders, wheel clearance and rally kit passed.');

for(const car of M.MODELS.filter(c=>!c.formula)){
 const v=CR2.blueprint(car);
 assert(v.noseRound>=.10&&v.noseRound<=.28&&v.tailRound>=.09&&v.tailRound<=.26);
 assert(v.roofCrown>=.03&&v.roofCrown<=.09&&v.cabinBack>=.40&&v.cabinBack<=1);
 assert(v.windSweep>=.04&&v.windSweep<=.12);
}
assert.notEqual(CR2.blueprint(M.MODELS[2]).lampStyle,CR2.blueprint(M.MODELS[9]).lampStyle);
console.log('Rounded body corners, curved cockpit lofts and differentiated rally front profiles passed.');

for(const i of [2,9]){
 const car=M.MODELS[i],v=CR2.blueprint(car),p=car.physics;
 assert(v.ride>=.23&&v.gap>=.085&&v.rim<=.59);
 assert(v.track>=.89&&v.flare>=.08&&p.travel>=.16&&p.ride===v.ride);
 assert(Math.abs(car.size[0]*v.track-p.track)<.00001);
 for(const z of v.axles){const profile=CR2.bodyProfile(car,z);assert(profile.shoulder-profile.bottom>.04);}
 const angles=CR2.bodyLean({model:i},{roll:.15,pitch:.10});
 assert(angles[0]===.048&&angles[1]<0);
 const left=CR2.leanPoint([-1,.5,0],angles),right=CR2.leanPoint([1,.5,0],angles);
 assert(right[1]-left[1]>.08);
}
assert.notEqual(CR2.blueprint(M.MODELS[2]).kit,CR2.blueprint(M.MODELS[9]).kit);
console.log('Rally widebody, gravel clearance, tyre sidewalls, suspension and lean passed.');


const balancedResults=[];
function simpleDriver(track,model,braking){
 const profile=driver(model),sim=R.create(track,[profile,profile],true,'time');
 sim.countdown=0;const car=sim.cars[0];let outside=0,hits=0,maxX=0;
 while(!sim.done&&sim.elapsed<200&&!car.finish){
  const v=car.v,k=sim.track.at(car.d+Math.min(5,v*.10)).k;
  const targetYaw=Math.atan2(-car.x*1.15,Math.max(8,v));
  const error=k*v/Math.max(.65,1-k*car.x)+(targetYaw-car.yaw+car.slip)*4.8;
  const slow=braking&&v>R.cornerSpeed(car,sim.track)-2.5;
  R.step(sim,.025,[(slow?R.FLAG.brake:R.FLAG.gas)|(error>.035?R.FLAG.right:error<-.035?R.FLAG.left:0),0]);
  outside+=Number(Math.abs(car.x)>sim.track.width-.8);
  hits+=Number(car.hit>0);maxX=Math.max(maxX,Math.abs(car.x));
 }
 return {finished:car.finish>0,time:Math.round(car.finish*10)/10,outside,hits,maxX};
}
for(const [track,model] of [[0,0],[1,1],[2,2],[3,3],[4,4],[5,8],[6,9],[7,11]]){
 const safe=simpleDriver(track,model,true);
 assert(safe.finished,R.tracks[track].name+' finish with ordinary brake and direction inputs');
 assert.equal(safe.outside,0,R.tracks[track].name+' braking avoids running wide');
 assert.equal(safe.hits,0,R.tracks[track].name+' braking avoids collisions');
 balancedResults.push({track:R.tracks[track].name,...safe});
}
const careless=simpleDriver(2,2,false);
assert(careless.outside>0||careless.hits>0,'Full throttle is no longer sufficient on every corner');
function powerCorner(model,gas){
 const profile=driver(model),sim=R.create(0,[profile,profile],true,'time');
 sim.track={...sim.track,at:d=>({heading:d*.013,k:.013,x:0,z:d,y:0})};
 sim.countdown=0;const car=sim.cars[0];Object.assign(car,{x:0,v:30,steering:.065,yaw:0});
 for(let i=0;i<4;i++)R.step(sim,.1,[(gas?R.FLAG.gas:0)|R.FLAG.right,0]);
 return car;
}
const fwdCoast=powerCorner(0,false),fwdPower=powerCorner(0,true);
assert(fwdPower.yaw<fwdCoast.yaw&&fwdPower.x<fwdCoast.x,'Front drive washes wide under power');
const rwdCoast=powerCorner(1,false),rwdPower=powerCorner(1,true);
assert(rwdPower.yaw>rwdCoast.yaw&&rwdPower.slip>rwdCoast.slip,'Rear drive rotates and slides under power');
const dragAid=R.create(1,[driver(11),driver(11)],true,'drag');
assert.equal(R.cornerSpeed(dragAid.cars[0],dragAid.track),dragAid.cars[0].stats.speed);
console.log('Balanced cornering, brake-dependent skill and front/rear drive differences verified.',JSON.stringify({balancedResults,careless,fwdYaw:fwdPower.yaw-fwdCoast.yaw,rwdYaw:rwdPower.yaw-rwdCoast.yaw,rwdSlip:rwdPower.slip}));


function freeLine(k,input,seconds,initialX=0){
 const profile=driver(1),sim=R.create(0,[profile,profile],true,'time');
 sim.track={...sim.track,at:d=>({heading:d*k,k,x:0,z:d,y:0})};
 sim.countdown=0;const car=sim.cars[0];Object.assign(car,{x:initialX,v:24,yaw:0,steering:0});
 for(let i=0;i<Math.round(seconds*20);i++)R.step(sim,.05,[input,0]);
 return car;
}
for(const direction of [-1,1]){
 const input=direction>0?R.FLAG.right:R.FLAG.left;
 const straight=freeLine(0,input,1.3);
 assert(straight.x*direction>3.0,'Must change lanes freely on a straight');
 const inside=freeLine(.006*direction,input,2.7);
 assert(inside.x*direction>3.5,'Holding steering reaches a freely chosen inside line');
 const outside=freeLine(-.006*direction,input,1.3);
 assert(outside.x*direction>2,'Can choose outside of a corner');
 const fromEdge=freeLine(0,input,.45,2.8*direction);
 assert(fromEdge.x*direction>2.9,'No road-edge steering override');
}
console.log('Free steering: both straight directions, corner entry/apex and road edge verified.');

/* Workshop rendering contract: a fake canvas verifies every numeric drawing
   argument and all state transitions without requiring a GPU on CI. */
{
  const savedDocument=globalThis.document,drawStats={calls:0,canvas:0},signature={value:0,enabled:false};
  function record(key,args){
    drawStats.calls++;
    for(const arg of args){
      if(typeof arg==='number'&&!Number.isFinite(arg))throw Error('Invalid '+key+' '+arg);
      if(signature.enabled){
        if(typeof arg==='number')signature.value=(Math.imul(signature.value,31)+Math.round(arg*100))|0;
        else if(typeof arg==='string')for(const ch of arg)signature.value=(Math.imul(signature.value,31)+ch.charCodeAt(0))|0;
      }
    }
  }
  function mockContext(){
    const target={globalAlpha:1};
    return new Proxy(target,{
      set(o,k,v){record('property',[String(k),v]);o[k]=v;return true;},
      get(o,k){
        if(k in o)return o[k];
        if(k==='createLinearGradient'||k==='createRadialGradient')return (...args)=>{record(k,args);return {addColorStop(...stop){record('color stop',stop);}};};
        if(k==='measureText')return s=>({width:String(s).length*6});
        if(k==='createImageData'||k==='getImageData')return (x,y)=>({data:new Uint8ClampedArray(x*y*4)});
        if(k==='createPattern')return ()=>({});
        return (...args)=>{record(k,args);if(k==='ellipse'&&(args[2]<0||args[3]<0)||k==='arc'&&args[2]<0)throw Error('Negative radius '+k);};
      }
    });
  }
  globalThis.document={createElement(type){
    assert.equal(type,'canvas');drawStats.canvas++;const ctx=mockContext();
    return {width:0,height:0,getContext:t=>t==='2d'?ctx:null,toDataURL:()=>'data:image/png;base64,test'};
  }};
  try{
    await import('./new-games/garage-republic-detail.js');
    await import('./new-games/garage-republic-art.js');
    const A=globalThis.GarageRepublicArt,profile=driver(0);
    let rendered=0,transfers=0,variants=0;
    for(const id of Object.keys(M.PART_LABELS)){
      signature.enabled=true;
      signature.value=0;A.drawPart(mockContext(),id,false);const old=signature.value;
      signature.value=0;A.drawPart(mockContext(),id,true);
      assert.notEqual(signature.value,old,id+' needs distinct old/new drawing');
      signature.enabled=false;variants+=2;
      assert(W.partBenefits[id],id+' needs a documented benefit');
    }
    for(const layout of [W.jobLayout(1200,540),W.jobLayout(390,844)])for(const id of [...Object.keys(M.UPGRADES),'service','paint']){
      const plan=W.adaptPlan(W.plan(id),layout);
      for(let i=0;i<plan.length;i++){
        const stage=plan[i],job={id,step:i,revision:2,paint:1},bins=W.inventory(job,plan),c=mockContext();
        const initial=W.assemblyState(profile,job,plan,false);
        if(stage.transfer){
          const next=W.assemblyState(profile,{...job,step:i+1},plan,false);
          assert.equal(next.parts[stage.kitPart].present,stage.transfer==='new',id+' transfer '+i);
          if(stage.transfer==='new')assert(next.parts[stage.kitPart].fresh,id+' fresh '+i);
          else assert(!W.assemblyState(profile,job,plan,true).parts[stage.kitPart].present,id+' removal drag '+i);
          transfers++;
        }
        assert(W.sceneParts(stage).length>=4);
        for(const [pointer,inspectParts] of [[null,false],[stage.at,false],[null,true]]){
          const assembly=W.assemblyState(profile,job,plan,!!pointer&&stage.move==='drag');
          A.work(c,{profile,stage,drawWheel:assembly.drawWheel,boltsNow:assembly.boltsNow,assembly,pointer,progress:.4,job,inventory:W.supply(job,stage),bins,layout,inspectParts});rendered++;
        }
      }
    }
    const fitted=W.assemblyState({...profile,upgrades:['engine','turbo','cooling','chassis','brakes']},{id:'service',step:1,revision:2});
    for(const id of ['intake','hose','turbo','cooling','strut','rotor','pads'])assert(fitted.parts[id].present&&fitted.parts[id].fresh,'Earlier upgrades must remain visible: '+id);
    assert(rendered>=2000&&transfers>=100&&variants===32);
    console.log('Detailed workshop: '+variants+' distinct component variants, '+transfers+' transfers and '+rendered+' simulated render states passed.');
  }finally{if(savedDocument===undefined)delete globalThis.document;else globalThis.document=savedDocument;}
}

/* Geographic GP course: centreline, continuous terrain, career and online mode. */
{
 const gp=R.tracks[8],length=5148;
 assert.equal(gp.name,'Nürburgring GP');assert.equal(gp.length,length);
 assert(gp.circuit.length>=130&&gp.sampleCount>=3400);
 assert(Math.abs(gp.sourceLength-length)<15);
 assert.equal(gp.cornerMarkers.length,15);
 assert(gp.cornerMarkers.every((p,i)=>p.d>0&&p.d<length&&(!i||p.d>gp.cornerMarkers[i-1].d)));
 assert(Math.hypot(gp.at(0).x-gp.at(length).x,gp.at(0).z-gp.at(length).z)<1e-8);
 assert(Math.abs(R.roundAngle(gp.at(-.001).heading-gp.at(.001).heading))<.001);
 let distance=0,low=Infinity,high=-Infinity,grade=0;
 for(let i=0;i<length;i++){
   const p=gp.at(i),q=gp.at(i+1),width=R.widthAt(gp,i);
   assert([p.x,p.z,p.y,p.heading,p.k,width].every(Number.isFinite));
   assert(width>=5&&width<=12.5&&R.barrier(gp,i,1)>width);
   distance+=Math.hypot(q.x-p.x,q.z-p.z);
   low=Math.min(low,p.y);high=Math.max(high,p.y);grade=Math.max(grade,Math.abs(q.y-p.y));
   assert(Math.abs(p.k)<.15);
 }
 assert(Math.abs(distance-length)<.5);
 assert(Math.abs(high-low-55)<.01&&grade<.09);
 const previous=M.load({version:4,results:M.COURSES.slice(0,8).map(c=>({qualified:c.required,place:1,time:40}))});
 assert.equal(M.unlocked(previous),9);
 assert.equal(previous.results[8].qualified,0);
 for(const mode of ['sprint','time','drag']){
   const race=R.create(8,[driver(8),driver(11)],true,mode);
   assert.equal(race.track.length,mode==='drag'?402.336:5148);
   assert.equal(Boolean(race.track.geoReference),mode!=='drag');
   assert(R.receive(R.create(8,[driver(8),driver(11)],true,mode),R.frame(race)));
 }
 for(const online of [true,false]){
   const profile={...driver(8),upgrades:online?[]:Object.keys(M.UPGRADES)};
   const race=R.create(8,[profile,profile],online,'time');
   race.countdown=0;const car=race.cars[0];let outside=0,hits=0;
   while(!race.done&&!car.finish&&race.elapsed<200){
  const v=car.v,k=race.track.at(car.d+Math.min(5,v*.10)).k;
  const targetYaw=Math.atan2(-car.x*1.15,Math.max(8,v));
  const error=k*v/Math.max(.65,1-k*car.x)+(targetYaw-car.yaw+car.slip)*4.8;
  const slow=v>R.cornerSpeed(car,race.track)-2.5;
  R.step(race,.025,[(slow?R.FLAG.brake:R.FLAG.gas)|(error>.035?R.FLAG.right:error<-.035?R.FLAG.left:0),0]);
     outside+=Number(Math.abs(car.x)>R.widthAt(race.track,car.d)-.8);
     hits+=Number(car.hit>0);
   }
   assert(car.finish>0&&car.finish<160);
   assert.equal(outside,0);assert.equal(hits,0);
   if(!online)assert(M.qualifies(gp,R.verdict(race,0)));
 }
 console.log('Nürburgring GP: geographic lap, height and width profiles, legacy save unlock, all online modes and clean solo/duel runs verified.');
}

/* GP corridor: visual and collision geometry use the same metre-scale edges. */
{
 const gp=R.tracks[8];
 assert.equal(gp.runoffZones.length,30);
 let gravelSegments=0,kerbSegments=0;
 for(let d=0;d<gp.length;d+=2){
   for(const side of [-1,1]){
     const e=R.gpEdge(gp,d,side),n=R.gpEdge(gp,d+2,side);
     assert(Object.values(e).every(Number.isFinite));
     assert(e.road>0&&e.road+e.kerb<=e.asphalt&&e.asphalt<=e.gravel&&e.gravel<=e.grass);
     assert.equal(e.barrier,R.barrier(gp,d,side));
     assert.equal(R.surfaceAt(gp,d,side*e.road*.95),'road');
     if(e.kerb>.05){
       assert.equal(R.surfaceAt(gp,d,side*(e.road+e.kerb*.5)),'kerb');
       kerbSegments++;
     }
     if(e.asphalt-e.road-e.kerb>.04)assert.equal(R.surfaceAt(gp,d,side*(e.asphalt+e.road+e.kerb)*.5),'runoff');
     if(e.gravel-e.asphalt>.04){
       assert.equal(R.surfaceAt(gp,d,side*(e.gravel+e.asphalt)*.5),'gravel');
       gravelSegments++;
     }
     if(e.barrier-e.gravel>.04)assert.equal(R.surfaceAt(gp,d,side*(e.gravel+e.barrier)*.5),'grass');
     assert(Math.abs(e.barrier-n.barrier)<5,'No abrupt collision wall jump');
   }
 }
 assert(gravelSegments>800&&kerbSegments>1500);
 assert(R.gpEdge(gp,642,-1).barrier>R.gpEdge(gp,642,1).barrier+20);
 assert(R.gpEdge(gp,2476,-1).barrier>R.gpEdge(gp,2476,1).barrier+20);
 assert(R.gpEdge(gp,0,1).pit===1&&R.gpEdge(gp,0,-1).pit===0);
 assert.deepEqual(R.gpEdge(gp,0,1),R.gpEdge(gp,gp.length,1));
 const race=R.create(8,[driver(8)],false),car=race.cars[0],edge=R.gpEdge(gp,642,-1);
 car.d=642;
 const materialGrip=x=>{car.x=x;return R.dynamics(car,gp,false,false,true,false).grip};
 const roadGrip=materialGrip(0),runoffGrip=materialGrip(-(edge.road+edge.kerb+edge.asphalt)*.5),gravelGrip=materialGrip(-(edge.asphalt+edge.gravel)*.5);
 assert(roadGrip>runoffGrip&&runoffGrip>gravelGrip);
 console.log('GP corridor: asymmetric curbs, gravel and asphalt, continuous collision boundaries and surface-dependent physics verified.');
}

/* GP architecture uses stable world-space meshes and clears the race corridor. */
{
 const gp=R.tracks[8],Road=globalThis.GarageRepublicRoad,buildings=Road.gpArchitecture(gp);
 assert.equal(buildings.length,25);
 assert.deepEqual(buildings.map(b=>b.id),['pit-building','race-control','T3','T4','T4a','T11','T12','T12a','T5a','T5b','T6','T7','T8','T9','T10a','T10b','T13','T14','ring-boulevard','ring-arena','dorint-hotel','congress-hotel','historic-paddock','medical-centre','gp-paddock']);
 assert.equal(Road.gpArchitecture(gp),buildings);
 assert.equal(Road.gpArchitecture(R.tracks[0]).length,0);
 assert.equal(Road.gpArchitecture(R.create(8,[driver(8),driver(11)],true,'drag').track).length,0);
 const samples=Array.from({length:Math.ceil(gp.length/2)},(_,i)=>({d:i*2,...gp.at(i*2)}));
 let modules=0,faces=0;
 for(const building of buildings){
  assert(building.footprint.length===4&&building.chunks.length>0);
  assert(building.length>0&&building.depth>0&&building.height>0);
  const c=building.footprint;
  for(let i=0;i<=Math.ceil(building.length/4);i++)for(let j=0;j<=Math.ceil(building.depth/4);j++){
   const u=i/Math.ceil(building.length/4),v=j/Math.ceil(building.depth/4);
   const x=c[0][0]+u*(c[1][0]-c[0][0])+v*(c[3][0]-c[0][0]);
   const z=c[0][2]+u*(c[1][2]-c[0][2])+v*(c[3][2]-c[0][2]);
   let nearest=null,dist=Infinity;
   for(const p of samples){const q=(p.x-x)**2+(p.z-z)**2;if(q<dist){dist=q;nearest=p;}}
   const side=Math.sign((x-nearest.x)*Math.cos(nearest.heading)-(z-nearest.z)*Math.sin(nearest.heading));
   assert(Math.sqrt(dist)>R.barrier(gp,nearest.d,side)+1,'Building footprint must clear track corridor: '+building.id);
  }
  for(const chunk of building.chunks){
   modules++;assert(chunk.center.every(Number.isFinite)&&chunk.radius>0);
   for(const face of chunk.faces){
    faces++;assert(face.points.length>=3&&face.points.every(p=>p.length===3&&p.every(Number.isFinite)));
    assert(face.lod===0||face.lod===1||face.lod===2);
   }
  }
 }
 // Separating-axis test: no two building footprints intersect.
 for(let i=0;i<buildings.length;i++)for(let j=i+1;j<buildings.length;j++){
  const a=buildings[i].footprint.map(([x,y,z])=>[x,z]),b=buildings[j].footprint.map(([x,y,z])=>[x,z]);
  const separated=[a,b].some(p=>[0,1].some(n=>{
   const q=p[n],r=p[n+1],axis=[r[1]-q[1],q[0]-r[0]],dot=q=>q[0]*axis[0]+q[1]*axis[1];
   const x=a.map(dot),y=b.map(dot);
   return Math.max(...x)<=Math.min(...y)||Math.max(...y)<=Math.min(...x);
  }));
  assert(separated,'Overlapping GP buildings: '+buildings[i].id+' / '+buildings[j].id);
 }
 const paddock=buildings.find(b=>b.id==='gp-paddock');
 assert(paddock.chunks.length>=12&&paddock.chunks.some(c=>c.faces.length>150));
 assert(modules>=200&&faces>=58000);
 console.log('GP architecture: '+buildings.length+' distinct models, '+modules+' cached modules, '+faces+' finite world-space faces and clear race corridor verified.');
}

/* Direct steering: road geometry cannot steer the car or restore its heading. */
{
 const synthetic=(k,model=1)=>{const s=solo(model);s.track={...s.track,width:100,at:d=>({heading:d*k,k,x:0,z:d,y:0})};Object.assign(s.cars[0],{d:10,x:0,v:24,yaw:0,steering:0});return s;};
 for(const sign of [-1,1]){
  const mask=sign<0?R.FLAG.left:R.FLAG.right,opposite=sign<0?R.FLAG.right:R.FLAG.left;
  const s=synthetic(0),car=s.cars[0];
  R.step(s,.2,[mask,0]);R.step(s,.2,[0,0]);R.step(s,.2,[0,0]);
  const heading=car.yaw,x=car.x;
  assert(heading*sign>.02);
  for(let i=0;i<6;i++)R.step(s,.1,[0,0]);
  assert(Math.abs(car.yaw-heading)<.004,'Release must preserve world heading');
  assert((car.x-x)*sign>.4,'Car continues in the selected direction after release');
  R.step(s,.2,[opposite,0]);assert((car.yaw-heading)*sign<-.02,'Countersteer must immediately change heading');
  const bend=synthetic(sign*.004),b=bend.cars[0],initial=b.yaw+bend.track.at(b.d).heading;
  for(let i=0;i<10;i++)R.step(bend,.1,[0,0]);
  assert(Math.abs(R.roundAngle(b.yaw+bend.track.at(b.d).heading-initial))<1e-6,'No road tangent tracking');
 }
 const stock=i=>M.tune(driver(i),R.tracks[0]),entry=stock(0),hyper=stock(11),trackCar=stock(4);
 assert(R.apexSpeed(hyper,.006)>R.apexSpeed(entry,.006)*1.25);
 assert(R.apexSpeed(trackCar,.006)>R.apexSpeed(entry,.006)*1.20);
 assert(R.apexSpeed(hyper,.025)<R.apexSpeed(entry,.025)*1.25);
 assert(R.lateralLimit(hyper,70)<R.lateralLimit(hyper,0)*1.44);
 for(let i=0;i<M.MODELS.length;i++){
   const s=stock(i),k=.009,v=R.apexSpeed(s,k);
   if(v<s.speed-.001)assert(Math.abs(v*v*k-R.lateralLimit(s,v)*.86)<1e-7);
 }
 const upgraded=M.tune({...driver(3),upgrades:['aero']},R.tracks[0]);
 assert(R.apexSpeed(upgraded,.006)>R.apexSpeed(stock(3),.006));
 console.log('Direct steering: persistent world heading, countersteering and speed-dependent aero verified.');
}

/* GP environment: shared terrain mesh, parking areas and grade-separated roads. */
{
 const gp=R.tracks[8],Road=globalThis.GarageRepublicRoad,E=Road.gpEnvironment(gp);
 assert.equal(E,Road.gpEnvironment(gp));
 assert.equal(Road.gpEnvironment(R.tracks[0]),null);
 assert.equal(Road.gpEnvironment(R.create(8,[driver(8),driver(11)],true,'drag').track),null);
 assert.equal(E.lots.length,11);assert.equal(E.roads.length,5);
 assert.equal(E.terrain.length,89*101);assert.equal(E.spacing,24);
 const buildings=Road.gpArchitecture(gp);
 function inside(b,x,z){
  const a=b.footprint,dx=a[1][0]-a[0][0],dz=a[1][2]-a[0][2],ex=a[3][0]-a[0][0],ez=a[3][2]-a[0][2];
  const u=((x-a[0][0])*dx+(z-a[0][2])*dz)/(dx*dx+dz*dz),v=((x-a[0][0])*ex+(z-a[0][2])*ez)/(ex*ex+ez*ez);
  return u>0&&u<1&&v>0&&v<1;
 }
 let crossA=0,crossB=0;
 for(const road of E.roads)for(const row of road.rows){
  assert([row.x,row.y,row.z,row.distance,...row.normal].every(Number.isFinite));
  for(const offset of [-road.width/2,0,road.width/2]){
   const x=row.x+row.normal[0]*offset,z=row.z+row.normal[1]*offset,n=E.nearest(x,z);
   assert(!buildings.some(b=>inside(b,x,z)),'Road intersects a structure: '+road.id);
   if(n.distance<n.edge){
    assert(road.id==='B258'&&row.bridge,'Only the grade-separated road may cross the race corridor');
    assert(row.y-n.p.y>5.4,'Bridge deck must clear race corridor');
    if(n.p.d<2000)crossA++;else crossB++;
   }
  }
 }
 assert(crossA>0&&crossB>0);
 for(const lot of E.lots)for(let a=-lot.w/2;a<=lot.w/2;a+=4)for(let b=-lot.h/2;b<=lot.h/2;b+=4){
  const x=lot.x+a,z=lot.z+b,n=E.nearest(x,z);
  assert(n.distance>n.edge+2&&!buildings.some(b=>inside(b,x,z)),'Parking surface overlaps track/building');
 }
 for(const chunks of [E.terrain,E.ground,E.elevated])for(const chunk of chunks){
  assert(chunk.center.every(Number.isFinite)&&chunk.radius>0);
  assert(chunk.faces.every(f=>f.points.length>=3&&f.points.every(p=>p.length===3&&p.every(Number.isFinite))));
 }
 for(let d=0;d<gp.length;d+=17){
  const p=gp.at(d);
  assert(Math.abs(E.height(p.x,p.z)-p.y)<1.0,'Terrain must align with the existing race elevation');
 }
 console.log('GP environment: '+E.terrain.length+' connected cells, '+E.lots.length+' parking areas, '+E.roads.length+' roads and two grade-separated crossings verified.');
}

/* GP vegetation is fixed in world coordinates, cleared of infrastructure
   and rooted in the rendered terrain rather than a separate height model. */
{
 const gp=R.tracks[8],Road=globalThis.GarageRepublicRoad,E=Road.gpEnvironment(gp),V=E.vegetation;
 assert.equal(V.woodlands.length,12);assert.equal(V.meadows.length,6);
 assert(V.trees.length>8000&&V.trees.length<12000);
 assert(V.shrubs.length>300&&V.shrubs.length<1500);
 assert(V.cells.size>400&&V.cellSize===64);
 assert.equal([...V.cells.values()].reduce((s,c)=>s+c.length,0),V.trees.length+V.shrubs.length);
 const points=new Set(),zones=new Set(),types=new Set();
 for(const p of [...V.trees,...V.shrubs]){
  assert([p.x,p.y,p.z,p.h,p.r,p.variant].every(Number.isFinite));
  assert(p.r>0&&p.h>0&&p.variant>=0&&p.variant<8);
  assert(V.clearance(p.x,p.z)>=p.r+.79);
  assert(Math.abs(E.groundHeight(p.x,p.z)-p.y)<1e-8);
  const key=p.x+':'+p.z;assert(!points.has(key));points.add(key);
  const cell=V.cells.get(Math.floor(p.x/64)+':'+Math.floor(p.z/64));assert(cell.includes(p));
  zones.add(p.zone);types.add(p.kind);
 }
 assert.equal(types.size,3);assert.equal(zones.size,14);
 assert.equal(Road.gpEnvironment(gp).vegetation,V);
 console.log('GP vegetation: '+V.trees.length+' fixed trees, '+V.shrubs.length+' shrubs, '+V.cells.size+' spatial cells and infrastructure clearance verified.');
}

/* GP circuit furniture: game timing, stable geometry and clear race surface. */
{
 const gp=R.tracks[8],Road=globalThis.GarageRepublicRoad,F=Road.gpFurniture(gp);
 assert.equal(F,Road.gpFurniture(gp));
 assert.equal(Road.gpFurniture(R.tracks[0]),null);
 assert.equal(Road.gpFurniture(R.create(8,[driver(8),driver(11)],true,'drag').track),null);
 assert.equal(Road.gpStartSignal(3,0),'red');
 assert.equal(Road.gpStartSignal(.001,0),'red');
 assert.equal(Road.gpStartSignal(0,0),'green');
 assert.equal(Road.gpStartSignal(0,5),'off');
 const counts={},ids=new Set(),env=Road.gpEnvironment(gp);
 for(const o of F.objects){
  assert(!ids.has(o.id));ids.add(o.id);counts[o.kind]=(counts[o.kind]||0)+1;
  assert([o.d,o.side,o.radius,o.height,...o.center].every(Number.isFinite));
  assert(o.faces.length>0&&o.faces.every(f=>f.points.length>=3&&f.points.every(p=>p.length===3&&p.every(Number.isFinite))));
  assert(o.labels.every(l=>l.point.every(Number.isFinite)&&l.size>0));
  assert(o.signals.every(l=>l.point.every(Number.isFinite)&&l.r>0));
  if(o.kind!=='gantry'){
    assert(Math.abs(o.side)>R.barrier(gp,o.d,Math.sign(o.side)));
    // All non-bridge objects remain outside the asphalt even where a
    // different section of the GP course passes close to the anchor.
    for(const f of o.faces.filter(f=>f.lod===0))for(const [x,y,z] of f.points){
      const n=env.nearest(x,z);
      assert(n.distance>R.widthAt(gp,n.p.d)+.8,'Furniture intrudes on asphalt: '+o.id);
    }
  }
  if(o.kind==='board')assert([50,100,150,200].includes(o.number)&&o.corner-o.d===o.number);
  if(o.kind==='marshal')assert(env.vegetation.clearance(o.center[0],o.center[2])>o.radius);
 }
 const gantry=F.objects.find(o=>o.kind==='gantry');
 assert(gantry.clearance>4.8&&gantry.span[0]<-R.barrier(gp,gantry.d,-1)&&gantry.span[1]>R.gpEdge(gp,gantry.d,1).pitOuter);
 assert.equal(gantry.signals.filter(l=>l.kind==='red').length,3);
 assert.equal(gantry.signals.filter(l=>l.kind==='green').length,3);
 assert.equal(counts.board,33);assert(counts.marshal>=12&&counts.tyres>=300);
 assert.equal(counts.panel,9);assert.equal(counts.light,9);assert.equal(counts['pit-signal'],2);
 console.log('GP furniture: '+F.objects.length+' fixed objects, race countdown signal and clear asphalt verified.');
}

/* Spatial queries match full scans, including large and boundary chunks. */
{
 const gp=R.tracks[8],Road=globalThis.GarageRepublicRoad,E=Road.gpEnvironment(gp);
 assert.equal(E.distantRoad.length,Math.ceil(gp.length/12));
 assert.equal(E.distantRoad[0].d,0);
 assert.equal(E.distantRoad.at(-1).next,gp.length);
 for(let i=0;i<E.distantRoad.length;i++){
  const p=E.distantRoad[i];
  assert(p.next>p.d&&p.faces.length>=5&&p.center.every(Number.isFinite));
  assert(p.faces.every(f=>f.points.every(v=>v.every(Number.isFinite))));
  if(i)assert.equal(p.d,E.distantRoad[i-1].next);
 }
 for(const chunks of [E.terrain,E.ground,E.elevated,E.distantRoad]){
  for(let at=0;at<gp.length;at+=157){
   const {x,z}=gp.at(at),range=at%2?340:680;
   const expected=chunks.filter(o=>Math.abs(o.center[0]-x)<=range+o.radius&&Math.abs(o.center[2]-z)<=range+o.radius);
   const found=Road.gpNearby(chunks,x,z,range),set=new Set(found);
   assert.equal(set.size,found.length);
   assert.equal(found.length,expected.length);
   assert(expected.every(o=>set.has(o)));
  }
 }
 for(const at of [-20,0,20,1300,2450,5000,5148,5200]){
  const start=Math.floor((at-24)/12)*12,end=Math.ceil((at+420)/12)*12;
  const remote=E.distantRoad.filter(o=>Road.gpRemoteSection(o,gp.length,start,end));
  assert(remote.length>0&&remote.length<E.distantRoad.length);
  for(const o of remote)for(const shift of [-gp.length,0,gp.length,2*gp.length])
    assert(o.next+shift<=start||o.d+shift>=end);
  assert.equal(remote.length*12+(end-start),gp.length);
 }
 console.log('GP renderer: '+E.distantRoad.length+' whole-lap sections, gap-free wrap-aware exclusion and conservative spatial queries verified.');
}

/* Continuous closed elevation interpolation: exact anchors, no invented extrema,
   continuous grade at each point, and nonzero grade on long slopes. */
{
 const gp=R.tracks[8],rows=gp.elevationProfile,vertical=R.makeElevationProfile(rows,gp.length);
 assert.equal(gp.elevationSource.status,'estimated');
 assert.equal(gp.heightAt(0),gp.heightAt(gp.length));
 let nonzero=0,maxGrade=0;
 for(let i=0;i<rows.length-1;i++){
   const [d,y]=rows[i],[next,z]=rows[i+1];
   assert(Math.abs(gp.heightAt(d)-y)<1e-8);
   assert(Math.abs(gp.gradeAt(d-.001)-gp.gradeAt(d+.001))<.00002);
   if(Math.abs(gp.gradeAt(d))>.005)nonzero++;
   for(let j=0;j<=20;j++){
     const x=d+(next-d)*j/20,h=vertical.at(x),g=vertical.gradeAt(x);
     assert(h>=Math.min(y,z)-1e-8&&h<=Math.max(y,z)+1e-8);
     assert(Math.abs(g-(vertical.at(x+.001)-vertical.at(x-.001))/.002)<.00002);
     maxGrade=Math.max(maxGrade,Math.abs(g));
   }
 }
 assert(nonzero>=15&&maxGrade<.09);
 assert(Math.abs(gp.gradeAt(0)-gp.gradeAt(gp.length))<1e-12);
 console.log('GP elevation: '+rows.length+' preserved anchors; '+nonzero+' continuous nonzero knot gradients; peak grade '+(maxGrade*100).toFixed(2)+'%.');
}

/* GP daylight: stable face shading, monotonic distance haze, alpha preservation,
   and finite ground-contact shadow geometry. */
{
 const Road=globalThis.GarageRepublicRoad,gp=R.tracks[8],env=Road.gpEnvironment(gp);
 const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const distance=s=>Math.hypot(...rgb(s).map((v,i)=>v-[184,201,198][i]));
 for(const color of ['#555b5d','#eee9d9','#3a573c','#afac9d80']){
   let last=Infinity;
   for(let d=0;d<=700;d+=25){
     const result=Road.gpTone(color,d,1);
     assert(/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(result));
     assert(result.slice(7)===color.slice(7));
     assert(distance(result)<=last+.001);last=distance(result);
   }
 }
 assert.equal(Road.gpTone('#555b5d',0,1),'#555b5d');
 const roof={points:[[0,1,0],[1,1,0],[1,1,1]]},wall={points:[[0,0,0],[1,0,0],[1,1,0]]};
 assert(Road.gpLight(roof)>Road.gpLight(wall));
 assert.equal(Road.gpLight(wall),Road.gpLight({points:[...wall.points].reverse()}));
 assert(env.buildingShadows.length>=20&&env.buildingShadows.length<26);
 for(const chunk of env.buildingShadows){
   assert(chunk.center.every(Number.isFinite)&&chunk.radius>0);
   for(const f of chunk.faces)for(const [x,y,z] of f.points)assert(Math.abs(y-env.groundHeight(x,z)-.04)<1e-8);
 }
 console.log('GP daylight: distance haze, material face contrast and grounded architecture shadows verified.');
}

/* GP render LODs preserve all fine geometry, coarse terrain boundary vertices,
   and stable transitions without selecting fine and coarse simultaneously. */
{
 const Road=globalThis.GarageRepublicRoad,gp=R.tracks[8],E=Road.gpEnvironment(gp);
 assert(E.terrainFar.length>50);
 const claimed=new Set();
 for(const coarse of E.terrainFar){
   assert(coarse.faces.length===16&&coarse.fine.length===16&&coarse.border.length===16);
   assert(coarse.maxError<=1.1);
   const xs=coarse.border.map(p=>p[0]),zs=coarse.border.map(p=>p[2]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
   const overlaps=(a,b,c,d)=>x0<=c&&x1>=a&&z0<=d&&z1>=b;
   assert(E.lots.every(p=>!overlaps(p.x-p.w/2-4,p.z-p.h/2-4,p.x+p.w/2+4,p.z+p.h/2+4)));
   assert(Road.gpArchitecture(gp).every(b=>{
      const xs=b.footprint.map(p=>p[0]),zs=b.footprint.map(p=>p[2]);
      return !overlaps(Math.min(...xs)-4,Math.min(...zs)-4,Math.max(...xs)+4,Math.max(...zs)+4);
   }));
   assert(E.roads.every(r=>r.points.slice(1).every((b,k)=>{
     const a=r.points[k],m=r.width/2+4;
     return !overlaps(Math.min(a[0],b[0])-m,Math.min(a[1],b[1])-m,Math.max(a[0],b[0])+m,Math.max(a[1],b[1])+m);
   })));
   assert(coarse.border.every(p=>coarse.faces.some(f=>f.points.includes(p))));
   for(const cell of coarse.fine){assert(cell.coarse===coarse&&!claimed.has(cell));claimed.add(cell);}
   const p={x:coarse.center[0],z:coarse.center[2]};
   assert(!Road.gpTerrainCoarse(coarse,p));
   assert(Road.gpTerrainCoarse(coarse,{x:p.x+1000,z:p.z}));
 }
 let full=0,far=0;
 for(const building of Road.gpArchitecture(gp))for(const chunk of building.chunks){
   assert(Road.gpFaces(chunk,2)===chunk.faces);
   assert(Road.gpFaces(chunk,0).every(f=>f.lod===0));
   assert(Road.gpFaces(chunk,1).every(f=>f.lod<=1));
   assert(Road.gpFaces(chunk,1)===Road.gpFaces(chunk,1));
   if(chunk.farFaces){
     const n=Road.gpFaces(chunk,0).length;
     assert(chunk.farFaces.length<n);
     assert(chunk.farFaces.every(f=>f.points.every(p=>p.every(Number.isFinite))));
     full+=n;far+=chunk.farFaces.length;
   }
 }
 assert(full>0&&far<full*.75);
 console.log('GP performance: '+E.terrainFar.length+' seam-preserving terrain blocks; far grandstand faces '+full+' -> '+far+'.');
}

/* Adaptive GP quality: independent visual controls, hysteresis, no reaction
   to isolated spikes or hidden-tab frame gaps. */
{
 const Road=globalThis.GarageRepublicRoad;
 const high=Road.gpQuality('high'),mid=Road.gpQuality('balanced'),low=Road.gpQuality('low');
 assert.equal(Road.gpQuality('unknown'),high);
 assert.equal(Road.gpQuality('__proto__'),high);
 assert.equal(Road.gpQualityController('unknown').level,'high');
 assert(high.scale>mid.scale&&mid.scale>low.scale);
 for(const key of ['archNear','archMid','detail','terrain','trees','thin','scrub','shadows','buildingShadows','speckle'])
   assert(high[key]>mid[key]&&mid[key]>low[key],key);
 const auto=Road.gpQualityController();
 assert.equal(auto.level,'high');
 for(let i=0;i<180;i++)auto.sample(4,16.67);
 auto.sample(80,90);
 for(let i=0;i<80;i++)auto.sample(5,16.67);
 assert.equal(auto.level,'high');
 for(let i=0;i<100;i++)auto.sample(30,34);
 assert.equal(auto.level,'low');
 for(let i=0;i<120;i++)auto.sample(4,16.67);
 assert.equal(auto.level,'low');
 auto.sample(2500,3000);
 assert.equal(auto.level,'low');
 for(let i=0;i<550;i++)auto.sample(4,16.67);
 assert.equal(auto.level,'balanced');
 for(let i=0;i<550;i++)auto.sample(4,16.67);
 assert.equal(auto.level,'high');
 const slow=Road.gpQualityController();
 for(let i=0;i<360;i++)slow.sample(4,33.33);
 assert.equal(slow.level,'high','A low-refresh display alone does not force low quality');
 const gp=R.tracks[8],E=Road.gpEnvironment(gp);
 for(const chunk of E.terrainFar){
   const pose={x:chunk.center[0]+chunk.radius+200,z:chunk.center[2]};
   assert(!Road.gpTerrainCoarse(chunk,pose,high)&&Road.gpTerrainCoarse(chunk,pose,low));
 }
 console.log('GP adaptive quality: three render profiles, sustained-load downgrade, slow recovery and suspension handling verified.');
}

/* GP geometry is fixed in world coordinates, not in camera-relative steps. */
{
  const Road=globalThis.GarageRepublicRoad;
  for(const chase of [true,false])for(let d=-25;d<5160;d+=7.1){
    const a=Road.gpRoadDistances(d,chase),b=Road.gpRoadDistances(d+.7,chase);
    assert(a[0]%12===0&&a.at(-1)%12===0);
    assert(a[0]<=d-(chase?24:12)&&a.at(-1)>=d+414);
    assert(a.slice(1).every((p,i)=>p-a[i]===3));
    const overlap=a.filter(x=>x>=b[0]&&x<=b.at(-1));
    assert.deepEqual(overlap,b.filter(x=>x>=a[0]&&x<=a.at(-1)));
  }
  const a={x:2,y:4,z:-1},b={x:6,y:8,z:3};
  const clipped=Road.gpClipSegment(a,b);
  assert(clipped&&clipped[0].z===1.18&&clipped[1]===b);
  const reversed=Road.gpClipSegment(b,a);assert(reversed[0]===b&&reversed[1].z===clipped[0].z&&Math.abs(reversed[1].x-clipped[0].x)<1e-10&&Math.abs(reversed[1].y-clipped[0].y)<1e-10);
  assert.equal(Road.gpClipSegment(a,{...a,z:0}),null);
  assert(Road.gpClipSegment({x:1,y:2,z:5},b).every(p=>Number.isFinite(p.z)));
  console.log('GP rendering: stable 3 m road lattice, shared remote boundaries and near-plane rail clipping verified.');
}

/* GP road and scenery now share one depth order, even at near-plane crossings. */
{
  const Road=globalThis.GarageRepublicRoad;
  const p={dx:0,dy:1,z:-1,nx:1,dz:0},q={dx:0,dy:1,z:5,nx:1,dz:0};
  assert(Math.abs(Road.gpSurfaceDepth(p,q,-2,2,-2,2)-3.09)<1e-10);
  assert.equal(Road.gpSurfaceDepth(p,p,-2,2,-2,2),null);
  const drawn=[],audit={counts:{},invalid:0};
  const items=[['road',10],['vegetation',40],['architecture',5],['remote-road',20],['furniture',10],['margin',30]];
  Road.gpPaintLayers(null,items.map(([kind,depth])=>({kind,depth,paint:()=>drawn.push(kind)})),audit);
  assert.deepEqual(drawn,['vegetation','margin','remote-road','road','furniture','architecture']);
  assert.equal(audit.invalid,0);assert.equal(audit.counts.road,1);
  console.log('GP shared depth queue: clipped road depth, distant scenery occlusion and equal-depth markings verified.');
}

/* Late-career pace is tied to opponent cars/upgrades, not player wealth. */
{
  const upgrades=Object.keys(M.UPGRADES);
  const a=R.create(8,[driver(0)]),b=R.create(8,[{...driver(11),upgrades}]);
  assert.deepEqual(a.cars.slice(1).map(c=>c.profile),b.cars.slice(1).map(c=>c.profile));
  assert(a.cars.slice(1).every(c=>c.profile.upgrades.length>=6&&c.stats.speed>=80));
  assert(R.create(0,[driver(0)]).cars.slice(1).every(c=>c.profile.upgrades.length===0));
  for(let index=0;index<M.COURSES.length;index++){
    assert.equal(R.create(index,[driver(0)]).cars.filter(c=>c.bot).length,4);
    assert.equal(R.create(index,[driver(0),driver(0)],true,'sprint').track.name,M.COURSES[index].name);
  }
  const run=(model,parts)=>{
    const sim=R.create(8,[{...driver(model),upgrades:parts}]);
    sim.countdown=0;const car=sim.cars[0];
    while(!sim.done&&sim.elapsed<200){
      const v=car.v,k=sim.track.at(car.d+Math.min(5,v*.10)).k,targetYaw=Math.atan2(-car.x*1.15,Math.max(8,v));
      const error=k*v/Math.max(.65,1-k*car.x)+(targetYaw-car.yaw+car.slip)*4.8;
      R.step(sim,.05,[(v>R.cornerSpeed(car,sim.track)-2.5?R.FLAG.brake:R.FLAG.gas)|(error>.035?R.FLAG.right:error<-.035?R.FLAG.left:0)]);
    }
    return {result:R.verdict(sim,0),gap:sim.track.length-Math.max(...sim.cars.slice(1).map(c=>c.d))};
  };
  const stock=run(8,[]),tuned=run(8,upgrades),best=run(11,upgrades);
  assert(stock.result&&stock.result.place>2,'Stock GP car should need upgrades');
  assert(M.qualifies(M.COURSES[8],tuned.result),'A well-driven upgraded Aethon can qualify');
  assert(M.qualifies(M.COURSES[8],best.result)&&best.gap<300,'The best upgraded car can win without a runaway lead');
  console.log('Late GP balance',JSON.stringify({stock,tuned,best}));
}
/* Low-speed traction from rest, on flat and uphill loose ground. */
{
  const rootTrack=R.tracks[8],edge=R.gpEdge(rootTrack,2476,-1);
  for(const [index,at,offset,material] of [[8,2476,-(edge.asphalt+edge.gravel)/2,'gravel'],[8,2476,-(edge.gravel+edge.barrier)/2,'grass'],[6,100,R.tracks[6].width+2,'sand'],[0,100,R.tracks[0].width+1.5,'shoulder']]){
    for(const slope of [0,.08]){
      const sim=R.create(index,[driver(0),driver(0)],true,'time');
      const orig=sim.track;
      // Preserve the actual cross-section, but use a straight test fixture
      // so steering cannot mask a zero-traction regression.
      const fixed=orig.geoReference?{...orig,widthAt:()=>R.widthAt(orig,at),runoffZones:orig.runoffZones}:orig;
      sim.track={...fixed,at:d=>({x:0,z:d,y:(d-at)*slope,heading:0,k:0}),gradeAt:()=>slope};
      sim.countdown=0;const car=sim.cars[0];
      Object.assign(car,{d:at,x:offset,v:0,yaw:0});
      const start=car.d;
      for(let i=0;i<200;i++)R.step(sim,.05,[R.FLAG.gas,0]);
      assert(car.d>start+12&&car.v>1.5,material+' must be drivable from rest, slope '+slope+' v='+car.v);
      assert(car.v<23,material+' must remain slower than asphalt');
    }
  }
  const Road=globalThis.GarageRepublicRoad;
  for(const size of M.MODELS.map(m=>m.size))for(const yaw of [0,Math.PI/4,Math.PI/2,Math.PI]){
    const depth=Road.gpCarLayerDepth(20,size,yaw);
    assert(depth<18&&depth>15);
    const drawn=[];
    Road.gpPaintLayers(null,[{kind:'car',depth,paint:()=>drawn.push('car')},
      {kind:'road',depth:18.5,paint:()=>drawn.push('asphalt')},
      {kind:'furniture',depth:10,paint:()=>drawn.push('near obstacle')}]);
    assert.deepEqual(drawn,['asphalt','car','near obstacle']);
  }
  console.log('Loose-surface starts and vehicle footprint depth passed.');
}

/* Shared projection and dynamic racing line, independent of graphics quality. */
{
  const Road=globalThis.GarageRepublicRoad;
  for(const angle of [0,.5,-1,2.1]) {
    const p={z:15,dx:3,dy:2};
    const proj=Road.raceCarProjection(p,angle,0,.06,.2);
    const q=[.8,.4,-1.7],ground=[q[0],q[1]+q[0]*proj.slope[0]+q[2]*proj.slope[1],q[2]];
    const dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0);
    const depth=p.z+dot(ground,proj.forward);
    const h=Math.cos(angle)*q[0]-Math.sin(angle)*q[2];
    assert(Math.abs(dot(ground,proj.right)/depth-((p.dx+h)/depth-p.dx/p.z))<1e-10);
    assert(Math.abs(dot(ground,proj.up)/depth-(p.dy/p.z-(p.dy-ground[1])/depth))<1e-10);
  }
  const car=R.create(8,[driver(8)]).cars[0];
  const depth=Road.carGroundDepth(18,car,[{kind:'road',from:-3,to:3,depth:12},{kind:'road',from:100,to:103,depth:4}]);
  assert(depth<12&&depth>11);
  assert.deepEqual([.8,.92,.97,1].map(v=>Road.racingLineColor(v*50,50)),['#42ce83','#e1cf45','#f2913f','#e94b4c']);
  for(const track of R.tracks)for(let d=0;d<track.length;d+=31){
    assert(Math.abs(Road.racingLineOffset(track,d))<=R.widthAt(track,d)*.58+.00001);
    car.v=55;
    const speed=Road.racingLineSpeed(track,car,d);
    assert(Number.isFinite(speed)&&speed>0&&speed<=car.stats.speed);
  }
  const gp=R.tracks[8],stock=R.create(8,[driver(0)]).cars[0],fast=R.create(8,[{...driver(11),upgrades:Object.keys(M.UPGRADES)}]).cars[0];
  stock.v=fast.v=45;
  assert(Road.racingLineSpeed(gp,fast,2476)>Road.racingLineSpeed(gp,stock,2476));
  console.log('Road-space vehicle projection, surface priority, racing line bounds and speed advice passed.');
}

/* Minimum-bending racing line, bounded spline and world-space chevrons. */
{
  const Road=globalThis.GarageRepublicRoad;
  for(const track of R.tracks){
    const offset=d=>Road.racingLineOffset(track,d);
    const pos=(d,line)=>{const p=track.at(d),o=line?offset(d):0;return [p.x+Math.cos(p.heading)*o,p.z-Math.sin(p.heading)*o];};
    let baseline=0,energy=0,previous=offset(0),lastSlope=0;
    for(let d=2;d<=track.length;d+=2){
      const current=offset(d),slope=(current-previous)/2;
      assert(Math.abs(slope)<.26,track.name+' excessive lateral slope');
      if(d>2)assert(Math.abs(slope-lastSlope)/2<.04,track.name+' zigzag');
      assert(Math.abs(current)<=R.widthAt(track,d)*.58+.00001);
      previous=current;lastSlope=slope;
      if(d>=10&&d<=track.length-10){
        for(const line of [false,true]){
          const a=pos(d-10,line),b=pos(d,line),c=pos(d+10,line);
          const e=(a[0]-2*b[0]+c[0])**2+(a[1]-2*b[1]+c[1])**2;
          if(line)energy+=e;else baseline+=e;
        }
      }
    }
    assert(energy<baseline*.95,track.name+' must improve on the centreline');
    if(track.circuit)assert(Math.abs(offset(0)-offset(track.length))<1e-8);
  }
  const whole=Road.racingArrowPolygon(14,10,20);
  assert.equal(whole.length,6);
  assert.equal(Math.max(...whole.map(p=>p[0])),15.9);
  for(const [d,next] of [[10,13],[13,15],[15,17]]){
    const p=Road.racingArrowPolygon(14,d,next);
    assert(p.length>=3&&p.every(v=>v[0]>=d-1e-9&&v[0]<=next+1e-9&&Math.abs(v[1])<=.49));
  }
  console.log('Smooth racing line and world-space chevrons passed on all tracks.');
}

/* Vehicle economy and model-specific upgrade prices. */
{
  const ordered=M.MODELS.map((model,i)=>({model,i})).sort((a,b)=>a.model.cost-b.model.cost);
  for(let i=1;i<ordered.length;i++){
    const a=ordered[i-1],b=ordered[i];
    for(const id of Object.keys(M.UPGRADES)){
      assert(M.partPrice({model:b.i},id)>M.partPrice({model:a.i},id),'More expensive cars need more expensive parts');
    }
    const previous=M.COURSES[b.model.tier-1].purse;
    assert(b.model.cost>=4*previous,'Cars should require more than two wins at the prior series');
  }
  const state=M.load({version:4,cash:100000,cars:[{model:11}],selected:'car-11',results:M.COURSES.map(c=>({qualified:c.required,place:1,time:60}))});
  const car=M.carOf(state),id='gearbox',full=M.partPrice(car,id),base=M.UPGRADES[id].cost;
  assert.equal(full,43200);
  assert(M.buyKit(state,id));
  assert.equal(state.cash,100000-base);
  assert(M.orderJob(state,car,id,undefined,true));
  assert.equal(state.cash,100000-full);
  assert.equal(state.job.price,full-base);
  const resumed=M.load(JSON.parse(JSON.stringify(state)));
  assert.equal(resumed.job.price,full-base);
  assert(M.closeJob(resumed,false));
  assert.equal(resumed.cash,100000-base);
  assert.equal(resumed.inventory.new[id],1);
  assert(M.orderJob(resumed,M.carOf(resumed),id,undefined,true));
  assert(M.closeJob(resumed,true));
  assert.equal(resumed.cash,100000-full);
  assert(M.carOf(resumed).parts[id]);
  const direct=M.load({version:4,cash:100000,cars:[{model:11}],selected:'car-11',results:M.COURSES.map(c=>({qualified:c.required}))});
  assert(M.orderJob(direct,M.carOf(direct),id));
  assert.equal(direct.cash,100000-full);
  assert.equal(M.load(JSON.parse(JSON.stringify(direct))).job.price,full);
  const poor=M.load({version:4,cash:100,cars:[{model:11}],selected:'car-11',inventory:{new:{gearbox:1}},results:M.COURSES.map(c=>({qualified:c.required}))});
  assert(!M.orderJob(poor,M.carOf(poor),id,undefined,true));
  assert.equal(poor.inventory.new.gearbox,1);
  console.log('Vehicle affordability, upgrade scaling, stock surcharge, save and refund passed.');
}

/* Braking warning is the latest usable brake point, not an overspeed threshold. */
{
  const Road=globalThis.GarageRepublicRoad;
  const track={length:650,scene:0,at:d=>({k:d>=450&&d<=550?.035:0})};
  const base=M.tune(driver(8),track),tuned=M.tune({...driver(8),upgrades:['brakes']},track);
  const a={stats:base,v:60},b={stats:tuned,v:60};
  assert(R.brakingDeceleration(tuned,60)>R.brakingDeceleration(base,60));
  const red=car=>{for(let d=0;d<450;d++)if(Road.racingLineColor(car.v,Road.racingLineSpeed(track,car,d),car.stats.speed)==='#e94b4c')return d;return 450;};
  const weak=red(a),strong=red(b);
  assert(strong>weak+3,'Sport brakes must delay red: '+weak+' / '+strong);
  assert.equal(Road.racingLineColor(60,60), '#e94b4c','Red at the braking envelope, not 14% beyond it');
  assert.equal(Road.racingLineColor(85,85,85), '#42ce83','Top speed on a straight is not a brake warning');
  for(const car of [a,b]){
    let v=car.v;
    for(let d=red(car);d<450;d+=.25)v=Math.sqrt(Math.max(0,v*v-2*R.brakingDeceleration(car.stats,v)*.25));
    const apex=R.apexSpeed(car.stats,.035);
    assert(v<=apex+1&&v>=apex*.85,'Braking from red must reach apex speed without excessive early braking: '+v+' / '+apex);
  }
  assert(R.brakingDeceleration(base,60,1,-.08)<R.brakingDeceleration(base,60,1,.08));
  console.log('Physics-based brake warning passed: stock '+weak+' m, upgraded '+strong+' m');
}

/* Two original venues use the complete GP environment, and preserve old saves. */
{
 const Road=globalThis.GarageRepublicRoad;
 const saved=M.load({version:4,results:M.COURSES.slice(0,9).map(c=>({qualified:c.required,place:1,time:60}))});
 assert.equal(M.unlocked(saved),9);
 for(const index of [9,10]){
   const track=R.tracks[index],p=track.at(0),q=track.at(track.length);
   assert(track.fictionalGP&&track.geoReference&&track.cornerMarkers.length>=7);
   assert(Math.hypot(p.x-q.x,p.z-q.z)<1e-8);
   assert(R.create(index,[driver(11)]).cars.filter(c=>c.bot).length===4);
   assert.equal(R.create(index,[driver(11),driver(11)],true,'sprint').track,track);
   assert(!R.create(index,[driver(11),driver(11)],true,'drag').track.geoReference);
   const env=Road.gpEnvironment(track),buildings=Road.gpArchitecture(track),furniture=Road.gpFurniture(track);
   assert(buildings.some(b=>b.kind==='pit')&&buildings.some(b=>b.kind==='main'));
   assert(env.terrain.length>1000&&env.distantRoad.length>300&&env.lots.length===2);
   assert(furniture.objects.some(b=>b.kind==='gantry')&&furniture.objects.some(b=>b.kind==='board'));
   for(let d=0;d<track.length;d+=13){
     const p=track.at(d);
     assert([p.x,p.y,p.z,p.heading,p.k,R.widthAt(track,d)].every(Number.isFinite));
     assert(Math.abs(Road.racingLineOffset(track,d))<=R.widthAt(track,d)*.58+1e-8);
   }
 }
 console.log('Both new GP venues, career migration, bots, online races and GP scenery passed.');
}

/* Stable venue IDs with new career sequence and camera translation smoothing. */
{
 assert.deepEqual(M.CAREER_ORDER.slice(-3),[9,10,8]);
 const old=M.load({version:4,results:M.COURSES.slice(0,8).map(c=>({qualified:c.required,place:1,time:40}))});
 assert.equal(M.unlocked(old),9);
 assert(!M.courseUnlocked(old,8));
 assert(M.courseUnlocked(old,9));
 for(const id of [9,10]){
   for(let i=0;i<M.COURSES[id].required;i++)M.settle(old,id,'car-0',{place:1,time:90});
   assert(M.careerAdvanced(old,id));
 }
 assert.equal(M.unlocked(old),8);
 const existing=M.load({version:4,results:M.COURSES.slice(0,9).map(c=>({qualified:c.required,place:1,time:77}))});
 assert.equal(existing.results[8].time,77);
 assert(M.courseUnlocked(existing,8));
 assert.equal(M.unlocked(existing),9);
 const Road=globalThis.GarageRepublicRoad;
 for(const view of ['chase','hood','cockpit'])for(const fps of [30,60,120]){
   const track={at:d=>({x:0,z:d,y:0,heading:0,k:0})},car={d:0,x:0,v:80,yaw:0,steering:0,roll:0},rig={};
   let prior=Road.camera(track,car,view,rig,1/fps);
   for(let i=1;i<=fps;i++){
     car.d=80*i/fps;
     const pose=Road.camera(track,car,view,rig,1/fps);
     assert(Math.abs(pose.z-prior.z-80/fps)<1e-8,'Camera must not lag behind high-speed forward movement');
     prior=pose;
   }
 }
 console.log('Stable career ordering and smooth camera at 30/60/120 fps passed.');
}

/* Exact performance optimisations: spatial lookup and curvature shortcut. */
{
 const Road=globalThis.GarageRepublicRoad;
 for(const track of R.tracks.filter(t=>t.geoReference)){
   const samples=Array.from({length:Math.ceil(track.length/8)},(_,i)=>track.at(i*8));
   const nearest=Road.buildNearestIndex(samples);
   for(let i=0;i<1000;i++){
     const x=Math.sin(i*17.31)*1600,z=Math.cos(i*13.71)*1600;
     const brute=samples.reduce((a,b)=>(x-b.x)**2+(z-b.z)**2<(x-a.x)**2+(z-a.z)**2?b:a);
     assert.equal(nearest(x,z),brute);
     const d=(i-.5)*track.length/997;
     assert.equal(track.curvatureAt(d),track.at(d).k);
   }
 }
 const tie=[{x:-1,z:0},{x:1,z:0}];assert.equal(Road.buildNearestIndex(tie)(0,0),tie[0]);
 console.log('Exact spatial index and curvature shortcuts verified.');
}

/* Dedicated formula geometry and centre-lock operation. */
{
 const CR=globalThis.GarageRepublicCarRender;
 assert(M.MODELS[12].cost>M.MODELS[11].cost&&M.MODELS[13].cost>M.MODELS[12].cost);
 for(const upgrades of [[],['tires','brakes','aero']]){
  const groups=CR.build(M.MODELS[13],upgrades),low=CR.previewMesh(13,upgrades);
  assert(groups.has('carbon')&&groups.has('rubber')&&groups.has('glass'));
  assert([...groups.values()].every(g=>g.length%30===0&&g.every(Number.isFinite)));
  assert(low.length>180&&low.every(f=>f.points.every(p=>p.every(Number.isFinite))));
 }
 for(const id of ['tires','brakes','chassis']){
  const p=W.plan(id,3);assert.equal(p.filter(s=>s.visual==='center-lock').length,8);assert(!p.some(s=>s.title.includes('Radschraube')));
 }
}
