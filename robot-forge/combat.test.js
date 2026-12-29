import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, DT, loadPhysics, rotate } from './arena.js';
import { arenaBuild, starter } from './workshop.js';
import { createReplica, NEUTRAL, packState } from './online-state.js';
import { chaseCamera } from './camera.js';

before(loadPhysics);

function duel(t, parts, opponent = starter()) {
  const game = createSession(parts, false, 'A', { opponent });
  t.after(() => game.dispose());
  return game;
}

function place(robot, z, { x = 0, y = .53, forward = 0, side = 0 } = {}) {
  robot.body.setTranslation({ x, y, z }, true);
  robot.body.setLinvel({ x: side, y: 0, z: forward }, true);
  robot.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
}

function advance(game, frames, a = NEUTRAL, b = NEUTRAL) {
  for (let i = 0; i < frames; i++) game.step(a, b);
}

test('point velocity separates a scrape from a ram and an offset strike turns the target', t => {
  function crash(forward, side, offset) {
    const game = duel(t, starter());
    place(game.player, -1.405, { forward, side });
    place(game.opponent, 1.405, { x: offset });
    advance(game, 1);
    return game;
  }
  const direct = crash(7, 0, 0), edge = crash(7, 0, .7);
  assert.equal(crash(1, 6.85, 0).player.points, 0);
  assert.ok(direct.player.points > 2 * direct.opponent.points);
  assert.ok(Math.abs(edge.opponent.body.angvel().y) > Math.abs(direct.opponent.body.angvel().y) + .4);
  assert.ok(Math.abs(edge.effects[0].x - .35) < .02);
});

test('only the low end of the wedge scoops the front of the opposing chassis', t => {
  function lift(turn) {
    const design = starter().map(p => p.type === 'buffer' ? { ...p, type: 'wedge', turn } : p);
    const game = duel(t, design);
    place(game.player, -2.8, { y: .54 });
    place(game.opponent, 2.8, { y: .54 });
    let peak = 0;
    for (let frame = 0; frame < 100; frame++) {
      advance(game, 1, { ...NEUTRAL, forward: 1 });
      peak = Math.max(peak, rotate({ x: 0, y: 0, z: 1 }, game.opponent.body.rotation()).y);
    }
    return peak;
  }
  assert.ok(lift(0) > lift(2) + .1);
});

test('airborne wheels cannot accelerate, strafe or steer until landing', t => {
  const game = duel(t, starter().map(p => p.type === 'wheel' ? { ...p, type: 'omni' } : p));
  const body = game.player.body;
  place(game.player, -5, { y: 1.35 });
  advance(game, 10, { ...NEUTRAL, forward: 1, strafe: 1, turn: 1, boost: true });
  assert.ok(body.translation().y > 1);
  assert.ok(Math.hypot(body.linvel().x, body.linvel().z, body.angvel().y) < .01);
  advance(game, 50, { ...NEUTRAL, forward: 1 });
  assert.ok(body.linvel().z > 3);
});

function spin(t, type, { charge = true, braced = false, heavy = false } = {}) {
  const target = arenaBuild('drum').parts;
  if (heavy) target.push(...target.slice(0, 7).map(p => ({ ...p, type: 'armor', level: 1 })));
  const game = duel(t, arenaBuild(type).parts, target);
  advance(game, 60);
  if (charge) {
    advance(game, 1, { ...NEUTRAL, pulse: true });
    advance(game, 41);
    assert.equal(game.player.special.speed, 1);
    assert.equal(game.player.points, 0);
  }
  place(game.player, -1.52);
  place(game.opponent, 1.52);
  advance(game, 1, { ...NEUTRAL, pulse: !charge }, { ...NEUTRAL, stability: braced });
  if (!charge) advance(game, 5);
  return game;
}

test('the wound-up drum launches, recoils and loses speed, mass and bracing counter it', t => {
  const full = spin(t, 'drum');
  const y = full.opponent.body.linvel().y;
  assert.ok(y > 4 && full.player.body.linvel().z < -1);
  assert.ok(full.player.special.speed < .25);
  assert.ok(spin(t, 'drum', { charge: false }).opponent.body.linvel().y < 1);
  assert.ok(spin(t, 'drum', { heavy: true }).opponent.body.linvel().y < y * .8);
  assert.ok(spin(t, 'drum', { braced: true }).opponent.body.linvel().y < y * .6);
});

test('Orbit deflects sideways, Duo twists and replicas receive the spin state', t => {
  const game = spin(t, 'spiral');
  assert.ok(game.opponent.body.linvel().x > 4 && game.player.body.linvel().x < -2);
  assert.ok(Math.abs(spin(t, 'twins').opponent.body.angvel().y) > 4);
  const replica = createReplica({ robots: [arenaBuild('spiral'), arenaBuild('drum')], round: 1, venue: 'forge' }, 1, () => {});
  replica.receive(JSON.parse(JSON.stringify(packState(game, 1))));
  assert.equal(replica.opponent.special.angle, game.player.special.angle);
  assert.equal(replica.opponent.special.speed, game.player.special.speed);
  assert.ok(replica.effects.some(effect => effect.heavy));
});

test('a punch into the wall scores once, driving into it alone awards nothing', t => {
  const game = duel(t, arenaBuild('punch').parts);
  place(game.player, 9);
  place(game.opponent, 12.1);
  advance(game, 1, { ...NEUTRAL, pulse: true });
  advance(game, 59);
  assert.equal(game.effects.filter(effect => effect.wall).length, 1);
  assert.ok(game.player.points > 9 * 1.7);
  assert.ok(game.player.wallUntil > game.elapsed);
  const solo = duel(t, starter());
  place(solo.opponent, 12.1, { forward: 10 });
  advance(solo, 60);
  assert.equal(solo.player.points + solo.opponent.points, 0);
});

test('an inverted fork needs the floor and a manual stroke to self-right', t => {
  const game = duel(t, arenaBuild('vault').parts);
  const { player } = game;
  const upright = () => rotate({ x: 0, y: 1, z: 0 }, player.body.rotation()).y;
  place(player, -6, { y: .75 });
  player.body.setRotation({ x: 1, y: 0, z: 0, w: 0 }, true);
  advance(game, 60);
  assert.ok(upright() < -.8);
  advance(game, 1, { ...NEUTRAL, pulse: true });
  advance(game, 8);
  assert.equal(player.special.righting, true);
  advance(game, 135);
  assert.ok(upright() > .9);
  assert.equal(player.points, 0);
  assert.equal(player.immobileTime, 0);
  const flying = duel(t, arenaBuild('vault').parts);
  place(flying.player, -6, { y: 3 });
  flying.player.body.setRotation({ x: 1, y: 0, z: 0, w: 0 }, true);
  advance(flying, 1, { ...NEUTRAL, pulse: true });
  advance(flying, 25);
  assert.equal(flying.player.special.spent, false);
  assert.ok(flying.player.body.linvel().y < 0);
});

test('camera holds its azimuth during a flip and widens to include an airborne rival', () => {
  const rig = {};
  const scene = { pos: {x:0, y:.54, z:0}, forward: {x:0, y:0, z:1}, aspect: 1.5, dt: DT };
  const normal = chaseCamera(rig, scene);
  const air = chaseCamera(rig, { ...scene, upright: -1, forward: {x:0, y:0, z:-1}, rival: {x:0, y:4, z:3} });
  assert.equal(rig.yaw, 0);
  assert.ok(air.eye.z < normal.eye.z);
  assert.ok(air.aim.y > normal.aim.y);
});

test('damaged AI pilots can close the gap instead of reversing endlessly outside weapon range', t => {
  const game = duel(t, arenaBuild('trio').parts, arenaBuild('vault').parts);
  let lastHit = 0;
  while (!game.result && game.elapsed < 100) {
    game.step();
    if (game.effects.some(e => e.kind === 'impact')) lastHit = game.elapsed;
    game.effects.length = 0;
    assert.ok(game.elapsed - lastHit < 20, 'twenty seconds without contact in an open arena');
  }
  assert.ok(game.result);
});
