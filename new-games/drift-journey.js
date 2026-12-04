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

  return { PAINTS, MEDALS, open, progress, unlocked, record, medals, sectors };
})();
