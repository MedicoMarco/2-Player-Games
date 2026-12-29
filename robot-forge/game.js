import { BUDGET, CATEGORIES, CORE, PAINTS, PATTERNS, liveryOf, withLivery, PARTS, constructionStats, moduleFault, partHealth, driveUpgrade, actionUpgrade, canStrafe, liveModule, cellKey, inside, mount, reflected, replaceHistory, stepHistory,
  SERIES, SHELLS, SHELL_BONUS, shellOf, withShell, arenaBuild, actionTypes, catalogEntries, turnGroup, turnOf, validate } from './workshop.js';
import { createSession, damageStage, DURATION, DT, KO_SECONDS, loadPhysics } from './arena.js';
import { ACTION_KEYS, assignBinding, bindingsFor, bindDriveButton, driveAxes } from './controls.js';
import { divisionFor, describeChange } from './ranking.js';
import { initRankView, showBoard } from './rank-view.js';
import { cleanName, newId, openStorage, storageOwner } from './storage.js';
import { createView } from './view.js';
import { setupLobby, setPanel, imageTile, actionTile, previewVenue } from './ui.js';
import { automaticQuality, GRAPHICS } from './graphics.js';
import { TROPHY_PAINTS, totalStars, duelChallenge, duelStats, LESSONS, RESEARCH, blueprint, moduleName, nextBlueprints, rivalDesign, canPlay, designIssues, expandGarage, matchOptions, recordResult,
  researchTech, upgradePart, LEAGUES, careerBuildBudget, leagueStatus, leagueJobs, claimJob, leagueTitle, opponentById, scheduledOpponent, trainingRivals,
  teamBuild, teamRoster, selectPilot, fitTeamPart } from './career.js';
import { FFA_CAPACITY } from './ffa.js';
import { showStandings, updateFreeForAll } from './ffa-view.js';
import { showCareerReward, updateCareerLaunch, updateGarageProgress, updateProgress } from './progress-view.js';
import { VENUES, ALL_ARENAS } from './venues.js';
import { recordRound } from './replay.js';
import { createOnlineClient, populateRoomControls, readInvitation, probeServer } from './online.js';
import { CLASSES, NEUTRAL, ROOM_CODE, ROOM_MODES } from './online-state.js';
import { createCloudBackup, initializeForgeAccount } from './cloud.js';
import { createGallery } from './gallery.js';
import { createForgeSound } from './sound.js';
import { bracket, finishCupMatch, ROUND_NAMES, startCup } from './tournament.js';
import { BLUEPRINT_LIMIT, encodeBlueprint, parseBlueprint } from './blueprint.js';

const $ = id => document.getElementById(id);
const canvas = $('scene');
// This standalone game blocks browser zoom, not its own camera controls.
const stopBrowserZoom = e => { if (e.cancelable) e.preventDefault(); };
for (const name of ['gesturestart','gesturechange','gestureend']) document.addEventListener(name, stopBrowserZoom, { passive: false, capture: true });
document.addEventListener('touchmove', e => { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) stopBrowserZoom(e); }, { passive: false, capture: true });
document.addEventListener('wheel', e => { if (e.ctrlKey) { stopBrowserZoom(e); e.stopPropagation(); } }, { passive: false, capture: true });
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && (['+','-','=','0','Add','Subtract'].includes(e.key) || ['NumpadAdd','NumpadSubtract','Numpad0'].includes(e.code))) stopBrowserZoom(e);
}, { capture: true });
const platformHome = parent!==window && typeof parent.connectForgeHome==='function' ? parent.connectForgeHome(window) : null;
if(!window.P2GStorage)throw Error('Lokaler Speicher konnte nicht geladen werden.');
await window.P2GStorage.ready;
await initializeForgeAccount();
const storage = openStorage();
let friendMatch;
$('friend-duel').onclick=()=>platformHome ? void leavePlatform(true) : location.assign('../index.html#robotforge-friends');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const labels = ['Orange', 'Silber', 'Blau', 'Rot', 'Oliv', 'Anthrazit', 'Cyan', 'Kobaltblau', 'Violett', 'Pink', 'Gelb', 'Mint', 'Weiß', 'Nachtblau'];
const playModes = ['practice', 'arena'];
const progressionModes = ['career', 'research', 'tournament'];
const infoModes = new Set(['garage', 'workshop', 'online', 'gallery', ...playModes, ...progressionModes]);
const keys = new Set();
const actions = new Set();
let actionRows = [];
const selection = new Set();
const presses = new Map();
const joy = { id: null, x: 0, y: 0, strafe: false };
let view;
let book;
let history;
let session;
let recording;
let playback;
let mode = 'garage';
let launching = 0;
let paused = false;
let category = 'all';
let buildType = 'deck';
let selecting = false;
let multi = false;
let mirror = false;
let paint = PAINTS[0];
let turn = 0;
let layer = 0;
let cursor;
let clipboard;
let transfer;
let noticeTimer;
let dialogAction;
let dialogTarget;
const sound = createForgeSound();
let speechTimer;
let calledTime = false;
let calledCore = false;
let hudRows = [];
let saveGeneration = 0;
let lastHudAt = 0;
let stepBank = 0;
let lastFrame = 0;
let league = 0;
let researchTab = 'tree';
let treeChoice = null;
let treeTrail = [];
let shownResult = false;
let galleryState = { plans: [], busy: false };
let gallerySelection = '';
let rankSelected = false;
const online = createOnlineClient({ update: renderOnline, begin: openOnlineMatch, board: showBoard });
const cloud = createCloudBackup({ current: () => book, replace: replaceBook, update: renderCloud, persist:()=>storage.save(book) });
const gallery = createGallery(renderGallery);

const active = () => book.builds.find(build => build.id === book.active);
const btn = (label, action) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', action);
  return button;
};

function announce(message) {
  const parent = document.querySelector('dialog.sheet[open]') ?? document.body;
  if ($('notice').parentElement !== parent) parent.append($('notice'));
  $('notice').textContent = message;
  $('notice').hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $('notice').hidden = true; }, 3500);
}

function save() {
  $('fp-balance').textContent = book.career.points.toLocaleString('de-DE');
  $('balance').textContent = book.career.credits.toLocaleString('de-DE');
  const generation = ++saveGeneration;
  $('save-status').textContent = 'Speichere …';
  $('save-status').dataset.state = 'busy';
  storage.save(book).then(ok => {
    if (generation !== saveGeneration) return;
    $('save-status').textContent = ok ? 'Lokal gespeichert' : 'Speichern fehlgeschlagen';
    $('save-status').dataset.state = ok ? 'ok' : 'error';
  });
  cloud.changed();
}

async function leavePlatform(friends){
  if(!platformHome)return;
  if(session&&!session.result&&!confirm('Aktuelles Spiel verlassen?'))return;
  const prepare=async()=>{
    online.leave();
    stopSession();
    if(book&&!await storage.save(book))throw Error('Robot Forge: Spielstand konnte nicht gespeichert werden.');
    window.RecentPlaytime?.sample();
    await Promise.allSettled([window.RecentPlaytime?.flush(),cloud.flushAuto()]);
  };
  return friends?platformHome.friends(prepare):platformHome.leave(prepare);
}
function applyGraphics() {
  const { quality } = book.settings;
  const automatic = automaticQuality({
    hardwareConcurrency: navigator.hardwareConcurrency,
    deviceMemory: navigator.deviceMemory,
    touch: matchMedia('(pointer:coarse)').matches,
  });
  const profile = GRAPHICS[quality === 'auto' ? automatic : quality];
  for (const select of [$('quality'), $('test-quality')]) {
    if (!select.options.length) {
      select.add(new Option('', 'auto'));
      for (const [id, preset] of Object.entries(GRAPHICS)) select.add(new Option(preset.name, id));
    }
    select.options[0].text = 'Automatisch · ' + GRAPHICS[automatic].name;
    select.value = quality;
  }
  const damage = { classic: 'Farbspuren', standard: 'Kratzer und Ruß', detailed: 'Kratzer, Lackschäden und Beulen' };
  const rows = [
    ['Auflösung', 'bis ' + (profile.pixels / 1e6).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' Megapixel'],
    ['Licht', profile.spotlights ? 'Reflexionen und Spots' : profile.reflections ? 'Mit Reflexionen' : 'Grundbeleuchtung'],
    ['Schatten', profile.shadow ? 'Dynamisch · ' + profile.shadow + ' px' : 'Bodenschatten'],
    ['Roboter', profile.trim ? profile.shadow ? 'Normale Details' : 'Vereinfacht' : 'Alle Details'],
    ['Publikum', ['Aus', 'Eine Reihe', 'Zwei Reihen', 'Drei Reihen'][profile.crowdRows]],
    ['Schäden', damage[profile.damage]],
    ['Effekte', profile.smoke ? 'Rauch, Splitter, bis zu ' + profile.heavy + ' Funken' : 'Wenige Funken'],
    ['Vorschau', profile.previewFps ? 'bis ' + profile.previewFps + ' FPS' : 'Unbegrenzt'],
  ];
  $('graphics-info').replaceChildren(...rows.flatMap(([label, value]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    return [dt, dd];
  }));
  view?.setQuality(profile);
}

function replaceBook(next) {
  if (session) {
    announce('Verlasse zuerst das laufende Duell oder das Testgelände.');
    return false;
  }
  next.revision = Math.max(book.revision, next.revision);
  book = next;
  if (!book.career.owned.includes(buildType)) buildType = 'deck';
  league = book.career.division;
  treeChoice = null;
  treeTrail = [];
  setupDesign();
  renderCatalog();
  applyGraphics();
  changeMode('garage');
  save();
  return true;
}

function renderCloud({ message, busy, backup, loggedIn, canSave, canLoad, auto, canAuto, undo }) {
  $('cloud-state').textContent = message;
  $('cloud-remote').hidden = !backup;
  if (backup) {
    const time = Number.isFinite(backup.time) ? new Date(backup.time).toLocaleString('de-DE') : 'Zeit unbekannt';
    $('cloud-remote').textContent = `${time} · ${backup.book.builds.length} Konstruktionen · ${backup.book.career.total} gewertete Duelle`;
  }
  $('cloud-auto-label').hidden = !loggedIn || (!canAuto && !auto);
  $('cloud-auto').checked = auto;
  $('cloud-auto').disabled = busy || !canAuto;
  $('cloud-save').hidden = !canSave;
  $('cloud-save').textContent = backup ? 'Lokalen Stand ins Konto übernehmen' : 'Lokalen Stand sichern';
  $('cloud-load').hidden = !canLoad;
  $('cloud-undo').hidden = !undo;
  $('cloud-save').disabled = $('cloud-load').disabled = $('cloud-retry').disabled = busy;
  $('cloud-signin').hidden = loggedIn || busy;
}

function advanceTraining(step) {
  if (book.career.training !== step) return false;
  book.career.training++;
  const lesson = LESSONS[book.career.training];
  announce(lesson ? `Training · Als Nächstes: ${lesson.title}` : 'Trainingsauftrag abgeschlossen.');
  save();
  return true;
}

function renderProgress() {
  updateProgress($('progress'), mode, { career: book.career, tournaments: book.tournaments, active: active(), league, researchTab, treeChoice, treeTrail }, progressionActions);
}

function loadRank(selectClass = false) {
  const total = validate(history.parts).total;
  if (selectClass) $('rank-division').value = divisionFor(total) ?? 'heavy';
  showBoard(null);
  online.ranked($('online-endpoint').value, $('rank-division').value);
}

function renderBracket(target, cup, seat, phase) {
  target.hidden = !cup;
  target.replaceChildren();
  if (!cup) return;
  const label = id => '#' + (id + 1) + ' ' + cup.names[id] + (id === seat ? ' (du)' : '');
  if (cup.champion !== null) {
    const winner = document.createElement('strong');
    winner.textContent = '🏆 ' + label(cup.champion);
    target.append(winner);
  }
  cup.rounds.forEach((matches, stage) => {
    const section = document.createElement('section');
    const title = document.createElement('h3');
    title.textContent = ROUND_NAMES.at(stage - cup.rounds.length);
    section.append(title);
    matches.forEach((pair, index) => {
      const current = stage === cup.stage && index === cup.index && pair.winner === null;
      const row = document.createElement('div');
      row.className = current ? 'pair current' : 'pair';
      const prefix = current ? (phase === 'match' ? 'Live · ' : 'Gleich · ') : '';
      row.textContent = prefix + pair.slots.map(id => id === null ? stage ? 'Offen' : 'Freilos'
        : (pair.winner === id ? '✓ ' : '') + label(id)).join(' – ');
      section.append(row);
    });
    target.append(section);
  });
}

function renderOnline({ room, opening, queued, reconnecting, state, kind, seat, resume, replica }) {
  renderBracket($('online-bracket'), room?.cup, seat, room?.phase);
  renderBracket($('match-bracket'), room?.cup, seat, room?.phase);
  const busy = opening || queued || reconnecting;
  $('friend-duel').disabled=busy;
  $('online-setup').hidden = !!room || rankSelected;
  $('online-tabs').hidden = !!room;
  $('online-server-label').hidden = !!room;
  $('online-endpoint').disabled = busy;
  $('rank-panel').hidden = !!room || !rankSelected;
  $('rank-tab').disabled = $('private-tab').disabled = busy;
  $('rank-tab').setAttribute('aria-pressed', String(rankSelected));
  $('private-tab').setAttribute('aria-pressed', String(!rankSelected));
  $('rank-division').disabled = $('rank-refresh').disabled = busy;
  $('rank-search').hidden = queued;
  $('rank-cancel').hidden = !queued;
  if (rankSelected && !room) {
    const check = designIssues(book.career, history.parts, BUDGET);
    const division = divisionFor(check.total);
    const ownClass = division && CLASSES[division].name;
    $('rank-build').textContent = active().name + ' · ' + check.total + ' BP' + (ownClass ? ' · ' + ownClass : '');
    const issue = check.issues[0] || (division !== $('rank-division').value ? 'Für diesen Roboter wähle die Klasse ' + ownClass + '.' : '');
    $('rank-hint').textContent = issue || (queued ? 'Suche in der Klasse ' + ownClass + ' …' : 'Bereit für die Klasse ' + ownClass + '.');
    $('rank-search').disabled = busy || !!issue || !view;
    if($('online-endpoint').value==='firebase'&&!issue)$('rank-hint').textContent='Community-Rangliste: Ergebnisse müssen von beiden Spielern bestätigt werden.';
    if (!view) $('rank-hint').textContent = 'Für Rangduelle wird WebGL 2 benötigt.';
  }
  $('online-room').hidden = !room || !!room.ranked;
  $('online-host').disabled = $('online-join').disabled = opening;
  $('ffa-solo').disabled = opening;
  $('online-resume').hidden = !resume || !!room || queued;
  $('online-resume').disabled = opening || reconnecting;
  $('online-message').hidden = !state;
  $('online-message').textContent = state;
  $('online-message').dataset.kind = kind;
  let matchMessage = state;
  if (room?.ranked) {
    if (!matchMessage && room.phase === 'match' && room.seats.some(slot => !slot?.connected)) {
      matchMessage = 'Rangduell pausiert. Warte auf die Wiederverbindung.';
    }
  } else if (room) {
    $('online-room-title').textContent = `Raum ${room.code}`;
    const division = CLASSES[room.division];
    const coop = room.mode === 'coop';
    const ffa = room.mode === 'ffa';
    const cup = room.mode === 'cup';
    const intermission = cup && room.phase === 'result' && room.cup?.champion === null;
    const occupied = room.seats.filter(Boolean);
    const connected = occupied.filter(slot => slot.connected).length;
    const phases = { lobby: 'Wartet auf den Start', match: 'Match läuft', result: 'Match beendet' };
    $('online-room-meta').textContent = `${ROOM_MODES[room.mode]?.name ?? ROOM_MODES.duel.name} · ${VENUES[room.venue].name} · ${division.name} (${division.budget} BP) · ${phases[room.phase]}`;
    $('online-invite').value = online.invitation();
    if (ffa || cup) {
      $('online-room-meta').textContent += ' · ' + connected + '/8 verbunden' + (room.phase === 'lobby' ? ' · Start ab 2' : '');
    }
    $('online-seats').replaceChildren(...room.seats.map((slot, index) => {
      const row = document.createElement('p');
      row.textContent = slot ? `${slot.name}${index === seat ? ' (du)' : ''} · ${slot.connected ? 'Verbunden' : 'Getrennt'}` : 'Platz frei';
      if (ffa || cup) row.textContent = '#' + (index + 1) + ' ' + row.textContent;
      return row;
    }));
    $('online-start').hidden = seat !== 0 || room.phase === 'match' || intermission;
    $('online-start').disabled = opening || reconnecting || connected < 2 || occupied.length !== connected;
    $('online-start').textContent = room.phase === 'result' ? 'Revanche starten' : ffa ? 'Runde starten' : coop ? 'Bosskampf starten' : 'Duell starten';
    if (cup) $('online-start').textContent = room.cup ? 'Neuen Pokal starten' : 'Pokal starten';
    $('online-return').hidden = !replica || room.phase === 'lobby';
    if (!matchMessage && room.phase === 'match' && connected < occupied.length) {
      matchMessage = ffa || cup ? 'Die KI übernimmt die Roboter getrennter Spieler.' : coop ? 'Dein Mitspieler ist getrennt. Die KI übernimmt vorübergehend.'
        : 'Der andere Spieler ist getrennt. Die KI übernimmt vorübergehend.';
    }
  }
  $('online-match-message').textContent = matchMessage;
  $('online-match-message').dataset.kind = kind;
  $('online-match-message').hidden = !matchMessage || !session?.remote;
}

function openOnlineMatch(match) {
  if (!book || !match?.player?.body || !view || (mode !== 'online' && !session?.remote)) return;
  if (session === match) return;
  ++launching;
  stopSession();
  session = match;
  $('loading').hidden = true;
  changeMode('arena');
  setupHud();
  online.refresh();
  canvas.focus({ preventScroll: true });
}

function enterOnline(host) {
  const code = $('online-code').value.trim().toUpperCase();
  if (!host && !ROOM_CODE.test(code)) { announce('Gib den sechsstelligen Raumcode ein.'); return; }
  const division = $('online-division').value;
  const check = designIssues(book.career, history.parts, host ? CLASSES[division].budget : BUDGET);
  if (check.issues.length) { announce(check.issues[0]); return; }
  const robot = { name: active().name, parts: history.parts };
  online.open($('online-endpoint').value, host ? {
    kind: 'host', venue: $('online-venue').value, mode: $('online-mode').value, division, robot,
  } : { kind: 'join', code, robot });
}

function applyPurchase(change, message) {
  if (!change()) return;
  announce(message);
  save();
  if (mode === 'garage') renderGarage();
  else renderProgress();
  renderCatalog();
}

const opponentImages = new Map();
const progressionActions = {
  previewBot(id, parts) {
    if (!view) return null;
    if (id === 'garage') return imageTile(view.botIcon(parts));
    if (!opponentImages.has(id)) opponentImages.set(id, view.botIcon(parts));
    return imageTile(opponentImages.get(id));
  },
  previewPart: type => view && imageTile(view.partIcon(type)),
  navigate: next => {
    if (next === 'research') researchTab = 'tree';
    if (next === 'career') league = book.career.division;
    void navigate(next);
  },
  league: id => { league = id; renderProgress(); },
  collectDesign: () => {
    const design = rivalDesign(book.career, league);
    if (design) addBlueprint(design);
  },
  claim: job => {
    if (!claimJob(book.career, league, job.id)) return;
    save();
    renderProgress();
    $('progress').querySelector('.optional-jobs').open = true;
    announce('Auftrag erfüllt · ' + job.title);
  },
  pilotHint: type => pilotHints[type] ?? pilotHints.punch,
  fitTeam(type, price) {
    if (!fitTeamPart(book.career, type, price)) return false;
    save();
    if (mode === 'career') {
      renderProgress();
      $('team-part')?.focus({ preventScroll: true });
    }
    return true;
  },
  pickPilot(type, next) {
    if (!selectPilot(book.career, type)) return;
    save();
    if (next) return this.duel(next);
    renderProgress();
    $('progress').querySelector('.team-pick[aria-pressed=true]')?.focus({ preventScroll: true });
  },
  duel: bot => {
    enableAudio();
    league = bot.tier;
    void navigate('arena', true, bot);
  },
  startCup: tier => {
    if (!startCup(book.tournaments, book.career, tier, newId())) return;
    save();
    renderProgress();
  },
  cupDuel: ticket => { void navigate('arena', true, opponentById(ticket.opponent), ticket); },
  abandonCup: () => {
    if (!window.confirm('Das aktuelle Pokalturnier wirklich aufgeben?')) return;
    ++launching;
    book.tournaments.cup = null;
    save();
    renderProgress();
  },
  researchTab: tab => { researchTab = tab; renderProgress(); },
  tree: (id, trail = []) => {
    treeChoice = id;
    treeTrail = trail;
    researchTab = 'tree';
    if (mode !== 'research') return void navigate('research');
    renderProgress();
    $('progress').querySelector('.tech-node[aria-pressed=true]')?.focus({ preventScroll: true });
  },
  goal: id => {
    book.career.goal = id;
    save();
    renderProgress();
    $('progress').querySelector('.tree-pin')?.focus({ preventScroll: true });
  },
  mountTech: async type => {
    if (!book.career.owned.includes(type)) return;
    category = 'all';
    $('part-filter').value = 'owned';
    $('part-search').value = '';
    await navigate('workshop');
    if (mode === 'workshop') usePart(type);
  },
  discover: item => applyPurchase(() => researchTech(book.career, item), moduleName(item) + ' freigeschaltet.'),
  upgrade: type => applyPurchase(() => upgradePart(book.career, type), `${PARTS[type].name} verbessert.`),
  expand: () => applyPurchase(() => expandGarage(book.career), 'Garage erweitert.'),
};

function setupDesign() {
  history = { parts: active().parts, past: [], future: [] };
  paint = history.parts[0].paint;
  selection.clear();
  cursor = null;
  transfer = null;
  $('build-name').value = active().name;
}

const seriesAction = type => SERIES[type].label ?? PARTS[type].name;
const pilotHints = {
  vault: 'Kurz vor dem Aufprall auslösen. Auf dem Rücken kannst du dich mit der Gabel aufrichten.',
  drum: 'Starte die Walze eine halbe Sekunde vor dem Aufprall. Bei Gelb hebt sie den Gegner an.',
  spiral: 'Lass die Scheibe bis Gelb hochdrehen und schleudere den Gegner in die Bande.',
  twins: 'Lass das Duo bis Gelb hochdrehen. Ein seitlicher Treffer dreht den Gegner weg.',
  punch: 'Schlag aus kurzer Distanz zu, wenn der Gegner vor der Bande steht.',
  pendulum: 'Hole schon beim Anfahren aus. Der Hammer braucht eine Drittelsekunde.',
  claw: 'Bremse den Gegner im Nahkampf und schiebe ihn von der Seite.',
  pulse: 'Der Impuls trifft schon vor dem Zusammenstoß. Visiere eine ungeschützte Seite an.',
  tandem: 'Dreh das Duo beim Anfahren hoch. Stoße den Gegner dann mit der Boxfaust weg.',
  trio: 'Lass das Duo anlaufen und löse beide Boxfäuste kurz vor dem Treffer aus.',
};

function duelPilot() {
  const type = $('series-pilot').value;
  return type && Object.hasOwn(SERIES, type) ? arenaBuild(type) : null;
}
for (const select of [$('shell-preview'), $('shell-choice')]) {
  select.replaceChildren(...Object.entries(SHELLS).map(([id, name]) => new Option(name + " · " + SHELL_BONUS[id].label, id)));
  select.onchange = () => {
    const selected = history.parts.filter(part => selection.has(cellKey(part)));
    commit(withShell(history.parts, select.value), selected);
  };
}

function renderGarage(direction = 1) {
  const { pilot, teamPart } = book.career;
  const build = teamBuild(book.career) || active();
  $('open-paint').hidden = $('garage-shell').hidden = !!pilot;
  $('team-loadout').hidden = !pilot;
  $('team-loadout').textContent = pilot ? build.name + ' · ' + pilotHints[pilot] +
    ' Den Zusatz wechselst du in der Karriere. Für den freien Umbau wähle deinen eigenen Bot.' : '';
  $('shell-preview').value = shellOf(build.parts);
  const status = validate(build.parts,careerBuildBudget(book.career));
  renderBindings($('series-bindings'), build.parts);
  const types = actionTypes(build.parts);
  const keys = bindingsFor(types, book.settings.bindings);
  const drive = build.parts.find(part => PARTS[part.type].drive)?.type;
  if (view) $('gear-icons').replaceChildren(...[...new Set([...types, drive, 'core'].filter(Boolean))].slice(0,4).map(type => {
    const tile = document.createElement('span');
    tile.append(imageTile(view.partIcon(type), PARTS[type].name));
    if (keys[type]) tile.dataset.key = keys[type];
    return tile;
  }));
  const bot = pilot ? 'team-' + pilot + '-' + teamPart : 'own-' + book.active;
  if ($('series-rival').dataset.bot !== bot) {
    $('series-rival').dataset.bot = bot;
    const choices = () => Object.entries(SERIES).map(([type, design]) =>
      new Option(design.name + ' · ' + seriesAction(type), type));
    $('series-rival').replaceChildren(...choices());
    $('series-pilot').replaceChildren(new Option('Eigener Bot', ''), ...choices());
    $('series-pilot').value = pilot ?? '';
    $('series-rival').value = SERIES[types[0]]?.rival ?? 'claw';
  }
  $('series-pilot').options[0].textContent = 'Eigener Bot · ' + active().name;
  const champion = LEAGUES.findLast(item => leagueStatus(book.career, item.id).completed);
  const badge = champion && leagueTitle(champion.id);
  const stars=totalStars(book.career);
  $('robot-context').textContent = (pilot ? 'Werksteam' : 'Mein Bot') + (stars ? ' · ★ '+stars+' / 180' : '') + (badge ? ' · '+badge.title : '');
  $('robot-context').style.setProperty('--badge-color', badge?.color ?? '#9bffff');
  $('hero-name').textContent = build.name;
  $('hero-stats').textContent = (pilot ? seriesAction(pilot) : build.parts.length + ' Module') +
    (pilot && teamPart ? ' + ' + PARTS[teamPart].name : '') + ' · ' + status.weight.toFixed(1).replace('.', ',') + ' kg';
  if ($('hero-name').dataset.bot !== bot) {
    $('hero-name').dataset.bot = bot;
    if (!reducedMotion.matches) {
      for (const id of ['garage-caption', 'gear-icons']) {
        const element = $(id);
        element.getAnimations().forEach(animation => animation.cancel());
        element.animate([{opacity:.25, transform:'translateX(' + direction * 10 + 'px)'}, {opacity:1, transform:'none'}],
          {duration:200, easing:'ease-out'});
      }
    }
  }
  view?.setDesign(build.parts, { previewKey: bot, direction });
  $('builds').replaceChildren(...book.builds.map(build => {
    const row = document.createElement('div');
    row.className = 'build-row';
    const name = btn('', () => chooseRobot(build.id));
    name.className = 'build-button';
    name.setAttribute('aria-pressed', String(!pilot && book.active === build.id));
    const dot = document.createElement('span');
    dot.className = 'build-dot';
    dot.style.setProperty('--paint', build.parts[0].paint);
    const title = document.createElement('span');
    title.textContent = build.name;
    name.append(dot, title);
    const remove = btn('×', () => openBuildDialog('delete', build));
    remove.className = 'remove-build';
    remove.setAttribute('aria-label', `${build.name} löschen`);
    remove.disabled = book.builds.length === 1;
    row.append(name, remove);
    return row;
  }));
  $('garage-capacity').textContent = `Eigene Bots · ${book.builds.length} / ${book.career.bays} Garagenplätze`;
  $('new-build').disabled = $('duplicate-build').disabled = $('blueprint-import').disabled = book.builds.length >= book.career.bays;
  updateGarageProgress($('garage-progress'), book.career, progressionActions);
  updateCareerLaunch($('career-launch'), book.career, build, progressionActions);
  if ($('bots-dialog').open) roster();
}

function selectedPlan() {
  return galleryState.plans.find(plan => plan.key === gallerySelection);
}

function renderGallery(state) {
  const updatedOwn = state.own && state.own.updated !== galleryState.own?.updated;
  galleryState = state;
  if (mode !== 'gallery') return;
  if (updatedOwn) $('gallery-share-copy').checked = state.own.allowCopy;
  const plan = selectedPlan() ?? state.plans[0];
  gallerySelection = plan?.key ?? '';
  $('gallery-state').textContent = state.message;
  $('gallery-state').hidden = !state.message;
  $('gallery-signin').hidden = state.busy || !!state.uid;
  $('gallery-actions').hidden = !plan?.allowCopy;
  $('gallery-copy').disabled = book.builds.length >= book.career.bays;
  $('gallery-publish-actions').hidden = !state.uid;
  $('gallery-publish').disabled = $('gallery-remove').disabled = $('gallery-reload').disabled = state.busy;
  $('gallery-publish').textContent = state.own ? 'Veröffentlichten Bauplan ersetzen' : 'Aktiven Roboter veröffentlichen';
  $('gallery-remove').hidden = !state.own;
  $('gallery-list').replaceChildren(...state.plans.map(entry => {
    const tile = btn(entry.title, () => {
      gallerySelection = entry.key;
      renderGallery(galleryState);
      $('gallery-list').querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    });
    tile.setAttribute('aria-pressed', String(entry.key === gallerySelection));
    const meta = document.createElement('small');
    meta.textContent = `${entry.budget} BP${entry.key === state.uid ? ' · Dein Bauplan' : ''}`;
    tile.append(meta);
    return tile;
  }));
  const preview = plan ?? active();
  $('garage-caption').hidden = false;
  $('robot-context').textContent = plan ? 'Galerievorschau' : 'Mein Bot';
  $('hero-name').textContent = plan ? plan.title : preview.name;
  $('hero-stats').textContent = preview.parts.length + ' Module' + (plan ? ' · ' + plan.budget + ' Baupunkte' : '');
  view?.setDesign(preview.parts);
}

const painting = () => $('layout').dataset.panel === 'paintshop';
const liveries = [
  ['Polar', '#1650e1', '#69f9ff', 'rally'],
  ['Lava', '#ff461b', '#201834', 'slash'],
  ['Disco', '#7021bd', '#ff7dd7', 'check'],
  ['Nitro', '#141b35', '#cdff35', 'arrow'],
  ['Orca', '#eaf7ff', '#112039', 'split'],
  ['Lagune', '#008783', '#ffe17c', 'rally'],
  ...TROPHY_PAINTS,
];

function applyLivery(changes) {
  const before = liveryOf(history.parts);
  if (Object.entries(changes).every(([key, value]) => key === 'base'
    ? history.parts.every(part => part.paint === value) : before[key] === value)) return;
  const parts = withLivery(history.parts, changes);
  if (changes.base) paint = changes.base;
  commit(parts);
}

function paintSample(label, pattern, action) {
  const button = btn(label, action);
  button.dataset.pattern = pattern;
  return button;
}

$('paint-patterns').replaceChildren(...Object.entries(PATTERNS).map(([pattern, name]) =>
  paintSample(name, pattern, () => applyLivery({ pattern }))));
$('paint-styles').replaceChildren(...liveries.map(([label, base, accent, pattern]) => {
  const button = paintSample(label, pattern, () => applyLivery({ base, accent, pattern }));
  button.style.setProperty('--base', base);
  button.style.setProperty('--accent', accent);
  return button;
}));
$('base-tone').onchange = e => applyLivery({ base: e.target.value });
$('accent-tone').onchange = e => applyLivery({ accent: e.target.value });
$('swap-tones').onclick = () => applyLivery({ base: $('accent-tone').value, accent: $('base-tone').value });
$('open-paint').onclick = async () => {
  await navigate('workshop');
  setPanel('paintshop');
  onPanelChange('catalog', 'paintshop');
};
function onPanelChange(previous, next) {
  if (previous !== 'paintshop' && next !== 'paintshop') return;
  if (painting()) {
    transfer = cursor = null;
    selection.clear();
    selecting = multi = false;
    $('paintshop').scrollTop = 0;
  }
  refreshDesign();
}

function cycleShell(direction) {
  const shells = Object.keys(SHELLS);
  const index = shells.indexOf(shellOf(history.parts));
  commit(withShell(history.parts, shells[(index + direction + shells.length) % shells.length]));
}
$('shell-prev').onclick = () => cycleShell(-1);
$('shell-next').onclick = () => cycleShell(1);

function refreshPaintshop() {
  const shell = shellOf(history.parts);
  $('shell-name').textContent = SHELLS[shell];
  $('shell-effect').textContent = SHELL_BONUS[shell].label;
  const { base, accent, pattern } = liveryOf(history.parts);
  $('base-tone').value = base;
  $('accent-tone').value = accent;
  $('paint-patterns').style.setProperty('--base', base);
  $('paint-patterns').style.setProperty('--accent', accent);
  for (const button of $('paint-patterns').children) {
    button.setAttribute('aria-pressed', String(pattern === button.dataset.pattern));
  }
  const stars=totalStars(book.career);
  [...$('paint-styles').children].forEach((button, i) => {
    const [label, primary, secondary, print, cost] = liveries[i];
    button.disabled=stars<cost;
    if(cost)button.textContent=button.disabled?'★ '+cost+' · '+label:'★ '+label;
    button.setAttribute('aria-pressed', String(pattern === print && accent === secondary &&
      history.parts.every(part => part.paint === primary)));
  });
}

function refreshDesign() {
  if (mode === 'garage') return renderGarage();
  view?.setDesign(history.parts, {
    selected: selection, nextLayer: layer, painting: painting(),
    fits: cell => {
      if (selecting && !transfer) return false;
      const { base, proposed } = proposal(cell);
      return !mount(base, proposed).error;
    },
  });
  if (mode !== 'workshop') return;
  if (painting()) {
    refreshPaintshop();
    $('undo').disabled = !history.past.length;
    $('redo').disabled = !history.future.length;
    showCursor(null);
    return;
  }
  $('editing-title').textContent = selection.size === 1
    ? PARTS[history.parts.find(p => selection.has(cellKey(p))).type].name
    : selection.size ? selection.size + ' Module' : 'Konstruktion';
  $('shell-choice').value = shellOf(history.parts);
  const budget = careerBuildBudget(book.career);
  const status = designIssues(book.career, history.parts, budget);
  $('budget-text').textContent = `${status.total} / ${budget}`;
  const remaining = budget - status.total;
  $('catalog-budget').textContent = remaining < 0 ? -remaining + ' BP zu viel' : remaining + ' BP frei';
  $('catalog-budget').dataset.over = String(remaining < 0);
  if (catalogModel !== history.parts) renderParts(false);
  $('budget-meter').max = budget;
  $('budget-meter').value = Math.min(budget, status.total);
  const layout=constructionStats(history.parts.filter(part=>!status.loose.some(loose=>cellKey(loose)===cellKey(part))));
  $('construction-style').textContent=layout.style+' · '+layout.mass.toFixed(1).replace('.',',')+' kg';
  const percent=n=>Math.round(n*100)+' %';
  const centered=layout.sideImbalance>0?'rechts': 'links';
  const warnings=[];
  if(Math.abs(layout.sideImbalance)>.25)warnings.push('Antrieb '+centered+' stärker – zieht beim Fahren zur Seite.');
  if(layout.marginZ<.35)warnings.push('Kurzer Radstand – anfälliger beim Bremsen.');
  if(layout.marginX<.35)warnings.push('Schmale Auflage – geringe Kippstabilität.');
  if(layout.center.y>.12)warnings.push('Hoher Schwerpunkt.');
  if(layout.load>7)warnings.push('Hohe Last pro Antrieb – schwächerer Antritt.');
  $('construction-metrics').replaceChildren(...[
    ['Antritt',layout.acceleration],['Lenkung',layout.steering],['Spurtreue',layout.traction],['Kippstabilität',Math.min(1,layout.stability/1.5)]
  ].map(([label,value])=>{
    const row=document.createElement('div'),name=document.createElement('span'),bar=document.createElement('meter'),valueNode=document.createElement('b');
    name.textContent=label;bar.min=0;bar.max=1.2;bar.value=value;bar.setAttribute('aria-label',label);
    valueNode.textContent=percent(value);row.append(name,bar,valueNode);return row;
  }));
  $('construction-notes').textContent=warnings.join(' ')||'Ausgewogene Antriebsanordnung.';
  $('validation').dataset.invalid = String(!!status.issues.length);
  $('validation').textContent = status.issues.length ? status.issues.join(' ') : 'Bereit für die Probefahrt';
  const movable = history.parts.filter(part => part.type !== 'core' && selection.has(cellKey(part)));
  $('delete-part').disabled = $('copy').disabled = $('move').disabled = !movable.length;
  $('paste').disabled = !clipboard;
  $('undo').disabled = !history.past.length;
  $('redo').disabled = !history.future.length;
  $('select-mode').setAttribute('aria-pressed', String(selecting));
  $('multi').setAttribute('aria-pressed', String(multi));
  $('mirror').setAttribute('aria-pressed', String(mirror));
  document.querySelectorAll('#parts [data-part]').forEach(button => button.setAttribute('aria-pressed', String(!selecting && !transfer && button.dataset.part === buildType)));
  document.querySelectorAll('#colors button').forEach(button => {
    const activePaint = !selection.size ? paint : history.parts.find(part => selection.has(cellKey(part)))?.paint;
    button.classList.toggle('current', button.dataset.paint === activePaint);
    button.setAttribute('aria-pressed', String(button.dataset.paint === activePaint));
  });
  const loose = new Set(status.loose.map(cellKey));
  const bindings = renderBindings($('workshop-bindings'), history.parts);
  const scroll = $('structure').scrollTop;
  const focused = document.activeElement?.dataset?.cell;
  $('structure').replaceChildren(...history.parts.map(part => {
    const key = cellKey(part);
    const name = btn(PARTS[part.type].name, event => {
      layer = part.level;
      choose(part, event.shiftKey);
    });
    name.dataset.cell = key;
    name.dataset.loose = String(loose.has(key));
    name.setAttribute('aria-pressed', String(selection.has(key)));
    const location = document.createElement('small');
    location.textContent = bindings[part.type] || '';
    if (view) name.prepend(imageTile(view.partIcon(part.type)));
    name.append(location);
    return name;
  }));
  $('structure').scrollTop = scroll;
  if (focused) [...$('structure').children].find(button => button.dataset.cell === focused)?.focus({ preventScroll: true });
  showCursor(cursor);
}

function commit(next, picked = []) {
  history = replaceHistory(history, next);
  active().parts = next;
  if (mode === 'workshop') selectPilot(book.career, null);
  selection.clear();
  for (const part of picked) selection.add(cellKey(part));
  refreshDesign();
  save();
}

function undo(back) {
  const next = stepHistory(history, back);
  if (next === history) return;
  history = next;
  if (painting() || history.parts[0].paint !== active().parts[0].paint) paint = history.parts[0].paint;
  active().parts = next.parts;
  transfer = null;
  selection.clear();
  refreshDesign();
  save();
}

function showPart(type) {
  const spec = PARTS[type];
  $('part-category').textContent = CATEGORIES[spec.group];
  $('part-title').textContent = spec.name;
  $('part-preview').hidden = !view;
  if (view) $('part-preview').src = view.partIcon(type);
  $('part-description').textContent = spec.info;
  if (spec.pulse) {
    $('part-description').textContent += ' Alle intakten Exemplare starten zusammen. Die Taste wählst du in der Konstruktion oder unter Einstellungen.';
  } else if (spec.boost || spec.brace) {
    $('part-description').textContent += ' Bei gleicher Taste hat das zuerst montierte intakte Modul Vorrang.';
  }
  if (spec.boostCooling || spec.braceCooling || spec.reverse || spec.launch) {
    $('part-description').textContent += ' Wirkt automatisch. Bei halber Haltbarkeit halbiert sich der Bonus. Weitere Exemplare dienen als Reserve.';
  }
  const owned = book.career.owned.includes(type);
  const level = book.career.upgrades[type] || 0;
  const tech = RESEARCH.find(item => item.type === type);
  $('part-research').hidden = owned;
  $('part-use').hidden = !owned || type === 'core' || mode !== 'workshop';
  $('part-use').onclick = () => {
    $('part-info').close();
    usePart(type);
  };
  $('part-research').dataset.tech = tech?.id ?? '';
  $('part-details').replaceChildren(...Object.entries({
    Haltbarkeit: `${partHealth(type, level)} LP`, Masse: `${spec.mass.toLocaleString('de-DE')} kg`, Baubudget: `${spec.cost} Punkte`,
    Stufe: ['I', 'II', 'III'][level],
    ...(spec.drive ? {
      Tempo: (Math.round(spec.drive[0] * driveUpgrade(level) * 100) / 100).toLocaleString('de-DE'), Lenkung: spec.drive[1].toLocaleString('de-DE'),
      Seitenführung: spec.drive[2].toLocaleString('de-DE'), Seitwärtsfahrt: spec.drive[3].toLocaleString('de-DE'),
    } : {}),
    ...(spec.pulse ? { Schaden: `${Math.round(spec.pulse.damage * actionUpgrade(level) * 10) / 10} LP (Haupttreffer)`, Mehrfachtreffer: 'Bis zu 3 Module' } : {}),
    Freischaltung: owned ? 'Verfügbar' : `${blueprint(book.career, tech.id).label} · ${tech.points} FP`,
  }).flatMap(([title, detail]) => {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = title;
    dd.textContent = detail;
    return [dt, dd];
  }));
  $('part-info').showModal();
  $('part-info').scrollTop = 0;
}

let catalogModel = null;
function usePart(id, panel = '') {
  buildType = id;
  cursor = null;
  transfer = null;
  selecting = multi = false;
  selection.clear();
  layer = 0;
  setPanel(panel);
  $('editor-hint').textContent = PARTS[id].name + ' · auf + tippen';
  refreshDesign();
  canvas.focus({ preventScroll: true });
}

$('part-search').oninput = () => { category = 'all'; renderCatalog(); };
$('part-filter').onchange = () => { category = 'all'; renderCatalog(); };
function renderCatalog() {
  if (mode !== 'workshop') return;
  $('categories').replaceChildren(...Object.entries({ all: 'Alle', ...CATEGORIES, action: 'Arena' }).map(([id, name]) => {
    const choice = btn(name, () => {
      category = id;
      $('part-search').value = '';
      renderCatalog();
      $('categories').querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    });
    choice.setAttribute('aria-pressed', String(id === category));
    choice.dataset.groupId = id;
    return choice;
  }));
  renderParts(true);
}

function renderParts(resetScroll) {
  catalogModel = history.parts;
  const scroll = resetScroll ? 0 : $('parts').scrollTop;
  const entries = catalogEntries(history.parts, book.career.owned, category, $('part-filter').value, $('part-search').value);
  const remaining = careerBuildBudget(book.career) - validate(history.parts).total;
  $('parts').replaceChildren(...entries.map(({ id, spec, count, unlocked: owned }) => {
    const holder = document.createElement('div');
    holder.className = 'part-tile';
    holder.dataset.category = spec.group;
    holder.dataset.locked = String(!owned);
    const tile = btn('', () => {
      if ($('part-filter').value === 'installed' || id === 'core') {
        const part = history.parts.find(p => p.type === id && !selection.has(cellKey(p))) ?? history.parts.find(p => p.type === id);
        if (part) return choose(part, false);
      }
      if (owned) usePart(id);
      else showPart(id);
    });
    tile.dataset.part = id;
    tile.setAttribute('aria-pressed', String(!selecting && !transfer && id === buildType));
    const art = document.createElement('img');
    art.alt = '';
    if (view && mode === 'workshop') art.src = view.partIcon(id);
    art.className = 'part-art';
    art.dataset.art = id;
    art.setAttribute('aria-hidden', 'true');
    const title = document.createElement('span');
    title.textContent = spec.name.replace(/(Steuerungs|Ketten|Querrollen|Trägheits|Breitstoß|Keramik|Hochlast|Segment|Kreisel)(?=[a-z])/, '$1\u00ad');
    tile.setAttribute('aria-label', spec.name + (count ? ', ' + count + ' verbaut' : '') + (owned ? ', ' + spec.cost + ' BP' : ', zur Freischaltung'));
    const cost = document.createElement('small');
    const tech = !owned && RESEARCH.find(item => item.type === id);
    const gate = tech && blueprint(book.career, tech.id);
    cost.textContent = id === 'core' ? 'Fest verbaut' : owned ? `${spec.cost} BP`
      : gate.unlocked ? `Skilltree · ${tech.points} FP` : 'Liga ' + (gate.tier + 1) + ' · ' + (gate.final ? 'Finale' : 'Sieg ' + (gate.step + 1));
    if (owned && spec.cost > remaining && id !== 'core') cost.className = 'too-expensive';
    if (count) {
      const badge = document.createElement('b');
      badge.className = 'part-count';
      badge.textContent = count + '×';
      badge.title = count + ' verbaut';
      tile.append(badge);
    }
    tile.append(art, title, cost);
    const info = btn('i', () => showPart(id));
    info.className = 'info';
    info.setAttribute('aria-label', `Info zu ${spec.name}`);
    holder.append(tile);
    if (owned && id !== 'core') holder.append(info);
    return holder;
  }));
  if (!entries.length) {
    const clear = btn('Keine Treffer · Filter löschen', () => {
      category = 'all';
      $('part-search').value = '';
      $('part-filter').value = 'all';
      renderCatalog();
    });
    clear.className = 'clear-filter';
    $('parts').append(clear);
  }
  $('parts').scrollTop = scroll;
}

function proposal(cell) {
  if (transfer) {
    const { anchor, models, turn: angle, remove } = transfer;
    const moving = turnGroup(models, anchor, angle).map(part => ({
      ...part, x: part.x + cell.x - anchor.x, z: part.z + cell.z - anchor.z, level: part.level + cell.level - anchor.level,
    }));
    return { base: history.parts.filter(part => !remove.has(cellKey(part))), proposed: moving };
  }
  const part = { ...cell, type: buildType, paint, turn };
  return { base: history.parts, proposed: mirror && part.x !== 0 ? [part, reflected(part)] : [part] };
}

function showCursor(cell) {
  cursor = cell;
  if (mode !== 'workshop') return;
  if (painting()) {
    $('editor-hint').textContent = 'Ziehen zum Drehen';
    return;
  }
  const occupied = cell && history.parts.find(part => cellKey(part) === cellKey(cell));
  if (!cell || (!transfer && (selecting || occupied))) {
    view?.setGhost([]);
    const selectionLabel = selection.size ? '✓ ' + $('editing-title').textContent : 'Module auswählen';
    $('editor-hint').textContent = transfer ? 'Gruppe einsetzen' : selecting ? selectionLabel
      : occupied ? PARTS[occupied.type].name
      : PARTS[buildType].name + (mirror ? ' · gespiegelt' : ' · auf + tippen');
    return;
  }
  const { base, proposed } = proposal(cell);
  const result = mount(base, proposed);
  view?.setGhost(proposed.filter(inside), !!result.error);
  const cost = result.parts ? validate(result.parts).total : 0;
  $('editor-hint').textContent = result.error || `${transfer ? 'Gruppe' : PARTS[buildType].name} · ${cost}/${careerBuildBudget(book.career)} BP`;
}

function choose(part, additive) {
  selecting = true;
  transfer = null;
  const key = cellKey(part);
  if (!multi && !additive) selection.clear();
  if (selection.has(key)) selection.delete(key);
  else selection.add(key);
  layer = part.level;
  setPanel('inspector');
  refreshDesign();
  $('inspector').scrollTop = 0;
}

function hit(cell, additive = false) {
  const part = cell && history.parts.find(item => cellKey(item) === cellKey(cell));
  if (!transfer && part) {
    choose(part, additive);
    return;
  }
  // Consume the deselection tap without placing anything beneath the pointer.
  if (!transfer && selecting) return usePart(buildType, 'catalog');
  if (!cell) return;
  const { base, proposed } = proposal(cell);
  const result = mount(base, proposed);
  if (result.error) {
    announce(result.error);
    return;
  }
  const moved = !!transfer;
  const added = result.parts.length > history.parts.length;
  transfer = null;
  selecting = moved;
  commit(result.parts, moved ? proposed : []);
  if (added) advanceTraining(0);
  beep(180, .055, .024);
}

function spin() {
  if (transfer) {
    transfer.turn = turnOf(transfer.turn + 1);
    showCursor(cursor);
    return;
  }
  const models = history.parts.filter(part => part.type !== 'core' && selection.has(cellKey(part)));
  if (!models.length) {
    turn = turnOf(turn + 1);
    showCursor(cursor);
    return;
  }
  commit(history.parts.map(part => models.includes(part) ? { ...part, turn: turnOf(part.turn + 1) } : part), models);
}

function pickGroup() {
  return history.parts.filter(part => part.type !== 'core' && selection.has(cellKey(part)));
}

function copyParts() {
  const models = pickGroup();
  if (!models.length) return;
  clipboard = models.map(part => ({ ...part }));
  $('paste').disabled = false;
  announce(`${models.length} Modul${models.length === 1 ? '' : 'e'} kopiert.`);
}

function startTransfer(moving) {
  const models = moving ? pickGroup() : clipboard;
  if (!models?.length) return;
  setPanel('');
  transfer = { models, anchor: models[0], turn: 0, remove: new Set(moving ? models.map(cellKey) : []) };
  layer = models[0].level;
  cursor = null;
  refreshDesign();
  $('editor-hint').textContent = 'Ziel wählen · R dreht die Gruppe · Esc bricht ab';
  canvas.focus({ preventScroll: true });
}

function removeParts() {
  const models = pickGroup();
  if (!models.length) return;
  commit(history.parts.filter(part => !models.includes(part)));
}

function openBuildDialog(action, target = active()) {
  dialogAction = action;
  dialogTarget = target;
  const removing = action === 'delete';
  $('build-dialog-title').textContent = removing ? 'Roboter löschen?' : action === 'copy' ? 'Roboter duplizieren' : 'Neuer Roboter';
  $('new-name').value = action === 'copy' ? `${target.name.slice(0, 22)} Kopie` : '';
  $('new-name').required = !removing;
  $('new-name').hidden = $('new-name').previousElementSibling.hidden = removing;
  $('delete-copy').hidden = !removing;
  $('delete-copy').textContent = removing ? `„${target.name}“ wird aus dieser Garage entfernt.` : '';
  $('build-confirm').textContent = removing ? 'Löschen' : 'Speichern';
  $('build-dialog').showModal();
  if (!removing) $('new-name').focus();
}

// Optional, non-modal onboarding. No forced tasks or recurring prompts.
let tutorialActive=false;
function endTutorial(){tutorialActive=false;$('quick-tutorial').hidden=true}
function tutorialCard(next){
 const panel=$('quick-tutorial'),copy=$('quick-tutorial-copy'),button=$('quick-tutorial-next');
 panel.hidden=true;
 if(!tutorialActive)return;
 if(next==='practice'){
  copy.textContent='Fahre mit WASD oder dem Joystick. Leertaste bzw. Boost beschleunigt, Q stabilisiert. Die Modultasten stehen im HUD.';
  button.textContent='Werkstatt';panel.hidden=false;
 }else if(next==='workshop'){
  copy.textContent='Wähle ein Teil im Katalog und setze es an einen freien Anschluss. Schütze den Kern und achte auf Baubudget und Schwerpunkt. In der Karriere schaltest du neue Teile frei.';
  button.textContent='Fertig';panel.hidden=false;
 }else{endTutorial()}
}
$('quick-tutorial-next').onclick=()=>{
 if(mode==='practice'){void navigate('workshop');return}
 endTutorial();
};
$('quick-tutorial-skip').onclick=endTutorial;
$('quick-tutorial-repeat').onclick=()=>{
 $('preferences').close();tutorialActive=true;void navigate('practice',true);
};
function changeMode(next) {
  if (!$('showcase-tools').hidden) setShowcase(false);
  for (const dialog of document.querySelectorAll('dialog.sheet[open]')) dialog.close();
  mode = next;
  tutorialCard(next);
  setPanel(next === 'workshop' ? 'catalog' : '');
  $('fp-balance').textContent = book.career.points.toLocaleString('de-DE');
  $('balance').textContent = book.career.credits.toLocaleString('de-DE');
  $('lobby-tools').hidden = next !== 'garage';
  $('reset-lobby').hidden = true;
  $('work-tools').hidden = next !== 'workshop';
  const progression = progressionModes.includes(next);
  const onlinePage = next === 'online';
  $('layout').dataset.mode = next;
  $('stage').hidden = progression || onlinePage;
  $('progress').hidden = !progression;
  $('online-panel').hidden = !onlinePage;
  $('gallery-panel').hidden = next !== 'gallery';
  $('garage').hidden = $('garage-caption').hidden = next !== 'garage';
  $('garage-test').hidden = $('garage-shell').hidden = next !== 'garage';
  $('paintshop').hidden = $('catalog').hidden = $('inspector').hidden = $('editor-tools').hidden = next !== 'workshop';
  $('match-panel').hidden = $('match-hud').hidden = !playModes.includes(next);
  $('match-banner').hidden = true;
  $('ko-countdown').hidden = true;
  const previousTab = document.querySelector('.tabs [aria-current]');
  document.querySelectorAll('.tabs [data-mode]').forEach(button => {
    if (button.dataset.mode === next) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  const currentTab = document.querySelector('.tabs [aria-current]');
  if (previousTab && currentTab && currentTab !== previousTab && !reducedMotion.matches) {
    const offset = currentTab.offsetLeft > previousTab.offsetLeft ? 8 : -8;
    const panel = progression ? $('progress') : $('stage');
    panel.getAnimations().forEach(animation => animation.cancel());
    panel.animate([{opacity:.6, transform:'translateX(' + offset + 'px)'}, {opacity:1, transform:'none'}],
      {duration:170, easing:'ease-out'});
  }
  transfer = null;
  cursor = null;
  if (progression) {
    $('progress').scrollTop = 0;
    renderProgress();
    return;
  }
  if (onlinePage) {
    $('online-panel').scrollTop = 0;
    online.refresh();
    if (rankSelected) loadRank(true);
    return;
  }
  if (next === 'gallery') {
    view?.setMode('garage');
    renderGallery(galleryState);
    void gallery.open();
    return;
  }
  view?.setMode(next, session?.venue, session?.ffa);
  if (next === 'workshop') {
    renderCatalog();
  }
  if (!session) refreshDesign();
}

function stopSession() {
  floatingBars.forEach(({ bar }) => bar.remove());
  floatingBars = [];
  recording = playback = null;
  $('replay-controls').hidden = true;
  $('layout').classList.remove('replaying');
  if (session?.remote) online.control(NEUTRAL, true);
  session?.dispose();
  session = null;
  paused = false;
  stepBank = 0;
  clearTimeout(speechTimer);
  $('live-announcement').hidden = true;
  sound.quiet();
  clearInput();
}

async function navigate(next, force = false, bot = null, ticket = null, training = null, inspect = null) {
  if (friendMatch) {
    if (session?.result || confirm('Freundesduell verlassen?')) friendMatch.leave();
    return;
  }
  if (!book || !infoModes.has(next)) return;
  if (session?.ranked) {
    if (!session.result && !window.confirm('Rangduell aufgeben? Das zählt als Niederlage.')) return;
    if (!session.result && next === 'online' && online.surrender()) return;
    rankSelected = next === 'online';
    if (rankSelected) online.leave();
  }
  const token = ++launching;
  if (!force && next === mode && !bot && !session?.career && !session?.remote) {
    if (view) $('loading').hidden = true;
    return;
  }
  if (next !== 'online' && (mode === 'online' || session?.remote)) online.leave();
  if (!playModes.includes(next)) {
    stopSession();
    if (view) $('loading').hidden = true;
    changeMode(next);
    return;
  }
  const pending = ticket && book.tournaments.cup && bracket(book.tournaments.cup).pending;
  if (ticket && (!pending || pending.id !== ticket.id || pending.round !== ticket.round || pending.opponent !== bot?.id)) {
    announce('Diese Pokalrunde ist nicht mehr offen.');
    return;
  }
  if (!ticket && bot && (bot !== scheduledOpponent(book.career, bot.tier) || !canPlay(book.career, bot))) {
    announce('Dieses Duell ist noch gesperrt.');
    return;
  }
  const budget = training ? CLASSES[training.division].budget : bot ? LEAGUES[bot.tier].budget : careerBuildBudget(book.career);
  // Career selection and free duels have independent rosters. Cups use the garage.
  const teamTest = next === 'practice' && !tutorialActive && (mode === 'garage' || session?.teamTest);
  const loan = teamTest ? teamBuild(book.career)
    : next === 'arena' && !training && !ticket && (bot ? teamBuild(book.career) : duelPilot());
  const pilot = loan || { name: active().name, parts: history.parts };
  const status = loan ? validate(pilot.parts, bot || teamTest ? budget : 65) : designIssues(book.career, pilot.parts, budget);
  if (status.issues.length) {
    if (mode !== 'workshop') {
      stopSession();
      changeMode('workshop');
    }
    if (view) $('loading').hidden = true;
    announce(status.issues[0]);
    return;
  }
  if (!view) {
    announce('Für die 3D-Ansicht wird WebGL 2 benötigt.');
    return;
  }
  $('loading').textContent = 'Fahrphysik wird vorbereitet …';
  $('loading').hidden = false;
  try {
    await loadPhysics();
    if (token !== launching) return;
    stopSession();
    const options = training ? { venue: training.venue, rivals: trainingRivals(budget, FFA_CAPACITY - 1) }
      : bot ? matchOptions(bot, book.career, !!ticket) : { playerLevels: book.career.upgrades };
    if (loan && !bot && !teamTest) options.playerLevels = {};
    if (!training && !bot && next === 'arena') {
      options.venue = $('duel-venue').value;
      options.ai = { startDelay: .65, actionDelay: .06, skill: 1.02 };
      const front = pilot.parts.find(part => PARTS[part.type].pulse)?.type;
      const enemy = arenaBuild($('series-rival').value || SERIES[front]?.rival || 'claw');
      options.opponent = enemy.parts;
      options.opponentName = enemy.name;
    }
    session = createSession(pilot.parts, next === 'practice', pilot.name, options);
    session.waitForDrive = !!session.rookieTarget;
    session.teamTest = !!(teamTest && loan);
    session.inspect = next === 'practice' ? inspect : null;
    session.training = training;
    session.career = bot && !ticket ? { bot, task:duelChallenge(bot), id: newId(), budget: status.total } : null;
    session.tournament = ticket;
    session.trainingStart = session.player.body.translation();
    changeMode(next);
    setupHud();
    canvas.focus({ preventScroll: true });
  } catch (error) {
    if (token !== launching) return;
    console.error(error);
    announce('Die Fahrphysik konnte nicht geladen werden.');
  } finally {
    if (token === launching) $('loading').hidden = true;
  }
}

function currentParts() {
  if (session) return session.player.modules.map(module => module.part);
  if (mode === 'garage' && book.career.pilot) return teamBuild(book.career).parts;
  return history.parts;
}

function refreshBindings() {
  clearInput();
  if (session) {
    setupActionRows();
    updateHud();
  } else if (mode === 'workshop') refreshDesign();
  else if (mode === 'garage') renderGarage();
  if ($('preferences').open) renderBindings($('all-bindings'), currentParts(), true);
  save();
}

$('reset-bindings').onclick = () => {
  book.settings.bindings = {};
  refreshBindings();
};

function renderBindings(container, parts, all = false) {
  const types = actionTypes(parts);
  const bindings = bindingsFor(types, book.settings.bindings);
  const visible = all ? [...new Set([...types, ...Object.keys(bindings)])] : types;
  container.replaceChildren(...visible.map(type => {
    const row = document.createElement('label');
    const count = parts.filter(part => part.type === type).length;
    const name = PARTS[type].name;
    if (view) row.append(imageTile(view.partIcon(type)));
    row.append(name + (count > 1 ? ' × ' + count : ''));
    const select = document.createElement('select');
    select.dataset.binding = type;
    select.setAttribute('aria-label', 'Taste für ' + name);
    select.replaceChildren(...ACTION_KEYS.map(key => new Option(key, key)));
    select.value = bindings[type];
    select.onchange = () => {
      book.settings.bindings = assignBinding(visible, book.settings.bindings, type, select.value);
      refreshBindings();
      container.querySelector('[data-binding="' + type + '"]')?.focus({ preventScroll: true });
    };
    row.append(select);
    return row;
  }));
  return bindings;
}

function setupActionRows() {
  const types = actionTypes(currentParts());
  const bindings = bindingsFor(types, book.settings.bindings);
  $('touch-groups').replaceChildren();
  $('group-help').replaceChildren();
  $('action-hud').replaceChildren();
  actionRows = types.map(type => {
    const modules = session.player.modules.filter(module => module.part.type === type);
    const key = bindings[type];
    const help = document.createElement('span');
    const kbd = document.createElement('kbd');
    kbd.textContent = key;
    const status = document.createElement('b');
    help.append(kbd, ' ', status);
    $('group-help').append(help);
    const hud = document.createElement('span');
    $('action-hud').append(hud);
    const touch = document.createElement('button');
    touch.type = 'button';
    bindDriveButton(touch, () => {
      if (!session || paused || session.result || session.spectator) return;
      enableAudio();
      actions.add('use_' + type);
      canvas.focus({ preventScroll: true });
    });
    touch.dataset.group = type;
    actionTile(touch, type, key, view.partIcon(type));
    $('touch-groups').append(touch);
    return { type, key, modules, status, hud, touch };
  });
  const slow = document.createElement('span');
  slow.id = 'slowed';
  slow.textContent = 'Greifer · Gebremst';
  $('action-hud').append(slow);
}

function updateActionRows(spectating) {
  const player = session.player;
  const slowed = player.slowedUntil > session.elapsed;
  $('slowed').hidden = !slowed;
  $('action-hud').hidden = session.spectator || spectating || (!actionRows.length && !slowed);
  for (const { type, key, modules, status, hud, touch } of actionRows) {
    const count = modules.filter(module => module.hp > 0).length;
    const seconds = player.cooldowns[type] ?? 0;
    const name = PARTS[type].name + (modules.length > 1 ? ' ×' + count : '');
    const active = player.moves.filter(move => player.modules[move.index].part.type === type);
    const remaining = (Math.ceil(seconds * 10) / 10).toFixed(1).replace('.', ',') + ' s';
    const speed = Math.max(-1, ...active.map(move => move.speed ?? -1));
    const rpm = speed >= 0 ? Math.round(speed * 100) + '%' : '';
    const state = !count ? 'Defekt' : rpm ? 'Drehzahl ' + rpm : active.some(move => move.righting) ? 'Aufrichten'
      : active.length ? active.some(move => move.spent) ? 'Treffer' : 'Aktiv'
      : seconds > 0 ? remaining : 'Bereit';
    hud.dataset.live = String(!!active.length);
    status.textContent = name + ' · ' + state;
    hud.textContent = key + ' · ' + status.textContent;
    touch.disabled = !count;
    touch.dataset.live = String(!!active.length);
    touch.title = status.textContent;
    touch.setAttribute('aria-label', key + ' · ' + touch.title);
    touch.dataset.charged = String(speed >= .75);
    touch.dataset.badge = rpm || (count && seconds > 0 ? remaining.replace(' s','') : modules.length > 1 ? '×' + count : '');
  }
}

const conditionNames = { '': 'Intakt', scratched: 'Zerkratzt', worn: 'Beschädigt', critical: 'Kritisch', off: 'Abgerissen' };

function inspectModule(index) {
  if (!session?.testHit || paused) return;
  clearInput();
  session.inspect = index;
  updateHud();
  canvas.focus({ preventScroll: true });
}

$('garage-test').onclick = () => navigate('practice', true, null, null, null, 1);
$('practice-test').onclick = () => inspectModule(Number($('test-part').value));
$('test-drive').onclick = () => inspectModule(null);
$('test-part').onchange = () => inspectModule(Number($('test-part').value));
$('test-quality').onchange = () => {
  book.settings.quality = $('test-quality').value;
  applyGraphics();
  save();
};
$('test-reset').onclick = () => navigate('practice', true, null, null, null, session.inspect);
$('test-hit').onclick = () => {
  if (paused || session?.inspect == null) return;
  enableAudio();
  if (session.testHit(session.inspect)) playEffects(session.effects.slice(-1));
  updateHud();
  canvas.focus({ preventScroll: true });
};

let floatingBars = [];
function createHealthBars() {
  floatingBars.forEach(({ bar }) => bar.remove());
  floatingBars = session.robots.filter(robot => robot !== session.player).map(robot => {
    const bar = document.createElement('meter');
    bar.className = 'floating-health';
    bar.max = robot.modules[0].maxHp;
    bar.setAttribute('aria-label', robot.name);
    if (robot === session.teammate) bar.classList.add('ally');
    $('match-hud').append(bar);
    return {robot, bar};
  });
}

function updateHealthBars() {
  for (const { robot, bar } of floatingBars) {
    const hp = robot.modules[0].hp;
    const point = hp > 0 && view.projectRobot(robot);
    bar.hidden = !point;
    if (!point) continue;
    if (hp !== bar.value) bar.value = hp;
    bar.style.transform = `translate(${Math.round(point.x)}px,${Math.round(point.y)}px) translateX(-50%)`;
  }
}

function setupHud() {
  createHealthBars();
  lastFrame = 0;
  recording = session.opponent && !session.result ? recordRound(session) : null;
  $('watch-replay').hidden = true;
  $('match-hud').classList.toggle('blue-side', !session.ffa && !session.coop && session.player.index === 1);
  shownResult = false;
  calledTime = calledCore = false;
  $('match-kind').textContent = session.friend ? 'Freundesduell' : session.remote ? 'Privates Online-Duell' : session.career ? LEAGUES[session.career.bot.tier].name : session.opponent ? 'Arena-Duell · 1 gegen 1' : 'Freie Probefahrt';
  if (session.coop) $('match-kind').textContent = 'Koop gegen Titan';
  if (session.ranked) $('match-kind').textContent = 'Rangduell · ' + CLASSES[session.division].name;
  if (session.ffa) $('match-kind').textContent = session.remote ? 'Jeder gegen jeden' : 'Jeder gegen jeden · Training';
  if (session.tournament) $('match-kind').textContent = `Pokal · ${ROUND_NAMES[session.tournament.round]}`;
  if (session.cup) $('match-kind').textContent = 'Online-Pokal · ' + ROUND_NAMES.at(-session.stage) + (session.spectator ? ' · Zuschauer' : ' · Du spielst');
  $('match-bracket').hidden = !session.cup;
  $('cup-forfeit').hidden = !session.cup || session.spectator || !!session.result;
  document.querySelector('.drive-help').hidden = !!session.spectator;
  $('module-states').hidden = !!session.spectator;
  $('match-name').textContent = session.opponent ? session.arena : 'Testgelände';
  $('arena-rule').hidden = !session.opponent;
  $('arena-rule').textContent = session.opponent ? ALL_ARENAS[session.venue].rule : '';
  if (session.ffa) {
    $('arena-rule').textContent = 'Der letzte aktive Kern gewinnt. Nach drei Minuten zählen die Punkte der noch aktiven Roboter.'
      + (session.venue === 'forge' ? '' : ' ' + ALL_ARENAS[session.venue].rule);
  }
  if (session.coop) {
    const objective = 'Deaktiviert Titans Kern innerhalb von drei Minuten.';
    $('arena-rule').textContent = session.venue === 'foundry' ? objective + ' ' + VENUES.foundry.rule : objective;
  }
  $('return-career').hidden = !session.career;
  $('return-career').textContent = 'Zur Liga';
  delete $('return-career').dataset.bonusTier;
  $('reward-research').hidden = true;
  $('match-banner').classList.remove('career-win','career-result','finished');
  $('career-encore').hidden = true;
  $('career-encore').replaceChildren();
  $('match-home').textContent = 'Lobby';
  $('return-tournament').hidden = !session.tournament;
  $('return-online').hidden = $('room-from-match').hidden = !session.remote;
  $('return-online').textContent = session.ranked ? 'Zur Rangliste' : 'Zum privaten Raum';
  $('room-from-match').textContent = session.friend ? 'Duell verlassen' : session.ranked ? 'Rangduell aufgeben' : 'Zum privaten Raum';
  $('pause').hidden = !!session.remote;
  $('restart').hidden = !!(session.remote || session.tournament);
  $('online-match-message').hidden = true;
  $('match-reward').hidden = true;
  const displayName = robot => session.cup ? '#' + (robot.slot + 1) + ' ' + robot.name : robot.name;
  $('player-title').textContent = displayName(session.player);
  $('ffa-map').hidden = $('ffa-standings').hidden = !session.ffa;
  $('ffa-standings').querySelector('h3').textContent = 'Zwischenstand';
  $('ffa-results').hidden = true;
  $('rival-hud').hidden = !session.opponent || session.ffa;
  $('rival-hud').classList.toggle('boss-hud', !!session.coop);
  $('ally-hud').hidden = !session.teammate;
  if (session.teammate) $('ally-health').max = session.teammate.modules[0].maxHp;
  $('player-health').max = session.player.modules[0].maxHp;
  if (session.opponent) {
    $('rival-title').textContent = displayName(session.opponent);
    $('rival-health').max = session.opponent.modules[0].maxHp;
  }
  $('pause').disabled = false;
  joy.strafe = false;
  $('touch-strafe').setAttribute('aria-pressed', 'false');
  hudRows = session.player.modules.map(({ part, maxHp }) => {
    const spec = PARTS[part.type];
    const row = document.createElement('div');
    row.className = 'module-row';
    const label = document.createElement('span');
    label.textContent = spec.name;
    const state = document.createElement('small');
    const meter = document.createElement('meter');
    meter.min = 0;
    meter.max = maxHp;
    meter.setAttribute('aria-label', `Zustand: ${spec.name}`);
    row.title = spec.name;
    row.append(imageTile(view.partIcon(part.type)), label, state, meter);
    return { row, state, meter };
  });
  $('module-states').replaceChildren(...hudRows.map(({ row }) => row));
  if (session.testHit) {
    $('test-part').replaceChildren(...session.player.modules.slice(1).map(({ part }, i) => {
      const location = [part.x > 0 ? 'links' : part.x < 0 ? 'rechts' : '', part.z > 0 ? 'vorn' : part.z < 0 ? 'hinten' : '', part.level ? 'oben' : ''].filter(Boolean).join(' ');
      return new Option((i + 1) + ' · ' + PARTS[part.type].name + ' · ' + location, String(i + 1));
    }));
    $('test-part').value = String(session.inspect ?? 1);
  }
  setupActionRows();
  updateHud();
  if (session.opponent) say(session.ffa ? 'Jeder gegen jeden. Los geht’s!' : session.coop ? 'Der Bosskampf beginnt.' : session.career?.bot.boss ? 'Das Ligafinale beginnt.' : 'Das Duell beginnt.');
}

function updateKoHud(match) {
  const panel=$('ko-countdown'), own=match.player;
  const lines=match.robots.filter(r=>r.outAt==null&&r.modules[0].hp>0&&r.immobileTime>=2)
    .map(r=> (r===own?'Dein Bot':r.name)+' · K. o. in '+Math.max(1,Math.ceil(KO_SECONDS-r.immobileTime))+' s');
  if (own.immobileTime >= 2 && own.outAt == null && !match.spectator && own.body) {
    const q = own.body.rotation();
    const up = 1 - 2 * (q.x*q.x + q.z*q.z);
    const gyro = liveModule(own.modules, 'brace')?.part.type === 'gyro';
    const fork = actionRows.find(row => row.type === 'vault' && row.modules.some(m => m.hp > 0));
    if (up < .45 && gyro && !own.stability) lines.push('Q · Kreiselheber');
    else if (up < -.55 && fork && !own.cooldowns.vault) lines.push(fork.key + ' · Aufrichten');
  }
  panel.hidden=!lines.length||!!match.result;
  panel.textContent=lines.join(' | ');
}
function rookieCue() {
  const touch = matchMedia('(pointer:coarse)').matches;
  if (session.waitForDrive) return touch ? 'Zum Start Joystick nach vorn' : 'Zum Start W oder ↑ halten';
  if (session.elapsed > 14) return '';
  const arm = actionRows[0];
  if (!arm || !arm.modules.some(m => m.hp > 0) || session.player.cooldowns[arm.type] > 0) return '';
  const p = session.player.body.translation(), other = session.opponent.body.translation();
  const distance = Math.hypot(p.x - other.x, p.z - other.z);
  const trigger = touch ? PARTS[arm.type].name : arm.key + ' · ' + PARTS[arm.type].name;
  const timing = PARTS[arm.type].pulse.spinUp ? 9 : arm.type === 'pendulum' ? 6 : 4.7;
  return distance <= timing ? trigger + ' jetzt!' : session.elapsed < 2 ? trigger + ' vor Kontakt' : '';
}

function updateDuelHud(){
  const target=$('duel-target'),flash=$('duel-flash');
  const bot=session.career?.bot;
  const pilot=session.player;
  target.hidden=!bot||!!session.result||!!playback||!$('ko-countdown').hidden;
  if(!target.hidden){
    const task=session.career.task;
    const value=Math.min(task.count,duelStats(session)[task.key]);
    const done=value>=task.count||(book.career.medals[bot.id]&1);
    const remaining=Math.ceil(task.speed-session.elapsed);
    const cue = session.rookieTarget && rookieCue();
    const hint=cue || (done ? remaining>0 && !(book.career.medals[bot.id]&2) ? '★ Schnellsieg · '+remaining+' s' : '★ Ziel erreicht' :
      '☆ '+task.label+' '+value+'/'+task.count);
    const text = session.rookieTarget && !session.waitForDrive
      ? Math.round(pilot.points) + '/' + session.rookieTarget + ' Pkt. · ' + hint : hint;
    if(target.textContent!==text)target.textContent=text;
    target.classList.toggle('earned',!!done);
  }
  const rush=pilot.rushUntil>session.elapsed;
  const wall=pilot.wallUntil>session.elapsed;
  const chain=pilot.chainUntil>session.elapsed && pilot.chain>=2;
  flash.hidden=!!session.result||!!playback||!(wall||rush||chain);
  if(!flash.hidden){
    const message=wall?'Bandentreffer!':rush?'⚡ Boost-Treffer · −1,25 s':'×'+pilot.chain+' Trefferfolge';
    if(flash.textContent!==message){
      flash.textContent=message;
      if(!reducedMotion.matches)flash.animate([{transform:'scale(.76)',opacity:0},{transform:'scale(1.09)',opacity:1},{transform:'scale(1)'}],{duration:270});
    }
  }
}
function updateHud() {
  updateKoHud(session);
  updateDuelHud();
  const time = Math.max(0, Math.ceil(session.opponent ? DURATION - session.elapsed : session.elapsed));
  $('clock').textContent = `${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`;
  $('player-health').value = session.player.modules[0].hp;
  const spectating = (session.coop || session.ffa) && (session.player.modules[0].hp <= 0 || session.player.outAt != null);
  const inspecting = session.inspect != null;
  $('touch-controls').hidden = !!(spectating || session.spectator || inspecting);
  $('practice-test').hidden = !session.testHit || inspecting;
  $('damage-test').hidden = !inspecting;
  document.querySelector('.drive-help').hidden = !!session.spectator || inspecting;
  $('test-hint').hidden = !inspecting;
  $('test-graphics').hidden = !inspecting;
  if (inspecting) {
    const target = session.player.modules[session.inspect];
    const condition = (moduleFault(target)||conditionNames[damageStage(target)]) + ' · ' + Math.ceil(target.hp * 100 / target.maxHp) + ' % LP';
    if ($('test-condition').value !== condition) $('test-condition').value = condition;
    $('test-hit').disabled = !target.hp;
  }
  $('player-points').textContent = spectating ? (session.player.koReason?'K. o. · Zuschauer':'Kern deaktiviert · Zuschauer') : session.coop ?
    `${Math.round(session.player.points + session.teammate.points)} Teampunkte`
    : session.opponent ? `${Math.round(session.player.points)} Punkte` : 'Kernzustand';
  if (session.ffa) updateFreeForAll(session);
  if (session.teammate) {
    const core = session.teammate.modules[0];
    $('ally-title').textContent = `${session.teammate.name} · ${core.hp > 0 && session.teammate.outAt == null ? 'Team' : 'Ausgeschieden'}`;
    $('ally-health').value = core.hp;
  }
  if (session.opponent) {
    $('rival-health').value = session.opponent.modules[0].hp;
    $('rival-points').textContent = `${Math.round(session.opponent.points)} Punkte`;
    if (!session.result && !calledTime && time <= 30) {
      calledTime = true;
      say('Noch dreißig Sekunden.');
    } else if (!session.spectator && !session.result && !calledCore && session.player.modules[0].hp <= session.player.modules[0].maxHp * .25) {
      calledCore = true;
      say('Dein Steuerungskern ist stark beschädigt.');
    }
  }
  session.player.modules.forEach(({ hp }, index) => {
    const { row, meter, state } = hudRows[index];
    const tag = damageStage(session.player.modules[index]);
    const inspect = String(index === session.inspect);
    if (row.dataset.inspect !== inspect) row.dataset.inspect = inspect;
    if (meter.value !== hp) meter.value = hp;
    if (row.dataset.state === tag) return;
    row.dataset.state = tag;
    state.textContent = tag === 'off' && !index ? 'Deaktiviert' : moduleFault(session.player.modules[index])||conditionNames[tag];
  });
  const sideways = canStrafe(session.player.modules);
  $('omni-help').hidden = $('touch-strafe').hidden = !sideways;
  if (!sideways && joy.strafe) {
    joy.strafe = false;
    $('touch-strafe').setAttribute('aria-pressed', 'false');
  }
  const cooldown = (capability, key, title) => {
    const value = session.player[key];
    const activeModule = liveModule(session.player.modules, capability);
    const available = capability === 'boost' ? liveModule(session.player.modules, 'drive') : activeModule;
    const touch = document.querySelector(`[data-action="${key}"]`);
    const status = $(key + '-status');
    touch.hidden = status.parentElement.hidden = !available;
    if (!available) return;
    const label = value > .12 ? value.toFixed(1).replace('.', ',') + ' s' : 'Bereit';
    status.textContent = (activeModule ? PARTS[activeModule.part.type].name : title) + ' · ' + label;
    touch.title = status.textContent;
    touch.setAttribute('aria-label', touch.title);
    touch.dataset.badge = value > .12 ? String(Math.ceil(value)) : '';
  };
  cooldown('boost', 'boost', 'Boost');
  const boostKey=document.querySelector('[data-action="boost"]');
  let ready=false;
  if(!session.player.boost && session.opponent && !session.ffa && !session.result){
    const from=session.player.body.translation(),to=session.opponent.body.translation();
    const d=Math.hypot(to.x-from.x,to.z-from.z);
    const q=session.player.body.rotation();
    const alignment=(to.x-from.x)*2*(q.x*q.z+q.w*q.y)+(to.z-from.z)*(1-2*(q.x*q.x+q.y*q.y));
    ready=d>3.1&&d<8.5&&alignment>d*.9;
  }
  boostKey.classList.toggle('timed',ready);
  updateActionRows(spectating);
  cooldown('brace', 'stability', 'Stabilität');
}

function pause(value) {
  if (!session || session.remote || session.result) return;
  paused = value;
  lastFrame = 0;
  clearInput();
  $('match-banner').hidden = !value;
  $('match-title').textContent = 'Pausiert';
  $('match-copy').textContent = '';
  $('match-reward').hidden = true;
  $('resume').hidden = false;
  if (value) {
    sound.quiet();
    $('resume').focus();
  }
  else canvas.focus({ preventScroll: true });
}

function finish() {
  $('ko-countdown').hidden=true;
  shownResult = true;
  recording?.capture();
  $('watch-replay').hidden = !recording?.duration;
  const { winner, reason } = session.result;
  const won = session.ffa ? winner === session.player.index : winner === 0;
  clearInput();
  $('match-title').textContent = winner === -1 ? 'Unentschieden' : winner === 0 ? 'Du hast gewonnen' : `${session.opponent.name} gewinnt`;
  $('match-copy').textContent = `${reason} · ${Math.round(session.player.points)} : ${Math.round(session.opponent.points)} Punkte`;
  $('rank-confirm').hidden=!session.peerRank;
  $('rank-confirm').disabled=false;
  if (session.ranked) {
    $('room-from-match').textContent = 'Zur Rangliste';
    $('match-reward').hidden = false;
    $('match-reward').textContent = session.peerRank?'Bestätige das angezeigte Ergebnis nur, wenn es stimmt.':session.result.rating ? describeChange(session.result.rating) : 'Ohne Rangwertung';
  }
  if (session.ffa) showStandings(session);
  else if (session.cup) {
    $('cup-forfeit').hidden = true;
    const champion = session.result.champion !== null;
    const robot = winner === 0 ? session.player : session.opponent;
    const name = '#' + (robot.slot + 1) + ' ' + robot.name;
    if (winner !== -1) $('match-title').textContent = champion ? '🏆 ' + name + ' gewinnt den Pokal' : name + ' zieht weiter';
    $('match-reward').hidden = false;
    $('match-reward').textContent = champion ? (won && !session.spectator ? 'Du hast den Online-Pokal gewonnen!' : 'Turnier beendet')
      : winner === -1 ? 'Das Duell wird wiederholt.' : 'Das nächste Duell startet automatisch.';
  }
  else if (session.coop) {
    $('match-title').textContent = winner === -1 ? 'Kein Sieger' : winner === 0 ? 'Titan besiegt' : 'Titan gewinnt';
    $('match-copy').textContent = reason;
  }
  if (session.career) {
    const { bot, id } = session.career;
    const before = book.career.division;
    const plans = nextBlueprints(book.career, bot.tier);
    const previousJobs = leagueJobs(book.career, bot.tier);
    const core = session.player.modules[0];
    const result = recordResult(book.career, bot, id, winner, session.player.points, session.opponent.points, {
      feats: duelStats(session), seconds: session.elapsed, core: core.hp / core.maxHp, budget: session.career.budget,
      intact: session.player.modules.every(module => module.hp > 0),
    });
    if (result) {
      const earned = leagueJobs(book.career, bot.tier).filter((job, i) => job.done && !previousJobs[i].done);
      const unlocked = plans.filter(item => blueprint(book.career, item.id).unlocked && !book.career.research.includes(item.id));
      const after = book.career.division;
      if (before !== after) {
        league = after;
        $('match-title').textContent = (after > before ? 'Aufstieg · ' : 'Abstieg · ') + LEAGUES[after].name;
        $('restart').hidden = after < before;
      }
      if (unlocked.length) {
        $('reward-research').hidden = false;
        treeChoice = unlocked[0].id;
        treeTrail = [];
        researchTab = 'tree';
        $('match-copy').textContent += ' · ' + (unlocked.length > 1 ? 'Baupläne · ' : 'Bauplan · ') + unlocked.map(moduleName).join(' + ');
      } else if (book.career.losses === 2) $('match-copy').textContent += ' · Nächste Niederlage führt zum Abstieg';
      showCareerReward($('match-banner'), bot, result, earned, book.career, active(), progressionActions, unlocked);
      if (!advanceTraining(3)) save();
    }
  }
  if (session.tournament) {
    const result = finishCupMatch(book.tournaments, book.career, session.tournament, winner);
    if (result) {
      $('match-reward').hidden = false;
      $('match-reward').textContent = result.replay ? 'Die Runde wird wiederholt.'
        : result.champion ? `Pokal gewonnen${result.credits ? ` · +${result.credits} Spielgeld · +${result.points} FP` : ''}`
          : result.advanced ? 'Nächste Runde erreicht.' : 'Aus dem Turnier ausgeschieden.';
      if (!result.replay) save();
    }
  }
  $('resume').hidden = true;
  $('pause').disabled = true;
  $('match-banner').hidden = false;
  $('match-banner').classList.add('finished');
  $('match-home').textContent = session.friend?'Zu 2 Player Games':'Zur Lobby';
  $('match-banner').scrollTop = 0;
  ($('career-encore').querySelector('.primary') || $('match-home')).focus({ preventScroll: true });
  updateHud();
  beep(won ? 380 : 180, .21, .035);
  say(session.cup || session.coop || session.ffa ? $('match-title').textContent : winner === -1 ? 'Das Duell endet unentschieden.' :
    winner === 0 ? 'Du hast das Duell gewonnen.' : 'Das Duell ist entschieden.');
}

function replayTime(seconds) {
  const whole = Math.floor(seconds + .0001);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

function showPlayback(dt, jump = false) {
  if (jump) view.resetPlayback();
  const scene = recording.seek(playback.time, jump);
  const bots = scene.ffa ? [...scene.robots].sort((a,b) => b.points - a.points) : [scene.player, scene.opponent];
  const points = bots[0].points + (scene.teammate?.points ?? 0);
  const score = Math.round(points) + ' : ' + Math.round(bots[1].points);
  $('replay-score').textContent = scene.ffa ? 'Top 2 · ' + score : score;
  $('replay-slider').value = playback.time;
  $('replay-time').textContent = replayTime(playback.time) + ' / ' + replayTime(recording.duration);
  $('replay-toggle').textContent = playback.playing ? 'Pause' : playback.time >= recording.duration ? 'Nochmal' : 'Weiter';
  if (scene.effects.length) playEffects(scene.effects);
  view.render(dt, scene, reducedMotion.matches, book.settings.camera);
}

function seekPlayback(time, playing) {
  playback = { time, playing, last: performance.now() };
  showPlayback(0, true);
}

$('watch-replay').onclick = () => {
  if (!session?.result || !recording?.duration) return;
  sound.quiet();
  $('match-hud').hidden = true;
  $('replay-controls').hidden = false;
  $('layout').classList.add('replaying');
  $('replay-slider').max = recording.duration;
  seekPlayback(0, true);
  $('replay-toggle').focus({ preventScroll: true });
};
$('replay-slider').oninput = () => seekPlayback(Number($('replay-slider').value), false);
$('replay-begin').onclick = () => seekPlayback(0, true);
$('replay-toggle').onclick = () => {
  if (playback.time >= recording.duration) return seekPlayback(0, true);
  playback.playing = !playback.playing;
  playback.last = performance.now();
  showPlayback(0);
};
$('replay-close').onclick = () => {
  playback = null;
  view.resetPlayback();
  $('layout').classList.remove('replaying');
  $('replay-controls').hidden = true;
  $('match-hud').hidden = false;
  $('watch-replay').focus({ preventScroll: true });
};

function enableAudio() {
  sound.unlock(book?.settings.sound);
}

function beep(hz, duration, volume) {
  sound.note(hz, duration, volume, book?.settings.sound);
}

function say(line) {
  if (!book.settings.commentator) return;
  clearTimeout(speechTimer);
  $('live-announcement').textContent = line;
  $('live-announcement').hidden = false;
  speechTimer = setTimeout(() => { $('live-announcement').hidden = true; }, 2450);
  sound.say(line, book.settings.sound);
}

function readInput() {
  if (session.player.modules[0].hp <= 0 || session.player.outAt != null || session.inspect != null) return NEUTRAL;
  return {
    ...driveAxes(keys, joy, canStrafe(session.player.modules)),
    ...Object.fromEntries([...actions].map(action => [action, true])),
  };
}

function clearInput() {
  keys.clear();
  actions.clear();
  presses.clear();
  resetJoy();
  if (session?.remote) online.control(NEUTRAL, true);
}

function resetJoy() {
  joy.id = null;
  joy.x = joy.y = 0;
  $('stick').style.transform = '';
}

function playEffects(effects) {
  const effect = effects.find(item => item.broken) || effects.find(item => item.heavy) || effects[0];
  if (!effect) return;
  if (effect.broken) {
    beep(69, .36, .095);
    beep(970, .13, .045);
    beep(1560, .08, .03);
  } else if (effect.heavy) {
    beep(104, .28, .075);
    beep(1340, .10, .032);
    beep(763, .18, .026);
  } else beep(effect.kind === 'pulse' ? 287 : effect.kind === 'impact' ? 95 : 135, .12, .023);
}

function frame(timestamp) {
  requestAnimationFrame(frame);
  // Catch up at 60 physics ticks/s even when rendering below 11 fps.
  // Limit recovery after a long browser stall and smooth visual effects separately.
  const realTime = lastFrame ? Math.min(.4, Math.max(0, timestamp - lastFrame) / 1000) : DT;
  const elapsed = Math.min(.09, realTime);
  lastFrame = timestamp;
  if (!view || document.hidden || mode === 'online' || progressionModes.includes(mode)) return;
  if (playback) {
    if (playback.playing) {
      playback.time = Math.min(recording.duration, playback.time + Math.max(0, timestamp - playback.last) / 1000);
      playback.last = timestamp;
      if (playback.time >= recording.duration) playback.playing = false;
    }
    showPlayback(playback.playing ? elapsed : 0);
    return;
  }
  if (!session && mode === 'workshop' && elapsed < .024 && timestamp - lastHudAt < 25) return;
  if (session?.remote) {
    session.animate(elapsed);
    if (!session.result) {
      session.step(readInput());
      actions.clear();
    } else if (!shownResult) finish();
    playEffects(session.effects);
  } else if (session && !paused && !session.result) {
    stepBank += realTime;
    const input = readInput();
    if (session.waitForDrive) {
      session.waitForDrive = !Object.values(input).some(Boolean);
      if (session.waitForDrive) stepBank = 0;
    }
    const initialEffects = session.effects.length;
    while (stepBank >= DT) {
      session.step(input);
      actions.clear();
      stepBank -= DT;
      if (session.result) {
        finish();
        break;
      }
    }
    const effect = session.effects[initialEffects];
    if (effect) playEffects(session.effects.slice(initialEffects));
    if (mode === 'practice' && book.career.training < 3) {
      const { x, z } = session.player.body.translation();
      const from = session.trainingStart;
      if (Math.hypot(x - from.x, z - from.z) > 4) advanceTraining(1);
      if (session.player.special || effect && ['boost', 'brace', 'pulse'].includes(effect.kind)) advanceTraining(2);
    }
  }
  if (recording && !session.result) recording.capture();
  if (timestamp - lastHudAt > 75 || !session) {
    if (session) {
      updateHud();
      sound.motor(session.player, !paused && !session.result, book.settings.sound, session.elapsed);
    }
    lastHudAt = timestamp;
  }
  view.render(elapsed, session, reducedMotion.matches, book.settings.camera);
  if (session) updateHealthBars();
}

const keyboardActions = { Space: 'boost', KeyQ: 'stability' };
const drivingKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'ShiftLeft', 'ShiftRight', ...Object.keys(keyboardActions)]);
document.addEventListener('keydown', event => {
  if (playback && !$('preferences').open) {
    if (event.code === 'Escape') $('replay-close').click();
    return;
  }
  if (event.target.closest('input, select, dialog[open]')) return;
  if (mode === 'garage' && event.code === 'Escape' && !$('showcase-tools').hidden) {
    setShowcase(false);
    $('showcase').focus();
    return;
  }
  if (mode === 'garage' && !event.altKey && !event.ctrlKey && !event.metaKey &&
      (event.code === 'ArrowLeft' || event.code === 'ArrowRight')) {
    event.preventDefault();
    if (!event.repeat && book) cycle(event.code === 'ArrowRight' ? 1 : -1);
    return;
  }
  if (session) {
    if (event.code === 'Escape' && !session.remote) { event.preventDefault(); pause(!paused); }
    if (paused || session.result || session.inspect != null || event.ctrlKey || event.altKey || event.metaKey || event.target.closest('button')) return;
    const key = /^[a-z]$/i.test(event.key) ? event.key.toUpperCase() : event.code.replace(/^(Key|Digit|Numpad)/, '');
    const group = actionRows.find(row => row.key === key);
    if (!group && !drivingKeys.has(event.code)) return;
    event.preventDefault();
    enableAudio();
    keys.add(event.code);
    if (!event.repeat && group) actions.add('use_' + group.type);
    else if (!event.repeat && keyboardActions[event.code]) actions.add(keyboardActions[event.code]);
    return;
  }
  if (mode !== 'workshop') return;
  if (event.code === 'Escape' && !transfer && selecting) return usePart(buildType, 'catalog');
  if (event.code === 'Escape' && !transfer && !selection.size) {
    setPanel('');
    refreshDesign();
  }
  const shortcut = event.ctrlKey || event.metaKey;
  if (shortcut && event.code === 'KeyZ') { event.preventDefault(); undo(!event.shiftKey); }
  if (shortcut && event.code === 'KeyY') { event.preventDefault(); undo(false); }
  if (painting()) return;
  if (shortcut && event.code === 'KeyC' && selection.size) { event.preventDefault(); copyParts(); }
  if (shortcut && event.code === 'KeyV' && clipboard) { event.preventDefault(); startTransfer(false); }
  if (!shortcut && event.code === 'KeyR') { event.preventDefault(); spin(); }
  if (event.code === 'Delete') { event.preventDefault(); removeParts(); }
  if (event.code === 'Escape' && transfer) { transfer = null; refreshDesign(); }
  if (event.target !== canvas) return;
  const horizontal = { ArrowLeft: -1, ArrowRight: 1 }[event.code] ?? 0;
  const vertical = { ArrowUp: -1, ArrowDown: 1 }[event.code] ?? 0;
  if (horizontal || vertical) {
    event.preventDefault();
    const source = cursor ?? CORE;
    const delta = view.gridMove(horizontal, vertical);
    const next = { x: source.x + delta.x, z: source.z + delta.z, level: layer };
    if (inside(next)) showCursor(next);
  }
  if (event.code === 'Space' || event.code === 'Enter') { event.preventDefault(); hit(cursor, event.shiftKey); }
});
document.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', clearInput);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  if (playback) playback.playing = false;
  sound.quiet();
  if (session && !paused) pause(true);
});

canvas.addEventListener('contextmenu', event => { if (mode === 'workshop') event.preventDefault(); });
canvas.addEventListener('pointerdown', event => {
  if (!view || (session?.inspect == null && !['garage','gallery','workshop'].includes(mode)) || (event.button !== 0 && event.button !== 2)) return;
  enableAudio();
  canvas.setPointerCapture(event.pointerId);
  presses.set(event.pointerId, { x: event.clientX, y: event.clientY, dx: event.clientX, dy: event.clientY, moved: false,
    orbit: mode !== 'workshop' || painting() || event.button === 2 || event.altKey });
  if (presses.size > 1) {
    for (const press of presses.values()) { press.orbit = true; press.moved = true; }
    showCursor(null);
  }
});
canvas.addEventListener('pointermove', event => {
  if (!view || (session?.inspect == null && !['garage','gallery','workshop'].includes(mode))) return;
  const item = presses.get(event.pointerId);
  if (item) {
    if (Math.hypot(event.clientX - item.x, event.clientY - item.y) > 8) {
      if (!item.orbit) showCursor(null);
      item.moved = item.orbit = true;
    }
    const other = [...presses.values()].find(press => press !== item);
    if (item.orbit) {
      if (other) {
        const from = Math.hypot(item.dx - other.dx, item.dy - other.dy);
        const to = Math.hypot(event.clientX - other.dx, event.clientY - other.dy);
        if (from > 20 && to > 20) view.zoom(from / to);
      }
      const reverse = session?.inspect != null || book.settings.invertOrbit;
      const scale = (reverse ? -1 : 1) / presses.size;
      const dx = event.clientX - item.dx;
      view.orbit((session?.inspect != null ? -dx : dx) * scale, (event.clientY - item.dy) * scale);
      if (mode === 'garage' && item.moved) {
        if ($('showcase-tools').hidden) $('reset-lobby').hidden = false;
        else clearPose();
      }
    }
    item.dx = event.clientX;
    item.dy = event.clientY;
    if (item.orbit) return;
  }
  if (mode !== 'workshop' || painting()) return;
  const cell = view.pick(event.clientX, event.clientY, !transfer, selecting && !transfer);
  if ((!cell && cursor) || (cell && (!cursor || cellKey(cell) !== cellKey(cursor)))) showCursor(cell);
});
canvas.addEventListener('pointerup', event => {
  const item = presses.get(event.pointerId);
  presses.delete(event.pointerId);
  if (mode === 'workshop' && item && !item.moved && !item.orbit) {
    const cell = view.pick(event.clientX, event.clientY, !transfer, selecting && !transfer);
    showCursor(cell);
    hit(cell, event.shiftKey);
  }
});
canvas.addEventListener('pointercancel', event => presses.delete(event.pointerId));
canvas.addEventListener('pointerleave', () => { if (!presses.size) showCursor(null); });
canvas.addEventListener('wheel', event => {
  if (!view || (mode !== 'workshop' && session?.inspect == null && $('showcase-tools').hidden)) return;
  event.preventDefault();
  view.zoom(event.deltaY > 0 ? 1.09 : .92);
}, { passive: false });

function dragJoy(event) {
  const area = $('joystick').getBoundingClientRect();
  const x = event.clientX - area.left - area.width / 2;
  const y = event.clientY - area.top - area.height / 2;
  const range = area.width * .32;
  const factor = Math.min(1, range / (Math.hypot(x, y) || 1));
  joy.x = Math.abs(x * factor) > 4 ? x * factor / range : 0;
  joy.y = Math.abs(y * factor) > 4 ? -y * factor / range : 0;
  $('stick').style.transform = `translate(${x * factor}px, ${y * factor}px)`;
}

$('joystick').addEventListener('pointerdown', event => {
  if (!session || paused || session.result || joy.id !== null) return;
  event.preventDefault();
  enableAudio();
  joy.id = event.pointerId;
  event.currentTarget.setPointerCapture(event.pointerId);
  dragJoy(event);
});
$('joystick').addEventListener('pointermove', event => { if (joy.id === event.pointerId) dragJoy(event); });
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  $('joystick').addEventListener(name, event => { if (joy.id === event.pointerId) resetJoy(); });
}
$('touch-controls').addEventListener('contextmenu', event => event.preventDefault());
bindDriveButton($('touch-strafe'), () => {
  joy.strafe = !joy.strafe;
  $('touch-strafe').setAttribute('aria-pressed', String(joy.strafe));
  canvas.focus({preventScroll:true});
});
document.querySelectorAll('button[data-action]').forEach(button => bindDriveButton(button, () => {
  enableAudio();
  if (session && !paused && !session.result) actions.add(button.dataset.action);
  canvas.focus({preventScroll:true});
}));
$('reset-lobby').onclick = $('reset-work').onclick = () => {
  view?.resetAngle();
  $('reset-lobby').hidden = true;
  canvas.focus({preventScroll:true});
};
document.querySelectorAll('button[data-mode]').forEach(button => button.addEventListener('click', () => {
  enableAudio();
  if (mode === 'garage' && button.dataset.mode === 'career') league = book.career.division;
  if (button.dataset.bonusTier != null) league = Number(button.dataset.bonusTier);
  void navigate(button.dataset.mode);
}));
document.querySelectorAll('button[data-zoom]').forEach(button => button.addEventListener('click', () => {
  view?.zoom(button.dataset.zoom === 'in' ? .88 : 1.14);
}));
$('select-mode').onclick = () => {
  selecting = !selecting;
  transfer = null;
  if (!selecting) selection.clear();
  refreshDesign();
};
$('multi').onclick = () => {
  multi = !multi;
  if (multi) selecting = true;
  transfer = null;
  refreshDesign();
};
$('mirror').onclick = () => {
  mirror = !mirror;
  refreshDesign();
};
$('undo').onclick = () => undo(true);
$('redo').onclick = () => undo(false);
$('rotate').onclick = spin;
$('copy').onclick = copyParts;
$('move').onclick = () => startTransfer(true);
$('paste').onclick = () => startTransfer(false);
$('delete-part').onclick = removeParts;
$('build-name').onchange = event => {
  const name = cleanName(event.target.value);
  if (name && name !== active().name) { active().name = name; save(); }
  event.target.value = active().name;
};
$('new-build').onclick = () => openBuildDialog('new');
$('duplicate-build').onclick = () => openBuildDialog('copy');
$('build-form').addEventListener('submit', event => {
  if (event.submitter?.value === 'cancel') return;
  if (dialogAction === 'delete') {
    if (book.builds.length <= 1) return;
    book.builds = book.builds.filter(build => build.id !== dialogTarget.id);
    if (book.active === dialogTarget.id) book.active = book.builds[0].id;
  } else {
    const name = cleanName($('new-name').value);
    if (!name || book.builds.length >= book.career.bays) { event.preventDefault(); return; }
    const parts = dialogAction === 'copy' ? dialogTarget.parts.map(part => ({ ...part })) : [{ ...CORE }];
    const build = { id: newId(), name, parts };
    book.builds.push(build);
    book.active = build.id;
    selectPilot(book.career, null);
  }
  setupDesign();
  refreshDesign();
  save();
  if (dialogAction !== 'delete') {
    $('bots-dialog').close();
    if (dialogAction === 'new') changeMode('workshop');
  }
});
$('pause').onclick = () => pause(!paused);
$('resume').onclick = () => pause(false);
$('restart').onclick = () => { void navigate(mode, true, session?.career?.bot, null, session?.training, session?.inspect); };
$('series-play').onclick = () => { enableAudio(); void navigate('arena', true); };

function roster() {
  if (!view) return;
  $('garage-team').replaceChildren(...teamRoster(book.career).filter(item => item.unlocked).map(item => {
    const key = btn(item.name, () => chooseRobot(null, 1, item.type));
    key.setAttribute('aria-pressed', String(item.type === book.career.pilot));
    key.prepend(progressionActions.previewBot('team-' + item.type + '-' + book.career.teamPart, teamBuild(book.career, item.type).parts));
    return key;
  }));
  document.querySelectorAll('.build-button').forEach((card, index) => {
    if (!card.querySelector('img')) card.prepend(imageTile(view.botIcon(book.builds[index].parts)));
  });
}

function chooseRobot(id, direction = 1, pilot = null) {
  $('bots-dialog').close();
  if (!selectPilot(book.career, pilot)) return;
  if (id && book.active !== id) {
    book.active = id;
    setupDesign();
  }
  save();
  renderGarage(direction);
}

function cycle(step) {
  const lineup = [...book.builds, ...teamRoster(book.career).filter(item => item.unlocked)];
  const index = lineup.findIndex(bot => book.career.pilot ? bot.type === book.career.pilot : bot.id === book.active);
  const next = lineup[(index + step + lineup.length) % lineup.length];
  chooseRobot(next.id, step, next.type);
}

$('bot-prev').onclick = () => cycle(-1);
$('bot-next').onclick = () => cycle(1);
function clearPose() {
  for (const button of $('showcase-tools').querySelectorAll('[aria-pressed]')) button.setAttribute('aria-pressed', 'false');
}
function setShowcase(open) {
  $('showcase-tools').hidden = !open;
  $('showcase').setAttribute('aria-pressed', String(open));
  const label = open ? 'Zurück zur Lobby' : 'Bot groß ansehen';
  $('showcase').title = label;
  $('showcase').setAttribute('aria-label', label);
  $('showcase').querySelector('span').textContent = open ? 'Zurück' : 'Ansicht';
  $('lobby-tools').classList.toggle('showcase-open', open);
  clearPose();
  view?.showcase(open);
}
$('showcase').onclick = () => setShowcase($('showcase-tools').hidden);
for (const button of document.querySelectorAll('#showcase-tools [data-pose]')) {
  button.onclick = () => {
    clearPose();
    button.setAttribute('aria-pressed', 'true');
    view?.pose(button.dataset.pose);
  };
}
for (const button of document.querySelectorAll('#showcase-tools [data-scale]')) {
  button.onclick = () => view?.zoom(Number(button.dataset.scale));
}
$('showcase-spin').onclick = () => {
  const spin = $('showcase-spin').getAttribute('aria-pressed') !== 'true';
  clearPose();
  $('showcase-spin').setAttribute('aria-pressed', String(spin));
  view?.pose(spin ? 'spin' : '');
};
$('quick-test').onclick = $('practice-link').onclick = () => {
  enableAudio();
  void navigate('practice', true, null, null, null);
};
$('duel-venue').onchange = () => {
  const id = $('duel-venue').value;
  previewVenue(id, VENUES[id]);
};
$('series-pilot').onchange = () => {
  const pilot = duelPilot() || { name: active().name, parts: history.parts };
  $('pilot-name').textContent = pilot.name;
  if (view) $('pilot-image').src = view.botIcon(pilot.parts);
  const types = actionTypes(pilot.parts);
  const type = types.find(t => pilotHints[t]);
  $('pilot-key').textContent = type ? bindingsFor(types, book.settings.bindings)[type] : 'Boost';
  $('pilot-tip').textContent = pilotHints[type] ?? 'Zünde den Boost kurz vor dem Rammen. Ziele auf die Flanke oder eine freie Radaufhängung.';
};
$('series-rival').onchange = () => {
  $('rival-name').textContent = SERIES[$('series-rival').value].name;
  $('rival-name').title = seriesAction($('series-rival').value);
  if (view) $('rival-image').src = view.botIcon(arenaBuild($('series-rival').value).parts);
};
setupLobby(id => {
  if (id === 'bots-dialog') roster();
  if (id === 'duel-dialog' && view) {
    $('duel-venue').onchange();
    $('series-pilot').onchange();
    $('series-rival').onchange();
  }
  $('pilot-note').textContent = 'Eigener Bot für Turniere · ' + active().name;
}, onPanelChange);
// Use the document root so the full game, menus, dialogs and touch HUD remain visible.
const fullscreenButtons = [...document.querySelectorAll('[data-fullscreen]')];
const fullscreenActive = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function syncFullscreen() {
  const active = fullscreenActive();
  const label = active ? 'Vollbild beenden' : 'Vollbild einschalten';
  for (const button of fullscreenButtons) {
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', label);
    button.title = label;
    if (button.hasAttribute('data-fullscreen-text')) button.textContent = label;
  }
}
async function toggleFullscreen() {
  try {
    if (fullscreenActive()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (!exit) throw Error('Vollbild wird nicht unterstützt.');
      await exit.call(document);
    } else {
      const root = document.documentElement;
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (!enter) throw Error('Dieser Browser unterstützt kein echtes Vollbild. Öffne das Spiel im Browser oder als installierte Web-App.');
      await enter.call(root);
    }
    syncFullscreen();
    if (session && !paused && !session.result && !document.querySelector('dialog[open]')) canvas.focus({preventScroll:true});
  } catch (error) {
    syncFullscreen();
    announce(error?.name === 'TypeError' || error?.name === 'NotAllowedError' ? 'Vollbild ist in diesem Browserfenster nicht erlaubt.' : error?.message || 'Vollbild konnte nicht aktiviert werden.');
  }
}
for (const button of fullscreenButtons) button.addEventListener('click', () => void toggleFullscreen());
document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('webkitfullscreenchange', syncFullscreen);
syncFullscreen();
let menuPause;
$('battle-menu').onclick = () => {
  clearInput();
  menuPause = !paused && !session.remote && !session.result ? session : null;
  if (menuPause) pause(true);
  $('match-dialog').showModal();
};
$('match-dialog').onclose = () => {
  if (session && session === menuPause && !document.hidden) pause(false);
  menuPause = null;
  if (session && !paused && !session.result) canvas.focus({preventScroll:true});
};
$('match-settings').onclick = $('pause-settings').onclick = () => $('settings').click();
$('part-research').onclick = () => {
  $('part-info').close();
  progressionActions.tree($('part-research').dataset.tech);
};
$('online-host').onclick = () => enterOnline(true);
$('rank-tab').onclick = () => { rankSelected = true; loadRank(true); };
$('private-tab').onclick = () => { rankSelected = false; online.refresh(); };
$('rank-division').onchange = $('rank-refresh').onclick = () => loadRank();
let probeGeneration = 0;
async function checkGameServer() {
  const generation = ++probeGeneration;
  const endpoint = $('online-endpoint').value;
  const status = $('online-server-status');
  if (!endpoint) { status.textContent = 'Noch kein offizieller Spielserver eingerichtet.'; return; }
  status.textContent = 'Spielserver wird geprüft …';
  $('online-server-check').disabled = true;
  try {
    const result=await probeServer(endpoint);
    if (generation === probeGeneration) status.textContent = result.peer?'Konto und Firebase verbunden · 1v1, Koop, FFA, Pokal und Community-Rangliste per WebRTC. Direkte Verbindung wird beim Beitritt geprüft.':'Verbunden · 1v1, Koop, FFA, Pokal und Ranked verfügbar.';
  } catch (error) {
    if (generation === probeGeneration) status.textContent = error.message || 'Spielserver nicht erreichbar.';
  } finally {
    if (generation === probeGeneration) $('online-server-check').disabled = false;
  }
}
$('online-endpoint').oninput = () => {
  ++probeGeneration;
  $('online-server-check').disabled = false;
  $('online-server-status').textContent = 'Serveradresse geändert. Verbindung prüfen.';
  if (rankSelected){showBoard(null);online.refresh()}
};
$('online-server-check').onclick = () => void checkGameServer();
$('online-free').onclick=()=>{$('online-endpoint').value='firebase';$('online-endpoint').oninput();void checkGameServer()};
$('rank-search').onclick = () => {
  const check = designIssues(book.career, history.parts, BUDGET);
  if (check.issues.length || divisionFor(check.total) !== $('rank-division').value) return;
  online.ranked($('online-endpoint').value, $('rank-division').value, { name: active().name, parts: history.parts });
};
$('rank-cancel').onclick = () => online.leave();
$('rank-confirm').onclick=async()=>{const match=session;if(!match?.peerRank||!match.result)return;$('rank-confirm').disabled=true;try{const message=await online.confirmRank(match);if(session===match)$('match-reward').textContent=message}catch(e){if(session===match){$('rank-confirm').disabled=false;$('match-reward').textContent=e.message||'Bestätigung fehlgeschlagen.'}}};
$('online-mode').onchange = () => {
  $('ffa-solo').hidden = $('online-mode').value !== 'ffa';
  $('cup-hint').hidden = $('online-mode').value !== 'cup';
};
$('cup-forfeit').onclick = () => {
  if (session?.cup && !session.result && !session.spectator && window.confirm('Dieses Duell aufgeben und als Zuschauer weitermachen?')) online.surrender();
};
$('ffa-solo').onclick = () => {
  enableAudio();
  void navigate('arena', true, null, null, { venue: $('online-venue').value, division: $('online-division').value });
};
$('online-join').onclick = () => enterOnline(false);
$('online-code').onkeydown = event => {
  if (event.key === 'Enter' && !$('online-join').disabled) { event.preventDefault(); enterOnline(false); }
};
$('online-start').onclick = () => online.start();
$('online-leave').onclick = () => online.leave();
$('online-resume').onclick = () => online.resume();
$('online-return').onclick = () => openOnlineMatch(online.replica);
$('online-copy').onclick = async () => {
  const value = online.invitation();
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    announce('Einladungslink kopiert.');
  } catch {
    $('online-invite').select();
    announce('Der Einladungslink ist markiert und kann kopiert werden.');
  }
};
$('gallery-reload').onclick = () => { void gallery.open(); };
$('gallery-publish').onclick = async () => {
  const result = designIssues(book.career, active().parts);
  if (result.issues.length) { announce(result.issues[0]); return; }
  if (await gallery.publish(active(), $('gallery-share-copy').checked)) announce('Bauplan veröffentlicht.');
};
$('gallery-remove').onclick = async () => {
  if (await gallery.remove()) announce('Veröffentlichung entfernt.');
};
$('gallery-copy').onclick = () => {
  const plan = selectedPlan();
  if (!plan?.allowCopy) return;
  addBlueprint({ name: plan.title, parts: plan.parts });
};

function addBlueprint({ name, parts }) {
  if (book.builds.length >= book.career.bays) { announce('In der Garage ist kein Platz frei.'); return; }
  const id = newId();
  book.builds.push({ id, name, parts: parts.map(part => ({ ...part })) });
  book.active = id;
  selectPilot(book.career, null);
  setupDesign();
  changeMode('garage');
  save();
  announce('Bauplan in deiner Garage gespeichert.');
}

function downloadBlueprint(blueprint) {
  const blob = new Blob([encodeBlueprint(blueprint)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'robot-forge-bauplan.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1500);
}

$('blueprint-export').onclick = () => downloadBlueprint(active());
$('blueprint-import').onclick = () => $('blueprint-file').click();
$('blueprint-file').onchange = async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > BLUEPRINT_LIMIT) { announce('Die Bauplandatei ist zu groß.'); return; }
  const currentBook = book;
  try {
    const blueprint = parseBlueprint(await file.text());
    if (currentBook === book) addBlueprint(blueprint);
  } catch (error) {
    announce(error.message || 'Die Bauplandatei konnte nicht gelesen werden.');
  }
};
$('gallery-download').onclick = () => {
  const plan = selectedPlan();
  if (plan?.allowCopy) downloadBlueprint({ name: plan.title, parts: plan.parts });
};
$('settings').onclick = () => {
  if (!book) return;
  if (playback) playback.playing = false;
  if (session && !paused) pause(true);
  $('quality').value = book.settings.quality;
  $('camera-height').value = book.settings.camera;
  $('invert-orbit').checked = book.settings.invertOrbit;
  $('sound').checked = book.settings.sound;
  $('commentator').checked = book.settings.commentator;
  $('open-cloud').disabled = !!session;
  renderBindings($('all-bindings'), currentParts(), true);
  $('preferences').showModal();
};
$('preferences').addEventListener('change', event => {
  if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement)) return;
  if (event.target.closest('.binding-list')) return;
  book.settings = { ...book.settings, camera: $('camera-height').value, quality: $('quality').value,
    invertOrbit: $('invert-orbit').checked, sound: $('sound').checked, commentator: $('commentator').checked };
  applyGraphics();
  if (book.settings.sound) enableAudio();
  else sound.quiet();
  if (!book.settings.commentator) $('live-announcement').hidden = true;
  save();
});
$('open-cloud').onclick = () => {
  $('preferences').close();
  $('cloud-dialog').showModal();
  void cloud.start();
};
$('cloud-retry').onclick = () => { void cloud.start(); };
$('cloud-save').onclick = () => { void cloud.save(); };
$('cloud-load').onclick = () => { void cloud.load(); };
$('cloud-undo').onclick = () => cloud.undo();
$('cloud-auto').onchange = event => cloud.setAuto(event.target.checked);
window.addEventListener('online', () => { if (storageOwner() !== 'guest') void cloud.start(); });
canvas.addEventListener('webglcontextlost', event => {
  event.preventDefault();
  if (session) pause(true);
  $('loading').textContent = 'Die 3D-Verbindung wurde unterbrochen. Warte auf die Wiederherstellung …';
  $('loading').hidden = false;
});
canvas.addEventListener('webglcontextrestored', () => { $('loading').hidden = true; });

$('colors').replaceChildren(...PAINTS.map((color, index) => {
  const swatch = btn('', () => {
    paint = color;
    const affected = history.parts.filter(part => selection.has(cellKey(part)));
    if (affected.some(part => part.paint !== color)) {
      commit(history.parts.map(part => affected.includes(part) ? { ...part, paint: color } : part), affected);
    } else refreshDesign();
  });
  swatch.setAttribute('aria-label', labels[index]);
  swatch.title = labels[index];
  swatch.dataset.paint = color;
  swatch.style.setProperty('--paint', color);
  return swatch;
}));

book = await storage.load();
league = book.career.division;
setupDesign();
try {
  view = createView(canvas);
  applyGraphics();
} catch (error) {
  console.warn(error);
  $('loading').textContent = 'Die 3D-Ansicht benötigt einen Browser mit aktiviertem WebGL 2.';
}
renderCatalog();
populateRoomControls($('online-venue'), $('online-division'), $('online-mode'));
initRankView();
const invitation = readInvitation();
$('online-endpoint').value = invitation?.endpoint || online.endpoint();
$('online-server-status').textContent = $('online-endpoint').value ? 'Verbindung noch nicht geprüft.' : 'Noch kein offizieller Spielserver eingerichtet.';
if (invitation) $('online-code').value = invitation.code;
const requestedMode = new URLSearchParams(location.hash.slice(1)).get('modus');
const requestedVenue = new URLSearchParams(location.hash.slice(1)).get('arena');
$('duel-venue').replaceChildren(...Object.entries(VENUES).map(([id, venue]) => new Option(venue.name, id)));
if (Object.hasOwn(VENUES, requestedVenue)) $('duel-venue').value = requestedVenue;
const openFfa = requestedMode === 'ffa';
const openCup = requestedMode === 'online-pokal';
if (openCup) $('online-mode').value = 'cup';
rankSelected = !invitation && requestedMode === 'rangliste';
if (openFfa) $('online-mode').value = 'ffa';
$('online-mode').onchange();
changeMode(invitation || openFfa || openCup || rankSelected || requestedMode === 'online' ? 'online' : requestedMode === 'werkstatt' ? 'workshop' : 'garage');
if (view) $('loading').hidden = true;
save();
if (storageOwner() !== 'guest') void cloud.start();
window.RecentPlaytime?.start(()=>({uid:storageOwner()==='guest'?null:storageOwner(),db:window.firebase?.apps?.length?window.firebase.database():null}),()=>mode==='workshop'||(playModes.includes(mode)&&session&&!paused&&!session.result&&!playback&&!session.spectator)?'robotforge':null);
requestAnimationFrame(frame);
if(platformHome){
  document.querySelector('.brand').onclick=event=>{event.preventDefault();void leavePlatform(false)};
  platformHome.ready();
}
if (!invitation && requestedMode === 'probefahrt') void navigate('practice');
if (!invitation && requestedMode === 'duell' && view) {
  $('series-pilot').value = 'drum';
  $('series-rival').value = 'vault';
  $('duel-key').click();
}
if(requestedMode==='freund'&&parent!==window&&typeof parent.connectForgeDuel==='function'){
  changeMode('online');
  $('loading').textContent='Freundesduell wird vorbereitet …';
  $('online-setup').hidden=$('online-tabs').hidden=true;
  $('online-message').hidden=false;
  $('online-message').textContent='Freundesduell wird vorbereitet …';
  document.querySelector('.brand').onclick=e=>{e.preventDefault();friendMatch?.leave()};
  const {friendDuel}=await import('./friend-duel.js');
  friendMatch=await friendDuel(receive=>parent.connectForgeDuel(window,receive),active(),storageOwner(),openOnlineMatch);
  window.addEventListener('pagehide',()=>friendMatch?.close(),{once:true});
}
