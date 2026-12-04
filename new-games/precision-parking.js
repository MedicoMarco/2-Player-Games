const PrecisionParking = (() => {
  const BOUNDS = { x: 22, y: 81, w: 756, h: 312 };
  const VEHICLES = {
    compact: { name: 'Kleinwagen', length: 42, width: 21, wheelbase: 28, speed: 122, paint: '#f5ae5d' },
    saloon: { name: 'Limousine', length: 52, width: 23, wheelbase: 36, speed: 114, paint: '#81d8f6' },
    van: { name: 'Transporter', length: 63, width: 27, wheelbase: 43, speed: 99, paint: '#c0d0ed' },
    pickup: { name: 'Pickup', length: 56, width: 27, wheelbase: 39, speed: 108, paint: '#96e0aa' }
  };
  const rect = (x, y, w, h, kind = 'wall') => ({ x, y, w, h, kind });
  const LEVELS = [
    { name: 'Übungsparkplatz', theme: 'lot', vehicle: 'compact', time: 52, start: [154, 242, 0], goal: [658, 242, 0, 76, 43], obstacles: [rect(600, 174, 76, 36, 'car'), rect(600, 274, 76, 36, 'car')] },
    { name: 'Querparken', theme: 'lot', vehicle: 'saloon', time: 62, start: [135, 287, 0], goal: [575, 151, -Math.PI / 2, 77, 42], obstacles: [rect(492, 113, 48, 97, 'car'), rect(610, 113, 48, 97, 'car'), rect(472, 92, 206, 12)] },
    { name: 'Rückwärts in die Lücke', theme: 'lot', vehicle: 'saloon', time: 75, start: [632, 239, 0], goal: [368, 305, 0, 78, 42], obstacles: [rect(257, 288, 68, 34, 'car'), rect(412, 288, 77, 34, 'car'), rect(225, 332, 307, 19)] },
    { name: 'Untergeschoss', theme: 'garage', vehicle: 'van', time: 85, start: [126, 313, 0], goal: [685, 164, 0, 88, 47], obstacles: [rect(32, 93, 220, 159), rect(350, 203, 235, 190), rect(390, 93, 35, 29, 'pillar'), rect(569, 93, 30, 43, 'pillar'), rect(625, 204, 129, 16, 'pillar')] },
    { name: 'Hindernisparcours', theme: 'cones', vehicle: 'pickup', time: 87, start: [112, 190, 0], goal: [695, 231, 0, 82, 44], obstacles: [rect(241, 82, 24, 152, 'cones'), rect(397, 238, 24, 154, 'cones'), rect(550, 82, 24, 152, 'cones'), rect(653, 272, 97, 17, 'cones')] },
    { name: 'Letzter Stellplatz', theme: 'garage', vehicle: 'van', time: 100, start: [116, 164, 0], goal: [646, 326, Math.PI / 2, 87, 43], obstacles: [rect(190, 220, 135, 173), rect(396, 82, 130, 120), rect(421, 304, 168, 89), rect(685, 263, 83, 130), rect(599, 374, 85, 15, 'pillar')] }
  ];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

  function makeLevel(level) {
    const [x, y, heading] = level.start;
    return { level, vehicle: VEHICLES[level.vehicle], x, y, heading, velocity: 0, clock: 0, hits: 0, blocked: false, parked: 0, result: null };
  }

  function axes(heading) {
    const x = Math.cos(heading);
    const y = Math.sin(heading);
    return [[x, y], [-y, x]];
  }

  function overlaps(x, y, basis, halfLength, halfWidth, obstacle) {
    const dx = obstacle.x + obstacle.w / 2 - x;
    const dy = obstacle.y + obstacle.h / 2 - y;
    const [forward, across] = basis;
    for (const [ax, ay] of [...basis, [1, 0], [0, 1]]) {
      const carRadius = halfLength * Math.abs(ax * forward[0] + ay * forward[1]) + halfWidth * Math.abs(ax * across[0] + ay * across[1]);
      const obstacleRadius = (obstacle.w * Math.abs(ax) + obstacle.h * Math.abs(ay)) / 2;
      if (Math.abs(dx * ax + dy * ay) >= carRadius + obstacleRadius) return false;
    }
    return true;
  }

  function collision(state, x, y, heading) {
    const basis = axes(heading);
    const length = state.vehicle.length / 2;
    const width = state.vehicle.width / 2;
    const extentX = Math.abs(basis[0][0]) * length + Math.abs(basis[1][0]) * width;
    const extentY = Math.abs(basis[0][1]) * length + Math.abs(basis[1][1]) * width;
    return x - extentX < BOUNDS.x || x + extentX > BOUNDS.x + BOUNDS.w || y - extentY < BOUNDS.y
      || y + extentY > BOUNDS.y + BOUNDS.h || state.level.obstacles.some(obstacle => overlaps(x, y, basis, length, width, obstacle));
  }

  function aligned(state) {
    const [gx, gy, heading, length, width] = state.level.goal;
    const angle = angleDiff(state.heading, heading);
    const [forward, across] = axes(heading);
    const dx = state.x - gx;
    const dy = state.y - gy;
    const [co, si] = [Math.abs(Math.cos(angle)), Math.abs(Math.sin(angle))];
    return Math.abs(angle) < 0.19
      && Math.abs(dx * forward[0] + dy * forward[1]) + (state.vehicle.length * co + state.vehicle.width * si) / 2 <= length / 2
      && Math.abs(dx * across[0] + dy * across[1]) + (state.vehicle.width * co + state.vehicle.length * si) / 2 <= width / 2;
  }

  function tick(state, dt, throttle, steer, brake) {
    if (state.result) return;
    state.clock += dt;
    const { vehicle } = state;
    const target = brake ? 0 : throttle * vehicle.speed * (throttle < 0 ? 0.57 : 1);
    const acceleration = brake ? 360 : throttle ? 142 : 182;
    state.velocity += clamp(target - state.velocity, -acceleration * dt, acceleration * dt);
    const distance = state.velocity * dt;
    if (distance) {
      const rotate = distance * Math.tan(steer * 0.59) / vehicle.wheelbase;
      const mid = state.heading + rotate / 2;
      const heading = angleDiff(state.heading + rotate, 0);
      const x = state.x + Math.cos(mid) * distance;
      const y = state.y + Math.sin(mid) * distance;
      if (collision(state, x, y, heading)) {
        state.velocity = 0;
        if (!state.blocked) state.hits++;
        state.blocked = true;
      } else {
        Object.assign(state, { x, y, heading, blocked: false });
      }
    }
    state.parked = aligned(state) && Math.abs(state.velocity) < 7 ? state.parked + dt : 0;
    if (state.parked >= 0.55) state.result = 'win';
    else if (state.hits >= 4) state.result = 'damage';
    else if (state.clock >= state.level.time) state.result = 'time';
  }

  function create({ ctx, settings, save, keys, pointerActive, sound, preview }) {
    const { backdrop, disk, label, panel, button } = NewGameDrawing;
    const controls = [
      { x: 145, width: 76, name: '←', code: 'left' }, { x: 230, width: 76, name: '→', code: 'right' },
      { x: 321, width: 113, name: 'Bremse', code: 'brake' },
      { x: 449, width: 84, name: '↓ Rück', code: 'reverse' }, { x: 542, width: 109, name: '↑ Vor', code: 'forward' }
    ];
    const cleared = () => Math.min(LEVELS.length, Math.max(0, settings.parkingCleared | 0));
    let index = 0;
    let scene = 'select';
    let state = null;
    const touches = new Map();
    const held = code => [...touches].some(([id, action]) => action === code && pointerActive(id));

    function start(next) {
      if (next < 0 || next >= LEVELS.length || next > cleared()) return;
      index = next;
      state = makeLevel(LEVELS[index]);
      touches.clear();
      scene = 'play';
    }

    function select() {
      scene = 'select'; state = null; touches.clear();
    }

    function pause() {
      touches.clear();
      scene = scene === 'pause' ? 'play' : 'pause';
    }

    if (preview) {
      index = 3;
      scene = 'play';
      state = makeLevel(LEVELS[index]);
      Object.assign(state, { x: 312, y: 223, heading: -1.05 });
    }

    function drawCar(x, y, angle, length, width, paint, movingBack = false) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      panel(ctx, -length / 2 + 3, -width / 2 + 3, length + 2, width + 2, '#0f14249f', 6);
      panel(ctx, -length / 2, -width / 2, length, width, paint, 6, '#101e2b');
      panel(ctx, -length * 0.09, -width * 0.41, length * 0.29, width * 0.82, '#283d53', 4);
      panel(ctx, -length * 0.31, -width * 0.32, length * 0.17, width * 0.64, '#4f6477', 3);
      for (const side of [-1, 1]) {
        disk(ctx, length / 2 - 4, side * width * 0.32, 2.4, '#fff3bb');
        disk(ctx, -length / 2 + 4, side * width * 0.32, 2.3, movingBack ? '#fff3bb' : '#f86561');
      }
      ctx.restore();
    }

    function drawLot() {
      const { level, vehicle } = state;
      panel(ctx, BOUNDS.x, BOUNDS.y, BOUNDS.w, BOUNDS.h, level.theme === 'garage' ? '#3d444e' : '#374353', 8, '#748096');
      ctx.save();
      ctx.globalAlpha = 0.25;
      for (let x = 43; x < 776; x += 37) {
        for (let y = 98; y < 388; y += 33) disk(ctx, x + y % 15, y, 1.2, '#8e9ba8');
      }
      ctx.restore();
      for (const item of level.obstacles) {
        if (item.kind === 'car') {
          const vertical = item.h > item.w;
          panel(ctx, item.x - 4, item.y - 4, item.w + 8, item.h + 8, '#435365', 5, '#a1acc280');
          drawCar(item.x + item.w / 2, item.y + item.h / 2, vertical ? Math.PI / 2 : 0, Math.max(item.w, item.h), Math.min(item.w, item.h), '#738da4');
        } else if (item.kind === 'cones') {
          panel(ctx, item.x, item.y, item.w, item.h, '#59453a', 2, '#f5ae5d80');
          const horizontal = item.w > item.h;
          const count = Math.floor(Math.max(item.w, item.h) / 19);
          for (let i = 0; i < count; i++) {
            const x = horizontal ? item.x + 10 + i * 19 : item.x + item.w / 2;
            const y = horizontal ? item.y + item.h / 2 : item.y + 10 + i * 19;
            disk(ctx, x, y, 7, '#ec9c57');
            disk(ctx, x, y, 3, '#fff5db');
          }
        } else {
          panel(ctx, item.x, item.y, item.w, item.h, '#202d3f', 4, '#778292');
          if (item.kind === 'pillar') panel(ctx, item.x + 4, item.y + 4, item.w - 8, 4, '#eab675', 2);
        }
      }
      const [x, y, angle, length, width] = level.goal;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      panel(ctx, -length / 2, -width / 2, length, width, aligned(state) ? '#4cca8068' : '#4cca8032', 4, '#a1edb0');
      label(ctx, 'P →', 0, 0, 20, '#a9f6b9');
      ctx.restore();
      drawCar(state.x, state.y, state.heading, vehicle.length, vehicle.width, vehicle.paint, state.velocity < -4);
    }

    return {
      key(key) {
        if (/^Digit[1-6]$/.test(key) && scene === 'select') start(Number(key.at(-1)) - 1);
        if (key === 'KeyR' && scene !== 'select') start(index);
        if (key === 'KeyP' && state && !state.result) pause();
        if (key === 'KeyL') select();
        if ((key === 'Enter' || key === 'Space') && scene === 'result') start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
      },
      click(x, y, _player, id) {
        if (scene === 'select') {
          const next = Math.floor((y - 112) / 53);
          if (x >= 161 && x <= 639 && y >= 112 && (y - 112) % 53 < 44) start(next);
          return;
        }
        if (y >= 416 && x >= 18 && x <= 127) { select(); return; }
        if (scene === 'result') {
          if (y >= 250 && y <= 301 && x >= 280 && x <= 520) start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
          return;
        }
        if (y >= 416 && x >= 672 && x <= 782) { pause(); return; }
        if (scene !== 'play' || y < 416) return;
        const control = controls.find(item => x >= item.x && x <= item.x + item.width);
        if (control) touches.set(id, control.code);
      },
      dragEnd(_x, _y, _player, id) { touches.delete(id); },
      dragCancel(_player, id) { touches.delete(id); },
      update(dt) {
        if (scene !== 'play' || preview) return;
        for (const id of touches.keys()) if (!pointerActive(id)) touches.delete(id);
        const key = keys();
        const pressed = (action, arrow, letter) => Number(held(action) || !!key[arrow] || !!key[letter]);
        const throttle = pressed('forward', 'ArrowUp', 'KeyW') - pressed('reverse', 'ArrowDown', 'KeyS');
        const steer = pressed('right', 'ArrowRight', 'KeyD') - pressed('left', 'ArrowLeft', 'KeyA');
        const hits = state.hits;
        tick(state, dt, throttle, steer, held('brake') || key.Space);
        if (state.hits > hits) sound(160, 0.14);
        if (!state.result) return;
        if (state.result === 'win' && index >= cleared()) {
          settings.parkingCleared = index + 1;
          save();
        }
        scene = 'result';
        touches.clear();
        sound(state.result === 'win' ? 680 : 250, 0.2);
      },
      draw() {
        ctx.save();
        backdrop(ctx, '#1a2539', '#1d3039');
        if (scene === 'select') {
          label(ctx, 'Precision Parking', 400, 47, 36);
          label(ctx, 'Fahre in Pfeilrichtung in die grüne Lücke und halte dort an.', 400, 85, 19, '#b9cddd');
          LEVELS.forEach((level, i) => {
            const status = i > cleared() ? 'Gesperrt' : i < cleared() ? 'Geschafft' : VEHICLES[level.vehicle].name;
            button(ctx, `${i + 1}  ·  ${level.name}  ·  ${status}`, 161, 112 + i * 53, 478, 44, i <= cleared());
          });
          label(ctx, 'Tippe auf ein Level oder drücke 1–6.', 400, 451, 17, '#aac6cb');
        } else {
          const { level, vehicle, clock, hits, result } = state;
          label(ctx, level.name, 24, 27, 21, '#eff7ff', 'left');
          label(ctx, vehicle.name, 24, 56, 16, '#b9cddd', 'left');
          label(ctx, `${Math.max(0, Math.ceil(level.time - clock))} s`, 400, 28, 22);
          label(ctx, `${hits} / 4 Kollisionen`, 774, 28, 20, hits ? '#ffc095' : '#d6e6e9', 'right');
          label(ctx, aligned(state) ? 'Bremsen und kurz stehen bleiben' : 'Grüne Lücke · Pfeil zeigt Fahrzeugfront', 400, 56, 15, '#a9e3be');
          drawLot();
          button(ctx, 'Level', 18, 416, 109, 46);
          for (const control of controls) {
            button(ctx, control.name, control.x, 416, control.width, 46, scene === 'play');
            if (held(control.code)) panel(ctx, control.x + 4, 455, control.width - 8, 4, '#fac884', 2);
          }
          button(ctx, scene === 'pause' ? 'Weiter' : 'Pause', 672, 416, 110, 46, scene !== 'result');
          if (scene === 'pause' || scene === 'result') {
            panel(ctx, 194, 135, 412, 192, '#101e2bf7', 19, '#7b9fa6');
            const title = scene === 'pause' ? 'Pause' : result === 'win' ? (index === LEVELS.length - 1 ? 'Alle Level geschafft' : 'Sauber eingeparkt!') : result === 'damage' ? 'Zu viele Kollisionen' : 'Zeit abgelaufen';
            label(ctx, title, 400, 174, 28);
            label(ctx, `${hits} ${hits === 1 ? 'Kollision' : 'Kollisionen'} · ${Math.floor(clock)} Sekunden`, 400, 216, 18, '#b9dbde');
            if (scene === 'result') button(ctx, result === 'win' && index + 1 < LEVELS.length ? 'Nächstes Level' : 'Erneut versuchen', 280, 250, 240, 51);
          }
        }
        ctx.restore();
      }
    };
  }

  return { create, makeLevel, tick, aligned, collision, LEVELS };
})();
