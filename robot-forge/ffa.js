// The outer ring leaves room for a fully occupied 7 × 7 chassis at every heading.
export const FFA_LIMIT = 23;
export const FFA_CAPACITY = 8;
export const FFA_COLORS = ['#ffc265', '#70ddff', '#ed88a8', '#95e28f', '#caacff', '#fa895a', '#53e7c7', '#f4f3df'];

export function spawnPoint(index, count) {
  const heading = index * 2 * Math.PI / count;
  return { heading, x: -17.5 * Math.sin(heading), z: -17.5 * Math.cos(heading) };
}

export function standings(robots) {
  const rows = robots.map(({ index, points, outAt }) => ({ index, points: Math.round(points), outAt }));
  const compare = (a, b) => {
    if (a.outAt == null && b.outAt == null) return b.points - a.points;
    if (a.outAt == null || b.outAt == null) return a.outAt == null ? -1 : 1;
    return b.outAt - a.outAt;
  };
  rows.sort(compare);
  rows.forEach((row, i) => {
    row.rank = i && compare(row, rows[i - 1]) === 0 ? rows[i - 1].rank : i + 1;
  });
  return rows;
}

export function checkFinish(session, timedOut) {
  for (const robot of session.robots) {
    if (robot.modules[0].hp <= 0) robot.outAt ??= session.elapsed;
  }
  const left = session.robots.filter(robot => robot.outAt == null).length;
  if (left > 1 && !timedOut) return;
  const rows = standings(session.robots);
  session.result = {
    winner: rows[1].rank === 1 ? -1 : rows[0].index,
    reason: left === 0 ? 'Alle Kerne deaktiviert' : left === 1 ? 'Letzter aktiver Kern' : 'Zeit abgelaufen',
    rows,
  };
}

export function watchedRobot(session) {
  if (session.player.modules[0].hp > 0) return session.player;
  if (session.ffa) {
    if (session.watching?.modules[0].hp > 0) return session.watching;
    const active = session.robots.filter(robot => robot.modules[0].hp > 0);
    session.watching = active.sort((a, b) => b.points - a.points)[0];
    return session.watching ?? session.player;
  }
  return session.teammate?.modules[0].hp > 0 ? session.teammate : session.player;
}
