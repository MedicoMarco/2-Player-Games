import { LEAGUES, leagueStatus, opponentById } from './career.js';

export const PLAYER = 'player';
export const ROUND_NAMES = ['Viertelfinale', 'Halbfinale', 'Finale'];

function hash(value) {
  let number = 2166136261;
  for (const char of value) number = Math.imul(number ^ char.charCodeAt(0), 16777619);
  return number >>> 0;
}

export function restoreTournaments(raw) {
  const trophies = [...new Set(Array.isArray(raw?.trophies) ? raw.trophies : [])]
    .filter(tier => Number.isInteger(tier) && !!LEAGUES[tier]);
  const cup = raw?.cup;
  if (!cup || !Number.isInteger(cup.tier) || !LEAGUES[cup.tier] ||
      typeof cup.id !== 'string' || !cup.id || cup.id.length > 84) return { trophies, cup: null };
  const outcomes = [];
  for (const result of (Array.isArray(cup.outcomes) ? cup.outcomes.slice(0, 3) : [])) {
    if (result !== 0 && result !== 1) break;
    outcomes.push(result);
    if (result === 1) break;
  }
  return { trophies, cup: { id: cup.id, tier: cup.tier, outcomes } };
}

export function bracket(cup) {
  const seeded = LEAGUES[cup.tier].opponents.slice().sort((a, b) =>
    hash(`${cup.id}:${a.id}`) - hash(`${cup.id}:${b.id}`)).slice(0, 7).map(bot => bot.id);
  let slots = [PLAYER, ...seeded];
  const rounds = [];
  let pending = null;
  for (let round = 0; round < ROUND_NAMES.length; round++) {
    const matches = [];
    for (let slot = 0; slot < slots.length; slot += 2) {
      const left = slots[slot], right = slots[slot + 1];
      let winner = null;
      if (left && right) {
        const playerMatch = left === PLAYER || right === PLAYER;
        if (playerMatch) {
          const rival = left === PLAYER ? right : left;
          if (cup.outcomes[round] === 0) winner = PLAYER;
          else if (cup.outcomes[round] === 1) winner = rival;
          else pending = { id: cup.id, round, opponent: rival };
        } else {
          const score = side => (hash(`${cup.id}:${round}:${side}`) % 100) + (opponentById(side).boss ? 15 : 0);
          winner = score(left) >= score(right) ? left : right;
        }
      }
      matches.push({ left, right, winner });
    }
    rounds.push(matches);
    slots = matches.map(match => match.winner);
  }
  return { rounds, pending, champion: slots[0] };
}

export function startCup(tournaments, career, tier, id) {
  if (!Number.isInteger(tier) || !LEAGUES[tier] || typeof id !== 'string' || !id || id.length > 84 ||
      !leagueStatus(career, tier).open || (tournaments.cup && bracket(tournaments.cup).pending)) return false;
  tournaments.cup = { tier, id, outcomes: [] };
  return true;
}

export function finishCupMatch(tournaments, career, ticket, winner) {
  const cup = tournaments.cup;
  const pending = cup && bracket(cup).pending;
  if (!ticket || !pending || pending.id !== ticket.id || pending.round !== ticket.round || pending.opponent !== ticket.opponent) return null;
  if (winner !== 0 && winner !== 1) return { replay: true };
  cup.outcomes.push(winner);
  if (winner !== 0 || ticket.round !== 2) return { advanced: winner === 0 };
  if (tournaments.trophies.includes(cup.tier)) return { champion: true };
  tournaments.trophies.push(cup.tier);
  const credits = 250 + cup.tier * 75, points = 3 + cup.tier;
  career.credits = Math.min(1_000_000, career.credits + credits);
  career.points = Math.min(1_000_000, career.points + points);
  return { champion: true, credits, points };
}
