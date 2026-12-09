(function (root) {
  'use strict';

  const CURRENCY = '¤';
  const COLORS = ['#d7ad72', '#58a7ae', '#a84236', '#d2d7d2', '#6c6388', '#5b7a59', '#303b48', '#c89057'];
  const PAINT_NAMES = ['Champagner', 'Petrolblau', 'Oxidrot', 'Kieselweiß', 'Aubergine', 'Salbeigrün', 'Schiefer', 'Kupfer'];
  const MODELS = [
    {visualId:'meran-t1',physics:{"mass":1080,"front":0.62,"drive":"FWD","wheelbase":2.57,"cg":0.54,"spring":0.6,"damper":0.65,"steer":0.99,"inertia":0.9,"aero":0.04,"torque":0.96,"peak":0.58,"shift":0.21,"gears":[0.3,0.48,0.68,0.86,1.05],"gravel":0.85},name:'Meran T1', style:'Kompakt · Frontantrieb', cost:0,partFactor:1, tier:0, speed:43, power:9.5, turn:1.04, brake:17, size:[1.71,3.83,1.43], shape:0},
    {visualId:'talvo-s2',physics:{"mass":1190,"front":0.53,"drive":"RWD","wheelbase":2.57,"cg":0.44,"spring":0.79,"damper":0.78,"steer":1.1,"inertia":0.86,"aero":0.08,"torque":1.02,"peak":0.7,"shift":0.19,"gears":[0.29,0.45,0.62,0.8,0.95,1.07],"gravel":0.85},name:'Talvo S2', style:'Coupé · Leichtbau', cost:11500,partFactor:1.4, tier:1, speed:53, power:11.5, turn:1.10, brake:19, size:[1.82,4.14,1.29], shape:1},
    {visualId:'varda-r4',physics:{"mass":1315,"front":0.56,"drive":"AWD","wheelbase":2.7,"cg":0.59,"spring":0.54,"damper":0.92,"steer":1.15,"inertia":1.04,"aero":0.1,"torque":1.08,"peak":0.61,"shift":0.18,"gears":[0.27,0.42,0.58,0.76,0.93,1.06],"gravel":1.17,"track":1.7266,"travel":0.18,"ride":0.245},name:'Varda R4', style:'Rallye · Allrad', cost:26000,partFactor:1.9, tier:2, speed:55, power:12.3, turn:1.04, brake:20, size:[1.94,4.12,1.50], shape:2, gravel:true},
    {visualId:'orvi-k8',physics:{"mass":1490,"front":0.52,"drive":"RWD","wheelbase":2.87,"cg":0.4,"spring":0.88,"damper":0.87,"steer":0.94,"inertia":1.08,"aero":0.21,"torque":1.02,"peak":0.73,"shift":0.16,"gears":[0.28,0.45,0.61,0.78,0.94,1.07],"gravel":0.79},name:'Orvi K8', style:'GT · Heckantrieb', cost:55000,partFactor:2.8, tier:3, speed:67, power:14.8, turn:1.16, brake:23, size:[1.96,4.56,1.24], shape:3},
    {visualId:'ivaro-p1',physics:{"mass":1110,"front":0.44,"drive":"RWD","wheelbase":3.01,"cg":0.31,"spring":0.98,"damper":0.97,"steer":1.17,"inertia":0.83,"aero":0.47,"torque":1.05,"peak":0.82,"shift":0.13,"gears":[0.25,0.39,0.53,0.68,0.83,0.96,1.07],"gravel":0.73},name:'Ivaro P1', style:'Prototyp · Mittelmotor', cost:110000,partFactor:4.2, tier:4, speed:78, power:17.2, turn:1.25, brake:26, size:[2.01,4.70,1.07], shape:4},
    {visualId:'novera-v6',physics:{"mass":1710,"front":0.58,"drive":"AWD","wheelbase":2.98,"cg":0.52,"spring":0.71,"damper":0.75,"steer":0.88,"inertia":1.24,"aero":0.08,"torque":1.06,"peak":0.54,"shift":0.18,"gears":[0.26,0.39,0.53,0.67,0.81,0.94,1.07],"gravel":0.84},name:'Novera V6',style:'Sportlimousine · Allrad',cost:16500,partFactor:1.6,tier:1,speed:56,power:12,turn:1.04,brake:20,size:[1.88,4.65,1.42],shape:0,design:5},
    {visualId:'kairo-rs',physics:{"mass":1015,"front":0.49,"drive":"RWD","wheelbase":2.63,"cg":0.4,"spring":0.78,"damper":0.88,"steer":1.32,"inertia":0.72,"aero":0.07,"torque":1.01,"peak":0.73,"shift":0.17,"gears":[0.31,0.49,0.66,0.82,0.96,1.07],"gravel":0.87},name:'Kairo RS',style:'Roadster · Heckantrieb',cost:39000,partFactor:2.3,tier:2,speed:62,power:13.6,turn:1.19,brake:22,size:[1.87,4.02,1.18],shape:1,design:6},
    {visualId:'velaris-v12',physics:{"mass":1430,"front":0.42,"drive":"RWD","wheelbase":2.97,"cg":0.36,"spring":0.91,"damper":0.89,"steer":1.12,"inertia":0.96,"aero":0.29,"torque":1.07,"peak":0.79,"shift":0.14,"gears":[0.27,0.41,0.55,0.69,0.83,0.95,1.07],"gravel":0.76},name:'Velaris V12',style:'Supersport · Mittelmotor',cost:90000,partFactor:3.5,tier:3,speed:75,power:16,turn:1.20,brake:25,size:[2.02,4.72,1.13],shape:3,design:7},
    {visualId:'aethon-x',physics:{"mass":1570,"front":0.43,"drive":"AWD","wheelbase":3.22,"cg":0.33,"spring":0.95,"damper":0.94,"steer":1,"inertia":1.1,"aero":0.43,"torque":1.12,"peak":0.65,"shift":0.12,"gears":[0.24,0.37,0.5,0.63,0.77,0.91,1.07],"gravel":0.75},name:'Aethon X',style:'Hypercar · Carbon-Monocoque',cost:190000,partFactor:5.5,tier:4,speed:85,power:19.1,turn:1.28,brake:28,size:[2.06,4.91,1.06],shape:4,design:8},
    {visualId:'bravik-r6',physics:{"mass":1350,"front":0.55,"drive":"AWD","wheelbase":2.66,"cg":0.575,"spring":0.62,"damper":1.02,"steer":1.23,"inertia":0.95,"aero":0.14,"torque":1.13,"peak":0.58,"shift":0.14,"gears":[0.25,0.4,0.55,0.72,0.9,1.07],"gravel":1.21,"track":1.791,"travel":0.16,"ride":0.235},name:'Bravik R6',style:'Rallye-Coupé · Allrad',cost:150000,partFactor:4.8,tier:5,speed:64,power:15.2,turn:1.19,brake:24,size:[1.99,4.23,1.46],shape:2,design:9,gravel:true},
    {visualId:'solis-gt',physics:{"mass":1775,"front":0.52,"drive":"RWD","wheelbase":3,"cg":0.42,"spring":0.83,"damper":0.91,"steer":0.91,"inertia":1.25,"aero":0.23,"torque":1.1,"peak":0.57,"shift":0.15,"gears":[0.25,0.39,0.53,0.68,0.82,0.95,1.07],"gravel":0.8},name:'Solis GT',style:'Langstrecken-GT · V8',cost:300000,partFactor:6.3,tier:5,speed:80,power:17.5,turn:1.26,brake:27,size:[2.04,4.76,1.21],shape:3,design:10},
    {visualId:'obsidian-r',physics:{"mass":1810,"front":0.46,"drive":"AWD","wheelbase":3.1,"cg":0.32,"spring":0.96,"damper":0.98,"steer":0.96,"inertia":1.19,"aero":0.56,"torque":1.17,"peak":0.49,"shift":0.1,"gears":[0.23,0.36,0.49,0.62,0.76,0.9,1.07],"gravel":0.74},name:'Obsidian R',style:'Hypercar · Hybrid-Allrad',cost:720000,partFactor:9,tier:7,speed:88,power:21.1,turn:1.32,brake:29,size:[2.08,4.88,1.04],shape:4,design:11}
,
    {"visualId":"zenith-lmh","name":"Zenith LMH","style":"Le-Mans-Prototyp · Hybrid-Allrad","cost":1150000,"partFactor":12,"tier":8,"speed":94,"power":23.2,"turn":1.46,"brake":32,"size":[2.04,5.08,1.1],"shape":4,"design":12,"engineLayout":"rear","physics":{"mass":1120,"front":0.47,"drive":"AWD","wheelbase":3.15,"cg":0.31,"spring":1.08,"damper":1.08,"steer":1.12,"inertia":0.87,"aero":0.83,"torque":1.19,"peak":0.68,"shift":0.085,"gears":[0.22,0.34,0.47,0.59,0.72,0.87,1.07],"gravel":0.69}},
    {"visualId":"vortex-f1","name":"Vortex F1","style":"Formel-Rennwagen · Carbon-Monocoque","cost":1950000,"partFactor":17,"tier":9,"speed":98,"power":26,"turn":1.66,"brake":36,"size":[2,5.42,1.06],"shape":4,"design":13,"formula":true,"engineLayout":"rear","physics":{"mass":810,"front":0.46,"drive":"RWD","wheelbase":3.46,"cg":0.27,"spring":1.21,"damper":1.14,"steer":1.28,"inertia":0.73,"aero":1.12,"torque":1.22,"peak":0.81,"shift":0.06,"gears":[0.21,0.33,0.45,0.58,0.71,0.86,1.07],"gravel":0.61}}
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
    {name:'Hafenstraße', series:'Straßenrennen', setting:'Industriehafen',theme:'port', surface:'Asphalt', width:6.5, length:1740, target:1, limit:54, required:1, purse:1500, pace:30.3,
      turns:[[150,200,.0068],[548,194,-.0081],[942,255,.0055],[1400,210,-.0067]], hills:[[470,360,3],[1300,360,2]], scene:0},
    {name:'Kesselberg', series:'Club-Sprint', setting:'Bergstraße',theme:'alpine', surface:'Asphalt', width:5.7, length:2340, target:1, limit:64, required:2, purse:3200, pace:34.2,
      turns:[[210,215,-.0092],[465,234,.0105],[780,185,-.0119],[1095,285,.0066],[1570,245,.0103],[1940,252,-.0098]], hills:[[200,1050,43],[1270,860,29]], scene:1},
    {name:'Schieferwald', series:'Rallye', setting:'Wald und Steinbruch',theme:'forest', surface:'Schotter', width:5.2, length:2710, target:1, limit:76, required:2, purse:6000, pace:37.2,
      turns:[[185,225,.0089],[505,230,-.0103],[824,200,.0106],[1140,219,-.0087],[1490,195,.010],[1805,266,-.0067],[2310,230,.0107]], hills:[[300,680,16],[1230,580,22],[1880,650,12]], scene:2},
    {name:'Bernstein-Ring', series:'GT-Meisterschaft', setting:'Permanenter Rundkurs',theme:'circuit', surface:'Asphalt', width:8.1, length:3490, target:1, limit:79, required:2, purse:11000, pace:42.5,
      circuit:[[0,0],[0,310],[27,550],[172,665],[329,691],[461,602],[479,461],[378,365],[488,253],[516,72],[432,-132],[229,-243],[62,-213],[0,-108]],
      hills:[[1150,660,11],[2430,680,8]], scene:3},
    {name:'Nachtbogen', series:'Prototypen-Finale', setting:'Internationaler Rundkurs',theme:'night', surface:'Asphalt', width:9.3, length:4250, target:1, limit:92, required:1, purse:18500, pace:48.2,
      circuit:[[0,0],[0,455],[34,685],[171,792],[354,793],[474,713],[415,594],[495,495],[645,502],[807,389],[828,201],[691,104],[634,-106],[485,-256],[284,-282],[94,-174],[0,-98]],
      hills:[[860,740,14],[2380,850,17]], scene:4},
    {name:'Costa Aurelia',series:'Küsten-Sprint',setting:'Mediterrane Küstenstraße',surface:'Asphalt',width:6.4,length:3180,target:1,limit:110,required:2,purse:36000,pace:37.5,scene:1,theme:'coast',
      turns:[[180,270,.0055],[520,220,-.009],[850,280,.006],[1190,260,-.0095],[1550,300,.0048],[1930,230,-.0079],[2360,260,.009],[2780,200,-.006]],hills:[[350,850,21],[1500,1000,31]]},
    {name:'Redstone Canyon',series:'Wüsten-Rallye',setting:'Sandstein-Canyon und trockene Flussbetten',surface:'Schotter',width:5.8,length:3650,target:1,limit:125,required:2,purse:58000,pace:37.5,scene:2,theme:'desert',
      turns:[[190,230,.008],[510,280,-.009],[890,230,.0085],[1280,270,-.006],[1700,220,.009],[2040,270,-.0095],[2430,280,.007],[2850,260,-.007],[3280,230,.006]],hills:[[240,900,23],[1500,850,38],[2700,620,19]]},
    {name:'Metropolis GP',series:'Hypercar-Meisterschaft',setting:'Nächtlicher Stadtkurs',surface:'Asphalt',width:9.1,length:4650,target:1,limit:150,required:2,purse:90000,pace:45.5,scene:4,theme:'city',
      circuit:[[0,0],[0,430],[40,680],[310,740],[510,650],[515,420],[430,265],[620,230],[760,100],[790,-130],[650,-310],[360,-330],[130,-240],[0,-110]],hills:[[1050,680,8],[2900,750,14]]}
,
    // Geographic centreline, projected from the MIT-licensed source; see docs/nuerburgring-gp-phase1.md.
    {"name":"Nürburgring GP","series":"Grand-Prix-Finale","setting":"Eifel · vollständiger Grand-Prix-Kurs","surface":"Asphalt","width":7.5,"length":5148,"target":1,"limit":160,"required":1,"purse":145000,"pace":39,"scene":3,"theme":"nurburgring","geoReference":true,"circuit":[[0,0],[-278.03,-283.28],[-335.73,-339.95],[-363.51,-361.4],[-390.58,-381.52],[-450.91,-422.86],[-463.56,-424.52],[-471.59,-420.19],[-475.64,-410.19],[-472.94,-395.85],[-464.62,-364.18],[-451.27,-336.51],[-424.76,-288.39],[-422.63,-276.94],[-423.27,-262.49],[-428.24,-246.71],[-439.04,-232.04],[-450.06,-222.38],[-463.34,-215.6],[-478.62,-212.48],[-489.14,-212.93],[-553.01,-222.38],[-582.08,-230.27],[-607.87,-238.49],[-626.84,-250.16],[-637.28,-259.72],[-641.76,-269.61],[-641.97,-284.39],[-638.92,-298.72],[-626.13,-310.84],[-609.01,-315.84],[-578.45,-314.28],[-561.61,-314.95],[-551.81,-319.62],[-542.5,-330.28],[-540.65,-342.73],[-543.14,-373.51],[-548.47,-419.19],[-561.33,-493.43],[-568.29,-531.1],[-574.62,-563.44],[-580.58,-585.22],[-605.67,-660.9],[-627.91,-733.8],[-635.37,-756.36],[-636.72,-767.7],[-637.57,-778.48],[-634.37,-792.59],[-629.26,-804.6],[-621.58,-816.82],[-610.36,-827.6],[-602.4,-832.71],[-568.79,-848.72],[-528.64,-867.16],[-516.99,-875.83],[-510.67,-885.83],[-507.68,-894.72],[-507.18,-905.5],[-508.18,-911.5],[-512.02,-924.84],[-524.66,-937.07],[-574.9,-963.63],[-641.26,-1001.08],[-672.88,-1021.75],[-704.5,-1044.2],[-753.39,-1088.54],[-779.32,-1113.99],[-803.41,-1143.66],[-826.72,-1173.89],[-847.89,-1205.23],[-886.33,-1270.35],[-898.55,-1282.8],[-912.34,-1287.8],[-924.27,-1288.02],[-937.42,-1284.02],[-948.57,-1275.68],[-956.25,-1264.46],[-959.02,-1251.24],[-958.73,-1238.46],[-953.76,-1225.67],[-933.44,-1205.12],[-769.3,-1041.31],[-749.98,-1021.97],[-742.66,-1010.63],[-735.84,-995.19],[-731.01,-977.07],[-730.01,-952.73],[-733.85,-931.06],[-745.15,-897.28],[-747.99,-879.94],[-747.99,-851.27],[-742.94,-828.04],[-670.68,-602.67],[-639.27,-504.43],[-628.62,-465.98],[-630.61,-453.2],[-638.42,-438.3],[-644.11,-431.97],[-651.57,-427.86],[-775.56,-373.07],[-789.77,-360.85],[-797.44,-348.73],[-801.78,-334.29],[-802.77,-314.28],[-799.71,-301.17],[-792.47,-286.61],[-775.49,-264.83],[-670.04,-137.47],[-565.59,-10.45],[-554.29,-1.44],[-539.87,9],[-520.4,18.23],[-445.23,39.79],[-113.4,126.8],[-109.28,130.8],[-108.78,137.25],[-111.77,147.92],[-114.54,160.81],[-112.27,169.92],[-98.13,178.26],[-41.92,203.82],[-6.82,213.71],[113.54,241.71],[131.02,241.71],[147.01,233.82],[158.88,220.82],[164.85,208.93],[167.19,197.59],[167.05,180.81],[161.72,164.92],[2.56,2.56]],"elevationProfile":[[0,0],[180,3.8],[450,-3.56],[650,-6.8],[800,-9.5],[925,-13.1],[1070,-14.5],[1230,-13.5],[1450,-18],[1680,-28],[1860,-34],[2050,-41],[2250,-46.5],[2480,-51.2],[2600,-49.4],[2820,-39],[3020,-29],[3300,-16],[3450,-11],[3670,-8],[4038,-19.76],[4200,-15],[4510,-8],[4610,-5.5],[4800,1.8],[4980,3.8],[5148,0]],"widthProfile":[[0,7.5],[440,7.5],[550,8.7],[640,10.7],[780,9.5],[900,9.2],[1060,8.8],[1210,7.7],[1350,6.2],[1600,5.8],[1700,6.3],[1880,6],[2030,5.6],[2330,5.2],[2460,6.1],[2570,5.8],[2850,5.4],[3000,5.6],[3300,5.8],[3440,6.2],[3650,6.2],[3880,6],[4070,6],[4430,6.4],[4520,6.7],[4560,6.4],[4670,6.7],[4890,7.1],[5050,7.5],[5148,7.5]],"cornerMarkers":[{"n":1,"name":"Haug-Haken","d":642,"sourceIndex":8},{"n":2,"name":"AMG Arena – Eingang","d":804,"sourceIndex":13},{"n":3,"name":"AMG Arena – Links","d":1095,"sourceIndex":27},{"n":4,"name":"AMG Arena – Ausgang","d":1212,"sourceIndex":34},{"n":5,"name":"Kurve 5","d":1684,"sourceIndex":48},{"n":6,"name":"Ford-Kurve","d":1879,"sourceIndex":57},{"n":7,"name":"Goodyear-Kehre (Dunlop)","d":2476,"sourceIndex":76},{"n":8,"name":"Michael-Schumacher-S – Links","d":2860,"sourceIndex":85},{"n":9,"name":"Michael-Schumacher-S – Rechts","d":2990,"sourceIndex":90},{"n":10,"name":"Ravenol-Kurve","d":3437,"sourceIndex":96},{"n":11,"name":"Bit-Kurve","d":3635,"sourceIndex":102},{"n":12,"name":"ADVAN-Bogen","d":4065,"sourceIndex":110},{"n":13,"name":"NGK-Schikane – Links","d":4525,"sourceIndex":115},{"n":14,"name":"NGK-Schikane – Rechts","d":4563,"sourceIndex":119},{"n":15,"name":"Coca-Cola-Kurve","d":4888,"sourceIndex":127}],"source":"bacinger/f1-circuits (MIT)","hills":[],"elevationDatum":623.95,"elevationSource":{"status":"estimated","method":"reference anchors, periodic monotone cubic","datum":"approximate absolute height"} ,"runoffZones":[[510,744,-1,7,23,4,0.78],[568,742,1,1.6,0,4,0.9],[744,936,1,7,8,3,0.78],[765,917,-1,1.8,0,3,0.8],[948,1178,1,4,9,4,0.75],[996,1157,-1,1.4,0,3,0.85],[1146,1287,-1,6,9,3,0.75],[1160,1280,1,1.6,0,3,0.75],[1575,1788,1,3,15,4,0.78],[1625,1778,-1,1.4,0,3,0.85],[1750,1966,-1,4,16,5,0.8],[1800,1945,1,1.6,0,3,0.85],[2310,2598,-1,5,26,4,0.82],[2380,2575,1,1.8,0,3,0.85],[2750,2944,1,3.4,9,4,0.8],[2800,2934,-1,1.7,0,3,0.9],[2932,3065,-1,2.4,8,4,0.75],[2940,3054,1,1.2,0,3,0.82],[3318,3500,1,4,11,4,0.75],[3380,3478,-1,1.6,0,3,0.8],[3510,3750,-1,4,18,4,0.75],[3580,3733,1,1.7,0,3,0.8],[3990,4150,-1,3.5,12,4,0.7],[4030,4140,1,1.2,0,3,0.7],[4445,4547,1,5,10,3,1],[4490,4540,-1,2.8,0,3,1.1],[4530,4640,-1,6,7,3,1],[4540,4630,1,2.7,0,3,1.1],[4750,4980,-1,4,11,4,0.75],[4790,4950,1,1.4,0,3,0.8]],"pit":{"start":5025,"end":365,"width":7.8,"side":1,"wallOffset":1.15}}
,
    {"name":"Alpenring GP","series":"Alpine Grand Prix","setting":"Permanente Rennstrecke · Alpenvorland","surface":"Asphalt","width":8.1,"length":4820,"target":1,"limit":160,"required":2,"purse":105000,"pace":47,"scene":3,"theme":"alpine-gp","geoReference":true,"fictionalGP":true,"circuit":[[0,0],[0,310],[0,650],[45,780],[160,825],[285,775],[360,640],[420,505],[560,460],[715,510],[825,445],[840,300],[735,180],[565,155],[455,80],[435,-50],[545,-200],[505,-350],[340,-440],[180,-415],[45,-310],[0,-190]],"elevationProfile":[[0,0],[400,1],[900,14],[1450,24],[1900,13],[2400,4],[2900,-9],[3400,-16],[3900,-4],[4400,0],[4820,0]],"widthProfile":[[0,8.4],[630,8.4],[1000,7.6],[1800,7.2],[2600,8],[3400,7.5],[4200,8.2],[4820,8.4]],"hills":[],"pit":{"start":4680,"end":340,"width":7.8,"side":1,"wallOffset":1.15}},
    {"name":"Solara GP","series":"Internationales Grand Prix Masters","setting":"Mediterranes Hochplateau · Rennsportanlage","surface":"Asphalt","width":8.5,"length":5280,"target":1,"limit":170,"required":2,"purse":125000,"pace":49,"scene":3,"theme":"solara-gp","geoReference":true,"fictionalGP":true,"circuit":[[0,0],[0,400],[0,780],[50,910],[185,975],[395,970],[560,910],[640,765],[570,635],[440,625],[370,515],[450,400],[640,370],[810,470],[960,420],[1070,275],[1070,90],[960,-80],[775,-140],[660,-270],[560,-415],[370,-470],[190,-395],[55,-280],[0,-160]],"elevationProfile":[[0,0],[500,3],[1100,12],[1600,17],[2200,7],[2800,0],[3400,-8],[4000,-4],[4700,2],[5280,0]],"widthProfile":[[0,9],[700,9],[1400,8],[2200,7.5],[3000,8.5],[4100,7.8],[4800,9],[5280,9]],"hills":[],"pit":{"start":5140,"end":365,"width":8,"side":1,"wallOffset":1.15}}
  ];
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const number = (v, min, max, fallback = min) => Number.isFinite(v) ? clamp(v, min, max) : fallback;
  const integer = (...args) => Math.floor(number(...args));
  const makeCar = (model, color = model % COLORS.length) => ({id:'car-' + model, model, color, km:0, wear:0, setup:'balance', parts:{}});

  // Development records are separate from career results and currency.
  // Records from different geometries are never compared as equal laps.
  const validSurfaceHash=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
  function cleanNordschleife(raw){
    const out={};
    for(const [key,value] of Object.entries(raw&&typeof raw==='object'?raw:{}).filter(([k])=>validSurfaceHash(k)).slice(-4)){
      const models={};
      for(let i=0;i<MODELS.length;i++){
        const row=value?.[i];if(!row||typeof row!=='object')continue;
        const solo=number(row.solo,0,1800),race=number(row.race,0,1800);
        const bestPlace=integer(row.bestPlace,0,5),wins=integer(row.wins,0,999999),finishes=integer(row.finishes,0,999999);
        if(solo||race)models[i]={solo:solo>=150?solo:0,race:race>=150?race:0,bestPlace,wins:Math.min(wins,finishes),finishes};
      }
      out[key]=models;
    }
    return out;
  }
  function recordNordschleife(state,surface,model,result){
    if(!validSurfaceHash(surface)||!Number.isInteger(model)||!MODELS[model]||!result||
      !Number.isFinite(result.time)||result.time<150||result.time>1800||
      ![1,5].includes(result.slots)||!Number.isInteger(result.place)||result.place<1||result.place>result.slots)return false;
    const records=cleanNordschleife(state.nordschleife);
    const models=records[surface]||{},row=models[model]||{solo:0,race:0,bestPlace:0,wins:0,finishes:0};
    const kind=result.slots===1?'solo':'race';
    const value=Math.round(result.time*100)/100;
    row[kind]=Math.min(row[kind]||value,value);
    if(result.slots===5){row.bestPlace=Math.min(row.bestPlace||result.place,result.place);row.finishes=Math.min(999999,row.finishes+1);if(result.place===1)row.wins=Math.min(row.finishes,row.wins+1);}
    models[model]=row;delete records[surface];records[surface]=models;
    state.nordschleife=cleanNordschleife(records);
    return true;
  }

  const NORDSCHLEIFE_FINAL=Object.freeze({required:2,purse:240000,length:20832.12423558603,minTier:7,minUpgrades:5});
  function cleanNordschleifeFinal(raw){
    const finishes=integer(raw?.finishes,0,999999);
    return {finishes,wins:integer(raw?.wins,0,Math.min(finishes,999999)),bestTime:number(raw?.bestTime,0,1800),bestPlace:integer(raw?.bestPlace,0,5)};
  }
  function nordschleifeEligible(state,carId=state.selected){
    const car=carOf(state,carId);
    return !!car&&state.job?.car!==car.id&&CAREER_ORDER.every(id=>state.results[id].qualified>=COURSES[id].required)&&
      MODELS[car.model].tier>=NORDSCHLEIFE_FINAL.minTier&&spec(car).upgrades.length>=NORDSCHLEIFE_FINAL.minUpgrades;
  }
  // Same local-save trust model as regular single-player races. Only the
  // parent game may settle an explicitly started, full five-car finale.
  function settleNordschleifeFinal(state,carId,result){
    if(!nordschleifeEligible(state,carId)||result?.slots!==5||!Number.isInteger(result.place)||
       result.place<1||result.place>5||!Number.isFinite(result.time)||result.time<150||result.time>1800)return 0;
    const car=carOf(state,carId),r=cleanNordschleifeFinal(state.nordschleifeFinal);
    r.finishes=Math.min(999999,r.finishes+1);
    if(result.place===1)r.wins=Math.min(r.finishes,r.wins+1);
    r.bestTime=Math.min(r.bestTime||result.time,result.time);
    r.bestPlace=Math.min(r.bestPlace||result.place,result.place);
    state.nordschleifeFinal=r;
    const amount=Math.round(NORDSCHLEIFE_FINAL.purse*[1,.70,.50,.32,.20][result.place-1]);
    state.cash=Math.min(99999999,state.cash+amount);state.races=Math.min(9999999,state.races+1);
    car.km=Math.min(10000000,car.km+NORDSCHLEIFE_FINAL.length/1000);car.wear=Math.min(85,car.wear+16);
    return amount;
  }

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
      job = {id:row.id, car:row.car, paint:integer(row.paint,0,COLORS.length-1), price:integer(row.price,0,200000),
        step:integer(row.step,0,150), revision:row.revision===3?3:row.revision===2?2:1,fromStock:row.fromStock===true&&Object.hasOwn(UPGRADES,row.id)};
    }
    return {version:4, cash:integer(source.cash,0,99999999,4000), garage:integer(source.garage,0,2),
      tools:integer(source.tools,0,1), races:integer(source.races,0,9999999),
      selected:cars.some(car => car.id === source.selected) ? source.selected : cars[0].id,
      avatar:avatarOf(source.avatar),results, cars, job,nordschleife:cleanNordschleife(source.nordschleife),nordschleifeFinal:cleanNordschleifeFinal(source.nordschleifeFinal),inventory:{new:cleanCounts(source.inventory?.new,Object.keys(UPGRADES)),old:cleanCounts(source.inventory?.old,Object.keys(PART_LABELS))}};
  }

  // Stable course IDs are used by saves, online packets and track geometry.
  // Career order is independent, so inserting venues never remaps records.
  const CAREER_ORDER=Object.freeze([0,1,2,3,4,5,6,7,9,10,8]);
  const careerRank=id=>CAREER_ORDER.indexOf(id);
  function unlocked(state) {
    return CAREER_ORDER.find(id=>state.results[id].qualified<COURSES[id].required)??CAREER_ORDER.at(-1);
  }
  function courseUnlocked(state,id){
    return careerRank(id)>=0&&(careerRank(id)<=careerRank(unlocked(state))||state.results[id].qualified>=COURSES[id].required);
  }
  const careerAdvanced=(state,previous)=>careerRank(unlocked(state))>careerRank(previous);

  const carOf = (state, id = state.selected) => state.cars.find(car => car.id === id);
  const capacity = state => [2,6,MODELS.length][state.garage];
  const garagePrice = state => [4300,8100,0][state.garage];
  const repairPrice = (state, car) => Math.max(50, Math.ceil(car.wear * (state.tools ? 5 : 8)));

  // Universal warehouse kits retain their original value. A model-specific
  // adaptation costs the difference, so stock cannot bypass expensive parts.
  function partPrice(car,id){
    const part=UPGRADES[id],model=MODELS[car?.model];
    return part&&model?Math.round(part.cost*model.partFactor/50)*50:0;
  }
  function stockSurcharge(car,id){
    return Math.max(0,partPrice(car,id)-(UPGRADES[id]?.cost||0));
  }
  function jobPrice(state, car, id, paint) {
    if (!car || state.job) return 0;
    if (id === 'service') return car.wear ? repairPrice(state, car) : 0;
    if (id === 'paint') return Number.isInteger(paint) && COLORS[paint] && paint !== car.color ? 450 : 0;
    const part = Object.hasOwn(UPGRADES,id) && UPGRADES[id];
    return part && !car.parts[id] && (!part.tier || part.tier <= careerRank(unlocked(state))) ? partPrice(car,id) : 0;
  }

  function buyKit(state,id){
    if(!Object.hasOwn(UPGRADES,id)||state.job)return false;
    const part=UPGRADES[id];
    if(part.cost>state.cash||(part.tier||0)>careerRank(unlocked(state))||(state.inventory.new[id]||0)>=99)return false;
    state.cash-=part.cost;state.inventory.new[id]=(state.inventory.new[id]||0)+1;return true;
  }
  function orderJob(state, car, id, paint, fromStock=false) {
    const listed=jobPrice(state,car,id,paint);
    if(!listed||fromStock&&(!Object.hasOwn(UPGRADES,id)||!state.inventory.new[id]))return false;
    const price=fromStock?stockSurcharge(car,id):listed;
    if(price>state.cash)return false;
    if(fromStock)state.inventory.new[id]--;
    state.cash-=price;
    state.job={id,car:car.id,paint:paint??0,price,step:0,revision:MODELS[car.model].formula?3:2,fromStock};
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
    } else {
      if(job.fromStock)state.inventory.new[job.id]=(state.inventory.new[job.id]||0)+1;
      state.cash += job.price;
    }
    state.job = null;
    return true;
  }

  function purchase(state, item) {
    if (state.job) return false;
    const model = MODELS[item];
    if (model) {
      if (model.tier > careerRank(unlocked(state)) || state.cars.length >= capacity(state)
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
    const amount = Math.round(course.purse * [1,.70,.50,.32,.20][finish.place - 1]);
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
    return !!finish&&finish.place===1;
  }

  root.GarageRepublicModel = {CURRENCY,COLORS,PAINT_NAMES,MODELS,UPGRADES,SETUPS,AVATAR,COURSES,CAREER_ORDER,careerRank,courseUnlocked,careerAdvanced,clamp,load,unlocked,carOf,
    capacity,garagePrice,partPrice,stockSurcharge,jobPrice,orderJob,closeJob,buyKit,PART_LABELS,purchase,spec,validSpec,tune,settle,qualifies,recordNordschleife,cleanNordschleife,NORDSCHLEIFE_FINAL,nordschleifeEligible,settleNordschleifeFinal,avatarOf,cardOf,validCard};
})(globalThis);
