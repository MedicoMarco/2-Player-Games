(function (root) {
  'use strict';

  const WIDTH = 880;
  const HEIGHT = 440;
  const RACERS = 6;
  const SCORES = [10, 7, 5, 3, 2, 1];
  const COLORS = ['#eac863', '#6bc4d8', '#e56952', '#d2ded7', '#9d84c9', '#86aa74'];
  const PARTS = {
    tires: {name: 'Sportreifen', cost: 1600, description: 'Mehr Grip und weniger Rutschen in Kurven.'},
    chassis: {name: 'Sportfahrwerk', cost: 1800, description: 'Direkter einlenken und auf Bodenwellen stabil bleiben.'},
    engine: {name: 'Sportmotor', cost: 2600, description: 'Kräftiger beschleunigen und auf Geraden aufholen.'}
  };
  const MODELS = [
    {name: 'Meran T1', style: 'Kompakt · ausgewogen', cost: 3200, tier: 0, speed: 144, power: 117, turn: 2.7, grip: 7.8, shape: 0},
    {name: 'Talvo S2', style: 'Leichtbau · wendig', cost: 4700, tier: 1, speed: 154, power: 134, turn: 3.25, grip: 8.6, shape: 1},
    {name: 'Varda R4', style: 'Allrad · Schotter', cost: 7200, tier: 2, speed: 160, power: 146, turn: 2.9, grip: 8.2, shape: 2, gravel: true},
    {name: 'Orvi K8', style: 'Heckantrieb · Drift', cost: 9600, tier: 3, speed: 183, power: 155, turn: 3.35, grip: 6.5, shape: 3},
    {name: 'Ivaro P1', style: 'Prototyp · Höchsttempo', cost: 12800, tier: 4, speed: 198, power: 171, turn: 3.05, grip: 9.3, shape: 4}
  ];
  const SETUPS = [
    {id: 'balance', name: 'Balance', description: 'Ausgewogen für gemischte Strecken.'},
    {id: 'short', name: 'Kurze Übersetzung', description: 'Mehr Antritt, etwas weniger Höchsttempo.'},
    {id: 'grip', name: 'Kurvenabstimmung', description: 'Mehr Grip, etwas weniger Beschleunigung.'}
  ];
  const TRACKS = [
    {series: 'Straßenwagen', name: 'Depot-Ring', surface: 'Asphalt', width: 43, laps: 1, pace: 87, prize: 680, target: 9, bump: .39, theme: 0,
      corners: [[432,350],[200,350],[119,309],[108,170],[162,104],[362,93],[489,109],[558,189],[731,184],[777,249],[728,329],[599,352]]},
    {series: 'Clubrennen', name: 'Laternenkai', surface: 'Asphalt', width: 39, laps: 1, pace: 96, prize: 960, target: 11, bump: .53, theme: 1,
      corners: [[445,347],[219,348],[114,305],[102,216],[167,176],[285,188],[342,120],[462,77],[711,86],[779,159],[728,225],[639,237],[615,317]]},
    {series: 'Rallye', name: 'Schieferpass', surface: 'Schotter', width: 41, laps: 1, pace: 103, prize: 1310, target: 12, bump: .25, theme: 2,
      corners: [[421,359],[205,355],[111,313],[106,225],[186,193],[146,112],[226,75],[328,111],[388,171],[519,171],[616,87],[719,102],[774,180],[715,235],[735,309],[634,350]]},
    {series: 'Rennwagen', name: 'Bernsteinpark', surface: 'Asphalt', width: 38, laps: 2, pace: 115, prize: 1800, target: 13, bump: .68, theme: 3,
      corners: [[441,350],[230,350],[124,308],[106,197],[153,110],[301,88],[423,116],[466,229],[599,240],[645,131],[738,122],[778,232],[720,326],[606,355]]},
    {series: 'Prototypen', name: 'Nachtbogen', surface: 'Asphalt', width: 38, laps: 2, pace: 124, prize: 2400, target: 15, bump: .72, theme: 4,
      corners: [[449,356],[218,356],[113,310],[101,205],[154,150],[276,153],[349,92],[573,85],[704,96],[772,158],[754,218],[628,215],[553,253],[594,316],[540,356]]}
  ];

  const loaner = {id: 'loan', model: 0, color: 1, km: 0, wear: 0, setup: 'balance', parts: {}};
  const ownedCar = (model, color = model % COLORS.length) => ({
    id: 'car-' + model, model, color, km: 0, wear: 0, setup: 'balance', parts: {}
  });
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const number = (value, min, max, fallback = min) => Number.isFinite(value) ? clamp(value, min, max) : fallback;
  const int = (...args) => Math.floor(number(...args));

  function load(raw) {
    const source = raw?.version === 1 ? raw : {};
    const cars = MODELS.map((model, index) => {
      const car = Array.isArray(source.cars) && source.cars.find(entry => entry?.model === index);
      if (!car && index !== 0) return null;
      const base = ownedCar(index);
      return {
        ...base,
        color: int(car?.color, 0, COLORS.length - 1, base.color),
        km: number(car?.km, 0, 10000000),
        wear: int(car?.wear, 0, 90),
        setup: SETUPS.find(setup => setup.id === car?.setup)?.id ?? base.setup,
        parts: Object.fromEntries(Object.keys(PARTS).filter(part => car?.parts?.[part] === true).map(part => [part, true]))
      };
    }).filter(Boolean);
    return {
      version: 1,
      cash: int(source.cash, 0, 99999999, 4000), garage: int(source.garage, 0, 2), tools: int(source.tools, 0, 1),
      races: int(source.races, 0, 9999999), cars,
      results: TRACKS.map((track, i) => {
        const row = source.results?.[i];
        return {points: int(row?.points, 0, 17), times: [0, 1].map(p => number(row?.times?.[p], 1, 180, 0))};
      })
    };
  }

  function unlocked(state) {
    const firstUnwon = TRACKS.findIndex((track, i) => state.results[i].points < track.target);
    return firstUnwon < 0 ? TRACKS.length - 1 : firstUnwon;
  }

  const capacity = state => [2, 4, 5][state.garage];
  const findCar = (state, id) => id === loaner.id ? loaner : state.cars.find(car => car.id === id);
  const repairCost = (state, car) => Math.ceil((state.tools ? 5 : 8) * (car?.wear ?? 0));
  const garageCost = [4500, 8500];

  function quote(state, deal) {
    const car = state.cars.find(entry => entry.id === deal.car);
    if (deal.type === 'part' && car && Object.hasOwn(PARTS, deal.item) && !car.parts[deal.item]) {
      return PARTS[deal.item];
    }
    if (deal.type === 'repair' && car?.wear) return {name: 'Motorservice', cost: repairCost(state, car)};
    if (deal.type === 'paint' && car && Number.isInteger(deal.item) && COLORS[deal.item] && deal.item !== car.color) {
      return {name: 'Neue Lackierung', cost: 250};
    }
    if (deal.type === 'car') {
      const model = MODELS[deal.item];
      if (model && model.tier <= unlocked(state) && state.cars.length < capacity(state)
        && !state.cars.some(entry => entry.model === deal.item)) return model;
    }
    if (deal.type === 'garage' && state.garage < 2) {
      return {name: state.garage ? 'Motorsporthalle' : 'Zweite Hebebühne', cost: garageCost[state.garage]};
    }
    if (deal.type === 'tools' && !state.tools) return {name: 'Diagnosegerät', cost: 1450};
    return null;
  }

  function purchase(state, deal) {
    const offer = quote(state, deal);
    if (!offer || offer.cost > state.cash) return false;
    const car = state.cars.find(entry => entry.id === deal.car);
    state.cash -= offer.cost;
    switch (deal.type) {
      case 'part': car.parts[deal.item] = true; break;
      case 'paint': car.color = deal.item; break;
      case 'repair': car.wear = 0; break;
      case 'car': state.cars.push(ownedCar(deal.item)); break;
      case 'garage': state.garage++; break;
      case 'tools': state.tools++; break;
    }
    return true;
  }

  function curvePoint(a, b, c, d, t) {
    return b.map((coordinate, i) => .5 * ((2 * coordinate) + (-a[i] + c[i]) * t
      + (2 * a[i] - 5 * coordinate + 4 * c[i] - d[i]) * t ** 2
      + (-a[i] + 3 * coordinate - 3 * c[i] + d[i]) * t ** 3));
  }

  function buildTrack(track) {
    const corners = track.corners;
    const points = corners.flatMap((point, i) => {
      const at = delta => corners[(i + delta + corners.length) % corners.length];
      return Array.from({length: 12}, (_, step) => curvePoint(at(-1), point, at(1), at(2), step / 12));
    });
    let length = 0;
    const segments = points.map(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % points.length];
      const dx = nextX - x;
      const dy = nextY - y;
      const size = Math.hypot(dx, dy);
      const segment = {x, y, dx, dy, size, offset: length};
      length += size;
      return segment;
    });
    return {...track, segments, length};
  }
  const routes = TRACKS.map(buildTrack);
  const wrap = (value, length) => ((value % length) + length) % length;
  const angleDiff = angle => wrap(angle + Math.PI, 2 * Math.PI) - Math.PI;

  function pointAt(course, distance, lane = 0) {
    const arc = wrap(distance, course.length);
    const segment = course.segments.find(s => arc < s.offset + s.size) ?? course.segments[0];
    const t = (arc - segment.offset) / segment.size;
    return {
      x: segment.x + segment.dx * t - segment.dy / segment.size * lane,
      y: segment.y + segment.dy * t + segment.dx / segment.size * lane,
      angle: Math.atan2(segment.dy, segment.dx)
    };
  }

  function project(course, x, y) {
    let closest = {square: Infinity};
    for (const segment of course.segments) {
      const t = clamp(((x - segment.x) * segment.dx + (y - segment.y) * segment.dy) / segment.size ** 2, 0, 1);
      const nearX = segment.x + segment.dx * t;
      const nearY = segment.y + segment.dy * t;
      const square = (nearX - x) ** 2 + (nearY - y) ** 2;
      if (square < closest.square) closest = {x: nearX, y: nearY, square, arc: segment.offset + segment.size * t};
    }
    return closest;
  }

  function handling(car, course) {
    const model = MODELS[car.model];
    const gravel = course.theme === 2;
    return {
      speed: model.speed + (car.parts.engine ? 25 : 0) - (car.setup === 'short' ? 8 : 0) - car.wear * .16,
      power: model.power + (car.parts.engine ? 36 : 0) + (car.setup === 'short' ? 26 : car.setup === 'grip' ? -7 : 0) - car.wear * .43,
      turn: model.turn + (car.parts.chassis ? .53 : 0),
      grip: model.grip + (car.parts.tires ? 3.1 : 0) + (car.setup === 'grip' ? 1.7 : 0) - (gravel && !model.gravel ? 2 : 0),
      chassis: !!car.parts.chassis || !!model.gravel
    };
  }

  function raceFor(index, cars) {
    const course = routes[index];
    const drivers = Array.from({length: RACERS}, (_, i) => {
      const progress = -12 - Math.floor(i / 2) * 32;
      const lane = i % 2 ? 11 : -11;
      const car = cars[i];
      const view = car ? {model: car.model, color: car.color} : {model: i % (index + 1), color: i};
      return {...pointAt(course, progress, lane), ...view, id: i, progress,
        arc: wrap(progress, course.length), lane, vx: 0, vy: 0, speed: 0, distance: 0,
        finish: null, wrong: false, bot: !car, stats: car ? handling(car, course) : null};
    });
    return {index, course, drivers, countdown: 3, elapsed: 0, done: false, paid: false};
  }

  function controlCar(driver, input, course, dt) {
    const nearest = project(course, driver.x, driver.y);
    const away = Math.sqrt(nearest.square);
    const off = away > course.width;
    const bump = !driver.stats.chassis && Math.abs(driver.arc / course.length - course.bump) < .024;
    const cap = driver.stats.speed * (off ? .49 : bump ? .84 : 1);
    const desired = input.brake ? (driver.speed > 5 ? 0 : -27) : input.gas ? cap : 0;
    const change = dt * (input.brake ? 240 : input.gas ? driver.stats.power : 52);
    driver.speed += clamp(desired - driver.speed, -change, change);
    driver.angle += input.steer * driver.stats.turn * clamp(Math.abs(driver.speed) / 46, .18, 1) * dt;
    const blend = 1 - Math.exp(-dt * driver.stats.grip * (off ? .63 : 1));
    driver.vx += (Math.cos(driver.angle) * driver.speed - driver.vx) * blend;
    driver.vy += (Math.sin(driver.angle) * driver.speed - driver.vy) * blend;
    driver.x += driver.vx * dt;
    driver.y += driver.vy * dt;
    const next = project(course, driver.x, driver.y);
    const distance = Math.sqrt(next.square);
    const barrier = course.width + 12;
    if (distance > barrier) {
      driver.x = next.x + (driver.x - next.x) * barrier / distance;
      driver.y = next.y + (driver.y - next.y) * barrier / distance;
      driver.speed *= .87;
      driver.vx *= .8;
      driver.vy *= .8;
    }
    const shift = wrap(next.arc - driver.arc + course.length / 2, course.length) - course.length / 2;
    if (Math.abs(shift) < 38) driver.progress += shift;
    driver.arc = next.arc;
    driver.distance += Math.hypot(driver.vx, driver.vy) * dt;
    driver.wrong = driver.speed > 24 && Math.abs(angleDiff(driver.angle - pointAt(course, driver.arc).angle)) > 1.9;
  }

  function tick(race, dt, controls) {
    if (race.done) return;
    dt = clamp(dt, 0, .04);
    if (race.countdown > 0) {
      race.countdown -= dt;
      return;
    }
    const course = race.course;
    const finish = course.length * course.laps;
    race.elapsed += dt;
    for (const driver of race.drivers) {
      if (driver.finish !== null) continue;
      if (driver.bot) {
        const speed = course.pace + (driver.id - 3) * 7 + 7 * Math.sin(driver.progress / 151 + driver.id);
        driver.progress += speed * dt;
        Object.assign(driver, pointAt(course, driver.progress, driver.lane + 5 * Math.sin(driver.progress / 188 + driver.id)));
      } else {
        controlCar(driver, controls[driver.id], course, dt);
      }
      if (driver.progress >= finish) driver.finish = race.elapsed;
    }
    race.done = race.drivers.slice(0, 2).every(driver => driver.finish !== null) || race.elapsed >= 43 * course.laps;
  }

  function field(race) {
    return [...race.drivers].sort((a, b) => (a.finish ?? Infinity) - (b.finish ?? Infinity) || b.progress - a.progress);
  }

  function settle(state, race, ids) {
    if (!race.done || race.paid) return null;
    race.paid = true;
    const order = field(race);
    const places = ids.map((_, i) => order.findIndex(driver => driver.id === i) + 1);
    const result = state.results[race.index];
    const times = race.drivers.slice(0, 2).map(driver => driver.finish);
    const points = places.reduce((sum, place, i) => sum + (times[i] === null ? 0 : SCORES[place - 1]), 0);
    const prize = points ? race.course.prize + points * Math.round(race.course.prize / 12) : 0;
    const firstWin = result.points < race.course.target && points >= race.course.target;
    result.points = Math.max(result.points, points);
    state.cash += prize;
    state.races++;
    ids.forEach((id, i) => {
      const driver = race.drivers[i];
      const car = state.cars.find(entry => entry.id === id);
      if (car && driver.distance > 10) {
        car.km += driver.distance / 900;
        car.wear = Math.min(90, car.wear + (race.course.theme === 2 ? 7 : 4) * race.course.laps);
      }
      if (times[i] && (!result.times[i] || times[i] < result.times[i])) result.times[i] = times[i];
    });
    return {places, times, points, prize, firstWin};
  }

  root.GarageRepublicModel = {
    WIDTH, HEIGHT, COLORS, PARTS, MODELS, SETUPS, TRACKS, load, unlocked, capacity, findCar,
    quote, purchase, pointAt, project, angleDiff, raceFor, tick, field, settle
  };
})(globalThis);
