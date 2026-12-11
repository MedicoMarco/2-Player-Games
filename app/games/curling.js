/* ===== Ice Curling ===== */
const curling=()=>{const RB=14,DEC=35,HX=640,HY=280,HR=110,HOG=300,nm=i=>i?n2():n1;
let st=[],turn=0,thrown=0,ph=0,ang=0,pwr=.5,dr=0,pt=now(),ai=null,rw=[0,0],rd=0,first=0,msg='',mt=0,rtm=0;
const rs=()=>{st=[];thrown=0;turn=first;ph=0;ang=0;pwr=.5;dr=0;ai=null;pt=now()};rs();
const dist=s=>Math.hypot(s.x-HX,s.y-HY),inHouse=()=>st.filter(s=>!s.out&&dist(s)<HR+RB).sort((a,b)=>dist(a)-dist(b));
const shoot=()=>{if(ph!=0)return;const v=70+pwr*230;st.push({x:90,y:280,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,own:turn,out:0});thrown++;ph=1;snd(300,.06)};
const settle=()=>{st.forEach(s=>{if(!s.out&&s.x<HOG)s.out=1});if(thrown<8){turn=(first+thrown)%2;ph=0;ai=null;pt=now();dr=0;ang=0;pwr=.5}
else{const h=inHouse();if(!h.length){msg='Kein Stein im Haus \u2013 kein Punkt';first=1-first}else{const w=h[0].own;rw[w]++;first=1-w;msg=nm(w)+' gewinnt den Durchgang'}rd++;ph=2;rtm=2.6;mt=2.6}};
const aiShot=()=>{const e=LV([.1,.05,.022]),pe=LV([.22,.12,.055]),h=inHouse(),opp=h.length&&h[0].own==0?h[0]:null;let tx=HX,ty=HY;const takeout=opp&&DI()>0&&Math.random()<(DI()==2?.55:.3);if(takeout){tx=opp.x;ty=opp.y}
const d=Math.hypot(tx-90,ty-280);let v=takeout?Math.min(300,Math.sqrt(2*DEC*d)+110):Math.sqrt(2*DEC*d);v*=1+rnd(-pe,pe);return{a:cl(Math.atan2(ty-280,tx-90)+rnd(-e,e),-.6,.6),p:cl((v-70)/230,.05,1),t:1+rnd(0,.6)}};
return{first(f){first=f;turn=f},who(){return turn},key(k){if(ph!=0||(S.cpu&&turn==1))return;if(k=='Space'||k=='Enter'){if(S.cpu||k==(turn?'Enter':'Space'))shoot()}},
update(dt){mt-=dt;
if(ph==0){if(S.cpu&&turn==1){if(!ai)ai=aiShot();ai.t-=dt;ang+=(ai.a-ang)*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
ang=cl(ang+ky(turn)*.9*dt,-.6,.6);pwr=cl(pwr+kx(turn)*.6*dt,.05,1);
if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=cl(Math.atan2(py,Math.max(px,1)),-.6,.6);pwr=cl(l/160,.05,1)}}else if(dr){dr=0;shoot()}return}
if(ph==1){const live=st.filter(s=>!s.out);for(let k=0;k<3;k++){const h=dt/3;for(const s of live){s.x+=s.vx*h;s.y+=s.vy*h}
for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],b=live[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*RB&&d>0){const nx=dx/d,ny=dy/d,ov=2*RB-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const q=-1.95*vr/2;a.vx-=q*nx;a.vy-=q*ny;b.vx+=q*nx;b.vy+=q*ny;snd(300+Math.min(300,-vr),.04);spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',5)}}}
for(const s of live){const sp=Math.hypot(s.vx,s.vy);if(sp>0){const n=Math.max(0,sp-DEC*h);if(n<4){s.vx=s.vy=0}else{s.vx*=n/sp;s.vy*=n/sp}}if(s.x>766||s.x<30||s.y<124||s.y>436){s.out=1;snd(200,.08)}}}
if(st.filter(s=>!s.out).every(s=>s.vx==0&&s.vy==0))settle();return}
rtm-=dt;if(rtm<=0){if(rw[0]>=2||rw[1]>=2||rd>=3)fin(rw[0]>rw[1]?1:rw[0]<rw[1]?2:0);else rs()}},
draw(){bg('#0a1626','#12233a');c.textAlign='center';const g=c.createLinearGradient(0,110,0,450);g.addColorStop(0,'#eaf6ff');g.addColorStop(1,'#cfe6f8');c.fillStyle=g;c.beginPath();c.roundRect(40,110,740,340,18);c.fill();
for(let k=0;k<140;k++)circ(60+(k*97)%700,120+(k*53)%320,1.2,'#ffffffcc');c.strokeStyle='#94a3b8';c.lineWidth=3;c.beginPath();c.roundRect(40,110,740,340,18);c.stroke();
c.strokeStyle='#ef444499';c.lineWidth=6;c.beginPath();c.moveTo(HOG,114);c.lineTo(HOG,446);c.stroke();c.strokeStyle='#64748b66';c.lineWidth=2;c.beginPath();c.moveTo(60,280);c.lineTo(770,280);c.moveTo(HX,114);c.lineTo(HX,446);c.stroke();
[[HR,'#3b82f6'],[HR*.72,'#f8fafc'],[HR*.45,'#ef4444'],[HR*.16,'#f8fafc']].forEach(a=>circ(HX,HY,a[0],a[1]));circ(90,280,18,'#94a3b855');
st.forEach(s=>{if(s.out)return;const sp=Math.hypot(s.vx,s.vy);if(sp>5){c.strokeStyle='#ffffff99';c.lineWidth=RB*1.4;c.lineCap='round';c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.08,s.y-s.vy*.08);c.stroke()}
circ(s.x+3,s.y+5,RB,'#0004');const g2=c.createRadialGradient(s.x-4,s.y-4,2,s.x,s.y,RB);g2.addColorStop(0,'#e5e7eb');g2.addColorStop(1,'#6b7280');c.fillStyle=g2;c.beginPath();c.arc(s.x,s.y,RB,0,7);c.fill();circ(s.x,s.y,RB*.55,s.own?R:B);circ(s.x-2,s.y-2,RB*.2,'#ffffff99')});
if(ph!=1){const h=inHouse();if(h.length){const s=h[0];c.setLineDash([5,5]);c.strokeStyle='#0f172a88';c.lineWidth=2;c.beginPath();c.moveTo(HX,HY);c.lineTo(s.x,s.y);c.stroke();c.setLineDash([]);c.font='bold 13px system-ui';c.fillStyle='#0f172a';c.fillText(Math.round(dist(s)*.9)+' cm',(HX+s.x)/2,(HY+s.y)/2-6)}}
if(ph==0){circ(90,280,RB,turn?R:B);{const L=26+pwr*54,ca=Math.cos(ang),sa=Math.sin(ang),x0=90+ca*(RB+4),y0=280+sa*(RB+4),x1=90+ca*(RB+4+L),y1=280+sa*(RB+4+L),hl=10;c.strokeStyle='#0f172a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.moveTo(x1,y1);c.lineTo(x1-Math.cos(ang-.5)*hl,y1-Math.sin(ang-.5)*hl);c.moveTo(x1,y1);c.lineTo(x1-Math.cos(ang+.5)*hl,y1-Math.sin(ang+.5)*hl);c.stroke();c.lineCap='butt'}rr(300,462,200,8,4,'#0008');rr(300,462,200*pwr,8,4,pwr>.8?'#ef4444':'#22c55e')}
const used=[0,1].map(i=>st.filter(s=>s.own==i).length);[0,1].forEach(i=>{for(let k=0;k<4;k++){const x=i?740-k*26:60+k*26;c.strokeStyle=i?R:B;c.lineWidth=3;c.beginPath();c.arc(x,92,9,0,7);if(k>=used[i]){c.fillStyle=i?R:B;c.fill()}else c.stroke()}});
if(mt>0&&msg){c.font='bold 28px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,W/2,98);ng()}
hud(rw[0],rw[1],'Durchgang '+Math.min(rd+1,3)+'/3 \u00b7 '+nm(turn)+' wirft \u00b7 n\u00e4chster Stein am Zentrum gewinnt')}}};
