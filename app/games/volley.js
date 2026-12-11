/* ===== Volleyball ===== */
const volley=(target=S.t,remote=false)=>{const G=target,FL=410,RB=18,RP=46,GR=1500,BG=1050,NX=400,NT=260,JY=300,s=[0,0];let b,p,w,sv=0,ht=0;
const rs=sd=>{b={x:sd?600:200,y:170,vx:0,vy:0,a:0};p=[{x:200,y:FL,vx:0,vy:0},{x:600,y:FL,vx:0,vy:0}];w=.9;sv=sd};rs(0);
const pred=()=>{let x=b.x,y=b.y,vx=b.vx,vy=b.vy;for(let i=0;i<150;i++){vy+=BG*.02;x+=vx*.02;y+=vy*.02;if(x<RB||x>W-RB)vx*=-1;if(y>FL-80)return x}return x};
const hit=(cx,cy,r,ux,uy,e)=>{const dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy)||.01,m=r+RB;if(d>=m)return 0;const nx=dx/d,ny=dy/d;b.x=cx+nx*m;b.y=cy+ny*m;const vr=(b.vx-ux)*nx+(b.vy-uy)*ny;if(vr<0){b.vx-=(1+e)*vr*nx;b.vy-=(1+e)*vr*ny}return 1};
/* Touch: Finger in der eigenen Hälfte ziehen = dorthin laufen (unterer Bereich), Finger im oberen Bereich = springen. Ein Finger reicht, zwei gehen auch. */
const tz=i=>{let tx=null,ty=-1,j=0,jx=null;for(const id in PT){const q=PT[id];if(i?q.x<400:q.x>=400)continue;if(q.y<JY){j=1;jx=q.x}else if(q.y>ty){ty=q.y;tx=q.x}}return[tx==null?jx:tx,j]};
return{netSnapshot(){return [b.x,b.y,b.vx,b.vy,b.a,p[0].x,p[0].y,p[1].x,p[1].y,s[0],s[1],w,sv]},
netLoad(v){[b.x,b.y,b.vx,b.vy,b.a,p[0].x,p[0].y,p[1].x,p[1].y,s[0],s[1],w,sv]=v},
first(f){rs(f)},update(dt){
for(let i=0;i<2;i++){const P=p[i];let a=kx(i),j=ky(i)<0;
if(i&&S.cpu){const q=LV([.55,.8,1]),px=pred()+Math.sin(now()/500)*LV([60,28,4]),inz=b.x>NX||(b.vx>0&&px>NX);a=cl(((inz?px+22:600)-P.x)/25,-1,1)*q;j=inz&&Math.abs(b.x-P.x)<75&&b.y<P.y-40&&b.y>P.y-210&&b.vy>-150}
else{const[tx,u]=tz(i);if(tx!=null){const d=tx-P.x;a=Math.abs(d)<6?0:cl(d/22,-1,1)}j=j||!!u}
P.vx=a*340;P.x=cl(P.x+P.vx*dt,i?NX+6+RP:RP,i?W-RP:NX-6-RP);
if(j&&P.y>=FL)P.vy=-660;P.vy+=GR*dt;P.y+=P.vy*dt;if(P.y>=FL){P.y=FL;P.vy=0}}
if(w>0){w-=dt;return}
b.vy+=BG*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/RB*.5;
if(b.x<RB){b.x=RB;b.vx=Math.abs(b.vx)*.9}if(b.x>W-RB){b.x=W-RB;b.vx=-Math.abs(b.vx)*.9}if(b.y<RB){b.y=RB;b.vy=Math.abs(b.vy)*.7}
if(hit(NX,cl(b.y,NT,FL),4,0,0,.7))snd(200,.04);
for(let i=0;i<2;i++){const P=p[i];if(b.y<P.y+10&&hit(P.x,P.y,RP,P.vx,P.vy,1)){const q=Math.hypot(b.vx,b.vy);if(Math.abs(b.vx)<30)b.vx+=(i?-1:1)*110;if(q>1&&q<340){b.vx*=340/q;b.vy*=340/q}snd(330,.06);spark(b.x,b.y,i?R:B,8)}}
const q=Math.hypot(b.vx,b.vy);if(q>720){b.vx*=720/q;b.vy*=720/q}
if(b.y>=FL-RB){const k=b.x<NX?1:0;s[k]++;snd(k?400:600,.25);spark(b.x,FL,k?R:B,26);if((s[k]>=G&&s[k]-s[1-k]>=2)||s[k]>=G+4)fin(k+1);else rs(k)}},
draw(){const g=c.createLinearGradient(0,0,0,FL);g.addColorStop(0,'#38bdf8');g.addColorStop(.75,'#bae6fd');g.addColorStop(1,'#fef3c7');c.fillStyle=g;c.fillRect(0,0,W,FL);
gl('#fde047',40);circ(660,86,30,'#fde047');ng();c.fillStyle='#0ea5e9';c.fillRect(0,330,W,22);c.strokeStyle='#ffffff99';c.lineWidth=2;for(let x=-40;x<W;x+=40){c.beginPath();c.arc(x+(now()/60%40),338,10,3.4,6);c.stroke()}
const sg=c.createLinearGradient(0,FL,0,H);sg.addColorStop(0,'#fcd34d');sg.addColorStop(1,'#f59e0b');c.fillStyle=sg;c.fillRect(0,FL,W,H-FL);c.fillStyle='#ffffffaa';c.fillRect(NX-3,FL,6,H-FL);c.fillRect(0,FL+3,W,3);
const sh=(x,y,r,h)=>{c.fillStyle='#78350f40';c.beginPath();c.ellipse(x,FL+14,r*cl(1-(FL-h)/450,.35,1),r*.22,0,0,7);c.fill()};
sh(b.x,0,RB*1.4,b.y+RB);p.forEach(P=>sh(P.x,0,RP,P.y));
c.fillStyle='#94a3b8';c.fillRect(NX-4,NT,8,FL-NT);c.fillStyle='#e2e8f0';for(let y=NT+10;y<FL;y+=14)c.fillRect(NX-4,y,8,2);rr(NX-6,NT-4,12,9,4,'#fff');
p.forEach((P,i)=>{const col=i?R:B,ex=P.x+(i?-20:20),ey=P.y-26,dx=b.x-ex,dy=b.y-ey,d=Math.hypot(dx,dy)||1;c.fillStyle=col;c.beginPath();c.arc(P.x,P.y,RP,Math.PI,0);c.closePath();c.fill();c.fillStyle='#ffffff30';c.beginPath();c.arc(P.x-14,P.y-28,15,0,7);c.fill();rr(P.x-RP,P.y-4,RP*2,7,3,'#0003');circ(ex,ey,11,'#fff');circ(ex+dx/d*4,ey+dy/d*4,5,'#0f172a')});
c.save();c.translate(b.x,b.y);c.rotate(b.a);circ(0,0,RB,'#fff');c.lineWidth=3;c.strokeStyle='#3b82f6';c.beginPath();c.arc(0,0,RB-1,.2,1.6);c.stroke();c.strokeStyle='#f59e0b';c.beginPath();c.arc(0,0,RB-1,2.3,3.7);c.stroke();c.strokeStyle='#cbd5e1';c.beginPath();c.moveTo(-RB,0);c.quadraticCurveTo(0,-9,RB,0);c.stroke();c.restore();
{ht+=.016;const al=Math.max(.3,1-ht/9),mine=i=>remote||!i||!S.cpu;c.textAlign='center';c.font='bold 15px system-ui';
[0,1].forEach(i=>{if(!mine(i))return;const x0=i?NX:0;c.setLineDash([8,8]);c.strokeStyle='rgba(120,53,15,'+(.28*al)+')';c.lineWidth=2;c.beginPath();c.moveTo(x0+16,JY);c.lineTo(x0+NX-16,JY);c.stroke();c.setLineDash([]);
c.fillStyle='rgba(120,53,15,'+(.55*al)+')';c.fillText('\u25B2 oben tippen = springen',x0+NX/2,JY-10);c.fillText('\u25C0  unten ziehen = laufen  \u25B6',x0+NX/2,H-18)});
for(const id in (remote?{}:PT)){const q=PT[id];if(S.cpu&&q.x>=NX)continue;const up=q.y<JY;c.strokeStyle=up?'#f59e0bcc':'#0ea5e9cc';c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,26,0,7);c.stroke();c.fillStyle=up?'#f59e0b33':'#0ea5e933';c.fill()}}
if(w>0){c.font='bold 24px system-ui';c.fillStyle='#0f172a';c.fillText('Aufschlag: '+(sv?(ON?.names?.[1]||n2()):(ON?.names?.[0]||n1)),W/2,125)}
hud(s[0],s[1],'Ziel '+G+' · 2 Punkte Vorsprung')}}};
