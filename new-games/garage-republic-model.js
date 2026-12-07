(function (root) {
  'use strict';

  const CURRENCY = '¤';
  const COLORS = ['#d7ad72', '#58a7ae', '#a84236', '#d2d7d2', '#6c6388', '#5b7a59', '#303b48', '#c89057'];
  const PAINT_NAMES = ['Champagner', 'Petrolblau', 'Oxidrot', 'Kieselweiß', 'Aubergine', 'Salbeigrün', 'Schiefer', 'Kupfer'];
  const MODELS = [
    {visualId:'meran-t1',physics:{"mass":1080,"front":0.62,"drive":"FWD","wheelbase":2.57,"cg":0.54,"spring":0.6,"damper":0.65,"steer":0.99,"inertia":0.9,"aero":0.04,"torque":0.96,"peak":0.58,"shift":0.21,"gears":[0.3,0.48,0.68,0.86,1.05],"gravel":0.85},name:'Meran T1', style:'Kompakt · Frontantrieb', cost:0, tier:0, speed:43, power:9.5, turn:1.04, brake:17, size:[1.71,3.83,1.43], shape:0},
    {visualId:'talvo-s2',physics:{"mass":1190,"front":0.53,"drive":"RWD","wheelbase":2.57,"cg":0.44,"spring":0.79,"damper":0.78,"steer":1.1,"inertia":0.86,"aero":0.08,"torque":1.02,"peak":0.7,"shift":0.19,"gears":[0.29,0.45,0.62,0.8,0.95,1.07],"gravel":0.85},name:'Talvo S2', style:'Coupé · Leichtbau', cost:4200, tier:1, speed:53, power:11.5, turn:1.10, brake:19, size:[1.82,4.14,1.29], shape:1},
    {visualId:'varda-r4',physics:{"mass":1315,"front":0.56,"drive":"AWD","wheelbase":2.7,"cg":0.59,"spring":0.54,"damper":0.92,"steer":1.15,"inertia":1.04,"aero":0.1,"torque":1.08,"peak":0.61,"shift":0.18,"gears":[0.27,0.42,0.58,0.76,0.93,1.06],"gravel":1.17,"track":1.7266,"travel":0.18,"ride":0.245},name:'Varda R4', style:'Rallye · Allrad', cost:7300, tier:2, speed:55, power:12.3, turn:1.04, brake:20, size:[1.94,4.12,1.50], shape:2, gravel:true},
    {visualId:'orvi-k8',physics:{"mass":1490,"front":0.52,"drive":"RWD","wheelbase":2.87,"cg":0.4,"spring":0.88,"damper":0.87,"steer":0.94,"inertia":1.08,"aero":0.21,"torque":1.02,"peak":0.73,"shift":0.16,"gears":[0.28,0.45,0.61,0.78,0.94,1.07],"gravel":0.79},name:'Orvi K8', style:'GT · Heckantrieb', cost:11000, tier:3, speed:67, power:14.8, turn:1.16, brake:23, size:[1.96,4.56,1.24], shape:3},
    {visualId:'ivaro-p1',physics:{"mass":1110,"front":0.44,"drive":"RWD","wheelbase":3.01,"cg":0.31,"spring":0.98,"damper":0.97,"steer":1.17,"inertia":0.83,"aero":0.47,"torque":1.05,"peak":0.82,"shift":0.13,"gears":[0.25,0.39,0.53,0.68,0.83,0.96,1.07],"gravel":0.73},name:'Ivaro P1', style:'Prototyp · Mittelmotor', cost:16700, tier:4, speed:78, power:17.2, turn:1.25, brake:26, size:[2.01,4.70,1.07], shape:4},
    {visualId:'novera-v6',physics:{"mass":1710,"front":0.58,"drive":"AWD","wheelbase":2.98,"cg":0.52,"spring":0.71,"damper":0.75,"steer":0.88,"inertia":1.24,"aero":0.08,"torque":1.06,"peak":0.54,"shift":0.18,"gears":[0.26,0.39,0.53,0.67,0.81,0.94,1.07],"gravel":0.84},name:'Novera V6',style:'Sportlimousine · Allrad',cost:6500,tier:1,speed:56,power:12,turn:1.04,brake:20,size:[1.88,4.65,1.42],shape:0,design:5},
    {visualId:'kairo-rs',physics:{"mass":1015,"front":0.49,"drive":"RWD","wheelbase":2.63,"cg":0.4,"spring":0.78,"damper":0.88,"steer":1.32,"inertia":0.72,"aero":0.07,"torque":1.01,"peak":0.73,"shift":0.17,"gears":[0.31,0.49,0.66,0.82,0.96,1.07],"gravel":0.87},name:'Kairo RS',style:'Roadster · Heckantrieb',cost:9600,tier:2,speed:62,power:13.6,turn:1.19,brake:22,size:[1.87,4.02,1.18],shape:1,design:6},
    {visualId:'velaris-v12',physics:{"mass":1430,"front":0.42,"drive":"RWD","wheelbase":2.97,"cg":0.36,"spring":0.91,"damper":0.89,"steer":1.12,"inertia":0.96,"aero":0.29,"torque":1.07,"peak":0.79,"shift":0.14,"gears":[0.27,0.41,0.55,0.69,0.83,0.95,1.07],"gravel":0.76},name:'Velaris V12',style:'Supersport · Mittelmotor',cost:20900,tier:3,speed:75,power:16,turn:1.20,brake:25,size:[2.02,4.72,1.13],shape:3,design:7},
    {visualId:'aethon-x',physics:{"mass":1570,"front":0.43,"drive":"AWD","wheelbase":3.22,"cg":0.33,"spring":0.95,"damper":0.94,"steer":1,"inertia":1.1,"aero":0.43,"torque":1.12,"peak":0.65,"shift":0.12,"gears":[0.24,0.37,0.5,0.63,0.77,0.91,1.07],"gravel":0.75},name:'Aethon X',style:'Hypercar · Carbon-Monocoque',cost:31000,tier:4,speed:85,power:19.1,turn:1.28,brake:28,size:[2.06,4.91,1.06],shape:4,design:8},
    {visualId:'bravik-r6',physics:{"mass":1350,"front":0.55,"drive":"AWD","wheelbase":2.66,"cg":0.575,"spring":0.62,"damper":1.02,"steer":1.23,"inertia":0.95,"aero":0.14,"torque":1.13,"peak":0.58,"shift":0.14,"gears":[0.25,0.4,0.55,0.72,0.9,1.07],"gravel":1.21,"track":1.791,"travel":0.16,"ride":0.235},name:'Bravik R6',style:'Rallye-Coupé · Allrad',cost:14200,tier:5,speed:64,power:15.2,turn:1.19,brake:24,size:[1.99,4.23,1.46],shape:2,design:9,gravel:true},
    {visualId:'solis-gt',physics:{"mass":1775,"front":0.52,"drive":"RWD","wheelbase":3,"cg":0.42,"spring":0.83,"damper":0.91,"steer":0.91,"inertia":1.25,"aero":0.23,"torque":1.1,"peak":0.57,"shift":0.15,"gears":[0.25,0.39,0.53,0.68,0.82,0.95,1.07],"gravel":0.8},name:'Solis GT',style:'Langstrecken-GT · V8',cost:27500,tier:5,speed:80,power:17.5,turn:1.26,brake:27,size:[2.04,4.76,1.21],shape:3,design:10},
    {visualId:'obsidian-r',physics:{"mass":1810,"front":0.46,"drive":"AWD","wheelbase":3.1,"cg":0.32,"spring":0.96,"damper":0.98,"steer":0.96,"inertia":1.19,"aero":0.56,"torque":1.17,"peak":0.49,"shift":0.1,"gears":[0.23,0.36,0.49,0.62,0.76,0.9,1.07],"gravel":0.74},name:'Obsidian R',style:'Hypercar · Hybrid-Allrad',cost:48000,tier:7,speed:88,power:21.1,turn:1.32,brake:29,size:[2.08,4.88,1.04],shape:4,design:11}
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
  const PART_LABELS={
    wheel:['Serienrad','Sportfelge mit Niederquerschnittsreifen'],rotor:['Serienbremsscheibe','Gelochte Sportscheibe'],
    pads:['Serienbeläge','Sportbremsbeläge'],strut:['Serienfederbein','Gewindefederbein'],
    intake:['Serienfilterkasten','Offener Sportluftfilter'],hose:['Serienansaugschlauch','Verstärkter Silikonschlauch'],
    turbo:['Serienlader','Hochleistungslader'],seal:['Alte Dichtung','Neue Flanschdichtung'],
    cooling:['Serienkühler','Aluminium-Rennkühler'],diff:['Seriendifferenzial','Sperrdifferenzial'],
    gearbox:['Seriengetriebe','Renngetriebe'],seat:['Seriensitz','Carbon-Schalensitz'],
    wing:['Serienflügel','Carbon-Heckflügel'],mount:['Serienhalter','Flügelhalterung'],
    splitter:['Seriensplitter','Carbon-Frontsplitter'],motor:['Gebrauchter Ölfilter','Neuer Ölfilter']
  };
  const cleanCounts=(raw,keys)=>Object.fromEntries(keys.map(id=>[id,integer(raw?.[id],0,999,0)]).filter(([,n])=>n>0));
  const SETUPS = [
    {id:'balance', name:'Ausgewogen', description:'Serienabstimmung für jede Strecke.'},
    {id:'short', name:'Kurze Übersetzung', description:'Kräftigerer Antritt bei etwas weniger Endgeschwindigkeit.'},
    {id:'grip', name:'Kurvenabstimmung', description:'Mehr Stabilität und ein ruhigeres Heck.'}
  ];
  const AVATAR = {
    skin:['#f3c9a6','#c08d6b','#925f45','#603e35'],
    hair:['#242426','#765341','#ba8f56','#cac0b2'],
    suit:['#32566a','#88493d','#73815e','#434954'],
    head:['Kurzhaar','Locken','Seitenscheitel','Helm']
  };
  const defaultAvatar={s:1,h:0,o:0,a:0};
  const COURSES = [
    {name:'Hafenstraße', series:'Straßenrennen', setting:'Industriehafen',theme:'port', surface:'Asphalt', width:6.5, length:1740, target:2, limit:54, required:1, purse:1100, pace:30.3,
      turns:[[150,200,.0068],[548,194,-.0081],[942,255,.0055],[1400,210,-.0067]], hills:[[470,360,3],[1300,360,2]], scene:0},
    {name:'Kesselberg', series:'Club-Sprint', setting:'Bergstraße',theme:'alpine', surface:'Asphalt', width:5.7, length:2340, target:2, limit:64, required:2, purse:1600, pace:34.2,
      turns:[[210,215,-.0092],[465,234,.0105],[780,185,-.0119],[1095,285,.0066],[1570,245,.0103],[1940,252,-.0098]], hills:[[200,1050,43],[1270,860,29]], scene:1},
    {name:'Schieferwald', series:'Rallye', setting:'Wald und Steinbruch',theme:'forest', surface:'Schotter', width:5.2, length:2710, target:2, limit:76, required:2, purse:2200, pace:37.2,
      turns:[[185,225,.0089],[505,230,-.0103],[824,200,.0106],[1140,219,-.0087],[1490,195,.010],[1805,266,-.0067],[2310,230,.0107]], hills:[[300,680,16],[1230,580,22],[1880,650,12]], scene:2},
    {name:'Bernstein-Ring', series:'GT-Meisterschaft', setting:'Permanenter Rundkurs',theme:'circuit', surface:'Asphalt', width:8.1, length:3490, target:1, limit:79, required:2, purse:3100, pace:42.5,
      circuit:[[0,0],[0,310],[27,550],[172,665],[329,691],[461,602],[479,461],[378,365],[488,253],[516,72],[432,-132],[229,-243],[62,-213],[0,-108]],
      hills:[[1150,660,11],[2430,680,8]], scene:3},
    {name:'Nachtbogen', series:'Prototypen-Finale', setting:'Internationaler Rundkurs',theme:'night', surface:'Asphalt', width:9.3, length:4250, target:1, limit:92, required:1, purse:4400, pace:48.2,
      circuit:[[0,0],[0,455],[34,685],[171,792],[354,793],[474,713],[415,594],[495,495],[645,502],[807,389],[828,201],[691,104],[634,-106],[485,-256],[284,-282],[94,-174],[0,-98]],
      hills:[[860,740,14],[2380,850,17]], scene:4},
    {name:'Costa Aurelia',series:'Küsten-Sprint',setting:'Mediterrane Küstenstraße',surface:'Asphalt',width:6.4,length:3180,target:2,limit:110,required:2,purse:5100,pace:37.5,scene:1,theme:'coast',
      turns:[[180,270,.0055],[520,220,-.009],[850,280,.006],[1190,260,-.0095],[1550,300,.0048],[1930,230,-.0079],[2360,260,.009],[2780,200,-.006]],hills:[[350,850,21],[1500,1000,31]]},
    {name:'Redstone Canyon',series:'Wüsten-Rallye',setting:'Sandstein-Canyon und trockene Flussbetten',surface:'Schotter',width:5.8,length:3650,target:2,limit:125,required:2,purse:6200,pace:37.5,scene:2,theme:'desert',
      turns:[[190,230,.008],[510,280,-.009],[890,230,.0085],[1280,270,-.006],[1700,220,.009],[2040,270,-.0095],[2430,280,.007],[2850,260,-.007],[3280,230,.006]],hills:[[240,900,23],[1500,850,38],[2700,620,19]]},
    {name:'Metropolis GP',series:'Hypercar-Meisterschaft',setting:'Nächtlicher Stadtkurs',surface:'Asphalt',width:9.1,length:4650,target:1,limit:150,required:2,purse:8500,pace:45.5,scene:4,theme:'city',
      circuit:[[0,0],[0,430],[40,680],[310,740],[510,650],[515,420],[430,265],[620,230],[760,100],[790,-130],[650,-310],[360,-330],[130,-240],[0,-110]],hills:[[1050,680,8],[2900,750,14]]}
  ];
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const number = (v, min, max, fallback = min) => Number.isFinite(v) ? clamp(v, min, max) : fallback;
  const integer = (...args) => Math.floor(number(...args));
  const makeCar = (model, color = model % COLORS.length) => ({id:'car-' + model, model, color, km:0, wear:0, setup:'balance', parts:{}});

  function load(raw) {
    const source = [1,2,3,4].includes(raw?.version) ? raw : {};
    const legacy = source.version === 1;
    const cars = MODELS.map((_, model) => {
      const row = Array.isArray(source.cars) && source.cars.find(entry => entry?.model === model);
      if (!row) return model === 0 ? makeCar(0) : null;
      return {...makeCar(model), color:integer(row.color,0,COLORS.length-1,model % COLORS.length),
        wear:integer(row.wear,0,85), km:number(row.km,0,10000000),
        setup:SETUPS.find(setup => setup.id === row.setup)?.id ?? 'balance',
        parts:Object.fromEntries(Object.keys(UPGRADES).filter(id => row.parts?.[id] === true).map(id => [id,true]))};
    }).filter(Boolean);
    const results = COURSES.map((course, i) => {
      const row = source.results?.[i];
      const oldTarget = [9,11,12,13,15][i];
      const oldPlace=[3,3,3,2,1][i];
      const place=legacy?(row?.points>=oldTarget?oldPlace:0):integer(row?.place,0,5);
      const qualified=source.version===4?integer(row?.qualified,0,course.required)
        :place&&place<=oldPlace?course.required:0;
      return {place,time:legacy?0:number(row?.time,0,360),qualified,
        legacyTimes:[0,1].map(p=>number((legacy?row?.times:row?.legacyTimes)?.[p],0,180))};
    });
    let job = null;
    const row = source.job;
    if (cars.some(car => car.id === row?.car) && (Object.hasOwn(UPGRADES,row.id) || ['service','paint'].includes(row.id))) {
      job = {id:row.id, car:row.car, paint:integer(row.paint,0,COLORS.length-1), price:integer(row.price,0,17000),
        step:integer(row.step,0,150), revision:row.revision===2?2:1,fromStock:row.fromStock===true&&Object.hasOwn(UPGRADES,row.id)};
    }
    return {version:4, cash:integer(source.cash,0,99999999,4000), garage:integer(source.garage,0,2),
      tools:integer(source.tools,0,1), races:integer(source.races,0,9999999),
      selected:cars.some(car => car.id === source.selected) ? source.selected : cars[0].id,
      avatar:avatarOf(source.avatar),results, cars, job,inventory:{new:cleanCounts(source.inventory?.new,Object.keys(UPGRADES)),old:cleanCounts(source.inventory?.old,Object.keys(PART_LABELS))}};
  }

  function unlocked(state) {
    const i = COURSES.findIndex((course,j) => state.results[j].qualified < course.required);
    return i < 0 ? COURSES.length - 1 : i;
  }

  const carOf = (state, id = state.selected) => state.cars.find(car => car.id === id);
  const capacity = state => [2,6,12][state.garage];
  const garagePrice = state => [4300,8100,0][state.garage];
  const repairPrice = (state, car) => Math.max(50, Math.ceil(car.wear * (state.tools ? 5 : 8)));

  function jobPrice(state, car, id, paint) {
    if (!car || state.job) return 0;
    if (id === 'service') return car.wear ? repairPrice(state, car) : 0;
    if (id === 'paint') return Number.isInteger(paint) && COLORS[paint] && paint !== car.color ? 450 : 0;
    const part = Object.hasOwn(UPGRADES,id) && UPGRADES[id];
    return part && !car.parts[id] && (!part.tier || part.tier <= unlocked(state)) ? part.cost : 0;
  }

  function buyKit(state,id){
    if(!Object.hasOwn(UPGRADES,id)||state.job)return false;
    const part=UPGRADES[id];
    if(part.cost>state.cash||(part.tier||0)>unlocked(state)||(state.inventory.new[id]||0)>=99)return false;
    state.cash-=part.cost;state.inventory.new[id]=(state.inventory.new[id]||0)+1;return true;
  }
  function orderJob(state, car, id, paint, fromStock=false) {
    const listed=jobPrice(state,car,id,paint);
    if(!listed||fromStock&&(!Object.hasOwn(UPGRADES,id)||!state.inventory.new[id]))return false;
    const price=fromStock?0:listed;
    if(price>state.cash)return false;
    if(fromStock)state.inventory.new[id]--;
    state.cash-=price;
    state.job={id,car:car.id,paint:paint??0,price,step:0,revision:2,fromStock};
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
      const W=root.GarageRepublicWork;
      if(W){const plan=W.plan(job.id,job.revision);
        for(const [part,count] of Object.entries(W.inventory({...job,step:plan.length},plan).old))
          state.inventory.old[part]=Math.min(999,(state.inventory.old[part]||0)+count);}
    } else if(job.fromStock)state.inventory.new[job.id]=(state.inventory.new[job.id]||0)+1;
    else state.cash += job.price;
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

  function avatarOf(value) {
    return {s:integer(value?.s,0,3,defaultAvatar.s),h:integer(value?.h,0,3,defaultAvatar.h),
      o:integer(value?.o,0,3,defaultAvatar.o),a:integer(value?.a,0,3,defaultAvatar.a)};
  }

  function cardOf(state,open) {
    const car=carOf(state);
    return {m:car.model,c:car.color,...avatarOf(state.avatar),open:Boolean(open)};
  }

  function validCard(value) {
    if(!value||!Number.isInteger(value.m)||!MODELS[value.m]||!Number.isInteger(value.c)||!COLORS[value.c]
      ||typeof value.open!=='boolean'||['s','h','o','a'].some(key=>!Number.isInteger(value[key])||value[key]<0||value[key]>3))return null;
    return {m:value.m,c:value.c,...avatarOf(value),open:value.open};
  }

  function tune(profile, course) {
    const model = MODELS[profile.model];
    const part = id => Number(profile.upgrades.includes(id));
    const short = profile.setup === 'short',p=model.physics,gripSetup=profile.setup==='grip';
    const mass=p.mass*(1-.075*part('weight'));
    const physics={...p,mass,cg:p.cg*(1-.09*part('chassis')-.025*part('weight')),spring:p.spring+.13*part('chassis'),damper:p.damper+.12*part('chassis'),steer:p.steer+.09*part('chassis')+.06*part('weight'),inertia:p.inertia*(1-.10*part('weight')),aero:p.aero+.16*part('aero'),shift:p.shift*(1-.29*part('gearbox')),gears:p.gears.map((ratio,i)=>i===p.gears.length-1?ratio:ratio*(1-.045*part('gearbox'))),diff:part('diff'),gripSetup:gripSetup?1:0};
    return {
      physics,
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
    if(qualifies(course,finish))result.qualified=Math.min(course.required,result.qualified+1);
    state.cash += amount;
    state.races++;
    car.km += course.length / 1000;
    car.wear = Math.min(85,car.wear + 3 + courseIndex);
    return amount;
  }

  function qualifies(course,finish) {
    return !!finish&&finish.place<=course.target&&finish.time<=course.limit;
  }

  root.GarageRepublicModel = {CURRENCY,COLORS,PAINT_NAMES,MODELS,UPGRADES,SETUPS,AVATAR,COURSES,clamp,load,unlocked,carOf,
    capacity,garagePrice,jobPrice,orderJob,closeJob,buyKit,PART_LABELS,purchase,spec,validSpec,tune,settle,qualifies,avatarOf,cardOf,validCard};
})(globalThis);
