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
