/* ===== Minigolf ===== */
/* ===== Minigolf: 18 Bahnen im Pool, pro Spiel zufällig gewählt und teils gespiegelt; Anzahl = Zielwert ===== */
const MG_POOL=[
{n:'Mauer',t:[110,260],c:[690,260],par:2,w:[[380,170,28,200]]},
{n:'Zickzack',t:[100,120],c:[700,400],par:4,w:[[250,70,30,250],[520,200,30,250]],s:[[560,300,100,80]]},
{n:'Wasserbrücke',t:[100,260],c:[700,260],par:3,w:[[330,218,140,8],[330,294,140,8]],wt:[[330,70,140,380]],sf:[[330,226,140,68]]},
{n:'Windmühle',t:[100,400],c:[700,110],par:4,w:[[385,70,30,130],[385,320,30,130]],s:[[150,150,120,90]],wms:[[400,260,55,1.3]]},
{n:'Sandfalle',t:[100,400],c:[700,110],par:5,w:[[220,70,30,260],[400,190,30,260],[580,70,30,260]],s:[[250,340,130,90]],wt:[[470,70,90,100]]},
{n:'Treppe',t:[100,110],c:[700,410],par:4,w:[[30,170,530,24],[240,290,530,24]],s:[[470,350,150,70]]},
{n:'Bumper-Park',t:[100,260],c:[700,260],par:3,bp:[[300,190,28],[300,330,28],[460,260,34],[610,180,26],[610,340,26]]},
{n:'Portal',t:[100,260],c:[700,260],par:3,w:[[385,70,30,380]],po:[[300,140,500,380]],s:[[240,320,120,100]]},
{n:'Eisbahn',t:[100,260],c:[735,260],par:4,ic:[[190,70,420,380]],w:[[300,130,24,90],[300,300,24,90],[460,215,24,90]],wt:[[640,70,70,150],[640,300,70,150]]},
{n:'Turbo',t:[90,260],c:[735,260],par:3,w:[[220,196,380,12],[220,312,380,12]],bo:[[300,210,140,100,0,700]],wt:[[620,200,90,120]],sf:[[620,240,90,40]]},
{n:'Doppelmühle',t:[100,260],c:[700,260],par:3,wms:[[290,260,60,1.5],[510,260,60,-1.5]],s:[[640,330,120,100]]},
{n:'Trichter',t:[100,260],c:[710,260],par:3,dg:[[180,70,396,236],[180,450,396,284]],w:[[395,70,30,166],[395,284,30,166]],bp:[[560,260,22]]},
{n:'Insel',t:[100,260],c:[630,260],par:3,wt:[[500,100,250,320]],sf:[[500,242,80,36],[560,200,150,120]],s:[[250,360,150,70]]},
{n:'Schiebetüren',t:[100,260],c:[700,260],par:3,mb:[[250,200,26,100,0,1,120,1.1,0],[420,200,26,100,0,1,120,1.1,2.5],[590,200,26,100,0,1,120,1.1,1]]},
{n:'Flipper',t:[100,400],c:[720,110],par:4,bp:[[250,300,24],[360,200,26],[470,310,24],[580,200,26]],w:[[300,70,24,110],[560,330,24,120]]},
{n:'Mühlenteich',t:[100,260],c:[700,260],par:3,wt:[[300,70,200,380]],sf:[[300,210,200,80]],wms:[[400,250,34,1.8]]},
{n:'Sandkasten',t:[100,400],c:[700,110],par:4,s:[[200,70,150,250],[350,200,150,250],[500,70,150,250]],w:[[620,300,24,150]]},
{n:'Portal-Labyrinth',t:[100,260],c:[710,260],par:4,w:[[270,70,24,380],[530,70,24,380]],po:[[190,150,400,390],[400,130,640,380]]}
];
const mini=()=>{const NH=Math.min(S.t,MG_POOL.length),RB=7,FD=120,MS=8,BD=[[0,40,800,30],[0,450,800,30],[0,40,30,440],[770,40,30,440]],nm=i=>i?n2():n1;
  /* Bahnen wählen: zufällig, zusammen aufsteigend nach Schwierigkeit, zufällig gespiegelt */
  const prep=(m)=>{const fx=Math.random()<.5,fy=Math.random()<.5,g=JSON.parse(JSON.stringify(m));
    for(const k of['w','s','wt','sf','wms','bp','dg','mb','ic','bo','po'])g[k]=g[k]||[];
    const X=x=>fx?800-x:x,Y=y=>fy?520-y:y,R=(r)=>[fx?800-r[0]-r[2]:r[0],fy?520-r[1]-r[3]:r[1],r[2],r[3]];
    g.t=[X(g.t[0]),Y(g.t[1])];g.c=[X(g.c[0]),Y(g.c[1])];
    g.w=g.w.map(R);g.s=g.s.map(R);g.wt=g.wt.map(R);g.sf=g.sf.map(R);g.ic=g.ic.map(R);
    g.wms=g.wms.map(q=>[X(q[0]),Y(q[1]),q[2],q[3]*(fx!=fy?-1:1)]);
    g.bp=g.bp.map(q=>[X(q[0]),Y(q[1]),q[2]]);
    g.dg=g.dg.map(q=>[X(q[0]),Y(q[1]),X(q[2]),Y(q[3])]);
    g.po=g.po.map(q=>[X(q[0]),Y(q[1]),X(q[2]),Y(q[3])]);
    g.mb=g.mb.map(q=>{const r=R(q);return[r[0],r[1],r[2],r[3],fx?-q[4]:q[4],fy?-q[5]:q[5],q[6],q[7],q[8]]});
    g.bo=g.bo.map(q=>{const r=R(q);let a=q[4];if(fx)a=Math.PI-a;if(fy)a=-a;return[r[0],r[1],r[2],r[3],a,q[5]]});
    return g};
  const pool=MG_POOL.map((m,i)=>({m,k:m.par+Math.random()*1.6})).sort(()=>Math.random()-.5).slice(0,NH).sort((a,b)=>a.k-b.k);
  const HL=pool.map(o=>prep(o.m));
  const P=[0,1].map(()=>({x:0,y:0,vx:0,vy:0,done:0,st:0,tot:0,h:[],lx:0,ly:0,pz:-1}));
  let hi=0,fo=0,turn=0,ph=0,ang=0,pwr=.5,tmr=0,pt=now(),dr=0,ai=null,msg='',mt=0,rt=0,sim=0,DF=null;const lc=document.createElement('canvas');lc.width=W;lc.height=H;
  const snd2=(...a)=>{if(!sim)snd(...a)};
  const inR=(r,x,y)=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3];
  const rcol=(p,r)=>{const cx=cl(p.x,r[0],r[0]+r[2]),cy=cl(p.y,r[1],r[1]+r[3]),dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy);if(d<RB){const nx=d>.001?dx/d:0,ny=d>.001?dy/d:-1;p.x=cx+nx*RB;p.y=cy+ny*RB;const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.8*vn*nx;p.vy-=1.8*vn*ny;if(vn<-60)snd2(260,.04)}}};
  const seg=(p,ax,ay,bx,by,r)=>{const dx=bx-ax,dy=by-ay,t=cl(((p.x-ax)*dx+(p.y-ay)*dy)/(dx*dx+dy*dy),0,1),px=ax+dx*t,py=ay+dy*t,ex=p.x-px,ey=p.y-py,d=Math.hypot(ex,ey)||1;if(d<RB+r){const nx=ex/d,ny=ey/d;p.x=px+nx*(RB+r);p.y=py+ny*(RB+r);const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=1.8*vn*nx;p.vy-=1.8*vn*ny;snd2(300,.04)}}};
  const mbR=(b,t)=>{const o=Math.sin(t*b[7]+b[8])*b[6];return[b[0]+b[4]*o,b[1]+b[5]*o,b[2],b[3]]};
  /* Physik eines Schritts (4 Teilschritte). Gibt 'water', 'sink' oder 0 zurück. */
  function phys(p,dt,tm,h){
    for(let k=0;k<4;k++){
      const s4=dt/4,tk=tm+k*s4;p.x+=p.vx*s4;p.y+=p.vy*s4;
      for(const r of BD)rcol(p,r);for(const r of h.w)rcol(p,r);
      for(const b of h.mb)rcol(p,mbR(b,tk));
      for(const l of h.dg)seg(p,l[0],l[1],l[2],l[3],5);
      for(const m of h.wms){const a=tk*m[3],dx=Math.cos(a)*m[2],dy=Math.sin(a)*m[2];seg(p,m[0]-dx,m[1]-dy,m[0]+dx,m[1]+dy,4)}
      for(const b of h.bp){const dx=p.x-b[0],dy=p.y-b[1],d=Math.hypot(dx,dy);if(d<RB+b[2]){const nx=dx/(d||1),ny=d?dy/d:-1;p.x=b[0]+nx*(RB+b[2]);p.y=b[1]+ny*(RB+b[2]);const vn=p.vx*nx+p.vy*ny;if(vn<0){p.vx-=2*vn*nx;p.vy-=2*vn*ny;p.vx+=nx*160;p.vy+=ny*160;snd2(520,.05,'triangle')}}}
      for(const b of h.bo)if(inR(b,p.x,p.y)){p.vx+=Math.cos(b[4])*b[5]*s4;p.vy+=Math.sin(b[4])*b[5]*s4}
      for(let i=0;i<h.po.length;i++){const q=h.po[i];for(let e=0;e<2;e++){const id=i*2+e;if(p.pz!==id&&Math.hypot(p.x-q[e*2],p.y-q[e*2+1])<13){p.x=q[(1-e)*2];p.y=q[(1-e)*2+1];p.pz=i*2+1-e;snd2(700,.12,'sine')}}}
      if(p.pz>=0){const q=h.po[p.pz>>1],e=p.pz&1;if(Math.hypot(p.x-q[e*2],p.y-q[e*2+1])>26)p.pz=-1}
      let sp=Math.hypot(p.vx,p.vy);const dec=h.ic.some(r=>inR(r,p.x,p.y))?40:h.s.some(r=>inR(r,p.x,p.y))?560:FD;
      if(sp>0){const n=Math.max(0,sp-dec*s4);p.vx*=n/sp;p.vy*=n/sp;sp=n}
      if(h.wt.some(r=>inR(r,p.x,p.y))&&!h.sf.some(r=>inR(r,p.x,p.y)))return'water';
      const d=Math.hypot(p.x-h.c[0],p.y-h.c[1]);if(d<11&&sp<420)return'sink';if(d<18&&sp<200){p.vx+=(h.c[0]-p.x)*8*s4;p.vy+=(h.c[1]-p.y)*8*s4}
    }
    return 0
  }
  /* Entfernungsfeld zum Loch (für den Computer) */
  const GS=12,GX=Math.ceil(W/GS),GY=Math.ceil(H/GS);
  function field(h){
    const blk=new Uint8Array(GX*GY);
    const segD=(x,y,l)=>{const dx=l[2]-l[0],dy=l[3]-l[1],t=cl(((x-l[0])*dx+(y-l[1])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-l[0]-dx*t,y-l[1]-dy*t)};
    for(let gy=0;gy<GY;gy++)for(let gx=0;gx<GX;gx++){
      const x=gx*GS+GS/2,y=gy*GS+GS/2;let b=0;
      for(const r of BD)if(x>r[0]-RB&&x<r[0]+r[2]+RB&&y>r[1]-RB&&y<r[1]+r[3]+RB)b=1;
      for(const r of h.w)if(x>r[0]-RB&&x<r[0]+r[2]+RB&&y>r[1]-RB&&y<r[1]+r[3]+RB)b=1;
      for(const l of h.dg)if(segD(x,y,l)<RB+5)b=1;
      for(const q of h.bp)if(Math.hypot(x-q[0],y-q[1])<RB+q[2])b=1;
      if(h.wt.some(r=>inR(r,x,y))&&!h.sf.some(r=>inR(r,x,y)))b=1;
      blk[gy*GX+gx]=b
    }
    const df=new Float32Array(GX*GY).fill(1e4),cell=(x,y)=>cl(Math.floor(y/GS),0,GY-1)*GX+cl(Math.floor(x/GS),0,GX-1);
    const link=new Map();h.po.forEach(q=>{const a=cell(q[0],q[1]),b=cell(q[2],q[3]);link.set(a,b);link.set(b,a)});
    const qu=[cell(h.c[0],h.c[1])];df[qu[0]]=0;
    for(let i=0;i<qu.length;i++){const c0=qu[i],gx=c0%GX,gy=c0/GX|0;
      const nb=[];if(gx>0)nb.push(c0-1);if(gx<GX-1)nb.push(c0+1);if(gy>0)nb.push(c0-GX);if(gy<GY-1)nb.push(c0+GX);if(link.has(c0))nb.push(link.get(c0));
      for(const n of nb)if(!blk[n]&&df[n]>df[c0]+GS+.01){df[n]=df[c0]+GS;qu.push(n)}}
    return{df,cell}
  }
  const fieldAt=(x,y)=>DF.df[DF.cell(x,y)];
  const simShot=(h,x,y,a,pw,t0)=>{const v=60+pw*840,p={x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,pz:-1};let t=t0;sim=1;let r;
    for(let i=0;i<540;i++){const e=phys(p,1/60,t,h);t+=1/60;if(e=='sink'){r={k:'sink',t:i/60};break}if(e=='water'){r={k:'water'};break}if(Math.hypot(p.vx,p.vy)<14){r={k:'stop',x:p.x,y:p.y};break}}
    sim=0;return r||{k:'stop',x:p.x,y:p.y}};
  const paint=()=>{const h=HL[hi],sz=Math.round(W*KS);if(lc.width!=sz){lc.width=sz;lc.height=Math.round(H*KS)}const g=lc.getContext('2d');g.setTransform(KS,0,0,KS,0,0);g.fillStyle='#78350f';g.fillRect(0,0,W,H);
    for(let x=30;x<770;x+=40){g.fillStyle=((x-30)/40|0)%2?'#16a34a':'#22c55e';g.fillRect(x,70,40,380)}
    h.ic.forEach(r=>{g.fillStyle='#bae6fdcc';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#ffffff99';g.lineWidth=2;for(let k=0;k<22;k++){const x=r[0]+(k*67)%r[2],y=r[1]+(k*41)%r[3];g.beginPath();g.moveTo(x,y);g.lineTo(x+16,y-8);g.stroke()}});
    h.s.forEach(r=>{g.fillStyle='#fcd34d';g.beginPath();g.roundRect(r[0],r[1],r[2],r[3],24);g.fill();g.fillStyle='#f59e0b88';for(let k=0;k<14;k++)g.fillRect(r[0]+14+(k*37)%(r[2]-28),r[1]+12+(k*53)%(r[3]-24),3,3)});
    h.wt.forEach(r=>{g.fillStyle='#0ea5e9';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#bae6fd';g.lineWidth=2;for(let y=r[1]+14;y<r[1]+r[3]-6;y+=18){g.beginPath();g.moveTo(r[0]+10,y);g.quadraticCurveTo(r[0]+r[2]/2,y-8,r[0]+r[2]-10,y);g.stroke()}});
    h.sf.forEach(r=>{g.fillStyle='#a16207';g.fillRect(r[0],r[1],r[2],r[3]);g.strokeStyle='#78350f';g.lineWidth=2;for(let x=r[0]+10;x<r[0]+r[2];x+=14){g.beginPath();g.moveTo(x,r[1]);g.lineTo(x,r[1]+r[3]);g.stroke()}});
    h.bo.forEach(r=>{g.fillStyle='#1e293b';g.fillRect(r[0],r[1],r[2],r[3]);g.save();g.beginPath();g.rect(r[0],r[1],r[2],r[3]);g.clip();g.translate(r[0]+r[2]/2,r[1]+r[3]/2);g.rotate(r[4]);g.strokeStyle='#facc15';g.lineWidth=5;g.lineCap='round';for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*22-8,-14);g.lineTo(k*22+6,0);g.lineTo(k*22-8,14);g.stroke()}g.restore();g.strokeStyle='#facc15';g.lineWidth=2;g.strokeRect(r[0],r[1],r[2],r[3])});
    BD.concat(h.w).forEach(r=>{g.fillStyle='#0004';g.fillRect(r[0]+5,r[1]+7,r[2],r[3]);g.fillStyle='#b45309';g.fillRect(r[0],r[1],r[2],r[3]);g.fillStyle='#fbbf24';g.fillRect(r[0],r[1],r[2],3)});
    h.dg.forEach(l=>{g.lineCap='round';g.strokeStyle='#0004';g.lineWidth=11;g.beginPath();g.moveTo(l[0]+4,l[1]+6);g.lineTo(l[2]+4,l[3]+6);g.stroke();g.strokeStyle='#b45309';g.lineWidth=10;g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();g.strokeStyle='#fbbf24';g.lineWidth=3;g.stroke()});
    h.bp.forEach(q=>{g.fillStyle='#0004';g.beginPath();g.arc(q[0]+4,q[1]+6,q[2],0,7);g.fill();g.fillStyle='#ef4444';g.beginPath();g.arc(q[0],q[1],q[2],0,7);g.fill();g.fillStyle='#fecaca';g.beginPath();g.arc(q[0],q[1],q[2]*.62,0,7);g.fill();g.fillStyle='#ef4444';g.beginPath();g.arc(q[0],q[1],q[2]*.3,0,7);g.fill()});
    g.fillStyle='#ffffff55';g.beginPath();g.arc(h.t[0],h.t[1],16,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(h.c[0],h.c[1],10,0,7);g.fill();g.strokeStyle='#e5e7eb';g.lineWidth=2;g.stroke()};
  const aim0=()=>{const p=P[turn],q=HL[hi].c;ang=Math.atan2(q[1]-p.y,q[0]-p.x);pwr=.5};
  const startHole=()=>{const h=HL[hi];DF=field(h);P.forEach((p,i)=>{p.x=h.t[0];p.y=h.t[1]+(i?9:-9);p.vx=p.vy=0;p.done=0;p.st=0;p.pz=-1;p.lx=p.x;p.ly=p.y});turn=(hi+fo)%2;ph=0;pt=now();dr=0;ai=null;paint();aim0();msg=(hi+1)+'. '+h.n;mt=1.6};
  const holeEnd=()=>{P.forEach(p=>{p.h.push(p.st);p.tot+=p.st});ph=2;rt=2.4;msg='Bahn '+(hi+1)+': '+P[0].st+' : '+P[1].st;mt=2.4};
  const endTurn=()=>{const p=P[turn];if(!p.done&&p.st>=MS){p.done=1;msg='Maximal '+MS+' Schläge';mt=1.2}const o=1-turn;if(p.done&&P[o].done){holeEnd();return}turn=P[o].done?turn:o;ph=0;pt=now();dr=0;ai=null;aim0()};
  const shoot=()=>{if(ph!=0)return;const p=P[turn];p.lx=p.x;p.ly=p.y;p.pz=-1;p.st++;const v=60+pwr*840;p.vx=Math.cos(ang)*v;p.vy=Math.sin(ang)*v;ph=1;snd(400,.05)};
  const water=p=>{p.st++;msg='Wasser! +1 Strafschlag';mt=1.3;spark(p.x,p.y,'#7dd3fc',20);snd(160,.3,'sawtooth');p.x=p.lx;p.y=p.ly;p.vx=p.vy=0;p.pz=-1;endTurn()};
  const sink=p=>{const q=HL[hi].c;p.done=1;p.x=q[0];p.y=q[1];p.vx=p.vy=0;msg=p.st==1?'Hole in one!':'Eingelocht!';mt=1.3;spark(q[0],q[1],turn?R:B,30);snd(900,.3,'triangle');endTurn()};
  const roll=dt=>{const p=P[turn],h=HL[hi],e=phys(p,dt,tmr,h);if(e=='water'){water(p);return}if(e=='sink'){sink(p);return}if(Math.hypot(p.vx,p.vy)<14){p.vx=p.vy=0;endTurn()}};
  /* Computer: viele Schläge in der echten Physik simulieren und den besten nehmen */
  const aiShot=()=>{const p=P[1],h=HL[hi],t=1+rnd(0,.5),t0=tmr+t,C=[];
    const cost=(r,pw)=>r.k=='sink'?-1000+r.t*4+pw*30:r.k=='water'?3000:fieldAt(r.x,r.y);
    const tr=(a,pw)=>{C.push({a,p:pw,c:cost(simShot(h,p.x,p.y,a,pw,t0),pw)})};
    for(let i=0;i<72;i++)for(const pw of[.2,.35,.5,.65,.8,1])tr(i*Math.PI/36,pw);
    C.sort((a,b)=>a.c-b.c);
    C.slice(0,4).forEach(b=>{for(let da=-3;da<=3;da++)for(const dp of[-.05,0,.05])if(da||dp)tr(b.a+da*Math.PI/180,cl(b.p+dp,.05,1))});
    C.sort((a,b)=>a.c-b.c);
    const e=LV([.16,.07,.03]);let pk;
    if(DI()==0)pk=C[Math.random()*Math.min(10,C.length)|0];
    else{const R2=C.slice(0,8).map(b=>{let m=0;for(let k=0;k<4;k++)m+=cost(simShot(h,p.x,p.y,b.a+rnd(-e,e),cl(b.p*(1+rnd(-e,e)*2),.05,1),t0),b.p);return{a:b.a,p:b.p,c:m/4}});R2.sort((a,b)=>a.c-b.c);pk=DI()==1?R2[Math.random()*2|0]:R2[0]}
    let a=pk.a+rnd(-e,e);if(DI()==0&&Math.random()<.18)a+=rnd(-.3,.3);
    return{a,p:cl(pk.p*(1+rnd(-e,e)*2),.05,1),t}};
  startHole();
  return{first(f){fo=f;turn=f},who(){return turn},key(k){if(ph!=0||(S.cpu&&turn==1))return;if(k=='Space'||k=='Enter'){if(S.cpu||k==(turn?'Enter':'Space'))shoot()}},
  update(dt){tmr+=dt;mt-=dt;
    if(ph==0){if(S.cpu&&turn==1){if(!ai)ai=aiShot();ai.t-=dt;ang+=(ai.a-ang)*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
      ang+=kx(turn)*1.8*dt;pwr=cl(pwr-ky(turn)*.6*dt,.05,1);
      if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=Math.atan2(py,px);pwr=cl(l/150,.05,1)}}else if(dr){dr=0;shoot()}return}
    if(ph==1){roll(dt);return}
    rt-=dt;if(rt<=0){if(hi>=NH-1){const a=P[0].tot,b=P[1].tot,l0=P[0].h[NH-1],l1=P[1].h[NH-1],f0=P[0].h[0],f1=P[1].h[0];fin(a<b?1:a>b?2:l0<l1?1:l0>l1?2:f0<=f1?1:2)}else{hi++;startHole()}}},
  draw(){if(lc.width!=Math.round(W*KS))paint();c.drawImage(lc,0,0,W,H);const h=HL[hi],q=h.c;
    for(const b of h.mb){const r=mbR(b,tmr);c.fillStyle='#0004';c.fillRect(r[0]+5,r[1]+7,r[2],r[3]);c.fillStyle='#7c3aed';c.fillRect(r[0],r[1],r[2],r[3]);c.fillStyle='#c4b5fd';c.fillRect(r[0],r[1],r[2],3)}
    h.po.forEach((pp,i)=>{for(let e=0;e<2;e++){const x=pp[e*2],y=pp[e*2+1],col=['#a78bfa','#f472b6','#34d399'][i%3];c.save();c.translate(x,y);c.rotate(tmr*(e?-2:2));for(let k=0;k<3;k++){c.strokeStyle=col;c.globalAlpha=.9-k*.25;c.lineWidth=4;c.beginPath();c.arc(0,0,14-k*4,k,k+4.2);c.stroke()}c.restore();c.globalAlpha=1}});
    c.strokeStyle='#e5e7eb';c.lineWidth=3;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]-38);c.stroke();c.fillStyle='#ef4444';c.beginPath();c.moveTo(q[0],q[1]-38);c.lineTo(q[0]+20,q[1]-31);c.lineTo(q[0],q[1]-24);c.fill();
    for(const m of h.wms){const a=tmr*m[3],dx=Math.cos(a)*m[2],dy=Math.sin(a)*m[2];c.lineCap='round';c.strokeStyle='#0004';c.lineWidth=9;c.beginPath();c.moveTo(m[0]-dx+4,m[1]-dy+6);c.lineTo(m[0]+dx+4,m[1]+dy+6);c.stroke();c.strokeStyle='#f8fafc';c.lineWidth=8;c.beginPath();c.moveTo(m[0]-dx,m[1]-dy);c.lineTo(m[0]+dx,m[1]+dy);c.stroke();c.strokeStyle='#ef4444';c.lineWidth=3;c.stroke();circ(m[0],m[1],8,'#7c2d12')}
    P.forEach((p,i)=>{if(p.done)return;c.fillStyle='#0004';c.beginPath();c.ellipse(p.x+2,p.y+3,RB,RB*.7,0,0,7);c.fill();circ(p.x,p.y,RB,i?R:B);circ(p.x-2,p.y-2,2.5,'#ffffffcc')});
    if(ph==0){const p=P[turn];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,RB+5+Math.sin(now()/200)*2,0,7);c.stroke();
      c.setLineDash([8,8]);c.lineWidth=3;c.beginPath();c.moveTo(p.x,p.y);const L2=30+pwr*220;c.lineTo(p.x+Math.cos(ang)*L2,p.y+Math.sin(ang)*L2);c.stroke();c.setLineDash([]);
      rr(300,458,200,10,5,'#0008');rr(300,458,200*pwr,10,5,pwr>.8?'#ef4444':'#22c55e')}
    c.font='bold 16px system-ui';c.fillStyle=B;c.fillText(n1+': '+P[0].st,100,62);c.fillStyle=R;c.fillText(n2()+': '+P[1].st,700,62);
    if(mt>0){c.font='bold 38px system-ui';c.globalAlpha=Math.min(1,mt*2);gl('#000',12);c.fillStyle='#fff';c.fillText(msg,W/2,110);ng();c.globalAlpha=1}
    hud(P[0].tot,P[1].tot,'Bahn '+(hi+1)+'/'+NH+' · '+h.n+' · Par '+h.par+' · '+nm(turn)+' ist dran · weniger Schläge gewinnt')}}};
