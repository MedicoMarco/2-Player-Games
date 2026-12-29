import { CORE, PARTS, PAINTS, SERIES, validate, arenaBuild } from './workshop.js';
import { ALL_ARENAS as VENUES, LEAGUE_TRACKS } from './venues.js';

const STARTER_PARTS = ['core', 'deck', 'wheel', 'buffer', 'pulse', 'stabilizer', 'light', 'lightframe', 'skid',
  'outrigger', 'driftwheel', 'quickboost', 'fin', 'wedge'];
const BAY_OPTIONS = [3, 6, 12];
const CREDIT_CAP = 1_000_000;
const MAX_RANK = 2;
const FIRST_WINS_FOR_FINAL = 11;
const LEGACY_QUALIFIERS = 4;
const MAX_RESULTS = 96;

export const LESSONS = [
  { title: 'Ein Modul montieren', text: 'Wähle ein Bauteil und setze es auf einen freien, verbundenen Steckplatz.', mode: 'workshop' },
  { title: 'Die erste Probefahrt', text: 'Fahre auf dem Testgelände ein Stück vorwärts oder rückwärts.', mode: 'practice' },
  { title: 'Eine Arenafunktion auslösen', text: 'Setze eine Aktion auf dem Testgelände ein. Boost funktioniert mit jedem fahrbereiten Roboter.', mode: 'practice' },
  { title: 'Ein Ligaduell absolvieren', text: 'Starte das erste Duell in der Einsteigerliga und spiele das Duell bis zur Wertung.', mode: 'career' },
];

export const RESEARCH = [
  { id: 'armor', name: 'Verbundschutz', type: 'armor', points: 2, requires: [] },
  { id: 'omni', name: 'Seitwärtsantrieb', type: 'omni', points: 3, requires: [] },
  { id: 'track', name: 'Geländetraktion', type: 'track', points: 4, requires: ['armor'] },
  { id: 'strider', name: 'Schrittsteuerung', type: 'strider', points: 4, requires: ['omni'] },
  { id: 'walker', name: 'Synchronlauf', type: 'walker', points: 6, requires: ['track', 'strider'] },
  { id: 'service', name: 'Werkstoffkunde', points: 3, requires: ['armor'], info: 'Schaltet Stufe II für vorhandene Bauteile frei.' },
  { id: 'precision', name: 'Präzisionsfertigung', points: 6, requires: ['service'], info: 'Schaltet Stufe III frei. Stufe II bleibt Voraussetzung.' },
  { id: 'ceramic', name: 'Impulsschutz', type: 'ceramic', points: 3, requires: ['armor'] },
  { id: 'anchor', name: 'Tiefer Schwerpunkt', type: 'anchor', points: 2, requires: [] },
  { id: 'sprintwheel', name: 'Sprintübersetzung', type: 'sprintwheel', points: 3, requires: [] },
  { id: 'rollers', name: 'Querantrieb', type: 'rollers', points: 4, requires: ['omni'] },
  { id: 'crawler', name: 'Segmentlaufwerk', type: 'crawler', points: 5, requires: ['track'] },
  { id: 'repulsor', name: 'Breitstoß', type: 'repulsor', points: 4, requires: ['anchor'] },
  { id: 'dampener', name: 'Trefferabsorption', type: 'dampener', points: 4, requires: ['armor'] },
  { id: 'flywheel', name: 'Boost-Speicherung', type: 'flywheel', points: 4, requires: ['sprintwheel'] },
  ...[
    ['twinwheel', 'Doppelbereifung', 2, []],
    ['honeycomb', 'Wabenstruktur', 3, ['armor']],
    ['thermal', 'Wärmeisolierung', 2, []],
    ['carbon', 'Kohlefaserbau', 3, ['honeycomb']],
    ['flexjoint', 'Federung', 3, ['anchor']],
    ['racetrack', 'Leichtlaufketten', 4, ['track', 'sprintwheel']],
    ['rocktrack', 'Geländeuntersetzung', 5, ['track', 'flexjoint']],
    ['tripod', 'Dreipunktgang', 4, ['strider']],
    ['hexapod', 'Wechselgang', 6, ['walker', 'tripod']],
    ['overdrive', 'Hochlastbetrieb', 5, ['flywheel']],
    ['gyro', 'Aufrichthilfe', 4, ['flexjoint']],
    ['brake', 'Bremsregelung', 3, ['twinwheel']],
    ['cooler', 'Aktivkühlung', 5, ['thermal', 'service']],
    ['punch', 'Boxfaust', 2, []],
    ['spikepad', 'Stoßplatte', 3, ['armor']],
    ['flame', 'Flammenwerfer', 5, ['thermal']],
    ['vault', 'Heber', 3, []],
    ['drum', 'Trommel', 4, []],
    ['claw', 'Greifer', 4, ['vault']],
    ['spiral', 'Spirale', 5, ['drum']],
    ['pendulum', 'Pendel', 5, ['punch']],
    ['twins', 'Doppelantrieb', 6, ['spiral']],
    ['beacon', 'Kernüberwachung', 1, []],
    ['reverse', 'Rückfahrgetriebe', 2, []],
    ['keel', 'Kielplatte', 3, ['anchor']],
    ['launch', 'Anfahrhilfe', 3, ['reverse']],
    ['boostcooler', 'Boostkühler', 3, ['thermal']],
    ['laminate', 'Verbundpanzer', 4, ['honeycomb','ceramic']],
    ['pivottrack', 'Wendekette', 4, ['track']],
    ['vector', 'Vektorrad', 5, ['rollers']],
    ['bracecooler', 'Stützkühler', 4, ['thermal','dampener']],
  ].map(([type, name, points, requires]) => ({
    id: type, type, name, points, requires,
  })),
];

const TECH = new Map(RESEARCH.map(item => [item.id, item]));

// Zero-based win milestones. The last slot is the final.
export const BLUEPRINTS = [
  {0:['armor','beacon'], 1:['omni','punch'], 2:['anchor'], 3:['sprintwheel'], 5:['reverse'], 6:['vault'], 11:['service','twinwheel','drum']},
  {0:['track'], 1:['thermal'], 2:['honeycomb','spikepad'], 3:['strider'], 4:['keel'], 6:['claw'], 8:['launch'], 9:['boostcooler'], 11:['rollers','ceramic']},
  {0:['brake'], 1:['flexjoint'], 2:['flywheel'], 3:['dampener'], 5:['laminate'], 6:['spiral'], 8:['pivottrack'], 11:['walker','crawler']},
  {0:['tripod'], 1:['carbon'], 2:['racetrack'], 3:['repulsor'], 5:['vector','flame'], 6:['pendulum'], 8:['bracecooler'], 11:['precision']},
  {0:['cooler'], 1:['gyro'], 2:['rocktrack'], 3:['overdrive'], 6:['twins'], 11:['hexapod']},
];
const gates = new Map();
BLUEPRINTS.forEach((row, tier) => Object.entries(row).forEach(([key, ids]) => {
  const step = Number(key);
  for (const id of ids) gates.set(id, { tier, step });
}));

export function moduleName(item) {
  return item.type ? PARTS[item.type].name : item.name;
}

export function blueprint(career, id) {
  const { tier, step } = gates.get(id);
  const status = leagueStatus(career, tier);
  const final = step === FIRST_WINS_FOR_FINAL;
  const unlocked = career.research.includes(id) || status.reached && (status.completed || (!final && status.wins > step));
  const condition = final ? 'Finalsieg' : (step + 1) + '. Sieg';
  return { tier, step, final, unlocked, label: LEAGUES[tier].name + ' · ' + condition };
}

export function nextBlueprints(career, tier) {
  const status = leagueStatus(career, tier);
  if (!status.open || status.completed) return [];
  return (BLUEPRINTS[tier][status.wins] ?? []).map(id => TECH.get(id));
}
// Every career opponent has an individual, deterministic game-editor loadout.
// First two entries are drives; the third is always an active arena module.
// The order follows the existing opponent IDs so no save migration is needed.
// Fixed slot groups for the fictional editor, in recipe order.
// Each of the 60 recipes is authored individually. No random modules,
// budget-filler pass or asymmetric expansion is applied.
const CAREER_SLOTS = [[[-1,0,0],[1,0,0]],[[-1,-1,0],[1,-1,0]],[[-1,1,0],[1,1,0]],[[0,1,0]],[[0,-1,0]],[[0,0,1]],[[0,1,1]],[[0,-1,1]],[[-2,0,0],[2,0,0]],[[-1,1,0],[1,1,0]],[[-1,-1,0],[1,-1,0]],[[-1,0,1],[1,0,1]],[[0,-2,0]],[[-2,1,0],[2,1,0]],[[-2,-1,0],[2,-1,0]]];
const CAREER_LOADOUTS = [
  [ // Einsteiger
    "wheel - - pulse deck stabilizer - - - armor - - fin",
    "wheel - - punch armor stabilizer - - - honeycomb",
    "driftwheel - - pulse skid quickboost - - - honeycomb - - fin",
    "twinwheel - - vault anchor stabilizer - - - skid - - beacon",
    "sprintwheel - - punch deck quickboost - - - armor - - light",
    "twinwheel - - pulse armor stabilizer - - - outrigger - - beacon",
    "omni - - pulse lightframe stabilizer - - - wedge - - fin",
    "sprintwheel - - punch reverse quickboost - - - skid - - light",
    "wheel wheel - vault deck - - - - skid - - light",
    "omni - - pulse anchor stabilizer - - - lightframe",
    "wheel - - pulse armor buffer - - - armor",
    "track - - drum anchor stabilizer - - - wedge",
  ],
  [ // Regional
    "sprintwheel sprintwheel - drum deck quickboost pulse boostcooler - lightframe",
    "omni omni - drum carbon pulse - - carbon wedge",
    "track track - punch keel stabilizer - - - armor",
    "twinwheel twinwheel - claw reverse pulse - brake - honeycomb",
    "track track - vault anchor stabilizer pulse - - wedge",
    "strider strider - pulse thermal boostcooler - - - honeycomb",
    "twinwheel twinwheel - claw armor pulse - - - spikepad - - deck",
    "rollers rollers - pulse reverse stabilizer drum - - lightframe",
    "strider strider - drum armor pulse - - - wedge",
    "track track - drum thermal pulse - reverse - wedge",
    "omni omni - claw ceramic pulse - stabilizer - lightframe",
    "track track - drum keel gyro - reverse - wedge",
  ],
  [ // Profi
    "track track - spiral keel pulse - gyro laminate armor",
    "omni omni - claw ceramic pulse repulsor launch armor armor",
    "tripod tripod - drum carbon spiral pulse flexjoint honeycomb honeycomb",
    "racetrack racetrack - spiral thermal pulse - boostcooler laminate armor",
    "sprintwheel sprintwheel - spiral carbon pulse repulsor flywheel honeycomb ceramic",
    "crawler crawler - claw anchor repulsor pulse - armor armor",
    "walker walker - repulsor flexjoint pulse - gyro laminate wedge",
    "pivottrack pivottrack - drum laminate pulse - brake ceramic honeycomb",
    "rollers rollers - spiral ceramic pulse - dampener laminate armor",
    "tripod tripod - pendulum carbon pulse - launch laminate honeycomb",
    "crawler crawler - repulsor armor drum - dampener laminate wedge",
    "walker walker - spiral armor pulse - gyro ceramic wedge",
  ],
  [ // Elite
    "tripod tripod - spiral keel pulse repulsor gyro laminate honeycomb - armor armor",
    "racetrack racetrack - pendulum carbon spiral pulse quickboost laminate honeycomb - laminate carbon",
    "walker walker - flame laminate repulsor pulse dampener armor honeycomb - laminate deck",
    "vector vector - repulsor flexjoint pulse spiral gyro laminate wedge - laminate armor wedge",
    "rollers vector - spiral carbon claw pulse cooler laminate honeycomb - laminate armor",
    "pivottrack pivottrack - pendulum armor flame pulse brake laminate honeycomb - laminate armor",
    "omni vector - twins honeycomb launch pulse gyro laminate armor - laminate armor wedge",
    "rocktrack rocktrack - drum thermal overdrive repulsor gyro laminate wedge - laminate armor",
    "pivottrack pivottrack - flame armor pulse repulsor dampener laminate honeycomb - laminate carbon",
    "tripod tripod - pendulum carbon spiral pulse gyro laminate armor - laminate armor",
    "racetrack racetrack - flame armor spiral pulse cooler laminate wedge - laminate armor wedge",
    "rocktrack rocktrack - pendulum laminate repulsor pulse gyro armor wedge - laminate ceramic",
  ],
  [ // Meister
    "vector vector vector twins carbon spiral repulsor gyro laminate - - armor deck laminate laminate",
    "rocktrack rocktrack rocktrack spiral laminate pulse repulsor gyro laminate - - honeycomb armor laminate lightframe",
    "hexapod hexapod hexapod claw bracecooler pendulum repulsor gyro laminate - - honeycomb armor laminate wedge",
    "vector vector vector pendulum cooler flame repulsor gyro laminate - - armor armor laminate carbon",
    "walker hexapod hexapod twins keel dampener spiral gyro laminate - - armor armor laminate lightframe",
    "hexapod hexapod hexapod repulsor thermal overdrive spiral gyro laminate - - armor armor laminate wedge",
    "pivottrack pivottrack pivottrack twins laminate flame repulsor gyro laminate - - honeycomb deck laminate laminate",
    "tripod vector vector spiral gyro repulsor pulse cooler laminate - - armor - laminate laminate",
    "crawler rocktrack rocktrack pendulum bracecooler flame repulsor gyro laminate - - armor armor laminate carbon",
    "vector vector vector twins cooler spiral pulse gyro laminate - - armor armor laminate carbon",
    "racetrack racetrack racetrack twins overdrive pendulum repulsor gyro laminate - - armor - laminate laminate",
    "hexapod hexapod hexapod twins laminate repulsor spiral gyro laminate - - armor laminate laminate -",
  ],
];
const PRACTICE_LOADOUTS = ["wheel - - pulse deck stabilizer","driftwheel - - punch skid quickboost","twinwheel - - vault armor stabilizer","omni - - pulse lightframe skid","sprintwheel - - punch deck reverse","wheel - - drum armor anchor","track - - claw deck skid","wheel - - pulse armor quickboost"];

const STYLES = {
  pressure: { label: 'Druckfahrer', turn: 1.65, throttle: .90, attack: 4.0, boost: true, reverse: .48, orbit: 0 },
  counter: { label: 'Konterfahrer', turn: 1.60, throttle: .78, attack: 4.2, boost: false, reverse: .88, orbit: 0 },
  sprint: { label: 'Sprintchassis', turn: 1.82, throttle: 1, attack: 3.65, boost: true, reverse: .40, orbit: 0 },
  circle: { label: 'Flankenfahrer', turn: 1.8, throttle: .88, attack: 4.05, boost: true, reverse: .38, orbit: .54 },
  zone: { label: 'Zonenspezialist', turn: 1.75, throttle: .84, attack: 4.45, boost: false, reverse: .75, orbit: .2 },
  tank: { label: 'Standfestes Chassis', turn: 1.54, throttle: .84, attack: 3.8, boost: true, reverse: .53, orbit: .09 },
};

// Each opponent chooses an explicit frame, drive pair, behavior and venue.
const LEAGUE_ROWS = [
  ['Einsteigerliga', 75, [
    ['Glut',0,0,'pressure','forge'], ['Roller',0,2,'counter','forge'], ['Kupferfink',1,4,'circle','foundry'],
    ['Schotter',6,3,'tank','forge'], ['Funke',0,6,'sprint','foundry'], ['Klinke',0,1,'counter','rail'],
    ['Offset',3,4,'circle','rail'], ['Kiesel',1,10,'sprint','forge'], ['Schnapp',2,3,'pressure','foundry'],
    ['Flanke',3,8,'zone','rail'], ['Scharnier',6,11,'tank','forge'], ['Anker',2,7,'counter','foundry'],
  ]],
  ['Regionalliga', 120, [
    ['Schwalbe',1,0,'sprint','rail'], ['Rotor',3,1,'circle','dome'], ['Gleisbock',2,6,'tank','rail'],
    ['Blitzkeil',0,7,'pressure','foundry'], ['Haltepunkt',6,5,'counter','dome'], ['Feldspat',5,4,'zone','yard'],
    ['Schieber',1,9,'counter','rail'], ['Spurwechsel',3,11,'zone','dome'], ['Stapel',4,3,'pressure','yard'],
    ['Sichel',9,10,'circle','foundry'], ['Pendel',7,8,'tank','rail'], ['Schwelle',6,1,'counter','rail'],
  ]],
  ['Profiliga', 165, [
    ['Relay',3,2,'zone','dome'], ['Driftkeil',1,8,'circle','yard'], ['Stahlfeder',4,10,'sprint','yard'],
    ['Ofenkrone',2,5,'pressure','foundry'], ['Falke',4,7,'sprint','rail'], ['Terrasse',7,3,'tank','yard'],
    ['Kreiswerk',8,6,'circle','dome'], ['Bastei',5,11,'tank','forge'], ['Rückstrom',9,5,'counter','foundry'],
    ['Schrittmacher',4,0,'circle','yard'], ['Gegenlauf',10,1,'counter','rail'], ['Kobalt',5,9,'tank','yard'],
  ]],
  ['Eliteliga', 220, [
    ['Brückenkopf',7,7,'zone','dome'], ['Messerkante',4,2,'sprint','rail'], ['Schiefer',5,10,'tank','yard'],
    ['Quarz',8,5,'circle','dome'], ['Versatz',9,1,'counter','championship'], ['Nachtzug',10,4,'pressure','rail'],
    ['Neonband',3,10,'sprint','dome'], ['Basalt',11,0,'tank','foundry'], ['Konsol',7,6,'counter','yard'],
    ['Meridian',8,9,'zone','dome'], ['Hartschaum',5,5,'pressure','foundry'], ['Taktgeber',9,11,'zone','dome'],
  ]],
  ['Meisterliga', 280, [
    ['Perihel',11,4,'circle','championship'], ['Abspann',10,3,'tank','rail'], ['Nadelöhr',8,7,'sprint','championship'],
    ['Gleichlauf',9,2,'counter','yard'], ['Randwache',7,11,'tank','championship'], ['Zenit',5,0,'pressure','foundry'],
    ['Versiegelung',10,5,'counter','dome'], ['Lotlinie',4,11,'zone','yard'], ['Tiefzug',2,9,'pressure','rail'],
    ['Spektral',8,8,'circle','dome'], ['Lastwerk',11,10,'pressure','championship'], ['Furnace Prime',5,7,'tank','championship'],
  ]],
];

const PALETTE = ['#d02b62','#13b6ab','#d6ae44','#8553d6','#dc4a36','#30bda1','#377be5','#ddedf2','#7238c1','#e95d30','#c4bc32','#1976af'];
export const LEAGUES = LEAGUE_ROWS.map(([name, budget, row], tier) => ({
  id: tier, name, budget,
  opponents: row.map(([title, drive, kit, style, venue], index) => ({
    id: `${tier + 1}-${index + 1}`, tier, name: title, style, kit, drive,
    venue: index === 0 || index === row.length - 1 ? LEAGUE_TRACKS[tier].id : venue,
    boss: index === row.length - 1, paint: PALETTE[(index + tier * 3) % PALETTE.length],
  })),
}));
export const OPPONENTS = LEAGUES.flatMap(league => league.opponents);
const opponentMap = new Map(OPPONENTS.map(bot => [bot.id, bot]));
const CIRCUITS = [
  { rival: '1-3', venues: 2, style: 'counter', title: 'Funkenfänger', color: '#67faff' },
  { rival: '2-4', venues: 3, style: 'zone', title: 'Sturmspitze', color: '#63ffc1' },
  { rival: '3-2', venues: 3, style: 'tank', title: 'Stahllegende', color: '#ceb2ff' },
  { rival: '4-5', venues: 4, style: 'sprint', title: 'Neonstar', color: '#ff9fd0' },
  { rival: '5-6', venues: 5, style: 'pressure', title: 'Forge-Champion', color: '#ffe36b' },
];

export function leagueTitle(tier) {
  const { title, color } = CIRCUITS[tier];
  return { title, color };
}

const SHOWDOWNS = [
  { name: 'Polarlicht', series: 'spiral', shell: 'sprint', paint: '#2469ca', venue: 'rail', style: 'sprint' },
  { name: 'Jade', series: 'vault', shell: 'bastion', paint: '#10584e', venue: 'dome', style: 'zone' },
  { name: 'Amethyst', series: 'twins', shell: 'turbine', paint: '#651bc3', venue: 'foundry', style: 'counter' },
  { name: 'Kometenstaub', series: 'claw', shell: 'open', paint: '#9e1a61', venue: 'yard', style: 'circle' },
  { name: 'Sonnenkrone', series: 'tandem', shell: 'bastion', paint: '#333452', venue: 'championship', style: 'tank' },
];

export function rivalEvent(career, bot) {
  if (bot.id !== CIRCUITS[bot.tier].rival || !career.rivals[bot.tier].victories) return null;
  return SHOWDOWNS[bot.tier];
}

export function rivalDesign(career, tier) {
  if (!career.claimed.includes(tier + '-rival')) return null;
  const { name, series, shell, paint } = SHOWDOWNS[tier];
  const accent = CIRCUITS[tier].color;
  const parts = arenaBuild(series).parts.map(part => ({ ...part, paint: part.x || part.level ? accent : paint }));
  parts[0].shell = shell;
  if (!parts.some(p => p.level && p.x === 0 && p.z === -1)) {
    parts.push({ type: 'fin', paint: accent, turn: 0, x: 0, z: -1, level: 1 });
  }
  return { name, parts };
}

function restoreRivals(raw, history, wins) {
  return CIRCUITS.map(({ rival }, tier) => {
    const saved = raw?.[tier];
    const matches = history.filter(entry => entry.bot === rival);
    const last = matches[0]?.winner ?? saved?.last;
    return {
      victories: Math.max(Number(wins.includes(rival)), bounded(saved?.victories), matches.filter(e => e.winner === 0).length),
      losses: Math.max(bounded(saved?.losses), matches.filter(e => e.winner === 1).length),
      last: [-1, 0, 1].includes(last) ? last : null,
    };
  });
}

const TRIALS = [
  { title: 'Gewinne in höchstens 90 Sekunden', test: stats => stats.seconds <= 90 },
  { title: 'Gewinne mit mindestens 70 % Kern', test: stats => stats.core >= .7 },
  { title: 'Gewinne mit höchstens 70 Baupunkten', test: stats => stats.budget <= 70 },
  { title: 'Gewinne ohne ein Modul zu verlieren', test: stats => stats.intact === true },
  { title: 'Besiege zwei verschiedene Gegner in Folge', test: (_, last) => !!last },
];

function lastVictory(career, tier) {
  const last = career.results[0];
  if (last?.winner !== 0) return null;
  const bot = opponentMap.get(last.bot);
  return bot?.tier === tier ? bot : null;
}

export function leagueJobs(career, tier) {
  const league = LEAGUES[tier];
  if (!league || !leagueStatus(career, tier).open) return [];
  const { rival, venues, style } = CIRCUITS[tier];
  const record = career.rivals[tier];
  const beaten = league.opponents.filter(bot => career.wins.includes(bot.id));
  const places = new Set(beaten.map(bot => bot.venue));
  const candidates = league.opponents.filter(bot => canPlay(career, bot) && !career.wins.includes(bot.id));
  const target = opponentMap.get(rival);
  const streak = tier === 4 && lastVictory(career, tier);
  const goal = tier === 4 ? 2 : 1;
  const jobs = [
    { key: 'rival', title: target.name, goal: 2, count: record.victories, bot: target, record,
      reward: SHOWDOWNS[tier].name, credits: 140 + tier * 30, points: 2 },
    { key: 'trial', title: TRIALS[tier].title, goal, count: career.trials.includes(tier) ? goal : Number(!!streak),
      bot: league.opponents.find(bot => bot !== streak), budget: tier === 2 ? 70 : null, credits: 150 + tier * 35, points: 3 },
    { key: 'tour', title: 'Siege in ' + venues + ' Arenen', goal: venues, count: places.size,
      bot: candidates.find(bot => !places.has(bot.venue)), credits: 100 + tier * 25, points: 0 },
    { key: 'style', title: 'Besiege 2 ' + ({ tank: 'standfeste Bots', sprint: 'Sprintbots', zone: 'Zonenspezialisten' }[style] ?? STYLES[style].label), goal: 2, count: beaten.filter(bot => bot.style === style).length,
      bot: candidates.find(bot => bot.style === style), credits: 0, points: 2 + tier },
  ];
  return jobs.map(job => {
    const id = tier + '-' + job.key;
    return { ...job, id, done: job.count >= job.goal, claimed: career.claimed.includes(id) };
  });
}

export function claimJob(career, tier, id) {
  const job = leagueJobs(career, tier).find(item => item.id === id);
  if (!job?.done || job.claimed) return false;
  career.claimed.push(id);
  career.points = bounded(career.points + job.points);
  career.credits = bounded(career.credits + job.credits);
  return true;
}
export const opponentById = id => opponentMap.get(id);
export const styleFor = bot => STYLES[bot.style];

function recipeDesign(recipe, paint, trim, pattern) {
  const parts=[{...CORE,paint,accent:trim,pattern}];
  recipe.split(' ').forEach((type,index)=>{
    if(type==='-')return;
    CAREER_SLOTS[index].forEach(([x,z,level])=>{
      parts.push({type,x,z,level,turn:0,paint:index%2?trim:paint});
    });
  });
  return parts;
}
export function opponentDesign(bot) {
  const index=Number(bot.id.split('-')[1])-1;
  const trim='#'+VENUES[bot.venue].accent.toString(16).padStart(6,'0');
  return recipeDesign(CAREER_LOADOUTS[bot.tier][index],bot.paint,trim,
    bot.boss?'check':['rally','slash','split','arrow'][index%4]);
}

export function trainingRivals(budget,count) {
  const pool=OPPONENTS.map(bot=>({name:bot.name,parts:opponentDesign(bot)}))
    .filter(rival=>!validate(rival.parts,budget).issues.length);
  if(pool.length<count){
    const practice=PRACTICE_LOADOUTS.map((row,i)=>({
      name:'Trainingsbot '+(i+1),parts:recipeDesign(row,PAINTS[i%PAINTS.length],'#e7edf1','solid')
    })).filter(rival=>!validate(rival.parts,budget).issues.length);
    pool.push(...practice);
  }
  const rivals=[];
  while(pool.length&&rivals.length<count)rivals.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  return rivals;
}

// A damage target is an extra route to victory only on the first three fixtures.
// Replays for missing stars and cup matches use the standard arena rules.
export function rookieTarget(career, bot) {
  if (!bot || career.wins.includes(bot.id)) return 0;
  const target = [85, 95, 130][OPPONENTS.indexOf(bot)];
  if (!target) return 0;
  const defeats = career.results.filter(row => row.bot === bot.id && row.winner === 1).length;
  return target - 15 * Math.min(2, defeats);
}

export function matchOptions(bot, career, tournament = false) {
  const opponent = opponentDesign(bot);
  const event = !tournament && rivalEvent(career, bot);
  const style = event ? STYLES[event.style] : styleFor(bot);
  const rank = OPPONENTS.indexOf(opponentMap.get(bot.id));
  const stage = rank / 12;
  const leagueStep = rank % 12;
  // Ease beginners into league one and scale up again in the final league.
  // Leave the middle of the campaign and tournament rules unchanged.
  const novice = tournament ? 0 : Math.max(0, 1-rank/12);
  const elite = tournament ? 0 : Math.max(0, (rank-47)/12);
  const level = bot.tier===4 ? 2 : bot.tier>=2 ? 1 : 0;
  // Do not inflate early-game module ranks. Later rivals improve consistently.
  const opponentLevels = Object.fromEntries([...new Set(opponent.map(p=>p.type))]
    .map(type=>[type, type==='core' ? Math.min(level,1) : level]));
  return {
    venue: event ? event.venue : bot.venue,
    opponent,
    opponentName: bot.name,
    rookieTarget: tournament ? 0 : rookieTarget(career, bot),
    opponentArmor: 1 - .30*novice + .16*elite,
    ai: {
      ...style, tactic: event?.style ?? bot.style,
      skill: .90 + rank*.0105 + (bot.boss ? .008 : 0) - .04*novice + .12*elite,
      turn: style.turn*(1.08+stage*.105)*(1-.10*novice),
      throttle: Math.min(1, style.throttle + leagueStep*.012 + bot.tier*.025),
      boost: style.boost && novice<=.5,
      startDelay: .90*novice,
      actionDelay: .25*novice,
      elite,
    },
    playerLevels: career.upgrades,
    opponentLevels,
  };
}

function bounded(value, max = CREDIT_CAP) {
  return Number.isSafeInteger(value) ? Math.min(max, Math.max(0, value)) : 0;
}

export function restoreCareer(raw, builds) {
  const previous = raw?.version === 1;
  const used = builds.flatMap(build => build.parts.map(({ type }) => type));
  const parts = new Set(STARTER_PARTS);
  for (const type of (previous && Array.isArray(raw.owned) ? raw.owned : used)) {
    // Older versions granted these for free. Keep installed or upgraded parts.
    if (previous && !raw.fixedSeason && ['drum','spiral','vault','claw','punch','pendulum','twins'].includes(type)
      && !used.includes(type) && !raw.upgrades?.[type]) continue;
    if (Object.hasOwn(PARTS, type)) parts.add(type);
  }
  const discoveries = (previous && Array.isArray(raw.research) ? [...new Set(raw.research)].filter(id => TECH.has(id)) : []);
  // Old saves had a second credit purchase after research. Honor either payment.
  for (const item of RESEARCH) {
    if (!item.type) continue;
    if (discoveries.includes(item.id)) parts.add(item.type);
    else if (parts.has(item.type)) discoveries.push(item.id);
  }
  const upgrades = {};
  for (const type of parts) {
    const level = bounded(raw?.upgrades?.[type], MAX_RANK);
    if (level && discoveries.includes('service')) upgrades[type] = level > 1 && !discoveries.includes('precision') ? 1 : level;
  }
  const wins = previous && Array.isArray(raw.wins) ? [...new Set(raw.wins)].filter(id => opponentMap.has(id)) : [];
  const completed = new Set();
  const history = (previous && Array.isArray(raw.results) ? raw.results : []).slice(0, MAX_RESULTS).flatMap(rec => {
    if (!rec || typeof rec.id !== 'string' || rec.id.length > 84 || completed.has(rec.id) || !opponentMap.has(rec.bot) || ![-1,0,1].includes(rec.winner)) return [];
    completed.add(rec.id);
    return [{ id: rec.id, bot: rec.bot, winner: rec.winner, own: bounded(rec.own, 99999), other: bounded(rec.other, 99999),
      credits: bounded(rec.credits), points: bounded(rec.points), first: rec.first === true }];
  });
  const claimed = previous && Array.isArray(raw.claimed) ? raw.claimed : [];
  const highest = LEAGUES.findLast(item => leagueStatus({ wins }, item.id).reached).id;
  const division = previous && Number.isInteger(raw.division) ? bounded(raw.division, highest) : highest;
  const career = {
    version: 1, fixedSeason: true, credits: previous ? bounded(raw.credits) : 360, points: previous ? bounded(raw.points) : 3,
    division, losses: division ? bounded(raw.losses, 2) : 0,
    claimed: [...new Set(claimed.filter(id => typeof id === 'string' && /^[0-4]-(tour|style|rival|trial)$/.test(id)))],
    trials: previous && Array.isArray(raw.trials) ? [...new Set(raw.trials.filter(id => Number.isInteger(id) && !!TRIALS[id]))] : [],
    rivals: restoreRivals(previous ? raw.rivals : null, history, wins),
    medals: Object.fromEntries(OPPONENTS.map(b=>[b.id,bounded(raw?.medals?.[b.id],3)])),
    bestTimes: Object.fromEntries(OPPONENTS.map(b=>[b.id,bounded(raw?.bestTimes?.[b.id],1800)])),
    owned: [...parts], research: discoveries, upgrades, wins, results: history,
    goal: previous && TECH.has(raw.goal) && !discoveries.includes(raw.goal) ? raw.goal : null,
    bays: BAY_OPTIONS.find(size => size >= Math.max(builds.length, bounded(raw?.bays, 12))) ?? 12,
    training: previous ? bounded(raw.training, LESSONS.length) : 0,
    total: Math.max(history.length, bounded(raw?.total)),
  };
  career.pilot = null;
  if (previous && raw.pilot) selectPilot(career, raw.pilot);
  career.teamPart = previous && TEAM_PARTS.includes(raw.teamPart) && career.owned.includes(raw.teamPart)
    ? raw.teamPart : null;
  return career;
}

export function leagueStatus(career, tier) {
  const won = new Set(career.wins);
  const completed = league => won.has(league.opponents.at(-1).id) &&
    league.opponents.filter(bot => !bot.boss && won.has(bot.id)).length >= LEGACY_QUALIFIERS; // Preserve titles earned under the original four-win format.
  const league = LEAGUES[tier];
  const wins = league.opponents.filter(bot => !bot.boss && won.has(bot.id)).length;
  const reached = LEAGUES.slice(0, tier).every(completed);
  const open = reached && tier <= (career.division ?? tier);
  return { open, reached, wins, required: FIRST_WINS_FOR_FINAL, qualified: completed(league) || wins >= FIRST_WINS_FOR_FINAL, completed: completed(league) };
}

// Unlocked workshop capacity is retained even after relegation; match limits still apply.
export function careerBuildBudget(career) {
  return LEAGUES.findLast(league=>leagueStatus(career,league.id).reached)?.budget ?? LEAGUES[0].budget;
}

export function canPlay(career, bot) {
  const status = leagueStatus(career, bot.tier);
  return status.open && (!bot.boss || status.qualified);
}

export function nextOpponent(career, tier) {
  const status = leagueStatus(career, tier);
  if (tier !== career.division || !status.open || (status.completed && tier === LEAGUES.length - 1)) return null;
  const bots = LEAGUES[tier].opponents;
  return status.qualified ? bots.find(bot => bot.boss)
    : bots.find(bot => !bot.boss && !career.wins.includes(bot.id));
}

// After promotion, keep a fixed circuit through the missing stars.
export function scheduledOpponent(career, tier) {
  const next = nextOpponent(career, tier);
  if (next || !leagueStatus(career, tier).completed || tier > career.division) return next;
  const lineup=LEAGUES[tier].opponents;
  const last=career.results.find(r=>lineup.some(b=>b.id===r.bot));
  const start=(lineup.findIndex(b=>b.id===last?.bot)+1)%lineup.length;
  const tour=[...lineup.slice(start),...lineup.slice(0,start)];
  return tour.find(b=>starCount(career,b)<3) ?? leagueJobs(career, tier).find(job => !job.done && job.bot)?.bot ?? tour[0];
}

// A win, a driving objective and a fast win can be earned in separate runs.
export function duelChallenge(bot) {
  const index = OPPONENTS.indexOf(bot);
  const target = 35 + bot.tier * 10;
  const speed = 75 + bot.tier * 10 + (bot.boss ? 20 : 0);
  const tasks = [
    { label: 'Boost-Treffer', key: 'rush', count: 1 },
    { label: 'Punkte', key: 'score', count: target },
    { label: 'Module abtrennen', key: 'parts', count: 2 },
    { label: 'Treffer in Folge', key: 'combo', count: 3 },
  ];
  return { ...tasks[(Math.max(0,index) + bot.tier) % tasks.length], speed };
}

export function starCount(career,bot) {
  const mask=career.medals?.[bot.id] || 0;
  return Number(career.wins.includes(bot.id)) + (mask & 1) + ((mask >> 1) & 1);
}

export function totalStars(career) {
  return OPPONENTS.reduce((n,bot)=>n+starCount(career,bot),0);
}

// Career loaners give a taste of different weapons without granting
// workshop parts or using a garage bay. Existing medals count retroactively.
const TEAM = [
  ['punch', 0], ['vault', null], ['drum', 4], ['spiral', 8], ['claw', 14],
  ['pendulum', 22], ['twins', 34], ['tandem', 50], ['trio', 72],
];

// Each chassis has a free upper socket and at least 10 BP to spare in league 1.
const TEAM_PARTS = ['armor', 'beacon', 'reverse', 'thermal', 'honeycomb', 'keel', 'launch', 'boostcooler', 'bracecooler'];

export function teamParts(career) {
  return TEAM_PARTS.map(type => TECH.get(type)).filter(item => blueprint(career, item.id).unlocked);
}

export function fitTeamPart(career, type, price = 0) {
  if (type !== null && !TEAM_PARTS.includes(type)) return false;
  if (type && !career.owned.includes(type)) {
    const item = TECH.get(type);
    if (price !== item.points || !researchTech(career, item)) return false;
  } else if (price) return false;
  career.teamPart = type;
  return true;
}

export function teamRoster(career) {
  const stars = totalStars(career);
  return TEAM.map(([type, target]) => ({
    type, name: SERIES[type].name, weapon: SERIES[type].label ?? PARTS[type].name, target,
    unlocked: target === null ? career.total > 0 || stars > 0 : stars >= target,
  }));
}

export function selectPilot(career, type) {
  if (type !== null && !teamRoster(career).some(item => item.type === type && item.unlocked)) return false;
  career.pilot = type;
  return true;
}

export function teamBuild(career, type = career.pilot) {
  if (!type || !teamRoster(career).some(item => item.type === type && item.unlocked)) return null;
  const build = arenaBuild(type);
  const part = career.teamPart;
  if (TEAM_PARTS.includes(part) && career.owned.includes(part)) {
    build.parts.push({ ...CORE, type: part, level: 1, paint: SERIES[type].accent });
  }
  return build;
}

export const TROPHY_PAINTS = [
  ['Aurora','#151452','#36ffce','slash',3],
  ['Sonnenwind','#6b112d','#ffcb59','rally',12],
  ['Gletscher','#d9ffff','#3863e6','arrow',30],
  ['Plasma','#320969','#ff5899','split',60],
  ['Supernova','#ff9a27','#321070','check',90],
  ['Phantom','#0a1020','#8bf5ff','arrow',120],
  ['Krone','#241834','#ffe084','rally',150],
  ['Legende','#fff4cf','#cd8b19','check',180],
];

export function nextPaint(career){
  const count=totalStars(career);
  return TROPHY_PAINTS.find(row=>row[4]>count);
}

export function duelStats(session) {
  const p=session.player;
  return {rush:p.rushHits||0, score:Math.floor(p.points),
    parts:session.opponent.modules.filter(m=>m.part?.type!=='core' && (m.detached || m.hp<=0)).length, combo:p.bestChain||0};
}

export function winReward(bot, first) {
  return {
    credits: 95 + bot.tier * 16 + (first ? 125 : 0) + (first && bot.boss ? 195 : 0),
    points: first ? (bot.boss ? 5 : 2) : 1,
  };
}

export function designIssues(career, parts, budget) {
  const status = validate(parts, budget);
  const allowed = new Set(career.owned);
  if (parts.some(part => !allowed.has(part.type))) status.issues.push('Mindestens ein Modul ist noch nicht verfügbar.');
  return status;
}

export function recordResult(career, bot, matchId, winner, own, other, stats = {}) {
  if (!canPlay(career, bot) || career.results.some(record => record.id === matchId) || ![-1, 0, 1].includes(winner)) return null;
  const won = winner === 0;
  const first = won && !career.wins.includes(bot.id);
  const previousTeam = teamRoster(career);
  const paint=nextPaint(career);
  const reward = winReward(bot, first);
  const credits = won ? reward.credits
    : winner === -1 ? 60 + bot.tier * 12 : 42 + Math.min(42, Math.floor(own / 6));
  const points = won ? reward.points : winner === -1 ? 1 : Number(own >= 15);
  const result = { id: matchId, bot: bot.id, winner, own: Math.round(own), other: Math.round(other), credits, points, first };
  const last = lastVictory(career, bot.tier);
  if (won && !career.trials.includes(bot.tier) && TRIALS[bot.tier].test(stats, last && last.id !== bot.id)) {
    career.trials.push(bot.tier);
  }
  if (bot.id === CIRCUITS[bot.tier].rival) {
    const record = career.rivals[bot.tier];
    record.last = winner;
    if (won) record.victories = bounded(record.victories + 1);
    if (winner === 1) record.losses = bounded(record.losses + 1);
  }
  if (first) career.wins.push(bot.id);
  if (bot.tier === career.division) {
    career.losses = winner === 1 && career.division > 0 ? career.losses + 1 : 0;
    if (won && bot.boss && career.division < LEAGUES.length - 1) career.division++;
    if (career.losses >= 3) {
      career.division--;
      career.losses = 0;
    }
  }
  if(stats.feats){
    const task=duelChallenge(bot);
    const previous=career.medals[bot.id]||0;
    const earned=(stats.feats[task.key]>=task.count?1:0) |
      (won && stats.seconds>0 && stats.seconds<=task.speed?2:0);
    const fresh=earned & ~previous;
    career.medals[bot.id]=previous|earned;
    result.bonus=(fresh&1)+((fresh>>1)&1);
    result.stars=starCount(career,bot);
    if(paint && totalStars(career)>=paint[4])result.paint=paint[0];
    result.credits+=result.bonus*60;
    result.points+=result.bonus;
    const best=career.bestTimes[bot.id];
    const time=Math.ceil(stats.seconds*10);
    if(won && time>0 && (!best||time<best)){
      career.bestTimes[bot.id]=time;
      result.record=time/10;
    }
  }
  career.credits = bounded(career.credits + result.credits);
  career.points = bounded(career.points + result.points);
  career.results = [result, ...career.results].slice(0, MAX_RESULTS);
  career.total = bounded(career.total + 1);
  const recruit = teamRoster(career).find((item, index) => item.unlocked && !previousTeam[index].unlocked);
  return recruit ? { ...result, recruit: recruit.type } : result;
}

// Walk the prerequisite branches once, in the order they can be researched.
export function researchPlan(career, id = career.goal) {
  const seen = new Set(career.research);
  const steps = [];
  function visit(key) {
    if (seen.has(key) || !TECH.has(key)) return;
    seen.add(key);
    const item = TECH.get(key);
    item.requires.forEach(visit);
    steps.push(item);
  }
  visit(id);
  return steps;
}

// Align direct prerequisites one row above their target, keeping shared nodes unique.
export function researchTree(id) {
  const layers = new Map();
  function place(key, depth) {
    if (!TECH.has(key) || (layers.get(key) ?? -1) >= depth) return;
    layers.set(key, depth);
    TECH.get(key).requires.forEach(parent => place(parent, depth + 1));
  }
  place(id, 0);
  const rows = [];
  for (const [key, level] of layers) (rows[level] ??= []).push(TECH.get(key));
  return rows.reverse();
}

export function researchBlock(career, item) {
  if (career.research.includes(item.id)) return 'Erforscht';
  const gate = blueprint(career, item.id);
  if (!gate.unlocked) return gate.label;
  const missing = item.requires.filter(id => !career.research.includes(id));
  if (missing.length) return 'Zuerst ' + missing.map(id => TECH.get(id).name).join(' und ') + ' erforschen.';
  if (career.points < item.points) return 'Zu wenige Forschungspunkte.';
  return '';
}

export function researchTech(career, item) {
  if (researchBlock(career, item)) return false;
  career.points -= item.points;
  career.research.push(item.id);
  if (item.type) career.owned.push(item.type);
  if (career.goal === item.id) career.goal = null;
  return true;
}

export function upgradeOffer(career, type) {
  const current = career.upgrades[type] || 0;
  const level = current + 1;
  const price = (85 + PARTS[type].cost * 7) * level;
  const tech = level === 1 ? 'service' : 'precision';
  const why = current >= MAX_RANK ? 'Höchststufe' : !career.research.includes(tech) ? `${TECH.get(tech).name} erforderlich`
    : career.credits < price ? 'Zu wenig Spielgeld' : '';
  return { current, level, price, why };
}

export function upgradePart(career, type) {
  if (!career.owned.includes(type)) return false;
  const offer = upgradeOffer(career, type);
  if (offer.why) return false;
  career.credits -= offer.price;
  career.upgrades[type] = offer.level;
  return true;
}

export function bayOffer(career) {
  const size = BAY_OPTIONS.find(limit => limit > career.bays);
  return { size, price: size === 6 ? 390 : 840 };
}

export function expandGarage(career) {
  const { size, price } = bayOffer(career);
  if (!size || career.credits < price) return false;
  career.credits -= price;
  career.bays = size;
  return true;
}
