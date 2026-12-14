import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { createSession, DURATION, DT, loadPhysics } from './arena.js';
import { bossDesign } from './coop.js';
import { createReplica, NEUTRAL, packState } from './online-state.js';
import { PARTS, starter } from './workshop.js';

before(loadPhysics);

function open(division) {
  const boss = bossDesign(division);
  return createSession(starter(), false, 'Alpha', {
    teammate: { name: 'Beta', parts: starter() }, opponent: boss.parts, opponentName: boss.name, opponentArmor: boss.armor,
  });
}

test('both teammates spawn on the same side and the boss scales with the selected class', () => {
  const cores = ['light', 'middle', 'heavy'].map(division => {
    const match = open(division);
    try {
      const { player, teammate, opponent } = match;
      assert.deepEqual(match.robots.map(robot => robot.team), [0, 0, 1]);
      assert.equal(player.body.translation().z, teammate.body.translation().z);
      assert.ok(Math.abs(player.body.translation().x - teammate.body.translation().x) > 5);
      assert.ok(opponent.body.translation().z > 0);
      return opponent.modules[0].maxHp;
    } finally { match.dispose(); }
  });
  assert.ok(cores[0] > PARTS.core.hp && cores[1] > cores[0] && cores[2] > cores[1]);
});

test('an ally cannot score by hitting a teammate, while Titan still takes damage', () => {
  const match = open('middle');
  try {
    const { player, teammate, opponent } = match;
    player.body.setTranslation({ x: 0, y: .54, z: 0 }, true);
    teammate.body.setTranslation({ x: 0, y: .54, z: 3 }, true);
    const allyHealth = teammate.modules.map(module => module.hp);
    match.step({ ...NEUTRAL, pulse: true }, NEUTRAL);
    assert.deepEqual(teammate.modules.map(module => module.hp), allyHealth);
    assert.equal(player.points, 0);
    assert.equal(teammate.points, 0);

    teammate.body.setTranslation({ x: 0, y: .54, z: 4 }, true);
    player.body.setLinvel({ x: 0, y: 0, z: 6 }, true);
    teammate.body.setLinvel({ x: 0, y: 0, z: -6 }, true);
    for (let frame = 0; frame < 13; frame++) match.step(NEUTRAL, NEUTRAL);
    assert.deepEqual(teammate.modules.map(module => module.hp), allyHealth);
    assert.equal(player.points, 0);
    assert.equal(teammate.points, 0);

    teammate.body.setTranslation({ x: 8, y: .54, z: -4 }, true);
    player.body.setTranslation({ x: 0, y: .54, z: 0 }, true);
    opponent.body.setTranslation({ x: 0, y: .54, z: 3.45 }, true);
    player.pulse = 0;
    match.step({ ...NEUTRAL, pulse: true }, NEUTRAL);
    assert.equal(player.points, 12 * 1.7);
    assert.ok(opponent.modules.some(module => module.hp < module.maxHp));
  } finally { match.dispose(); }
});

test('both seats receive the same boss victory after one teammate is knocked out', () => {
  const match = open('middle');
  try {
    match.player.modules[0].hp = 0;
    match.step({ ...NEUTRAL, boost: true, pulse: true }, NEUTRAL);
    assert.equal(match.result, null);
    assert.equal(match.player.boost, 0);
    assert.equal(match.player.pulse, 0);
    match.opponent.modules[0].hp = 0;
    match.step(NEUTRAL, NEUTRAL);
    const packet = {
      mode: 'coop', venue: match.venue, round: 7,
      robots: match.robots.map(({ name, modules }) => ({
        name, parts: modules.map(module => module.part), maxHealth: modules.map(module => module.maxHp),
      })),
    };
    const snapshot = packState(match, 7);
    for (const seat of [0, 1]) {
      const replica = createReplica(packet, seat, () => {});
      replica.receive(snapshot);
      assert.deepEqual(replica.result, { winner: 0, reason: 'Bosskern deaktiviert' });
      assert.equal(replica.opponent.name, 'Titan');
      assert.equal(replica.opponent.modules[0].maxHp, Math.round(1.35 * PARTS.core.hp));
      assert.equal(replica.teammate.name, seat === 0 ? 'Beta' : 'Alpha');
    }
  } finally { match.dispose(); }
});

test('the team loses when both cores fail or the boss survives the timer', () => {
  const disabled = open('light');
  const timed = open('light');
  try {
    disabled.player.modules[0].hp = disabled.teammate.modules[0].hp = 0;
    disabled.step(NEUTRAL, NEUTRAL);
    assert.deepEqual(disabled.result, { winner: 1, reason: 'Beide Teamkerne deaktiviert' });
    timed.elapsed = DURATION - DT;
    timed.player.points = 5000;
    timed.teammate.points = 5000;
    timed.step(NEUTRAL, NEUTRAL);
    assert.deepEqual(timed.result, { winner: 1, reason: 'Zeit abgelaufen. Titan ist noch aktiv.' });
  } finally { disabled.dispose(); timed.dispose(); }
});
