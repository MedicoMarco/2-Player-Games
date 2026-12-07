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
    minibus: { name: 'Shuttlebus', body: 'minibus', length: 85, width: 32, wheelbase: 54, steer: 0.69, speed: 83, acceleration: 81,
      rearAxle: 23, reverseSpeed: 43, brakes: 260, coast: 123, paint: '#77b9c9' },
    utility: { name: 'Werkstatt-Lkw', body: 'utility', length: 96, width: 34, wheelbase: 61, steer: 0.71, speed: 72, acceleration: 65,
      rearAxle: 27, reverseSpeed: 33, brakes: 185, coast: 97, paint: '#ddaf78' },
    crossover: { name: 'Rallye-Buggy', body: 'crossover', length: 46, width: 29, wheelbase: 29, steer: 0.73, speed: 130, acceleration: 176, paint: '#92c183' },
    excavator: { name: 'Kettenbagger', body: 'excavator', length: 60, width: 31, wheelbase: 26, steer: 0.70, speed: 45, acceleration: 98,
      pivotRate: 1.65, reverseSpeed: 39, brakes: 235, coast: 155, paint: '#f1b85c' },
    formula: { name: 'Formel-Rennwagen', body: 'formula', length: 59, width: 25, wheelbase: 38, steer: .60, speed: 187, acceleration: 237,
      brakes: 398, reverseSpeed: 29, fastSteer: .56, paint: '#ff795f' },
    citybus: { name: 'Stadtlinienbus', body: 'citybus', length: 101, width: 32, wheelbase: 56, steer: .72, speed: 71, acceleration: 61,
      rearAxle: 26, reverseSpeed: 31, brakes: 190, coast: 101, paint: '#74c9d4' },
    forklift: { name: 'Gabelstapler', body: 'forklift', length: 45, width: 27, wheelbase: 23, steer: .74, speed: 53, acceleration: 145,
      rearAxle: -10, reverseSpeed: 51, brakes: 330, paint: '#e8b057' },
    roller: { name: 'Tandemwalze', body: 'roller', length: 55, width: 34, wheelbase: 29, steer: .62, speed: 43, acceleration: 65,
      reverseSpeed: 43, brakes: 275, fastSteer: .77, paint: '#edaa59' },
    tow: { name: 'Abschleppwagen', body: 'tow', length: 76, width: 28, wheelbase: 42, steer: .65, speed: 89, acceleration: 81,
      rearAxle: 19, reverseSpeed: 41, brakes: 234, paint: '#e5c16c' },
    patrol: { name: 'Flughafen-Servicewagen', body: 'patrol', length: 40, width: 22, wheelbase: 25, steer: .69, speed: 100, acceleration: 178,
      brakes: 400, reverseSpeed: 55, paint: '#deba70' },
    ambulance: { name: 'Rettungswagen', body: 'ambulance', length: 68, width: 29, wheelbase: 44, steer: .67,
      speed: 109, acceleration: 129, brakes: 290, paint: '#e9e9dc' },
    kart: { name: 'Rennkart', body: 'kart', length: 32, width: 23, wheelbase: 19, steer: .68,
      speed: 145, acceleration: 230, brakes: 420, fastSteer: .56, paint: '#acdb71' },
    sweeper: { name: 'Kehrmaschine', body: 'sweeper', length: 51, width: 27, wheelbase: 28, steer: .77,
      rearAxle: -13, speed: 62, acceleration: 118, reverseSpeed: 40, brakes: 310, paint: '#ef9d59' },
    firetruck: { name: 'Drehleiterwagen', body: 'firetruck', length: 91, width: 32, wheelbase: 55, rearAxle: 24,
      steer: .73, speed: 77, acceleration: 75, reverseSpeed: 42, brakes: 210, paint: '#d95250' }
  };
  const rect = (x, y, w, h, kind = 'wall') => ({ x, y, w, h, kind });
  const LEVELS = [
    { name:'Markt am Kanal', theme:'market', vehicle:'compact', time:59, start:[133,294,0], goal:[663,257,0,65,38],
      obstacles:[rect(22,81,170,127,'water'),rect(237,81,124,165,'market'),rect(428,291,126,102,'market'),
        rect(598,193,113,39,'car'),rect(640,288,91,36,'car'),rect(453,112,104,34,'garden')] },
    { name:'Kino-Parkhof', theme:'cinema', vehicle:'saloon', time:66, start:[665,307,Math.PI], goal:[183,148,-Math.PI/2,75,38],
      obstacles:[rect(22,81,110,178,'building'),rect(224,81,501,86,'building'),rect(367,202,105,50,'garden'),
        rect(136,107,26,84,'car'),rect(207,104,32,89,'car'),rect(255,317,110,76,'garden'),rect(544,324,74,25,'car')] },
    { name:'Pannenhof', theme:'service', vehicle:'tow', reverse:true,time:75,start:[642,198,0],goal:[303,329,0,95,41],
      obstacles:[rect(22,81,363,88,'building'),rect(432,81,113,105,'building'),rect(560,282,218,111,'building'),
        rect(179,299,71,35,'car'),rect(357,303,85,40,'car'),rect(198,360,235,30,'platform'),rect(461,242,65,30,'car')] },
    { name:'Werkstatt im Untergeschoss', theme:'underground', vehicle:'van', time:82, start:[122,312,0], goal:[690,151,0,83,43],
      obstacles:[rect(22,81,226,156,'building'),rect(350,221,224,172,'wall'),rect(610,197,143,18,'platform'),
        rect(387,81,28,30,'pillar'),rect(557,81,27,42,'pillar'),rect(215,348,91,29,'car')] },
    { name:'Deichbaustelle', theme:'quarry', vehicle:'pickup', time:78,start:[114,154,0],goal:[686,337,0,76,44],
      obstacles:[rect(22,235,189,158,'water'),rect(298,81,235,148,'worksite'),rect(350,339,194,54,'water'),
        rect(587,213,191,77,'trench'),rect(592,355,36,38,'pile'),rect(737,298,41,95,'worksite')] },
    { name:'Kennfeld am Terminal', theme:'airport', vehicle:'patrol', time:64,start:[682,313,Math.PI],goal:[112,158,-Math.PI/2,58,33],
      obstacles:[rect(174,209,408,61,'hangar'),rect(298,81,212,51,'hangar'),rect(591,81,187,94,'hangar'),
        rect(44,118,36,75,'car'),rect(133,114,33,76,'car'),rect(232,311,69,34,'car'),rect(344,312,69,34,'car')] },
    { name:'Kreisverkehr am Klinikum', theme:'hospital', vehicle:'suv', time:87,start:[118,308,-Math.PI/2],goal:[688,151,0,73,43],
      obstacles:[rect(22,81,154,96,'building'),rect(262,174,227,124,'island'),rect(567,81,211,45,'building'),
        rect(605,183,148,34,'platform'),rect(556,302,140,91,'garden'),rect(166,348,77,32,'car')] },
    { name:'Fähranleger', theme:'harbor', vehicle:'truck', time:92,start:[125,168,0],goal:[326,325,Math.PI,95,43],
      obstacles:[rect(22,81,144,31,'water'),rect(22,236,461,54,'water'),rect(624,81,154,130,'container'),
        rect(609,249,169,144,'water'),rect(22,353,460,40,'water'),rect(383,81,159,36,'container')] },
    { name:'Hotelpassage', theme:'hotel', vehicle:'taxi', reverse:true,time:89,start:[126,180,0],goal:[673,312,-Math.PI/2,76,40],
      obstacles:[rect(177,223,105,170,'building'),rect(329,81,141,117,'building'),rect(441,317,123,76,'garden'),
        rect(584,268,49,105,'car'),rect(707,267,45,106,'car'),rect(594,382,164,11,'curb')] },
    { name:'Nachtmarkt-Promenade', theme:'promenade', vehicle:'roadster', reverse:true,time:92,start:[121,302,0],goal:[661,300,Math.PI,65,36],
      obstacles:[rect(191,216,83,177,'market'),rect(320,81,129,160,'water'),rect(485,254,64,139,'market'),
        rect(616,213,106,38,'car'),rect(607,337,115,41,'car'),rect(747,252,18,87,'curb')] },
    { name:'Zwei Höfe', theme:'courtyard', vehicle:'micro', time:64,hits:3,angle:.14,start:[106,314,0],goal:[685,140,0,47,25],
      obstacles:[rect(22,81,154,116,'building'),rect(219,273,98,120,'garden'),rect(360,81,65,191,'building'),
        rect(480,224,112,169,'building'),rect(624,177,154,41,'platform'),rect(649,81,110,30,'building')] },
    { name:'Boxengasse', theme:'circuit', vehicle:'formula', time:67,hits:3,angle:.13,start:[101,149,0],goal:[678,326,Math.PI,75,38],
      obstacles:[rect(22,222,238,58,'tire'),rect(318,81,224,87,'hangar'),rect(330,261,206,132,'hangar'),
        rect(589,185,150,33,'tire'),rect(618,360,160,33,'tire'),rect(596,263,79,31,'car')] },
    { name:'Busbahnhof', theme:'station', vehicle:'citybus', time:78,hits:3,angle:.13,start:[120,313,0],goal:[684,142,0,117,43],
      obstacles:[rect(22,81,207,147,'building'),rect(316,226,201,60,'platform'),rect(363,81,166,48,'building'),
        rect(562,283,126,37,'car'),rect(630,81,148,38,'platform'),rect(634,167,144,32,'platform')] },
    { name:'Depot am Güterbahnhof', theme:'rail', vehicle:'utility', time:75,hits:2,angle:.12,reverse:true,start:[696,306,0],goal:[105,139,0,114,42],
      obstacles:[rect(28,81,159,35,'building'),rect(38,163,131,31,'platform'),rect(239,81,45,34,'container'),
        rect(307,251,65,142,'container'),rect(520,81,58,118,'hangar'),rect(616,348,147,45,'platform'),
        rect(433,205,31,78,'car')] },
    { name:'Kettenbagger im Rohbau', theme:'excavation', vehicle:'excavator', time:78,hits:2,angle:.14,reverse:true,start:[94,292,0],goal:[699,157,Math.PI,74,43],
      obstacles:[rect(177,174,224,110,'trench'),rect(22,81,141,119,'worksite'),rect(462,245,162,148,'worksite'),
        rect(535,81,243,48,'worksite'),rect(623,188,155,42,'trench'),rect(264,352,99,41,'pile')] },
    { name:'Palettenlager', theme:'warehouse', vehicle:'forklift', time:65,hits:2,angle:.12,reverse:true,start:[692,299,Math.PI],goal:[119,157,Math.PI/2,60,37],
      obstacles:[rect(22,81,73,150,'container'),rect(149,81,80,150,'rack'),rect(299,173,196,44,'rack'),
        rect(301,274,196,51,'rack'),rect(560,93,182,49,'rack'),rect(210,343,398,50,'rack')] },
    { name:'Kehre am Staudamm', theme:'dam', vehicle:'gt', time:72,hits:2,angle:.12,start:[120,156,0],goal:[136,323,Math.PI,64,34],
      obstacles:[rect(22,212,567,63,'water'),rect(267,81,97,54,'building'),rect(398,175,74,34,'car'),
        rect(519,81,76,41,'car'),rect(424,344,119,49,'platform'),rect(85,278,98,27,'car'),rect(85,342,98,39,'car')] },
    { name:'Asphaltkolonne', theme:'roadwork', vehicle:'roller', time:79,hits:2,angle:.13,reverse:true,start:[695,148,Math.PI],goal:[121,320,0,71,43],
      obstacles:[rect(573,203,205,190,'worksite'),rect(260,81,244,108,'worksite'),rect(242,236,230,35,'trench'),
        rect(22,208,158,56,'trench'),rect(28,350,189,43,'worksite'),rect(316,351,168,42,'pile')] },
    { name:'Shuttle am Messering', theme:'expo', vehicle:'minibus', time:74,hits:2,angle:.12,start:[676,291,-Math.PI/2],goal:[140,302,Math.PI*.75,104,44],
      obstacles:[rect(246,164,304,139,'hangar'),rect(577,81,94,105,'building'),rect(309,81,123,33,'platform'),
        rect(22,81,126,126,'garden'),rect(227,345,96,39,'car'),rect(42,234,41,95,'car'),rect(114,350,94,32,'car')] },
    { name:'Felsbucht', theme:'cliff', vehicle:'crossover', time:69,hits:1,angle:.10,reverse:true,start:[123,323,0],goal:[677,294,Math.PI,61,39],
      obstacles:[rect(22,81,166,123,'rock'),rect(245,278,108,115,'rock'),rect(436,81,101,149,'rock'),
        rect(463,332,105,61,'rock'),rect(617,81,161,151,'water'),rect(645,326,133,67,'rock'),rect(749,238,29,91,'rock')] },
    { name:'Rettungswache am Ring', theme:'rescue', vehicle:'ambulance', time:79,hits:3,angle:.15,
      start:[102,313,0],goal:[689,148,0,87,43],
      obstacles:[rect(22,81,208,139,'building'),rect(303,228,121,165,'garden'),rect(475,81,107,38,'building'),
        rect(593,210,185,61,'platform'),rect(629,310,149,83,'building')] },
    { name:'Kartbahn im Hangar', theme:'karting', vehicle:'kart', time:62,hits:2,angle:.14,
      start:[100,133,0],goal:[670,330,0,43,33],
      obstacles:[rect(220,81,59,209,'tire'),rect(379,193,51,200,'tire'),rect(509,81,50,203,'tire'),
        rect(603,246,175,46,'tire'),rect(625,357,153,36,'tire')] },
    { name:'Altstadt am Brunnen', theme:'oldtown', vehicle:'sweeper', time:86,hits:2,angle:.13,reverse:true,
      start:[690,136,Math.PI],goal:[110,310,Math.PI/2,67,39],
      obstacles:[rect(22,81,191,88,'building'),rect(260,179,187,214,'market'),rect(496,81,71,109,'building'),
        rect(506,251,272,142,'garden'),rect(140,268,75,96,'platform')] },
    { name:'Feuerwache am Tunnel', theme:'firehouse', vehicle:'firetruck', time:97,hits:2,angle:.14,reverse:true,
      start:[122,156,0],goal:[667,305,Math.PI,113,49],
      obstacles:[rect(22,211,306,182,'hangar'),rect(315,81,152,41,'building'),rect(583,177,195,54,'platform'),
        rect(546,351,232,42,'platform'),rect(731,81,47,63,'building')] }
  ];
  // Scale tolerances relative to each vehicle, rather than arbitrarily shrinking bays.
  // Existing obstacle layouts and approach directions remain intact.
  LEVELS.forEach((level,index)=>{
    const progress=index/(LEVELS.length-1),vehicle=VEHICLES[level.vehicle];
    const factor=.82-.29*progress;
    level.time=Math.max(24,Math.round(level.time*(.88-.23*progress)));
    level.hits=3.1-2.2*progress;
    level.angle=Math.min(level.angle??.19,.145-.068*progress);
    level.goal=[...level.goal.slice(0,3),
      Math.max(vehicle.length+5,Math.round(vehicle.length+(level.goal[3]-vehicle.length)*factor)),
      Math.max(vehicle.width+4,Math.round(vehicle.width+(level.goal[4]-vehicle.width)*factor))];
    level.hold=.66+.54*progress;
    level.stopSpeed=6-3*progress;
  });
  const PAGE_SIZE = 10;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

  function makeLevel(level) {
    const [x, y, heading] = level.start;
    return { level, vehicle: VEHICLES[level.vehicle], x, y, heading, velocity: 0, clock: 0, damage: 0, touching: false, steering: 0, parked: 0, parkingDirection: 0, result: null };
  }

  function axes(heading) {
    const x = Math.cos(heading);
    const y = Math.sin(heading);
    return [[x, y], [-y, x]];
  }

  function overlapNormal(x, y, basis, halfLength, halfWidth, obstacle) {
    const dx = obstacle.x + obstacle.w / 2 - x;
    const dy = obstacle.y + obstacle.h / 2 - y;
    const [forward, across] = basis;
    let overlap = Infinity;
    let normal = null;
    for (const [ax, ay] of [...basis, [1, 0], [0, 1]]) {
      const carRadius = halfLength * Math.abs(ax * forward[0] + ay * forward[1]) + halfWidth * Math.abs(ax * across[0] + ay * across[1]);
      const obstacleRadius = (obstacle.w * Math.abs(ax) + obstacle.h * Math.abs(ay)) / 2;
      const offset = dx * ax + dy * ay;
      const depth = carRadius + obstacleRadius - Math.abs(offset);
      if (depth <= 0) return null;
      if (depth < overlap) {
        overlap = depth;
        const sign = offset < 0 ? -1 : 1;
        normal = [sign * ax, sign * ay];
      }
    }
    return normal;
  }

  function contact(state, x, y, heading, padding = 0) {
    const basis = axes(heading);
    const length = state.vehicle.length / 2 + padding;
    const width = state.vehicle.width / 2 + padding;
    const extentX = Math.abs(basis[0][0]) * length + Math.abs(basis[1][0]) * width;
    const extentY = Math.abs(basis[0][1]) * length + Math.abs(basis[1][1]) * width;
    if (x - extentX < BOUNDS.x) return [-1, 0];
    if (x + extentX > BOUNDS.x + BOUNDS.w) return [1, 0];
    if (y - extentY < BOUNDS.y) return [0, -1];
    if (y + extentY > BOUNDS.y + BOUNDS.h) return [0, 1];
    for (const obstacle of state.level.obstacles) {
      const normal = overlapNormal(x, y, basis, length, width, obstacle);
      if (normal) return normal;
    }
    return null;
  }

  function collision(state, x, y, heading) {
    return contact(state, x, y, heading) !== null;
  }

  function foremostPoint(vehicle, pose, [nx, ny]) {
    const [forward, across] = axes(pose.heading);
    return pose.x * nx + pose.y * ny
      + vehicle.length / 2 * Math.abs(forward[0] * nx + forward[1] * ny)
      + vehicle.width / 2 * Math.abs(across[0] * nx + across[1] * ny);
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

  function advancePose(vehicle, x, y, heading, distance, steer) {
    const curvature = Math.tan(steer * vehicle.steer) / vehicle.wheelbase;
    const turn = curvature * distance;
    const chord = turn ? 2 * Math.sin(turn / 2) / curvature : distance;
    const mid = heading + turn / 2;
    // The non-steering axle follows the arc. Reconstruct the center from its overhang.
    const swing = 2 * (vehicle.rearAxle ?? vehicle.wheelbase / 2) * Math.sin(turn / 2);
    return { x: x + Math.cos(mid) * chord - Math.sin(mid) * swing,
      y: y + Math.sin(mid) * chord + Math.cos(mid) * swing, heading: angleDiff(heading + turn, 0) };
  }

  function drive(state, dt, throttle, steer, brake) {
    const { vehicle } = state;
    const target = brake ? 0 : throttle * (throttle < 0 ? vehicle.reverseSpeed ?? vehicle.speed * .57 : vehicle.speed);
    const acceleration = brake ? vehicle.brakes ?? 355 : throttle ? vehicle.acceleration : vehicle.coast ?? 182;
    const previousSpeed = state.velocity;
    state.velocity += clamp(target - previousSpeed, -acceleration * dt, acceleration * dt);
    const speed = (state.velocity + previousSpeed) / 2;
    const turnInput = steer * (1 - (1 - (vehicle.fastSteer ?? 1)) * clamp((Math.abs(speed) - 36) / 85, 0, 1));
    state.steering += clamp(turnInput - state.steering, -8 * dt, 8 * dt);

    const pivot = vehicle.pivotRate && steer && !brake && !throttle && Math.abs(state.velocity) < 3;
    if (!speed && !pivot) return;
    if (pivot) state.velocity = 0;
    const poseAt = fraction => pivot
      ? { x: state.x, y: state.y, heading: angleDiff(state.heading + dt * fraction * steer * vehicle.pivotRate, 0) }
      : advancePose(vehicle, state.x, state.y, state.heading, speed * dt * fraction, state.steering);
    const pose = poseAt(1);
    const normal = contact(state, pose.x, pose.y, pose.heading);
    if (!normal) {
      Object.assign(state, pose);
      if (state.touching && !contact(state, state.x, state.y, state.heading, 1.8)) state.touching = false;
      if (Math.abs(state.velocity) >= 7) state.parkingDirection = Math.sign(state.velocity);
      return;
    }

    if (!state.touching) {
      const impact = (foremostPoint(vehicle, pose, normal) - foremostPoint(vehicle, state, normal)) / dt;
      // Use approach speed along the wall normal, including a swinging corner.
      const severity = clamp((impact - 12) / 90, 0, 1);
      const tolerance = 0.66 + (state.level.hits ?? 4) * .17;
      state.damage = Math.min(100, state.damage + Math.round(62 * severity ** 1.2 / tolerance));
    }
    state.touching = true;
    state.velocity = 0;
    let clear = 0;
    let blocked = 1;
    for (let i = 0; i < 6; i++) {
      const middle = (clear + blocked) / 2;
      const trial = poseAt(middle);
      if (collision(state, trial.x, trial.y, trial.heading)) blocked = middle;
      else clear = middle;
    }
    Object.assign(state, poseAt(clear));
  }

  function tick(state, dt, throttle, steer, brake) {
    if (state.result || dt <= 0) return;
    const steps = Math.ceil(dt * 120);
    const step = dt / steps;
    for (let i = 0; i < steps && !state.result; i++) {
      state.clock += step;
      drive(state, step, throttle, steer, brake);
      const turningInPlace = state.vehicle.pivotRate && steer && !brake && !throttle;
      state.parked = !turningInPlace && aligned(state) && (!state.level.reverse || state.parkingDirection === -1) &&
        Math.abs(state.velocity) < (state.level.stopSpeed??7) ? state.parked + step : 0;
      if (state.damage >= 100) state.result = 'damage';
      else if (state.parked >= (state.level.hold??0.55)) state.result = 'win';
      else if (state.clock >= state.level.time) state.result = 'time';
    }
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
      index = 11;
      scene = 'play';
      state = makeLevel(LEVELS[index]);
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
      ParkingArt.vehicle(ctx, state.x, state.y, state.heading, vehicle, state.velocity < -4, ParkingArt.lightsAt(level.theme), state.steering);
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
          const icon = { ...spec, length: spec.length * scale, width: spec.width * scale, wheelbase: spec.wheelbase * scale,
            rearAxle: spec.rearAxle === undefined ? undefined : spec.rearAxle * scale };
          ParkingArt.vehicle(ctx, x + 316, y + 28, 0, icon);
        }
        if (i < cleared()) label(ctx, '✓', x + 345, y + 43, 13, '#a4e7b6');
      });
      label(ctx, page === 0 ? 'Level 1–10 · Grundlagen' : page === 1 ? 'Level 11–20 · Expertenkurse' : 'Level 21–24 · Spezialfahrzeuge', 400, 448, 16, '#bcd0d9');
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
        const damage = state.damage;
        tick(state, dt, throttle * (fine ? 0.48 : 1), steer, held('brake') || key.Space);
        if (state.damage > damage) sound(160, 0.14);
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
          const { level, vehicle, clock, damage, result } = state;
          label(ctx, level.name, 24, 27, 21, '#eff7ff', 'left');
          label(ctx, vehicle.name, 24, 56, 16, '#b9cddd', 'left');
          label(ctx, `${Math.max(0, Math.ceil(level.time - clock))} s`, 400, 28, 22);
          label(ctx, 'Schaden ' + damage + ' %', 774, 28, 20, damage ? '#ffc095' : '#d6e6e9', 'right');
          const linedUp = aligned(state) && (!level.reverse || state.parkingDirection < 0);
          const maneuver = vehicle.pivotRate ? 'Im Stand lenken zum Drehen · rückwärts parken'
            : vehicle.rearAxle < 0 ? 'Hinterradlenkung · Heck schwenkt aus'
            : vehicle.fastSteer && vehicle.speed > 150 ? 'Bei hohem Tempo größerer Wendekreis'
            : vehicle.rearAxle ? level.reverse ? 'Kurven weit nehmen · rückwärts parken' : 'Heck schwenkt aus · Kurven weit nehmen'
            : level.reverse ? 'Rückwärts einparken · Pfeil zeigt Fahrzeugfront' : 'Grüne Lücke · Pfeil zeigt Fahrzeugfront';
          label(ctx, linedUp ? 'Bremsen und kurz stehen bleiben' : maneuver, 400, 56, 15, '#a9e3be');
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
            const title = scene === 'pause' ? 'Pause' : result === 'win' ? (index === LEVELS.length - 1 ? 'Alle Level geschafft' : 'Sauber eingeparkt!') : result === 'damage' ? 'Fahrzeug zu stark beschädigt' : 'Zeit abgelaufen';
            label(ctx, title, 400, 174, 28);
            label(ctx, damage + ' % Schaden · ' + Math.floor(clock) + ' Sekunden', 400, 216, 18, '#b9dbde');
            if (scene === 'result') button(ctx, result === 'win' && index + 1 < LEVELS.length ? 'Nächstes Level' : 'Erneut versuchen', 280, 250, 240, 51);
          }
        }
        ctx.restore();
      }
    };
  }

  return { create, makeLevel, tick, aligned, collision, advancePose, LEVELS };
})();
