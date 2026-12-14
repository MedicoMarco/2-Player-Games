import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { createForgeServer } from './server.js';
import { createReplica, NEUTRAL, ROOM_CODE, SOCKET_PATH } from '../online-state.js';
import { CORE, PARTS, starter } from '../workshop.js';
import { randomUUID } from 'node:crypto';
import { unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describeChange, divisionFor, tier } from '../ranking.js';
import { findOpponent, openLadder } from './ladder.js';
import { drawCup, recordDuel } from './cup.js';
import { arenaBuild, withShell } from '../workshop.js';

const origin = 'http://localhost:8765';

test('cups handle all field sizes, disconnected seat numbers, byes and draws', () => {
  for (let count = 2; count <= 8; count++) {
    const seats = [0,7,5,4,3,6,1,2].slice(0, count);
    const cup = drawCup(seats);
    const eliminated = new Set();
    for (let i = 0; i < count - 1; i++) {
      const { stage, index, rounds } = cup;
      const [a, b] = rounds[stage][index].slots;
      assert.ok(seats.includes(a) && seats.includes(b) && a !== b);
      assert.ok(!eliminated.has(a) && !eliminated.has(b));
      recordDuel(cup, -1);
      assert.equal(cup.stage, stage);
      assert.equal(cup.index, index);
      recordDuel(cup, 0);
      eliminated.add(b);
    }
    assert.equal(cup.champion, seats.find(id => !eliminated.has(id)));
  }
});

test('a guest sees all three grouped actions from a single host input', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = 'ws://127.0.0.1:' + server.port + SOCKET_PATH;
  const peers = [];
  try {
    const host = await connect(url);
    peers.push(host);
    const guest = await connect(url);
    peers.push(guest);
    const robot = arenaBuild('trio');
    robot.parts = withShell(robot.parts, 'sprint');
    host.send({ kind: 'host', venue: 'forge', division: 'light', robot });
    const { code } = await host.wait(m => m.kind === 'seat');
    guest.send({ kind: 'join', code, robot: arenaBuild('pendulum') });
    await guest.wait(m => m.kind === 'seat');
    host.send({ kind: 'start' });
    const start = await guest.wait(m => m.kind === 'start');
    assert.equal(start.robots[0].parts[0].shell, 'sprint');
    await host.wait(m => m.kind === 'state' && m.elapsed > .1);
    host.send({ kind: 'input', input: { ...NEUTRAL, use_punch: true, use_twins: true, use_claw: true } });
    host.send({ kind: 'input', input: NEUTRAL });
    const state = await guest.wait(m => m.kind === 'state' && m.robots[0].moves.length);
    const { moves, cooldowns } = state.robots[0];
    assert.deepEqual(moves.map(m => m.index), [1, 2, 3]);
    assert.equal(new Set(moves.map(m => m.start)).size, 1);
    assert.ok(cooldowns.twins > cooldowns.punch && cooldowns.punch > 0);
    assert.equal(cooldowns.claw, undefined);
  } finally {
    peers.forEach(peer => peer.terminate());
    await server.close();
  }
});

test('the server forwards one module change per tap and keeps the selected module', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const peers = [];
  try {
    const host = await connect(url);
    peers.push(host);
    const guest = await connect(url);
    peers.push(guest);
    host.send({ kind: 'host', venue: 'forge', division: 'light', robot: arenaBuild('tandem') });
    const { code } = await host.wait(m => m.kind === 'seat');
    guest.send({ kind: 'join', code, robot: arenaBuild('pendulum') });
    await guest.wait(m => m.kind === 'seat');
    host.send({ kind: 'start' });
    const start = await guest.wait(m => m.kind === 'start');
    await host.wait(m => m.kind === 'state' && m.elapsed > .1);
    host.send({ kind: 'input', input: { ...NEUTRAL, cycle: true, pulse: true } });
    host.send({ kind: 'input', input: NEUTRAL });
    const state = await guest.wait(m => m.kind === 'state' && m.robots[0].special);
    const index = state.robots[0].actionIndex;
    assert.equal(start.robots[0].parts[index].type, 'twins');
    assert.equal(state.robots[0].special.index, index);
    const later = await guest.wait(m => m.kind === 'state' && m.elapsed > state.elapsed + .18);
    assert.equal(later.robots[0].actionIndex, index);
  } finally {
    peers.forEach(peer => peer.terminate());
    await server.close();
  }
});

test('online cup protects spectators and starts the final automatically', async () => {
  const server = await createForgeServer({ port: 0, cupBreakMs: 200 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const peers = [];
  try {
    let code;
    for (const type of ['drum','spiral','vault']) {
      const peer = await connect(url);
      peers.push(peer);
      peer.send({ kind: code ? 'join' : 'host', mode: 'cup', code, venue: 'forge', division: 'light', robot: arenaBuild(type) });
      code = (await peer.wait(m => m.kind === 'seat')).code;
    }
    const host = peers[0];
    host.send({ kind: 'start' });
    const first = await host.wait(m => m.kind === 'start');
    const waiting = peers.findIndex((_, i) => !first.slots.includes(i));
    const spectator = createReplica(first, waiting, () => assert.fail('spectator input'));
    spectator.step(NEUTRAL);
    assert.ok(spectator.spectator);
    assert.equal(first.stage, 2);
    peers[waiting].send({ kind: 'surrender', round: 1 });
    await sleep(60);
    assert.ok(!host.messages.some(m => m.result));
    peers[first.slots[0]].send({ kind: 'surrender', round: 1 });
    const final = await host.wait(m => m.kind === 'start' && m.round === 2);
    assert.deepEqual(final.slots, [first.slots[1], waiting]);
    assert.equal(final.stage, 1);
    peers[final.slots[0]].send({ kind: 'surrender', round: 2 });
    const result = await host.wait(m => m.kind === 'state' && m.round === 2 && m.result);
    const winner = createReplica(final, waiting, () => {});
    winner.receive(result);
    assert.equal(winner.result.winner, 0);
    assert.equal(winner.result.champion, waiting);
    await host.wait(m => m.kind === 'room' && m.cup?.champion === waiting);
  } finally {
    peers.forEach(peer => peer.terminate());
    await server.close();
  }
});

async function connect(url) {
  const socket = new WebSocket(url, { origin });
  const messages = [];
  socket.on('message', data => messages.push(JSON.parse(data)));
  await once(socket, 'open');
  return {
    messages,
    send: packet => socket.send(JSON.stringify(packet)),
    terminate: () => socket.terminate(),
    async wait(predicate) {
      for (let attempt = 0; attempt < 180; attempt++) {
        const found = messages.find(predicate);
        if (found) return found;
        await sleep(30);
      }
      assert.fail('Das erwartete Serverpaket fehlt.');
    },
  };
}

test('private rooms enforce class and host controls, synchronize two players and reconnect to the same seat', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const robot = name => ({ name, parts: starter().map(part => name === 'Vulcan' ? {
    ...part, type: { wheel: 'sprintwheel', pulse: 'repulsor' }[part.type] || part.type,
  } : part) });
  const kind = name => payload => payload.kind === name;
  const peers = [];
  async function peer() { const connection = await connect(url); peers.push(connection); return connection; }
  try {
    const host = await peer();
    const guest = await peer();
    const outsider = await peer();
    host.send({ kind: 'host', venue: 'rail', division: 'middle', robot: robot('Vulcan') });
    const hostSeat = await host.wait(kind('seat'));
    assert.ok(ROOM_CODE.test(hostSeat.code));
    assert.equal(hostSeat.seat, 0);

    guest.send({ kind: 'join', code: hostSeat.code, robot: { name: 'Furnace', parts: [CORE] } });
    await guest.wait(kind('error'));
    guest.send({ kind: 'join', code: hostSeat.code, robot: robot('Furnace') });
    const guestSeat = await guest.wait(kind('seat'));
    assert.equal(guestSeat.seat, 1);
    assert.notEqual(guestSeat.key, hostSeat.key);
    const waiting = await host.wait(item => item.kind === 'room' && item.seats.every(seat => seat?.connected));
    assert.equal(waiting.venue, 'rail');
    assert.equal(waiting.seats[1].name, 'Furnace');
    outsider.send({ kind: 'join', code: hostSeat.code, robot: robot('Outsider') });
    await outsider.wait(kind('error'));

    guest.send({ kind: 'start' });
    await sleep(150);
    assert.equal(host.messages.some(kind('start')), false);
    host.send({ kind: 'start' });
    const start = await host.wait(kind('start'));
    assert.equal(start.robots[1].name, 'Furnace');
    assert.ok(start.robots[0].parts.some(part => part.type === 'sprintwheel'));
    assert.ok(start.robots[0].parts.some(part => part.type === 'repulsor'));
    const initial = await guest.wait(kind('state'));
    // The repulsor design defaults to the Bastion shell.
    assert.equal(start.robots[0].maxHealth[0], Math.round(PARTS.core.hp * 1.12));
    assert.equal(initial.robots[0].modules[0], start.robots[0].maxHealth[0]);
    await host.wait(item => item.kind === 'state' && item.elapsed > .25);
    for (let i = 0; i < 13; i++) {
      host.send({ kind: 'input', input: { ...NEUTRAL, forward: 1.6 } });
      await sleep(45);
    }
    const moved = await guest.wait(item => item.kind === 'state' && item.robots[0].body[0][2] > -6.4);
    assert.equal(moved.round, start.round);
    const replica = createReplica(start, 1, () => {});
    replica.receive(moved);
    assert.equal(replica.player.name, 'Furnace');
    assert.equal(replica.opponent.name, 'Vulcan');
    assert.equal(replica.elapsed, moved.elapsed);
    assert.deepEqual(replica.opponent.body.translation(), { x: moved.robots[0].body[0][0], y: moved.robots[0].body[0][1], z: moved.robots[0].body[0][2] });

    guest.terminate();
    const disconnected = await host.wait(item => item.kind === 'room' && item.seats[1]?.connected === false);
    assert.equal(disconnected.phase, 'match');
    await host.wait(item => item.kind === 'state' && item.robots[1].body[0][2] < 6.7);
    const resumed = await peer();
    resumed.send({ kind: 'resume', code: hostSeat.code, key: guestSeat.key });
    const back = await resumed.wait(kind('seat'));
    assert.equal(back.seat, 1);
    assert.equal((await resumed.wait(kind('start'))).round, start.round);
    assert.ok((await resumed.wait(kind('state'))).elapsed >= moved.elapsed);
  } finally {
    await server.close();
    for (const connection of peers) connection.terminate();
  }
});

test('private coop starts a server-controlled Titan alongside two teammates and supports resuming', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const kind = name => payload => payload.kind === name;
  const clients = [];
  try {
    const first = await connect(url);
    const second = await connect(url);
    clients.push(first, second);
    first.send({ kind: 'host', mode: ['coop'], venue: 'forge', division: 'middle', robot: { name: 'Alpha', parts: starter() } });
    await first.wait(kind('error'));
    first.send({ kind: 'host', mode: 'coop', venue: 'forge', division: 'middle', robot: { name: 'Alpha', parts: starter() } });
    const host = await first.wait(kind('seat'));
    second.send({ kind: 'join', code: host.code, robot: { name: 'Beta', parts: starter() } });
    const guest = await second.wait(kind('seat'));
    const room = await first.wait(item => item.kind === 'room' && item.seats.every(seat => seat?.connected));
    assert.equal(room.mode, 'coop');
    first.send({ kind: 'start' });
    const start = await second.wait(kind('start'));
    assert.equal(start.mode, 'coop');
    assert.deepEqual(start.robots.map(robot => robot.name), ['Alpha', 'Beta', 'Titan']);
    assert.equal(start.robots[2].maxHealth[0], Math.round(1.35 * PARTS.core.hp));
    const snapshot = await first.wait(item => item.kind === 'state' && item.elapsed > .5);
    assert.equal(snapshot.robots.length, 3);
    assert.ok(snapshot.robots[2].body[0][2] < 6.8, 'Titan must advance using server AI');
    second.terminate();
    await first.wait(item => item.kind === 'room' && item.seats[1]?.connected === false);
    const returned = await connect(url);
    clients.push(returned);
    returned.send({ kind: 'resume', code: host.code, key: guest.key });
    assert.equal((await returned.wait(kind('seat'))).seat, 1);
    const restored = await returned.wait(kind('start'));
    assert.equal(restored.mode, 'coop');
    assert.equal(restored.round, start.round);
    assert.equal((await returned.wait(kind('state'))).robots.length, 3);
  } finally {
    await server.close();
    for (const client of clients) client.terminate();
  }
});

test('FFA admits eight peers, rejects a ninth, routes independent controls and restores seat eight', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const kind = name => message => message.kind === name;
  const peers = [];
  try {
    for (let i = 0; i < 9; i++) peers.push(await connect(url));
    const host = peers[0];
    const robot = index => ({ name: 'Spieler ' + index, parts: starter().map(part => index === 7
      ? { ...part, type: { wheel: 'twinwheel', deck: 'quickboost', stabilizer: 'brake' }[part.type] ?? part.type }
      : part) });
    host.send({ kind: 'host', mode: 'ffa', venue: 'championship', division: 'middle', robot: robot(0) });
    const { code } = await host.wait(kind('seat'));
    host.send({ kind: 'start' });
    await host.wait(kind('error'));
    for (let i = 1; i < 8; i++) {
      peers[i].send({ kind: 'join', code, robot: robot(i) });
      assert.equal((await peers[i].wait(kind('seat'))).seat, i);
    }
    const full = await host.wait(m => m.kind === 'room' && m.seats.every(seat => seat?.connected));
    assert.equal(full.seats.length, 8);
    peers[8].send({ kind: 'join', code, robot: robot(8) });
    await peers[8].wait(kind('error'));
    host.send({ kind: 'start' });
    for (let i = 0; i < 8; i++) {
      const match = await peers[i].wait(kind('start'));
      const replica = createReplica(match, i, () => {});
      replica.receive(await peers[i].wait(kind('state')));
      assert.equal(replica.robots.length, 8);
      assert.equal(replica.player.name, robot(i).name);
      assert.equal(replica.ffa, true);
    }
    await host.wait(m => m.kind === 'state' && m.elapsed > 0);
    peers[7].send({ kind: 'input', input: { ...NEUTRAL, forward: 1, boost: true } });
    const moved = await host.wait(m => m.kind === 'state' && m.robots[7].boost > 0);
    assert.ok(moved.robots[7].boost <= 2.4 && moved.robots[7].boostTime > 0 && moved.robots[7].boostTime <= .42 * 1.12);
    assert.ok(moved.robots.slice(0, 7).every(robot => robot.boost === 0));
    const { key } = await peers[7].wait(kind('seat'));
    peers[7].terminate();
    await host.wait(m => m.kind === 'room' && m.phase === 'match' && m.seats[7]?.connected === false);
    peers[8].send({ kind: 'resume', code, key });
    assert.equal((await peers[8].wait(kind('seat'))).seat, 7);
    assert.equal((await peers[8].wait(kind('start'))).mode, 'ffa');
    assert.ok((await peers[8].wait(kind('state'))).elapsed >= moved.elapsed);
  } finally {
    await server.close();
    for (const peer of peers) peer.terminate();
  }
});

test('FFA can start with gaps after a lobby departure and retains the remaining seat numbers', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const peers = [];
  try {
    const robot = { name: 'Pilot', parts: starter() };
    for (let i = 0; i < 3; i++) peers.push(await connect(url));
    const [host, second, third] = peers;
    host.send({ kind: 'host', mode: 'ffa', venue: 'forge', division: 'light', robot });
    const { code } = await host.wait(m => m.kind === 'seat');
    for (const guest of [second, third]) {
      guest.send({ kind: 'join', code, robot });
      await guest.wait(m => m.kind === 'seat');
    }
    second.send({ kind: 'leave' });
    await host.wait(m => m.kind === 'room' && !m.seats[1] && m.seats[2]?.connected);
    host.send({ kind: 'start' });
    const start = await third.wait(m => m.kind === 'start');
    assert.deepEqual(start.slots, [0, 2]);
    const replica = createReplica(start, 2, () => {});
    replica.receive(await third.wait(m => m.kind === 'state'));
    assert.equal(replica.robots.length, 2);
    assert.equal(replica.player.index, 1);
    assert.equal(replica.player.slot, 2);
  } finally {
    await server.close();
    for (const peer of peers) peer.terminate();
  }
});

test('rank thresholds and class boundaries support promotion and demotion', () => {
  assert.deepEqual([0, 1000, 1099, 1100, 1200, 1300, 1400, 1500, 1800].map(tier), [0,0,0,1,2,3,4,5,5]);
  assert.match(describeChange({ before: 1090, after: 1114 }), /Aufstieg · Silber/);
  assert.match(describeChange({ before: 1502, after: 1478 }), /Abstieg · Diamant/);
  assert.deepEqual([65, 66, 82, 83, 100, 101].map(divisionFor), ['light','middle','middle','heavy','heavy',undefined]);
});

test('matchmaking filters by class, self and rating, then prefers budget proximity', () => {
  const pilot = { id: 'a', division: 'middle', cost: 72, rating: 1000, since: 0 };
  const heavy = { ...pilot, id: 'b', division: 'heavy' };
  const far = { ...pilot, id: 'c', rating: 1170 };
  const near = { ...pilot, id: 'd', rating: 1070, cost: 73 };
  const costly = { ...pilot, id: 'e', cost: 82 };
  assert.equal(findOpponent(pilot, [heavy, pilot, far], 1), null);
  assert.equal(findOpponent(pilot, [heavy, costly, near, far], 1000), near);
  assert.equal(findOpponent(pilot, [heavy, costly, near, far], 22000), far);
});

test('SQLite persists class-specific points across restart, including ties and upsets', () => {
  const file = join(tmpdir(), 'forge-ladder-' + randomUUID() + '.sqlite');
  let ledger = openLadder(file);
  const pilots = ['a','b'].map(id => ({ id, robot: { name: id } }));
  try {
    assert.equal(ledger.board('a', 'light').position, null);
    const changes = ledger.settle('light', pilots, -1);
    assert.deepEqual(changes[0], { before: 1000, after: 1000 });
    for (let i = 0; i < 6; i++) ledger.settle('light', pilots, 0);
    ledger.close();
    ledger = openLadder(file);
    const board = ledger.board('a', 'light');
    assert.equal(board.wins, 6);
    assert.equal(board.draws, 1);
    assert.equal(board.position, 1);
    assert.equal(tier(board.rating), 1);
    assert.equal(board.top[0].self, true);
    assert.equal(ledger.board('a', 'heavy').top.length, 0);
    const [loss, win] = ledger.settle('light', pilots, 1);
    assert.ok(win.after - win.before > 24);
    assert.equal(tier(loss.after), 0);
  } finally { ledger.close(); unlinkSync(file); }
});

test('ranked queue enforces class and single entry, restores the match and settles surrender exactly once', async () => {
  const server = await createForgeServer({ port: 0 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const kind = name => m => m.kind === name;
  const peers = [];
  const queue = id => ({ kind: 'queue', profile: id.repeat(64), division: 'light', rating: 9999,
    robot: { name: 'Pilot ' + id, parts: starter(), upgrades: { core: 2 } } });
  try {
    for (let i = 0; i < 5; i++) peers.push(await connect(url));
    const [first, second, copy, back, observer] = peers;
    first.send({ ...queue('a'), division: 'middle' });
    await first.wait(kind('error'));
    first.send(queue('a'));
    const initial = await first.wait(kind('ladder'));
    assert.equal(initial.queued, true);
    assert.equal(initial.rating, 1000);
    copy.send(queue('a'));
    await copy.wait(kind('error'));
    second.send(queue('b'));
    const seat = await first.wait(kind('seat'));
    const start = await second.wait(kind('start'));
    assert.equal(start.ranked, true);
    assert.equal(start.robots[0].maxHealth[0], PARTS.core.hp);
    assert.equal(JSON.stringify(second.messages).includes(queue('a').profile), false);
    first.terminate();
    await second.wait(m => m.kind === 'room' && !m.seats[0]?.connected);
    back.send({ kind: 'resume', key: seat.key, code: seat.code });
    assert.equal((await back.wait(kind('start'))).ranked, true);
    back.send({ kind: 'surrender' });
    back.send({ kind: 'surrender' });
    second.send({ kind: 'start' });
    const final = await second.wait(m => m.kind === 'state' && m.result);
    assert.equal(final.result.winner, 1);
    const replica = createReplica(start, 1, () => {});
    replica.receive(final);
    assert.equal(replica.result.winner, 0);
    assert.deepEqual(replica.result.rating, { before: 1000, after: 1024 });
    observer.send({ kind: 'ladder', profile: queue('a').profile, division: 'light' });
    const board = await observer.wait(kind('ladder'));
    assert.equal(board.position, 2);
    assert.equal(board.losses, 1);
    assert.equal(board.rating, 976);
    assert.equal(board.top[0].name, 'Pilot b');
    assert.equal(board.top[0].id, undefined);
    assert.equal(second.messages.filter(kind('start')).length, 1);
  } finally {
    await server.close();
    for (const peer of peers) peer.terminate();
  }
});

test('a ranked disconnect freezes simulation until timeout instead of using AI', async () => {
  const server = await createForgeServer({ port: 0, reconnectMs: 200 });
  const url = `ws://127.0.0.1:${server.port}${SOCKET_PATH}`;
  const a = await connect(url), b = await connect(url);
  try {
    const packet = { kind: 'queue', division: 'light', robot: { name: 'Bot', parts: starter() } };
    a.send({ ...packet, profile: '1'.repeat(64) });
    await a.wait(m => m.queued);
    b.send({ ...packet, profile: '2'.repeat(64) });
    await b.wait(m => m.kind === 'state' && m.elapsed > .1);
    a.terminate();
    const final = await b.wait(m => m.kind === 'state' && m.result);
    assert.equal(final.result.reason, 'Verbindungszeit abgelaufen');
    assert.equal(final.result.winner, 1);
    assert.ok(final.elapsed < .3);
  } finally {
    await server.close();
    a.terminate();
    b.terminate();
  }
});


test('health and protocol probe advertise all supported modes and reject untrusted origins', async () => {
  const server = await createForgeServer({port: 0});
  const base = 'http://127.0.0.1:' + server.port;
  const url = 'ws://127.0.0.1:' + server.port + SOCKET_PATH;
  let peer;
  try {
    const res = await fetch(base + '/health');
    assert.equal(res.status, 200);
    const health = await res.json();
    assert.equal(health.protocol, 205);
    assert.deepEqual(health.modes.sort(), ['coop','cup','duel','ffa','ranked']);
    peer = await connect(url);
    peer.send({kind:'probe'});
    const hello = await peer.wait(item=>item.kind==='hello');
    assert.equal(hello.protocol,205);
    assert.deepEqual(hello.modes.sort(),health.modes);
    const forbidden = new WebSocket(url,{origin:'https://untrusted.invalid'});
    await new Promise((resolve,reject)=>{
      forbidden.on('unexpected-response',(_req,response)=>{assert.equal(response.statusCode,403);response.resume();forbidden.terminate();resolve()});
      forbidden.on('open',()=>reject(Error('Untrusted origin admitted')));
      forbidden.on('error',()=>{});
    });
  } finally {peer?.terminate();await server.close()}
});
