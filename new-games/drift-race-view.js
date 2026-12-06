const DriftRaceView = (() => {
  const { panel, disk, label, backdrop } = NewGameDrawing;
  const { VEHICLES, tiles, car: paint } = DriftArt;
  const { SPAN } = DriftRoute;
  const { order, formatTime, CONTROLS, REQUIRED_DRIFTS, interpolate } = DriftRaceModel;
  const { clamp } = DriftPhysics;
  const buttons = [['←',1], ['→',2], ['Bremse',4], ['Drift',8]];
  const pads = buttons.map(([text, bit], i) => ({ text, bit, x: 16 + i * 194, width: 185 }));

  function create(ctx, track, names, me, title, challenge) {
    const terrain = tiles(track);
    const camera = { x: 90, y: 0, ready: false };
    let frame = null, drawn = null;
    function update(value, dt, remote) {
      if (!value) return;
      frame = value;
      drawn = remote ? interpolate(drawn, frame.cars, dt) : frame.cars;
      const car = drawn[me], ahead = track.at(car.frontier + 82);
      const x = car.x + Math.min(87, 54 + car.speed * .16);
      const y = car.y + clamp(ahead.y - car.y, -85, 85) * .32;
      const f = !camera.ready || Math.hypot(x - camera.x, y - camera.y) > 180 ? 1 : 1 - Math.exp(-dt * 9);
      camera.x += (x - camera.x) * f; camera.y += (y - camera.y) * f; camera.ready = true;
    }

    function pct(world) { return clamp((world - 35) / (track.raceEnd - 35), 0, 1); }

    function drawRoad() {
      const zoom = 1.62, width = 792, height = 328;
      const left = camera.x - width / zoom / 2, top = camera.y - height / zoom / 2;
      ctx.save(); ctx.beginPath(); ctx.roundRect(4, 86, width, height, 13); ctx.clip();
      ctx.translate(4, 86); ctx.scale(zoom, zoom); ctx.translate(-left, -top);
      terrain(ctx, left, left + width / zoom);
      for (const i of [...drawn.keys()].filter(i => i !== me).concat(me)) {
        const car = drawn[i];
        if (car.gone || car.x < left - 40 || car.x > left + width / zoom + 40) continue;
        const biome = track.biome(Math.floor(car.x / SPAN));
        if (car.turbo > 0) {
          ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.heading);
          const flare = ctx.createLinearGradient(-33, 0, -11, 0);
          flare.addColorStop(0, '#ffb24c00'); flare.addColorStop(1, '#fff1b1');
          panel(ctx, -34, -4, 22, 8, flare, 3); ctx.restore();
        } else if (Math.abs(car.slip) > .27 && !car.finish && car.speed > 69) {
          for (let j = 0; j < 5; j++) {
            const len = 12 + j * 5, dust = Math.sin(frame.clock / 158 + j) * j;
            disk(ctx, car.x - Math.cos(car.heading) * len, car.y - Math.sin(car.heading) * len + dust, 3.2 + j * 1.1, '#e1e9f04c');
          }
        }
        paint(ctx, car, i, biome.id === 'night', 0);
      }
      ctx.restore();
    }

    function top() {
      const car = drawn[me], rank = order(frame.cars);
      label(ctx, title, 17, 15, 15, '#e5f1ff', 'left');
      const meters = Math.round(pct(car.frontier) * (track.raceEnd - 35));
      label(ctx, `${Math.floor(pct(car.frontier) * 100)} % · ${meters} / ${track.raceEnd - 35} m`, 400, 16, 16, '#ebf5ff');
      label(ctx, formatTime((car.finish || frame.clock / 1000)), 780, 16, 16, '#f5dc9d', 'right');
      panel(ctx, 19, 34, 760, 9, '#304766', 3);
      const width = pct(car.frontier) * 760;
      if (width > 0) panel(ctx, 19, 34, width, 9, '#75dfdb', 3);
      for (let i = 0; i < drawn.length; i++) {
        if (drawn[i].gone) continue;
        const x = 19 + pct(drawn[i].frontier) * 760;
        disk(ctx, x, 38 + (i % 3 - 1) * 3, i === me ? 5.3 : 3.3, VEHICLES[i].base);
      }
      const own = rank.indexOf(me) + 1;
      const progress=frame.driftRules?`  ·  gewertet ${Math.min(car.banks,REQUIRED_DRIFTS)}/${REQUIRED_DRIFTS}`:'';
      const status = `${Math.round(car.speed * .95)} km/h  ·  ${car.score} Driftpunkte${progress}${car.turbo > 0 ? '  ·  Schwung' : ''}`;
      label(ctx, status, 19, 65, 14, car.turbo > 0 ? '#ffd281' : '#c3d6e9', 'left');
      label(ctx, `${own}. / ${names.length}${car.finish ? '  ·  Im Ziel' : ''}`, 779, 65, 15, '#edf6ff', 'right');
    }

    function draw(active) {
      ctx.save(); backdrop(ctx, '#14243c', '#10192e');
      if (!drawn) { ctx.restore(); return; }
      top(); drawRoad();
      const driver = drawn[me];
      const biome = track.biome(Math.floor(driver.frontier / SPAN));
      panel(ctx, 15, 97, 113, 24, '#172838dc', 7, biome.accent + '99');
      label(ctx, biome.name, 71, 109, 13, biome.accent);
      if (frame.driftRules && driver.banks < REQUIRED_DRIFTS) {
        panel(ctx, 178, 96, 444, 27, '#13253bdc', 7);
        label(ctx, 'Lenken + Drift halten · 5 s Aufschlag pro fehlendem Drift', 400, 110, 13, '#edf2fa');
      }
      if (challenge) {
        panel(ctx, 142, 96, 512, 27, '#13253bdc', 7);
        label(ctx, challenge.goal, 398, 110, 13, '#edf2fa');
        if (track.brakes.length) {
          const upcoming = track.brakes.find(x => x > driver.frontier);
          if (upcoming !== undefined && upcoming - driver.frontier < 185) {
            panel(ctx, 250, 363, 300, 30, '#442d32ee', 8, '#f59877');
            label(ctx, upcoming - driver.frontier <= 66 ? 'Jetzt bremsen · Ziel 105 km/h' : `Bremsfenster in ${Math.round(upcoming - driver.frontier - 66)} m`, 400, 379, 15, '#ffceb4');
          }
        }
      }
      if (frame.remaining || !driver.finish && !driver.mask && driver.frontier < 39 && !frame.end) {
        const countdown = frame.remaining;
        panel(ctx, 286, 187, 228, 77, '#122238ec', 13, '#7697b4');
        label(ctx, countdown ? countdown : 'Lenke zum Losfahren', 400, 227, countdown ? 43 : 20, '#e9f3ff');
      }
      for (const button of pads) {
        const selected = !!(active & button.bit);
        panel(ctx, button.x, 431, button.width, 40, selected ? '#2b5b79' : '#162941', 8, selected ? '#a5e3ef' : '#4a6682');
        label(ctx, button.text, button.x + button.width / 2, 451, button.bit < CONTROLS.brake ? 25 : 16, button.bit === CONTROLS.attack ? '#ffdb91' : '#d8e9f8');
      }
      ctx.restore();
    }

    return { draw, update };
  }

  function touch(x, y) {
    if (y < 427 || y > 477) return 0;
    return pads.find(pad => x >= pad.x && x <= pad.x + pad.width)?.bit || 0;
  }

  return { create, touch };
})();
