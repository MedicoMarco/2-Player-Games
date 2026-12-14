import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { createSession, loadPhysics } from './arena.js';
import { BUDGET, PARTS, catalogEntries, withShell, starter } from './workshop.js';
import { LEAGUES, OPPONENTS, RESEARCH, recordResult, designIssues, opponentDesign, researchTech } from './career.js';
import { restoreBook } from './storage.js';

const idle = { forward: 0, turn: 0, strafe: 0, boost: false, pulse: false, stability: false };
const replace = (old, type, parts = starter()) => parts.map(part => part.type === old ? { ...part, type } : part);

before(loadPhysics);

test('workshop filters count installed modules and find parts across categories', () => {
  const { career, builds } = restoreBook(null);
  const entries = (filter, query = '', category = 'all') => catalogEntries(builds[0].parts, career.owned, category, filter, query);
  assert.equal(entries('all').length, Object.keys(PARTS).length);
  assert.equal(entries('owned').length, career.owned.length);
  assert.ok(entries('locked').every(item => !career.owned.includes(item.id)));
  assert.equal(entries('installed').find(item => item.id === 'wheel').count, 2);
  assert.equal(entries('installed').reduce((n, item) => n + item.count, 0), builds[0].parts.length);
  assert.equal(entries('all', ' TRAGERPLATTE ')[0].id, 'deck');
  assert.equal(entries('locked', 'kettenlaufwerk')[0].id, 'track');
  assert.equal(entries('locked', 'kettenlaufwerk', 'frame').length, 0);
  assert.equal(entries('all', 'xyz123').length, 0);
});

function practice(type, changes, frames, extra) {
  const design = extra ? replace(extra[0], extra[1], replace('wheel', type)) : replace('wheel', type);
  const session = createSession(design, true);
  try {
    for (let frame = 0; frame < frames; frame++) session.step({ ...idle, ...changes });
    return { position: session.player.body.translation(), velocity: session.player.body.linvel(),
      turn: Math.abs(session.player.body.angvel().y), boost: session.player.boost, boostTime: session.player.boostTime };
  } finally { session.dispose(); }
}

function shot(playerParts, rivalParts, target, defend = false) {
  const session = createSession(playerParts, false, 'Vulcan', { opponent: rivalParts });
  try {
    session.player.body.setTranslation({ x: 0, y: .54, z: 0 }, true);
    session.opponent.body.setTranslation({ ...target, y: .54 }, true);
    session.step({ ...idle, pulse: true }, { ...idle, stability: defend });
    return { points: session.player.points, cooldown: session.player.pulse,
      brace: session.opponent.stability, velocity: session.opponent.body.linvel() };
  } finally { session.dispose(); }
}

test('new drives have distinct longitudinal and lateral performance', () => {
  const forward = { forward: 1 };
  assert.ok(practice('sprintwheel', forward, 95).velocity.z > practice('wheel', forward, 95).velocity.z + .55);
  assert.ok(practice('crawler', forward, 95).velocity.z < practice('track', forward, 95).velocity.z - .3);
  assert.ok(practice('rollers', { strafe: 1 }, 80).position.x > practice('omni', { strafe: 1 }, 80).position.x + .6);
});

test('the boost store extends the boost and consumes the longer cooldown', () => {
  const normal = practice('wheel', { forward: 1, boost: true }, 50);
  const stored = practice('wheel', { forward: 1, boost: true }, 50, ['stabilizer', 'flywheel']);
  assert.equal(normal.boostTime, 0);
  assert.ok(stored.boostTime > .15);
  assert.ok(stored.boost > normal.boost + .95);
});

test('the wide pulse hits outside the base cone and trades range for stronger push', () => {
  const broad = replace('pulse','repulsor');
  const flanked = { x: 2.45, z: 1.15 };
  assert.equal(shot(starter(), starter(), flanked).points, 0);
  const outside = shot(broad, starter(), flanked);
  assert.equal(outside.points, 16 * (1 + .45 + .25));
  assert.equal(outside.cooldown, 3.4);
  const ahead = { x: 0, z: 3 };
  assert.ok(shot(broad, starter(), ahead).velocity.z > shot(starter(), starter(), ahead).velocity.z);
  assert.equal(shot(starter(), starter(), ahead).points, 12 * (1 + .45 + .25));
});

test('ceramic absorbs direct pulses and the active damper protects other modules', () => {
  const ahead = { x: 0, z: 3.5 };
  const target = replace('buffer','ceramic');
  const shielded = shot(starter(), target, ahead);
  assert.ok(Math.abs(shielded.points - 12 * (.56 + .45 + .25)) < .001);
  const dampened = shot(starter(), replace('stabilizer','dampener'), ahead, true);
  assert.ok(Math.abs(dampened.points - 12 * 1.7 * .55) < .001);
  assert.equal(dampened.brace, 5);
});

test('the new modules are usable through the career and all appear in legal AI builds', () => {
  const variants = ['lightframe', 'ceramic', 'anchor', 'skid', 'sprintwheel', 'rollers', 'crawler', 'repulsor', 'dampener', 'flywheel'];
  assert.equal(Object.keys(PARTS).length, 58);
  const known = new Set(OPPONENTS.flatMap(bot => opponentDesign(bot).map(part => part.type)));
  assert.deepEqual(variants.filter(type => !known.has(type)), []);
  const { career } = restoreBook(null);
  assert.ok(career.owned.includes('lightframe') && career.owned.includes('skid'));
  const plan = replace('wheel','sprintwheel');
  const offer = RESEARCH.find(item => item.type === 'sprintwheel');
  assert.ok(designIssues(career, plan, BUDGET).issues.length);
  assert.equal(researchTech(career, offer), false);
  for (const bot of OPPONENTS.slice(0, 4)) recordResult(career, bot, bot.id, 0, 20, 0);
  assert.equal(researchTech(career, offer), true);
  assert.ok(career.owned.includes(offer.type));
  assert.deepEqual(designIssues(career, plan, BUDGET).issues, []);
});

test('the expanded catalogue is fully reachable, saves purchases, and covers all AI modules', () => {
  const book = restoreBook(null);
  const { career } = book;
  for (const type of ['outrigger', 'driftwheel', 'quickboost', 'fin']) assert.ok(career.owned.includes(type));
  assert.equal(career.owned.length, 14);
  career.points = 500;
  for (const league of LEAGUES) for (const bot of league.opponents) recordResult(career, bot, bot.id, 0, 50, 0);
  career.credits = 20000;
  assert.equal(researchTech(career, RESEARCH.find(item => item.id === 'hexapod')), false);
  for (const item of RESEARCH) {
    assert.equal(researchTech(career, item), true, item.name);
    if (!item.type) continue;
    assert.ok(career.owned.includes(item.type), item.type);
    assert.equal(researchTech(career, item), false);
  }
  const all = Object.keys(PARTS).sort();
  const used = new Set(OPPONENTS.flatMap(bot => opponentDesign(bot).map(part => part.type)));
  assert.deepEqual([...used].sort(), all);
  assert.deepEqual(restoreBook(JSON.parse(JSON.stringify(book))).career.owned.sort(), all);
});

test('all six extra drives propel the chassis with distinct handling', () => {
  const speed = type => practice(type, { forward: 1 }, 95).velocity.z;
  assert.ok(speed('driftwheel') > speed('twinwheel') + .8);
  assert.ok(speed('racetrack') > speed('rocktrack') + 2);
  assert.ok(speed('rocktrack') > 2);
  assert.ok(speed('tripod') > speed('hexapod'));
  const sideways = type => practice(type, { strafe: 1 }, 70).position.x;
  assert.ok(sideways('hexapod') > sideways('tripod') && sideways('tripod') > 0);
});

test('short and long boosts use different cooldowns and powered distances', () => {
  const moving = { forward: 1, boost: true };
  const brief = practice('wheel', moving, 55, ['stabilizer', 'quickboost']);
  const extended = practice('wheel', moving, 55, ['stabilizer', 'overdrive']);
  assert.ok(brief.boost < 1.6 && brief.boostTime === 0);
  assert.ok(extended.boost > 5 && extended.boostTime > 0);
  assert.ok(extended.position.z > brief.position.z + .45);
});

test('the gyro rights an overturned stationary robot and the brake holds against throttle', () => {
  const gyro = createSession(replace('stabilizer', 'gyro'), true);
  const brake = createSession(replace('stabilizer', 'brake'), true);
  try {
    gyro.player.body.setRotation({ x: 1, y: 0, z: 0, w: 0 }, true);
    for (let frame = 0; frame < 60; frame++) {
      gyro.step({ ...idle, stability: frame === 0 });
      brake.step({ ...idle, forward: 1 });
    }
    const q = gyro.player.body.rotation();
    assert.ok(1 - 2 * (q.x ** 2 + q.z ** 2) > .9);
    assert.ok(brake.player.body.linvel().z > 5);
    for (let frame = 0; frame < 24; frame++) brake.step({ ...idle, forward: 1, stability: frame === 0 });
    assert.ok(Math.abs(brake.player.body.linvel().z) < .02);
  } finally { gyro.dispose(); brake.dispose(); }
});

test('coolers accelerate only cooldowns, never stack and lose effectiveness when worn', () => {
  const game = createSession(replace('deck', 'cooler', replace('buffer', 'cooler')), true);
  try {
    const robot = game.player;
    const fans = robot.modules.filter(entry => entry.part.type === 'cooler');
    for (const [hp, rate] of [[32, 1.15], [16, 1.075], [0, 1]]) {
      for (const fan of fans) fan.hp = hp;
      robot.pulse = robot.stability = robot.boost = robot.stabilityTime = 3;
      for (let i = 0; i < 60; i++) game.step(idle);
      for (const key of ['pulse','stability','boost']) assert.ok(Math.abs(robot[key] - (3 - rate)) < .001);
      assert.ok(Math.abs(robot.stabilityTime - 2) < .001);
    }
  } finally { game.dispose(); }
});

test('Foundry heats the shield before the drive and resumes normal damage after shield loss', () => {
  const game = createSession(replace('deck', 'thermal'), false, 'Test', { venue: 'foundry' });
  try {
    const shield = game.player.modules.find(entry => entry.part.type === 'thermal');
    const drive = game.player.modules[1];
    game.player.body.setTranslation({ x: -3.2, y: .54, z: 0 }, true);
    game.elapsed = 2;
    game.step(idle, idle);
    assert.equal(shield.maxHp - shield.hp, 4);
    assert.equal(drive.hp, drive.maxHp);
    shield.hp = 0;
    for (let i = 0; i < 60; i++) game.step(idle, idle);
    assert.equal(drive.maxHp - drive.hp, 8);
  } finally { game.dispose(); }
});

test('front plates absorb their rated share of the same initial collision', () => {
  function collide(type) {
    const game = createSession(replace('buffer', type), false, 'Test', { opponent: starter() });
    try {
      // Disable motor braking to compare identical approach speeds despite the different masses.
      for(const robot of game.robots) for(const m of robot.modules) if(PARTS[m.part.type].drive)m.hp=0;
      game.player.body.setTranslation({ x: 0, y: .54, z: -1.39 }, true);
      game.opponent.body.setTranslation({ x: 0, y: .54, z: 1.39 }, true);
      game.player.body.setLinvel({ x: 0, y: 0, z: 4 }, true);
      game.opponent.body.setLinvel({ x: 0, y: 0, z: -4 }, true);
      for (let i = 0; i < 6; i++) game.step(idle, idle);
      return game.opponent.points;
    } finally { game.dispose(); }
  }
  const normal = collide('deck');
  assert.ok(normal > 0);
  assert.ok(Math.abs(collide('honeycomb') / normal - .6) < .001);
  assert.ok(Math.abs(collide('laminate') / normal - .75) < .001);
  assert.ok(Math.abs(collide('keel') / normal - .82) < .001);
});

test('body choice changes core health, straight speed, turning and boost duration', () => {
  function measure(shell, input) {
    const session = createSession(withShell(starter(), shell), true);
    try {
      for (let frame = 0; frame < 42; frame++) session.step({ ...idle, ...input });
      const { modules, body, boostTime } = session.player;
      return { hp: modules[0].maxHp, speed: body.linvel().z, turn: Math.abs(body.angvel().y), boostTime };
    } finally { session.dispose(); }
  }
  assert.ok(measure('bastion', {}).hp > measure('open', {}).hp);
  assert.ok(measure('sprint', {forward:1}).speed > measure('open', {forward:1}).speed);
  assert.ok(measure('open', {turn:1}).turn > measure('bastion', {turn:1}).turn);
  assert.ok(measure('turbine', {boost:true, forward:1}).boostTime > measure('open', {boost:true, forward:1}).boostTime);
});

test('vector drive strafes, pivot tracks turn quickly, both trade off top speed', () => {
  assert.ok(practice('vector', { strafe:1 }, 80).velocity.x > practice('omni', { strafe:1 }, 80).velocity.x);
  assert.ok(practice('pivottrack', { turn:1 }, 60).turn > practice('track', { turn:1 }, 60).turn);
  for (const drive of ['vector','pivottrack']) {
    assert.ok(practice(drive, { forward:1 }, 75).velocity.z < practice('wheel', { forward:1 }, 75).velocity.z);
  }
});

test('reverse gear only improves reversing, launch assist improves acceleration in either direction', () => {
  const speed = (forward, frames, type) => forward * practice('wheel', { forward }, frames, ['deck',type]).velocity.z;
  assert.ok(speed(-1, 60, 'reverse') > speed(-1, 60, 'deck') * 1.2);
  assert.ok(Math.abs(speed(1, 60, 'reverse') - speed(1, 60, 'deck')) < .15);
  for (const sign of [-1,1]) {
    assert.ok(speed(sign, 10, 'launch') > speed(sign, 10, 'deck') * 1.1);
    assert.ok(Math.abs(speed(sign, 60, 'launch') - speed(sign, 60, 'deck')) < .15);
  }
});

test('specialized coolers pick the strongest live bonus per channel and never shorten active duration', () => {
  for (const [type,key,rate] of [['boostcooler','boost',.30],['bracecooler','stability',.35]]) {
    const design = replace('deck', type, replace('buffer', type, replace('pulse','cooler')));
    const game = createSession(design, true);
    try {
      const r = game.player;
      for (const strength of [1,.5,0]) {
        for (const m of r.modules) if (m.part.type === type) m.hp = m.maxHp * strength;
        r.boost = 0;
        game.step({ ...idle, boost: true });
        assert.ok(r.boostTime > 0);
        r.stability = r.boost = 3;
        const duration = r.boostTime;
        for (let frame=0; frame<60; frame++) game.step(idle);
        assert.ok(Math.abs(r[key] - (2 - Math.max(.15, rate * strength))) < .001);
        assert.ok(Math.abs(r[key === 'boost' ? 'stability' : 'boost'] - 1.85) < .001);
        assert.ok(duration > .64 && duration < .75);
        assert.equal(r.boostTime, 0);
      }
    } finally { game.dispose(); }
  }
});

test('new virtual modules have separate active and passive behavior',()=>{
 assert.ok(PARTS.flame.pulse.heat && PARTS.flame.pulse.range < 2);
 assert.ok(PARTS.flame.pulse.tick > 0);
 assert.ok(PARTS.spikepad.impactPad && !PARTS.spikepad.pulse);
 assert.ok(RESEARCH.some(item=>item.type==='flame'));
 assert.ok(RESEARCH.some(item=>item.type==='spikepad'));
});
