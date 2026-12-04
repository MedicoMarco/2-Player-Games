const TrafficControl = (() => {
  const { LEVELS, JAM_TIME, EMERGENCY_LIMIT, makeLevel, tick, toggle, crossingPose, stars } = TrafficNetwork;
  const VEHICLE_COLORS = ['#7aadc5', '#e3b15d', '#c47066', '#e5e3d6', '#76b399', '#a8a2cd'];
  const DISTRICTS = [
    ['#38574e', '#687e76', '#deaf83'], ['#426654', '#7d8676', '#efc080'], ['#3b5f58', '#7c9285', '#c78673'],
    ['#545949', '#858378', '#c0a777'], ['#364d50', '#75848a', '#b79572'], ['#36565c', '#839c9d', '#b8d5d9'],
    ['#334d56', '#66878c', '#cf9768'], ['#263643', '#546c7e', '#a67f78']
  ];
  const SILVER = '#afc5c6';
  const MINT = '#75dfb2';
  const AMBER = '#ffd083';

  function drawLandmark(ctx, level, number) {
    const { disk, panel } = NewGameDrawing;
    const landmark = [null, 'school', 'park', 'depot', 'square', 'clinic', 'harbor', 'night'][number];
    if (!landmark) return;
    const [ground, roof, accent] = DISTRICTS[number];
    const left = number >= 5 ? level.xs[0] + 39 : 28;
    const right = number >= 5 ? level.xs[1] - 39 : level.xs[0] - 39;
    const top = level.ys.length > 1 ? level.ys[0] + 38 : 112;
    const bottom = level.ys.at(-1) - 38;
    const width = Math.min(163, right - left);
    const height = Math.min(85, bottom - top);
    const x = left + (right - left - width) / 2;
    const y = top + (bottom - top - height) / 2;
    panel(ctx, x - 7, y - 6, width + 14, height + 12, ground, 9);
    panel(ctx, x, y, width, height, landmark === 'park' ? '#496f5f' : roof, 7, '#c2c8a47f');
    if (landmark === 'school' || landmark === 'depot') {
      panel(ctx, x + 7, y + 7, width * 0.4, height - 14, accent, 4);
      panel(ctx, x + width * 0.48, y + 8, width * 0.46, height - 16, '#354b55', 4);
      ctx.strokeStyle = '#d7e3c682'; ctx.lineWidth = 1;
      ctx.strokeRect(x + width * 0.52, y + 12, width * 0.38, height - 24);
      ctx.beginPath(); ctx.moveTo(x + width * 0.71, y + 12); ctx.lineTo(x + width * 0.71, y + height - 12); ctx.stroke();
    } else if (landmark === 'clinic') {
      panel(ctx, x + 8, y + 8, width * 0.56, height - 16, '#b7c8bb', 5);
      disk(ctx, x + width * 0.36, y + height / 2, 15, '#5b7f86');
      ctx.fillStyle = '#e2efe6'; ctx.fillRect(x + width * 0.36 - 9, y + height / 2 - 3, 18, 6);
      ctx.fillRect(x + width * 0.36 - 3, y + height / 2 - 9, 6, 18);
      for (let i = 0; i < 3; i++) panel(ctx, x + width * 0.69, y + 12 + i * 19, width * 0.21, 12, '#5f7c80', 2, '#cce0d9');
    } else if (landmark === 'harbor') {
      panel(ctx, x + width * 0.67, y + 2, width * 0.33 - 2, height - 4, '#376d80', 6);
      for (let i = 0; i < 12; i++) {
        const left = x + 9 + (i % 3) * 29;
        const top = y + 8 + Math.floor(i / 3) * 14;
        panel(ctx, left, top, 24, 9, [accent, '#92b4ac', '#a6a8c6'][i % 3], 1, '#505b63');
        ctx.fillStyle = '#ffffff43'; ctx.fillRect(left + 3, top + 2, 17, 1);
      }
    } else {
      disk(ctx, x + width / 2, y + height / 2, 16, landmark === 'night' ? '#c6956c' : '#73a6a7');
      disk(ctx, x + width / 2, y + height / 2, 10, landmark === 'night' ? '#efd59c' : '#93ccc1');
      for (const [px, py] of [[15, 14], [width - 15, 14], [15, height - 14], [width - 15, height - 14]]) {
        disk(ctx, x + px, y + py, 7, '#436b58'); disk(ctx, x + px - 2, y + py - 2, 3, '#9cb39a');
      }
    }
  }

  function drawDistrict(ctx, level, number) {
    const { disk, panel } = NewGameDrawing;
    const [ground, roof, accent] = DISTRICTS[number];
    panel(ctx, 3, 83, 794, 338, ground, 13, '#94b0ab');
    ctx.save();
    ctx.beginPath(); ctx.roundRect(4, 84, 792, 336, 11); ctx.clip();
    for (let x = 25; x < 798; x += 44) {
      for (let y = 109; y < 425; y += 38) {
        if (level.xs.some(street => Math.abs(street - x) < 44) || level.ys.some(street => Math.abs(street - y) < 42)) continue;
        const pattern = (x * 19 + y * 5 + number * 13) % 17;
        if (pattern < 6) {
          disk(ctx, x + 3, y + 4, 11, '#172c2d55');
          disk(ctx, x, y, 10, number === 7 ? '#385853' : '#587b5d');
          disk(ctx, x - 3, y - 3, 5, '#a0b98275');
          continue;
        }
        const w = pattern < 10 ? 25 : 31;
        const h = pattern % 3 ? 17 : 23;
        panel(ctx, x - w / 2 + 3, y - h / 2 + 4, w, h, '#1b293877', 3);
        panel(ctx, x - w / 2, y - h / 2, w, h, pattern > 12 ? accent : roof, 2);
        ctx.fillStyle = '#fff2d53b'; ctx.fillRect(x - w / 2 + 1, y - h / 2 + 1, w - 2, 2);
        ctx.fillStyle = '#2739405e'; ctx.fillRect(x + 2, y - h / 2 + 4, 7, h - 8);
        if (number === 7) { ctx.fillStyle = '#f1ac66'; ctx.fillRect(x - 9, y + 3, 4, 3); }
      }
    }
    drawLandmark(ctx, level, number);
    for (const y of level.ys) panel(ctx, 1, y - 28, 798, 56, '#8e9b90', 0);
    for (const x of level.xs) panel(ctx, x - 28, 82, 56, 339, '#8e9b90', 0);
    const asphalt = number === 7 ? '#283542' : '#3a444b';
    for (const y of level.ys) panel(ctx, 1, y - 23, 798, 46, asphalt, 0);
    for (const x of level.xs) panel(ctx, x - 23, 82, 46, 339, asphalt, 0);
    ctx.setLineDash([9, 8]); ctx.strokeStyle = '#d7cba8a0'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (const y of level.ys) { ctx.moveTo(0, y); ctx.lineTo(800, y); }
    for (const x of level.xs) { ctx.moveTo(x, 83); ctx.lineTo(x, 421); }
    ctx.stroke(); ctx.setLineDash([]);
    for (const x of level.xs) {
      for (const y of level.ys) {
        panel(ctx, x - 23, y - 23, 46, 46, asphalt, 0);
        ctx.fillStyle = '#dadfd0b0';
        for (const direction of [-1, 1]) {
          for (let i = -18; i <= 16; i += 6) {
            ctx.fillRect(x + 26 * direction - 2, y + i, 5, 2.6);
            ctx.fillRect(x + i, y + 26 * direction - 2, 2.6, 5);
          }
        }
      }
    }
    ctx.restore();
  }

  function create({ ctx, settings, save, sound, preview }) {
    const { backdrop, disk, label, panel, button } = NewGameDrawing;
    const cleared = () => Math.min(LEVELS.length, Math.max(0, settings.trafficCleared | 0));
    const best = i => Math.max(0, Math.min(3, settings.trafficStars?.[i] | 0));
    let index = 0;
    let scene = 'select';
    let state = null;
    let terrain = null;
    let speed = 1;

    function start(next) {
      if (!LEVELS[next] || next > cleared()) return;
      index = next;
      state = makeLevel(LEVELS[index]);
      terrain = null;
      speed = 1;
      scene = 'play';
    }

    if (preview) {
      index = 7;
      state = makeLevel(LEVELS[index]);
      scene = 'play';
      for (let frame = 0; frame < 1100; frame++) {
        if (frame % 210 === 20) state.nodes.forEach(node => toggle(node));
        tick(state, 1 / 60);
      }
      toggle(state.nodes[2]);
    }

    function change(node) {
      if (node && toggle(node)) sound(430, 0.045);
    }

    function map() {
      if (!terrain && typeof document !== 'undefined') {
        terrain = document.createElement('canvas');
        terrain.width = 800; terrain.height = 480;
        drawDistrict(terrain.getContext('2d'), state.level, index);
      }
      if (terrain) ctx.drawImage(terrain, 0, 0);
      else drawDistrict(ctx, state.level, index);
    }

    function drawCar(car, x, y, angle) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
      const length = car.length;
      const wide = car.kind !== 'car';
      const color = car.kind === 'ambulance' ? '#fff0d6' : VEHICLE_COLORS[car.color];
      panel(ctx, -length / 2 + 1.8, -4, length + 1, wide ? 11 : 9, '#0f171b95', 3);
      panel(ctx, -length / 2, wide ? -5.3 : -4.7, length, wide ? 10.6 : 9.4, color, 3);
      panel(ctx, length / 2 - 8, -3.2, 4.5, 6.4, '#243947', 1);
      if (wide) panel(ctx, -length / 2 + 2, -3.2, length - 13, 6.4, car.kind === 'truck' ? '#c1c6b971' : '#f2a791', 1);
      if (car.kind === 'ambulance') {
        const blue = Math.floor(state.clock * 8) % 2 ? '#40e6ff' : '#2c83f4';
        disk(ctx, 1, -3, 2.6, blue); disk(ctx, 1, 3, 2.6, blue);
      }
      ctx.fillStyle = '#fff1be'; ctx.fillRect(length / 2 - 2, -3.2, 2, 1.6); ctx.fillRect(length / 2 - 2, 1.6, 2, 1.6);
      ctx.fillStyle = car.waiting ? '#ff5143' : '#ae5353'; ctx.fillRect(-length / 2, -3, 1.9, 1.7); ctx.fillRect(-length / 2, 1.5, 1.9, 1.7);
      ctx.restore();
    }

    function drawTraffic() {
      for (const edge of state.edges) {
        for (const car of edge.cars) {
          const progress = car.at / edge.length;
          drawCar(car, edge.sx + (edge.ex - edge.sx) * progress, edge.sy + (edge.ey - edge.sy) * progress, edge.heading * Math.PI / 2);
        }
        if (edge.pending.length) {
          const x = Math.max(17, Math.min(783, edge.sx));
          const y = Math.max(99, Math.min(407, edge.sy));
          panel(ctx, x - 13, y - 8, 26, 16, '#243041');
          label(ctx, `+${edge.pending.length}`, x, y, 10, AMBER);
        }
      }
      for (const node of state.nodes) {
        for (const crossing of node.crossing) {
          const { x, y, angle } = crossingPose(crossing);
          drawCar(crossing.car, x, y, angle);
        }
      }
    }

    function signalColor(node, axis) {
      if (node.axis !== axis) return '#ed837c';
      return node.amber ? AMBER : MINT;
    }

    function drawSignals() {
      state.nodes.forEach((node, id) => {
        const x = node.x + 46;
        const y = node.y - 42;
        const priority = state.priority?.edge.to === node;
        const demand = [0, 0];
        for (const edge of node.incoming) demand[edge.heading % 2] += edge.pending.length + edge.cars.filter(car => car.waiting).length;
        ctx.strokeStyle = priority ? '#64dcff' : '#ced7c595'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x, y + 16); ctx.lineTo(node.x + 23, node.y - 23); ctx.stroke();
        panel(ctx, x - 31, y - 18, 62, 36, '#172831', 8, priority ? '#66dcff' : '#a9beb5');
        label(ctx, id + 1, x - 21, y, 13, '#e3eee8');
        label(ctx, '↔', x - 3, y - 4, 15, signalColor(node, 0));
        label(ctx, '↕', x + 17, y - 4, 15, signalColor(node, 1));
        if (demand[0]) label(ctx, demand[0], x - 3, y + 9, 9.5, '#f4e3bf');
        if (demand[1]) label(ctx, demand[1], x + 17, y + 9, 9.5, '#f4e3bf');
      });
    }

    function drawSelect() {
      label(ctx, 'TRAFFIC CONTROL', 37, 45, 37, '#f3f6eb', 'left', 850);
      label(ctx, 'Kreuzungen schalten, Rückstau verhindern und Rettungswagen durchlassen.', 38, 84, 17, SILVER, 'left');
      LEVELS.forEach((level, i) => {
        const x = 37 + i % 2 * 368;
        const y = 114 + Math.floor(i / 2) * 80;
        const active = i <= cleared();
        panel(ctx, x, y, 358, 70, active ? '#243f49' : '#202e38', 12, active ? '#719890' : '#40525b');
        panel(ctx, x + 11, y + 13, 37, 44, active ? '#335f62' : '#2b3944', 7);
        label(ctx, String(i + 1).padStart(2, '0'), x + 29, y + 35, 18, active ? MINT : SILVER);
        label(ctx, level.name, x + 60, y + 23, 19, '#f2f7f3', 'left');
        label(ctx, active ? `${level.place} · ${level.xs.length * level.ys.length} Ampel${level.xs.length * level.ys.length === 1 ? '' : 'n'}` : 'Gesperrt', x + 60, y + 49, 14, SILVER, 'left');
        if (active && best(i)) label(ctx, '★'.repeat(best(i)) + '☆'.repeat(3 - best(i)), x + 339, y + 50, 16, AMBER, 'right');
        else if (i < cleared()) label(ctx, '✓', x + 335, y + 49, 17, MINT, 'right');
      });
      label(ctx, 'Level antippen oder 1–8 drücken', 400, 454, 15, SILVER);
    }

    function drawHud() {
      const { clock, level, passed, jam, waiting, priority, rescued } = state;
      label(ctx, level.name, 22, 23, 23, '#eff7ff', 'left');
      label(ctx, level.place, 23, 48, 14, SILVER, 'left');
      label(ctx, `${passed} / ${level.goal} durch`, 328, 22, 20, MINT);
      panel(ctx, 266, 43, 124, 6, '#2e474c', 3);
      if (passed) panel(ctx, 266, 43, Math.min(1, passed / level.goal) * 124, 6, MINT, 3);
      label(ctx, `${Math.max(0, Math.ceil(level.time - clock))} s`, 449, 22, 21, '#f4f3e7');
      label(ctx, `Wartend ${waiting} / ${level.limit}`, 674, 22, 18, jam ? AMBER : '#e1ebe8');
      panel(ctx, 604, 42, 140, 6, '#4d5351', 3);
      if (jam > 0) panel(ctx, 604, 42, Math.max(3, 140 * Math.min(jam / JAM_TIME, 1)), 6, '#f99775', 3);
      if (priority) {
        const signal = state.nodes.indexOf(priority.edge.to) + 1;
        const info = signal > 0 ? `Rettungswagen an Ampel ${signal}` : 'Rettungswagen auf der Zielstraße';
        label(ctx, `${info} · ${Math.max(0, Math.ceil(EMERGENCY_LIMIT - priority.car.delay))} s Wartebudget`, 401, 69, 14, '#81ddff');
      } else if (level.emergency) {
        label(ctx, `${rescued} / ${level.emergency.length} Rettungswagen durch`, 401, 69, 14, '#81ddff');
      } else {
        label(ctx, clock < 12 && index === 0 ? '↔ und ↕ zeigen die freigegebene Fahrtrichtung.' : 'Bei Gelb fahren nur noch die Autos in der Kreuzung weiter.', 401, 69, 13, SILVER);
      }
    }

    const select = () => { scene = 'select'; state = null; terrain = null; };
    const pause = () => { if (state && !state.result) scene = scene === 'pause' ? 'play' : 'pause'; };
    const next = () => start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);

    return {
      key(key) {
        if (/^Digit[1-8]$/.test(key)) {
          const number = Number(key.at(-1)) - 1;
          if (scene === 'select') start(number);
          else if (scene === 'play') change(state.nodes[number]);
        }
        if (key === 'KeyR' && scene !== 'select') start(index);
        if (key === 'KeyP') pause();
        if (key === 'KeyL') select();
        if (key === 'KeyX' && scene === 'play') speed = 3 - speed;
        if ((key === 'Enter' || key === 'Space') && scene === 'result') next();
      },
      click(x, y) {
        if (scene === 'select') {
          const row = Math.floor((y - 114) / 80);
          const col = Math.floor((x - 37) / 368);
          if (row >= 0 && row < 4 && col >= 0 && col < 2 && (x - 37) % 368 < 358 && (y - 114) % 80 < 70) start(row * 2 + col);
          return;
        }
        if (y >= 434 && x >= 18 && x <= 115) { select(); return; }
        if (scene === 'result') {
          if (y >= 267 && y <= 314 && x >= 293 && x <= 507) next();
          return;
        }
        if (y >= 434 && x >= 683 && x <= 782) { pause(); return; }
        if (scene !== 'play') return;
        if (y >= 434 && x >= 601 && x <= 671) { speed = 3 - speed; return; }
        const closest = state.nodes.map(node => ({ node, distance: Math.min(Math.hypot(x - node.x, y - node.y), Math.hypot(x - node.x - 46, y - node.y + 42)) }))
          .sort((a, b) => a.distance - b.distance)[0];
        if (closest.distance <= 36) change(closest.node);
      },
      update(dt) {
        if (scene !== 'play' || preview) return;
        for (let i = 0; i < speed && !state.result; i++) tick(state, dt);
        if (!state.result) return;
        if (state.result === 'win') {
          const rating = stars(state);
          if (rating > best(index) || index >= cleared()) {
            if (!settings.trafficStars || typeof settings.trafficStars !== 'object') settings.trafficStars = {};
            settings.trafficStars[index] = Math.max(rating, best(index));
            settings.trafficCleared = Math.max(cleared(), index + 1);
            save();
          }
        }
        scene = 'result';
        sound(state.result === 'win' ? 710 : 245, 0.18);
      },
      draw() {
        ctx.save();
        backdrop(ctx, '#142528', '#101c2b');
        if (scene === 'select') drawSelect();
        else {
          drawHud(); map(); drawTraffic(); drawSignals();
          button(ctx, 'Level', 18, 434, 97, 34);
          label(ctx, 'Kreuzung antippen · 1–6 · P Pause', 340, 452, 14, SILVER);
          button(ctx, `${speed}×`, 601, 434, 70, 34, scene === 'play');
          button(ctx, scene === 'pause' ? 'Weiter' : 'Pause', 683, 434, 99, 34, scene !== 'result');
          if (scene === 'pause' || scene === 'result') {
            const won = state.result === 'win';
            const title = scene === 'pause' ? 'Pause' : won ? (index === LEVELS.length - 1 ? 'Alle Viertel geschafft' : 'Verkehr läuft')
              : { jam: 'Das Viertel steht im Stau', emergency: 'Rettungswagen steckt fest', time: 'Zeit abgelaufen' }[state.result];
            panel(ctx, 190, 143, 420, 190, '#122630f5', 17, '#86a9a4');
            label(ctx, title, 400, 177, 27, '#f1f8f2');
            const rating = stars(state);
            label(ctx, won ? '★'.repeat(rating) + '☆'.repeat(3 - rating) : `${state.passed} / ${state.level.goal} Fahrzeuge`, 400, 215, 21, won ? AMBER : SILVER);
            if (won) label(ctx, `Ø ${Math.round(state.waitSeconds / state.passed)} s Wartezeit je Fahrzeug · Spitze ${state.peak} wartend`, 400, 242, 14, SILVER);
            if (scene === 'result') button(ctx, won && index + 1 < LEVELS.length ? 'Nächstes Viertel' : 'Erneut versuchen', 293, 267, 214, 47);
          }
        }
        ctx.restore();
      }
    };
  }

  return { create, makeLevel, tick, toggle, LEVELS };
})();
