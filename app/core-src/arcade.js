/* @deferred:pong */
/* @deferred:hockey */
/* @deferred:sumo */
let TNS=null,CHS=null,GCH=null;
/* Online: Der Gast bekommt den Zustand und zeichnet die Szene selbst – er steht immer unten, der Gegner oben */
/* Online-Schach: Der Gast zeichnet das Brett selbst (Figuren aufrecht, Seite nach Einstellung) */
const chessGuest=g=>{if(!GCH)GCH=chess(1);if(GCH.src!==CHS){GCH.src=CHS;GCH.load(CHS)}if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;GCH.draw();g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
/* @deferred:tennis */
/* @deferred:snakes */
/* @deferred:ttt */
const SKB=['#3a7bd5','#1fa5a0','#7a5cc7','#3f9b4f'],SKR=['#e0533d','#e08a2c','#c94f8a','#d1a31c'],TH=[0,5,15,30];
const AC=[['first','Erstes Match'],['ten','10 Matches'],['all','Alle Spiele probiert'],['hard','Computer (Schwer) besiegt'],['cup','Cup beendet'],['fast','Reaktion unter 250 ms'],['p25','25 Matches'],['p50','50 Matches'],['solo','Solo-Runde beendet'],['fav','Erster Favorit'],['color','Eigene Farbe gewählt'],['snake','Snake: 100 Punkte'],['tetris','4 Reihen auf einmal'],['shutout','Zu null gewonnen'],['chess','Schach gewonnen'],['online','Erstes Online-Match']];
/* Farbpalette: Blau und Rot sind frei, alle anderen werden durch Erfolge freigeschaltet */
const PAL=[{n:'Blau',c:'#3a7bd5'},{n:'Rot',c:'#e0533d'},
{n:'Grün',c:'#3f9b4f',u:'first'},{n:'Orange',c:'#e08a2c',u:'ten'},{n:'Türkis',c:'#1fa5a0',u:'all'},{n:'Violett',c:'#7a5cc7',u:'p25'},{n:'Pink',c:'#c94f8a',u:'fast'},{n:'Gold',c:'#d1a31c',u:'hard'},{n:'Anthrazit',c:'#4b5563',u:'cup'},{n:'Limette',c:'#7fa800',u:'snake'},{n:'Cyan',c:'#22a7d8',u:'tetris'},{n:'Karmin',c:'#a3162b',u:'shutout'},{n:'Indigo',c:'#3b3fb5',u:'online'},{n:'Braun',c:'#8a5a2b',u:'chess'},{n:'Silber',c:'#9aa3ad',u:'p50'}];
if(!S.skv){const mb=[0,4,5,2],mr=[1,3,6,7],o=S.sk||[0,0];S.sk=[mb[o[0]]??0,mr[o[1]]??1];S.skv=1;S.ucol=[...new Set([...(S.ucol||[]),...S.sk])]}
const colOK=i=>{const q=PAL[i];return!!q&&(!q.u||!!S.ach[q.u]||(S.ucol||[]).includes(i))};
const accName=id=>(AC.find(x=>x[0]==id)||[0,id])[1];
const ocI=()=>colOK(S.oc|0)?(S.oc|0):0;
const olCols=(h,g)=>{h=PAL[h]?h|0:0;g=PAL[g]?g|0:1;if(g==h)g=h==1?0:1;return[h,g]};
let TBw=9;
const turnW=()=>{if(over||!cur||!cur.who||isSolo())return 9;try{const w=cur.who();return w===0||w===1?w:9}catch(e){return 9}};
let TB0=null;
/* Zugfarbe: Hintergrund neben dem Spielfeld + Farbrahmen/Glow am Bildschirmrand + Ring um die Eck-Buttons; kurzer Puls beim Wechsel */
function setTb(col){const g=$('#game');if(!col){g.style.removeProperty('--tb');g.style.removeProperty('--tf');TB0=null;return}g.style.setProperty('--tb',col);g.style.setProperty('--tf',col);if(col!==TB0){TB0=col;g.classList.remove('tp');void g.offsetWidth;g.classList.add('tp')}}
function pageTurn(w){setTb(w===0?B:w===1?R:null)}
const skin=()=>{let a=S.sk[0]|0,b=S.sk[1]|0;if(!colOK(a))a=0;if(!colOK(b))b=1;if(a==b)b=a==1?0:1;if(ON&&ON.cols){B=ON.cols[0];R=ON.cols[1]}else{B=PAL[a].c;R=PAL[b].c}const r=document.documentElement.style;r.setProperty('--b',B);r.setProperty('--r',R)};
let BGC=null;
const bgc=(a,b)=>{BGC=[a||b,b||a]};

/* Separate Zeichenfläche hinter der Stage und dem Online-Videobild. */
const EXC=document.createElement('canvas');EXC.id='ex';EXC.setAttribute('aria-hidden','true');EXC.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;display:block;border:0;border-radius:0;box-shadow:none;aspect-ratio:auto;background:none';
{const gm=document.getElementById('game');if(gm)gm.insertBefore(EXC,gm.firstChild)}
const EXX=EXC.getContext('2d');
/* Feste Spielumgebungen. Die vier Streifen liegen vollständig außerhalb der
   Stage. Ihre Motive bleiben quadratisch skaliert und innerhalb des sichtbaren Rands. */
const WORLD_ART={
  // Palette: Licht, Boden, Schatten, Akzent. Motive: oben, rechts, unten, links.
  tennis:  [['#ad794e','#76503c','#222b3c','#e3bc76'],'boards',[['benches','racket','bench'],['lamps','locker'],['locker','racket','locker'],['bench','lamps']]],
  pong:    [['#1a2656','#0c132e','#050816','#69cafa'],'circuits',[['panel','signal','panel'],['tower','signal'],['panel','grid','panel'],['signal','tower']]],
  hockey:  [['#a6d8ee','#457a9e','#153955','#ecf9ff'],'ice',[['seats','puck','seats'],['bench','puck'],['seats','skates','seats'],['skates','bench']]],
  snakes:  [['#527a61','#26463e','#13282a','#a7bc75'],'leaves',[['fern','log','fern'],['fern','mushrooms'],['log','mushrooms','fern'],['mushrooms','fern']]],
  sumo:    [['#64301d','#311716','#180e10','#fa9b49'],'faults',[['basalt','lava','basalt'],['lava','basalt'],['basalt','lava','basalt'],['basalt','lava']]],
  ttt:     [['#eee7f5','#d7d9ed','#989cc3','#6d6c9c'],'paper',[['pencil','doodles','pencil'],['clips','eraser'],['eraser','doodles','clips'],['pencil','clips']]],
  sudoku:  [['#f1e6c9','#dccba1','#ad9a6a','#7a8f6a'],'paper',[['pencil','doodles','pencil'],['eraser','clips'],['clips','pencil','eraser'],['doodles','pencil']]],
  react:   [['#394567','#1e2947','#0d1528','#f4be5c'],'circuits',[['lamps','beacon','lamps'],['beacon','panel'],['panel','wave','panel'],['wave','beacon']]],
  tug:     [['#d7e3ab','#87a66b','#4f7b50','#f4d18e'],'grass',[['flags','bench','flags'],['rope','crates'],['crates','rope','crates'],['bench','rope']]],
  curling: [['#517391','#284057','#101f32','#c8ebf8'],'ice',[['seats','stone','seats'],['brooms','bench'],['bench','brooms','stone'],['stone','brooms']]],
  blocks:  [['#303f70','#1d254e','#0f142d','#94a7fc'],'tiles',[['blockL','blockT','blockS'],['blockS','blockL'],['blockT','blockL','blockT'],['blockL','blockS']]],
  target:  [['#3f4164','#232943','#11162c','#e8a779'],'hatch',[['lamps','target','lamps'],['target','crates'],['crates','target','crates'],['crates','target']]],
  spot:    [['#514667','#302b46','#191b32','#ddbb84'],'paper',[['pictures','lamp','pictures'],['loupe','pictures'],['pictures','loupe','pictures'],['pictures','loupe']]],
  spinner: [['#3b3869','#202345','#0d1026','#75e3ef'],'circuits',[['turbine','lamps','turbine'],['ring','panel'],['panel','ring','panel'],['turbine','ring']]],
  clash:   [['#564464','#302943','#1b192e','#f2a088'],'paint',[['swatch','paintTin','swatch'],['brush','paintTin'],['paintTin','brush','paintTin'],['swatch','brush']]],
  memory:  [['#534174','#36264c','#1d142e','#d1aaea'],'velvet',[['frames','jewel','frames'],['cards','jewel'],['jewel','cards','jewel'],['frames','cards']]],
  chess:   [['#564a47','#302c31','#18191f','#c8a47a'],'boards',[['lamps','clock','lamps'],['books','chessPiece'],['chessPiece','books','chessPiece'],['clock','books']]],
  pool:    [['#67513f','#3b302d','#201e23','#e0b775'],'boards',[['poolLight','balls','poolLight'],['cueRack','balls'],['balls','cueRack','balls'],['cueRack','poolLight']]],
  mini:    [['#a2bb70','#6d9454','#386944','#e7ca85'],'grass',[['hedge','gazebo','hedge'],['pond','garden'],['garden','pond','gazebo'],['hedge','garden']]],
  micro:   [['#b1c6aa','#8cae8c','#567d69','#dcc991'],'grass',[['grove','paddock','grove'],['grove','pond'],['pond','paddock','grove'],['grove','paddock']]],
  ice:     [['#acd8e4','#6599ad','#30556f','#e3f7ff'],'ice',[['mountains','cabin','mountains'],['pines','iceFloes'],['iceFloes','pines','cabin'],['cabin','pines']]],
  racing:  [['#76a788','#48876a','#26594f','#f4d391'],'grass',[['cliffs','service','cliffs'],['pines','service'],['service','cliffs','pines'],['cliffs','service']]],
  bball:   [['#805a43','#4e403f','#252d3b','#f2b372'],'boards',[['seats','scoreLights','seats'],['lockers','bench'],['bench','basket','bench'],['basket','lockers']]],
  elf:     [['#557d71','#285845','#192b37','#efcf91'],'grass',[['floodlights','seats','floodlights'],['dugout','flags'],['flags','dugout','flags'],['dugout','floodlights']]],
  volley:  [['#f7d98f','#d4aa60','#6eaaa7','#fff2c4'],'sand',[['clouds','parasol','clouds'],['palms','surf'],['shells','parasol','shells'],['surf','palms']]],
  ludo:    [['#70554a','#493736','#282435','#ecd0a1'],'boards',[['lamps','dice','lamps'],['pawns','books'],['dice','pawns','dice'],['books','pawns']]],
  maumau:  [['#497b66','#275244','#132f2a','#e5bd75'],'velvet',[['lamp','cards','lamp'],['chips','cards'],['cards','chips','cards'],['lamp','chips']]]
};
const RACING_ART=[
  WORLD_ART.racing,
  [['#d7a15c','#a9683e','#633a31','#ffe1a0'],'sand',[['mesa','service','mesa'],['cactus','mesa'],['service','cactus','service'],['mesa','cactus']]],
  [['#a5c4db','#66869f','#304a62','#edf8ff'],'ice',[['mountains','service','mountains'],['pines','cabin'],['cabin','iceFloes','cabin'],['mountains','pines']]]
];

function worldBrush(ctx,p){
  const [light,mid,dark,accent]=p;
  const pale='#f4eedc',blue='#6aa9cf',red='#cb6f63',gold='#e8bd73',green='#508469';
  const rect=(x,y,w,h,r,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
  const oval=(x,y,rx,ry,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()};
  const path=(points,col,width=0)=>{
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(width){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}
    else{ctx.closePath();ctx.fillStyle=col;ctx.fill()}
  };
  const arc=(x,y,r,a,b,width,col)=>{
    ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
  };
  const at=(x,y,a,s,draw)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);draw();ctx.restore()};
  return {light,mid,dark,accent,pale,blue,red,gold,green,rect,oval,path,arc,at};
}

function worldObjects(b){
  const {light,mid,dark,accent,pale,blue,red,gold,green,rect,oval,path,arc,at}=b;
  const panel=(col=accent)=>{
    rect(-42,-20,84,40,9,dark);rect(-39,-17,78,34,7,mid);
    rect(-31,-10,62,3,1,col);rect(-31,5,34,3,1,col);
    [-31,31].forEach(x=>oval(x,12,2,2,pale));
  };
  const bench=()=>{
    rect(-43,-14,86,33,6,'#0003');rect(-40,-17,80,30,4,dark);
    [-12,-4,4].forEach(y=>rect(-37,y,74,5,1,accent));
    [-29,29].forEach(x=>rect(x-3,-20,6,36,2,mid));
  };
  const seatRow=()=>{
    rect(-46,-17,92,34,6,dark);
    [-10,7].forEach((y,row)=>[-34,-17,0,17,34].forEach((x,i)=>{
      rect(x-6,y-5,12,10,3,[mid,light,accent][(i+row)%3]);
      rect(x-6,y+1,12,3,1,'#0003');
    }));
  };
  const broadleaf=(col=green)=>{
    oval(4,8,17,12,'#0003');oval(0,0,17,15,col);
    oval(-3,-4,12,10,light);oval(-6,-6,7,5,'#fff3');
  };
  const pine=()=>{
    rect(-2,8,4,13,1,dark);
    path([[-11,13],[-5,1],[-9,2],[0,-19],[9,2],[5,1],[11,13]],mid);
    path([[0,-19],[-6,-4],[2,-7],[6,-4]],pale);
  };
  const cards=(col=red)=>{
    [-.3,0,.28].forEach((a,i)=>at(-20+i*20,0,a,.8,()=>{
      rect(-13,-20,26,40,4,dark);rect(-12,-19,24,37,3,pale);
      rect(-9,-16,18,31,2,i===1?col:mid);
      path([[0,-7],[5,0],[0,7],[-5,0]],pale);
    }));
  };
  const flag=col=>{path([[0,-19],[0,18]],dark,3);path([[1,-18],[21,-16],[14,-7],[1,-5]],col)};
  const lightBar=()=>{
    rect(-36,-10,72,20,5,dark);rect(-32,-7,64,14,4,mid);
    [-24,-8,8,24].forEach(x=>{oval(x,0,7,7,accent+'55');oval(x,0,4,4,pale)});
  };
  const mountain=()=>{
    path([[-45,17],[-31,-8],[-15,5],[6,-23],[20,-6],[29,-13],[45,17]],dark);
    path([[-5,-10],[6,-23],[18,-8],[9,-11],[5,-7],[1,-12]],pale);
    path([[-45,17],[-31,-8],[-26,6],[-15,5],[-25,17]],mid);
  };
  const crate=()=>{
    rect(-16,-16,32,32,3,dark);rect(-13,-13,26,26,2,accent);
    path([[-10,-10],[10,10]],dark,2);path([[10,-10],[-10,10]],dark,2);
  };
  const building=(roof=dark)=>{
    rect(-29,-7,58,26,4,'#0003');rect(-25,-8,50,24,3,mid);
    path([[-30,-8],[-21,-19],[20,-19],[30,-8]],roof);
    rect(-18,-5,9,10,1,accent);rect(-4,-5,8,21,1,dark);rect(9,-5,9,10,1,accent);
  };
  const dice=col=>{
    rect(-13,-13,26,26,5,dark);rect(-12,-13,24,24,4,col);
    [[-6,-7],[6,-7],[0,-1],[-6,5],[6,5]].forEach(([x,y])=>oval(x,y,2,2,dark));
  };
  const paintBlock=(shape,col)=>{
    shape.forEach(([x,y])=>{
      rect(x*15-7,y*15-7,14,14,2,col);
      rect(x*15-5,y*15-5,10,3,1,'#fff4');
    });
  };
  return {
    bench,seats:seatRow,lamps:lightBar,panel,cabin:()=>building(red),cards,
    benches(){at(-22,-9,0,.48,bench);at(22,9,0,.48,bench)},
    locker(){rect(-43,-18,86,36,4,dark);[-28,0,28].forEach(x=>{rect(x-12,-15,24,30,2,mid);path([[x-6,-8],[x+6,-8]],accent,2);oval(x+7,2,2,2,pale)})},
    racket(){[-22,22].forEach((x,i)=>at(x,0,(i?1:-1)*.62,.8,()=>{rect(-3,4,6,16,2,accent);oval(0,-6,11,12,dark);oval(0,-7,9,10,i?red:blue);oval(10,9,4,4,pale)}))},
    signal(){path([[-40,8],[-24,8],[-16,-12],[4,-12],[12,8],[39,8]],dark,11);path([[-40,8],[-24,8],[-16,-12],[4,-12],[12,8],[39,8]],accent,3);oval(-39,8,4,4,pale);oval(39,8,4,4,pale)},
    tower(){rect(-38,-17,76,34,4,dark);[-26,-13,0,13,26].forEach((x,i)=>rect(x-3,8-i*4,6,5+i*4,2,i<3?blue:accent))},
    grid(){rect(-43,-19,86,38,5,dark);[-27,-9,9,27].forEach((x,i)=>[-9,9].forEach(y=>rect(x-5,y-4,10,8,2,i===1?accent:mid)))},
    puck(){oval(0,9,26,10,'#0003');oval(0,3,23,10,dark);oval(0,-2,23,9,mid);oval(-4,-4,15,4,light)},
    skates(){[-17,17].forEach(x=>at(x,0,-.15,.85,()=>{path([[-11,11],[11,11],[15,7]],pale,3);path([[-8,10],[-7,4],[8,4],[8,11]],accent,2);path([[-14,4],[-14,-12],[-4,-12],[-2,-3],[10,-3],[13,4]],dark);path([[-7,-7],[-1,-7],[-7,-2],[-1,-2]],pale,1)}))},
    fern(){[-29,3,31].forEach((x,i)=>at(x,2,(i-1)*.36,i===1?1:.72,()=>{path([[0,17],[0,-17]],dark,2);[-11,-4,3,10].forEach((y,j)=>{oval(-5-j*.6,y+2,7,3,mid);oval(5+j*.6,y,7,3,accent)})}))},
    log(){at(0,0,-.15,1,()=>{rect(-34,-12,68,24,9,dark);rect(-28,-9,52,16,6,'#805d42');path([[-22,-4],[15,-4]],accent,2);oval(25,0,10,12,accent);oval(25,0,6,8,'#805d42');oval(25,0,3,4,accent)})},
    mushrooms(){[-26,-6,18,35].forEach((x,i)=>{const y=i%2?7:-1;rect(x-2,y,4,12,1,pale);oval(x,y,8+i%2*4,5,i%2?gold:red);oval(x-3,y-1,2,1.4,pale)})},
    basalt(){[-29,-8,14,33].forEach((x,i)=>{const h=[10,18,14,9][i];path([[x-10,15],[x-11,-h+5],[x-5,-h-3],[x+4,-h-4],[x+10,-h+2],[x+11,15]],i%2?dark:mid);path([[x-11,-h+5],[x-5,-h-3],[x+4,-h-4],[x+10,-h+2],[x,-h+6]],light)})},
    lava(){oval(0,2,43,17,dark);path([[-36,3],[-25,-6],[-14,-5],[0,4],[14,2],[24,-8],[36,-3]],red,12);path([[-36,3],[-25,-6],[-14,-5],[0,4],[14,2],[24,-8],[36,-3]],gold,4)},
    pencil(){[-13,11].forEach((y,i)=>at(0,y,-.12+i*.26,.9,()=>{rect(-33,-4,61,8,2,i?red:blue);rect(-37,-4,10,8,2,mid);path([[27,-4],[39,0],[27,4]],gold);path([[34,-1.7],[39,0],[34,1.7]],dark)}))},
    doodles(){[[-28,0],[26,0]].forEach(([x,y],i)=>at(x,y,i?.12:-.12,1,()=>{rect(-16,-16,32,32,5,pale);if(i)arc(0,0,8,0,Math.PI*2,2.5,red);else{path([[-7,-7],[7,7]],blue,2.5);path([[7,-7],[-7,7]],blue,2.5)}}))},
    clips(){[-23,0,23].forEach((x,i)=>at(x,0,(i-1)*.38,.85,()=>{path([[1,-11],[-5,-11],[-7,-6],[-7,10],[-3,14],[4,14],[7,10],[7,-6],[3,-7],[0,-4],[0,8]],i%2?blue:accent,2.4)}))},
    eraser(){at(0,0,-.16,1,()=>{rect(-25,-13,50,28,5,'#0002');rect(-25,-15,50,28,5,red);rect(-15,-15,27,28,0,pale);path([[-8,-5],[6,-5]],mid,2)})},
    beacon(){rect(-29,-15,58,30,8,dark);[-17,0,17].forEach((x,i)=>{oval(x,0,6,6,[red,accent,'#7ecb9e'][i]);oval(x-1,-1,2,2,pale)})},
    wave(){rect(-44,-16,88,32,6,dark);path([[-37,0],[-22,0],[-15,-8],[-8,9],[0,-11],[7,3],[20,3],[26,0],[37,0]],accent,2.5)},
    flags(){[-23,2,27].forEach((x,i)=>at(x,0,0,.72,()=>flag([red,gold,blue][i])))},
    rope(){oval(0,8,34,11,'#0003');[8,12,16].forEach((r,i)=>arc(0,1,r,.1,6.1,2.3,i%2?light:accent));path([[15,0],[26,7],[38,6]],accent,2.7)},
    crates(){at(-18,1,-.12,.8,crate);at(18,-2,.12,.9,crate)},
    stone(){[-24,24].forEach((x,i)=>{oval(x,5,17,10,'#0003');oval(x,1,16,10,light);oval(x,-2,14,8,pale);rect(x-7,-7,14,5,2,i?red:blue)})},
    brooms(){[-13,11].forEach((y,i)=>at(0,y,i?-.12:.12,.95,()=>{path([[-35,3],[22,3]],accent,3);rect(18,-2,19,10,3,i?red:blue);rect(20,6,16,3,1,pale)}))},
    blockL(){paintBlock([[-2,-.5],[-1,-.5],[0,-.5],[0,.5]],blue);paintBlock([[1.3,-.5],[2.3,-.5],[1.3,.5],[2.3,.5]],gold)},
    blockT(){paintBlock([[-2,-.5],[-1,-.5],[0,-.5],[-1,.5]],'#ab91da');paintBlock([[1.3,.5],[2.3,.5],[2.3,-.5]],blue)},
    blockS(){paintBlock([[-2,.5],[-1,.5],[-1,-.5],[0,-.5]],green);paintBlock([[1.3,-.5],[1.3,.5],[2.3,.5]],red)},
    target(){[-24,24].forEach((x,i)=>{oval(x,0,17,17,dark);[13,10,6,3].forEach((r,j)=>oval(x,0,r,r,j%2?i?blue:red:pale))})},
    pictures(){[-27,0,27].forEach((x,i)=>{const y=i===1?-2:3;rect(x-11,y-13,22,26,2,dark);rect(x-9,y-11,18,22,2,accent);rect(x-7,y-9,14,18,1,[blue,mid,green][i]);path([[x-6,y+7],[x-2,y],[x+1,y+3],[x+4,y-2],[x+6,y+7]],pale)})},
    lamp(){rect(-20,12,40,4,2,dark);rect(-2,-3,4,16,1,dark);path([[-15,-4],[-10,-18],[10,-18],[15,-4]],accent);oval(0,-4,15,3,pale)},
    loupe(){at(0,0,.55,1,()=>{rect(8,-3,25,7,2,accent);oval(-5,0,16,16,dark);oval(-5,0,12,12,blue);arc(-5,0,8,3.8,5.1,2,pale)})},
    turbine(){[-23,23].forEach((x,i)=>at(x,0,i*.7,1,()=>{oval(0,0,18,18,dark);oval(0,0,15,15,mid);for(let a=0;a<6;a++)at(0,0,a*Math.PI/3,1,()=>path([[1,-2],[12,-9],[9,0],[3,4]],accent));oval(0,0,4,4,pale)}))},
    ring(){[-22,22].forEach(x=>{oval(x,0,17,17,dark);arc(x,0,12,0,6.28,3,accent);arc(x,0,8,.35,4.7,1.5,blue)})},
    swatch(){[-28,-9,10,29].forEach((x,i)=>at(x,0,(i-1.5)*.11,.84,()=>{rect(-11,-15,22,30,3,pale);rect(-8,-12,16,16,2,[blue,red,gold,green][i]);rect(-7,7,10,2,1,mid)}))},
    paintTin(){[-24,0,24].forEach((x,i)=>{rect(x-9,-3,18,17,2,dark);rect(x-7,3,14,6,1,pale);oval(x,-4,10,5,light);oval(x,-6,8,4,[blue,red,gold][i])})},
    brush(){at(0,0,-.2,1,()=>{rect(-37,-3,49,6,3,gold);rect(6,-6,13,12,2,light);path([[18,-6],[32,-4],[40,0],[32,5],[18,6]],red);path([[21,-2],[34,0]],pale,1)})},
    frames(){[-24,24].forEach((x,i)=>{rect(x-19,-16,38,32,5,dark);rect(x-15,-12,30,24,3,accent);rect(x-12,-9,24,18,2,mid);oval(x,0,6,7,i?blue:red)})},
    jewel(){[-25,0,25].forEach((x,i)=>{path([[x-10,-3],[x-5,-11],[x+5,-11],[x+10,-3],[x,10]],i%2?blue:accent);path([[x-5,-11],[x-10,-3],[x+10,-3]],pale)})},
    clock(){rect(-35,-15,70,30,6,dark);[-17,17].forEach(x=>{oval(x,0,11,11,pale);path([[x,-6],[x,0],[x+4,2]],dark,1.7);rect(x-4,-19,8,5,2,accent)})},
    books(){[-25,-13,1,16,28].forEach((x,i)=>at(x,0,i===3?.22:0,1,()=>{rect(-6,-14+i%3*2,12,30-i%3*2,2,[red,mid,green,accent,blue][i]);rect(-4,7,8,2,1,pale)}));rect(-39,16,78,3,1,dark)},
    chessPiece(){[-23,0,23].forEach((x,i)=>at(x,1,0,1,()=>{const col=i%2?accent:pale;oval(0,12,9,3,dark);path([[-7,10],[-4,3],[-3,-4],[3,-4],[4,3],[7,10]],col);oval(0,-7,5,5,col);rect(-8,9,16,4,2,col)}))},
    poolLight(){[-20,20].forEach((x,i)=>{oval(x,10,14,7,accent+'44');path([[x-12,7],[x-6,-9],[x+6,-9],[x+12,7]],i?green:mid);oval(x,7,12,3,pale);rect(x-2,-15,4,6,1,dark)})},
    balls(){[-23,-8,8,23].forEach((x,i)=>{oval(x+2,2,7,7,'#0003');oval(x,0,7,7,[gold,blue,red,pale][i]);oval(x-2,-2,2,2,pale)})},
    cueRack(){rect(-46,-14,92,28,5,dark);[-7,0,7].forEach((y,i)=>{path([[-37,y],[37,y]],i===1?red:accent,2.7);path([[31,y],[37,y]],pale,2.2)})},
    hedge(){[-31,-15,2,19,34].forEach((x,i)=>at(x,(i%2)*5-2,0,.76,()=>broadleaf(i%2?mid:green)))},
    gazebo(){oval(3,10,33,12,'#0003');[-19,19].forEach(x=>rect(x-2,-7,4,23,1,dark));path([[-30,-6],[0,-19],[30,-6],[24,1],[-24,1]],accent);path([[0,-19],[-12,-5],[11,-5]],pale)},
    pond(){oval(0,0,43,16,dark);oval(-3,-2,38,13,blue);path([[-26,-2],[-15,-6],[5,-8],[16,-6]],pale,1.6);[[13,3],[27,-3],[-24,3]].forEach(([x,y])=>oval(x,y,4,2,green))},
    garden(){rect(-43,-14,86,28,8,mid);[-30,-15,0,15,30].forEach((x,i)=>{oval(x,0,7,7,green);oval(x-2,-2,3.6,3.6,[gold,red,pale][i%3]);oval(x+3,3,2.5,2.5,pale)})},
    grove(){[[-30,4,.72],[-12,-5,.87],[13,3,1],[34,4,.7]].forEach(([x,y,s],i)=>at(x,y,0,s,()=>broadleaf(i%2?mid:green)))},
    paddock(){rect(-43,-16,86,33,6,dark);rect(-39,-13,78,27,4,'#6a756b');[-22,0,22].forEach((x,i)=>{path([[x-8,11],[x-8,-10]],pale,1);rect(x-4,-7,12,17,3,[blue,red,pale][i]);rect(x-3,-4,10,4,1,dark)});path([[31,10],[31,-10]],pale,1)},
    mountains:mountain,
    pines(){[-29,-9,13,34].forEach((x,i)=>at(x,2,0,[.72,1,.84,.68][i],pine))},
    iceFloes(){[-27,3,31].forEach((x,i)=>{const y=i%2?4:-3;path([[x-12,y],[x-5,y-9],[x+10,y-7],[x+13,y+1],[x+2,y+7],[x-11,y+5]],light);path([[x-8,y+1],[x,y-6],[x+7,y-4]],pale,1.2)})},
    cliffs(){path([[-44,9],[-36,-7],[-18,-4],[-5,-13],[11,-7],[25,-15],[43,-4],[43,15],[-44,15]],dark);path([[-42,8],[-35,-7],[-18,-4],[-5,-13],[11,-7],[25,-15],[42,-4]],accent,3);path([[-15,9],[-8,3],[7,6],[24,-2]],blue,2)},
    service(){at(-7,0,0,.9,()=>building(accent));rect(25,-3,17,15,3,dark);rect(27,-7,13,9,2,red);rect(29,-5,9,4,1,pale)},
    mesa(){path([[-44,16],[-27,4],[-18,-15],[8,-15],[18,-7],[31,-8],[44,16]],dark);path([[-25,4],[-18,-15],[8,-15],[18,-7],[31,-8],[37,4]],light);path([[-31,10],[-7,6],[15,10],[39,8]],accent,2)},
    cactus(){[-27,0,27].forEach((x,i)=>at(x,1,0,i===1?1:.75,()=>{path([[0,15],[0,-15]],green,5);path([[0,2],[-8,0],[-9,-7]],green,4);path([[0,7],[8,4],[9,-5]],green,4);oval(-1,-14,2,2,accent)}))},
    scoreLights(){rect(-39,-13,78,26,6,dark);[-27,-16,16,27].forEach((x,i)=>{rect(x-3,-5,6,10,1,i<2?red:gold);rect(x-2,-3,4,6,1,dark)});oval(0,0,3,3,pale)},
    lockers(){rect(-44,-17,88,34,4,dark);[-32,-11,11,32].forEach((x,i)=>{rect(x-9,-14,18,28,2,i%2?mid:light);path([[x-4,-8],[x+4,-8]],accent,1.5);oval(x+5,3,1.5,1.5,pale)})},
    basket(){rect(-29,-17,58,12,3,dark);rect(-26,-15,52,8,2,pale);path([[-13,-2],[-8,12],[8,12],[13,-2]],pale,2);path([[-6,-2],[1,12],[6,-2]],pale,1.5);oval(0,-2,15,4,red);oval(0,-2,11,2,dark)},
    floodlights(){[-22,22].forEach(x=>at(x,4,0,.68,()=>{path([[0,18],[0,-10]],dark,4);lightBar()}))},
    dugout(){rect(-39,-15,78,31,10,dark);rect(-35,-12,70,19,6,light);rect(-33,-7,66,21,6,mid);[-23,0,23].forEach(x=>rect(x-8,2,16,6,2,pale))},
    clouds(){[-22,22].forEach((x,i)=>{oval(x,4,23,8,pale);oval(x-8,-1,9,8,'#fff3');oval(x+5,-3,11,i?10:12,pale)})},
    parasol(){[-23,25].forEach((x,i)=>at(x,0,i?.18:-.18,.74,()=>{oval(5,16,17,5,'#0003');path([[0,16],[0,-13]],dark,3);path([[-23,-2],[-15,-12],[0,-18],[15,-12],[23,-2]],i?blue:red);path([[-8,-2],[0,-18],[8,-2]],pale)}))},
    palms(){[-23,23].forEach((x,i)=>at(x,-1,i?.14:-.1,.85,()=>{path([[-2,19],[2,4],[0,-8]],dark,4);path([[0,-8],[-9,-16],[-21,-12],[-13,-5],[0,-8],[13,-17],[22,-10],[11,-6],[0,-8],[8,0],[17,2],[12,5]],green);oval(0,-7,3,3,gold)}))},
    surf(){[-10,12].forEach((y,i)=>at(0,y,i?.12:-.12,.84,()=>{oval(0,0,40,8,i?blue:red);path([[-31,0],[30,0]],pale,2);rect(15,-3,7,6,2,dark)}))},
    shells(){[-29,-8,14,32].forEach((x,i)=>at(x,1,i*.38-.5,.82,()=>{oval(0,7,10,3,'#0002');path([[-10,0],[-9,-4],[-5,-8],[0,-9],[5,-8],[9,-4],[10,0],[0,8]],i%2?pale:gold);[-5,0,5].forEach(z=>path([[0,5],[z,-6]],mid,1))}))},
    dice(){at(-17,0,-.27,.95,()=>dice(pale));at(17,0,.26,.95,()=>dice(accent))},
    pawns(){[-29,-9,11,31].forEach((x,i)=>{const col=[red,blue,gold,green][i];oval(x,9,8,4,'#0003');path([[x-7,8],[x-3,1],[x-3,-3],[x+3,-3],[x+3,1],[x+7,8]],col);oval(x,-6,5,5,col);oval(x-2,-7,1.6,1.6,pale)})},
    chips(){[-26,-9,9,26].forEach((x,i)=>{[6,3,0,-3-i%2*3].forEach(y=>{oval(x,y,9,4,dark);oval(x,y-1,8,3,[red,gold,blue,green][i]);oval(x,y-1,4,1.6,pale)})})}
  };
}

function worldGround(ctx,w,h,style,b){
  const {light,mid,dark,accent,path,oval,rect}=b;
  const sky=ctx.createLinearGradient(0,0,w*.35,h);
  sky.addColorStop(0,dark);sky.addColorStop(.52,mid);sky.addColorStop(1,light);
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const mark=['grass','ice','sand','paint','leaves'].includes(style)?light:accent;
  ctx.save();
  switch(style){
    case 'grass':
    case 'sand':
    case 'ice':
    case 'leaves':
    case 'paint': {
      const field=style==='grass'||style==='leaves',spread=style==='paint';
      const curves=[
        [[0,.22],[.2,.09],[.34,.4],[.59,.24],[.79,.1],[.85,.35],[1,.21]],
        [[0,.75],[.19,.96],[.41,.56],[.57,.73],[.72,.92],[.88,.75],[1,.57]]
      ];
      curves.forEach((v,i)=>{
        ctx.beginPath();ctx.moveTo(v[0][0]*w,v[0][1]*h);
        ctx.bezierCurveTo(v[1][0]*w,v[1][1]*h,v[2][0]*w,v[2][1]*h,v[3][0]*w,v[3][1]*h);
        ctx.bezierCurveTo(v[4][0]*w,v[4][1]*h,v[5][0]*w,v[5][1]*h,v[6][0]*w,v[6][1]*h);
        ctx.lineWidth=Math.max(9,Math.min(w,h)*(spread?.19:field?.045:.06));
        ctx.strokeStyle=i===0?mark:dark;ctx.globalAlpha=spread?.32:.27;ctx.stroke();
        ctx.globalAlpha=.22;ctx.lineWidth=2;ctx.strokeStyle=accent;ctx.stroke();
      });
      [[.08,.44],[.17,.77],[.29,.2],[.4,.91],[.54,.12],[.67,.88],[.74,.22],[.88,.11],[.93,.79]].forEach(([x,y],i)=>{
        ctx.globalAlpha=.26;x*=w;y*=h;const unit=Math.max(2,Math.min(w,h)/110);
        if(field)path([[x-unit*2,y+unit],[x,y-unit],[x+unit*2,y]],accent,1.4);
        else if(style==='ice')path([[x-unit*2,y-unit],[x,y+unit],[x+unit*3,y-unit]],accent,1.4);
        else oval(x,y,unit*(2+i%3),unit*.8,accent);
      });
      break;
    }
    case 'boards':
    case 'tiles':
    case 'hatch':
    case 'circuits': {
      const pitch=style==='tiles'?48:style==='hatch'?34:38;
      ctx.globalAlpha=.24;
      for(let y=pitch*.5;y<h;y+=pitch){
        const row=Math.floor(y/pitch);
        if(style==='boards')path([[0,y],[w,y]],dark,2);
        for(let x=pitch*(row%2?.5:1);x<w;x+=pitch){
          if(style==='boards')path([[x,y],[x,y+pitch]],dark,1);
          else if(style==='tiles')rect(x-9,y-9,18,18,2,row%2?dark:accent);
          else if(style==='hatch')path([[x-7,y+6],[x+7,y-6]],accent,1.4);
          else{
            path([[x-8,y+6],[x,y+6],[x+6,y],[x+14,y]],accent,1);
            oval(x+14,y,1.4,1.4,accent);
          }
        }
      }
      break;
    }
    case 'faults':
      ctx.globalAlpha=.4;
      for(let i=0;i<5;i++){
        const x=w*(.12+i*.19),y=h*(i%2?.72:.27);
        path([[x-w*.1,y-h*.13],[x-w*.035,y],[x+w*.04,y-h*.07],[x+w*.095,y+h*.06]],'#ac482a',3);
        path([[x+w*.04,y-h*.07],[x+w*.065,y-h*.15]],accent,1.6);
      }
      break;
    case 'paper':
    case 'velvet':
      ctx.globalAlpha=style==='paper'?.16:.26;
      for(let x=18;x<w;x+=36){
        path([[x,0],[x,h]],style==='paper'?dark:light,style==='paper'?1:2);
      }
      if(style==='paper')for(let y=18;y<h;y+=36)path([[0,y],[w,y]],dark,1);
      break;
  }
  ctx.restore();
}

function worldStrip(ctx,box,features,objects,brush,vertical){
  const [x,y,w,h]=box;
  if(w<2||h<2)return;
  ctx.save();
  ctx.translate(x+w/2,y+h/2);
  if(vertical)ctx.rotate(Math.PI/2);
  const length=vertical?h:w,depth=vertical?w:h;
  const scale=Math.min(2.15,depth/61,length/(features.length*109));
  const {path,at,dark,accent}=brush;
  // Die Schienen, Wege und Einfassungen sind als Flächenkanten angelegt.
  ctx.lineCap='butt';
  ctx.fillStyle=dark;ctx.globalAlpha=.34;
  ctx.fillRect(-length/2,-depth*.31,length,depth*.62);
  ctx.globalAlpha=1;
  ctx.globalAlpha=.38;
  path([[-length/2,-depth*.34],[length/2,-depth*.34]],accent,Math.min(3,depth*.08));
  path([[-length/2,depth*.34],[length/2,depth*.34]],accent,Math.min(3,depth*.08));
  ctx.globalAlpha=1;
  features.forEach((name,i)=>{
    const x=(i+.5)*length/features.length-length/2;
    at(x,0,0,scale,objects[name]);
  });
  ctx.restore();
}

let worldLayout='';
function paintGameWorld(id,surface,variant){
  if(id==='garagerepublic')return;
  const art=id==='racing'?RACING_ART[variant]||WORLD_ART.racing:WORLD_ART[id];
  const game=document.getElementById('game'),w=game.clientWidth,h=game.clientHeight;
  if(!w||!h||!document.body.classList.contains('playing'))return;
  if(!art){if(worldLayout){EXX.setTransform(1,0,0,1,0,0);EXX.clearRect(0,0,EXC.width,EXC.height);worldLayout=''}return}
  const r=surface.getBoundingClientRect(),g=game.getBoundingClientRect();
  const x0=Math.max(0,r.left-g.left),x1=Math.min(w,r.right-g.left);
  const y0=Math.max(0,r.top-g.top),y1=Math.min(h,r.bottom-g.top);
  if(x1<=x0||y1<=y0)return;
  const scale=Math.min(2,devicePixelRatio||1),layout=[id,variant,w,h,x0,x1,y0,y1,scale].join('|');
  if(layout===worldLayout&&EXC.width===Math.round(w*scale)&&EXC.height===Math.round(h*scale))return;
  const pw=Math.round(w*scale),ph=Math.round(h*scale);
  if(EXC.width!==pw||EXC.height!==ph){EXC.width=pw;EXC.height=ph}
  EXX.setTransform(pw/w,0,0,ph/h,0,0);
  const [palette,ground,features]=art,brush=worldBrush(EXX,palette),objects=worldObjects(brush);
  worldGround(EXX,w,h,ground,brush);
  worldStrip(EXX,[0,0,w,y0],features[0],objects,brush,false);
  worldStrip(EXX,[x1,y0,w-x1,y1-y0],features[1],objects,brush,true);
  worldStrip(EXX,[0,y1,w,h-y1],features[2],objects,brush,false);
  worldStrip(EXX,[0,y0,x0,y1-y0],features[3],objects,brush,true);
  // Die Stage verdeckt die Umgebung. Kein transparentes Loch, das beim Drehen veralten kann.
  worldLayout=layout;
}

const bg=(a,b)=>{const nv=V.por&&!V.on,w_=nv?480:W,h_=nv?(V.ph||800):H,g=c.createLinearGradient(0,0,0,h_);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w_,h_);};
const gl=(col,b=18)=>{c.shadowColor=col;c.shadowBlur=S.anim?b:0},ng=()=>{c.shadowBlur=0};
const RULES={tennis:'Bewege deinen Schläger (Maus, Finger, WASD oder Pfeiltasten) in deiner Tischhälfte. Der Ball wird automatisch getroffen, sobald er nach dem Aufspringen in Reichweite ist. Ein schneller Schwung nach vorn gibt Tempo und Topspin, ein Zurückziehen Backspin. Der Ball muss übers Netz und auf der gegnerischen Hälfte aufspringen; springt er zweimal auf deiner Seite auf, geht der Punkt weg. Aufschlag wechselt alle 2 Punkte; bis 11 (Ziel 5) mit 2 Punkten Vorsprung. Zu zweit am selben Gerät siehst du den Tisch von oben, für beide gleich: Spieler 1 unten bzw. links, Spieler 2 oben bzw. rechts (WASD bzw. Pfeiltasten, oder du führst den Schläger mit dem Finger auf deiner Tischhälfte). Hochkant ist in den Einstellungen wählbar.',pong:'Lenke den Ball mit deinem Schläger zurück. Verpasst dein Gegner ihn, bekommst du einen Punkt – mit jedem Treffer wird der Ball schneller.',hockey:'Schieß den Puck ins gegnerische Tor. Er prallt von Banden und Schlägern ab – wer zuerst das Ziel erreicht, gewinnt.',snakes:'Sammle leuchtende Punkte und werde länger. Wer gegen Wand oder Schlange fährt, scheidet aus – der Überlebende gewinnt die Runde.',sumo:'Lava-Arena: Der Boden besteht aus Kacheln, die unter dir wegbröckeln, sobald du sie betrittst – bleib in Bewegung! Rammen schiebt den Gegner. Mit dem Sprung (Leertaste / Enter / antippen) fliegst du über Lücken und den Gegner hinweg – in der Luft bist du nicht rammbar und zerbrichst nichts. Meteore schlagen zufällig ein. Wer in die Lava fällt, verliert die Runde.',ttt:'Setze abwechselnd X und O. Drei in einer Reihe gewinnen die Runde.',react:'Warte auf das grüne ★ und drücke so schnell du kannst. Wer zu früh oder bei ▲ drückt, verliert die Runde.',tug:'Tippe so schnell du kannst (spammen!), um das Seil auf deine Seite zu ziehen. Wer in den gelben Moment trifft, bekommt einen Extra-Ruck.'};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let coinB=0;
function begin(){if(!idle)return;idle=0;t0=now();$('#ov').style.display='none';ON&&ON.role==0&&ON.send&&ON.send({o:null});snd(700,.1)}
function go(){if(!idle||coinB)return;
  if(!cur||!cur.first||isSolo()||(ON&&ON.role!=0))return begin();
  const c0=cur,f=Math.random()<.5?0:1,col=f?R:B,nm=esc(f?n2():n1),sp=(c,x)=>`<i style="transform:translateZ(${x}px)"></i>`;
  let th='';for(let z=-4;z<=4;z+=2)th+=sp(0,z);
  coinB=1;
  showOv(`<div class=coinw style='--b:${B};--r:${R}'><div class=kick>Münzwurf</div><div class=jump><div class=coin style='--end:${1800+f*180}deg;--c:${B}'>${th}<b class=fr style='--c:${B}'>1<small>${esc(n1)}</small></b><b class=bk style='--c:${R}'>2<small>${esc(n2())}</small></b></div></div><div class=cshadow></div><h2 class=coinres style='--c:${col}'><span>${nm} beginnt!</span></h2></div>`);
  [0,160,340,560,820,1130,1500].forEach(t=>setTimeout(()=>{if(cur===c0)snd(900-t/3,.03)},t));
  setTimeout(()=>snd(f?520:660,.25,'triangle'),2050);
  setTimeout(()=>{coinB=0;if(cur!==c0||!idle)return;try{c0.first(f)}catch(e){}begin()},3000);
}
/* Was der Zielwert (3/5/7) im jeweiligen Spiel konkret bedeutet */
const GOALS={kicker:v=>v+' Tore',pong:v=>v+' Punkte',tennis:v=>({3:7,5:11,7:21}[v])+' Punkte',hockey:v=>v+' Tore',volley:v=>v+' Punkte',snakes:v=>Math.ceil(v/2)+' Siege',sumo:v=>Math.ceil(v/2)+' Siege',cup:v=>v+' Spiele',ttt:v=>Math.ceil(v/2)+' Siege',tug:v=>Math.ceil(v/2)+' Siege',spinner:v=>Math.ceil(v/2)+' Siege',elf:v=>v+' Schüsse',mini:v=>Math.min(v,MG_POOL.length)+' Bahnen',memory:v=>(v<4?16:v<6?24:36)/2+' Paare',sudoku:v=>({3:30,5:40,7:50}[v]||40)+' Felder',clash:v=>v*2+' Züge',target:v=>(v==3?30:v==5?45:60)+' s',spot:v=>({3:2,5:3,7:4}[v])+' Bilder',bball:v=>(30+v*5)+' s',micro:v=>({3:2,5:3,7:5}[v])+' Runden',racing:v=>v==3?'0,8 km':v==5?'1,4 km':'2,0 km'};
const goalOf=(id,v)=>GOALS[id]?GOALS[id](v):null;
GOALS.driftduell=v=>`${[3,5,7].includes(v)?v:3} Kurven je Sektor`;
const goalLbl=(g,v)=>(g.id=='snakes'||g.id=='sudoku')&&isSolo()?null:goalOf(g.id,v);
function driftModeNav(mode){
  return `<div class="seg drift-modes" role="group" aria-label="Spielmodus">${[['endless','Endlos'],['race','Race']].map(([value,label])=>`<button type="button" class="${value===mode?'on':''}" data-drift-mode="${value}" aria-pressed="${value===mode}">${label}</button>`).join('')}</div>`;
}
function intro(){if(gdef.campaign||gdef.id==='pulsecircuit'){idle=0;$('#ov').style.display='none';$('#hint').textContent=gdef.h;return}if(gdef.id=='fabrik'){idle=0;$('#hint').textContent=gdef.h;cur.boot();return}if(ROOMG.includes(gdef.id)||gdef.id==='driftduell'&&cur.showSetup){idle=0;$('#hint').textContent=gdef.id==='driftduell'?'A/D oder ←/→ lenken · S/↓ bremst':gdef.h;cur.showSetup();return}idle=1;const g=gdef,again=()=>{clearInput();PA=[];cur=g.mk();intro();$('#hint').textContent=g.h+(isSolo()?' · Solo: spiele auf Highscore':'')};
showOv(`<div class=intro style='--k:${KC[g.cat]||"#888"}'><div class=ipic>${g.th?'<img alt="" src="'+g.th+'">':g.ic}</div><div class=itx><div class=kick>${g.cat} · ${g.soloOnly?'Solo':'1–2 Spieler'}</div><h2>${g.n}</h2>${g.id==='driftduell'&&!ON?driftModeNav('endless'):''}<p class=lead>${g.d}</p><h4>So funktioniert’s</h4><p>${isSolo()?(g.soloRules||RULES[g.id]):RULES[g.id]}</p><h4>Steuerung</h4><p>${g.h}</p><h4>Einstellungen</h4><div class=bar style='justify-content:flex-start'><div class=seg id=im></div><div class=seg id=id></div><div class=seg id=it${goalLbl(g,3)?'':' style=display:none'}></div></div><button class=btn id=ig>Spiel starten</button>${olDuelGame(g.id)?'<button class="btn g" id=igonline>🌐 Online gegen Freunde</button>':''}</div></div>`);
seg('im','cpu',g.soloOnly?[[2,'Solo']]:[[0,'2 Spieler'],[1,'Gegen Computer'],...(g.solo&&!cup?[[2,'Solo']]:[])],again);seg('id','d',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],again);if(goalLbl(g,3))seg('it','t',[3,5,7].map(v=>[v,goalLbl(g,v)]),again);bd('ig',go);bd('igonline',()=>olOpenGame(g.id))}
/* Spielansicht: Auto = auf Touch-Geräten (Handy/Tablet/iPad) Bildschirm ausfüllen + Scrollen/Zoomen sperren, am PC Vollbild */
const isTouchDev=()=>{try{return matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1}catch(e){return false}};
const vmFit=()=>S.vm=='fit'||(S.vm!='full'&&isTouchDev());
const LOCK={meta:null,last:0,on:0};
(function(){const stop=e=>{if(LOCK.on)e.preventDefault()};
  ['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,stop,{passive:false}));
  document.addEventListener('touchmove',e=>{if(LOCK.on&&(e.touches.length>1||(e.scale&&e.scale!==1)))e.preventDefault()},{passive:false});
  document.addEventListener('touchend',e=>{if(!LOCK.on)return;const n=Date.now();if(n-LOCK.last<320&&!/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||''))e.preventDefault();LOCK.last=n},{passive:false});
  document.addEventListener('wheel',e=>{if(LOCK.on&&e.ctrlKey)e.preventDefault()},{passive:false});
})();
function lockOn(){
  if(LOCK.on)return;LOCK.on=1;document.body.classList.add('lock');document.documentElement.classList.add('lock');
  const m=document.querySelector('meta[name=viewport]');if(m){LOCK.meta=m.content;m.content='width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover'}
  try{window.scrollTo(0,0)}catch(e){}
}
function lockOff(){
  if(!LOCK.on)return;LOCK.on=0;document.body.classList.remove('lock');document.documentElement.classList.remove('lock');
  const m=document.querySelector('meta[name=viewport]');if(m&&LOCK.meta)m.content=LOCK.meta;LOCK.meta=null
}
/* Hochformat-Handy: Querformat-Spiele werden um 90° gedreht, damit sie den ganzen Bildschirm nutzen (Einstellung 'Hochformat') */
function rotChk(){
 const b=document.body,allowRotation=!b.classList.contains('gr-playing')&&(V.factory?S.ori==='l':!V.por);
 const on=b.classList.contains('playing')&&isTouchDev()&&S.rot!==0&&allowRotation&&innerHeight>innerWidth*(V.factory?1:1.1);
 b.classList.toggle('rotg',on);
 V.factoryRotated=V.factory&&on;
}
// Mobile Browser melden den Orientierungswechsel teils vor der endgültigen Viewport-Größe.
let viewFrame=0,viewSettle=0;
function refreshGameView(){
 if(!document.body.classList.contains('playing'))return;
 worldLayout='';
 const guest=ON&&ON.role===1;
 if(cur&&gdef&&!guest)setView();else rotChk();
 if(guest){const ss=typeof OL!=='undefined'&&OL.sess;if(ss?.live)paintGameWorld(ss.cur||ss.gid,$('#gv'),ss.worldVariant)}
 else if(gdef&&!V.factory)paintGameWorld(gdef.id,cv,cur?.worldVariant);
}
function scheduleGameView(){
 if(!document.body.classList.contains('playing'))return;
 rotChk();worldLayout='';
 cancelAnimationFrame(viewFrame);viewFrame=requestAnimationFrame(refreshGameView);
 clearTimeout(viewSettle);viewSettle=setTimeout(refreshGameView,250);
}
addEventListener('resize',scheduleGameView);addEventListener('orientationchange',scheduleGameView);
addEventListener('fullscreenchange',scheduleGameView);
window.visualViewport?.addEventListener('resize',scheduleGameView);
window.screen.orientation?.addEventListener('change',scheduleGameView);
const fsOn=()=>{document.body.classList.add('playing');rotChk();if(vmFit()){lockOn();return}const e=document.documentElement;try{if(!document.fullscreenElement&&e.requestFullscreen)e.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(e.webkitRequestFullscreen&&!document.webkitFullscreenElement)e.webkitRequestFullscreen()}catch(x){}};
const fsOff=()=>{worldLayout='';$('#game').style.removeProperty('background');document.body.classList.remove('playing');rotChk();lockOff();try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.webkitFullscreenElement)document.webkitExitFullscreen()}catch(x){}};
// Render actual game artwork into a dedicated canvas, without using the visible game canvas.
function actualGameCover(g){
 const scene=document.createElement('canvas');scene.width=960;scene.height=576;
 const old=c;const oldNoFin=window.NOFIN;
 try{
  c=scene.getContext('2d');window.NOFIN=1;
  const game=g.id==='fabrik'?fabrik({preview:true}):nereidGame();
  game.renderCover();
 }finally{c=old;window.NOFIN=oldNoFin}
 const out=document.createElement('canvas');out.width=800;out.height=480;
 const d=out.getContext('2d'),factory=g.id==='fabrik',accent=factory?'#ffb34f':'#88f2e2';
 d.fillStyle=factory?'#15232a':'#071b29';d.fillRect(0,0,800,480);
 // A cinematic oblique crop of the original scene (not substituted concept art).
 d.save();d.translate(400,260);d.transform(1.13,-.065,.12,.96,0,0);d.drawImage(scene,-400,-240,800,480);d.restore();
 const vignette=d.createRadialGradient(430,280,115,400,240,520);vignette.addColorStop(0,'#0000');vignette.addColorStop(.7,'#050d1644');vignette.addColorStop(1,'#020810ed');d.fillStyle=vignette;d.fillRect(0,0,800,480);
 const wash=d.createLinearGradient(0,0,0,180);wash.addColorStop(0,'#06101bee');wash.addColorStop(.53,'#06101b98');wash.addColorStop(1,'#06101b00');d.fillStyle=wash;d.fillRect(0,0,800,180);
 d.textAlign='center';d.textBaseline='middle';d.font='900 54px system-ui,sans-serif';d.lineJoin='round';d.strokeStyle='#07131f';d.lineWidth=7;d.strokeText(factory?'FACTORY EMPIRE':'ABYSS PROTOCOL',400,58);d.fillStyle='#f2f7f8';d.fillText(factory?'FACTORY EMPIRE':'ABYSS PROTOCOL',400,58);
 d.fillStyle=accent;d.fillRect(326,96,148,3);
 d.font='700 13px system-ui,sans-serif';d.fillText(factory?'BUILD  /  AUTOMATE  /  EXPAND':'DEEP SEA  /  SOCIAL DEDUCTION',400,116);
 const bottom=d.createLinearGradient(0,415,0,480);bottom.addColorStop(0,'#06101b00');bottom.addColorStop(1,'#06101bba');d.fillStyle=bottom;d.fillRect(0,415,800,65);
 return out.toDataURL('image/jpeg',.92);
}
function basketballCover(){
 const scene=document.createElement('canvas');scene.width=800;scene.height=480;
 const old=c;try{c=scene.getContext('2d');bball().renderCover()}finally{c=old}
 const out=document.createElement('canvas');out.width=800;out.height=480;const d=out.getContext('2d');
 d.fillStyle='#182738';d.fillRect(0,0,800,480);
 // Retain the complete actual court and scoreboard; omit touch controls.
 d.drawImage(scene,0,0,800,394,0,43,800,394);
 d.textAlign='center';d.textBaseline='middle';d.font='800 24px system-ui,sans-serif';d.fillStyle='#f1d0a6';d.fillText('STREET BASKETBALL',400,24);
 return out.toDataURL('image/jpeg',.92);
}
function thumbs(){window.NOFIN=1;const sv=[S.snd,S.cpu,S.t],oc=cur,og=gdef,oo=over,oi=idle,op=PA;S.snd=0;S.cpu=0;S.t=5;
GAMES.forEach(g=>{if(PV.has(g.id)){g.th='./previews/'+g.id+'.webp';return}if(window.LazyGames.has(g.id)&&!window.LazyGames.ready(g.id)&&!g.cover)return;if(g.cover){try{g.th=g.cover()}catch(error){console.warn('Game cover fallback',g.id,error)}return}if(g.id==='bball'){try{g.th=basketballCover();return}catch(error){console.warn('Basketball cover fallback',error)}}if(['nereid','fabrik'].includes(g.id)){try{g.th=actualGameCover(g)}catch(error){console.warn('Game cover fallback',g.id,error)}return;}try{gdef=g;over=0;idle=0;PA=[];const o=g.mk();cur=o;for(let f=0;f<240;f++)o.update(.016);o.draw();const t=document.createElement('canvas');t.width=480;t.height=288;t.getContext('2d').drawImage(cv,0,0,480,288);g.th=t.toDataURL('image/jpeg',.82)}catch(e){g.th=''}
c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowBlur=0;c.shadowOffsetY=0;c.setLineDash([]);c.lineWidth=1;c.textAlign='center'});
S.snd=sv[0];S.cpu=sv[1];S.t=sv[2];cur=oc;gdef=og;over=oo;idle=oi;PA=op;window.NOFIN=0}
const applyTheme=()=>{document.documentElement.dataset.theme=S.theme=='auto'?'':S.theme};
const KC={Strategie:'#b3261e',Idle:'#2a9db5',Sport:'#d9772b',Geschick:'#2c8c7e',Puzzle:'#7658c4',Arcade:'#cf4338',Reaktion:'#c99a12',Karten:'#2e6f95'};
$('#bt').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme]||'auto';save();applyTheme();menu()};
function xa(w){const id=gdef.id;
if(S.cpu===1&&!ON){S.stk=w==1?(S.stk||0)+1:0;if(S.stk>=3)ach('streak3','3 Siege in Folge');if(S.stk>=5)ach('streak5','5 Siege in Folge')}
if(!w||!((!S.cpu||w==1)&&(!ON||w==1)))return;
const tw=Object.values(S.st).reduce((a,x)=>a+x[0],0);[[10,'w10'],[25,'w25'],[50,'w50'],[100,'w100']].forEach(([n,k])=>{if(tw>=n)ach(k,n+' Siege')});
if(S.pl>=100)ach('p100','100 Matches');
if(ACI['win_'+id])ach('win_'+id,gdef.n+' gewonnen');
if(S.cpu===1&&!ON){S.gw=S.gw||{};S.gw[id]=1;const k=Object.keys(S.gw).length;if(k>=5)ach('g5','Siege in 5 Spielen');if(k>=10)ach('g10','Siege in 10 Spielen');if(S.d==2){S.hw=(S.hw||0)+1;if(S.hw>=5)ach('hard5','5 Siege gegen Schwer');if(id=='chess')ach('chess_hard','Schach (Schwer) gewonnen')}}
save()}
function fa(w){xa(w);if(!w)return;const o=w==1?LS[1]:LS[0],m=w==1?LS[0]:LS[1];if(gdef.id!='chess'&&o===0&&m>=3&&(!S.cpu||w==1)&&(!ON||w==1))ach('shutout','Zu null gewonnen');if(gdef.id=='chess'&&(!S.cpu||w==1)&&(!ON||w==1))ach('chess','Schach gewonnen')}
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2600)}
function ach(id,t){if(!S.ach[id]){S.ach[id]=1;save();const k=PAL.filter(q=>q.u==id).map(q=>q.n);toast('Erfolg: '+t+(k.length?' · Neue Farbe: '+k.join(', '):''))}}
function prog(w){adLearn(w);S.pl=(S.pl||0)+1;ach('first','Erstes Match');if(S.pl>=10)ach('ten','10 Matches');if(S.pl>=25)ach('p25','25 Matches');if(S.pl>=50)ach('p50','50 Matches');if(GAMES.filter(g=>!ROOMG.includes(g.id)&&!g.soloOnly&&!g.endless).every(g=>S.st[g.id]))ach('all','Alle Spiele probiert');if(S.cpu&&S.d==2&&w==1)ach('hard','Computer (Schwer) besiegt');if(cup&&cup.i>=cup.n)ach('cup','Cup beendet');save()}
const list=()=>{const q=($('#q').value||'').toLowerCase();return GAMES.filter(g=>(S.cpu!==2||g.solo)&&(S.cat=='all'||(S.cat=='★'&&S.fav.includes(g.id))||g.cat==S.cat)&&(g.n+' '+g.d+' '+(g.search||'')).toLowerCase().includes(q)).sort((a,b)=>S.fav.includes(b.id)-S.fav.includes(a.id))};
function tabs(){$('#cnt').textContent=GAMES.length+' Spiele · solo, zu zweit oder gegen Computer · offline spielbar';$('#bt').textContent='Darstellung: '+({auto:'Auto',light:'Hell',dark:'Dunkel'}[S.theme]||'Auto');seg('sc','cat',['all','★','Sport','Geschick','Puzzle','Arcade','Strategie','Reaktion','Karten','Idle'].map(v=>[v,v=='all'?'Alle':v=='★'?'★ Favoriten':v]));
$('#rec').innerHTML=S.rec.length?'Zuletzt: '+S.rec.map(id=>{const g=GAMES.find(x=>x.id==id);return g?`<button class=chip data-r=${id}>${g.n}</button>`:''}).join(''):'';
const tot=Object.values(S.st).reduce((a,s)=>[a[0]+s[0],a[1]+s[1]],[0,0]);
$('#prog').innerHTML=`<p>Matches: <b>${S.pl}</b> · Siege ${tot[0]} : ${tot[1]}${S.rc?' · Beste Reaktion: <b>'+S.rc+' ms</b>':''}</p><div>${AC.map(a=>`<span class=chip style="opacity:${S.ach[a[0]]?1:.45}">${S.ach[a[0]]?'✓':'○'} ${a[1]}</span>`).join('')}</div><p>Spielerfarben (Freischaltung durch gespielte Matches):</p>${[0,1].map(p=>'<div>'+(p?SKR:SKB).map((col,i)=>`<button class="sw ${S.sk[p]==i?'on':''}" data-p=${p} data-i=${i} style="background:${col}">${S.pl<TH[i]?'×':''}</button>`).join('')+'</div>').join('')}`}
$('#q').oninput=()=>menu();
$('#rec').onclick=e=>{const b=e.target.closest('[data-r]');if(b){cup=null;start(b.dataset.r)}};
$('#prog').onclick=e=>{const b=e.target.closest('.sw');if(!b)return;const p=+b.dataset.p,i=+b.dataset.i;if(S.pl<TH[i])return toast('Ab '+TH[i]+' gespielten Matches freigeschaltet');S.sk[p]=i;skin();save();menu()};
/* @deferred:react */
/* @deferred:tug */
const GAMES=[
{id:'tennis',n:'Tischtennis',ic:'🏓',d:'Echtes Tischtennis mit Netz, Spin und Aufschlag.',mk:()=>tennis(),h:'Spieler 1: WASD oder untere/linke Hälfte ziehen · Spieler 2: Pfeiltasten oder obere/rechte Hälfte ziehen · Gegen die KI führt die Maus oder dein Finger den Schläger direkt · Treffer passieren automatisch'},
{id:'pong',n:'Ping Pong',ic:'🏓',d:'Schlag den Ball zurück und punkte.',mk:()=>pong(),h:'Spieler 1: W/S oder links ziehen · Spieler 2: ↑/↓ oder rechts ziehen'},
{id:'hockey',n:'Air Hockey',ic:'🏒',d:'Schieß den Puck ins gegnerische Tor.',mk:()=>hockey(),h:'Spieler 1: WASD oder links ziehen · Spieler 2: Pfeiltasten oder rechts ziehen'},
{id:'snakes',n:'Snakes',ic:'🐍',d:'Friss Äpfel und überlebe den Gegner.',mk:()=>snakes(),h:'Links/rechts drehen – Spieler 1: A/D oder linke Hälfte tippen · Spieler 2: ←/→ oder rechte Hälfte tippen'},
{id:'sumo',n:'Sumo',ic:'🤼',d:'Der Boden bröckelt: Spring über Lücken und wirf den Gegner in die Lava.',mk:()=>sumo(),h:'Spieler 1: WASD + Leertaste (Springen) · Spieler 2: Pfeiltasten + Enter · Touch: ziehen = laufen, antippen = Springen'},
{id:'ttt',n:'Tic-Tac-Toe',ic:'❌',d:'Drei in einer Reihe gewinnt.',mk:()=>ttt(),h:'Tippe oder klicke auf ein freies Feld – abwechselnd'},
{id:'react',n:'Reaction Rush',ic:'⚡',d:'Wer zuerst auf ★ reagiert, punktet.',mk:()=>react(),h:'Spieler 1: Leertaste oder linke Hälfte · Spieler 2: Enter oder rechte Hälfte – nicht zu früh drücken, nicht auf ▲!'},
{id:'tug',n:'Tug of War',ic:'🪢',d:'Zieh die Markierung auf deine Seite.',mk:()=>tug(),h:'Spieler 1: A oder linke Hälfte tippen · Spieler 2: ← oder rechte Hälfte tippen – so schnell wie möglich spammen!'}];
const CAT={pong:'Sport',tennis:'Sport',hockey:'Sport',snakes:'Arcade',sumo:'Arcade',ttt:'Puzzle',tug:'Geschick',react:'Reaktion'};GAMES.forEach(g=>g.cat=CAT[g.id]);
/* @deferred:curling */
RULES.curling='Jeder wirft abwechselnd vier Steine in Richtung Haus. Steine, die die rote Linie nicht erreichen oder das Eis verlassen, sind raus. Der Stein, der nach dem letzten Wurf am n\u00e4chsten zur Mitte liegt, gewinnt den Durchgang (Best of 3). Gegnerische Steine kann man aus dem Haus schie\u00dfen. Der Verlierer wirft im n\u00e4chsten Durchgang zuerst.';
GAMES.push({id:'curling',n:'Ice Curling',ic:'\ud83e\udd4c',d:'Schiebe deine Steine am n\u00e4chsten zur Mitte.',cat:'Sport',mk:()=>curling(),h:'Maus/Finger: vom Stein weg ziehen, loslassen wirft (Zugl\u00e4nge = Kraft) \u00b7 Tastatur: W/S zielen, A/D Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* @deferred:blocks */
RULES.blocks='Beide Spieler bekommen dieselbe Blockfolge. Vollst\u00e4ndige Reihen verschwinden; 2, 3 oder 4 Reihen auf einmal schicken 1, 2 bzw. 4 M\u00fcllreihen zum Gegner. Wer zuerst bis nach oben gef\u00fcllt ist, verliert. Das Tempo steigt mit der Zeit.';
GAMES.push({id:'blocks',n:'Block Battle',ic:'\ud83e\uddf1',d:'Fallende Bl\u00f6cke im direkten Duell.',cat:'Arcade',mk:()=>blocks(),h:'Spieler 1: A/D bewegen, W drehen, S schneller \u00b7 Spieler 2: \u2190/\u2192, \u2191 drehen, \u2193 schneller \u00b7 Touch: linkes/rechtes Drittel der eigenen H\u00e4lfte bewegt, Mitte oben dreht, Mitte unten l\u00e4sst schneller fallen'});
/* @deferred:target */
RULES.target='Jeder Spieler hat seine eigene Zielzone mit exakt denselben Zielmustern. Es erscheinen viele Ziele gleichzeitig (je nach Schwierigkeit mehr), feststehende und bewegte. Jedes verschwindet nach kurzer Zeit wieder. Kleine Ziele geben mehr Punkte, goldene Sterne sind Bonusziele. Daneben schie\u00dfen kostet nichts. Ziel 3 / 5 / 7 = 30 / 45 / 60 Sekunden. Wer mehr Punkte hat, gewinnt.';
GAMES.push({id:'target',n:'Target Rush',ic:'\ud83c\udfaf',d:'Triff bewegte Ziele schneller als dein Gegner.',cat:'Reaktion',mk:()=>target(),h:'Tippen/Klicken auf die Ziele in der eigenen H\u00e4lfte \u00b7 Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
