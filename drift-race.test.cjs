const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const context = vm.createContext({});
for (const name of ['drawing','drift-route','drift-journey','drift-physics','drift-art','drift-race-model','drift-race-view','drift-race']) {
  vm.runInContext(readFileSync(path.join(__dirname, 'new-games', `${name}.js`),'utf8'),context);
}
const [model, physics, raceGame, route] = vm.runInContext('[DriftRaceModel, DriftPhysics, DriftRace, DriftRoute]',context);

function assist(track, car, frame, lesson = {}) {
  // Gold-line lessons require aiming at the marked lane, not a partial offset.
  const inside = !lesson.brake && car.frontier>=track.zone(car.zone).start-18 && car.frontier<track.zone(car.zone).end-10;
  const input = physics.follow(track,{...car,nearest:car.nearest??track.nearest(car.x,car.y)},1,inside&&!lesson.chain?track.zone(car.zone).lane*(lesson.gold?1:.65):0);
  const threshold=lesson.threshold??(lesson.chain?.23:.08);
  const steer = input.steer < -threshold ? 1 : input.steer > threshold || frame < 210 ? 2 : 0;
  const brake = lesson.brake?.some(s => car.frontier >= s-55 && car.frontier < s && car.speed*.95 > 92);
  return steer | (brake ? 4 : 0);
}

const ticks = () => new Promise(resolve => setImmediate(resolve));

test('race finish time adds five seconds for each missing drift', () => {
  const clean=model.create(33,7,1), missing=model.create(33,7,1);
  for(const [race,banks] of [[clean,2],[missing,0]]){
    race.run(.05,[0]);
    while(race.frame().remaining>0)race.run(.05,[0]);
    const p=race.track.at(race.target-2);
    Object.assign(race.cars[0],{x:p.x,y:p.y,heading:p.heading,vx:Math.cos(p.heading)*100,
      vy:Math.sin(p.heading)*100,speed:100,nearest:race.track.nearest(p.x,p.y),zone:8,banks,
      progress:race.target-2,frontier:race.target-2});
    for(let i=0;i<5&&!race.cars[0].finish;i++)race.run(.05,[0]);
  }
  assert.equal(missing.cars[0].banks,0);
  assert.ok(missing.cars[0].finish>0);
  assert.ok(Math.abs(missing.cars[0].finish-clean.cars[0].finish-10)<.001);
  assert.equal(model.decode(missing.frame(),1).driftRules,true);
});

test('all six driving lessons have achievable goals and unlock in order', () => {
  const saved = model.progress();
  assert.equal(model.available(saved,0),true);
  assert.equal(model.available(saved,1),false);
  assert.equal(model.tourAvailable(saved),false);
  for (const [i,lesson] of model.SCHOOL.entries()) {
    assert.equal(model.available(saved,i),true);
    const race = model.create(lesson.seed,lesson.zones,1,lesson);
    const car = race.cars[0];
    assert.equal(model.assessment(lesson,car).pass,false);
    for (let frame=0;frame<60*48&&!car.finish;frame++) race.run(1/60,[assist(race.track,car,frame,lesson)]);
    assert.equal(model.assessment(lesson,car).pass,true,JSON.stringify({name:lesson.name,gold:car.gold,score:car.score,banks:car.banks,chain:car.maxChain,time:car.finish}));
    assert.ok(car.frontier>=race.target);
    saved.school[i]=Math.round(car.finish*1000);
  }
  assert.ok(model.progress(saved).school.every(n=>n>0));
  assert.equal(model.tourAvailable(saved),true);
});

test('the Rivalentour saves advancement and loads a different course after a reload', () => {
  const settings = { driftRace: { school: Array(6).fill(10000), tour: 8 } };
  let html='', saves=0;
  const keys={};
  const env={ctx:{},settings,show:value=>{html=value;},hide:()=>{html='';},keys:()=>keys,pointerActive:()=>false,
    save(){saves++;},now:()=>0,escape:String};
  const game=raceGame.create(env,false);
  const current=model.tour(8);
  const reference=model.create(current.seed,current.zones,5);
  const bots=[false,true,true,true,true];
  assert.equal(current.target,1);
  game.showSetup();
  assert.match(html,/Rivalentour · Rennen 9/);
  game.luClick({dataset:{lu:'race-tour'}});
  for(let n=0;n<60*90&&!html;n++){
    const mask=assist(reference.track,reference.cars[0],n,{gold:1,threshold:.25});
    keys.KeyA=!!(mask&1);keys.KeyD=!!(mask&2);
    reference.run(1/60,[mask],bots);
    game.update(1/60);
  }
  assert.match(html,/Nächste Strecke freigeschaltet/);
  assert.equal(settings.driftRace.tour,9);
  assert.equal(saves,1);
  assert.notEqual(model.tour(9).seed,current.seed);
  raceGame.create(env,false).showSetup();
  assert.match(html,/Rivalentour · Rennen 10/);
});

test('a finished car keeps its exact placing, and a disconnected driver cannot win on autopilot', () => {
  const race = model.create(25,9,10);
  race.abandon(9);
  for (let n=0;n<60*75;n++) race.run(1/60,[n<250?1:0],Array.from({length:10},(_,i)=>i>0&&i!==9));
  const result=race.frame();
  assert.equal(result.end,true);
  assert.equal(model.decode(result,10).cars.length,10);
  assert.equal(model.decode(result,11),null);
  assert.equal(race.cars.filter(c=>c.finish).length,8);
  const list=model.order(race.cars);
  assert.equal(list.at(-1),9);
  assert.equal(list.at(-2),0);
  assert.ok(list.slice(1,8).every((id,i)=>race.cars[list[i]].finish<=race.cars[id].finish));
  const first=race.cars[list[0]].finish;
  race.run(.05,[0]);
  assert.equal(race.cars[list[0]].finish,first);
});

test('ten independent room clients join, control distinct cars, finish and return to the lobby', async () => {
  let room, now = 0, serial = 0;
  const listeners = new Set();
  const publish = () => { const body = structuredClone(room); queueMicrotask(()=>{for(const receive of [...listeners])receive({val:()=>body});}); };
  const assign = (where,value) => {
    const parts=where.split('/').filter(Boolean);
    let node=room;
    for(const field of parts.slice(0,-1))node=node[field]||={};
    if(value===null)delete node[parts.at(-1)]; else node[parts.at(-1)]=structuredClone(value);
  };
  function reference(prefix='') {
    let handler;
    const join = key => prefix ? `${prefix}/${key}` : key;
    return { child:key=>reference(join(key)), on(_event,fn){handler=fn;listeners.add(fn);queueMicrotask(()=>fn({val:()=>structuredClone(room)}));},
      off(){listeners.delete(handler);}, async set(value){assign(prefix,value);publish();},
      async update(changes){for(const [key,value] of Object.entries(changes))assign(join(key),value);publish();} };
  }
  function connect(n) {
    let html='';
    const user={uid:`player-${n}`,name:`Fahrer ${n+1}`}, session={}, keys={};
    const env={ctx:{},settings:{},show:value=>{html=value;},hide:()=>{html='';},keys:()=>keys,pointerActive:()=>false,
      save(){},notify(){},escape:String,error:String,now:()=>now,login:async()=>true,user:()=>user,db:()=>({ref:()=>reference()}),session,
      cleanup(){listeners.clear();},code:()=>String.fromCharCode(65+serial++).repeat(20),time:()=>0,blocked:()=>false,friends:()=>[],copy(){},invite:async()=>{},
      async createRoom(_code,data){room=structuredClone(data);},
      async reserve(){const seat=Object.keys(room.seats).find(i=>room.status==='lobby'&&room.seats[i].k==='open');if(!seat)return null;
        room.seats[seat]={k:'p',...user};publish();return {seat:Number(seat),ref:reference()};} };
    const game=raceGame.create(env,false);
    return { game,html:()=>html, press:(item)=>game.luClick({dataset:{lu:`race-${item}`}}),keys,settings:env.settings };
  }
  const players=Array.from({length:10},(_,n)=>connect(n));
  players[0].press('create'); await ticks();
  for(const client of players.slice(1))assert.equal(await client.game.joinCode('A'.repeat(20)),true);
  await ticks();
  assert.match(players[0].html(),/10 \/ 10 Fahrer/);
  assert.equal(await connect(10).game.joinCode('A'.repeat(20)),false);
  players[0].press('course:1');await ticks();assert.equal(room.cfg.d,1);
  players[0].press('course:0');await ticks();
  const restore = vm.runInContext('(() => { const random = Math.random; Math.random = () => 25 / 4294967296; return () => { Math.random = random; }; })()', context);
  try { players[0].press('start'); } finally { restore(); }
  await ticks();
  assert.equal(room.status,'play');
  assert.equal(JSON.parse(room.snap).ids.length,10);
  const track=route.make(JSON.parse(room.snap).seed);
  for(let n=0;n<60*65&&!JSON.parse(room.snap).packet.end;n++){
    now+=1000/60;
    const frame=model.decode(JSON.parse(room.snap).packet,10);
    players.forEach((player,i)=>{
      const mask=assist(track,frame.cars[i],n,i%2?{gold:1}:{});
      player.keys.KeyA=!!(mask&1);player.keys.KeyD=!!(mask&2);
    });
    for(const driver of players.slice(1))driver.game.update(1/60);
    await ticks();
    players[0].game.update(1/60); await ticks();
  }
  const packet=JSON.parse(room.snap).packet;
  assert.equal(packet.end,true);
  assert.equal(model.decode(packet,10).cars.filter(car=>car.finish).length,10);
  for(const driver of players){driver.game.update(1/60);assert.match(driver.html(),/Rennergebnis/);assert.match(driver.html(),/Fahrer 10/);}
  players[0].press('back-lobby');await ticks();
  assert.match(players[9].html(),/10 \/ 10 Fahrer/);
});
