const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const context = vm.createContext({});
for (const name of ['drawing', 'drift-route', 'drift-journey', 'drift-physics', 'drift-art', 'drift-duel']) {
  vm.runInContext(readFileSync(path.join(__dirname, 'new-games', `${name}.js`), 'utf8'), context);
}
const [route, journey, model, duel] = vm.runInContext('[DriftRoute,DriftJourney,DriftPhysics,DriftDuel]', context);

test('generation is repeatable in either render order, with smooth seams and five biomes', () => {
  const first = route.make(599), second = route.make(599), different = route.make(224);
  const indices = [9450, 7, 0, 26059, -218, 180, 90, 8, 99999];
  assert.ok(indices.some(index => first.at(index * route.SPAN).y !== different.at(index * route.SPAN).y));
  assert.deepEqual(indices.map(i => first.at(i * route.SPAN)), indices.slice().reverse().map(i => second.at(i * route.SPAN)).reverse());
  for (const i of indices) {
    const distance = i * route.SPAN;
    const a = first.at(distance - 0.0001), b = second.at(distance + 0.0001);
    assert.ok(Math.abs(a.y - b.y) < .001 && Math.abs(a.heading - b.heading) < .001);
    assert.ok(first.nearest(b.x, b.y).clearance < .001);
  }
  assert.equal(new Set(Array.from({ length: 25 }, (_, i) => first.biome(i).id)).size, 5);
});

test('digital controls attain repeated scoring far into the endless road', () => {
  for (const seed of [33, 3983, 4275831471]) {
    const world = route.make(seed), car = model.makeCar(world, 10);
    for (let frame = 0; frame < 110 / model.STEP; frame++) {
      const controls = model.follow(world, car, 1);
      const threshold = (frame % 12 + 0.5) / 12;
      controls.throttle = Number(controls.throttle > threshold);
      controls.steer = Math.abs(controls.steer) > threshold ? Math.sign(controls.steer) : 0;
      model.step(world, car, controls, model.STEP);
    }
    assert.ok(car.progress > 11200 && car.score > 1400 && car.zone > 45, JSON.stringify({seed,progress:car.progress,score:car.score,crashes:car.crashes}));
    assert.ok(car.crashes < 6);
  }
});

test('the automatic throttle accelerates quickly and carries more speed on a straight', () => {
  const straight = {
    width:46,
    at:s=>({x:s,y:0,heading:0}),
    nearest:(x,y)=>({s:x,offset:y,clearance:Math.abs(y)}),
    surface:()=>1,
    zone:()=>({start:20000,end:30000})
  };
  const car=model.makeCar(straight);
  const run=seconds=>{
    for(let i=0;i<seconds/model.STEP;i++)model.step(straight,car,
      model.assist(straight,car,{started:true,steer:0,brake:false}),model.STEP);
  };
  run(1);
  assert.ok(car.speed*.95>=140,'One-second speed reported by the HUD');
  run(6);
  assert.ok(car.speed*.95>=180&&car.ground);
});

test('grip breaks from speed and steering alone, and braking removes speed', () => {
  const world = route.make(33);
  const results = [0.08, .93].map(steer => {
    const car = model.makeCar(world);
    for (let n = 0; n < 104; n++) model.step(world, car, { throttle: 1, brake: false, steer: 0 }, model.STEP);
    for (let n = 0; n < 45; n++) model.step(world, car, { throttle: 1, brake: false, steer }, model.STEP);
    return car;
  });
  assert.equal(results[0].drifting, false);
  assert.equal(results[1].drifting, true);
  assert.ok(Math.abs(results[1].slip) > Math.abs(results[0].slip) + .08);
  const car = results[0];
  for (let n = 0; n < 120; n++) model.step(world, car, { throttle: 0, brake: true, steer: 0 }, model.STEP);
  assert.ok(car.speed < 4);
});

test('steering in curves scores naturally and hitting no keys cannot steer or score', () => {
  const world = route.make(33);
  for (const risky of [false, true]) {
    const car = model.makeCar(world);
    let gold = 0, zone = 0;
    for (let frame = 0; frame < 3600; frame++) {
      const desired = model.follow(world, car, 1, risky ? world.zone(car.zone).lane * .65 : 0);
      const steer = Math.abs(desired.steer) > .09 ? Math.sign(desired.steer) : 0;
      const input = model.assist(world, car, { started: true, steer, brake: false });
      model.step(world, car, input, model.STEP);
      if (car.zone === zone) continue;
      gold += Number(car.notice === 'Goldlinie · ×1,65');
      zone = car.zone;
    }
    assert.ok(car.zone >= 14 && car.crashes === 0);
    assert.ok(car.score > 700,JSON.stringify({score:car.score,gold}));
    if(risky)assert.ok(gold>=1);
  }
  const car = model.makeCar(world);
  let wentOff=false;
  for (let frame = 0; frame < 1200; frame++){
    model.step(world, car,model.assist(world, car, { started: true, steer: 0, brake: false }), model.STEP);
    wentOff ||= !car.ground;
  }
  assert(wentOff);
  assert.equal(car.score, 0);
});

test('a same-route rival interpolates poses and only replaces a record with a better run', () => {
  const first = journey.ghostCapture(33, 3, null);
  first.frame({ x: 30, y: 6, heading: 3.1, score: 0 }, 0);
  first.frame({ x: 50, y: 10, heading: -3.1, score: 180 }, 130);
  assert.equal(first.finish(0, 130), null);
  const record = first.finish(180, 130);
  assert.equal(journey.ghost(record).seed, 33);
  const pose = journey.ghostAt(record, 65);
  assert.equal(pose.x, 40);
  assert.ok(Math.abs(Math.abs(pose.heading) - Math.PI) < .02);
  assert.equal(journey.ghostAt(record, 136), null);
  const second = journey.ghostCapture(33, 3, record);
  second.frame({ x: 30, y: 6, heading: 3.1, score: 0 }, 0);
  second.frame({ x: 50, y: 10, heading: -3.1, score: 181 }, 138);
  assert.equal(second.finish(180, 138), null);
  assert.equal(second.finish(181, 138).score, 181);
});

test('holding either direction can leave the road and discard a drift chain', () => {
  const world=route.make(213);
  for(const steer of [-1,1]){
    const car=model.makeCar(world);
    for(let i=0;i<80;i++)model.step(world,car,{throttle:1,brake:false,steer:0},model.STEP);
    Object.assign(car,{pending:180,chain:4,slipped:.6});
    for(let i=0;i<180&&car.ground;i++)model.step(world,car,
      model.assist(world,car,{started:true,steer,brake:false}),model.STEP);
    assert.equal(car.ground,false);
    assert.equal(car.pending,0);
    assert.equal(car.chain,0);
    assert.equal(car.notice,'Strecke verlassen');
  }
});

test('sector results compare the same distance at different arrival times, and the next sector starts', () => {
  const sector = journey.sectors(3, 2);
  const cars = [{ zone: 3, score: 510 }, { zone: 0, score: 0 }];
  sector.update(cars);
  assert.equal(sector.snapshot().last, null);
  cars[0].zone = 6; cars[0].score = 750;
  sector.update(cars);
  cars[1].zone = 3; cars[1].score = 325;
  sector.update(cars);
  assert.deepEqual([...sector.snapshot().wins], [1, 0]);
  cars[1].zone = 6; cars[1].score = 900;
  sector.update(cars);
  assert.deepEqual([...sector.snapshot().wins], [1, 1]);
  assert.deepEqual([...sector.snapshot().last.totals], [240, 575]);
});

test('records and paint unlocks survive reload without counting visits twice', () => {
  const profile = journey.open({});
  const car = { frontier: 7550, maxChain: 3, best: 280, score: 1190, bank: 196 };
  const biomes = route.BIOMES.map(b => b.id);
  const first = journey.record(profile, car, biomes, 6, 'coast');
  assert.deepEqual([...first.unlocks], [1, 2, 3, 4]);
  assert.equal(journey.record(profile, car, biomes, 0).changed, false);
  profile.paint = 3;
  const restored = journey.open(JSON.parse(JSON.stringify(profile)));
  assert.equal(restored.paint, 3);
  assert.equal(restored.banks, 6);
  assert.equal(restored.distance, 7550);
  assert.equal(restored.biomeBest.coast, 196);
  assert.equal(journey.medals(restored.biomeBest.coast), 2);
  assert.equal(journey.medals(restored.biomeBest.snow), 0);
  assert.equal(journey.open({ paint: 3 }).paint, 0);
});

test('touch and keyboard are isolated and a remote camera accepts only newer snapshots', () => {
  const settings = { cpu: 0, t: 3 };
  const held = {}, pointers = new Set([1]);
  const game = duel.create({ ctx: {}, settings, names: ['A', 'B'], online: false, seed: 33,
    keys: () => held, pointerActive: id => pointers.has(id) });
  game.click(540, 449, 1, 1);
  for (let frame = 0; frame < 20; frame++) game.update(1 / 60);
  const first = game.snapshot();
  assert.equal(first.drivers[0][3], 0);
  assert.ok(first.drivers[1][3] > 28);
  pointers.clear(); held.KeyW = true;
  for (let frame = 0; frame < 20; frame++) game.update(1 / 60);
  const second = game.snapshot();
  assert.ok(second.drivers[0][3] > 28 && second.drivers[1][3] > first.drivers[1][3]);
  assert.equal(second.drivers[1].at(-1), 0);
  const guest = duel.create({ ctx: {}, settings, names: ['A', 'B'], online: true, role: 1, mirror: true, seed: game.seed });
  guest.receive(second); guest.receive(first); guest.update(.03);
  assert.deepEqual(guest.snapshot().drivers.map(row => row[3]), second.drivers.map(row => row[3]));
  assert.equal(guest.seed, game.seed);
});
