/* ===== Micro Racers: Strecken ===== */
const MICRO_MAPS=(()=>{
  const ell=(rx,ry)=>()=>{const o=[];for(let i=0;i<360;i++){const a=i/360*Math.PI*2;o.push([Math.cos(a)*rx,Math.sin(a)*ry])}return o};
  const har=(am,ph)=>()=>{const o=[];for(let i=0;i<240;i++){const a=i/240*Math.PI*2;let r=1;for(let k=2;k<=7;k++)r+=am[k]*Math.cos(k*a+ph[k]);o.push([Math.cos(a)*345*r,Math.sin(a)*136*r])}return o};
  const rp=(P,rad)=>()=>{const o=[],n=P.length;for(let i=0;i<n;i++){const v=P[i],p=P[(i+n-1)%n],q=P[(i+1)%n],lp=Math.hypot(p[0]-v[0],p[1]-v[1]),lq=Math.hypot(q[0]-v[0],q[1]-v[1]),d=Math.min(rad,lp/2,lq/2),A=[v[0]+(p[0]-v[0])/lp*d,v[1]+(p[1]-v[1])/lp*d],B=[v[0]+(q[0]-v[0])/lq*d,v[1]+(q[1]-v[1])/lq*d];for(let k=0;k<=16;k++){const t=k/16,u=1-t;o.push([u*u*A[0]+2*u*t*v[0]+t*t*B[0],u*u*A[1]+2*u*t*v[1]+t*t*B[1]])}}return o};
  const R=[[0,0],[690,0],[690,272],[0,272]];
  return [
    {n:'Classic Oval',fix:1,g:ell(250,128)},
    {n:'Stadium',g:rp(R,136)},
    {n:'Rounded Box',g:rp(R,120)},
    {n:'Wedge',g:rp([[0,0],[690,50],[690,222],[0,272]],130)},
    {n:'Chicane',g:har([0, 0, -0.202, 0.006, -0.049, 0.017, 0.024, 0.003],[3.73, 1.43, 2.54, 4.52, 5.44, 1.59, 3.08, 3.82])},
    {n:'Bay',g:har([0, 0, -0.022, -0.031, -0.058, -0.044, -0.024, -0.014],[1.48, 2.54, 2.55, 5.35, 6.22, 1.94, 2.94, 4.92])},
    {n:'Lagoon',g:har([0, 0, 0.104, 0.035, 0.015, -0.027, -0.006, 0.024],[5.63, 0.92, 2.55, 2.73, 5.25, 4.29, 0.22, 4.78])},
    {n:'Peanut',g:har([0, 0, -0.081, -0.033, -0.099, -0.011, 0.021, -0.002],[3.78, 2.5, 3.09, 5.82, 6.25, 0.47, 0.08, 4.57])},
    {n:'Zigzag',g:har([0, 0, -0.018, 0.141, 0.108, 0.074, -0.048, 0.015],[0.3, 0.32, 3.58, 1.17, 3.51, 3.74, 3.62, 0.56])},
    {n:'Ridge',g:har([0, 0, 0.074, 0.097, -0.063, -0.003, 0.029, 0.022],[1.24, 4.04, 0.6, 4.09, 5.59, 1.54, 5.11, 1.74])},
    {n:'Hook',g:har([0, 0, 0.078, 0.031, 0.071, 0.057, -0.041, -0.034],[4.97, 4.84, 5.43, 3.79, 4.02, 6.1, 4.21, 5.67])},
    {n:'Pear',g:har([0, 0, -0.02, -0.129, 0.019, 0.079, -0.017, -0.015],[2.81, 5.69, 4.16, 3.47, 1.68, 3.44, 0.47, 3.26])}
  ]})();
let microLast=-1;
/* Strecke als gleichmaessig abgetastete Mittellinie (N Punkte) in die Spielflaeche einpassen */
function microBuild(m,N,flip,rev){
  const box={x:55,y:136,w:690,h:272},pts=m.g(),L=[0];for(let i=1;i<=pts.length;i++){const a=pts[i-1],b=pts[i%pts.length];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
  const per=L[pts.length],r=[];let j=0;
  for(let i=0;i<N;i++){const d=i/N*per;while(L[j+1]<d)j++;const a=pts[j],b=pts[(j+1)%pts.length],u=(d-L[j])/(L[j+1]-L[j]||1);r.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}
  let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;r.forEach(p=>{mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])});
  const k=m.fix?1:Math.min(1500/per,box.w/(mxx-mnx),box.h/(mxy-mny)),ox=box.x+box.w/2-(mnx+mxx)/2*k,oy=box.y+box.h/2-(mny+mxy)/2*k;
  let t=r.map(p=>({x:ox+p[0]*k,y:oy+p[1]*k}));
  if(flip)t=t.map(p=>({x:2*box.x+box.w-p.x,y:p.y}));
  if(rev)t.reverse();
  /* Start auf einem moeglichst geraden Stueck */
  const cv=t.map((_,i)=>{const a=t[(i+N-3)%N],b=t[i],c=t[(i+3)%N];return Math.abs(Math.atan2((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x),(b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y)))}),
    sm=i=>{let s=0;for(let q=-7;q<=7;q++)s+=cv[(i+q+N)%N];return s};
  let best=0;for(let i=0;i<N;i++)if(sm(i)<sm(best))best=i;
  const out=t.map((_,i)=>t[(i+best)%N]);
  /* Turbo-Pad auf dem geradesten Stueck in der Rundenmitte */
  const cv2=out.map((_,i)=>cv[(i+best)%N]),sm2=i=>{let s=0;for(let q=-5;q<=5;q++)s+=cv2[(i+q+N)%N];return s};let pad=45;for(let i=45;i<=75;i++)if(sm2(i)<sm2(pad))pad=i;
  return{pts:out,pad}}
/* ===== Micro Racers ===== */
const micro=()=>{
  const width=LV([94,80,66]),laps={3:2,5:3,7:5}[S.t]||3,N=120;let mi;do mi=Math.floor(Math.random()*MICRO_MAPS.length);while(mi===microLast&&MICRO_MAPS.length>1);microLast=mi;
  const map=MICRO_MAPS[mi],built=microBuild(map,N,Math.random()<.5,Math.random()<.5),track=built.pts,padIdx=built.pad,cars=[],gestures={},marks=[],smoke=[];let countdown=1.7,elapsed=0;
  // Fest entworfene Baumgruppen, Blumenbeete und eine Teichlichtung.
  // Nur Motive mit genügend Abstand zu Fahrbahn und Bildrand werden gezeichnet.
  const scenery=[
    ['tree',52,134,19,.2],['tree',87,119,15,.8],['bush',49,176,10,.4],['flower',82,159,9,.2],
    ['tree',133,98,17,.4],['tree',281,105,19,.8],['tree',316,117,15,.2],['bush',260,125,9,.8],
    ['flower',362,112,9,.6],['tree',496,103,17,.2],['bush',532,127,11,.4],
    ['tree',667,111,19,.5],['tree',710,103,16,.8],['tree',750,136,18,.2],['bush',726,152,11,.2],
    ['rock',761,193,10,.7],['tree',752,258,20,.8],['tree',721,235,16,.4],['bush',755,297,11,.2],
    ['tree',754,380,19,.3],['tree',719,406,17,.8],['flower',750,434,9,.5],['rock',684,423,9,.4],
    ['tree',640,437,17,.3],['bush',605,452,11,.1],['flower',564,433,9,.2],
    ['tree',483,443,18,.8],['bush',440,449,11,.6],['tree',328,438,18,.3],
    ['rock',267,445,10,.6],['tree',194,432,20,.2],['tree',155,447,17,.6],['flower',255,419,9,.4],
    ['bush',75,433,12,.2],['tree',52,388,20,.8],['tree',88,404,17,.5],['flower',104,370,9,.6],
    ['tree',52,298,19,.3],['rock',83,276,8,.4],['bush',52,227,11,.8],
    ['tree',303,245,18,.2],['tree',337,225,17,.8],['bush',325,277,11,.4],
    ['rock',372,236,10,.2],['flower',357,289,9,.6],['bush',450,324,9,.4],
    ['tree',495,268,18,.8],['tree',523,304,16,.2],['flower',484,312,9,.3]
  ];
  const gap=(x,y)=>track.reduce((min,p)=>Math.min(min,Math.hypot(x-p.x,y-p.y)),Infinity);
  const clear=width/2+19;
  const pond=[[410,270,49,32],[443,254,36,23],[375,269,28,18]]
    .find(([x,y,rx])=>gap(x,y)>clear+rx+7);
  const deco=scenery.filter(([,x,y,r])=>
    x-r-6>=0&&x+r+6<=W&&y-r-8>=85&&y+r+8<=H&&gap(x,y)>clear+r+6&&
    (!pond||Math.hypot((x-pond[0])/(pond[2]+r+13),(y-pond[1])/(pond[3]+r+13))>=1)
  ).map(([t,x,y,r,v])=>({t,x,y,r,v}));
  if(pond){const [x,y,rx,ry]=pond;deco.push({t:'pond',x,y,rx,ry})}
  deco.sort((a,b)=>a.y-b.y);
  const tires=[];{
    /* Reifenstapel an den Aussenseiten enger Kurven */
    const cvx=track.map((_,i)=>{const a=track[(i+N-4)%N],b=track[i],c2=track[(i+4)%N],cr=(b.x-a.x)*(c2.y-b.y)-(b.y-a.y)*(c2.x-b.x),ang=Math.atan2(cr,(b.x-a.x)*(c2.x-b.x)+(b.y-a.y)*(c2.y-b.y));return ang});
    const idxs=cvx.map((v,i)=>[Math.abs(v),i]).sort((a,b)=>b[0]-a[0]),used=[];
    for(const[v,i]of idxs){if(tires.length>=7||v<.5)break;if(used.some(u=>Math.min(Math.abs(u-i),N-Math.abs(u-i))<14))continue;used.push(i);
      const a=track[(i+N-1)%N],b=track[(i+1)%N],tl=Math.atan2(b.y-a.y,b.x-a.x),side=cvx[i]>0?-1:1,ox=Math.sin(tl)*-side,oy=Math.cos(tl)*side,off=width/2+22;
      for(let k=-1;k<=1;k++){const bi=track[(i+k*3+N)%N],x=bi.x+ox*off,y=bi.y+oy*off;if(x>14&&x<786&&y>82&&y<468&&gap(x,y)>width/2+12)tires.push({x,y,c:k%2?'#e8e2d4':'#d85a47'})}}
  }
  const tangent=i=>Math.atan2(track[(i+2)%N].y-track[i].y,track[(i+2)%N].x-track[i].x);
  {const t0=Math.atan2(track[2].y-track[0].y,track[2].x-track[0].x);for(let i=0;i<2;i++){const o=i?17:-17;cars.push({x:track[0].x+Math.sin(t0)*o,y:track[0].y-Math.cos(t0)*o,a:t0,m:t0,slip:0,speed:0,next:1,lap:0,progress:0,boost:0,boostLap:-1,trail:[],wl:null})}}
  const nearest=q=>{let idx=0,d=Infinity;track.forEach((p,i)=>{const v=Math.hypot(q.x-p.x,q.y-p.y);if(v<d){d=v;idx=i}});return{idx,d}};
  const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const api={dbg:{track,cars,map},dragStart(x,y,p,id){gestures[id]={x,y,p}},dragMove(x,y,p,id){const u=gestures[id];if(u){u.dx=x-u.x;u.dy=y-u.y}},dragEnd(x,y,p,id){delete gestures[id]},dragCancel(p,id){delete gestures[id]},
    update(dt){marks.forEach(k=>k.t-=dt*.3);while(marks.length&&marks[0].t<=0)marks.shift();for(let k=smoke.length-1;k>=0;k--){const p=smoke[k];p.t-=dt*1.6;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t<=0)smoke.splice(k,1)}if(countdown>0){countdown-=dt;return}elapsed+=dt;cars.forEach((q,i)=>{const near=nearest(q);let dx=0,dy=0,desired=q.a,steering=false;
      if(i&&S.cpu){const target=track[(near.idx+Math.round(LV([6,7,8])))%N];dx=target.x-q.x;dy=target.y-q.y;steering=true}
      else{dx=kx(i);dy=ky(i);for(const u of Object.values(gestures))if(u.p===i||S.cpu&&i===0){dx+=(u.dx||0)/45;dy+=(u.dy||0)/45}steering=Math.hypot(dx,dy)>.16}
      if(steering)desired=Math.atan2(dy,dx);else if(DI()===0&&near.d>width*.32)desired=tangent(near.idx);
      const difference=angle(desired-q.a);q.a+=cl(difference,-LV([5.2,4.7,4.3])*dt,LV([5.2,4.7,4.3])*dt);
      /* Natuerliches Driften: Auto-Ausrichtung und Fahrtrichtung sind getrennt. In Kurven rutscht das Heck, beim Gegenlenken/Geradeaus greift der Grip wieder. */
      {let sl=angle(q.a-q.m);q.m+=sl*Math.min(1,(Math.abs(sl)<.2?4.6:2.3)*dt);sl=angle(q.a-q.m);if(Math.abs(sl)>1.15){q.m=q.a-Math.sign(sl)*1.15;sl=Math.sign(sl)*1.15}q.slip=sl}
      const offroad=near.d>width/2-8,brake=(!i||!S.cpu)&&(K[i?'Enter':'Space']);q.boost=Math.max(0,q.boost-dt);
      const base=i&&S.cpu?LV([150,192,230]):LV([196,224,254]),targetSpeed=(brake?70:base)*(offroad?.5:1)*(Math.abs(difference)>1?.65:1)*(q.boost>0?1.32:1)*(1-.08*Math.min(1,Math.abs(q.slip)/.6));q.speed+=(targetSpeed-q.speed)*Math.min(1,dt*4);q.x+=Math.cos(q.m)*q.speed*dt;q.y+=Math.sin(q.m)*q.speed*dt;
      if(S.anim&&Math.abs(q.slip)>.17&&q.speed>85){const bx=q.x-Math.cos(q.a)*11,by=q.y-Math.sin(q.a)*11,nx=-Math.sin(q.a)*8,ny=Math.cos(q.a)*8,w=[[bx+nx,by+ny],[bx-nx,by-ny]];if(q.wl)for(let k=0;k<2;k++)marks.push({x1:q.wl[k][0],y1:q.wl[k][1],x2:w[k][0],y2:w[k][1],t:1});q.wl=w;if(Math.random()<.6)smoke.push({x:bx,y:by,vx:rnd(-12,12),vy:rnd(-12,12),t:1});if(marks.length>420)marks.splice(0,marks.length-420)}else q.wl=null;
      if(near.d>width/2+22){const p=track[near.idx],f=Math.min(1,dt*5);q.x+=(p.x-q.x)*f;q.y+=(p.y-q.y)*f}
      const gate=track[(q.next*30)%N];if(Math.hypot(q.x-gate.x,q.y-gate.y)<width/2+10){q.progress++;q.next=(q.next+1)%4;if(q.next===1){q.lap++;snd(720,.12);if(q.lap>=laps){LS=cars.map(v=>v.lap);fin(i+1)}}}
      if(Math.abs(near.idx-padIdx)<=4&&near.d<width/3&&q.boostLap!==q.lap){q.boost=1;q.boostLap=q.lap;spark(q.x,q.y,'#ffe083',12)}q.x=cl(q.x,20,W-20);q.y=cl(q.y,90,H-20);
      q.trail.push([q.x,q.y]);if(q.trail.length>10)q.trail.shift();
    });const a=cars[0],b=cars[1];
    /* Hitbox: gedrehte Rechtecke (Separating Axis) in Fahrzeuggroesse statt eines Kreises */
    {const hw=9.5,hl=17,ax=[[Math.cos(a.a),Math.sin(a.a)],[-Math.sin(a.a),Math.cos(a.a)],[Math.cos(b.a),Math.sin(b.a)],[-Math.sin(b.a),Math.cos(b.a)]],dx=b.x-a.x,dy=b.y-a.y;let min=1e9,mx=0,my=0;
      for(const u of ax){const pa=Math.abs(Math.cos(a.a)*u[0]+Math.sin(a.a)*u[1])*hl+Math.abs(-Math.sin(a.a)*u[0]+Math.cos(a.a)*u[1])*hw,pb=Math.abs(Math.cos(b.a)*u[0]+Math.sin(b.a)*u[1])*hl+Math.abs(-Math.sin(b.a)*u[0]+Math.cos(b.a)*u[1])*hw,dist=dx*u[0]+dy*u[1],ov=pa+pb-Math.abs(dist);if(ov<=0){min=-1;break}if(ov<min){min=ov;const sg=dist<0?-1:1;mx=u[0]*sg;my=u[1]*sg}}
      if(min>0){const k=min/2+.3;a.x-=mx*k;a.y-=my*k;b.x+=mx*k;b.y+=my*k;const rv=(b.speed*Math.cos(b.m)-a.speed*Math.cos(a.m))*mx+(b.speed*Math.sin(b.m)-a.speed*Math.sin(a.m))*my;if(rv<0){a.speed*=.94;b.speed*=.94;if(S.anim&&rv<-40){spark((a.x+b.x)/2,(a.y+b.y)/2,'#ffe083',5);snd(150,.04)}}}}
    },
    draw(){bg('#b1c6aa','#7d9b88');
      c.beginPath();c.moveTo(0,113);c.bezierCurveTo(167,70,299,148,478,116);
      c.bezierCurveTo(600,95,669,77,800,104);c.lineTo(W,73);c.lineTo(0,73);
      c.fillStyle='#d3d5a333';c.fill();
      c.beginPath();c.moveTo(0,419);c.bezierCurveTo(175,382,267,477,448,447);
      c.bezierCurveTo(610,416,671,437,800,386);c.lineTo(W,H);c.lineTo(0,H);
      c.fillStyle='#526e5a31';c.fill();
      const road=(color,w)=>{c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.beginPath();track.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.stroke()};road('#526a5c',width+20);road('#f4e8cf',width+10);c.setLineDash([11,11]);road('#e0523f',width+10);c.setLineDash([]);road('#39454c',width);c.setLineDash([14,20]);road('#a3afb344',2);c.setLineDash([]);
      // Start line, boost pad, and a quiet infield keep the compact circuit readable.
      {const a0=Math.atan2(track[2].y-track[0].y,track[2].x-track[0].x);c.save();c.translate(track[0].x,track[0].y);c.rotate(a0-Math.PI/2);for(let x=0;x<6;x++)for(let y=0;y<2;y++){c.fillStyle=(x+y)%2?'#26343a':'#f8f3e8';c.fillRect(-width/2+x*width/6,y*8,width/6+1,8)}c.restore()}
      {const bp=track[padIdx],bq=track[(padIdx+2)%N],ba=Math.atan2(bq.y-bp.y,bq.x-bp.x);c.save();c.translate(bp.x,bp.y);c.rotate(ba-Math.PI/2);rr(-width*.32,-18,width*.64,36,8,'#f7cb65');textAt('▼',0,7,22,'#594b31');c.restore()}
      marks.forEach(k=>{c.globalAlpha=.4*k.t;c.strokeStyle='#10171b';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(k.x1,k.y1);c.lineTo(k.x2,k.y2);c.stroke()});c.globalAlpha=1;c.lineCap='butt';
      const drawDecoration=o=>{const x=o.x,y=o.y;if(o.t=='pond'){c.save();c.translate(x,y);c.fillStyle='#4f98a8';c.beginPath();c.ellipse(0,0,o.rx+5,o.ry+5,0,0,7);c.fill();c.fillStyle='#78c0d0';c.beginPath();c.ellipse(0,0,o.rx,o.ry,0,0,7);c.fill();c.strokeStyle='#ffffff88';c.lineWidth=2;c.beginPath();c.ellipse(-o.rx*.2,-o.ry*.25,o.rx*.45,o.ry*.3,0,3.4,5.2);c.stroke();c.fillStyle='#5ea96a';[[.45,.2],[.58,.38],[-.5,.3]].forEach(l=>{c.beginPath();c.ellipse(o.rx*l[0],o.ry*l[1],6,4,0,0,7);c.fill()});c.restore()}
        else if(o.t=='tree'){circ(x+4,y+6,o.r,'#0000002e');circ(x,y,o.r,o.v<.5?'#4e8a58':'#5a9a4a');circ(x-o.r*.22,y-o.r*.25,o.r*.66,o.v<.5?'#69a870':'#79b45c');circ(x-o.r*.35,y-o.r*.42,o.r*.28,'#ffffff30')}
        else if(o.t=='bush'){circ(x+2,y+3,o.r,'#00000028');circ(x,y,o.r,'#5c9566');circ(x-o.r*.3,y-o.r*.3,o.r*.5,'#7fb985')}
        else if(o.t=='rock'){circ(x+2,y+3,o.r,'#00000028');circ(x,y,o.r,'#8c968f');circ(x-1,y-1.5,o.r*.55,'#b4bdb6')}
        else{[[0,0],[7,3],[-5,5],[3,-6]].forEach((f,k)=>circ(x+f[0],y+f[1],2.4,['#ffe083','#ffb8c8','#fff','#ffd36b'][(k+((o.v*9)|0))%4]))}};deco.forEach(drawDecoration);
      tires.forEach(t=>{circ(t.x+1.5,t.y+2.5,8,'#00000030');circ(t.x,t.y,8,'#1c2529');circ(t.x,t.y,6.5,t.c);circ(t.x,t.y,3.8,'#1c2529')});
      smoke.forEach(p=>{c.globalAlpha=.35*p.t;circ(p.x,p.y,4+(1-p.t)*9,'#e6e9ea')});c.globalAlpha=1;
      cars.forEach((q,i)=>{if(q.boost>0)q.trail.forEach((v,k)=>circ(v[0],v[1],3*k/10,'#ffe08380'));c.save();c.translate(q.x,q.y);c.rotate(q.a+Math.PI/2);rr(-13,-16,26,37,7,'#0003');rr(-13,-11,5,10,2,'#17212c');rr(8,-11,5,10,2,'#17212c');rr(-13,7,5,10,2,'#17212c');rr(8,7,5,10,2,'#17212c');rr(-10,-18,20,36,6,i?R:B);rr(-7,-9,14,11,3,'#b5e4ea');rr(-6,7,12,7,2,'#20303b');rr(-7,-17,4,3,1,'#ffe9a1');rr(3,-17,4,3,1,'#ffe9a1');c.restore()});
      rr(18,12,764,61,14,'#172d32');textAt(n1+' · Runde '+Math.min(laps,cars[0].lap+1)+'/'+laps,171,38,17,'#b9dcff');textAt(n2()+' · Runde '+Math.min(laps,cars[1].lap+1)+'/'+laps,629,38,17,'#ffb8a8');textAt(elapsed.toFixed(1)+' s',400,38,20);textAt(map.n+' · Richtung ziehen · Auto-Gas · Leertaste / Enter bremst',400,60,11,'#c3d4d2');LS=cars.map(q=>q.lap);
      Object.values(gestures).forEach(u=>{c.strokeStyle='#ffffff80';c.lineWidth=2;c.beginPath();c.arc(u.x,u.y,35,0,Math.PI*2);c.stroke();const l=Math.hypot(u.dx||0,u.dy||0)||1;circ(u.x+(u.dx||0)*Math.min(1,35/l),u.y+(u.dy||0)*Math.min(1,35/l),10,'#fff8')});if(countdown>0){rr(300,276,200,34,12,'#172d32');textAt(map.n.toUpperCase(),400,299,17,'#ffe083','800');rr(340,331,120,58,12,'#172d32');textAt(Math.ceil(countdown),400,371,36)}
    }
  };return api;
};
