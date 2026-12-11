/* ===== Tug of War ===== */
const tug=(target=S.t)=>{const G=Math.ceil(target/2),s=[0,0],lp=[0,0],st=[1,1],ex=[0,0],pr=[0,0],bn=[0,0];let m=0,bw=0,nb=rnd(2,4),ai=.5,out=0;
const nr=()=>{m=0;st[0]=st[1]=1;ex[0]=ex[1]=0;bw=0;nb=rnd(2,4);out=0};
const press=i=>{if(out)return;lp[i]=now()/1000;let p=.04;
if(bw>0&&!bn[i]){bn[i]=1;p+=.12;snd(900,.08);spark(W/2+m*120,292,'#fde047',10)}
m+=(i?1:-1)*p;pr[i]=1;snd(i?260:300,.03)};
return{netSnapshot(){return [m,bw,out,...s,...pr,...ex]},
netLoad(v){[m,bw,out,s[0],s[1],pr[0],pr[1],ex[0],ex[1]]=v},
key(k){if(k=='KeyA')press(0);if(k=='ArrowLeft')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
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
