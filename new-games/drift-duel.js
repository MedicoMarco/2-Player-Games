const DriftDuel = (() => {
  const { STEP, TAU, GOLD_HOLD, angle, makeCar, follow, assist, step, clamp } = DriftPhysics;
  const { SPAN } = DriftRoute;
  const { PAINTS, MEDALS, open, record, progress, unlocked, medals, sectors, ghost, ghostCapture, ghostAt } = DriftJourney;
  const TEXT = ['←', '→', 'Bremse', 'Angriff'];
  const ACTIONS = ['left', 'right', 'brake', 'attack'];
  const KEYBOARD = [['KeyA','KeyD','KeyS','Space'], ['ArrowLeft','ArrowRight','ArrowDown','Enter']];
  const POSE = ['x','y','heading','speed','slip','score','pending','chain','style','progress','frontier','zone','best','maxChain','banks','flash','bank','heat','paint','lastBankZone','started','line','apexHold'];
  const NOTES = ['', 'Zurück auf der Strecke', 'Dreher · Serie verloren', 'Strecke verlassen', 'Goldlinie · ×1,65', 'Goldlinie verpasst'];
  const SIZE = [3, 5, 7];
  const choice = value => SIZE.includes(value) ? value : 3;
  const routeSeed = () => Math.floor(Math.random() * 4294967296);
  const km = n => `${(Math.max(0, n) / 1000).toFixed(2).replace('.', ',')} km`;

  function create({ ctx, settings, names, online, role = 0, mirror = false, seed = routeSeed(), target = settings.t, keys = () => ({}),
    pointerActive = () => false, sound = () => {}, save = () => {}, send, restart, botStrength = () => 1, preview }) {
    const { panel, disk, label, backdrop } = NewGameDrawing;
    const { VEHICLES, tiles, car: paintCar } = DriftArt;
    const track = DriftRoute.make(seed);
    const scenery = tiles(track);
    const solo = !online && settings.cpu === 2;
    const againstBot = !online && settings.cpu === 1;
    const split = !online && !solo && !againstBot && !preview;
    const carCount = solo ? 1 : 2;
    const cars = Array.from({ length: carCount }, (_, i) => makeCar(track, carCount === 1 ? 0 : i ? 10 : -10));
    const cameras = cars.map(car => ({ x: car.x + 59, y: car.y, zoom: split ? 1.09 : 1.72, ready: false }));
    const profile = open(settings.driftJourney);
    cars.forEach((car, i) => { car.paint = i === role ? profile.paint : 0; car.started = 0; car.recent = 0; });
    const boards = sectors(choice(target), carCount);
    const savedGhost = solo ? ghost(settings.driftGhost) : null;
    const reference = savedGhost?.seed === seed && savedGhost.target === boards.size ? savedGhost : null;
    const recorder = solo && !preview ? ghostCapture(seed, boards.size, savedGhost) : null;
    let ghostTime = 0, ghostFinished = false, rival = null, ghostNew = false;
    let result = boards.snapshot();
    let presentation = null;
    let lastResult = 0;
    const touches = new Map(), visited = new Set();
    const smoke = [], skid = [], tails = Array(carCount).fill(null);
    const actuators = Array.from({ length: carCount }, () => ({}));
    let accumulator = 0, elapsed = 0, sentAt = 0, profileAt = 0, savedBanks = 0, heardScore = 0;
    let dirty = false, garage = false, garageTab = 0, paused = false, priorPause = false;
    let unlock = '', unlockUntil = 0;
    let counter = 0, received = -1, targets = null;

    function buttons(player) {
      const start = split ? (player === 0 ? 23 : 416) : 23;
      const span = split ? 91 : 190;
      return ACTIONS.map((action, i) => ({ action, text: TEXT[i], x: start + span * i, width: span - 8 }));
    }
    const pads = cars.map((_, i) => buttons(i));

    function touchAction(x, y, player) {
      if (y < 429 || y > 474 || !online && !split && player > 0) return undefined;
      return pads[player]?.find(item => x >= item.x && x <= item.x + item.width)?.action;
    }

    function read(player) {
      const active = new Set();
      for (const [id, point] of touches) {
        if (!pointerActive(id)) { touches.delete(id); continue; }
        if (point.player === player && point.action) active.add(point.action);
      }
      const held = keys(), aliases = solo || againstBot ? KEYBOARD[1] : [];
      const action = Object.fromEntries(ACTIONS.map((name, i) => [name, active.has(name) || !!held[KEYBOARD[player][i]] || !!held[aliases[i]]]));
      actuators[player] = action;
      const start = action.left || action.right || action.attack || held[player ? 'ArrowUp' : 'KeyW'];
      if (start) cars[player].started = 1;
      return { steer: Number(action.right) - Number(action.left), brake: action.brake, attack: action.attack };
    }

    function flush() {
      if (!dirty || preview) return;
      dirty = false; profileAt = elapsed;
      settings.driftJourney = profile;
      save();
    }

    function collect(car) {
      if (preview) return;
      visited.add(track.biome(Math.floor(car.frontier / SPAN)).id);
      const earned = Math.max(0, car.banks - savedBanks);
      const scoredBiome = earned ? track.biome(car.lastBankZone + 1).id : undefined;
      const change = record(profile, car, visited, earned, scoredBiome);
      savedBanks = Math.max(savedBanks, car.banks);
      dirty ||= change.changed;
      if (change.unlocks.length) {
        unlock = `${change.unlocks.map(i => PAINTS[i].name).join(' · ')} freigeschaltet`;
        unlockUntil = elapsed + 5.2;
        sound(750, 0.13, 'triangle');
        flush();
      } else if (elapsed - profileAt > 3.2) flush();
    }

    function dust(dt) {
      for (let i = smoke.length - 1; i >= 0; i--) {
        const cloud = smoke[i];
        cloud.life -= dt; cloud.x += cloud.vx * dt; cloud.y += cloud.vy * dt;
        if (cloud.life <= 0) smoke.splice(i, 1);
      }
      for (let i = skid.length - 1; i >= 0; i--) {
        skid[i].life -= dt;
        if (skid[i].life <= 0) skid.splice(i, 1);
      }
      cars.forEach((car, i) => {
        if (car.speed < 50 || car.ground && (car.speed < 75 || car.heat < 0.45)) { tails[i] = null; return; }
        const a = car.heading, x = car.x - Math.cos(a) * 10, y = car.y - Math.sin(a) * 10;
        if (smoke.length < 115) {
          const off = (Math.random() - 0.5) * 9;
          smoke.push({ x: x - Math.sin(a) * off, y: y + Math.cos(a) * off, life: .54 + Math.random() * .30,
            drift: car.ground, vx: (Math.random() - 0.5) * 23, vy: (Math.random() - 0.5) * 23 });
        }
        const axle = [-5, 5].map(off => [x - Math.sin(a) * off, y + Math.cos(a) * off]);
        const last = tails[i];
        if (car.ground && last && Math.hypot(axle[0][0] - last[0][0], axle[0][1] - last[0][1]) < 22) skid.push({ a: last, b: axle, life: 1.65 });
        tails[i] = axle;
      });
    }

    function snapshot() {
      const drivers = cars.map((car, i) => [ ...POSE.map(k => Math.round(car[k] * 1000) / 1000), Number(car.ground),
        Math.max(0, NOTES.indexOf(car.notice)), ACTIONS.reduce((bits, name, n) => bits | (actuators[i][name] ? 1 << n : 0), 0) ]);
      return { counter: counter++, drivers, result };
    }

    function receive(message) {
      if (!mirror || !Number.isSafeInteger(message?.counter) || message.counter <= received
        || !Array.isArray(message.drivers) || message.drivers.length !== carCount || message.drivers.some(row =>
          !Array.isArray(row) || row.length !== POSE.length + 3 || row.some(n => !Number.isFinite(n) || Math.abs(n) > 1e10))) return;
      received = message.counter;
      targets = message.drivers;
      result = acceptResult(message.result, carCount) || result;
    }

    function updateMirror(dt) {
      if (!targets) return;
      cars.forEach((car, i) => {
        const row = targets[i];
        const catchUp = Math.hypot(row[0] - car.x, row[1] - car.y) > 106 ? 1 : 1 - Math.exp(-dt * 17);
        car.x += (row[0] - car.x) * catchUp; car.y += (row[1] - car.y) * catchUp;
        car.heading += angle(row[2] - car.heading) * catchUp;
        for (let j = 3; j < POSE.length; j++) car[POSE[j]] = row[j];
        car.ground = Boolean(row[POSE.length]);
        car.notice = NOTES[row[POSE.length + 1]] || '';
        actuators[i] = Object.fromEntries(ACTIONS.map((name, n) => [name, !!(row[POSE.length + 2] & 1 << n)]));
      });
    }

    function installResult() {
      if (!result.last || result.last.number === lastResult) return;
      lastResult = result.last.number;
      presentation = { ...result.last, until: elapsed + 4.2 };
    }

    function updateGhost(car) {
      if (!recorder || !car.started || ghostFinished) return;
      ghostTime += STEP * 1000;
      recorder.frame(car, ghostTime);
      if (car.zone < boards.size * 3) return;
      ghostFinished = true;
      const capture = recorder.finish(car.score, ghostTime);
      if (capture) {
        settings.driftGhost = capture;
        ghostNew = true;
        save();
      }
    }

    function run(dt) {
      elapsed += dt;
      if (mirror) {
        if (!targets) return;
        updateMirror(dt);
      } else {
        accumulator += Math.min(dt, .05);
        const inputs = cars.map((_, i) => preview || againstBot && i === 1 ? null : read(i));
        const strength = preview ? 2 : againstBot ? clamp(botStrength(), 0, 2) : 0;
        while (accumulator >= STEP) {
          cars.forEach((car, i) => {
            const input = inputs[i];
            if (!input) {
              car.started = 1;
              step(track, car, follow(track, car, strength), STEP);
              return;
            }
            car.recent = input.steer ? .43 : Math.max(0, car.recent - STEP);
            step(track, car, assist(track, car, { ...input, recent: car.recent, started: car.started }), STEP);
          });
          boards.update(cars);
          if (recorder && !ghostFinished) updateGhost(cars[0]);
          accumulator -= STEP;
        }
        result = boards.snapshot();
        if (send && elapsed - sentAt >= .042) { sentAt = elapsed; send(snapshot()); }
      }
      const driver = cars[role];
      if (driver.score > heardScore && !preview) { sound(530, .075, 'triangle'); heardScore = driver.score; }
      rival = !ghostFinished ? ghostAt(reference, ghostTime) : null;
      installResult(); collect(driver); dust(dt);
      cars.forEach((car, i) => {
        const cam = cameras[i], p = track.at(car.progress + 91);
        const followX = car.x + Math.min(88, 59 + car.speed * .14);
        const followY = car.y + clamp(p.y - car.y, -85, 85) * .33;
        const t = !cam.ready || Math.hypot(cam.x - followX, cam.y - followY) > 220 ? 1 : 1 - Math.exp(-dt * 7.6);
        cam.x += (followX - cam.x) * t; cam.y += (followY - cam.y) * t;
        cam.zoom += ((split ? 1.11 : 1.76) - clamp(car.speed / 190, 0, 1) * (split ? .09 : .17) - cam.zoom) * t;
        cam.ready = true;
      });
    }

    if (preview) for (let i = 0; i < 235; i++) run(1 / 60);

    function scene(i, viewX, viewW) {
      const cam = cameras[i];
      const zoom = cam.zoom;
      const left = cam.x - viewW / (2 * zoom), top = cam.y - 168 / zoom;
      ctx.save(); ctx.beginPath(); ctx.roundRect(viewX, 74, viewW, 336, 13); ctx.clip();
      ctx.translate(viewX, 74); ctx.scale(zoom, zoom); ctx.translate(-left, -top);
      scenery(ctx, left, left + viewW / zoom);
      ctx.lineWidth = 1.45; ctx.lineCap = 'round';
      for (const trace of skid) {
        ctx.strokeStyle = `rgba(15,21,31,${trace.life * .20})`;
        for (let tyre = 0; tyre < 2; tyre++) { ctx.beginPath(); ctx.moveTo(...trace.a[tyre]); ctx.lineTo(...trace.b[tyre]); ctx.stroke(); }
      }
      for (const cloud of smoke) {
        ctx.globalAlpha = cloud.life * (cloud.drift ? .23 : .28);
        disk(ctx, cloud.x, cloud.y, 3 + (1 - cloud.life) * 13, cloud.drift ? '#c1d9e8' : '#cbb4a4');
      }
      ctx.globalAlpha = 1;
      if (rival) paintCar(ctx, rival, i, false, 1, true);
      for (const index of carCount === 1 ? [0] : [1 - i, i]) {
        const car = cars[index];
        paintCar(ctx, car, index, track.biome(Math.floor(car.x / SPAN)).id === 'night', car.paint);
      }
      const marker = track.at(track.zone(cars[i].zone).start);
      const color = track.biome(Math.floor(marker.x / SPAN)).accent;
      ctx.lineWidth = 1.35; ctx.strokeStyle = color;
      ctx.beginPath(); ctx.arc(marker.x + Math.sin(marker.heading) * (track.width + 9),
        marker.y - Math.cos(marker.heading) * (track.width + 9), 6 + Math.sin(elapsed * 6) * 1.4, 0, TAU); ctx.stroke();
      ctx.restore();
      if (!cam.ready) return;
      const district = track.biome(Math.floor(cars[i].progress / SPAN));
      panel(ctx, viewX + 9, 82, 113, 24, '#172838d9', 7, district.accent + '99');
      label(ctx, district.name, viewX + 65, 94, 13, district.accent);
      if (!cars[i].started) {
        const textWidth = Math.min(335, viewW - 28), x = viewX + (viewW - textWidth) / 2;
        panel(ctx, x, 342, textWidth, 33, '#182a41e5', 8, '#7495b8');
        label(ctx, 'Lenke zum Losfahren', x + textWidth / 2, 359, 16, '#ebf5ff');
      }
    }

    function driverHud(car, i) {
      const x = i === 0 ? 15 : 517, w = 268;
      const paint = VEHICLES[i];
      panel(ctx, x, 9, w, 56, '#18263a', 9, paint.dark);
      label(ctx, (names[i] || (i === 0 ? 'Spieler 1' : 'Spieler 2')).slice(0, 19), x + 12, 20, 12, paint.edge, 'left', 650);
      label(ctx, Math.round(car.score).toLocaleString('de-DE'), x + 12, 43, 26, paint.line, 'left', 850);
      const gain = Math.round(car.pending), confirmed = car.flash > 0 && car.bank > 0;
      if (gain || confirmed) label(ctx, gain ? `+${gain}` : `+${car.bank} ✓`, x + 168, 45, 16, paint.line, 'right');
      label(ctx, `${Math.round(car.speed * 0.95)} km/h`, x + w - 12, 19, 12, '#aebed4', 'right');
      const zone = track.zone(car.zone);
      const inZone = car.progress >= zone.start && car.progress <= zone.end;
      const status = car.flash > 0 && car.notice ? car.notice : inZone ? (car.line === 2 ? `Goldlinie ${car.apexHold >= GOLD_HOLD ? '✓' : ''}`.trim() : car.style > 0 ? 'Drift' : 'Wertungszone') : km(car.frontier);
      label(ctx, status, x + w - 12, 34, 11, car.line === 2 || car.style > 0 ? '#ffddb3' : '#a9bed5', 'right');
      if (car.chain) label(ctx, `×${(1 + car.chain * .19).toFixed(1).replace('.', ',')}`, x + w - 12, 52, 11.5, '#acc8d7', 'right');
      if (car.style > 0) panel(ctx, x + 13, 61, (w - 26) * car.style, 2.2, paint.line, 1);
    }

    function hud() {
      cars.forEach(driverHud);
      label(ctx, `Sektor ${result.counted[role] + 1} · ${cars[role].zone % boards.size}/${boards.size} Kurven`, 400, 18, 14, '#e8eefc');
      if (solo) {
        if (rival) {
          const delta = cars[0].score - rival.score;
          label(ctx, `Rekordgeist  ${delta >= 0 ? '+' : '−'}${Math.abs(delta)} P`, 776, 22, 15, '#f4d899', 'right');
          label(ctx, 'Deine Punktedifferenz', 776, 46, 12, '#a6bed5', 'right');
        } else {
          label(ctx, ghostNew ? 'Rekordgeist gespeichert' : `Rekord ${profile.score.toLocaleString('de-DE')} Punkte`, 776, 22, 14, '#bed7f0', 'right');
          label(ctx, `Weiteste Fahrt ${km(profile.distance)}`, 776, 45, 13, '#a6bed5', 'right');
        }
      }
      if (online) label(ctx, `Sektorsiege ${result.wins[0]} : ${result.wins[1]}`, 400, 44, 16, '#f4e4bc');
      else {
        panel(ctx, 324, 35, 152, 27, '#233651', 7, '#7896ac');
        label(ctx, `Garage · G${solo ? '' : ` · ${result.wins[0]}:${result.wins[1]}`}`, 400, 49, 13, '#e3effe');
      }
    }

    function controls() {
      const drivers = split ? [0, 1] : [role];
      for (const i of drivers) {
        const pad = pads[i], color = VEHICLES[i];
        panel(ctx, pad[0].x, 421, pad.at(-1).x + pad.at(-1).width - pad[0].x, 2, color.dark, 1);
        for (const item of pad) {
          const active = actuators[i][item.action];
          panel(ctx, item.x, 431, item.width, 41, active ? color.dark : '#162941', 8, active ? color.line : '#44627c');
          label(ctx, item.text, item.x + item.width / 2, 451, item.action === 'left' || item.action === 'right' ? 24 : 15,
            item.action === 'attack' ? '#ffd998' : active ? color.edge : '#c5d8eb');
        }
      }
    }

    function showGarage() {
      if (online) return;
      if (!garage) { priorPause = paused; paused = true; }
      else { paused = priorPause; }
      garage = !garage;
      touches.clear();
    }

    function paintCard(i) {
      const x = 56 + i % 2 * 346, y = 155 + Math.floor(i / 2) * 73;
      const w = 332, h = 63;
      return { x, y, w, h };
    }

    function garagePage() {
      panel(ctx, 36, 82, 728, 311, '#122337f5', 17, '#6d92ae');
      label(ctx, 'Garage', 59, 106, 22, '#eaf2ff', 'left');
      label(ctx, 'Schließen · G', 736, 106, 15, '#cfdeea', 'right');
      const tabs = solo ? ['Lackierungen', 'Landschaftsmedaillen', 'Rekordgeist'] : ['Lackierungen', 'Landschaftsmedaillen'];
      for (const [i, title] of tabs.entries()) {
        const x = 56 + i * 198;
        panel(ctx, x, 121, 186, 27, garageTab === i ? '#305273' : '#203348', 6, '#526d87');
        label(ctx, title, x + 93, 134, 13, '#e3edff');
      }
      if (garageTab === 2) {
        const replay = ghostNew ? settings.driftGhost : savedGhost;
        label(ctx, 'Fahre dieselbe Route gegen deine beste Fahrt.', 56, 184, 20, '#ebf4ff', 'left');
        label(ctx, 'Gewertet werden die ersten drei Sektoren. Deine Endlosfahrt geht danach weiter.', 56, 215, 15, '#b9cde3', 'left');
        if (replay) label(ctx, `${replay.score.toLocaleString('de-DE')} Punkte · ${(replay.time / 1000).toFixed(1).replace('.', ',')} s`, 56, 254, 19, '#f4d898', 'left');
        else label(ctx, 'Fahre drei Sektoren mit Driftpunkten, um den ersten Geist zu speichern.', 56, 254, 15, '#b9cde3', 'left');
        panel(ctx, 56, 293, 266, 44, replay ? '#345c63' : '#203348', 8, '#6d92ae');
        label(ctx, 'Gegen Rekordgeist starten', 189, 315, 15, replay ? '#def5e6' : '#98a9b9');
        panel(ctx, 337, 293, 234, 44, '#25435e', 8, '#6d92ae');
        label(ctx, 'Diese Route neu fahren', 454, 315, 15, '#def0ff');
        return;
      }
      if (garageTab === 1) {
        for (const [i, biome] of DriftRoute.BIOMES.entries()) {
          const x = 56, y = 155 + i * 40, best = profile.biomeBest[biome.id], tier = medals(best);
          panel(ctx, x, y, 678, 34, '#253b55', 6, biome.accent + '59');
          label(ctx, biome.name, x + 16, y + 17, 15, biome.accent, 'left');
          label(ctx, '●'.repeat(tier) + '○'.repeat(MEDALS.length - tier), 282, y + 17, 16, '#efc588');
          label(ctx, `Bester Drift ${best}`, 443, y + 17, 14, '#e5f4ff');
          label(ctx, tier === MEDALS.length ? 'Gold erreicht' : `Nächste Medaille bei ${MEDALS[tier]}`, x + 662, y + 17, 13, '#b9cade', 'right');
        }
        label(ctx, 'Pro Landschaft zählen 100, 180 und 260 Punkte in einem Drift.', 400, 375, 13, '#bed2e5');
        return;
      }
      for (let i = 0; i < PAINTS.length; i++) {
        const item = PAINTS[i], { x, y, w, h } = paintCard(i), active = unlocked(profile, i);
        panel(ctx, x, y, w, h, active ? '#25425b' : '#223247', 8, i === profile.paint ? '#beeacc' : '#49617d');
        disk(ctx, x + 23, y + 23, 8, item.color || VEHICLES[0].base);
        label(ctx, `${item.name}${i === profile.paint ? ' · Ausgewählt' : ''}`, x + 42, y + 20, 16, '#ebf4ff', 'left');
        const metric = i === 0 ? 'Grundlackierung' : active ? 'Freigeschaltet · antippen zum Auswählen' : `${item.detail} · ${Math.min(item.target, progress(profile, i))}/${item.target}`;
        label(ctx, metric, x + 13, y + 48, 13, active ? '#b9ebd2' : '#b5cbe3', 'left');
      }
    }

    return {
      seed,
      free: true,
      inputPlayer(x) { return split && x >= 400 ? 1 : 0; },
      receive,
      snapshot,
      paint(i, selected) { if (cars[i] && Number.isInteger(selected) && PAINTS[selected]) cars[i].paint = selected; },
      click(x, y, player, id) {
        if (garage) {
          if (y <= 129 && x > 624) { showGarage(); return; }
          if (y >= 121 && y <= 148 && x >= 56 && x <= (solo ? 638 : 440)) { garageTab = Math.floor((x - 56) / 198); return; }
          if (garageTab === 2 && y >= 293 && y <= 337) {
            const replay = ghostNew ? settings.driftGhost : savedGhost;
            if (replay && x >= 56 && x <= 322) { flush(); restart?.(replay.seed, replay.target); }
            if (x >= 337 && x <= 571) { flush(); restart?.(seed, boards.size); }
          }
          if (garageTab) return;
          const i = PAINTS.findIndex((_, p) => {
            const r = paintCard(p);
            return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
          });
          if (unlocked(profile, i)) { profile.paint = i; cars[role].paint = i; dirty = true; flush(); }
          return;
        }
        if (!online && x >= 324 && x <= 476 && y >= 35 && y <= 63) { showGarage(); return; }
        if (paused) return;
        const action = touchAction(x, y, player);
        if (action) touches.set(id, { player, action });
      },
      dragMove(x, y, player, id) { if (touches.has(id)) touches.set(id, { player, action: touchAction(x, y, player) }); },
      dragEnd(_x, _y, _player, id) { touches.delete(id); },
      dragCancel(_player, id) { touches.delete(id); },
      key(key) {
        if (key === 'KeyG') showGarage();
        if (!online && key === 'KeyP' && !garage) { paused = !paused; touches.clear(); }
      },
      update(dt) { if (!paused && !preview) run(dt); },
      leave() { flush(); },
      draw() {
        ctx.save(); backdrop(ctx, '#14243b', '#10172a');
        hud();
        if (split) { scene(0, 4, 392); scene(1, 404, 392); }
        else scene(role, 4, 792);
        controls();
        if (presentation && elapsed < presentation.until) {
          const { number, totals, winner } = presentation;
          const text = solo ? `${totals[0]} Punkte` : winner < 0 ? `Remis · ${totals[0]} : ${totals[1]}`
            : `${winner === role && !split ? 'Du gewinnst' : names[winner]} · ${totals[0]} : ${totals[1]}`;
          panel(ctx, 252, 371, 296, 31, '#172c3fef', 7, '#91bdc3');
          label(ctx, `Sektor ${number} · ${text}`, 400, 387, 14, '#ebf6f7');
        }
        if (unlock && elapsed < unlockUntil) {
          panel(ctx, 178, 80, 444, 31, '#173547eb', 8, '#b7eaad');
          label(ctx, unlock, 400, 96, 14, '#e9ffd7');
        }
        if (garage) garagePage();
        else if (paused) {
          panel(ctx, 257, 192, 286, 96, '#101e34ed', 15, '#6d95ad');
          label(ctx, 'Pause', 400, 222, 26);
          label(ctx, 'P drücken, um weiterzufahren', 400, 259, 14, '#c2d7e4');
        }
        ctx.restore();
      }
    };
  }

  function acceptResult(data, drivers) {
    const numbers = (xs, count) => Array.isArray(xs) && xs.length === count && xs.every(n => Number.isSafeInteger(n) && n >= 0);
    if (!data || !numbers(data.wins, 2) || !numbers(data.counted, drivers)) return null;
    if (data.last && (!Number.isSafeInteger(data.last.number) || data.last.number < 1
      || !numbers(data.last.totals, drivers) || ![-1, 0, 1].includes(data.last.winner))) return null;
    return data;
  }

  return { create, sectionName: target => `${choice(target)} Kurven je Sektor`, paintChoice: settings => open(settings.driftJourney).paint };
})();
