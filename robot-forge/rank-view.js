import { CLASSES } from './online-state.js';
import { RANKS, START_RATING, TIER_SIZE, tier } from './ranking.js';

const $ = id => document.getElementById(id);
const colors = ['#e19869', '#c4d2e6', '#ffd567', '#70e0c9', '#77bfff', '#dfabff'];
const points = value => value.toLocaleString('de-DE') + ' RP';

export function initRankView() {
  let min = 1;
  for (const [id, info] of Object.entries(CLASSES)) {
    $('rank-division').add(new Option(info.name + ' · ' + min + '–' + info.budget + ' BP', id));
    min = info.budget + 1;
  }
  $('rank-path').replaceChildren(...RANKS.map((name, i) => {
    const item = document.createElement('span');
    item.style.setProperty('--tier', colors[i]);
    item.textContent = name;
    item.title = i ? 'Ab ' + points(START_RATING + i * TIER_SIZE) : 'Einstiegsrang';
    return item;
  }));
}

export function showBoard(board) {
  const index = board ? tier(board.rating) : -1;
  $('rank-emblem').style.setProperty('--tier', colors[index] ?? '#8290a1');
  $('rank-emblem').textContent = ['I', 'II', 'III', 'IV', 'V', 'VI'][index] ?? '–';
  $('rank-name').textContent = board ? RANKS[index] + ' · ' + points(board.rating) : 'Rangprofil';
  $('rank-score').textContent = !board ? '' : index === RANKS.length - 1 ? 'Höchster Rang'
    : points(START_RATING + (index + 1) * TIER_SIZE - board.rating) + ' bis ' + RANKS[index + 1];
  [...$('rank-path').children].forEach((item, i) => item.dataset.current = String(i === index));
  $('rank-record').textContent = board ? [
    board.position ? 'Platz ' + board.position : 'Noch unplatziert',
    board.wins + (board.wins === 1 ? ' Sieg' : ' Siege'), board.draws + ' Remis',
    board.losses + (board.losses === 1 ? ' Niederlage' : ' Niederlagen'),
  ].join(' · ') : '';
  const list = $('rank-list');
  list.replaceChildren();
  if (!board) return;
  if (!board.top.length) {
    list.textContent = 'Noch keine gewerteten Duelle in dieser Klasse.';
    return;
  }
  let place = 1;
  board.top.forEach(({ name, rating, self }, i) => {
    if (i && board.top[i - 1].rating !== rating) place = i + 1;
    const row = document.createElement('div');
    row.dataset.self = String(self);
    row.style.setProperty('--tier', colors[tier(rating)]);
    for (const value of [place + '.', self ? name + ' (du)' : name, RANKS[tier(rating)], points(rating)]) {
      const field = document.createElement('span');
      field.textContent = value;
      row.append(field);
    }
    list.append(row);
  });
}
