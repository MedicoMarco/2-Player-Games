import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession, DURATION, DT, loadPhysics, rotate } from './arena.js';
import { BUDGET, CORE, PAINTS, PARTS, cellKey, mount, normalizeParts, reflected, replaceHistory, starter,
  stepHistory, turnGroup, validate } from './workshop.js';
import { restoreBook } from './storage.js';

const idle = { forward: 0, turn: 0, strafe: 0, boost: false, pulse: false, stability: false };
const place = (type, x, z, level = 0, turn = 0) => ({ type, x, z, level, turn, paint: PAINTS[0] });

test('mounting validates connections, both levels, mirrored positions and occupied cells', () => {
  const design = starter();
  assert.deepEqual(validate(design).issues, []);
  const one = place('deck', 2, 0, 0, 1);
  const two = reflected(one);
  assert.deepEqual([two.x, two.turn], [-2, 3]);
  const result = mount(design, [one, two]);
  assert.equal(result.parts.length, design.length + 2);
  assert.ok(mount(design, [one, one]).error);
  assert.ok(mount(design, [place('omni', 1, 0, 1)]).error);
  assert.ok(mount(design, [place('deck', 3, 3)]).error);
  assert.ok(mount(result.parts, [place('light', 2, 0, 1)]).parts);
  const [a, b] = turnGroup([place('deck', 1, 1), place('light', 2, 1, 1)], { x: 1, z: 1 }, 1);
  assert.deepEqual([cellKey(a), cellKey(b), b.turn], ['1:1:0', '1:0:1', 1]);
});

test('drafts report missing drives, disconnected parts and budget overruns; edit history is reversible', () => {
  const design = starter();
  const change = [...design, place('armor', 3, 3)];
  assert.equal(validate(change).loose.length, 1);
  assert.equal(validate([{ ...CORE }]).driveCount, 0);
  const expensive = [CORE, ...Array.from({ length: 7 }, (_, index) => place('walker', index - 3, 1))];
  assert.ok(validate(expensive).total > BUDGET);
  const edited = replaceHistory({ past: [], parts: design, future: [] }, change);
  const undone = stepHistory(edited, true);
  assert.deepEqual(undone.parts, design);
  assert.deepEqual(stepHistory(undone, false).parts, change);
  assert.deepEqual(replaceHistory(undone, [...design]).future, []);
});

test('local snapshots keep custom builds and reject malformed modules without losing the core', () => {
  const raw = { version: 1, revision: 42, active: 'mine', settings: { quality: 'high', sound: false }, builds: [
    { id: 'mine', name: ' Probe ', parts: [...starter(), place('wheel', 1, 0, 1), place('deck', 7, 2), null] },
    { id: 'mine', name: 'Doppelt', parts: [] },
  ] };
  const book = restoreBook(JSON.parse(JSON.stringify(raw)));
  assert.equal(book.active, 'mine');
  assert.equal(book.builds[0].name, 'Probe');
  assert.deepEqual(book.builds[0].parts, starter());
  assert.equal(book.builds.length, 1);
  assert.deepEqual(book.settings, { quality: 'high', camera: 'normal', sound: false, commentator: true, invertOrbit: false, bindings: {} });
  for (const camera of ['low', 'normal', 'raised', 'high']) {
    assert.equal(restoreBook({ ...raw, settings: { camera } }).settings.camera, camera);
  }
  assert.deepEqual(normalizeParts(['invalid']), [CORE]);
  assert.equal(restoreBook(null).builds[0].name, 'Funke');
});

test('one basic rammer replaces only the untouched original preset', () => {
  const fresh = restoreBook(null);
  assert.equal(fresh.builds.length, 1);
  const basic = fresh.builds[0];
  assert.deepEqual(basic.parts.map(p => p.type), ['core','wheel','wheel','buffer','deck']);
  assert.deepEqual(validate(basic.parts).issues, []);
  const old = { ...basic, parts: starter() };
  const copy = { ...old, id: 'custom' };
  const restored = restoreBook({ version: 1, builds: [old, copy] });
  assert.deepEqual(restored.builds, [basic, copy]);
  old.parts[1].paint = '#abcdef';
  assert.deepEqual(restoreBook({ version: 1, builds: [old] }).builds, [old]);
});

test('all five drives propel a robot; omni rollers provide lateral movement', async () => {
  await loadPhysics();
  const replaceDrive = type => starter().map(part => part.type === 'wheel' ? { ...part, type } : part);
  const speeds = [];
  for (const type of ['wheel', 'omni', 'track', 'strider', 'walker']) {
    const practice = createSession(replaceDrive(type), true);
    try {
      for (let frame = 0; frame < 120; frame++) practice.step({ ...idle, forward: 1 });
      assert.ok(practice.player.body.translation().z > -2, type);
      speeds.push(practice.player.body.linvel().z.toFixed(1));
    } finally { practice.dispose(); }
  }
  assert.equal(new Set(speeds).size, 5);
  const omni = createSession(replaceDrive('omni'), true);
  try {
    for (let frame = 0; frame < 80; frame++) omni.step({ ...idle, strafe: 1 });
    assert.ok(omni.player.body.translation().x > .5);
  } finally { omni.dispose(); }
});

test('driving cannot lift a bot off its side without a gyro', async () => {
  await loadPhysics();
  const practice = createSession(starter(), true);
  try {
    practice.player.body.setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 }, true);
    for (let frame = 0; frame < 166; frame++) practice.step({ ...idle, forward: .7, turn: .5 });
    const up = rotate({ x: 0, y: 1, z: 0 }, practice.player.body.rotation());
    assert.ok(up.y < .45);
  } finally { practice.dispose(); }
});

test('a pulse hits multiple modules, respects cooldown and can detach a disabled module', async () => {
  await loadPhysics();
  const match = createSession(starter(), false);
  try {
    const stage = () => {
      match.player.body.setTranslation({ x: 0, y: .54, z: 0 }, true);
      match.opponent.body.setTranslation({ x: 0, y: .54, z: 3.5 }, true);
      match.player.body.setRotation({x:0,y:0,z:0,w:1},true);
      match.opponent.body.setRotation({x:0,y:1,z:0,w:0},true);
      for (const r of match.robots) { r.body.setLinvel({x:0,y:0,z:0},true); r.body.setAngvel({x:0,y:0,z:0},true); }
    };
    stage();
    match.step({ ...idle, pulse: true }, idle);
    const damage = PARTS.pulse.pulse.damage;
    assert.ok(match.player.points > damage && match.player.points <= damage * 1.7 + 1e-6);
    const damaged = match.opponent.modules.filter(m => m.hp < m.maxHp);
    assert.ok(damaged.length >= 2 && damaged.length <= 3);
    const target = match.opponent.modules.find(m => m.part.type === 'buffer');
    assert.equal(target.hp, target.maxHp - damage);
    const after = match.player.points;
    match.step({ ...idle, pulse: true }, idle);
    assert.equal(match.player.points, after);
    for (let shot = 0; shot < Math.ceil(target.maxHp / damage) && target.hp > 0; shot++) {
      stage();
      match.player.pulse = 0;
      match.step({ ...idle, pulse: true }, idle);
    }
    assert.equal(target.hp, 0);
    assert.ok(match.fragments.length >= 1);
  } finally { match.dispose(); }
});

test('the AI earns points in a full match and the timer decides a close result', async () => {
  await loadPhysics();
  const match = createSession(starter(), false);
  try {
    for (let frame = 0; frame < DURATION / DT && !match.result; frame++) {
      match.step(idle);
      match.effects.length = 0;
    }
    assert.ok(match.opponent.points > 0);
    assert.equal(match.result.winner, 1);
  } finally { match.dispose(); }
  const timed = createSession(starter(), false);
  try {
    timed.elapsed = DURATION - DT;
    timed.player.points = 8;
    timed.opponent.points = 3;
    timed.step(idle);
    assert.deepEqual(timed.result, { winner: 0, reason: 'Zeit abgelaufen' });
  } finally { timed.dispose(); }
});
