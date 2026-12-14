// One round in memory. Sample the rendered world, including remote interpolation.
// Playback uses its own objects and never calls step(), finish() or the server.
const interval = 1 / 15;
const pose = body => {
  const p = body.translation(), q = body.rotation(), v = body.linvel();
  return [p.x,p.y,p.z, q.x,q.y,q.z,q.w, v.x,v.y,v.z];
};

function playbackBody() {
  const p = {}, q = {}, v = {};
  return {
    translation: () => p, rotation: () => q, linvel: () => v,
    sample(a, b = a, t) {
      const mix = i => a[i] + (b[i] - a[i]) * t;
      p.x = mix(0); p.y = mix(1); p.z = mix(2);
      v.x = mix(7); v.y = mix(8); v.z = mix(9);
      const sign = a[3]*b[3] + a[4]*b[4] + a[5]*b[5] + a[6]*b[6] < 0 ? -1 : 1;
      const blend = i => (1 - t) * a[i] + sign * t * b[i];
      const x = blend(3), y = blend(4), z = blend(5), w = blend(6);
      const norm = Math.hypot(x, y, z, w) || 1;
      q.x = x / norm; q.y = y / norm; q.z = z / norm; q.w = w / norm;
    },
  };
}

export function recordRound(match) {
  const frames = [], pending = [];
  const fragments = new WeakMap();
  const robots = match.robots.map(({ name, index, slot, modules }) => ({
    name, index, slot, body: playbackBody(),
    modules: modules.map(({ part, id, maxHp }) => ({ part, id, maxHp })),
  }));
  const scene = {
    robots, venue: match.venue, coop: match.coop, ffa: match.ffa, cup: match.cup,
    player: robots[match.player.index], opponent: robots[match.opponent.index],
    teammate: robots[match.teammate?.index], effects: [], fragments: [],
  };
  let cursor = -1;
  const start = match.elapsed;
  function capture() {
    const time = match.elapsed;
    const last = frames.at(-1);
    if (last && time <= last.time) return;
    pending.push(...match.effects);
    if (last && time - last.time < interval - 1e-6 && !match.result) return;
    const parts = new Map();
    for (const fragment of match.fragments) {
      if (!fragments.has(fragment)) {
        const { part, owner, expires } = fragment;
        fragments.set(fragment, { part, owner, expires, body: playbackBody() });
      }
      parts.set(fragments.get(fragment), pose(fragment.body));
    }
    frames.push({ time, parts, effects: pending.splice(0),
      bots: match.robots.map(bot => ({
        pose: pose(bot.body), hp: bot.modules.map(m => m.hp), detached:bot.modules.map(m=>!!m.detached), points: bot.points, outAt: bot.outAt, immobileTime: bot.immobileTime, koReason: bot.koReason,
        moves: bot.moves.map(move => ({ ...move })), boostTime: bot.boostTime, stabilityTime: bot.stabilityTime, motor: bot.motor && { ...bot.motor },
      })),
    });
  }
  capture();
  return {
    capture, scene,
    get duration() { return frames.at(-1).time - start; },
    seek(seconds, jump = false) {
      const end = frames.at(-1).time;
      const time = seconds >= end - start ? end : Math.max(start, start + seconds);
      const old = cursor;
      while (cursor > 0 && frames[cursor].time > time) cursor--;
      while (cursor + 1 < frames.length && frames[cursor + 1].time <= time) cursor++;
      const a = frames[cursor], b = frames[cursor + 1] ?? a;
      const t = a === b ? 0 : (time - a.time) / (b.time - a.time);
      scene.elapsed = time;
      scene.effects.length = 0;
      if (jump || cursor < old) scene.watching = null;
      else for (let i = old + 1; i <= cursor; i++) scene.effects.push(...frames[i].effects);
      robots.forEach((bot, i) => {
        const sample = a.bots[i];
        bot.body.sample(sample.pose, b.bots[i].pose, t);
        bot.modules.forEach((m, j) => { m.hp = sample.hp[j];m.detached=!!sample.detached?.[j]; });
        bot.points = sample.points;
        bot.outAt = sample.outAt; bot.immobileTime = sample.immobileTime; bot.koReason = sample.koReason;
        bot.moves = sample.moves;
        bot.boostTime = sample.boostTime;
        bot.stabilityTime = sample.stabilityTime;
        bot.motor = sample.motor;
      });
      scene.fragments = [];
      for (const [fragment, data] of a.parts) {
        fragment.body.sample(data, b.parts.get(fragment), t);
        scene.fragments.push(fragment);
      }
      return scene;
    },
  };
}
