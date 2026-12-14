import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, DT, loadPhysics, rotate } from './arena.js';
import { arenaBuild, PARTS, constructionStats, partHealth, actionUpgrade, driveUpgrade, starter, validate } from './workshop.js';

before(loadPhysics);
const idle = { forward: 0, turn: 0, strafe: 0 };
const upright = body => rotate({ x: 0, y: 1, z: 0 }, body.rotation()).y;

for (const type of ['drum', 'spiral', 'twins']) {
  test(type + ' chips only while touching, without banking damage during a gap', () => {
    const profile = PARTS[type].pulse;
    const match = createSession(arenaBuild(type).parts, false, 'A', { opponent: arenaBuild('drum').parts });
    try {
      const { player, opponent } = match;
      const position = z => opponent.body.setTranslation({ x: 0, y: .54, z }, true);
      player.body.setTranslation({ x: 0, y: .54, z: -1.52 }, true);
      position(1.52);
      match.step({ ...idle, pulse: true }, idle);
      for (let i = 0; i < 10; i++) match.step(idle, idle);
      const first = player.points;
      assert.ok(first > 0 && first <= profile.damage / Math.floor(profile.duration / profile.tick) * 1.9);
      const frames = Math.round(profile.tick / DT);
      for (let i = 0; i < frames; i++) match.step(idle, idle);
      assert.ok(player.points > first && player.points <= 3 * first + 1e-6);
      const second = player.points;
      position(8);
      for (let i = 0; i < 3 * frames; i++) match.step(idle, idle);
      assert.equal(player.points, second);
      position(1.52);
      match.step(idle, idle);
      assert.ok(player.points > second && player.points - second <= first * 1.7 + 1e-6);
      while (match.elapsed < profile.duration + .1) match.step(idle, idle);
      assert.ok(player.points >= second && player.points <= profile.damage * 1.7 + 1e-6);
      const final = player.points;
      for (let i = 0; i < 30; i++) match.step(idle, idle);
      assert.equal(player.points, final);
    } finally { match.dispose(); }
  });
}

test('early weapons have lower damage output than late weapons, with distinct roles', () => {
  const dps = type => PARTS[type].pulse.damage / PARTS[type].pulse.cooldown;
  for (const early of ['pulse','punch','vault']) {
    for (const late of ['spiral','pendulum','twins']) assert.ok(dps(early) < dps(late), early + '/' + late);
  }
  assert.ok(dps('drum') < dps('twins'));
  assert.ok(PARTS.repulsor.pulse.damage > PARTS.pulse.pulse.damage);
  for (const [type, spec] of Object.entries(PARTS)) {
    if (!spec.pulse) continue;
    assert.ok(spec.pulse.cooldown > (spec.pulse.duration ?? 0), type);
  }
});

function peakTilt(parts, intensity, stability = false) {
  assert.deepEqual(validate(parts).issues, []);
  const match = createSession(parts, true);
  try {
    const body = match.player.body;
    for (let i = 0; i < 60; i++) match.step(idle);
    body.applyTorqueImpulse({ x: intensity * body.mass(), y: 0, z: 0 }, true);
    let min = 1;
    for (let i = 0; i < 160; i++) {
      match.step({ ...idle, stability });
      min = Math.min(min, upright(body));
    }
    return min;
  } finally { match.dispose(); }
}

test('short base rolls over at a moderate impact, stock stays upright and supports reduce tilt', () => {
  const stock = starter();
  const narrow = stock.filter(p => p.z === 0);
  const ballast = stock.map(p => p.type === 'deck' ? { ...p, type: 'anchor' } : p);
  assert.ok(peakTilt(narrow, 5) < -.8);
  assert.ok(peakTilt(stock, 5) > .75);
  const unassisted = peakTilt(stock, 7);
  assert.ok(peakTilt(stock, 7, true) > unassisted + .1);
  assert.ok(peakTilt(ballast, 7) > unassisted + .1);
});

test('a bare axle can start straight but tips on reversal, unlike the starter', () => {
  for (const parts of [starter().slice(0, 3), starter()]) {
    const match = createSession(parts, true);
    try {
      for (let i = 0; i < 40; i++) match.step({ ...idle, forward: 1 });
      assert.ok(upright(match.player.body) > .9);
      for (let i = 0; i < 80; i++) match.step({ ...idle, forward: -1 });
      const up = upright(match.player.body);
      assert.ok(parts.length === 3 ? up < .45 : up > .9);
    } finally { match.dispose(); }
  }
});

test('a tipped starter cannot self-right by driving, steering or using its standard stabilizer', () => {
  const match = createSession(starter(), true);
  try {
    const body = match.player.body;
    body.setRotation({ x: 1, y: 0, z: 0, w: 0 }, true);
    body.setTranslation({ x: -1, y: 1.2, z: -7 }, true);
    for (let i = 0; i < 180; i++) {
      match.step({ ...idle, forward: 1, turn: 1, boost: true, stability: true });
      assert.ok(upright(body) < 0);
    }
  } finally { match.dispose(); }
});

test('sideways and inverted chassis retain motor commands, including reverse and release', () => {
  const match = createSession(starter(), true);
  try {
    const robot = match.player;
    robot.body.setRotation({x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2},true);
    robot.body.setTranslation({x:-1,y:1.2,z:-7},true);
    match.step({...idle,forward:1,turn:-1});
    assert.deepEqual(robot.motor,{forward:1,turn:-1,strafe:0});
    match.step({...idle,forward:-1});
    assert.equal(robot.motor.forward,-1);
    match.step(idle);
    assert.deepEqual(robot.motor,idle);
  } finally { match.dispose(); }
});

test('later weapons are more durable and upgrades increase speed, damage and health', () => {
  assert.ok(PARTS.twins.hp > PARTS.punch.hp);
  assert.ok(PARTS.pendulum.hp > PARTS.pulse.hp);
  assert.ok(partHealth('wheel', 2) > partHealth('wheel', 0) * 1.4);
  assert.equal(actionUpgrade(2), 1.28);
  assert.equal(driveUpgrade(2), 1.18);
});

test('layout estimates distinguish mass, drive placement and damage',()=>{
 const base=starter(), balanced=constructionStats(base);
 const uneven=constructionStats(base.filter(p=>!(p.type==='wheel'&&p.x<0)));
 const heavy=constructionStats([...base,{type:'armor',x:0,z:0,level:1,turn:0}]);
 assert.ok(Math.abs(balanced.sideImbalance)<.01);
 assert.ok(Math.abs(uneven.sideImbalance)>.8);
 assert.ok(uneven.steering<balanced.steering);
 assert.ok(heavy.acceleration<balanced.acceleration);
 assert.ok(heavy.center.y>balanced.center.y);
});
