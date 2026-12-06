const DriftRaceModel = (() => {
  const { SPAN, make } = DriftRoute;
  const { STEP, angle, makeCar, follow, assist, step, clamp } = DriftPhysics;
  const COURSES = [
    { name: 'Sprint', zones: 9 }, { name: 'Mittelstrecke', zones: 15 }, { name: 'Langstrecke', zones: 21 }
  ];
  const SCHOOL = [
    { name: '1 · Startspur', goal: 'Fahre ohne Zurücksetzen durchs Ziel.', seed: 33, zones: 5, maxCrashes: 0 },
    { name: '2 · Kurvenrhythmus', goal: 'Werte mindestens zwei Drifts und erreiche das Ziel.', seed: 700, zones: 7, banks: 2 },
    { name: '3 · Bremspunkt', goal: 'Bremse in beiden markierten Fenstern auf höchstens 105 km/h.', seed: 1442, zones: 9, brake: [610, 1355] },
    { name: '4 · Goldscheitel', goal: 'Werte mindestens einen Drift auf der Goldlinie.', seed: 1, zones: 10, gold: 1 },
    { name: '5 · Anschluss halten', goal: 'Werte drei Drifts in Folge und erreiche das Ziel.', seed: 4275831471, zones: 13, chain: 3 },
    { name: '6 · Sonderprüfung', goal: 'Hole 700 Driftpunkte und erreiche das Ziel in 23 Sekunden.', seed: 33, zones: 11, score: 700, time: 23 }
  ];
  const CONTROLS = { left: 1, right: 2, brake: 4, attack: 8 };
  const REQUIRED_DRIFTS=2;
  const driftPenalty=car=>Math.max(0,REQUIRED_DRIFTS-car.banks)*5;
  const MAX_TIME = 165;
  const ROW = ['x', 'y', 'heading', 'speed', 'slip', 'frontier', 'score', 'banks', 'maxChain', 'crashes', 'finish', 'turbo', 'line', 'zone', 'brakes', 'gold', 'mask', 'gone'];
  const positive = n => Number.isInteger(n) && n > 0 ? n : 0;
  const bit = (mask, key) => Boolean(mask & CONTROLS[key]);
  const maskOk = n => Number.isInteger(n) && n >= 0 && n < 16;
  const available = (profile, index) => index >= 0 && index < SCHOOL.length && (index === 0 || !!profile.school[index - 1]);
  const tourAvailable = profile => profile.school.every(Boolean);

  function progress(raw) {
    const round = Number.isSafeInteger(raw?.tour) ? Math.min(2147483647, positive(raw.tour)) : 0;
    return { school: SCHOOL.map((_, i) => positive(raw?.school?.[i])), free: COURSES.map((_, i) => positive(raw?.free?.[i])), tour: round };
  }

  function tour(round) {
    const target = round < 3 ? 3 : round < 8 ? 2 : 1;
    return {
      name: `Rivalentour · Rennen ${round + 1}`,
      goal: target === 1 ? 'Gewinne das Rennen.' : `Fahre unter die ersten ${target}.`,
      target,
      seed: (Math.imul(round + 1, 0x9e3779b1) ^ 0x8531ac48) >>> 0,
      zones: 9 + round % 7 * 2
    };
  }

  function finishDistance(zones) { return zones * SPAN + 96; }
  function formatTime(seconds) {
    const ticks = Math.round(seconds * 100);
    const minutes = Math.floor(ticks / 6000);
    return `${minutes}:${(ticks % 6000 / 100).toFixed(2).padStart(5, '0').replace('.', ',')}`;
  }

  function assessment(challenge, car) {
    const lines = [
      [Boolean(car.finish), 'Ziel erreicht'],
      [challenge.maxCrashes === undefined || car.crashes <= challenge.maxCrashes, 'Ohne Zurücksetzen fahren'],
      [!challenge.banks || car.banks >= challenge.banks, `${challenge.banks} Drifts werten`],
      [!challenge.brake || car.brakes >= challenge.brake.length, `${challenge.brake?.length} Bremsfenster treffen`],
      [!challenge.gold || car.gold >= challenge.gold, `${challenge.gold} Goldlinie werten`],
      [!challenge.chain || car.maxChain >= challenge.chain, `${challenge.chain} Drifts in Folge`],
      [!challenge.score || car.score >= challenge.score, `${challenge.score} Driftpunkte sammeln`],
      [!challenge.time || car.finish && car.finish <= challenge.time, `${challenge.time} Sekunden Zeitlimit`]
    ];
    return { pass: lines.every(([done]) => done), missing: lines.filter(([done]) => !done).map(([, text]) => text) };
  }

  function order(cars) {
    return cars.map((_, i) => i).sort((a, b) => {
      const left = cars[a], right = cars[b];
      if (left.finish || right.finish) return (left.finish || Infinity) - (right.finish || Infinity);
      return left.gone - right.gone || right.frontier - left.frontier || a - b;
    });
  }

  function create(seed, zones, number, challenge) {
    const target = finishDistance(zones);
    const track = { ...make(seed), raceEnd: target, brakes: challenge?.brake || [] };
    const cars = Array.from({ length: number }, (_, i) => Object.assign(makeCar(track, number === 1 ? 0 : (i % 5 - 2) * 11), {
      finish: 0, turbo: 0, brakes: 0, gold: 0, brakeGate: 0, brakeHit: false, mask: 0, gone: 0, driveHold: 0
    }));
    let remaining = 3, clock = 0, next = 0, verdict = false, firstFinish = 0, accumulator = 0;

    function run(dt, input, bots = []) {
      if (verdict) return;
      accumulator += Math.min(dt, .05);
      while (accumulator >= STEP) {
        accumulator -= STEP;
        if (remaining > 0) { remaining = Math.max(0, remaining - STEP); continue; }
        clock += STEP;
        cars.forEach((car, i) => {
          if (car.finish || car.gone) return;
          car.mask = maskOk(input[i]) ? input[i] : 0;
          const steer = Number(bit(car.mask, 'right')) - Number(bit(car.mask, 'left'));
          car.driveHold = steer ? 3.8 : Math.max(0, car.driveHold - STEP);
          const command = bots[i] ? follow(track, car, 1 + (i % 3) * .32) : assist(track, car, {
            started: car.driveHold > 0 || car.speed > 5, steer, brake: bit(car.mask, 'brake'), attack: bit(car.mask, 'attack')
          });
          if (!bots[i] && car.driveHold <= 0) command.throttle = 0;
          const lastBank = car.banks;
          const before = car.frontier;
          step(track, car, command, STEP);
          car.turbo = Math.max(0, car.turbo - STEP);
          if (lastBank !== car.banks) {
            const good = car.notice === 'Goldlinie · ×1,65';
            if (good) car.gold++;
            car.turbo = good ? .95 : .60;
          }
          const brakeAt = track.brakes[car.brakeGate];
          if (car.frontier > brakeAt - 66 && before < brakeAt && car.ground && command.brake && car.speed * .95 <= 105 && car.speed > 38) car.brakeHit = true;
          if (before < brakeAt && car.frontier >= brakeAt) {
            if (car.brakeHit) car.brakes++;
            car.brakeHit = false;
            car.brakeGate++;
          }
          if (car.frontier >= target) {
            const fraction = clamp((target - before) / Math.max(.001, car.frontier - before), 0, 1);
            const arrival=clock-STEP*(1-fraction);
            firstFinish ||= arrival;
            car.finish=arrival+(challenge?0:driftPenalty(car));
            car.mask = 0;
          }
        });
        verdict = cars.every(car => car.finish || car.gone) || clock >= MAX_TIME || !!firstFinish && clock >= firstFinish + 35;
        if (verdict) { accumulator = 0; break; }
      }
    }

    function frame() {
      return { seq: next++, clock: Math.round(clock * 1000), remaining: Math.ceil(remaining), end: verdict, driftRules: !challenge,
        cars: cars.map(car => ROW.map(key => Math.round(car[key] * 1000) / 1000)) };
    }

    return { track, cars, run, frame, target, abandon(index) { if (cars[index] && !cars[index].finish) cars[index].gone = 1; } };
  }

  function decode(frame, number, last = -1) {
    if (!frame || !Number.isSafeInteger(frame.seq) || frame.seq <= last || !Number.isInteger(frame.clock)
      || frame.clock < 0 || frame.clock > MAX_TIME * 1000 + 100 || !Number.isInteger(frame.remaining)
      || frame.remaining < 0 || frame.remaining > 3 || typeof frame.end !== 'boolean'
      || !Array.isArray(frame.cars) || frame.cars.length !== number) return null;
    if (frame.cars.some(row => !Array.isArray(row) || row.length !== ROW.length || row.some(n => !Number.isFinite(n) || Math.abs(n) > 100000))) return null;
    return { ...frame, cars: frame.cars.map(row => Object.fromEntries(ROW.map((key, i) => [key, row[i]]))) };
  }

  function interpolate(drawn, targets, dt) {
    const alpha = 1 - Math.exp(-dt * 19);
    return targets.map((car, i) => {
      const from = drawn?.[i];
      if (!from || Math.hypot(car.x - from.x, car.y - from.y) > 145) return car;
      return { ...car, x: from.x + (car.x - from.x) * alpha, y: from.y + (car.y - from.y) * alpha,
        heading: from.heading + angle(car.heading - from.heading) * alpha };
    });
  }

  return { COURSES, SCHOOL, CONTROLS, REQUIRED_DRIFTS, driftPenalty, STEP, MAX_TIME, available, progress, tourAvailable, tour, formatTime, finishDistance, order, assessment, create, decode, interpolate, maskOk };
})();
