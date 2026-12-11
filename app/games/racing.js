/* ===== Racing ===== */
const racing=()=>{const LL=S.t==3?8000:S.t==5?14000:20000,RW=100,TY=Math.random()*3|0,NM=['Küstenpiste','Wüstenrallye','Eispass'],TC=[['#2f855a','#38a169','#374151'],['#c98b3b','#d89a4a','#4b4540'],['#a8c0d9','#c3d6ea','#3d4856']][TY],HW=[20,26,40,30,24],P5=rnd(0,6.3);
/* Zufällige Strecke: wechselnde Kurvenradien und Straßenbreite */
const N=LL+700,XT=new Float32Array(N+2);{let x=0,n=0,s0=0,s1=0,ly=0,ll=0;for(let y=0;y<=N+1;y++){if(y>=ly+ll){s0=s1;ly=y;ll=rnd(380,620);n++;const dir=x>120?-1:x<-120?1:Math.random()<.5?-1:1;s1=y<500||n%3==0?0:dir*rnd(.18,.45)}x+=s0+(s1-s0)*(.5-.5*Math.cos(Math.PI*(y-ly)/ll));XT[y]=x}}
const tc=y=>{y=cl(y,0,N);const i=y|0;return XT[i]+(XT[i+1]-XT[i])*(y-i)},hw=y=>RW*(.85+.15*Math.sin(y/900+P5));
/* Objekte: 0 Pylone, 1 Öl, 2 Schranke, 3 Turbo-Pad, 4 Item-Box */
const ob=[];for(let y=800;y<LL-400;y+=rnd(320,560)){const r=Math.random(),h=hw(y),sg=Math.random()<.5?-1:1;
if(r<.5)ob.push({y,x:rnd(-.55,.55)*h,t:[0,0,1,2][Math.random()*4|0]});
else if(r<.85)ob.push({y,x:rnd(-.4,.4)*h,t:Math.random()<.6?3:4});
else ob.push({y,x:sg*.5*h,t:2},{y:y+60,x:-sg*.45*h,t:4})}
const car=[0,1].map(()=>({X:0,y:0,v:0,st:0,sl:0,bo:0,mg:'',mt:0,hits:new Set()}));let w=3.2;
const note=(C,t)=>{C.mg=t;C.mt=1.3};
const band=(pts,ex,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0]-p[3]-ex,p[1]):c.moveTo(p[0]-p[3]-ex,p[1]));for(let k=pts.length-1;k>=0;k--)c.lineTo(pts[k][0]+pts[k][3]+ex,pts[k][1]);c.fill()};
const geo=()=>{const P=V.por;return{CW:(P?240:(V.pw||800)/2),Hh:P?(V.ph||800):480,sc:P?.75:1}};
const view=i=>{const C=car[i],{CW,Hh,sc}=geo(),VW=CW/sc,VH=Hh/sc,cy=VH-120,hx=VW/2;c.save();c.beginPath();c.rect(i*CW,0,CW,Hh);c.clip();c.translate(i*CW,0);c.save();c.scale(sc,sc);
for(let sy=-20;sy<VH+20;sy+=20){c.fillStyle=Math.floor((C.y+cy-sy)/100)%2?TC[0]:TC[1];c.fillRect(0,sy,VW,21)}
const pts=[];for(let sy=VH+10;sy>=-10;sy-=10){const wy=C.y+cy-sy;pts.push([hx+tc(wy)-C.X,sy,wy,hw(wy)])}
for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1];c.fillStyle=Math.floor(a[2]/45)%2?'#ef4444':'#f1f5f9';c.beginPath();c.moveTo(a[0]-a[3]-9,a[1]);c.lineTo(b[0]-b[3]-9,b[1]);c.lineTo(b[0]+b[3]+9,b[1]);c.lineTo(a[0]+a[3]+9,a[1]);c.fill()}
band(pts,0,TC[2]);c.strokeStyle='#e5e7ebcc';c.lineWidth=4;
for(let k=0;k<pts.length-1;k++)if(Math.floor(pts[k][2]/80)%2){c.beginPath();c.moveTo(pts[k][0],pts[k][1]);c.lineTo(pts[k+1][0],pts[k+1][1]);c.stroke()}
const fs=cy-(LL-C.y);if(fs>-20&&fs<VH+20){const fx=hx+tc(LL)-C.X,h=hw(LL),q=h*2/12;for(let r=0;r<3;r++)for(let k=0;k<12;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx-h+k*q,fs-12+r*8,q,8)}}
ob.forEach(o=>{const sy=cy-(o.y-C.y);if(sy<-30||sy>VH+30||C.hits.has(o))return;const px=hx+tc(o.y)+o.x-C.X;
if(o.t==1){c.fillStyle='#0b0f1acc';c.beginPath();c.ellipse(px,sy,26,14,0,0,7);c.fill();c.strokeStyle='#6366f1';c.lineWidth=2;c.stroke()}
else if(o.t==0){c.fillStyle='#f97316';c.beginPath();c.moveTo(px,sy-16);c.lineTo(px+12,sy+10);c.lineTo(px-12,sy+10);c.fill();c.fillStyle='#fff';c.fillRect(px-6,sy-2,12,4)}
else if(o.t==2){rr(px-40,sy-8,80,16,4,'#ef4444');c.fillStyle='#f1f5f9';for(let k=-30;k<30;k+=20)c.fillRect(px+k,sy-8,10,16)}
else if(o.t==3){rr(px-30,sy-18,60,36,8,'#facc15');c.fillStyle='#92400e';for(let k=-1;k<2;k++){c.beginPath();c.moveTo(px+k*16,sy-10);c.lineTo(px+k*16+8,sy+6);c.lineTo(px+k*16-8,sy+6);c.fill()}}
else{const a=Math.sin(now()/400)*3;gl('#a855f7',12);rr(px-16,sy-16+a,32,32,8,'#a855f7');ng();c.font='bold 22px system-ui';c.fillStyle='#fff';c.fillText('?',px,sy+8+a)}});
c.save();c.translate(hx,cy);c.rotate(C.st*.22);if(C.bo>0)rr(-6,24,12,14+rnd(0,10),4,'#fb923c');c.fillStyle='#0004';c.beginPath();c.ellipse(4,6,15,24,0,0,7);c.fill();[[-15,-16],[10,-16],[-15,8],[10,8]].forEach(q=>rr(q[0],q[1],5,12,2,'#111'));rr(-12,-24,24,48,9,i?R:B);rr(-8,-10,16,12,4,'#bae6fd');rr(-3,-24,6,48,2,'#ffffff55');c.restore();
if(C.v>420||C.bo>0){c.strokeStyle='#ffffff55';c.lineWidth=2;for(let k=0;k<6;k++){const x=(k*67+now()*.9)%VW,y=(k*91+now()*1.4)%VH;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+30+(C.bo>0?30:0));c.stroke()}}
c.restore();const nm=String(i?n2():n1),nt=nm.length>(sc<1?9:20)?nm.slice(0,8)+'…':nm;
rr(10,Hh-44,120,32,10,'#000a');c.fillStyle='#fff';c.font='bold 18px system-ui';c.textAlign='left';c.fillText(Math.round(C.v/560*200)+' km/h',22,Hh-22);c.font=(sc<1?'bold 14px':'bold 16px')+' system-ui';c.textAlign='right';c.fillStyle=i?R:B;c.fillText(nt,CW/2-5,26);c.textAlign='left';c.fillStyle='#fff';c.fillText('PLATZ '+(C.y>=car[1-i].y?1:2),CW/2+5,26);c.textAlign='center';
if(C.mt>0){c.globalAlpha=Math.min(1,C.mt*2);c.font='bold 24px system-ui';gl('#000',8);c.fillStyle=C.bo>0?'#fde047':'#fff';c.fillText(C.mg,CW/2,(cy-90)*sc);ng();c.globalAlpha=1}
c.restore()};
return{update(dt){if(w>0){w-=dt;return}
car.forEach((C,i)=>{const O=car[1-i];C.mt-=dt;let gas,br,sd;
if(i&&S.cpu){/* Bot: weicht Hindernissen aus, sammelt Pads/Boxen, bremst vor Kurven, holt auf wenn zurückgefallen */
const q=LV([.8,.92,1]),la=90+C.v*.4;let tx=tc(C.y+la)+Math.sin(now()/700)*LV([24,8,0]),dg=0,gd=null;
for(const o of ob){if(C.hits.has(o)||o.y<C.y+8||o.y>C.y+70+C.v*.5)continue;const ox=tc(o.y)+o.x;
if(o.t<3){if(!dg&&Math.abs(ox-C.X)<HW[o.t]+24){const c0=tc(o.y),h=hw(o.y)-22;tx=cl(ox+(ox>c0?-1:1)*(HW[o.t]+28),c0-h,c0+h);dg=1}}
else if(DI()>0&&gd===null&&Math.abs(ox-C.X)<115)gd=ox}
if(!dg&&gd!==null)tx=gd;sd=cl((tx-C.X)/20,-1,1);
const cv=Math.abs(tc(C.y+300)-tc(C.y+80))/220,vm=q*560*(1-Math.min(.5,cv*.45))*(1+cl((O.y-C.y)/700,-.04,.08));gas=C.v<vm;br=C.v>vm*1.1}
else{let a=0,g=0,b2=0;const{CW}=geo();for(const id in PT){const p=PT[id];if(i?p.x<CW:p.x>=CW)continue;const u=(p.x-i*CW)/CW;if(u<.375){a=-1;g=1}else if(u>.625){a=1;g=1}else b2=1}
sd=cl(kx(i)+a,-1,1);gas=ky(i)<0||g;br=ky(i)>0||b2}
if(C.sl>0)sd=cl(sd+Math.sin(now()/70+i)*.9,-1,1);
const rel=C.X-tc(C.y),off=Math.abs(rel)>hw(C.y)-6;let vm=off?190:560;if(C.sl>0){C.sl-=dt;vm=Math.min(vm,250)}
if(C.bo>0){C.bo-=dt;vm*=1.32;C.v+=260*dt}
if(gas)C.v+=270*dt;if(br)C.v-=520*dt;C.v-=90*dt;if(C.v>vm)C.v=Math.max(vm,C.v-450*dt);C.v=Math.max(0,C.v);
C.st+=(sd-C.st)*Math.min(1,dt*10);C.X+=sd*(110+C.v*.45)*dt*Math.min(1,C.v/25);C.y+=C.v*dt;
const r2=C.X-tc(C.y),hh=hw(C.y)+70;if(Math.abs(r2)>hh){C.X=tc(C.y)+Math.sign(r2)*hh;if(C.v>80){C.v*=.5;snd(150,.08)}}
for(const o of ob)if(!C.hits.has(o)&&Math.abs(o.y-C.y)<18&&Math.abs(C.X-tc(o.y)-o.x)<HW[o.t]){C.hits.add(o);
if(o.t==0){C.v*=.35;note(C,'AUA!')}else if(o.t==1){C.sl=1.3;C.X+=rnd(-30,30);note(C,'ÖL!')}else if(o.t==2){C.v*=.2;C.X+=(C.X>tc(o.y)+o.x?1:-1)*25;note(C,'CRASH!')}else if(o.t==3){C.bo=1.4;note(C,'TURBO!')}
else if(Math.random()<.5){C.bo=2.2;note(C,'NITRO!')}else{O.sl=1.6;O.v*=.75;note(O,'ÖL-ANGRIFF!');note(C,'GEGNER AUSGEBREMST!')}
snd(o.t>2?900:150,.1)}
if(C.y>=LL&&!over)fin(i+1)})},
 worldVariant:TY,
 draw(){const{CW,Hh}=geo();view(0);view(1);c.fillStyle='#0f172a';c.fillRect(CW-4,0,8,Hh);
rr(CW-150,72,300,8,4,'#0008');car.forEach((C,i)=>circ(CW-150+300*Math.min(1,C.y/LL),76,7,i?R:B));
if(w>0||car[0].y<5){c.font='bold 90px system-ui';c.fillStyle='#fff';gl('#000',14);c.fillText(w>0?Math.ceil(w):'',CW,Hh/2+20);ng()}
const h1=Math.round(car[0].y/LL*100)+'%',h2=Math.round(car[1].y/LL*100)+'%';LS=[h1,h2];ng();c.font='bold 15px system-ui';c.textAlign='right';c.fillStyle=B;c.fillText(h1,CW-158,81);c.textAlign='left';c.fillStyle=R;c.fillText(h2,CW+158,81);c.textAlign='center';c.font='12px system-ui';c.fillStyle='#fff';c.globalAlpha=.8;c.fillText('Strecke: '+NM[TY],CW,100);c.globalAlpha=1}}};
