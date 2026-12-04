const DriftDuel = (() => {
  const { STEP, TAU, at, courseFor, makeCar, follow, step, complete, zoneAt, clamp } = DriftPhysics;
  const TEXT = ['←', '→', 'Bremse', 'Drift', 'Gas'];
  const ACTIONS = ['left', 'right', 'brake', 'drift', 'gas'];
  const keyboard = [['KeyA','KeyD','KeyS','Space','KeyW'], ['ArrowLeft','ArrowRight','ArrowDown','Enter','ArrowUp']];

  function create({ ctx, settings, names, online, keys, pointerActive, sound, finish, finishSolo, score, best, botStrength, preview }) {
    const { panel, disk, label, backdrop } = NewGameDrawing;
    const { car: paintCar, VEHICLES, PALETTES } = DriftArt;
    const track = courseFor(settings.t);
    const solo = !online && settings.cpu === 2;
    const againstBot = !online && settings.cpu === 1;
    const playerCount = solo ? 1 : 2;
    const cars = Array.from({ length: playerCount }, (_, i) => makeCar(track, playerCount === 1 ? 0 : i ? 10 : -10));
    const touches = new Map();
    const smoke = [];
    const skid = [];
    const tails = Array(playerCount).fill(null);
    const actuators = Array.from({ length: playerCount }, () => ({}));
    const banked = Array(playerCount).fill(0);
    let remaining = track.time;
    let accumulator = 0;
    let paused = false;
    let ended = false;
    let terrain;

    function buttons(player) {
      const wide = solo || againstBot;
      const x = wide ? 23 : (player === 0 ? 23 : 416);
      const span = wide ? 152 : 73;
      return ACTIONS.map((action, i) => ({ action, text: TEXT[i], x: x + span * i, width: span - 8 }));
    }
    const pads = [buttons(0), ...(solo || againstBot ? [] : [buttons(1)])];

    function touchAction(x, y, player) {
      if (y < 429 || y > 474) return undefined;
      return pads[player]?.find(item => x >= item.x && x <= item.x + item.width)?.action;
    }

    function read(player) {
      const active = new Set();
      for (const [id, point] of touches) {
        if (!pointerActive(id)) { touches.delete(id); continue; }
        if (point.player === player && point.action) active.add(point.action);
      }
      const held = keys();
      const keySet = keyboard[player];
      const altKeys = solo || againstBot ? keyboard[1] : [];
      const action = Object.fromEntries(ACTIONS.map((name, i) => [name, active.has(name) || !!held[keySet[i]] || !!held[altKeys[i]]]));
      actuators[player] = action;
      const touchSteer = active.has('left') || active.has('right');
      return {
        throttle: action.brake ? 0 : action.gas ? 1 : active.has('drift') ? 0.78 : touchSteer ? 0.67 : 0,
        steer: Number(action.right) - Number(action.left), brake: action.brake, drift: action.drift
      };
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
        if (car.speed < 50 || car.speed < 75 && car.ground || car.heat < 0.45 && car.ground) { tails[i] = null; return; }
        const a = car.heading, x = car.x - Math.cos(a) * 10, y = car.y - Math.sin(a) * 10;
        if (smoke.length < 102) {
          const off = (Math.random() - 0.5) * 9;
          smoke.push({ x: x - Math.sin(a) * off, y: y + Math.cos(a) * off, life: .54 + Math.random() * .30,
            drift: car.ground, vx: (Math.random() - 0.5) * 23 + car.vx * .08, vy: (Math.random() - 0.5) * 23 + car.vy * .08 });
        }
        const axle = [-5, 5].map(off => [x - Math.sin(a) * off, y + Math.cos(a) * off]);
        const last = tails[i];
        if (car.ground && last && Math.hypot(axle[0][0] - last[0][0], axle[0][1] - last[0][1]) < 22) {
          skid.push({ a: last, b: axle, life: 1.65 });
        }
        tails[i] = axle;
      });
    }

    function run(dt) {
      accumulator += Math.min(dt, .05);
      const inputs = cars.map((_, i) => preview || againstBot && i === 1 ? null : read(i));
      const botLevel = preview ? 2 : againstBot ? clamp(botStrength(), 0, 2) : 0;
      while (accumulator >= STEP && (preview || remaining > 0)) {
        for (let i = 0; i < cars.length; i++) {
          step(track, cars[i], inputs[i] || follow(track, cars[i], botLevel), STEP);
        }
        accumulator -= STEP;
        if (!preview) remaining = Math.max(0, remaining - STEP);
      }
      dust(dt);
    }

    if (preview) {
      for (let i = 0; i < 245; i++) run(1 / 60);
    }

    function drawTrack() {
      if (!terrain && typeof document !== 'undefined') {
        terrain = document.createElement('canvas'); terrain.width = 800; terrain.height = 480;
        DriftArt.course(terrain.getContext('2d'), track);
      }
      if (terrain) ctx.drawImage(terrain, 0, 0); else DriftArt.course(ctx, track);

      ctx.save(); ctx.beginPath(); ctx.roundRect(5, 74, 790, 335, 15); ctx.clip();
      ctx.lineWidth = 1.45; ctx.lineCap = 'round';
      for (const trace of skid) {
        ctx.strokeStyle = `rgba(15,21,31,${trace.life * .20})`;
        for (let tyre = 0; tyre < 2; tyre++) {
          ctx.beginPath(); ctx.moveTo(...trace.a[tyre]); ctx.lineTo(...trace.b[tyre]); ctx.stroke();
        }
      }
      for (const cloud of smoke) {
        ctx.globalAlpha = cloud.life * (cloud.drift ? .23 : .28);
        disk(ctx, cloud.x, cloud.y, 3 + (1 - cloud.life) * 13, cloud.drift ? '#c1d9e8' : PALETTES[track.id].stone);
      }
      ctx.globalAlpha = 1;
      cars.forEach((car, i) => paintCar(ctx, car, i, track.id === 'night'));
      const active = cars[0].zone % track.zones.length;
      const p = at(track, track.zones[active].start);
      const x = p.x - Math.sin(p.heading) * (track.width + 10);
      const y = p.y + Math.cos(p.heading) * (track.width + 10);
      ctx.lineWidth = 1;
      ctx.strokeStyle = PALETTES[track.id].zone;
      ctx.beginPath(); ctx.arc(x, y, 5.2 + Math.sin(remaining * 5) * 1.4, 0, TAU); ctx.stroke();
      ctx.restore();
    }

    function driverHud(car, i) {
      const x = i === 0 ? 15 : 517;
      const w = 268;
      const paint = VEHICLES[i];
      panel(ctx, x, 9, w, 56, '#18263a', 9, paint.dark);
      label(ctx, (names[i] || (i === 0 ? 'Spieler 1' : 'Spieler 2')).slice(0, 19), x + 12, 20, 12, paint.edge, 'left', 650);
      label(ctx, Math.round(car.score).toLocaleString('de-DE'), x + 12, 43, 26, paint.line, 'left', 850);
      const gain = Math.round(car.pending);
      const bank = car.flash > 0 && car.bank > 0;
      if (gain || bank) label(ctx, gain ? `+${gain}` : `+${car.bank} ✓`, x + 170, 45, 16, paint.line, 'right');
      const speed = Math.round(car.speed * 0.95);
      label(ctx, `${speed} km/h`, x + w - 12, 19, 12, '#aebed4', 'right');
      const zone = zoneAt(track, car.zone);
      const inZone = car.progress >= zone.start && car.progress <= zone.end;
      const status = car.flash > 0 && car.notice ? car.notice : inZone ? (car.style > 0 ? 'Drift' : 'Wertungszone') : `Zone ${car.zone % track.zones.length + 1}/${track.zones.length}`;
      label(ctx, status, x + w - 12, 34, 11, car.style > 0 ? '#ffddb3' : '#a9bed5', 'right');
      label(ctx, car.chain ? `×${(1 + car.chain * 0.19).toFixed(1).replace('.', ',')}` : '', x + w - 12, 52, 11.5, '#acc8d7', 'right');
      if (car.style > 0) {
        panel(ctx, x + 13, 61, (w - 26) * car.style, 2.2, paint.line, 1);
      }
    }

    function hud() {
      cars.forEach(driverHud);
      label(ctx, track.name, 400, 18, 18, '#e8eefc', 'center', 800);
      label(ctx, `${Math.ceil(remaining)} s`, 400, 45, 26, remaining < 11 ? '#fbb585' : '#f5f6ff', 'center', 850);
      if (solo) {
        label(ctx, `Bestleistung auf dieser Strecke · ${best().toLocaleString('de-DE')}`, 775, 22, 13, PALETTES[track.id].zone, 'right');
        label(ctx, 'Drift in der Kurve halten, bis du die Zone verlässt.', 775, 45, 12, '#a9bed5', 'right');
      }
    }

    function controls() {
      pads.forEach((pad, i) => {
        const color = VEHICLES[i];
        panel(ctx, pad[0].x, 421, pad.at(-1).x + pad.at(-1).width - pad[0].x, 2, color.dark, 1);
        for (const item of pad) {
          const active = actuators[i][item.action];
          panel(ctx, item.x, 431, item.width, 41, active ? color.dark : '#162941', 8, active ? color.line : '#44627c');
          label(ctx, item.text, item.x + item.width / 2, 451, item.action === 'left' || item.action === 'right' ? 23 : 14, active ? color.edge : '#c5d8eb');
        }
      });
    }

    return {
      free: true,
      inputPlayer(x) { return !solo && !againstBot && x >= 400 ? 1 : 0; },
      click(x, y, player, id) {
        if (paused || ended) return;
        const action = touchAction(x, y, player);
        if (action) touches.set(id, { player, action });
      },
      dragMove(x, y, player, id) {
        if (touches.has(id)) touches.set(id, { player, action: touchAction(x, y, player) });
      },
      dragEnd(_x, _y, _player, id) { touches.delete(id); },
      dragCancel(_player, id) { touches.delete(id); },
      key(key) {
        if (!online && key === 'KeyP' && !ended) { paused = !paused; touches.clear(); }
      },
      update(dt) {
        if (paused || ended || preview) return;
        run(dt);
        cars.forEach((car, i) => {
          if (car.score > banked[i]) { sound(i ? 484 : 534, 0.075, 'triangle'); banked[i] = car.score; }
        });
        if (remaining > 0) return;
        ended = true;
        cars.forEach(complete);
        const [left, right = 0] = cars.map(car => car.score);
        score(left, right);
        if (solo) finishSolo(left, `${track.name} · bester Drift ${cars[0].best}`);
        else finish(left === right ? 0 : left > right ? 1 : 2);
      },
      draw() {
        ctx.save(); backdrop(ctx, '#14243b', '#10172a');
        hud(); drawTrack(); controls();
        if (paused) {
          panel(ctx, 257, 192, 286, 96, '#101e34ed', 15, '#6d95ad');
          label(ctx, 'Pause', 400, 222, 26);
          label(ctx, 'P drücken, um weiterzufahren', 400, 259, 14, '#c2d7e4');
        }
        ctx.restore();
      }
    };
  }

  return { create, trackName: target => courseFor(target).name };
})();
