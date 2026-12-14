import assert from 'node:assert/strict';
import { test } from 'node:test';
import { restoreBook } from './storage.js';
import { decodeBackup, snapshotText } from './cloud.js';
import { bracket, finishCupMatch, PLAYER, startCup } from './tournament.js';

test('eight unique starters form a stable bracket and unlock only the next player match', () => {
  const { career, tournaments } = restoreBook(null);
  assert.equal(startCup(tournaments, career, 1, 'closed-league'), false);
  assert.equal(startCup(tournaments, career, 0, 'test-cup'), true);
  assert.equal(startCup(tournaments, career, 0, 'another-cup'), false);
  const first = bracket(tournaments.cup);
  assert.deepEqual(first.rounds.map(matches => matches.length), [4, 2, 1]);
  assert.equal(new Set(first.rounds[0].flatMap(pair => [pair.left, pair.right])).size, 8);
  assert.equal(first.pending.round, 0);
  assert.equal(first.champion, null);
  assert.deepEqual(finishCupMatch(tournaments, career, first.pending, -1), { replay: true });
  assert.deepEqual(bracket(tournaments.cup), first);
  assert.equal(finishCupMatch(tournaments, career, { ...first.pending, round: 1 }, 0), null);
  assert.deepEqual(finishCupMatch(tournaments, career, first.pending, 0), { advanced: true });
  assert.equal(bracket(tournaments.cup).pending.round, 1);
});

test('a saved and backed-up tournament resumes the same round and awards the title once', () => {
  const book = restoreBook(null);
  const { tournaments, career } = book;
  startCup(tournaments, career, 0, 'save-test');
  finishCupMatch(tournaments, career, bracket(tournaments.cup).pending, 0);
  const restored = decodeBackup({ r: 1, ts: 1, payload: snapshotText(book) }).book;
  assert.deepEqual(bracket(restored.tournaments.cup), bracket(tournaments.cup));
  const restoredTournaments = restored.tournaments;
  const restoredCareer = restored.career;
  const credits = restoredCareer.credits;
  finishCupMatch(restoredTournaments, restoredCareer, bracket(restoredTournaments.cup).pending, 0);
  const ticket = bracket(restoredTournaments.cup).pending;
  assert.deepEqual(finishCupMatch(restoredTournaments, restoredCareer, ticket, 0), { champion: true, credits: 250, points: 3 });
  assert.equal(bracket(restoredTournaments.cup).champion, PLAYER);
  assert.equal(finishCupMatch(restoredTournaments, restoredCareer, ticket, 0), null);
  assert.equal(restoredCareer.credits, credits + 250);
  assert.deepEqual(restoredCareer.wins, []);
  startCup(restoredTournaments, restoredCareer, 0, 'repeat');
  for (let round = 0; round < 3; round++) finishCupMatch(restoredTournaments, restoredCareer, bracket(restoredTournaments.cup).pending, 0);
  assert.equal(restoredCareer.credits, credits + 250);
  assert.deepEqual(restoredTournaments.trophies, [0]);
});

test('a loss closes the player path and the remaining AI bracket names a winner', () => {
  const { tournaments, career } = restoreBook(null);
  startCup(tournaments, career, 0, 'loss-test');
  finishCupMatch(tournaments, career, bracket(tournaments.cup).pending, 1);
  const tree = bracket(tournaments.cup);
  assert.equal(tree.pending, null);
  assert.ok(tree.champion && tree.champion !== PLAYER);
  assert.deepEqual(tournaments.trophies, []);
});
