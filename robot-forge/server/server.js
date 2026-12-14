import { createServer } from 'node:http';
import { randomBytes, randomInt } from 'node:crypto';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { divisionFor } from '../ranking.js';
import { findOpponent, openLadder, profileId } from './ladder.js';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { WebSocket, WebSocketServer } from 'ws';
import { createSession, DT, loadPhysics } from '../arena.js';
import { cleanName } from '../storage.js';
import { PARTS, normalizeParts, validate } from '../workshop.js';
import { VENUES } from '../venues.js';
import { ACTIONS, CLASSES, NEUTRAL, ROOM_CODE, ROOM_MODES, SOCKET_PATH, normalizeInput, packState } from '../online-state.js';
import { bossDesign } from '../coop.js';
import { drawCup, recordDuel } from './cup.js';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const MAX_CONNECTIONS = 100;
const MAX_BUFFER = 128 * 1024;
const HOST_DEFAULT = '127.0.0.1';
const NO_ORIGINS = new Set();
const PROTOCOL = 205;
const MODES = [...Object.keys(ROOM_MODES), 'ranked'];
const capabilities = () => ({ protocol: PROTOCOL, modes: MODES });
const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

function acceptOrigin(origin, allowed, host) {
  if (!origin) return false;
  if (allowed.has(origin)) return true;
  try {
    const url = new URL(origin);
    return LOOPBACK.has(host) && LOOPBACK.has(url.hostname) && (url.protocol === 'http:' || url.protocol === 'https:');
  } catch {
    return false;
  }
}

function codeFromBytes() {
  return [...randomBytes(6)].map(byte => CODE_CHARS[byte & 31]).join('');
}

function prepareRobot(raw, budget) {
  const name = cleanName(raw?.name);
  if (!name || !Array.isArray(raw?.parts) || raw.parts.length > 50) return null;
  const parts = normalizeParts(raw.parts);
  return parts.length === raw.parts.length && !validate(parts, budget).issues.length ? { name, parts } : null;
}

export async function createForgeServer({
  port = 8787, host = HOST_DEFAULT, allowed = NO_ORIGINS, maxRooms = 24, reconnectMs = 45_000,
  ladderFile = ':memory:', cupBreakMs = 7000, lan = null,
} = {}) {
  await loadPhysics();
  const ladder = openLadder(ladderFile);
  const waiting = new Map();
  const rooms = new Map();
  const wss = new WebSocketServer({ noServer: true, maxPayload: 16_384, perMessageDeflate: false });
  const http = createServer((req, res) => {
    if (lan && !lan.accept(req)) return res.writeHead(403).end();
    if (lan && req.url !== '/health') return lan.serve(req, res);
    const ok = req.method === 'GET' && req.url === '/health';
    res.writeHead(ok ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(ok ? JSON.stringify({ status: 'ok', game: 'robot-forge', ...capabilities(), parts: Object.keys(PARTS).length }) : '{"error":"not-found"}');
  });
  http.on('upgrade', (req, stream, head) => {
    if (lan && !lan.accept(req)) return stream.destroy();
    if (req.url !== SOCKET_PATH || !acceptOrigin(req.headers.origin, allowed, host) || wss.clients.size >= MAX_CONNECTIONS) {
      stream.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      stream.destroy();
      return;
    }
    wss.handleUpgrade(req, stream, head, socket => wss.emit('connection', socket));
  });

  function send(socket, value) {
    if (socket?.readyState === WebSocket.OPEN && socket.bufferedAmount < MAX_BUFFER) socket.send(JSON.stringify(value));
  }

  const fail = (socket, message) => send(socket, { kind: 'error', message });
  const recipients = room => room.seats.map(seat => seat?.socket).filter(Boolean);
  function publish(room) {
    const unit = {
      kind: 'room', code: room.code, venue: room.venue, division: room.division, mode: room.mode, phase: room.phase,
      cup: room.cup,
      ranked: !!room.ranked, seats: room.seats.map(seat => seat ? { name: seat.robot.name, connected: !!seat.socket } : null),
    };
    for (const socket of recipients(room)) send(socket, unit);
  }

  function startPacket(room) {
    const robots = room.session.robots.map(({ name, modules }) => ({
      name, parts: modules.map(({ part }) => part), maxHealth: modules.map(({ maxHp }) => maxHp),
    }));
    return { kind: 'start', round: room.round, venue: room.venue, mode: room.mode, robots, slots: room.slots,
      stage: room.stage,
      ranked: !!room.ranked, division: room.division };
  }

  function attach(room, seat, socket, context) {
    const previous = seat.socket;
    if (room.ranked && seat.offlineAt) seat.absent += Date.now() - seat.offlineAt;
    seat.socket = socket;
    seat.offlineAt = 0;
    seat.input = { ...NEUTRAL };
    seat.inputAt = performance.now();
    context.room = room;
    context.seat = seat;
    if (previous && previous !== socket) previous.close(4001, 'replaced');
    send(socket, { kind: 'seat', code: room.code, seat: room.seats.indexOf(seat), key: seat.key });
    publish(room);
    if (room.session) {
      send(socket, startPacket(room));
      send(socket, room.lastState);
    }
  }

  function seatFor(robot) {
    return { robot, socket: null, key: randomBytes(18).toString('base64url'), offlineAt: 0, input: { ...NEUTRAL }, inputAt: 0 };
  }

  function drop(context, socket, permanent) {
    if (context.waiting) {
      waiting.delete(context.waiting);
      context.waiting = null;
    }
    const { room, seat } = context;
    if (!room || seat.socket !== socket) return;
    seat.socket = null;
    seat.offlineAt = Date.now();
    if (permanent) seat.key = null;
    if (permanent && room.ranked && room.phase === 'match') {
      forfeit(room, seat, 'Aufgabe');
    }
    if (permanent && room.phase !== 'match' && !room.nextAt && !room.ranked) {
      const index = room.seats.indexOf(seat);
      if (index === 0) {
        for (const other of recipients(room)) {
          send(other, { kind: 'closed', message: 'Der Gastgeber hat den Raum geschlossen.' });
          other.close(4004, 'closed');
        }
        room.session?.dispose();
        rooms.delete(room.code);
      } else room.seats[index] = null;
    }
    context.room = null;
    context.seat = null;
    if (room.ranked && room.phase === 'result' && !recipients(room).length && room.seats.every(p => !p.key)) {
      room.session.dispose();
      rooms.delete(room.code);
    } else if (rooms.has(room.code)) publish(room);
  }

  function finishRound(room) {
    if (room.phase !== 'match') return;
    room.phase = 'result';
    room.touched = Date.now();
    const result = room.session.result;
    if (room.cup) {
      recordDuel(room.cup, result.winner);
      result.champion = room.cup.champion;
      if (result.champion === null) room.nextAt = performance.now() + cupBreakMs;
    }
    if (room.ranked && !result.cancelled) {
      try {
        result.ratings = ladder.settle(room.division, room.players, result.winner);
      } catch (error) {
        console.error('Rangwertung fehlgeschlagen', error);
        result.reason += ' · Wertung konnte nicht gespeichert werden';
      }
    }
    room.lastState = packState(room.session, room.round);
    for (const socket of recipients(room)) send(socket, room.lastState);
    publish(room);
  }

  function forfeit(room, seat, reason) {
    const winner = 1 - room.seats.indexOf(seat);
    room.session.result = room.seats[winner].socket ? { winner, reason }
      : { winner: -1, reason: 'Beide Spieler getrennt · ohne Wertung', cancelled: true };
    finishRound(room);
  }

  function matchWaiting() {
    if (waiting.size < 2) return;
    const now = Date.now();
    for (const first of waiting.values()) {
      if (rooms.size >= maxRooms) break;
      if (first.socket.readyState !== WebSocket.OPEN) continue;
      const other = findOpponent(first, [...waiting.values()].filter(p => p.socket.readyState === WebSocket.OPEN), now);
      if (!other) continue;
      const players = [first, other];
      let code = codeFromBytes();
      while (rooms.has(code)) code = codeFromBytes();
      const venues = Object.keys(VENUES);
      const room = {
        code, ranked: true, mode: 'duel', venue: venues[randomInt(venues.length)], division: first.division,
        seats: players.map(p => ({ ...seatFor(p.robot), id: p.id, absent: 0 })),
        phase: 'match', round: 0, touched: now, session: null,
      };
      rooms.set(code, room);
      players.forEach((p, index) => {
        waiting.delete(p.id);
        p.socket.forgeContext.waiting = null;
        attach(room, room.seats[index], p.socket, p.socket.forgeContext);
      });
      start(room);
    }
  }

  function rankedRequest(socket, packet) {
    const id = profileId(packet.profile);
    const division = packet.division;
    if (!id || typeof division !== 'string' || !Object.hasOwn(CLASSES, division)) {
      return fail(socket, 'Ungültiges Rangprofil oder ungültige Klasse.');
    }
    const board = ladder.board(id, division);
    if (packet.kind === 'ladder') return send(socket, { kind: 'ladder', ...board });
    if (rooms.size >= maxRooms) return fail(socket, 'Zurzeit sind alle Räume belegt.');
    if (waiting.has(id) || [...rooms.values()].some(room => room.ranked && room.phase === 'match' && room.seats.some(p => p.id === id))) {
      return fail(socket, 'Dieses Rangprofil sucht bereits oder spielt gerade.');
    }
    const robot = prepareRobot(packet.robot, CLASSES[division].budget);
    const cost = robot && validate(robot.parts).total;
    if (!robot || divisionFor(cost) !== division) return fail(socket, 'Der Roboter passt nicht in diese Leistungsklasse.');
    socket.forgeContext.waiting = id;
    waiting.set(id, { id, division, robot, cost, rating: board.rating, socket, since: Date.now() });
    send(socket, { kind: 'ladder', queued: true, ...board });
    matchWaiting();
  }

  function start(room) {
    room.session?.dispose();
    // Keep lobby seat numbers stable across gaps, reconnects and rematches.
    room.slots = room.seats.flatMap((seat, index) => seat ? [index] : []);
    if (room.mode === 'cup') {
      if (!room.nextAt) {
        room.cup = drawCup(room.slots);
        room.cup.names = room.seats.map(seat => seat?.robot.name ?? '');
      }
      const { rounds, stage, index } = room.cup;
      room.slots = rounds[stage][index].slots;
      room.stage = rounds.length - stage;
      room.nextAt = null;
    }
    room.players = room.slots.map(index => room.seats[index]);
    const [host, guest] = room.players;
    room.phase = 'match';
    room.round++;
    room.sentAt = 0;
    const boss = room.mode === 'coop' ? bossDesign(room.division) : null;
    const options = room.mode === 'ffa' ? { rivals: room.players.slice(1).map(seat => seat.robot) } : boss ? {
      teammate: guest.robot, opponent: boss.parts, opponentName: boss.name, opponentArmor: boss.armor,
      ai: { turn: 1.7, throttle: .91, attack: 4.4, boost: true, reverse: .73, orbit: .08, skill: 1.03 },
    } : { opponent: guest.robot.parts, opponentName: guest.robot.name };
    room.session = createSession(host.robot.parts, false, host.robot.name, { ...options, venue: room.venue });
    room.started = performance.now() + 1800;
    for (const seat of room.players) {
      seat.input = { ...NEUTRAL };
      seat.inputAt = 0;
    }
    room.lastState = packState(room.session, room.round);
    publish(room);
    for (const socket of recipients(room)) {
      send(socket, startPacket(room));
      send(socket, room.lastState);
    }
  }

  wss.on('connection', socket => {
    const context = { room: null, seat: null, alive: true, created: Date.now(), packets: 0, windowStarted: performance.now() };
    socket.forgeContext = context;
    socket.on('error', () => socket.terminate());
    socket.on('pong', () => { context.alive = true; });
    socket.on('close', () => drop(context, socket, false));
    socket.on('message', (buffer, binary) => {
      const now = performance.now();
      if (now - context.windowStarted > 1000) { context.windowStarted = now; context.packets = 0; }
      if (++context.packets > 80 || binary) { socket.close(1008, 'limit'); return; }
      let packet;
      try { packet = JSON.parse(buffer.toString()); } catch { socket.close(1007, 'format'); return; }
      if (!packet || typeof packet.kind !== 'string') return;
      const { room, seat } = context;
      if (room && seat?.socket !== socket) return;
      if (context.waiting) {
        if (packet.kind === 'leave') {
          drop(context, socket, true);
          socket.close(1000, 'cancelled');
        }
        return;
      }
      if (!room && packet.kind === 'probe') {
        send(socket, { kind: 'hello', ...capabilities() });
        socket.close(1000, 'probe');
      } else if (!room && (packet.kind === 'ladder' || packet.kind === 'queue')) {
        rankedRequest(socket, packet);
      } else if (packet.kind === 'input' && room?.phase === 'match') {
        if (!room.players.includes(seat)) return;
        const input = normalizeInput(packet.input);
        for (const action of ACTIONS) input[action] ||= seat.input[action];
        seat.input = input;
        seat.inputAt = now;
      } else if (packet.kind === 'host' && !room) {
        if (rooms.size >= maxRooms) { fail(socket, 'Zurzeit sind alle Räume belegt.'); return; }
        const mode = packet.mode ?? 'duel';
        if (typeof mode !== 'string' || !Object.hasOwn(ROOM_MODES, mode)) { fail(socket, 'Wähle einen gültigen Spielmodus.'); return; }
        if (typeof packet.venue !== 'string' || typeof packet.division !== 'string' ||
            !Object.hasOwn(VENUES, packet.venue) || !Object.hasOwn(CLASSES, packet.division)) { fail(socket, 'Wähle eine Arena und eine Klasse.'); return; }
        const robot = prepareRobot(packet.robot, CLASSES[packet.division].budget);
        if (!robot) { fail(socket, 'Der Roboter passt nicht in diese Leistungsklasse.'); return; }
        let code = codeFromBytes();
        while (rooms.has(code)) code = codeFromBytes();
        const seats = Array(ROOM_MODES[mode].capacity).fill(null);
        seats[0] = seatFor(robot);
        const newRoom = { code, venue: packet.venue, division: packet.division, mode, seats,
          phase: 'lobby', round: 0, touched: Date.now(), session: null };
        rooms.set(code, newRoom);
        attach(newRoom, newRoom.seats[0], socket, context);
      } else if (packet.kind === 'join' && !room) {
        const entry = typeof packet.code === 'string' && ROOM_CODE.test(packet.code) && rooms.get(packet.code);
        const slot = entry ? entry.seats.indexOf(null) : -1;
        if (slot < 0 || entry.phase !== 'lobby') { fail(socket, 'Der Raum ist nicht verfügbar oder bereits voll.'); return; }
        const robot = prepareRobot(packet.robot, CLASSES[entry.division].budget);
        if (!robot) { fail(socket, `Der Roboter überschreitet das Limit oder ist ungültig (${CLASSES[entry.division].budget} BP).`); return; }
        entry.seats[slot] = seatFor(robot);
        entry.touched = Date.now();
        attach(entry, entry.seats[slot], socket, context);
      } else if (packet.kind === 'resume' && !room) {
        const entry = typeof packet.code === 'string' && ROOM_CODE.test(packet.code) && rooms.get(packet.code);
        const reserved = entry && typeof packet.key === 'string' && entry.seats.find(item =>
          item?.key && item.key === packet.key && (!item.offlineAt || Date.now() - item.offlineAt <= reconnectMs));
        if (!reserved) { fail(socket, 'Der reservierte Platz ist abgelaufen.'); return; }
        attach(entry, reserved, socket, context);
      } else if (packet.kind === 'surrender' && room?.ranked && room.phase === 'match') {
        forfeit(room, seat, 'Aufgabe');
      } else if (packet.kind === 'surrender' && room?.cup && room.phase === 'match' && packet.round === room.round && room.players.includes(seat)) {
        room.session.result = { winner: 1 - room.players.indexOf(seat), reason: 'Aufgabe' };
        finishRound(room);
      } else if (packet.kind === 'start' && room && !room.ranked && seat === room.seats[0] && room.phase !== 'match' && !room.nextAt) {
        const occupied = room.seats.filter(Boolean);
        if (occupied.length < 2 || !occupied.every(item => item.socket?.readyState === WebSocket.OPEN)) {
          fail(socket, 'Mindestens zwei Spieler und alle belegten Plätze müssen verbunden sein.');
          return;
        }
        start(room);
      } else if (packet.kind === 'leave' && room) {
        drop(context, socket, true);
        socket.close(1000, 'left');
      }
    });
  });

  let mark = performance.now();
  let remainder = 0;
  const clock = setInterval(() => {
    const tick = performance.now();
    remainder += Math.min(.09, (tick - mark) / 1000);
    mark = tick;
    while (remainder >= DT) {
      remainder -= DT;
      for (const room of rooms.values()) {
        if (room.nextAt && tick >= room.nextAt) start(room);
        if (room.phase !== 'match' || tick < room.started) continue;
        if (room.ranked) {
          const gone = room.players.find(player => !player.socket);
          if (gone) {
            if (gone.absent + Date.now() - gone.offlineAt >= reconnectMs) forfeit(room, gone, 'Verbindungszeit abgelaufen');
            continue;
          }
        }
        const commands = room.players.map(seat => !seat.socket ? null : tick - seat.inputAt > 650 ? NEUTRAL : seat.input);
        room.session.step(...commands);
        for (const seat of room.players) for (const action of ACTIONS) seat.input[action] = false;
        if (room.session.result) { finishRound(room); continue; }
        if (!room.sentAt || tick - room.sentAt >= 45) {
          room.sentAt = tick;
          room.lastState = packState(room.session, room.round);
          for (const socket of recipients(room)) send(socket, room.lastState);
        }
      }
    }
  }, 8);

  const heartbeat = setInterval(() => {
    const now = Date.now();
    matchWaiting();
    for (const socket of wss.clients) {
      const ctx = socket.forgeContext;
      if (!ctx.alive || (!ctx.waiting && !ctx.room && now - ctx.created > 20_000)) { socket.terminate(); continue; }
      ctx.alive = false;
      socket.ping();
    }
    for (const [code, room] of rooms) {
      if (room.ranked) {
        if (room.phase === 'result' && (now - room.touched > 5 * 60_000 || room.seats.every(p => !p.socket && now - p.offlineAt > reconnectMs))) {
          for (const socket of recipients(room)) {
            send(socket, { kind: 'closed', message: 'Das Rangduell ist beendet.' });
            socket.close(4004, 'closed');
          }
          room.session.dispose();
          rooms.delete(code);
        }
        continue;
      }
      if (room.phase !== 'match' && !room.nextAt) {
        let changed = false;
        for (let i = 1; i < room.seats.length; i++) {
          const guest = room.seats[i];
          if (guest?.offlineAt && (!guest.key || now - guest.offlineAt > reconnectMs)) {
            room.seats[i] = null;
            changed = true;
          }
        }
        if (changed) publish(room);
      }
      const goneHost = room.phase !== 'match' && !room.nextAt && room.seats[0].offlineAt && (!room.seats[0].key || now - room.seats[0].offlineAt > reconnectMs);
      const noPeers = room.seats.every(seat => !seat || (!seat.socket && now - seat.offlineAt > reconnectMs));
      if (goneHost || noPeers || (room.phase !== 'match' && now - room.touched > 20 * 60 * 1000)) {
        for (const socket of recipients(room)) {
          send(socket, { kind: 'closed', message: 'Der Raum wurde geschlossen.' });
          socket.close(4004, 'closed');
        }
        room.session?.dispose();
        rooms.delete(code);
      }
    }
  }, 3_000);

  async function close() {
    clearInterval(clock);
    clearInterval(heartbeat);
    for (const room of rooms.values()) room.session?.dispose();
    rooms.clear();
    waiting.clear();
    ladder.close();
    for (const socket of wss.clients) socket.terminate();
    wss.close();
    if (http.listening) await new Promise(resolve => http.close(resolve));
  }

  try {
    await new Promise((resolve, reject) => {
      http.once('error', reject);
      http.listen(port, host, resolve);
    });
  } catch (error) {
    await close();
    throw error;
  }
  return { port: http.address().port, close };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const allowed = new Set((process.env.ROBOT_FORGE_ORIGINS ?? '').split(',').map(origin => origin.trim()).filter(Boolean));
  const server = await createForgeServer({
    ladderFile: process.env.ROBOT_FORGE_DB || join(homedir(), '.robot-forge-ranks.sqlite'),
    port: Number(process.env.PORT ?? 8787), host: process.env.ROBOT_FORGE_HOST ?? HOST_DEFAULT, allowed,
  });
  console.log(`Robot Forge lauscht auf Port ${server.port}.`);
  process.once('SIGINT', () => { void server.close(); });
  process.once('SIGTERM', () => { void server.close(); });
}
