const DriftRoute = (() => {
  const SPAN = 230;
  const BIOME_LENGTH = 5;
  const BIOMES = [
    { id: 'coast', name: 'Küste', ground: '#396a75', shade: '#264c63', edge: '#93d3cb', asphalt: '#3e5363', accent: '#a3f2d4', grip: .94 },
    { id: 'forest', name: 'Wald', ground: '#375e53', shade: '#1e413e', edge: '#a1bd82', asphalt: '#475858', accent: '#d3ef9e', grip: 1 },
    { id: 'canyon', name: 'Kupferpass', ground: '#8a5e50', shade: '#583f4a', edge: '#daa887', asphalt: '#514955', accent: '#ffd7a3', grip: .97 },
    { id: 'snow', name: 'Schneeberge', ground: '#8097ad', shade: '#4c6b8d', edge: '#e1e9ed', asphalt: '#405469', accent: '#bef2ff', grip: .87 },
    { id: 'night', name: 'Neonstadt', ground: '#364068', shade: '#222845', edge: '#9e9bc7', asphalt: '#41405e', accent: '#f0b1fa', grip: .98 }
  ];

  function hash(seed, n) {
    let value = (seed ^ Math.imul(n, 0x9e3779b1)) >>> 0;
    value = Math.imul(value ^ value >>> 16, 0x21f0aaad);
    value = Math.imul(value ^ value >>> 15, 0x735a2d97);
    return ((value ^ value >>> 15) >>> 0) / 4294967296;
  }

  function make(seed) {
    const points = new Map();
    const zones = new Map();
    const width = 46;
    const order = BIOMES.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(hash(seed, i + 419) * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const phase = hash(seed, 845) * Math.PI * 2;
    function height(index) {
      if (index <= 0) return 0;
      const amplitude = 106 + hash(seed, index + 670) * 55;
      return Math.sin(index * 1.48 + phase) * amplitude + Math.sin(index * .62 + phase) * 81
        + (hash(seed, index) - .5) * 59;
    }

    function biome(index) {
      const block = Math.max(0, Math.floor(index / BIOME_LENGTH));
      return order[block % order.length];
    }

    function surface(distance) {
      const index = Math.floor(distance / SPAN);
      const blend = Math.min(1, (distance - index * SPAN) / 74);
      const current = biome(index).grip, before = biome(index - 1).grip;
      return before + (current - before) * blend;
    }

    function sample(index, t) {
      const y0 = height(index), y1 = height(index + 1);
      const m0 = (y1 - height(index - 1)) * .42;
      const m1 = (height(index + 2) - y0) * .42;
      const y = y0 * (2 * t ** 3 - 3 * t ** 2 + 1) + m0 * (t ** 3 - 2 * t ** 2 + t)
        + y1 * (3 * t ** 2 - 2 * t ** 3) + m1 * (t ** 3 - t ** 2);
      const derivative = (y0 * (6 * t ** 2 - 6 * t) + m0 * (3 * t ** 2 - 4 * t + 1)
        + y1 * (6 * t - 6 * t ** 2) + m1 * (3 * t ** 2 - 2 * t)) / SPAN;
      return { x: (index + t) * SPAN, y, heading: Math.atan(derivative) };
    }

    function at(distance) {
      const index = Math.floor(distance / SPAN);
      return sample(index, distance / SPAN - index);
    }

    function segments(index) {
      if (points.has(index)) return points.get(index);
      if (points.size >= 24) points.delete(points.keys().next().value);
      const list = [];
      let a = sample(index, 0);
      for (let i = 1; i <= 25; i++) {
        const b = sample(index, i / 25);
        const dx = b.x - a.x, dy = b.y - a.y;
        list.push({ x: a.x, y: a.y, dx, dy, square: dx * dx + dy * dy, heading: a.heading });
        a = b;
      }
      points.set(index, list);
      return list;
    }

    function nearest(x, y) {
      const index = Math.floor(x / SPAN);
      let distance = Infinity, best;
      for (let i = index - 1; i <= index + 1; i++) {
        for (const p of segments(i)) {
          const t = Math.max(0, Math.min(1, ((x - p.x) * p.dx + (y - p.y) * p.dy) / p.square));
          const dx = x - p.x - p.dx * t, dy = y - p.y - p.dy * t;
          const square = dx * dx + dy * dy;
          if (square >= distance) continue;
          distance = square;
          best = { s: p.x + p.dx * t, heading: p.heading, offset: (p.dx * dy - p.dy * dx) / Math.sqrt(p.square) };
        }
      }
      best.clearance = Math.sqrt(distance);
      return best;
    }

    function zone(ordinal) {
      if (zones.has(ordinal)) return zones.get(ordinal);
      const center = (ordinal + 1) * SPAN;
      const direction = at(center + 50).heading - at(center - 50).heading;
      const side = Math.abs(direction) > .07 ? Math.sign(direction) : hash(seed, ordinal + 631) < .5 ? -1 : 1;
      const apex = center + Math.floor((hash(seed, ordinal + 893) - .5) * 55);
      const item = { start: center - 96, end: center + 96, apex, lane: side * width * .50 };
      if (zones.size >= 24) zones.delete(zones.keys().next().value);
      zones.set(ordinal, item);
      return item;
    }

    return { seed, width, at, nearest, zone, biome, surface };
  }

  return { SPAN, BIOMES, hash, make };
})();
