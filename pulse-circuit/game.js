/* Pulse Circuit - original rhythm platformer, no external assets. */
(function(root){
'use strict';
const W=800,H=480,FLOOR=372,SIZE=28,STEP=1/240,GRAVITY=1760,JUMP=650;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const specs=[
 {name:'First Light',tag:'EINFACH',bpm:120,speed:276,color:'#4de8e0',alt:'#597cff',sections:10,patterns:['s','ss','g','s','b','ss','g','s','b','ss']},
 {name:'Signal Break',tag:'NORMAL',bpm:132,speed:306,color:'#ff9c61',alt:'#ff537e',sections:13,patterns:['ss','g','b','t','p','ss','gb','t','b','p','g','t','ss']},
 {name:'Afterimage',tag:'SCHWER',bpm:144,speed:348,color:'#d292ff',alt:'#6a79ff',sections:16,patterns:['t','gb','p','t','b','gg','ss','p','gb','t','gg','b','p','t','gb','t']},
/* EXTRA_LEVELS */
{"name":"Blue Horizon","tag":"EINFACH","bpm":118,"speed":272,"color":"#a6e7ff","alt":"#2459ac","sections":12,"patterns":["s","b","one","ss","g","stairs","one","b","s","g","ss","stairs"]},
{"name":"Sunset Drive","tag":"NORMAL","bpm":126,"speed":294,"color":"#ffdf88","alt":"#ad4b49","sections":13,"patterns":["s","ss","stairs","g","p","one","b","stagger","p","g","stairs","ss","stagger"]},
{"name":"Emerald Run","tag":"NORMAL","bpm":136,"speed":316,"color":"#a5ffbc","alt":"#187a69","sections":14,"patterns":["stagger","g","ss","stairs","p","gb","b","stagger","gap2","p","stairs","ss","gb","stagger"]},
{"name":"Violet Rush","tag":"SCHWER","bpm":146,"speed":342,"color":"#e7bcff","alt":"#6f43ba","sections":15,"patterns":["t","stairs","gb","p","stagger","gap2","t","steps","p","gg","stagger","steps","gb","t","p"]},
{"name":"Solar Flare","tag":"SCHWER","bpm":152,"speed":362,"color":"#ffd096","alt":"#b74931","sections":16,"patterns":["steps","t","p","gap2","stagger","gb","t","stairs","p","gg","steps","t","gap2","p","stagger","t"]},
{"name":"Crystal Core","tag":"SEHR SCHWER","bpm":156,"speed":380,"color":"#b9fbff","alt":"#187e9f","sections":17,"patterns":["t","steps","rush","gap2","p","stagger","gg","rush","steps","p","t","gap2","rush","gb","steps","t","rush"]},
{"name":"Night Shift","tag":"SEHR SCHWER","bpm":153,"speed":372,"color":"#b9b5ff","alt":"#3f3a90","sections":18,"patterns":["rush","gap2","steps","t","p","rush","gg","steps","stagger","rush","p","gap2","t","steps","rush","p","gg","rush"]},
{"name":"Redline","tag":"EXTREM","bpm":160,"speed":391,"color":"#ffb3b8","alt":"#9f284a","sections":19,"patterns":["rush","steps","gap2","rush","p","stagger","rush","gg","steps","rush","t","gap2","p","rush","steps","gg","rush","p","rush"]},
{"name":"Zero Gravity","tag":"EXTREM","bpm":155,"speed":379,"color":"#ffe4a6","alt":"#6d438d","sections":20,"patterns":["steps","rush","gap2","p","rush","t","steps","gg","rush","p","stagger","rush","gap2","steps","rush","p","gg","rush","steps","rush"]}
];
function makeLevel(index){
 const l=specs[index],beat=l.speed*60/l.bpm,len=beat*8,objects=[],gaps=[],checkpoints=[0];
 const add=(type,x,w,h=0,y=FLOOR-h)=>objects.push({type,x,w,h,y});
 const spike=(x,n=1)=>{for(let j=0;j<n;j++)add('spike',x+j*32,30,35)};
 const gap=(x,w)=>gaps.push({x,w});
 for(let i=0;i<l.sections;i++){
  let base=beat*4+i*len,at=b=>base+b*beat,p=l.patterns[i];checkpoints.push(base-45);
  if(p==='s'){spike(at(2));spike(at(5))}
  if(p==='ss'){spike(at(1.5),2);spike(at(4.75),2)}
  if(p==='t'){spike(at(1.5),3);spike(at(4.6),2)}
  if(p==='g'){gap(at(2),beat*.88);spike(at(5))}
  if(p==='gg'){gap(at(1.6),beat*.95);gap(at(4.6),beat*.98)}
  if(p==='b'){add('block',at(1.75),beat*.72,47);add('block',at(4.6),beat*.65,64)}
  if(p==='gb'){gap(at(1.6),beat*.9);add('block',at(4.4),beat*.7,58)}
  if(p==='p'){add('pad',at(1.6),32,8);gap(at(2),beat*1.12);spike(at(5),2)}
  if(p==='one'){spike(at(2));add('block',at(4.5),beat*.85,36);spike(at(6.25))}
  if(p==='stairs'){add('block',at(1.5),beat*.7,35);add('block',at(2.2),beat*.7,69);add('block',at(2.9),beat*.7,35);spike(at(5.8))}
  if(p==='stagger'){spike(at(1.35));spike(at(3.35),2);add('block',at(5.55),beat*.6,52)}
  if(p==='gap2'){gap(at(1.7),beat*.98);spike(at(5.25),2)}
  if(p==='steps'){add('block',at(1.5),beat*.62,45);add('block',at(2.12),beat*.62,88);add('block',at(2.74),beat*.62,45);spike(at(5.2),3)}
  if(p==='rush'){spike(at(1.5),3);spike(at(5.1),3)}

 }
 const end=beat*4+l.sections*len+beat*2;
 return {...l,beat,objects:objects.sort((a,b)=>a.x-b.x),gaps,checkpoints,end};
}
const LEVELS=specs.map((_,i)=>makeLevel(i));
function fresh(level,x=0){return {x,y:FLOOR-SIZE,vy:0,on:true,rot:0,dead:false,win:false,pad:-1,buffer:0,level}}
function step(p,held,dt=STEP){
 if(p.dead||p.win)return;
 const l=p.level,prevY=p.y,prevX=p.x;
 if(p.buffer>0)p.buffer-=dt;
 if((held||p.buffer>0)&&p.on){p.vy=-JUMP;p.on=false;p.buffer=0}
 p.x+=l.speed*dt;p.vy+=GRAVITY*dt;p.y+=p.vy*dt;
 const left=p.x+3,right=p.x+SIZE-3,bottom=p.y+SIZE-2,oldBottom=prevY+SIZE;
 p.on=false;
 const floorExists=!l.gaps.some(g=>p.x+SIZE*.5>g.x&&p.x+SIZE*.5<g.x+g.w);
 if(floorExists&&p.vy>=0&&oldBottom<=FLOOR+1&&p.y+SIZE>=FLOOR){p.y=FLOOR-SIZE;p.vy=0;p.on=true}
 for(let i=0;i<l.objects.length;i++){
  const o=l.objects[i];if(o.x+o.w<left-10)continue;if(o.x>right+10)break;
  if(o.type==='pad'){
   if(right>o.x&&left<o.x+o.w&&p.y+SIZE>FLOOR-12&&p.vy>=0&&p.pad!==i){p.vy=-890;p.on=false;p.pad=i}
   continue;
  }
  if(o.type==='block'){
   if(right>o.x&&left<o.x+o.w&&p.vy>=0&&oldBottom<=o.y+2&&p.y+SIZE>=o.y){p.y=o.y-SIZE;p.vy=0;p.on=true}
   else if(right>o.x+1&&left<o.x+o.w-1&&p.y+SIZE-3>o.y+2&&p.y+3<FLOOR){p.dead=true}
  }else if(o.type==='spike'){
   // Narrow the collision to the visible triangular part of the obstacle.
   const a=Math.max(left,o.x+3),b=Math.min(right,o.x+o.w-3);
   if(a<b){const closest=clamp(o.x+o.w/2,a,b),tip=o.y+Math.abs(closest-o.x-o.w/2)*o.h/(o.w/2);
    if(p.y+SIZE-5>tip+4&&p.y+4<FLOOR-2)p.dead=true}
  }
 }
 if(!p.on)p.rot+=dt*7.8;else p.rot=Math.round(p.rot/(Math.PI/2))*Math.PI/2;
 if(p.y>H+50||p.y<-150)p.dead=true;
 if(p.x>=l.end)p.win=true;
 return p;
}
function create(opts){
 const {ctx:c,settings:settings,save:save,keys:keys,touch:touch,preview=false}=opts;
 let selected=0,mode='select',practice=false,checkpoint=0,attempt=0,p=fresh(LEVELS[0]),acc=0,hold=false,delay=0,lastBeat=-1,elapsed=0,flash=0,particles=[],trail=[],audio=null,muted=false;
 // Reuse the hub's account-scoped highscore map; it already supports local and Firebase merging.
 let recorded=false;
 const stats=()=>Object.fromEntries(LEVELS.map((_,i)=>{const best=clamp(Number(settings.high?.['pulsecircuit-'+i])||0,0,100),attempts=Number(settings.high?.['pulsecircuit-attempts-'+i])||0;return [i,{best,attempts,cleared:best===100}]}));
 const record=()=>{if(preview||practice||recorded)return;recorded=true;const old=stats()[selected],pct=p.win?100:clamp(Math.floor(p.x/p.level.end*100),0,99);settings.high={...settings.high,['pulsecircuit-'+selected]:Math.max(old.best,pct),['pulsecircuit-attempts-'+selected]:old.attempts+1};save()};
 const start=(x=0)=>{attempt++;recorded=false;p=fresh(LEVELS[selected],x);acc=0;mode='run';delay=0;lastBeat=Math.floor(x/p.level.beat)-1;trail=[];particles=[];flash=.35;hold=false};
 function tone(freq,dur,vol,type='sine',slide=0){
  if(preview||muted||!settings.snd)return;
  try{const AC=root.AudioContext||root.webkitAudioContext;if(!AC)return;if(!audio)audio=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});if(audio.state!=='running')return;
   const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+dur+.01)
  }catch(_){}
 }
 function beatSound(beat){
  const roots=[130.81,146.83,110,164.81,138.59,123.47,155.56,146.83,116.54,110,103.83,130.81],scale=[1,1,1.1892,.8909,1,1.4983,1.1892,.8909],n=roots[selected]*scale[beat%8];
  tone(115,.15,.075,'sine',43);tone(n,.24,.035,'triangle');if(beat%2)tone(520,.06,.016,'square',210);
  tone(n*4,.12,.022,'triangle');if(beat%4===2)tone(n*6,.09,.016,'sine');
 }
 function burst(x,y,col,n){if(!settings.anim)return;for(let j=0;j<n;j++){const a=j/n*Math.PI*2;particles.push({x,y,vx:Math.cos(a)*(80+j%4*22),vy:Math.sin(a)*(80+j%4*22),life:.52,col})}}
 function update(dt){
  elapsed+=dt;flash=Math.max(0,flash-dt);particles=particles.filter(a=>(a.life-=dt)>0);for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*150}
  if(preview)return;
  if(mode==='dead'){delay-=dt;if(delay<=0)start(practice?checkpoint:0);return}
  if(mode!=='run')return;
  const down=hold||!!(keys()?.Space||keys()?.ArrowUp||keys()?.KeyW)||!!touch?.();
  acc+=Math.min(dt,.05);while(acc>=STEP&&!p.dead&&!p.win){const was=p.on;step(p,down,STEP);acc-=STEP;if(was&&!p.on){tone(440,.09,.025,'triangle',660);burst(p.x+SIZE/2,p.y+SIZE,p.level.color,5)}}
  const beat=Math.floor(p.x/p.level.beat);if(beat!==lastBeat){lastBeat=beat;beatSound(beat)}
  if(practice){for(const x of p.level.checkpoints)if(p.x>=x&&x>checkpoint&&p.on)checkpoint=x}
  if(settings.anim){trail.push({x:p.x,y:p.y,rot:p.rot});if(trail.length>12)trail.shift()}
  if(p.dead){record();mode='dead';delay=.65;flash=.3;burst(p.x+SIZE/2,p.y+SIZE/2,p.level.color,28);tone(180,.23,.05,'triangle',50)}
  if(p.win){record();mode='win';flash=.45;burst(p.x+SIZE/2,p.y+SIZE/2,p.level.color,30);tone(523,.22,.06,'triangle',784)}
 }
 const rr=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}};
 const text=(s,x,y,size=14,col='#e9f4ff',weight=600,align='left')=>{c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
 function background(l,cam,pulse=0){
  const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#07101f');bg.addColorStop(.6,'#142039');bg.addColorStop(1,'#080f1c');c.fillStyle=bg;c.fillRect(0,0,W,H);
  const halo=c.createRadialGradient(540,180,0,540,180,420);halo.addColorStop(0,l.alt+'42');halo.addColorStop(1,l.alt+'00');c.fillStyle=halo;c.fillRect(0,0,W,H);
  for(let layer=0;layer<3;layer++){
   const spacing=130-layer*24,shift=(cam*(.13+layer*.13))%spacing;
   c.fillStyle=['#131e35','#1a2a43','#25334f'][layer];
   for(let i=-1;i<10;i++){const x=i*spacing-shift,h=50+((i+Math.floor(cam*(.13+layer*.13)/spacing)+70)*73%155);c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x,FLOOR-h);c.lineTo(x+spacing*.43,FLOOR-h-36);c.lineTo(x+spacing*.78,FLOOR-h);c.lineTo(x+spacing*.78,FLOOR);c.closePath();c.fill()}
  }
  c.strokeStyle=l.color+'13';c.lineWidth=1;for(let y=80;y<FLOOR;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}for(let x=-(cam*.45%48);x<W;x+=48){c.beginPath();c.moveTo(x,64);c.lineTo(x,FLOOR);c.stroke()}
  c.fillStyle=l.color+'09';c.fillRect(0,64,W,FLOOR-64);if(pulse){c.fillStyle=l.color;c.globalAlpha=pulse*.055;c.fillRect(0,0,W,H);c.globalAlpha=1}
 }
 function floor(l,cam){
  const spans=[];let left=-300;for(const g of l.gaps){spans.push([left,g.x]);left=g.x+g.w}spans.push([left,l.end+500]);
  for(const [a,b] of spans){const x=Math.max(-20,a-cam),end=Math.min(W+20,b-cam);if(end<=x)continue;
   const gr=c.createLinearGradient(0,FLOOR,0,H);gr.addColorStop(0,'#293b54');gr.addColorStop(1,'#101a2a');c.fillStyle=gr;c.fillRect(x,FLOOR,end-x,H-FLOOR);c.fillStyle=l.color;c.fillRect(x,FLOOR,end-x,3);c.fillStyle=l.color+'35';c.fillRect(x,FLOOR+5,end-x,4);
   c.save();c.beginPath();c.rect(x,FLOOR+11,end-x,H-FLOOR);c.clip();c.strokeStyle='#839cb522';for(let k=Math.floor((x+cam)/34)*34-cam;k<end+100;k+=34){c.beginPath();c.moveTo(k,FLOOR+11);c.lineTo(k-64,H);c.stroke()}c.restore()
  }
 }
 function obstacle(o,l,cam){let x=o.x-cam;if(x+o.w<-20||x>W+20)return;const y=o.y;
  if(o.type==='spike'){
   c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x+o.w/2,y);c.lineTo(x+o.w,FLOOR);c.closePath();const gr=c.createLinearGradient(0,y,0,FLOOR);gr.addColorStop(0,'#fff1dc');gr.addColorStop(.25,l.color);gr.addColorStop(1,l.alt+'70');c.fillStyle=gr;c.fill();c.strokeStyle='#effcff';c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(x+o.w/2,y+7);c.lineTo(x+o.w*.7,FLOOR-4);c.lineTo(x+o.w*.3,FLOOR-4);c.closePath();c.strokeStyle='#111c39aa';c.stroke()
  }else if(o.type==='block'){
   rr(x,y,o.w,o.h,4,'#1a2944',l.color);rr(x+4,y+5,o.w-8,o.h-10,3,'#2b4160',l.color+'55');c.fillStyle=l.color;c.fillRect(x+3,y+2,o.w-6,3);for(let i=10;i<o.w-8;i+=13){c.fillStyle=l.alt+'90';c.fillRect(x+i,y+12,4,4)}
  }else{rr(x,FLOOR-8,o.w,8,4,'#ffd86e','#fff2c4');for(let j=0;j<3;j++) {c.beginPath();c.moveTo(x+6+j*9,FLOOR-13);c.lineTo(x+10+j*9,FLOOR-19);c.lineTo(x+14+j*9,FLOOR-13);c.strokeStyle='#ffd86e';c.lineWidth=1.5;c.stroke()}}
 }
 function cube(x,y,rot,l,alpha=1){
  c.save();c.globalAlpha=alpha;c.translate(x+SIZE/2,y+SIZE/2);c.rotate(rot);if(settings.anim){c.shadowColor=l.color;c.shadowBlur=12}
  rr(-SIZE/2,-SIZE/2,SIZE,SIZE,5,l.color,'#f1ffff');c.shadowBlur=0;rr(-10,-10,20,20,4,'#142438');c.strokeStyle=l.color;c.lineWidth=2;c.beginPath();c.moveTo(-7,4);c.lineTo(0,-5);c.lineTo(7,4);c.stroke();c.fillStyle='#f4ffff';c.fillRect(-6,6,12,2);c.restore()
 }
 function scene(l,cam,hero,cover=false){
  background(l,cam,settings.anim?Math.max(0,1-(hero.x/l.beat%1)*4):0);
  floor(l,cam);for(const o of l.objects)obstacle(o,l,cam);
  const fx=l.end-cam;if(fx>-30&&fx<W+30){c.strokeStyle=l.color;c.lineWidth=6;c.beginPath();c.ellipse(fx+12,FLOOR-60,16,64,0,0,Math.PI*2);c.stroke()}
  if(practice&&!cover&&checkpoint>0){const x=checkpoint-cam;if(x>0&&x<W){c.strokeStyle='#83f4ab';c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x,FLOOR-55);c.stroke();c.fillStyle='#83f4ab';c.fillRect(x,FLOOR-55,20,12)}}
  if(!cover){for(let i=0;i<trail.length;i++){const t=trail[i];cube(t.x-cam,t.y,t.rot,l,(i+1)/trail.length*.16)}}
  if(mode!=='dead'||cover)cube(hero.x-cam,hero.y,hero.rot,l);
  if(!cover)for(const a of particles){c.globalAlpha=clamp(a.life/.52,0,1);c.fillStyle=a.col;c.fillRect(a.x-cam,a.y,4,4);c.globalAlpha=1}
 }
 function button(x,y,w,h,label,active=false){rr(x,y,w,h,8,active?'#245064':'#18263a',active?'#67e6e5':'#41536f');text(label,x+w/2,y+h/2,14,active?'#d5ffff':'#d6e2f4',700,'center')}
 function draw(){
  c.save();const l=LEVELS[selected];
  if(preview){const x=l.beat*4+l.beat*2-85;scene(l,x-220,{x,y:FLOOR-108,rot:-.65},true);text('PULSE CIRCUIT',400,58,44,'#e8ffff',900,'center');text('RHYTHM PLATFORMER',400,103,13,l.color,800,'center');c.restore();return}
  if(mode==='select'){
   background(l,elapsed*14);text('PULSE CIRCUIT',44,48,39,'#effaff',900);text('RHYTHM / PLATFORMER',46,83,12,l.color,800);
   text('Wähle ein Level',46,123,18,'#d9e5f4',800);
   LEVELS.forEach((lv,i)=>{const x=42+i*242,y=150,st=stats()[i]||{},best=clamp(Number(st.best)||0,0,100);rr(x,y,232,164,12,'#142338ed',i===selected?lv.color:'#43516a');c.fillStyle=lv.color;c.fillRect(x+12,y+14,4,31);text('0'+(i+1)+' / '+lv.tag,x+23,y+19,11,lv.color,800);text(lv.name,x+23,y+42,21,'#eef6ff',800);text(lv.bpm+' BPM  ·  '+Math.round(lv.end/lv.speed)+' s',x+16,y+76,13,'#a9bad2');rr(x+16,y+100,200,7,3,'#304158');if(best)rr(x+16,y+100,2*best,7,3,lv.color);text('BESTE '+best+' %',x+16,y+126,12,lv.color,700);text(st.cleared?'GESCHAFFT ✓':'Versuche '+(Number(st.attempts)||0),x+16,y+145,11,'#a9bad2')});
   button(42,335,350,51,'SPIELEN  →',true);button(408,335,350,51,practice?'ÜBUNGSMODUS: AN':'ÜBUNGSMODUS: AUS',practice);
   text('Leertaste / ↑ / Tippen  ·  Halten für wiederholte Sprünge',400,413,14,'#c9d9ec',600,'center');text('P = Pause   ·   R = Neustart   ·   M = Musik',400,442,12,'#92a9c4',600,'center');
  }else{
   const cam=p.x-155;scene(l,cam,p);
   c.fillStyle='#07101deb';c.fillRect(0,0,W,58);text(l.name,20,17,16,'#eef8ff',800);text((practice?'ÜBUNG  ·  ':'')+'VERSUCH '+attempt,20,39,11,l.color,700);
   const progress=clamp(p.x/l.end,0,1);rr(252,23,300,9,4,'#293a51');if(progress>0)rr(252,23,300*progress,9,4,l.color);text(Math.floor(progress*100)+' %',565,27,13,'#eef8ff',800);
   button(650,12,59,34,muted?'TON AUS':'TON');button(716,12,68,34,mode==='pause'?'WEITER':'PAUSE');
   if(mode==='dead')text('NEUER VERSUCH',400,100,15,l.color,800,'center');
   if(mode==='pause'||mode==='win'){
    c.fillStyle='#060b16bd';c.fillRect(0,58,W,H-58);rr(205,125,390,255,16,'#122137','#4c627c');
    text(mode==='win'?(practice?'Übung beendet!':'Level geschafft!'):'Pause',400,170,30,'#effaff',900,'center');
    text(mode==='win'?'100 %  ·  '+attempt+' Versuche':'Fortschritt: '+Math.floor(progress*100)+' %',400,209,16,l.color,700,'center');
    button(235,245,330,43,mode==='win'?'NOCH EINMAL':'FORTSETZEN',true);button(235,304,330,43,'LEVELAUSWAHL')
   }
  }
  if(flash&&settings.anim){c.fillStyle=l.color;c.globalAlpha=flash*.1;c.fillRect(0,0,W,H);c.globalAlpha=1}c.restore()
 }
 function select(i){selected=clamp(i,0,LEVELS.length-1);checkpoint=0;attempt=0}
 function launch(){checkpoint=0;attempt=0;start();tone(330,.14,.04,'triangle',660)}
 function action(x,y){
  if(preview)return;
  if(mode==='select'){if(y>=150&&y<=314){select(Math.floor((x-42)/242));return}if(y>=335&&y<=386){if(x<400)launch();else practice=!practice}return}
  if(y<60&&x>=650){if(x<712)muted=!muted;else if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(mode==='pause'||mode==='win'){if(x>=235&&x<=565){if(y>=245&&y<=288){if(mode==='win')launch();else mode='run'}else if(y>=304&&y<=347){if(mode==='pause')record();mode='select';hold=false}}return}
  if(mode==='run'){hold=true;p.buffer=.10}
 }
 function key(k){
  if(preview)return;
  if(k==='KeyM'){muted=!muted;return}
  if(mode==='select'){if(k==='ArrowLeft')select(selected-1);if(k==='ArrowRight')select(selected+1);if(k==='KeyP')practice=!practice;if(k==='Enter'||k==='Space')launch();return}
  if(k==='KeyP'||k==='Escape'){if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(k==='KeyR'){if(mode!=='select'){if(mode==='run'||mode==='pause')record();start(practice?checkpoint:0)}return}
  if(mode==='win'&&k==='Enter'){mode='select';return}
  if(mode==='run'&&['Space','ArrowUp','KeyW'].includes(k))p.buffer=.1;
 }
 return {update,draw,click:action,key,dragEnd(){hold=false},dragCancel(){hold=false},leave(){if(mode==='run'||mode==='pause')record();hold=false;if(audio){audio.close().catch(()=>{});audio=null}},dbg:()=>({mode,p,selected,practice,attempt,checkpoint})};
}
root.PulseCircuit={create,LEVELS,fresh,step,STEP};
})(typeof window==='object'?window:globalThis);
