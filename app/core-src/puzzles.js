/* ===== Spinner War ===== */
const spinner=()=>{const G=Math.ceil(S.t/2),s=[0,0],cx=W/2,cy=262,RR_=26;let p,w,out,ot,rad,tm,pickups=[],spawnIn=2;
const rs=()=>{p=[{x:cx-110,y:cy,vx:0,vy:0,sp:1,a:0},{x:cx+110,y:cy,vx:0,vy:0,sp:1,a:0}];w=1.5;out=-1;ot=0;rad=200;tm=0;pickups=[];spawnIn=2;p.forEach(q=>{q.buff=null;q.buffTime=0})};rs();
return{update(dt){if(w>0)w-=dt;else{tm+=dt;rad=Math.max(125,200-tm*2.6);spawnIn-=dt;if(spawnIn<=0&&out<0){const a=rnd(0,Math.PI*2),r=rnd(25,rad-55);pickups.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,type:Math.floor(rnd(0,3)),life:7});spawnIn=rnd(4,6)}pickups.forEach(u=>u.life-=dt);pickups=pickups.filter(u=>u.life>0)}
for(let i=0;i<2;i++){const q=p[i],o=p[1-i];q.buffTime=Math.max(0,q.buffTime-dt);if(!q.buffTime)q.buff=null;for(const u of pickups)if(w<=0&&u.life>0&&Math.hypot(q.x-u.x,q.y-u.y)<RR_+14){q.buff=u.type;q.buffTime=4.5;u.life=0;spark(u.x,u.y,['#fbbf24','#a78bfa','#4ade80'][u.type],20);snd(880,.12)}let dx=0,dy=0;
if(w<=0&&out!=i){
if(i&&S.cpu){const k=LV([.55,.8,1]),d0=Math.hypot(q.x-cx,q.y-cy),d1=Math.hypot(o.x-q.x,o.y-q.y);
if(q.rest){if(q.sp>=LV([.8,.9,.95])||d1<95||d0>rad-60)q.rest=0}else if(q.sp<LV([.55,.5,.45])&&d1>130&&d0<rad-80&&!(pickups.some(u=>u.life>0&&Math.hypot(u.x-q.x,u.y-q.y)<110)))q.rest=1;
if(d0>rad-55){dx=cx-q.x;dy=cy-q.y}else if(q.rest){dx=dy=0}else if(q.buff===null&&pickups.some(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]))){const u=pickups.find(u=>u.life>0&&7-u.life>LV([2.4,1.7,1.2]));dx=u.x-q.x;dy=u.y-q.y;q.pu=1}else if(q.sp<.3&&d1>150){dx=dy=0}else{const od=Math.hypot(o.x-cx,o.y-cy)||1;dx=o.x+(o.x-cx)/od*28-q.x;dy=o.y+(o.y-cy)/od*28-q.y}
const l=Math.hypot(dx,dy);if(l>1){const kk=q.pu?k*.7:k;dx=dx/l*kk;dy=dy/l*kk}else dx=dy=0;q.pu=0;if(DI()==0&&Math.sin(tm*1.7+1)>.7){dx*=-.4;dy*=-.4}}
else{dx=kx(i);dy=ky(i);for(const id in PT){const u=PT[id];if(!S.cpu&&(i?u.x0<400:u.x0>=400))continue;const jx=u.x-u.x0,jy=u.y-u.y0,jl=Math.hypot(jx,jy);if(jl>10){const k=Math.min(1,jl/60);dx+=jx/jl*k;dy+=jy/jl*k}}const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}}}
const mg=Math.hypot(dx,dy);q.sp=cl(q.sp+(mg<.15?.12:-.05*mg)*dt-.03*dt,0,1);
if(q.buff===2)q.sp=cl(q.sp+dt*.55,0,1);const ctl=(.4+.6*q.sp)*(q.buff===0?1.55:1);if(q.sp<.2&&w<=0){dx+=Math.sin(tm*9+i*3)*.7;dy+=Math.cos(tm*7+i)*.7}
q.vx+=dx*620*ctl*dt;q.vy+=dy*620*ctl*dt;const f=Math.exp(-1.7*dt);q.vx*=f;q.vy*=f;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=(2+q.sp*14)*dt*(i?-1:1)}
const a=p[0],b=p[1],ex=b.x-a.x,ey=b.y-a.y,d=Math.hypot(ex,ey);
if(d<RR_*2&&d>0){const nx=ex/d,ny=ey/d,ov=RR_*2-d,ma=(1+a.sp*1.2)*(a.buff===1?2:1),mb=(1+b.sp*1.2)*(b.buff===1?2:1);a.x-=nx*ov*mb/(ma+mb);a.y-=ny*ov*mb/(ma+mb);b.x+=nx*ov*ma/(ma+mb);b.y+=ny*ov*ma/(ma+mb);const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
if(vr<0){const j=-2.1*vr/(1/ma+1/mb);a.vx-=j*nx/ma;a.vy-=j*ny/ma;b.vx+=j*nx/mb;b.vy+=j*ny/mb;const ls=Math.min(.12,-vr/3200);a.sp=Math.max(0,a.sp-ls*(.5+b.sp*.5));b.sp=Math.max(0,b.sp-ls*(.5+a.sp*.5));snd(200+b.sp*300,.06);spark((a.x+b.x)/2,(a.y+b.y)/2,'#67e8f9',10)}}
if(out<0){for(let i=0;i<2;i++)if(Math.hypot(p[i].x-cx,p[i].y-cy)>rad){out=i;ot=1.1;snd(200,.3,'sawtooth');break}}
else{ot-=dt;if(ot<=0){const wn=1-out;s[wn]++;if(s[wn]>=G)fin(wn+1);else rs()}}},
draw(){bg('#05060f','#0b1030');c.textAlign='center';const g=c.createRadialGradient(cx,cy,10,cx,cy,rad);g.addColorStop(0,'#1e2a5c');g.addColorStop(1,'#0f1738');
c.fillStyle='#0006';c.beginPath();c.arc(cx+6,cy+12,rad+8,0,7);c.fill();gl('#22d3ee',22);c.fillStyle=g;c.beginPath();c.arc(cx,cy,rad,0,7);c.fill();c.strokeStyle='#22d3ee';c.lineWidth=5;c.stroke();ng();
c.strokeStyle='#22d3ee33';c.lineWidth=2;for(let r=40;r<rad;r+=40){c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}for(let k=0;k<8;k++){const a=k*Math.PI/4+tm*.1;c.beginPath();c.moveTo(cx+Math.cos(a)*20,cy+Math.sin(a)*20);c.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);c.stroke()}
pickups.filter(u=>u.life>0).forEach(u=>{const co=['#fbbf24','#a78bfa','#4ade80'][u.type];circ(u.x,u.y,18+Math.sin(tm*5)*2,co);c.font='bold 19px system-ui';c.fillStyle='#0b1030';c.fillText(['↯','◆','+'][u.type],u.x,u.y+7)});
p.forEach((q,i)=>{if(q.buff!==null){c.strokeStyle=['#fbbf24','#a78bfa','#4ade80'][q.buff];c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,34,-Math.PI/2,-Math.PI/2+Math.PI*2*q.buffTime/4.5);c.stroke()}const k=out==i?Math.max(0,ot/1.1):1,r=RR_*k,col=i?R:B;circ(q.x+4,q.y+8,r,'#0006');gl(col,14+q.sp*14);circ(q.x,q.y,r,col);ng();c.save();c.translate(q.x,q.y);c.rotate(q.a);c.strokeStyle='#e2e8f0';c.lineWidth=5*k;for(let n=0;n<6;n++){c.beginPath();c.arc(0,0,r*.92,n*1.047,n*1.047+.55);c.stroke()}c.restore();circ(q.x,q.y,r*.55,'#0f172a');circ(q.x,q.y,r*.3,col);circ(q.x-r*.12,q.y-r*.12,r*.1,'#fff9')});
[0,1].forEach(i=>{const x=i?560:40;rr(x,80,200,10,5,'#0008');rr(x,80,200*p[i].sp,10,5,i?R:B);c.font='11px system-ui';c.fillStyle='#fff9';c.textAlign='left';c.fillText(p[i].buff===null?'Spin':['Turbo','Panzer','Spin-Regeneration'][p[i].buff]+' · '+p[i].buffTime.toFixed(1)+' s',x,76);c.textAlign='center'});
for(const id in PT){const u=PT[id];c.strokeStyle='#ffffff55';c.lineWidth=3;c.beginPath();c.arc(u.x0,u.y0,50,0,7);c.stroke();const jx=u.x-u.x0,jy=u.y-u.y0,l=Math.hypot(jx,jy)||1,k=Math.min(1,50/l);circ(u.x0+jx*k,u.y0+jy*k,18,'#ffffff55')}
if(w>0){c.font='bold 80px system-ui';c.fillStyle='#67e8f9';c.fillText(Math.ceil(w*2),cx,cy+28)}
hud(s[0],s[1],'Erster mit '+G+' Siegen · Stillstehen lädt Spin auf, Bewegen kostet Spin')}}};
RULES.spinner='Zwei Kreisel in einer schrumpfenden Arena. Dein Spin gibt Wucht, Masse und Kontrolle: Er sinkt mit der Zeit und beim Fahren, lädt sich aber auf, wenn du ruhig stehst. Wer die Arena verlässt, verliert die Runde. Sammle Upgrades: Gelb = Turbo, Violett = doppelte Masse, Grün = Spin-Regeneration. Jeder Buff hält 4,5 Sekunden.';
GAMES.push({id:'spinner',n:'Spinner War',ic:'🌀',d:'Kreisel-Duell mit Spin-Energie.',cat:'Arcade',mk:spinner,h:'Spieler 1: WASD · Spieler 2: Pfeiltasten · Touch: Finger auf der eigenen Seite ziehen (Joystick)'});
/* ===== Color Clash ===== */
const clash=()=>{
  const N=7,CELL=48,X=54,Y=110,COL=['#ef766c','#f6c85c','#67c99c','#65b9ed','#ae91e8'],LT=['#ffa59c','#ffe59a','#a0f0c8','#9bdcff','#d6bfff'],MARK=['●','◆','▲','■','✦'],sc=[0,0],moves=[0,0],limit=S.t*2,Z=S.anim?1:.35;
  let board=[],turn=0,selected=-1,hint=-1,phase=0,clearing=[],combo=0,message='Stein antippen, dann einen Nachbarn.',aiTime=.8,done=false,elapsed=0,gesture=null,pt=0,pend=null,lastSw=null,lsT=9,turnT=9,shake=0,aiPick=null,burst=false,initDrop=false,shown=[0,0];
  const NN=N*N,fy=Array(NN).fill(0),vy=Array(NN).fill(0),sq=Array(NN).fill(0),tw=Array(NN).fill(null),pops=[];
  const px=i=>X+i%N*CELL,py=i=>Y+(i/N|0)*CELL,adj=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))===1;
  const matches=b=>{const marked=new Set();for(let axis=0;axis<2;axis++)for(let line=0;line<N;line++){let start=0;while(start<N){let end=start+1,idx=axis?start*N+line:line*N+start;while(end<N&&b[axis?end*N+line:line*N+end]===b[idx])end++;if(end-start>=3&&b[idx]>=0){for(let n=start;n<end;n++)marked.add(axis?n*N+line:line*N+n);if(end-start>=4)for(let n=0;n<N;n++)marked.add(axis?n*N+line:line*N+n)}start=end}}return[...marked]};
  const options=()=>{const result=[];for(let i=0;i<N*N;i++)for(const j of[i%N<N-1?i+1:-1,i+N<N*N?i+N:-1]){if(j<0)continue;const b=board.slice();[b[i],b[j]]=[b[j],b[i]];const m=matches(b);if(m.length)result.push({i,j,value:m.length+m.filter(k=>b[k]===mission()).length*.6})}return result};
  const mission=()=>Math.floor((moves[0]+moves[1])/2)%5;
  const refillBoard=()=>{for(let tries=0;tries<100;tries++){board=[];for(let i=0;i<N*N;i++){let choices=[0,1,2,3,4];if(i%N>1&&board[i-1]===board[i-2])choices=choices.filter(v=>v!==board[i-1]);if(i>=N*2&&board[i-N]===board[i-N*2])choices=choices.filter(v=>v!==board[i-N]);board.push(choices[Math.floor(Math.random()*choices.length)])}if(options().length)return}};
  /* Das ganze Feld faellt von oben ein (Spielstart / neues Feld) */
  const dropIn=()=>{refillBoard();for(let i=0;i<NN;i++){fy[i]=S.anim?-(N+1)*CELL-(i%N)*26:0;vy[i]=0;tw[i]=null}phase=3;initDrop=true;selected=-1;hint=-1};
  dropIn();
  let activeMission=mission();
  const beginClear=m=>{clearing=m;phase=2;pt=0;burst=false;combo++;const bonus=m.filter(i=>board[i]===activeMission).length,gain=(m.length*10+bonus*10)*combo;sc[turn]+=gain;message=combo>1?'KASKADE ×'+combo+'!':m.length>=7?'REIHEN-BLAST!':'MATCH!';snd(430+combo*120,.12);
    let cx=0,cy=0;m.forEach(i=>{cx+=px(i)+24;cy+=py(i)+24});pops.push({x:cx/m.length,y:cy/m.length,t:0,txt:'+'+gain,big:combo>1||m.length>=7,combo,col:LT[board[m[0]]]})};
  const resolve=()=>{clearing.forEach(i=>board[i]=-1);for(let x=0;x<N;x++){const col=[];for(let y=N-1;y>=0;y--)if(board[y*N+x]>=0)col.push([board[y*N+x],y]);const cnt=N-col.length;for(let y=N-1;y>=0;y--){const k=N-1-y,idx=y*N+x;if(k<col.length){board[idx]=col[k][0];fy[idx]=(col[k][1]-y)*CELL}else{board[idx]=Math.floor(rnd(0,5));fy[idx]=-cnt*CELL}vy[idx]=0;if(!S.anim)fy[idx]=0}}clearing=[];phase=3};
  const swap=(i,j)=>{if(phase||done||!adj(i,j))return;const b=board.slice();[b[i],b[j]]=[b[j],b[i]];const m=matches(b),dx=px(j)-px(i),dy=py(j)-py(i);lastSw=[i,j];lsT=0;hint=-1;pt=0;
    if(!m.length){tw[i]={x:dx*.55,y:dy*.55,t:0,d:.3*Z,k:'bad'};tw[j]={x:-dx*.55,y:-dy*.55,t:0,d:.3*Z,k:'bad'};pend={bad:1,j};phase=1;message='Kein Treffer – mindestens drei gleiche verbinden.';snd(180,.08);return}
    board=b;tw[i]={x:dx,y:dy,t:0,d:.24*Z,k:'in'};tw[j]={x:-dx,y:-dy,t:0,d:.24*Z,k:'in'};selected=-1;combo=0;activeMission=mission();pend={m};phase=1;snd(520,.05)};
  const endTurn=()=>{moves[turn]++;turn=1-turn;turnT=0;aiTime=.8;aiPick=null;message='Stein antippen, dann einen Nachbarn.';if(moves[0]>=limit&&moves[1]>=limit){done=true;LS=[sc[0],sc[1]];window.RX='Match-3 · ';fin(sc[0]>sc[1]?1:sc[1]>sc[0]?2:0);return}if(!options().length){dropIn();message='Keine Züge mehr · neues Feld!'}};
  const index=(x,y)=>{const a=Math.floor((x-X)/CELL),b=Math.floor((y-Y)/CELL);return a>=0&&a<N&&b>=0&&b<N?b*N+a:-1};
  const human=()=>!phase&&!done&&!(S.cpu&&turn===1);
  const E=u=>{u=Math.max(0,Math.min(1,u));const a=u-1;return 1+2.2*a*a*a+1.2*a*a};
  const off=i=>{const w=tw[i];if(!w)return[0,0];const u=Math.min(1,w.t/w.d);if(w.k=='bad'){const b=Math.sin(Math.PI*u);return[w.x*b,w.y*b]}const p=E(u);return[w.x*(1-p),w.y*(1-p)]};
  const tile=(x,y,v,sx=1,sy=1,a=1,glow=0,flash=0,mis=0)=>{const w=CELL-6;c.save();c.globalAlpha=a;c.translate(x+24,y+24);c.scale(sx,sy);if(glow&&S.anim){c.shadowColor=COL[v];c.shadowBlur=glow}const g=c.createLinearGradient(0,-w/2,0,w/2);g.addColorStop(0,LT[v]);g.addColorStop(1,COL[v]);c.fillStyle=g;c.beginPath();c.roundRect(-w/2,-w/2,w,w,11);c.fill();c.shadowBlur=0;
    c.strokeStyle='#00000030';c.lineWidth=2;c.beginPath();c.roundRect(-w/2+1,-w/2+1,w-2,w-2,10);c.stroke();rr(-w/2+5,-w/2+4,w-10,w*.36,8,'#ffffff3a');textAt(MARK[v],0,8,24,'#172338');
    if(mis){c.strokeStyle='#ffffffaa';c.lineWidth=2;c.globalAlpha=a*(.25+.2*Math.sin(elapsed*4));c.beginPath();c.roundRect(-w/2+3,-w/2+3,w-6,w-6,9);c.stroke()}
    if(flash>0){c.globalAlpha=Math.min(1,flash)*.8*a;rr(-w/2,-w/2,w,w,11,'#fff')}c.restore()};
  const ring=(i,col,al,grow=0,dash=0,lw=3)=>{c.save();c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=lw;if(dash)c.setLineDash([6,5]);c.beginPath();c.roundRect(px(i)+1-grow,py(i)+1-grow,CELL-2+grow*2,CELL-2+grow*2,12);c.stroke();c.restore()};
  return{first(f){turn=f},who(){return phase||done?9:turn},click(x,y){if(!human())return;const i=index(x,y);if(i<0)return;if(selected===i){selected=-1;return}if(selected>=0&&adj(selected,i))swap(selected,i);else selected=i},
    dragStart(x,y){if(human())gesture={i:index(x,y),x,y}},dragEnd(x,y){if(gesture&&human()&&Math.hypot(x-gesture.x,y-gesture.y)>22){const j=index(x,y);if(j>=0&&gesture.i>=0)swap(gesture.i,j)}gesture=null},dragCancel(){gesture=null},
    key(k){if(!human())return;if(selected<0)selected=24;const d={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,ArrowUp:-N,KeyW:-N,ArrowDown:N,KeyS:N}[k];if(d){const j=selected+d;if(j>=0&&j<N*N&&adj(selected,j)){if(K.Space||K.Enter)swap(selected,j);else selected=j}}},
    update(dt){elapsed+=dt;lsT+=dt;turnT+=dt;shake=Math.max(0,shake-dt*2.5);
      for(let i=0;i<NN;i++){const w=tw[i];if(w){w.t+=dt;if(w.t>=w.d)tw[i]=null}if(sq[i]>0)sq[i]=Math.max(0,sq[i]-dt*.6);if(fy[i]!==0||vy[i]!==0){vy[i]=Math.min(vy[i]+2400*dt,1500);fy[i]+=vy[i]*dt;if(fy[i]>=0){if(vy[i]>380){sq[i]=.13;vy[i]=-vy[i]*.2}else vy[i]=0;fy[i]=0}}}
      for(let k=pops.length-1;k>=0;k--){pops[k].t+=dt;if(pops[k].t>1.2)pops.splice(k,1)}
      [0,1].forEach(p=>{shown[p]+=(sc[p]-shown[p])*Math.min(1,dt*9);if(Math.abs(sc[p]-shown[p])<.5)shown[p]=sc[p]});
      if(done)return;
      if(phase==1){pt+=dt;if(pt>=(pend.bad?.3*Z:.24*Z)){if(pend.bad){phase=0;selected=pend.j}else beginClear(pend.m)}return}
      if(phase==2){pt+=dt;const T=.42*Z;if(!burst&&pt>=.12*Z){burst=true;clearing.forEach(i=>spark(px(i)+24,py(i)+24,COL[board[i]],7));if(combo>1||clearing.length>=7)shake=.5}if(pt>=T)resolve();return}
      if(phase==3){for(let i=0;i<NN;i++)if(fy[i]!==0||vy[i]!==0||tw[i])return;if(initDrop){initDrop=false;phase=0;return}const m=matches(board);if(m.length)beginClear(m);else{phase=0;endTurn()}return}
      if(S.cpu&&turn===1){aiTime-=dt;
        if(!aiPick&&aiTime<=.6){const opts=options().sort((a,b)=>b.value-a.value),o=opts[DI()===0?Math.floor(rnd(0,opts.length)):0];if(o){aiPick=o;selected=o.i;snd(380,.04)}else{dropIn();aiTime=.8}}
        if(aiPick){if(aiTime<=.3)hint=aiPick.j;if(aiTime<=0){const o=aiPick;aiPick=null;hint=-1;selected=-1;swap(o.i,o.j)}}}},
    draw(){bg('#171c31','#292443');c.save();if(shake>0&&S.anim)c.translate(rnd(-1,1)*shake*7,rnd(-1,1)*shake*7);
      const tc=turn?R:B,live=!phase&&!done;rr(42,98,360,360,18,'#ffffff0c');
      c.save();c.globalAlpha=live?.55+.3*Math.sin(elapsed*4):.3;c.strokeStyle=tc;c.lineWidth=3;c.beginPath();c.roundRect(41,97,362,362,19);c.stroke();c.restore();
      c.save();c.beginPath();c.roundRect(42,98,360,360,18);c.clip();
      const mis=activeMission,T=.42*Z,order=[];
      for(let i=0;i<NN;i++)if(i!==selected)order.push(i);if(selected>=0)order.push(selected);
      order.sort((a,b)=>((tw[a]?1:0)-(tw[b]?1:0))||0);
      if(selected>=0&&human()){for(const j of[selected-1,selected+1,selected-N,selected+N])if(j>=0&&j<NN&&adj(selected,j))ring(j,'#ffffff',.3+.25*Math.sin(elapsed*7),0,1,2)}
      for(const i of order){const v=board[i];if(v<0)continue;let x=px(i),y=py(i)+fy[i],sx=1,sy=1,a=1,glow=0,fl=0;const[ox,oy]=off(i);x+=ox;y+=oy;
        if(sq[i]>0){sx=1+sq[i];sy=1-sq[i];y+=(1-sy)*CELL*.4}
        if(clearing.includes(i)){const u=Math.min(1,pt/T);if(u<.3){const q=u/.3;sx=sy=1+.22*q;fl=q;glow=16}else{const q=(u-.3)/.7;sx=sy=1.22*Math.pow(1-q,1.4);a=1-q*q;fl=1-q*.6;glow=16}}
        else if(i===selected){sx=sy=1.1+.03*Math.sin(elapsed*8);glow=20;y-=3}
        else if(tw[i])glow=14;
        tile(x,y,v,sx,sy,a,glow,fl,v===mis&&!clearing.includes(i));
        if(tw[i]&&tw[i].k=='bad'){const u=tw[i].t/tw[i].d;c.save();c.globalAlpha=Math.sin(Math.PI*u)*.55;rr(x+3,y+3,CELL-6,CELL-6,11,'#ff3b3b');c.restore()}}
      if(selected>=0&&human()){ring(selected,'#fff',.9,2+Math.sin(elapsed*8)*1.5,0,3)}
      if(hint>=0){ring(hint,tc,.9,2+Math.sin(elapsed*12)*2,1,3)}
      if(lastSw&&lsT<.7&&phase&&phase<3){const al=1-lsT/.7;lastSw.forEach(i=>ring(i,'#fff',al*.9,3*(1-al)+1,0,3))}
      c.restore();
      pops.forEach(p=>{const u=p.t/1.2,s=(p.big?1.5:1)*(u<.15?.6+u/.15*.6:1.2-.2*Math.min(1,(u-.15)*3));c.save();c.globalAlpha=Math.min(1,(1-u)*2);c.translate(p.x,p.y-u*46);c.scale(s,s);c.lineWidth=5;c.strokeStyle='#172338';c.font='800 24px system-ui';c.textAlign='center';c.strokeText(p.txt,0,0);c.fillStyle=p.col;c.fillText(p.txt,0,0);if(p.combo>1){c.font='800 14px system-ui';c.strokeText('KASKADE ×'+p.combo,0,18);c.fillStyle='#fff';c.fillText('KASKADE ×'+p.combo,0,18)}c.restore()});
      c.restore();
      const tp=turnT<.35?1+.18*Math.sin(turnT/.35*Math.PI):1;c.save();c.translate(594,168);c.scale(tp,tp);textAt((turn?n2():n1)+' ist dran',0,0,21,tc);c.restore();
      rr(560,176,68,4,2,tc+'aa');
      textAt('COLOR CLASH',594,132,26,'#f8eee5','800');rr(450,191,288,93,15,'#ffffff0c');textAt('FARBAUFTRAG · DOPPELTE PUNKTE',594,216,12,'#c3b9db');c.save();c.shadowColor=COL[mission()];c.shadowBlur=S.anim?10+6*Math.sin(elapsed*4):0;circ(548,250,18,COL[mission()]);c.restore();textAt(MARK[mission()],548,257,20,'#172338');textAt('Kombos planen',643,255,17);
      textAt('3 verbinden → Punkte',594,316,16,'#d1d5e6');textAt('4 verbinden → ganze Reihe',594,345,16,'#d1d5e6');textAt('Kaskaden → Multiplikator',594,374,16,'#d1d5e6');
      c.save();c.globalAlpha=message.startsWith('Kein')?.6+.4*Math.sin(elapsed*14):1;textAt(message,594,421,13,message.startsWith('Kein')?'#ff8a80':'#f6c85c');c.restore();
      hud(Math.round(shown[0]),Math.round(shown[1]),'Zug '+Math.min(moves[turn]+1,limit)+' / '+limit+' · Tauschen, kombinieren, Kaskaden auslösen');
    }
  };
};
RULES.clash='Tausche zwei benachbarte Steine und bilde mindestens drei gleiche Farben. Vierer-Reihen sprengen die ganze Reihe oder Spalte. Fallende Steine können Kaskaden mit Multiplikator auslösen. Die Auftragsfarbe zählt doppelt und wechselt nach je zwei Zügen. Beide haben Ziel × 2 gültige Züge; die meisten Punkte gewinnen. Ungültige Tausche kosten keinen Zug.';
GAMES.push({id:'clash',n:'Color Clash',ic:'🎨',d:'Match-3-Duell mit Kaskaden und Farbaufträgen.',cat:'Puzzle',mk:clash,h:'Zwei Nachbarsteine antippen oder einen Stein auf seinen Nachbarn wischen · Tastatur: Pfeile/WASD wählen; Leertaste/Enter halten + Richtung tauscht'});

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
RULES.memory='Decke abwechselnd zwei Karten auf. Ein Paar gibt einen Punkt und noch einen Zug, sonst wird verdeckt und der andere ist dran. Wer mehr Paare findet, gewinnt. Ziel 3 / 5 / 7 = 16 / 24 / 36 Karten.';
GAMES.push({id:'memory',n:'Memory Duel',ic:'🃏',d:'Finde mehr Paare als dein Gegner.',cat:'Puzzle',mk:memory,h:'Karte antippen oder anklicken – abwechselnd, wer ein Paar findet, bleibt am Zug · Ziel 3 / 5 / 7 wählt 16 / 24 / 36 Karten'});
/* ===== Sudoku ===== */
const SUDO=(()=>{
 const U=[];for(let r=0;r<9;r++){const a=[];for(let k=0;k<9;k++)a.push(r*9+k);U.push(a)}
 for(let k=0;k<9;k++){const a=[];for(let r=0;r<9;r++)a.push(r*9+k);U.push(a)}
 for(let b=0;b<9;b++){const a=[],r0=b-b%3,c0=b%3*3;for(let i=0;i<3;i++)for(let j=0;j<3;j++)a.push((r0+i)*9+c0+j);U.push(a)}
 const P=[];for(let i=0;i<81;i++){const s=new Set();for(const u of U)if(u.includes(i))for(const j of u)if(j!=i)s.add(j);P.push([...s])}
 const pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},dg=m=>32-Math.clz32(m&-m);
 const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const cands=g=>{const m=new Int16Array(81);for(let i=0;i<81;i++)if(!g[i]){let x=511;for(const p of P[i])if(g[p])x&=~(1<<(g[p]-1));m[i]=x}return m};
 const fill=g=>{let bi=-1,bm=0,bc=10;for(let i=0;i<81;i++)if(!g[i]){let x=511;for(const p of P[i])if(g[p])x&=~(1<<(g[p]-1));const n=pc(x);if(n<bc){bc=n;bi=i;bm=x;if(n<2)break}}if(bi<0)return true;if(!bc)return false;const ds=[];for(let d=1;d<10;d++)if(bm&(1<<(d-1)))ds.push(d);sh(ds);for(const d of ds){g[bi]=d;if(fill(g))return true}g[bi]=0;return false};
 /* sichere Züge: Naked Singles (ein Kandidat im Feld) und Hidden Singles (Ziffer passt in der Zeile/Spalte/dem Block nur in ein Feld) */
 const sure=(g,cm)=>{const o=new Map();
  for(let i=0;i<81;i++)if(!g[i]&&pc(cm[i])==1)o.set(i,{i,d:dg(cm[i]),h:0});
  for(const u of U)for(let d=1;d<10;d++){const b=1<<(d-1);let n=0,w=-1;for(const i of u)if(!g[i]&&cm[i]&b){n++;w=i;if(n>1)break}if(n==1&&!o.has(w))o.set(w,{i:w,d,h:1})}
  return[...o.values()]};
 const solves=g0=>{const g=Int8Array.from(g0);for(;;){const cm=cands(g);let e=0;for(let i=0;i<81;i++)if(!g[i]){e++;if(!cm[i])return false}if(!e)return true;const s=sure(g,cm);if(!s.length)return false;for(const m of s)g[m.i]=m.d}};
 /* Rätsel: punktsymmetrisch, eindeutig lösbar und ganz ohne Raten (nur Singles) – E = gewünschte Zahl leerer Felder */
 const make=E=>{let best=null;
  for(let t=0;t<12;t++){const sol=new Int8Array(81);fill(sol);const pz=Int8Array.from(sol);let rem=0;
   for(const i of sh([...Array(41).keys()])){if(rem>=E)break;const j=80-i,a=pz[i],b=pz[j];pz[i]=0;pz[j]=0;if(solves(pz))rem+=i==j?1:2;else{pz[i]=a;pz[j]=b}}
   if(!best||rem>best.rem)best={sol,pz,rem};if(rem>=E)break}
  return best};
 return{U,P,pc,dg,sh,cands,sure,make}})();
const sudoku=()=>{const{U,P,pc,cands,sure,make}=SUDO,nm=i=>i?n2():n1,CO=i=>i?R:B,INK='#1b1a17',PAPER='#fffdf5';
const solo=isSolo(),NE=solo?LI([34,42,50]):({3:30,5:40,7:50}[S.t]||40),pz=make(NE),sol=pz.sol,g=Int8Array.from(pz.pz),giv=Int8Array.from(pz.pz),own=new Int8Array(81).fill(-1),pop=new Float32Array(81);
const sc=[0,0],mis=[0,0];let pt=0,turn=0,sel=-1,hd=0,bad=null,ai=null,aiT=1.4,notes=0,fl=[],done=0,tt=0,cm=cands(g),th=!!window.NOFIN;
const left=()=>{let n=0;for(let i=0;i<81;i++)if(!g[i])n++;return n},cnt=d=>{let n=0;for(let i=0;i<81;i++)if(g[i]==d)n++;return n};
const pencil=new Int16Array(81);
const recalc=()=>{cm=cands(g)};
/* Layout: Querformat 800x480, Hochformat 480x800 (nur lokal) */
const lay=()=>{const por=V.por&&!ON;
 if(por){const cs=48,bx=24,by=170,pw=43.5,gp=5,py=by+cs*9+22,pad=[];for(let d=1;d<10;d++)pad.push({d,x:bx+(d-1)*(pw+gp),y:py,w:pw,h:66});
  return{por,cs,bx,by,pad,note:{x:bx,y:py+84,w:176,h:44},cards:[{x:84,y:46,w:154,h:84},{x:242,y:46,w:154,h:84}],PW:480,PH:800}}
 const cs=47,bx=189,by=28,pad=[];for(let d=1;d<10;d++)pad.push({d,x:628+((d-1)%3)*54,y:150+Math.floor((d-1)/3)*64,w:48,h:58});
 return{por,cs,bx,by,pad,note:{x:628,y:352,w:156,h:44},cards:[{x:16,y:34,w:156,h:96},{x:16,y:146,w:156,h:96}],PW:800,PH:480}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const cellXY=(i,L)=>[L.bx+(i%9)*L.cs+L.cs/2,L.by+Math.floor(i/9)*L.cs+L.cs/2];
const endTurn=()=>{sel=-1;hd=0;ai=null;if(solo)return;turn=1-turn;aiT=LV([2.8,1.9,1.1])+rnd(0,.8)};
const finish=()=>{done=1;sel=-1;hd=0;setTimeout(()=>{if(cur!==api||over)return;if(solo){const secs=Math.round(pt),bonus=Math.max(0,Math.round((NE*8-secs)/4));finSolo(Math.max(0,sc[0])+bonus,'Zeit '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')+' · Fehler '+mis[0]+' · Zeitbonus '+bonus)}else fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0)},1000)};
const place=(i,d)=>{if(done||bad||g[i]||d<1||d>9)return;const L=lay(),[x,y]=cellXY(i,L),col=CO(turn),k=pc(cm[i]);
 if(d==sol[i]){g[i]=d;pencil[i]=0;for(const p of P[i])pencil[p]&=~(1<<(d-1));own[i]=turn;pop[i]=1;sc[turn]+=k;recalc();fl.push({x,y,txt:'+'+k,col,t:1.2});spark(x,y,col,10);snd(560+k*40,.12,'triangle');setTimeout(()=>snd(840,.1,'triangle'),70);
  if(!left())finish();else endTurn()}
 else{mis[turn]++;sc[turn]-=2;bad={i,d,t:1,who:turn};fl.push({x,y,txt:'−2',col:'#dc2626',t:1.2});snd(150,.3,'sawtooth');sel=i}};
const press=d=>{if(done||bad)return;if(sel>=0&&!g[sel]){if(notes){pencil[sel]^=1<<(d-1);snd(500,.03)}else place(sel,d)}else if(cnt(d)<9){hd=hd==d?0:d;snd(500,.03)}};
const pick=i=>{if(done||bad)return;sel=i;hd=g[i]||0;snd(420,.03)};
/* Computer-Gegner: wählt sichere Züge (Naked/Hidden Singles), je nach Stufe mit Fehlgriffen und unterschiedlich geschickter Feldwahl */
const aiPick=()=>{const em=[];for(let i=0;i<81;i++)if(!g[i])em.push(i);if(!em.length)return null;
 const ss=sure(g,cm).map(m=>({i:m.i,d:sol[m.i],k:pc(cm[m.i])}));
 if(!ss.length||Math.random()<LV([.2,.09,.025])){const hard=em.filter(i=>pc(cm[i])<=3),pl=hard.length?hard:em,i=pl[Math.random()*pl.length|0],ds=[];for(let d=1;d<10;d++)if(cm[i]&(1<<(d-1)))ds.push(d);return{i,d:ds[Math.random()*ds.length|0]||1+(Math.random()*9|0)}}
 ss.sort((a,b)=>b.k-a.k);const r=Math.random(),n=ss.length,q=LV([.0,.55,.9]);
 /* schwer: fast immer das wertvollste Feld, einfach: eher zufällig */
 const idx=r<q?Math.min(n-1,Math.floor(Math.random()*Math.min(2,n))):Math.floor(Math.random()*n);return ss[idx]};
const mv=k=>{if(sel<0){sel=lastSel();hd=g[sel]||0;return}let r=Math.floor(sel/9),c0=sel%9;if(k=='L')c0=(c0+8)%9;if(k=='R')c0=(c0+1)%9;if(k=='U')r=(r+8)%9;if(k=='D')r=(r+1)%9;sel=r*9+c0;hd=g[sel]||0};
const lastSel=()=>{for(let i=0;i<81;i++)if(!g[i])return i;return 40};
const first=f=>{turn=f;aiT=1.5};
const api={first,who(){return turn},
 click(x,y){if(done||bad||(S.cpu&&turn==1))return;const L=lay();
  if(x>=L.bx&&x<L.bx+L.cs*9&&y>=L.by&&y<L.by+L.cs*9){pick(Math.floor((y-L.by)/L.cs)*9+Math.floor((x-L.bx)/L.cs));return}
  for(const b of L.pad)if(hit(b,x,y)){if(cnt(b.d)<9)press(b.d);return}
  if(hit(L.note,x,y)){notes=1-notes;snd(480,.04)}},
 key(k){if(done||bad||(S.cpu&&turn==1))return;let m=/^(?:Digit|Numpad)([1-9])$/.exec(k);if(m){if(cnt(+m[1])<9)press(+m[1]);return}
  if(k=='ArrowLeft'||k=='KeyA')mv('L');else if(k=='ArrowRight'||k=='KeyD')mv('R');else if(k=='ArrowUp'||k=='KeyW')mv('U');else if(k=='ArrowDown'||k=='KeyS')mv('D');
  else if(k=='Escape'||k=='Backspace'||k=='Delete'){sel=-1;hd=0}else if(k=='KeyN'){notes=1-notes}},
 update(dt){tt+=dt;if(!idle&&!done)pt+=dt;if(!window.NOFIN&&!ON&&!!V.por!=wantPor())setView();
  for(let i=0;i<81;i++)if(pop[i]>0)pop[i]=Math.max(0,pop[i]-dt*4);
  fl=fl.filter(f=>(f.t-=dt)>0);
  if(bad){bad.t-=dt;if(bad.t<=0){bad=null;endTurn()}return}
  if(done)return;
  if(S.cpu&&turn==1){aiT-=dt;if(aiT<=0){if(!ai){ai=aiPick();if(!ai)return;sel=ai.i;hd=0;aiT=.55}else{const a=ai;ai=null;place(a.i,a.d)}}}},
 draw(){const L=lay(),{por,cs,bx,by}=L,col=CO(turn);bg('#f6eed9','#e4d8ba');LS=solo?[Math.max(0,sc[0]),0]:[sc[0],sc[1]];
  c.save();if(th&&!por)c.translate(-86,0);c.textAlign='center';c.textBaseline='middle';
  const bw=cs*9,sh=(x,y,w,h,r,f)=>{rr(x+4,y+4,w,h,r,INK);rr(x,y,w,h,r,f)};
  /* Brett */
  sh(bx-8,by-8,bw+16,bw+16,12,PAPER);
  const sp=new Set();if(sel>=0){const r0=Math.floor(sel/9),c0=sel%9;for(let i=0;i<81;i++)if(Math.floor(i/9)==r0||i%9==c0||(Math.floor(Math.floor(i/9)/3)==Math.floor(r0/3)&&Math.floor(i%9/3)==Math.floor(c0/3)))sp.add(i)}
  for(let i=0;i<81;i++){const r=Math.floor(i/9),q=i%9,x=bx+q*cs,y=by+r*cs;
   c.fillStyle=((Math.floor(r/3)+Math.floor(q/3))&1)?'#f6efd9':PAPER;c.fillRect(x,y,cs,cs);
   if(own[i]>=0){c.fillStyle=CO(own[i])+'1c';c.fillRect(x,y,cs,cs)}
   if(sp.has(i)){c.fillStyle=col+'1f';c.fillRect(x,y,cs,cs)}
   if(hd&&g[i]==hd){c.fillStyle='#fbbf2477';c.fillRect(x,y,cs,cs)}
   if(i==sel){c.fillStyle=col+'44';c.fillRect(x,y,cs,cs)}
   if(bad&&bad.i==i){c.fillStyle='#ef444466';c.fillRect(x,y,cs,cs)}}
  c.strokeStyle='#cdbf9b';c.lineWidth=1;c.beginPath();for(let k=1;k<9;k++){if(k%3==0)continue;c.moveTo(bx+k*cs,by);c.lineTo(bx+k*cs,by+bw);c.moveTo(bx,by+k*cs);c.lineTo(bx+bw,by+k*cs)}c.stroke();
  c.strokeStyle=INK;c.lineWidth=3;c.beginPath();for(let k=0;k<=9;k+=3){c.moveTo(bx+k*cs,by);c.lineTo(bx+k*cs,by+bw);c.moveTo(bx,by+k*cs);c.lineTo(bx+bw,by+k*cs)}c.stroke();
  if(sel>=0){const x=bx+(sel%9)*cs,y=by+Math.floor(sel/9)*cs;gl(col,10);c.strokeStyle=col;c.lineWidth=3.5;c.strokeRect(x+2,y+2,cs-4,cs-4);ng()}
  /* Ziffern und Notizen */
  for(let i=0;i<81;i++){const x=bx+(i%9)*cs+cs/2,y=by+Math.floor(i/9)*cs+cs/2;
   if(bad&&bad.i==i){const sx=Math.sin(tt*60)*3*bad.t;c.font='bold '+(cs*.62|0)+'px system-ui';c.fillStyle='#dc2626';c.fillText(bad.d,x+sx,y+2);continue}
   if(g[i]){const pp=pop[i],s=1+pp*.45;c.save();c.translate(x,y+2);c.scale(s,s);c.font='bold '+(cs*.62|0)+'px system-ui';c.fillStyle=giv[i]?INK:CO(own[i]);if(!giv[i]){gl(CO(own[i]),pp*18)}c.fillText(g[i],0,0);ng();c.restore()}
   else if(pencil[i]){const m=pencil[i];c.font=(cs*.23|0)+'px system-ui';for(let d=1;d<10;d++)if(m&(1<<(d-1))){const hl=hd==d;c.fillStyle=hl?col:'#8f866c';if(hl)c.font='bold '+(cs*.27|0)+'px system-ui';c.fillText(d,x+((d-1)%3-1)*cs*.27,y+(Math.floor((d-1)/3)-1)*cs*.27+1);if(hl)c.font=(cs*.23|0)+'px system-ui'}}}
  /* Ziffernblock */
  for(const b of L.pad){const n=cnt(b.d),dead=n>=9,act=hd==b.d;c.globalAlpha=dead?.3:1;sh(b.x,b.y,b.w,b.h,10,act?'#fde68a':PAPER);
   c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.stroke();
   c.font='bold '+(por?28:30)+'px system-ui';c.fillStyle=INK;c.fillText(b.d,b.x+b.w/2,b.y+b.h/2-3);
   c.font='bold 11px system-ui';c.fillStyle='#6d665a';c.fillText(dead?'✓':9-n,b.x+b.w/2,b.y+b.h-10);c.globalAlpha=1}
  if(!th){const b=L.note;sh(b.x,b.y,b.w,b.h,10,notes?'#d9f2e6':PAPER);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.roundRect(b.x,b.y,b.w,b.h,10);c.stroke();c.font='bold 15px system-ui';c.fillStyle=INK;c.fillText('✎ Notizmodus '+(notes?'an':'aus'),b.x+b.w/2,b.y+b.h/2+1)}
  /* Spielerkarten */
  if(!th)for(let i=0;i<2;i++){const k=L.cards[i],cc=CO(i),act=!solo&&turn==i&&!done,tm=solo&&i==1,ps=Math.round(pt);
   if(act){gl(cc,18+6*Math.sin(tt*5));c.fillStyle=cc;c.beginPath();c.roundRect(k.x-5,k.y-5,k.w+10,k.h+10,16);c.fill();ng()}
   sh(k.x,k.y,k.w,k.h,12,PAPER);c.fillStyle=tm?'#4b4a44':cc;c.beginPath();c.roundRect(k.x,k.y,k.w,26,[12,12,0,0]);c.fill();
   let t=tm?'Zeit':String(nm(i));if(t.length>13)t=t.slice(0,12)+'…';c.font='bold 14px system-ui';c.fillStyle='#fff';c.fillText(t,k.x+k.w/2,k.y+14);
   c.font='bold '+(por?36:42)+'px system-ui';c.fillStyle=tm?INK:cc;c.fillText(tm?Math.floor(ps/60)+':'+String(ps%60).padStart(2,'0'):solo?Math.max(0,sc[0]):sc[i],k.x+k.w/2,k.y+53);
   c.font='12px system-ui';c.fillStyle='#6d665a';c.fillText(tm?'Beste '+(highScore()||'–'):'Fehler '+mis[i]+(act?'  ·  am Zug':''),k.x+k.w/2,k.y+k.h-11)}
  /* Statuszeile */
  if(!th){let st=done?'Geschafft!':bad?'Falsch! −2 Punkte':sel>=0&&!g[sel]&&notes?'Notiz hinzufügen / entfernen':sel>=0&&!g[sel]?'Dieses Feld: +'+pc(cm[sel])+(pc(cm[sel])==1?' Punkt':' Punkte'):hd?'Ziffer '+hd+' markiert':(S.cpu&&turn==1?'Computer denkt …':'Feld wählen, dann Ziffer');
  c.font='bold 15px system-ui';c.fillStyle=INK;const info='Offen: '+left()+' Felder';
  if(por){c.fillStyle=done?INK:col;c.fillText(st,240,150);c.font='13px system-ui';c.fillStyle='#6d665a';c.textAlign='right';c.fillText(info,bx+bw,L.note.y+22);c.textAlign='center'}
  else{c.fillStyle=done?INK:col;c.font='bold 14px system-ui';const w=c.measureText(st).width;c.font='bold '+Math.min(14,14*150/w).toFixed(1)+'px system-ui';c.fillText(st,94,268);c.font='13px system-ui';c.fillStyle='#6d665a';c.fillText(info,94,292)}}
  /* Punktanzeigen */
  for(const f of fl){c.globalAlpha=Math.min(1,f.t*2);c.font='bold 24px system-ui';c.fillStyle=f.col;gl(f.col,8);c.fillText(f.txt,f.x,f.y-(1.2-f.t)*40);ng()}c.globalAlpha=1;
  c.restore()}};
if(window.NOFIN){const em=[];for(let i=0;i<81;i++)if(!g[i])em.push(i);SUDO.sh(em);const n=Math.floor(em.length*.45);for(let k=0;k<n;k++){const i=em[k];g[i]=sol[i];own[i]=k&1;sc[k&1]+=2}recalc();sel=em[n];turn=0}
return api};
RULES.sudoku='Ein gemeinsames Sudoku, ohne Raten lösbar. Ihr setzt abwechselnd genau eine Ziffer: Feld antippen, dann die Ziffer wählen. Richtig gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte – knifflige Felder sind mehr wert. Eine falsche Ziffer kostet 2 Punkte und der Gegner ist dran. Wer am Ende die meisten Punkte hat, gewinnt. Ziel 3 / 5 / 7 = 30 / 40 / 50 leere Felder.';
GAMES.push({id:'sudoku',solo:true,soloRules:'Löse das Sudoku allein und möglichst schnell – ohne Raten, jedes Rätsel hat genau eine Lösung. Feld antippen, dann Ziffer wählen. Eine richtige Ziffer gibt so viele Punkte, wie das Feld mögliche Kandidaten hatte, ein Fehler kostet 2 Punkte; am Ende gibt es einen Zeitbonus. Die Schwierigkeit bestimmt die Zahl leerer Felder (34 / 42 / 50), der Highscore gilt je Schwierigkeit.',n:'Sudoku',ic:'🔢',d:'Allein auf Bestzeit oder abwechselnd im Duell – knifflige Felder bringen mehr Punkte.',cat:'Puzzle',mk:sudoku,h:'Feld antippen, dann Ziffer wählen · Tastatur: Pfeile/WASD + 1–9, N = manueller Notizmodus · Ziel 3 / 5 / 7 wählt 30 / 40 / 50 leere Felder'});
const api_=0;
/* ===== Schach ===== */
const chess=(gst)=>{const SQ=56;let X0=176,Y0=16;const PO=()=>V.por&&!ON&&!gst,lay=()=>{if(PO()){X0=16;Y0=176}else{X0=176;Y0=16}};const ysP=i=>(i?!FL():FL())?12:636;const VAL={P:100,N:320,B:330,R:500,Q:900,K:0},PV={P:1,N:3,B:3,R:5,Q:9,K:0},D8=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],ND=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const ok=(y,x)=>y>=0&&y<8&&x>=0&&x<8,isW=p=>p==p.toUpperCase();
const att=(b,s,by)=>{const r=s>>3,c0=s&7,w=by=='w',pr=w?r+1:r-1,pp=w?'P':'p';for(const dc of[-1,1])if(ok(pr,c0+dc)&&b[pr*8+c0+dc]==pp)return 1;
const N=w?'N':'n',K=w?'K':'k';for(const[d,e]of ND)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==N)return 1;for(const[d,e]of D8)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==K)return 1;
for(const[d,e]of D8){let y=r+d,x=c0+e;const dg=d&&e;while(ok(y,x)){const p=b[y*8+x];if(p){const u=p.toUpperCase();if(isW(p)==w&&(u=='Q'||(dg?u=='B':u=='R')))return 1;break}y+=d;x+=e}}return 0};
const gen=g=>{const{b,t,ca,ep}=g,w=t=='w',ms=[];for(let s=0;s<64;s++){const p=b[s];if(!p||isW(p)!=w)continue;const u=p.toUpperCase(),r=s>>3,c0=s&7,add=(to,pr)=>ms.push({f:s,t:to,p:pr||''});
if(u=='P'){const d=w?-1:1,r1=r+d,st=w?6:1,pk=w?0:7;if(r1>=0&&r1<8){if(!b[r1*8+c0]){if(r1==pk)'QRBN'.split('').forEach(q=>add(r1*8+c0,w?q:q.toLowerCase()));else{add(r1*8+c0);if(r==st&&!b[(r+2*d)*8+c0])add((r+2*d)*8+c0)}}
for(const dc of[-1,1]){const cc=c0+dc;if(cc<0||cc>7)continue;const ts=r1*8+cc,q=b[ts];if(q&&isW(q)!=w){if(r1==pk)'QRBN'.split('').forEach(z=>add(ts,w?z:z.toLowerCase()));else add(ts)}else if(!q&&ts==ep)add(ts)}}}
else if(u=='N'||u=='K'){for(const[d,e]of(u=='N'?ND:D8)){const y=r+d,x=c0+e;if(!ok(y,x))continue;const q=b[y*8+x];if(!q||isW(q)!=w)add(y*8+x)}
if(u=='K'){const opp=w?'b':'w',ks=w?60:4;if(s==ks&&!att(b,s,opp)){if(ca.includes(w?'K':'k')&&!b[ks+1]&&!b[ks+2]&&b[ks+3]==(w?'R':'r')&&!att(b,ks+1,opp))add(ks+2);if(ca.includes(w?'Q':'q')&&!b[ks-1]&&!b[ks-2]&&!b[ks-3]&&b[ks-4]==(w?'R':'r')&&!att(b,ks-1,opp))add(ks-2)}}}
else{for(const[d,e]of D8){const dg=d&&e;if((u=='B'&&!dg)||(u=='R'&&dg))continue;let y=r+d,x=c0+e;while(ok(y,x)){const q=b[y*8+x];if(!q)add(y*8+x);else{if(isW(q)!=w)add(y*8+x);break}y+=d;x+=e}}}}return ms};
const mk=(g,m)=>{const b=g.b.slice(),p=b[m.f],u=p.toUpperCase(),w=isW(p);let ca=g.ca,ep=-1,cap=b[m.t];b[m.f]='';if(u=='P'&&m.t==g.ep&&!cap&&(m.t&7)!=(m.f&7)){b[m.t+(w?8:-8)]='';cap='x'}b[m.t]=m.p||p;
if(u=='K'){const dc=(m.t&7)-(m.f&7);if(dc==2){b[m.t-1]=b[m.t+1];b[m.t+1]=''}if(dc==-2){b[m.t+1]=b[m.t-2];b[m.t-2]=''}ca=ca.replace(w?/[KQ]/g:/[kq]/g,'')}
if(u=='P'&&Math.abs(m.t-m.f)==16)ep=(m.f+m.t)/2;const rm={0:'q',7:'k',56:'Q',63:'K'};if(rm[m.f])ca=ca.replace(rm[m.f],'');if(rm[m.t])ca=ca.replace(rm[m.t],'');
return{b,t:g.t=='w'?'b':'w',ca,ep,hm:(u=='P'||cap)?0:g.hm+1}};
const legal=g=>{const w=g.t=='w',o=w?'b':'w';return gen(g).filter(m=>{const n=mk(g,m);return!att(n.b,n.b.indexOf(w?'K':'k'),o)})};
const inChk=g=>att(g.b,g.b.indexOf(g.t=='w'?'K':'k'),g.t=='w'?'b':'w');
const isEp=(g,m)=>g.b[m.f].toUpperCase()=='P'&&m.t==g.ep&&!g.b[m.t]&&(m.t&7)!=(m.f&7);
/* ---- Bewertung: Material + Figurentabellen, Läuferpaar, König mittel/endspiel ---- */
const PS={P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
E:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
const ev=g=>{let s=0,mat=0,wk=0,bk=0,wb=0,bb=0;for(let i=0;i<64;i++){const p=g.b[i];if(!p)continue;const u=p.toUpperCase(),w=isW(p),ix=w?i:i^56;if(u=='K'){if(w)wk=ix;else bk=ix;continue}mat+=VAL[u];if(u=='B'){if(w)wb++;else bb++}const v=VAL[u]+PS[u][ix];s+=w?v:-v}
const ph=Math.min(1,mat/4800);s+=PS.K[wk]*ph+PS.E[wk]*(1-ph)-(PS.K[bk]*ph+PS.E[bk]*(1-ph));if(wb>1)s+=30;if(bb>1)s-=30;return s};
let nodes=0,dl=0,ab=0;
const ord=(g,ms)=>{const sc=m=>(g.b[m.t]?VAL[g.b[m.t].toUpperCase()]*10-VAL[g.b[m.f].toUpperCase()]:0)+(m.p?800:0)+(isEp(g,m)?900:0);return ms.sort((a,b)=>sc(b)-sc(a))};
const qs=(g,al,be,qd)=>{const sp=ev(g)*(g.t=='w'?1:-1);if(qd<=0||sp>=be)return sp;if(sp>al)al=sp;if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
const ms=ord(g,legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m)));for(const m of ms){const v=-qs(mk(g,m),-be,-al,qd-1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const search=(g,d,al,be)=>{const ms=legal(g);if(!ms.length)return inChk(g)?-99999-d:0;if(d<=0)return qs(g,al,be,4);if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
for(const m of ord(g,ms)){const v=-search(mk(g,m),d-1,-be,-al);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
let G={b:[],t:'w',ca:'KQkq',ep:-1,hm:0};'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'.split('').forEach(ch=>{if(ch=='/')return;if(ch>='1'&&ch<='8')for(let i=0;i<+ch;i++)G.b.push('');else G.b.push(ch)});
let LM=legal(G),sel=-1,tg=[],pm=null,anim=null,last=null,res=null,cw=[],cb=[],rep={},th=0,rg=[0,0],hist=[],ck=0,LA=null,pn=-1,hf=0,cmv=0,nm=null,lj='',lt=0;
/* Brettdrehung: eigene Figuren unten (oder oben, je nach Einstellung 'Meine Seite'); Figuren selbst stehen immer aufrecht. Der Gast zeichnet lokal und dreht nur das Brett. */
const FL=()=>gst?S.side!=1:(ON?S.side==1:(S.cpu===1&&S.side==1)),px=s=>{const q=FL()?63-s:s;return[X0+(q&7)*SQ,Y0+(q>>3)*SQ]},rot=()=>!!gst&&(FL()?1:0)!=hf,N1=()=>nm?nm[0]:n1,N2=()=>nm?nm[1]:n2();
/* Stellungsschlüssel: en-passant-Feld zählt nur, wenn der Schlag wirklich möglich ist (FIDE-Regel für Wiederholungen) */
const key=g=>g.b.map(q=>q||'.').join('')+g.t+g.ca+(g.ep>=0&&legal(g).some(m=>isEp(g,m))?g.ep:-1);rep[key(G)]=1;
const sq=s=>'abcdefgh'[s&7]+(8-(s>>3));
const claimable=()=>!res&&!anim&&(G.hm>=100||rep[key(G)]>=3);
/* Zu wenig Material: König allein, König+Leichtfigur gegen König, oder nur Läufer auf gleichfarbigen Feldern */
const insuf=g=>{const p=[];g.b.forEach((q,i)=>{if(q&&q.toUpperCase()!='K')p.push([q.toUpperCase(),(i>>3)+(i&7)&1])});if(!p.length)return 1;if(p.length==1)return 'NB'.includes(p[0][0]);return p.every(q=>q[0]=='B'&&q[1]==p[0][1])};
/* Zugnotation (SAN) */
const san=(g,m,n,lm)=>{const p=g.b[m.f],u=p.toUpperCase(),cap=g.b[m.t]||isEp(g,m);let s;
if(u=='K'&&Math.abs((m.t&7)-(m.f&7))==2)s=(m.t&7)>(m.f&7)?'O-O':'O-O-O';
else if(u=='P')s=(cap?'abcdefgh'[m.f&7]+'x':'')+sq(m.t)+(m.p?'='+m.p.toUpperCase():'');
else{const o=lm.filter(x=>x!==m&&x.t==m.t&&g.b[x.f]==p);let d='';if(o.length){const sf=o.some(x=>(x.f&7)==(m.f&7)),sr=o.some(x=>(x.f>>3)==(m.f>>3));d=!sf?'abcdefgh'[m.f&7]:!sr?String(8-(m.f>>3)):sq(m.f)}s=u+d+(cap?'x':'')+sq(m.t)}
const ch=inChk(n);return s+(ch?(legal(n).length?'+':'#'):'')};
const doMove=m=>{const p=G.b[m.f],w=G.t=='w',ep=isEp(G,m),cap=ep?(w?'p':'P'):G.b[m.t],nx=mk(G,m),sn=san(G,m,nx,LM);if(cap)(w?cw:cb).push(cap);
const cs=p.toUpperCase()=='K'&&Math.abs((m.t&7)-(m.f&7))==2;anim={f:m.f,t:m.t,p:m.p||p,t0:now(),r:cs?((m.t&7)>(m.f&7)?{f:m.t+1,t:m.t-1}:{f:m.t-2,t:m.t+1}):null};last=[m.f,m.t];LA={f:anim.f,t:anim.t,p:anim.p,r:anim.r};
hist.push({w,n:Math.floor(hist.length/2)+1,s:sn});
G=nx;sel=-1;tg=[];pm=null;LM=legal(G);const k=key(G);rep[k]=(rep[k]||0)+1;{const zk=zh(G);hz.set(zk,(hz.get(zk)||0)+1)}ck=inChk(G);snd(cap?200:330,.06);if(cap)spark(X0+(m.t&7)*SQ+SQ/2,Y0+(m.t>>3)*SQ+SQ/2,w?B:R,10);
if(!LM.length)res={w:ck?(w?1:2):0,msg:ck?'Schachmatt':'Patt',t:1.1};else if(G.hm>=150)res={w:0,msg:'Remis (75-Z\u00fcge-Regel)',t:1.1};else if(rep[k]>=5)res={w:0,msg:'Remis (f\u00fcnfmalige Wiederholung)',t:1.1};else if(insuf(G))res={w:0,msg:'Remis (zu wenig Material)',t:1.1};else if(ck)snd(600,.15,'triangle')};
/* Computer: Iterative Tiefensuche mit Alpha-Beta und Schlagzug-Nachsuche; Einfach macht Fehler, Schwer rechnet bis ca. 0,7 s */
const aiMove=()=>{const lv=DI();if(lv==0&&Math.random()<.2)return LM[Math.random()*LM.length|0];if(lv==2)return hard();
const maxD=[1,2,5][lv],noise=[40,12,2][lv],budget=lv==2?700:0;let ms=ord(G,LM.slice()),best=null,t0=now();ab=0;nodes=0;dl=budget?t0+budget:0;
for(let d=1;d<=maxD;d++){const sc=[];let al=-1e9;for(const m of ms){const v=-search(mk(G,m),d-1,-1e9,lv==2?-al:1e9);if(ab)break;sc.push({m,v});if(v>al&&lv==2)al=v}
if(ab||sc.length<ms.length)break;sc.forEach(x=>x.v+=rnd(0,noise));sc.sort((a,b)=>b.v-a.v);best=sc;ms=sc.map(x=>x.m);if(sc[0].v>90000)break;if(budget&&now()-t0>budget*.5)break}
dl=0;ab=0;if(!best)return ms[0];return(lv==0?best[Math.min(best.length-1,Math.random()*3|0)]:best[0]).m};
/* ---- Stufe Schwer: Zobrist-Hash, Transpositionstabelle, Nullzug, Zugreduktion, Killer-/History-Sortierung, Schachverlängerung, Wiederholungs-Erkennung, erweiterte Bewertung ---- */
const ZR=(()=>{let s=2463534242;const r=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0};return Array.from({length:800},()=>[r(),r()])})(),PIX={P:0,N:1,B:2,R:3,Q:4,K:5},MATE=30000,MT=29000;
const zh=g=>{let a=0,b=0;for(let i=0;i<64;i++){const p=g.b[i];if(p){const z=ZR[((isW(p)?0:6)+PIX[p.toUpperCase()])*64+i];a^=z[0];b^=z[1]}}
if(g.t=='b'){a^=ZR[768][0];b^=ZR[768][1]}for(let i=0;i<4;i++)if(g.ca.includes('KQkq'[i])){a^=ZR[769+i][0];b^=ZR[769+i][1]}if(g.ep>=0){const z=ZR[773+(g.ep&7)];a^=z[0];b^=z[1]}return(a>>>0)*2097152+(b>>>11)};
const hz=new Map();hz.set(zh(G),1);
/* Bauernstruktur, Freibäuer, Türme auf offenen Linien, Königsschutz, Könige im Endspiel näherbringen */
const PP=[0,5,10,20,35,60,100,0],WN=new Int8Array(8),WX=new Int8Array(8),BN=new Int8Array(8),BX=new Int8Array(8),WC=new Int8Array(8),BC=new Int8Array(8);
const evx=g=>{const b=g.b;let s=0,mw=0,mb=0,wk=0,bk=0;WN.fill(9);BN.fill(9);WX.fill(-1);BX.fill(-1);WC.fill(0);BC.fill(0);
for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const f=i&7,r=i>>3,u=p.toUpperCase(),w=isW(p);if(u=='P'){if(w){WC[f]++;if(r<WN[f])WN[f]=r;if(r>WX[f])WX[f]=r;mw+=100}else{BC[f]++;if(r<BN[f])BN[f]=r;if(r>BX[f])BX[f]=r;mb+=100}}else if(u=='K'){if(w)wk=i;else bk=i}else if(w)mw+=VAL[u];else mb+=VAL[u]}
const ph=Math.min(1,(mw+mb)/4800);
for(let f=0;f<8;f++){
if(WC[f]){if(WC[f]>1)s-=10*(WC[f]-1);if((f==0||!WC[f-1])&&(f==7||!WC[f+1]))s-=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(BN[g2]<WN[f])pass=0;if(pass)s+=PP[7-WN[f]]*(1+(1-ph)*.6)}
if(BC[f]){if(BC[f]>1)s+=10*(BC[f]-1);if((f==0||!BC[f-1])&&(f==7||!BC[f+1]))s+=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(WX[g2]>BX[f])pass=0;if(pass)s-=PP[BX[f]]*(1+(1-ph)*.6)}}
for(let i=0;i<64;i++){const p=b[i];if(p=='R'){const f=i&7;if(!WC[f])s+=BC[f]?9:18}else if(p=='r'){const f=i&7;if(!BC[f])s-=WC[f]?9:18}}
if(ph>.35){const wf=wk&7,bf=bk&7;if(wk>>3>=6)for(let f=Math.max(0,wf-1);f<=Math.min(7,wf+1);f++)if(!WC[f])s-=14*ph;if(bk>>3<=1)for(let f=Math.max(0,bf-1);f<=Math.min(7,bf+1);f++)if(!BC[f])s+=14*ph}
if(ph<.45){const d=Math.abs((wk>>3)-(bk>>3))+Math.abs((wk&7)-(bk&7)),adv=mw-mb;if(adv>200)s+=(14-d)*5*(1-ph);else if(adv<-200)s-=(14-d)*5*(1-ph)}
return s};
const stat=g=>(ev(g)+evx(g))*(g.t=='w'?1:-1)+8;
let tt=new Map(),kil=[],hh=new Int32Array(4096),pathH=[];
const nonP=(g,w)=>{for(let i=0;i<64;i++){const p=g.b[i];if(p&&isW(p)==w&&'NBRQ'.includes(p.toUpperCase()))return 1}return 0};
const mvs=(g,ms,tm,ply)=>{const k=kil[ply]||[];for(const m of ms){const v=g.b[m.t],a=g.b[m.f];let s;
if(tm&&m.f==tm[0]&&m.t==tm[1]&&m.p==tm[2])s=1e7;else if(v)s=1e6+VAL[v.toUpperCase()]*10-VAL[a.toUpperCase()]/10;else if(m.p)s=9e5+VAL[m.p.toUpperCase()];else if(a.toUpperCase()=='P'&&(m.f&7)!=(m.t&7))s=1e6+900;
else if(k[0]&&k[0].f==m.f&&k[0].t==m.t)s=8e5;else if(k[1]&&k[1].f==m.f&&k[1].t==m.t)s=7.9e5;else s=hh[m.f*64+m.t];m.s=s}return ms.sort((a,b)=>b.s-a.s)};
const Q2=(g,al,be,ply,qd)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g),sp=stat(g);let ms;if(inC){if(qd>=8)return sp;ms=legal(g);if(!ms.length)return-MATE+ply}else{if(sp>=be)return sp;if(sp>al)al=sp;if(qd>=8)return sp;ms=legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m))}
for(const m of mvs(g,ms,null,ply)){if(!inC&&!m.p){const v=g.b[m.t];if(v&&sp+VAL[v.toUpperCase()]+220<al)continue}
const v=-Q2(mk(g,m),-be,-al,ply+1,qd+1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const S2=(g,d,al,be,ply,np)=>{const h=zh(g);if(ply>0){if(g.hm>=100||pathH.indexOf(h)>=0||hz.get(h)>=1)return 0}
pathH.push(h);const v=S2i(g,h,d,al,be,ply,np);pathH.pop();return v};
const S2i=(g,h,d,al,be,ply,np)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g);if(inC&&ply<40)d++;if(d<=0)return Q2(g,al,be,ply,0);
const al0=al,e=tt.get(h);let tm=null;if(e){tm=e.m;if(e.d>=d&&ply>0){let v=e.v;if(v>MT)v-=ply;else if(v<-MT)v+=ply;if(e.f==0||(e.f==1&&v>=be)||(e.f==2&&v<=al))return v}}
if(np&&!inC&&d>=3&&be<MT&&ply>0&&nonP(g,g.t=='w')&&stat(g)>=be){const n={b:g.b,t:g.t=='w'?'b':'w',ca:g.ca,ep:-1,hm:g.hm+1},v=-S2(n,d-3,-be,-be+1,ply+1,0);if(ab)return 0;if(v>=be)return v>MT?be:v}
const ms=legal(g);if(!ms.length)return inC?-MATE+ply:0;mvs(g,ms,tm,ply);let bm=null,bv=-1e9;
for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(g,m),q=!g.b[m.t]&&!m.p&&!isEp(g,m);let v;
if(i==0)v=-S2(n,d-1,-be,-al,ply+1,1);
else{let r=0;if(i>=4&&d>=3&&q&&!inC)r=i>=10&&d>=5?2:1;v=-S2(n,d-1-r,-al-1,-al,ply+1,1);if(!ab&&v>al&&r)v=-S2(n,d-1,-al-1,-al,ply+1,1);if(!ab&&v>al&&v<be)v=-S2(n,d-1,-be,-al,ply+1,1)}
if(ab)return 0;if(v>bv){bv=v;bm=m;if(v>al){al=v;if(al>=be){if(q){const k=kil[ply]||(kil[ply]=[]);if(!k[0]||k[0].f!=m.f||k[0].t!=m.t){k[1]=k[0];k[0]=m}hh[m.f*64+m.t]+=d*d}break}}}}
let sv=bv;if(sv>MT)sv+=ply;else if(sv<-MT)sv-=ply;tt.set(h,{d,v:sv,f:bv<=al0?2:bv>=be?1:0,m:[bm.f,bm.t,bm.p]});return bv};
/* Wurzelsuche mit Iterative Deepening; Zeitbudget ca. 1,2 s */
const hard=()=>{const t0=now(),budget=1200;nodes=0;ab=0;dl=t0+budget;if(tt.size>4e5)tt.clear();kil=[];hh.fill(0);pathH.length=0;
let ms=legal(G);if(ms.length==1){dl=0;return ms[0]}
const rh=zh(G);ms.forEach(m=>m.s=0);let best=ms[0];
if(hist.length<9){/* Eröffnungsvielfalt: unter den fast gleich guten Zügen (Tiefe 3) zufällig wählen */
 const sc=ms.map(m=>{pathH.length=0;pathH.push(rh);return{m,v:-S2(mk(G,m),2,-1e9,1e9,1,1)}});sc.sort((a,b)=>b.v-a.v);const top=sc.filter(x=>x.v>=sc[0].v-12);if(!ab&&sc[0].v<MT&&top.length>1&&Math.random()<.85){dl=0;ab=0;return top[Math.random()*top.length|0].m}ab=0}
for(let d=1;d<=14;d++){pathH.length=0;pathH.push(rh);ms.sort((a,b)=>b.s-a.s);let al=-1e9,ib=null,iv=-1e9,full=1;
 for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(G,m);let v;
  if(i==0)v=-S2(n,d-1,-1e9,-al,1,1);else{v=-S2(n,d-1,-al-1,-al,1,1);if(!ab&&v>al)v=-S2(n,d-1,-1e9,-al,1,1)}
  if(ab){full=0;break}m.s=v;if(i==0||v>iv){iv=v;ib=m}if(v>al)al=v}
 if(ib)best=ib;
 if(!full||Math.abs(iv)>MT||now()-t0>budget*.5)break}
dl=0;ab=0;return best};
const hu=()=>!(S.cpu&&G.t=='b');
const resign=i=>{if(!rg[i]){rg[i]=now();snd(300,.05);return}res={w:i?1:2,msg:'Aufgabe',t:.6}};
/* ---- Figuren: ruhige, eigene Vektor-Silhouetten (48x48-Raster, Mitte 0/0) ---- */
const dp=(p,x,y,sc=1.1,lite)=>{const al=1;
  const type=p.toUpperCase(),white=isW(p),fill=white?'#fbf8f0':'#2c3643',edge=white?'#2a3441':lite?'#8fa3bd':'#0c1015';
  c.save();c.translate(x,y);c.scale(sc,sc);c.globalAlpha=al;c.lineWidth=1.7;c.lineJoin='round';c.lineCap='round';c.strokeStyle=edge;c.fillStyle=fill;
  c.fillStyle='#0003';c.beginPath();c.ellipse(0,17.5,14,3,0,0,7);c.fill();c.fillStyle=fill;
  const P=d=>{const q=new Path2D(d);c.fill(q);c.stroke(q)},ball=(a,b,r)=>{c.beginPath();c.arc(a,b,r,0,7);c.fill();c.stroke()};
  /* Sockel */
  P('M-13,17 L13,17 Q14,17 14,15.5 L14,13.5 Q14,12 12.5,12 L-12.5,12 Q-14,12 -14,13.5 L-14,15.5 Q-14,17 -13,17Z');
  if(type=='P'){P('M-5.5,-3 Q-3.5,4 -9,12 L9,12 Q3.5,4 5.5,-3Z');P('M-7,-4.5 h14 a1.5,1.5 0 0 1 0,3 h-14 a1.5,1.5 0 0 1 0,-3Z');ball(0,-11,6.6)}
  else if(type=='R'){P('M-8.5,12 L-7.5,-8 L-11,-11 L-11,-20 L-6.2,-20 L-6.2,-16 L-2.4,-16 L-2.4,-20 L2.4,-20 L2.4,-16 L6.2,-16 L6.2,-20 L11,-20 L11,-11 L7.5,-8 L8.5,12Z');c.beginPath();c.moveTo(-11,-11);c.lineTo(11,-11);c.stroke()}
  else if(type=='N'){P('M-10,12 C-10,3 -3,1 -1.5,-5 C-5,-4 -8,-1 -11.5,1.5 C-14.5,-1.5 -10,-8 -6.5,-11.5 C-5.5,-15 -4,-18 -3,-21 L0,-17.5 C8,-17 14,-9 12.5,12Z');c.fillStyle=edge;ball(-3.4,-12.5,1.3);c.fillStyle=fill;c.beginPath();c.moveTo(-11.6,-1);c.lineTo(-9,-3);c.stroke()}
  else if(type=='B'){P('M-8.5,12 Q-3,5 -4,-1 C-9.5,-4.5 -8.5,-14 0,-20 C8.5,-14 9.5,-4.5 4,-1 Q3,5 8.5,12Z');P('M-6,-1 h12 a1.4,1.4 0 0 1 0,2.8 h-12 a1.4,1.4 0 0 1 0,-2.8Z');ball(0,-22,2.4);c.beginPath();c.moveTo(-1.6,-13);c.lineTo(3,-8.5);c.stroke()}
  else if(type=='Q'){P('M-9,12 Q-5,3 -8.5,-6 L-13,-17 L-6.5,-11 L-6.5,-20 L0,-12 L6.5,-20 L6.5,-11 L13,-17 L8.5,-6 Q5,3 9,12Z');[-13,-6.5,0,6.5,13].forEach((v,i)=>ball(v,[-18.5,-21.5,-23.5,-21.5,-18.5][i],2));P('M-7,-3 h14 a1.4,1.4 0 0 1 0,2.8 h-14 a1.4,1.4 0 0 1 0,-2.8Z')}
  else if(type=='K'){P('M-9,12 Q-5,3 -9,-5 C-12.5,-11 -6.5,-15 0,-15 C6.5,-15 12.5,-11 9,-5 Q5,3 9,12Z');P('M-7.5,-3 h15 a1.4,1.4 0 0 1 0,2.8 h-15 a1.4,1.4 0 0 1 0,-2.8Z');P('M-1.7,-16 L-1.7,-19.5 L-5,-19.5 L-5,-23 L-1.7,-23 L-1.7,-26.5 L1.7,-26.5 L1.7,-23 L5,-23 L5,-19.5 L1.7,-19.5 L1.7,-16Z')}
  c.restore()};
const SAN_LIST=(i)=>hist.filter(h=>h.w==(i==0)).slice(-6);
const api={free:1,rot,who(){return res?9:G.t=='w'?0:1},click(x,y,pl){if(gst||res||th||anim)return;lay();const own=!ON||pl===(G.t=='w'?0:1);
const bi=[0,1].find(i=>(PO()?(x>352&&x<464&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>414&&y<454))&&!(i&&S.cpu)&&(!ON||pl===i));if(bi!=null){resign(bi);return}
if(own&&claimable()&&hu()){const i=G.t=='w'?0:1;if(PO()?(x>236&&x<344&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>350&&y<374)){res={w:0,msg:'Remis auf Antrag',t:.6};snd(500,.06);return}}
if(!own)return;
if(pm){const k=Math.floor((x-(X0+2*SQ))/SQ);if(y>Y0+3.5*SQ&&y<Y0+4.5*SQ&&k>=0&&k<4)doMove(pm[k]);else pm=null;return}
if(!hu())return;const c0=Math.floor((x-X0)/SQ),r0=Math.floor((y-Y0)/SQ);if(c0<0||c0>7||r0<0||r0>7){sel=-1;tg=[];return}let s=r0*8+c0;if(FL())s=63-s;const mv=tg.filter(m=>m.t==s);
if(sel>=0&&mv.length){if(mv.length>1)pm=mv;else doMove(mv[0]);return}const p=G.b[s];if(p&&isW(p)==(G.t=='w')){if(sel==s){sel=-1;tg=[];return}sel=s;tg=LM.filter(m=>m.f==s);snd(420,.03)}else{sel=-1;tg=[]}},
load(s){if(!gst||!s)return;if(pn>=0&&s.n>pn&&s.an)anim={...s.an,t0:now()};else if(s.n<pn||pn<0)anim=null;pn=s.n;G={b:s.G.b,t:s.G.t,ca:s.G.ca,ep:s.G.ep,hm:s.G.hm};tg=s.tg.map(a=>({f:a[0],t:a[1],p:''}));sel=s.sel;last=s.last;ck=!!s.ck;res=s.res;cw=s.cw;cb=s.cb;hist=s.hist;rg=s.rg;pm=s.pm&&s.pm.map(q=>({p:q}));hf=s.hf;cmv=s.cm;nm=s.nm},
update(dt){if(anim&&now()-anim.t0>220)anim=null;if(ON&&ON.role==0&&ON.send){const o={G:{b:G.b,t:G.t,ca:G.ca,ep:G.ep,hm:G.hm},tg:tg.map(m=>[m.f,m.t]),sel,last,an:LA,n:hist.length,ck:ck?1:0,res:res&&{w:res.w,msg:res.msg},cw,cb,hist:hist.slice(-14),rg:rg.map(v=>v?1:0),pm:pm&&pm.map(m=>m.p),hf:FL()?1:0,cm:claimable()?1:0,nm:[n1,n2()]},j=JSON.stringify(o);if(j!==lj||now()-lt>1000){lj=j;lt=now();ON.send({ch:o})}}if(res){res.t-=dt;if(res.t<=0&&!over){window.RX=res.msg+' \u00b7 ';fin(res.w)}return}
if(!anim&&!th&&S.cpu&&G.t=='b'){th=1;setTimeout(()=>{if(cur!==api||res||over)return;doMove(aiMove());th=0},380)}rg.forEach((v,i)=>{if(v&&now()-v>2500)rg[i]=0})},
draw(){lay();if(gst&&anim&&now()-anim.t0>220)anim=null;c.textAlign='center';c.textBaseline='alphabetic';bg('#161b24','#0e1218');const BX=X0-10,BY=Y0-10,BW=8*SQ+20;
c.save();c.shadowColor='#0008';c.shadowBlur=S.anim?24:0;c.shadowOffsetY=6;rr(BX,BY,BW,BW,14,'#222a37');c.restore();
c.save();c.beginPath();c.roundRect(X0,Y0,8*SQ,8*SQ,6);c.clip();
for(let s=0;s<64;s++){const r=s>>3,c0=s&7;c.fillStyle=(r+c0)%2?'#6f8499':'#ebe7dc';c.fillRect(X0+c0*SQ,Y0+r*SQ,SQ,SQ)}
if(last)last.forEach(s=>{const[a,b]=px(s);c.fillStyle='#f2c94c66';c.fillRect(a,b,SQ,SQ)});
if(sel>=0){const[a,b]=px(sel);c.fillStyle='#ffffff55';c.fillRect(a,b,SQ,SQ)}
if(ck&&!res){const k=G.b.indexOf(G.t=='w'?'K':'k'),kp=px(k),x=kp[0]+SQ/2,y=kp[1]+SQ/2,g=c.createRadialGradient(x,y,3,x,y,SQ*.62);g.addColorStop(0,'#ef4444ee');g.addColorStop(1,'#ef444400');c.fillStyle=g;c.fillRect(x-SQ,y-SQ,2*SQ,2*SQ)}
c.font='600 10px system-ui';for(let i=0;i<8;i++){c.textAlign='right';c.fillStyle=i%2?'#6f8499':'#ebe7dc';c.fillText((FL()?'hgfedcba':'abcdefgh')[i],X0+i*SQ+SQ-4,Y0+8*SQ-4);c.textAlign='left';c.fillStyle=i%2?'#ebe7dc':'#6f8499';c.fillText(FL()?i+1:8-i,X0+4,Y0+i*SQ+12)}c.textAlign='center';
c.restore();
const place=(s,fromS,t0)=>{const pp=px(s);let x=pp[0]+SQ/2,y=pp[1]+SQ/2;if(fromS!=null){const u=Math.min(1,(now()-t0)/200),e=1-(1-u)*(1-u),pf=px(fromS),fx=pf[0]+SQ/2,fy=pf[1]+SQ/2;x=fx+(x-fx)*e;y=fy+(y-fy)*e}return[x,y]};
for(let s=0;s<64;s++){const p=G.b[s];if(!p)continue;let q;if(anim&&s==anim.t)q=place(s,anim.f,anim.t0);else if(anim&&anim.r&&s==anim.r.t)q=place(s,anim.r.f,anim.t0);else q=place(s);dp(p,q[0],q[1])}
tg.forEach(m=>{const pt=px(m.t),x=pt[0]+SQ/2,y=pt[1]+SQ/2;if(G.b[m.t]||isEp(G,m)){c.strokeStyle='#1e293bcc';c.lineWidth=4;c.beginPath();c.arc(x,y,SQ*.44,0,7);c.stroke()}else circ(x,y,SQ*.15,'#1e293b77')});
if(pm){c.fillStyle='#0b0f16b0';c.fillRect(X0,Y0,8*SQ,8*SQ);rr(X0+2*SQ-8,Y0+3.5*SQ-8,4*SQ+16,SQ+16,16,'#1d2430');pm.forEach((m,k0)=>{const k=rot()?3-k0:k0;rr(X0+2*SQ+k*SQ+4,Y0+3.5*SQ+4,SQ-8,SQ-8,10,'#ffffff12');dp(m.p,X0+2*SQ+k*SQ+SQ/2,Y0+4*SQ)})}
const panelP=i=>{const Ys=ysP(i),tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw,nmS=String(i?N2():N1()),nt=nmS.length>12?nmS.slice(0,11)+'…':nmS;
rr(16,Ys,448,152,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(17,Ys+1,446,150,15);c.stroke()}
circ(52,Ys+40,22,tc);dp(i?'k':'K',52,Ys+40,.52);c.textAlign='left';c.font='700 17px system-ui';c.fillStyle='#fff';c.fillText(nt,86,Ys+36);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Weiß',86,Ys+55);
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,32+(k%12)*15,Ys+92+Math.floor(k/12)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 13px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,222,Ys+36)}
const L=SAN_LIST(i).slice(-2);c.textAlign='left';L.forEach((h,k)=>{const nw=k==L.length-1;c.fillStyle=nw?'#fff':'#ffffffa0';c.font=(nw?'700 ':'')+'15px system-ui';c.fillText(h.n+'. '+h.s,244,Ys+34+k*22)});
if(ck&&G.t==(i?'b':'w')&&!res){rr(372,Ys+14,80,26,13,'#ef4444');c.textAlign='center';c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',412,Ys+32)}
c.textAlign='center';
if(act&&(gst?cmv:claimable())&&!(i&&S.cpu)){rr(236,Ys+100,108,40,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(236.5,Ys+100.5,107,39,11.5);c.stroke();c.font='600 13px system-ui';c.fillStyle='#fff';c.fillText('Remis',290,Ys+118);c.font='10px system-ui';c.fillText('beanspruchen',290,Ys+132)}
if(!(i&&S.cpu)){rr(352,Ys+100,112,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich?':'Aufgeben',408,Ys+125)}return pts}; const P2=[0,1].map(i=>{if(PO())return panelP(i);const x=i?636:12,tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw;rr(x,16,152,448,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(x+1,17,150,446,15);c.stroke()}
circ(x+76,56,22,tc);dp(i?'k':'K',x+76,56,.52);c.font='700 16px system-ui';c.fillStyle='#fff';c.fillText(i?N2():N1(),x+76,102);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Wei\u00df',x+76,119);
/* Geschlagene Figuren, nach Wert sortiert, mit Vorsprung */
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,x+22+(k%8)*15,146+Math.floor(k/8)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 12px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,x+144,Math.min(146+Math.floor((sorted.length-1)/8)*20,186)+4);c.textAlign='center'}
c.strokeStyle='#ffffff18';c.lineWidth=1;c.beginPath();c.moveTo(x+14,196);c.lineTo(x+138,196);c.stroke();
c.font='600 11px system-ui';c.fillStyle='#ffffff77';c.fillText('ZÜGE',x+76,214);
const L=SAN_LIST(i);c.font='14px system-ui';c.textAlign='left';L.forEach((h,k)=>{const y=238+k*21,nw=k==L.length-1;c.fillStyle=nw?'#fff':'#ffffffa0';c.font=(nw?'700 ':'')+'14px system-ui';c.fillText(h.n+'.',x+18,y);c.fillText(h.s,x+54,y)});c.textAlign='center';
if(ck&&G.t==(i?'b':'w')&&!res){rr(x+36,378,80,24,12,'#ef4444');c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',x+76,395)}
if(act&&(gst?cmv:claimable())&&!(i&&S.cpu)){rr(x+4,350,144,24,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(x+4.5,350.5,143,23,11.5);c.stroke();c.font='600 12px system-ui';c.fillStyle='#fff';c.fillText('Remis beanspruchen',x+76,366)}
if(!(i&&S.cpu)){rr(x+4,414,144,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich aufgeben?':'Aufgeben',x+76,439)}return pts});
if(!gst)LS=[P2[0],P2[1]];
if(res){c.fillStyle='#0b0f16aa';c.fillRect(X0,Y0,8*SQ,8*SQ);const who=res.w==1?N1()+' gewinnt':res.w==2?(S.cpu?'Computer gewinnt':N2()+' gewinnt'):'Unentschieden';rr(X0+44,Y0+3*SQ-4,8*SQ-88,2*SQ+8,16,'#1d2430');c.font='700 30px system-ui';c.fillStyle='#fff';c.fillText(res.msg,X0+4*SQ,Y0+3.5*SQ+18);c.font='600 16px system-ui';c.fillStyle='#ffffffbb';c.fillText(who,X0+4*SQ,Y0+4.5*SQ+2)}}};return api};
RULES.chess='Vollst\u00e4ndiges Schach: Rochade, en passant, Umwandlung, Schach, Schachmatt, Patt sowie Remis bei zu wenig Material, f\u00fcnfmaliger Wiederholung und 75 Z\u00fcgen; 50-Z\u00fcge-Regel und dreifache Wiederholung kannst du mit \u201eRemis beanspruchen\u201c verlangen. Eigene Figuren stehen unten (Einstellung \u201eMeine Seite\u201c: Oben dreht das Brett). Figur antippen, dann ein markiertes Zielfeld antippen. Wei\u00df (Spieler 1) beginnt.';
GAMES.push({id:'chess',n:'Schach',ic:'\u265f\uFE0F',d:'Klassisches Schach mit allen Regeln.',cat:'Puzzle',mk:chess,h:'Figur antippen/anklicken, dann Zielfeld \u2013 Wei\u00df (Spieler 1) und Schwarz (Spieler 2) wechseln sich ab \u00b7 Gegen den Computer spielst du Wei\u00df'});
