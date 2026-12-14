import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, DT, LIMIT, loadPhysics } from './arena.js';
import { chaseCamera } from './camera.js';
import { arenaBuild } from './workshop.js';
import { NEUTRAL, createReplica, packState } from './online-state.js';
import { recordRound } from './replay.js';
import { railPosition, VENUES } from './venues.js';

before(async () => { await loadPhysics(); });

const camera = {
  pos: { x: 0, y: .54, z: 0 }, forward: { x: 0, z: 1 }, aspect: 1.5, dt: DT,
};
test('Camera defaults halfway between low and raised and uses the shortest turn', () => {
  const normal = chaseCamera({}, camera);
  const pitch = height => {
    const { eye } = chaseCamera({}, { ...camera, height });
    return Math.atan2(eye.y - camera.pos.y, -eye.z);
  };
  assert.ok(normal.eye.y > 4.4 && normal.eye.y < 4.5);
  assert.ok(Math.abs((pitch('low') + pitch('raised')) / 2 - pitch('normal')) < 1e-6);
  assert.ok(pitch('high') > pitch('raised'));
  const rig = { yaw: Math.PI - .01 };
  chaseCamera(rig, { ...camera, forward: { x: -.01, z: -1 } });
  assert.ok(rig.yaw > Math.PI - .01 && rig.yaw < Math.PI + .01);
});

test('Reversing to a wall or corner and driving away preserves camera height, distance and aim', () => {
  for (const height of ['low', 'normal', 'raised', 'high']) {
    for (const aspect of [.6, 1.8]) for (const direction of [0, Math.PI / 4, Math.PI / 2, Math.PI]) {
      const forward = { x: Math.sin(direction), z: Math.cos(direction) };
      const settings = { ...camera, height, aspect, forward };
      const rig = {};
      const start = chaseCamera(rig, settings);
      for (const d of [5, 9, 12, LIMIT - .5, 11, 6, 0]) {
        const distance = d / Math.max(Math.abs(forward.x), Math.abs(forward.z));
        const pos = { x: -distance * forward.x, y: .54, z: -distance * forward.z };
        const shot = chaseCamera(rig, { ...settings, pos });
        for (const point of ['eye', 'aim']) {
          assert.equal(shot[point].y, start[point].y);
          for (const axis of ['x', 'z']) {
            assert.ok(Math.abs(shot[point][axis] - pos[axis] - start[point][axis]) < 1e-6);
          }
        }
      }
    }
  }
});

function round(t) {
  const game = createSession(arenaBuild('trio').parts, false, 'Trio', {
    venue: 'gates', opponent: arenaBuild('drum').parts,
  });
  t.after(() => game.dispose());
  return game;
}

test('Schleusenwerk moves on both axes and its sliding gates physically displace a bot', t => {
  const rails = VENUES.gates.rails;
  assert.equal(rails.length, 4);
  for (const rail of rails) {
    const axis = rail.axis ?? 'x';
    const fixed = axis === 'x' ? 'z' : 'x';
    const start = railPosition(rail, 0), end = railPosition(rail, Math.PI / rail.speed);
    assert.equal(start[fixed], end[fixed]);
    assert.ok(Math.abs(start[axis] - rail[axis]) < 1e-6);
    assert.ok(Math.abs(start[axis] - end[axis]) > 4);
  }
  const game = round(t);
  const body = game.player.body;
  body.setTranslation({ x: 4.2, y: .55, z: 0 }, true);
  for (let i = 0; i < 170; i++) game.step(NEUTRAL, NEUTRAL);
  assert.ok(body.translation().x < 3.2);
});

test('A complete duel replays independently, including fragments, damage and the last tick', t => {
  const game = round(t);
  const replay = recordRound(game);
  const hp = game.player.modules.map(m => m.hp);
  let firstDebris, tick = 0;
  while (!game.result && tick++ < 10801) {
    game.step(NEUTRAL);
    const effects = game.effects.length;
    replay.capture();
    assert.equal(game.effects.length, effects);
    game.effects.length = 0;
    if (!firstDebris && game.fragments.length) firstDebris = game.elapsed;
  }
  assert.ok(game.result && firstDebris);
  assert.equal(replay.duration, game.elapsed);
  const result = JSON.stringify(packState(game, 1));
  assert.ok(replay.seek(firstDebris + .1, true).fragments.length);
  const start = replay.seek(0, true);
  assert.deepEqual(start.player.modules.map(m => m.hp), hp);
  assert.equal(start.fragments.length, 0);
  const end = replay.seek(replay.duration);
  assert.equal(end.elapsed, game.elapsed);
  assert.deepEqual(end.player.modules.map(m => m.hp), game.player.modules.map(m => m.hp));
  assert.equal(end.opponent.points, game.opponent.points);
  assert.equal(JSON.stringify(packState(game, 1)), result);
});

test('Joining in progress records from the first visible frame and interpolates for player two', t => {
  const game = round(t);
  const remote = createReplica({
    round: 1, venue: 'gates', robots: game.robots.map(bot => ({
      name: bot.name, parts: bot.modules.map(m => m.part),
    })),
  }, 1, () => {});
  game.elapsed = 12.35;
  remote.receive(packState(game, 1));
  const replay = recordRound(remote);
  const x = remote.player.body.translation().x;
  game.opponent.body.setTranslation({ x: x + 3, y: .5, z: 0 }, true);
  game.elapsed += .12;
  remote.receive(packState(game, 1));
  remote.animate(.1);
  replay.capture();
  const mid = replay.seek(.06, true);
  assert.equal(mid.player.index, 1);
  assert.ok(Math.abs(mid.player.body.translation().x - (x + remote.player.body.translation().x) / 2) < 1e-6);
  assert.equal(replay.seek(replay.duration).elapsed, game.elapsed);
});
