/* ===== Kristallfeld: eigenes Stein-Puzzle (nur Solo) =====
   Eigene Spielidee mit eigenem Namen, eigener Optik (facettierte Kristalle), eigenem Steinsatz,
   eigenem Punktesystem (Serien mit Toleranz, Stufen) und eigenem Joker. */
let soloBack=null;
const kristall=()=>{
const N=8,FONT='"Avenir Next","Segoe UI",system-ui,sans-serif',thumb=!!window.NOFIN;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixc=(h,t,p)=>{const a=hx(h),b=hx(t);return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*p)).join(',')+')'};
const PAL=['#ef476f','#f9a826','#7bd23f','#17c3b2','#3da5ff','#8f6bff','#e55fcf'].map(b=>({b,l:mixc(b,'#ffffff',.55),m:mixc(b,'#10122e',.22),d:mixc(b,'#10122e',.5)}));
/* Steinformen: Muster ('#' = Kristall) und Häufigkeit */
const PATS=[['#',.55],['##',1],['#/#',1],['###',1],['#/#/#',1],['####',.9],['#/#/#/#',.9],['#####',.5],['#/#/#/#/#',.5],
['##/##',1.1],['###/###/###',.5],['###/###',.8],['##/##/##',.8],
['#./##',.9],['.#/##',.9],['##/#.',.9],['##/.#',.9],
['#../#../###',.6],['..#/..#/###',.6],['###/#../#..',.6],['###/..#/..#',.6],
['#./#./##',.8],['.#/.#/##',.8],['##/#./#.',.8],['##/.#/.#',.8],['###/#..',.8],['###/..#',.8],['#../###',.8],['..#/###',.8],
['###/.#.',.8],['.#./###',.8],['#./##/#.',.8],['.#/##/.#',.8],
['.##/##.',.8],['##./.##',.8],['#./##/.#',.8],['.#/##/#.',.8],
['.#./###/.#.',.5],['#.#/###',.45],['###/#.#',.45],['##/#./##',.45],['##/.#/##',.45]];
const SH=PATS.map(([p,wt],id)=>{const rows=p.split('/'),cells=[];rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch=='#')cells.push([x,y])}));return{id,cells,sw:rows[0].length,sh:rows.length,n:cells.length,wt}});
const LBL=['','','Doppelt!','Dreifach!','Vierfach!','Fünffach!','Sechsfach!','Siebenfach!','Perfekt!'];
const BASE=[0,40,110,200,320,460,620,800,1000];

/* ---- Spielfeld-Logik ---- */
const canAt=(g,s,gx,gy)=>{for(const[x,y]of s.cells){const X=gx+x,Y=gy+y;if(X<0||Y<0||X>=N||Y>=N||g[Y*N+X])return false}return true};
const fitsAny=(g,s)=>{for(let y=0;y<=N-s.sh;y++)for(let x=0;x<=N-s.sw;x++)if(canAt(g,s,x,y))return true;return false};
const fullLines=g=>{const r=[],cc=[];for(let i=0;i<N;i++){let a=1,b=1;for(let j=0;j<N;j++){if(!g[i*N+j])a=0;if(!g[j*N+i])b=0}if(a)r.push(i);if(b)cc.push(i)}return{r,c:cc}};
const applyP=(g,s,gx,gy,col)=>{const h=Int8Array.from(g);for(const[x,y]of s.cells)h[(gy+y)*N+gx+x]=col;const f=fullLines(h);f.r.forEach(r=>{for(let j=0;j<N;j++)h[r*N+j]=0});f.c.forEach(k=>{for(let j=0;j<N;j++)h[j*N+k]=0});return h};
/* Prüft, ob sich alle Steine der Reihe nach unterbringen lassen (mit Budget, damit es nie ruckelt) */
const solvable=(g,list,bud)=>{if(!list.length||bud.n<=0)return true;const seen=new Set();
 for(let i=0;i<list.length;i++){const s=list[i];if(seen.has(s.id))continue;seen.add(s.id);const rest=list.filter((_,j)=>j!=i);
  for(let y=0;y<=N-s.sh;y++)for(let x=0;x<=N-s.sw;x++){if(!canAt(g,s,x,y))continue;if(--bud.n<=0)return true;if(solvable(applyP(g,s,x,y,1),rest,bud))return true}}
 return false};

let g=new Int8Array(N*N),tray=[],fits=[0,0,0],score=0,shown=0,lines=0,streak=0,gap=0,mx=0,moves=0,joker=LI([2,1,0]);
let pop=new Float32Array(N*N),fx=[],clr=[],dr=null,ret=null,sel=null,shake=0,endT=0,stuck=0,tm=0,trayT=1,ptype='mouse';
const lvl=()=>1+Math.floor(lines/6);
const pick=()=>{const sm=LV([1.5,1.05,.75]),lg=LV([.7,1,1.2])*(1+Math.min(.7,(lvl()-1)*.07));let tot=0;const ws=SH.map(s=>{const w=s.wt*(s.n<=3?sm:s.n>=5?lg:1);tot+=w;return w});let r=Math.random()*tot;for(let i=0;i<SH.length;i++){r-=ws[i];if(r<=0)return SH[i]}return SH[0]};
const mkTray=()=>{const need=Math.random()<LV([.98,.9,.72]);let fb=null,res=null;
 for(let t=0;t<70&&!res;t++){const a=[pick(),pick(),pick()];if(a[0].id==a[1].id&&a[1].id==a[2].id&&Math.random()<.9)continue;if(!a.some(s=>fitsAny(g,s)))continue;if(!fb)fb=a;if(!need||solvable(g,a,{n:700}))res=a}
 res=res||fb||[pick(),pick(),pick()];return res.map(s=>({s,col:1+(Math.random()*7|0),used:false}))};
const recalc=()=>{fits=tray.map(t=>t.used?false:fitsAny(g,t.s))};
const refill=()=>{tray=mkTray();trayT=0;recalc()};
if(thumb){for(let y=0;y<N;y++)for(let x=0;x<N;x++){if((y>=5&&x!=5)||(y>=3&&y<5&&(x*3+y)%4==0))g[y*N+x]=1+((x+y*2)%7)}}
refill();

/* ---- Layout: Hochformat 480x800, Querformat 800x480 ---- */
const lay=()=>{const por=V.por&&!ON;
 if(por)return{por,PW:480,PH:800,bx:24,by:150,cs:54,slots:[0,1,2].map(i=>({x:24+i*148,y:610,w:136,h:130,ts:26})),jk:{x:24,y:752,w:208,h:38}};
 return{por,PW:800,PH:480,bx:40,by:40,cs:50,slots:[0,1,2].map(i=>({x:470,y:190+i*74,w:310,h:68,ts:21})),jk:{x:470,y:424,w:310,h:40}}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const tsOf=(L,i)=>{const sl=L.slots[i],s=tray[i].s;return Math.min(sl.ts,(sl.w-16)/s.sw,(sl.h-12)/s.sh)};
const pbox=(L,i,sc)=>{const sl=L.slots[i],s=tray[i].s;return{x:sl.x+(sl.w-s.sw*sc)/2,y:sl.y+(sl.h-s.sh*sc)/2}};
const dpos=()=>({x:dr.x,y:dr.y-dr.lift*Math.min(1,dr.z)});
const target=(s,cx,cy,L)=>{const fx0=(cx-L.bx-s.sw*L.cs/2)/L.cs,fy0=(cy-L.by-s.sh*L.cs/2)/L.cs,x0=Math.round(fx0),y0=Math.round(fy0);let b=null,bd=9;
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x0+dx,Y=y0+dy;if(!canAt(g,s,X,Y))continue;const d=Math.hypot(X-fx0,Y-fy0);if(d<bd){bd=d;b={x:X,y:Y}}}
 return bd<=.8?b:null};
const initSel=i=>{const s=tray[i].s;return{i,gx:(N-s.sw)>>1,gy:(N-s.sh)>>1}};

/* ---- Spielablauf ---- */
const say=(txt,col,sz,dy)=>{const L=lay();fx.push({x:L.bx+N*L.cs/2,y:L.by+N*L.cs/2+(dy||0),txt,col,sz,t:0,life:1.3})};
const check=()=>{if(tray.some((t,i)=>!t.used&&fits[i])){stuck=0;return}if(joker>0)stuck=1;else{stuck=0;endT=1.3}};
const useJoker=()=>{if(joker<=0||over||endT>0)return;joker--;stuck=0;sel=null;dr=null;refill();say('Neue Steine!','#b9a3ff',26,-70);snd(700,.1,'triangle');setTimeout(()=>snd(940,.12,'triangle'),90);check()};
const place=(i,gx,gy)=>{const t=tray[i],s=t.s,L=lay(),cs=L.cs,g2=Int8Array.from(g);
 for(const[x,y]of s.cells){const k=(gy+y)*N+gx+x;g2[k]=t.col;pop[k]=1}
 const f=fullLines(g2),n=f.r.length+f.c.length;let add=s.n;
 snd(240+s.n*28,.05,'triangle');
 if(n){const mark=new Set();f.r.forEach(r=>{for(let j=0;j<N;j++)mark.add(r*N+j)});f.c.forEach(k=>{for(let j=0;j<N;j++)mark.add(j*N+k)});
  mark.forEach(k=>{const X=k%N,Y=k/N|0;clr.push({gx:X,gy:Y,col:g2[k],t:-(X+Y)*.012});spark(L.bx+(X+.5)*cs,L.by+(Y+.5)*cs,PAL[g2[k]-1].b,2);g2[k]=0});
  streak++;gap=0;mx=Math.max(mx,streak);
  const mult=Math.min(3.5,1+(streak-1)*.5),pts=Math.round(BASE[Math.min(n,8)]*mult/5)*5;add+=pts;
  const before=lines;lines+=n;shake=Math.min(9,3+n*1.6);
  say('+'+add,'#ffffff',n>=3?44:34,0);if(n>=2)say(LBL[Math.min(n,8)],'#ffd166',30,-52);if(streak>=2)say('Serie ×'+streak,'#7be0ff',22,44);
  if(Math.floor(lines/6)>Math.floor(before/6)&&joker<3){joker++;say('+1 Joker','#b9a3ff',22,78)}
  [0,1,2].forEach(k=>setTimeout(()=>snd(520*Math.pow(2,(k*4+Math.min(streak,6))/12),.1,'triangle'),k*70))}
 else{if(streak&&++gap>=3){streak=0;gap=0}fx.push({x:L.bx+(gx+s.sw/2)*cs,y:L.by+(gy+s.sh/2)*cs,txt:'+'+add,col:'#cfd6ff',sz:20,t:0,life:.8})}
 g=g2;
 if(n&&!g.some(v=>v)){add+=400;say('Kristall-rein! +400','#7bd23f',26,-96);shake=10;snd(900,.2,'triangle')}
 score+=add;t.used=true;moves++;sel=null;
 if(tray.every(q=>q.used))refill();else recalc();
 check()};

const api={
 click(x,y,p,id,pt){ptype=pt||'mouse'},
 key(k){if(endT>0)return;
  const nm={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};
  if(k in nm){const i=nm[k];if(tray[i]&&!tray[i].used){sel=initSel(i);snd(480,.03,'triangle')}return}
  const d={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[k];
  if(d){if(!sel||!tray[sel.i]||tray[sel.i].used){const i=tray.findIndex(t=>!t.used);if(i<0)return;sel=initSel(i)}
   const s=tray[sel.i].s;sel.gx=cl(sel.gx+d[0],0,N-s.sw);sel.gy=cl(sel.gy+d[1],0,N-s.sh);return}
  if(k=='Space'||k=='Enter'){if(!sel)return;const t=tray[sel.i];if(t&&!t.used&&canAt(g,t.s,sel.gx,sel.gy))place(sel.i,sel.gx,sel.gy);else snd(150,.1,'sawtooth');return}
  if(k=='Escape'){sel=null;return}
  if(k=='KeyJ')useJoker()},
 dragStart(x,y,p,id){if(over||endT>0||dr)return;const L=lay();
  if(hit(L.jk,x,y)){useJoker();return}
  for(let i=0;i<3;i++){const t=tray[i],sl=L.slots[i];if(t&&!t.used&&hit({x:sl.x-4,y:sl.y-4,w:sl.w+8,h:sl.h+8},x,y)){
    dr={i,id,x,y,x0:x,y0:y,mv:0,z:0,lift:ptype=='mouse'?L.cs*.5:L.cs*1.8,t0:now(),wasSel:!!(sel&&sel.i==i)};sel=null;snd(520,.03,'triangle');return}}
  if(sel){const t=tray[sel.i];if(!t||t.used){sel=null;return}
   const cx=Math.floor((x-L.bx)/L.cs),cy=Math.floor((y-L.by)/L.cs);if(cx<0||cy<0||cx>=N||cy>=N)return;
   const inG=t.s.cells.some(([a,b])=>sel.gx+a==cx&&sel.gy+b==cy);
   if(inG&&canAt(g,t.s,sel.gx,sel.gy))place(sel.i,sel.gx,sel.gy);
   else{sel.gx=cl(cx-((t.s.sw-1)>>1),0,N-t.s.sw);sel.gy=cl(cy-((t.s.sh-1)>>1),0,N-t.s.sh);snd(420,.02)}}},
 dragMove(x,y,p,id){if(dr&&dr.id===id){dr.x=x;dr.y=y;dr.mv=Math.max(dr.mv,Math.hypot(x-dr.x0,y-dr.y0))}},
 dragEnd(x,y,p,id){if(!dr||dr.id!==id)return;dr.x=x;dr.y=y;const d=dr;dr=null;const t=tray[d.i];if(!t||t.used)return;
  if(d.mv<12&&now()-d.t0<450){sel=d.wasSel?null:initSel(d.i);snd(480,.03,'triangle');return}
  const L=lay(),cy=d.y-d.lift*Math.min(1,d.z),tg=target(t.s,d.x,cy,L);
  if(tg)place(d.i,tg.x,tg.y);else{ret={i:d.i,x:d.x,y:cy,t:0};snd(150,.1,'sawtooth')}},
 dragCancel(p,id){if(dr&&dr.id===id)dr=null},
 update(dt){LS=[Math.round(score),0];tm+=dt;trayT+=dt;shown+=(score-shown)*Math.min(1,dt*9);if(Math.abs(score-shown)<.6)shown=score;shake=Math.max(0,shake-dt*22);
  for(let i=0;i<pop.length;i++)if(pop[i]>0)pop[i]=Math.max(0,pop[i]-dt*5);
  clr.forEach(q=>q.t+=dt);clr=clr.filter(q=>q.t<.42);fx.forEach(f=>f.t+=dt);fx=fx.filter(f=>f.t<f.life);
  if(dr)dr.z=Math.min(1,dr.z+dt*9);if(ret){ret.t+=dt;if(ret.t>=.2)ret=null}
  if(endT>0){endT-=dt;if(endT<=0)finSolo(score,'Reihen '+lines+' · Stufe '+lvl()+' · beste Serie ×'+mx)}},
 draw:()=>draw()};

/* ---- Zeichnen ---- */
function tx(t,x,y,sz,col,wt,al){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
const poly=(pts,fill,a)=>{c.globalAlpha=a;c.fillStyle=fill;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()};
/* ein facettierter Kristall */
function gem(x,y,s,ci,a,sc){const p=PAL[ci-1],m=s*(1-sc)/2;x+=m;y+=m;s*=sc;const r=s*.22,i0=s*.06;
 c.globalAlpha=a;rrs(x,y,s,s,r,p.d);
 c.save();c.beginPath();c.roundRect(x+i0,y+i0,s-2*i0,s-2*i0,r*.8);c.clip();
 c.globalAlpha=a;c.fillStyle=p.b;c.fillRect(x,y,s,s);
 const q=s*.22,e=s-q;
 poly([x,y,x+s,y,x+e,y+q,x+q,y+q],p.l,a*.75);poly([x,y,x+q,y+q,x+q,y+e,x,y+s],p.l,a*.4);
 poly([x+s,y,x+s,y+s,x+e,y+e,x+e,y+q],p.m,a*.85);poly([x,y+s,x+s,y+s,x+e,y+e,x+q,y+e],p.d,a*.7);
 const gr=c.createLinearGradient(x+q,y+q,x+e,y+e);gr.addColorStop(0,p.l);gr.addColorStop(1,p.b);c.globalAlpha=a*.55;c.fillStyle=gr;c.fillRect(x+q,y+q,e-q,e-q);
 c.restore();
 c.globalAlpha=a*.85;c.fillStyle='#fff';c.beginPath();c.arc(x+s*.31,y+s*.29,s*.055,0,7);c.fill();c.globalAlpha=1}
const shards=[];{let sd=11;const r=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<16;i++)shards.push({x:r(),y:r(),s:.05+r()*.12,a:r()*6.28,o:.03+r()*.05})}
function streakChip(cx,cy){if(streak>0){const mult=Math.min(3.5,1+(streak-1)*.5),w=262;rrs(cx-w/2,cy-18,w,26,13,'#ffffff14','#ffd16688',1.5);
  tx('Serie ×'+streak+' · Punkte ×'+mult.toFixed(1).replace('.',','),cx-14,cy,13,'#ffd166','700');
  for(let k=0;k<3;k++){c.fillStyle=k<3-gap?'#ffd166':'#ffffff30';c.beginPath();c.arc(cx+w/2-34+k*12,cy-5,4,0,7);c.fill()}}
 else if(moves<4)tx('Stein ziehen, Reihen abräumen',cx,cy,13,'#8f9bd6','600')}
function hud(L){const best=Math.max(score,highScore());
 if(L.por){tx('PUNKTE',24,42,13,'#8f9bd6','700','left');tx(String(Math.round(shown)),24,92,50,'#fff','800','left');tx('BESTE',456,42,13,'#8f9bd6','700','right');tx(String(best),456,76,28,'#ffd166','800','right');tx('Stufe '+lvl()+' · '+lines+' Reihen',456,104,13,'#8f9bd6','600','right');streakChip(240,134)}
 else{tx('PUNKTE',470,44,13,'#8f9bd6','700','left');tx(String(Math.round(shown)),470,100,54,'#fff','800','left');tx('BESTE '+best,780,44,13,'#ffd166','700','right');tx('Stufe '+lvl()+' · '+lines+' Reihen',780,70,13,'#8f9bd6','600','right');streakChip(625,156)}}
function hl(L,x,y,col){const X=L.bx+x*L.cs,Y=L.by+y*L.cs,u=.5+.5*Math.sin(tm*10);rrs(X+2,Y+2,L.cs-4,L.cs-4,9,'rgba(255,255,255,'+(.18+.14*u)+')',PAL[col-1].l,2)}
function draw(){const L=lay(),{PW,PH,bx,by,cs}=L;bg('#0d1033','#26195e');
 c.save();
 for(const s of shards){const X=s.x*PW,Y=s.y*PH,R=s.s*PW;c.globalAlpha=1;c.fillStyle='rgba(150,170,255,'+s.o+')';c.beginPath();c.moveTo(X+Math.cos(s.a)*R,Y+Math.sin(s.a)*R);c.lineTo(X+Math.cos(s.a+2.3)*R*.8,Y+Math.sin(s.a+2.3)*R*.8);c.lineTo(X+Math.cos(s.a+4.2)*R*.6,Y+Math.sin(s.a+4.2)*R*.6);c.closePath();c.fill()}
 if(shake>.2)c.translate(rnd(-shake,shake),rnd(-shake,shake));
 hud(L);
 /* Feld */
 rrs(bx-9,by-9,N*cs+18,N*cs+18,20,'#121744','#4b52b8',2);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,X=bx+x*cs,Y=by+y*cs;if(g[k])gem(X,Y,cs,g[k],1,1+.18*pop[k]);else rrs(X+2,Y+2,cs-4,cs-4,9,((x+y)&1)?'#1c2268':'#202772')}
 /* Vorschau */
 let gh=null;
 if(dr&&tray[dr.i]&&!tray[dr.i].used){const t=tray[dr.i],p=dpos(),tg=target(t.s,p.x,p.y,L);if(tg)gh={s:t.s,col:t.col,x:tg.x,y:tg.y}}
 else if(sel&&tray[sel.i]&&!tray[sel.i].used){const t=tray[sel.i];gh={s:t.s,col:t.col,x:sel.gx,y:sel.gy,bad:!canAt(g,t.s,sel.gx,sel.gy)}}
 if(gh){if(!gh.bad){const g2=Int8Array.from(g);for(const[x,y]of gh.s.cells)g2[(gh.y+y)*N+gh.x+x]=gh.col;const f=fullLines(g2);
   f.r.forEach(r=>{for(let j=0;j<N;j++)hl(L,j,r,gh.col)});f.c.forEach(k=>{for(let j=0;j<N;j++)hl(L,k,j,gh.col)});
   for(const[x,y]of gh.s.cells)gem(bx+(gh.x+x)*cs,by+(gh.y+y)*cs,cs,gh.col,.6+.1*Math.sin(tm*8),1)}
  else for(const[x,y]of gh.s.cells){const X=bx+(gh.x+x)*cs,Y=by+(gh.y+y)*cs;if(gh.x+x>=0&&gh.y+y>=0&&gh.x+x<N&&gh.y+y<N)rrs(X+3,Y+3,cs-6,cs-6,9,'rgba(255,90,122,.25)','#ff5a7a',2)}}
 /* zerspringende Kristalle */
 for(const q of clr){const X=bx+q.gx*cs,Y=by+q.gy*cs;if(q.t<0){gem(X,Y,cs,q.col,1,1);continue}const p=Math.min(1,q.t/.42),fl=p<.3?1-p/.3:0;gem(X,Y,cs,q.col,1-p,1+.15*Math.sin(p*3.14)-p*.5);if(fl>0)rrs(X+2,Y+2,cs-4,cs-4,9,'rgba(255,255,255,'+fl*.8+')')}
 c.globalAlpha=1;
 /* Steinleiste */
 for(let i=0;i<3;i++){const sl=L.slots[i],isSel=sel&&sel.i==i;rrs(sl.x,sl.y,sl.w,sl.h,14,isSel?'#ffffff1c':'#ffffff0c',isSel?'#ffd166':'#ffffff1c',isSel?2.5:1.5);
  const t=tray[i];if(!t||t.used||(dr&&dr.i==i)||(ret&&ret.i==i))continue;
  const e=1-Math.pow(1-Math.min(1,trayT/.3),3),sc=tsOf(L,i)*(.7+.3*e),b=pbox(L,i,sc),a=(fits[i]?1:.4)*e;
  for(const[x,y]of t.s.cells)gem(b.x+x*sc,b.y+y*sc,sc,t.col,a,1);c.globalAlpha=1}
 /* zurückfliegender Stein */
 if(ret&&tray[ret.i]){const t=tray[ret.i],p=Math.min(1,ret.t/.2),e=p*(2-p),ts=tsOf(L,ret.i),sc=L.cs+(ts-L.cs)*e,b=pbox(L,ret.i,ts),X=ret.x+(b.x+t.s.sw*ts/2-ret.x)*e-t.s.sw*sc/2,Y=ret.y+(b.y+t.s.sh*ts/2-ret.y)*e-t.s.sh*sc/2;
  for(const[x,y]of t.s.cells)gem(X+x*sc,Y+y*sc,sc,t.col,1,1)}
 /* gezogener Stein */
 if(dr&&tray[dr.i]&&!tray[dr.i].used){const t=tray[dr.i],ts=tsOf(L,dr.i),z=Math.min(1,dr.z),sc=ts+(L.cs-ts)*z*(2-z),p=dpos(),X=p.x-t.s.sw*sc/2,Y=p.y-t.s.sh*sc/2;
  for(const[x,y]of t.s.cells)rrs(X+x*sc+4,Y+y*sc+9,sc-2,sc-2,9,'rgba(0,0,0,.3)');
  for(const[x,y]of t.s.cells)gem(X+x*sc,Y+y*sc,sc,t.col,1,1)}
 /* Joker */
 {const jb=L.jk,on=joker>0,pu=stuck?.5+.5*Math.sin(tm*8):0;
  rrs(jb.x,jb.y,jb.w,jb.h,12,on?'#3b2a86':'#ffffff0c',on?(stuck?'#ffd166':'#8f6bff'):'#ffffff22',on?2+pu*2.5:1.5);
  const ic=on?'#ffd166':'#8f9bd6';c.strokeStyle=ic;c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.arc(jb.x+24,jb.y+jb.h/2-2,8,.5,4.4);c.stroke();c.beginPath();c.arc(jb.x+24,jb.y+jb.h/2-2,8,3.6+Math.PI,7.5);c.stroke();c.lineCap='butt';c.fillStyle=ic;[[jb.x+24+Math.cos(4.4)*8,jb.y+jb.h/2-2+Math.sin(4.4)*8,4.4],[jb.x+24+Math.cos(7.5)*8,jb.y+jb.h/2-2+Math.sin(7.5)*8,7.5]].forEach(([X,Y,a])=>{c.save();c.translate(X,Y);c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(0,-5);c.lineTo(4.5,3);c.lineTo(-4.5,3);c.closePath();c.fill();c.restore()});
  tx(L.por?'Neue Steine':'Joker: neue Steine',jb.x+jb.w/2,jb.y+jb.h/2+1,15,on?'#fff':'#8f9bd6','700');tx('×'+joker,jb.x+jb.w-16,jb.y+jb.h/2+1,15,ic,'800','right');
  rrs(jb.x+12,jb.y+jb.h-8,jb.w-24,3,2,'#ffffff18');const pr=(lines%6)/6;if(pr>0)rrs(jb.x+12,jb.y+jb.h-8,(jb.w-24)*pr,3,2,ic);
  if(L.por)tx('Alle 6 Reihen: +1 Joker',456,jb.y+jb.h/2+5,13,'#8f9bd6','600','right')}
 /* schwebende Texte */
 for(const f of fx){const p=f.t/f.life,sc=1+(p<.15?(.15-p)*3:0);c.globalAlpha=Math.max(0,1-Math.pow(p,2.2));c.font='800 '+f.sz*sc+'px '+FONT;c.textAlign='center';c.lineWidth=6;c.lineJoin='round';c.strokeStyle='rgba(13,16,51,.85)';c.strokeText(f.txt,f.x,f.y-p*46);c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-p*46)}
 c.globalAlpha=1;
 /* Hinweise */
 if(stuck&&!endT){const cx=bx+N*cs/2,cy=by+N*cs/2;rrs(bx,cy-38,N*cs,76,14,'#0d1033ee','#ffd166',2);tx('Kein Zug mehr möglich',cx,cy-6,22,'#fff','800');tx('Nutze deinen Joker!',cx,cy+22,15,'#ffd166','700')}
 if(endT>0){const a=Math.min(1,(1.3-endT)*2),cx=bx+N*cs/2,cy=by+N*cs/2;c.globalAlpha=a;rrs(bx-9,by-9,N*cs+18,N*cs+18,20,'rgba(13,16,51,.82)');tx('Feld voll!',cx,cy+10,36,'#fff','800');c.globalAlpha=1}
 c.restore()}
return api;
};
ICON.kristall=GI(`<rect x="6" y="6" width="17" height="17" rx="4" fill="${Bl}"/><rect x="25" y="6" width="17" height="17" rx="4" fill="${Rd}"/><rect x="6" y="25" width="17" height="17" rx="4" fill="${Gr}"/><rect x="25" y="25" width="17" height="17" rx="4" fill="${Ye}"/><path d="M10 12l4-3M29 12l4-3M10 31l4-3M29 31l4-3" stroke="#fff" stroke-width="2"/>`);
RULES.kristall='Ziehe einen der drei Kristallsteine auf das 8×8-Feld und lass ihn los. Jede volle Reihe und jede volle Spalte zerspringt und gibt Punkte – mehrere Linien gleichzeitig zählen deutlich mehr. Räumst du in Folge Linien ab, baust du eine Serie mit Punkte-Multiplikator auf; sie hält bis zu zwei Züge ohne Treffer. Steine lassen sich nicht drehen. Alle 6 abgeräumten Linien gibt es einen Joker (max. 3), der drei neue Steine bringt. Die Runde endet, wenn kein Stein mehr passt und kein Joker übrig ist. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'kristall',soloOnly:true,solo:true,n:'Kristallfeld',ic:'💎',d:'Zieh Kristallsteine aufs Feld, zerspringe Reihen und Spalten und jage Serien.',cat:'Puzzle',sub:'Solo · Highscore-Puzzle',mk:kristall,
 soloRules:'Ziehe einen der drei Kristallsteine auf das 8×8-Feld. Volle Reihen und Spalten zerspringen und geben Punkte; mehrere Linien auf einmal und Serien bringen Multiplikatoren. Alle 6 Linien gibt es einen Joker für neue Steine. Die Runde endet, wenn nichts mehr passt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Maus/Finger: Stein aus der Leiste ziehen und auf dem Feld loslassen · Tippen wählt einen Stein, dann Feld antippen · Tastatur: 1–3 wählen, Pfeile/WASD bewegen, Enter/Leertaste setzen, J = Joker'});

