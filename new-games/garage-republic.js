(function (root) {
  'use strict';

  const M = root.GarageRepublicModel;
  const art = root.GarageRepublicArt;
  const money = new Intl.NumberFormat('de-DE');
  const km = new Intl.NumberFormat('de-DE', {maximumFractionDigits: 1});
  const credits = value => money.format(value) + ' G';
  const time = value => value ? value.toFixed(2).replace('.', ',') + ' s' : '–';
  const keysFor = [
    {left: 'KeyA', right: 'KeyD', gas: 'KeyW', brake: 'KeyS'},
    {left: 'ArrowLeft', right: 'ArrowRight', gas: 'ArrowUp', brake: 'ArrowDown'}
  ];
  const paintNames = ['Gold', 'Eisblau', 'Korallrot', 'Kieselweiß', 'Flieder', 'Moosgrün'];
  const pages = [['parts','Teile'], ['setup','Setup'], ['shop','Handel']];
  const carsText = ['WASD', 'Pfeiltasten'];
  const garageNames = ['Kleine Werkstatt', 'Zweite Hebebühne', 'Motorsporthalle'];

  function create({stage, settings, save, keys, clearInput, sound}) {
    const state = M.load(settings.garageRepublic);
    const seats = [
      {car: state.cars[0].id, page: 'parts', ready: false},
      {car: state.cars[1]?.id ?? 'loan', page: 'parts', ready: false}
    ];
    const panel = document.createElement('main');
    panel.className = 'gr';
    panel.tabIndex = -1;
    panel.setAttribute('aria-label', 'Garage Republic');
    stage.append(panel);
    stage.classList.add('gr-active');
    document.body.classList.add('gr-playing');

    let round = M.unlocked(state);
    let scene = 'garage';
    let race, canvas, ctx, backdrop, raceHud, recap;
    let request = null;
    let notice = '';
    let hudTimer = 0;
    const held = new Map();
    const selected = () => seats.map(seat => M.findCar(state, seat.car));
    const record = () => {
      settings.garageRepublic = state;
      save();
    };

    function offer(p, type, item, label, description = '') {
      const deal = {type, item, car: seats[p].car};
      const quote = M.quote(state, deal);
      const caption = quote ? credits(quote.cost) : '';
      return `<button type="button" class="gr-row" data-offer="${type}" data-item="${item ?? ''}" data-player="${p}"
        ${!quote || quote.cost > state.cash || request ? 'disabled' : ''}>
        <span><strong>${label}</strong>${description ? '<small>' + description + '</small>' : ''}</span>
        ${caption ? '<b>' + caption + '</b>' : ''}
      </button>`;
    }

    function parts(p, car) {
      if (car.id === 'loan') return '<p>Der Leihwagen bleibt im Serienzustand. Wähle im Handel einen eigenen Wagen, sobald ihr euch einen leisten könnt.</p>';
      return Object.entries(M.PARTS).map(([id, part]) => car.parts[id]
        ? `<div class="gr-row gr-installed"><span><strong>${part.name}</strong><small>${part.description}</small></span><b>Verbaut</b></div>`
        : offer(p, 'part', id, part.name, part.description)).join('')
        + offer(p, 'repair', '', 'Motorservice', car.wear ? 'Stellt die Motorleistung wieder her.' : 'Motor in gutem Zustand.');
    }

    function setup(p, car) {
      if (car.id === 'loan') return '<p>Für den Leihwagen ist die Serienabstimmung fest eingestellt.</p>';
      return M.SETUPS.map(profile => `<button type="button" class="gr-row" data-setup="${profile.id}" data-player="${p}" aria-pressed="${car.setup === profile.id}">
          <span><strong>${profile.name}</strong><small>${profile.description}</small></span>${car.setup === profile.id ? '<b>Aktiv</b>' : ''}</button>`).join('')
        + `<div class="gr-paints" role="group" aria-label="Lackierung">${M.COLORS.map((color, i) => {
          const canPaint = state.cash >= 250 && !request;
          return `<button type="button" data-offer="paint" data-player="${p}" data-item="${i}" style="--paint:${color}"
            aria-label="${paintNames[i]} · 250 G" title="${paintNames[i]} · 250 G" aria-pressed="${i === car.color}" ${i === car.color || !canPaint ? 'disabled' : ''}></button>`;
        }).join('')}</div>`;
    }

    function shop(p) {
      return M.MODELS.map((model, i) => {
        const owned = state.cars.some(car => car.model === i);
        const locked = i > M.unlocked(state);
        if (owned || locked || state.cars.length === M.capacity(state)) {
          const reason = owned ? 'Im Besitz' : locked ? M.TRACKS[i].series : 'Garage voll';
          return `<div class="gr-row gr-installed"><span><strong>${model.name}</strong><small>${model.style}</small></span><b>${reason}</b></div>`;
        }
        return offer(p, 'car', i, model.name, model.style);
      }).join('')
        + (state.garage < 2 ? offer(p, 'garage', '', garageNames[state.garage + 1], state.garage ? 'Platz für die komplette Sammlung.' : 'Vier Stellplätze und eine zweite Bühne.') : '')
        + (!state.tools ? offer(p, 'tools', '', 'Diagnosegerät', 'Motorservice kostet dauerhaft weniger.') : '');
    }

    function seatView(p) {
      const seat = seats[p];
      const car = M.findCar(state, seat.car);
      const cars = [...state.cars.map(entry => entry.id), 'loan'];
      const options = cars.filter(id => id !== seats[1 - p].car).map(id => {
        const entry = M.findCar(state, id);
        const name = M.MODELS[entry.model].name + (id === 'loan' ? ' · Leihwagen' : '');
        return `<option value="${id}" ${id === seat.car ? 'selected' : ''}>${name}</option>`;
      });
      return `<section class="gr-seat gr-p${p}" aria-label="Werkstatt Spieler ${p + 1}">
        <header><h2>Spieler ${p + 1}</h2><span>${carsText[p]}</span></header>
        <label class="gr-car-select"><span>Fahrzeug</span><select data-car="${p}">${options.join('')}</select></label>
        <p class="gr-condition">${car.id === 'loan' ? 'Leihwagen · serienmäßig' : km.format(car.km) + ' km · Motor ' + (100 - car.wear) + ' %'}</p>
        <div class="gr-tabs" role="group" aria-label="Werkstattbereich">${pages.map(([id, name]) =>
          `<button type="button" data-page="${id}" data-player="${p}" aria-pressed="${id === seat.page}">${name}</button>`).join('')}</div>
        <div class="gr-rows">${seat.page === 'parts' ? parts(p, car) : seat.page === 'setup' ? setup(p, car) : shop(p)}</div>
        <button type="button" class="gr-ready" data-ready="${p}" aria-pressed="${seat.ready}" ${request ? 'disabled' : ''}>
          ${seat.ready ? '✓ Bereit' : 'Bereit melden'}
        </button>
      </section>`;
    }

    function raceCard() {
      const track = M.TRACKS[round];
      const progress = state.results[round];
      const champ = state.results.at(-1).points >= M.TRACKS.at(-1).target;
      const full = state.cars.length === M.MODELS.length;
      return `<section class="gr-race-card" aria-label="Rennserie">
        <div><label for="gr-track">Rennserie</label>
        <select id="gr-track" data-track>${M.TRACKS.map((row, i) =>
          `<option value="${i}" ${i === round ? 'selected' : ''} ${i > M.unlocked(state) ? 'disabled' : ''}>${row.series} · ${row.name}</option>`).join('')}</select>
        <p>${track.surface} · ${track.laps} ${track.laps === 1 ? 'Runde' : 'Runden'} · Teamziel ${track.target} Punkte · Bestwert ${progress.points}</p>
        ${progress.times.some(Boolean) ? '<p>Bestzeiten · P1 ' + time(progress.times[0]) + ' · P2 ' + time(progress.times[1]) + '</p>' : ''}
        ${champ ? '<p class="gr-champion">Meisterschaft gewonnen' + (full ? ' · Sammlung komplett' : '') + '</p>' : ''}
        </div><div class="gr-race-actions">
          <button type="button" class="gr-primary" data-start ${!seats.every(seat => seat.ready) || request ? 'disabled' : ''}>Rennen starten</button>
          <button type="button" data-swap ${request ? 'disabled' : ''}>Autos tauschen</button>
        </div>
      </section>`;
    }

    function restoreFocus(active) {
      if (!active) return;
      const matching = [...panel.querySelectorAll('button:not(:disabled), select')].find(el =>
        Object.keys(active).length && Object.keys(active).every(key => el.dataset[key] === active[key]));
      matching?.focus({preventScroll: true});
    }

    function garage(focus) {
      scene = 'garage';
      held.clear();
      panel.innerHTML = `<header class="gr-mast">
        <div><h1>Garage Republic</h1><p>${garageNames[state.garage]} · Sammlung ${state.cars.length}/${M.MODELS.length}</p></div>
        <div class="gr-bank"><span>Gemeinsame Kasse</span><strong>${credits(state.cash)}</strong></div>
      </header>
      <div class="gr-hero"><canvas width="${M.WIDTH * 2}" height="556" aria-label="Werkstatt mit den beiden ausgewählten Fahrzeugen"></canvas></div>
      ${raceCard()}
      ${request ? `<section class="gr-proposal" aria-label="Kaufvorschlag">
        <div><strong>Spieler ${request.by + 1} schlägt vor: ${request.name}</strong><p>${credits(request.cost)} aus der Teamkasse</p></div>
        <div><button type="button" class="gr-primary" data-confirm>Spieler ${2 - request.by}: zustimmen</button> <button type="button" data-cancel>Abbrechen</button></div>
      </section>` : ''}
      ${notice ? '<p class="gr-notice" role="status">' + notice + '</p>' : ''}
      <div class="gr-seats">${seats.map((_, p) => seatView(p)).join('')}</div>
      <p class="gr-footer">Lokaler Koop am selben Gerät · WASD und Pfeiltasten oder die eingeblendeten Touch-Tasten · Spielstand in diesem Browser</p>`;
      const visual = panel.querySelector('canvas').getContext('2d');
      visual.scale(2, 2);
      art.workshop(visual, state, selected());
      if (focus) restoreFocus(focus);
    }

    function pad(p) {
      return `<section class="gr-pad gr-p${p}" aria-label="Fahrsteuerung Spieler ${p + 1}">
        <div><strong>Spieler ${p + 1}</strong><small>${carsText[p]}</small></div>
        <div class="gr-pad-buttons">${[['left','←','Links'],['right','→','Rechts'],['brake','↓','Bremse'],['gas','↑','Gas']].map(([id, icon, name]) =>
          `<button type="button" data-drive="${id}" data-player="${p}" aria-label="Spieler ${p + 1}: ${name}">${icon}<small>${name}</small></button>`).join('')}</div>
      </section>`;
    }

    function begin() {
      clearInput();
      race = M.raceFor(round, selected());
      scene = 'race';
      panel.innerHTML = `<header class="gr-mast"><div><h1>${race.course.name}</h1><p>${race.course.series} · Teamziel ${race.course.target} Punkte</p></div>
        <button type="button" data-abort>Zur Werkstatt</button></header>
        <div class="gr-race-hud"><span data-racer="0"></span><strong data-clock></strong><span data-racer="1"></span></div>
        <div class="gr-field"><canvas width="${M.WIDTH * 2}" height="${M.HEIGHT * 2}" aria-label="Top-Down-Rennen"></canvas></div>
        <div class="gr-seats gr-pads">${pad(0)}${pad(1)}</div>`;
      canvas = panel.querySelector('canvas');
      ctx = canvas.getContext('2d');
      ctx.scale(2, 2);
      backdrop = document.createElement('canvas');
      backdrop.width = canvas.width;
      backdrop.height = canvas.height;
      const bg = backdrop.getContext('2d');
      bg.scale(2, 2);
      art.trackBackground(bg, race.course);
      raceHud = panel.querySelectorAll('[data-racer], [data-clock]');
      renderHud();
      panel.focus({preventScroll: true});
      stage.scrollTop = 0;
      sound?.(330, .1);
    }

    function renderHud() {
      const order = M.field(race);
      for (let p = 0; p < 2; p++) {
        const driver = race.drivers[p];
        const place = order.indexOf(driver) + 1;
        const lap = Math.min(race.course.laps, Math.max(1, Math.floor(driver.progress / race.course.length) + 1));
        raceHud[p * 2].textContent = 'P' + (p + 1) + ' · ' + (driver.finish !== null ? 'Ziel · Platz ' + place
          : driver.wrong ? 'Falsche Richtung' : 'Platz ' + place + ' · Runde ' + lap + '/' + race.course.laps);
      }
      raceHud[1].textContent = race.countdown > 0 ? 'Start in ' + Math.ceil(race.countdown)
        : race.elapsed < 1 ? 'LOS!' : time(race.elapsed);
    }

    function results() {
      if (!recap) return;
      scene = 'result';
      held.clear();
      const wonSeries = round === M.TRACKS.length - 1 && recap.firstWin;
      const qualified = recap.points >= race.course.target;
      panel.innerHTML = `<header class="gr-mast"><div><h1>${wonSeries ? 'Meisterschaft gewonnen' : 'Rennergebnis'}</h1><p>${race.course.name} · ${race.course.series}</p></div>
        <div class="gr-bank"><span>Preisgeld</span><strong>+${credits(recap.prize)}</strong></div></header>
        <section class="gr-score">
          <h2>${recap.points} von 17 möglichen Teampunkten</h2>
          <p>${wonSeries ? 'Ihr habt die höchste Rennserie gewonnen.' : recap.firstWin ? 'Die nächste Rennserie ist freigeschaltet.' : qualified ? 'Teamziel erreicht.' : 'Teamziel: ' + race.course.target + ' Punkte.'}</p>
          <div class="gr-seats">${recap.places.map((place, p) => `<article class="gr-seat gr-p${p}"><h3>Spieler ${p + 1}</h3>
            <strong>${recap.times[p] ? 'Platz ' + place : 'Nicht im Ziel'}</strong>
            <p>Zeit ${time(recap.times[p])} · Bestzeit ${time(state.results[round].times[p])}</p></article>`).join('')}</div>
          <button type="button" class="gr-primary" data-return>Zur Werkstatt</button>
        </section>`;
      panel.querySelector('[data-return]').focus();
    }

    function update(dt) {
      if (scene !== 'race') return;
      const control = keys();
      const active = (p, action) => control[keysFor[p][action]] || [...held.values()].some(touch =>
        touch.isConnected && Number(touch.dataset.player) === p && touch.dataset.drive === action);
      M.tick(race, dt, [0, 1].map(p => ({
        gas: active(p, 'gas'), brake: active(p, 'brake'),
        steer: Number(!!active(p, 'right')) - Number(!!active(p, 'left'))
      })));
      hudTimer += dt;
      if (hudTimer > .065) {
        hudTimer = 0;
        renderHud();
      }
      if (race.done) {
        recap = M.settle(state, race, seats.map(seat => seat.car));
        record();
        sound?.(recap.points >= race.course.target ? 740 : 400, .23);
        results();
      }
    }

    panel.addEventListener('change', event => {
      const {car, track} = event.target.dataset;
      if (car !== undefined) {
        seats[Number(car)].car = event.target.value;
        seats[Number(car)].ready = false;
        if (request?.by === Number(car)) request = null;
      } else if (track !== undefined) {
        round = Number(event.target.value);
        seats.forEach(seat => { seat.ready = false; });
      } else return;
      notice = '';
      garage({...event.target.dataset});
    });

    panel.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || button.disabled) return;
      const action = button.dataset;
      const p = Number(action.player);
      if ('drive' in action) return;
      if ('start' in action && seats.every(seat => seat.ready) && !request) {
        begin();
        return;
      }
      notice = '';
      if ('return' in action || 'abort' in action) {
        if ('return' in action && recap?.firstWin) round = M.unlocked(state);
        seats.forEach(seat => { seat.ready = false; });
      } else if ('page' in action) {
        seats[p].page = action.page;
      } else if ('ready' in action) {
        seats[Number(action.ready)].ready = !seats[Number(action.ready)].ready;
      } else if ('swap' in action && !request) {
        [seats[0].car, seats[1].car] = [seats[1].car, seats[0].car];
        seats.forEach(seat => { seat.ready = false; });
      } else if ('setup' in action) {
        const car = selected()[p];
        if (car.id !== 'loan') {
          car.setup = action.setup;
          seats[p].ready = false;
          record();
        }
      } else if ('offer' in action && !request) {
        const item = ['paint', 'car'].includes(action.offer) ? Number(action.item) : action.item;
        const deal = {type: action.offer, item, car: seats[p].car};
        const quote = M.quote(state, deal);
        if (quote && quote.cost <= state.cash) request = {...deal, ...quote, by: p};
      } else if ('confirm' in action && request) {
        if (M.purchase(state, request)) {
          notice = request.name + ' · gekauft.';
          if (request.type === 'car') seats[request.by].car = 'car-' + request.item;
          seats.forEach(seat => { seat.ready = false; });
          record();
          sound?.(580, .1);
        }
        request = null;
      } else if ('cancel' in action) {
        request = null;
      }
      garage({...action});
      if ('offer' in action && request) panel.querySelector('[data-confirm]')?.focus();
      if ('ready' in action && seats.every(seat => seat.ready)) panel.querySelector('[data-start]')?.focus();
      if ('return' in action || 'abort' in action) stage.scrollTop = 0;
    });

    panel.addEventListener('pointerdown', event => {
      const button = event.target.closest('[data-drive]');
      if (!button) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      button.classList.add('held');
      held.set(event.pointerId, button);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      panel.addEventListener(type, event => {
        const button = held.get(event.pointerId);
        held.delete(event.pointerId);
        if (button && ![...held.values()].includes(button)) button.classList.remove('held');
      });
    }
    const release = () => {
      clearInput();
      for (const button of held.values()) button.classList.remove('held');
      held.clear();
    };
    root.addEventListener('blur', release);
    document.addEventListener('visibilitychange', release);
    garage();
    return {
      update,
      draw() {if (scene === 'race') art.renderRace(ctx, race, backdrop);},
      leave() {
        release();
        root.removeEventListener('blur', release);
        document.removeEventListener('visibilitychange', release);
        panel.remove();
        stage.classList.remove('gr-active');
        document.body.classList.remove('gr-playing');
      }
    };
  }

  root.GarageRepublic = {create};
})(globalThis);
