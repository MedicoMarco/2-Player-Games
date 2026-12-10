/* Core Expedition — turn-based exploration, deterministic maps and finite missions. */
(function(root){
'use strict';
const COLS=10,ROWS=8,SX=0,SY=7,EX=9,EY=0;
const names=['Kupferbruch','Kristallgarten','Alte Station','Basaltkluft','Eisadern','Frostplateau','Blaue Höhlen','Gletscherkern','Smaragdtal','Versunkene Archive','Mooskatakomben','Grüne Kammer','Vulkanrand','Obsidianlabyrinth','Glutkanäle','Nullpunkt'];
const themes=[['#14262d','#25414a','#577b80','#8ed8cc','#f6c276'],['#182d48','#274664','#779ec0','#a4e7ff','#f4e3a8'],['#162d25','#274738','#688b55','#a4e1a3','#e5db8a'],['#2d202b','#49313f','#8a5660','#ffb6a0','#f6ce77']];
const gear=[{name:'Explorer',desc:'28 Energie · flexibel',energy:28,unlock:0},{name:'Bohrer',desc:'Geröll kostet nur 1 Energie',energy:25,unlock:2},{name:'Speicher',desc:'34 Energie · kleinere Funde',energy:34,unlock:4},{name:'Analysator',desc:'Kristalle bringen doppelte Punkte',energy:24,unlock:6}];
const idx=(x,y)=>y*COLS+x;
const within=(x,y)=>x>=0&&y>=0&&x<COLS&&y<ROWS;
function rng(seed){let n=(seed>>>0)||1;return()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return(n>>>0)/4294967296}}
function generate(seed,level){
 const rand=rng(seed),t=Array(COLS*ROWS).fill('floor'),protectedCells=new Set();
 const pts=[[SX,SY],[2,5+Math.floor(rand()*2)],[5,3+Math.floor(rand()*2)],[7,1+Math.floor(rand()*2)],[EX,EY]];
 for(let i=1;i<pts.length;i++){
  let [x,y]=pts[i-1];const [a,b]=pts[i];protectedCells.add(idx(x,y));
  while(x!==a||y!==b){if(x!==a&&(y===b||rand()<.52))x+=Math.sign(a-x);else y+=Math.sign(b-y);protectedCells.add(idx(x,y))}
 }
 const difficulty=Math.min(15,Math.max(0,level));
 for(let i=0;i<t.length;i++){if(protectedCells.has(i))continue;const r=rand();t[i]=r<.10+difficulty*.009?'rock':r<.32+difficulty*.012?'rough':r<.48?'gem':r<.52?'charge':'floor'}
 // Guarantee four optional resources near accessible ground, plus three mandatory cores.
 const candidates=t.map((v,i)=>i).filter(i=>!protectedCells.has(i)&&t[i]==='floor');
 for(let i=0;i<Math.min(4,candidates.length);i++){const j=Math.floor(rand()*candidates.length);t[candidates.splice(j,1)[0]]=i===0?'charge':'gem'}
 pts.slice(1,-1).forEach(([x,y])=>t[idx(x,y)]='core');
 t[idx(SX,SY)]='start';t[idx(EX,EY)]='exit';
 return {t,route:[...protectedCells],points:pts};
}
function makeRun(seed,level,module){
 const g=gear[module],map=generate(seed,level);
 return {seed,level,module,t:map.t,x:SX,y:SY,energy:g.energy,cores:0,gems:0,turns:0,status:'play',visited:[idx(SX,SY)]};
}
function cost(r,x,y){const t=r.t[idx(x,y)];return t==='rough'&&r.module!==1?2:1}
function score(r){return r.cores*100+r.gems*(r.module===3?50:r.module===2?18:30)+r.energy*4}
const goldTargets=[550,540,540,500,460,480,620,530,450,590,520,490,490,450,460,450];
function targets(r){const gold=goldTargets[Math.max(0,Math.min(15,r.level))];return {gold,silver:Math.round(gold*.8/10)*10}}
function medal(r){const {gold,silver}=targets(r);return r.status!=='win'?0:score(r)>=gold?3:score(r)>=silver?2:1}
function move(r,x,y){
 if(r.status!=='play'||!within(x,y)||Math.abs(x-r.x)+Math.abs(y-r.y)!==1)return false;
 const i=idx(x,y),tile=r.t[i];if(tile==='rock'||(tile==='exit'&&r.cores<3))return false;
 const n=cost(r,x,y);if(r.energy<n)return false;
 r.x=x;r.y=y;r.energy-=n;r.turns++;if(!r.visited.includes(i))r.visited.push(i);
 if(tile==='core'){r.cores++;r.t[i]='floor'}
 if(tile==='gem'){r.gems++;r.t[i]='floor'}
 if(tile==='charge'){r.energy=Math.min(gear[r.module].energy,r.energy+7);r.t[i]='floor'}
 if(tile==='exit'&&r.cores===3)r.status='win';
 else if(r.energy===0||![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const a=x+dx,b=y+dy;if(!within(a,b))return false;const v=r.t[idx(a,b)];return v!=='rock'&&(v!=='exit'||r.cores===3)&&cost(r,a,b)<=r.energy}))r.status='lost';
 return true;
}
const levelSeed=i=>(0x2a5c903d+Math.imul(i+1,0x9e3779b9))>>>0;
function normalize(raw){
 const out={cleared:0,records:{}};
 if(!raw||typeof raw!=='object')return out;
 for(let i=0;i<names.length;i++){const v=raw.records?.[i];if(v&&Number.isFinite(v.score)&&Number.isFinite(v.stars)&&v.stars>=1)out.records[i]={score:Math.max(0,Math.min(10000,Math.floor(v.score))),stars:Math.min(3,Math.floor(v.stars))}}
 while(out.cleared<names.length&&out.records[out.cleared])out.cleared++;
 return out;
}
function create({ctx:c,settings,save=()=>{},sound=()=>{},preview=false}){
 let progress=normalize(settings.coreExpedition),level=Math.min(15,progress.cleared),module=0,mode='menu',r=null,free=false,seed=0,notice='',undo=null;
 const X=24,Y=78,C=46;
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const round=(x,y,w,h,rad,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}};
 const text=(s,x,y,size=16,color='#e8f4f3',weight=500,align='left')=>{c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)};
 const line=(x,y,a,b,color,width=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()};
 const circle=(x,y,rad,fill)=>{c.beginPath();c.arc(x,y,rad,0,Math.PI*2);c.fillStyle=fill;c.fill()};
 function diamond(x,y,w,h,color){c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y);c.lineTo(x,y+h);c.lineTo(x-w,y);c.closePath();c.fillStyle=color;c.fill();line(x,y-h,x,y+h,'#ffffff55')}
 function button(x,y,w,h,label,active=true,selected=false){round(x,y,w,h,9,selected?'#2f675f':active?'#29434a':'#253037',selected?'#a4e4cb':active?'#52737b':'#36434a');text(label,x+w/2,y+h/2,14,active?'#e7f5f0':'#7e9197',700,'center')}
 function start(){if(module>=gear.length||progress.cleared<gear[module].unlock)module=0;if(!free&&level>progress.cleared)return;r=makeRun(free?seed:levelSeed(level),free?Math.min(15,progress.cleared+3):level,module);mode='play';notice='Sammle alle 3 Kerne und erreiche das Portal.';undo=null}
 function chooseFree(){free=true;seed=(Math.random()*4294967296)>>>0;mode='menu'}
 function act(x,y){
  if(mode!=='play'||!r)return;
  const before=JSON.parse(JSON.stringify(r)),tile=within(x,y)?r.t[idx(x,y)]:null;
  if(!move(r,x,y)){notice=tile==='exit'?'Portal: erst alle drei Kerne sammeln.':tile==='rock'?'Massiver Fels: nicht begehbar.':'Wähle ein benachbartes, erreichbares Feld.';return}
  undo=before;notice=tile==='core'?'Energiekern geborgen!':tile==='charge'?'+7 Energie (bis zur Kapazität)':tile==='gem'?'Kristall analysiert.':'';
  if(r.status==='win'){
   if(!free&&!preview){const p=normalize(settings.coreExpedition),old=p.records[level]||{score:0,stars:0};p.records[level]={score:Math.max(old.score,score(r)),stars:Math.max(old.stars,medal(r))};progress=normalize(p);settings.coreExpedition=progress;save()}
   notice='Expedition erfolgreich abgeschlossen.';sound(680,.12,'triangle');mode='result';
  }else if(r.status==='lost'){notice='Keine erreichbaren Felder mit der übrigen Energie.';mode='result';sound(180,.12,'triangle')}
  else sound(tile==='core'?620:tile==='gem'?490:260,.04,'triangle');
 }
 function revert(){if(!undo||r?.status==='win')return;r=undo;undo=null;mode='play';notice='Letzter Schritt rückgängig.'}
 function tileDraw(tile,x,y,visited,palette){
  const [base,ground,stone,accent,gold]=palette;
  round(x+1,y+1,C-2,C-2,5,visited?'#395b60':ground);
  if(tile==='rock'){
   round(x+2,y+2,C-4,C-4,5,base);
   c.beginPath();c.moveTo(x+5,y+31);c.lineTo(x+11,y+12);c.lineTo(x+25,y+6);c.lineTo(x+39,y+19);c.lineTo(x+41,y+36);c.lineTo(x+24,y+42);c.closePath();c.fillStyle=stone;c.fill();line(x+11,y+12,x+24,y+24,'#c7e1dc55',2);line(x+24,y+24,x+39,y+19,'#0005',2);line(x+24,y+24,x+24,y+42,'#0005',2);
  }else if(tile==='rough'){
   for(let j=0;j<5;j++){const a=8+(j*17)%30,b=10+(j*13)%28;round(x+a,y+b,7+(j%3)*3,6,2,stone)}
   text('2',x+C-6,y+C-8,11,'#e6d4ad',800,'right');
  }else if(tile==='gem'){diamond(x+23,y+23,10,15,gold);circle(x+23,y+10,2,'#fff5')}
  else if(tile==='charge'){round(x+12,y+9,22,29,5,'#122c33',accent);rect(x+19,y+6,8,4,accent);rect(x+15,y+21,16,5,accent);rect(x+20.5,y+15,5,17,accent)}
  else if(tile==='core'){circle(x+23,y+23,17,'#0c202a');circle(x+23,y+23,13,accent);diamond(x+23,y+23,7,10,'#f3ffff')}
  else if(tile==='exit'){round(x+6,y+5,34,36,7,'#10252d',r?.cores===3?accent:'#8b7378');circle(x+23,y+23,10,r?.cores===3?accent:'#785661');text('↗',x+23,y+22,17,'#173139',800,'center')}
  else if(tile==='start'){line(x+10,y+23,x+36,y+23,'#ffffff38',2);line(x+23,y+10,x+23,y+36,'#ffffff38',2)}
 }
 function header(title,sub){rect(0,0,800,480,'#101d24');text('CORE / EXPEDITION',24,23,20,'#a1e4d1',900);text(title,24,52,16,'#e4f0ed',700);text(sub,776,24,12,'#9fb5bd',600,'right')}
 function drawMenu(){
  header('Wähle deine Expedition','TAKTIK · ERKUNDUNG');
  text('KAMPAGNE  /  '+progress.cleared+' VON 16',24,83,12,'#a4b9bf',800);
  for(let i=0;i<16;i++){const x=24+(i%4)*120,y=100+Math.floor(i/4)*70,open=i<=progress.cleared,v=progress.records[i];round(x,y,112,62,7,!free&&level===i?'#31605b':open?'#203640':'#19282f',!free&&level===i?'#a1e4d1':'#31464e');text(String(i+1).padStart(2,'0'),x+8,y+13,11,open?'#a1e4d1':'#728088',800);text(names[i],x+8,y+32,11,open?'#edf6f1':'#7b8b91',700);text(v?'★'.repeat(v.stars)+' '+v.score:open?'Bereit':'Gesperrt',x+8,y+50,11,v?'#f6ce77':'#8fa6ae',600)}
  button(24,389,232,42,free?'Freie Karte · aktiv':'Freie Expedition',true,free);text(free?'Seed '+seed:'16 Karten, je 3 Leistungsstufen',24,451,12,'#9fb5bd');
  text('AUSRÜSTUNG',522,82,12,'#a4b9bf',800);
  gear.forEach((g,i)=>{const y=100+i*66,open=progress.cleared>=g.unlock;round(518,y,258,58,8,module===i?'#31605b':'#203640',module===i?'#a1e4d1':'#31464e');text(g.name,530,y+18,16,open?'#eef7f4':'#7b8b91',800);text(open?g.desc:'Nach '+g.unlock+' Missionen',530,y+39,12,open?'#a5c1c6':'#7b8b91')});
  button(518,378,258,49,'Expedition starten',true,true);text(free?'Neue Karte, ohne Kampagnenwertung.':names[level]+' · Ziel: 3 Kerne + Portal',518,451,12,'#a4b9bf');
 }
 function drawPlay(){
  const palette=themes[Math.min(3,Math.floor(r.level/4))];
  header(free?'Freie Expedition':String(level+1).padStart(2,'0')+' / '+names[level],'SEED '+r.seed+'  ·  ZUG '+r.turns);
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const i=idx(x,y);tileDraw(r.t[i],X+x*C,Y+y*C,r.visited.includes(i),palette)}
  const px=X+r.x*C+23,py=Y+r.y*C+23;circle(px,py+5,15,'#07171c90');round(px-13,py-15,26,27,7,'#d7e8e5','#fff');round(px-10,py-10,20,11,4,'#0d4554');circle(px+4,py-5,3,'#9df4e0');rect(px-9,py+12,7,5,'#a1b7bb');rect(px+2,py+12,7,5,'#a1b7bb');
  if(mode==='play'){for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=r.x+dx,y=r.y+dy;if(within(x,y)&&r.t[idx(x,y)]!=='rock'&&(r.t[idx(x,y)]!=='exit'||r.cores===3)&&cost(r,x,y)<=r.energy){c.strokeStyle='#c2f5de';c.lineWidth=2;c.strokeRect(X+x*C+3,Y+y*C+3,C-6,C-6)}}}
  round(505,78,271,368,12,'#192e37','#34515a');
  text('EXPEDITIONSSTATUS',521,97,11,'#a4b9bf',800);
  text('Energie',521,125,14,'#e4f0ed',700);text(r.energy+' / '+gear[r.module].energy,760,125,15,'#a1e4d1',800,'right');round(521,140,239,9,4,'#314851');if(r.energy)round(521,140,239*r.energy/gear[r.module].energy,9,4,r.energy<7?'#f1a08a':'#82d6b7');
  text('Kerne',521,176,14,'#e4f0ed',700);for(let i=0;i<3;i++){circle(651+i*37,176,12,i<r.cores?'#a1e4d1':'#314851');diamond(651+i*37,176,5,8,i<r.cores?'#fff':'#536a71')}
  text('Kristalle',521,208,14,'#e4f0ed',700);text(String(r.gems),760,208,18,'#f6ce77',800,'right');
  text('Punkte · Gold '+targets(r).gold,521,239,13,'#a4b9bf');text(String(score(r)),760,239,20,'#e4f0ed',900,'right');
  line(521,261,760,261,'#36515a');text('Normales Feld: 1 Energie',521,279,12);text('Geröll: 2 · Akku: +7 · Fels: blockiert',521,299,11,'#a4b9bf');text('Portal öffnet nach 3 Kernen.',521,319,12,'#a4b9bf');
  button(521,343,112,39,'Rückgängig',!!undo);button(641,343,119,39,'Kartenwahl');button(521,390,239,39,'Neu starten');
  text(notice||'Klick / WASD / Pfeile · Z: Rückgängig',24,463,12,'#a4b9bf');
  if(mode==='result'){
   rect(0,0,800,480,'#09171bc9');round(169,91,462,300,18,'#172d35','#73998f');
   text(r.status==='win'?'MISSION ERFÜLLT':'EXPEDITION BEENDET',400,129,24,r.status==='win'?'#a1e4d1':'#f1b6a3',900,'center');
   text(r.status==='win'?'★'.repeat(medal(r))+'☆'.repeat(3-medal(r)):'Keine Energie für den nächsten Schritt',400,177,r.status==='win'?42:15,'#f6ce77',700,'center');
   text(r.status==='win'?score(r)+' Punkte · '+r.energy+' Restenergie':r.cores+' von 3 Kernen geborgen',400,219,18,'#e4f0ed',700,'center');
   text(r.status==='win'?'3 Sterne ab '+targets(r).gold+' · 2 Sterne ab '+targets(r).silver:'Du kannst den letzten Schritt zurücknehmen.',400,248,13,'#a4b9bf',500,'center');
   button(190,273,420,42,'Kartenwahl',true,true);button(190,325,204,42,'Erneut versuchen');button(406,325,204,42,r.status==='win'?'Nächste Karte':'Rückgängig',r.status==='win'?(!free&&level<15):!!undo);
  }
 }
 function click(x,y){
  if(mode==='menu'){
   if(x>=24&&x<504&&y>=100&&y<380){const col=Math.floor((x-24)/120),row=Math.floor((y-100)/70),i=row*4+col;if(col<4&&row<4&&i<=progress.cleared&&(x-24)%120<112&&(y-100)%70<62){level=i;free=false}}
   if(x>=518&&x<=776&&y>=100&&y<364){const i=Math.floor((y-100)/66);if(i<4&&progress.cleared>=gear[i].unlock&&(y-100)%66<58)module=i}
   if(x>=24&&x<=256&&y>=389&&y<=431)chooseFree();
   if(x>=518&&x<=776&&y>=378&&y<=427)start();
   return;
  }
  if(mode==='result'){if(x>=190&&x<=610&&y>=273&&y<=315)mode='menu';else if(y>=325&&y<=367){if(x>=190&&x<=394)start();else if(x>=406&&x<=610){if(r.status==='lost')revert();else if(!free&&level<15){level++;mode='menu'}}}return}
  if(x>=X&&x<X+COLS*C&&y>=Y&&y<Y+ROWS*C){act(Math.floor((x-X)/C),Math.floor((y-Y)/C));return}
  if(y>=343&&y<=382){if(x>=521&&x<=633)revert();else if(x>=641&&x<=760)mode='menu'}
  else if(x>=521&&x<=760&&y>=390&&y<=429)start();
 }
 function key(k){if(k==='KeyL'){mode='menu';return}if(mode==='menu'){if(k==='Enter'||k==='Space')start();return}if(k==='KeyZ'){revert();return}if(k==='KeyR'){start();return}if(mode!=='play')return;const d={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[k];if(d)act(r.x+d[0],r.y+d[1])}
 function draw(){c.save();try{c.globalAlpha=1;c.shadowBlur=0;mode==='menu'?drawMenu():drawPlay()}finally{c.restore()}}
 if(preview){free=false;level=0;module=0;start()}
 return {update(){},draw,click,key,debug:()=>({mode,level,module,free,progress,r:JSON.parse(JSON.stringify(r))})};
}
const api={create,generate,makeRun,move,score,medal,targets,levelSeed,normalize,gear,names};if(typeof module==='object'&&module.exports)module.exports=api;else root.CoreExpedition=api;
})(typeof globalThis!=='undefined'?globalThis:this);
