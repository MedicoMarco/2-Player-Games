export const GRID = 3;
export const CELL = 0.96;
export const DECK = 0.62;
export const BUDGET = 100;
export const PAINTS = ['#e68136', '#bdc8d0', '#4b98ac', '#b8494b', '#a8a15b', '#444e5c',
  '#21e3fc', '#2551ec', '#a654f7', '#ff3986', '#ffcd29', '#62f7a2', '#f4f8ff', '#171d36'];
export const PATTERNS = { solid: 'Uni', rally: 'Rallye', slash: 'Diagonal', check: 'Karo', arrow: 'Pfeile', split: 'Halbiert' };
const isPaint = value => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
const isPattern = value => typeof value === 'string' && Object.hasOwn(PATTERNS, value);

export function liveryOf(parts) {
  const core = parts[0];
  const accent = parts.find(part => PARTS[part.type].pulse)?.paint;
  return {
    base: core.paint,
    accent: core.accent ?? (accent && accent !== core.paint ? accent : '#e7edf1'),
    pattern: core.pattern ?? 'solid',
  };
}

// A pattern or accent change keeps the individual base colors of all modules.
export function withLivery(parts, { base, accent, pattern }) {
  if ((base !== undefined && !isPaint(base)) || (accent !== undefined && !isPaint(accent))
    || (pattern !== undefined && !isPattern(pattern))) return parts;
  return parts.map((part, i) => {
    const next = { ...part };
    if (base) next.paint = base;
    if (i === 0) {
      next.accent = accent ?? liveryOf(parts).accent;
      next.pattern = pattern ?? part.pattern ?? 'solid';
    }
    return next;
  });
}
export const CATEGORIES = { frame: 'Struktur', drive: 'Antrieb', action: 'Arena-Module', finish: 'Design' };

export function catalogEntries(parts, owned, category, filter, query) {
  const normalize = value => value.toLocaleLowerCase('de-DE').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replaceAll('ß', 'ss').replace(/[^a-z0-9]/g, '');
  const search = normalize(query);
  const mounted = new Map();
  for (const { type } of parts) mounted.set(type, (mounted.get(type) ?? 0) + 1);
  const available = new Set(owned);
  return Object.entries(PARTS).flatMap(([id, spec]) => {
    if (category !== 'all' && spec.group !== category) return [];
    if (search && !normalize(spec.name).includes(search) && !normalize(CATEGORIES[spec.group]).includes(search)) return [];
    const count = mounted.get(id) ?? 0;
    const unlocked = available.has(id);
    if (filter === 'installed' && !count || filter === 'owned' && !unlocked || filter === 'locked' && unlocked) return [];
    return [{ id, spec, count, unlocked }];
  }).sort((a, b) => Number(b.unlocked) - Number(a.unlocked));
}

// Size and height also define the collider, in world units relative to its mounting point.
export const PARTS = {
  claw: { name: 'Greifer', group: 'action', cost: 15, mass: 1.65, hp: 137, shape: [.94, .46, .92], y: -.12,
    pulse: { contact: true, range: 1.48, cone: .35, damage: 14, push: .45, lift: .1, side: 0, cooldown: 3, duration: 1.8, delay: .13, end: 0.93, slow: .65 },
    info: 'Die beiden Greifarme schließen sich. Bei Kontakt fährt der andere Bot 0,65 Sekunden lang langsamer. Lenken bleibt möglich.' },
  punch: { name: 'Boxfaust', group: 'action', cost: 14, mass: 1.45, hp: 105, shape: [.88, .61, .94], y: -.08,
    pulse: { contact: true, range: 1.93, cone: .67, damage: 9, push: 7.4, lift: .16, side: 0, cooldown: 2.15, duration: 1.05, delay: .09, end: 0.51, recoil: 2.25 },
    info: 'Die Boxfaust schnellt vor. Ein Treffer schiebt beide Bots auseinander. Auch dein Bot rollt ein Stück zurück.' },
  pendulum: { name: 'Pendel', group: 'action', cost: 18, mass: 2.1, hp: 160, shape: [.88, .72, .87], y: -.05,
    pulse: { contact: true, range: 1.62, cone: .54, damage: 32, push: 1.6, lift: -.68, side: 0, cooldown: 3.4, duration: 1.6, delay: .34, end: 0.81 },
    info: 'Nach 0,34 Sekunden trifft das Pendel von oben. Der Treffer kostet viele Modulpunkte.' },
  twins: { name: 'Duo', group: 'action', cost: 16, mass: 1.64, hp: 168, shape: [.96, .54, .91], y: -.15,
    pulse: { contact: true, range: 1.46, cone: .04, damage: 30, tick: 0.2, push: 2.1, lift: .23, side: -.38, cooldown: 2.8, duration: 2.2, spin: 6.3, spinUp: .46, kick: 3.8 },
    info: 'Die beiden Kreisel drehen gegenläufig. Lass sie vor dem Aufprall knapp eine halbe Sekunde hochdrehen, um den Gegner aus der Spur zu drehen.' },
  wedge: { name: 'Keilflanke', group: 'frame', cost: 4, mass: .84, hp: 36, shape: [.94, .47, .94], y: -.22, info: 'Schiebe die flache Spitze unter das gegnerische Chassis. Angehobene Räder verlieren Grip.' },
  spiral: { name: 'Orbit', group: 'action', cost: 18, mass: 2, hp: 148, shape: [.96, .44, .96], y: -.16, pulse: { contact: true, range: 1.48, cone: -.25, damage: 25, tick: 0.25, push: 4.7, cooldown: 3.1, duration: 2.6, side: 1, lift: .22, spinUp: .6, kick: 5.2 }, info: 'Lass die Scheibe vor dem Kontakt 0,6 Sekunden hochdrehen. Bei voller Drehzahl schleudert sie den Gegner seitlich weg.' },
  drum: { name: 'Wirbel', group: 'action', cost: 16, mass: 1.8, hp: 140, shape: [.94, .74, .83], y: -.115, pulse: { contact: true, range: 1.34, cone: .35, damage: 20, tick: 0.2, push: 3.6, cooldown: 2.5, duration: 2.05, side: 0, lift: .98, spinUp: .5, kick: 4.9 }, info: 'Starte die Walze eine halbe Sekunde vor dem Aufprall. Bei voller Drehzahl reißt sie den Gegner hoch.' },
  vault: { name: 'Katapult', group: 'action', cost: 14, mass: 1.5, hp: 125, shape: [.94, .35, .97], y: -.29, pulse: { contact: true, range: 1.5, cone: .2, damage: 5, push: 2.4, cooldown: 2.3, duration: 0.8, end: .35, side: 0, lift: 1.65 }, info: 'Fahre mit der Gabel unter die gegnerische Front. Löse den Hub kurz vor dem Kontakt aus. Mehr Anlauf erhöht die Wurfhöhe.' },
  flame: { name: 'Flammenwerfer', group: 'action', cost: 17, mass: 1.6, hp: 146, shape: [.9, .52, .9], y: -.04, pulse: { contact: true, range: 1.95, cone: .82, damage: 24, tick: .25, push: 0, lift: 0, side: 0, cooldown: 3.8, duration: 1.8, spread: .45, heat: true }, info: 'Kurzer, schmaler Feuerkegel. Verursacht während der Aktivierung wiederholt virtuellen Hitzeschaden an nahen Modulen.' },
  spikepad: { name: 'Spike Pad', group: 'action', cost: 12, mass: 1.9, hp: 128, shape: [.94, .5, .92], y: -.015, impactPad: true, info: 'Passive Stoßplatte. Verstärkt den Spielschaden bei frontalen Zusammenstößen ohne separate Aktivierung.' },
  core: { name: 'Steuerungskern', group: 'frame', cost: 0, mass: 3.8, hp: 70, shape: [1, .53, 1], y: 0, info: 'Der zentrale Anschluss und die empfindlichste Stelle des Roboters.' },
  deck: { name: 'Trägerplatte', group: 'frame', cost: 5, mass: .8, hp: 35, shape: [.94, .31, .94], y: -.06, info: 'Leichte Verbindung für größere oder mehrstöckige Konstruktionen.' },
  armor: { name: 'Schutzpanzer', group: 'frame', cost: 9, mass: 2.4, hp: 85, shape: [.92, .57, .81], y: 0, info: 'Fängt Treffer ab. Die zusätzliche Masse kostet Antritt.' },
  lightframe: { name: 'Gitterträger', group: 'frame', cost: 4, mass: .45, hp: 22, shape: [.94, .25, .94], y: -.10, info: 'Spart Masse gegenüber der Trägerplatte und bietet weniger Haltbarkeit.' },
  ceramic: { name: 'Keramikpanzer', group: 'frame', cost: 12, mass: 1.65, hp: 70, shape: [.92, .53, .85], y: 0, pulseResistance: .44, info: 'Reduziert Impulsschaden an diesem Bauteil um 44 Prozent. Hält weniger Kollisionsschaden aus als der Schutzpanzer.' },
  anchor: { name: 'Tiefballast', group: 'frame', cost: 7, mass: 3.1, hp: 54, shape: [.85, .32, .88], y: -.26, balance: 2.4, info: 'Sitzt tief und stabilisiert die Karosserie. Die zusätzliche Masse verringert die Beschleunigung.' },
  skid: { name: 'Führungskufe', group: 'frame', cost: 6, mass: .85, hp: 36, shape: [.71, .35, .9], y: -.25, grip: 1.25, info: 'Verringert seitliches Rutschen und verbessert die Spurtreue. Zählt als Strukturbauteil.' },
  wheel: { name: 'Sportrad', group: 'drive', cost: 10, mass: 1.15, hp: 43, shape: [.68, .69, .91], y: -.18, drive: [7.3, 2.5, 8.1, 0], info: 'Schneller Antritt und direkter Grip. Die Achse verläuft quer zur Markierung.' },
  omni: { name: 'Omni-Rolle', group: 'drive', cost: 14, mass: 1.1, hp: 37, shape: [.72, .68, .92], y: -.18, drive: [6.8, 2.7, 4.1, 4.5], info: 'Erlaubt Seitwärtsfahrt mit Umschalt + A/D oder dem Touch-Schalter.' },
  track: { name: 'Kettenlaufwerk', group: 'drive', cost: 16, mass: 2.35, hp: 69, shape: [.76, .68, .95], y: -.18, drive: [5.9, 3.3, 10.1, 0], info: 'Geringere Spitze, dafür viel Grip und kräftige Wendemanöver.' },
  strider: { name: 'Zweibein-Servo', group: 'drive', cost: 17, mass: 1.7, hp: 48, shape: [.75, .70, .83], y: -.16, drive: [6.1, 2.4, 6.4, 0], info: 'Versetzte Schritte lassen den leichteren Laufantrieb beim Beschleunigen wippen.' },
  walker: { name: 'Vierbein-Servo', group: 'drive', cost: 19, mass: 2, hp: 57, shape: [.93, .69, .92], y: -.17, drive: [5.4, 3.1, 7.7, 0], info: 'Der breitere Stand hält den Roboter beim Drehen und in Kollisionen ruhiger.' },
  sprintwheel: { name: 'Sprintrad', group: 'drive', cost: 13, mass: .94, hp: 34, shape: [.61, .69, .9], y: -.18, drive: [9, 2.3, 5.2, 0], info: 'Die höchste Geschwindigkeit auf Geraden. Weniger Kurvengrip und geringere Haltbarkeit als das Sportrad.' },
  rollers: { name: 'Querrollenblock', group: 'drive', cost: 15, mass: 1.2, hp: 42, shape: [.8, .68, .87], y: -.18, drive: [4.6, 2.75, 4.7, 6.4], info: 'Spezialisiert auf schnelle Seitwärtsfahrt. Umschalt + A/D oder der Touch-Schalter aktiviert den Querantrieb.' },
  crawler: { name: 'Segmentraupe', group: 'drive', cost: 18, mass: 2.55, hp: 77, shape: [.83, .67, .97], y: -.18, drive: [4.9, 3.65, 12.2, 0], info: 'Dreht kräftig auf der Stelle und hält auf Rampen die Spur. Am langsamsten auf langen Geraden.' },
  buffer: { name: 'Prallmodul', group: 'action', cost: 10, mass: 1.9, hp: 102, shape: [.93, .50, .92], y: -.015, info: 'Verstärkt den Punkteeffekt schneller Kontakte, wenn diese Stirnseite zuerst trifft.' },
  pulse: { name: 'Impulsspule', group: 'action', cost: 16, mass: 1.6, hp: 100, shape: [.9, .55, .81], y: .045, pulse: { range: 4.65, cone: .58, damage: 12, push: 3.7, cooldown: 2.7 }, info: 'Die Spule sendet einen kurzen Arena-Impuls in Ausrichtung der Spule. Abklingzeit 2,7 Sekunden.' },
  stabilizer: { name: 'Trägheitsmodul', group: 'action', cost: 11, mass: 1.3, hp: 42, shape: [.84, .57, .8], y: .025, brace: { duration: .9, cooldown: 4, balance: 1, absorption: 0 }, info: 'Q bremst die Seitwärtsbewegung und stützt die Balance. Abklingzeit 4 Sekunden.' },
  repulsor: { name: 'Breitstoßmodul', group: 'action', cost: 17, mass: 1.85, hp: 150, shape: [.94, .46, .88], y: 0, pulse: { range: 3.25, cone: .25, damage: 16, push: 5.4, cooldown: 3.4 }, info: 'Das Modul stößt den Gegner im Nahbereich aus einem breiten Winkel zurück. Der Stoß verschiebt stärker und erfasst einen breiteren Bereich als die Impulsspule.' },
  dampener: { name: 'Stoßdämpfer', group: 'action', cost: 14, mass: 1.65, hp: 47, shape: [.91, .55, .85], y: .015, brace: { duration: .8, cooldown: 5, balance: .55, absorption: .45 }, info: 'Q reduziert erlittenen Treffer- und Umgebungsschaden für 0,8 Sekunden um 45 Prozent. Stützt die Balance schwächer als das Trägheitsmodul.' },
  flywheel: { name: 'Boost-Speicher', group: 'action', cost: 12, mass: 1.4, hp: 38, shape: [.9, .45, .8], y: .03, boost: { duration: 1.05, cooldown: 5 }, info: 'Verlängert den Boost auf gut eine Sekunde. Die Abklingzeit steigt auf fünf Sekunden.' },
  light: { name: 'Lichtleiste', group: 'finish', cost: 3, mass: .35, hp: 20, shape: [.85, .29, .75], y: -.065, info: 'Eine beleuchtete Abdeckung mit frei wählbarem Anstrich.' },
  carbon: { name: 'Carbonplatte', group: 'frame', cost: 7, mass: .32, hp: 45, shape: [.92, .19, .92], y: -.08, info: 'Sehr leichte Trägerplatte für große Aufbauten. Spart Masse auf Kosten des Baubudgets.' },
  honeycomb: { name: 'Wabenplatte', group: 'frame', cost: 9, mass: 1.2, hp: 62, impactResistance: .4, shape: [.94, .46, .92], y: -.04, info: 'Die Waben verringern Kollisionsschaden an dieser Platte um 40 Prozent.' },
  thermal: { name: 'Hitzeschild', group: 'frame', cost: 8, mass: 1.05, hp: 56, heatShield: true, shape: [.88, .37, .88], y: -.09, info: 'Fängt in der Foundry die Hitze für den Antrieb ab. Der Schild verliert je Hitzeschub nur 4 LP.' },
  flexjoint: { name: 'Federträger', group: 'frame', cost: 6, mass: .92, hp: 34, balance: 1.25, grip: .75, shape: [.8, .45, .87], y: -.08, info: 'Kombiniert leichte Kippstabilisierung mit zusätzlicher Seitenführung.' },
  outrigger: { name: 'Stützrolle', group: 'frame', cost: 5, mass: .7, hp: 32, balance: 1.6, shape: [.66, .58, .69], y: -.23, info: 'Eine frei rollende Stütze für ausladende Aufbauten. Stabilisiert, zählt aber nicht als Antrieb.' },
  twinwheel: { name: 'Zwillingsrad', group: 'drive', cost: 12, mass: 1.65, hp: 58, shape: [.83, .69, .86], y: -.18, drive: [6.9, 2.45, 13, 0], info: 'Zwei Reifen halten die Spur auch nach engen Kurven. Schwerer als das Sportrad.' },
  driftwheel: { name: 'Driftrad', group: 'drive', cost: 11, mass: .95, hp: 34, shape: [.59, .69, .84], y: -.18, drive: [8.1, 3.35, 2.15, 0], info: 'Die glatte Lauffläche lässt den Roboter in Kurven seitlich gleiten. Lenkt schnell ein.' },
  racetrack: { name: 'Sprintkette', group: 'drive', cost: 17, mass: 1.85, hp: 49, shape: [.62, .68, .94], y: -.18, drive: [7.85, 2.85, 11.6, 0], info: 'Schmale Kette mit hoher Endgeschwindigkeit und weniger Haltbarkeit als das Kettenlaufwerk.' },
  rocktrack: { name: 'Bergraupe', group: 'drive', cost: 19, mass: 2.85, hp: 100, balance: 1.4, shape: [.87, .72, .95], y: -.16, drive: [4.55, 2.65, 16, 0], info: 'Breite, langsame Raupe mit besonders hoher Seitenführung und Kippstabilität auf Rampen.' },
  tripod: { name: 'Dreibein-Servo', group: 'drive', cost: 16, mass: 1.38, hp: 44, shape: [.88, .70, .91], y: -.17, drive: [6.4, 3.85, 7.6, 2.8], info: 'Drei versetzte Beine drehen auf engem Raum und ermöglichen kurze Seitwärtsschritte mit Umschalt + A/D.' },
  hexapod: { name: 'Sechsbein-Servo', group: 'drive', cost: 20, mass: 2.25, hp: 80, balance: 1.85, shape: [.94, .7, .94], y: -.17, drive: [5.8, 3.1, 12, 4.8], info: 'Zwei Gruppen aus je drei Beinen wechseln sich ab. Stabiler Stand und kontrollierte Seitwärtsfahrt.' },
  quickboost: { name: 'Kurzbooster', group: 'action', cost: 9, mass: .75, hp: 31, shape: [.79, .41, .81], y: .01, boost: { duration: .42, cooldown: 2.4, factor: 1.8 }, info: 'Leertaste gibt für 0,42 Sekunden einen kurzen Schub. Nach 2,4 Sekunden erneut bereit.' },
  overdrive: { name: 'Hochlastmotor', group: 'action', cost: 16, mass: 1.8, hp: 57, shape: [.92, .53, .9], y: 0, boost: { duration: .95, cooldown: 6, factor: 2.1 }, info: 'Leertaste erhöht die Zielgeschwindigkeit für 0,95 Sekunden auf das 2,1-Fache. Braucht Anlauf und 6 Sekunden Abklingzeit.' },
  gyro: { name: 'Kreiselheber', group: 'action', cost: 13, mass: 1.24, hp: 50, shape: [.82, .58, .82], y: 0, brace: { duration: 1.35, cooldown: 5.5, balance: 1.55, absorption: 0, lift: true }, info: 'Q hilft einem gekippten Roboter auch im Stand wieder auf die Räder. Stabilisiert für 1,35 Sekunden.' },
  brake: { name: 'Haltebremse', group: 'action', cost: 10, mass: 1, hp: 48, shape: [.85, .42, .78], y: -.06, brace: { duration: .8, cooldown: 3.5, balance: .65, absorption: .12, stop: true }, info: 'Q bremst für 0,8 Sekunden beide Fahrtrichtungen und reduziert Schaden um 12 Prozent. Lenken bleibt möglich.' },
  cooler: { name: 'Kühlgebläse', group: 'action', cost: 14, mass: 1.12, hp: 32, shape: [.84, .39, .84], y: .03, cooling: .15, info: 'Boost, Impuls und Stabilität laden 15 Prozent schneller nach. Ab 50 Prozent Verschleiß halbiert sich der Bonus. Weitere Gebläse dienen als Reserve.' },
  beacon: { name: 'Warnleuchte', group: 'finish', cost: 4, mass: .28, hp: 18, shape: [.53, .48, .53], y: .03, info: 'Die Leuchte wechselt von Türkis auf Rot, sobald der Kern höchstens 30 Prozent Haltbarkeit hat.' },
  vector: { name: 'Vektorrad', group: 'drive', cost: 18, mass: 1.36, hp: 55, shape: [.76, .69, .89], y: -.18, drive: [7.1, 3.45, 8.8, 7.1], info: 'Fährt vorwärts und seitwärts gleich schnell. Für schnelle Richtungswechsel, mit weniger Spitze als das Sportrad.' },
  pivottrack: { name: 'Wendekette', group: 'drive', cost: 17, mass: 1.95, hp: 55, shape: [.75, .68, .82], y: -.18, drive: [5.45, 4.2, 9.2, 0], info: 'Dreht besonders schnell auf der Stelle. Kompakter und leichter als die Segmentraupe, aber weniger robust.' },
  laminate: { name: 'Verbundpanzer', group: 'frame', cost: 13, mass: 2.05, hp: 82, impactResistance: .25, pulseResistance: .25, shape: [.91, .54, .88], y: 0, info: 'Diese Platte nimmt bei Kollisionen und Impulsen jeweils 25 % weniger Schaden.' },
  keel: { name: 'Kielplatte', group: 'frame', cost: 10, mass: 2.65, hp: 68, balance: 1.8, impactResistance: .18, shape: [.88, .37, .9], y: -.23, info: 'Stabilisiert den Bot mit tiefem Schwerpunkt. Die Platte selbst nimmt 18 % weniger Kollisionsschaden.' },
  reverse: { name: 'Rückfahrgetriebe', group: 'action', cost: 8, mass: .68, hp: 36, reverse: .32, shape: [.85, .42, .78], y: -.02, info: 'Erhöht das Zieltempo beim Rückwärtsfahren um 32 %. Hilft, aus engen Situationen herauszufahren.' },
  launch: { name: 'Anfahrhilfe', group: 'action', cost: 10, mass: .87, hp: 34, launch: .35, shape: [.83, .46, .82], y: -.01, info: 'Bis zu 35 % mehr Schub beim Anfahren in beide Richtungen. Der Bonus sinkt mit dem Tempo.' },
  boostcooler: { name: 'Boostkühler', group: 'action', cost: 10, mass: .8, hp: 29, boostCooling: .3, shape: [.8, .41, .79], y: .01, info: 'Lädt nur den Boost 30 % schneller nach. Es zählt der stärkste Kühlbonus.' },
  bracecooler: { name: 'Stützkühler', group: 'action', cost: 9, mass: .72, hp: 33, braceCooling: .35, shape: [.78, .43, .84], y: .02, info: 'Lädt die Stabilitätsfunktion 35 % schneller nach. Benötigt ein aktives Stabilitätsmodul. Es zählt der stärkste Kühlbonus.' },
  fin: { name: 'Heckflosse', group: 'finish', cost: 3, mass: .23, hp: 15, shape: [.78, .45, .85], y: .02, info: 'Leichte Doppelflosse mit farbigen Seitenflächen zur Orientierung in der Arena.' },
};

// Shared upgrade stats: workshop, career and simulation use identical values.
export const partHealth = (type, level = 0) => Math.round(PARTS[type].hp * (1 + level * (type === 'core' ? .13 : .22)));
export const driveUpgrade = (level = 0) => 1 + level * .09;
export const actionUpgrade = (level = 0) => 1 + level * .14;

export const CORE = { type: 'core', x: 0, z: 0, level: 0, turn: 0, paint: PAINTS[0] };
export const cellKey = ({ x, z, level }) => `${x}:${z}:${level}`;
export const turnOf = value => ((value % 4) + 4) % 4;
// Abstract condition modifiers used by the game simulation and its HUD.
export function moduleFunction(state, capability='drive') {
  if(state.hp==null||!state.maxHp)return 1;
  if(state.hp<=0)return 0;
  const r=state.hp/state.maxHp;
  if(r>.75)return 1;
  if(capability==='action')return r>.5?.85:r>.25?.66:.35;
  if(capability==='drive')return r>.5?.85:r>.25?.5:.2;
  return r>.5?1:r>.25?.5:.25;
}
export function moduleFault(state) {
  if(state.detached)return 'Verbindung getrennt';
  if(state.hp<=0)return 'Ausgefallen';
  const spec=PARTS[state.part.type],r=state.hp/state.maxHp;
  if(r>.75||state.part.type==='core')return '';
  const label=spec.drive?'Antriebsleistung':spec.pulse?'Modulleistung':spec.boost?'Boost-Leistung':spec.brace?'Stabilisierung':spec.cooling||spec.boostCooling||spec.braceCooling?'Kühlleistung':null;
  if(!label)return '';
  const capability=spec.drive?'drive':spec.pulse?'action':'support';
  return label+' '+Math.round(moduleFunction(state,capability)*100)+' %';
}
export const liveModule = (modules, capability) => modules.find(({ part, hp }) => hp > 0 && PARTS[part.type][capability]);
export const ACTION_TYPES = Object.keys(PARTS).filter(type => PARTS[type].pulse);

export function actionTypes(parts) {
  return [...new Set(parts.filter(part => PARTS[part.type].pulse).map(part => part.type))];
}

export function selectedAction(robot, next = false) {
  const { modules, actionIndex = 0 } = robot;
  for (let i = 0; i < modules.length; i++) {
    const state = modules[(actionIndex + i + Number(next)) % modules.length];
    if (state.hp > 0 && PARTS[state.part.type].pulse) return state;
  }
}
export const canStrafe = modules => modules.some(({ part, hp }) => hp > 0 && PARTS[part.type].drive?.[3] > 0);
const makePart = (type, x, z, paint = PAINTS[0], turn = 0, level = 0) => ({ type, x, z, level, turn, paint });

export function starter() {
  return [
    { ...CORE },
    makePart('wheel', -1, 0), makePart('wheel', 1, 0),
    makePart('buffer', 0, 1), makePart('deck', 0, -1, PAINTS[1]),
    makePart('pulse', 0, 0, PAINTS[0], 0, 1),
    makePart('stabilizer', 0, -1, PAINTS[1], 0, 1),
  ];
}

export function rival() {
  return [
    { ...CORE, paint: '#4988a0' },
    makePart('track', -1, 0, '#4988a0'), makePart('track', 1, 0, '#4988a0'),
    makePart('armor', 0, -1, '#5d7280', 2), makePart('buffer', 0, 1, '#4988a0'),
    makePart('pulse', 0, 0, '#68aabb', 0, 1),
  ];
}

export const SHELLS = { sprint: 'Sprint', bastion: 'Bastion', turbine: 'Turbine', open: 'Offen' };

export const SHELL_BONUS = {
  sprint: { speed: 1.08, label: '+8 % Tempo' },
  bastion: { core: 1.12, label: '+12 % Kern-HP' },
  turbine: { duration: 1.12, label: '+12 % Boostdauer' },
  open: { turn: 1.10, label: '+10 % Drehtempo' },
};

export function shellOf(parts) {
  const choice = parts[0]?.shell;
  if (typeof choice === 'string' && Object.hasOwn(SHELLS, choice)) return choice;
  const primary = parts.find(part => PARTS[part.type]?.pulse)?.type;
  if (primary === 'punch' && parts.some(part => part.type === 'twins')) {
    return parts.filter(part => part.type === 'punch').length > 1 ? 'turbine' : 'bastion';
  }
  if (['claw', 'twins', 'pulse'].includes(primary)) return 'turbine';
  if (['pendulum', 'drum', 'repulsor'].includes(primary)) return 'bastion';
  return 'sprint';
}

export function withShell(parts, shell) {
  if (typeof shell !== 'string' || !Object.hasOwn(SHELLS, shell)) return parts;
  return parts.map(part => part.type === 'core' ? { ...part, shell } : part);
}

export const SERIES = {
  claw: { name: 'Krake', paint: '#078583', accent: '#55ffe1', drive: 'wheel', rear: 'wedge', rival: 'punch' },
  punch: { name: 'Rocco', paint: '#ffc21c', accent: '#f72439', drive: 'wheel', front: 'wedge', rival: 'pendulum' },
  pendulum: { name: 'Atlas', paint: '#353f67', accent: '#ffac22', drive: 'wheel', front: 'wedge', rear: 'wedge', rival: 'twins' },
  twins: { name: 'Vega', paint: '#719710', accent: '#daff36', drive: 'driftwheel', rear: 'wedge', rival: 'claw' },
  drum: { name: 'Vulcan', paint: '#ef5024', accent: '#ffd259', drive: 'wheel', front: 'wedge', rear: 'wedge', rival: 'spiral' },
  spiral: { name: 'Ion', paint: '#1462df', accent: '#53eeef', drive: 'wheel', rear: 'wedge', rival: 'vault' },
  vault: { name: 'Komet', paint: '#8723b9', accent: '#eeff6b', drive: 'driftwheel', front: 'wedge', rival: 'drum' },
  tandem: { name: 'Tandem', paint: '#e8e4d8', accent: '#eb4528', drive: 'wheel', rival: 'claw',
    label: 'Boxfaust + Duo', info: 'Boxfaust und Duo lassen sich einzeln oder gleichzeitig aktivieren. Beide laden unabhängig voneinander nach.' },
  trio: { name: 'Trio', paint: '#802bb0', accent: '#ffac22', drive: 'wheel', rival: 'tandem',
    label: '2 × Boxfaust + Duo', info: 'Beide Boxfäuste starten mit einer Taste. Das Duo in der Mitte kannst du gleichzeitig oder später dazuschalten.' },
};

export function arenaBuild(type) {
  const { name, paint, accent, drive, front, rear } = SERIES[type];
  const parts = [{ ...CORE, paint }];
  if (type === 'trio') {
    parts.push(makePart('punch', -1, 1, accent), makePart('punch', 1, 1, accent), makePart('twins', 0, 1, '#1cbac7'));
  } else {
    parts.push(makePart(type === 'tandem' ? 'punch' : type, 0, 1, accent), makePart('stabilizer', 0, -1, paint));
  }
  if (type === 'tandem') parts.push(makePart('twins', -1, 1, '#1cbac7'), makePart('wedge', 1, 1, paint));
  for (const x of [-1, 1]) {
    parts.push(makePart(drive, x, 0, paint));
    if (front) parts.push(makePart(front, x, 1, paint));
    if (rear) parts.push(makePart(rear, x, -1, type === 'spiral' ? accent : paint, 2));
    if (type === 'claw') parts.push(makePart('fin', x, -1, accent, 2, 1));
  }
  if (type === 'vault') parts.push(makePart('fin', 0, -1, accent, 0, 1));
  if (type === 'punch') parts.push(makePart('quickboost', 0, -1, accent, 0, 1));
  if (type === 'twins') parts.push(makePart('fin', 0, -1, paint, 0, 1));
  return { name, parts };
}

export function inside({ x, z, level }) {
  return Number.isInteger(x) && Number.isInteger(z) && Math.abs(x) <= GRID && Math.abs(z) <= GRID && (level === 0 || level === 1);
}

export function neighbours({ x, z, level }) {
  return [
    { x: x + 1, z, level }, { x: x - 1, z, level },
    { x, z: z + 1, level }, { x, z: z - 1, level }, { x, z, level: 1 - level },
  ];
}

export function connected(parts) {
  const keys = new Set(parts.map(cellKey));
  const stack = [CORE];
  const visited = new Set([cellKey(CORE)]);
  while (stack.length) {
    for (const cell of neighbours(stack.pop())) {
      const key = cellKey(cell);
      if (!keys.has(key) || visited.has(key)) continue;
      visited.add(key);
      stack.push(cell);
    }
  }
  return visited;
}

// Arcade handling estimates shared by the editor and every match host.
const limitStat=(n,a,b)=>Math.max(a,Math.min(b,n));
export function constructionStats(modules) {
  let mass=0,mx=0,my=0,mz=0,drive=0,left=0,right=0,front=0,rear=0,support=0,turnSum=0;
  let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
  for(const entry of modules){
    const part=entry.part??entry,spec=PARTS[part.type];
    if(!spec||entry.hp===0)continue;
    const health=moduleFunction(entry,spec.drive?'drive':'support');
    const m=spec.mass,x=part.x*CELL,z=part.z*CELL;
    mass+=m;mx+=m*x;my+=m*(part.level*DECK+spec.y);mz+=m*z;
    if(!part.level&&(spec.drive||part.type==='outrigger'||part.type==='skid')){
      const hx=spec.shape[part.turn%2?2:0]/2,hz=spec.shape[part.turn%2?0:2]/2;
      minX=Math.min(minX,x-hx);maxX=Math.max(maxX,x+hx);
      minZ=Math.min(minZ,z-hz);maxZ=Math.max(maxZ,z+hz);
      support+=health;
    }
    if(!spec.drive)continue;
    const power=health*(part.turn%2?Math.max(.15,spec.drive[3]/spec.drive[0]):1);
    drive+=power;turnSum+=spec.drive[1]*health;
    left+=power*(part.x<0?1:part.x===0?.5:0);
    right+=power*(part.x>0?1:part.x===0?.5:0);
    front+=power*(part.z>0?1:part.z===0?.5:0);
    rear+=power*(part.z<0?1:part.z===0?.5:0);
  }
  const center={x:mx/(mass||1),y:my/(mass||1),z:mz/(mass||1)};
  const sideImbalance=drive?(right-left)/drive:0;
  const axleImbalance=drive?(front-rear)/drive:0;
  const marginX=support?Math.min(maxX-center.x,center.x-minX):0;
  const marginZ=support?Math.min(maxZ-center.z,center.z-minZ):0;
  const height=Math.max(.35,center.y+.55);
  const stability=limitStat((Math.max(0,marginX)*.6+Math.max(0,marginZ)*.4)/height,0,2);
  const load=mass/Math.max(.5,drive);
  const acceleration=limitStat(1.12-(load-4)*.06,.48,1.15);
  const steering=limitStat(1.04-Math.abs(sideImbalance)*.40-Math.abs(axleImbalance)*.12,.55,1.04);
  const traction=limitStat(.90+stability*.09-Math.abs(sideImbalance)*.22,.55,1.08);
  const drift=limitStat(sideImbalance*.65+center.x*.16,-.8,.8);
  const style=!drive?'Ohne Antrieb':load<4.2?'Leichtbau':load>7?'Schwerbau':Math.abs(sideImbalance)>.35?'Asymmetrisch':'Allrounder';
  return {mass,center,drive,load,sideImbalance,axleImbalance,marginX,marginZ,stability,acceleration,steering,traction,drift,style,turnSum};
}

export function validate(parts, budget = BUDGET) {
  const links = connected(parts);
  const loose = parts.filter(part => !links.has(cellKey(part)));
  const total = parts.reduce((sum, part) => sum + PARTS[part.type].cost, 0);
  const weight = parts.reduce((sum, part) => sum + PARTS[part.type].mass, 0);
  const driveCount = parts.filter(part => PARTS[part.type].drive && links.has(cellKey(part))).length;
  const issues = [];
  if (total > budget) issues.push('Das Baubudget ist überschritten.');
  if (loose.length) issues.push('Verbinde alle Module mit dem Kern.');
  if (driveCount < 2) issues.push('Mindestens zwei verbundene Antriebsmodule erforderlich.');
  return { total, weight, driveCount, loose, issues };
}

export function mount(parts, additions) {
  if (!additions.length) return { error: 'Wähle ein freies Rasterfeld.' };
  const occupied = new Set(parts.map(cellKey));
  for (const part of additions) {
    const key = cellKey(part);
    if (!inside(part) || occupied.has(key) || part.type === 'core') return { error: 'Das Rasterfeld ist belegt oder liegt außerhalb des Baufelds.' };
    if (part.level > 0 && PARTS[part.type].drive) return { error: 'Antriebe gehören auf die untere Ebene.' };
    occupied.add(key);
  }
  const next = [...parts, ...additions];
  const links = connected(next);
  if (additions.some(part => !links.has(cellKey(part)))) return { error: 'Befestige das Modul an einem verbundenen Steckplatz.' };
  return { parts: next };
}

export function reflected(part) {
  return { ...part, x: -part.x, turn: turnOf(-part.turn) };
}

export function turnGroup(parts, anchor, direction) {
  const turn = turnOf(direction);
  return parts.map(part => {
    let x = part.x - anchor.x;
    let z = part.z - anchor.z;
    for (let step = 0; step < turn; step++) [x, z] = [z, -x];
    return { ...part, x: x + anchor.x, z: z + anchor.z, turn: turnOf(part.turn + direction) };
  });
}

export function normalizeParts(raw) {
  const parts = [{ ...CORE }];
  const seen = new Set([cellKey(CORE)]);
  if (!Array.isArray(raw)) return parts;
  for (const part of raw) {
    if (!part || typeof part.type !== 'string' || !Object.hasOwn(PARTS, part.type) || !inside(part)) continue;
    const paint = isPaint(part.paint) ? part.paint : PAINTS[0];
    const turn = Number.isInteger(part.turn) ? turnOf(part.turn) : 0;
    if (part.type === 'core' && cellKey(part) === cellKey(CORE)) {
      parts[0] = { ...CORE, paint };
      if (isPaint(part.accent)) parts[0].accent = part.accent;
      if (isPattern(part.pattern)) parts[0].pattern = part.pattern;
      if (typeof part.shell === 'string' && Object.hasOwn(SHELLS, part.shell)) parts[0].shell = part.shell;
    }
    if (part.type === 'core' || seen.has(cellKey(part)) || (part.level > 0 && PARTS[part.type].drive)) continue;
    parts.push({ type: part.type, x: part.x, z: part.z, level: part.level, paint, turn });
    seen.add(cellKey(part));
  }
  return parts;
}

export function replaceHistory(history, parts) {
  return { past: [...history.past.slice(-49), history.parts], parts, future: [] };
}

export function stepHistory(history, back) {
  const { past, parts, future } = history;
  if (back && past.length) return { past: past.slice(0, -1), parts: past.at(-1), future: [parts, ...future] };
  if (!back && future.length) return { past: [...past, parts], parts: future[0], future: future.slice(1) };
  return history;
}
