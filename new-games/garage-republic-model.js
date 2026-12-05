(function (root) {
  'use strict';

  const CURRENCY = '¤';
  const COLORS = ['#d7ad72', '#58a7ae', '#a84236', '#d2d7d2', '#6c6388', '#5b7a59', '#303b48', '#c89057'];
  const PAINT_NAMES = ['Champagner', 'Petrolblau', 'Oxidrot', 'Kieselweiß', 'Aubergine', 'Salbeigrün', 'Schiefer', 'Kupfer'];
  const MODELS = [
    {name:'Meran T1', style:'Kompakt · Frontantrieb', cost:0, tier:0, speed:43, power:9.5, turn:1.04, brake:17, size:[1.71,3.83,1.43], shape:0},
    {name:'Talvo S2', style:'Coupé · Leichtbau', cost:4200, tier:1, speed:53, power:11.5, turn:1.10, brake:19, size:[1.82,4.14,1.29], shape:1},
    {name:'Varda R4', style:'Rallye · Allrad', cost:7300, tier:2, speed:55, power:12.3, turn:1.04, brake:20, size:[1.86,4.12,1.45], shape:2, gravel:true},
    {name:'Orvi K8', style:'GT · Heckantrieb', cost:11000, tier:3, speed:67, power:14.8, turn:1.16, brake:23, size:[1.96,4.56,1.24], shape:3},
    {name:'Ivaro P1', style:'Prototyp · Mittelmotor', cost:16700, tier:4, speed:78, power:17.2, turn:1.25, brake:26, size:[2.01,4.70,1.07], shape:4}
  ];
  const UPGRADES = {
    tires:{name:'Sportreifen', group:'Räder', cost:1600, description:'Mehr Grip am Kurvenausgang und auf nasser Fahrbahn.'},
    brakes:{name:'Sportbremsen', group:'Bremsen', cost:1950, description:'Kürzerer Bremsweg mit größeren Scheiben und neuen Belägen.'},
    chassis:{name:'Gewindefahrwerk', group:'Fahrwerk', cost:1800, description:'Präziseres Einlenken und stabileres Fahrverhalten.'},
    diff:{name:'Sperrdifferenzial', group:'Antrieb', cost:2700, description:'Mehr Traktion beim Beschleunigen aus engen Kurven.'},
    engine:{name:'Sportansaugung', group:'Motor', cost:2200, description:'Verbessert Gasannahme und Durchzug.'},
    turbo:{name:'Turbolader', group:'Motor', cost:3900, description:'Mehr Leistung und höhere Endgeschwindigkeit.', tier:1},
    cooling:{name:'Aluminiumkühler', group:'Motor', cost:2050, description:'Hält die Leistung auch bei längerer Vollgasfahrt stabil.', tier:1},
    gearbox:{name:'Renngetriebe', group:'Antrieb', cost:4800, description:'Engere Gänge für deutlich bessere Beschleunigung.', tier:2},
    weight:{name:'Leichtbaupaket', group:'Innenraum', cost:2400, description:'Weniger Gewicht für schnellere Richtungswechsel.', tier:1},
    aero:{name:'Aero-Paket', group:'Karosserie', cost:3600, description:'Mehr Anpressdruck in schnellen Kurven.', tier:2}
  };
  const SETUPS = [
    {id:'balance', name:'Ausgewogen', description:'Serienabstimmung für jede Strecke.'},
    {id:'short', name:'Kurze Übersetzung', description:'Kräftigerer Antritt bei etwas weniger Endgeschwindigkeit.'},
    {id:'grip', name:'Kurvenabstimmung', description:'Mehr Stabilität und ein ruhigeres Heck.'}
  ];
  const COURSES = [
    {name:'Hafenstraße', series:'Straßenrennen', setting:'Industriehafen', surface:'Asphalt', width:6.5, length:1740, target:3, purse:1100, pace:29,
      turns:[[180,220,.0028],[690,250,-.0031],[1140,240,.0036],[1520,160,-.0026]], hills:[[470,360,3],[1300,360,2]], scene:0},
    {name:'Kesselberg', series:'Club-Sprint', setting:'Bergstraße', surface:'Asphalt', width:5.7, length:2340, target:3, purse:1600, pace:33,
      turns:[[240,280,-.0048],[550,250,.0053],[890,230,-.0056],[1250,350,.0032],[1740,260,.0052],[2080,180,-.0049]], hills:[[200,1050,43],[1270,860,29]], scene:1},
    {name:'Schieferwald', series:'Rallye', setting:'Wald und Steinbruch', surface:'Schotter', width:5.2, length:2710, target:3, purse:2200, pace:36,
      turns:[[200,220,.005],[545,270,-.006],[1000,190,.0061],[1270,280,-.0047],[1690,350,.0048],[2250,260,-.0051]], hills:[[300,680,16],[1230,580,22],[1880,650,12]], scene:2},
    {name:'Bernstein-Ring', series:'GT-Meisterschaft', setting:'Motorsport-Kurs', surface:'Asphalt', width:8.1, length:3490, target:2, purse:3100, pace:42,
      turns:[[330,300,.0048],[745,250,-.0037],[1160,450,.00235],[1750,250,-.0059],[2340,430,.0042],[2980,260,.0026]], hills:[[1150,660,11],[2430,680,8]], scene:3},
    {name:'Nachtbogen', series:'Prototypen-Finale', setting:'Internationaler Rundkurs', surface:'Asphalt', width:9.3, length:4250, target:1, purse:4400, pace:49,
      turns:[[430,370,.004],[960,230,-.005],[1350,400,.0032],[1940,360,-.0041],[2430,310,.0048],[2900,470,-.0028],[3570,300,.0046]], hills:[[860,740,14],[2380,850,17]], scene:4}
  ];
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const number = (v, min, max, fallback = min) => Number.isFinite(v) ? clamp(v, min, max) : fallback;
  const integer = (...args) => Math.floor(number(...args));
  const makeCar = (model, color = model) => ({id:'car-' + model, model, color, km:0, wear:0, setup:'balance', parts:{}});

  function load(raw) {
    const source = [1,2].includes(raw?.version) ? raw : {};
    const legacy = source.version === 1;
    const cars = MODELS.map((_, model) => {
      const row = Array.isArray(source.cars) && source.cars.find(entry => entry?.model === model);
      if (!row) return model === 0 ? makeCar(0) : null;
      return {...makeCar(model), color:integer(row.color,0,COLORS.length-1,model),
        wear:integer(row.wear,0,85), km:number(row.km,0,10000000),
        setup:SETUPS.find(setup => setup.id === row.setup)?.id ?? 'balance',
        parts:Object.fromEntries(Object.keys(UPGRADES).filter(id => row.parts?.[id] === true).map(id => [id,true]))};
    }).filter(Boolean);
    const results = COURSES.map((course, i) => {
      const row = source.results?.[i];
      const oldTarget = [9,11,12,13,15][i];
      return legacy ? {place:row?.points >= oldTarget ? course.target : 0, time:0,
        legacyTimes:[0,1].map(p => number(row?.times?.[p],0,180))}
        : {place:integer(row?.place,0,5), time:number(row?.time,0,360),
          legacyTimes:[0,1].map(p => number(row?.legacyTimes?.[p],0,180))};
    });
    let job = null;
    const row = source.job;
    if (cars.some(car => car.id === row?.car) && (Object.hasOwn(UPGRADES,row.id) || ['service','paint'].includes(row.id))) {
      job = {id:row.id, car:row.car, paint:integer(row.paint,0,COLORS.length-1), price:integer(row.price,0,17000), step:integer(row.step,0,150)};
    }
    return {version:2, cash:integer(source.cash,0,99999999,4000), garage:integer(source.garage,0,2),
      tools:integer(source.tools,0,1), races:integer(source.races,0,9999999),
      selected:cars.some(car => car.id === source.selected) ? source.selected : cars[0].id,
      results, cars, job};
  }

  function unlocked(state) {
    const i = COURSES.findIndex((course,j) => !state.results[j].place || state.results[j].place > course.target);
    return i < 0 ? COURSES.length - 1 : i;
  }

  const carOf = (state, id = state.selected) => state.cars.find(car => car.id === id);
  const capacity = state => [2,4,5][state.garage];
  const garagePrice = state => [4300,8100,0][state.garage];
  const repairPrice = (state, car) => Math.max(50, Math.ceil(car.wear * (state.tools ? 5 : 8)));

  function jobPrice(state, car, id, paint) {
    if (!car || state.job) return 0;
    if (id === 'service') return car.wear ? repairPrice(state, car) : 0;
    if (id === 'paint') return Number.isInteger(paint) && COLORS[paint] && paint !== car.color ? 450 : 0;
    const part = Object.hasOwn(UPGRADES,id) && UPGRADES[id];
    return part && !car.parts[id] && (!part.tier || part.tier <= unlocked(state)) ? part.cost : 0;
  }

  function orderJob(state, car, id, paint) {
    const price = jobPrice(state,car,id,paint);
    if (!price || price > state.cash) return false;
    state.cash -= price;
    state.job = {id, car:car.id, paint:paint ?? 0, price, step:0};
    return true;
  }

  function closeJob(state, completed) {
    const job = state.job;
    if (!job) return false;
    const car = carOf(state,job.car);
    if (completed) {
      if (job.id === 'paint') car.color = job.paint;
      else if (job.id === 'service') car.wear = 0;
      else car.parts[job.id] = true;
    } else state.cash += job.price;
    state.job = null;
    return true;
  }

  function purchase(state, item) {
    if (state.job) return false;
    const model = MODELS[item];
    if (model) {
      if (model.tier > unlocked(state) || state.cars.length >= capacity(state)
        || state.cars.some(car => car.model === item) || model.cost > state.cash) return false;
      state.cash -= model.cost;
      const car = makeCar(item);
      state.cars.push(car);
      state.selected = car.id;
    } else if (item === 'garage' && garagePrice(state) && state.cash >= garagePrice(state)) {
      state.cash -= garagePrice(state);
      state.garage++;
    } else if (item === 'tools' && !state.tools && state.cash >= 1450) {
      state.cash -= 1450;
      state.tools = 1;
    } else return false;
    return true;
  }

  function spec(car) {
    return {model:car.model,color:car.color,wear:car.wear,setup:car.setup,
      upgrades:Object.keys(UPGRADES).filter(id => car.parts[id])};
  }

  function validSpec(value) {
    if (!value || !Number.isInteger(value.model) || !MODELS[value.model]
      || !Number.isInteger(value.color) || !COLORS[value.color] || !Number.isInteger(value.wear)
      || value.wear < 0 || value.wear > 85 || !SETUPS.some(s => s.id === value.setup)
      || !Array.isArray(value.upgrades) || value.upgrades.length > Object.keys(UPGRADES).length
      || value.upgrades.some(id => !Object.hasOwn(UPGRADES,id))) return null;
    return {model:value.model,color:value.color,wear:value.wear,setup:value.setup,upgrades:[...new Set(value.upgrades)]};
  }

  function tune(profile, course) {
    const model = MODELS[profile.model];
    const part = id => Number(profile.upgrades.includes(id));
    const short = profile.setup === 'short';
    return {
      speed:model.speed + 3*part('engine') + 8*part('turbo') + 3*part('gearbox') - 3*short - profile.wear*.065,
      power:model.power + 1.4*part('engine') + 2.4*part('turbo') + 2.3*part('gearbox') + 1.25*part('weight') + 1.8*short - profile.wear*.052,
      turn:model.turn + .19*part('tires') + .13*part('chassis') + .1*part('weight') + .14*part('aero') + (profile.setup==='grip'?.13:0)
        - (course.scene===2 && !model.gravel ? .21 : 0),
      brake:model.brake + 6*part('brakes') + 2*part('tires'),
      traction:1+.17*part('diff') + (model.gravel?.12:0),
      fluids:part('cooling')
    };
  }

  function settle(state, courseIndex, carId, finish) {
    const car = carOf(state,carId);
    if (!car || !finish) return 0;
    const course = COURSES[courseIndex];
    const result = state.results[courseIndex];
    const amount = Math.round(course.purse * [1,.84,.72,.52,.36][finish.place - 1]);
    result.place = Math.min(result.place || finish.place,finish.place);
    result.time = Math.min(result.time || finish.time,finish.time);
    state.cash += amount;
    state.races++;
    car.km += course.length / 1000;
    car.wear = Math.min(85,car.wear + 3 + courseIndex);
    return amount;
  }

  root.GarageRepublicModel = {CURRENCY,COLORS,PAINT_NAMES,MODELS,UPGRADES,SETUPS,COURSES,clamp,load,unlocked,carOf,
    capacity,garagePrice,jobPrice,orderJob,closeJob,purchase,spec,validSpec,tune,settle};
})(globalThis);
