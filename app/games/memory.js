/* ===== Memory Duel ===== */
const memory=()=>{const SY=['🦊','🐙','🦋','🍓','🌵','🚀','🎸','🍄','🐳','🌈','🍩','🦉','🐢','🎲','🌻','🍋','⚡','🔔'],PC=['#fb923c','#38bdf8','#a78bfa','#f87171','#4ade80','#facc15','#f472b6','#2dd4bf','#818cf8','#fb7185','#fbbf24','#34d399','#c084fc','#60a5fa','#f97316','#a3e635','#e879f9','#fde047'],nm=i=>i?n2():n1;
const NC=S.t<4?16:S.t<6?24:36,cols=NC==16?4:6,rows=NC/cols,cell=Math.min((W-80)/cols,(H-110)/rows)|0,gx=(W-cols*cell)/2,gy=84+(H-100-rows*cell)/2;
const cards=[];for(let i=0;i<NC/2;i++)cards.push({s:i,f:0,up:0,own:-1},{s:i,f:0,up:0,own:-1});for(let i=cards.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[cards[i],cards[j]]=[cards[j],cards[i]]}
const sc=[0,0],known={};let turn=0,open=[],wait=0,aiT=1,found=0;
const flip=i=>{const k=cards[i];if(k.up||k.own>=0||open.length>1)return;k.up=1;open.push(i);snd(520,.05);if(Math.random()<LV([.3,.55,.8]))known[i]=k.s;{const fg=LV([.34,.24,.15])*(1+(NC-16)/40);for(const j in known)if(+j!=i&&!open.includes(+j)&&Math.random()<fg)delete known[j]}if(open.length==2)wait=cards[open[0]].s==cards[open[1]].s?.6:1.1};
const resolve=()=>{const[a,b]=open;if(cards[a].s==cards[b].s){cards[a].own=cards[b].own=turn;sc[turn]++;found++;snd(800,.25,'triangle');[a,b].forEach(i=>spark(gx+(i%cols)*cell+cell/2,gy+Math.floor(i/cols)*cell+cell/2,turn?R:B,14));delete known[a];delete known[b];open=[];aiT=.8;if(found==NC/2)setTimeout(()=>{if(cur===api&&!over)fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},500)}else{cards[a].up=cards[b].up=0;turn=1-turn;snd(200,.15);open=[];aiT=.8}};
const aiPick=()=>{const free=cards.map((k,i)=>i).filter(i=>!cards[i].up&&cards[i].own<0);if(!free.length)return;let pick=-1;
if(Math.random()<LV([.3,.15,.06]))pick=free[Math.random()*free.length|0];
else if(!open.length){const kn=Object.keys(known).map(Number).filter(i=>free.includes(i));for(const i of kn)for(const j of kn)if(i<j&&known[i]==known[j])pick=i;if(pick<0){const un=free.filter(i=>!(i in known)),pl=un.length?un:free;pick=pl[Math.random()*pl.length|0]}}
else{const f=open[0],m=Object.keys(known).map(Number).find(i=>i!=f&&free.includes(i)&&known[i]==cards[f].s);if(m!=null)pick=m;else{const un=free.filter(i=>i!=f&&!(i in known)),pl=un.length?un:free.filter(i=>i!=f);pick=pl[Math.random()*pl.length|0]}}
flip(pick)};
const api={first(f){turn=f},who(){return turn},click(x,y){if(open.length>1||(S.cpu&&turn==1))return;const c0=Math.floor((x-gx)/cell),r0=Math.floor((y-gy)/cell);if(c0>=0&&c0<cols&&r0>=0&&r0<rows)flip(r0*cols+c0)},
update(dt){cards.forEach(k=>{const t=k.up?1:0;k.f+=Math.sign(t-k.f)*Math.min(Math.abs(t-k.f),dt*5)});
if(open.length==2){wait-=dt;if(wait<=0)resolve();return}
if(S.cpu&&turn==1){aiT-=dt;if(aiT<=0){aiPick();aiT=.7+rnd(0,.3)}}},
draw(){bg('#20103a','#0e0a20');const col=turn?R:B;gl(col,26);c.strokeStyle=col+'aa';c.lineWidth=3;c.beginPath();c.roundRect(gx-10,gy-8,cols*cell+20,rows*cell+16,22);c.stroke();ng();
cards.forEach((k,i)=>{const x=gx+(i%cols)*cell+cell/2,y=gy+Math.floor(i/cols)*cell+cell/2,w2=cell-10,sx=Math.abs(Math.cos(k.f*Math.PI));c.save();c.translate(x,y);c.scale(Math.max(.02,sx),1);
if(k.f>.5){c.globalAlpha=k.own>=0?.88:1;rr(-w2/2,-w2/2,w2,w2,12,'#fffbeb');c.lineWidth=5;c.strokeStyle=k.own>=0?(k.own?R:B):PC[k.s];c.beginPath();c.roundRect(-w2/2,-w2/2,w2,w2,12);c.stroke();c.font=((w2*.55)|0)+'px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';c.fillStyle='#000';c.fillText(SY[k.s],0,w2*.2)}
else{const g=c.createLinearGradient(-w2/2,-w2/2,w2/2,w2/2);g.addColorStop(0,'#6366f1');g.addColorStop(1,'#3730a3');c.fillStyle=g;c.beginPath();c.roundRect(-w2/2,-w2/2,w2,w2,12);c.fill();c.strokeStyle='#fbbf24aa';c.lineWidth=2;c.beginPath();c.roundRect(-w2/2+6,-w2/2+6,w2-12,w2-12,8);c.stroke();c.font='bold '+((w2*.4)|0)+'px system-ui';c.fillStyle='#fbbf24cc';c.fillText('✦',0,w2*.14)}
c.restore()});
hud(sc[0],sc[1],nm(turn)+' ist dran · Paare '+found+'/'+NC/2)}};return api};
