import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLUEPRINT_LIMIT, encodeBlueprint, parseBlueprint } from './blueprint.js';
import { designIssues } from './career.js';
import { restoreBook } from './storage.js';
import { BUDGET, CORE, starter } from './workshop.js';

test('downloaded plans round-trip even when editing is unfinished', () => {
  const design = { name: 'Entwurf', parts: [{ ...CORE }] };
  assert.deepEqual(parseBlueprint('\uFEFF' + encodeBlueprint(design)), design);
});

test('invalid layouts, unknown modules and oversized files are rejected', () => {
  assert.throws(() => parseBlueprint('{'), /JSON-Bauplan/);
  assert.throws(() => parseBlueprint('x'.repeat(BLUEPRINT_LIMIT + 1)), /zu groß/);
  assert.throws(() => parseBlueprint(encodeBlueprint({ name: 'Test', parts: [starter()[1]] })), /Steuerungskern/);
  const unknown = [...starter(), { ...starter()[1], x: -2, type: 'future-part' }];
  assert.throws(() => parseBlueprint(encodeBlueprint({ name: 'Test', parts: unknown })), /unbekannte Module/);
  const duplicate = [...starter(), starter()[1]];
  assert.throws(() => parseBlueprint(encodeBlueprint({ name: 'Test', parts: duplicate })), /Rasterpositionen/);
});

test('importing known parts does not unlock them or attach account data', () => {
  const parts = starter().map(part => part.type === 'wheel' ? { ...part, type: 'rollers' } : part);
  const blueprint = parseBlueprint(JSON.stringify({ version: 1, name: 'Import', parts, career: { credits: 70000, owned: ['rollers'] } }));
  const book = restoreBook(null);
  assert.equal(blueprint.career, undefined);
  assert.ok(designIssues(book.career, blueprint.parts, BUDGET).issues.includes('Mindestens ein Modul ist noch nicht verfügbar.'));
  assert.equal(book.career.credits, 360);
});
