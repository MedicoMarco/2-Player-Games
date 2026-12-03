/* Super Bowling: independent ten-pin bowling simulation and original canvas art. */
(function(root){
'use strict';
const W=800,H=480,L=18.288,HALF=.525,BR=.108,PR=.084,DT=1/240;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rack=()=>Array.from({length:4},(_,row)=>Array.from({length:row+1},(_,i)=>({x:(i-row/2)*.292,z:L+row*.253,vx:0,vz:0,down:false,fall:0,dir:0,id:row*(row+1)/2+i}))).flat();
function frameDone(f,i){
 if(i<9)return f.length>=2||f[0]===10;
 return f.length>=2&&(f[0]+f[1]<10||f.length>=3);
}
function allowed(f,i){
 if(i<9)return f.length?10-f[0]:10;
 if(!f.length)return 10;if(f.length===1)return f[0]===10?10:10-f[0];
 if(f[0]===10)return f[1]===10?10:10-f[1];return 10;
}
function resetRack(f,i){
 if(!f.length)return true;
 if(i!==9)return false;
 return f.length===1&&f[0]===10||f.length===2&&(f[0]!==10&&f[0]+f[1]===10||f[0]===10&&f[1]===10)
}
function scores(frames){
 const totals=[];let total=0,known=true;
 for(let i=0;i<10;i++){
  const f=frames[i]||[];let v=null;
  if(frameDone(f,i)){
   if(i===9)v=f.reduce((a,b)=>a+b,0);
   else{
    const next=frames.slice(i+1).flat();
    if(f[0]===10){if(next.length>=2)v=10+next[0]+next[1]}
    else if(f[0]+f[1]===10){if(next.length)v=10+next[0]}
    else v=f[0]+f[1]
   }
  }
  if(v===null)known=false;else total+=v;
  totals.push(known?total:null);
 }
 return {totals,total:totals.filter(v=>v!==null).at(-1)||0};
}
function marks(f,i){
 const out=[];
 for(let j=0;j<f.length;j++){
  const n=f[j],prev=f[j-1],spare=j===1&&f[0]!==10&&prev+n===10||i===9&&j===2&&f[0]===10&&prev!==10&&prev+n===10;
  out.push(spare?'/':n===10?'X':n===0?'–':String(n))
 }
 return out;
}
function sim(pins,position,target,power,spin,manual=false){
 const speed=manual?5+7*power:7+power*5;
 return {pins:pins.map(p=>({...p,vx:0,vz:0,fall:0})),ball:{x:position,z:.12,vx:(target-position-(manual?0:spin*.18))/(L-.12)*speed,vz:speed,spin,gutter:false,active:true,angle:0},time:0,hit:false,settle:0,impact:0}
}
function collide(a,b,r,invA,invB,e,threshold){
 let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d>=r)return 0;
 if(d<1e-7){dx=.001;dz=.001;d=Math.hypot(dx,dz)}
 const nx=dx/d,nz=dz/d,overlap=r-d,inv=invA+invB;
 a.x-=nx*overlap*invA/inv;a.z-=nz*overlap*invA/inv;b.x+=nx*overlap*invB/inv;b.z+=nz*overlap*invB/inv;
 const v=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz;if(v>=0)return 0;
 const j=-(1+e)*v/inv;a.vx-=j*nx*invA;a.vz-=j*nz*invA;b.vx+=j*nx*invB;b.vz+=j*nz*invB;return j
}
function fall(p){if(!p.down){p.down=true;p.dir=Math.atan2(p.vx,p.vz)}}
function tick(s,dt=DT){
 s.time+=dt;const b=s.ball; s.impact=0;
 if(b.active){
  if(!b.gutter){
   const curve=clamp((b.z-8)/9,0,1);b.vx+=b.spin*curve*.74*dt;
   if(b.z<L-.25&&Math.abs(b.x)>HALF-BR*.55){b.gutter=true;b.x=Math.sign(b.x)*.67;b.vx=0}
  }
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.angle+=b.vz*dt/BR;
  if(b.z>L+2.2||b.z<-.5||s.time>5)b.active=false;
  if(!b.gutter)for(const p of s.pins){const j=collide(b,p,BR+PR,1/6.5,1/1.5,.43);if(j>2.5){fall(p);s.hit=true;s.impact=Math.max(s.impact,j)}}
 }
 for(const p of s.pins){
  p.x+=p.vx*dt;p.z+=p.vz*dt;
  const drag=Math.exp(-(p.down?5:4.5)*dt);p.vx*=drag;p.vz*=drag;
  if(p.down)p.fall=Math.min(1,p.fall+dt*4.8);
  if(!p.down&&Math.hypot(p.vx,p.vz)>4.2)fall(p);
  if(Math.abs(p.x)>.84||p.z>L+2.1||p.z<L-1.4)fall(p);
 }
 for(let i=0;i<s.pins.length;i++)for(let j=i+1;j<s.pins.length;j++){
  const a=s.pins[i],q=s.pins[j];const r=PR*2+((a.down||q.down) ? .025 : 0);
  const imp=collide(a,q,r,1/1.5,1/1.5,.45);
  if(imp>3.7){fall(a);fall(q);s.hit=true;s.impact=Math.max(s.impact,imp)}
 }
 if(!b.active){s.settle+=dt;if(s.settle>1.05||s.settle>.36&&s.pins.every(p=>Math.hypot(p.vx,p.vz)<.12))return true}
 return s.time>7;
}
function simulate(pins,x,t,p,h){const s=sim(pins,x,t,p,h);for(let i=0;i<1681;i++)if(tick(s))break;return {count:s.pins.filter(p=>p.down).length,pins:s.pins.filter(p=>!p.down)}}
// A backswing followed by a forward stroke. Release at the marked foul line.
const RELEASE_Y=224,RELEASE_HALF=17;
function swingProgress(points){
 const a=points[0];let turn=0;
 for(let i=1;i<points.length;i++)if(points[i].y>=points[turn].y)turn=i;
 return {turn,pull:points[turn].y-a.y,forward:points[turn].y-points.at(-1).y};
}
function swipeShot(points,position){
 if(points.length<3)return null;
 const {turn,pull,forward:dy}=swingProgress(points),a=points[turn],b=points.at(-1),duration=b.t-a.t;
 if(pull<20||dy<95||duration<.075||duration>1.5||b.t-points[0].t>3)return null;
 const speed=dy/Math.max(.09,duration);
 // Measured forward release heading; last half of the stroke matters more than the backswing.
 let mid=null;
 for(let i=turn+1;i<points.length;i++){const p=points[i-1],q=points[i],v=a.y-dy/2;if(p.y>=v&&q.y<=v&&p.y!==q.y){mid=p.x+(q.x-p.x)*(p.y-v)/(p.y-q.y);break}}
 if(mid===null)mid=(a.x+b.x)/2;
 const dx=b.x-a.x,bend=a.x+dx*.5-mid;
 const spin=clamp(bend/29,-.85,.85);
 const target=clamp(position+(.55*dx/dy+.45*(b.x-mid)/(dy/2))*1.35,-1.15,1.15);
 const releaseError=Math.abs(b.y-RELEASE_Y);
 const releaseQuality=clamp(1-Math.max(0,releaseError-5)/65,.25,1);
 const tempoQuality=clamp(1-Math.abs(speed-780)/780,.12,1);
 const power=clamp(pull/34,.35,1)*releaseQuality*tempoQuality;
 return {power,target,spin,releaseError,releaseQuality,tempoQuality,pull,speed};
}
const triangle=t=>1-Math.abs(2*((t%1+1)%1)-1);
const powerMeter=t=>.08+.92*triangle(t/1.35);
const directionMeter=t=>-.68*Math.cos(t*3.65);
function create(o){
 const {ctx:c,settings:S,preview=false}=o;
 const mode=preview?0:S.cpu,players=mode===2?1:2,frames=Array.from({length:players},()=>Array.from({length:10},()=>[])),ballColors=['#346ba6','#c36047'];
 let player=0,index=0,pins=rack(),phase='aim',position=0,target=.08,power=.76,spin=0,simu=null,acc=0,wait=0,lastCount=0,callout='',drag=null,clock=0,finished=false,impactCooldown=0,gesture=null,meterTime=0,notice='',shotInfo=null,keyboard=false,aimOffset=0,aimDrift=0,shotFeedback=null,approachDuration=1.8;
 const bot=()=>mode===1&&player===1;
 const active=()=>frames[player][index];
 function resetAim(){position=0;target=0;power=0;spin=0;phase='aim';wait=0;drag=null;gesture=null;simu=null;meterTime=0;notice='';shotInfo=null;keyboard=false;aimOffset=0;aimDrift=0;shotFeedback=null}
 function sound(f,d=.08,t='triangle'){if(!preview&&S.snd)o.sound?.(f,d,t)}
 function launch(manual=false){if(finished||!['aim','charge','release'].includes(phase))return;simu=sim(pins,position,target,power,spin,manual);shotInfo={speed:simu.ball.vz*3.6,target,spin,...(shotFeedback||{})};phase='roll';acc=0;drag=null;gesture=null;sound(145,.12,'sine')}
 function timing(){if(bot()||finished||gesture)return;if(phase==='aim'){keyboard=true;phase='charge';meterTime=0;aimOffset=position;spin=0;notice=''}else if(phase==='charge'){power=powerMeter(meterTime);phase='release';meterTime=0;aimDrift=directionMeter(0);sound(440,.05)}else if(phase==='release'){releaseKeyboard(false)}}
 function releaseKeyboard(late){target=clamp(aimOffset+aimDrift,-1.15,1.15);const releaseQuality=late?.35:clamp(1-Math.abs(meterTime-.9)/.95,.35,1);power*=releaseQuality;shotFeedback={releaseQuality,tempoQuality:power,method:'keyboard'};launch(true)}
 function keyboardAim(dt){const keys=o.keys?.()||{};const horizontal=Number(!!(keys.ArrowRight||keys.KeyD))-Number(!!(keys.ArrowLeft||keys.KeyA));aimOffset=clamp(aimOffset+horizontal*dt*.95,-.85,.85);const hook=Number(!!keys.KeyE)-Number(!!keys.KeyQ);spin=clamp(spin+hook*dt*1.1,-.85,.85);aimDrift=.26*Math.sin(meterTime*5.4)+.09*Math.sin(meterTime*10.1)-.68*Math.exp(-meterTime*7);if(meterTime>=approachDuration)releaseKeyboard(true)}

 function finishRoll(){
  const before=pins.length;lastCount=clamp(simu.pins.filter(p=>p.down).length,0,allowed(active(),index));
  const f=active();f.push(lastCount);const m=marks(f,index).at(-1);
  callout=m==='X'?'STRIKE!':m==='/'?'SPARE!':lastCount===0?'Kein Pin':lastCount+' / '+before+' Pins';
  pins=simu.pins.filter(p=>!p.down).map(p=>({...p,vx:0,vz:0,fall:0,down:false}));
  o.setScores?.(scores(frames[0]).total,players===2?scores(frames[1]).total:0);phase='result';wait=1.05;sound(m==='X'?784:m==='/'?659:330,.15)
 }
 function advance(){
  const f=active();
  if(frameDone(f,index)){
   if(player+1<players)player++;else{player=0;index++}
   if(index>=10){phase='finished';finished=true;const totals=frames.map(f=>scores(f).total);o.setScores?.(totals[0],totals[1]||0);if(!preview){if(players===1)o.soloEnd?.(totals[0],'10 Frames');else o.end?.(totals[0]===totals[1]?0:totals[0]>totals[1]?1:2)}return}
   pins=rack();
  }else if(resetRack(f,index))pins=rack();
  resetAim()
 }
 function ai(){
  // The computer chooses a line by testing physical shots, then adds a difficulty-dependent error.
  const d=S.d===3?1:clamp(S.d||0,0,2),candidates=[];
  for(let k=0;k<10+6*d;k++){
   const t=k===0?.11:k===1?-.11:k<pins.length+2?pins[k-2]?.x||0:-.40+(k-2)*.8/Math.max(1,8+6*d);
   const p=.73+.23*((k%3)/2),h=k%3===0?-.22:k%3===1?.22:0,x=clamp(t*.45,-.36,.36);
   const result=simulate(pins,x,clamp(t,-.45,.45),p,h);candidates.push({x,t,p,h,count:result.count})
  }
  candidates.sort((a,b)=>b.count-a.count);const q=candidates[Math.floor(Math.random()*Math.min(candidates.length,[6,3,1][d]))];
  const error=[.15,.07,.024][d];position=q.x;target=clamp(q.t+(Math.random()-.5)*error*2,-.52,.52);power=q.p;spin=q.h;launch()
 }
 function update(dt){
  clock+=dt;if(phase==='charge'||phase==='release')meterTime+=dt;impactCooldown=Math.max(0,impactCooldown-dt);if(preview)return;
  if(phase==='release')keyboardAim(Math.min(dt,.1));
  if(phase==='aim'&&bot()){wait+=dt;if(wait>.75)ai()}
  else if(phase==='roll'){acc+=Math.min(dt,.05);while(acc>=DT&&phase==='roll'){const done=tick(simu,DT);if(simu.impact>.36&&impactCooldown===0){sound(100+Math.min(300,simu.impact*55),.065,'triangle');impactCooldown=.07}acc-=DT;if(done)finishRoll()}}
  else if(phase==='result'){wait-=dt;if(wait<=0)advance()}
 }
 // Perspective mapping, lane center line and width are shared by all 3D-styled objects.
 function project(x,z){const depth=clamp(z/(L+2),-.05,1.16),q=1/(1+2.65*depth);return {x:400+x*440*q,y:382-220*(1-q)/(.726),s:q}}
 function rect(x,y,w,h,r,color,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
 function label(t,x,y,size=13,col='#f7f5ef',weight=600,align='left'){c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px system-ui,sans-serif';c.fillText(t,x,y)}
 function poly(points,col,stroke){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
 function strip(x1,x2,z1,z2,col){poly([project(x1,z1),project(x2,z1),project(x2,z2),project(x1,z2)],col)}
 function line(a,b,col,w=1){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function oval(x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,Math.PI*2);c.fillStyle=col;c.fill()}
 function lane(){
  const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#30404d');bg.addColorStop(.6,'#78858b');bg.addColorStop(1,'#263844');c.fillStyle=bg;c.fillRect(0,0,W,H);
  c.fillStyle='#283946';c.fillRect(0,82,W,64);c.fillStyle='#d6b891';c.fillRect(0,87,W,4);c.fillStyle='#536774';c.fillRect(0,142,W,7);
  for(let k=0;k<5;k++){const x=45+k*153;rect(x,97,100,34,4,'#192932','#667e89');label(k===2?'SUPER BOWLING':'LANE 0'+(k+1),x+50,114,10,'#dce6e3',800,'center')}
  strip(-1.1,1.1,0,L+2.1,'#45535a');
  strip(-.77,-HALF,0,L+2.1,'#202e37');strip(HALF,.77,0,L+2.1,'#202e37');
  strip(-.74,-.70,0,L+2.1,'#58656b');strip(.70,.74,0,L+2.1,'#58656b');
  for(let i=0;i<29;i++){const a=-HALF+i*2*HALF/29,b=-HALF+(i+1)*2*HALF/29;strip(a,b,0,L+1.4,['#d8ad72','#e4bd83','#dfb77d','#e8c18b','#d9ae76'][i%5]);line(project(a,0),project(a,L+1.4),'#ad7f4740',.7)}
  for(let i=0;i<29;i++){const x=-HALF+i*2*HALF/29;for(let j=0;j<5;j++){const z=j*4+(i%3)*1.1+.35;line(project(x,z),project(x+2*HALF/29,z),'#a77e4a55',.7)}}
  strip(-HALF,HALF,L+1.4,L+2.1,'#23343c');strip(-HALF,HALF,.06,.095,'#574b40');
  for(let i=-3;i<=3;i++){const x=i*.13,z=4.5+Math.abs(i)*.25,p=project(x,z);poly([{x:p.x,y:p.y-7},{x:p.x-3.5,y:p.y+3},{x:p.x+3.5,y:p.y+3}],'#8e6540')}
  for(let i=-3;i<=3;i++){const p=project(i*.13,1.5);oval(p.x,p.y,2.5,1.2,'#8c6848')}
  for(const p of rack()){const a=project(p.x,p.z);oval(a.x,a.y,5,1.6,'#ad875b80')}
 }
 function pin(p){
  if(Math.abs(p.x)>1.1||p.z>L+2.2)return;const a=project(p.x,p.z),h=137*a.s,w=42*a.s;
  oval(a.x,a.y+2,w*.7,w*.18,'#26333b60');
  c.save();c.translate(a.x,a.y);if(p.down){const dir=Math.sin(p.dir)||.6;c.rotate(dir*p.fall*1.35);c.scale(1,1-p.fall*.48)}
  const grad=c.createLinearGradient(-w/2,0,w/2,0);grad.addColorStop(0,'#c5cbd0');grad.addColorStop(.4,'#fffefa');grad.addColorStop(.72,'#f4f1e7');grad.addColorStop(1,'#aeb7bd');
  c.beginPath();c.moveTo(-w*.37,0);c.bezierCurveTo(-w*.60,-h*.20,-w*.48,-h*.42,-w*.24,-h*.57);c.bezierCurveTo(-w*.15,-h*.69,-w*.32,-h*.84,-w*.24,-h*.93);c.quadraticCurveTo(0,-h*1.08,w*.24,-h*.93);c.bezierCurveTo(w*.32,-h*.84,w*.15,-h*.69,w*.24,-h*.57);c.bezierCurveTo(w*.48,-h*.42,w*.60,-h*.20,w*.37,0);c.closePath();c.fillStyle=grad;c.fill();c.strokeStyle='#b1b4b5';c.lineWidth=.6;c.stroke();
  c.fillStyle='#b84038';c.fillRect(-w*.25,-h*.78,w*.50,h*.053);c.fillRect(-w*.23,-h*.68,w*.46,h*.046);c.restore()
 }
 function ball(b,col){
  const a=project(b.x,b.z),r=BR*440*a.s;oval(a.x,a.y+2,r*.92,r*.24,'#28323a55');const cy=a.y-r*.77,gr=c.createRadialGradient(a.x-r*.33,cy-r*.40,r*.05,a.x,cy,r);gr.addColorStop(0,'#b7d4e3');gr.addColorStop(.30,col);gr.addColorStop(1,'#172e48');oval(a.x,cy,r,r,gr);
  c.save();c.translate(a.x,cy);c.rotate((b.angle||0)*.65);for(const [x,y] of [[-.20,-.42],[.18,-.34],[-.03,.05]])oval(x*r,y*r,r*.12,r*.10,'#192c3d');c.restore()
 }
 function aimGuide(){
  // Only short alignment marks, never the predicted impact or full trajectory.
  if(phase==='aim'&&!gesture){line(project(position,.25),project(position,2.1),'#ffffff85',2)}
  if(gesture){const progress=swingProgress(gesture.points),ready=progress.pull>=20;rect(150,RELEASE_Y-RELEASE_HALF,500,RELEASE_HALF*2,5,ready?'#65cdb533':'#e9c27e22',ready?'#88d7bc':'#e9c27e');label(ready?'HIER LOSLASSEN':'ZUERST AUSHOLEN',400,RELEASE_Y-25,12,'#fff6df',850,'center')}
  if(gesture){const pts=gesture.points;if(pts.length>1){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.strokeStyle='#c8f2eb';c.lineWidth=3;c.stroke()}}
 }
 function scoreboard(){
  c.fillStyle='#192936';c.fillRect(0,0,W,86);label('SUPER BOWLING',15,16,15,'#f7f4eb',900);label('10 FRAMES',785,16,10,'#c9d6dc',800,'right');
  const x=118,w=60,rows=players===1?[0]:[0,1];
  rows.forEach((p,j)=>{
   const y=26+j*28,sc=scores(frames[p]);label(p===0?(players===1?'SOLO':'SPIELER 1'):mode===1?'COMPUTER':'SPIELER 2',12,y+13,10,p===player?'#fff':'#b7c5cc',800);
   for(let i=0;i<10;i++){const left=x+i*w,sel=p===player&&i===index&&!finished;rect(left,y,w-3,25,3,sel?'#4b677a':'#304452',sel?'#dce4e8':null);
    const m=marks(frames[p][i],i);label(String(i+1),left+5,y+6,8,'#a9bdca',700);label(m.join(' '),left+w-7,y+6,10,'#fff',800,'right');if(sc.totals[i]!==null)label(sc.totals[i],left+w/2,y+18,12,'#f8f4e9',800,'center')
   }
   label(String(sc.total),786,y+13,20,'#f8dfac',900,'right')
  });
  if(players===1)label('Bestleistung '+(o.best?.()||0),15,68,11,'#bccbd5',700)
 }
 function slider(x,y,w,labelText,value,color){
  label(labelText,x,y-9,11,'#b8c9d2',750);rect(x,y+4,w,7,3,'#475966');rect(x,y+4,Math.max(4,w*value),7,3,color);oval(x+w*value,y+7.5,6,6,'#f7f5ef')
 }
 function draw(){
  c.save();lane();const ps=simu?simu.pins:pins;
  const b=simu?simu.ball:{x:position,z:.12,angle:0};
  if(phase==='aim'&&!preview&&!bot())aimGuide();
  if(phase==='release'&&!preview&&!bot()){const tx=clamp(aimOffset+aimDrift,-.8,.8);const mark=project(tx,7);line({x:mark.x,y:mark.y-20},{x:mark.x,y:mark.y+20},'#e9c27e',2);oval(mark.x,mark.y,5,5,'#fff5d9')}
  const items=ps.map(p=>({z:p.z,kind:'pin',p}));if(b.active!==false&&!gesture)items.push({z:b.z,kind:'ball',p:b});items.sort((a,b)=>b.z-a.z);
  for(const it of items)it.kind==='pin'?pin(it.p):ball(it.p,ballColors[player]);
  if(gesture){const tip=gesture.points.at(-1),pull=swingProgress(gesture.points).pull,r=17;const gr=c.createRadialGradient(tip.x-6,tip.y-7,1,tip.x,tip.y,r);gr.addColorStop(0,'#b7d4e3');gr.addColorStop(.4,ballColors[player]);gr.addColorStop(1,'#172e48');oval(tip.x,tip.y,r,r,gr);oval(tip.x-4,tip.y-5,2.4,2.1,'#192c3d');oval(tip.x+4,tip.y-5,2.4,2.1,'#192c3d');rect(322,270,156,8,3,'#304452');rect(322,270,156*clamp(pull/34,0,1),8,3,'#88d7bc');label(pull>=20?'SCHWINGEN':'AUSHOLEN',400,289,11,'#fff6df',800,'center')}
  if(preview){rect(180,16,440,53,12,'#192936e8');label('SUPER BOWLING',400,42,31,'#fff7e6',900,'center');c.restore();return}
  scoreboard();
  if(phase==='result'){rect(279,151,242,51,9,'#20333ce9');label(callout,400,176,25,'#ffdf9e',900,'center')}
  rect(10,394,780,78,9,'#172b38','#455c69');
  if(phase==='aim'||phase==='charge'||phase==='release'){
   if(bot()){label('Computer bereitet den Wurf vor …',400,432,17,'#dce4e8',800,'center')}
   else{
    slider(28,424,145,'STARTPOSITION',(position+.38)/.76,'#8fb5d2');
    if(phase==='aim'){
     label('AUSHOLEN · SCHWINGEN · LOSLASSEN',205,414,12,'#f3dfb9',850);
     label('Kugel nach unten ziehen, dann nach oben schwingen.',205,436,11,'#dce4e8',600);
     label(notice||'Im markierten Feld loslassen. Kurve = Drall.',205,456,10,'#b8cbd6',600);
    }else{
     const charge=phase==='charge',v=charge?powerMeter(meterTime):clamp((aimOffset+aimDrift+.85)/1.7,0,1),x=205,w=365;
     label(charge?'1 · KRAFT TREFFEN':'2 · AKTIV ZIELEN UND LOSLASSEN',x,414,12,'#f3dfb9',800);
     rect(x,428,w,12,4,'#526575');
     if(charge)rect(x+w*.92,428,w*.08,12,3,'#87b8a0');else{if(pins.length===10)rect(x+w*.46,428,w*.08,12,3,'#87b8a0');for(const p of pins){const marker=x+w*clamp((p.x+.85)/1.7,0,1);rect(marker-1,421,2,5,1,'#e3cf9c')}rect(x,444,w*clamp(meterTime/approachDuration,0,1),3,1,'#e9c27e');rect(x+w*.45,444,w*.1,3,1,'#87b8a0')}
     rect(x+w*v-3,424,6,20,2,'#fff7e6');
     label(charge?'Hohe Kraft im grünen Bereich treffen':'←/→ zielen · Q/E Drall · goldene Pins · grünes Zeitfenster',x,457,10,'#b8cbd6',600);label('Abbrechen',594,409,10,'#d7e3e5',700,'right');
    }
    rect(610,405,165,51,8,'#304452','#526575');label(phase==='aim'?'TASTATUR':phase==='charge'?'KRAFT STOPP':'WURF AUSLÖSEN',692,421,12,'#f3dfb9',850,'center');
    label(phase==='release'?'Drall '+(spin>=0?'+':'')+Math.round(spin*100)+' % · SPACE':'Leertaste',692,443,10,'#dce4e8',650,'center');
   }
  }else{
   label(phase==='roll'?'Die Kugel rollt …':phase==='finished'?'Spiel beendet':callout,400,420,19,'#f5dfb9',800,'center');
   label(shotInfo&&phase!=='finished'?Math.round(shotInfo.speed)+' km/h · '+(Math.abs(shotInfo.spin)>.12?(shotInfo.spin>0?'Rechtsdrall':'Linksdrall'):'Gerader Wurf')+(shotInfo.releaseQuality!==undefined?' · Abwurf '+Math.round(shotInfo.releaseQuality*100)+' %':'')+' · Frame '+Math.min(index+1,10)+' / 10':'Frame '+Math.min(index+1,10)+' / 10',400,451,11,'#b8cbd6',600,'center');
  }
  c.restore()
 }
 function adjust(x){position=clamp((x-28)/145,0,1)*.76-.38}
 function cancelTiming(){if(phase==='charge'||phase==='release'){phase='aim';meterTime=0;keyboard=false;notice='';aimOffset=0;aimDrift=0;spin=0}}
 function click(x,y){if(bot()||finished)return;if((phase==='charge'||phase==='release')&&x>=532&&x<610&&y>=395&&y<=419){cancelTiming();return}if(y>=398&&y<=470&&x>=610&&phase==='aim'){notice='Für Tastaturwürfe Leertaste drücken.';return}}
 function dragStart(x,y,p,id){
  if(phase!=='aim'||bot()||gesture||finished)return;
  if(y>=401&&y<=452&&x>=20&&x<=185){drag={id};adjust(x);return}
  const a=project(position,.12);
  if(y>=292&&y<=390&&Math.abs(x-a.x)<=62){gesture={id,points:[{x,y,t:clock}]};notice='';}
 }
 function dragMove(x,y,p,id){if(phase!=='aim'||bot())return;if(drag?.id===id)adjust(x);if(gesture?.id===id){const pts=gesture.points,last=pts.at(-1);if(Math.hypot(x-last.x,y-last.y)>=2&&pts.length<240)pts.push({x,y,t:clock})}}
 function dragEnd(x,y,p,id){
  if(drag?.id===id)drag=null;
  if(!gesture||gesture.id!==id)return;
  const pts=gesture.points;gesture=null;
  if(phase!=='aim'||bot())return;
  pts.push({x,y,t:clock});
  const shot=swipeShot(pts,position);
  if(!shot){notice='Erst mind. 20 px ausholen, dann vorwärts schwingen.';return}
  ({power,target,spin}=shot);shotFeedback={releaseQuality:shot.releaseQuality,tempoQuality:shot.tempoQuality,method:'swing'};keyboard=false;launch(true);
 }
 function key(k){if(bot()||finished)return;
  if(k==='Escape'){cancelTiming();return}
  if(k==='Space'||k==='Enter'){timing();return}
  if(phase==='release'||gesture)return;
  if(phase!=='aim')return;
  if(k==='ArrowLeft'||k==='KeyA')position=clamp(position-.045,-.38,.38);
  else if(k==='ArrowRight'||k==='KeyD')position=clamp(position+.045,-.38,.38);
 }
 return {update,draw,click,key,dragStart,dragMove,dragEnd,dragCancel(p,id){if(drag?.id===id)drag=null;if(gesture?.id===id)gesture=null},who:()=>finished?9:player,inputPlayer:()=>player,dbg:()=>({frames,index,player,phase,pins,simu,lastCount,position,target,power,spin,meterTime,notice,shotInfo,keyboard,aimOffset,aimDrift})}
}
root.SuperBowling={create,rack,sim,tick,simulate,swipeShot,swingProgress,RELEASE_Y,RELEASE_HALF,powerMeter,directionMeter,scores,marks,frameDone,allowed,resetRack};
})(typeof window==='object'?window:globalThis);
