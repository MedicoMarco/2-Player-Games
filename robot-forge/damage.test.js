import { before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, damageStage, loadPhysics } from './arena.js';
import { arenaBuild } from './workshop.js';
import { createReplica, NEUTRAL, packState } from './online-state.js';
import { BoxGeometry, SphereGeometry } from './vendor/three.module.min.js';
import { dentGeometry, impactResponse } from './damage-visuals.js';
import { automaticQuality, GRAPHICS, renderDensity } from './graphics.js';
import { restoreBook } from './storage.js';

before(loadPhysics);

test('one saved graphics preset determines damage and particles even for older saves', () => {
  for (const [quality, expected] of Object.entries({
    low: 'classic', medium: 'standard', high: 'detailed', ultra: 'detailed',
  })) {
    for (const damage of ['auto', 'classic', 'standard', 'detailed']) {
      const { settings } = restoreBook({ version: 1, settings: { quality, damage, particles: false } });
      assert.equal(settings.quality, quality);
      assert.equal(GRAPHICS[settings.quality].damage, expected);
      assert.equal('damage' in settings, false);
      assert.equal('particles' in settings, false);
    }
  }
  const { settings } = restoreBook({ version: 1, settings: { quality: 'invalid' } });
  assert.equal(settings.quality, 'auto');
  assert.equal(automaticQuality({ deviceMemory: 4 }), 'low');
  assert.equal(automaticQuality({ hardwareConcurrency: 2 }), 'low');
  assert.equal(automaticQuality({ touch: true }), 'medium');
  assert.equal(automaticQuality({ hardwareConcurrency: 8, deviceMemory: 8 }), 'high');
});

test('profiles cap pixel count and progressively enable scenery, detail and effects', () => {
  const levels = Object.values(GRAPHICS);
  for (const [i, level] of levels.entries()) {
    assert.equal(renderDensity(level, 390, 844, 3), level.density);
    for (const [w, h] of [[3840, 2160], [1920, 1080], [390, 844]]) {
      const ratio = renderDensity(level, w, h, 1);
      assert.ok(ratio > 0 && ratio <= 1);
      assert.ok(Math.floor(w * ratio) * Math.floor(h * ratio) <= level.pixels);
    }
    if (!i) continue;
    for (const key of ['density', 'pixels', 'shadow', 'crowdRows', 'smoke', 'sparks', 'heavy', 'chips', 'impactLimit']) {
      assert.ok(level[key] > levels[i-1][key], key);
    }
    assert.ok(level.trim <= levels[i-1].trim);
  }
  assert.equal(GRAPHICS.low.reflections, false);
  assert.equal(GRAPHICS.low.spotlights, false);
  assert.equal(GRAPHICS.low.smoke, 0);
  assert.equal(GRAPHICS.high.spotlights, true);
});

test('panel reactions follow mounting position, rotation and the fraction of health lost', () => {
  const front = { x: 0, z: 1, turn: 0 };
  assert.deepEqual(impactResponse(front, .25), { side: 0, front: 1, strength: 1 });
  assert.ok(impactResponse(front, .03).strength < impactResponse(front, .15).strength);
  assert.equal(impactResponse({ ...front, turn: 1 }, .25).side, -1);
  assert.equal(impactResponse({ ...front, z: -1 }, .25).front, -1);
  const box = new BoxGeometry(1, 1, 1);
  const rear = dentGeometry(box, 'critical', 1, -1);
  const nose = dentGeometry(box, 'critical', 1, 1);
  assert.notDeepEqual(rear.attributes.position.array, nose.attributes.position.array);
});

test('dents grow on panels and curved parts without changing the shared undamaged geometry', () => {
  for (const original of [new BoxGeometry(1, .4, .7), new SphereGeometry(1, 20, 14)]) {
    const pristine = original.attributes.position.array.slice();
    assert.equal(dentGeometry(original, '', 1), original);
    const distance = stage => {
      const a = dentGeometry(original, stage, 1);
      const b = dentGeometry(original, stage, -1);
      assert.ok(a.attributes.normal.array.every(Number.isFinite));
      assert.ok(a.boundingSphere.radius > 0);
      return a.attributes.position.array.reduce((sum, value, i) =>
        sum + Math.abs(value - b.attributes.position.array[i]), 0);
    };
    const amounts = ['scratched', 'worn', 'critical', 'off'].map(distance);
    assert.ok(amounts.every((n, i) => n > (amounts[i-1] ?? 0)));
    assert.deepEqual(original.attributes.position.array, pristine);
  }
});

test('inspection uses upgraded health and leaves the design, core and other copies intact', () => {
  const design = arenaBuild('trio');
  const original = structuredClone(design);
  const session = createSession(design.parts, true, design.name, { playerLevels: { punch: 2 } });
  try {
    const [core, first, second] = session.player.modules;
    assert.equal(session.testHit(0), 0);
    assert.equal(session.testHit(100), 0);
    assert.equal(core.hp, core.maxHp);
    assert.equal(damageStage(first), '');
    for (const stage of ['scratched', 'worn', 'critical', 'off']) {
      assert.equal(session.testHit(1), first.maxHp / 4);
      assert.equal(damageStage(first), stage);
    }
    assert.equal(session.testHit(1), 0);
    assert.equal(session.fragments.length, 1);
    assert.equal(session.effects.filter(e => e.broken).length, 1);
    assert.equal(session.player.points, 0);
    assert.equal(second.hp, second.maxHp);
    session.step({ ...NEUTRAL, use_punch: true });
    assert.deepEqual(session.player.moves.map(m => m.index), [2]);
    assert.deepEqual(design, original);
  } finally { session.dispose(); }
  const duel = createSession(design.parts, false);
  try {
    assert.equal(duel.testHit, undefined);
    assert.equal(damageStage(duel.player.modules[1]), '');
    duel.step({ ...NEUTRAL, testHit: 1 }, NEUTRAL);
    assert.equal(duel.fragments.length, 0);
  } finally { duel.dispose(); }
});

test('mirrored parts separate in opposite directions and disappear for both peers after landing', () => {
  const build = arenaBuild('trio');
  const session = createSession(build.parts, true);
  const replica = createReplica({ robots: [build], round: 1, venue: 'forge' }, 0, () => {});
  const sync = () => replica.receive(JSON.parse(JSON.stringify(packState(session, 1))));
  try {
    for (let i = 0; i < 30; i++) session.step(NEUTRAL);
    for (const index of [1, 2]) for (let i = 0; i < 4; i++) session.testHit(index);
    const [a, b] = session.fragments;
    assert.ok(a.body.linvel().x < 0 && b.body.linvel().x > 0);
    assert.ok(a.body.angvel().z * b.body.angvel().z < 0);
    sync();
    assert.equal(replica.fragments.length, 2);
    assert.equal(replica.fragments[0].owner, session.player.index);
    assert.equal(replica.effects.filter(e => e.broken).length, 2);
    assert.equal(replica.fragments[0].expires, a.expires);
    assert.equal(damageStage(replica.player.modules[1]), 'off');
    for (let i = 0; i < 18; i++) session.step(NEUTRAL);
    assert.ok(a.body.translation().y > 1);
    sync();
    replica.animate(.2);
    assert.ok(replica.fragments[0].body.translation().y > 1);
    for (let i = 0; i < 200; i++) session.step(NEUTRAL);
    assert.ok(a.body.translation().y < 1 && a.body.translation().y > 0);
    for (let i = 0; i < 265; i++) session.step(NEUTRAL);
    sync();
    assert.equal(session.fragments.length, 0);
    assert.equal(replica.fragments.length, 0);
  } finally { session.dispose(); }
});
