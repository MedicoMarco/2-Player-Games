const randomInt = max => Math.floor(Math.random() * max);

// Keep seat numbers stable even when the lobby has empty seats.
export function drawCup(slots) {
  const seeds = slots.slice();
  for (let i = seeds.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [seeds[i], seeds[j]] = [seeds[j], seeds[i]];
  }
  const rounds = [];
  for (let count = 2 ** Math.ceil(Math.log2(seeds.length)) / 2; count >= 1; count /= 2) {
    rounds.push(Array.from({ length: count }, () => ({ slots: [null, null], winner: null })));
  }
  const cup = { rounds, stage: 0, index: 0, champion: null, names: [] };
  rounds[0].forEach((pair, i) => {
    pair.slots = [seeds[i], seeds[i + rounds[0].length] ?? null];
    if (pair.slots[1] === null) advance(cup, 0, i, pair.slots[0]);
  });
  return cup;
}

function advance(cup, stage, index, winner) {
  cup.rounds[stage][index].winner = winner;
  if (stage + 1 === cup.rounds.length) cup.champion = winner;
  else cup.rounds[stage + 1][Math.floor(index / 2)].slots[index % 2] = winner;
}

export function recordDuel(cup, winnerIndex) {
  if (winnerIndex < 0 || cup.champion !== null) return;
  const { rounds, stage, index } = cup;
  advance(cup, stage, index, rounds[stage][index].slots[winnerIndex]);
  if (cup.champion !== null) return;
  cup.index = rounds[stage].findIndex(pair => pair.winner === null);
  if (cup.index < 0) {
    cup.stage++;
    cup.index = 0;
  }
}
