/* ===== Sumo: Lava-Arena (bröckelnder Boden, Stampfen, Meteore) ===== */
const sumo=()=>{const G=Math.ceil(S.t/2),s=[0,0],RA=226,PR=26,cx=W/2,cy=240,ED=[0,56,117,173,226],NS=[1,8,12,16],BS=[0,1,9,21],TT=5.5,SR=100,SCD=2.4,AIR=.6,FALL=.12;
let p,w,out,ot=0,tl,mt,fxs=[],shake=0,tmM,ts={},ai={t:0,dx:0,dy:0},lastW=0;
const TAU=Math.PI*2,mixc=(a,b,f)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),h=(v,i)=>(v>>i)&255,r=i=>Math.round(h(x,i)+(h(y,i)-h(x,i))*f);return'rgb('+r(16)+','+r(8)+','+r(0)+')'};
const build=()=>{tl=[];for(let k=0;k<4;k++)for(let j=0;j<NS[k];j++){const a0=k?j*TAU/NS[k]+k*.2:0,a1=k?a0+TAU/NS[k]:TAU,rm=(ED[k]+ED[k+1])/2,am=(a0+a1)/2;tl.push({k,j,a0,a1,st:0,t:0,x:k?cx+Math.cos(am)*rm:cx,y:k?cy+Math.sin(am)*rm:cy})}};
const tileAt=(x,y)=>{const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r>=RA)return null;const k=r<ED[1]?0:r<ED[2]?1:r<ED[3]?2:3;if(!k)return tl[0];let a=(Math.atan2(dy,dx)-k*.2)%TAU;if(a<0)a+=TAU;return tl[BS[k]+Math.min(NS[k]-1,Math.floor(a/(TAU/NS[k])))]};
const safe=(x,y,m=.4)=>{const t=tileAt(x,y);return!!t&&(t.st==0||(t.st==1&&t.t>m))};
const rs=()=>{build();p=[{x:cx-110,y:cy,vx:0,vy:0,cd:1,sw:0,air:0,vt:0},{x:cx+110,y:cy,vx:0,vy:0,cd:1,sw:0,air:0,vt:0}];w=1.2;out=-1;mt=null;fxs=[];shake=0;tmM=rnd(3.5,5);ai.t=0};rs();
const ring=(x,y,r,col,d=.5)=>fxs.push({x,y,t:d,d,r,col});
const stomp=i=>{const q=p[i];if(w>0||out>=0||q.cd>0||q.air>0||over)return;q.air=AIR;q.cd=SCD;const sp=Math.hypot(q.vx,q.vy);if(sp>20){q.vx+=q.vx/sp*230;q.vy+=q.vy/sp*230}q.vt=0;snd(420,.14,'triangle');spark(q.x,q.y,'#e9c98a',8);ring(q.x,q.y,40,'#fff',.3)};
const boom=t=>{t.st=2;t.t=.45;mt=null;tmM=rnd(5,7.5);shake=Math.max(shake,15);ring(t.x,t.y,95,'#ff8a1f',.55);ring(t.x,t.y,45,'#fff',.3);snd(80,.4,'sawtooth');spark(t.x,t.y,'#ff9a2a',30);
p.forEach(q=>{const dx=q.x-t.x,dy=q.y-t.y,d=Math.hypot(dx,dy)||1;if(d<95){const f=380*(1-d/160);q.vx+=dx/d*f;q.vy+=dy/d*f}})};
const aiThink=(q,o,i)=>{const kd=LV([.3,.2,.13]),dirs=[];let ph=null;
for(let a=0;a<16;a++){const an=a*TAU/16,px=o.x+Math.cos(an)*62,py=o.y+Math.sin(an)*62;if(!safe(px,py,.15))dirs.push(an)}
let pa;if(dirs.length){const base=Math.atan2(o.y-cy,o.x-cx);pa=dirs.reduce((b,a)=>Math.abs(Math.atan2(Math.sin(a-base),Math.cos(a-base)))<Math.abs(Math.atan2(Math.sin(b-base),Math.cos(b-base)))?a:b,dirs[0])}else pa=Math.atan2(o.y-cy,o.x-cx);
const ux=Math.cos(pa),uy=Math.sin(pa),sx=o.x-ux*44,sy=o.y-uy*44;let tx,ty;
if(Math.hypot(q.x-sx,q.y-sy)>60){tx=sx;ty=sy}else{tx=o.x+ux*40;ty=o.y+uy*40}
const here=tileAt(q.x,q.y),bad=!here||here.st>1||(here.st==1&&here.t<.75);
let mx=tx-q.x,my=ty-q.y,l=Math.hypot(mx,my)||1;mx/=l;my/=l;
const la=safe(q.x+q.vx*.28+mx*30,q.y+q.vy*.28+my*30,.35),careful=DI()==0?Math.random()<.55:1;
if((bad||!la)&&careful){let best=null,bv=1e9;tl.forEach(t=>{if(t.st==0||(t.st==1&&t.t>1)){const d=Math.hypot(t.x-q.x,t.y-q.y)+(t.st==1?60:0)+(DI()?Math.hypot(t.x-o.x,t.y-o.y)*.25:0);if(d<bv&&!(t===here&&bad)){bv=d;best=t}}});
if(best){mx=best.x-q.x;my=best.y-q.y;l=Math.hypot(mx,my)||1;mx/=l;my/=l}}
if(DI()==0&&Math.sin(now()/450)>.7){mx*=-.4;my*=-.4}
ai.dx=mx;ai.dy=my;ai.t=kd;
if(q.cd<=0&&q.air<=0&&DI()>0&&(!la||(here&&here.st==1&&here.t<.5))&&Math.random()<LV([0,.6,.9]))stomp(i);else if(q.cd<=0&&q.air<=0&&DI()>0&&Math.hypot(o.x-q.x,o.y-q.y)<75&&Math.hypot(o.vx,o.vy)>200&&Math.random()<LV([0,.25,.45]))stomp(i)};
return{dbg:()=>({p,tl,out,w}),key(k){if(k=='Space'||k=='ShiftLeft'||k=='KeyE'){if(S.cpu||!ON||1)stomp(0)}else if(!S.cpu&&(k=='Enter'||k=='ShiftRight'||k=='Slash'||k=='Numpad0'))stomp(1);else if(S.cpu&&k=='Enter')stomp(0)},
dragStart(x,y,pl,id){ts[id]={t:now(),x,y}},dragEnd(x,y,pl,id){const u=ts[id];delete ts[id];if(u&&now()-u.t<260&&Math.hypot(x-u.x,y-u.y)<16)stomp(S.cpu?0:pl)},dragCancel(pl,id){delete ts[id]},
update(dt){if(w>0)w-=dt;shake*=Math.exp(-7*dt);
for(let i=0;i<2;i++){const q=p[i];if(q.cd>0)q.cd-=dt;if(q.air>0)q.air-=dt;
let dx=0,dy=0;const fall=out==i||out==2;
if(w<=0&&!fall){
if(i&&S.cpu){ai.t-=dt;if(ai.t<=0)aiThink(q,p[0],i);const k=LV([.5,.75,.92]);dx=ai.dx*k;dy=ai.dy*k}
else{const t=inp(i),a=kx(i),b=ky(i);if(a||b){const l=Math.hypot(a,b);dx=a/l;dy=b/l}else if(t&&t.d){dx=t.x-t.x0;dy=t.y-t.y0;const l=Math.hypot(dx,dy);if(l>10){const k=Math.min(1,l/60);dx=dx/l*k;dy=dy/l*k}else dx=dy=0}}}
q.vx+=dx*380*dt;q.vy+=dy*380*dt;const f=Math.exp(-2*dt);q.vx*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt}
const a=p[0],b=p[1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
if(d<PR*2&&d>0&&out<0&&!(a.air>0)&&!(b.air>0)){const nx=dx/d,ny=dy/d,ov=PR*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const j=-(2.15)*vr/2;a.vx-=j*nx;a.vy-=j*ny;b.vx+=j*nx;b.vy+=j*ny;snd(180,.06);spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',8);shake=Math.max(shake,Math.min(8,-vr/50))}}
if(w<=0){
tl.forEach(t=>{if(t.st==1){t.t-=dt;if(t.t<=0){t.st=2;t.t=.45;snd(140,.08,'sawtooth');spark(t.x,t.y,'#c9a76a',6)}}else if(t.st==2){t.t-=dt;if(t.t<=0)t.st=3}});
const fl=[];p.forEach((q,i)=>{if(out>=0)return;if(q.air>0){q.vt=0;return}const t=tileAt(q.x,q.y);if(t&&t.st==0){t.st=1;t.t=TT}if(!t||t.st>=2)q.vt+=dt;else q.vt=0;if(q.vt>FALL)fl.push(i)});
if(fl.length&&out<0){out=fl.length==2?(p[0].vt!=p[1].vt?(p[0].vt>p[1].vt?0:1):(Math.hypot(p[0].x-cx,p[0].y-cy)>Math.hypot(p[1].x-cx,p[1].y-cy)?0:1)):fl[0];ot=1.1;snd(200,.3,'sawtooth');const q=p[fl[0]];spark(q.x,q.y,'#ff7a1a',16)}
if(out<0){tmM-=dt;if(!mt&&tmM<=0){const live=tl.filter(t=>t.st<2);if(live.length>3){const q=p[Math.random()*2|0];let best=null,bv=1e9;for(let n=0;n<6;n++){const t=live[Math.random()*live.length|0],d=Math.hypot(t.x-q.x,t.y-q.y);if(d<bv){bv=d;best=t}}mt={t:best,e:1.5,e0:1.5};snd(520,.12,'square')}}
if(mt){mt.e-=dt;if(mt.e<=0)boom(mt.t)}}
else{ot-=dt;if(ot<=0){if(out==2)rs();else{const wn=1-out;s[wn]++;if(s[wn]>=G)fin(wn+1);else rs()}}}}
fxs=fxs.filter(f=>(f.t-=dt)>0)},
draw(){const T=now(),sh=S.anim?shake:0;c.save();bg('#2a1208','#14080a');c.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);
circ(cx+4,cy+10,RA+20,'#0007');
const g=c.createRadialGradient(cx,cy,10,cx,cy,RA+12);g.addColorStop(0,'#ffd24a');g.addColorStop(.45,'#ff7a1a');g.addColorStop(1,'#a3210a');circ(cx,cy,RA+12,g);
for(let i=0;i<9;i++){const a=T/1900*(i%2?1:-1)+i*2.1,r=40+(i*37)%130,x=cx+Math.cos(a)*r,y=cy+Math.sin(a*1.3)*r*.9;circ(x,y,16+8*Math.sin(T/600+i),'#ffe27a38')}
const pth=(t,ins)=>{c.beginPath();if(!t.k){c.arc(cx,cy,ED[1]-ins,0,TAU)}else{const r0=ED[t.k]+ins,r1=ED[t.k+1]-ins,da=ins/ED[t.k+1];c.arc(cx,cy,r1,t.a0+da,t.a1-da);c.arc(cx,cy,r0,t.a1-ins/Math.max(r0,1),t.a0+ins/Math.max(r0,1),true);c.closePath()}};
tl.forEach(t=>{if(t.st==3)return;const base=(t.k+t.j)%2?'#e4c283':'#ebcf92';c.save();
if(t.st==2){const f=t.t/.45;c.translate(t.x,t.y+(1-f)*14);c.scale(.55+.45*f,.55+.45*f);c.translate(-t.x,-t.y);c.globalAlpha=f}
else if(t.st==1){const f=1-Math.min(1,t.t/TT);if(f>.5)c.translate((Math.random()-.5)*2.4*f,(Math.random()-.5)*2.4*f)}
pth(t,1.5);c.fillStyle=t.st==2?'#c2410c':t.st==1?mixc('#ebcf92','#e0551e',Math.min(1,(1-t.t/TT)*1.15)):base;c.fill();
if(t.st<2){c.strokeStyle=t.st?'#7a2a0a':'#b8975a';c.lineWidth=1.5;c.stroke();if(t.st==1&&t.t<TT*.6){c.strokeStyle='#4a1a06';c.lineWidth=1.5;c.beginPath();c.moveTo(t.x-9,t.y-6);c.lineTo(t.x-1,t.y+1);c.lineTo(t.x+8,t.y-3);c.moveTo(t.x-1,t.y+1);c.lineTo(t.x+3,t.y+9);c.stroke()}}
c.restore()});
if(mt){const t=mt.t,f=mt.e/mt.e0,bl=.5+.5*Math.sin(T/70);c.save();pth(t,1.5);c.fillStyle='rgba(255,40,10,'+(.25+.35*bl)+')';c.fill();c.restore();c.strokeStyle='#ff4b1f';c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,16+f*50,0,TAU);c.stroke();c.beginPath();c.moveTo(t.x-18,t.y);c.lineTo(t.x+18,t.y);c.moveTo(t.x,t.y-18);c.lineTo(t.x,t.y+18);c.stroke();circ(t.x,t.y-f*f*260,12,'#ff9a2a');circ(t.x,t.y-f*f*260,6,'#fff3b0')}
c.strokeStyle='#a16207';c.lineWidth=12;c.beginPath();c.arc(cx,cy,RA+7,0,TAU);c.stroke();c.strokeStyle='#713f12';c.lineWidth=5;c.beginPath();c.arc(cx,cy,RA+14,0,TAU);c.stroke();
fxs.forEach(f=>{const u=1-f.t/f.d;c.globalAlpha=1-u;c.strokeStyle=f.col;c.lineWidth=6*(1-u)+2;c.beginPath();c.arc(f.x,f.y,f.r*u,0,TAU);c.stroke();c.globalAlpha=1});
p.forEach((q,i)=>{const fall=out==i||out==2,k=fall?Math.max(0,ot/1.1):1,lift=q.air>0?Math.sin((1-q.air/AIR)*Math.PI)*34:0,r=PR*k*(1+lift/120),yy=q.y-lift;
circ(q.x+4+lift*.3,q.y+7+lift*.2,PR*k*(1-lift/150),'#0005');
if(!fall&&q.cd<=0&&w<=0){c.strokeStyle=(i?R:B)+'88';c.lineWidth=3;c.beginPath();c.arc(q.x,q.y,PR+6+Math.sin(T/160)*1.5,0,TAU);c.stroke()}
else if(!fall&&q.cd>0){c.strokeStyle='#ffffff66';c.lineWidth=3;c.beginPath();c.arc(q.x,q.y,PR+6,-Math.PI/2,-Math.PI/2+TAU*(1-q.cd/SCD));c.stroke()}
circ(q.x,yy,r,'#f2c18d');c.strokeStyle=i?R:B;c.lineWidth=10*k;c.beginPath();c.arc(q.x,yy,r*.78,0,7);c.stroke();circ(q.x,yy-r*.12,r*.5,'#f2c18d');circ(q.x,yy-r*.6,r*.2,'#1f1308');circ(q.x-6*k,yy-r*.18,2.5*k,'#1f1308');circ(q.x+6*k,yy-r*.18,2.5*k,'#1f1308');
if(fall){c.globalAlpha=1-k;circ(q.x,yy,r*1.05,'#ff5a1f');c.globalAlpha=1}});
c.restore();
[0,1].forEach(i=>{const t=inp(i);if(t&&t.d){const jx=t.x-t.x0,jy=t.y-t.y0,l=Math.hypot(jx,jy)||1,k=Math.min(1,60/l);c.strokeStyle='#fff4';c.lineWidth=4;c.beginPath();c.arc(t.x0,t.y0,60,0,7);c.stroke();circ(t.x0+jx*k,t.y0+jy*k,22,i?R:B)}});
LS=[s[0],s[1]];ng();c.textAlign='center';[0,1].forEach(i=>{const x=i?W-70:70;rr(x-50,12,100,40,20,(i?R:B)+'dd');c.font='bold 28px system-ui';c.fillStyle='#fff';c.fillText(s[i],x,42)});c.font='12px system-ui';c.fillStyle='#ffd9b0cc';c.fillText('Erster mit '+G,70,68);c.fillText('Siegen',70,82);c.fillText('Erster mit '+G,W-70,68);c.fillText('Siegen',W-70,82);
[0,1].forEach(i=>{const q=p[i],x=i?W-134:14,y=H-34,f=q.cd>0?1-q.cd/SCD:1;rr(x,y,120,22,11,'#0008');rr(x+3,y+3,Math.max(0,114*f),16,8,q.cd>0?'#ffffff55':(i?R:B));c.font='bold 11px system-ui';c.fillStyle='#fff';c.fillText(q.cd>0?'lädt …':'SPRINGEN '+(i&&!S.cpu?'⏎':'␣'),x+60,y+15)});
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#fff';gl('#ff7a1a',24);c.fillText(Math.ceil(w*2.5),W/2,cy+28);ng();c.font='bold 14px system-ui';rr(W/2-235,H-30,470,22,11,'#000a');c.fillStyle='#ffd9b0';c.fillText('Bleib in Bewegung! Springen: Leertaste / Enter / antippen',W/2,H-14)}}}};
