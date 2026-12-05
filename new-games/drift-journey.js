const DriftJourney = (() => {
  const PAINTS = [
    { name: 'Serie', color: null },
    { name: 'Küstenblau', color: '#81baff', title: 'Erste Linie', detail: '5 Driftzonen werten', key: 'banks', target: 5 },
    { name: 'Kupfer', color: '#edaa6b', title: 'Kurvenkette', detail: '3 Drifts in Folge werten', key: 'chain', target: 3 },
    { name: 'Polarweiß', color: '#d9f4f4', title: 'Auf Entdeckung', detail: 'Alle 5 Landschaften erreichen', key: 'biomes', target: 5 },
    { name: 'Aurora', color: '#bd9af6', title: 'Sauberer Winkel', detail: '260 Punkte in einem Drift holen', key: 'best', target: 260 },
    { name: 'Abendrot', color: '#f67b75', title: 'Kurvenprofi', detail: '30 Driftzonen werten', key: 'banks', target: 30 }
  ];
  const MEDALS = [100, 180, 260];
  const value = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;

  function open(raw = {}) {
    const saved = raw && typeof raw === 'object' ? raw : {};
    const known = new Set(DriftRoute.BIOMES.map(biome => biome.id));
    const biomes = Array.isArray(saved.biomes) ? [...new Set(saved.biomes.filter(id => known.has(id)))] : [];
    const biomeBest = Object.fromEntries([...known].map(id => [id, value(saved.biomeBest?.[id])]));
    const profile = { banks: value(saved.banks), chain: value(saved.chain), best: value(saved.best), distance: value(saved.distance), score: value(saved.score), biomes, biomeBest, paint: value(saved.paint) };
    if (!unlocked(profile, profile.paint)) profile.paint = 0;
    return profile;
  }

  function progress(profile, paint) {
    const item = PAINTS[paint];
    if (!item || paint === 0) return 1;
    return item.key === 'biomes' ? profile.biomes.length : profile[item.key];
  }

  function unlocked(profile, paint) {
    const item = PAINTS[paint];
    return !!item && (paint === 0 || progress(profile, paint) >= item.target);
  }

  function record(profile, car, visited, newBanks, scoredBiome) {
    let changed = false;
    const earned = PAINTS.map((_, i) => unlocked(profile, i));
    for (const [field, n] of [
      ['banks', profile.banks + newBanks], ['chain', car.maxChain], ['best', car.best],
      ['score', car.score], ['distance', Math.floor(Math.max(0, car.frontier) / 50) * 50]
    ]) {
      if (n <= profile[field]) continue;
      profile[field] = n;
      changed = true;
    }
    for (const biome of visited) {
      if (profile.biomes.includes(biome)) continue;
      profile.biomes.push(biome);
      changed = true;
    }
    if (newBanks && Object.hasOwn(profile.biomeBest, scoredBiome) && car.bank > profile.biomeBest[scoredBiome]) {
      profile.biomeBest[scoredBiome] = car.bank;
      changed = true;
    }
    return { changed, unlocks: PAINTS.map((_, i) => i).filter(i => !earned[i] && unlocked(profile, i)) };
  }

  const medals = score => MEDALS.filter(target => score >= target).length;

  const GHOST_LIMIT = 960;
  const GHOST_INTERVAL = 125;

  function ghost(raw) {
    if (!raw || !Number.isInteger(raw.seed) || raw.seed < 0 || raw.seed > 4294967295
      || ![3, 5, 7].includes(raw.target) || !value(raw.score) || !value(raw.time)
      || !Array.isArray(raw.frames) || raw.frames.length < 2 || raw.frames.length > GHOST_LIMIT) return null;
    let time = -1;
    for (const frame of raw.frames) {
      if (!Array.isArray(frame) || frame.length !== 5 || frame.some(n => !Number.isFinite(n))
        || frame[0] <= time || frame[0] > raw.time || Math.abs(frame[1]) > 12000 || Math.abs(frame[2]) > 1000) return null;
      time = frame[0];
    }
    return raw;
  }

  function ghostCapture(seed, target, previous) {
    const frames = [];
    return {
      frame(car, milliseconds) {
        const tick = Math.round(milliseconds);
        if (frames.length >= GHOST_LIMIT || frames.length && tick - frames.at(-1)[0] < GHOST_INTERVAL) return;
        frames.push([tick, Math.round(car.x * 10) / 10, Math.round(car.y * 10) / 10,
          Math.round(car.heading * 1000) / 1000, car.score]);
      },
      finish(score, milliseconds) {
        const time = Math.round(milliseconds);
        const same = previous?.seed === seed && previous.target === target;
        if (same && (score < previous.score || score === previous.score && time >= previous.time)) return null;
        if (time > GHOST_INTERVAL * GHOST_LIMIT || frames.length >= GHOST_LIMIT) return null;
        return ghost({ seed, target, time, score, frames });
      }
    };
  }

  function ghostAt(record, milliseconds) {
    if (!record || milliseconds > record.time) return null;
    const frames = record.frames;
    let low = 0, high = frames.length - 1;
    while (low < high) {
      const mid = Math.floor((low + high + 1) / 2);
      if (frames[mid][0] <= milliseconds) low = mid;
      else high = mid - 1;
    }
    const a = frames[low], b = frames[low + 1] || a;
    const f = b[0] === a[0] ? 0 : Math.min(1, Math.max(0, (milliseconds - a[0]) / (b[0] - a[0])));
    const delta = Math.atan2(Math.sin(b[3] - a[3]), Math.cos(b[3] - a[3]));
    return { x: a[1] + (b[1] - a[1]) * f, y: a[2] + (b[2] - a[2]) * f, heading: a[3] + delta * f, score: a[4] };
  }

  function sectors(size, drivers) {
    const counted = Array(drivers).fill(0);
    const scores = Array(drivers).fill(0);
    const records = Array.from({ length: drivers }, () => new Map());
    const wins = [0, 0];
    let last = null;

    function update(cars) {
      cars.forEach((car, i) => {
        if (car.zone < (counted[i] + 1) * size) return;
        const sector = counted[i]++;
        const score = car.score - scores[i];
        scores[i] = car.score;
        if (drivers === 1) { last = { number: sector + 1, totals: [score], winner: -1 }; return; }
        const opponent = records[1 - i];
        if (opponent.has(sector)) {
          const totals = i === 0 ? [score, opponent.get(sector)] : [opponent.get(sector), score];
          const winner = totals[0] === totals[1] ? -1 : totals[0] > totals[1] ? 0 : 1;
          if (winner >= 0) wins[winner]++;
          last = { number: sector + 1, totals, winner };
          opponent.delete(sector);
        } else {
          if (records[i].size >= 64) records[i].delete(records[i].keys().next().value);
          records[i].set(sector, score);
        }
      });
    }

    return { size, update, snapshot: () => ({ wins: wins.slice(), last, counted: counted.slice() }) };
  }

  return { PAINTS, MEDALS, open, progress, unlocked, record, medals, sectors, ghost, ghostCapture, ghostAt };
})();
