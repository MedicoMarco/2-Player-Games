import { PARTS, arenaBuild, partHealth, validate } from './workshop.js';
import { LEAGUES, LESSONS, RESEARCH, bayOffer, designIssues, leagueStatus, opponentById, opponentDesign,
  teamRoster, teamBuild, teamParts, rookieTarget,
  nextPaint, totalStars, starCount, duelChallenge, blueprint, moduleName, nextBlueprints, rivalDesign, rivalEvent, leagueJobs, leagueTitle, scheduledOpponent, researchBlock, researchPlan, upgradeOffer, winReward } from './career.js';
import { ALL_ARENAS as VENUES } from './venues.js';
import { bracket, PLAYER, ROUND_NAMES } from './tournament.js';

const format = new Intl.NumberFormat('de-DE');
const el = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};

function command(label, action, className, disabled = false) {
  const button = el('button', label, className);
  button.type = 'button';
  button.disabled = disabled;
  button.addEventListener('click', action);
  return button;
}

function more(text) {
  const panel = el('details');
  panel.append(el('summary', 'Details'), el('p', text));
  return panel;
}

function wallet(career) {
  const group = el('dl', '', 'wallet');
  for (const [label, amount] of [['Spielgeld', career.credits], ['Trophäen', LEAGUES.filter(league => leagueStatus(career, league.id).completed).length]]) {
    const item = el('div');
    item.append(el('dt', label), el('dd', format.format(amount)));
    group.append(item);
  }
  return group;
}

function progressHeader(title, subtitle, career) {
  const header = el('header', '', 'panel progress-head');
  const intro = el('div');
  intro.append(el('h2', title), el('p', subtitle));
  header.append(intro, wallet(career));
  return header;
}

function leaguePicker(career, selected, actions) {
  const pick = el('div', '', 'league-picker');
  pick.setAttribute('role', 'group');
  pick.setAttribute('aria-label', 'Ligen');
  for (const league of LEAGUES) {
    const status = leagueStatus(career, league.id);
    const key = command(league.name, () => actions.league(league.id), 'league-button');
    key.setAttribute('aria-pressed', String(selected === league.id));
    key.dataset.league = league.id;
    key.append(el('small', league.id === career.division ? 'Deine Liga' : !status.open ? (status.reached ? 'Wiederaufstieg' : 'Gesperrt') : '✓ Gewonnen'));
    if (leagueJobs(career, league.id).some(job => job.done && !job.claimed)) key.dataset.bonus = 'true';
    pick.append(key);
  }
  return pick;
}

function teamProgress(career) {
  const team = teamRoster(career), next = team.find(item => !item.unlocked);
  const row = el('div', '', 'team-progress');
  if (!next) {
    row.append(el('strong', 'Werksteam komplett · 9/9'));
    return row;
  }
  const bar = el('progress');
  bar.max = next.target ?? 1;
  bar.value = next.target ? totalStars(career) : 0;
  const goal = next.target ? '★ ' + bar.value + ' / ' + next.target : '1 Duell abschließen';
  bar.setAttribute('aria-label', 'Fortschritt für ' + next.name);
  row.append(el('span', goal), el('strong', next.name + ' · ' + next.weapon), bar);
  return row;
}

export function updateCareerLaunch(target, career, pilot, actions) {
  const bot = scheduledOpponent(career, career.division);
  target.replaceChildren();
  if (!bot) return;
  const change = command('', () => actions.navigate('career'), 'launch-pilot');
  const image = actions.previewBot(bot.id, opponentDesign(bot));
  if (image) change.append(image);
  const info = el('span');
  const goal = rookieTarget(career, bot);
  info.append(el('small', !career.total ? 'Karriere · Dein Debüt' : LEAGUES[bot.tier].name),
    el('b', VENUES[rivalEvent(career, bot)?.venue ?? bot.venue].name));
  change.append(info, el('strong', '›'));
  change.setAttribute('aria-label', 'Karriere öffnen und Bot wählen · ' + pilot.name);
  const play = command('', () => actions.duel(bot), 'launch-fight');
  play.append(el('b', (bot.boss ? 'Finale' : 'Duell') + ' gegen ' + bot.name),
    el('small', goal ? goal + ' Punkte oder K. o.' : '★ ' + duelChallenge(bot).count + ' ' + duelChallenge(bot).label));
  target.append(change, play, teamProgress(career));
}

function teamPanel(career, active, actions) {
  const section = el('section', '', 'panel team-panel');
  const team = teamRoster(career);
  const heading = el('div', '', 'team-heading');
  heading.append(el('h3', 'Werksteam · ' + team.filter(item => item.unlocked).length + '/9'), teamProgress(career));
  const grid = el('div', '', 'team-grid');
  const own = { type: null, name: active.name, unlocked: true, weapon: 'Eigener Bot' };
  for (const item of [own, ...team]) {
    const pick = command('', () => actions.pickPilot(item.type), 'team-pick', !item.unlocked);
    const preview = item.type ? (teamBuild(career, item.type) || arenaBuild(item.type)) : active;
    const image = actions.previewBot(item.type ? 'team-' + item.type + '-' + (item.unlocked ? career.teamPart : null) : 'garage', preview.parts);
    if (image) pick.append(image);
    pick.dataset.pilot = item.type ?? 'garage';
    pick.setAttribute('aria-pressed', String(career.pilot === item.type));
    const lock = item.target ? '★ ' + item.target : '1 Duell';
    pick.append(el('b', item.name), el('small', item.unlocked ? item.weapon : lock));
    grid.append(pick);
  }
  section.append(heading, grid);
  const options = teamParts(career);
  if (options.length) {
    const slot = el('div', '', 'team-slot');
    const select = el('select');
    select.id = 'team-part';
    select.setAttribute('aria-label', 'Zusatz für alle Teambots');
    select.append(new Option('Kein Zusatz', ''));
    for (const item of options) {
      const cost = career.owned.includes(item.type) ? '' : ' · ' + item.points + ' FP';
      select.append(new Option(moduleName(item) + cost, item.type));
    }
    select.value = career.teamPart ?? '';
    const hint = el('small');
    const apply = command('', () => {
      const item = options.find(row => row.type === select.value);
      actions.fitTeam(select.value || null, item && !career.owned.includes(item.type) ? item.points : 0);
    }, 'primary');
    function updateSlot() {
      const type = select.value || null;
      const item = options.find(row => row.type === type);
      const installed = type === career.teamPart;
      const purchase = type && !career.owned.includes(type);
      const block = purchase && researchBlock(career, item);
      apply.disabled = installed || !!block;
      apply.textContent = installed ? 'Aktiv' : purchase ? 'Erforschen & montieren · ' + item.points + ' FP' : type ? 'Montieren' : 'Abnehmen';
      hint.textContent = block || (type ? PARTS[type].info : 'Ein Zusatz gilt für alle Teambots. Wechseln ist kostenlos.');
    }
    select.onchange = updateSlot;
    updateSlot();
    slot.append(el('b', 'Teamzusatz · ' + career.points + ' FP'), select, hint, apply);
    section.append(slot);
  }
  section.append(el('small', 'Teambots fährst du in der Liga. In der Werkstatt baust du deinen eigenen Bot für alle Modi.'));
  return section;
}

function leagueMission(career, league, status, check, actions) {
  const mission = el('section', '', 'league-mission');
  const bot = scheduledOpponent(career, league.id);
  const info = el('div', '', 'mission-info');
  const rail = el('div', '', 'win-rail');
  rail.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < status.required; i++) rail.append(el('i', '', i < status.wins ? 'won' : ''));
  rail.append(el('b', '★', status.completed ? 'won' : ''));
  if (bot) {
    const reward = winReward(bot, !career.wins.includes(bot.id));
    const destination = LEAGUES[league.id + 1];
    const objective = status.completed ? 'Bonusduell · Sterne sammeln' : bot.boss ? destination ? 'Sieg für den Aufstieg in die ' + destination.name : 'Gewinne die Meisterschaft'
      : `Qualifikation · ${status.wins + 1}/${status.required}`;
    const goal = rookieTarget(career, bot);
    info.append(el('small', objective), el('h3', 'Besiege ' + bot.name), el('p', VENUES[rivalEvent(career, bot)?.venue ?? bot.venue].name +
      (goal ? ' · ' + goal + ' Punkte oder K. o.' : '')), rail,
      el('b', `+${reward.points} FP · +${reward.credits} Spielgeld`, 'mission-prize'));
    const task=duelChallenge(bot), mask=career.medals[bot.id];
    const stars=el('div','','duel-stars');
    const best=career.bestTimes[bot.id];
    stars.append(el('b','★ '+starCount(career,bot)+'/3'),
      el('span',(mask&1?'✓ ':'')+task.count+' '+task.label,mask&1?'done':''),
      el('span',(mask&2?'✓ ':'')+'Sieg ≤ '+task.speed+' s',mask&2?'done':''));
    if(best)stars.append(el('span','Bestzeit '+(best/10).toFixed(1)+' s'));
    info.append(stars);
    const plans = nextBlueprints(career, league.id);
    if (plans.length) info.append(el('p', (plans.length > 1 ? 'Baupläne · ' : 'Bauplan · ') + plans.map(moduleName).join(' + ')));
    if (bot.boss) info.append(el('p', '★ Titel · ' + leagueTitle(league.id).title));
    const rivalBudget=opponentDesign(bot).reduce((sum,p)=>sum+PARTS[p.type].cost,0);
    info.append(el('p',`Dein Bot · ${check.total} / ${league.budget} BP · Gegner · ${rivalBudget} BP`));
    mission.append(info);
    const image = actions.previewBot(bot.id, opponentDesign(bot));
    if (image) mission.append(image);
    if (check.issues.length) {
      info.append(el('p', check.issues[0]));
      mission.append(command('Werkstatt', () => actions.navigate('workshop'), 'primary'));
    } else {
      const start = command(bot.boss ? 'Finale starten' : 'Duell starten', () => actions.duel(bot), 'primary');
      start.dataset.nextOpponent = bot.id;
      mission.append(start);
    }
  } else {
    const next = league.id === career.division ? null : LEAGUES[career.division];
    info.append(el('small', league.name), el('h3', status.open ? '★ ' + leagueTitle(league.id).title : 'Liga gesperrt'), rail);
    mission.append(info);
    if (next) {
      if (!status.open) info.append(el('p', 'Gewinne das Finale deiner aktuellen Liga.'));
      mission.append(command('Zur ' + next.name, () => actions.league(next.id), 'primary'));
    }
    else mission.append(command('Turniere', () => actions.navigate('tournament'), 'primary'));
  }
  return mission;
}

function jobBoard(career, tier, check, actions) {
  const board = el('section', '', 'league-jobs');
  board.setAttribute('aria-label', 'Ligaaufträge');
  for (const job of leagueJobs(career, tier)) {
    const card = el('article', '', 'league-job');
    card.dataset.job = job.key;
    const info = el('div');
    const label = job.record ? 'Rivale · Siege' : job.key === 'tour' ? 'Arenatour' : job.key === 'trial' ? 'Liga-Challenge' : 'Stilduell';
    info.append(el('small', label + ' · ' + Math.min(job.goal, job.count) + '/' + job.goal), el('h4', job.title));
    if (job.record) {
      const design = rivalDesign(career, tier);
      const event = rivalEvent(career, job.bot);
      const image = design ? actions.previewBot('reward-' + tier, design.parts) : actions.previewBot(job.bot.id, opponentDesign(job.bot));
      if (image) card.append(image);
      info.append(el('p', `Du ${job.record.victories} : ${job.record.losses} ${job.bot.name}`));
      if (event) info.append(el('p', 'Rückspiel · ' + VENUES[event.venue].name));
      info.append(el('p', 'Botdesign · ' + job.reward));
    }
    const prize = [job.points && '+' + job.points + ' FP', job.credits && '+' + job.credits + ' Spielgeld'].filter(Boolean).join(' · ');
    info.append(el('b', job.claimed ? '✓ Abgeholt' : prize));
    card.append(info);
    if (job.done && !job.claimed) {
      const collect = command('Abholen', () => actions.claim(job), 'primary');
      collect.dataset.claim = job.id;
      card.append(collect);
    } else if (job.record && job.claimed) {
      card.append(command('In die Garage kopieren', actions.collectDesign, 'primary'));
    }
    board.append(card);
  }
  return board;
}

function careerScreen(career, active, selected, actions) {
  const league = LEAGUES[selected];
  const status = leagueStatus(career, selected);
  const pilot = teamBuild(career);
  const head = progressHeader(league.name, `${(pilot || active).name} · ${league.budget} Baupunkte · Liga ${selected + 1}/5`, career);
  const picks = leaguePicker(career, selected, actions);
  const list = el('section', '', 'panel opponent-list');
  const check = pilot ? validate(pilot.parts, league.budget) : designIssues(career, active.parts, league.budget);
  const mission = leagueMission(career, league, status, check, actions);
  const paint=nextPaint(career);
  const trophy=el('div','','trophy-road');
  if(paint){
    const count=totalStars(career), bar=el('progress');
    bar.max=paint[4];bar.value=count;
    trophy.style.setProperty('--swatch',paint[2]);
    trophy.append(el('span','★ '+count+' / '+paint[4]+' · Lack '+paint[0]),bar);
  }
  list.append(el('h3', 'Spielplan · ★ '+league.opponents.reduce((n,b)=>n+starCount(career,b),0)+'/36'));
  const scheduled = scheduledOpponent(career, selected);
  const cards = el('div', '', 'fixture-list');
  league.opponents.forEach((bot, index) => {
    const row = el('div', '', 'fixture');
    const current = bot === scheduled;
    const won = career.wins.includes(bot.id);
    row.classList.toggle('current', current);
    row.append(el('b', bot.boss ? '★' : String(index + 1)), el('span', bot.name),
      el('small', current ? 'Jetzt' : won ? '★'.repeat(starCount(career,bot)) : bot.boss ? 'Finale' : ''));
    cards.append(row);
  });
  const records = el('aside', '', 'panel career-records');
  records.append(el('h3', 'Letzte Duelle'));
  if (!career.results.length) records.append(el('p', 'Deine gewerteten Duelle erscheinen hier.'));
  for (const record of career.results.slice(0, 7)) {
    const game = el('div', '', 'career-recent');
    game.append(el('b', opponentById(record.bot).name), el('span', `${record.own} : ${record.other}`),
      el('small', ['Remis', 'Sieg', 'Niederlage'][record.winner + 1]), el('small', `+${record.credits} Spielgeld`));
    records.append(game);
  }
  list.append(cards);
  if(paint)list.append(trophy);
  const body = el('div', '', 'career-body');
  body.append(list, records);
  const sections = [head, picks, mission, teamPanel(career, active, actions)];
  if (career.division === selected) {
    const rules = el('div', '', 'league-rules');
    const next = LEAGUES[selected + 1];
    rules.append(el('b', next ? '↑ Finalsieg → ' + next.name : '★ Höchste Liga'));
    const risk = el('span', selected === 0 ? 'Kein Abstieg' : career.losses === 2 ? '↓ Nächste Niederlage = Abstieg'
      : `↓ Abstieg bei 3 Niederlagen in Folge · ${career.losses}/3`);
    risk.classList.toggle('at-risk', career.losses === 2);
    rules.append(risk);
    sections.push(rules);
  }
  const ready = RESEARCH.filter(item => !researchBlock(career, item));
  const target = researchPlan(career)[0] ?? ready[0];
  if (target) {
    const hint = researchBlock(career, target);
    sections.push(command(`Skilltree · ${moduleName(target)} · ${hint || target.points + ' FP'} →`, () => actions.tree(target.id), 'goal-link'));
  }
  if (status.open) {
    const extra = el('details', '', 'optional-jobs');
    const jobs = leagueJobs(career, selected);
    const count = jobs.filter(j => j.done && !j.claimed).length;
    extra.open = !!count || jobs[0].count === 1;
    extra.append(el('summary', count ? `Ligaaufträge · Belohnungen abholen (${count})` : jobs[0].claimed ? 'Aufträge & Botdesign · ' + jobs[0].reward : 'Freiwillige Aufträge & Rivale'), jobBoard(career, selected, check, actions));
    sections.push(extra);
  }
  return [...sections, body];
}

// Group by function first, then by family. Within a family, follow career milestones.
export const BRANCHES = [
  ['Antriebe', '#65e6ff', {
    Räder: ['omni','sprintwheel','twinwheel','rollers','vector'],
    Ketten: ['track','pivottrack','crawler','racetrack','rocktrack'],
    Beine: ['strider','walker','tripod','hexapod'],
  }],
  ['Waffen', '#ffad79', {
    Rotation: ['drum','spiral','twins'],
    'Hub & Griff': ['vault','claw'],
    Stoß: ['punch','repulsor','pendulum'],
    Hitze: ['flame'],
  }],
  ['Schutz', '#77f8bc', {
    Panzerung: ['armor','honeycomb','ceramic','laminate','carbon'],
    Balance: ['anchor','keel','flexjoint'],
    Aktivschutz: ['brake','dampener','gyro'],
    Stoßplatten: ['spikepad'],
  }],
  ['Technik', '#c4a4ff', {
    Werkstatt: ['beacon','service','precision'],
    Motor: ['reverse','launch','flywheel','overdrive'],
    Kühlung: ['thermal','boostcooler','bracecooler','cooler'],
  }],
];
const byTech = new Map(RESEARCH.map(item => [item.id, item]));

function treeView({ career, treeChoice, treeTrail = [] }, actions) {
  const available = RESEARCH.filter(item => !researchBlock(career, item));
  const selected = byTech.get(treeChoice ?? career.goal) ?? available[0] ?? RESEARCH[0];
  const known = id => career.research.includes(id);
  const idsOf = group => Object.values(group[2]).flat();
  const branch = BRANCHES.find(group => idsOf(group).includes(selected.id));
  const board = el('section', '', 'skill-tree');
  const map = el('div', '', 'tree-map');
  map.style.setProperty('--branch',branch[1]);
  const root = command('Kern', () => actions.tree(null), 'tree-root');
  root.append(el('small', career.research.length + '/' + RESEARCH.length));
  root.title = 'Zum Forschungsziel oder nächsten verfügbaren Modul';
  const main = el('div', '', 'tree-main');
  main.setAttribute('role','group');
  main.setAttribute('aria-label','Forschungsbereiche');
  for (const group of BRANCHES) {
    const ids = idsOf(group);
    const ready = ids.filter(id => !researchBlock(career, byTech.get(id)));
    const start = ready[0] ?? ids.find(id => !known(id)) ?? ids[0];
    const label = command(group[0], () => actions.tree(start), 'branch-label');
    label.style.setProperty('--accent', group[1]);
    label.setAttribute('aria-pressed',String(group === branch));
    label.append(el('small', ids.filter(known).length + '/' + ids.length + (ready.length ? ' •' : '')));
    main.append(label);
  }
  const forks = el('div', '', 'tree-forks');
  forks.style.setProperty('--origin', (BRANCHES.indexOf(branch) + .5) * 25 + '%');
  map.append(root, main, forks);
  for (const [family, ids] of Object.entries(branch[2])) {
    const limb = el('section', '', 'tree-limb');
    limb.append(el('h4', family));
    for (const id of ids) {
      const item = byTech.get(id);
      const node = command('', () => {
        const panel = board.parentElement;
        const offset = map.scrollTop;
        actions.tree(id);
        const nextMap = panel?.querySelector('.tree-map');
        if (!nextMap) return;
        nextMap.scrollTop = offset;
        if (window.matchMedia('(max-width:620px)').matches) {
          panel.querySelector('.tech-detail')?.scrollIntoView({ block: 'nearest' });
        }
      }, 'tech-node');
      if (selected.requires.includes(id) && !known(id)) node.classList.add('required-tech');
      node.dataset.node = id;
      node.dataset.state = known(id) ? 'known' : !blueprint(career,id).unlocked ? 'locked'
        : researchBlock(career,item) ? 'open' : 'ready';
      node.setAttribute('aria-pressed',String(item === selected));
      const status = known(id) ? '✓' : item.points + ' FP';
      const text = el('span', moduleName(item));
      text.append(el('small', (id === career.goal ? '★ ' : '') + status));
      node.append((item.type && actions.previewPart(item.type)) || el('b', id === 'service' ? 'II' : 'III'), text);
      limb.append(node);
    }
    forks.append(limb);
  }

  const detail = el('aside', '', 'tech-detail');
  detail.style.setProperty('--branch',branch[1]);
  const family = Object.keys(branch[2]).find(key => branch[2][key].includes(selected.id));
  const heading = el('h4', branch[0]);
  heading.append(el('small',family));
  if (treeTrail.length) {
    const previous = treeTrail.at(-1);
    detail.append(command('← ' + moduleName(byTech.get(previous)),
      () => actions.tree(previous, treeTrail.slice(0, -1)), 'branch-return'));
  }
  detail.append(heading);
  const gate = blueprint(career, selected.id);
  const info = el('div', '', 'skill-caption');
  info.append(el('small', known(selected.id) ? '✓ Erforscht' : gate.unlocked ? 'Bauplan erhalten' : 'Bauplan gesperrt'),
    el('h3', moduleName(selected)), el('p', gate.label + (known(selected.id) ? '' : ' · ' + selected.points + ' FP')));
  if (!known(selected.id)) {
    const pinned = career.goal === selected.id;
    const pin = command(pinned ? '★' : '☆', () => actions.goal(pinned ? null : selected.id), 'tree-pin');
    pin.setAttribute('aria-label', pinned ? 'Ziel entfernen' : 'Als Forschungsziel markieren');
    pin.setAttribute('aria-pressed', String(pinned));
    info.append(pin);
  }
  detail.append(info);
  const missing = selected.requires.filter(id => !known(id));
  if (missing.length && !known(selected.id)) {
    const links = el('div', '', 'tree-branches');
    links.append(el('small', 'Benötigt'));
    for (const id of missing) links.append(command(moduleName(byTech.get(id)), () => actions.tree(id, [...treeTrail, selected.id])));
    detail.append(links);
  }
  if (known(selected.id)) detail.append(command(selected.type ? 'Einbauen · ' + PARTS[selected.type].cost + ' BP' : 'Zu den Upgrades',
    () => selected.type ? actions.mountTech(selected.type) : actions.researchTab('upgrades'), 'primary'));
  else if (!gate.unlocked) detail.append(command('Bauplan in der Karriere holen', () => actions.navigate('career'), 'primary'));
  else if (!missing.length) {
    const need = selected.points - career.points;
    detail.append(need > 0 ? command('Noch ' + need + ' FP · Karriere', () => actions.navigate('career'), 'primary')
      : command('Kaufen · ' + selected.points + ' FP', () => actions.discover(selected), 'primary'));
  }
  detail.append(el('p', selected.type ? PARTS[selected.type].info : selected.info, 'skill-description'));
  board.append(map, detail);
  return board;
}

function researchScreen(state, actions) {
  const { career, researchTab: tab } = state;
  const head = progressHeader('Forschung', '', career);
  const tools = el('div', '', 'research-tabs');
  const panels = [['tree', 'Skilltree'], ['upgrades', 'Upgrades']];
  for (const [id, label] of panels) {
    const choice = command(label, () => actions.researchTab(id));
    choice.setAttribute('aria-pressed', String(tab === id));
    choice.dataset.researchTab = id;
    tools.append(choice);
  }
  if (tab === 'tree') return [head, tools, treeView(state, actions)];
  const cards = el('div', '', 'research-cards');
  if (tab === 'upgrades') {
    for (const type of career.owned) {
      const card = el('article', '', 'panel research-card');
      const { name, drive } = PARTS[type];
      const offer = upgradeOffer(career, type);
      const description = drive ? '+22 % Basis-LP und +9 % Basistempo je Stufe.'
        : PARTS[type].pulse ? '+22 % Basis-LP und +14 % Basisschaden je Stufe.'
          : type === 'core' ? '+13 % Basis-LP je Stufe.' : '+22 % Basis-LP je Stufe.';
      const icon = actions.previewPart(type);
      if (icon) card.append(icon);
      card.append(el('h3', name), more(description), el('b', `Stufe ${['I', 'II', 'III'][offer.current]} · ${partHealth(type, offer.current)} LP`, 'tech-status'));
      const improve = command(offer.why === 'Höchststufe' ? 'Höchststufe' : `Verbessern · ${offer.price} Spielgeld`,
        () => actions.upgrade(type), 'primary', !!offer.why);
      improve.dataset.upgrade = type;
      card.append(improve);
      if (offer.why && offer.why !== 'Höchststufe') card.append(el('small', offer.why));
      cards.append(card);
    }
    return [head, tools, cards];
  }
}


function tournamentScreen(state, actions) {
  const { career, active, league, tournaments } = state;
  const { cup, trophies } = tournaments;
  const tree = cup && bracket(cup);
  const heading = progressHeader('Pokalturniere', '8 Bots · 3 K.-o.-Runden', career);
  const controls = el('div', '', 'panel tournament-controls');
  const selectedTier = tree?.pending ? cup.tier : leagueStatus(career, league).open ? league : 0;
  const title = LEAGUES[selectedTier];
  if (!tree?.pending) {
    const select = el('select');
    select.setAttribute('aria-label', 'Turnierliga');
    for (const tier of LEAGUES) {
      const option = el('option', tier.name);
      option.value = tier.id;
      option.disabled = !leagueStatus(career, tier.id).open;
      select.append(option);
    }
    select.value = String(selectedTier);
    select.onchange = () => actions.league(Number(select.value));
    const launch = command('Turnier starten', () => actions.startCup(selectedTier), 'primary', !leagueStatus(career, selectedTier).open);
    launch.dataset.startTournament = 'true';
    controls.append(select, launch);
  } else {
    const ticket = tree.pending;
    const rival = opponentById(ticket.opponent);
    const check = designIssues(career, active.parts, title.budget);
    controls.append(el('div', `${ROUND_NAMES[ticket.round]} · gegen ${rival.name} · ${VENUES[rival.venue].name}`));
    const launch = command('Pokalduell starten', () => actions.cupDuel(ticket), 'primary', !!check.issues.length);
    launch.dataset.cupDuel = 'true';
    controls.append(launch, command('Aufgeben', actions.abandonCup));
    if (check.issues.length) controls.append(el('small', check.issues[0]), command('Konstruktion öffnen', () => actions.navigate('workshop')));
  }
  controls.append(el('small', `${title.budget} Baupunkte · ${trophies.length} Pokalsiege`));
  if (!tree) return [heading, controls];
  const columns = el('div', '', 'cup-bracket');
  const name = key => key === PLAYER ? `${active.name} (du)` : opponentById(key)?.name || 'Noch offen';
  tree.rounds.forEach((matches, round) => {
    const col = el('section', '', 'panel cup-round');
    col.append(el('h3', ROUND_NAMES[round]));
    for (const { left, right, winner } of matches) {
      const card = el('div', '', 'cup-pair');
      for (const side of [left, right]) {
        const row = el('span', name(side));
        row.dataset.winner = String(!!side && side === winner);
        card.append(row);
      }
      col.append(card);
    }
    columns.append(col);
  });
  if (tree.champion) {
    const result = el('p', `${LEAGUES[cup.tier].name} · Pokalsieg für ${name(tree.champion)}`, 'panel');
    return [heading, controls, result, columns];
  }
  return [heading, controls, columns];
}

export function showCareerReward(banner, bot, result, earned, career, active, actions, unlocked) {
  const rewards = banner.querySelector('#match-reward');
  const back = banner.querySelector('#return-career');
  const chip = text => rewards.append(el('span', text));
  rewards.replaceChildren();
  const task = duelChallenge(bot), mask = career.medals[bot.id];
  const encore = banner.querySelector('#career-encore');
  const goals = el('div', '', 'earned-stars');
  for (const [done, label] of [[career.wins.includes(bot.id), 'Sieg'], [mask & 1, task.count + ' ' + task.label], [mask & 2, 'Sieg ≤ ' + task.speed + ' s']]) {
    const star = el('span', '', done ? 'earned' : '');
    star.append(el('b', done ? '★' : '☆'), el('small', label));
    goals.append(star);
  }
  encore.replaceChildren(goals);
  const team = teamRoster(career);
  const recruit = team.find(item => item.type === result.recruit);
  const next = scheduledOpponent(career, career.division);
  const pilot = teamBuild(career) || active;
  if (result.winner !== 0 && next === bot && rookieTarget(career, bot)) {
    banner.querySelector('#match-copy').textContent += ' · Revanche ab ' + rookieTarget(career, bot) + ' Punkten';
  }
  if (recruit) {
    const unlock = el('div', '', 'team-unlock');
    const image = actions.previewBot('team-' + recruit.type + '-' + career.teamPart, teamBuild(career, recruit.type).parts);
    if (image) unlock.append(image);
    const intro = el('div');
    intro.append(el('small', 'Neu im Werksteam'), el('b', recruit.name + ' · ' + recruit.weapon),
      el('span', actions.pilotHint(recruit.type)));
    unlock.append(intro);
    encore.append(unlock);
  } else if (result.winner !== 0) {
    const tip = career.pilot ? actions.pilotHint(career.pilot) : 'Triff die Seite mit Boost. Weiche dann rückwärts aus und nimm erneut Anlauf.';
    encore.append(el('p', tip, 'rematch-tip'));
  }
  encore.append(teamProgress(career));
  const part = teamParts(career).find(item => unlocked.includes(item) && !researchBlock(career, item));
  if (career.pilot && part) {
    const fit = command(moduleName(part) + ' fürs Team erforschen & montieren · ' + part.points + ' FP', () => {
      if (!actions.fitTeam(part.type, part.points)) return;
      fit.disabled = true;
      fit.textContent = '✓ ' + moduleName(part) + ' montiert · ' + career.points + ' FP übrig';
      if (recruit) {
        const preview = actions.previewBot('team-' + recruit.type + '-' + part.type, teamBuild(career, recruit.type).parts);
        if (preview) encore.querySelector('.team-unlock img')?.replaceWith(preview);
      }
    }, 'reward-fit');
    fit.title = PARTS[part.type].info;
    encore.append(fit);
  }
  if (next) {
    const rematch = next === bot && result.winner !== 0;
    const label = (rematch ? 'Revanche' : next.boss ? 'Finale' : 'Weiter') + ' gegen ' + next.name;
    const again = command(label + ' · ' + pilot.name, () => actions.duel(next), recruit ? 'keep-pilot' : 'primary');
    if (recruit) {
      const tryBot = command((rematch ? 'Revanche mit ' : 'Mit ') + recruit.name + ' gegen ' + next.name, () => actions.pickPilot(recruit.type, next), 'primary');
      encore.append(tryBot);
      again.textContent = 'Mit ' + pilot.name + ' fahren';
    }
    encore.append(again);
  }
  encore.hidden = false;
  if(result.paint)chip('Neuer Lack · '+result.paint);
  if(result.record)chip('Bestzeit '+result.record.toFixed(1)+' s');
  chip('+' + result.credits + ' Spielgeld');
  if (result.points) chip('+' + result.points + ' FP');
  if (result.first && bot.boss) chip('★ ' + leagueTitle(bot.tier).title);
  if (earned.length) chip(earned.some(job => job.key === 'trial') ? '✓ Challenge geschafft' : '✓ Ligaauftrag erfüllt');
  back.textContent = earned.length ? 'Bonus abholen' : 'Zur Liga';
  if (earned.length) back.dataset.bonusTier = String(bot.tier);
  else delete back.dataset.bonusTier;
  banner.classList.toggle('career-win', result.winner === 0);
  banner.classList.add('career-result');
  rewards.hidden = false;
}

export function updateProgress(target, mode, state, actions) {
  const focus = document.activeElement?.dataset;
  const sections = mode === 'career' ? careerScreen(state.career, state.active, state.league, actions)
    : mode === 'tournament' ? tournamentScreen(state, actions) : researchScreen(state, actions);
  target.replaceChildren(...sections);
  if (focus?.league) target.querySelector(`[data-league="${focus.league}"]`)?.focus({ preventScroll: true });
  if (mode === 'career') {
    const picker = target.querySelector('.league-picker');
    const selected = picker.querySelector('[aria-pressed=true]');
    picker.scrollLeft = selected.offsetLeft - picker.offsetLeft - (picker.clientWidth - selected.offsetWidth) / 2;
  }
  if (focus?.researchTab) target.querySelector(`[data-research-tab="${focus.researchTab}"]`)?.focus({ preventScroll: true });
}

export function updateGarageProgress(target, career, actions) {
  const cards = [];
  const lesson = LESSONS[career.training];
  if (lesson) {
    const section = el('section', '', 'garage-lesson');
    section.append(el('h3', 'Trainingsauftrag'), el('b', `${career.training + 1}/${LESSONS.length} · ${lesson.title}`), el('p', lesson.text),
      command(lesson.mode === 'career' ? 'Liga öffnen' : 'Training fortsetzen', () => actions.navigate(lesson.mode)));
    cards.push(section);
  }
  const trophies = LEAGUES.filter(league => leagueStatus(career, league.id).completed);
  if (trophies.length) {
    const shelf = el('section', '', 'garage-lesson');
    shelf.append(el('h3', 'Trophäen'));
    for (const league of trophies) shelf.append(el('b', league.name, 'tech-status'));
    cards.push(shelf);
  }
  const { size, price } = bayOffer(career);
  if (size) cards.push(command(`Garage auf ${size} Plätze erweitern · ${price}`, actions.expand, 'bay-button', career.credits < price));
  target.replaceChildren(...cards);
}
