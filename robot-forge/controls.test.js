import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assignBinding, bindingsFor, bindDriveButton, driveAxes, gridStep } from './controls.js';
import { createSession, loadPhysics, rotate } from './arena.js';
import { ACTION_TYPES, actionTypes, arenaBuild, starter } from './workshop.js';
import { restoreBook } from './storage.js';

test('secondary touches fire immediately, once per tap, preserving keyboard and mouse clicks', () => {
  const button = new EventTarget();
  let taps = 0;
  bindDriveButton(button, () => taps++);
  const send = (type, pointerType, detail = 1) => button.dispatchEvent(Object.assign(
    new Event(type, { cancelable: true }), { pointerType, detail, isPrimary: false, pointerId: 2 }));
  assert.equal(send('pointerdown', 'touch'), false);
  assert.equal(taps, 1);
  send('click', 'touch');
  send('click', '');
  assert.equal(taps, 1);
  send('pointerdown', 'touch');
  send('pointerdown', 'pen');
  send('click', 'pen');
  assert.equal(taps, 3);
  send('click', '', 0);
  send('pointerdown', 'mouse');
  send('click', 'mouse');
  assert.equal(taps, 5);
  button.disabled = true;
  send('pointerdown', 'touch');
  assert.equal(taps, 5);
});

test('one key per type, collision swaps and preferences survive a reload and build change', () => {
  const types = actionTypes(arenaBuild('trio').parts);
  assert.deepEqual(types, ['punch', 'twins']);
  const auto = bindingsFor(types, {});
  assert.equal(auto.punch, 'E');
  assert.equal(auto.twins, 'F');
  assert.deepEqual(assignBinding(types, {}, 'punch', 'X'), { punch: 'X', twins: 'F' });
  const saved = assignBinding(types, {}, 'punch', 'F');
  assert.deepEqual(saved, { punch: 'F', twins: 'E' });
  const book = restoreBook({ version: 1, settings: { bindings: { ...saved, drum: 'Q', invalid: 'R' } } });
  assert.deepEqual(book.settings.bindings, saved);
  const keys = bindingsFor(['twins', 'drum', 'punch'], book.settings.bindings);
  assert.equal(keys.punch, 'F');
  assert.equal(keys.twins, 'E');
  assert.equal(new Set(Object.values(keys)).size, ACTION_TYPES.length);
});

test('Tandem turns over 150 degrees in the first second and stops on release', async () => {
  await loadPhysics();
  for (const [key, sign] of [['KeyA', 1], ['KeyD', -1]]) {
    const session = createSession(arenaBuild('tandem').parts, true);
    try {
      const { body } = session.player;
      for (let i = 0; i < 60; i++) session.step(axes([key]));
      const facing = rotate({ x: 0, y: 0, z: 1 }, body.rotation());
      assert.ok(Math.atan2(sign * facing.x, facing.z) > Math.PI * 5 / 6);
      for (let i = 0; i < 30; i++) session.step(axes([]));
      assert.ok(Math.abs(body.angvel().y) < .1);
    } finally { session.dispose(); }
  }
});

const axes = (keys, x = 0, strafe = false) => driveAxes(new Set(keys), { x, y: 0, strafe }, true);

test('keyboard, arrows and joystick move toward the same side of the chase camera', async () => {
  await loadPhysics();
  for (const [key, arrow, sign] of [['KeyA','ArrowLeft',-1], ['KeyD','ArrowRight',1]]) {
    assert.deepEqual(axes([key]), axes([arrow]));
    assert.deepEqual(axes([key]), axes([], sign));
    assert.deepEqual(axes([key, 'ShiftRight']), axes([], sign, true));
    for (const heading of [0, Math.PI / 2, Math.PI]) {
      const session = createSession(starter().map(p => p.type === 'wheel' ? { ...p, type: 'omni' } : p), true);
      try {
        const body = session.player.body;
        body.setRotation({ x: 0, y: Math.sin(heading / 2), z: 0, w: Math.cos(heading / 2) }, true);
        const right = v => -v.x * Math.cos(heading) + v.z * Math.sin(heading);
        for (let i = 0; i < 30; i++) session.step(axes([key, 'ShiftLeft']));
        assert.ok(sign * right(body.linvel()) > .5);
        for (let i = 0; i < 30; i++) session.step(axes([key]));
        const facing = rotate({ x: 0, y: 0, z: 1 }, body.rotation());
        assert.ok(sign * right(facing) > .3);
      } finally { session.dispose(); }
    }
  }
  assert.equal(axes(['KeyW']).forward, 1);
  assert.equal(axes(['ArrowDown']).forward, -1);
});

test('construction arrows follow the orbit camera through all quadrants', () => {
  for (let i = -10; i <= 10; i++) {
    const angle = i * .55;
    const right = gridStep(angle, 1, 0), up = gridStep(angle, 0, -1);
    assert.ok(right.x * Math.cos(angle) - right.z * Math.sin(angle) > .7);
    assert.ok(-up.x * Math.sin(angle) - up.z * Math.cos(angle) > .7);
  }
});
