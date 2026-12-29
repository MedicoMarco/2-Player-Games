import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, loadPhysics } from './arena.js';
import { OPPONENTS, duelChallenge, duelStats, matchOptions, recordResult, rookieTarget,
  scheduledOpponent, selectPilot, teamBuild, teamRoster, teamParts, fitTeamPart, totalStars } from './career.js';
import { NEUTRAL } from './online-state.js';
import { restoreBook } from './storage.js';
import { cellKey, validate } from './workshop.js';

const save = book => restoreBook(JSON.parse(JSON.stringify(book)));
const unlocked = c => teamRoster(c).filter(item => item.unlocked).map(item => item.type);

test('only untouched garages start with the team pilot and switching never changes the build', () => {
  const book = restoreBook(null);
  const original = structuredClone(book.builds);
  assert.equal(teamBuild(book.career).name, 'Rocco');
  assert.deepEqual(unlocked(book.career), ['punch']);
  assert.equal(selectPilot(book.career, 'trio'), false);
  assert.equal(selectPilot(book.career, null), true);
  assert.equal(teamBuild(save(book).career), null);
  assert.deepEqual(book.builds, original);
  delete book.career.pilot;
  assert.equal(save(book).career.pilot, 'punch');
  book.builds[0].name = 'Eigenbau';
  assert.equal(save(book).career.pilot, null);
  book.career.pilot = 'trio';
  assert.equal(save(book).career.pilot, null);
  assert.ok(!save(book).career.owned.includes('punch'));
});

test('the first defeat gives a playable fork and adjusts only the current rookie target', () => {
  const book = restoreBook(null), c = book.career, [first, second] = OPPONENTS;
  const original = structuredClone(book.builds);
  assert.equal(rookieTarget(c, first), 85);
  const loss = recordResult(c, first, 'one', 1, 25, 82);
  assert.equal(loss.recruit, 'vault');
  assert.equal(recordResult(c, first, 'one', 1, 25, 82), null);
  assert.equal(scheduledOpponent(c, 0), first);
  assert.equal(rookieTarget(c, first), 70);
  assert.equal(rookieTarget(c, second), 95);
  assert.equal(matchOptions(first, c, true).rookieTarget, 0);
  assert.ok(selectPilot(c, 'vault'));
  assert.equal(teamBuild(save(book).career).name, 'Komet');
  for (let i = 0; i < 4; i++) assert.equal(recordResult(c, first, 'loss' + i, 1, 20, 50).recruit, undefined);
  assert.equal(rookieTarget(save(book).career, first), 55);
  assert.equal(totalStars(c), 0);
  assert.deepEqual(book.builds, original);
  recordResult(c, first, 'victory', 0, 60, 55);
  assert.equal(rookieTarget(c, first), 0);
  assert.equal(scheduledOpponent(c, 0), second);
  assert.equal(rookieTarget(c, OPPONENTS[3]), 0);
});

test('all team pilots unlock once and remain available after the recent history rolls over', () => {
  const book = restoreBook(null), c = book.career, earned = [];
  for (const bot of OPPONENTS) {
    const challenge = duelChallenge(bot);
    const stats = { seconds: 40, feats: { [challenge.key]: challenge.count } };
    const result = recordResult(c, bot, 'win' + bot.id, 0, 200, 30, stats);
    if (result.recruit) earned.push(result.recruit);
    const repeat = recordResult(c, bot, 'repeat' + bot.id, 0, 200, 30, stats);
    assert.equal(repeat.recruit, undefined);
  }
  assert.deepEqual(earned, ['vault', 'drum', 'spiral', 'claw', 'pendulum', 'twins', 'tandem', 'trio']);
  delete c.pilot;
  const legacy = save(book).career;
  assert.equal(legacy.pilot, null);
  assert.equal(unlocked(legacy).length, 9);
  for (const type of unlocked(legacy)) {
    assert.ok(selectPilot(legacy, type));
    assert.deepEqual(validate(teamBuild(legacy).parts, 65).issues, []);
  }
  assert.equal(legacy.bays, 3);
  assert.deepEqual(legacy.owned, c.owned);
});

test('a fourth star from a challenge unlocks Vulcan even without another win', () => {
  const { career: c } = restoreBook(null);
  const stats = { seconds: 21, feats: { rush: 1, score: 40 } };
  assert.equal(recordResult(c, OPPONENTS[0], 'one', 0, 90, 30, stats).recruit, 'vault');
  assert.equal(recordResult(c, OPPONENTS[1], 'two', 1, 40, 100, stats).recruit, 'drum');
  assert.equal(totalStars(c), 4);
  assert.equal(scheduledOpponent(c, 0), OPPONENTS[1]);
});

test('the parts challenge counts destroyed and detached modules once, excluding the core', () => {
  const modules = [{ part: { type: 'core' }, hp: 0 }, { hp: 0 }, { hp: 0, detached: true }, { hp: 30 }];
  assert.equal(duelStats({ player: { points: 20 }, opponent: { modules } }).parts, 2);
});

test('team research respects gates, charges the displayed price once and never edits the saved design', () => {
  const book = restoreBook(null), c = book.career, original = structuredClone(book.builds);
  assert.equal(fitTeamPart(c, 'armor', 2), false);
  assert.equal(teamParts(c).length, 0);
  recordResult(c, OPPONENTS[0], 'win', 0, 100, 50);
  const points = c.points;
  assert.deepEqual(teamParts(c).map(p => p.type), ['armor', 'beacon']);
  assert.equal(fitTeamPart(c, 'armor', 1), false);
  assert.equal(fitTeamPart(c, 'armor', 2), true);
  assert.equal(fitTeamPart(c, 'armor', 2), false);
  assert.equal(fitTeamPart(c, 'punch'), false);
  assert.equal(teamBuild(save(book).career).parts.at(-1).type, 'armor');
  assert.equal(fitTeamPart(c, null), true);
  assert.equal(fitTeamPart(c, 'armor'), true);
  assert.equal(c.points, points - 2);
  assert.deepEqual(book.builds, original);
  c.teamPart = 'cooler';
  assert.equal(save(book).career.teamPart, null);
});

test('every team attachment fits each of the nine chassis even at the smallest league budget', () => {
  const { career: c } = restoreBook(null);
  for (const bot of OPPONENTS) {
    recordResult(c, bot, bot.id, 0, 100, 50, { seconds: 45, feats: {} });
  }
  for (const item of teamParts(c)) {
    c.owned.push(item.type);
    assert.ok(fitTeamPart(c, item.type));
    for (const type of unlocked(c)) {
      const { parts } = teamBuild(c, type);
      assert.equal(parts.at(-1).type, item.type);
      assert.equal(parts.length, new Set(parts.map(cellKey)).size);
      assert.deepEqual(validate(parts, 75).issues, []);
    }
  }
});

test('the rookie points finish is isolated from cup duels and simultaneous KOs take precedence', async () => {
  await loadPhysics();
  const { career: c } = restoreBook(null), pilot = teamBuild(c);
  for (const mode of ['rookie', 'cup', 'knockout']) {
    const match = createSession(pilot.parts, false, pilot.name, matchOptions(OPPONENTS[0], c, mode === 'cup'));
    try {
      match.player.points = 84;
      match.step(NEUTRAL, NEUTRAL);
      assert.equal(match.result, null);
      match.player.points = 85;
      if (mode === 'knockout') match.player.modules[0].hp = 0;
      match.step(NEUTRAL, NEUTRAL);
      if (mode === 'rookie') assert.deepEqual(match.result, { winner: 0, reason: 'Punkteziel erreicht' });
      if (mode === 'cup') assert.equal(match.result, null);
      if (mode === 'knockout') assert.equal(match.result.winner, 1);
    } finally { match.dispose(); }
  }
});
