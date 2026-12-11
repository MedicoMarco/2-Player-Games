/* ===== Air Hockey ===== */
const hockey=(target=S.t)=>{const G=target,s=[0,0],PR=17,MR=30,GH=85;let hitN=0,hitX=0,hitY=0,loadedHit=null,pk,m,w,hr=[],pvx=0,pvy=0,gf=0,gs=0,ps=0,bs=0,bn=-1,bz=0,za=0,zb=0;
const rs=d=>{pk={x:W/2+d*80,y:H/2,vx:0,vy:0};m=[{x:90,y:H/2,vx:0,vy:0},{x:W-90,y:H/2,vx:0,vy:0}];w=.9};rs(0);
const mv=(M,tx,ty,sp,dt)=>{const dx=tx-M.x,dy=ty-M.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,sp*dt/d);M.x+=dx*k;M.y+=dy*k};
return{netSnapshot(){return [pk.x,pk.y,pk.vx,pk.vy,m[0].x,m[0].y,m[1].x,m[1].y,s[0],s[1],w,hitN,hitX,hitY]},
netLoad(v){[pk.x,pk.y,pk.vx,pk.vy,m[0].x,m[0].y,m[1].x,m[1].y,s[0],s[1],w,hitN,hitX,hitY]=v;
if(loadedHit!==null&&hitN>loadedHit)hr.push({x:hitX,y:hitY,t:now()});loadedHit=hitN},
first(f){pk.x=W/2+(f?80:-80)},update(dt){if(w>0)w-=dt;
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
for(let i=0;i<2;i++){const M=m[i],mx=M.ox+(M.x-M.ox)*(k+1)/steps,my=M.oy+(M.y-M.oy)*(k+1)/steps,dx=pk.x-mx,dy=pk.y-my,d=Math.hypot(dx,dy)||.01;if(d<PR+MR){const nx=dx/d,ny=dy/d;pk.x=mx+nx*(PR+MR);pk.y=my+ny*(PR+MR);const vr=(pk.vx-M.vx)*nx+(pk.vy-M.vy)*ny;if(vr<0){const E=1.9+Math.min(.22,Math.max(0,-vr)/5000);pk.vx-=E*vr*nx;pk.vy-=E*vr*ny}M.c1=1;if(!M.c0&&M.he<=0){M.he=.12;const im=Math.hypot(pk.vx,pk.vy);snd(220+Math.min(200,im/5),.05);spark(pk.x,pk.y,i?R:B,Math.min(8,3+Math.round(im/200)));hitN++;hitX=pk.x;hitY=pk.y;hr.push({x:pk.x,y:pk.y,t:now()})}}}}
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
if(!portHud(s,G,'#0b3a5a')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,18,104,34,17,(i?R:B)+'ee');c.fillStyle='#fff';c.fillText(s[i],x,43)});c.font='bold 13px system-ui';c.fillStyle='#0b3a5a';c.fillText('Ziel '+G+' · '+(ON?.names?.[0]||n1)+' : '+(ON?.names?.[1]||n2()),W/2,H-22);}LS=[s[0],s[1]]}}};
