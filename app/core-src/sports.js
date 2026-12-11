/* ===== Pool ===== */
const pool=()=>{const R=11,CL=80,CR=720,CT=105,CB=425,PR=22,PK=[[CL,CT],[400,CT],[CR,CT],[CL,CB],[400,CB],[CR,CB]],COL=['','#facc15','#2563eb','#ef4444','#7c3aed','#f97316','#16a34a','#7f1d1d','#111'],nm=i=>i?n2():n1;
let bs=[],grp=[null,null],st=[0,0],turn=0,ph=1,bih=0,brk=1,ang=0,pwr=.5,dr=0,pt=now(),ai=null,shot=null,msg='',mt=0,end=0,rt=0,tray=[];
const lc=document.createElement('canvas');lc.width=W;lc.height=H;{const g=lc.getContext('2d');g.fillStyle='#1c0f08';g.fillRect(0,0,W,H);const wd=g.createLinearGradient(0,75,0,455);wd.addColorStop(0,'#a16a36');wd.addColorStop(1,'#5b3a1a');g.fillStyle=wd;g.beginPath();g.roundRect(50,75,700,380,26);g.fill();g.fillStyle='#0a3d2a';g.fillRect(CL-14,CT-14,668,348);
const cg=g.createRadialGradient(400,265,40,400,265,380);cg.addColorStop(0,'#1a8a5c');cg.addColorStop(1,'#0b5a3b');g.fillStyle=cg;g.fillRect(CL,CT,640,320);
g.fillStyle='#fde68acc';for(let i=1;i<8;i++){[83,447].forEach(y=>{g.beginPath();g.arc(CL+i*80,y,3,0,7);g.fill()})}for(let i=1;i<4;i++){[58,742].forEach(x=>{g.beginPath();g.arc(x,CT+i*80,3,0,7);g.fill()})}
g.strokeStyle='#ffffff22';g.lineWidth=2;g.beginPath();g.moveTo(240,CT);g.lineTo(240,CB);g.stroke();g.fillStyle='#ffffff33';g.beginPath();g.arc(560,265,3,0,7);g.fill();
PK.forEach(p=>{g.fillStyle='#050505';g.beginPath();g.arc(p[0],p[1],PR,0,7);g.fill();g.strokeStyle='#3a2410';g.lineWidth=4;g.stroke()})}
const rack=()=>{bs=[{n:0,x:240,y:265,vx:0,vy:0,pk:0}];[[1],[10,2],[3,8,11],[12,4,13,5],[6,14,7,15,9]].forEach((r,i)=>r.forEach((n,k)=>bs.push({n,x:560+i*19.6,y:265+(k-i/2)*22.4,vx:0,vy:0,pk:0})))};
const dball=(n,x,y,r)=>{c.fillStyle='#0005';c.beginPath();c.ellipse(x+3,y+4,r,r*.8,0,0,7);c.fill();const col=n==0?'#fff':n<=8?COL[n]:COL[n-8];c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=n>8||n==0?'#f8fafc':col;c.fillRect(x-r,y-r,2*r,2*r);if(n>8){c.fillStyle=col;c.fillRect(x-r,y-r*.55,2*r,r*1.1)}
if(n>0){c.fillStyle='#fff';c.beginPath();c.arc(x,y,r*.48,0,7);c.fill();c.fillStyle='#111';c.font='bold '+((r*.8)|0)+'px system-ui';c.fillText(n,x,y+r*.28)}
const g2=c.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);g2.addColorStop(0,'#ffffff99');g2.addColorStop(.35,'#ffffff00');g2.addColorStop(1,'#00000066');c.fillStyle=g2;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const own=(p,n)=>grp[p]&&(grp[p]=='s'?n<8:n>8),onT=()=>bs.filter(b=>!b.pk&&b.n>0);
const legal=(p,n)=>grp[p]?(onT().some(b=>own(p,b.n))?own(p,n):n==8):n!=8;
const aim0=()=>{const cb=bs[0];let m=1e9,t=null;onT().forEach(b=>{const d=Math.hypot(b.x-cb.x,b.y-cb.y);if(d<m&&legal(turn,b.n)){m=d;t=b}});if(t)ang=Math.atan2(t.y-cb.y,t.x-cb.x);pwr=.5};
const ray=()=>{const cb=bs[0],dx=Math.cos(ang),dy=Math.sin(ang);let t=1e9,hit=null;bs.forEach(b=>{if(b===cb||b.pk)return;const fx=b.x-cb.x,fy=b.y-cb.y,pr=fx*dx+fy*dy;if(pr<=0)return;const d2=fx*fx+fy*fy-pr*pr,m=2*R;if(d2>m*m)return;const tt=pr-Math.sqrt(m*m-d2);if(tt<t){t=tt;hit=b}});
const tx=dx>0?(CR-R-cb.x)/dx:dx<0?(CL+R-cb.x)/dx:1e9,ty=dy>0?(CB-R-cb.y)/dy:dy<0?(CT+R-cb.y)/dy:1e9,tw=Math.min(tx,ty);if(tw<t){t=tw;hit=null}return{t:Math.max(0,t),hit}};
const mvc=(x,y)=>{const cb=bs[0],nx=cl(x,CL+R,CR-R),ny=cl(y,CT+R,CB-R);if(bs.every(b=>b===cb||b.pk||Math.hypot(b.x-nx,b.y-ny)>2*R+1)){cb.x=nx;cb.y=ny}};
const shoot=()=>{if(ph!=1)return;const cb=bs[0],v=60+pwr*pwr*1500;cb.vx=Math.cos(ang)*v;cb.vy=Math.sin(ang)*v;shot={first:null,pk:[],cue:0,ob:grp[turn]?onT().filter(b=>own(turn,b.n)).length:99};ph=2;bih=0;snd(300,.06)};
const step=h=>{for(const b of bs){if(b.pk)continue;b.x+=b.vx*h;b.y+=b.vy*h}
for(const b of bs){if(b.pk)continue;for(const p of PK)if(Math.hypot(b.x-p[0],b.y-p[1])<PR){b.pk=1;b.pt=.3;b.px=p[0];b.py=p[1];b.vx=b.vy=0;if(b.n==0)shot.cue=1;else shot.pk.push(b.n);snd(120,.2);break}if(b.pk)continue;
if(b.x<CL+R){b.x=CL+R;b.vx=Math.abs(b.vx)*.82;snd(200,.02)}if(b.x>CR-R){b.x=CR-R;b.vx=-Math.abs(b.vx)*.82;snd(200,.02)}if(b.y<CT+R){b.y=CT+R;b.vy=Math.abs(b.vy)*.82;snd(200,.02)}if(b.y>CB-R){b.y=CB-R;b.vy=-Math.abs(b.vy)*.82;snd(200,.02)}}
for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];if(a.pk||b.pk)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,ov=2*R-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const vr=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vr<0){const k=-1.96*vr/2;a.vx-=k*nx;a.vy-=k*ny;b.vx+=k*nx;b.vy+=k*ny;if(shot.first==null&&(a.n==0||b.n==0))shot.first=a.n==0?b.n:a.n;snd(500+Math.min(300,-vr*.3),.03);if(-vr>150)spark((a.x+b.x)/2,(a.y+b.y)/2,'#fff',3)}}}};
const ev=()=>{const p=turn,o=1-p,s=shot;let foul=0,why='',w=0;
if(s.cue){foul=1;why='Weiße versenkt'}else if(s.first==null){foul=1;why='Keine Kugel getroffen'}else if(grp[p]){if(s.ob>0?!own(p,s.first):s.first!=8){foul=1;why='Falsche Kugel zuerst'}}else if(s.first==8){foul=1;why='Schwarze zuerst getroffen'}
let pk=s.pk.slice();
if(pk.includes(8)){if(brk){const e=bs.find(b=>b.n==8);e.pk=0;e.x=600;e.y=265;e.vx=e.vy=0;pk=pk.filter(n=>n!=8);msg='Schwarze zurückgelegt'}else w=(grp[p]&&s.ob==0&&!foul)?p+1:o+1}
if(!w){if(!grp[p]&&!foul){const f=pk.find(n=>n!=8);if(f){grp[p]=f<8?'s':'h';grp[o]=f<8?'h':'s'}}
pk.forEach(n=>{if(grp[0])st[(n<8?'s':'h')==grp[0]?0:1]++;tray.push(n)});
const keep=!foul&&pk.some(n=>own(p,n));
if(foul){turn=o;bih=1;msg=why+' – Ball in Hand';const cb=bs[0];if(cb.pk){cb.pk=0;cb.x=240;cb.y=265;cb.vx=cb.vy=0}}else if(!keep){turn=o;if(!msg)msg=''}else msg=pk.length?'Weiter am Tisch!':''}
brk=0;mt=1.8;if(w){end=w;ph=3;rt=1.4;msg=w==p+1?'Schwarze versenkt!':'Schwarze regelwidrig!'}else{ph=bih?0:1;pt=now();dr=0;ai=null;aim0()}};
const clear=(ax,ay,bx,by,ign,m)=>{const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1;return bs.every(q=>{if(q===bs[0]||q===ign||q.pk)return true;const t=cl(((q.x-ax)*dx+(q.y-ay)*dy)/l2,0,1);return Math.hypot(q.x-(ax+dx*t),q.y-(ay+dy*t))>m})};
const plan=(cx,cy,p)=>{let bst=null;for(const t of onT().filter(b=>legal(p,b.n)))for(const k of PK){const px=k[0]+(400-k[0])*.05,py=k[1]+(265-k[1])*.05,dx=px-t.x,dy=py-t.y,d2=Math.hypot(dx,dy),ux=dx/d2,uy=dy/d2,gx=t.x-ux*2*R,gy=t.y-uy*2*R;if(gx<CL+R||gx>CR-R||gy<CT+R||gy>CB-R)continue;
const qx=gx-cx,qy=gy-cy,d1=Math.hypot(qx,qy);if(d1<1)continue;const cut=(qx/d1)*ux+(qy/d1)*uy;if(cut<.35||!clear(cx,cy,gx,gy,t,2*R*.98)||!clear(t.x,t.y,px,py,t,2*R*.98))continue;const sc=cut*100-(d1+d2)*.05;if(!bst||sc>bst.sc)bst={sc,a:Math.atan2(qy,qx),d:d1+d2}}return bst};
const aiShot=()=>{const cb=bs[0],e=LV([.05,.022,.005]);if(brk)return{a:Math.atan2(265-cb.y,560-cb.x),p:.97,t:1};const b=plan(cb.x,cb.y,1);if(b)return{a:b.a+rnd(-e,e),p:cl(Math.sqrt((cl(300+b.d*1.35,300,1250)*(1+rnd(-e,e)*2)-60)/1500),.15,1),t:1.1};
let m=1e9,t=null;onT().forEach(q=>{const d=Math.hypot(q.x-cb.x,q.y-cb.y);if(d<m&&legal(1,q.n)){m=d;t=q}});return{a:Math.atan2(t.y-cb.y,t.x-cb.x)+rnd(-e,e),p:.5,t:1}};
const aiPlace=()=>{let bst=null;for(let x=110;x<420;x+=35)for(let y=130;y<410;y+=35){if(!bs.every(b=>b===bs[0]||b.pk||Math.hypot(b.x-x,b.y-y)>2*R+2))continue;const r=plan(x,y,1);if(r&&(!bst||r.sc>bst.sc))bst={sc:r.sc,x,y}}if(bst)mvc(bst.x,bst.y);else mvc(240,265)};
rack();aim0();
return{first(f){turn=f},who(){return turn},key(k){if(S.cpu&&turn==1)return;if(k==(turn?'Enter':'Space')||(S.cpu&&(k=='Space'||k=='Enter'))){if(ph==0){ph=1;pt=now();aim0()}else shoot()}},
update(dt){mt-=dt;const hu=!(S.cpu&&turn==1);
if(ph==0){if(!hu){if(!ai){ai={t:.8}}ai.t-=dt;if(ai.t<=0){aiPlace();ph=1;pt=now();ai=null;aim0()}return}
const cb=bs[0],a=kx(turn),b2=ky(turn);if(a||b2)mvc(cb.x+a*200*dt,cb.y+b2*200*dt);
if(L.d&&L.dn>pt){mvc(L.x,L.y);dr=1}else if(dr){dr=0;ph=1;pt=now();aim0()}return}
if(ph==1){if(!hu){if(!ai)ai=aiShot();ai.t-=dt;ang+=Math.atan2(Math.sin(ai.a-ang),Math.cos(ai.a-ang))*Math.min(1,dt*5);pwr+=(ai.p-pwr)*Math.min(1,dt*5);if(ai.t<=0){ang=ai.a;pwr=ai.p;shoot()}return}
ang+=kx(turn)*1.1*dt;pwr=cl(pwr-ky(turn)*.6*dt,.05,1);
if(L.d&&L.dn>pt){const px=L.x0-L.x,py=L.y0-L.y,l=Math.hypot(px,py);if(l>8){dr=1;ang=Math.atan2(py,px);pwr=cl(l/150,.05,1)}}else if(dr){dr=0;shoot()}return}
if(ph==2){for(let k=0;k<6;k++)step(dt/6);let mv=0;for(const b of bs){if(b.pk){b.pt-=dt;continue}const sp=Math.hypot(b.vx,b.vy);if(sp>0){const n=Math.max(0,sp*Math.exp(-dt)-25*dt),f=n<6?0:n/sp;b.vx*=f;b.vy*=f;if(f)mv=1}}
if(!mv&&bs.every(b=>!b.pk||b.pt<=0))ev();return}
rt-=dt;if(rt<=0)fin(end)},
draw(){c.drawImage(lc,0,0);c.textAlign='center';
bs.forEach(b=>{if(b.pk&&b.pt<=0)return;if(b.pk){const u=Math.max(0,b.pt/.3);dball(b.n,b.px+(b.x-b.px)*u,b.py+(b.y-b.py)*u,R*u)}else dball(b.n,b.x,b.y,R)});
const cb=bs[0];
if(ph==1){const r=ray(),ex=cb.x+Math.cos(ang)*r.t,ey=cb.y+Math.sin(ang)*r.t;c.setLineDash([8,8]);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(cb.x,cb.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([]);c.strokeStyle='#ffffffaa';c.beginPath();c.arc(ex,ey,R,0,7);c.stroke();
if(r.hit){const dx=r.hit.x-ex,dy=r.hit.y-ey,l=Math.hypot(dx,dy)||1;c.strokeStyle='#fde047';c.beginPath();c.moveTo(r.hit.x,r.hit.y);c.lineTo(r.hit.x+dx/l*50,r.hit.y+dy/l*50);c.stroke()}
const d0=R+8+pwr*60,bx=cb.x-Math.cos(ang)*d0,by=cb.y-Math.sin(ang)*d0;c.lineCap='round';c.strokeStyle='#d6a45f';c.lineWidth=6;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(ang)*230,by-Math.sin(ang)*230);c.stroke();c.strokeStyle='#fde68a';c.lineWidth=3;c.beginPath();c.moveTo(bx,by);c.lineTo(bx-Math.cos(ang)*12,by-Math.sin(ang)*12);c.stroke();
rr(300,462,200,8,4,'#0008');rr(300,462,200*pwr,8,4,pwr>.8?'#ef4444':'#22c55e')}
if(ph==0){c.strokeStyle='#fde047';c.lineWidth=3;c.beginPath();c.arc(cb.x,cb.y,R+6+Math.sin(now()/150)*2,0,7);c.stroke();c.font='bold 18px system-ui';c.fillStyle='#fff';gl('#000',8);c.fillText('Weiße platzieren: ziehen/Pfeile · loslassen oder Leertaste/Enter bestätigt',W/2,92);ng()}
tray.forEach((n,k)=>dball(n,100+k*20,468,8));
c.font='bold 16px system-ui';[0,1].forEach(i=>{c.fillStyle=i?R:B;c.fillText(nm(i)+': '+(grp[i]?(grp[i]=='s'?'Volle':'Halbe'):'offen'),i?650:150,62)});
if(mt>0&&msg){c.font='bold 32px system-ui';c.globalAlpha=Math.min(1,mt*2);gl('#000',12);c.fillStyle='#fff';c.fillText(msg,W/2,96);ng();c.globalAlpha=1}
hud(st[0],st[1],nm(turn)+' ist dran'+(bih?' · Ball in Hand':''))}}};
RULES.pool='8-Ball: Nach dem Anstoss bekommt, wer zuerst legal eine Kugel versenkt, Volle (1–7) oder Halbe (9–15). Du bleibst am Zug, solange du eine eigene Kugel versenkst. Fouls (Weiße versenkt, falsche Kugel zuerst, nichts getroffen) geben dem Gegner Ball in Hand. Die 8 kommt erst zum Schluss – zu früh versenkt, heißt verloren.';
GAMES.push({id:'pool',n:'Pool',ic:'🎱',d:'8-Ball mit Fouls, Gruppen und Ball in Hand.',cat:'Sport',mk:pool,h:'Maus/Finger: vom Ball weg ziehen, loslassen stößt (Zuglänge = Kraft) · Tastatur: A/D zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2) · Ball in Hand: Weiße ziehen'});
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
RULES.mini='Ihr spielt abwechselnd dieselben Bahnen, jedes Spiel mit anderen Maps aus einem Pool von 18 (der Zielwert bestimmt, wie viele). Ziehen bestimmt Richtung und Kraft. Sand bremst, Eis rutscht, Wasser kostet einen Strafschlag, Bumper schleudern den Ball weg, Portale teleportieren, Boost-Felder beschleunigen, Windmühlen und Schiebetüren blockieren. Maximal 8 Schläge pro Bahn. Wer insgesamt weniger Schläge braucht, gewinnt.';
GAMES.push({id:'mini',n:'Minigolf',ic:'⛳',d:'18 Bahnen mit Sand, Eis, Portalen, Bumpern und Windmühlen.',cat:'Geschick',mk:mini,h:'Maus/Finger: vom Ball weg ziehen, loslassen schlägt (Zuglänge = Kraft) · Tastatur: A/D oder ←/→ zielen, W/S Kraft, Leertaste (Spieler 1) / Enter (Spieler 2)'});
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
RULES.micro='Je nach Ziel 2, 3 oder 5 Runden auf einem kompakten Rundkurs. Dein Auto gibt automatisch Gas. Halte oder ziehe in die gewünschte Bildschirmrichtung. Auf Einfach hilft am Fahrbahnrand eine sanfte Lenkkorrektur. Das Auto driftet von Natur aus: schnell einlenken lässt das Heck rutschen, geradeaus lenken oder gegenlenken fängt es wieder. Es gibt viele Strecken, jedes Rennen wird zufällig eine gewählt (auch gespiegelt oder rückwärts). Gras bremst, gelbe Pads geben Turbo. Einfach hat breite Straßen und langsamere Gegner, Schwer schmalere Straßen. Alle Kontrollpunkte müssen der Reihe nach passiert werden.';
GAMES.push({id:'micro',n:'Micro Racers',ic:'🏁',d:'Kompakte Rennstrecken mit direkter Lenkung.',cat:'Arcade',mk:micro,h:'WASD / Pfeile: direkt in Bildschirmrichtung lenken · Touch: auf der eigenen Hälfte in die gewünschte Richtung ziehen · Automatisch Gas, Leertaste / Enter bremst'});

/* ===== Ice Slide ===== */
const ice=()=>{const LS=9000,PR=14,CPS=[0,2250,4500,6750];let sd=4242+(S.pl||0)*31;const rn=()=>(sd=sd*16807%2147483647)/2147483647,el=[];
for(let x=520;x<LS-380;x+=190+rn()*70){const r=rn();if(r<.4){if(rn()<.3)el.push({t:0,x,y:28,w:44,h:44},{t:0,x,y:146,w:44,h:44});else el.push({t:0,x,y:30+rn()*130,w:44,h:44})}else if(r<.6)el.push({t:1,x,y:30+rn()*100,w:70,h:90});else if(r<.8)el.push({t:2,x,y:30+rn()*80,w:170,h:110});else el.push({t:3,x,y:40+rn()*120,w:60,h:44})}
const P=[0,1].map(()=>({x:80,y:120,vx:0,vy:0,fl:0,cp:0,bt:0}));let w=3.2;
/* Bot: wählt eine freie Bahn (y) vor sich, meidet Eisblöcke/Löcher mit Sicherheitsabstand, Schnee nur im Notfall, Boost-Pads gern */
/* Neustart nach dem Sturz: nie mitten in ein Eisloch oder in einen Block setzen (sonst Endlos-Sturz) */
const safeSpot=x0=>{for(let dx=0;dx<600;dx+=20)for(const y of [120,80,160,50,190,100,140]){const x=x0+dx;
if(!el.some(e=>(e.t==0||e.t==1)&&x+PR+12>e.x&&x-PR-12<e.x+e.w&&y+PR+12>e.y&&y-PR-12<e.y+e.h))return[x,y]}return[x0,120]};
const aiY=p=>{const look=260+Math.max(0,p.vx)*.9;let best=120,bc=1e18;
for(let y=40;y<=202;y+=6){let c0=Math.abs(y-p.y)*.25;
for(const e of el){if(e.x+e.w<p.x-PR-4||e.x>p.x+look)continue;const dx=Math.max(0,e.x-p.x),f=1/Math.pow(1+dx/150,2),m=e.t==1?-6+6*f:PR+6+8*f;
if(y+m>e.y&&y-m<e.y+e.h){if(e.t==0||e.t==1)c0+=1e5*f;else if(e.t==2)c0+=60*f;else c0-=25*f}}
if(y<22+PR+6||y>218-PR-6)c0+=40;if(c0<bc){bc=c0;best=y}}
return best};
const lane=i=>{const p=P[i],cx=p.x-250;c.save();c.translate(0,i*240);c.beginPath();c.rect(0,0,W,240);c.clip();
const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#dbeafe');g.addColorStop(1,'#bfdbfe');c.fillStyle=g;c.fillRect(0,0,W,240);
c.strokeStyle='#ffffff99';c.lineWidth=2;for(let k=-1;k<14;k++){const x=k*70-((cx%70)+70)%70;c.beginPath();c.moveTo(x,22);c.lineTo(x+30,218);c.stroke()}
c.fillStyle='#f8fafc';c.fillRect(0,0,W,22);c.fillRect(0,218,W,22);c.fillStyle='#93c5fd';c.fillRect(0,22,W,3);c.fillRect(0,215,W,3);
for(let k=1;k<4;k++){const x=CPS[k]-cx;if(x>-30&&x<W+30){c.fillStyle='#64748b';c.fillRect(x,22,3,40);rr(x+3,24,24,14,3,p.cp>=k?'#22c55e':'#f59e0b')}}
const fx=LS-cx;if(fx<W+40)for(let r=0;r<10;r++)for(let k=0;k<2;k++){c.fillStyle=(r+k)%2?'#111':'#fff';c.fillRect(fx+k*14,22+r*19.6,14,20)}
el.forEach(e=>{const x=e.x-cx;if(x<-200||x>W+50)return;
if(e.t==0){rr(x,e.y,e.w,e.h,8,'#7dd3fc');rr(x+4,e.y+4,e.w-8,12,4,'#e0f2fe');c.strokeStyle='#38bdf8';c.lineWidth=2;c.beginPath();c.roundRect(x,e.y,e.w,e.h,8);c.stroke()}
else if(e.t==1){c.fillStyle='#1e3a8a';c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,7);c.fill();c.strokeStyle='#60a5fa';c.lineWidth=2;c.beginPath();c.ellipse(x+e.w/2,e.y+e.h/2,e.w/2-8+Math.sin(now()/300)*3,e.h/2-8,0,0,7);c.stroke()}
else if(e.t==2){rr(x,e.y,e.w,e.h,45,'#f8fafce6');for(let k=0;k<8;k++)circ(x+20+(k*37)%(e.w-30),e.y+18+(k*29)%(e.h-30),3,'#cbd5e1')}
else{rr(x,e.y,e.w,e.h,10,'#fb923c');c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('»»',x+e.w/2,e.y+e.h/2+9)}});
for(let k=0;k<22;k++)circ((((k*113-cx*.4-now()*.02*(1+k%3))%W)+W)%W,(k*57+now()*.05*(1+k%2))%240,2,'#fff');
const sx=p.x-cx,k=p.fl>0?Math.max(0,p.fl/.9):1;
if(p.bt>0){c.strokeStyle='#fb923c';c.lineWidth=3;for(let j=-1;j<2;j++){c.beginPath();c.moveTo(sx-20,p.y+j*8);c.lineTo(sx-60,p.y+j*8);c.stroke()}}
c.save();c.translate(sx,p.y);c.scale(k,k);c.rotate(p.fl>0?(.9-p.fl)*6:0);c.fillStyle='#0003';c.beginPath();c.ellipse(3,6,PR,PR*.55,0,0,7);c.fill();circ(0,0,PR,i?R:B);circ(3,2,PR*.62,'#fff');circ(5,-4,3,'#111');circ(6,-5,1,'#fff');c.fillStyle='#fb923c';c.beginPath();c.moveTo(PR-2,0);c.lineTo(PR+7,3);c.lineTo(PR-2,6);c.fill();c.restore();
c.font='bold 16px system-ui';c.textAlign='left';c.fillStyle=i?R:B;c.fillText(i?n2():n1,12,40);c.fillStyle='#1e3a8a';c.fillText(Math.round(Math.hypot(p.vx,p.vy)/3.3)+' km/h',12,236);c.textAlign='center';c.restore()};
return{update(dt){if(w>0){w-=dt;return}
P.forEach((p,i)=>{if(p.fl>0){if(p.fl>.89&&i){p.ff=(p.ff||0)+1;p.fx=p.x}p.fl-=dt;if(p.fl<=0){let sx=CPS[p.cp]+80;if(i&&S.cpu&&(p.ff||0)>=3){sx=Math.max(sx,p.fx+110);p.ff=0}/* Bot hängt an einer Stelle fest: ein Stück hinter die Gefahr setzen */const q=safeSpot(sx);p.x=q[0];p.y=q[1];p.vx=p.vy=0}return}
let ix=0,iy=0;
if(i&&S.cpu){const q=LV([.6,.85,1]);ix=p.vx<310*q*Math.max(.3,1-.22*(p.ff||0))?1:0;const ty=aiY(p);iy=cl((ty+Math.sin(now()/500)*LV([14,6,0])-p.y)*.045-p.vy*.02,-1,1);
/* Zu knapp zum Ausweichen? Dann rechtzeitig bremsen statt ins Loch/gegen den Block zu rutschen */
let bd=null;for(const e of el){if((e.t!=0&&e.t!=1)||e.x+e.w<p.x||e.x-p.x>420)continue;if(p.y>e.y-PR-6&&p.y<e.y+e.h+PR+6)bd=bd==null?e.x-p.x:Math.min(bd,e.x-p.x)}
if(bd!=null&&p.vx>70){const t=Math.max(.05,(bd-PR)/p.vx),reach=150*t*t+Math.abs(p.vy)*t*.3;if(Math.abs(ty-p.y)>reach*.85)ix=-1}}
else{ix=kx(i);iy=ky(i);for(const id in PT){const o=PT[id];if(!S.cpu&&(o.y0>=240?1:0)!=i)continue;const dx=o.x-o.x0,dy=o.y-o.y0,l=Math.hypot(dx,dy);if(l>10){const k=Math.min(1,l/55);ix+=dx/l*k;iy+=dy/l*k}}ix=cl(ix,-1,1);iy=cl(iy,-1,1)}
let fr=.9;for(const e of el)if(e.t==2&&p.x>e.x-PR&&p.x<e.x+e.w+PR&&p.y>e.y-PR&&p.y<e.y+e.h+PR)fr=4.2;
p.vx+=ix*(ix>0?300:450)*dt;p.vy+=iy*300*dt;const f=Math.exp(-fr*dt);p.vx*=f;p.vy*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.y<22+PR){p.y=22+PR;p.vy=Math.abs(p.vy)*.5}if(p.y>218-PR){p.y=218-PR;p.vy=-Math.abs(p.vy)*.5}if(p.x<PR){p.x=PR;p.vx=0}
for(const e of el){if(Math.abs(e.x-p.x)>200)continue;
if(e.t==0){const cx=cl(p.x,e.x,e.x+e.w),cy=cl(p.y,e.y,e.y+e.h),dx=p.x-cx,dy=p.y-cy,d=Math.hypot(dx,dy);if(d<PR){const nx=d?dx/d:-1,ny=d?dy/d:0;p.x=cx+nx*PR;p.y=cy+ny*PR;const vr=p.vx*nx+p.vy*ny;if(vr<0){p.vx-=1.5*vr*nx;p.vy-=1.5*vr*ny;snd(220,.05)}}}
else if(e.t==1){if(p.x>e.x+10&&p.x<e.x+e.w-10&&p.y>e.y+10&&p.y<e.y+e.h-10){p.fl=.9;snd(120,.4,'sawtooth')}}
else if(e.t==3&&p.x>e.x&&p.x<e.x+e.w&&p.y>e.y&&p.y<e.y+e.h&&!(p.bt>0)){p.vx+=350;p.bt=.5;snd(900,.1)}}
if(p.bt>0)p.bt-=dt;while(p.cp<3&&p.x>CPS[p.cp+1]){p.cp++;p.ff=0;snd(700,.08)}
if(p.x>=LS&&!over)fin(i+1)})},
draw(){lane(0);lane(1);c.fillStyle='#1e293b';c.fillRect(0,238,W,4);
if(w>0){c.font='bold 90px system-ui';c.fillStyle='#fff';gl('#1e3a8a',14);c.fillText(Math.ceil(w),W/2,H/2+30);ng()}
hud(Math.round(P[0].x/LS*100)+'%',Math.round(P[1].x/LS*100)+'%','Eisbahn · Checkpoints bei 25 / 50 / 75 %')}}};
RULES.ice='Zwei parallele Eisbahnen: Du rutschst mit Trägheit, Eisblöcke prallen dich ab, Schneefelder bremsen, orange Pads beschleunigen. Wer in ein Eisloch fällt, startet am letzten Checkpoint.';
GAMES.push({id:'ice',n:'Ice Slide',ic:'🐧',d:'Rutsch-Rennen mit Trägheit, Eislöchern und Boost-Pads.',cat:'Geschick',mk:ice,h:'Spieler 1: D beschleunigen, A bremsen, W/S lenken · Spieler 2: → beschleunigen, ← bremsen, ↑/↓ lenken · Touch: Finger in der eigenen Bahn ziehen (Joystick)'});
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
RULES.racing='Beide fahren gleichzeitig dieselbe Zufallsstrecke (Split-Screen) mit wechselnden Kurven, Straßenbreiten und Landschaften. Bleib auf dem Asphalt – Gras bremst. Weiche Pylonen, Öl und Schranken aus. Gelbe Pads geben Turbo, lila Boxen geben Nitro für dich oder schleudern den Gegner mit Öl aus der Bahn. Das Ziel bestimmt die Streckenlänge (0,8 / 1,4 / 2,0 km). Wer zuerst die Ziellinie erreicht, gewinnt.';
GAMES.push({id:'racing',n:'Racing',ic:'🏎️',d:'Split-Screen-Rennen über drei Strecken.',cat:'Arcade',mk:racing,h:'Spieler 1: W Gas, S Bremse, A/D lenken · Spieler 2: ↑ Gas, ↓ Bremse, ←/→ lenken · Touch: linke/rechte Seite der eigenen Hälfte lenkt und gibt Gas, Mitte bremst'});
/* ===== Basketball Duel ===== */
const bball=()=>{
  // Shared-court 1v1 streetball. Horizontal ground plane + independent ball height.
  const solo=isSolo(),cpu=!!S.cpu,ai=cpu?1:-1,STEP=1/120,seconds=30+S.t*5;
  const X0=46,X1=754,Y0=105,Y1=369,CY=237,GR=850,RAD=15;
  const colors=['#52a9fa','#f27572'],sc=[0,0],stats=[0,1].map(()=>({shots:0,made:0,steals:0,blocks:0,rebounds:0,perfect:0}));
  const P=[0,1].map(i=>({x:i?510:290,y:CY,vx:0,vy:0,energy:100,sprint:false,action:false,charge:0,cd:0,jump:0,protect:0,aiDelay:0,aiTarget:0,aiThink:0,aiX:0,aiY:0,aiRun:false,aiState:null}));
  const hoops=[{x:713,y:CY,z:64},{x:87,y:CY,z:64}],ball={owner:0,x:0,y:0,z:13,vx:0,vy:0,vz:0,shot:null,lock:0,last:0};
  const touches=new Map(),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),attack=i=>i===0?1:-1,opp=i=>1-i;
  let time=seconds,shotClock=12,elapsed=0,acc=0,finished=false,ot=false,check=0,checkOwner=0,lastPoss=0,notice='LOS!',noticeT=1,possessions=0,turnovers=0;
  const say=(s,t=1)=>{notice=s;noticeT=t};
  function held(i){const p=P[i];ball.x=p.x+attack(i)*9;ball.y=p.y+Math.sin(elapsed*15)*5;ball.z=12+9*Math.abs(Math.sin(elapsed*11))}
  function give(i,rebound=false){
    if(rebound)stats[i].rebounds++;
    if(lastPoss!==i||rebound){shotClock=12;lastPoss=i;possessions++}
    ball.owner=i;ball.last=i;ball.shot=null;ball.lock=0;ball.vx=ball.vy=ball.vz=0;P[i].protect=.52;P[i].charge=0;P[i].action=false;if(i===ai){P[i].aiDelay=LV([.51,.35,.22]);P[i].aiThink=0;P[i].aiState=null}held(i);
  }
  function inbound(i,message){
    check=.85;checkOwner=i;lastPoss=i;shotClock=12;ball.owner=-1;ball.shot=null;ball.lock=0;ball.x=400;ball.y=CY;ball.z=12;ball.vx=ball.vy=ball.vz=0;
    for(let j=0;j<2;j++){const p=P[j];p.x=j===i?400-attack(i)*43:400+attack(i)*70;p.y=CY+(j===i?0:24);p.vx=p.vy=0;p.charge=0;p.action=false;p.jump=0;p.protect=0;p.aiDelay=.45;p.aiThink=0;p.aiState=null;p.aiRun=false}
    say(message,1);
  }
  give(0);
  const rating=i=>{
    const p=P[i],h=hoops[i],d=dist(p,h),def=P[opp(i)],gap=dist(p,def),front=(def.x-p.x)*attack(i)>-10;
    const pressure=front?cl((83-gap)/83,0,1):cl((42-gap)/70,0,.4);
    const target=.43+cl(d/610,0,1)*.39;
    const window=cl(.14-d*.000115-pressure*.05,.035,.135)*(i===ai?1:LV([1.3,1,.85]));
    return {d,pressure,target,window,points:d>=247?3:2,dunk:d<42&&gap>37};
  };
  function loose(x,y,vx,vy,vz,lock=.18){ball.owner=-1;ball.shot=null;ball.x=x;ball.y=y;ball.vx=vx;ball.vy=vy;ball.vz=vz;ball.lock=lock}
  function shoot(i){
    const p=P[i],h=hoops[i];if(finished||check>0||ball.owner!==i||(!ot&&time<=0))return false;
    const r=rating(i),timing=Math.abs(p.charge-r.target),perfect=timing<=r.window*.38;
    const error=timing/r.window,good=error<=1;
    const quality=cl(1-error*.38-r.pressure*.46-r.d/1500,0,1);
    // A perfectly timed open shot is deterministic; poor timing or a contest
    // displaces the target, rather than rolling an unexplained random miss.
    const make=r.dunk||(r.d<=405&&good&&quality>=.28&&!(r.pressure>.8&&r.d>105));
    const early=p.charge<r.target,missSide=early?-1:1;
    const offset=make?0:missSide*(21+Math.min(43,error*6)+r.pressure*16);
    const tx=h.x,ty=cl(h.y+offset,Y0+20,Y1-20),T=cl(.56+r.d*.00105,.60,1.18),z=18;
    ball.owner=-1;ball.last=i;ball.x=p.x;ball.y=p.y;ball.z=z;
    ball.vx=(tx-p.x)/T;ball.vy=(ty-p.y)/T;ball.vz=(h.z-z+.5*GR*T*T)/T;
    ball.lock=.2;ball.shot={i,T,age:0,points:r.points,perfect:perfect&&make,make,tx,ty};
    stats[i].shots++;p.charge=0;p.action=false;p.cd=.22;p.protect=0;p.jump=r.dunk?.32:0;
    say(r.dunk?'DUNK!':perfect?'PERFEKT':good?(r.pressure>.45?'BEDRÄNGT':'GUTER WURF'):(early?'ZU FRÜH':'ZU SPÄT'),.65);
    snd(280,.045,'triangle');return true;
  }
  function defend(i){
    const p=P[i],other=P[opp(i)];if(p.cd>0||check>0||finished||(!ot&&time<=0))return false;
    p.cd=.68;p.jump=.34;p.energy=Math.max(0,p.energy-7);
    if(ball.owner===opp(i)&&other.protect<=0&&dist(p,other)<34&&other.charge<.7){
      stats[i].steals++;turnovers++;give(i);say('STEAL!',.75);snd(490,.08);return true;
    }
    return true;
  }
  function actionDown(i){
    const p=P[i];if(finished||check>0||(!ot&&time<=0)||p.action)return;
    if(ball.owner===i){p.action=true;p.charge=0}else defend(i);
  }
  function actionUp(i){
    const p=P[i];if(p.action){if(ball.owner===i)shoot(i);p.action=false;p.charge=0}
  }
  const touchLayout=i=>cpu&&i===0?{jx:95,ax:625,sx:712}:{jx:i*400+66,ax:i*400+248,sx:i*400+338};
  function input(i){
    const p=P[i],v={x:0,y:0,run:false};
    if(i===ai)return bot(i);
    v.x=kx(i);v.y=ky(i);
    v.run=i?!!(K.ShiftRight||K.BasketGuestSprint):!!(K.ShiftLeft||cpu&&K.ShiftRight);
    for(const t of touches.values())if(t.i===i){if(t.kind==='move'){v.x=cl((t.x-t.x0)/37,-1,1);v.y=cl((t.y-t.y0)/37,-1,1)}if(t.kind==='sprint')v.run=true}
    return v;
  }
  function bot(i){
    const p=P[i],o=P[opp(i)],h=hoops[i],r=rating(i),d=DI(),v={x:0,y:0,run:false};
    const state=ball.owner===i?'attack':ball.owner===opp(i)?'defend':ball.shot?'flight':'loose';
    // Think at human-scale intervals, rather than perfectly tracking each physics step.
    if(p.aiState!==state){
      p.aiState=state;p.aiThink=LV([.30,.20,.13]);p.aiX=p.x;p.aiY=p.y;p.aiRun=false;
    }
    p.aiThink-=STEP;p.aiDelay=Math.max(0,p.aiDelay-STEP);
    if(p.action&&state==='attack'){
      if(p.charge>=cl(p.aiTarget,.15,1.08))actionUp(i);
      return v;
    }
    if(p.aiThink<=0){
      p.aiThink=LV([.31,.22,.14]);p.aiRun=false;
      if(state==='attack'){
        const side=o.y<CY?1:-1;
        p.aiX=h.x-attack(i)*(shotClock<4?85:150);
        p.aiY=cl(CY+side*(52+Math.sin(elapsed*.9)*18),Y0+30,Y1-30);
        if(r.pressure>.4){p.aiY=cl(p.y+side*90,Y0+25,Y1-25);p.aiRun=d>0&&p.energy>50}
        if((r.d<190&&r.pressure<.33||r.d<310&&shotClock<3||shotClock<1.6)&&p.aiDelay<=0){
          actionDown(i);
          // Aim error scales with the actual timing window; both early and late misses are possible.
          p.aiTarget=r.target+(rnd(0,1)<.5?-1:1)*r.window*rnd(LV([.35,.20,.08]),LV([1.64,1.27,1.01]));
          return v;
        }
      }else if(state==='defend'){
        const target=hoops[opp(i)],len=Math.max(1,dist(o,target)),gap=LV([63,51,40]);
        p.aiX=o.x+(target.x-o.x)/len*gap;p.aiY=o.y+(target.y-o.y)/len*gap;
        if(dist(p,o)<LV([32,33,34])&&o.protect<=0&&p.cd<=0&&p.aiDelay<=0&&(!o.action||d===2)){
          if(rnd(0,1)<LV([.34,.52,.71])){defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]))}
          p.aiDelay=LV([.80,.58,.38]);
        }
        p.aiRun=d===2&&dist(p,o)>170&&p.energy>65;
      }else if(state==='flight'){
        // Do not chase a shot with perfect knowledge of its future landing point.
        p.aiX=cl(ball.x,X0+RAD,X1-RAD);p.aiY=cl(ball.y,Y0+RAD,Y1-RAD);
        if(ball.shot.i!==i&&ball.shot.age>LV([.32,.24,.16])&&dist(p,ball)<34&&ball.z<58&&ball.z>20&&p.cd<=0&&rnd(0,1)<LV([.21,.39,.63])){
          defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]));
        }
      }else{
        p.aiX=cl(ball.x+ball.vx*.035,X0+RAD,X1-RAD);p.aiY=cl(ball.y+ball.vy*.035,Y0+RAD,Y1-RAD);
        p.aiRun=d===2&&dist(p,ball)>145&&p.energy>60;
      }
    }
    const dx=p.aiX-p.x,dy=p.aiY-p.y,len=Math.hypot(dx,dy);
    if(len>8){v.x=dx/len;v.y=dy/len;v.run=p.aiRun}return v;
  }
  function move(i,dt){
    const p=P[i];p.cd=Math.max(0,p.cd-dt);p.jump=Math.max(0,p.jump-dt);p.protect=Math.max(0,p.protect-dt);
    const v=input(i),len=Math.hypot(v.x,v.y),scale=len>1?1/len:1;
    p.sprint=v.run&&p.energy>4&&len>.15&&!p.action;
    p.energy=cl(p.energy+(p.sprint?-30:18)*dt,0,100);
    const speed=(i===ai?LV([126,151,174]):184)*(p.sprint?1.38:1)*(ball.owner===i?.88:1)*(p.action?.29:1);
    const blend=Math.min(1,dt*15);p.vx+=(v.x*scale*speed-p.vx)*blend;p.vy+=(v.y*scale*speed-p.vy)*blend;
    p.x=cl(p.x+p.vx*dt,X0+RAD,X1-RAD);p.y=cl(p.y+p.vy*dt,Y0+RAD,Y1-RAD);
    if(p.action&&ball.owner===i)p.charge=Math.min(1.15,p.charge+dt);
    else if(p.action){p.action=false;p.charge=0}
  }
  function separate(){
    const a=P[0],b=P[1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),gap=RAD*2;
    if(d>=gap)return;const nx=d>1e-5?dx/d:1,ny=d>1e-5?dy/d:0,k=(gap-d)/2;
    a.x=cl(a.x-nx*k,X0+RAD,X1-RAD);b.x=cl(b.x+nx*k,X0+RAD,X1-RAD);
    a.y=cl(a.y-ny*k,Y0+RAD,Y1-RAD);b.y=cl(b.y+ny*k,Y0+RAD,Y1-RAD);
  }
  function score(s){
    const i=s.i;sc[i]+=s.points;stats[i].made++;if(s.perfect)stats[i].perfect++;
    spark(hoops[i].x,hoops[i].y-hoops[i].z,colors[i],26);snd(760,.12,'triangle');
    if(ot){ball.shot=null;finish();return}inbound(opp(i),s.points+' PUNKTE'+(s.perfect?' · GREEN!':''));
  }
  function updateBall(dt){
    if(ball.owner>=0){held(ball.owner);return}
    if(check>0)return;
    ball.lock=Math.max(0,ball.lock-dt);ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt-.5*GR*dt*dt;ball.vz-=GR*dt;
    const s=ball.shot;
    if(s){
      s.age+=dt;const i=opp(s.i),p=P[i];
      if(p.jump>0&&ball.z>=18&&ball.z<=55&&s.age>.09&&s.age<s.T-.06&&dist(p,ball)<29){
        stats[i].blocks++;loose(ball.x,ball.y,attack(i)*90,ball.y<p.y?-90:90,110);say('BLOCK!',.85);snd(150,.08);return;
      }
      if(s.age+1e-8>=s.T){
        if(s.make){score(s);return}
        ball.z=64;loose(ball.x,ball.y,-attack(s.i)*rnd(85,145),ball.y<CY?-65:65,55,.12);say('RING · REBOUND',.85);snd(195,.06);return;
      }
    }else{
      if(ball.z<=8){ball.z=8;ball.vz=Math.abs(ball.vz)*.48;if(ball.vz<22)ball.vz=0;ball.vx*=.76;ball.vy*=.76}
      ball.vx*=Math.pow(.985,dt*60);ball.vy*=Math.pow(.985,dt*60);
      if(ball.x<X0+8||ball.x>X1-8){ball.x=cl(ball.x,X0+8,X1-8);ball.vx*=-.65}
      if(ball.y<Y0+8||ball.y>Y1-8){ball.y=cl(ball.y,Y0+8,Y1-8);ball.vy*=-.65}
      if(ball.lock<=0&&ball.z<32){const order=[0,1].sort((a,b)=>dist(P[a],ball)-dist(P[b],ball)||((a===ball.last?1:0)-(b===ball.last?1:0)));const i=order[0];if(dist(P[i],ball)<25){give(i,true);say('REBOUND',.6)}}
    }
  }
  function finish(){
    if(finished)return;finished=true;touches.clear();
    if(solo){const q=stats[0];finSolo(sc[0],sc[0]+':'+sc[1]+' gegen KI · '+q.made+'/'+q.shots+' Treffer · '+q.steals+' Steals · '+q.blocks+' Blocks')}
    else fin(sc[0]>sc[1]?1:2);
  }
  function step(dt){
    if(finished)return;elapsed+=dt;noticeT=Math.max(0,noticeT-dt);
    // The global input reset also clears pointer state on focus loss.
    if(typeof PT!=='undefined')for(const [id,t] of touches)if(!PT[id]){if(t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)}
    if(!ot)time=Math.max(0,time-dt);
    if(check>0){check=Math.max(0,check-dt);if(check===0)give(checkOwner)}
    else if(time>0||ot){
      // A held keyboard action is released only by its corresponding key.
      for(let i=0;i<2;i++){if(i!==ai){const p=P[i],key=i?'Enter':'Space',down=!!K[key]||!!(cpu&&i===0&&K.Enter);
        if(down&&!p.keyWas)actionDown(i);
        if(!down&&p.keyWas)actionUp(i);p.keyWas=down}
        move(i,dt)}
      separate();
      shotClock=Math.max(0,shotClock-dt);
      if(shotClock===0&&!ball.shot){turnovers++;inbound(opp(lastPoss),'SHOT CLOCK · BALLWECHSEL')}
      else updateBall(dt);
    }else if(ball.shot)updateBall(dt);
    if(!ot&&time<=0&&!ball.shot){
      if(solo||sc[0]!==sc[1])finish();
      else{ot=true;inbound(opp(lastPoss),'GOLDEN BASKET · NÄCHSTER KORB GEWINNT')}
    }
  }
  function drawHoop(i){
    const h=hoops[i],x=h.x,y=h.y,z=h.z,edge=x+attack(i)*23;
    circ(x,y,17,'#16273e30');c.strokeStyle='#4b596a';c.lineWidth=5;c.beginPath();c.moveTo(edge,y+17);c.lineTo(edge,y-z-15);c.stroke();
    rr(edge-6,y-z-31,12,56,4,'#e1e9ee');c.strokeStyle='#9baebd';c.lineWidth=1.5;c.strokeRect(edge-4,y-z-22,8,33);
    c.strokeStyle='#fff9';c.lineWidth=1.3;for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x+j*6,y-z);c.lineTo(x+j*4,y-z+19);c.stroke()}
    c.strokeStyle='#f17b43';c.lineWidth=4;c.beginPath();c.ellipse(x,y-z,15,7,0,0,Math.PI*2);c.stroke();
  }
  function drawPlayer(i){
    const p=P[i],z=p.jump>0?Math.sin(p.jump/.34*Math.PI)*15:0,x=p.x,y=p.y,co=colors[i],dir=attack(i),stride=Math.sin(elapsed*19)*Math.min(4,Math.hypot(p.vx,p.vy)/35);
    circ(x,y+3,17,'#12203145');if(ball.owner===i){c.strokeStyle=co;c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,Math.PI*2);c.stroke()}
    c.strokeStyle='#17273b';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-6,y-z+4);c.lineTo(x-7+stride,y-z+13);c.moveTo(x+6,y-z+4);c.lineTo(x+7-stride,y-z+13);c.stroke();c.lineCap='butt';
    rr(x-11,y-z-17,22,25,7,co);rr(x-8,y-z-15,16,5,2,'#fff5');circ(x,y-z-24,8,i?'#c58e71':'#dbad89');
    c.strokeStyle=i?'#c58e71':'#dbad89';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-10,y-z-11);c.lineTo(x-14,y-z-(p.jump>0?24:2));c.moveTo(x+10,y-z-11);c.lineTo(x+14,y-z-(p.jump>0?24:2));c.stroke();c.lineCap='butt';
    textAt(String(i+1),x,y-z+1,11,'#172839','900');rr(x-16,y+21,32,3,1,'#243348');rr(x-16,y+21,32*p.energy/100,3,1,p.energy<25?'#fa8b64':'#8de6bd');
    if(p.action&&ball.owner===i){
      const r=rating(i),bx=x-35,by=y-z-45,w=70;rr(bx,by,w,8,3,'#182435');rr(bx+w*cl((r.target-r.window)/1.15,0,1),by,w*Math.min(1,r.window*2/1.15),8,2,'#8de6bd');
      c.fillStyle='#fff';c.fillRect(bx+w*cl(p.charge/1.15,0,1)-1,by-2,3,12);
      textAt(r.points+' PT'+(r.pressure>.45?' · CONTEST':''),x,by-5,10,'#fff','800');
    }
  }
  function draw(cover=false){
    if(cover){const backdrop=c.createLinearGradient(0,0,0,480);backdrop.addColorStop(0,'#101d2c');backdrop.addColorStop(1,'#233447');c.fillStyle=backdrop;c.fillRect(0,0,800,480)}else bg('#101d2c','#233447');const floor=c.createLinearGradient(0,Y0,0,Y1);floor.addColorStop(0,'#d0a16c');floor.addColorStop(1,'#a16a49');rr(30,84,740,302,18,'#32465b');rr(X0,Y0,X1-X0,Y1-Y0,3,floor);
    c.save();c.beginPath();c.rect(X0,Y0,X1-X0,Y1-Y0);c.clip();for(let x=X0,j=0;x<X1;x+=28,j++){c.fillStyle=j%3===0?'#fff5c315':'#623d2710';c.fillRect(x,Y0,28,Y1-Y0);c.strokeStyle='#66463230';c.beginPath();c.moveTo(x,Y0);c.lineTo(x,Y1);c.stroke()}
    c.fillStyle='#456b8e3b';c.fillRect(X0,CY-51,133,102);c.fillStyle='#a7544d3b';c.fillRect(X1-133,CY-51,133,102);
    c.strokeStyle='#fff3d3cc';c.lineWidth=2.2;c.strokeRect(X0+2,Y0+2,X1-X0-4,Y1-Y0-4);c.beginPath();c.moveTo(400,Y0);c.lineTo(400,Y1);c.stroke();c.beginPath();c.arc(400,CY,39,0,Math.PI*2);c.stroke();
    for(let i=0;i<2;i++){const h=hoops[i],dir=attack(i);c.strokeRect(i?X0:X1-133,CY-51,133,102);c.beginPath();c.arc(h.x,CY,247,dir>0?Math.PI/2:-Math.PI/2,dir>0?Math.PI*1.5:Math.PI/2);c.stroke();c.beginPath();c.arc(h.x,CY,49,0,Math.PI*2);c.stroke()}
    c.restore();textAt('STREET  /  1V1',400,CY+5,16,'#66473375','900');
    drawHoop(0);drawHoop(1);const order=[0,1].sort((a,b)=>P[a].y-P[b].y);for(const i of order)drawPlayer(i);
    circ(ball.x,ball.y,8,'#17233445');drawBall(ball.x,ball.y-ball.z,7.5,'#ee8944');
    rr(12,9,776,65,13,'#0e1928');const short=s=>String(s).slice(0,15);
    textAt(cover?'SPIELER 1':solo?'DU':short(n1),148,27,11,colors[0],'800');textAt(sc[0],148,58,29,'#c5e1ff','900');
    textAt(cover?'SPIELER 2':cpu?'CPU':short(n2()),652,27,11,colors[1],'800');textAt(sc[1],652,58,29,'#ffd1cd','900');
    textAt(ot?'GOLDEN BASKET':Math.ceil(time)+' s',400,33,23,'#fff','900');textAt('SHOT CLOCK  '+Math.ceil(shotClock),400,58,12,shotClock<4?'#ff8b76':'#b8cbdc','800');
    if(!cover&&noticeT>0){rr(260,79,280,23,6,'#162535ee');textAt(notice,400,95,11,'#ffe0a2','800')}
    if(!cover)for(let i=0;i<2;i++){
      if(i===ai)continue;const l=touchLayout(i),p=P[i],co=colors[i],y=431;
      const t=[...touches.values()].find(t=>t.i===i&&t.kind==='move');circ(l.jx,y,34,'#1b2b3e');circ(l.jx,y,28,'#42566b');
      circ(l.jx+(t?cl(t.x-t.x0,-25,25):0),y+(t?cl(t.y-t.y0,-25,25):0),13,'#9bafc3');textAt('MOVE',l.jx,478,10,'#b7c8db','700');
      circ(l.ax,y,34,p.action?'#4f906f':co);textAt(ball.owner===i?'WURF':'BLOCK',l.ax,y+4,11,'#142537','900');textAt(ball.owner===i?'HALTEN':'STEAL',l.ax,478,10,'#b7c8db','700');
      circ(l.sx,y,28,p.sprint?'#8de6bd':'#304359');textAt('SPRINT',l.sx,y+4,10,p.sprint?'#142537':'#fff','800');
    }
    if(!cover&&cpu){textAt('Treffer '+stats[0].made+'/'+stats[0].shots+'  ·  Steals '+stats[0].steals+'  ·  Blocks '+stats[0].blocks,385,421,11,'#c4d2e2','700');if(solo)textAt('BESTE '+Math.max(highScore(),sc[0]),385,442,11,'#f3d09c','800')}
    if(!cover)LS=[...sc];
  }
  function renderCover(){
    // Staged gameplay moment on this throwaway instance. The real court,
    // players, hoop, ball and scoreboard are drawn by the gameplay renderer.
    P[0].x=583;P[0].y=244;P[0].jump=.17;P[0].energy=82;
    P[1].x=633;P[1].y=227;P[1].jump=.13;P[1].energy=68;
    ball.owner=-1;ball.x=652;ball.y=237;ball.z=81;
    sc[0]=6;sc[1]=4;time=18;shotClock=7;noticeT=0;
    draw(true);
  }
  return {
    renderCover,
    inputPlayer(x,y){return cpu?0:x<400?0:1},
    dragStart(x,y,p,id){
      if(finished||p===ai||!P[p]||touches.has(id))return;const l=touchLayout(p);if(y<387)return;
      const kind=Math.abs(x-l.ax)<40?'action':Math.abs(x-l.sx)<34?'sprint':'move';
      if([...touches.values()].some(t=>t.i===p&&t.kind===kind))return;
      touches.set(id,{i:p,kind,x,y,x0:x,y0:y});if(kind==='action')actionDown(p);
    },
    dragMove(x,y,p,id){const t=touches.get(id);if(t){t.x=x;t.y=y}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(t&&t.kind==='action')actionUp(t.i);touches.delete(id)},
    dragCancel(p,id){const t=touches.get(id);if(t&&t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)},
    key(){},update(dt){if(!Number.isFinite(dt)||dt<=0||finished)return;acc+=Math.min(.25,dt);while(acc+1e-9>=STEP&&!finished){acc-=STEP;step(STEP)}},draw,
    dbg:()=>({time,ot,check,shotClock,finished,score:[...sc],players:P.map(p=>({...p})),ball:{...ball,shot:ball.shot&&{...ball.shot}},stats:stats.map(s=>({...s})),possessions,turnovers})
  };
};
RULES.bball='Echtes Arcade-Streetball: Beide Spieler bewegen sich auf einem gemeinsamen Feld und greifen jeweils den gegenüberliegenden Korb an. Halte die Wurftaste, bis die Anzeige im grünen Bereich ist, und lasse los. Die Trefferchance hängt von Distanz, Timing und Verteidigerdruck ab. Nahe Körbe zählen 2, außerhalb der Dreierlinie 3 Punkte. Ohne Ball: Aktion zum Stehlen oder Springen/Blocken. Sprint verbraucht Ausdauer; nach einem Fehlwurf ist der Ball frei für Rebounds. 12 Sekunden pro Ballbesitz, nach einem Treffer erhält der Gegner den Ball. Im Duell entscheidet bei Gleichstand der nächste Korb. Solo spielst du gegen die KI auf Highscore.';
GAMES.push({id:'bball',n:'Basketball',ic:'🏀',d:'1v1 Streetball mit Dribbling, Würfen, Steals und Blocks.',cat:'Geschick',mk:bball,sub:'Solo · Lokal · Online',h:'P1: WASD, Leertaste Wurf/Block, linke Shift-Taste Sprint · P2: Pfeile, Enter Wurf/Block, rechte Shift-Taste Sprint · Touch: Joystick, Wurf/Block und Sprint'});

/* ===== Elfmeterschießen: Precision Shootout ===== */
const elf=()=>{
  const G=Math.max(1,S.t|0),score=[0,0],attempts=[0,0],results=[[],[]],stats=[{saves:0,posts:0},{saves:0,posts:0}];
  const types=[{name:'PLATZIERT',speed:.79,ideal:.68,window:.20,curve:0,desc:'Präzise · kontrolliert'},{name:'VOLLSPANN',speed:.59,ideal:.86,window:.12,curve:0,desc:'Schnell · riskanter'},{name:'HEBER',speed:1.04,ideal:.58,window:.17,curve:0,desc:'Langsam · hohe Flugbahn'},{name:'EFFET',speed:.85,ideal:.72,window:.15,curve:47,desc:'Kurve · täuscht den Keeper'}];
  let turn=0,phase='ready',elapsed=0,clock=12,style=0,aim={x:400,y:205},gesture=null,charge=null,power=0,shot=null,keeper=null,flight=0,wait=0,aiDelay=0,aiDone=false,message='',detail='',trail=[],lastBall=null,net=0,runTotal=0,keeperTarget=400,outcome='',impact=null,aiBias=0;
  const sh=()=>turn%2,df=()=>1-sh(),human=p=>!(S.cpu&&p===1),owner=()=>phase==='ready'?sh():df(),color=p=>p?R:B;
  const meter=t=>{const f=(Math.max(0,t)/1.12)%2;return f<=1?f:2-f};
  const aimFrom=(x,y)=>({x:cl(400+(x-400)*1.25,145,655),y:cl(290+(y-405)*.83,91,325)});
  function reset(){phase='ready';elapsed=0;clock=12;style=0;aim={x:400,y:205};gesture=null;charge=null;power=0;shot=null;keeper={x:400,y:238,base:400,dive:null};flight=0;wait=rnd(.8,2);aiDone=false;message='Ziele, lade und lass im grünen Bereich los';detail='';trail=[];lastBall=null;net=0;keeperTarget=400;outcome='';impact=null;aiBias=rnd(-1,1)}
  function shoot(a,p,kind){if(phase!=='ready')return;const t=types[kind],q=cl(p,0,1),err=q-t.ideal,miss=Math.max(0,Math.abs(err)-t.window*.55),side=a.x>=400?1:-1;const x=a.x+side*miss*(kind===1?150:96),y=a.y+(err>0?-1:1)*miss*155;
    shot={x,y,p:q,kind,curve:t.curve*(a.x>=400?-1:1),duration:t.speed+(1-q)*.31+(typeof ON!=='undefined'&&ON?.role===0?.12:0),quality:Math.abs(err)<=t.window*.55?'PERFEKT':Math.abs(err)<=t.window?'GUT':'UNGENAU'};power=q;phase='runup';elapsed=0;wait=rnd(.68,.92);runTotal=wait;gesture=null;charge=null;message='Anlauf · Torwart darf sich positionieren';snd(190,.08)}
  function moveKeeper(x){if((phase==='runup'||phase==='flight')&&!keeper.dive)keeperTarget=cl(x,326,474)}
  function shuffle(dt){if(!keeper.dive){keeper.x+=cl(keeperTarget-keeper.x,-155*dt,155*dt);keeper.base=keeper.x}}
  function diveTo(x,y){if(phase!=='flight'||keeper.dive)return;keeper.dive={from:keeper.x,x:cl(x,Math.max(206,keeper.x-183),Math.min(594,keeper.x+183)),y:cl(y,143,267),t:flight};gesture=null;snd(370,.06)}
  function diveDir(dx,dy){if(!dx&&!dy)return;const l=Math.hypot(dx,dy);diveTo(keeper.x+dx/l*190,238+dy/l*112)}
  function ballAt(u){const v=cl(u,0,1),arc=shot.kind===2?76:shot.kind===0?19:shot.kind===3?25:10;return{x:400+(shot.x-400)*v+shot.curve*Math.sin(Math.PI*v),y:405+(shot.y-405)*v-arc*Math.sin(Math.PI*v),r:16-8*v}}
  function updateKeeper(){const d=keeper.dive;if(!d)return;const f=cl((flight-d.t)/.36,0,1),e=f*f*(3-2*f);keeper.x=d.from+(d.x-d.from)*e;keeper.y=238+(d.y-238)*e}
  function contact(p){const d=keeper.dive,angle=d?cl((keeper.x-d.from)/140,-1,1)*1.12:0,dx=p.x-keeper.x,dy=p.y-keeper.y,co=Math.cos(angle),si=Math.sin(angle),x=dx*co+dy*si,y=-dx*si+dy*co;const overlap=(cx,cy,rx,ry)=>((x-cx)/(rx+p.r))**2+((y-cy)/(ry+p.r))**2<=1;return overlap(0,-4,16,24)||overlap(0,-40,11,11)||overlap(-36,d?-28:-12,10,10)||overlap(36,d?-28:-12,10,10)||overlap(-24,d?-24:-15,15,8)||overlap(24,d?-24:-15,15,8)||overlap(-10,26,8,19)||overlap(10,26,8,19)}
  function finish(reason){if(phase==='result')return;const p=sh(),goal=reason==='goal';attempts[p]++;results[p].push(goal);if(goal){score[p]++;net=1}if(reason==='save')stats[df()].saves++;if(reason==='post')stats[p].posts++;
    outcome=reason;impact=lastBall?{...lastBall}:null;message={goal:'TOOOR!',save:'PARADE!',post:'ALUMINIUM!',out:'DANEBEN!',timeout:'ZEIT ABGELAUFEN'}[reason];detail=shot?types[shot.kind].name+' · '+shot.quality+' · '+Math.round(shot.p*100)+'% Kraft':'Kein Schuss abgegeben';phase='result';elapsed=0;gesture=null;charge=null;snd(goal?850:230,.23,goal?'triangle':'sawtooth');const b=lastBall||{x:400,y:405};spark(b.x,b.y,goal?'#b8f57c':'#f1e7bb',20)}
  function next(){const left=attempts.map(v=>Math.max(0,G-v));if(attempts[0]<=G&&attempts[1]<=G&&(score[0]>score[1]+left[1]||score[1]>score[0]+left[0])){fin(score[0]>score[1]?1:2);return}if(attempts[0]>=G&&attempts[0]===attempts[1]&&score[0]!==score[1]){fin(score[0]>score[1]?1:2);return}turn++;reset()}
  function cpuShot(){const k=Math.floor(rnd(0,3.999)),t=types[k],side=rnd(0,1)<.5?-1:1;const edge=LV([115,150,175]),spread=LV([.30,.20,.12]);shoot({x:400+side*rnd(65,edge),y:rnd(144,275)},cl(t.ideal+rnd(-1,1)*spread,.12,1),k)}
  function setStyle(x,y){if(y>=424&&y<=477&&x>=24&&x<=776){style=cl(Math.floor((x-24)/188),0,3);return true}return false}
  reset();
  return {dbg(){return {phase,turn,score:[...score],attempts:[...attempts],shot:shot&&{...shot},keeper:{...keeper},outcome,aim:{...aim},power}},first(f){turn=f;reset()},who(){return phase==='result'?9:owner()},inputPlayer(){return owner()},
    dragStart(x,y,p,id){if(!human(p)||p!==owner()||phase==='result')return;if(phase==='ready'){if(setStyle(x,y))return;if(Math.hypot(x-400,y-405)>67&&!(x>=140&&x<=660&&y>=90&&y<=325))return;const direct=y<=325;gesture={id,x,y,t:0,phase,direct};if(direct)aim={x,y};power=0}
      else{gesture={id,x,y,phase};if(phase==='runup')moveKeeper(x);else if(y<310&&x>=190&&x<=610)diveTo(x,y)}},
    dragMove(x,y,p,id){if(!gesture||gesture.id!==id||p!==owner()||gesture.phase!==phase)return;if(phase==='ready'){aim=gesture.direct?{x:cl(x,145,655),y:cl(y,91,325)}:aimFrom(400+x-gesture.x,405+y-gesture.y)}
      else if(phase==='runup')moveKeeper(x);else if(Math.hypot(x-gesture.x,y-gesture.y)>17)diveDir(x-gesture.x,y-gesture.y)},
    dragEnd(x,y,p,id){if(!gesture||gesture.id!==id||p!==owner()||gesture.phase!==phase)return;const g=gesture;gesture=null;if(phase==='ready'){if(!g.direct&&Math.hypot(x-g.x,y-g.y)<18&&g.t<.15)return;const a=g.direct?{x:cl(x,145,655),y:cl(y,91,325)}:Math.hypot(x-g.x,y-g.y)<18?aim:aimFrom(400+x-g.x,405+y-g.y);shoot(a,meter(g.t),style)}else if(phase==='flight'){if(Math.hypot(x-g.x,y-g.y)>15)diveDir(x-g.x,y-g.y);else diveTo(x,y)}},
    dragCancel(p,id){if(gesture?.id===id)gesture=null},
    key(k,source){const p=owner();if(source!==undefined&&source!==p)return;if(!human(p)||phase==='result')return;const m=KM[p],alias=S.cpu&&p===0,act=k===(p?'Enter':'Space')||alias&&k==='Enter';if(phase==='ready'){if(/^Digit[1-4]$/.test(k)){style=+k.slice(-1)-1;return}if(act&&!charge){charge={key:k,t:0};power=0}}
      else if(phase==='flight'&&!keeper.dive){let dx=(k===m[1]||alias&&k==='ArrowRight'?1:0)-(k===m[0]||alias&&k==='ArrowLeft'?1:0),dy=(k===m[3]||alias&&k==='ArrowDown'?1:0)-(k===m[2]||alias&&k==='ArrowUp'?1:0);if(act)diveTo(keeper.x,175);else if(dx||dy)diveDir(kx(p)||dx,ky(p)||dy)}},
    update(dt){dt=Math.max(0,Math.min(dt,.1));elapsed+=dt;if(phase==='ready'){clock-=dt;if(!human(sh())){wait-=dt;if(wait<=0)cpuShot()}else{if(!gesture){aim.x=cl(aim.x+kx(sh())*235*dt,145,655);aim.y=cl(aim.y+ky(sh())*180*dt,91,325)}if(gesture){gesture.t+=dt;power=meter(gesture.t)}if(charge){charge.t+=dt;power=meter(charge.t);if(!K[charge.key])shoot(aim,power,style)}}if(clock<=0&&phase==='ready')finish('timeout');return}
      if(phase==='runup'){if(human(df())){if(kx(df()))moveKeeper(keeperTarget+kx(df())*140*dt)}else moveKeeper(400+aiBias*LV([14,25,40]));shuffle(dt);wait-=dt;if(wait<=0){phase='flight';elapsed=0;flight=0;gesture=null;aiDelay=LV([.34,.26,.19])+rnd(0,.095);message='BALL IM FLUG · Jetzt parieren!';snd(600,.06)}return}
      if(phase==='flight'){const old=flight;flight+=dt;const u=cl(flight/shot.duration,0,1);if(!human(df())&&!aiDone&&flight>=aiDelay){aiDone=true;const prev=ballAt(Math.max(0,u-.12)),cur=ballAt(u),f=(.94-u)/Math.max(.05,Math.min(.12,u)),noise=LV([95,64,36]);const px=cur.x+(cur.x-prev.x)*f+rnd(-noise,noise),py=cur.y+(cur.y-prev.y)*f+rnd(-noise,noise);diveTo(px-Math.sign(px-keeper.x)*22,py+20);}
        if(human(df())&&!keeper.dive&&kx(df()))moveKeeper(keeperTarget+kx(df())*140*dt);shuffle(dt);const end=flight,steps=Math.max(1,Math.ceil(dt/.005));for(let j=1;j<=steps;j++){flight=old+(end-old)*j/steps;updateKeeper();const v=cl(flight/shot.duration,0,1);lastBall=ballAt(v);if(v>=.83&&contact(lastBall)){finish('save');return}}flight=end;trail.push(lastBall);if(trail.length>8)trail.shift();if(u>=1){const x=shot.x,y=shot.y,post=(Math.abs(x-210)<=9||Math.abs(x-590)<=9)&&y>=124&&y<=291||Math.abs(y-125)<=9&&x>=201&&x<=599;finish(post?'post':x>219&&x<581&&y>134&&y<292?'goal':'out')}return}
      if(phase==='result'){net=Math.max(0,net-dt*1.6);if(impact){const t=Math.min(elapsed,.55),sign=impact.x<400?-1:1;if(outcome==='post'||outcome==='save')lastBall={x:impact.x+sign*t*95,y:impact.y+t*90+60*t*t,r:impact.r+t*4};else if(outcome==='goal')lastBall={x:impact.x,y:impact.y+t*28,r:Math.max(5,impact.r-t*3)};else if(outcome==='out')lastBall={x:impact.x+sign*t*75,y:impact.y-t*30,r:Math.max(3,impact.r-t*6)}}if(elapsed>1.75)next()}},
    draw(){bg('#111b2b','#26384b');c.fillStyle='#192b3b';c.fillRect(0,72,800,41);for(let y=76;y<111;y+=10)for(let x=8;x<800;x+=14)circ(x+(y%3)*3,y,2,['#7d9bb5','#e3c18d','#506b82'][(x+y)%3]);c.fillStyle='#246b42';c.fillRect(0,112,800,368);for(let j=0;j<7;j++){c.fillStyle=j%2?'#ffffff08':'#00000009';c.fillRect(0,112+j*53,800,53)}
      c.strokeStyle='#d5ead9a0';c.lineWidth=2;c.beginPath();c.moveTo(40,310);c.lineTo(760,310);c.moveTo(130,310);c.lineTo(45,480);c.moveTo(670,310);c.lineTo(755,480);c.stroke();rr(202,122,396,173,3,'#102b2b9c');c.strokeStyle='#d7eee65b';c.lineWidth=1;for(let x=210;x<=590;x+=19){c.beginPath();c.moveTo(x,125);c.lineTo(x+Math.sin(net*5)*8,292);c.stroke()}for(let y=125;y<=292;y+=17){c.beginPath();c.moveTo(210,y);c.lineTo(590,y);c.stroke()}c.strokeStyle='#f0f5e9';c.lineWidth=8;c.beginPath();c.moveTo(210,294);c.lineTo(210,125);c.lineTo(590,125);c.lineTo(590,294);c.stroke();
      c.save();c.translate(keeper.x,keeper.y);const d=keeper.dive;c.rotate(d?cl((keeper.x-d.from)/140,-1,1)*1.12:0);c.fillStyle='#0004';c.beginPath();c.ellipse(0,38,26,8,0,0,Math.PI*2);c.fill();const col=color(df());c.strokeStyle='#243749';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-8,12);c.lineTo(-14,39);c.moveTo(8,12);c.lineTo(14,39);c.stroke();rr(-15,-29,30,46,8,col);circ(0,-40,11,'#edc3a0');c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(-12,-19);c.lineTo(-35,d?-28:-12);c.moveTo(12,-19);c.lineTo(35,d?-28:-12);c.stroke();circ(-36,d?-28:-12,8,'#f8da83');circ(36,d?-28:-12,8,'#f8da83');c.restore();
      if(phase==='ready'&&human(sh())){c.strokeStyle='#f4edb9';c.lineWidth=2;c.beginPath();c.arc(aim.x,aim.y,13,0,Math.PI*2);c.moveTo(aim.x-20,aim.y);c.lineTo(aim.x-7,aim.y);c.moveTo(aim.x+7,aim.y);c.lineTo(aim.x+20,aim.y);c.stroke()}
      if(phase==='runup'||phase==='flight'||phase==='ready'){const t=phase==='runup'?1-wait/runTotal:phase==='flight'?1:0,sx=339+48*t,sy=390-9*t,step=phase==='runup'?Math.sin(t*5*Math.PI)*13:0;c.save();c.translate(sx,sy);c.rotate(-.24*t);c.fillStyle='#0004';c.beginPath();c.ellipse(0,36,23,7,0,0,Math.PI*2);c.fill();c.strokeStyle='#263444';c.lineCap='round';c.lineWidth=10;c.beginPath();c.moveTo(-7,8);c.lineTo(-13-step,30);c.moveTo(7,8);c.lineTo(phase==='flight'?30:12+step,phase==='flight'?16:32);c.stroke();rr(-15,-27,30,40,8,color(sh()));circ(0,-39,10,'#edc3a0');c.strokeStyle=color(sh());c.lineWidth=8;c.beginPath();c.moveTo(-12,-19);c.lineTo(-27,-3-step*.4);c.moveTo(12,-19);c.lineTo(25,-4+step*.4);c.stroke();c.restore()}
      const b=lastBall||{x:400,y:405,r:16};if(phase==='flight'){trail.forEach((v,i)=>circ(v.x,v.y,Math.max(2,v.r*.62),'rgba(255,255,255,'+(.03+i*.025)+')'))}circ(b.x+2,b.y+8,b.r*.75,'#0004');circ(b.x,b.y,b.r,'#f8f6eb');circ(b.x,b.y,b.r*.36,'#233043');for(let j=0;j<5;j++)circ(b.x+Math.cos(j*1.257+flight*7)*b.r*.75,b.y+Math.sin(j*1.257+flight*7)*b.r*.75,b.r*.17,'#233043');
      rr(80,309,640,30,8,'#102e2be8');textAt(phase==='ready'&&!human(sh())?'Gegner bereitet den Schuss vor':message,400,330,15,'#f4f4e3');
      if(phase==='ready'&&human(sh())){const t=types[style];rr(244,349,312,17,7,'#102c28');rr(244+312*(t.ideal-t.window),349,312*t.window*2,17,5,'#4e9862');rr(244+312*(t.ideal-t.window*.55),349,312*t.window*1.1,17,4,'#a8e77a');rr(244+312*power-2,346,5,23,2,'#fff');textAt(t.desc+' · '+Math.ceil(clock)+' s',400,385,12,'#e1eadc');for(let i=0;i<4;i++){const x=24+i*188;rr(x+3,429,182,43,9,i===style?'#e4ce85':'#15362e');textAt((i+1)+' · '+types[i].name,x+94,455,13,i===style?'#192921':'#edf3e6','800')}}
      else if(phase==='runup'||phase==='flight'){textAt(phase==='runup'?'Torwart: seitlich positionieren':'Tippe ins Tor oder wische in die Sprungrichtung',400,450,15,'#f0f5d9');if(keeper.dive)textAt('SPRUNG VERBRAUCHT',400,472,11,'#f3c988')}
      if(phase==='result'){rr(185,163,430,89,13,'#122c36ed');textAt(message,400,205,35,'#f5db8a','900');textAt(detail,400,232,13,'#e5e9e1')}
      hud(score[0],score[1],(attempts[0]>=G&&attempts[1]>=G?'Stechen '+(Math.min(...attempts)-G+1):'Schuss '+Math.min(G,attempts[sh()]+(phase==='result'?0:1))+' / '+G)+' · '+(sh()?n2():n1)+' schießt');[0,1].forEach(i=>{results[i].slice(-9).forEach((v,j)=>circ(i?766-j*18:34+j*18,37,5,v?'#b7e883':'#f58b7d'));textAt('Paraden '+stats[i].saves,i?720:80,62,11,'#c7d7de')});
    }
  };
};
RULES.elf='Vier Schussarten: platziert, Vollspann, Heber und Effet. Wähle eine Art, halte den Ball und ziehe in Zielrichtung oder halte direkt einen Punkt im Tor. Lass im grünen Kraftbereich los. Tastatur: 1–4 für Schussart, WASD/Pfeile zum Zielen, Leertaste/Enter zum Laden und Loslassen. Torwart: beim Anlauf seitlich bewegen, im Ballflug einmal gezielt springen (Tippen/Wischen oder Richtungstaste, Aktion für hohen Mittelsprung). Ballkurve, Reichweite, Timing und Pfosten entscheiden. Online wird der Ballflug leicht verlängert, damit beide mehr Reaktionszeit haben. Beide schießen abwechselnd; bei Gleichstand folgt Stechen.';
GAMES.push({id:'elf',n:'Elfmeterschießen',ic:'⚽',d:'Vier Schussarten, Präzisionstiming und echte Torwartduelle.',cat:'Sport',mk:elf,h:'Schussart 1–4 · Zielen und im grünen Bereich loslassen · Torwart: beim Anlauf positionieren, im Flug springen'});

/* ===== Tischkicker ===== */
const kicker=()=>{
  const L=63,RX=737,T0=91,B0=385,CY=238,GH=61,BR=8,G=Math.max(1,S.t|0),scores=[0,0],shots=[0,0],hits=[0,0],touches=new Map(),team=[0,1].map(()=>({pos:0,target:0,cd:0,swing:0,hit:false}));
  const specs=[[110,1],[190,2],[350,5],[510,3]],spacing={1:[0],2:[-65,65],3:[-84,0,84],5:[-96,-48,0,48,96]};
  const rods=[0,1].map(p=>specs.map(([x,n],i)=>({p,i,x:p?800-x:x,ys:spacing[n],y:CY,goal:CY,vy:0,cd:0,swing:0,hit:false})));
  const all=rods.flat(),col=p=>p?R:B,dir=p=>p?-1:1,travel=[112,66,36,47],SW=.32,CD=.54;
  const rodY=(r,pos)=>CY+travel[r.i]*pos;
  let ball={x:400,y:CY,vx:0,vy:0},phase='serve',timer=.85,serveP=0,stuck=0,last=-1,aiT=0,elapsed=0,acc=0,trail=[],flash=0,goalP=-1,serveCount=0;
  const human=p=>!S.cpu||p===0;
  function aim(p,v){team[p].target=cl(v,-1,1)}
  function setServe(p){phase='serve';timer=.78;serveP=p;stuck=0;last=-1;trail=[];acc=0;ball={x:400+dir(p)*rnd(-12,12),y:CY+rnd(-61,61),vx:0,vy:0};serveCount++;for(const q of team)Object.assign(q,{pos:0,target:0,cd:0,swing:0,hit:false});for(const r of all){r.goal=r.y=CY;r.vy=r.cd=r.swing=0;r.hit=false}touches.clear()}
  function launch(){phase='play';ball.vx=dir(1-serveP)*210;ball.vy=(serveCount%2?1:-1)*rnd(48,85);timer=0;snd(420,.055)}
  function kick(p){const q=team[p];if(phase!=='play'||q.cd>0)return false;q.cd=CD;q.swing=SW;q.hit=false;shots[p]++;snd(210,.035,'triangle');return true}
  function canHit(p,margin=0){return rods[p].some(r=>Math.abs(ball.x-r.x)<36+margin&&r.ys.some(z=>Math.abs(r.y+z-ball.y)<26+margin))}
  function goal(p){if(phase!=='play')return;scores[p]++;goalP=p;phase='goal';timer=1.35;ball.vx=ball.vy=0;touches.clear();spark(p?L:RX,CY,col(p),26);snd(780,.22,'triangle')}
  function step(h){
    for(const q of team){q.pos+=cl(q.target-q.pos,-3.3*h,3.3*h);q.cd=Math.max(0,q.cd-h);q.swing=Math.max(0,q.swing-h)}
    for(const r of all){const q=team[r.p],prev=r.y;r.goal=rodY(r,q.target);r.y=rodY(r,q.pos);r.vy=(r.y-prev)/h;r.cd=q.cd;r.swing=q.swing;r.hit=q.hit}
    if(phase!=='play')return;
    const b=ball;b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.y<T0+BR){b.y=T0+BR;b.vy=Math.abs(b.vy)*.83}if(b.y>B0-BR){b.y=B0-BR;b.vy=-Math.abs(b.vy)*.83}
    // End boards and two goal openings. The entire ball must cross the line.
    if(b.x<L+BR||b.x>RX-BR){const left=b.x<400,edge=left?L:RX,opening=Math.abs(b.y-CY)<GH-BR;if(opening){if(left?b.x<=L-BR:b.x>=RX+BR){goal(left?1:0);return}}else{b.x=edge+(left?BR:-BR);b.vx=(left?1:-1)*Math.abs(b.vx)*.84}}
    for(const r of all){const active=r.swing>0&&!team[r.p].hit,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0,fx=r.x+dir(r.p)*ext;
      if(Math.abs(b.x-fx)>(active?32:25))continue;
      for(const off of r.ys){const fy=r.y+off,dx=b.x-fx,dy=b.y-fy,d=Math.hypot(dx,dy),rad=BR+11+(active?7:0);if(d>=rad)continue;
        const nx=d>.001?dx/d:dir(r.p),ny=d>.001?dy/d:0;b.x=fx+nx*(rad+.12);b.y=fy+ny*(rad+.12);
        if(active){team[r.p].hit=true;hits[r.p]++;const a=cl(dy/rad,-.9,.9);b.x=fx+dir(r.p)*(rad+.3);b.vx=dir(r.p)*(375+85*(1-Math.abs(a)));b.vy=a*225+r.vy*.24;last=r.p;flash=.12;spark(b.x,b.y,col(r.p),5);snd(310,.045,'triangle')}
        else{const rvx=b.vx,rvy=b.vy-r.vy,dot=rvx*nx+rvy*ny;if(dot<0){b.vx-=1.65*dot*nx;b.vy-=1.65*dot*ny;b.vy+=r.vy*.19;last=r.p}if(Math.hypot(b.vx,b.vy)<32){b.vx+=nx*23;b.vy+=ny*23}}
      }
    }
    const speed=Math.hypot(b.vx,b.vy),drag=Math.exp(-.22*h),cap=Math.min(1,490/Math.max(1,speed));b.vx*=drag*cap;b.vy*=drag*cap;
    stuck=speed<25?stuck+h:0;
    if(stuck>1.65){phase='dead';timer=.8;serveP=last<0?1-serveP:1-last;touches.clear()}
  }
  function cpu(dt){aiT-=dt;if(aiT>0||phase!=='play')return;aiT=LV([.34,.21,.115])+rnd(0,.07);
    const p=1,b=ball,q=team[p],fx=cl(b.x+b.vx*LV([.10,.17,.22]),L,RX);
    const r=rods[p].reduce((a,z)=>Math.abs(z.x-fx)<Math.abs(a.x-fx)?z:a);
    const t=cl((r.x-b.x)/(Math.abs(b.vx)>30?b.vx:30),0,.38),height=B0-T0-2*BR,raw=((b.y+b.vy*t-(T0+BR))%(2*height)+2*height)%(2*height),fy=T0+BR+(raw>height?2*height-raw:raw)+rnd(-1,1)*LV([55,31,15]);
    const options=r.ys.map(z=>cl((fy-CY-z)/travel[r.i],-1,1));const cost=v=>Math.min(...r.ys.map(z=>Math.abs(rodY(r,v)+z-fy)))+Math.abs(v-q.pos)*LV([12,8,4]);
    aim(p,options.reduce((a,v)=>cost(v)<cost(a)?v:a));
    if(canHit(p,LV([-5,0,5]))&&rnd(0,1)<LV([.43,.68,.89]))kick(p)
  }
  function inputPlayer(x,y){return S.cpu?0:x<400?0:1}
  setServe(0);
  return{free:true,inputPlayer,first(p){setServe(p)},dbg(){return{phase,ball:{...ball},scores:[...scores],shots:[...shots],hits:[...hits],team:team.map(q=>({...q})),rods:all.map(r=>({...r,ys:[...r.ys]})),goalP}},
    dragStart(x,y,p,id){if(!human(p))return;if(y>=402&&y<=475){const xx=x-p*400;if(xx<0||xx>400)return;if(xx>=240){kick(p);return}touches.set(id,{p,kind:'move',v:xx<125?-1:1});return}
      if(y<T0-12||y>B0+12)return;aim(p,(y-CY)/(B0-T0)*2);touches.set(id,{p,kind:'field',x,y,moved:false});},
    dragMove(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p||t.kind!=='field')return;aim(p,(y-CY)/(B0-T0)*2);if(Math.abs(x-t.x)>28&&!t.moved){kick(p);t.moved=true}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p)return;touches.delete(id);if(t.kind==='field'&&!t.moved&&Math.hypot(x-t.x,y-t.y)<12)kick(p)},
    dragCancel(p,id){touches.delete(id)},
    key(k){for(let p=0;p<2;p++){if(!human(p))continue;const alias=S.cpu&&p===0;if(k===(p?'Enter':'Space')||alias&&k==='Enter')kick(p)}},
    update(dt){dt=cl(dt,0,.06);elapsed+=dt;flash=Math.max(0,flash-dt);
      if(phase==='done')return;
      if(phase==='goal'||phase==='dead'){timer-=dt;if(timer<=0){if(phase==='goal'&&scores[goalP]>=G){phase='done';fin(goalP+1);return}setServe(phase==='goal'?1-goalP:serveP)}return}
      if(phase==='serve'){timer-=dt;if(timer<=0)launch()}
      for(let p=0;p<2;p++)if(human(p)){const touch=[...touches.values()].find(z=>z.p===p&&z.kind==='move'),v=ky(p)||(touch?.v||0);if(v)aim(p,team[p].target+v*2.9*dt)}
      if(S.cpu)cpu(dt);
      acc+=dt;while(acc>=1/240){step(1/240);acc-=1/240;if(phase==='goal'||phase==='dead')break}
      if(phase==='play'){trail.push({x:ball.x,y:ball.y});if(trail.length>6)trail.shift()}
    },
    draw(){
      bg('#111c28','#22384a');rr(25,70,750,326,18,'#0c141c');rr(32,74,736,318,15,'#92633e');rr(38,80,724,306,12,'#ba8b57');
      const turf=c.createLinearGradient(0,T0,0,B0);turf.addColorStop(0,'#2c774b');turf.addColorStop(1,'#205d40');c.fillStyle=turf;c.fillRect(L,T0,RX-L,B0-T0);
      for(let i=0;i<10;i++){c.fillStyle=i%2?'#ffffff07':'#00000006';c.fillRect(L+i*(RX-L)/10,T0,(RX-L)/10,B0-T0)}
      c.strokeStyle='#e2f0d7a0';c.lineWidth=2;c.strokeRect(L+1,T0+1,RX-L-2,B0-T0-2);c.beginPath();c.moveTo(400,T0);c.lineTo(400,B0);c.arc(400,CY,47,-Math.PI/2,Math.PI*1.5);c.stroke();circ(400,CY,3,'#e1f1dc');
      for(const p of [0,1]){const x=p?RX:L,sign=p?-1:1;c.strokeStyle='#e2f0d7a0';c.strokeRect(p?RX-89:L,CY-86,89,172);c.strokeRect(p?RX-39:L,CY-55,39,110);rr(p?RX: L-24,CY-GH,24,GH*2,4,'#10252b');c.strokeStyle='#b8d7d36b';c.lineWidth=1;for(let y=CY-GH+8;y<CY+GH;y+=12){c.beginPath();c.moveTo(x,y);c.lineTo(x-sign*21,y);c.stroke()}c.strokeStyle='#eef2dc';c.lineWidth=4;c.beginPath();c.moveTo(x,CY-GH);c.lineTo(x-sign*21,CY-GH);c.lineTo(x-sign*21,CY+GH);c.lineTo(x,CY+GH);c.stroke()}
      for(const r of all){const own=team[r.p].swing>0,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0;c.fillStyle='#061d2470';c.fillRect(r.x+3,T0,5,B0-T0);const steel=c.createLinearGradient(r.x-3,0,r.x+4,0);steel.addColorStop(0,'#627b83');steel.addColorStop(.45,'#e7edf0');steel.addColorStop(1,'#63757d');c.fillStyle=steel;c.fillRect(r.x-3,82,6,311);rr(r.x-8,r.p?81:376,16,13,4,'#293943');rr(r.x-7,r.p?72:387,14,10,3,col(r.p));if(own){rr(r.x-13,76,26,10,4,col(r.p));rr(r.x-13,390,26,8,4,col(r.p))}
        for(const z of r.ys){const y=r.y+z,fx=r.x+dir(r.p)*ext;circ(fx+3,y+4,12,'#0004');rr(Math.min(r.x,fx)-7,y-7,Math.abs(fx-r.x)+14,14,5,col(r.p));circ(fx,y,11,col(r.p));circ(fx-2,y-2,5,'#eaf1e58a');if(own){c.strokeStyle='#ffffffb0';c.lineWidth=1.5;c.beginPath();c.arc(fx,y,13,0,Math.PI*2);c.stroke()}}
      }
      for(let i=0;i<trail.length;i++)circ(trail[i].x,trail[i].y,BR*(i+1)/trail.length,'rgba(255,255,255,'+(.025+i*.028)+')');circ(ball.x+2,ball.y+4,BR,'#0005');circ(ball.x,ball.y,BR,flash?'#fff5b4':'#faf2dc');circ(ball.x-2,ball.y-2,2.4,'#aaa99d');
      for(let p=0;p<2;p++){const x=p*400,q=team[p],ready=canHit(p)&&q.cd<=0,ai=S.cpu&&p===1;rr(x+12,405,104,43,8,'#2a3945');rr(x+126,405,104,43,8,'#2a3945');textAt('▲',x+64,432,20,'#fff','800');textAt('▼',x+178,432,20,'#fff','800');rr(x+240,405,148,43,8,ready?'#d8b54d':q.cd>0?'#34434a':col(p));textAt(ready?'JETZT SCHIESSEN':q.cd>0?'LÄDT':'SCHUSS',x+314,431,12,ready?'#17232b':'#fff','800');if(q.cd>0)rr(x+248,441,132*(1-q.cd/CD),3,2,col(p));textAt(ai?'COMPUTER':p?'↑ ↓ Team · Enter Schuss':'W / S Team · Space Schuss',x+200,465,12,'#d7e3e7');}
      hud(scores[0],scores[1],'TISCHKICKER · TEAMSTEUERUNG · '+G+' Tore');
      if(phase==='serve'||phase==='dead'||phase==='goal'||phase==='done'){rr(271,192,258,76,12,'#101e2deb');textAt(phase==='serve'?'EINWURF':phase==='dead'?'BALL BLOCKIERT':'TOOOR!',400,225,25,'#f5e5bb','900');textAt(phase==='goal'||phase==='done'?(goalP?n2():n1)+' trifft':phase==='dead'?'Neuer Einwurf':'Bereit machen',400,248,13,'#dbe6dd')}
    }
  };
};
RULES.kicker='Steuere alle vier Stangen deiner Mannschaft gleichzeitig. Hoch und runter verschiebt das gesamte Team; beim Schießen schwingen alle Stangen gemeinsam nach vorne. Du musst den Schuss selbst im richtigen Moment auslösen. Der Ball bleibt frei beweglich und prallt von Figuren und Banden ab. Eine kurze gemeinsame Abklingzeit verhindert Dauerschüsse. Maus/Touch: auf deiner Feldhälfte ziehen oder die Hoch-/Runter-Schaltflächen halten; tippen, horizontal wischen oder SCHUSS drücken. Tastatur: W/S + Leertaste bzw. Pfeile hoch/runter + Enter. Gegen Computer kannst du auf dem gesamten Feld ziehen. Wer zuerst die eingestellte Torzahl erreicht, gewinnt.';
GAMES.push({id:'kicker',n:'Tischkicker',ic:'⚽',d:'Steuere dein gesamtes Team mit zwei Richtungen und einer Schusstaste.',cat:'Sport',mk:kicker,sub:'Lokal · Computer · Online',h:'W/S oder ↑/↓: alle Stangen verschieben · Space/Enter: gemeinsamer Schuss · Touch: ziehen oder Pfeile halten, SCHUSS drücken'});

/* ===== Volleyball ===== */
const volley=()=>{const G=S.t,FL=410,RB=18,RP=46,GR=1500,BG=1050,NX=400,NT=260,JY=300,s=[0,0];let b,p,w,sv=0,ht=0;
const rs=sd=>{b={x:sd?600:200,y:170,vx:0,vy:0,a:0};p=[{x:200,y:FL,vx:0,vy:0},{x:600,y:FL,vx:0,vy:0}];w=.9;sv=sd};rs(0);
const pred=()=>{let x=b.x,y=b.y,vx=b.vx,vy=b.vy;for(let i=0;i<150;i++){vy+=BG*.02;x+=vx*.02;y+=vy*.02;if(x<RB||x>W-RB)vx*=-1;if(y>FL-80)return x}return x};
const hit=(cx,cy,r,ux,uy,e)=>{const dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy)||.01,m=r+RB;if(d>=m)return 0;const nx=dx/d,ny=dy/d;b.x=cx+nx*m;b.y=cy+ny*m;const vr=(b.vx-ux)*nx+(b.vy-uy)*ny;if(vr<0){b.vx-=(1+e)*vr*nx;b.vy-=(1+e)*vr*ny}return 1};
/* Touch: Finger in der eigenen Hälfte ziehen = dorthin laufen (unterer Bereich), Finger im oberen Bereich = springen. Ein Finger reicht, zwei gehen auch. */
const tz=i=>{let tx=null,ty=-1,j=0,jx=null;for(const id in PT){const q=PT[id];if(i?q.x<400:q.x>=400)continue;if(q.y<JY){j=1;jx=q.x}else if(q.y>ty){ty=q.y;tx=q.x}}return[tx==null?jx:tx,j]};
return{first(f){rs(f)},update(dt){
for(let i=0;i<2;i++){const P=p[i];let a=kx(i),j=ky(i)<0;
if(i&&S.cpu){const q=LV([.55,.8,1]),px=pred()+Math.sin(now()/500)*LV([60,28,4]),inz=b.x>NX||(b.vx>0&&px>NX);a=cl(((inz?px+22:600)-P.x)/25,-1,1)*q;j=inz&&Math.abs(b.x-P.x)<75&&b.y<P.y-40&&b.y>P.y-210&&b.vy>-150}
else{const[tx,u]=tz(i);if(tx!=null){const d=tx-P.x;a=Math.abs(d)<6?0:cl(d/22,-1,1)}j=j||!!u}
P.vx=a*340;P.x=cl(P.x+P.vx*dt,i?NX+6+RP:RP,i?W-RP:NX-6-RP);
if(j&&P.y>=FL)P.vy=-660;P.vy+=GR*dt;P.y+=P.vy*dt;if(P.y>=FL){P.y=FL;P.vy=0}}
if(w>0){w-=dt;return}
b.vy+=BG*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/RB*.5;
if(b.x<RB){b.x=RB;b.vx=Math.abs(b.vx)*.9}if(b.x>W-RB){b.x=W-RB;b.vx=-Math.abs(b.vx)*.9}if(b.y<RB){b.y=RB;b.vy=Math.abs(b.vy)*.7}
if(hit(NX,cl(b.y,NT,FL),4,0,0,.7))snd(200,.04);
for(let i=0;i<2;i++){const P=p[i];if(b.y<P.y+10&&hit(P.x,P.y,RP,P.vx,P.vy,1)){const q=Math.hypot(b.vx,b.vy);if(Math.abs(b.vx)<30)b.vx+=(i?-1:1)*110;if(q>1&&q<340){b.vx*=340/q;b.vy*=340/q}snd(330,.06);spark(b.x,b.y,i?R:B,8)}}
const q=Math.hypot(b.vx,b.vy);if(q>720){b.vx*=720/q;b.vy*=720/q}
if(b.y>=FL-RB){const k=b.x<NX?1:0;s[k]++;snd(k?400:600,.25);spark(b.x,FL,k?R:B,26);if((s[k]>=G&&s[k]-s[1-k]>=2)||s[k]>=G+4)fin(k+1);else rs(k)}},
draw(){const g=c.createLinearGradient(0,0,0,FL);g.addColorStop(0,'#38bdf8');g.addColorStop(.75,'#bae6fd');g.addColorStop(1,'#fef3c7');c.fillStyle=g;c.fillRect(0,0,W,FL);
gl('#fde047',40);circ(660,86,30,'#fde047');ng();c.fillStyle='#0ea5e9';c.fillRect(0,330,W,22);c.strokeStyle='#ffffff99';c.lineWidth=2;for(let x=-40;x<W;x+=40){c.beginPath();c.arc(x+(now()/60%40),338,10,3.4,6);c.stroke()}
const sg=c.createLinearGradient(0,FL,0,H);sg.addColorStop(0,'#fcd34d');sg.addColorStop(1,'#f59e0b');c.fillStyle=sg;c.fillRect(0,FL,W,H-FL);c.fillStyle='#ffffffaa';c.fillRect(NX-3,FL,6,H-FL);c.fillRect(0,FL+3,W,3);
const sh=(x,y,r,h)=>{c.fillStyle='#78350f40';c.beginPath();c.ellipse(x,FL+14,r*cl(1-(FL-h)/450,.35,1),r*.22,0,0,7);c.fill()};
sh(b.x,0,RB*1.4,b.y+RB);p.forEach(P=>sh(P.x,0,RP,P.y));
c.fillStyle='#94a3b8';c.fillRect(NX-4,NT,8,FL-NT);c.fillStyle='#e2e8f0';for(let y=NT+10;y<FL;y+=14)c.fillRect(NX-4,y,8,2);rr(NX-6,NT-4,12,9,4,'#fff');
p.forEach((P,i)=>{const col=i?R:B,ex=P.x+(i?-20:20),ey=P.y-26,dx=b.x-ex,dy=b.y-ey,d=Math.hypot(dx,dy)||1;c.fillStyle=col;c.beginPath();c.arc(P.x,P.y,RP,Math.PI,0);c.closePath();c.fill();c.fillStyle='#ffffff30';c.beginPath();c.arc(P.x-14,P.y-28,15,0,7);c.fill();rr(P.x-RP,P.y-4,RP*2,7,3,'#0003');circ(ex,ey,11,'#fff');circ(ex+dx/d*4,ey+dy/d*4,5,'#0f172a')});
c.save();c.translate(b.x,b.y);c.rotate(b.a);circ(0,0,RB,'#fff');c.lineWidth=3;c.strokeStyle='#3b82f6';c.beginPath();c.arc(0,0,RB-1,.2,1.6);c.stroke();c.strokeStyle='#f59e0b';c.beginPath();c.arc(0,0,RB-1,2.3,3.7);c.stroke();c.strokeStyle='#cbd5e1';c.beginPath();c.moveTo(-RB,0);c.quadraticCurveTo(0,-9,RB,0);c.stroke();c.restore();
{ht+=.016;const al=Math.max(.3,1-ht/9),mine=i=>!i||!S.cpu;c.textAlign='center';c.font='bold 15px system-ui';
[0,1].forEach(i=>{if(!mine(i))return;const x0=i?NX:0;c.setLineDash([8,8]);c.strokeStyle='rgba(120,53,15,'+(.28*al)+')';c.lineWidth=2;c.beginPath();c.moveTo(x0+16,JY);c.lineTo(x0+NX-16,JY);c.stroke();c.setLineDash([]);
c.fillStyle='rgba(120,53,15,'+(.55*al)+')';c.fillText('\u25B2 oben tippen = springen',x0+NX/2,JY-10);c.fillText('\u25C0  unten ziehen = laufen  \u25B6',x0+NX/2,H-18)});
for(const id in PT){const q=PT[id];if(S.cpu&&q.x>=NX)continue;const up=q.y<JY;c.strokeStyle=up?'#f59e0bcc':'#0ea5e9cc';c.lineWidth=4;c.beginPath();c.arc(q.x,q.y,26,0,7);c.stroke();c.fillStyle=up?'#f59e0b33':'#0ea5e933';c.fill()}}
if(w>0){c.font='bold 24px system-ui';c.fillStyle='#0f172a';c.fillText('Aufschlag: '+(sv?n2():n1),W/2,125)}
hud(s[0],s[1],'Ziel '+G+' · 2 Punkte Vorsprung')}}};
RULES.volley='Spiele den Ball über das Netz. Landet er in der gegnerischen Hälfte, gibt es einen Punkt. Wer das Ziel erreicht und 2 Punkte Vorsprung hat, gewinnt.';
GAMES.push({id:'volley',n:'Volleyball',ic:'🏐',d:'Baggere, spring und punkte am Netz.',cat:'Sport',mk:volley,h:'Spieler 1: A/D laufen, W springen · Spieler 2: ←/→ laufen, ↑ springen · Touch: in der eigenen Hälfte unten ziehen = laufen, oben tippen = springen'});
const GI=b=>'<svg class="gi" viewBox="0 0 48 48" fill="none" stroke="#1b1a17" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+b+'</svg>',Wh='#fffcf5',Bl='#3a7bd5',Rd='#e0533d',Ye='#f2c94c',Gr='#3f9b4f',Or='#ee8a3b',Ik='#1b1a17';
const ICON={
pong:GI(`<rect x="5" y="13" width="7" height="22" rx="3.5" fill="${Bl}"/><rect x="36" y="13" width="7" height="22" rx="3.5" fill="${Rd}"/><circle cx="24" cy="24" r="5" fill="${Wh}"/><path d="M16 24h2M30 24h2"/>`),
hockey:GI(`<circle cx="18" cy="29" r="12" fill="${Rd}"/><circle cx="18" cy="29" r="5.5" fill="${Wh}"/><ellipse cx="35" cy="15" rx="8" ry="5" fill="${Ik}"/>`),
snakes:GI(`<path d="M9 36C9 26 24 32 24 22S18 9 31 11" stroke-width="11"/><path d="M9 36C9 26 24 32 24 22S18 9 31 11" stroke="${Gr}" stroke-width="6.5"/><circle cx="38" cy="13" r="4.5" fill="${Rd}"/><circle cx="30" cy="10" r="1.6" fill="${Ik}" stroke="none"/>`),
tennis:GI(`<rect x="6" y="22" width="36" height="14" rx="2" fill="${Bl}"/><path d="M24 17v19" stroke="#fff" stroke-width="2"/><circle cx="15" cy="12" r="5" fill="${Rd}"/><circle cx="33" cy="11" r="2.5" fill="#fff"/>`),
sumo:GI(`<circle cx="15" cy="27" r="11" fill="${Bl}"/><circle cx="33" cy="22" r="11" fill="${Rd}"/><path d="M4 42h40"/><circle cx="12" cy="24" r="1.7" fill="${Wh}" stroke="none"/><circle cx="19" cy="24" r="1.7" fill="${Wh}" stroke="none"/><circle cx="30" cy="19" r="1.7" fill="${Wh}" stroke="none"/><circle cx="37" cy="19" r="1.7" fill="${Wh}" stroke="none"/>`),
ttt:GI(`<path d="M18 6v36M30 6v36M6 18h36M6 30h36"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="${Bl}" stroke-width="3.5"/><circle cx="36" cy="36" r="4.5" stroke="${Rd}" stroke-width="3.5"/>`),
react:GI(`<path d="M27 4L9 27h12l-3 17 20-26H26z" fill="${Ye}"/>`),
tug:GI(`<circle cx="9" cy="26" r="6" fill="${Bl}"/><circle cx="39" cy="26" r="6" fill="${Rd}"/><path d="M15 26h18" stroke-width="3.5"/><path d="M24 12v14"/><path d="M24 12l9 3.5-9 3.5z" fill="${Ye}"/>`),
volley:GI(`<circle cx="24" cy="21" r="14" fill="${Wh}"/><path d="M24 7c-5 6-5 22 0 28M10 21c7 3 21 3 28 0M14 11c5 7 15 19 20 22"/><path d="M4 43h40"/>`),
elf:GI(`<path d="M5 41V12h38v29"/><path d="M16 12v29M32 12v29M5 22h38M5 32h38" stroke-opacity=".3" stroke-width="1.5"/><circle cx="24" cy="33" r="7" fill="${Wh}"/><path d="M24 29l3.3 2.4-1.3 3.8h-4l-1.3-3.8z" fill="${Ik}"/>`),
bball:GI(`<circle cx="24" cy="24" r="17" fill="${Or}"/><path d="M7 24h34M24 7v34M12 11c6 7 6 19 0 26M36 11c-6 7-6 19 0 26"/>`),
racing:GI(`<path d="M8 4v40M40 4v40" stroke-dasharray="5 5" stroke-opacity=".5"/><rect x="17" y="7" width="14" height="34" rx="7" fill="${Rd}"/><rect x="20" y="16" width="8" height="8" rx="2" fill="${Wh}"/><rect x="12.5" y="12" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="31" y="12" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="12.5" y="30" width="4.5" height="9" rx="2" fill="${Ik}"/><rect x="31" y="30" width="4.5" height="9" rx="2" fill="${Ik}"/>`),
micro:GI(`<path d="M11 5v40"/><path d="M11 8h28l-5 8 5 8H11z" fill="${Wh}"/><path d="M11 8h7v8h-7zM25 8h7v8h-7zM18 16h7v8h-7zM32 16h4l-2 4 2 4h-4z" fill="${Ik}" stroke="none"/>`),
ice:GI(`<ellipse cx="24" cy="27" rx="13" ry="16" fill="${Bl}"/><ellipse cx="24" cy="31" rx="7.5" ry="10.5" fill="${Wh}"/><circle cx="19.5" cy="17" r="2.2" fill="${Wh}" stroke-width="1.8"/><circle cx="28.5" cy="17" r="2.2" fill="${Wh}" stroke-width="1.8"/><path d="M21 21.5l3 3 3-3z" fill="${Or}"/><path d="M15 42l-3 3M33 42l3 3"/>`),
mini:GI(`<path d="M18 40V7"/><path d="M18 7l15 5.5L18 18z" fill="${Rd}"/><ellipse cx="18" cy="41" rx="11" ry="4" fill="${Ik}"/><circle cx="36" cy="36" r="4.5" fill="${Wh}"/>`),
pool:GI(`<circle cx="24" cy="24" r="18" fill="${Ik}"/><circle cx="24" cy="23" r="8" fill="${Wh}" stroke="none"/><text x="24" y="27.5" text-anchor="middle" font-size="12" font-weight="800" fill="${Ik}" stroke="none" style="font-family:system-ui">8</text><path d="M13 14c2-3 5-5 8-5" stroke="${Wh}" stroke-opacity=".5"/>`),
chess:GI(`<circle cx="24" cy="12" r="6" fill="${Wh}"/><path d="M19 20h10c0 7 3 9 5 14H14c2-5 5-7 5-14z" fill="${Wh}"/><rect x="11" y="34" width="26" height="7" rx="2.5" fill="${Wh}"/>`),
memory:GI(`<rect x="5" y="10" width="21" height="29" rx="4" fill="${Bl}" transform="rotate(-10 15 25)"/><rect x="21" y="8" width="21" height="29" rx="4" fill="${Wh}" transform="rotate(8 31 22)"/><path d="M31.5 17l3.5 6-3.5 6-3.5-6z" fill="${Rd}" transform="rotate(8 31 22)"/>`),
clash:GI(`<rect x="6" y="6" width="17" height="17" rx="3" fill="${Rd}"/><rect x="25" y="6" width="17" height="17" rx="3" fill="${Ye}"/><rect x="6" y="25" width="17" height="17" rx="3" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="3" fill="${Bl}"/>`),
spinner:GI(`<ellipse cx="24" cy="19" rx="18" ry="7" fill="${Bl}"/><path d="M8 20c2 9 11 12 16 23 5-11 14-14 16-23" fill="${Rd}"/><path d="M24 5v8"/><path d="M12 19c4 2 20 2 24 0" stroke="${Wh}" stroke-opacity=".6" stroke-width="1.8"/>`),
spot:GI(`<rect x="4" y="9" width="18" height="24" rx="3" fill="${Wh}"/><rect x="26" y="9" width="18" height="24" rx="3" fill="${Wh}"/><circle cx="13" cy="18" r="3.5" fill="${Bl}" stroke="none"/><circle cx="35" cy="18" r="3.5" fill="${Rd}" stroke="none"/><path d="M8 28l5-5 4 4M30 28l5-5 4 4"/><circle cx="30" cy="38" r="5" fill="${Ye}"/><path d="M34 42l7 5"/>`),
target:GI(`<circle cx="22" cy="26" r="17" fill="${Wh}"/><circle cx="22" cy="26" r="11" fill="${Rd}"/><circle cx="22" cy="26" r="5" fill="${Wh}"/><path d="M22 26L40 8M33 7h7v7"/>`),
blocks:GI(`<path d="M5 7h30v11H25v11H15V18H5z" fill="${Bl}"/><path d="M15 7v11M25 7v11M15 18h10" stroke-width="1.8"/><rect x="28" y="31" width="14" height="11" rx="2" fill="${Rd}"/>`),
curling:GI(`<ellipse cx="24" cy="33" rx="17" ry="9" fill="#9aa3ad"/><path d="M13 31c3 4 19 4 22 0" stroke-opacity=".5"/><rect x="18" y="15" width="12" height="9" rx="4" fill="${Rd}"/><path d="M20 24l-1 5M28 24l1 5"/>`)};
const NM={tennis:['Tischtennis','Echtes 3D-Tischtennis mit Netz, Spin und Aufschlag.'],ludo:['Mensch ärgere dich nicht','Würfeln, ziehen, rauswerfen: 2–4 Spieler, auch online.'],pong:['Pong','Tischtennis-Klassiker: Wer den Ball verpasst, verliert den Punkt.'],hockey:['Air Hockey','Schnelles Puck-Duell auf Eis.'],snakes:['Snake Duell','Zwei Schlangen, ein Feld – wer überlebt?'],sumo:['Sumo Lava-Arena','Bröckelnder Boden, Sprünge, Meteore: Wirf den Gegner in die Lava.'],ttt:['Tic Tac Toe','Drei in einer Reihe.'],react:['Reaktionsduell','Wer drückt zuerst auf das Signal?'],tug:['Tauziehen','Tippe so schnell du kannst und zieh ihn rüber.'],volley:['Beach Volleyball','Baggern, springen, punkten.'],elf:['Elfmeter','Präzision, Krafttiming und Torwartduelle.'],kicker:['Tischkicker','Gemeinsame Teamsteuerung und aktive Schüsse.'],bball:['Basketball','Echtes 1v1-Streetball mit Angriff, Verteidigung und Wurftiming.'],racing:['Straßenrennen','Zufallsstrecken, Turbo-Pads und Item-Boxen im Split-Screen.'],micro:['Micro Racers','Rundkurs mit Drift und Abkürzung.'],ice:['Eisbahn-Rennen','Rutschen, ausweichen, boosten.'],mini:['Minigolf','Fünf Bahnen mit Sand, Wasser und Windmühle.'],pool:['Billard','8-Ball mit allen Grundregeln.'],chess:['Schach','Klassisches Schach mit allen Regeln.'],memory:['Memory','Wer findet mehr Paare?'],clash:['Farbduell','Erobere das Raster Farbe für Farbe.'],spinner:['Kreisel-Kampf','Spin-Energie und schrumpfende Arena.'],target:['Zielscheiben-Duell','Triff bewegte Ziele schneller.'],spot:['Fehlersuche','Finde die Unterschiede in zwei Bildern – schneller als dein Gegner.'],blocks:['Block Battle','Block-Duell mit zusätzlichen Reihen.'],curling:['Curling','Schieb deine Steine zur Mitte.']};
