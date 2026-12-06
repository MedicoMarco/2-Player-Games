const DriftPhysics = (() => {
  const TAU = Math.PI * 2;
  const STEP = 1 / 120;
  const GOLD_HOLD = .18;
  const MIN_DRIFT = .42;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const angle = n => Math.atan2(Math.sin(n), Math.cos(n));

  function makeCar(track, lane = 0) {
    const grid = track.at(35);
    const x = grid.x - Math.sin(grid.heading) * lane;
    const y = grid.y + Math.cos(grid.heading) * lane;
    return {
      x, y, heading: grid.heading, vx: 0, vy: 0, yaw: 0, steer: 0, speed: 0, slip: 0,
      nearest: track.nearest(x, y), progress: 35, frontier: 35, ground: true, offTime: 0,
      recovery: 35, zone: 0, score: 0, pending: 0, chain: 0,
      slipped: 0, style: 0, bank: 0, best: 0, maxChain: 0, banks: 0, lastBankZone: -1, crashes: 0, flash: 0, notice: '', heat: 0,
      line: 0, apexHold: 0, driftTime: 0, drifting: false
    };
  }

  function recover(track, car) {
    const p = track.at(car.recovery);
    Object.assign(car, { x: p.x, y: p.y, heading: p.heading, vx: 0, vy: 0, yaw: 0, steer: 0, speed: 0,
      slip: 0, offTime: 0, ground: true, progress: car.recovery });
    car.nearest = track.nearest(p.x, p.y);
    car.crashes++;
    lose(car, 'Zurück auf der Strecke');
  }

  function lose(car, why) {
    car.pending = 0; car.chain = 0; car.slipped = 0; car.apexHold = 0;
    car.driftTime = 0; car.drifting = false;
    car.bank = 0; car.notice = why; car.flash = 1.3;
  }

  function bank(car) {
    if (car.pending >= 40 && car.slipped >= MIN_DRIFT) {
      const gold = car.apexHold >= GOLD_HOLD;
      const points = Math.round(car.pending * (gold ? 1.65 : 1));
      car.score += points;
      car.chain = Math.min(5, car.chain + 1);
      car.maxChain = Math.max(car.maxChain, car.chain);
      car.best = Math.max(car.best, points);
      car.banks++;
      car.lastBankZone = car.zone;
      car.bank = points; car.notice = gold ? 'Goldlinie · ×1,65' : ''; car.flash = 1.45;
    } else {
      if (!car.flash) car.notice = '';
      car.chain = 0;
    }
    car.pending = 0; car.slipped = 0; car.line = 0; car.apexHold = 0;
  }

  function scoreStep(track, car, advance, dt) {
    car.style = 0;
    const zone = track.zone(car.zone);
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
    const scoring=car.drifting&&car.ground&&car.speed>=64&&advance>=.13&&
      car.progress>=zone.start&&car.progress>=car.frontier-.08&&slip>=.22&&slip<=1.02;
    if(!scoring){
      car.driftTime=0;
      if(car.slipped<MIN_DRIFT){car.pending=0;car.apexHold=0;car.line=0;}
      return;
    }
    car.driftTime+=dt;
    if (!car.line) car.line = 1;
    if (Math.abs(car.progress - zone.apex) < 43 && Math.abs(car.nearest.offset - zone.lane) < 20) {
      car.apexHold += dt;
      if (car.apexHold >= GOLD_HOLD) car.line = 2;
    }
    const angleGrade = clamp(1 - Math.abs(slip - 0.47) / 0.53, 0, 1);
    const line = car.line === 2 ? zone.lane : 0;
    const lineGrade = clamp(1 - Math.abs(car.nearest.offset - line) / (track.width + 2), 0, 1);
    const speedGrade = clamp((car.speed - 62) / 99, 0, 1);
    car.style = 0.46 * angleGrade + 0.31 * speedGrade + 0.23 * lineGrade;
    car.slipped = Math.max(car.slipped,car.driftTime);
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
    const road = car.nearest.clearance <= track.width + 2;
    const sliding = input.drift && !input.brake && road && speed >= 54;
    const grip = road ? (sliding ? 1.86 : 8.6) * track.surface(car.nearest.s) : 3.2;
    const steering = car.steer * (0.32 + clamp(speed / 85, 0, 1) * 0.18);
    const yaw = clamp(forward * Math.tan(steering) / 34, -2.72, 2.72);
    const stable = Math.abs(slip) > 0.66 ? slip * (sliding ? 1.65 : 2.9) : slip * 0.50;
    const desiredYaw = yaw * (sliding ? 1.38 : 1) + stable;
    car.yaw += (desiredYaw - car.yaw) * Math.min(1, dt * (sliding ? 8.2 : 12));
    car.heading = angle(car.heading + car.yaw * dt);

    const assist = 1 - Math.abs(car.steer) * 0.26 * clamp((speed - 112) / 78, 0, 1);
    const boost = road && !input.brake && car.turbo > 0 ? 72 : 0;
    const drive = gas * assist * (road ? 158 : 79) + boost;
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
    car.drifting = sliding || (car.drifting && road && car.speed >= 62 && Math.abs(car.slip) >= .22 && !input.brake);

    const previous = car.nearest;
    car.nearest = track.nearest(car.x, car.y);
    const advance = car.nearest.s - previous.s;
    if (Math.abs(advance) > Math.max(14, speed * dt * 3.2)) {
      recover(track, car);
      return;
    }
    const ground = car.nearest.clearance <= track.width + 0.5;
    car.progress = car.nearest.s;
    if (ground && car.nearest.clearance < track.width * 0.72 && car.progress >= car.recovery) car.recovery = car.progress;
    if (ground) car.offTime = 0;
    else {
      if (car.ground && (car.pending || car.chain)) lose(car, 'Strecke verlassen');
      car.offTime += dt;
    }
    car.ground = ground;
    if (car.offTime > 1.55 || car.nearest.clearance > track.width + 95 || car.x < -140) {
      recover(track, car);
      return;
    }
    car.frontier = Math.max(car.frontier, car.progress);
    scoreStep(track, car, advance, dt);
    car.heat = clamp(Math.abs(car.slip) / 0.64 * car.speed / 110, 0, 1);
  }

  function follow(track, car, difficulty, offset = 0) {
    const strength = clamp(difficulty, 0, 2);
    const s = car.nearest.s;
    const look = 27 + car.speed * 0.19;
    const near = track.at(s + 15);
    const future = track.at(s + look * 1.75);
    const target = track.at(s + look);
    const curve = angle(future.heading - near.heading);
    const intervention = car.nearest.clearance > track.width * 0.62;
    const desired = Math.atan2(target.y + Math.cos(target.heading) * offset - car.y, target.x - Math.sin(target.heading) * offset - car.x);
    const steer = clamp(angle(desired - car.heading) * (2.01 + strength * 0.27), -1, 1);
    const vTarget = clamp(166 + strength * 7 - Math.abs(curve) * (49 - strength * 5), 84, 180);
    const zone = track.zone(car.zone);
    const drift = !intervention && car.progress > zone.start - 4 && car.progress < zone.end - 6
      && car.speed >= 68 && Math.abs(curve) >= 0.20 + (2 - strength) * 0.075 && Math.abs(steer) > 0.13
      && Math.abs(car.slip) < 0.79;
    return { throttle: clamp((vTarget - car.speed + 14) / 41, 0.21, 1), brake: car.speed > vTarget + 27, steer, drift };
  }

  function assist(track, car, input) {
    if (!input.started) return { throttle: 0, brake: false, steer: 0, drift: false };
    const zone = track.zone(car.zone);
    const inside = car.progress >= zone.start - 30 && car.progress <= zone.end - 6;
    const guide = follow(track, car, 1.25, inside && input.attack ? zone.lane * .72 : 0);
    // Let the player place the car while the guide absorbs abrupt digital key changes.
    const steer = input.steer ? clamp(guide.steer * .76 + input.steer * (input.attack ? .41 : .30), -1, 1) : guide.steer;
    const braking = input.brake || guide.brake;
    const drift = input.attack && !braking && (car.drifting || input.steer && Math.abs(steer) > .16);
    return { throttle: braking ? 0 : guide.throttle, steer, brake: braking, drift };
  }

  return { STEP, TAU, GOLD_HOLD, angle, makeCar, step, follow, assist, clamp };
})();
