import { starter, normalizeParts } from './workshop.js';
import { restoreCareer } from './career.js';
import { restoreTournaments } from './tournament.js';
import { savedBindings } from './controls.js';
import { GRAPHICS } from './graphics.js';

const KEY = 'play2gether-robot-forge-v1';
let owner = 'guest';
export function setStorageOwner(uid) { owner = typeof uid === 'string' && uid ? uid : 'guest'; }
export function storageOwner() { return owner; }
export function scopedKey(key) { return owner === 'guest' ? key : key + ':' + owner; }
export const MAX_BUILDS = 12;
export const defaults = { quality: 'auto', camera: 'normal', sound: true, commentator: true, invertOrbit: false };
const profiles = ['auto', ...Object.keys(GRAPHICS)];

export function newId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function cleanName(value) {
  return typeof value === 'string' ? value.trim().slice(0, 28) : '';
}

export function restoreBook(raw) {
  const data = raw?.version === 1 ? raw : {};
  const unique = new Set();
  const builds = (Array.isArray(data.builds) ? data.builds : []).flatMap(build => {
    if (!build || typeof build.id !== 'string' || !build.id || unique.has(build.id)) return [];
    unique.add(build.id);
    return [{ id: build.id, name: cleanName(build.name) || 'Roboter', parts: normalizeParts(build.parts) }];
  }).slice(0, MAX_BUILDS);
  // Only replace the untouched factory preset. Preserve custom paint, tuning and copies.
  const factory = starter();
  const base = factory.filter(part => part.type !== 'pulse' && part.type !== 'stabilizer');
  const original = builds.find(build => build.id === 'starter' && build.name === 'Funke');
  if (original && JSON.stringify(original.parts) === JSON.stringify(normalizeParts(factory))) {
    original.parts = base;
  }
  if (!builds.length) builds.push({ id: 'starter', name: 'Funke', parts: base });
  const settings = { ...defaults };
  settings.bindings = savedBindings(data.settings?.bindings);
  if (profiles.includes(data.settings?.quality)) settings.quality = data.settings.quality;
  if (['low', 'normal', 'raised', 'high'].includes(data.settings?.camera)) settings.camera = data.settings.camera;
  for (const key of ['sound', 'commentator', 'invertOrbit']) {
    if (typeof data.settings?.[key] === 'boolean') settings[key] = data.settings[key];
  }
  const career = restoreCareer(data.career, builds);
  // Previous installs saved an empty garage on first launch, before any duel.
  if (!Object.hasOwn(data.career ?? {}, 'pilot') && !career.total && !career.wins.length) {
    const untouched = builds.length === 1 && builds[0].id === 'starter' && builds[0].name === 'Funke'
      && JSON.stringify(normalizeParts(builds[0].parts)) === JSON.stringify(normalizeParts(base));
    career.pilot = untouched ? 'punch' : null;
  }
  return {
    version: 1, revision: Number.isSafeInteger(data.revision) && data.revision > 0 ? data.revision : 0,
    builds, active: builds.some(build => build.id === data.active) ? data.active : builds[0].id, settings,
    career,
    tournaments: restoreTournaments(data.tournaments),
  };
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(KEY, 1);
    let expired = false;
    const timeout = setTimeout(() => { expired = true; reject(Error('IndexedDB timeout')); }, 5000);
    request.onupgradeneeded = () => request.result.createObjectStore('garage');
    request.onsuccess = () => { clearTimeout(timeout); if (expired) request.result.close(); else resolve(request.result); };
    request.onerror = () => { clearTimeout(timeout); reject(request.error); };
    request.onblocked = () => { clearTimeout(timeout); expired = true; reject(new Error('IndexedDB ist blockiert.')); };
  });
}

function readLocal(key) {
  try { return JSON.parse((globalThis.P2GStorage||localStorage).getItem(key)); } catch { return null; }
}

export function openStorage() {
  const database = openDatabase().catch(() => null);
  const key = scopedKey(KEY), slot = scopedKey('current');

  async function load() {
    const read = database.then(db => db && new Promise(resolve => {
      const request = db.transaction('garage').objectStore('garage').get(slot);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    })).catch(() => null);
    const [disk, local] = [await read, readLocal(key)];
    const revision = raw => raw?.version === 1 && Number.isSafeInteger(raw.revision) ? raw.revision : -1;
    const selected = revision(disk) >= revision(local) ? disk : local;
    if (selected && globalThis.P2GStorage?.status().mode === 'indexeddb' && revision(selected)>revision(local)) await P2GStorage.write(key,JSON.stringify(selected));
    return restoreBook(selected);
  }

  async function save(book) {
    book.revision = Math.max(Date.now(), book.revision + 1);
    const record = JSON.parse(JSON.stringify(book));
    const shared = globalThis.P2GStorage;
    const localWrite = shared?.status().mode === 'indexeddb'
      ? ((readLocal(key)?.revision ?? 0) <= record.revision ? shared.write(key,JSON.stringify(record)) : Promise.resolve(true))
      : Promise.resolve(false);
    const diskSaved = await database.then(db => db && new Promise(resolve => {
      const tx = db.transaction('garage', 'readwrite');
      const store = tx.objectStore('garage');
      const request = store.get(slot);
      request.onsuccess = () => {
        if ((request.result?.revision ?? 0) <= record.revision) store.put(record, slot);
      };
      tx.oncomplete = () => resolve(true);
      tx.onabort = tx.onerror = () => resolve(false);
    })).catch(() => false);
    const localSaved = await localWrite.catch(()=>false);
    if (diskSaved || localSaved) return true;
    if (shared?.status().mode === 'indexeddb') return false;
    try { if ((readLocal(key)?.revision ?? 0) <= record.revision) localStorage.setItem(key,JSON.stringify(record)); return true; } catch { return false; }
  }

  return { load, save };
}
