const TrafficNetwork = (() => {
  const LEVELS = [
    { name: 'Nebenstraße', place: 'Vorstadt', xs: [400], ys: [250], rate: 1.53, goal: 15, time: 52, limit: 12, turns: 0, seed: 104 },
    { name: 'Schulviertel', place: 'Schulschluss', xs: [400], ys: [250], rate: 1.06, goal: 25, time: 61, limit: 16, turns: 0.24, wave: 'school', seed: 23 },
    { name: 'Grüne Welle', place: 'Boulevard', xs: [253, 547], ys: [250], rate: 0.87, goal: 36, time: 56, limit: 14, turns: 0.23, seed: 23 },
    { name: 'Ringstraße', place: 'Gewerbegebiet', xs: [255, 545], ys: [165, 340], rate: 0.72, goal: 48, time: 68, limit: 16, turns: 0.39, trucks: true, seed: 23 },
    { name: 'Feierabendverkehr', place: 'Innenstadt', xs: [238, 562], ys: [164, 342], rate: 0.62, goal: 58, time: 78, limit: 20, turns: 0.44, wave: 'rush', seed: 23 },
    { name: 'Klinikroute', place: 'Rettungsdienst', xs: [222, 578], ys: [161, 339], rate: 0.66, goal: 63, time: 84, limit: 21, turns: 0.48, emergency: [17, 40, 62], seed: 104 },
    { name: 'Hafenlogistik', place: 'Containerhafen', xs: [188, 400, 612], ys: [170, 335], rate: 0.57, goal: 72, time: 88, limit: 23, turns: 0.5, trucks: true, wave: 'rush', seed: 26 },
    { name: 'Großstadt bei Nacht', place: 'Nachtbetrieb', xs: [187, 400, 613], ys: [164, 341], rate: 0.49, goal: 125, time: 101, limit: 28, turns: 0.54, trucks: true, wave: 'rush', emergency: [18, 38, 62, 78], seed: 18 }
  ];
  const RADIUS = 30;
  const LANE = 10;
  const HEADINGS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const ENTRY_GAP = 3;
  const AMBER = 0.65;
  const ALL_RED = 0.25;
  const JAM_TIME = 9;
  const EMERGENCY_LIMIT = 25;
  const KINDS = {
    car: { length: 19, speed: 91 },
    truck: { length: 28, speed: 74 },
    ambulance: { length: 24, speed: 108 }
  };

  function makeLevel(level, random) {
    let seed = level.seed;
    const seeded = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
    const nodes = level.ys.flatMap((y, row) => level.xs.map((x, col) => ({
      x, y, row, col, axis: 0, target: 0, amber: 0, allRed: 0,
      incoming: [], outgoing: [], crossing: []
    })));
    const edges = [];
    const addEdge = (from, to, heading, x, y) => {
      const [dx, dy] = HEADINGS[heading];
      const sx = from.x + (from.outgoing ? dx * RADIUS : 0) - dy * LANE;
      const sy = from.y + (from.outgoing ? dy * RADIUS : 0) + dx * LANE;
      const ex = x - (to ? dx * RADIUS : 0) - dy * LANE;
      const ey = y - (to ? dy * RADIUS : 0) + dx * LANE;
      const edge = { from, to, heading, sx, sy, ex, ey, length: Math.hypot(ex - sx, ey - sy), cars: [], pending: [] };
      edges.push(edge);
      if (from.outgoing) from.outgoing[heading] = edge;
      if (to) to.incoming.push(edge);
      return edge;
    };
    for (const node of nodes) {
      HEADINGS.forEach(([dx, dy], heading) => {
        const col = node.col + dx;
        const row = node.row + dy;
        const neighbor = col >= 0 && col < level.xs.length && row >= 0 && row < level.ys.length
          ? nodes[row * level.xs.length + col] : null;
        if (neighbor) {
          addEdge(node, neighbor, heading, neighbor.x, neighbor.y);
        } else {
          const x = dx ? (dx > 0 ? 795 : 5) : node.x;
          const y = dy ? (dy > 0 ? 417 : 91) : node.y;
          addEdge(node, null, heading, x, y);
          addEdge({ x, y }, node, (heading + 2) % 4, node.x, node.y);
        }
      });
    }
    return {
      level, nodes, edges, entrances: edges.filter(edge => !edge.from.outgoing), random: random || seeded,
      clock: 0, nextCar: 0.12, emergencyIndex: 0,
      passed: 0, rescued: 0, waitSeconds: 0, waiting: 0, peak: 0, jam: 0,
      priority: null, result: null
    };
  }

  function toggle(node) {
    if (node.amber || node.axis < 0) return false;
    node.target = 1 - node.axis;
    node.amber = AMBER;
    return true;
  }

  function plan(entrance, turnChance, random) {
    const route = [entrance];
    const visited = new Set();
    let remainingTurns = 2;
    while (route.at(-1).to) {
      const { to, heading } = route.at(-1);
      visited.add(to);
      const turns = [(heading + 1) % 4, (heading + 3) % 4];
      const straight = to.outgoing[heading];
      const safe = turns.map(direction => to.outgoing[direction]).filter(edge => !visited.has(edge.to));
      const chooseTurn = remainingTurns > 0 && safe.length > 0 && random() < turnChance;
      const next = chooseTurn ? safe[Math.floor(random() * safe.length)] : straight;
      if (next !== straight) remainingTurns--;
      if (visited.has(next.to)) {
        route.push(to.outgoing.find(edge => !edge.to) || safe[0]);
      } else {
        route.push(next);
      }
    }
    return route;
  }

  function enqueue(state, kind, entrances = state.entrances) {
    const { level, random } = state;
    const entry = entrances[Math.floor(random() * entrances.length)];
    const spec = KINDS[kind];
    const car = {
      kind, length: spec.length, speed: spec.speed * (0.91 + 0.15 * random()),
      color: Math.floor(random() * 6), route: plan(entry, kind === 'ambulance' ? Math.min(level.turns, 0.35) : level.turns, random),
      leg: 0, at: 0, waiting: false, delay: 0
    };
    entry.pending.push(car);
    return car;
  }

  const halfLength = (a, b) => (a.length + b.length) / 2;

  function freeAtStart(edge, car) {
    const tail = edge.cars.at(-1);
    return !tail || tail.at >= halfLength(car, tail) + ENTRY_GAP;
  }

  function canEnter(node, edge, destination, car) {
    if (node.amber || node.axis !== edge.heading % 2 || !freeAtStart(destination, car)) return false;
    return node.crossing.every(active => active.destination !== destination
      && active.edge.heading === (edge.heading + 2) % 4
      && edge.heading === destination.heading && active.edge.heading === active.destination.heading);
  }

  function signalTick(state, dt) {
    for (const node of state.nodes) {
      if (node.amber > 0) {
        node.amber = Math.max(0, node.amber - dt);
        if (!node.amber) { node.axis = -1; node.allRed = ALL_RED; }
      } else if (node.axis < 0 && !node.crossing.length) {
        node.allRed -= dt;
        if (node.allRed <= 0) node.axis = node.target;
      }
      for (let i = node.crossing.length - 1; i >= 0; i--) {
        const crossing = node.crossing[i];
        crossing.progress += dt / crossing.duration;
        if (crossing.progress < 1) continue;
        node.crossing.splice(i, 1);
        crossing.car.leg++;
        crossing.car.at = 0;
        crossing.destination.cars.push(crossing.car);
      }
    }
  }

  function chooseArrivals(state) {
    const { level, clock, random, entrances } = state;
    if (clock >= (level.emergency?.[state.emergencyIndex] ?? Infinity)) {
      state.emergencyIndex++;
      enqueue(state, 'ambulance');
    }
    if (clock < state.nextCar) return;
    const busy = Math.floor(clock / 10) % 3;
    const inbound = level.wave === 'school' && busy === 1 ? entrances.filter(edge => edge.heading % 2 === 1)
      : level.wave === 'rush' && busy === 1 ? entrances.filter(edge => edge.heading % 2 === 0) : entrances;
    enqueue(state, level.trucks && random() < 0.31 ? 'truck' : 'car', inbound);
    state.nextCar += level.rate * (inbound === entrances ? 1 : 0.8) * (0.81 + 0.38 * random());
  }

  function finish(state, car) {
    state.passed++;
    state.waitSeconds += car.delay;
    if (car.kind === 'ambulance') state.rescued++;
  }

  function tick(state, dt) {
    if (state.result) return;
    const { level } = state;
    state.clock += dt;
    chooseArrivals(state);
    signalTick(state, dt);
    for (const edge of state.edges) {
      const { cars, pending, to } = edge;
      if (pending.length && freeAtStart(edge, pending[0])) cars.push(pending.shift());
      let front = null;
      for (const car of cars) {
        const limit = front ? front.at - halfLength(car, front) - ENTRY_GAP : edge.length;
        const at = Math.max(car.at, Math.min(car.at + car.speed * dt, limit));
        car.waiting = at - car.at < 14 * dt;
        car.at = at;
        front = car;
      }
      const car = cars[0];
      if (!car || car.at < edge.length) continue;
      if (!to) { cars.shift(); finish(state, car); continue; }
      const destination = car.route[car.leg + 1];
      if (!canEnter(to, edge, destination, car)) continue;
      cars.shift();
      car.waiting = false;
      const turn = (destination.heading - edge.heading + 4) % 4;
      to.crossing.push({ car, edge, destination, progress: 0, duration: (turn === 1 ? 38 : turn === 3 ? 68 : 61) / car.speed });
    }

    state.waiting = 0;
    state.priority = null;
    for (const edge of state.edges) {
      for (const car of edge.pending) car.waiting = true;
      for (const car of [...edge.cars, ...edge.pending]) {
        if (car.kind === 'ambulance' && (!state.priority || car.delay > state.priority.car.delay)) state.priority = { car, edge };
        if (!car.waiting) continue;
        car.delay += dt;
        state.waiting++;
      }
    }
    state.peak = Math.max(state.peak, state.waiting);
    state.jam = state.waiting >= level.limit ? state.jam + dt : Math.max(0, state.jam - dt * 1.65);
    if (state.passed >= level.goal && state.rescued >= (level.emergency?.length ?? 0)) state.result = 'win';
    else if (state.priority?.car.delay >= EMERGENCY_LIMIT) state.result = 'emergency';
    else if (state.jam >= JAM_TIME) state.result = 'jam';
    else if (state.clock >= level.time) state.result = 'time';
  }

  function stars(state) {
    if (state.result !== 'win') return 0;
    const average = state.waitSeconds / state.passed;
    return 1 + Number(average <= 6) + Number(average <= 3.3 && state.peak <= state.level.limit * 0.7);
  }

  function crossingPose({ edge, destination, progress: t }) {
    const sx = edge.ex, sy = edge.ey, ex = destination.sx, ey = destination.sy;
    const turn = edge.heading !== destination.heading;
    const tx = edge.heading % 2 ? sx : ex;
    const ty = edge.heading % 2 ? ey : sy;
    if (!turn) return { x: sx + (ex - sx) * t, y: sy + (ey - sy) * t, angle: edge.heading * Math.PI / 2 };
    const u = 1 - t;
    return {
      x: u * u * sx + 2 * t * u * tx + t * t * ex,
      y: u * u * sy + 2 * t * u * ty + t * t * ey,
      angle: Math.atan2(u * (ty - sy) + t * (ey - ty), u * (tx - sx) + t * (ex - tx))
    };
  }

  return { LEVELS, RADIUS, HEADINGS, JAM_TIME, EMERGENCY_LIMIT, makeLevel, tick, toggle, enqueue, crossingPose, stars };
})();
