import { readPeerBoard, searchPeerRank, confirmPeerRank } from './peer-ranked.js';
import { FREE_ENDPOINT, createPeerSocket, probePeer } from './peer-transport.js';
import { scopedKey } from './storage.js';
import { VENUES } from './venues.js';
import { ACTIONS, CLASSES, NEUTRAL, ROOM_CODE, ROOM_MODES, SOCKET_PATH, createReplica } from './online-state.js';

const SESSION_KEY = 'robot-forge-room-v1';
const ENDPOINT_KEY = 'robot-forge-endpoint-v1';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

// Keep each server's anonymous rank profile separate, even when following invitations.
function rankKey(url) {
  const key = scopedKey('robot-forge-ranking-v1:' + url);
  let token = localStorage.getItem(key);
  if (!/^[a-f0-9]{64}$/.test(token)) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(key, token);
  }
  return token;
}

export function defaultEndpoint() {
  const configured = parseEndpoint(globalThis.Play2GetherRobotForgeServer || '');
  if (configured) return configured;
  // Static HTTPS hosting cannot accept a WebSocket upgrade by itself.
  if (location.protocol === 'https:' || location.port !== '8768') return FREE_ENDPOINT;
  const ws = 'ws:';
  const host = LOCAL_HOSTS.has(location.hostname) && ws === 'ws:' ? `${location.hostname}:8787` : location.host;
  return ws + '//' + host + SOCKET_PATH;
}

export function parseEndpoint(raw) {
  if(raw?.trim()===FREE_ENDPOINT)return FREE_ENDPOINT;
  try {
    const url = new URL(raw.trim());
    if (url.username || url.password || url.search || url.hash) return null;
    if (url.protocol !== 'wss:' && (url.protocol !== 'ws:' || location.protocol !== 'http:'
      || (url.hostname !== location.hostname && !LOCAL_HOSTS.has(url.hostname)))) return null;
    if (url.pathname === '/') url.pathname = SOCKET_PATH;
    return url.href;
  } catch {
    return null;
  }
}

function storedSession() {
  try {
    const entry = JSON.parse(sessionStorage.getItem(scopedKey(SESSION_KEY)));
    return entry && ROOM_CODE.test(entry.code) && typeof entry.key === 'string' && parseEndpoint(entry.endpoint) ? entry : null;
  } catch { return null; }
}

export function readInvitation() {
  const params = new URLSearchParams(location.hash.slice(1));
  const code = params.get('raum')?.toUpperCase();
  return ROOM_CODE.test(code) ? { code, endpoint: parseEndpoint(params.get('server') ?? '') } : null;
}

export async function probeServer(raw, timeout = 6000) {
  if(raw===FREE_ENDPOINT)return probePeer();
  const url = parseEndpoint(raw);
  if (!url) throw new Error('Keine gültige Spielserver-Adresse.');
  return new Promise((resolve, reject) => {
    let socket, timer, done = false;
    const finish = (error, info) => {
      if (done) return; done = true; clearTimeout(timer);
      if (socket) socket.close();
      if (error) reject(error); else resolve(info);
    };
    try { socket = new WebSocket(url); }
    catch { finish(new Error('Spielserver nicht erreichbar.')); return; }
    timer = setTimeout(() => finish(new Error('Spielserver antwortet nicht.')), timeout);
    socket.onopen = () => socket.send(JSON.stringify({ kind: 'probe' }));
    socket.onmessage = event => {
      try {
        const data = JSON.parse(event.data);
        if (data.kind !== 'hello' || data.protocol !== 205 || !Array.isArray(data.modes) ||
            ![...Object.keys(ROOM_MODES), 'ranked'].every(mode => data.modes.includes(mode))) {
          finish(new Error('Dieser Server unterstützt nicht alle v205-Spielmodi.')); return;
        }
        finish(null, data);
      } catch { finish(new Error('Ungültige Serverantwort.')); }
    };
    socket.onerror = socket.onclose = () => finish(new Error('Spielserver nicht erreichbar.'));
  });
}

export function createOnlineClient(callbacks) {
  let endpoint = defaultEndpoint();
  // Public hosting always starts with the free account-based transport; old custom addresses are not silently reused.
  if(location.protocol==='http:'&&location.port==='8768')try { endpoint = parseEndpoint(localStorage.getItem(ENDPOINT_KEY) ?? '') || endpoint; } catch { /* Optional preference. */ }
  let assignment = storedSession();
  let room;
  let queued = false;
  let socket;
  let opening = false;
  let reconnecting = false;
  let stopped = false;
  let attempt = 0;
  let retry;
  let replica;
  let startingReplica = false;
  let pending = { ...NEUTRAL };
  let lastSent = 0;
  let state = '', cancelRank, rankCleanup, expectedRank=null, rankGeneration=0;

  function report(message = '', kind = 'notice') {
    state = message;
    callbacks.update({ room, opening, queued, reconnecting, state, kind, seat: assignment?.seat, resume: !!assignment, replica });
  }

  function store(data) {
    assignment = data;
    try {
      if (data) sessionStorage.setItem(scopedKey(SESSION_KEY), JSON.stringify(data));
      else sessionStorage.removeItem(scopedKey(SESSION_KEY));
    } catch { /* The same-session token remains in memory. */ }
  }

  function send(packet) {
    if (socket?.readyState !== WebSocket.OPEN || socket.bufferedAmount > 8192) return false;
    socket.send(JSON.stringify(packet));
    return true;
  }

  function control(input, immediate = false) {
    if (immediate) pending = { ...input };
    else {
      for (const action of ACTIONS) pending[action] ||= input[action];
      for (const axis of ['forward','turn','strafe']) pending[axis] = input[axis];
    }
    const now = performance.now();
    if (!immediate && now - lastSent < 31) return;
    if (send({ kind: 'input', input: pending })) {
      for (const action of ACTIONS) pending[action] = false;
      lastSent = now;
    }
  }

  function reconnect() {
    reconnecting = true;
    report('Verbindung getrennt. Erneuter Aufbau …');
    retry = setTimeout(() => {
      if (!assignment || stopped) return;
      if (attempt++ >= 6) {
        reconnecting = false;
        report('Verbindung unterbrochen. Versuche, den reservierten Platz erneut zu öffnen.', 'error');
        return;
      }
      connect(assignment.endpoint, { kind: 'resume', code: assignment.code, key: assignment.key, rank:assignment.rank }, true);
    }, Math.min(800 + attempt * 410, 2800));
  }

  function connect(url, packet, resuming = false) {
    if (opening || socket?.readyState === WebSocket.OPEN) return;
    stopped = false;
    expectedRank=packet.rank||null;
    opening = true;
    endpoint = url;
    if (!resuming) {
      if (packet.kind !== 'ladder') store(null);
      room = null;
      replica = null;
      report('Verbinde mit dem Spielserver …');
    } else report('Reservierter Platz wird wiederhergestellt …');
    let active;
    try {
      active = url===FREE_ENDPOINT?createPeerSocket(packet):new WebSocket(url);
    } catch {
      opening = false;
      reconnecting = false;
      report('Diese Serveradresse ist nicht erreichbar.', 'error');
      return;
    }
    socket = active;
    const deadline = setTimeout(() => {
      if (socket !== active || !opening) return;
      active.close();
    }, url===FREE_ENDPOINT?35000:6000);
    active.onopen = () => { if (socket === active) send(packet); };
    active.onmessage = event => {
      if (socket !== active) return;
      let data;
      try { data = JSON.parse(event.data); } catch { return; }
      if (data.kind === 'ladder' && (packet.kind === 'ladder' || packet.kind === 'queue')) {
        opening = false;
        queued = !!data.queued;
        if (!queued) {
          socket = null;
          active.close();
        }
        callbacks.board(data);
        report(queued ? 'Gegnersuche läuft. Die Runde beginnt automatisch.' : '');
      } else if (data.kind === 'seat') {
        queued = false;
        opening = reconnecting = false;
        attempt = 0;
        store({ code: data.code, key: data.key, seat: data.seat, endpoint, rank:expectedRank });
        try { localStorage.setItem(ENDPOINT_KEY, endpoint); } catch { /* Optional preference. */ }
      } else if (data.kind === 'room') {
        if (packet.kind === 'host' && packet.mode !== (data.mode ?? 'duel')) {
          leave();
          report('Dieser Spielserver unterstützt den gewählten Modus noch nicht.', 'error');
          return;
        }
        room = data;
        report();
      } else if (data.kind === 'start' && assignment) {
        if (replica?.round !== data.round) {
          if(url===FREE_ENDPOINT&&data.ranked&&(!expectedRank||data.rankMatch?.id!==expectedRank.id||data.rankMatch?.division!==expectedRank.division)){leave();report('Ungültige Rangduell-Zuordnung.','error');return}
          replica = createReplica(data, assignment.seat, control);
          if(url===FREE_ENDPOINT&&expectedRank&&data.ranked){replica.peerRank=expectedRank;rankCleanup?.();rankCleanup=null;cancelRank=null;}
          startingReplica = true;
        }
      } else if (data.kind === 'state' && replica) {
        replica.receive(data);
        if (startingReplica && replica.robots.every(robot => robot.body)) {
          startingReplica = false;
          callbacks.begin(replica);
        }
      } else if (data.kind === 'error') {
        if (opening) {
          opening = reconnecting = false;
          if (resuming) store(null);
          socket = null;
          active.close();
        }
        report(data.message, 'error');
      } else if (data.kind === 'closed') {
        leave();
        report(data.message, 'error');
      }
    };
    active.onclose = () => {
      clearTimeout(deadline);
      if (socket !== active) return;
      socket = null;
      opening = false;
      queued = false;
      if (stopped) return;
      if (assignment && packet.kind !== 'ladder') {
        if (active.readyState === WebSocket.CLOSED) reconnect();
      } else {
        report('Der Spielserver ist nicht erreichbar. Prüfe die Adresse oder versuche es erneut.', 'error');
      }
    };
  }

  function leave() {
    stopped = true;
    ++rankGeneration;cancelRank?.();cancelRank=null;rankCleanup?.();rankCleanup=null;
    queued = false;
    opening = reconnecting = false;
    clearTimeout(retry);
    send({ kind: 'leave' });
    const active = socket;
    socket = null;
    active?.close();
    store(null);
    room = null;
    replica = null;
    startingReplica = false;
    pending = { ...NEUTRAL };
    report();
  }

  return {
    ranked(raw, division, robot) {
      const url = parseEndpoint(raw);
      if (!url) { report('Kein Spielserver eingerichtet. Gib eine gültige Serveradresse ein.', 'error'); return; }
      if (room || opening || reconnecting || queued) return;
      if(url===FREE_ENDPOINT){const generation=++rankGeneration;readPeerBoard(division).then(board=>{if(generation===rankGeneration)callbacks.board(board)}).catch(e=>{if(generation===rankGeneration)report(e.message,'error')});if(!robot)return;queued=true;report('Suche Gegner in deiner Klasse …');cancelRank=searchPeerRank({division,robot,matched:(packet,cleanup)=>{if(generation!==rankGeneration){cleanup();return}rankCleanup=cleanup;queued=false;connect(url,packet)},update:message=>{if(generation===rankGeneration){queued=false;report(message,'error')}}});return}
      let profile;
      try { profile = rankKey(url); }
      catch { report('Für Rangduelle muss der Browser das Profil lokal speichern können.', 'error'); return; }
      connect(url, { kind: robot ? 'queue' : 'ladder', profile, division, robot });
    },
    open(raw, packet) {
      const url = parseEndpoint(raw);
      if (!url) { report('Gib eine gültige Spielserver-Adresse ein (wss:// oder lokal ws://).', 'error'); return; }
      clearTimeout(retry);
      reconnecting = false;
      connect(url, packet);
    },
    resume() {
      if (!assignment) return;
      clearTimeout(retry);
      attempt = 0;
      connect(assignment.endpoint, { kind: 'resume', code: assignment.code, key: assignment.key, rank:assignment.rank }, true);
    },
    confirmRank: match=>confirmPeerRank(match.peerRank,match.result.winner),
    start: () => send({ kind: 'start' }),
    surrender: () => send({ kind: 'surrender', round: replica?.round }),
    leave,
    control,
    endpoint: () => assignment?.endpoint || endpoint,
    invitation() {
      if (!room) return '';
      const link = new URL(location.href);
      const hash = new URLSearchParams({ raum: room.code, server: endpoint }).toString();
      const home = parent!==window && typeof parent.connectForgeHome==='function' ? parent.connectForgeHome(window) : null;
      if(home)return home.invitation(hash);
      link.hash = hash;
      return link.href;
    },
    refresh: () => report(state),
    get replica() { return replica; },
  };
}

export function populateRoomControls(arena, division, mode) {
  for (const [select, options] of [[arena, Object.entries(VENUES)], [division, Object.entries(CLASSES)], [mode, Object.entries(ROOM_MODES)]]) {
    for (const [id, info] of options) {
      const item = document.createElement('option');
      item.value = id;
      item.textContent = info.budget ? `${info.name} · ${info.budget} Baupunkte` : info.name;
      select.append(item);
    }
  }
  division.value = 'middle';
}
