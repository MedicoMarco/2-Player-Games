import { rotate } from './arena.js';
import { FFA_LIMIT, FFA_COLORS, standings, watchedRobot } from './ffa.js';
import { VENUES, zoneAt, hazardLive } from './venues.js';

const label = robot => '#' + ((robot.slot ?? robot.index) + 1) + ' ' + robot.name;
const knockout = time => 'K. o. ' + Math.floor(time / 60) + ':' + String(Math.floor(time % 60)).padStart(2, '0');

function radar(canvas, session, focus) {
  const ctx = canvas.getContext('2d');
  const half = canvas.width / 2;
  const scale = (half - 8) / FFA_LIMIT;
  ctx.fillStyle = '#283749';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(half, half);
  ctx.scale(-scale, -scale);
  const venue = VENUES[session.venue];
  ctx.fillStyle = '#516171';
  for (const { x, z, w, d } of venue.blocks) ctx.fillRect(x - w / 2, z - d / 2, w, d);
  function dot(x, y, radius, color) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  const zone = venue.zones?.[zoneAt(session.venue, session.elapsed)];
  if (zone) dot(zone.x, zone.z, zone.r, session.venue === 'dome' ? '#3d92ae' : hazardLive(session.elapsed) ? '#e45637' : '#9d623c');
  for (const robot of session.robots) {
    if (robot === focus || robot.modules[0].hp <= 0 || robot.outAt != null) continue;
    const { x, z } = robot.body.translation();
    dot(x, z, 1.65, '#131c25');
    dot(x, z, 1.2, FFA_COLORS[robot.index]);
  }
  const pos = focus.body.translation();
  const nose = rotate({ x: 0, y: 0, z: 1 }, focus.body.rotation());
  ctx.translate(pos.x, pos.z);
  ctx.rotate(-Math.atan2(nose.x, nose.z));
  ctx.beginPath();
  ctx.moveTo(0, 2.45);
  ctx.lineTo(-1.85, -1.7);
  ctx.lineTo(0, -.95);
  ctx.lineTo(1.85, -1.7);
  ctx.closePath();
  ctx.fillStyle = FFA_COLORS[focus.index];
  ctx.lineWidth = .55;
  ctx.strokeStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function board(target, session, rows) {
  while (target.childElementCount > rows.length) target.lastElementChild.remove();
  rows.forEach(({ rank, index, outAt, points }, i) => {
    const robot = session.robots[index];
    let row = target.children[i];
    if (!row) {
      row = document.createElement('div');
      row.className = 'ffa-row';
      for (const element of ['b', 'span', 'small', 'b']) row.append(document.createElement(element));
      target.append(row);
    }
    const self = robot === session.player;
    row.style.setProperty('--marker', FFA_COLORS[index]);
    row.dataset.self = self;
    row.dataset.out = outAt != null;
    const cells = [rank + '.', self ? 'Du · ' + robot.name : label(robot),
      outAt == null ? Math.ceil(robot.modules[0].hp / robot.modules[0].maxHp * 100) + ' %' : knockout(outAt), points + ' P.'];
    cells.forEach((value, j) => {
      if (row.children[j].textContent !== value) row.children[j].textContent = value;
    });
  });
}

export function updateFreeForAll(session) {
  const focus = watchedRobot(session);
  const rows = session.result?.rows ?? standings(session.robots);
  const active = rows.filter(row => row.outAt == null).length;
  document.getElementById('ffa-count').textContent = active + '/' + rows.length + ' aktiv';
  if (focus !== session.player) document.getElementById('player-points').textContent = 'Zuschauer · ' + label(focus);
  radar(document.getElementById('ffa-radar'), session, focus);
  board(document.getElementById('ffa-board'), session, rows);
}

export function showStandings(session) {
  document.querySelector('#ffa-standings h3').textContent = 'Endstand';
  const { rows, winner, reason } = session.result;
  const rank = rows.find(row => row.index === session.player.index).rank;
  const result = document.getElementById('ffa-results');
  result.hidden = false;
  board(result, session, rows);
  document.getElementById('match-title').textContent = winner === -1 ? 'Geteilter erster Platz'
    : winner === session.player.index ? 'Du hast gewonnen' : label(session.robots[winner]) + ' gewinnt';
  document.getElementById('match-copy').textContent = reason + ' · Dein Platz ' + rank + ' von ' + rows.length;
}
