import { restoreBook, scopedKey, setStorageOwner, storageOwner } from './storage.js';

const META = 'play2gether-robot-forge-cloud-v1';
const ROLLBACK = 'play2gether-robot-forge-cloud-undo-v1';
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const LIMIT = 132000;
let loading;

function readLocal(key) {
  try { return JSON.parse((globalThis.P2GStorage||localStorage).getItem(key)); } catch { return null; }
}

async function writeLocal(key, value) {
  try {
    if (globalThis.P2GStorage) return value ? await P2GStorage.write(key,JSON.stringify(value)) : await P2GStorage.delete(key);
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
    return true;
  } catch { return false; }
}

function addModule(name) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const time = setTimeout(() => {
      script.remove();
      reject(new Error('Firebase konnte nicht geladen werden.'));
    }, 7500);
    script.src = SDK + name + '-compat.js';
    script.onload = () => { clearTimeout(time); resolve(); };
    script.onerror = () => { clearTimeout(time); script.remove(); reject(new Error('Firebase konnte nicht geladen werden.')); };
    document.head.append(script);
  });
}

export function loadFirebase() {
  if (!loading) loading = (async () => {
    const config = window.Play2GetherFirebaseConfig;
    if (!config?.databaseURL) throw new Error('Das Play2Gether-Konto ist hier nicht eingerichtet.');
    if (!window.firebase?.initializeApp) await addModule('app');
    await Promise.all(['auth','database'].filter(name => typeof window.firebase[name] !== 'function').map(addModule));
    const api = window.firebase;
    if (!api.apps.length) api.initializeApp(config);
    if (window.Play2GetherAppCheckSiteKey) {
      if (typeof api.appCheck !== 'function') await addModule('app-check');
      if (!window.__forgeAppCheck) { api.appCheck().activate(new api.appCheck.ReCaptchaEnterpriseProvider(window.Play2GetherAppCheckSiteKey), true); window.__forgeAppCheck = true; }
    }
    return api;
  })().catch(error => { loading = null; throw error; });
  return loading;
}

export async function initializeForgeAccount() {
  let first = true;
  try {
    const api = await loadFirebase();
    await new Promise(resolve => {
      const timer = setTimeout(() => { first = false; resolve(); }, 4000);
      api.auth().onAuthStateChanged(user => {
        const uid = user?.uid || 'guest';
        if (first) { first = false; clearTimeout(timer); setStorageOwner(uid); resolve(); }
        else if (uid !== storageOwner()) location.reload();
      }, () => { first = false; clearTimeout(timer); resolve(); });
    });
  } catch { /* Offline: use only the guest slot. */ }
}

export function snapshotText(book) {
  const { version, builds, active, career, settings, tournaments } = book;
  return JSON.stringify({ version, builds, active, career, settings, tournaments });
}

export function decodeBackup(record) {
  if (!record || !Number.isSafeInteger(record.r) || record.r < 1 || typeof record.payload !== 'string' || record.payload.length > LIMIT) return null;
  try {
    const raw = JSON.parse(record.payload);
    if (raw?.version !== 1 || !Array.isArray(raw.builds)) return null;
    return { version: record.r, time: record.ts, text: record.payload, book: restoreBook(raw) };
  } catch { return null; }
}

export async function uploadBackup(ref, revision, text, timestamp) {
  if (!text || text.length > LIMIT) throw new Error('Der Spielstand ist für die Kontosicherung zu groß.');
  const before = (await ref.get()).val();
  if ((before?.r ?? 0) !== revision) return { ok: false, record: decodeBackup(before) };
  if (before?.payload === text) return { ok: true, record: decodeBackup(before) };
  const result = await ref.transaction(current => {
    if ((current?.r ?? 0) !== revision) return undefined;
    return { r: revision + 1, ts: timestamp, payload: text };
  }, undefined, false);
  return { ok: result.committed, record: decodeBackup(result.snapshot.val()) };
}

export function createCloudBackup({ current, replace, update, persist=async()=>true }) {
  let binding = readLocal(scopedKey(META));
  let rollback = readLocal(scopedKey(ROLLBACK));
  let user;
  let ref;
  let api;
  let hooked = false;
  let busy = false;
  let loaded = false;
  let remote;
  let timer;
  let requested = false;
  let message = '';
  let conflict = false;
  let generation = 0;

  function report(text = message) {
    message = text;
    const matching = !!user && binding?.uid === user.uid;
    update({
      message, busy, backup: remote, loggedIn: !!user, conflict,
      canSave: loaded && !!user && (!binding || matching),
      canLoad: loaded && !!remote, auto: matching && !!binding.auto,
      canAuto: loaded && matching && !!remote && !conflict && remote.version === binding.version,
      undo: !!rollback,
    });
  }

  function bind(version, auto) {
    binding = { uid: user.uid, version, auto };
    writeLocal(scopedKey(META), binding);
  }

  function ownerConflict() {
    return binding?.uid && binding.uid !== user?.uid;
  }

  function fail(error) {
    const permission = /PERMISSION|permission-denied/i.test(String(error?.code || error?.message));
    report(permission ? 'Die Kontosicherung ist auf diesem Server noch nicht freigegeben.' : error?.message || 'Die Kontosicherung ist derzeit nicht erreichbar.');
  }

  function compare() {
    conflict = !!(binding?.uid === user?.uid && binding.version !== (remote?.version ?? 0) && remote?.text !== snapshotText(current()));
    if (ownerConflict()) return 'Der lokale Spielstand gehört zu einem anderen Konto. Du kannst den Stand des aktuellen Kontos laden.';
    if (conflict) return 'Auf einem anderen Gerät liegt ein abweichender Stand. Wähle, welchen Spielstand du übernehmen möchtest.';
    if (!binding && remote && remote.text !== snapshotText(current())) return 'Der lokale Stand und der Kontostand unterscheiden sich. Wähle den gewünschten Stand.';
    return remote ? 'Kontosicherung verfügbar.' : 'Für dieses Konto gibt es noch keine Robot-Forge-Sicherung.';
  }

  async function refresh() {
    if (!ref || busy) return;
    const call = ++generation;
    busy = true;
    report('Kontosicherung wird geprüft …');
    try {
      const snap = await ref.get();
      if (call !== generation) return;
      remote = decodeBackup(snap.val());
      if (snap.exists() && !remote) throw new Error('Der gespeicherte Kontostand lässt sich nicht lesen.');
      loaded = true;
      if (binding?.uid === user.uid && remote?.text === snapshotText(current())) bind(remote.version, binding.auto);
      report(compare());
    } catch (error) {
      if (call !== generation) return;
      loaded = false;
      fail(error);
    } finally {
      if (call === generation) {
        busy = false;
        report();
        if (binding?.auto && !conflict) changed();
      }
    }
  }

  async function start() {
    if (hooked) { await refresh(); return; }
    if (busy) return;
    busy = true;
    report('Play2Gether-Konto wird geprüft …');
    try {
      api = await loadFirebase();
      hookAuth();
    } catch (error) {
      busy = false;
      fail(error);
    }
  }

  function hookAuth() {
    hooked = true;
    api.auth().onAuthStateChanged(next => {
      ++generation;
      clearTimeout(timer);
      busy = loaded = conflict = false;
      remote = null;
      user = next?.uid === storageOwner() ? next : null;
      ref = user ? api.database().ref(`users/${next.uid}/robotForge`) : null;
      if (ref) void refresh();
      else report('Melde dich in Play2Gether an und öffne die Kontosicherung erneut.');
    }, error => { busy = false; fail(error); });
  }

  function changed() {
    if (!loaded || !ref || !binding?.auto || ownerConflict() || conflict) return;
    requested = true;
    clearTimeout(timer);
    timer = setTimeout(() => { void save(true); }, 1000);
  }

  async function save(automatic = false) {
    if (!ref || !loaded || busy || ownerConflict()) return;
    if (automatic && (!binding?.auto || conflict || !requested)) return;
    requested = false;
    const call = ++generation;
    const text = snapshotText(current());
    const expected = remote?.version ?? 0;
    const auto = !!binding?.auto;
    busy = true;
    report('Spielstand wird im Konto gesichert …');
    try {
      const written = await uploadBackup(ref, expected, text, api.database.ServerValue.TIMESTAMP);
      if (call !== generation) return;
      remote = written.record;
      if (written.ok && remote) bind(remote.version, auto);
      conflict = !written.ok;
      report(written.ok ? 'Spielstand im Konto gesichert.' : 'Der Kontostand hat sich geändert. Prüfe, welchen Stand du übernehmen möchtest.');
    } catch (error) {
      if (call === generation) fail(error);
    } finally {
      if (call === generation) {
        busy = false;
        report();
        if (requested) changed();
      }
    }
  }

  async function load() {
    if (!loaded || !ref || !remote || busy) return;
    const expected = remote.version;
    await refresh();
    if (!loaded || !remote || remote.version !== expected || !user) return;
    const previous = { text: snapshotText(current()), binding }, uid=user.uid;
    if (!await writeLocal(scopedKey(ROLLBACK),previous)) { report('Lokales Sicherheitsbackup konnte nicht gespeichert werden. Laden abgebrochen.'); return; }
    if (!user || user.uid!==uid || !remote || remote.version!==expected || snapshotText(current())!==previous.text) { report('Spielstand hat sich geändert. Bitte erneut laden.'); return; }
    if (replace(remote.book) === false) return;
    rollback = previous;
    bind(remote.version, binding?.uid === user.uid && !!binding.auto);
    conflict = false;
    report('Kontostand geladen. Der vorherige lokale Stand kann wiederhergestellt werden.');
  }

  return {
    start, save: () => save(false), flushAuto: () => save(true), load, changed, report,
    autoEnabled: () => !!binding?.auto,
    setAuto(value) {
      if (!user || ownerConflict() || !binding || conflict) return;
      bind(binding.version, value);
      if (value) changed();
      report(value ? 'Automatische Sicherung aktiviert.' : 'Automatische Sicherung pausiert.');
    },
    async undo() {
      if (!rollback) return;
      try {
        const previous = restoreBook(JSON.parse(rollback.text));
        if (replace(previous) === false) return;
        if(!await persist()){report('Wiederhergestellter Stand konnte nicht dauerhaft gespeichert werden. Sicherheitsbackup bleibt erhalten.');return;}
        binding = rollback.binding ? { ...rollback.binding, auto: false } : null;
        conflict = !!remote;
        rollback = null;
        writeLocal(scopedKey(META), binding);
        writeLocal(scopedKey(ROLLBACK), null);
        report('Der vorherige lokale Spielstand wurde wiederhergestellt.');
      } catch {
        report('Der vorherige lokale Stand lässt sich nicht wiederherstellen.');
      }
    },
  };
}
