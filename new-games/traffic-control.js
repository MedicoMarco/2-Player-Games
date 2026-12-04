const TrafficControl = (() => {
  const LEVELS = [
    { name: 'Nebenstraße', xs: [400], ys: [242], rate: 1.65, goal: 15, time: 52, limit: 12 },
    { name: 'Schulviertel', xs: [400], ys: [242], rate: 0.9, goal: 28, time: 56, limit: 15, burst: true },
    { name: 'Grüne Welle', xs: [253, 547], ys: [242], rate: 0.95, goal: 32, time: 68, limit: 16 },
    { name: 'Ringstraße', xs: [253, 547], ys: [172, 325], rate: 0.72, goal: 49, time: 76, limit: 20 },
    { name: 'Feierabendverkehr', xs: [238, 562], ys: [157, 336], rate: 0.54, goal: 68, time: 88, limit: 23, burst: true }
  ];
  const STOP = 45;
  const GAP = 30;
  const VEHICLE_COLORS = ['#7bd8e3', '#f4aa75', '#efd779', '#b6a7ef', '#e7859e'];

  function makeLevel(level, random = Math.random) {
    const nodes = level.ys.flatMap(y => level.xs.map(x => ({ x, y, axis: 0, target: 0, timer: 0 })));
    const routes = [];
    for (const axis of [0, 1]) {
      const roads = axis ? level.xs : level.ys;
      const start = axis ? 94 : 19;
      const finish = axis ? 409 : 781;
      for (const road of roads) {
        for (const direction of [1, -1]) {
          const entry = direction === 1 ? start : finish;
          const junctions = nodes.filter(node => (axis ? node.x : node.y) === road)
            .map(node => ({ node, at: ((axis ? node.y : node.x) - entry) * direction }))
            .sort((a, b) => a.at - b.at);
          routes.push({ axis, road, direction, entry, length: finish - start, junctions, cars: [], pending: 0 });
        }
      }
    }
    return { level, nodes, routes, random, clock: 0, nextCar: 0.15, passed: 0, jam: 0, waiting: 0, result: null };
  }

  function toggle(node) {
    if (node.timer || node.axis < 0) return;
    node.target = 1 - node.axis;
    node.timer = 0.8;
  }

  function tick(state, dt) {
    if (state.result) return;
    const { level, nodes, routes, random } = state;
    state.clock += dt;
    for (const node of nodes) {
      if (node.timer > 0) {
        node.timer = Math.max(0, node.timer - dt);
        if (!node.timer) node.axis = -1;
      }
      if (node.axis === -1) {
        const occupied = routes.some(route => route.junctions.some(crossing => crossing.node === node
          && route.cars.some(car => car.at > crossing.at - STOP + 0.01 && car.at < crossing.at + STOP)));
        if (!occupied) node.axis = node.target;
      }
    }

    if (state.clock >= state.nextCar) {
      const wave = level.burst && Math.floor(state.clock / 11) % 2 === 1;
      const pool = wave ? routes.filter(route => route.axis === 1) : routes;
      const route = pool[Math.floor(random() * pool.length)];
      route.pending++;
      state.nextCar += level.rate * (wave ? 0.8 : 1) * (0.72 + random() * 0.56);
    }

    let waiting = 0;
    for (const route of routes) {
      if (route.pending && (!route.cars.length || route.cars.at(-1).at >= GAP)) {
        route.pending--;
        route.cars.push({ at: 0, speed: 73 + random() * 15, paint: Math.floor(random() * VEHICLE_COLORS.length), blocked: false });
      }
      let front = route.length + GAP;
      for (const car of route.cars) {
        let boundary = front - GAP;
        const next = route.junctions.find(junction => car.at <= junction.at - STOP + 0.01);
        if (next && (next.node.axis !== route.axis || next.node.timer || front < next.at + STOP + GAP)) {
          boundary = Math.min(boundary, next.at - STOP);
        }
        const nextAt = Math.max(car.at, Math.min(car.at + car.speed * dt, boundary));
        car.blocked = nextAt - car.at < dt * 10;
        waiting += Number(car.blocked);
        car.at = nextAt;
        front = car.at;
      }
      while (route.cars.length && route.cars[0].at >= route.length - 0.01) {
        route.cars.shift();
        state.passed++;
      }
      waiting += route.pending;
    }
    state.waiting = waiting;
    state.jam = waiting >= level.limit ? state.jam + dt : Math.max(0, state.jam - dt * 1.5);
    if (state.passed >= level.goal) state.result = 'win';
    else if (state.jam >= 7) state.result = 'jam';
    else if (state.clock >= level.time) state.result = 'time';
  }

  function create({ ctx, settings, save, sound, preview }) {
    const { backdrop, disk, label, panel, button } = NewGameDrawing;
    const cleared = () => Math.min(LEVELS.length, Math.max(0, settings.trafficCleared | 0));
    let index = 0;
    let scene = 'select';
    let state = null;

    function start(next) {
      if (next < 0 || next >= LEVELS.length || next > cleared()) return;
      index = next;
      state = makeLevel(LEVELS[index]);
      scene = 'play';
    }

    if (preview) {
      index = 3;
      scene = 'play';
      state = makeLevel(LEVELS[index]);
      for (let frame = 0; frame < 360; frame++) tick(state, 1 / 60);
      toggle(state.nodes[1]);
    }

    function road(axis, center) {
      const bounds = axis ? [center - 30, 94, 60, 315] : [19, center - 30, 762, 60];
      panel(ctx, ...bounds, '#333d4a', 5);
      ctx.strokeStyle = '#b7bdad';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 12]);
      ctx.beginPath();
      ctx.moveTo(axis ? center : 19, axis ? 94 : center);
      ctx.lineTo(axis ? center : 781, axis ? 409 : center);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function carDraw(route, car) {
      const at = route.entry + route.direction * car.at;
      const lane = route.road + (route.axis ? -1 : 1) * route.direction * 14;
      ctx.save();
      ctx.translate(route.axis ? lane : at, route.axis ? at : lane);
      ctx.rotate((route.axis ? Math.PI / 2 : 0) + (route.direction < 0 ? Math.PI : 0));
      panel(ctx, -13, -7, 27, 16, '#11182770', 5);
      panel(ctx, -13, -7, 25, 14, VEHICLE_COLORS[car.paint], 5);
      panel(ctx, 2, -5, 6, 10, '#283d53', 2);
      if (car.blocked) panel(ctx, -13, -4, 3, 8, '#fa5c54', 1);
      ctx.restore();
    }

    function drawRoads() {
      const { level, nodes, routes } = state;
      for (let x = 46; x < 780; x += 50) {
        for (let y = 116; y < 407; y += 42) {
          if (level.xs.some(roadX => Math.abs(roadX - x) < 52) || level.ys.some(roadY => Math.abs(roadY - y) < 50)) continue;
          panel(ctx, x - 13, y - 10, 26, 19, '#26443d', 4);
          disk(ctx, x + 17, y + 5, 6, '#407353');
        }
      }
      level.ys.forEach(y => road(0, y));
      level.xs.forEach(x => road(1, x));
      for (const node of nodes) {
        panel(ctx, node.x - 31, node.y - 31, 62, 62, '#424c57', 4);
        for (const sign of [-1, 1]) {
          panel(ctx, node.x + sign * STOP - 1, node.y - 28, 2, 56, '#c2c8ce', 1);
          panel(ctx, node.x - 28, node.y + sign * STOP - 1, 56, 2, '#c2c8ce', 1);
        }
      }
      for (const route of routes) route.cars.forEach(car => carDraw(route, car));
      nodes.forEach((node, id) => {
        const active = node.timer ? '#f5cb6b' : '#6fe9a6';
        const closed = '#f47976';
        const horizontal = node.axis === 0 ? active : closed;
        const vertical = node.axis === 1 ? active : closed;
        panel(ctx, node.x - 29, node.y - 22, 58, 44, '#151e2b', 8, '#8a9da7');
        label(ctx, '↔', node.x - 14, node.y + 2, 19, horizontal);
        label(ctx, '↕', node.x + 14, node.y + 2, 19, vertical);
        label(ctx, id + 1, node.x, node.y - 8, 10, '#d6e0e5');
      });
    }

    return {
      key(key) {
        if (/^Digit[1-5]$/.test(key)) {
          const number = Number(key.at(-1)) - 1;
          if (scene === 'select') start(number);
          else if (scene === 'play' && state.nodes[number]) toggle(state.nodes[number]);
        }
        if (key === 'KeyR' && scene !== 'select') start(index);
        if (key === 'KeyP' && state && !state.result) scene = scene === 'pause' ? 'play' : 'pause';
        if (key === 'KeyL') { scene = 'select'; state = null; }
        if ((key === 'Enter' || key === 'Space') && scene === 'result') start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
      },
      click(x, y) {
        if (scene === 'select') {
          const next = Math.floor((y - 112) / 61);
          if (x >= 161 && x <= 639 && y >= 112 && (y - 112) % 61 < 50) start(next);
          return;
        }
        if (y >= 433 && x >= 18 && x <= 120) { scene = 'select'; state = null; return; }
        if (scene === 'result') {
          if (y >= 262 && y <= 313 && x >= 280 && x <= 520) start(state.result === 'win' && index + 1 < LEVELS.length ? index + 1 : index);
          return;
        }
        if (y >= 433 && x >= 679 && x <= 782) { scene = scene === 'pause' ? 'play' : 'pause'; return; }
        if (scene !== 'play') return;
        const node = state.nodes.find(crossing => Math.abs(x - crossing.x) <= 38 && Math.abs(y - crossing.y) <= 35);
        if (node) { toggle(node); sound(470, 0.045); }
      },
      update(dt) {
        if (scene !== 'play' || preview) return;
        tick(state, dt);
        if (!state.result) return;
        if (state.result === 'win' && index >= cleared()) {
          settings.trafficCleared = index + 1;
          save();
        }
        scene = 'result';
        sound(state.result === 'win' ? 710 : 245, 0.18);
      },
      draw() {
        ctx.save();
        backdrop(ctx, '#142d33', '#152333');
        if (scene === 'select') {
          label(ctx, 'Traffic Control', 400, 47, 36);
          label(ctx, 'Schalte die Ampeln und halte die Straßen frei.', 400, 85, 19, '#a9cecf');
          LEVELS.forEach((level, i) => {
            const status = i > cleared() ? '  ·  Gesperrt' : i < cleared() ? '  ·  Geschafft' : '';
            button(ctx, `${i + 1}  ·  ${level.name}${status}`, 161, 112 + i * 61, 478, 50, i <= cleared());
          });
          label(ctx, 'Tippe auf ein Level oder drücke 1–5.', 400, 451, 17, '#aac6cb');
        } else {
          const { level, passed, clock, waiting, jam, result } = state;
          label(ctx, level.name, 24, 27, 23, '#eff7ff', 'left');
          label(ctx, `${passed} / ${level.goal} durch`, 311, 27, 21, '#a4e9c2');
          label(ctx, `${Math.max(0, Math.ceil(level.time - clock))} s`, 397, 61, 18);
          label(ctx, `Wartend ${waiting} / ${level.limit}`, 631, 27, 20, jam ? '#ffc095' : '#d6e6e9');
          panel(ctx, 557, 52, 148, 8, '#364b51', 4);
          if (jam > 0) panel(ctx, 557, 52, Math.max(3, 148 * Math.min(jam / 7, 1)), 8, '#f58573', 4);
          drawRoads();
          button(ctx, 'Level', 18, 433, 102, 35);
          button(ctx, scene === 'pause' ? 'Weiter' : 'Pause', 679, 433, 103, 35, scene !== 'result');
          label(ctx, 'Ampel antippen oder Ziffer drücken', 400, 451, 16, '#beccd4');
          if (scene === 'pause' || scene === 'result') {
            panel(ctx, 193, 145, 414, 192, '#101e2bf7', 19, '#7b9fa6');
            const title = scene === 'pause' ? 'Pause' : result === 'win' ? (index === LEVELS.length - 1 ? 'Alle Level geschafft' : 'Level geschafft') : result === 'jam' ? 'Verkehr steht' : 'Zeit abgelaufen';
            label(ctx, title, 400, 185, 29);
            label(ctx, `${passed} von ${level.goal} Fahrzeugen durchgelassen`, 400, 228, 17, '#b9dbde');
            if (scene === 'result') button(ctx, result === 'win' && index + 1 < LEVELS.length ? 'Nächstes Level' : 'Erneut versuchen', 280, 262, 240, 51);
          }
        }
        ctx.restore();
      }
    };
  }

  return { create, makeLevel, tick, toggle, LEVELS };
})();
