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
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,l.alt);g.addColorStop(1,'#10182b');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.075;c.fillStyle='#fff';const shift=((cam*.18)%108+108)%108;
  for(let x=-108-shift;x<W+108;x+=108)for(let y=-45;y<FLOOR;y+=108)c.fillRect(x+6,y+6,96,96);
  c.restore();if(pulse){c.fillStyle='#fff';c.globalAlpha=pulse*.025;c.fillRect(0,0,W,H);c.globalAlpha=1}
 }
 function floor(l,cam){
  let left=-400;const spans=[];for(const g of l.gaps){spans.push([left,g.x]);left=g.x+g.w}spans.push([left,l.end+600]);
  for(const [a,b] of spans){const x=Math.max(-10,a-cam),end=Math.min(W+10,b-cam);if(end<=x)continue;
   c.fillStyle='#111b30';c.fillRect(x,FLOOR,end-x,H-FLOOR);c.save();c.beginPath();c.rect(x,FLOOR,end-x,H-FLOOR);c.clip();
   c.strokeStyle='#ffffff12';c.lineWidth=1;for(let k=Math.floor((x+cam)/42)*42-cam;k<end+42;k+=42){c.beginPath();c.moveTo(k,FLOOR);c.lineTo(k,H);c.stroke()}
   for(let y=FLOOR+42;y<H;y+=42){c.beginPath();c.moveTo(x,y);c.lineTo(end,y);c.stroke()}c.restore();
   c.fillStyle='#f0f7ff';c.fillRect(x,FLOOR,end-x,2);c.fillStyle=l.color;c.fillRect(x,FLOOR+2,end-x,3)
  }
 }
 function obstacle(o,l,cam){
  const x=o.x-cam,y=o.y;if(x+o.w<-20||x>W+20)return;c.lineJoin='round';
  if(o.type==='spike'){
   c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x+o.w/2,y);c.lineTo(x+o.w,FLOOR);c.closePath();c.fillStyle='#111b30';c.fill();c.strokeStyle='#f4f8ff';c.lineWidth=1.7;c.stroke();
   c.beginPath();c.moveTo(x+o.w/2,y+9);c.lineTo(x+o.w-6,FLOOR-4);c.lineTo(x+6,FLOOR-4);c.closePath();c.fillStyle=l.color+'60';c.fill()
  }else if(o.type==='block'){
   c.fillStyle='#18253b';c.fillRect(x,y,o.w,o.h);c.strokeStyle='#edf6ff';c.lineWidth=1.6;c.strokeRect(x+.8,y+.8,o.w-1.6,o.h-1.6);
   c.fillStyle=l.color+'38';c.fillRect(x+5,y+5,o.w-10,o.h-10);c.strokeStyle=l.color+'90';c.lineWidth=1;c.strokeRect(x+5.5,y+5.5,o.w-11,o.h-11)
  }else{rr(x,FLOOR-7,o.w,7,3,'#ffe37a','#fff6c2');c.strokeStyle='#ffe37a';c.lineWidth=2;for(let j=0;j<2;j++){const a=x+7+j*12;c.beginPath();c.moveTo(a-4,FLOOR-12);c.lineTo(a,FLOOR-17);c.lineTo(a+4,FLOOR-12);c.stroke()}}
 }
 function cube(x,y,rot,l,alpha=1){c.save();c.globalAlpha=alpha;c.translate(x+SIZE/2,y+SIZE/2);c.rotate(rot);rr(-SIZE/2,-SIZE/2,SIZE,SIZE,2,l.color,'#f8ffff');rr(-10,-10,20,20,1,'#142034');c.fillStyle=l.color;c.fillRect(-7,-6,5,7);c.fillRect(2,-6,5,7);c.fillRect(-7,5,14,2);c.restore()}
 function scene(l,cam,hero,cover=false){
  background(l,cam,settings.anim?Math.max(0,1-(hero.x/l.beat%1)*4):0);
  floor(l,cam);for(const o of l.objects)obstacle(o,l,cam);
  const fx=l.end-cam;if(fx>-30&&fx<W+30){c.strokeStyle=l.color;c.lineWidth=6;c.beginPath();c.ellipse(fx+12,FLOOR-60,16,64,0,0,Math.PI*2);c.stroke()}
  if(practice&&!cover&&checkpoint>0){const x=checkpoint-cam;if(x>0&&x<W){c.strokeStyle='#83f4ab';c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x,FLOOR-55);c.stroke();c.fillStyle='#83f4ab';c.fillRect(x,FLOOR-55,20,12)}}
  if(!cover){for(let i=0;i<trail.length;i++){const t=trail[i];cube(t.x-cam,t.y,t.rot,l,(i+1)/trail.length*.16)}}
  if(mode!=='dead'||cover)cube(hero.x-cam,hero.y,hero.rot,l);
  if(!cover)for(const a of particles){c.globalAlpha=clamp(a.life/.52,0,1);c.fillStyle=a.col;c.fillRect(a.x-cam,a.y,4,4);c.globalAlpha=1}
 }
 function button(x,y,w,h,label,active=false,color='#d9f5ff',size=15){rr(x,y,w,h,9,active?color:'#142036',active?color:'#ffffff55');text(label,x+w/2,y+h/2,size,active?'#111b2d':'#edf4ff',800,'center')}
 function meter(x,y,w,progress,col){rr(x,y,w,9,4,'#ffffff22');if(progress>0)rr(x,y,Math.max(3,w*clamp(progress,0,1)),9,4,col)}
 function draw(){
  c.save();const l=LEVELS[selected];
  if(preview){const x=l.beat*6-85;scene(l,x-220,{x,y:FLOOR-108,rot:-.65},true);text('PULSE CIRCUIT',400,57,44,'#f4ffff',900,'center');text('RHYTHM PLATFORMER',400,102,13,l.color,800,'center');c.restore();return}
  if(mode==='select'||mode==='grid'){
   background(l,0);text('PULSE CIRCUIT',400,37,34,'#f6f8ff',900,'center');
   text(mode==='grid'?'Alle Level':'LEVEL '+(selected+1)+' / '+LEVELS.length,400,70,12,'#e7f1ff',700,'center');const all=stats();
   if(mode==='grid'){
    for(let i=0;i<LEVELS.length;i++){const lv=LEVELS[i],st=all[i],x=34+(i%3)*246,y=98+Math.floor(i/3)*77;
     rr(x,y,240,69,8,i===selected?'#26394f':'#142036dd',i===selected?lv.color:'#ffffff38');c.fillStyle=lv.color;c.fillRect(x+9,y+9,4,51);
     text(String(i+1).padStart(2,'0'),x+24,y+17,12,lv.color,800);text(lv.name,x+50,y+18,16,'#f5f8ff',800);text(lv.tag,x+24,y+40,10,'#d3dfef',700);text(st.best+' %',x+222,y+40,12,lv.color,800,'right');meter(x+24,y+53,198,st.best/100,lv.color)}
    button(275,418,250,43,'ZURÜCK');text(Object.values(all).filter(x=>x.cleared).length+' / '+LEVELS.length+' geschafft',35,440,12,'#e4edff',700)
   }else{
    const st=all[selected],palette={'EINFACH':'#a2f3ad','NORMAL':'#ffe18a','SCHWER':'#ffbe98','SEHR SCHWER':'#ff9db8','EXTREM':'#eab7ff'};
    rr(136,104,528,242,16,'#142036e8','#ffffff80');
    c.save();c.beginPath();c.roundRect(144,112,512,77,10);c.clip();const band=c.createLinearGradient(144,112,656,189);band.addColorStop(0,l.alt);band.addColorStop(1,'#17283e');c.fillStyle=band;c.fillRect(144,112,512,77);for(let i=0;i<8;i++){c.fillStyle='#ffffff0c';c.fillRect(153+i*65,119,57,57)}c.restore();
    text(l.name,400,149,34,'#ffffff',900,'center');text(l.tag,400,210,13,palette[l.tag],800,'center');text(l.bpm+' BPM   ·   '+Math.round(l.end/l.speed)+' Sek.',400,235,13,'#c8d7ea',600,'center');
    text('NORMALMODUS',164,269,11,'#cfdbec',800);text(st.best+' %',636,269,15,l.color,900,'right');meter(164,282,472,st.best/100,l.color);
    text(st.cleared?'✓ Geschafft':'Beste Leistung',164,311,12,st.cleared?'#a6f2ba':'#dce6f5',700);text(st.attempts+' Versuche',636,311,12,'#dce6f5',700,'right');
    button(34,187,70,70,'‹',false,'#fff',44);button(696,187,70,70,'›',false,'#fff',44);
    button(136,360,256,53,'SPIELEN  ▶',true,l.color);button(408,360,256,53,'ÜBUNGSMODUS');button(34,424,140,36,'ALLE LEVEL');button(626,424,140,36,muted?'TON AUS':'TON AN');
    for(let i=0;i<LEVELS.length;i++){c.fillStyle=i===selected?l.color:'#ffffff40';c.beginPath();c.arc(400+(i-(LEVELS.length-1)/2)*15,441,i===selected?4.5:3,0,Math.PI*2);c.fill()}
   }
  }else{
   const cam=p.x-155;scene(l,cam,p);const progress=clamp(p.x/l.end,0,1);
   text(l.name,18,18,15,'#ffffff',800);text((practice?'Übung · ':'')+'Versuch '+attempt,18,38,11,'#f0f5ff',700);meter(252,19,300,progress,'#e9faff');text(Math.floor(progress*100)+' %',565,23,13,'#ffffff',800);
   button(650,9,59,36,muted?'TON ×':'TON');button(716,9,68,36,mode==='pause'?'WEITER':'Ⅱ');if(mode==='dead')text('Versuch '+(attempt+1),400,94,20,'#ffffff',800,'center');
   if(mode==='pause'||mode==='win'){c.fillStyle='#070d1bbf';c.fillRect(0,0,W,H);rr(197,103,406,292,16,'#142036','#ffffff80');
    text(mode==='win'?(practice?'Übung beendet!':'Level geschafft!'):'Pause',400,145,29,'#ffffff',900,'center');text(Math.floor(progress*100)+' %  ·  '+attempt+' Versuche',400,181,15,l.color,700,'center');
    button(225,211,350,44,mode==='win'?'NOCH EINMAL':'FORTSETZEN',true,l.color);button(225,266,350,44,mode==='win'&&selected<LEVELS.length-1?'NÄCHSTES LEVEL':'NEUSTART');button(225,321,350,44,'LEVELAUSWAHL')}
  }c.restore()
 }
 function select(i){selected=(i+LEVELS.length)%LEVELS.length;checkpoint=0;attempt=0}
 function launch(){checkpoint=0;attempt=0;start();tone(330,.14,.04,'triangle',660)}
 function action(x,y){
  if(preview)return;
  if(mode==='grid'){if(y>=418&&y<=461&&x>=275&&x<=525){mode='select';return}if(x>=34&&x<772&&y>=98&&y<406){const i=Math.floor((y-98)/77)*3+Math.floor((x-34)/246);if(i<LEVELS.length){select(i);mode='select'}}return}
  if(mode==='select'){if(y>=187&&y<=257){if(x>=34&&x<=104)select(selected-1);else if(x>=696&&x<=766)select(selected+1)}
   if(y>=360&&y<=413){if(x>=136&&x<=392){practice=false;launch()}else if(x>=408&&x<=664){practice=true;launch()}}
   if(y>=424&&y<=460){if(x>=34&&x<=174)mode='grid';else if(x>=626&&x<=766)muted=!muted;else if(x>=310&&x<=490)select(clamp(Math.round((x-400)/15+(LEVELS.length-1)/2),0,LEVELS.length-1))}return}
  if(y<60&&x>=650){if(x<712)muted=!muted;else if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(mode==='pause'||mode==='win'){if(x>=225&&x<=575){if(y>=211&&y<=255){if(mode==='win')launch();else mode='run'}else if(y>=266&&y<=310){if(mode==='win'&&selected<LEVELS.length-1){select(selected+1);launch()}else{if(mode==='pause')record();start(practice?checkpoint:0)}}else if(y>=321&&y<=365){if(mode==='pause')record();mode='select';hold=false}}return}
  if(mode==='run'){hold=true;p.buffer=.10}
 }
 function key(k){
  if(preview)return;
  if(k==='KeyM'){muted=!muted;return}
  if(mode==='grid'){if(k==='Escape'||k==='Enter')mode='select';else if(k==='ArrowLeft')select(selected-1);else if(k==='ArrowRight')select(selected+1);else if(k==='ArrowUp')select(selected-3);else if(k==='ArrowDown')select(selected+3);return}
  if(mode==='select'){if(k==='ArrowLeft')select(selected-1);if(k==='ArrowRight')select(selected+1);if(k==='KeyP'){practice=true;launch()}if(k==='Enter'||k==='Space'){practice=false;launch()}if(k==='KeyL')mode='grid';return}
  if(k==='KeyP'||k==='Escape'){if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(k==='KeyR'){if(mode!=='select'&&mode!=='grid'){if(mode==='run'||mode==='pause')record();start(practice?checkpoint:0)}return}
  if(mode==='win'&&k==='Enter'){mode='select';return}
  if(mode==='run'&&['Space','ArrowUp','KeyW'].includes(k))p.buffer=.1;
 }
 return {update,draw,click:action,key,dragEnd(){hold=false},dragCancel(){hold=false},leave(){if(mode==='run'||mode==='pause')record();hold=false;if(audio){audio.close().catch(()=>{});audio=null}},dbg:()=>({mode,p,selected,practice,attempt,checkpoint})};
}
root.PulseCircuit={create,LEVELS,fresh,step,STEP};
})(typeof window==='object'?window:globalThis);
