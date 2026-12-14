import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { decodeBackup, snapshotText, uploadBackup } from './cloud.js';
import { restoreBook } from './storage.js';

function fakeRef(value = null) {
  const snap = () => ({ val: () => value, exists: () => value !== null });
  return {
    get: async () => snap(),
    replace: next => { value = next; },
    async transaction(update) {
      const replacement = update(value);
      if (replacement !== undefined) value = replacement;
      return { committed: replacement !== undefined, snapshot: snap() };
    },
  };
}

test('whole snapshots preserve economy without merging balances or carrying local revisions', () => {
  const book = restoreBook(null);
  book.career.credits = 16;
  book.revision = 3;
  const blob = snapshotText(book);
  assert.equal(JSON.parse(blob).revision, undefined);
  assert.equal(decodeBackup({ r: 2, ts: 12, payload: blob }).book.career.credits, 16);
  assert.equal(decodeBackup({ r: 2, ts: 12, payload: '{"version":15}' }), null);
});

test('first backup and repeat save are idempotent and a stale writer leaves the newer economy intact', async () => {
  const ref = fakeRef();
  const source = restoreBook(null);
  source.career.credits = 40;
  const old = await uploadBackup(ref, 0, snapshotText(source), 10);
  assert.equal(old.ok, true);
  assert.equal(old.record.version, 1);
  assert.equal((await uploadBackup(ref, 1, snapshotText(source), 11)).record.version, 1);
  source.career.credits = 2;
  const newer = await uploadBackup(ref, 1, snapshotText(source), 12);
  assert.equal(newer.record.version, 2);
  source.career.credits = 460;
  const stale = await uploadBackup(ref, 1, snapshotText(source), 13);
  assert.equal(stale.ok, false);
  assert.equal(stale.record.book.career.credits, 2);
});

test('a concurrent write between fetching and committing is also rejected', async () => {
  const book = restoreBook(null);
  const initial = { r: 1, ts: 10, payload: snapshotText(book) };
  const ref = fakeRef(initial);
  const transaction = ref.transaction.bind(ref);
  ref.transaction = async update => {
    ref.replace({ ...initial, r: 2 });
    return transaction(update);
  };
  book.career.credits = 1500;
  const result = await uploadBackup(ref, 1, snapshotText(book), 11);
  assert.equal(result.ok, false);
  assert.equal(result.record.version, 2);
  assert.equal(result.record.book.career.credits, 360);
});

test('the backup inherits account-only access and validates revision, payload and size', () => {
  const rules = JSON.parse(readFileSync(new URL('../firebase/database.rules.json', import.meta.url))).rules;
  const user = rules.users.$uid;
  assert.match(user['.read'], /auth.uid === \$uid/);
  assert.match(user['.write'], /auth.uid === \$uid/);
  const backup = user.robotForge;
  assert.match(backup['.validate'], /data.child\('r'\).val\(\) \+ 1/);
  assert.match(backup.payload['.validate'], /132000/);
  assert.equal(backup.$other['.validate'], false);
});
