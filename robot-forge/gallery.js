import { loadFirebase } from './cloud.js';
import { cleanName } from './storage.js';
import { BUDGET, normalizeParts, validate } from './workshop.js';

const PATH = 'robotForgeGallery';
const MAX_PLANS = 40;
const MAX_LENGTH = 11500;

export function encodePlan(build, allowCopy, timestamp) {
  const title = cleanName(build?.name);
  if (!title || !Array.isArray(build?.parts)) return null;
  const parts = normalizeParts(build.parts);
  const status = validate(parts, BUDGET);
  const plan = JSON.stringify(parts);
  if (parts.length !== build.parts.length || status.issues.length || plan.length > MAX_LENGTH) return null;
  return { version: 1, title, plan, allowCopy: !!allowCopy, budget: status.total, updated: timestamp };
}

export function parsePlan(key, record) {
  if (!record || record.version !== 1 || typeof record.plan !== 'string' || record.plan.length > MAX_LENGTH) return null;
  const title = cleanName(record.title);
  try {
    const raw = JSON.parse(record.plan);
    if (!Array.isArray(raw)) return null;
    const parts = normalizeParts(raw);
    const status = validate(parts, BUDGET);
    if (!title || parts.length !== raw.length || status.issues.length || record.budget !== status.total) return null;
    return { key, title, parts, budget: status.total, allowCopy: record.allowCopy === true, updated: Number(record.updated) || 0 };
  } catch { return null; }
}

export function createGallery(update) {
  let api;
  let current;
  let plans = [];
  let own;
  let hooked = false;
  let busy = false;
  let generation = 0;
  let message = '';

  function report(text = message) {
    message = text;
    update({ uid: current?.uid, plans, own, busy, message });
  }

  function errorText(error) {
    return /PERMISSION|permission-denied/i.test(String(error?.code || error?.message))
      ? 'Die Galerie ist auf diesem Server noch nicht freigegeben.' : 'Die Galerie ist derzeit nicht erreichbar.';
  }

  async function refresh() {
    if (!current || busy) return;
    const call = ++generation;
    const uid = current.uid;
    busy = true;
    report('Galerie wird geladen …');
    try {
      const base = api.database().ref(PATH);
      const [recent, personal] = await Promise.all([
        base.orderByChild('updated').limitToLast(MAX_PLANS).get(), base.child(uid).get(),
      ]);
      if (call !== generation) return;
      plans = Object.entries(recent.val() || {}).map(([key, row]) => parsePlan(key, row)).filter(Boolean);
      own = parsePlan(uid, personal.val());
      if (own && !plans.some(plan => plan.key === own.key)) plans.push(own);
      plans.sort((a, b) => b.updated - a.updated || a.title.localeCompare(b.title, 'de'));
      report(plans.length ? '' : 'Es wurden noch keine Baupläne veröffentlicht.');
    } catch (error) {
      if (call === generation) report(errorText(error));
    } finally {
      if (call === generation) {
        busy = false;
        report();
      }
    }
  }

  async function open() {
    if (busy) return;
    if (hooked) { await refresh(); return; }
    busy = true;
    report('Play2Gether-Konto wird geprüft …');
    try {
      api = await loadFirebase();
      hooked = true;
      api.auth().onAuthStateChanged(user => {
        current = user;
        generation++;
        busy = false;
        plans = [];
        own = null;
        if (user) void refresh();
        else report('Melde dich in Play2Gether an, um öffentliche Baupläne zu sehen.');
      }, error => { busy = false; report(errorText(error)); });
    } catch (error) {
      busy = false;
      report(errorText(error));
    }
  }

  async function change(plan) {
    if (!current || busy) return false;
    const call = ++generation;
    const uid = current.uid;
    busy = true;
    report(plan ? 'Bauplan wird veröffentlicht …' : 'Bauplan wird entfernt …');
    try {
      await api.database().ref(PATH).child(uid).set(plan);
      if (call !== generation) return false;
    } catch (error) {
      if (call === generation) report(errorText(error));
      return false;
    } finally {
      if (call === generation) {
        busy = false;
        report();
      }
    }
    await refresh();
    return true;
  }

  return {
    open,
    publish(build, allowCopy) {
      if (!api) return false;
      const plan = encodePlan(build, allowCopy, api.database.ServerValue.TIMESTAMP);
      if (!plan) { report('Veröffentlichen ist mit einer gültigen Konstruktion möglich.'); return false; }
      return change(plan);
    },
    remove: () => change(null),
  };
}
