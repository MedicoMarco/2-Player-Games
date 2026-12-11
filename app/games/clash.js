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
