import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { createSession, DURATION, DT, loadPhysics, rotate } from './arena.js';
import { trainingRivals } from './career.js';
import { FFA_LIMIT, spawnPoint, watchedRobot } from './ffa.js';
import { CLASSES, createReplica, NEUTRAL, packState } from './online-state.js';
import { VENUES } from './venues.js';
import { starter, validate } from './workshop.js';

before(loadPhysics);

function round(count, venue = 'forge') {
  const rivals = Array.from({ length: count - 1 }, (_, index) => ({ name: 'R' + (index + 1), parts: starter() }));
  return createSession(starter(), false, 'R0', { venue, rivals });
}

test('each field size has clear inward-facing starts for every venue', () => {
  const radius = 4.8;
  for (let count = 2; count <= 8; count++) {
    for (let i = 0; i < count; i++) {
      const { x, z } = spawnPoint(i, count);
      assert.ok(Math.max(Math.abs(x), Math.abs(z)) + radius < FFA_LIMIT);
      for (let j = 0; j < i; j++) {
        const other = spawnPoint(j, count);
        assert.ok(Math.hypot(x - other.x, z - other.z) > radius * 2);
      }
      for (const venue of Object.values(VENUES)) {
        for (const prop of [...venue.blocks, ...venue.rails ?? []]) {
          const dx = Math.max(0, Math.abs(x - prop.x) - prop.w / 2);
          const dz = Math.max(0, Math.abs(z - prop.z) - prop.d / 2);
          assert.ok(Math.hypot(dx, dz) > radius, venue.name);
        }
      }
    }
  }
  const game = round(8);
  try {
    assert.equal(new Set(game.robots.map(robot => robot.team)).size, 8);
    for (const { body } of game.robots) {
      const { x, z } = body.translation();
      const direction = rotate({ x: 0, y: 0, z: 1 }, body.rotation());
      assert.ok(x * direction.x + z * direction.z < -17);
    }
  } finally { game.dispose(); }
});

test('each class can fill a solo field with seven distinct legal robots', () => {
  for (const { budget } of Object.values(CLASSES)) {
    const rivals = trainingRivals(budget, 7);
    assert.equal(new Set(rivals.map(bot => bot.name)).size, 7);
    for (const rival of rivals) assert.deepEqual(validate(rival.parts, budget).issues, []);
  }
});

test('seat eight can pulse an opponent in front while a closer robot behind is unaffected', () => {
  const game = round(8);
  try {
    const [behind, ahead, , , , , , last] = game.robots;
    last.body.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
    for (const [robot, z] of [[last, 0], [behind, -3], [ahead, 4]]) {
      robot.body.setTranslation({ x: 0, y: .55, z }, true);
    }
    game.step(...Array(7).fill(NEUTRAL), { ...NEUTRAL, pulse: true });
    assert.equal(last.points, 12 * 1.7);
    assert.ok(ahead.modules.some(module => module.hp < module.maxHp));
    assert.ok(behind.modules.every(module => module.hp === module.maxHp));
  } finally { game.dispose(); }
});

test('Assembly Dome awards only the single active holder and ignores disabled cores', () => {
  const game = round(4, 'dome');
  try {
    const [first, second] = game.robots;
    first.body.setTranslation({ x: -2, y: .5, z: 0 }, true);
    second.body.setTranslation({ x: 2, y: .5, z: 0 }, true);
    const tick = () => game.step(...Array(4).fill(NEUTRAL));
    tick();
    assert.equal(second.points, 0);
    first.modules[0].hp = 0;
    tick();
    assert.equal(second.points, DT * 4);
    assert.equal(first.points, 0);
  } finally { game.dispose(); }
});

test('a spectator follows a living robot, last core wins and exit order outranks points', () => {
  const game = round(4);
  try {
    const [a, b, c, d] = game.robots;
    a.points = 1000;
    b.points = 800;
    a.modules[0].hp = 0;
    game.step();
    assert.equal(watchedRobot(game), b);
    b.modules[0].hp = 0;
    game.step();
    assert.equal(game.result, null);
    assert.equal(watchedRobot(game), c);
    c.modules[0].hp = 0;
    game.step();
    assert.equal(watchedRobot(game), d);
    assert.equal(game.result.winner, 3);
    assert.deepEqual(game.result.rows.map(row => row.index), [3, 2, 1, 0]);
    const start = { mode: 'ffa', venue: game.venue, round: 1, slots: [0, 1, 3, 7],
      robots: game.robots.map(robot => ({ name: robot.name, parts: starter() })) };
    for (const slot of start.slots) {
      const copy = createReplica(start, slot, () => {});
      copy.receive(packState(game, 1));
      assert.equal(copy.player.index, start.slots.indexOf(slot));
      assert.equal(copy.result.winner, 3);
      assert.equal(watchedRobot(copy).name, 'R3');
    }
  } finally { game.dispose(); }
});

test('timeout compares only survivors, identical rounded scores and simultaneous final losses are ties', () => {
  for (const [score, disabled, winner] of [[23.4, false, 1], [20.4, false, -1], [23.4, true, -1]]) {
    const game = round(3);
    try {
      game.robots[2].points = 500;
      game.robots[2].modules[0].hp = 0;
      game.step();
      game.robots[0].points = 20;
      game.robots[1].points = score;
      if (disabled) game.robots[0].modules[0].hp = game.robots[1].modules[0].hp = 0;
      game.elapsed = DURATION - DT;
      game.step();
      assert.equal(game.result.winner, winner);
      assert.equal(game.result.rows[2].rank, 3);
    } finally { game.dispose(); }
  }
});
