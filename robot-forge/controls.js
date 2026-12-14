import { ACTION_TYPES } from './workshop.js';

// Keep movement, boost, balance and browser shortcuts available.
export const ACTION_KEYS = [...'EFRTGHJKL1234567890BCIMNOPUVXYZ'];

// A second finger can send pointerdown without ever producing a click.
export function bindDriveButton(button, activate) {
  let lastTouch = -Infinity;
  button.addEventListener('pointerdown', event => {
    if (button.disabled || !['touch', 'pen'].includes(event.pointerType)) return;
    event.preventDefault();
    lastTouch = event.timeStamp;
    activate();
  });
  button.addEventListener('click', event => {
    if (button.disabled || event.pointerType === 'touch' || event.pointerType === 'pen') return;
    // Older mobile browsers send an untyped compatibility click after a tap.
    if (!event.pointerType && event.detail && event.timeStamp - lastTouch < 800) return;
    activate();
  });
}

export function savedBindings(raw) {
  const bindings = {};
  const used = new Set();
  for (const type of ACTION_TYPES) {
    const key = raw?.[type];
    if (ACTION_KEYS.includes(key) && !used.has(key)) {
      bindings[type] = key;
      used.add(key);
    }
  }
  return bindings;
}

// User choices stay fixed. Auto keys follow the order of the installed types.
export function bindingsFor(types, saved) {
  const bindings = savedBindings(saved);
  const available = ACTION_KEYS.filter(key => !Object.values(bindings).includes(key));
  for (const type of [...types, ...ACTION_TYPES]) bindings[type] ??= available.shift();
  return bindings;
}

export function assignBinding(types, saved, type, key) {
  const bindings = bindingsFor(types, saved);
  const custom = savedBindings(saved);
  if (!ACTION_TYPES.includes(type) || !ACTION_KEYS.includes(key)) return custom;
  // Keep the other visible shortcuts stable when a lower automatic key becomes free.
  for (const visible of types) custom[visible] = bindings[visible];
  const occupied = ACTION_TYPES.find(other => other !== type && bindings[other] === key);
  if (occupied && custom[occupied]) custom[occupied] = bindings[type];
  custom[type] = key;
  return custom;
}

// The chase camera looks along local +Z, so screen right is local -X.
export function driveAxes(keys, joy, sideways) {
  const axis = (yes, no) => Number(keys.has(yes)) - Number(keys.has(no));
  const horizontal = axis('KeyA', 'KeyD') || axis('ArrowLeft', 'ArrowRight');
  const slide = sideways && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
  const touchSlide = sideways && joy.strafe;
  return {
    forward: axis('KeyW', 'KeyS') || axis('ArrowUp', 'ArrowDown') || joy.y,
    turn: (slide ? 0 : horizontal) || (touchSlide ? 0 : -joy.x) || 0,
    strafe: (slide ? horizontal : 0) || (touchSlide ? -joy.x : 0) || 0,
  };
}

// Snap to the closest grid axis as the construction camera orbits.
export function gridStep(angle, horizontal, vertical) {
  const quarter = Math.round(angle / (Math.PI / 2)) * Math.PI / 2;
  const cos = Math.round(Math.cos(quarter)), sin = Math.round(Math.sin(quarter));
  return { x: cos * horizontal + sin * vertical, z: cos * vertical - sin * horizontal };
}
