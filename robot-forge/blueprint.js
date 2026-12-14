import { cleanName } from './storage.js';
import { GRID, CORE, cellKey, normalizeParts } from './workshop.js';

export const BLUEPRINT_LIMIT = 32 * 1024;
const MAX_SLOTS = (GRID * 2 + 1) ** 2 * 2;

export function encodeBlueprint({ name, parts }) {
  return JSON.stringify({ version: 1, name, parts }, null, 2);
}

export function parseBlueprint(text) {
  if (typeof text !== 'string' || text.length > BLUEPRINT_LIMIT) throw new Error('Die Bauplandatei ist zu groß.');
  let blueprint;
  try { blueprint = JSON.parse(text.replace(/^\uFEFF/, '')); }
  catch { throw new Error('Die Datei enthält keinen lesbaren JSON-Bauplan.'); }
  const name = cleanName(blueprint?.name);
  const raw = blueprint?.parts;
  if (blueprint?.version !== 1 || !name || !Array.isArray(raw) || !raw.length || raw.length > MAX_SLOTS) {
    throw new Error('Die Datei ist kein unterstützter Robot-Forge-Bauplan.');
  }
  if (!raw.some(part => part?.type === 'core' && cellKey(part) === cellKey(CORE))) {
    throw new Error('Der Bauplan enthält keinen Steuerungskern.');
  }
  const parts = normalizeParts(raw);
  if (parts.length !== raw.length) throw new Error('Der Bauplan enthält unbekannte Module oder ungültige Rasterpositionen.');
  return { name, parts };
}
