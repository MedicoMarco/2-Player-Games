import { VENUES } from './venues.js';
import { PARTS, cellKey, ACTION_TYPES } from './workshop.js';
import { FFA_CAPACITY } from './ffa.js';

export const ROOM_CODE = /^[A-HJ-NP-Z2-9]{6}$/;
export const SOCKET_PATH = '/robot-forge/socket';
export const NEUTRAL = { forward: 0, turn: 0, strafe: 0, pulse: false, boost: false, stability: false, cycle: false };
export const ACTIONS = ['boost', 'pulse', 'stability', 'cycle', ...ACTION_TYPES.map(type => 'use_' + type)];
export const CLASSES = { light: { name: 'Leicht', budget: 65 }, middle: { name: 'Mittel', budget: 82 }, heavy: { name: 'Schwer', budget: 100 } };
export const ROOM_MODES = {
  duel: { name: '1 gegen 1', capacity: 2 },
  coop: { name: 'Koop gegen Titan', capacity: 2 },
  ffa: { name: 'Jeder gegen jeden', capacity: FFA_CAPACITY },
  cup: { name: 'Online-Pokal', capacity: 8 },
};

export function normalizeInput(raw) {
  const axis = key => Number.isFinite(raw?.[key]) ? Math.min(1, Math.max(-1, raw[key])) : 0;
  const command = { forward: axis('forward'), turn: axis('turn'), strafe: axis('strafe') };
  for (const key of ACTIONS) command[key] = raw?.[key] === true;
  return command;
}

function packedVector(v) {
  return [v.x, v.y, v.z];
}

function packBody(body) {
  const q = body.rotation();
  return [packedVector(body.translation()), [q.x, q.y, q.z, q.w], packedVector(body.linvel())];
}

export function packState(session, round) {
  return {
    kind: 'state', round, elapsed: session.elapsed, result: session.result,
    robots: session.robots.map(robot => ({
      body: packBody(robot.body), modules: robot.modules.map(module => module.hp), detached:robot.modules.map(module=>!!module.detached), points: robot.points, outAt: robot.outAt, immobileTime: robot.immobileTime, koReason: robot.koReason,
      special: robot.special ? { ...robot.special } : null,
      moves: robot.moves.map(move => ({ ...move })), cooldowns: { ...robot.cooldowns },
      slowedUntil: robot.slowedUntil, motor: robot.motor,
      actionIndex: robot.actionIndex,
      chain:robot.chain,chainUntil:robot.chainUntil,rushUntil:robot.rushUntil,wallUntil:robot.wallUntil,
      boost: robot.boost, boostTime: robot.boostTime, pulse: robot.pulse, stability: robot.stability, stabilityTime: robot.stabilityTime,
    })),
    effects: session.effects.splice(0),
    fragments: session.fragments.map(fragment => ({ id: fragment.body.handle, owner: fragment.owner, part: fragment.part, expires: fragment.expires, body: packBody(fragment.body) })),
  };
}

function bodyReplica(data) {
  const [p, q, v] = data;
  const vector = values => ({ x: values[0], y: values[1], z: values[2] });
  const pos = vector(p);
  const vel = vector(v);
  const rot = { ...vector(q), w: q[3] };
  let finalPosition = p;
  let finalQuaternion = q;
  return {
    translation: () => pos, rotation: () => rot, linvel: () => vel,
    update([position, quaternion, velocity]) {
      finalPosition = position;
      finalQuaternion = quaternion;
      Object.assign(vel, vector(velocity));
    },
    animate(dt) {
      const factor = 1 - Math.exp(-dt * 22);
      ['x', 'y', 'z'].forEach((key, index) => { pos[key] += (finalPosition[index] - pos[key]) * factor; });
      const direction = finalQuaternion[0] * rot.x + finalQuaternion[1] * rot.y + finalQuaternion[2] * rot.z + finalQuaternion[3] * rot.w >= 0 ? 1 : -1;
      ['x', 'y', 'z', 'w'].forEach((key, index) => { rot[key] += (finalQuaternion[index] * direction - rot[key]) * factor; });
      const length = Math.hypot(rot.x, rot.y, rot.z, rot.w) || 1;
      rot.x /= length; rot.y /= length; rot.z /= length; rot.w /= length;
    },
  };
}

export function createReplica(round, seat, sendInput) {
  const design = round.robots;
  const coop = round.mode === 'coop';
  const ffa = round.mode === 'ffa';
  const cup = round.mode === 'cup';
  const position = ffa || cup ? round.slots.indexOf(seat) : seat;
  const spectator = cup && position < 0;
  const playerIndex = spectator ? 0 : position;
  const robots = design.map(({ name, parts, maxHealth }, index) => ({
    name, index, slot: round.slots?.[index] ?? index, body: null, points: 0, boost: 0, pulse: 0, stability: 0,
    moves: [], cooldowns: {},
    modules: parts.map((part, i) => {
      const maxHp = maxHealth?.[i] ?? PARTS[part.type].hp;
      return { part, id: cellKey(part), hp: maxHp, maxHp };
    }),
  }));
  const byId = new Map();
  const replica = {
    remote: true, coop, ffa, ranked: !!round.ranked, division: round.division,
    round: round.round, player: robots[playerIndex], opponent: robots[coop ? 2 : playerIndex === 0 ? 1 : 0],
    teammate: coop ? robots[1 - seat] : null, robots,
    venue: round.venue, arena: VENUES[round.venue].name, elapsed: 0, result: null, fragments: [], effects: [],
    cup, spectator, stage: round.stage,
    step: spectator ? () => {} : sendInput,
    dispose() {},
    receive(snapshot) {
      if (snapshot.round !== replica.round || snapshot.robots?.length !== robots.length) return;
      replica.elapsed = snapshot.elapsed;
      if (snapshot.result) {
        const winner = snapshot.result.winner < 0 ? -1 : snapshot.result.winner === (coop ? 0 : playerIndex) ? 0 : 1;
        replica.result = ffa ? snapshot.result : { winner, reason: snapshot.result.reason };
        if (cup) replica.result.champion = snapshot.result.champion;
        if (replica.ranked) replica.result.rating = snapshot.result.ratings?.[seat];
      }
      snapshot.robots.forEach((state, index) => {
        const robot = robots[index];
        robot.special = state.special;
        robot.moves = state.moves ?? (state.special ? [state.special] : []);
        robot.cooldowns = state.cooldowns ?? {};
        robot.slowedUntil = state.slowedUntil;
        robot.motor = state.motor;
        robot.actionIndex = state.actionIndex;
        if (robot.body) robot.body.update(state.body);
        else robot.body = bodyReplica(state.body);
        robot.modules.forEach((module, i) => { module.hp = state.modules[i]; module.detached=!!state.detached?.[i]; });
        for (const key of ['chain','chainUntil','rushUntil','wallUntil','points','boost','boostTime','pulse','stability','stabilityTime','outAt','immobileTime','koReason']) robot[key] = state[key];
      });
      replica.effects.push(...snapshot.effects);
      if (replica.effects.length > 32) replica.effects.splice(0, replica.effects.length - 32);
      const received = new Set(snapshot.fragments.map(fragment => fragment.id));
      for (const id of byId.keys()) if (!received.has(id)) byId.delete(id);
      for (const item of snapshot.fragments) {
        if (byId.has(item.id)) byId.get(item.id).body.update(item.body);
        else byId.set(item.id, { body: bodyReplica(item.body), owner: item.owner, part: item.part, expires: item.expires });
      }
      replica.fragments = [...byId.values()];
    },
    animate(dt) {
      for (const robot of robots) robot.body.animate(dt);
      for (const fragment of replica.fragments) fragment.body.animate(dt);
    },
  };
  return replica;
}
