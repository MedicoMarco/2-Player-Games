import { CLASSES } from './online-state.js';

export const RANKS = ['Bronze', 'Silber', 'Gold', 'Platin', 'Diamant', 'Champion'];
export const START_RATING = 1000;
export const TIER_SIZE = 100;

export function tier(rating) {
  return Math.min(RANKS.length - 1, Math.max(0, Math.floor((rating - START_RATING) / TIER_SIZE)));
}

export function divisionFor(total) {
  return Object.keys(CLASSES).find(key => total <= CLASSES[key].budget);
}

export function describeChange({ before, after }) {
  const change = after - before;
  const direction = tier(after) > tier(before) ? 'Aufstieg · ' : tier(after) < tier(before) ? 'Abstieg · ' : '';
  return direction + RANKS[tier(after)] + ' · ' + after + ' RP (' + (change > 0 ? '+' : '') + change + ')';
}
