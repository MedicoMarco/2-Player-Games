/* ===== Spinner War ===== */
const spinner=()=>{const G=Math.ceil(S.t/2),s=[0,0],cx=W/2,cy=262,RR_=26;let p,w,out,ot,rad,tm,pickups=[],spawnIn=2;
const rs=()=>{p=[{x:cx-110,y:cy,vx:0,vy:0,sp:1,a:0},{x:cx+110,y:cy,vx:0,vy:0,sp:1,a:0}];w=1.5;out=-1;ot=0;rad=200;tm=0;pickups=[];spawnIn=2;p.forEach(q=>{q.buff=null;q.buffTime=0})};rs();
return{update(dt){if(w>0)w-=dt;else{tm+=dt;rad=Math.max(125,200-tm*2.6);spawnIn-=dt;if(spawnIn<=0&&out<0){const a=rnd(0,Math.PI*2),r=rnd(25,rad-55);pickups.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,type:Math.floor(rnd(0,3)),life:7});spawnIn=rnd(4,6)}pickups.forEach(u=>u.life-=dt);pickups=pickups.filter(u=>u.life>0)}
for(let i=0;i<2;i++){const q=p[i],o=p[1-i];q.buffTime=Math.max(0,q.buffTime-dt);if(!q.buffTime)q.buff=null;for(const u of pickups)if(w<=0&&u.life>0&&Math.hypot(q.x-u.x,q.y-u.y)<RR_+14){q.buff=u.type;q.buffTime=4.5;u.life=0;spark(u.x,u.y,['#fbbf24','#a78bfa','#4ade80'][u.type],20);snd(880,.12)}let dx=0,dy=0;
if(w<=0&&out!=i){
if(i&&S.cpu){const k=LV([.55,.8,1]),d0=Math.hypot(q.x-cx,q.y-cy),d1=Math.hypot(o.x-q.x,o.y-q.y);
if(q.rest){if(q.sp>=LV([.8,.9,.95])||d1<95||d0>rad-60)q.rest=0}else if(q.sp<LV([.55,.5,.45])&&d1>130&&d0<rad-80&&!(pickups.some(u=>u.life>0&&Math.hypot(u.x-q.x,u.y-q.y)<110)))q.rest=1;
if(d0>rad-55){dx=cx-q.x;dy=cy-q.y}else if(q.rest){dx=dy=0}else if(q.buff===null&&pickups.some(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]))){const u=pickups.find(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]));dx=u.x-q.x;dy=u.y-q.y;q.pu=1}else if(q.sp<.3&&d1>150){dx=dy=0}else{const od=Math.hypot(o.x-cx,o.y-cy)||1;dx=o.x+(o.x-cx)/od*28-q.x;dy=o.y+(o.y-cy)/od*28-q.y}
const l=Math.hypot(dx,dy);if(l>1){const kk=q.pu?k*.7:k;dx=dx/l*kk;dy=dy/l*kk}else dx=dy=0;q.pu=0;if(DI()==0&&Math.sin(tm*1.7+1)>.7){dx*=-.4;dy*=-.4}}
else{dx=kx(i);dy=ky(i);for(const id in PT){const u=PT[id];if(!S.cpu&&(i?u.x0<400:u.x0>=400))continue;const jx=u.x-u.x0,jy=u.y-u.y0,jl=Math.hypot(jx,jy);if(jl>10){const k=Math.min(1,jl/60);dx+=jx/jl*k;dy+=jy/jl*k}}const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}}}
const mg=Math.hypot(dx,dy);q.sp=cl(q.sp+(mg<.15?.12:-.05*mg)*dt-.03*dt,0,1);
if(q.buff===2)q.sp=cl(q.sp+dt*.55,0,1);const ctl=(.4+.6*q.sp)*(q.buff===0?1.55:1);if(q.sp<.2&&w<=0){dx+=Math.sin(tm*9+i*3)*.7;dy+=Math.cos(tm*7+i)*.7}
q.vx+=dx*620*ctl*dt;q.vy+=dy*620*ctl*dt;const f=Math.exp(-1.7*dt);q.vx*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=(2+q.sp*14)*dt*(i?-1:1)}
const a=p[0],b=p[1],ex=b.x-a.x,ey=b.y-a.y,d=Math.hypot(ex,ey);
if(d<RR_*2&&d>0){const nx=ex/d,ny=ey/d,ov=RR_*2-d,ma=(1+a.sp*1.2)*(a.buff===1?2:1),mb=(1+b.sp*1.2)*(b.buff===1?2:1);a.x-=nx*ov*mb/(ma+mb);a.y-=ny*ov*mb/(ma+mb);b.x+=nx*ov*ma/(ma+mb);b.y+=ny*ov*ma/(ma+mb);const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
if(vr<0){const j=-2.1*vr/(1/ma+1/mb);a.vx-=j*nx/ma;a.vy-=j*ny/ma;b.vx+=j*nx/mb;b.vy+=j*ny/mb;const ls=Math.min(.12,-vr/3200);a.sp=Math.max(0,a.sp-ls*(.5+b.sp*.5));b.sp=Math.max(0,b.sp-ls*(.5+a.sp*.5));snd(200+b.sp*300,.06);spark((a.x+b.x)/2,(a.y+b.y)/2,'#67e8f9',10)}}
if(out<0){for(let i=0;i<2;i++)if(Math.hypot(p[i].x-cx,p[i].y-cy)>rad){out=i;ot=1.1;snd(200,.3,'sawtooth');break}}
else{ot-=dt;if(ot<=0){const wn=1-out;s[wn]++;if(s[wn]>=G)fin(wn+1);else rs()}}},
draw(){bg('#05060f','#0b1030');c.textAlign='center';const g=c.createRadialGradient(cx,cy,10,cx,cy,rad);g.addColorStop(0,'#1e2a5c');g.addColorStop(1,'#0f1738');
c.fillStyle='#0006';c.beginPath();c.arc(cx+6,cy+12,rad+8,0,7);c.fill();gl('#22d3ee',22);c.fillStyle=g;c.beginPath();c.arc(cx,cy,rad,0,7);c.fill();c.strokeStyle='#22d3ee';c.lineWidth=5;c.stroke();ng();
c.strokeStyle='#22d3ee33';c.lineWidth=2;for(let r=40;r<rad;r+=40){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}for(let k=0;k<8;k++){const a=k*Math.PI/4+tm*.1;c.beginPath();c.moveTo(cx+Math.cos(a)*20,cy+Math.sin(a)*20);c.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);c.stroke()}
pickups.filter(u=>u.life>0).forEach(u=>{const co=['#fbbf24','#a78bfa','#4ade80'][u.type];circ(u.x,u.y,18+Math.sin(tm*5)*2,co);c.font='bold 19px system-ui';c.fillStyle='#0b1030';c.fillText(['↯','◆','+'][u.type],u.x,u.y+7)});
p.forEach((q,i)=>{if(q.buff!==null){c.strokeStyle=['#fbbf24','#a78bfa','#4ade80'][q.buff];c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,34,-Math.PI/2,-Math.PI/2+Math.PI*2*q.buffTime/4.5);c.stroke()}const k=out==i?Math.max(0,ot/1.1):1,r=RR_*k,col=i?R:B;circ(q.x+4,q.y+8,r,'#0006');gl(col,14+q.sp*14);circ(q.x,q.y,r,col);ng();c.save();c.translate(q.x,q.y);c.rotate(q.a);c.strokeStyle='#e2e8f0';c.lineWidth=5*k;for(let n=0;n<6;n++){c.beginPath();c.arc(0,0,r*.92,n*1.047,n*1.047+.55);c.stroke()}c.restore();circ(q.x,q.y,r*.55,'#0f172a');circ(q.x,q.y,r*.3,col);circ(q.x-r*.12,q.y-r*.12,r*.1,'#fff9')});
[0,1].forEach(i=>{const x=i?560:40;rr(x,80,200,10,5,'#0008');rr(x,80,200*p[i].sp,10,5,i?R:B);c.font='11px system-ui';c.fillStyle='#fff9';c.textAlign='left';c.fillText(p[i].buff===null?'Spin':['Turbo','Panzer','Spin-Regeneration'][p[i].buff]+' · '+p[i].buffTime.toFixed(1)+' s',x,76);c.textAlign='center'});
for(const id in PT){const u=PT[id];c.strokeStyle='#ffffff55';c.lineWidth=3;c.beginPath();c.arc(u.x0,u.y0,50,0,7);c.stroke();const jx=u.x-u.x0,jy=u.y-u.y0,l=Math.hypot(jx,jy)||1,k=Math.min(1,50/l);circ(u.x0+jx*k,u.y0+jy*k,18,'#ffffff55')}
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#67e8f9';c.fillText(Math.ceil(w*2),cx,cy+28)}
hud(s[0],s[1],'Erster mit '+G+' Siegen · Stillstehen lädt Spin auf, Bewegen kostet Spin')}}};
