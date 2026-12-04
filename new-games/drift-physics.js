const DriftPhysics = (() => {
  const TAU = Math.PI * 2;
  const STEP = 1 / 120;
  const CLASSES = [
    { id: 'harbor', name: 'Hafenring', time: 55, width: 35,
      points: [[223,349],[132,354],[77,306],[66,226],[108,148],[207,112],[349,124],[510,112],[663,126],[731,184],[723,263],[633,332],[514,354],[373,349]],
      zones: [[.025,.182],[.225,.357],[.452,.641],[.705,.898]] },
    { id: 'canyon', name: 'Kupferpass', time: 60, width: 33,
      points: [[235,354],[132,358],[74,297],[82,215],[154,168],[251,160],[332,120],[449,106],[585,115],[710,148],[738,213],[694,271],[579,276],[519,338],[449,362],[347,350]],
      zones: [[.026,.167],[.195,.352],[.44,.558],[.57,.685],[.73,.91]] },
    { id: 'night', name: 'Neonhöhe', time: 65, width: 31,
      points: [[236,354],[130,368],[72,322],[79,251],[140,222],[185,160],[268,117],[401,132],[497,159],[592,110],[698,135],[737,202],[683,259],[586,263],[518,316],[446,368],[335,370]],
      zones: [[.03,.172],[.19,.345],[.37,.539],[.56,.739],[.755,.92]] }
  ];
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const angle = n => Math.atan2(Math.sin(n), Math.cos(n));
  const wrap = (n, length) => ((n % length) + length) % length;

  function curve(a, b, c, d, t) {
    return b.map((coordinate, i) => {
      const previous = a[i], next = c[i], following = d[i];
      return 0.5 * (2 * coordinate + (-previous + next) * t + (2 * previous - 5 * coordinate + 4 * next - following) * t ** 2
        + (-previous + 3 * coordinate - 3 * next + following) * t ** 3);
    });
  }

  function makeTrack(spec) {
    const points = spec.points;
    const segments = [];
    let length = 0;
    let [prevX, prevY] = points[0];
    for (let i = 0; i < points.length; i++) {
      const [a, b, c, d] = [-1, 0, 1, 2].map(offset => points[wrap(i + offset, points.length)]);
      for (let k = 1; k <= 9; k++) {
        const [x, y] = curve(a, b, c, d, k / 9);
        const dx = x - prevX, dy = y - prevY;
        const size = Math.hypot(dx, dy);
        segments.push({ x: prevX, y: prevY, dx, dy, size, distance: length, heading: Math.atan2(dy, dx) });
        length += size;
        prevX = x; prevY = y;
      }
    }
    return { ...spec, segments, length, zones: spec.zones.map(([start, end]) => ({ start: start * length, end: end * length })) };
  }

  const TRACKS = CLASSES.map(makeTrack);
  const courseFor = target => TRACKS[target === 5 ? 1 : target === 7 ? 2 : 0];

  function at(track, distance) {
    const s = wrap(distance, track.length);
    let low = 0, high = track.segments.length - 1;
    while (low < high) {
      const mid = Math.floor((low + high + 1) / 2);
      if (track.segments[mid].distance <= s) low = mid;
      else high = mid - 1;
    }
    const p = track.segments[low], t = (s - p.distance) / p.size;
    return { x: p.x + p.dx * t, y: p.y + p.dy * t, heading: p.heading };
  }

  function nearest(track, x, y) {
    let best = null, bestSquared = Infinity;
    for (const p of track.segments) {
      const t = clamp(((x - p.x) * p.dx + (y - p.y) * p.dy) / (p.size ** 2), 0, 1);
      const ox = x - p.x - p.dx * t, oy = y - p.y - p.dy * t;
      const squared = ox * ox + oy * oy;
      if (squared >= bestSquared) continue;
      bestSquared = squared;
      best = { s: p.distance + p.size * t, offset: (p.dx * oy - p.dy * ox) / p.size, heading: p.heading };
    }
    best.clearance = Math.sqrt(bestSquared);
    return best;
  }

  function makeCar(track, lane = 0) {
    const grid = at(track, 1);
    const x = grid.x - Math.sin(grid.heading) * lane;
    const y = grid.y + Math.cos(grid.heading) * lane;
    return {
      x, y, heading: grid.heading, vx: 0, vy: 0, yaw: 0, steer: 0, speed: 0, slip: 0,
      nearest: nearest(track, x, y), progress: 1, frontier: 1, ground: true, offTime: 0,
      recovery: { s: 1, progress: 1 }, zone: 0, score: 0, pending: 0, chain: 0,
      slipped: 0, style: 0, bank: 0, best: 0, crashes: 0, flash: 0, notice: '', heat: 0
    };
  }

  function recover(track, car) {
    const p = at(track, car.recovery.s);
    Object.assign(car, { x: p.x, y: p.y, heading: p.heading, vx: 0, vy: 0, yaw: 0, steer: 0, speed: 0,
      slip: 0, offTime: 0, ground: true, progress: car.recovery.progress });
    car.nearest = nearest(track, p.x, p.y);
    car.crashes++;
    lose(car, 'Zurück auf der Strecke');
  }

  function lose(car, why) {
    car.pending = 0; car.chain = 0; car.slipped = 0;
    car.bank = 0; car.notice = why; car.flash = 1.3;
  }

  function bank(car) {
    if (car.pending >= 40 && car.slipped >= 0.27) {
      const points = Math.round(car.pending);
      car.score += points;
      car.chain = Math.min(5, car.chain + 1);
      car.best = Math.max(car.best, points);
      car.bank = points; car.notice = ''; car.flash = 1.45;
    } else {
      if (!car.flash) car.notice = '';
      car.chain = 0;
    }
    car.pending = 0; car.slipped = 0;
  }

  function zoneAt(track, ordinal) {
    const lap = Math.floor(ordinal / track.zones.length);
    const { start, end } = track.zones[ordinal % track.zones.length];
    return { start: start + lap * track.length, end: end + lap * track.length };
  }

  function scoreStep(track, car, advance, dt) {
    car.style = 0;
    const zone = zoneAt(track, car.zone);
    if (car.progress >= zone.end && advance > 0) {
      bank(car);
      car.zone++;
      return;
    }
    const slip = Math.abs(car.slip);
    if (slip > 1.24 && car.speed > 50 && (car.pending || car.chain)) {
      lose(car, 'Dreher · Serie verloren');
      return;
    }
    if (car.progress < zone.start || car.progress < car.frontier - 0.08 || !car.ground || advance < 0.24
      || car.speed < 64 || slip < 0.18 || slip > 1.10) return;
    const angleGrade = clamp(1 - Math.abs(slip - 0.47) / 0.53, 0, 1);
    const lineGrade = clamp(1 - car.nearest.clearance / (track.width + 2), 0, 1);
    const speedGrade = clamp((car.speed - 62) / 99, 0, 1);
    car.style = 0.46 * angleGrade + 0.31 * speedGrade + 0.23 * lineGrade;
    car.slipped += dt;
    car.pending += (54 + 220 * car.style) * dt * (1 + car.chain * 0.19);
  }

  function step(track, car, input, dt) {
    const gas = clamp(input.throttle, 0, 1);
    const steer = clamp(input.steer, -1, 1);
    car.steer += (steer - car.steer) * Math.min(1, dt * 13);
    car.flash = Math.max(0, car.flash - dt);
    const x = Math.cos(car.heading), y = Math.sin(car.heading);
    const forward = car.vx * x + car.vy * y;
    const sideways = car.vy * x - car.vx * y;
    const speed = Math.hypot(forward, sideways);
    const slip = Math.atan2(sideways, Math.max(2, forward));
    const sliding = input.drift && speed >= 48;
    const road = car.nearest.clearance <= track.width + 2;
    const grip = road ? (sliding ? 2.35 : 7.3) : 3.2;
    const steering = car.steer * (0.32 + clamp(speed / 85, 0, 1) * 0.18);
    const yaw = clamp(forward * Math.tan(steering) / 34, -2.72, 2.72);
    const stable = Math.abs(slip) > 0.66 ? slip * (sliding ? 1.65 : 2.9) : slip * 0.50;
    const desiredYaw = yaw * (sliding ? 1.21 : 1) + stable;
    car.yaw += (desiredYaw - car.yaw) * Math.min(1, dt * (sliding ? 8.2 : 12));
    car.heading = angle(car.heading + car.yaw * dt);

    const assist = 1 - Math.abs(car.steer) * 0.26 * clamp((speed - 112) / 78, 0, 1);
    const drive = gas * assist * (road ? 158 : 79);
    const drag = speed * (road ? 0.32 : 1.2) + speed * speed * 0.00155;
    const brake = input.brake ? Math.min(296, speed * 19) : 0;
    const L = drive - drag - brake - (sliding ? 15 : 0);
    const accel = forward < 1 ? Math.max(0, L) : L;
    car.vx += (x * accel + y * sideways * grip) * dt;
    car.vy += (y * accel - x * sideways * grip) * dt;
    if (input.brake && speed < 4) car.vx = car.vy = 0;
    car.x += car.vx * dt; car.y += car.vy * dt;
    car.speed = Math.hypot(car.vx, car.vy);
    car.slip = angle(Math.atan2(car.vy, car.vx) - car.heading);

    const previous = car.nearest;
    car.nearest = nearest(track, car.x, car.y);
    const advance = wrap(car.nearest.s - previous.s + track.length / 2, track.length) - track.length / 2;
    if (Math.abs(advance) > Math.max(14, speed * dt * 3.2)) {
      recover(track, car);
      return;
    }
    const ground = car.nearest.clearance <= track.width + 0.5;
    car.progress += advance;
    if (ground && car.nearest.clearance < track.width * 0.72) car.recovery = { s: car.nearest.s, progress: car.progress };
    if (ground) car.offTime = 0;
    else {
      if (car.ground && (car.pending || car.chain)) lose(car, 'Strecke verlassen');
      car.offTime += dt;
    }
    car.ground = ground;
    if (car.offTime > 1.55 || car.x < 14 || car.x > 786 || car.y < 76 || car.y > 408) {
      recover(track, car);
      return;
    }
    car.frontier = Math.max(car.frontier, car.progress);
    scoreStep(track, car, advance, dt);
    car.heat = clamp(Math.abs(car.slip) / 0.64 * car.speed / 110, 0, 1);
  }

  function follow(track, car, difficulty) {
    const strength = clamp(difficulty, 0, 2);
    const s = car.nearest.s;
    const look = 27 + car.speed * 0.19;
    const near = at(track, s + 15);
    const future = at(track, s + look * 1.9);
    const target = at(track, s + look);
    const curve = angle(future.heading - near.heading);
    const intervention = car.nearest.clearance > track.width * 0.62;
    const desired = Math.atan2(target.y - car.y, target.x - car.x);
    const steer = clamp(angle(desired - car.heading) * (2.01 + strength * 0.27), -1, 1);
    const vTarget = clamp(180 + strength * 7 - Math.abs(curve) * (44 - strength * 4), 88, 186);
    const zone = zoneAt(track, car.zone);
    const drift = !intervention && car.progress > zone.start - 4 && car.progress < zone.end - 6
      && car.speed >= 68 && Math.abs(curve) >= 0.20 + (2 - strength) * 0.075 && Math.abs(steer) > 0.13
      && Math.abs(car.slip) < 0.79;
    return { throttle: clamp((vTarget - car.speed + 14) / 41, 0.21, 1), brake: car.speed > vTarget + 27, steer, drift };
  }

  function complete(car) {
    // At the buzzer, only a controlled drift currently on the road can be paid out.
    if (car.ground && Math.abs(car.slip) <= 1.08) bank(car);
    else car.pending = 0;
  }

  return { TRACKS, STEP, TAU, courseFor, at, nearest, makeCar, step, follow, complete, zoneAt, clamp };
})();
