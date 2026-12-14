import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import cleanupModule from '../firebase/functions/cleanup.cjs';
import { encodePlan, parsePlan } from './gallery.js';
import { CORE, starter } from './workshop.js';

test('public plans round-trip with the current share permission', () => {
  const design = { name: ' Vulcan ', parts: starter() };
  const saved = encodePlan(design, false, 10);
  assert.equal(saved.title, 'Vulcan');
  assert.equal(saved.budget, 62);
  const got = parsePlan('builder', saved);
  assert.equal(got.allowCopy, false);
  assert.deepEqual(got.parts, design.parts);
  assert.equal(parsePlan('builder', encodePlan(design, true, 11)).allowCopy, true);
});

test('malformed and physically invalid designs never populate the gallery', () => {
  assert.equal(encodePlan({ name: 'Ungültig', parts: [CORE] }, true, 10), null);
  const saved = encodePlan({ name: 'Vulcan', parts: starter() }, true, 10);
  assert.equal(parsePlan('other', { ...saved, budget: 61 }), null);
  assert.equal(parsePlan('other', { ...saved, plan: '{{' }), null);
});

test('public query and write scope are bounded and an account deletion removes its public plan', () => {
  const rules = JSON.parse(readFileSync(new URL('../firebase/database.rules.json', import.meta.url))).rules.robotForgeGallery;
  assert.match(rules['.read'], /auth != null.*limitToLast <= 40/);
  assert.match(rules.$uid['.write'], /auth.uid === \$uid/);
  assert.equal(rules.$uid.$other['.validate'], false);
  const data = { users: { one: {}, two: {} }, robotForgeGallery: { one: { title: 'Vulcan' }, two: { title: 'Kupferfink' } } };
  const emptied = cleanupModule.cleanup(data, 'one');
  assert.deepEqual(emptied.robotForgeGallery, { two: { title: 'Kupferfink' } });
  assert.deepEqual(emptied.users, { two: {} });
});
