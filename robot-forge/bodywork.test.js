import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS, liveryOf, withLivery, SHELLS, SERIES, arenaBuild, normalizeParts, withShell, validate, starter } from './workshop.js';
import { bodyStyle, createBodywork, wheelTravel } from './bodywork.js';
import * as T from './vendor/three.module.min.js';
import { encodeBlueprint, parseBlueprint } from './blueprint.js';
import { encodePlan, parsePlan } from './gallery.js';
import { restoreBook } from './storage.js';

test('body choices preserve paint, budget, weight and layout across file, garage and gallery', () => {
  for (const id of Object.keys(SERIES)) {
    const design = arenaBuild(id);
    const original = structuredClone(design);
    for (const shell of Object.keys(SHELLS)) {
      const parts = withShell(design.parts, shell);
      assert.equal(bodyStyle(parts).shell, shell);
      assert.deepEqual(validate(parts), validate(original.parts));
      assert.deepEqual(parts.slice(1), original.parts.slice(1));
      assert.equal(parts[0].paint, original.parts[0].paint);
      const build = { name: design.name, parts };
      assert.deepEqual(parseBlueprint(encodeBlueprint(build)).parts, parts);
      assert.deepEqual(parsePlan('preview', encodePlan(build, true, 1)).parts, parts);
      assert.deepEqual(restoreBook({ version: 1, builds: [{ id: 'a', ...build }] }).builds[0].parts, parts);
    }
    assert.deepEqual(design, original);
  }
});

test('old builds get a suitable shell, reject unknown styles and keep upper mounting points free', () => {
  const parts = starter();
  for (const shell of ['unknown', '__proto__', ['sprint'], {}]) {
    assert.deepEqual(normalizeParts(parts.map(p => ({ ...p, shell }))), parts);
  }
  const style = bodyStyle(parts);
  assert.ok(style.covered.has('0:0'));
  assert.ok(!style.covered.has('1:0'));
  assert.equal(bodyStyle(arenaBuild('trio').parts).shell, 'turbine');
  assert.equal(bodyStyle(arenaBuild('drum').parts).shell, 'bastion');
  assert.equal(bodyStyle(arenaBuild('spiral').parts).shell, 'sprint');
});

test('wheel motion is signed, independent per side and ignores sideways sliding and spawn jumps', () => {
  const origin = { x: 0, y: 0, z: 0 };
  const facing = { x: 0, y: 0, z: 1 };
  assert.equal(wheelTravel(null, origin, facing), 0);
  assert.equal(wheelTravel(origin, origin, facing), 0);
  assert.equal(wheelTravel(origin, { ...origin, x: .2 }, facing), 0);
  assert.equal(wheelTravel(origin, { ...origin, z: 9 }, facing), 0);
  for (const side of [-1, 1]) {
    assert.equal(wheelTravel(origin, { ...origin, z: side * .25 }, facing), side * .25);
    const after = { x: side * Math.cos(.1), y: 0, z: -side * Math.sin(.1) };
    assert.equal(Math.sign(wheelTravel({ ...origin, x: side }, after, facing)), -side);
  }
});

function testBodywork() {
  const material = new T.MeshBasicMaterial();
  const mesh = (parent, geometry, color, x, y, z) => {
    const obj = new T.Mesh(geometry, material);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  };
  return createBodywork({
    mesh, geometry: (_, build) => build(),
    box: (parent, w, h, d, x, y, z) => mesh(parent, new T.BoxGeometry(w, h, d), null, x, y, z),
    cylinder: (parent, r, h, x, y, z) => mesh(parent, new T.CylinderGeometry(r, r, h), null, x, y, z),
  });
}

test('every shell has a distinct front and keeps the neighbouring slots clear', () => {
  const bodywork = testBodywork();
  const profiles = new Set();
  for (const shell of Object.keys(SHELLS)) {
    const slope = new T.Group();
    slope.position.set(0, -.064, .10);
    slope.rotation.x = .609;
    bodywork.nose(slope, { shell, accent: '#40facc' }, '#8899aa');
    const { min, max } = new T.Box3().setFromObject(slope, true);
    assert.ok(min.x >= -.5 && max.x <= .5 && min.z >= -.5 && max.z <= .5, shell);
    assert.ok(min.y > -.44 && max.y < .31, shell);
    profiles.add(max.x.toFixed(3) + ',' + max.y.toFixed(3));
  }
  assert.equal(profiles.size, Object.keys(SHELLS).length);
});

test('wheel and track covers fold below the upper deck and leave no moving vents under an attachment', () => {
  const bodywork = testBodywork();
  for (const type of ['wheel', 'sprintwheel', 'omni', 'twinwheel', 'driftwheel', 'vector', 'pivottrack', 'track', 'racetrack', 'rocktrack', 'crawler']) {
    for (const shell of Object.keys(SHELLS)) {
      for (const covered of [true, false]) {
        const group = new T.Group(), animation = [];
        bodywork.fender(group, { shell }, null, animation, { type, x: -1, z: 0, turn: 0 }, covered);
        const bounds = new T.Box3().setFromObject(group, true);
        assert.ok(bounds.max.y < (covered ? .27 : .8), shell + " " + type + " " + bounds.max.y);
        assert.ok(bounds.min.y > -.4);
        assert.equal(animation.length, covered || shell === 'open' ? 0 : shell === 'turbine' ? 1 : 4);
      }
    }
  }
});

test('paint patterns survive saving, gallery and blueprint transfer without changing performance', () => {
  const design = starter();
  for (const pattern of Object.keys(PATTERNS)) {
    const colors = { base: '#123abc', accent: '#fedc98', pattern };
    const parts = withLivery(design, colors);
    const build = { name: 'Farbe', parts };
    assert.deepEqual(liveryOf(parts), colors);
    assert.ok(parts.every(part => part.paint === colors.base));
    assert.deepEqual(validate(parts), validate(design));
    assert.deepEqual(parseBlueprint(encodeBlueprint(build)).parts, parts);
    assert.deepEqual(parsePlan('preview', encodePlan(build, true, 1)).parts, parts);
    assert.deepEqual(restoreBook({ version: 1, builds: [{ id: 'a', ...build }] }).builds[0].parts, parts);
    const custom = withLivery(design, { pattern, accent: colors.accent });
    assert.deepEqual(custom.map(p => p.paint), design.map(p => p.paint));
    assert.equal(bodyStyle(custom).pattern, pattern);
    assert.equal(bodyStyle(custom).accent, colors.accent);
  }
  assert.deepEqual(design, starter());
});

test('unsupported paint fields cannot enter imported robot designs', () => {
  const parts = starter();
  for (const pattern of ['__proto__', 'unknown', ['rally'], null]) {
    const invalid = { pattern, accent: 'red' };
    assert.deepEqual(normalizeParts(parts.map(p => ({ ...p, ...invalid }))), parts);
    assert.equal(withLivery(parts, invalid), parts);
  }
});
