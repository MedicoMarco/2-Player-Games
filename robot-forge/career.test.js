import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSession, DT, loadPhysics } from './arena.js';
import { LEAGUES, OPPONENTS, RESEARCH, careerBuildBudget, blueprint, nextBlueprints, canPlay, expandGarage, leagueStatus, matchOptions, opponentDesign,
  claimJob, leagueJobs, leagueTitle, scheduledOpponent, nextOpponent, recordResult, researchPlan, researchTech, researchTree, rivalDesign, rivalEvent, upgradePart, winReward } from './career.js';
import { restoreBook } from './storage.js';
import { BRANCHES } from './progress-view.js';
import { PARTS, starter, validate } from './workshop.js';
import { ALL_ARENAS as VENUES, LEAGUE_TRACKS, hazardLive, railX, zoneAt, spinnerAngle } from './venues.js';

const idle = { forward: 0, turn: 0, strafe: 0, boost: false, pulse: false, stability: false };

test('four research branches group all drives and weapons and preserve unlock order per family', () => {
  const { career } = restoreBook(null);
  const families = BRANCHES.flatMap(([, , groups]) => Object.entries(groups));
  const ids = families.flatMap(([,items]) => items);
  assert.equal(BRANCHES.length, 4);
  for (const [name, flag] of [['Antriebe','drive'],['Waffen','pulse']]) {
    const grouped = Object.values(BRANCHES.find(group => group[0] === name)[2]).flat();
    assert.deepEqual(grouped.sort(), RESEARCH.filter(t => PARTS[t.type]?.[flag]).map(t => t.id).sort());
  }
  assert.deepEqual(ids.sort(), RESEARCH.map(item => item.id).sort());
  for (const [name, items] of families) {
    const steps = items.map(id => {
      const { tier, step } = blueprint(career, id);
      return tier * 12 + step;
    });
    assert.deepEqual(steps, [...steps].sort((a,b) => a - b), name);
  }
});

function complete(career, count) {
  for (const league of LEAGUES.slice(0, count)) {
    for (const rival of league.opponents) {
      assert.ok(recordResult(career, rival, 'qualify-' + rival.id, 0, 20, 1));
    }
  }
}

test('all blueprints unlock once by league milestones, ordered after their dependencies', () => {
  const { career } = restoreBook(null);
  const unlocked = new Set();
  for (const league of LEAGUES) {
    for (const rival of league.opponents) {
      const plans = nextBlueprints(career, league.id);
      if (rival.boss) assert.ok(plans.length);
      for (const item of plans) {
        assert.ok(item.requires.every(key => unlocked.has(key)), item.id);
        assert.equal(blueprint(career, item.id).unlocked, false);
      }
      recordResult(career, rival, rival.id, 0, 10, 0);
      for (const item of plans) {
        assert.equal(blueprint(career, item.id).unlocked, true);
        unlocked.add(item.id);
      }
    }
  }
  assert.equal(unlocked.size, RESEARCH.length);
});

test('promotion, demotion, return and permanent blueprint access survive reloads', () => {
  const book = restoreBook(null);
  const c = book.career;
  complete(c, 1);
  assert.equal(c.division, 1);
  const rival = LEAGUES[1].opponents[0];
  recordResult(c, rival, 'regional', 0, 12, 0);
  const lose = n => recordResult(c, rival, 'loss' + n, 1, 0, 12);
  lose(1); lose(2);
  recordResult(c, rival, 'draw', -1, 0, 0);
  assert.equal(c.losses, 0);
  lose(3); lose(4);
  assert.equal(restoreBook(book).career.losses, 2);
  lose(5);
  const saved = restoreBook(book).career;
  assert.equal(saved.division, 0);
  assert.equal(canPlay(saved, rival), false);
  assert.equal(blueprint(saved, 'track').unlocked, true);
  const final = nextOpponent(saved, 0);
  assert.ok(final.boss);
  assert.equal(recordResult(saved, final, 'return', 0, 50, 0).first, false);
  assert.equal(saved.division, 1);
  assert.ok(canPlay(saved, rival));
});

test('rival rematches change arenas and give five usable designs without bypassing research', () => {
  const book = restoreBook(null);
  const c = book.career;
  const prizes = new Set();
  for (const { id, budget, opponents } of LEAGUES) {
    const job = leagueJobs(c, id)[0];
    assert.equal(rivalDesign(c, id), null);
    assert.equal(rivalEvent(c, job.bot), null);
    recordResult(c, job.bot, 'first' + id, 0, 20, 0);
    const event = rivalEvent(c, job.bot);
    assert.notEqual(job.bot.venue, event.venue);
    assert.notEqual(job.bot.style, event.style);
    assert.equal(matchOptions(job.bot, c).venue, event.venue);
    assert.equal(matchOptions(job.bot, c, true).venue, job.bot.venue);
    recordResult(c, job.bot, 'second' + id, 0, 20, 0);
    assert.ok(claimJob(c, id, job.id));
    const design = rivalDesign(restoreBook(book).career, id);
    assert.deepEqual(validate(design.parts, budget).issues, []);
    for (const part of design.parts) assert.ok(c.owned.includes(part.type) || RESEARCH.some(t => t.type === part.type));
    prizes.add(design.name);
    for (const bot of opponents) recordResult(c, bot, 'end-' + bot.id, 0, 10, 0);
  }
  assert.equal(prizes.size, 5);
});

test('old paid research grants installed modules without charging again and later opponents improve', () => {
  const book = restoreBook(null);
  complete(book.career, 2);
  delete book.career.division;
  book.career.research.push('armor');
  const c = restoreBook(book).career;
  assert.equal(c.division, 2);
  assert.ok(c.owned.includes('armor'));
  assert.equal(c.points, book.career.points);
  const skills = LEAGUES.map(l => matchOptions(l.opponents[0], c).ai.skill);
  assert.ok(skills.slice(1).every((s,i) => s > skills[i]));
});

test('all league jobs can be completed through their shortcuts and claimed once, even after reloading', () => {
  let book = restoreBook(null);
  let match = 0;
  assert.deepEqual(leagueJobs(book.career, 1), []);
  assert.equal(claimJob(book.career, 1, '1-tour'), false);
  for (const { id, opponents } of LEAGUES) {
    const career = book.career;
    assert.ok(leagueTitle(id).color);
    for (const job of leagueJobs(career, id)) {
      // Winning an earlier duel can finish multiple jobs at once.
      let current = leagueJobs(career, id).find(entry => entry.id === job.id);
      if (!current.done) assert.equal(claimJob(career, id, job.id), false);
      for (let i = 0; i < job.goal && !current.done; i++) {
        assert.ok(current.bot, job.title);
        const { bot } = current;
        assert.ok(recordResult(career, bot, 'job-' + match++, 0, 100, 1,
          { seconds: 85, core: .7, budget: 70, intact: true }));
        current = leagueJobs(career, id).find(entry => entry.id === job.id);
      }
      assert.equal(current.done, true);
      const { points, credits } = career;
      assert.ok(claimJob(career, id, job.id));
      assert.equal(career.points, points + job.points);
      assert.equal(career.credits, credits + job.credits);
      assert.equal(claimJob(career, id, job.id), false);
    }
    for (const bot of opponents) recordResult(career, bot, 'finish-' + match++, 0, 100, 1);
    book = restoreBook(JSON.parse(JSON.stringify(book)));
    assert.deepEqual(career, book.career);
    for (const job of leagueJobs(book.career, id)) assert.equal(claimJob(book.career, id, job.id), false);
  }
  assert.equal(book.career.claimed.length, 20);
});

test('league challenges need a victory and the right result, including distinct consecutive rivals', () => {
  const { career } = restoreBook(null);
  const good = { seconds: 90, core: .7, budget: 70, intact: true };
  const bad = { seconds: 91, core: .69, budget: 71, intact: false };
  let id = 0;
  for (const league of LEAGUES) {
    const [first, second] = league.opponents;
    const done = () => career.trials.includes(league.id);
    recordResult(career, first, String(++id), 1, 0, 1, good);
    recordResult(career, first, String(++id), 0, 1, 0, bad);
    assert.equal(done(), false);
    if (league.id === 4) {
      recordResult(career, first, String(++id), 0, 1, 0, good);
      assert.equal(done(), false);
      recordResult(career, second, String(++id), -1, 0, 0, good);
      recordResult(career, first, String(++id), 0, 1, 0, good);
      assert.equal(done(), false);
    }
    recordResult(career, second, String(++id), 0, 1, 0, good);
    assert.equal(done(), true);
    for (const bot of league.opponents) recordResult(career, bot, String(++id), 0, 1, 0);
  }
});

test('five different home arenas load with working physics for both the opener and the final', async () => {
  await loadPhysics();
  const { career } = restoreBook(null);
  for (const league of LEAGUES) {
    const track = LEAGUE_TRACKS[league.id];
    for (const bot of [league.opponents[0], league.opponents.at(-1)]) {
      const session = createSession(starter(), false, 'Test', matchOptions(bot, career));
      try {
        assert.equal(session.venue, track.id);
        assert.equal(session.arena, track.name);
        for (let i = 0; i < 180; i++) session.step(idle);
        for (const robot of session.robots) assert.ok(Number.isFinite(robot.body.translation().y));
      } finally { session.dispose(); }
    }
  }
});

test('rival record migrates from match history and outlives the recent match limit', () => {
  const book = restoreBook(null);
  const rival = leagueJobs(book.career, 0)[0].bot;
  for (const [i, winner] of [0, -1, 1].entries()) recordResult(book.career, rival, 'r-' + i, winner, 50, 50);
  delete book.career.rivals;
  delete book.career.claimed;
  const migrated = restoreBook(book);
  assert.deepEqual(migrated.career.rivals[0], { victories: 1, losses: 1, last: 1 });
  for (let i = 0; i < 100; i++) recordResult(migrated.career, OPPONENTS[0], 'other-' + i, 0, 100, 10);
  const career = restoreBook(migrated).career;
  assert.deepEqual(career.rivals[0], { victories: 1, losses: 1, last: 1 });
  assert.equal(claimJob(career, 0, '0-rival'), false);
  recordResult(career, rival, 'win', 0, 60, 10);
  assert.equal(recordResult(career, rival, 'win', 0, 60, 10), null);
  assert.equal(career.rivals[0].victories, 2);
  assert.equal(claimJob(career, 0, '0-rival'), true);
});

test('every tree includes exactly the prerequisite chain with shared nodes drawn once', () => {
  const { career } = restoreBook(null);
  for (const target of RESEARCH) {
    const rows = researchTree(target.id);
    const all = rows.flat();
    assert.equal(all.at(-1), target);
    assert.equal(all.length, new Set(all).size);
    assert.deepEqual(new Set(all), new Set(researchPlan(career, target.id)));
    rows.forEach((row, i) => {
      assert.ok(row.length <= 2);
      for (const node of row) for (const key of node.requires) assert.ok(rows[i - 1].some(item => item.id === key));
    });
  }
});

test('recommended opponents advance only on unique wins and match the first-win preview', () => {
  const { career } = restoreBook(null);
  assert.equal(nextOpponent(career, 1), null);
  const first = nextOpponent(career, 0);
  recordResult(career, first, 'loss', 1, 0, 40);
  assert.equal(nextOpponent(career, 0), first);
  for (let i = 0; i <= 11; i++) {
    const rival = nextOpponent(career, 0);
    assert.equal(!!rival.boss, i === 11);
    const { points, credits } = recordResult(career, rival, 'win' + i, 0, 40, 0);
    assert.deepEqual({ points, credits }, winReward(rival, true));
    recordResult(career, rival, 'again' + i, 0, 50, 0);
  }
  assert.equal(nextOpponent(career, 0), null);
  assert.equal(nextOpponent(career, 1), LEAGUES[1].opponents[0]);
});

test('research goal persists and shared prerequisites are counted and charged once', () => {
  let book = restoreBook(null);
  book.career.goal = 'hexapod';
  complete(book.career, 5);
  book.career.points = 100;
  const plan = researchPlan(book.career);
  assert.deepEqual(plan.map(t => t.id), ['armor', 'track', 'omni', 'strider', 'walker', 'tripod', 'hexapod']);
  for (const step of plan) {
    book = restoreBook(JSON.parse(JSON.stringify(book)));
    assert.equal(researchPlan(book.career)[0], step);
    assert.equal(researchTech(book.career, step), true);
  }
  assert.equal(book.career.goal, null);
  assert.equal(book.career.points, 100 - plan.reduce((sum, t) => sum + t.points, 0));
  book.career.goal = 'invalid';
  assert.equal(restoreBook(book).career.goal, null);
});

test('all 60 opponents have unique valid designs within their league budget', () => {
  const signatures = new Set(OPPONENTS.map(bot => {
    const design = opponentDesign(bot);
    assert.deepEqual(validate(design, LEAGUES[bot.tier].budget).issues, [], bot.name);
    assert.ok(VENUES[bot.venue]);
    const budget=LEAGUES[bot.tier].budget;
    assert.ok(validate(design,budget).total>=budget*.92,bot.name+' underuses budget');
    for(const part of design){
      assert.ok(design.some(other=>other.type===part.type&&other.x===-part.x&&other.z===part.z&&other.level===part.level),bot.name+' asymmetric game layout');
    }
    assert.ok(design.some(part=>PARTS[part.type].pulse),bot.name+' has no active module');
    assert.ok(design.filter(part=>PARTS[part.type].drive).length>=2,bot.name);
    assert.equal(new Set(design.map(p=>[p.x,p.z,p.level].join(':'))).size,design.length,bot.name);
    return JSON.stringify(design.map(({ paint, ...part }) => part));
  }));
  assert.equal(LEAGUES.length, 5);
  assert.equal(signatures.size, 60);
  assert.equal(new Set(OPPONENTS.map(bot => bot.venue)).size, 11);
});

test('eleven distinct wins and one final unlock each next league without replayed rewards', () => {
  const { career } = restoreBook(null);
  assert.equal(leagueStatus(career, 0).open, true);
  assert.equal(leagueStatus(career, 1).open, false);
  assert.equal(canPlay(career, LEAGUES[1].opponents[0]), false);
  for (const league of LEAGUES) {
    const boss = league.opponents.at(-1);
    assert.equal(canPlay(career, boss), false);
    for (const bot of league.opponents.slice(0, -1)) {
      const id = 'win-' + bot.id;
      const won = recordResult(career, bot, id, 0, 153, 114);
      assert.equal(won.first, true);
      const coins = career.credits;
      assert.equal(recordResult(career, bot, id, 0, 153, 114), null);
      assert.equal(career.credits, coins);
      const rematch = recordResult(career, bot, id + '-again', 0, 153, 114);
      assert.equal(rematch.first, false);
    }
    assert.equal(canPlay(career, boss), true);
    assert.equal(leagueStatus(career, league.id).completed, false);
    assert.equal(recordResult(career, boss, 'final-' + boss.id, 0, 200, 190).points, 5);
    assert.equal(leagueStatus(career, league.id).completed, true);
  }
  assert.equal(career.wins.length, 60);
  assert.equal(career.total, 115);
});

test('research prerequisites, one-time purchases, applied upgrades and garage expansion survive a round trip', async () => {
  const book = restoreBook(null);
  const { career } = book;
  const [armor,,track,,,service,precision] = RESEARCH;
  assert.equal(career.owned.includes('armor'), false);
  assert.equal(researchTech(career, armor), false);
  complete(career, 4);
  career.points = 26;
  career.credits = 2700;
  assert.equal(researchTech(career, track), false);
  assert.equal(researchTech(career, armor), true);
  assert.equal(researchTech(career, armor), false);
  assert.ok(career.owned.includes('armor'));
  assert.equal(career.credits, 2700);
  assert.equal(career.points, 26 - armor.points);
  assert.equal(upgradePart(career, 'wheel'), false);
  assert.equal(researchTech(career, service), true);
  assert.equal(upgradePart(career, 'wheel'), true);
  assert.equal(upgradePart(career, 'wheel'), false);
  assert.equal(researchTech(career, precision), true);
  assert.equal(upgradePart(career, 'wheel'), true);
  assert.equal(upgradePart(career, 'wheel'), false);
  assert.equal(expandGarage(career), true);
  assert.equal(career.bays, 6);
  const reloaded = restoreBook(JSON.parse(JSON.stringify(book)));
  assert.deepEqual(reloaded.career, career);
  await loadPhysics();
  const config = matchOptions(LEAGUES[0].opponents[0], reloaded.career);
  const s = createSession(starter(), false, 'Vulcan', config);
  try { assert.equal(s.player.modules.find(state => state.part.type === 'wheel').maxHp, Math.round(PARTS.wheel.hp * 1.44)); }
  finally { s.dispose(); }
});

test('previous robot saves keep mounted parts and their existing garage slots during migration', () => {
  const parts = starter().map(part => part.type === 'wheel' ? { ...part, type: 'walker' } : part);
  const builds = Array.from({ length: 5 }, (_, i) => ({ id: 'legacy-' + i, name: 'Alt ' + i, parts }));
  const migrated = restoreBook({ version: 1, builds, active: 'legacy-3' });
  assert.equal(migrated.builds.length, 5);
  assert.deepEqual(migrated.builds[3].parts, parts);
  assert.equal(migrated.active, 'legacy-3');
  assert.equal(migrated.career.bays, 6);
  assert.equal(migrated.career.owned.includes('walker'), true);
  assert.equal(migrated.career.owned.includes('track'), false);
});

test('foundry, rail and dome use synchronized arena rules', async () => {
  await loadPhysics();
  assert.notEqual(railX(VENUES.rail.rails[0], 0), railX(VENUES.rail.rails[0], 3));
  assert.equal(zoneAt('foundry', 6.1), 1);
  assert.equal(hazardLive(1.7), true);
  assert.equal(hazardLive(6.1), false);
  const foundry = createSession(starter(), false, 'Vulcan', { venue: 'foundry' });
  const dome = createSession(starter(), false, 'Vulcan', { venue: 'dome' });
  try {
    foundry.elapsed = 1.55;
    foundry.player.body.setTranslation({ x: -3.2, y: .55, z: 0 }, true);
    foundry.step(idle, idle);
    const impacted = foundry.player.modules.find(state => state.part.type === 'wheel');
    assert.equal(impacted.hp, impacted.maxHp - 8);
    foundry.step(idle, idle);
    assert.equal(impacted.hp, impacted.maxHp - 8);
    dome.player.body.setTranslation({ x: 0, y: .55, z: 0 }, true);
    for (let frame = 0; frame < 60; frame++) dome.step(idle, idle);
    assert.ok(Math.abs(dome.player.points - 4) < DT);
    assert.equal(zoneAt('dome', 15.1), 1);
  } finally { foundry.dispose(); dome.dispose(); }
});

test('airborne robots remain inside the arena boundary', async () => {
  await loadPhysics();
  const practice = createSession(starter(), true);
  try {
    const body = practice.player.body;
    body.setTranslation({ x: 11.6, y: 5.2, z: -6 }, true);
    body.setLinvel({ x: 21, y: 0, z: 0 }, true);
    for (let frame = 0; frame < 60; frame++) {
      practice.step(idle);
      assert.ok(body.translation().x < 14.15);
    }
  } finally { practice.dispose(); }
});

test('all 60 scheduled matches get harder and a loss keeps the same target', () => {
  const { career } = restoreBook(null);
  let skill = 0;
  for (const bot of OPPONENTS) {
    assert.equal(scheduledOpponent(career, career.division), bot);
    const ai = matchOptions(bot, career).ai;
    assert.ok(ai.skill > skill);
    skill = ai.skill;
    recordResult(career, bot, 'loss-' + bot.id, 1, 0, 40);
    assert.equal(scheduledOpponent(career, career.division), bot);
    recordResult(career, bot, 'win-' + bot.id, 0, 40, 0);
  }
  assert.equal(career.wins.length, 60);
});

test('legacy titles, installed parts and upgrades survive the reduced starter set', () => {
  const book = restoreBook(null);
  assert.deepEqual(book.career.owned.filter(type => PARTS[type].pulse), ['pulse']);
  delete book.career.fixedSeason;
  book.career.owned.push('drum', 'vault', 'twins');
  book.builds[0].parts.push({ ...book.builds[0].parts[0], type: 'drum', level: 1 });
  book.career.upgrades.vault = 1;
  book.career.wins = ['1-1','1-2','1-3','1-4','1-12'];
  book.career.division = 1;
  const { career } = restoreBook(book);
  assert.equal(career.division, 1);
  assert.ok(career.owned.includes('drum') && career.owned.includes('vault'));
  assert.ok(!career.owned.includes('twins'));
  assert.ok(blueprint(career, 'service').unlocked);
});

test('arena obstacles have deterministic timing and marked fire zones',()=>{
 const spec=VENUES.championship.spinners[0];
 assert.ok(spec.radius>0);
 assert.notEqual(spinnerAngle(spec,0),spinnerAngle(spec,1));
 assert.equal(hazardLive(.5),false);
 assert.equal(hazardLive(2),true);
 assert.equal(hazardLive(5.8),false);
 assert.ok(VENUES.foundry.zones.length>1);
});

test('career roster increases average budget and module ranks across leagues',()=>{
 let last=0;
 const {career}=restoreBook(null);
 for(const league of LEAGUES){
  const values=league.opponents.map(bot=>validate(opponentDesign(bot),league.budget).total);
  const avg=values.reduce((sum,n)=>sum+n,0)/values.length;
  assert.ok(avg>last);last=avg;
  assert.ok(values.at(-1)>=avg);
  for(const bot of league.opponents){
   const settings=matchOptions(bot,career);
   for(const p of settings.opponent)assert.ok(Number.isInteger(settings.opponentLevels[p.type]));
  }
 }
});

test('career budget unlocks grow substantially and remain available on relegation',()=>{
 const {career}=restoreBook(null);
 assert.deepEqual(LEAGUES.map(l=>l.budget),[75,120,165,220,280]);
 assert.equal(careerBuildBudget(career),75);
 for(let tier=0;tier<4;tier++){
  for(const bot of LEAGUES[tier].opponents)if(!career.wins.includes(bot.id))career.wins.push(bot.id);
  assert.equal(careerBuildBudget(career),LEAGUES[tier+1].budget);
 }
 career.division=0;
 assert.equal(careerBuildBudget(career),280);
});
