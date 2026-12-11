/* ===== Ice Slide ===== */
const ice=()=>{const LS=9000,PR=14,CPS=[0,2250,4500,6750];let sd=4242+(S.pl||0)*31;const rn=()=>(sd=sd*16807%2147483647)/2147483647,el=[];
for(let x=520;x<LS-380;x+=190+rn()*70){const r=rn();if(r<.4){if(rn()<.3)el.push({t:0,x,y:28,w:44,h:44},{t:0,x,y:146,w:44,h:44});else el.push({t:0,x,y:30+rn()*130,w:44,h:44})}else if(r<.6)el.push({t:1,x,y:30+rn()*100,w:70,h:90});else if(r<.8)el.push({t:2,x,y:30+rn()*80,w:170,h:110});else el.push({t:3,x,y:40+rn()*120,w:60,h:44})}
const P=[0,1].map(()=>({x:80,y:120,vx:0,vy:0,fl:0,cp:0,bt:0}));let w=3.2;
/* Bot: wählt eine freie Bahn (y) vor sich, meidet Eisblöcke/Löcher mit Sicherheitsabstand, Schnee nur im Notfall, Boost-Pads gern */
/* Neustart nach dem Sturz: nie mitten in ein Eisloch oder in einen Block setzen (sonst Endlos-Sturz) */
const safeSpot=x0=>{for(let dx=0;dx<600;dx+=20)for(const y of [120,80,160,50,190,100,140]){const x=x0+dx;
if(!el.some(e=>(e.t==0||e.t==1)&&x+PR+12>e.x&&x-PR-12<e.x+e.w&&y+PR+12>e.y&&y-PR-12<e.y+e.h))return[x,y]}return[x0,120]};
const aiY=p=>{const look=260+Math.max(0,p.vx)*.9;let best=120,bc=1e18;
for(let y=40;y<=202;y+=6){let c0=Math.abs(y-p.y)*.25;
for(const e of el){if(e.x+e.w<p.x-PR-4||e.x>p.x+look)continue;const dx=Math.max(0,e.x-p.x),f=1/Math.pow(1+dx/150,2),m=e.t==1?-6+6*f:PR+6+8*f;
if(y+m>e.y&&y-m<e.y+e.h){if(e.t==0||e.t==1)c0+=1e5*f;else if(e.t==2)c0+=60*f;else c0-=25*f}}
if(y<22+PR+6||y>218-PR-6)c0+=40;if(c0<bc){bc=c0;best=y}}
return best};
const lane=i=>{const p=P[i],cx=p.x-250;c.save();c.translate(0,i*240);c.beginPath();c.rect(0,0,W,240);c.clip();
const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#dbeafe');g.addColorStop(1,'#bfdbfe');c.fillStyle=g;c.fillRect(0,0,W,240);
c.strokeStyle='#ffffff99';c.lineWidth=2;for(let k=-1;k<14;k++){const x=k*70-((cx%70)+70)%70;c.beginPath();c.moveTo(x,22);c.lineTo(x+30,218);c.stroke()}
c.fillStyle='#f8fafc';c.fillRect(0,0,W,22);c.fillRect(0,218,W,22);c.fillStyle='#93c5fd';c.fillRect(0,22,W,3);c.fillRect(0,215,W,3);
for(let k=1;k<4;k++){const x=CPS[k]-cx;if(x>-30&&x<W+30){c.fillStyle='#64748b';c.fillRect(x,22,3,40);rr(x+3,24,24,14,3,p.cp>=k?'#22c55e':'#f59e0b')}}
const fx=LS-cx;if(fx<W+40)for(let r=0;r<10;r++)for(let k=0;k<2;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx+k*14,22+r*19.6,14,20)}
el.forEach(e=>{const x=e.x-cx;if(x<-200||x>W+50)return;
if(e.t==0){rr(x,e.y,e.w,e.h,8,'#7dd3fc');rr(x+4,e.y+4,e.w-8,12,4,'#e0f2fe');c.strokeStyle='#38bdf8';c.lineWidth=2;c.beginPath();c.roundRect(x,e.y,e.w,e.h,8);c.stroke()}
else if(e.t==1){c.fillStyle='#1e3a8a';c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,7);c.fill();c.strokeStyle='#60a5fa';c.lineWidth=2;c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2-8+Math.sin(now()/300)*3,e.h/2-8,0,0,7);c.stroke()}
else if(e.t==2){rr(x,e.y,e.w,e.h,45,'#f8fafce6');for(let k=0;k<8;k++)circ(x+20+(k*37)%(e.w-30),e.y+18+(k*29)%(e.h-30),3,'#cbd5e1')}
else{rr(x,e.y,e.w,e.h,10,'#fb923c');c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('»»',x+e.w/2,e.y+e.h/2+9)}});
for(let k=0;k<22;k++)circ((((k*113-cx*.4-now()*.02*(1+k%3))%W)+W)%W,(k*57+now()*.05*(1+k%2))%240,2,'#fff');
const sx=p.x-cx,k=p.fl>0?Math.max(0,p.fl/.9):1;
if(p.bt>0){c.strokeStyle='#fb923c';c.lineWidth=3;for(let j=-1;j<2;j++){c.beginPath();c.moveTo(sx-20,p.y+j*8);c.lineTo(sx-60,p.y+j*8);c.stroke()}}
c.save();c.translate(sx,p.y);c.scale(k,k);c.rotate(p.fl>0?(.9-p.fl)*6:0);c.fillStyle='#0003';c.beginPath();c.ellipse(3,6,PR,PR*.55,0,0,7);c.fill();circ(0,0,PR,i?R:B);circ(3,2,PR*.62,'#fff');circ(5,-4,3,'#111');circ(6,-5,1,'#fff');c.fillStyle='#fb923c';c.beginPath();c.moveTo(PR-2,0);c.lineTo(PR+7,3);c.lineTo(PR-2,6);c.fill();c.restore();
c.font='bold 16px system-ui';c.textAlign='left';c.fillStyle=i?R:B;c.fillText(i?n2():n1,12,40);c.fillStyle='#1e3a8a';c.fillText(Math.round(Math.hypot(p.vx,p.vy)/3.3)+' km/h',12,236);c.textAlign='center';c.restore()};
return{update(dt){if(w>0){w-=dt;return}
P.forEach((p,i)=>{if(p.fl>0){if(p.fl>.89&&i){p.ff=(p.ff||0)+1;p.fx=p.x}p.fl-=dt;if(p.fl<=0){let sx=CPS[p.cp]+80;if(i&&S.cpu&&(p.ff||0)>=3){sx=Math.max(sx,p.fx+110);p.ff=0}/* Bot hängt an einer Stelle fest: ein Stück hinter die Gefahr setzen */const q=safeSpot(sx);p.x=q[0];p.y=q[1];p.vx=p.vy=0}return}
let ix=0,iy=0;
if(i&&S.cpu){const q=LV([.6,.85,1]);ix=p.vx<310*q*Math.max(.3,1-.22*(p.ff||0))?1:0;const ty=aiY(p);iy=cl((ty+Math.sin(now()/500)*LV([14,6,0])-p.y)*.045-p.vy*.02,-1,1);
/* Zu knapp zum Ausweichen? Dann rechtzeitig bremsen statt ins Loch/gegen den Block zu rutschen */
let bd=null;for(const e of el){if((e.t!=0&&e.t!=1)||e.x+e.w<p.x||e.x-p.x>420)continue;if(p.y>e.y-PR-6&&p.y<e.y+e.h+PR+6)bd=bd==null?e.x-p.x:Math.min(bd,e.x-p.x)}
if(bd!=null&&p.vx>70){const t=Math.max(.05,(bd-PR)/p.vx),reach=150*t*t+Math.abs(p.vy)*t*.3;if(Math.abs(ty-p.y)>reach*.85)ix=-1}}
else{ix=kx(i);iy=ky(i);for(const id in PT){const o=PT[id];if(!S.cpu&&(o.y0>=240?1:0)!=i)continue;const dx=o.x-o.x0,dy=o.y-o.y0,l=Math.hypot(dx,dy);if(l>10){const k=Math.min(1,l/55);ix+=dx/l*k;iy+=dy/l*k}}ix=cl(ix,-1,1);iy=cl(iy,-1,1)}
let fr=.9;for(const e of el)if(e.t==2&&p.x>e.x-PR&&p.x<e.x+e.w+PR&&p.y>e.y-PR&&p.y<e.y+e.h+PR)fr=4.2;
p.vx+=ix*(ix>0?300:450)*dt;p.vy+=iy*300*dt;const f=Math.exp(-fr*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.y<22+PR){p.y=22+PR;p.vy=Math.abs(p.vy)*.5}if(p.y>218-PR){p.y=218-PR;p.vy=-Math.abs(p.vy)*.5}if(p.x<PR){p.x=PR;p.vx=0}
for(const e of el){if(Math.abs(e.x-p.x)>200)continue;
if(e.t==0){const cx=cl(p.x,e.x,e.x+e.w),cy=cl(p.y,e.y,e.y+e.h),dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy);if(d<PR){const nx=d?dx/d:-1,ny=d?dy/d:0;p.x=cx+nx*PR;p.y=cy+ny*PR;const vr=p.vx*nx+p.vy*ny;if(vr<0){p.vx-=1.5*vr*nx;p.vy-=1.5*vr*ny;snd(220,.05)}}}
else if(e.t==1){if(p.x>e.x+10&&p.x<e.x+e.w-10&&p.y>e.y+10&&p.y<e.y+e.h-10){p.fl=.9;snd(120,.4,'sawtooth')}}
else if(e.t==3&&p.x>e.x&&p.x<e.x+e.w&&p.y>e.y&&p.y<e.y+e.h&&!(p.bt>0)){p.vx+=350;p.bt=.5;snd(900,.1)}}
if(p.bt>0)p.bt-=dt;while(p.cp<3&&p.x>CPS[p.cp+1]){p.cp++;p.ff=0;snd(700,.08)}
if(p.x>=LS&&!over)fin(i+1)})},
draw(){lane(0);lane(1);c.fillStyle='#1e293b';c.fillRect(0,238,W,4);
if(w>0){c.font='bold 90px system-ui';c.fillStyle='#fff';gl('#1e3a8a',14);c.fillText(Math.ceil(w),W/2,H/2+30);ng()}
hud(Math.round(P[0].x/LS*100)+'%',Math.round(P[1].x/LS*100)+'%','Eisbahn · Checkpoints bei 25 / 50 / 75 %')}}};
