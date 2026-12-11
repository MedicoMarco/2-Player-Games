/* ===== Ping Pong ===== */
const pong=(target=S.t)=>{const G=target,s=[0,0],p=[H/2,H/2],PH=90,PMAX=1500,PINC=40;let b,w,tr=[],pv=0,ht=0,hs=0,hx=0,hy=0;
const rs=d=>{b={x:W/2,y:H/2,vx:d*340,vy:rnd(-200,200)};w=.8};rs(1);
return{netSnapshot(){return [b.x,b.y,b.vx,b.vy,p[0],p[1],s[0],s[1],w]},
netLoad(v){[b.x,b.y,b.vx,b.vy,p[0],p[1],s[0],s[1],w]=v},
first(f){if(f)b.vx=-b.vx},update(dt){if(w>0){w-=dt;return}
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
if(!portHud(s,G,'#ffffffcc')){c.font='bold 22px system-ui';[0,1].forEach(i=>{const x=i?W/2+70:W/2-70;rr(x-52,30,104,34,17,(i?R:B)+'dd');c.fillStyle='#fff';c.fillText(s[i],x,55)});c.font='bold 13px system-ui';c.fillStyle='#ffffffb0';c.fillText('Ziel '+G,W/2,52);c.fillText(ON?.names?.[0]||n1,100,H-34);c.fillText(ON?.names?.[1]||n2(),W-100,H-34);}
c.restore();LS=[s[0],s[1]];
}}};
