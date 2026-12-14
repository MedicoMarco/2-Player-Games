import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, loadPhysics } from './arena.js';
import { PARTS, SERIES, arenaBuild, selectedAction, validate } from './workshop.js';
import { createReplica, NEUTRAL, packState } from './online-state.js';

before(loadPhysics);

test('each key starts all intact copies together without blocking another group', () => {
  const session = createSession(arenaBuild('trio').parts, true);
  try {
    const { player } = session;
    const punch = { ...NEUTRAL, use_punch: true };
    session.step(punch);
    assert.deepEqual(player.moves.map(m => m.index), [1, 2]);
    assert.equal(player.moves[0].start, player.moves[1].start);
    assert.equal(player.cooldowns.twins, 0);
    session.step({ ...punch, use_twins: true });
    assert.deepEqual(player.moves.map(m => m.index), [1, 2, 3]);
    assert.ok(player.cooldowns.punch < PARTS.punch.pulse.cooldown);
    assert.equal(player.cooldowns.twins, PARTS.twins.pulse.cooldown);
    player.modules[1].hp = 0;
    session.step(NEUTRAL);
    assert.deepEqual(player.moves.map(m => m.index), [2, 3]);
    for (let i = 0; i < 145; i++) session.step(NEUTRAL);
    session.step({ ...punch, use_twins: true });
    assert.deepEqual(player.moves.map(m => m.index), [2]);
  } finally { session.dispose(); }
});

test('instant effects fire once per copy and share one cooldown', () => {
  const parts = arenaBuild('trio').parts.map(p => p.type === 'punch' ? { ...p, type: 'pulse' } : p);
  const session = createSession(parts, true);
  try {
    const fire = { ...NEUTRAL, use_pulse: true };
    session.step(fire);
    session.step(fire);
    assert.equal(session.effects.filter(effect => effect.kind === 'pulse').length, 2);
  } finally { session.dispose(); }
});

test('switches preserve the ongoing animation and cooldown and skip lost parts online and offline', () => {
  const design = arenaBuild('tandem');
  const session = createSession(design.parts, true);
  try {
    const { player } = session;
    const hit = { ...NEUTRAL, pulse: true };
    const cycle = { ...NEUTRAL, cycle: true };
    session.step(hit);
    const initial = player.special.index;
    session.step(cycle);
    session.step(hit);
    assert.equal(selectedAction(player).part.type, 'twins');
    assert.equal(player.special.index, initial);
    assert.ok(player.pulse > 2.7);
    const observer = createReplica({ robots: [design], round: 7, venue: 'forge' }, 0, () => {});
    observer.receive(packState(session, 7));
    assert.equal(selectedAction(observer.player).part.type, 'twins');
    assert.deepEqual(observer.player.moves.map(m => m.index), [initial, player.actionIndex]);
    assert.deepEqual(observer.player.cooldowns, player.cooldowns);
    for (let i = 0; i < 230; i++) session.step(NEUTRAL);
    session.step(hit);
    assert.equal(player.special.index, player.actionIndex);
    assert.notEqual(player.special.index, initial);
    selectedAction(player).hp = 0;
    session.step(NEUTRAL);
    assert.equal(player.special, null);
    assert.equal(selectedAction(player).part.type, 'punch');
    session.step(cycle);
    assert.equal(selectedAction(player).part.type, 'punch');
  } finally { session.dispose(); }
});

test('the delayed action cannot hit a robot arriving after its active window', () => {
  const match = createSession(arenaBuild('pendulum').parts, false, 'A', { opponent: arenaBuild('claw').parts });
  try {
    match.step({ ...NEUTRAL, pulse: true }, NEUTRAL);
    for (let i = 0; i < 55; i++) match.step(NEUTRAL, NEUTRAL);
    match.opponent.body.setTranslation({ x: -1.5, y: .54, z: -3.96 }, true);
    for (let i = 0; i < 15; i++) match.step(NEUTRAL, NEUTRAL);
    assert.equal(match.player.special.spent, false);
    assert.equal(match.player.points, 0);
  } finally { match.dispose(); }
});

for (const type of Object.keys(SERIES)) {
  test(type + ' activates at close range and replicates the action', () => {
    const build = arenaBuild(type);
    const rival = arenaBuild('drum');
    assert.deepEqual(validate(build.parts, 65).issues, []);
    const match = createSession(build.parts, false, build.name, { opponent: rival.parts });
    try {
      const { player, opponent } = match;
      player.body.setTranslation({ x: 0, y: .54, z: -1.52 }, true);
      opponent.body.setTranslation({ x: 0, y: .54, z: 1.52 }, true);
      match.step({ ...NEUTRAL, pulse: true }, NEUTRAL);
      assert.equal(player.points, 0);
      const delay = PARTS[build.parts[1].type].pulse.delay ?? .07;
      while (match.elapsed < delay) {
        assert.equal(player.points, 0);
        match.step(NEUTRAL, NEUTRAL);
      }
      match.step(NEUTRAL, NEUTRAL);
      const points = player.points;
      assert.ok(points > 0);
      const { x, y } = opponent.body.linvel();
      if (type === 'spiral') assert.ok(x > 0 && x < 1);
      if (type === 'vault') assert.ok(y > 3 && y < 5);
      if (type === 'drum') assert.ok(y > 0 && y < 1);
      if (type === 'claw') assert.ok(opponent.slowedUntil > match.elapsed + .55);
      if (type === 'punch') assert.ok(opponent.body.linvel().z > 5 && player.body.linvel().z < -1);
      if (type === 'pendulum') assert.equal(points, 32 * 1.7);
      if (type === 'twins') assert.ok(Math.abs(opponent.body.angvel().y) > .05);
      const replica = createReplica({ robots: [build, rival], round: 1, venue: 'forge' }, 1, () => {});
      replica.receive(packState(match, 1));
      const rotating = !!PARTS[build.parts[1].type].pulse.tick;
      assert.equal(replica.opponent.special.spent, !rotating);
      assert.equal(replica.player.slowedUntil, opponent.slowedUntil);
      assert.equal(replica.effects.filter(e => e.heavy).length, rotating ? 0 : type === 'trio' ? 2 : 1);
      if (type === 'trio') assert.ok(Math.abs(points - 2 * 9 * 1.45) < .001);
      for (let i = 0; i < 160; i++) match.step(NEUTRAL, NEUTRAL);
      assert.equal(player.special, null);
      assert.ok(opponent.slowedUntil < match.elapsed);
      assert.equal(match.effects.filter(e => e.heavy).length, 0);
    } finally { match.dispose(); }
  });

  test(type + ' cannot hit across the arena', () => {
    const match = createSession(arenaBuild(type).parts, false);
    try {
      for (let i = 0; i < 160; i++) match.step({ ...NEUTRAL, pulse: i === 0 }, NEUTRAL);
      assert.equal(match.player.points, 0);
      assert.equal(match.player.special, null);
    } finally { match.dispose(); }
  });
}
