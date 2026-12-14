import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { START_RATING } from '../ranking.js';

export function profileId(key) {
  if (typeof key !== 'string' || !/^[a-f0-9]{64}$/.test(key)) return null;
  return createHash('sha256').update(key).digest('hex');
}

// Stay in the same class. Widen the rating window while waiting, then
// prefer the closest build budget, using the rating gap as a tiebreaker.
export function findOpponent(first, candidates, now) {
  let best = null;
  let gap = Infinity;
  for (const other of candidates) {
    if (first.id === other.id || first.division !== other.division) continue;
    const age = Math.max(0, now - Math.min(first.since, other.since));
    const difference = Math.abs(first.rating - other.rating);
    if (difference > Math.min(400, 100 + Math.floor(age / 10000) * 50)) continue;
    const distance = Math.abs(first.cost - other.cost) * 1000 + difference;
    if (distance < gap) { gap = distance; best = other; }
  }
  return best;
}

export function openLadder(file) {
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS ladder (
    id TEXT NOT NULL, division TEXT NOT NULL, name TEXT NOT NULL,
    rating INTEGER NOT NULL, wins INTEGER NOT NULL, draws INTEGER NOT NULL, losses INTEGER NOT NULL,
    PRIMARY KEY (id, division)
  );
  CREATE INDEX IF NOT EXISTS class_points ON ladder (division, rating DESC);`);
  const read = db.prepare('SELECT rating, wins, draws, losses FROM ladder WHERE id = ? AND division = ?');
  const top = db.prepare('SELECT id, name, rating, wins FROM ladder WHERE division = ? ORDER BY rating DESC, wins DESC, id LIMIT 10');
  const place = db.prepare('SELECT COUNT(*) + 1 AS position FROM ladder WHERE division = ? AND rating > ?');
  const write = db.prepare('INSERT OR REPLACE INTO ladder (id, division, name, rating, wins, draws, losses) VALUES (?, ?, ?, ?, ?, ?, ?)');
  function profile(id, division) {
    return read.get(id, division) ?? { rating: START_RATING, wins: 0, draws: 0, losses: 0 };
  }
  function board(id, division) {
    const stats = profile(id, division);
    const played = stats.wins + stats.draws + stats.losses;
    return {
      division, ...stats, position: played ? place.get(division, stats.rating).position : null,
      top: top.all(division).map(({ id: other, ...row }) => ({ ...row, self: id === other })),
    };
  }
  function settle(division, players, winner) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const stats = players.map(player => profile(player.id, division));
      const expected = 1 / (1 + 10 ** ((stats[1].rating - stats[0].rating) / 400));
      const actual = winner === -1 ? .5 : winner === 0 ? 1 : 0;
      const delta = Math.round(48 * (actual - expected));
      const changes = stats.map((stat, index) => {
        const before = stat.rating;
        const after = Math.max(0, before + (index ? -delta : delta));
        const player = players[index];
        write.run(player.id, division, player.robot.name, after,
          stat.wins + Number(winner === index), stat.draws + Number(winner === -1), stat.losses + Number(winner === 1 - index));
        return { before, after };
      });
      db.exec('COMMIT');
      return changes;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  return { profile, board, settle, close: () => db.close() };
}
