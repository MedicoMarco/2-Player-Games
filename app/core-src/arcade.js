/* ===== Ping Pong ===== */
const pong=()=>{const G=S.t,s=[0,0],p=[H/2,H/2],PH=90,PMAX=1500,PINC=40;let b,w,tr=[],pv=0,ht=0,hs=0,hx=0,hy=0;
const rs=d=>{b={x:W/2,y:H/2,vx:d*340,vy:rnd(-200,200)};w=.8};rs(1);
return{first(f){if(f)b.vx=-b.vx},update(dt){if(w>0){w-=dt;return}
const rk=1+.35*cl((Math.hypot(b.vx,b.vy)-340)/1000,0,1);
for(let i=0;i<2;i++){
if(i&&S.cpu){const sp=LV([190,310,470])*rk,tg=b.vx>0?b.y+Math.sin(now()/350)*LV([60,25,4]):H/2;p[1]+=cl(tg-p[1],-sp*dt,sp*dt)}
else{const t=inp(i),v=ky(i);p[i]+=v*470*rk*dt;if(t&&!v)p[i]+=cl(t.y-p[i],-850*rk*dt,850*rk*dt)}
p[i]=cl(p[i],PH/2,H-PH/2)}
{const nS=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/8));for(let q=0;q<nS;q++){const h=dt/nS;b.x+=b.vx*h;b.y+=b.vy*h;
if(b.y<33||b.y>H-33){b.y=cl(b.y,33,H-33);b.vy=b.y<H/2?Math.abs(b.vy):-Math.abs(b.vy);snd(300,.04)}
for(let i=0;i<2;i++){const px=i?W-30:30;if((i?b.vx>0:b.vx<0)&&Math.abs(b.x-px)<16&&Math.abs(b.y-p[i])<PH/2+9){const o=cl((b.y-p[i])/(PH/2),-1,1),sp0=Math.hypot(b.vx,b.vy),sp=Math.min(sp0+PINC*Math.max(0,1-(sp0-340)/(PMAX-340)),PMAX),a=o*.85;b.vx=(i?-1:1)*Math.cos(a)*sp;b.vy=Math.sin(a)*sp;snd(520,.05);spark(b.x,b.y,i?R:B,8)}}}}
if(b.x<-10||b.x>W+10){const i=b.x<0?1:0;s[i]++;snd(800,.2);spark(i?0:W,b.y,i?R:B,30);if(s[i]>=G)fin(i+1);else rs(i?-1:1)}},
draw(){const t=now(),sp=Math.hypot(b.vx,b.vy),k=cl((sp-340)/1000,0,1),hue=200-150*k,ac='hsl('+hue+',90%,62%)';
if(pv&&Math.sign(b.vx)!=Math.sign(pv)&&Math.abs(pv)>50){ht=t;hs=b.vx>0?0:1;hx=b.x;hy=b.y}pv=b.vx;
const sh=t-ht<140?(1-(t-ht)/140)*4:0;c.save();c.textAlign='center';if(S.anim&&sh)c.translate(rnd(-sh,sh),rnd(-sh,sh));
bg('#050816','#0b1230');c.strokeStyle='rgba(255,255,255,'+(.03+k*.07)+')';c.lineWidth=2;const off=(t*(.03+k*.2))%60;for(let x=-60;x<W;x+=60){c.beginPath();c.moveTo(x+off,0);c.lineTo(x+off,H);c.stroke()}
c.fillStyle='#0e1636';c.beginPath();c.roundRect(24,24,W-48,H-48,32);c.fill();c.fillStyle=B+'14';c.beginPath();c.roundRect(24,24,W/2-24,H-48,[32,0,0,32]);c.fill();c.fillStyle=R+'14';c.beginPath();c.roundRect(W/2,24,W/2-24,H-48,[0,32,32,0]);c.fill();
c.font='800 170px system-ui';c.textBaseline='middle';c.fillStyle=B+'1c';c.fillText(s[0],W/4,H/2);c.fillStyle=R+'1c';c.fillText(s[1],W*3/4,H/2);c.textBaseline='alphabetic';
gl(ac,16+k*22);c.strokeStyle=ac;c.lineWidth=3;c.beginPath();c.roundRect(24,24,W-48,H-48,32);c.stroke();ng();
c.strokeStyle='#ffffff22';c.lineWidth=2;c.beginPath();c.arc(W/2,H/2,70,0,7);c.stroke();
for(let y=38;y<H-38;y+=12){c.fillStyle=((y/12)|0)%2?'#e5e7eb':'#8b93aa';c.fillRect(W/2-3,y,6,10)}rr(W/2-7,24,14,14,4,'#cbd5e1');rr(W/2-7,H-38,14,14,4,'#cbd5e1');
tr.push([b.x,b.y]);if(tr.length>(S.anim?8+sp/40|0:0))tr.shift();tr.forEach((q,i)=>{const f=(i+1)/tr.length;c.fillStyle='hsla('+hue+',90%,70%,'+f*.5+')';c.beginPath();c.arc(q[0],q[1],9*f,0,7);c.fill()});
for(let i=0;i<2;i++){const col=i?R:B,x=i?W-36:24,hit=hs==i&&t-ht<180,f=hit?1-(t-ht)/180:0;gl(hit?'#fff':col,22+f*20);rr(x-2-f*2,p[i]-PH/2-f*3,16+f*4,PH+f*6,8,col);ng();rr(x+3,p[i]-PH/2+8,4,PH-16,2,'#ffffff80')}
if(t-ht<300){const f=(t-ht)/300;c.strokeStyle='rgba(255,255,255,'+(1-f)+')';c.lineWidth=3;c.beginPath();c.arc(hx,hy,10+f*40,0,7);c.stroke()}
if(w>0){c.strokeStyle='#ffffff88';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,16+Math.sin(t/120)*3,0,7);c.stroke()}
gl(ac,12+sp/30);circ(b.x,b.y,9,'#fff');ng();circ(b.x,b.y,4,ac);
if(!portHud(s,G,'#ffffffcc')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,30,104,34,17,(i?R:B)+'dd');c.fillStyle='#fff';c.fillText(s[i],x,55)});c.font='bold 13px system-ui';c.fillStyle='#ffffffb0';c.fillText('Ziel '+G,W/2,52);c.fillText(n1,100,H-34);c.fillText(n2(),W-100,H-34);}
c.restore();LS=[s[0],s[1]];
}}};
/* ===== Air Hockey ===== */
const hockey=()=>{const G=S.t,s=[0,0],PR=17,MR=30,GH=85;let pk,m,w,hr=[],pvx=0,pvy=0,gf=0,gs=0,ps=0,bs=0,bn=-1,bz=0,za=0,zb=0;
const rs=d=>{pk={x:W/2+d*80,y:H/2,vx:0,vy:0};m=[{x:90,y:H/2,vx:0,vy:0},{x:W-90,y:H/2,vx:0,vy:0}];w=.9};rs(0);
const mv=(M,tx,ty,sp,dt)=>{const dx=tx-M.x,dy=ty-M.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,sp*dt/d);M.x+=dx*k;M.y+=dy*k};
return{first(f){pk.x=W/2+(f?80:-80)},update(dt){if(w>0)w-=dt;
for(let i=0;i<2;i++){const M=m[i],ox=M.x,oy=M.y,lo=i?W/2+MR:MR,hi=i?W-MR:W/2-MR;
if(i&&S.cpu){let sp=LV([260,430,680]);let tx,ty,nd=0;const sp0=Math.hypot(pk.vx,pk.vy);
if(bn>=0){bn+=dt;if(bn<.65&&sp0<300){nd=1;if(bn<.5){const ddy=Math.abs(pk.y-H/2)<30?0:-Math.sign(pk.y-H/2),dl=Math.hypot(1,ddy);tx=pk.x-95/dl;ty=pk.y+ddy*95/dl;sp=Math.max(sp,500)}else{tx=pk.x;ty=pk.y;sp=520}}else{bn=-1;bs=0}}
else{bs=pk.x>W-80&&sp0<160&&w<=0?bs+dt:0;if(bs>.5)bn=0}
if(!nd){if(pk.x>W/2+10&&(sp0<200||pk.vx>0)){tx=pk.x+20;ty=pk.y}else{tx=W-70;ty=cl(pk.y,H/2-GH,H/2+GH)}
ty+=Math.sin(now()/300)*LV([40,15,0])}mv(M,tx,ty,sp,dt)}
else{const t=inp(i),a=kx(i),b=ky(i);if(a||b){M.x+=a*620*dt;M.y+=b*620*dt}else if(t){M.x=t.x;M.y=t.y}}
M.x=cl(M.x,lo,hi);M.y=cl(M.y,MR,H-MR);M.ox=ox;M.oy=oy;M.vx=(M.x-ox)/dt;M.vy=(M.y-oy)/dt;M.c0=M.c1;M.c1=0;M.he=Math.max(0,(M.he||0)-dt)}
if(w>0)return;
const steps=Math.max(4,Math.ceil((Math.hypot(pk.vx,pk.vy)+Math.max(...m.map(M=>Math.hypot(M.vx,M.vy))))*dt/10));
for(let k=0;k<steps;k++){const h=dt/steps;pk.x+=pk.vx*h;pk.y+=pk.vy*h;
if(pk.y<PR){pk.y=PR;pk.vy=Math.abs(pk.vy)*.96}if(pk.y>H-PR){pk.y=H-PR;pk.vy=-Math.abs(pk.vy)*.96}
const gl=Math.abs(pk.y-H/2)<GH;
if(pk.x<PR&&!gl){pk.x=PR;pk.vx=Math.abs(pk.vx)*.96}if(pk.x>W-PR&&!gl){pk.x=W-PR;pk.vx=-Math.abs(pk.vx)*.96}
for(let i=0;i<2;i++){const M=m[i],mx=M.ox+(M.x-M.ox)*(k+1)/steps,my=M.oy+(M.y-M.oy)*(k+1)/steps,dx=pk.x-mx,dy=pk.y-my,d=Math.hypot(dx,dy)||.01;if(d<PR+MR){const nx=dx/d,ny=dy/d;pk.x=mx+nx*(PR+MR);pk.y=my+ny*(PR+MR);const vr=(pk.vx-M.vx)*nx+(pk.vy-M.vy)*ny;if(vr<0){const E=1.9+Math.min(.22,Math.max(0,-vr)/5000);pk.vx-=E*vr*nx;pk.vy-=E*vr*ny}M.c1=1;if(!M.c0&&M.he<=0){M.he=.12;const im=Math.hypot(pk.vx,pk.vy);snd(220+Math.min(200,im/5),.05);spark(pk.x,pk.y,i?R:B,Math.min(8,3+Math.round(im/200)));hr.push({x:pk.x,y:pk.y,t:now()})}}}}
const sp=Math.hypot(pk.vx,pk.vy);if(sp>1250){pk.vx*=1250/sp;pk.vy*=1250/sp}
const f=Math.exp(-.42*dt);pk.vx*=f;pk.vy*=f;
if(S.cpu&&pk.x>W-85&&(pk.y<85||pk.y>H-85)){if(Math.hypot(pk.x-za,pk.y-zb)>45){za=pk.x;zb=pk.y;bz=0}else bz+=dt}else{za=pk.x;zb=pk.y;bz=0}
if(bz>2.6){bz=0;bn=-1;bs=0;pk.x=W/2+90;pk.y=H/2;pk.vx=pk.vy=0;spark(pk.x,pk.y,'#fb923c',10)}
if(pk.x<-PR||pk.x>W+PR){const i=pk.x<0?1:0;s[i]++;snd(800,.25);spark(i?0:W,pk.y,i?R:B,34);if(s[i]>=G)fin(i+1);else rs(i?-1:1)}},
draw(){c.textAlign='center';const t=now();
hr=hr.filter(r=>t-r.t<350);
if(s[0]+s[1]!=ps){ps=s[0]+s[1];gf=t;gs=pk.x<W/2?0:1}
bg('#dff3ff','#86cdf3');c.fillStyle='#ffffff55';c.beginPath();for(let x=18;x<W;x+=22)for(let y=14;y<H;y+=22)c.rect(x,y,2,2);c.fill();
c.strokeStyle='#3b9ad680';c.lineWidth=4;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();c.beginPath();c.arc(W/2,H/2,70,0,7);c.stroke();
[0,1].forEach(i=>{c.strokeStyle=(i?R:B)+'66';c.lineWidth=4;c.beginPath();c.arc(i?W:0,H/2,GH+22,i?Math.PI/2:-Math.PI/2,i?Math.PI*1.5:Math.PI/2);c.stroke()});
c.strokeStyle='#0b3a5a';c.lineWidth=26;c.beginPath();c.roundRect(0,0,W,H,34);c.stroke();c.strokeStyle='#7dd3fc';c.lineWidth=3;c.beginPath();c.roundRect(13,13,W-26,H-26,24);c.stroke();
const gfl=Math.max(0,1-(t-gf)/900);[0,1].forEach(i=>{const col=i?R:B,x=i?W-24:0;c.fillStyle='#03233a';c.fillRect(x,H/2-GH,24,GH*2);gl(col,18+(gs==i?gfl*40:0));c.fillStyle=col;c.fillRect(i?W-6:0,H/2-GH,6,GH*2);ng();if(gs==i&&gfl>0){c.fillStyle='rgba(255,255,255,'+gfl*.5+')';c.fillRect(i?W-60:0,H/2-GH,60,GH*2)}});
hr.forEach(r=>{const f=(t-r.t)/350;c.strokeStyle='rgba(255,255,255,'+.8*(1-f)+')';c.lineWidth=3;c.beginPath();c.arc(r.x,r.y,PR+f*38,0,7);c.stroke()});
m.forEach((M,i)=>{const col=i?R:B;circ(M.x+5,M.y+8,MR,'#0b3a5a55');circ(M.x,M.y,MR,col);const g=c.createRadialGradient(M.x-9,M.y-10,2,M.x,M.y,MR);g.addColorStop(0,'#ffffffcc');g.addColorStop(.3,'#ffffff00');g.addColorStop(1,'#00000066');c.fillStyle=g;c.beginPath();c.arc(M.x,M.y,MR,0,7);c.fill();circ(M.x,M.y,MR*.55,col);c.strokeStyle='#ffffff66';c.lineWidth=2;c.beginPath();c.arc(M.x,M.y,MR*.55,0,7);c.stroke();circ(M.x-5,M.y-6,5,'#ffffffcc')});
const ps_=Math.hypot(pk.vx,pk.vy);circ(pk.x+3,pk.y+5,PR,'#0b3a5a55');gl('#fb923c',14+ps_/22);circ(pk.x,pk.y,PR,'#141a2e');ng();c.strokeStyle='#fb923c';c.lineWidth=3;c.beginPath();c.arc(pk.x,pk.y,PR-3,0,7);c.stroke();circ(pk.x-4,pk.y-5,4,'#ffffff80');
c.fillStyle='#ffffff38';c.beginPath();c.moveTo(14,14);c.lineTo(W*.4,14);c.lineTo(W*.18,H-14);c.lineTo(14,H-14);c.fill();c.fillStyle='#ffffff22';c.beginPath();c.moveTo(W*.55,14);c.lineTo(W*.62,14);c.lineTo(W*.4,H-14);c.lineTo(W*.33,H-14);c.fill();
if(gfl>.01&&t-gf<900){c.font='800 88px system-ui';c.globalAlpha=Math.min(1,gfl*1.6);gl(gs?R:B,24);c.fillStyle='#fff';c.fillText('TOR!',W/2,H/2+30);ng();c.globalAlpha=1}
if(!portHud(s,G,'#0b3a5a')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,18,104,34,17,(i?R:B)+'ee');c.fillStyle='#fff';c.fillText(s[i],x,43)});c.font='bold 13px system-ui';c.fillStyle='#0b3a5a';c.fillText('Ziel '+G+' · '+n1+' : '+n2(),W/2,H-22);}LS=[s[0],s[1]]}}};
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
/* ===== Tischtennis (2,5D, fester Zeitschritt, Spin, Netz, Aufschlag) ===== */
const ttP=()=>V.td?{sx:V.sw?2.7:2.72}:V.por?{cx:240,sx:3,kp:.001,hz:-2008,A:2698,zk:2.3}:{cx:400,sx:4.4,kp:.001,hz:-1048,A:1488,zk:3},
ttProj=(x,y,z)=>{if(V.td){const q=1+z*.005,k=(V.sw?2.7:2.72)*q;return V.sw?[400+(y-137)*k,262+x*k,q]:[234+x*k,404-(y-137)*k,q]}const P=ttP(),q=1/(1+y*P.kp);return[P.cx+x*P.sx*q,P.hz+P.A*q-z*P.zk*q,q]},
ttInv=(sx,sy)=>{if(V.td){const k=V.sw?2.7:2.72;return V.sw?[(sy-262)/k,137+(sx-400)/k]:[(sx-234)/k,137-(sy-404)/k]}const P=ttP(),q=cl((sy-P.hz)/P.A,.5,1.3);return[(sx-P.cx)/(P.sx*q),(1/q-1)/P.kp]};
/* Statische Ebenen (Hintergrund, Tisch, Netz) und Schläger-Sprites werden einmal pro Ansicht vorgerendert – spart auf älteren Geräten viel Zeichenzeit */
const ttCache={};const ttMake=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const ttLayers=(P,PW,PH,ps,pr,pz,L,NH)=>{const key=[V.td?1:0,V.sw?1:0,V.por?1:0,PW,PH].join();if(ttCache.key==key)return ttCache;ttCache.key=key;
 {const k=ttMake(PW,PH),c=k.getContext('2d');const poly=(pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((q,k)=>{const a=(q[2]>0?pz:pr)(q[0],q[1],q[2]);k?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});c.closePath();c.fill()},ln=(a,e)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.stroke()};
let g0=c.createLinearGradient(0,0,0,PH);g0.addColorStop(0,'#141b2b');g0.addColorStop(1,'#2d3c55');c.fillStyle=g0;c.fillRect(0,0,PW,PH);
poly([[-84,-6,-72],[84,-6,-72],[84,280,-72],[-84,280,-72]],'#0007');
c.strokeStyle='#0b1220';c.lineWidth=7*ps;[[-68,12],[68,12],[-68,262],[68,262]].forEach(q=>ln(pr(q[0],q[1],-4),pr(q[0],q[1],-72)));
poly([[-76,0,0],[76,0,0],[76,0,-7],[-76,0,-7]],'#0b1d3f');
if(V.td){const q0=pr(-76,0,0),q1=pr(76,L,0),X=Math.min(q0[0],q1[0])-6,Y=Math.min(q0[1],q1[1])-6,w=Math.abs(q1[0]-q0[0])+12,hh=Math.abs(q1[1]-q0[1])+12,dx=11,dy=14,qd=(P0,P1,P2,P3,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(...P0);c.lineTo(...P1);c.lineTo(...P2);c.lineTo(...P3);c.closePath();c.fill()};
c.fillStyle='#0007';c.fillRect(X+dx*2,Y+dy*2+10,w,hh);
c.fillStyle='#0a1224';c.fillRect(X+dx+10,Y+hh+dy-4,15,30);c.fillRect(X+w+dx-25,Y+hh+dy-4,15,30);
qd([X,Y+hh],[X+w,Y+hh],[X+w+dx,Y+hh+dy],[X+dx,Y+hh+dy],'#0a1a38');qd([X+w,Y],[X+w,Y+hh],[X+w+dx,Y+hh+dy],[X+w+dx,Y+dy],'#07122a');
c.fillStyle='#0b1d3f';c.fillRect(X,Y,w,hh);c.fillStyle='#ffffff22';c.fillRect(X,Y,w,2);c.fillRect(X,Y,2,hh)}
const A0=pr(0,0,0),A1=pr(0,L,0);let tg=c.createLinearGradient(V.sw?A0[0]:0,V.sw?0:A0[1],V.sw?A1[0]:0,V.sw?0:A1[1]);tg.addColorStop(0,'#2f6be0');tg.addColorStop(1,'#1a4396');poly([[-76,0,0],[76,0,0],[76,L,0],[-76,L,0]],tg);
c.strokeStyle='#fff';c.lineWidth=3;let a=pr(-76,0,0),e=pr(76,0,0),f=pr(76,L,0),d=pr(-76,L,0);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.lineTo(f[0],f[1]);c.lineTo(d[0],d[1]);c.closePath();c.stroke();
c.lineWidth=1.5;ln(pr(0,0,0),pr(0,L,0));
if(!V.td)poly([[-76,139,0],[76,139,0],[76,147,0],[-76,147,0]],'#0004');

 ttCache.a=k}
 {const k=ttMake(PW,PH),c=k.getContext('2d');const poly=(pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((q,k)=>{const a=(q[2]>0?pz:pr)(q[0],q[1],q[2]);k?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});c.closePath();c.fill()},ln=(a,e)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(e[0],e[1]);c.stroke()};
if(V.td){const u=pr(-78,137,0),w2=pr(78,137,0);c.fillStyle='#0006';c.beginPath();c.moveTo(u[0],u[1]);c.lineTo(w2[0],w2[1]);c.lineTo(w2[0]+10,w2[1]+12);c.lineTo(u[0]+10,u[1]+12);c.closePath();c.fill()}
poly([[-78,137,0],[78,137,0],[78,137,NH],[-78,137,NH]],'#e2e8f044');c.strokeStyle='#ffffff2a';c.lineWidth=1;for(let x=-78;x<=78;x+=6)ln(pr(x,137,0),pz(x,137,NH));
c.strokeStyle='#222';c.lineWidth=5*ps;[-80,80].forEach(x=>ln(pr(x,137,0),pz(x,137,NH+3)));[-80,80].forEach(x=>{const a=pz(x,137,NH+3);c.fillStyle='#111827';c.beginPath();c.arc(a[0],a[1],4*ps,0,7);c.fill()});
c.strokeStyle='#fff';c.lineWidth=3;ln(pz(-78,137,NH),pz(78,137,NH));

 ttCache.n=k}
 return ttCache};
/* Schläger-Sprite einmal zeichnen (Farbverlauf, Holz, Gummi) und danach nur noch skaliert stempeln */
const ttPad=i=>{ttCache.pad=ttCache.pad||[];if(ttCache.pad[i])return ttCache.pad[i];const k=ttMake(150,226),c=k.getContext('2d');c.translate(75,72);c.scale(64,64);
const bl=k=>{c.beginPath();c.moveTo(-.3*k,1.02*k);c.bezierCurveTo(-.95*k,.85*k,-1.02*k,.2*k,-1*k,-.15*k);c.bezierCurveTo(-1*k,-.75*k,-.55*k,-1.05*k,0,-1.05*k);c.bezierCurveTo(.55*k,-1.05*k,1*k,-.75*k,1*k,-.15*k);c.bezierCurveTo(1.02*k,.2*k,.95*k,.85*k,.3*k,1.02*k);c.closePath()};
/* Griff mit Auslauf */
let gh=c.createLinearGradient(-.3,0,.3,0);gh.addColorStop(0,'#e0b070');gh.addColorStop(.5,'#c98f4e');gh.addColorStop(1,'#8a5a2b');c.fillStyle=gh;
c.beginPath();c.moveTo(-.27,.9);c.lineTo(-.2,1.7);c.quadraticCurveTo(-.36,1.82,-.32,2.2);c.lineTo(.32,2.2);c.quadraticCurveTo(.36,1.82,.2,1.7);c.lineTo(.27,.9);c.closePath();c.fill();
c.fillStyle='#5a3a1a';c.fillRect(-.33,2.12,.66,.1);c.strokeStyle='#ffffff40';c.lineWidth=.03;c.beginPath();c.moveTo(-.1,1.1);c.lineTo(-.12,1.75);c.stroke();
/* Holzrand, Gummi mit Schwamm-Kante und Glanz */
bl(1.09);c.fillStyle='#d9a566';c.fill();bl(1.03);c.fillStyle='#8a5a2b';c.fill();
const gr=c.createRadialGradient(-.3,-.4,.1,0,0,1.15);gr.addColorStop(0,i?'#4d4d56':'#ff5656');gr.addColorStop(1,i?'#0b0b0d':'#8d0f1b');
bl(1);c.fillStyle=gr;c.fill();bl(.96);c.strokeStyle='#00000040';c.lineWidth=.025;c.stroke();
c.strokeStyle='#ffffff40';c.lineWidth=.05;c.lineCap='round';c.beginPath();c.arc(0,-.12,.7,3.6,4.9);c.stroke();
c.fillStyle='#e0b070';c.beginPath();c.moveTo(-.3,.99);c.lineTo(.3,.99);c.lineTo(.22,1.12);c.lineTo(-.22,1.12);c.closePath();c.fill();
return ttCache.pad[i]=k};
const tennisScene=v=>{const{pd,b,s,sv,st,msg,G,first,nm}=v,L=274,NH=15.25,P=ttP(),PW=V.por?480:800,PH=V.por?800:480,ps=P.sx/3.3,pr=ttProj,pz=(x,y,z)=>{const a=pr(x,y,z);if(V.td){a[0]+=z*.8;a[1]-=z*.9}return a};
const LY=ttLayers(P,PW,PH,ps,pr,pz,L,NH);c.drawImage(LY.a,0,0);
const sh=(x,y,r)=>{const a=pr(x,y,0);c.fillStyle='#0006';c.beginPath();c.ellipse(a[0]+2,a[1]+2,r*a[2]*ps,r*.45*a[2]*ps,0,0,7);c.fill()};
(v.rp||[]).forEach(r=>{const a=pr(r.x,r.y,0),k=r.t/.45;c.strokeStyle='rgba(255,255,255,'+(.8*(1-k)).toFixed(2)+')';c.lineWidth=2.5;c.beginPath();c.ellipse(a[0],a[1],(7+k*30)*ps*a[2],(7+k*30)*ps*a[2]*(V.td?1:.45),0,0,7);c.stroke()});
sh(b.x,b.y,8);pd.forEach(p=>sh(p.x,p.y,16));
const pad=(p,i)=>{const a=pr(p.x,p.y,p.z),r=36*a[2]*ps;c.save();c.translate(a[0],a[1]);if(V.td)c.rotate(V.sw?(i?-1:1)*Math.PI/2:i?Math.PI:0);c.rotate(p.vx*.002+(i?.2:-.2));c.scale(r,r);c.drawImage(ttPad(i),-75/64,-72/64,150/64,226/64);c.restore()};
const ball=()=>{const a=pr(b.x,b.y,b.z),r=Math.max(5,3.4*P.sx*a[2]*(V.td?1+b.z*.008:1));if(V.td){a[0]+=b.z*.8;a[1]-=b.z*.9}let gr=c.createRadialGradient(a[0]-r*.35,a[1]-r*.35,r*.1,a[0],a[1],r);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#ecd4b0');c.globalAlpha=.28;circ(a[0],a[1],r*1.55,'#fff');c.globalAlpha=1;circ(a[0],a[1],r,gr);c.strokeStyle='#f97316';c.lineWidth=2;c.beginPath();c.arc(a[0],a[1],r*.6,b.rot,b.rot+1.3);c.stroke()};
pad(pd[1],1);if(b.y>137)ball();
c.drawImage(LY.n,0,0);
if(b.y<=137)ball();pad(pd[0],0);
LS=[s[0],s[1]];ng();if(V.td)rr(PW/2-120,8,240,66,10,'#000a');c.textAlign='center';c.font='bold 40px system-ui';c.fillStyle=B;c.fillText(s[0],PW/2-50,46);c.fillStyle='#888';c.fillText(':',PW/2,44);c.fillStyle=R;c.fillText(s[1],PW/2+50,46);c.font='13px system-ui';c.fillStyle='#9aa7bd';c.fillText('Aufschlag: '+nm[sv]+' · bis '+G+', 2 Punkte Vorsprung',PW/2,68);
c.font='bold 15px system-ui';c.fillStyle='#e2e8f0';
if(st=='srv')c.fillText(sv&&v.opp?'Aufschlag…':'Bewegen = Aufschlag',PW/2,104);
if(first>0){c.font='bold 12px system-ui';c.fillText(v.opp&&!v.two?'Schläger mit Maus/Finger führen · Treffer automatisch':'Spieler 1: WASD / eigene Hälfte · Spieler 2: Pfeiltasten / eigene Hälfte',PW/2,PH-14)}
if(st=='pt'){c.font='bold 38px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,PW/2,136);ng()}};
/* Draufsicht für 2 Spieler am selben Gerät: Spieler 1 links, Spieler 2 rechts – Bildschirmrichtungen = Steuerrichtungen */
const TTS=2,TTC=276,tsx=y=>400+(y-137)*TTS,tsy=x=>TTC+x*TTS;
const tennisTop=v=>{const{pd,b,s,sv,st,msg,G,first,nm}=v,NH=15.25,X0=tsx(0),X1=tsx(274),Y0=tsy(-76),Y1=tsy(76);
bg('#c39560','#a97d49');c.strokeStyle='#00000012';c.lineWidth=2;for(let y=96;y<H;y+=44){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
c.fillStyle='#1f2a3d';c.fillRect(0,0,W,80);c.fillStyle='#ffffff30';c.fillRect(0,80,W,3);
[0,1].forEach(i=>{rr(i?W-196:26,20,170,44,10,i?R:B);c.font='bold 17px system-ui';c.fillStyle='#fff';c.textAlign='center';c.fillText(String(nm[i]).slice(0,14),i?W-111:111,48)});
rr(X0-4,Y0+10,X1-X0+8,Y1-Y0+4,8,'#0004');
rr(X0-14,Y0-14,X1-X0+28,Y1-Y0+28,6,'#0b1d3f');rr(X0,Y0,X1-X0,Y1-Y0,2,'#1e4fb3');
c.fillStyle='rgba(96,165,250,.16)';c.fillRect(X0,Y0,400-X0,Y1-Y0);c.fillStyle='rgba(248,113,113,.16)';c.fillRect(400,Y0,X1-400,Y1-Y0);
c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(X0,Y0,X1-X0,Y1-Y0);c.lineWidth=1.5;c.beginPath();c.moveTo(X0,tsy(0));c.lineTo(X1,tsy(0));c.stroke();
const near=Math.abs(b.y-137)<22&&b.z<NH+3&&st=='play';
c.fillStyle=near?'#ff6b6bcc':'#e2e8f0cc';c.fillRect(397,tsy(-80),6,160*TTS/2);c.fillStyle='#0003';for(let k=0;k<16;k++)c.fillRect(397,tsy(-80)+k*10,6,2);
[-82,82].forEach(x=>circ(400,tsy(x),6,'#111827'));
const sh=(x,y,r,al)=>{circ(tsx(y)+3+b.z*.08,tsy(x)+4+b.z*.1,r,'rgba(0,0,0,'+al+')')};
const pad=(p,i)=>{const px=tsx(p.y),py=tsy(p.x),dir=i?1:-1,col=i?R:B;
c.save();c.strokeStyle=col+'66';c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.ellipse(px,py,16*TTS,26*TTS,0,0,7);c.stroke();c.setLineDash([]);c.restore();
circ(px+3,py+5,17,'#0005');
c.fillStyle='#c98f4e';c.beginPath();c.roundRect(dir>0?px+10:px-34,py-5,24,10,3);c.fill();c.fillStyle='#8a5a2b';c.fillRect(dir>0?px+30:px-34,py-5,4,10);
circ(px,py,18,'#d9a566');circ(px,py,16,col);const g=c.createRadialGradient(px-5,py-6,2,px,py,16);g.addColorStop(0,'#ffffff88');g.addColorStop(1,'#00000055');c.fillStyle=g;c.beginPath();c.arc(px,py,16,0,7);c.fill()};
pad(pd[0],0);pad(pd[1],1);
const bx=tsx(b.y),by=tsy(b.x),r=5+b.z*.11;sh(b.x,b.y,r*.9,.35);gl('#ffffff',8);circ(bx,by,r,'#fff');ng();c.strokeStyle='#f97316';c.lineWidth=2;c.beginPath();c.arc(bx,by,r*.6,b.rot,b.rot+1.3);c.stroke();
hud(s[0],s[1],'Aufschlag: '+nm[sv]+' · bis '+G+', 2 Punkte Vorsprung');c.font='bold 15px system-ui';c.fillStyle='#fff';
if(st=='srv'){c.fillStyle=sv?R:B;c.fillText((sv?'Pfeiltasten':'WASD')+' / antippen = Aufschlag',sv?560:240,104)}
if(first>0){rr(W/2-300,H-34,600,24,12,'#000a');c.font='bold 13px system-ui';c.fillStyle='#fff';c.fillText('Spieler 1: WASD · Spieler 2: Pfeiltasten · oder Finger/Maus auf der eigenen Hälfte führen',W/2,H-17)}
if(st=='pt'){c.font='bold 30px system-ui';c.fillStyle='#fff';gl('#000',10);c.fillText(msg,W/2,102);ng()}};
let TNS=null,CHS=null,GCH=null;
/* Online: Der Gast bekommt den Zustand und zeichnet die Szene selbst – er steht immer unten, der Gegner oben */
/* Online-Schach: Der Gast zeichnet das Brett selbst (Figuren aufrecht, Seite nach Einstellung) */
const chessGuest=g=>{if(!GCH)GCH=chess(1);if(GCH.src!==CHS){GCH.src=CHS;GCH.load(CHS)}if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;GCH.draw();g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
const tennisGuest=g=>{const m=TNS,fl=a=>({x:-a[0],y:274-a[1],z:a[2],vx:-(a[3]||0)}),q=m.p,bb=m.b;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}KS=1;c.setTransform(1,0,0,1,0,0);V.on=0;V.td=V.sw=V.por=0;
tennisScene({pd:[fl(q[1]),fl(q[0])],b:{x:-bb[0],y:274-bb[1],z:bb[2],rot:bb[3]},s:[m.s[1],m.s[0]],sv:1-m.sv,st:m.st,msg:m.msg,G:m.G,first:0,nm:[m.nm[1],m.nm[0]],opp:1});g.drawImage(cv,0,0,cv.width,cv.height,0,0,W,H)};
const tennis=()=>{const G={3:7,5:11,7:21}[S.t]||11,s=[0,0],L=274,NH=15.25,g=981,pd=[{x:0,y:20,tx:0,ty:20,z:10,vx:0,vy:0},{x:0,y:254,tx:0,ty:254,z:10,vx:0,vy:0}],ai={t:0,tx:0,e:0},rp=[],tv=0;let rl=0;
const pr=ttProj;
const nm=i=>{try{const v=i?n2():n1;return typeof v=='function'?v():v}catch(e){return 'Spieler '+(i+1)}};
let b={x:0,y:0,z:20,vx:0,vy:0,vz:0,tp:0,rot:0,last:0,bs:0},st='srv',sv=0,tm=0,ac=0,msg='',mt=0,first=4;
const aim=(tp,pw,tx,ty)=>{let v=(340+220*pw)*(V.td?.72:1),T,vz;for(let k=0;k<9;k++){T=Math.hypot(ty-b.y,tx-b.x)/v;vz=(490.5*T*T-b.z)/T;const tn=T*Math.abs(137-b.y)/Math.abs(ty-b.y);if(b.z+vz*tn-490.5*tn*tn>=20)break;v*=.88}b.vx=(tx-b.x)/T;b.vy=(ty-b.y)/T;b.vz=vz;b.tp=tp};
const pt=w=>{rl=0;s[w]++;if(s[w]>=G&&s[w]-s[1-w]>=2){fin(w+1);return}st='pt';mt=1.3;msg=nm(w)+' punktet!';snd(w?500:700,.2,'triangle')};
const nxt=()=>{const t=s[0]+s[1];sv=(s[0]>=G-1&&s[1]>=G-1?t:t>>1)%2;st='srv';tm=0};
// Input velocity is measured in table coordinates from actual pointer samples,
 // not from how far the paddle still has to travel to catch the cursor.
 const readSwipe=(p,t,ux,uy,h)=>{
  p.swipeAge=(p.swipeAge??1)+h;
  if(!t){p.sample=null;return}
  const prev=p.sample,stamp=t.m;
  if(!Number.isFinite(stamp))return;
  const view=[V.td,V.sw,V.por].join('/');
  if(!prev||prev.view!==view||prev.id!==t.id||(t.d&&!prev.down)){p.sample={x:ux,y:uy,m:stamp,id:t.id,down:!!t.d,view};p.svx=p.svy=0;p.swipeAge=1;return}
  if(stamp>prev.m){const dt=(stamp-prev.m)/1000,dx=ux-prev.x,dy=uy-prev.y;
   if(dt>.25){p.svx=p.svy=0;p.swipeAge=1}
   else if(Math.hypot(dx,dy)>.15){const sec=Math.max(.006,dt);p.svx=dx/sec;p.svy=dy/sec;p.swipeAge=0}
   p.sample={x:ux,y:uy,m:stamp,id:t.id,down:!!t.d,view}
  }else if(!t.d)prev.down=false;
 };
 const strokeVector=(p)=>p.pointerControl?(p.swipeAge<=.105?{x:p.svx||0,y:p.svy||0}:{x:0,y:0}):{x:p.vx,y:p.vy};
 // Preserve the measured direction and scale horizontal speed with the gesture.
 // Gravity is solved for a useful landing depth, but never changes the horizontal vector.
 const swipeShot=(ball,i,vx,vy)=>{
  const d=i?-1:1,mag=Math.hypot(vx,vy),power=cl(mag/620,0,1);
  const speed=230+Math.min(mag,850)*.48;
  const ux=mag>=18?vx/mag:0,uy=mag>=18?vy/mag:d;
  const forward=uy*d,depth=58+67*power,goal=137+d*depth;
  const distance=(goal-ball.y)*d,along=speed*forward;
  // Account for the same horizontal drag used by the fixed-step simulation.
  const fraction=.1*distance/Math.max(1,along);
  const T=forward>.12&&distance>0&&fraction<.95?cl(-Math.log1p(-fraction)/.1,.20,1.30):.42;
  return {vx:ux*speed,vy:uy*speed,vz:(490.5*T*T-ball.z)/T,tp:0,pw:power}
 };
 const humanShot=(p,i)=>{const v=strokeVector(p),q=swipeShot(b,i,v.x,v.y);b.vx=q.vx;b.vy=q.vy;b.vz=q.vz;b.tp=q.tp;return q.pw};
const step=h=>{
pd.forEach((p,i)=>{let M=250,dir=0;
if(i&&S.cpu){ai.t-=h;if(ai.t<=0){ai.t=LV([.45,.3,.17]);const t=b.vy>0&&b.last==0?(262-b.y)/b.vy:0;ai.tx=t>0?cl(b.x+b.vx*t,-80,80):0}
p.tx=ai.tx+ai.e;p.ty=262;M=LV([130,170,210])}
else{const t=inp(i),a=kx(i),k=ky(i);p.pointerControl=!!t&&(!(a||k)||(i&&ON));if(p.pointerControl){let [ux,uy]=ttInv(t.x,t.y);if(i&&ON){ux=-ux;uy=274-uy}readSwipe(p,t,ux,uy,h)}else readSwipe(p,null,0,0,h);
if(V.sw){if(a||k){p.tx+=k*190*h;p.ty+=a*190*h}else if(t){const[ux,uy]=ttInv(t.x,t.y);p.tx=ux;p.ty=uy;M=700;dir=1}}
else if(!(i&&ON)&&(a||k)){p.tx+=a*190*h;p.ty-=k*190*h}
else if(t){/* direkte Steuerung: Schläger folgt Maus/Finger */const[ux,uy]=ttInv(t.x,t.y);if(i&&ON){p.tx=-ux;p.ty=274-uy}else{p.tx=ux;p.ty=uy}M=700;dir=1}
else{}}
p.tx=cl(p.tx,-95,95);p.ty=cl(p.ty,i?149:-50,i?324:125);
const f=dir?1:Math.min(1,h*30),k2=dir?1/h:12;p.vx+=(cl((p.tx-p.x)*k2,-M,M)-p.vx)*f;p.vy+=(cl((p.ty-p.y)*k2,-M,M)-p.vy)*f;p.x=cl(p.x+p.vx*h,-95,95);p.y=cl(p.y+p.vy*h,i?149:-50,i?324:125);
p.z+=(cl(b.z,6,38)-p.z)*Math.min(1,h*10)});
if(st=='pt'){mt-=h;if(mt<=0)nxt();return}
if(st=='srv'){const p=pd[sv],d=sv?-1:1;b.x=p.x;b.y=p.y+d*12;b.z=20+Math.sin(tm*5)*1.5;b.vx=b.vy=b.vz=0;tm+=h;
if(sv&&S.cpu?tm>.9:tm>.5&&((sv&&ON?0:kx(sv)||ky(sv))||inp(sv))){b.last=sv;b.bs=0;if(sv&&S.cpu)aim(0,.3,rnd(-35,35),137+d*rnd(70,110));else humanShot(p,sv);st='play';snd(500,.05)}return}
const oy=b.y;b.vx*=1-.1*h;b.vy*=1-.1*h;b.vz-=g*h+b.tp*35*h*Math.abs(b.vy)/400;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;b.rot+=h*(b.vy*(b.tp>=0?1:-1)*.05+b.vx*.03);
if((oy-137)*(b.y-137)<0&&b.z<NH+2&&Math.abs(b.x)<80){b.y=137+(oy>137?2:-2);b.vy*=-.3;b.vx*=.5;snd(160,.08)}
if(b.z<=0&&b.vz<0&&Math.abs(b.x)<76.25&&b.y>=0&&b.y<=L){b.z=0;b.vz*=-.87;b.vy+=(b.vy>0?1:-1)*b.tp*30;b.tp*=.5;snd(300,.04,'triangle');rp.push({x:b.x,y:b.y,t:0});const sd=b.y<137?0:1;if(sd==b.last){pt(1-b.last);return}if(++b.bs>=2){pt(b.last);return}}
if(b.z<-40||Math.abs(b.y-137)>420||Math.abs(b.x)>400){b.bs>0?pt(b.last):pt(1-b.last);return}
pd.forEach((p,i)=>{const d=i?-1:1;if(st!='play'||b.last==i||b.bs<1||b.vy*d>=0||Math.abs(b.y-p.y)>16||Math.abs(b.x-p.x)>26||Math.abs(b.z-p.z)>22)return;
let pw=cl(Math.hypot(p.vx,p.vy)/250,0,1);const fw=cl(p.vy*d/250,-1,1);if(++rl>=10&&!window.NOFIN&&(!ON||ON.role==0))ach('tt_rally','Tischtennis: 10er-Ballwechsel');b.last=i;b.bs=0;
if(i&&S.cpu)aim(fw*1.2,pw,cl((b.x-p.x)*2+p.vx*.45-b.x*.2+ai.e,-62,62),137+d*(50+70*pw));else pw=humanShot(p,i);ai.e=rnd(-1,1)*LV([50,32,14]);
const a=pr(b.x,b.y,b.z);spark(a[0],a[1],'#fff',9);snd(420+pw*300,.06)})};
return{update(dt){if(!window.NOFIN){const td=!ON&&!S.cpu,por=!ON&&S.cpu!==2&&wantPor();if(!!V.td!=td||!!V.por!=por)setView()}rp.forEach(r=>r.t+=dt);while(rp.length&&rp[0].t>.45)rp.shift();ac+=Math.min(dt,.05);while(ac>=1/120){step(1/120);ac-=1/120}if(first>0)first-=dt;if(ON&&ON.role==0&&ON.send){const k=v=>Math.round(v*10)/10;ON.send({tn:{b:[k(b.x),k(b.y),k(b.z),k(b.rot)],p:pd.map(q=>[k(q.x),k(q.y),k(q.z),k(q.vx)]),s,sv,st,msg,G,nm:[nm(0),nm(1)]}})}},
inputPlayer:(x,y)=>S.cpu?0:V.sw?(x<400?0:1):y>ttProj(0,137,0)[1]?0:1,
draw(){tennisScene({pd,b,s,sv,st,msg,G,first,nm:[nm(0),nm(1)],opp:S.cpu||ON?1:0,two:!S.cpu&&!ON,rp})}}};
/* ===== Snakes ===== */
const snakes=()=>{
  const solo=isSolo(),GW=30,GH=16,CW=23,X=55,Y=89,DX=[1,0,-1,0],DY=[0,1,0,-1],wins=[0,0],G=Math.ceil(S.t/2),gestures={};
  let sn,food,tm=0,wait=1,score=0,flash='',roundWait=0,ivC=.2;
  const free=(x,y)=>!sn.some(q=>q.b.some(v=>v[0]===x&&v[1]===y));
  const foodNew=()=>{const cells=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(free(x,y))cells.push([x,y]);food=cells[Math.floor(Math.random()*cells.length)]||null;if(!food&&solo)finSolo(score+500,'Das ganze Feld gefüllt!')};
  const reset=()=>{sn=[{b:[[6,8],[5,8],[4,8]],d:0,queue:[]}];if(!solo)sn.push({b:[[23,8],[24,8],[25,8]],d:2,queue:[]});tm=0;wait=1;foodNew()};reset();
  const steer=(i,d)=>{const q=sn[i];if(!q||q.queue.length>=2)return;const previous=q.queue.length?q.queue[q.queue.length-1]:q.d;if(d!==previous&&d!==(previous+2)%4)q.queue.push(d)};
  const ai=()=>{const q=sn[1],head=q.b[0],occupied=new Set(sn.flatMap(z=>z.b.map(v=>v.join(','))));let best=q.d,bv=-Infinity;
    for(let d=0;d<4;d++){if(d===(q.d+2)%4)continue;const x=head[0]+DX[d],y=head[1]+DY[d];if(x<0||y<0||x>=GW||y>=GH||occupied.has(x+','+y))continue;
      const seen=new Set([x+','+y]),queue=[[x,y]];for(let n=0;n<queue.length&&n<LV([10,50,140]);n++){const[a,b]=queue[n];for(let k=0;k<4;k++){const u=a+DX[k],v=b+DY[k],key=u+','+v;if(u>=0&&v>=0&&u<GW&&v<GH&&!occupied.has(key)&&!seen.has(key)){seen.add(key);queue.push([u,v])}}}
      const value=seen.size*.5-Math.abs(x-food[0])-Math.abs(y-food[1])+rnd(0,LV([5,1,0]));if(value>bv){bv=value;best=d}}
    steer(1,best);
  };
  const swipe=(x,y,p,id)=>{const z=gestures[id];if(!z)return;const dx=x-z.x,dy=y-z.y;if(Math.hypot(dx,dy)<16)return;steer(S.cpu?0:p,Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3);z.x=x;z.y=y};
  return{
    key(k){for(let i=0;i<sn.length;i++){if(i&&S.cpu)break;const map={KeyD:0,KeyS:1,KeyA:2,KeyW:3,ArrowRight:0,ArrowDown:1,ArrowLeft:2,ArrowUp:3};if(k in map&&((i===0&&(k.startsWith('Key')||S.cpu))||(i===1&&k.startsWith('Arrow'))))steer(i,map[k])}},
    dragStart(x,y,p,id){gestures[id]={x,y}},dragMove:swipe,dragEnd(x,y,p,id){swipe(x,y,p,id);delete gestures[id]},dragCancel(p,id){delete gestures[id]},
    update(dt){if(roundWait>0){roundWait-=dt;if(roundWait<=0)reset();return}if(wait>0){wait-=dt;return}tm+=dt;const iv=Math.max(.075,LV([.21,.16,.115])-(solo?score/10:sn[0].b.length+sn[1].b.length-6)*.0015);ivC=iv;if(tm<iv)return;tm-=iv;
      if(S.cpu&&!solo)ai();const heads=sn.map(q=>{if(q.queue.length)q.d=q.queue.shift();return[q.b[0][0]+DX[q.d],q.b[0][1]+DY[q.d]]});const eat=heads.map(h=>food&&h[0]===food[0]&&h[1]===food[1]);
      const dead=heads.map((h,i)=>h[0]<0||h[1]<0||h[0]>=GW||h[1]>=GH||sn.some((q,j)=>q.b.slice(0,q.b.length-(eat[j]?0:1)).some(v=>v[0]===h[0]&&v[1]===h[1]))||heads.some((v,j)=>i!==j&&v[0]===h[0]&&v[1]===h[1]));
      if(dead.some(Boolean)){snd(160,.2);if(solo){finSolo(score,'Länge '+sn[0].b.length);return}if(dead[0]&&dead[1])flash='Gleichstand';else{const winner=dead[0]?1:0;wins[winner]++;flash=(winner?n2():n1)+' gewinnt die Runde';if(wins[winner]>=G){fin(winner+1);return}}roundWait=1.2;return}
      sn.forEach((q,i)=>{q.b.unshift(heads[i]);if(!eat[i])q.tail=q.b.pop();else{q.tail=null;score+=10;if(score>=100&&(i==0||(!S.cpu&&!ON)))ach('snake','Snake: 100 Punkte');if(score>=200&&(i==0||(!S.cpu&&!ON)))ach('snake200','Snake: 200 Punkte');spark(X+food[0]*CW+CW/2,Y+food[1]*CW+CW/2,'#f47262',9);snd(650,.05)}});if(eat.some(Boolean))foodNew();
    },
    draw(){bg('#142a27','#0b171b');rr(42,76,716,394,18,'#223f37');rr(X-4,Y-4,GW*CW+8,GH*CW+8,9,'#91ad79');
      for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){c.fillStyle=(x+y)%2?'#d7e7bb':'#ccdfaf';c.fillRect(X+x*CW,Y+y*CW,CW,CW)}
      if(food){const x=X+food[0]*CW+CW/2,y=Y+food[1]*CW+CW/2;circ(x,y+2,8,'#d94d4b');circ(x-3,y-1,2,'#ffbeb0');c.strokeStyle='#426e42';c.lineWidth=3;c.beginPath();c.moveTo(x,y-5);c.lineTo(x+3,y-11);c.stroke()}
      sn.forEach((q,i)=>{const co=i?'#d85e48':'#236859',lt=i?'#f08a74':'#4fae8f',b=q.b,n=b.length,f=(wait>0||roundWait>0)?1:Math.min(1,tm/ivC);
        const pc=v=>[X+v[0]*CW+CW/2,Y+v[1]*CW+CW/2],lp=(a,d,t)=>[a[0]+(d[0]-a[0])*t,a[1]+(d[1]-a[1])*t];
        const P=[lp(pc(b[1]||b[0]),pc(b[0]),f)];for(let k=1;k<n;k++)P.push(pc(b[k]));if(q.tail)P.push(lp(pc(q.tail),pc(b[n-1]),f));
        const Q=[P[0]];for(let k=1;k<P.length;k++)if(Math.hypot(P[k][0]-Q[Q.length-1][0],P[k][1]-Q[Q.length-1][1])>.5)Q.push(P[k]);
        const path=()=>{c.beginPath();c.moveTo(Q[0][0],Q[0][1]);if(Q.length==1){c.lineTo(Q[0][0]+.01,Q[0][1])}else{const m=(a,b2)=>[(a[0]+b2[0])/2,(a[1]+b2[1])/2];let a=m(Q[0],Q[1]);c.lineTo(a[0],a[1]);for(let k=1;k<Q.length-1;k++){a=m(Q[k],Q[k+1]);c.quadraticCurveTo(Q[k][0],Q[k][1],a[0],a[1])}c.lineTo(Q[Q.length-1][0],Q[Q.length-1][1])}};
        c.save();c.lineCap='round';c.lineJoin='round';
        c.translate(2,3);path();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=CW*.8;c.stroke();c.translate(-2,-3);
        path();c.strokeStyle=co;c.lineWidth=CW*.8;c.stroke();
        path();c.strokeStyle=lt;c.globalAlpha=.55;c.lineWidth=CW*.36;c.stroke();c.globalAlpha=1;
        path();c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=CW*.2;c.setLineDash([3,CW*.8]);c.stroke();c.setLineDash([]);
        c.restore();
        const hx=Q[0][0],hy=Q[0][1],dx=n>1?Math.sign(b[0][0]-b[1][0]):DX[q.d],dy=n>1?Math.sign(b[0][1]-b[1][1]):DY[q.d];
        circ(hx,hy,CW*.5,co);circ(hx-dx*2-dy*0+0,hy-dy*2,CW*.3,lt+'88');
        [-1,1].forEach(sign=>{const ex=hx+dx*4+dy*sign*5,ey=hy+dy*4+dx*sign*5;circ(ex,ey,3.8,'#fff');circ(ex+dx,ey+dy,1.8,'#162c29')})})
      if(solo)soloHud(score,'Länge '+sn[0].b.length);else hud(wins[0],wins[1],'SNAKE GARDEN · Erster mit '+G+' Siegen');
      if(wait>0||roundWait>0){rr(195,206,410,67,14,'#142a27ed');textAt(roundWait>0?flash:'Bereit? Wische in deine Richtung.',400,247,20)}
    }
  };
};

/* ===== Tic-Tac-Toe ===== */
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=b=>{for(const l of LN)if(b[l[0]]&&b[l[0]]==b[l[1]]&&b[l[0]]==b[l[2]])return l};
const mm=(b,p,me)=>{const w=win(b);if(w)return b[w[0]]==me?1:-1;if(b.every(x=>x))return 0;let best=p==me?-2:2;for(let i=0;i<9;i++)if(!b[i]){b[i]=p;const v=mm(b,3-p,me);b[i]=0;best=p==me?Math.max(best,v):Math.min(best,v)}return best};
const ttt=()=>{const G=Math.ceil(S.t/2),s=[0,0],X=220,Y=90,Z=120;let b,t,st=0,wl,w=0,ad=0,ts=[];
const rs=()=>{b=Array(9).fill(0);t=st+1;wl=null;w=0;ad=0};rs();
const mv=i=>{if(b[i]||w>0||over)return;b[i]=t;ts[i]=now();snd(t==1?520:420,.06);const l=win(b);if(l){wl=l;s[t-1]++;snd(800,.2);spark(W/2,H/2,t==1?B:R,30);if(s[t-1]>=G)fin(t);else w=1.2}else if(b.every(x=>x))w=1.2;else t=3-t};
const am=()=>{const e=[];b.forEach((v,i)=>!v&&e.push(i));if(e.length==9||Math.random()<LV([.5,.15,0]))return e[Math.random()*e.length|0];let best=-2,bs=[];for(const i of e){b[i]=2;const v=mm(b,1,2);b[i]=0;if(v>best){best=v;bs=[i]}else if(v==best)bs.push(i)}return bs[Math.random()*bs.length|0]};
return{first(f){st=f;t=f+1},who(){return w>0?9:t-1},click(x,y){if(S.cpu&&t==2)return;if(x>=X&&x<X+3*Z&&y>=Y&&y<Y+3*Z)mv(Math.floor((x-X)/Z)+3*Math.floor((y-Y)/Z))},
update(dt){if(w>0){w-=dt;if(w<=0){st=1-st;rs()}return}if(S.cpu&&t==2){ad+=dt;if(ad>.55){ad=0;mv(am())}}else ad=0},
draw(){bg('#eef2ff','#dbe4ff');c.lineCap='round';c.strokeStyle='#cbd5e1';c.lineWidth=6;
for(let i=1;i<3;i++){c.beginPath();c.moveTo(X+i*Z,Y+8);c.lineTo(X+i*Z,Y+3*Z-8);c.moveTo(X+8,Y+i*Z);c.lineTo(X+3*Z-8,Y+i*Z);c.stroke()}
c.lineWidth=12;b.forEach((v,i)=>{const x=X+(i%3)*Z+Z/2,y=Y+(i/3|0)*Z+Z/2,k=Math.min(1,(now()-(ts[i]||0))/200),e=30*k;if(v)gl(v==1?B:R,12);if(v==1){c.strokeStyle=B;c.beginPath();c.moveTo(x-e,y-e);c.lineTo(x+e,y+e);c.moveTo(x+e,y-e);c.lineTo(x-e,y+e);c.stroke()}if(v==2){c.strokeStyle=R;c.beginPath();c.arc(x,y,32,-1.57,-1.57+6.3*k);c.stroke()}});
if(wl){gl('#22c55e',16);const a=wl[0],z=wl[2];c.strokeStyle='#22c55e';c.lineWidth=8;c.beginPath();c.moveTo(X+(a%3)*Z+Z/2,Y+(a/3|0)*Z+Z/2);c.lineTo(X+(z%3)*Z+Z/2,Y+(z/3|0)*Z+Z/2);c.stroke()}
hud(s[0],s[1],w>0?(wl?'Runde gewonnen!':'Unentschieden'):(t==1?'Spieler 1 (X)':S.cpu?'Computer (O)':'Spieler 2 (O)')+' ist dran · Erster mit '+G+' Siegen')}}};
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
/* ===== Reaction Rush ===== */
const react=()=>{const s=[0,0];let n=0,ph=0,tm=0,el=0,ff=0,goT=0,aiD=0,aiF=0,pz=0,msg='',lw=-1;
const nr=()=>{ph=0;el=0;tm=rnd(1.8,4);ff=tm*rnd(.3,.6);aiF=DI()==0&&Math.random()<.07?rnd(.4,tm*.8):0;msg='';lw=-1};nr();
const end=(wn,m)=>{s[wn]++;ph=2;pz=1.4;n++;msg=m;lw=wn;snd(wn?400:600,.15);spark(wn?W*.75:W*.25,H/2,wn?R:B,24)};
const press=i=>{if(ph==2)return;const nm=i?n2():n1;if(ph==0)return end(1-i,nm+' war zu früh!');
const ms=Math.round(now()-goT);if(!window.NOFIN&&!ON&&S.cpu===1&&i===0&&ms>0&&ms<100000)window.FriendRanks?.recordBest(S,'fr-react',100000-ms,save);if(!S.cpu||!i){if(!S.rc||ms<S.rc){S.rc=ms;save()}if(ms<250)ach('fast','Reaktion unter 250 ms');if(ms<200)ach('fast200','Reaktion unter 200 ms')}end(i,nm+': '+ms+' ms')};
return{key(k){if(k=='Space')press(0);if(k=='Enter')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
update(dt){if(ph==2){pz-=dt;if(pz<=0){if(n>=10&&s[0]!=s[1])fin(s[0]>s[1]?1:2);else nr()}return}
if(ph==0){el+=dt;if(el>=tm){ph=1;goT=now();aiD=LV([.55,.36,.24])+rnd(0,.12);snd(900,.1)}else if(S.cpu&&aiF&&el>aiF)press(1)}
else if(S.cpu&&(now()-goT)/1000>aiD)press(1)},
draw(){c.fillStyle='#0b1020';c.fillRect(0,0,W,H);[0,1].forEach(i=>{c.fillStyle=(i?R:B)+(lw==i&&ph==2?'77':'22');c.fillRect(i*W/2,0,W/2,H)});
c.strokeStyle='#fff3';c.lineWidth=2;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();const x=W/2,y=H/2+10;
if(ph==1){circ(x,y,95,'#22c55e');c.fillStyle='#fff';c.font='bold 120px system-ui';c.fillText('★',x,y+40)}
else if(ph==0){const f=el>ff&&el<ff+.5;circ(x,y,95,'#1e293b');c.fillStyle=f?'#f59e0b':'#64748b';c.font='bold 100px system-ui';c.fillText(f?'▲':'…',x,y+32)}
else{c.fillStyle='#fff';c.font='bold 26px system-ui';c.fillText(msg,x,y+8)}
c.font='bold 18px system-ui';c.fillStyle='#fff9';c.fillText('Leertaste / links tippen',W/4,H-24);c.fillText('Enter / rechts tippen',W*.75,H-24);
hud(s[0],s[1],'Runde '+Math.min(ph==2?n:n+1,10)+'/10'+(n>=10?' · Verlängerung':''))}}};
/* ===== Tug of War ===== */
const tug=()=>{const G=Math.ceil(S.t/2),s=[0,0],lp=[0,0],st=[1,1],ex=[0,0],pr=[0,0],bn=[0,0];let m=0,bw=0,nb=rnd(2,4),ai=.5,out=0;
const nr=()=>{m=0;st[0]=st[1]=1;ex[0]=ex[1]=0;bw=0;nb=rnd(2,4);out=0};
const press=i=>{if(out)return;lp[i]=now()/1000;let p=.04;
if(bw>0&&!bn[i]){bn[i]=1;p+=.12;snd(900,.08);spark(W/2+m*120,292,'#fde047',10)}
m+=(i?1:-1)*p;pr[i]=1;snd(i?260:300,.03)};
return{key(k){if(k=='KeyA')press(0);if(k=='ArrowLeft')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
update(dt){[0,1].forEach(i=>{ex[i]=Math.max(0,ex[i]-dt);st[i]=Math.min(1,st[i]+dt*.5);pr[i]=Math.max(0,pr[i]-dt*5)});
if(out){out-=dt;if(out<=0)nr();return}
nb-=dt;if(nb<=0&&!bw){bw=.4;bn[0]=bn[1]=0}if(bw>0){bw-=dt;if(bw<=0){bw=0;nb=rnd(2,4)}}
if(S.cpu){ai-=dt;if(ai<=0){ai=LV([.2,.14,.1])+rnd(-.02,.04)+(DI()==0&&Math.random()<.15?.3:0);press(1)}if(DI()==2&&bw>0&&!bn[1]&&now()/1000-lp[1]>.08)press(1)}
if(Math.abs(m)>=1){const wn=m<0?0:1;s[wn]++;out=1.2;snd(700,.3);spark(W/2+m*120,292,wn?R:B,30);if(s[wn]>=G)fin(wn+1)}},
draw(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bae6fd');g.addColorStop(1,'#fef9c3');c.fillStyle=g;c.fillRect(0,0,W,H);
c.fillStyle=B+'44';c.fillRect(0,330,W/2,H-330);c.fillStyle=R+'44';c.fillRect(W/2,330,W/2,H-330);c.fillStyle='#65a30d';c.fillRect(0,326,W,8);
const mx=W/2+m*120;c.strokeStyle='#92400e';c.lineWidth=7;c.beginPath();c.moveTo(mx-170,292);c.lineTo(mx+170,292);c.stroke();
c.fillStyle='#475569';c.fillRect(W/2-2,250,4,80);rr(mx-5,262,10,60,4,bw>0?'#facc15':'#f59e0b');
[0,1].forEach(i=>{const d=i?1:-1,col=ex[i]>0?'#94a3b8':i?R:B,bx=i?W/2+20:20;c.save();c.translate(mx+d*170,330);c.rotate(d*(.3+pr[i]*.2));rr(-16,-72,32,64,12,col);circ(0,-86,16,'#fed7aa');c.restore();
rr(bx,370,W/2-40,90,24,(i?R:B)+'55');c.font='bold 28px system-ui';c.fillStyle='#fff';c.fillText(i?'← / TIPPEN':'A / TIPPEN',bx+(W/2-40)/2,432)});
hud(s[0],s[1],'Erster mit '+G+' Siegen · so schnell wie möglich tippen!')}}};
const GAMES=[
{id:'tennis',n:'Tischtennis',ic:'🏓',d:'Echtes Tischtennis mit Netz, Spin und Aufschlag.',mk:tennis,h:'Spieler 1: WASD oder untere/linke Hälfte ziehen · Spieler 2: Pfeiltasten oder obere/rechte Hälfte ziehen · Gegen die KI führt die Maus oder dein Finger den Schläger direkt · Treffer passieren automatisch'},
{id:'pong',n:'Ping Pong',ic:'🏓',d:'Schlag den Ball zurück und punkte.',mk:pong,h:'Spieler 1: W/S oder links ziehen · Spieler 2: ↑/↓ oder rechts ziehen'},
{id:'hockey',n:'Air Hockey',ic:'🏒',d:'Schieß den Puck ins gegnerische Tor.',mk:hockey,h:'Spieler 1: WASD oder links ziehen · Spieler 2: Pfeiltasten oder rechts ziehen'},
{id:'snakes',n:'Snakes',ic:'🐍',d:'Friss Äpfel und überlebe den Gegner.',mk:snakes,h:'Links/rechts drehen – Spieler 1: A/D oder linke Hälfte tippen · Spieler 2: ←/→ oder rechte Hälfte tippen'},
{id:'sumo',n:'Sumo',ic:'🤼',d:'Der Boden bröckelt: Spring über Lücken und wirf den Gegner in die Lava.',mk:sumo,h:'Spieler 1: WASD + Leertaste (Springen) · Spieler 2: Pfeiltasten + Enter · Touch: ziehen = laufen, antippen = Springen'},
{id:'ttt',n:'Tic-Tac-Toe',ic:'❌',d:'Drei in einer Reihe gewinnt.',mk:ttt,h:'Tippe oder klicke auf ein freies Feld – abwechselnd'},
{id:'react',n:'Reaction Rush',ic:'⚡',d:'Wer zuerst auf ★ reagiert, punktet.',mk:react,h:'Spieler 1: Leertaste oder linke Hälfte · Spieler 2: Enter oder rechte Hälfte – nicht zu früh drücken, nicht auf ▲!'},
{id:'tug',n:'Tug of War',ic:'🪢',d:'Zieh die Markierung auf deine Seite.',mk:tug,h:'Spieler 1: A oder linke Hälfte tippen · Spieler 2: ← oder rechte Hälfte tippen – so schnell wie möglich spammen!'}];
const CAT={pong:'Sport',tennis:'Sport',hockey:'Sport',snakes:'Arcade',sumo:'Arcade',ttt:'Puzzle',tug:'Geschick',react:'Reaktion'};GAMES.forEach(g=>g.cat=CAT[g.id]);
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
RULES.curling='Jeder wirft abwechselnd vier Steine in Richtung Haus. Steine, die die rote Linie nicht erreichen oder das Eis verlassen, sind raus. Der Stein, der nach dem letzten Wurf am n\u00e4chsten zur Mitte liegt, gewinnt den Durchgang (Best of 3). Gegnerische Steine kann man aus dem Haus schie\u00dfen. Der Verlierer wirft im n\u00e4chsten Durchgang zuerst.';
GAMES.push({id:'curling',n:'Ice Curling',ic:'\ud83e\udd4c',d:'Schiebe deine Steine am n\u00e4chsten zur Mitte.',cat:'Sport',mk:curling,h:'Maus/Finger: vom Stein weg ziehen, loslassen wirft (Zugl\u00e4nge = Kraft) \u00b7 Tastatur: W/S zielen, A/D Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
/* ===== Block Battle ===== */
const blocks=()=>{const solo=isSolo(),CZ=20,BXs=solo?[300]:[100,500],BY=72,SH=['....|####|....|....','##|##','.#.|###|...','.##|##.|...','##.|.##|...','#..|###|...','..#|###|...'].map(s=>s.split('|').map(r=>r.split(''))),CO=['#22d3ee','#facc15','#a855f7','#22c55e','#ef4444','#3b82f6','#f97316'];
const rot=m=>m.map((_,y)=>m.map((_,x)=>m[m.length-1-x][y])),seq=[];let tm=0;const lvl=()=>1+(solo?DI():0)+Math.floor(tm/25);
const sq=n=>{while(seq.length<=n+4){const b=[0,1,2,3,4,5,6];for(let i=6;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}seq.push(...b)}return seq[n]};
const P=(solo?[0]:[0,1]).map(()=>({g:Array(200).fill(0),n:0,p:null,tm:0,lt:0,sc:0,ln:0,inc:0,dead:0,hd:0,ht:0,fl:[],ap:null,ar:0,at:.3}));
const col=(q,m,x,y)=>{for(let r=0;r<m.length;r++)for(let c0=0;c0<m[r].length;c0++)if(m[r][c0]=='#'){const gx=x+c0,gy=y+r;if(gx<0||gx>9||gy>19)return 1;if(gy>=0&&q.g[gy*10+gx])return 1}return 0};
const spawn=q=>{const t=sq(q.n++),m=SH[t].map(r=>r.slice());q.p={t,m,x:Math.floor((10-m.length)/2),y:0};q.tm=0;q.lt=0;q.ap=null;q.ar=0;q.at=LV([.9,.65,.4]);q.nf=0;q.al=0;if(col(q,m,q.p.x,q.p.y))q.dead=1};
const mv=(q,dx,dy)=>{if(!col(q,q.p.m,q.p.x+dx,q.p.y+dy)){q.p.x+=dx;q.p.y+=dy;if(dy==0)q.lt=0;return 1}return 0};
const rt=q=>{if(q.dead||!q.p)return;const m2=rot(q.p.m);for(const k of[0,-1,1,-2,2])if(!col(q,m2,q.p.x+k,q.p.y)){q.p.m=m2;q.p.x+=k;q.lt=0;snd(420,.02);return}};
const lock=i=>{const q=P[i],o=P[1-i],p=q.p;
for(let r=0;r<p.m.length;r++)for(let c0=0;c0<p.m[r].length;c0++)if(p.m[r][c0]=='#'){const gy=p.y+r;if(gy<0){q.dead=1;return}q.g[gy*10+p.x+c0]=p.t+1}
const rows=[];for(let r=0;r<20;r++)if(q.g.slice(r*10,r*10+10).every(v=>v))rows.push(r);
if(rows.length){const n=rows.length;if(n>=4&&(i==0||(!S.cpu&&!ON)))ach('tetris','4 Reihen auf einmal');rows.forEach(r=>{q.fl.push({r,t:.25});for(let k=0;k<10;k+=3)spark(BXs[i]+k*CZ+10,BY+r*CZ+10,CO[q.g[r*10+k]-1]||'#fff',2)});const keep=[];for(let r=0;r<20;r++)if(!rows.includes(r))keep.push(...q.g.slice(r*10,r*10+10));q.g=Array(n*10).fill(0).concat(keep);q.ln+=n;q.sc+=[0,100,300,500,800][n]*lvl();let a=[0,0,1,2,4][n];const c1=Math.min(a,q.inc);q.inc-=c1;a-=c1;if(o)o.inc+=a;snd(500+n*120,.12,'triangle')}
else{snd(250,.03);if(q.inc>0){for(let k=0;k<q.inc;k++){if(q.g.slice(0,10).some(v=>v))q.dead=1;const h=Math.random()*10|0,row=Array(10).fill(8);row[h]=0;q.g=q.g.slice(10).concat(row)}q.inc=0}}
if(!q.dead)spawn(q)};
const plan=q=>{let best=null,m=SH[q.p.t].map(r=>r.slice());for(let rr0=0;rr0<4;rr0++){for(let x=-2;x<10;x++){if(col(q,m,x,0))continue;let y=0;while(!col(q,m,x,y+1))y++;const g=q.g.slice();let ok=1;for(let a=0;a<m.length;a++)for(let b=0;b<m.length;b++)if(m[a][b]=='#'){const gy=y+a;if(gy<0)ok=0;else g[gy*10+x+b]=1}if(!ok)continue;
let lines=0;for(let r2=0;r2<20;r2++)if(g.slice(r2*10,r2*10+10).every(v=>v))lines++;const h=[];let holes=0;for(let cx=0;cx<10;cx++){let top=20;for(let r2=0;r2<20;r2++)if(g[r2*10+cx]){top=r2;break}h.push(20-top);for(let r2=top;r2<20;r2++)if(!g[r2*10+cx])holes++}
let bump=0;for(let k=0;k<9;k++)bump+=Math.abs(h[k]-h[k+1]);const sc=-.51*h.reduce((a,b)=>a+b,0)+.76*lines-.36*holes-.18*bump+rnd(0,LV([5,3,1.5]));if(!best||sc>best.sc)best={sc,rot:rr0,x}}m=rot(m)}return best};
const held=i=>{let d=kx(i),sd=ky(i)>0;for(const id in PT){const o=PT[id];if(!S.cpu&&(i?o.x<400:o.x>=400))continue;const u=solo?o.x/2:o.x%400;if(u<133)d-=1;else if(u>267)d+=1;else if(o.y>260)sd=true}return[cl(d,-1,1),sd]};
P.forEach(spawn);
return{key(k){if(k=='Space'||k=='Enter'){const i=S.cpu?0:k=='Enter'?1:0;if(P[i]&&!P[i].dead){while(mv(P[i],0,1));lock(i)}return}for(let i=0;i<P.length;i++){if(i&&S.cpu)break;if(k==KM[i][2]||(S.cpu&&k==KM[1][2]))rt(P[i])}},
click(x,y,h){const u=solo?x/2:x%400;if(u>=133&&u<=267&&y<=260)rt(P[S.cpu?0:h])},
update(dt){tm+=dt;for(let i=0;i<P.length;i++){const q=P[i];if(q.dead)continue;q.fl.forEach(f=>f.t-=dt);q.fl=q.fl.filter(f=>f.t>0);
if(i&&S.cpu){if(!q.ap){q.ap=plan(q)||{rot:0,x:q.p.x};if(Math.random()<LV([.35,.2,.08]))q.ap={rot:Math.random()*4|0,x:q.p.x+(Math.random()*9|0)-4};q.ar=0}q.at-=dt;if(q.at<=0){q.at=LV([.4,.26,.16]);if(q.ar<q.ap.rot){rt(q);q.ar++}else if(q.p.x!=q.ap.x&&!q.nf){const d=q.p.x<q.ap.x?1:-1;if(Math.random()<LV([.15,.08,.03]))mv(q,-d,0);else if(!mv(q,d,0))q.nf=1}else if(!q.al){q.al=1;q.at=LV([.7,.45,.28])}else{while(mv(q,0,1));lock(i)}}continue}
const hh=held(i),d=hh[0],sd=hh[1];if(d!=q.hd){q.hd=d;q.ht=0;if(d)mv(q,d,0)}else if(d){q.ht+=dt;if(q.ht>.16){q.ht-=.05;mv(q,d,0)}}
q.tm+=dt;const iv=sd?.045:Math.max(.07,.8-(lvl()-1)*.07);if(q.tm>=iv){q.tm=0;mv(q,0,1)}
if(col(q,q.p.m,q.p.x,q.p.y+1)){q.lt+=dt;if(q.lt>(sd?.05:.35))lock(i)}else q.lt=0}
if(solo&&P[0].dead){finSolo(P[0].sc,'Linien: '+P[0].ln);return}if(P[0].dead||P[1]?.dead){const a=P[0].dead,b=P[1].dead;fin(a&&b?(P[0].sc>=P[1].sc?1:2):a?2:1)}},
draw(){bg('#0a0e1f','#141a38');c.textAlign='center';
for(let i=0;i<P.length;i++){const q=P[i],bx=BXs[i],cc=i?R:B;gl(cc,18);c.strokeStyle=cc;c.lineWidth=3;c.strokeRect(bx-3,BY-3,10*CZ+6,20*CZ+6);ng();c.fillStyle='#05070f';c.fillRect(bx,BY,10*CZ,20*CZ);
c.strokeStyle='#ffffff0d';c.lineWidth=1;c.beginPath();for(let k=1;k<10;k++){c.moveTo(bx+k*CZ,BY);c.lineTo(bx+k*CZ,BY+20*CZ)}for(let k=1;k<20;k++){c.moveTo(bx,BY+k*CZ);c.lineTo(bx+10*CZ,BY+k*CZ)}c.stroke();
const cell=(x,y,v,a)=>{c.globalAlpha=a;rr(x+1,y+1,CZ-2,CZ-2,4,v==8?'#64748b':CO[v-1]);c.fillStyle='#ffffff40';c.fillRect(x+3,y+3,CZ-8,3);c.globalAlpha=1};
for(let k=0;k<200;k++)if(q.g[k])cell(bx+(k%10)*CZ,BY+(k/10|0)*CZ,q.g[k],1);
if(q.p&&!q.dead){let gy=q.p.y;while(!col(q,q.p.m,q.p.x,gy+1))gy++;q.p.m.forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#'){const gx=q.p.x+c0;if(gy+r>=0)cell(bx+gx*CZ,BY+(gy+r)*CZ,q.p.t+1,.22);if(q.p.y+r>=0)cell(bx+gx*CZ,BY+(q.p.y+r)*CZ,q.p.t+1,1)}}))}
q.fl.forEach(f=>{c.fillStyle='rgba(255,255,255,'+Math.min(1,f.t*3)+')';c.fillRect(bx,BY+f.r*CZ,10*CZ,CZ)});
const gx2=i?bx+10*CZ+8:bx-14,gh=Math.min(20,q.inc)*CZ;rr(gx2,BY,8,20*CZ,4,'#0008');if(gh)rr(gx2,BY+20*CZ-gh,8,gh,4,'#ef4444');
const nxp=sq(q.n),nx0=solo?550:i?408:338;c.font='bold 12px system-ui';c.fillStyle='#fff9';c.fillText('NEXT',nx0+28,100);SH[nxp].forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#')rr(nx0+c0*14,110+r*14,13,13,3,CO[nxp])}));
c.font='bold 14px system-ui';c.fillStyle=cc;c.fillText('Linien '+q.ln,nx0+28,200);c.font='bold 16px system-ui';if(!solo)c.fillText(i?n2():n1,bx+100,66);
if(q.dead){c.fillStyle='#000b';c.fillRect(bx,BY,10*CZ,20*CZ);c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('Voll!',bx+100,BY+200)}}
if(solo){soloHud(P[0].sc,'Level '+lvl()+' · '+P[0].ln+' Linien');c.fillStyle='#cbd5e1';c.font='15px system-ui';c.fillText('MARATHON',160,180);c.fillText('W / ↑ drehen',160,225);c.fillText('A D / ← → bewegen',160,252);c.fillText('S / ↓ schneller',160,279);c.fillText('Leertaste: fallen',160,306)}else hud(P[0].sc,P[1].sc,'Level '+lvl()+' · 2+ Reihen schicken Müll zum Gegner')}}};
RULES.blocks='Beide Spieler bekommen dieselbe Blockfolge. Vollst\u00e4ndige Reihen verschwinden; 2, 3 oder 4 Reihen auf einmal schicken 1, 2 bzw. 4 M\u00fcllreihen zum Gegner. Wer zuerst bis nach oben gef\u00fcllt ist, verliert. Das Tempo steigt mit der Zeit.';
GAMES.push({id:'blocks',n:'Block Battle',ic:'\ud83e\uddf1',d:'Fallende Bl\u00f6cke im direkten Duell.',cat:'Arcade',mk:blocks,h:'Spieler 1: A/D bewegen, W drehen, S schneller \u00b7 Spieler 2: \u2190/\u2192, \u2191 drehen, \u2193 schneller \u00b7 Touch: linkes/rechtes Drittel der eigenen H\u00e4lfte bewegt, Mitte oben dreht, Mitte unten l\u00e4sst schneller fallen'});
/* ===== Target Rush ===== */
const target=()=>{const T=S.t==3?30:S.t==5?45:60;let sd=777+(S.pl||0)*13;const rn=()=>(sd=sd*16807%2147483647)/2147483647,ev=[];
/* Aim-Trainer: viele Ziele, Schwierigkeit erhoeht Spawnrate und Maximalzahl; Ziele verschwinden nach kurzer Zeit wieder */
const D0=LV([.65,.5,.38]),D1=LV([.32,.24,.17]),MAX=Math.round(LV([4,6,8])),act=[];
for(let t=1.2;t<T-.8;t+=Math.max(D1,D0-t/T*(D0-D1)*1.1)){for(let q=act.length-1;q>=0;q--)if(act[q].t+act[q].life<=t)act.splice(q,1);if(act.length>=MAX)continue;
const k=rn(),bo=k>=.9,r=bo?20:k<.35?34:k<.7?24:14,st=rn()<.4;let x=40+rn()*320,y=110+rn()*320;
if(st)for(let n=0;n<10&&act.some(o=>o.st&&Math.hypot(o.x-x,o.y-y)<o.r+r+14);n++){x=40+rn()*320;y=110+rn()*320}
const e={t,x,y,st,dir:rn()<.5?1:-1,sp:st?0:90+rn()*120+(bo?100:0),r,pts:bo?75:r==34?10:r==24?20:40,bo,life:(st?LV([2.2,1.8,1.4]):LV([2.8,2.2,1.7]))+rn()*LV([1,.8,.6]),fr:1+rn()*2,am:st?rn()*8:rn()*40,hit:[0,0]};ev.push(e);act.push(e)}
const sc=[0,0],kc=[[200,260],[600,260]],kb=[0,0],fx=[];let w=1.8,tm=0,ai=1.5;
const rad=(e,a)=>e.r*(.4+.6*Math.min(1,a/.15))*(.55+.45*Math.min(1,(e.life-a)/.6));
const pos=(e,i,a)=>{if(e.st)return[i*400+e.x,cl(e.y+Math.sin(a*e.fr*2)*e.am,100,440)];const x=cl(e.dir>0?30+e.sp*a:370-e.sp*a,24,376);return[i*400+x,cl(e.y+Math.sin(a*e.fr)*e.am,100,440)]};
const shoot=(i,x,y)=>{let best=null;for(const e of ev){const a=tm-e.t;if(a<0||a>e.life||e.hit[i])continue;const p=pos(e,i,a);if(Math.hypot(x-p[0],y-p[1])<=rad(e,a)+5&&(!best||e.r<best.r))best=e}
if(best){best.hit[i]=1;sc[i]+=best.pts;fx.push({x,y,txt:'+'+best.pts,t:.8,col:best.bo?'#fbbf24':i?R:B});spark(x,y,best.bo?'#fbbf24':i?R:B,14);snd(best.pts>=40?950:650,.07)}else{fx.push({x,y,txt:'',t:.3,col:'#fff',ring:1});snd(180,.04)}};
return{key(k){if(w>0)return;const j=S.cpu?0:1;if(k=='Space')shoot(0,kc[0][0],kc[0][1]);if(k=='Enter')shoot(j,kc[j][0],kc[j][1])},
click(x,y,h){if(w>0||(S.cpu&&h==1))return;shoot(S.cpu?0:h,x,y)},
update(dt){if(w>0){w-=dt;return}tm+=dt;
for(let i=0;i<2;i++){if(i&&S.cpu)continue;const a=kx(i),b=ky(i);if(a||b){kc[i][0]=cl(kc[i][0]+a*380*dt,i*400+10,i*400+390);kc[i][1]=cl(kc[i][1]+b*380*dt,100,445);kb[i]=now()}}
fx.forEach(f=>f.t-=dt);for(let i=fx.length-1;i>=0;i--)if(fx[i].t<=0)fx.splice(i,1);
if(S.cpu){ai-=dt;if(ai<=0){ai=LV([.95,.62,.4])+rnd(0,.2);const dl=LV([1.1,.75,.45]),cs=ev.filter(e=>{const a=tm-e.t;return a>dl&&a<e.life-.3&&!e.hit[1]});if(cs.length){cs.sort((a,b)=>b.pts-a.pts);const e=cs[Math.random()*Math.min(2,cs.length)|0],a=tm-e.t,p=pos(e,1,a),pr=LV([.45,.66,.82])*(e.r<20?.75:1);if(Math.random()<pr)shoot(1,p[0],p[1]);else shoot(1,p[0]+rnd(-60,60),p[1]+rnd(-60,60))}}}
if(tm>=T)fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},
draw(){bg('#070b1f','#101636');c.textAlign='center';
[0,1].forEach(i=>{const col=i?R:B,x=i*400;c.fillStyle=col+'12';c.fillRect(x+8,92,384,380);gl(col,16);c.strokeStyle=col+'aa';c.lineWidth=3;c.beginPath();c.roundRect(x+8,92,384,380,18);c.stroke();ng();c.strokeStyle='#ffffff10';c.lineWidth=1;for(let g=x+48;g<x+392;g+=40){c.beginPath();c.moveTo(g,92);c.lineTo(g,472);c.stroke()}for(let g=132;g<472;g+=40){c.beginPath();c.moveTo(x+8,g);c.lineTo(x+392,g);c.stroke()}});
ev.forEach(e=>{const a=tm-e.t;if(a<0||a>e.life)return;[0,1].forEach(i=>{if(e.hit[i])return;if(e.life-a<.5&&Math.floor(now()/80)%2)return;const p=pos(e,i,a),x=p[0],y=p[1],col=e.bo?'#fbbf24':i?R:B,r=rad(e,a);gl(col,14);circ(x,y,r,col);ng();circ(x,y,r*.72,'#fff');circ(x,y,r*.46,col);circ(x,y,r*.2,'#fff');if(e.bo){c.font='bold '+((r*.9)|0)+'px system-ui';c.fillStyle='#fff';c.fillText('\u2605',x,y+r*.3)}})});
[0,1].forEach(i=>{if(now()-kb[i]<3000&&!(i&&S.cpu)){const x=kc[i][0],y=kc[i][1];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,14,0,7);c.moveTo(x-22,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+22,y);c.moveTo(x,y-22);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+22);c.stroke()}});
fx.forEach(f=>{c.globalAlpha=Math.min(1,f.t*2);if(f.ring){c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(f.x,f.y,10+(.3-f.t)*40,0,7);c.stroke()}else{c.font='bold 24px system-ui';c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-(.8-f.t)*30)}c.globalAlpha=1});
rr(250,74,300,8,4,'#0008');rr(250,74,300*Math.max(0,1-tm/T),8,4,'#22d3ee');
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#fff';gl('#22d3ee',20);c.fillText(Math.ceil(w*1.5),W/2,H/2+20);ng()}
hud(sc[0],sc[1],'Zeit '+Math.max(0,Math.ceil(T-tm))+' s \u00b7 klein = mehr Punkte, \u2605 = Bonus')}}};
RULES.target='Jeder Spieler hat seine eigene Zielzone mit exakt denselben Zielmustern. Es erscheinen viele Ziele gleichzeitig (je nach Schwierigkeit mehr), feststehende und bewegte. Jedes verschwindet nach kurzer Zeit wieder. Kleine Ziele geben mehr Punkte, goldene Sterne sind Bonusziele. Daneben schie\u00dfen kostet nichts. Ziel 3 / 5 / 7 = 30 / 45 / 60 Sekunden. Wer mehr Punkte hat, gewinnt.';
GAMES.push({id:'target',n:'Target Rush',ic:'\ud83c\udfaf',d:'Triff bewegte Ziele schneller als dein Gegner.',cat:'Reaktion',mk:target,h:'Tippen/Klicken auf die Ziele in der eigenen H\u00e4lfte \u00b7 Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
