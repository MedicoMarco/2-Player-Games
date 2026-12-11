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
