const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const context = vm.createContext({});
for (const name of ['drawing', 'drift-physics', 'drift-art', 'drift-duel']) {
  vm.runInContext(readFileSync(path.join(__dirname, 'new-games', `${name}.js`), 'utf8'), context);
}
const [model, duel] = vm.runInContext('[DriftPhysics,DriftDuel]', context);

test('all circuits support banked drifts with digital pedals and steering', () => {
  for (const track of model.TRACKS) {
    const car = model.makeCar(track, 10);
    for (let frame = 0; frame < track.time / model.STEP; frame++) {
      const controls = model.follow(track, car, 1);
      const threshold = (frame % 12 + 0.5) / 12;
      controls.throttle = Number(controls.throttle > threshold);
      controls.steer = Math.abs(controls.steer) > threshold ? Math.sign(controls.steer) : 0;
      model.step(track, car, controls, model.STEP);
    }
    model.complete(car);
    assert.ok(car.score > 2400 && car.best > 200 && car.zone > track.zones.length * 3, track.name);
    assert.ok(car.crashes < 7, track.name);
  }
});

test('handbrake produces greater slip, and braking removes speed', () => {
  const track = model.TRACKS[0];
  const results = [false, true].map(drift => {
    const car = model.makeCar(track);
    for (let n = 0; n < 104; n++) model.step(track, car, { throttle: 1, brake: false, steer: 0, drift: false }, model.STEP);
    for (let n = 0; n < 45; n++) model.step(track, car, { throttle: 1, brake: false, steer: 0.93, drift }, model.STEP);
    return car;
  });
  assert.ok(Math.abs(results[1].slip) > Math.abs(results[0].slip) + 0.10);
  const car = results[0];
  for (let n = 0; n < 120; n++) model.step(track, car, { throttle: 0, brake: true, steer: 0, drift: false }, model.STEP);
  assert.ok(car.speed < 4);
});

test('a stationary handbrake scores zero and leaving the road discards a pending series', () => {
  const track = model.TRACKS[0];
  const car = model.makeCar(track);
  for (let i = 0; i < 250; i++) model.step(track, car, { throttle: 0, brake: false, steer: 1, drift: true }, model.STEP);
  assert.equal(car.score, 0);
  assert.equal(car.pending, 0);
  const x = car.x, y = car.y;
  Object.assign(car, { pending: 180, chain: 4, vx: -Math.sin(car.heading) * 148, vy: Math.cos(car.heading) * 148 });
  for (let i = 0; i < 37; i++) model.step(track, car, { throttle: 0, brake: false, steer: 0, drift: true }, model.STEP);
  assert.ok(Math.hypot(car.x - x, car.y - y) > 20);
  assert.equal(car.pending, 0);
  assert.equal(car.chain, 0);
});

test('touch and keyboard are isolated by driver and releasing touch stops acceleration', () => {
  const labels = [];
  const ctx = new Proxy({}, { get: (_, property) => {
    if (property === 'fillText') return (value, x) => labels.push({ value, x });
    if (property === 'createLinearGradient' || property === 'createRadialGradient') return () => ({ addColorStop() {} });
    return () => {};
  } });
  const held = {};
  const pointers = new Set([1]);
  const game = duel.create({ ctx, settings: { cpu: 0, t: 3 }, names: ['A', 'B'], online: false, keys: () => held,
    pointerActive: id => pointers.has(id), sound() {}, finish() {}, finishSolo() {}, score() {}, best: () => 0 });
  const speeds = () => {
    labels.length = 0;
    game.draw();
    return labels.filter(entry => typeof entry.value === 'string' && entry.value.endsWith('km/h')).map(entry => parseInt(entry.value));
  };
  game.click(735, 449, 1, 1);
  for (let frame = 0; frame < 20; frame++) game.update(1 / 60);
  const afterTouch = speeds();
  assert.equal(afterTouch[0], 0);
  assert.ok(afterTouch[1] > 28);
  pointers.clear();
  held.KeyW = true;
  for (let frame = 0; frame < 20; frame++) game.update(1 / 60);
  const afterKeys = speeds();
  assert.ok(afterKeys[0] > 28 && afterKeys[1] < afterTouch[1]);
});
