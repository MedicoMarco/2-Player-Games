const PrecisionParking = (() => {
  const BOUNDS = { x: 22, y: 81, w: 756, h: 312 };
  const VEHICLES = {
    compact: { name: 'Elektro-Kleinwagen', body: 'hatch', length: 42, width: 21, wheelbase: 27, steer: 0.63, speed: 112, acceleration: 155, paint: '#efaa68' },
    saloon: { name: 'Limousine', body: 'saloon', length: 54, width: 23, wheelbase: 36, steer: 0.59, speed: 111, acceleration: 133, paint: '#84bedc' },
    van: { name: 'Kastenwagen', body: 'van', length: 63, width: 27, wheelbase: 43, steer: 0.61, speed: 92, acceleration: 111, paint: '#bbc8df' },
    pickup: { name: 'Gelände-Pickup', body: 'pickup', length: 57, width: 27, wheelbase: 38, steer: 0.58, speed: 102, acceleration: 120, paint: '#8bbb93' },
    suv: { name: 'SUV', body: 'suv', length: 57, width: 28, wheelbase: 40, steer: 0.59, speed: 98, acceleration: 119, paint: '#b7a3d8' },
    truck: { name: 'Pritschenwagen', body: 'truck', length: 72, width: 29, wheelbase: 48, steer: 0.63, speed: 85, acceleration: 97, paint: '#dca46c' },
    taxi: { name: 'Stadttaxi', body: 'taxi', length: 55, width: 23, wheelbase: 35, steer: 0.64, speed: 106, acceleration: 132, paint: '#e6c46b' },
    roadster: { name: 'Roadster', body: 'roadster', length: 48, width: 22, wheelbase: 31, steer: 0.60, speed: 136, acceleration: 172, paint: '#d78088' },
    micro: { name: 'Stadtflitzer', body: 'micro', length: 34, width: 18, wheelbase: 20, steer: 0.72, speed: 121, acceleration: 162, paint: '#e8b65b' },
    gt: { name: 'GT-Sportwagen', body: 'gt', length: 52, width: 24, wheelbase: 34, steer: 0.51, speed: 164, acceleration: 215, paint: '#cf6267' },
    minibus: { name: 'Shuttlebus', body: 'minibus', length: 85, width: 32, wheelbase: 54, steer: 0.69, speed: 83, acceleration: 81, paint: '#77b9c9' },
    utility: { name: 'Werkstatt-Lkw', body: 'utility', length: 96, width: 34, wheelbase: 61, steer: 0.71, speed: 72, acceleration: 76, paint: '#ddaf78' },
    crossover: { name: 'Rallye-Buggy', body: 'crossover', length: 46, width: 29, wheelbase: 29, steer: 0.73, speed: 130, acceleration: 176, paint: '#92c183' }
  };
  const rect = (x, y, w, h, kind = 'wall') => ({ x, y, w, h, kind });
  const LEVELS = [
    { name: 'Übungsparkplatz', theme: 'lot', vehicle: 'compact', time: 52, start: [154, 242, 0], goal: [658, 242, 0, 67, 38], obstacles: [rect(581, 174, 95, 37, 'car'), rect(581, 273, 95, 36, 'car'), rect(104, 100, 371, 27, 'garden'), rect(112, 346, 323, 29, 'garden')] },
    { name: 'Querparken', theme: 'lot', vehicle: 'saloon', time: 62, start: [135, 287, 0], goal: [575, 151, -Math.PI / 2, 73, 37], obstacles: [rect(491, 110, 53, 105, 'car'), rect(606, 110, 53, 105, 'car'), rect(470, 91, 206, 12, 'curb'), rect(281, 322, 128, 35, 'garden')] },
    { name: 'Rückwärts in die Lücke', theme: 'lot', vehicle: 'saloon', reverse: true, time: 75, start: [632, 239, 0], goal: [368, 305, 0, 75, 38], obstacles: [rect(248, 280, 78, 46, 'car'), rect(410, 280, 90, 46, 'car'), rect(225, 332, 307, 19, 'curb'), rect(207, 100, 304, 29, 'garden')] },
    { name: 'Untergeschoss', theme: 'garage', vehicle: 'van', time: 85, start: [126, 313, 0], goal: [685, 164, 0, 83, 43], obstacles: [rect(32, 93, 220, 159), rect(350, 203, 235, 190), rect(390, 93, 35, 29, 'pillar'), rect(569, 93, 30, 43, 'pillar'), rect(625, 201, 129, 16, 'barrier')] },
    { name: 'Hütchen-Slalom', theme: 'works', vehicle: 'pickup', time: 87, start: [112, 190, 0], goal: [695, 231, 0, 76, 40], obstacles: [rect(241, 82, 24, 157, 'cones'), rect(397, 232, 24, 160, 'cones'), rect(550, 82, 24, 159, 'cones'), rect(653, 268, 97, 17, 'barrier')] },
    { name: 'Rampe im Parkhaus', theme: 'garage', vehicle: 'van', time: 100, start: [116, 164, 0], goal: [646, 326, Math.PI / 2, 83, 40], obstacles: [rect(190, 220, 135, 173), rect(396, 82, 130, 120), rect(421, 304, 168, 89), rect(685, 263, 83, 130), rect(599, 374, 85, 15, 'barrier')] },
    { name: 'Schmale Tiefgarage', theme: 'garage', vehicle: 'suv', time: 100, start: [113, 318, 0], goal: [689, 310, 0, 73, 41], obstacles: [rect(33, 89, 128, 157), rect(238, 248, 48, 145, 'pillar'), rect(387, 82, 49, 171, 'pillar'), rect(528, 254, 53, 139, 'pillar'), rect(643, 247, 107, 28, 'car'), rect(643, 344, 107, 29, 'car')] },
    { name: 'Baustellenzufahrt', theme: 'works', vehicle: 'truck', time: 108, start: [120, 157, 0], goal: [685, 156, 0, 91, 43], obstacles: [rect(229, 82, 28, 132, 'barrier'), rect(400, 231, 31, 162, 'barrier'), rect(559, 81, 26, 108, 'barrier'), rect(620, 201, 140, 27, 'cones'), rect(96, 296, 146, 86, 'worksite')] },
    { name: 'Altstadtgasse', theme: 'city', vehicle: 'taxi', reverse: true, time: 105, start: [114, 180, 0], goal: [654, 317, -Math.PI / 2, 75, 38], obstacles: [rect(176, 224, 96, 169, 'garden'), rect(342, 82, 122, 114, 'building'), rect(450, 318, 123, 75, 'building'), rect(576, 269, 47, 105, 'car'), rect(687, 269, 56, 105, 'car'), rect(595, 381, 159, 12, 'curb')] },
    { name: 'Parkdeck bei Nacht', theme: 'night', vehicle: 'roadster', reverse: true, time: 115, start: [104, 308, 0], goal: [679, 300, Math.PI, 64, 34], obstacles: [rect(199, 222, 38, 171, 'barrier'), rect(333, 81, 46, 166, 'pillar'), rect(477, 249, 47, 144, 'pillar'), rect(613, 224, 121, 37, 'car'), rect(604, 338, 123, 38, 'car'), rect(747, 259, 17, 81, 'curb')] },
    { name: 'Lücke im Innenhof', theme:'city', vehicle:'micro', time: 64, hits: 3, angle: .14, start:[86,305,0], goal:[706,154,0,45,24],
      obstacles:[rect(30,81,139,125,'building'),rect(225,255,37,138,'wall'),rect(350,81,30,153,'pillar'),rect(493,250,42,143,'building'),rect(666,110,85,31,'car'),rect(665,168,85,35,'car')] },
    { name: 'Boxengasse', theme:'works', vehicle:'gt', time: 60, hits: 3, angle: .13, start:[102,154,0], goal:[708,313,0,65,33],
      obstacles:[rect(176,81,25,114,'cones'),rect(314,249,30,144,'barrier'),rect(455,81,34,132,'cones'),rect(582,253,31,140,'barrier'),rect(671,264,95,31,'car'),rect(671,331,95,36,'car')] },
    { name: 'Shuttle-Haltestelle', theme:'city', vehicle:'minibus', time: 65, hits: 3, angle: .13, start:[120,315,0], goal:[698,143,0,101,41],
      obstacles:[rect(35,81,183,157,'building'),rect(285,247,40,146,'building'),rect(432,81,44,142,'pillar'),rect(547,240,41,153,'building'),rect(638,81,130,38,'barrier'),rect(638,166,130,29,'curb')] },
    { name: 'Rückwärts am Depot', theme:'garage', vehicle:'utility', time: 65, hits: 2, angle: .12, reverse:true, start:[696,306,0], goal:[105,139,0,114,42],
      obstacles:[rect(28,81,159,35,'wall'),rect(38,163,131,31,'barrier'),rect(247,81,33,29,'pillar'),rect(341,265,50,128,'pillar'),rect(542,81,34,101,'pillar'),rect(616,348,147,45,'wall')] },
    { name: 'Schotter-Slalom', theme:'works', vehicle:'crossover', time: 67, hits: 2, angle: .12, start:[96,227,0], goal:[708,280,0,59,37],
      obstacles:[rect(179,81,31,179,'cones'),rect(304,215,34,178,'barrier'),rect(431,81,34,169,'cones'),rect(560,221,31,172,'barrier'),rect(674,220,85,40,'car'),rect(674,301,85,40,'car')] },
    { name: 'Tiefgarage Nord', theme:'garage', vehicle:'micro', time: 64, hits: 2, angle: .12, reverse:true, start:[107,161,0], goal:[719,308,-Math.PI/2,44,25],
      obstacles:[rect(180,81,42,169,'pillar'),rect(313,214,44,179,'pillar'),rect(466,81,47,159,'pillar'),rect(614,316,91,77,'wall'),rect(734,283,36,83,'car'),rect(705,336,29,25,'curb')] },
    { name: 'Betonkehre', theme:'garage', vehicle:'gt', time: 72, hits: 2, angle: .12, start:[120,156,0], goal:[136,323,Math.PI,64,32],
      obstacles:[rect(24,212,566,63,'wall'),rect(267,81,97,35,'curb'),rect(525,81,80,40,'car'),rect(417,347,118,46,'barrier'),rect(85,278,98,27,'car'),rect(85,342,98,39,'car')] },
    { name: 'Laderampe 04', theme:'works', vehicle:'utility', time: 62, hits: 2, angle: .11, reverse:true, start:[116,161,0], goal:[665,323,0,117,43],
      obstacles:[rect(220,248,34,145,'barrier'),rect(385,81,31,100,'pillar'),rect(487,298,23,95,'barrier'),rect(660,266,109,32,'barrier'),rect(660,348,109,35,'barrier')] },
    { name: 'Nachtwende', theme:'night', vehicle:'minibus', time: 70, hits: 2, angle: .11, start:[108,308,0], goal:[118,155,Math.PI,100,41],
      obstacles:[rect(24,206,541,56,'wall'),rect(292,81,139,37,'barrier'),rect(280,353,140,40,'barrier'),rect(70,103,103,29,'car'),rect(70,179,103,26,'car'),rect(745,152,33,163,'pillar')] },
    { name: 'Millimeterfinale', theme:'night', vehicle:'crossover', time: 60, hits: 1, angle: .10, reverse:true, start:[109,157,0], goal:[704,291,Math.PI,57,35],
      obstacles:[rect(183,81,34,164,'pillar'),rect(318,235,37,158,'barrier'),rect(456,81,38,171,'pillar'),rect(573,236,36,157,'barrier'),rect(670,244,89,28,'car'),rect(670,310,89,36,'car'),rect(747,272,18,38,'curb')] }
  ];
  const PAGE_SIZE = 10;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

  function makeLevel(level) {
    const [x, y, heading] = level.start;
    return { level, vehicle: VEHICLES[level.vehicle], x, y, heading, velocity: 0, clock: 0, hits: 0, blocked: false, parked: 0, parkingDirection: 0, result: null };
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
    return Math.abs(angle) < (state.level.angle ?? 0.19)
      && Math.abs(dx * forward[0] + dy * forward[1]) + (state.vehicle.length * co + state.vehicle.width * si) / 2 <= length / 2
      && Math.abs(dx * across[0] + dy * across[1]) + (state.vehicle.width * co + state.vehicle.length * si) / 2 <= width / 2;
  }

  function tick(state, dt, throttle, steer, brake) {
    if (state.result) return;
    state.clock += dt;
    const { vehicle } = state;
    const target = brake ? 0 : throttle * vehicle.speed * (throttle < 0 ? 0.57 : 1);
    const acceleration = brake ? 355 : throttle ? vehicle.acceleration : 182;
    state.velocity += clamp(target - state.velocity, -acceleration * dt, acceleration * dt);
    const distance = state.velocity * dt;
    if (distance) {
      const rotate = distance * Math.tan(steer * vehicle.steer) / vehicle.wheelbase;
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
        if (Math.abs(state.velocity) >= 7) state.parkingDirection = Math.sign(state.velocity);
      }
    }
    state.parked = aligned(state) && (!state.level.reverse || state.parkingDirection === -1) && Math.abs(state.velocity) < 7 ? state.parked + dt : 0;
    if (state.parked >= 0.55) state.result = 'win';
    else if (state.hits >= (state.level.hits ?? 4)) state.result = 'damage';
    else if (state.clock >= state.level.time) state.result = 'time';
  }

  function create({ ctx, settings, save, keys, pointerActive, sound, preview }) {
    const { backdrop, label, panel, button } = NewGameDrawing;
    const controls = [
      { x: 145, width: 76, name: '←', code: 'left' }, { x: 230, width: 76, name: '→', code: 'right' },
      { x: 321, width: 113, name: 'Bremse', code: 'brake' },
      { x: 449, width: 84, name: '↓ Rück', code: 'reverse' }, { x: 542, width: 109, name: '↑ Vor', code: 'forward' }
    ];
    const cleared = () => Math.min(LEVELS.length, Math.max(0, settings.parkingCleared | 0));
    let index = 0;
    let page = Math.min(Math.floor(cleared()/PAGE_SIZE),Math.ceil(LEVELS.length/PAGE_SIZE)-1);
    let scene = 'select';
    let state = null;
    let lot = null;
    let fine = false;
    const touches = new Map();
    const held = code => [...touches].some(([id, action]) => action === code && pointerActive(id));

    function start(next) {
      if (next < 0 || next >= LEVELS.length || next > cleared()) return;
      index = next;
      page = Math.floor(index / PAGE_SIZE);
      state = makeLevel(LEVELS[index]);
      lot = null;
      fine = false;
      touches.clear();
      scene = 'play';
    }

    function select() {
      scene = 'select'; state = null; lot = null; touches.clear();
    }

    function flip(delta) {
      page = clamp(page + delta, 0, Math.ceil(LEVELS.length / PAGE_SIZE) - 1);
    }

    function pause() {
      touches.clear();
      scene = scene === 'pause' ? 'play' : 'pause';
    }

    if (preview) {
      index = 9;
      scene = 'play';
      state = makeLevel(LEVELS[index]);
      Object.assign(state, { x: 599, y: 298, heading: -0.22 });
    }

    function drawLot() {
      const { level, vehicle } = state;
      if (!lot && typeof document !== 'undefined') {
        lot = document.createElement('canvas');
        lot.width = 800; lot.height = 480;
        ParkingArt.floor(lot.getContext('2d'), BOUNDS, level, index);
      }
      if (lot) ctx.drawImage(lot, 0, 0);
      else ParkingArt.floor(ctx, BOUNDS, level, index);
      ParkingArt.bay(ctx, level.goal, aligned(state), level.reverse);
      ParkingArt.vehicle(ctx, state.x, state.y, state.heading, vehicle, state.velocity < -4, level.theme === 'night');
    }

    function drawSelect() {
      label(ctx, 'PRECISION PARKING', 37, 44, 37, '#f3f5ef', 'left', 850);
      label(ctx, 'Erreiche die grüne Lücke. Die Markierung zeigt, wohin die Fahrzeugfront gehört.', 38, 79, 16, '#b9cddd', 'left');
      LEVELS.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).forEach((level, slot) => {
        const i = page * PAGE_SIZE + slot;
        const x = 37 + slot % 2 * 368;
        const y = 106 + Math.floor(slot / 2) * 64;
        const unlocked = i <= cleared();
        panel(ctx, x, y, 358, 56, unlocked ? '#294255' : '#222f42', 11, unlocked ? '#789ba8' : '#4a5b6b');
        label(ctx, String(i + 1).padStart(2, '0'), x + 23, y + 28, 17, unlocked ? '#f0ce99' : '#a9bdcd');
        label(ctx, level.name, x + 48, y + 17, 17, '#eef5fc', 'left');
        label(ctx, `${VEHICLES[level.vehicle].name}${unlocked ? level.reverse ? ' · Rückwärts' : '' : ' · Gesperrt'}`, x + 48, y + 38, 13, '#bed1df', 'left');
        if (unlocked) {
          const spec = VEHICLES[level.vehicle];
          const scale = Math.min(.8, 63 / spec.length);
          const icon = { ...spec, length: spec.length * scale, width: spec.width * scale };
          ParkingArt.vehicle(ctx, x + 316, y + 28, 0, icon);
        }
        if (i < cleared()) label(ctx, '✓', x + 345, y + 43, 13, '#a4e7b6');
      });
      label(ctx, page === 0 ? 'Level 1–10 · Grundlagen' : 'Level 11–20 · Expertenkurse', 400, 448, 16, '#bcd0d9');
      button(ctx, '← Zurück', 37, 428, 145, 40, page > 0);
      button(ctx, 'Weiter →', 618, 428, 145, 40, (page + 1) * PAGE_SIZE < LEVELS.length);
    }

    return {
      key(key) {
        if (scene === 'select') {
          if (/^Digit[0-9]$/.test(key)) start(page * PAGE_SIZE + (Number(key.at(-1)) || 10) - 1);
          if (key === 'ArrowLeft' || key === 'PageUp') flip(-1);
          if (key === 'ArrowRight' || key === 'PageDown') flip(1);
        }
        if (key === 'KeyR' && scene !== 'select') start(index);
        if (key === 'KeyP' && state && !state.result) pause();
        if (key === 'KeyC' && scene === 'play') fine = !fine;
        if (key === 'KeyL') select();
        if ((key === 'Enter' || key === 'Space') && scene === 'result') start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
      },
      click(x, y, _player, id) {
        if (scene === 'select') {
          if (y >= 428 && y <= 468) {
            if (x >= 37 && x <= 182) flip(-1);
            if (x >= 618 && x <= 763) flip(1);
            return;
          }
          const row = Math.floor((y - 106) / 64);
          const col = Math.floor((x - 37) / 368);
          if (row >= 0 && row < PAGE_SIZE / 2 && col >= 0 && col < 2 && (x - 37) % 368 < 358 && (y - 106) % 64 < 56) start(page * PAGE_SIZE + row * 2 + col);
          return;
        }
        if (y >= 416 && x >= 18 && x <= 127) { select(); return; }
        if (scene === 'result') {
          if (y >= 250 && y <= 301 && x >= 280 && x <= 520) start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
          return;
        }
        if (y >= 416 && x >= 672 && x <= 782) { pause(); return; }
        if (scene === 'play' && x >= 651 && x <= 777 && y >= 42 && y <= 71) { fine = !fine; return; }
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
        tick(state, dt, throttle * (fine ? 0.48 : 1), steer, held('brake') || key.Space);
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
        if (scene === 'select') drawSelect();
        else {
          const { level, vehicle, clock, hits, result } = state;
          label(ctx, level.name, 24, 27, 21, '#eff7ff', 'left');
          label(ctx, vehicle.name, 24, 56, 16, '#b9cddd', 'left');
          label(ctx, `${Math.max(0, Math.ceil(level.time - clock))} s`, 400, 28, 22);
          const limit = level.hits ?? 4;
          label(ctx, limit === 1 ? 'Ohne Kollision' : `${hits} / ${limit} Kollisionen`, 774, 28, 20, hits ? '#ffc095' : '#d6e6e9', 'right');
          const linedUp = aligned(state) && (!level.reverse || state.parkingDirection < 0);
          label(ctx, linedUp ? 'Bremsen und kurz stehen bleiben' : level.reverse ? 'Rückwärts einparken · Pfeil zeigt Fahrzeugfront' : 'Grüne Lücke · Pfeil zeigt Fahrzeugfront', 400, 56, 15, '#a9e3be');
          button(ctx, fine ? 'Fein: an' : 'Fein: aus', 651, 42, 126, 28, fine);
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
