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
