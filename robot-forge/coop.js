import { CORE } from './workshop.js';

export const BOSS_NAME = 'Titan';
const paint = '#ba534e';
const mount = (type, x, z, level = 0, finish = paint) => ({ type, x, z, level, turn: 0, paint: finish });

export function bossDesign(division) {
  const heavy = division === 'heavy';
  return {
    name: BOSS_NAME,
    armor: { light: 1.18, middle: 1.35, heavy: 1.52 }[division] ?? 1.35,
    parts: [
      { ...CORE, paint },
      mount('crawler', -1, 0), mount('crawler', 1, 0),
      mount('buffer', 0, 1), mount('anchor', 0, -1, 0, '#55424e'),
      mount(heavy ? 'ceramic' : 'armor', -1, 1),
      mount(heavy ? 'ceramic' : 'armor', 1, 1),
      mount(heavy ? 'repulsor' : 'pulse', 0, 0, 1),
      mount('dampener', 0, -1, 1, '#c17b57'),
    ],
  };
}
