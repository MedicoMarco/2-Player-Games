/* ===== Solitär (Klondike), nur Solo, mit der gemeinsamen Karten-Bibliothek (drawCard, Karten 0–51, Rückseite -1) ===== */
const solitaire=()=>{
const th=!!window.NOFIN,FONT='"Avenir Next","Segoe UI",system-ui,sans-serif';
const DRAW=LI([1,3,3]),MAXP=LI([99,99,3]);
const v13=id=>{const r=id%13;return r==12?1:r+2},isRed=id=>{const s=id/13|0;return s==1||s==2},suit=id=>id/13|0;
const sfx=(a,b,d)=>{if(!th)snd(a,b,d)};
let stock=[],waste=[],found=[[],[],[],[]],tab=[[],[],[],[],[],[],[]],wShow=0,score=0,moves=0,passes=1,tm=0,started=false,won=false,wonT=0,endT=0,ended=false;
let moved=false,stale=0,hist=[],fl=[],flips={},hint=null,dr=null,auto=false,autoT=0,cas=[],casT=0,giveArm=0,msg=null;

/* ---- Regeln ---- */
const canTab=(c,i)=>{const t=tab[i];if(!t.length)return v13(c)==13;const q=t[t.length-1];return q.u&&isRed(q.c)!=isRed(c)&&v13(q.c)==v13(c)+1};
const canFound=(c,k)=>{const f=found[k];if(!f.length)return v13(c)==1;const t=f[f.length-1];return suit(t)==suit(c)&&v13(c)==v13(t)+1};
const cardsOf=s=>s.t=='tab'?tab[s.i].slice(s.j).map(q=>q.c):s.t=='waste'?[waste[waste.length-1]]:[found[s.i][found[s.i].length-1]];
const toast=(txt,t)=>{msg={txt,t:t||2.2}};
const nFound=()=>found.reduce((a,p)=>a+p.length,0);
const fmt=s=>{s=s|0;return(s/60|0)+':'+String(s%60).padStart(2,'0')};

/* ---- Layout: Hochformat 480x800, Querformat 800x480 ---- */
const lay=()=>{const por=V.por&&!ON;
 if(por){const cw=58,gm=(480-7*cw)/8,ch=cw*1.4,ty=58+ch+16;return{por,PW:480,PH:800,cw,ch,xs:[0,1,2,3,4,5,6].map(i=>gm+i*(cw+gm)),topY:58,tabY:ty,tabH:742-ty,btn:[0,1,2].map(i=>({x:24+i*148,y:752,w:136,h:38}))}}
 const cw=66,ch=cw*1.4,ty=22+ch+14;return{por,PW:800,PH:480,cw,ch,xs:[0,1,2,3,4,5,6].map(i=>22+i*(cw+12)),topY:22,tabY:ty,tabH:468-ty,btn:[0,1,2].map(i=>({x:590,y:310+i*52,w:190,h:42}))}};
const hit=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
function colYs(i,L){const col=tab[i],n=col.length,ys=[];let dn=L.ch*.17,up=L.ch*.30,nd=0,nu=0;
 col.forEach((q,j)=>{if(j<n-1){q.u?nu++:nd++}});
 const need=nd*dn+nu*up+L.ch;if(need>L.tabH){const f=Math.max(.5,(L.tabH-L.ch)/Math.max(1,nd*dn+nu*up));dn*=f;up*=f}
 let y=L.tabY;col.forEach(q=>{ys.push(y);y+=q.u?up:dn});return ys}
function buildPos(L){const P=new Map(),wl=waste.length,sh=Math.max(1,Math.min(wShow,wl)),fan=L.cw*.28;
 stock.forEach(c=>P.set(c,{x:L.xs[0],y:L.topY,u:false}));
 waste.forEach((c,i)=>{const k=i-(wl-sh);P.set(c,{x:L.xs[1]+(k>0?k*fan:0),y:L.topY,u:true})});
 found.forEach((p,k)=>p.forEach(c=>P.set(c,{x:L.xs[3+k],y:L.topY,u:true})));
 tab.forEach((col,i)=>{const ys=colYs(i,L);col.forEach((q,j)=>P.set(q.c,{x:L.xs[i],y:ys[j],u:q.u}))});
 return P}

/* ---- Zustand ---- */
const snapshot=()=>{hist.push({stock:stock.slice(),waste:waste.slice(),found:found.map(p=>p.slice()),tab:tab.map(col=>col.map(q=>({c:q.c,u:q.u}))),score,moves,passes,wShow});if(hist.length>300)hist.shift()};
const undo=()=>{if(!hist.length||won||auto||ended)return;const h=hist.pop();stock=h.stock;waste=h.waste;found=h.found;tab=h.tab;score=Math.max(0,h.score-10);moves=h.moves;passes=h.passes;wShow=h.wShow;fl=[];hint=null;sfx(360,.05,'triangle')};
function deal(){const deck=[...Array(52).keys()];for(let i=51;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
 for(let i=0;i<7;i++){tab[i]=[];for(let k=0;k<=i;k++)tab[i].push({c:deck.pop(),u:k==i})}stock=deck;
 if(!th){const L=lay();tab.forEach((col,i)=>col.forEach((q,j)=>fl.push({c:q.c,x0:L.xs[0],y0:L.topY,t:-(j*7+i)*.03,dur:.28})))}}

function findMoves(){const out=[],tops=[];
 tab.forEach((col,i)=>{if(col.length&&col[col.length-1].u)tops.push({t:'tab',i,j:col.length-1,c:col[col.length-1].c})});
 if(waste.length)tops.push({t:'waste',c:waste[waste.length-1]});
 tops.forEach(s=>{for(let k=0;k<4;k++)if(canFound(s.c,k)){out.push({src:s,dst:{t:'found',i:k},n:1,pr:0});break}});
 if(waste.length){const c=waste[waste.length-1];for(let i=0;i<7;i++)if(canTab(c,i)){out.push({src:{t:'waste',c},dst:{t:'tab',i},n:1,pr:2});break}}
 tab.forEach((col,i)=>col.forEach((q,j)=>{if(!q.u)return;for(let d=0;d<7;d++){if(d==i||!canTab(q.c,d))continue;
  const reveal=j>0&&!col[j-1].u,king=v13(q.c)==13&&j>0&&tab[d].length==0;
  if(reveal||king){out.push({src:{t:'tab',i,j,c:q.c},dst:{t:'tab',i:d},n:col.length-j,pr:reveal?1:3});break}}}));
 out.sort((a,b)=>a.pr-b.pr);return out}
const deadEnd=()=>{if(stock.length)return false;if(waste.length&&passes<MAXP)return false;return findMoves().length==0};

function move(src,dst,from){const L=lay(),P=from||buildPos(L);snapshot();
 let cards;
 if(src.t=='tab')cards=tab[src.i].splice(src.j).map(q=>q.c);
 else if(src.t=='waste'){cards=[waste.pop()];wShow=Math.max(0,wShow-1)}
 else cards=[found[src.i].pop()];
 if(dst.t=='tab')cards.forEach(c=>tab[dst.i].push({c,u:true}));else found[dst.i].push(cards[0]);
 if(dst.t=='found')score+=10;else if(src.t=='waste')score+=5;else if(src.t=='found')score=Math.max(0,score-15);
 if(src.t=='tab'){const col=tab[src.i];if(col.length&&!col[col.length-1].u){col[col.length-1].u=true;score+=5;flips[col[col.length-1].c]=0}}
 moves++;started=true;hint=null;moved=true;stale=0;
 cards.forEach((c,k)=>{const f=P.get(c);if(f)fl.push({c,x0:f.x,y0:f.y,t:-k*.02,dur:.2})});
 sfx(dst.t=='found'?620:300,.05,'triangle');
 if(!th)after()}
function after(){
 if(found.every(p=>p.length==13)){win();return}
 if(!auto&&!stock.length&&!waste.length&&tab.some(c=>c.length)&&tab.every(col=>col.every(q=>q.u))){auto=true;autoT=.3;toast('Automatisch abschließen …',2)}
 else if(!auto&&endT<=0&&deadEnd()){endT=1.8;toast('Keine Züge mehr',1.8)}}
function win(){won=true;wonT=0;casT=0;const bonus=500+Math.max(0,Math.round(1500-tm*3));score+=bonus;toast('Geschafft! +'+bonus+' Bonus',3.2);[0,1,2,3].forEach(k=>setTimeout(()=>sfx(520*Math.pow(2,k*4/12),.15,'triangle'),k*120))}
function autoStep(){let best=null;tab.forEach((col,i)=>{if(!col.length)return;const c=col[col.length-1].c;for(let k=0;k<4;k++)if(canFound(c,k)){const v=v13(c);if(!best||v<best.v)best={i,k,v};break}});
 if(best)move({t:'tab',i:best.i,j:tab[best.i].length-1},{t:'found',i:best.k});else auto=false}
function drawStock(){const L=lay();
 if(stock.length){snapshot();const P0=buildPos(L),n=Math.min(DRAW,stock.length),mv=[];for(let k=0;k<n;k++)mv.push(stock.pop());
  waste.push(...mv);wShow=n;moves++;started=true;hint=null;mv.forEach((c,k)=>fl.push({c,x0:L.xs[0],y0:L.topY,t:-k*.06,dur:.2}));sfx(420,.04,'triangle');if(!th)after()}
 else if(waste.length&&passes<MAXP){if(moved)stale=0;else stale++;moved=false;if(stale>=3){endT=1.8;toast('Keine Fortschritte mehr',1.8);return}if(stale==2)toast('Kein Fortschritt – ggf. Aufgeben',2.6);snapshot();stock=waste.reverse();waste=[];passes++;wShow=0;score=Math.max(0,score-(DRAW==1?50:20));moves++;hint=null;sfx(260,.06,'triangle');if(!th)after()}
 else if(waste.length)toast('Keine weiteren Durchgänge')}
function tapMove(h){const src=h.t=='tab'?{t:'tab',i:h.i,j:h.j}:h.t=='waste'?{t:'waste'}:{t:'found',i:h.i},cards=cardsOf(src),c0=cards[0];
 if(cards.length==1)for(let k=0;k<4;k++){if(h.t=='found'&&k==h.i)continue;if(canFound(c0,k)){move(src,{t:'found',i:k});return}}
 for(let d=0;d<7;d++){if(h.t=='tab'&&d==h.i)continue;if(!canTab(c0,d))continue;if(v13(c0)==13&&h.t=='tab'&&h.j==0)continue;move(src,{t:'tab',i:d});return}
 sfx(150,.08,'sawtooth')}
function showHint(){if(won||auto||ended)return;const m=findMoves()[0];
 if(m){hint={c:m.src.c,n:m.n,dst:m.dst,t:2.4};return}
 if(stock.length||(waste.length&&passes<MAXP)){hint={stock:true,t:2};return}
 toast('Kein Zug mehr möglich')}
function btn(i){if(i==0)undo();else if(i==1)showHint();else if(!won&&!ended){if(giveArm>0){endT=.01;giveArm=0;toast('Aufgegeben',1)}else{giveArm=2.5}}}

/* ---- Eingabe ---- */
function hitCard(x,y,L){const inR=(rx,ry)=>x>=rx&&x<=rx+L.cw&&y>=ry&&y<=ry+L.ch;
 if(inR(L.xs[0],L.topY))return{t:'stock'};
 if(waste.length){const tp=buildPos(L).get(waste[waste.length-1]);if(inR(tp.x,tp.y))return{t:'waste'}}
 for(let k=0;k<4;k++)if(found[k].length&&inR(L.xs[3+k],L.topY))return{t:'found',i:k};
 for(let i=0;i<7;i++){const col=tab[i];if(!col.length||x<L.xs[i]||x>L.xs[i]+L.cw)continue;const ys=colYs(i,L);
  for(let j=col.length-1;j>=0;j--){const bot=j==col.length-1?ys[j]+L.ch:ys[j+1];if(y>=ys[j]&&y<=bot)return col[j].u?{t:'tab',i,j}:null}}
 return null}
function dropTarget(d,L){const px=d.x-d.ox,py=d.y-d.oy,cx=px+L.cw/2,cy=py+L.ch/2,c0=d.cards[0],opts=[];
 if(d.cards.length==1)for(let k=0;k<4;k++){if(d.t=='found'&&d.i==k)continue;const dist=Math.hypot(cx-(L.xs[3+k]+L.cw/2),cy-(L.topY+L.ch/2));if(dist<L.cw*.9&&canFound(c0,k))opts.push({t:'found',i:k,dist})}
 for(let i=0;i<7;i++){if(d.t=='tab'&&d.i==i)continue;const dx=Math.abs(cx-(L.xs[i]+L.cw/2));
  if(dx<L.cw*.7&&py>L.topY+L.ch*.4&&canTab(c0,i)){const ys=colYs(i,L),ty=tab[i].length?ys[tab[i].length-1]:L.tabY;opts.push({t:'tab',i,dist:dx+Math.abs(py-ty)*.2})}}
 opts.sort((a,b)=>a.dist-b.dist);return opts[0]||null}

deal();
if(th){for(let n=0;n<45;n++){const m=findMoves()[0];if(m)move(m.src,m.dst);else if(stock.length)drawStock();else break}fl=[];hist=[];flips={};score=0;moves=0;passes=1}
const api={
 key(k){if(ended||won)return;if(k=='KeyU'||k=='KeyZ')undo();else if(k=='KeyH')showHint();else if(k=='Space'&&!auto)drawStock()},
 dragStart(x,y,p,id){if(over||ended||won||dr)return;const L=lay();
  for(let i=0;i<3;i++)if(hit(L.btn[i],x,y)){btn(i);return}
  if(auto||endT>0)return;const h=hitCard(x,y,L);if(!h)return;
  if(h.t=='stock'){drawStock();return}
  const P=buildPos(L),cards=cardsOf(h),p0=P.get(cards[0]),p1=cards.length>1?P.get(cards[1]):null;
  dr={...h,id,cards,ox:x-p0.x,oy:y-p0.y,sp:p1?p1.y-p0.y:0,x,y,x0:x,y0:y,mv:0,t0:now()};hint=null},
 dragMove(x,y,p,id){if(dr&&dr.id===id){dr.x=x;dr.y=y;dr.mv=Math.max(dr.mv,Math.hypot(x-dr.x0,y-dr.y0))}},
 dragEnd(x,y,p,id){if(!dr||dr.id!==id)return;dr.x=x;dr.y=y;const d=dr;dr=null;
  if(d.mv<8&&now()-d.t0<500){tapMove(d);return}
  const L=lay(),tg=dropTarget(d,L),at=k=>({x:d.x-d.ox,y:d.y-d.oy+k*d.sp});
  if(tg){const from=new Map();d.cards.forEach((c,k)=>from.set(c,at(k)));move({t:d.t,i:d.i,j:d.j},tg,from)}
  else d.cards.forEach((c,k)=>{const a=at(k);fl.push({c,x0:a.x,y0:a.y,t:0,dur:.18})})},
 dragCancel(p,id){if(dr&&dr.id===id)dr=null},
 update(dt){LS=[Math.round(score),0];if(started&&!won&&!ended)tm+=dt;
  fl.forEach(f=>f.t+=dt);fl=fl.filter(f=>f.t<f.dur);
  for(const k in flips){flips[k]+=dt;if(flips[k]>.26)delete flips[k]}
  if(hint&&(hint.t-=dt)<=0)hint=null;if(msg&&(msg.t-=dt)<=0)msg=null;if(giveArm>0)giveArm-=dt;
  if(auto&&!won){autoT-=dt;if(autoT<=0){autoStep();autoT=.09}}
  if(won&&!ended){const L=lay();wonT+=dt;casT+=dt;
   while(casT>.1){casT-=.1;const k=[0,1,2,3].filter(i=>found[i].length).sort((a,b)=>v13(found[b][found[b].length-1])-v13(found[a][found[a].length-1]))[0];if(k==null)break;
    cas.push({c:found[k].pop(),x:L.xs[3+k],y:L.topY,vx:(Math.random()-.5)*340,vy:-120-Math.random()*260})}
   cas.forEach(q=>{q.vy+=900*dt;q.y+=q.vy*dt;q.x+=q.vx*dt;if(q.y>L.PH-L.ch){q.y=L.PH-L.ch;q.vy*=-.78}});cas=cas.filter(q=>q.x>-L.cw&&q.x<L.PW);
   if(wonT>4.2){ended=true;finSolo(score,'Gewonnen in '+fmt(tm)+' · '+moves+' Züge')}}
  if(endT>0&&!won){endT-=dt;if(endT<=0&&!ended){ended=true;finSolo(score,'Keine Züge mehr · '+nFound()+'/52 Karten abgelegt')}}},
 draw:()=>draw()};

/* ---- Zeichnen ---- */
function tx(t,x,y,sz,col,wt,al){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
function slot(x,y,L,t){rrs(x,y,L.cw,L.ch,L.cw*.09,'rgba(255,255,255,.07)','rgba(255,255,255,.26)',2);if(t)tx(t,x+L.cw/2,y+L.ch/2+L.cw*.17,L.cw*.5,'rgba(255,255,255,.24)','800')}
function card(x,y,L,id,o,sx){if(sx!=null&&sx<1){const cx=x+L.cw/2,cy=y+L.ch/2;c.save();c.translate(cx,cy);c.scale(Math.max(.02,sx),1);c.translate(-cx,-cy);drawCard(x,y,L.cw,id,o);c.restore()}else drawCard(x,y,L.cw,id,o)}
function hud(L){const best=Math.max(score,highScore()),info='Ziehen ×'+DRAW+(MAXP<99?' · Durchgang '+passes+'/'+MAXP:'');
 if(L.por){tx('PUNKTE',24,15,11,'#a8d8bf','700','left');tx(String(score),24,38,20,'#fff','800','left');tx('ZEIT',240,15,11,'#a8d8bf','700');tx(fmt(tm),240,38,20,'#fff','800');tx('ZÜGE',456,15,11,'#a8d8bf','700','right');tx(String(moves),456,38,20,'#fff','800','right');tx(info+' · Beste '+best,240,52,11,'#a8d8bf','600')}
 else{tx('PUNKTE',590,40,12,'#a8d8bf','700','left');tx(String(score),590,88,46,'#fff','800','left');tx('BESTE '+best,780,40,12,'#ffd166','700','right');tx('ZEIT',590,128,12,'#a8d8bf','700','left');tx(fmt(tm),590,156,24,'#fff','800','left');tx('ZÜGE',780,128,12,'#a8d8bf','700','right');tx(String(moves),780,156,24,'#fff','800','right');tx(info,590,190,13,'#a8d8bf','600','left')}
 const lb=['Zurück','Tipp',giveArm>0?'Sicher?':'Aufgeben'];
 L.btn.forEach((b,i)=>{const dis=i==0&&!hist.length;rrs(b.x,b.y,b.w,b.h,12,dis?'rgba(255,255,255,.06)':i==2&&giveArm>0?'rgba(220,80,80,.45)':'rgba(255,255,255,.14)','rgba(255,255,255,.28)',1.5);tx(lb[i],b.x+b.w/2,b.y+b.h/2+5,15,dis?'rgba(255,255,255,.35)':'#fff','700')})}
function draw(){const L=lay(),{cw,ch}=L;bg('#0f6a43','#07382a');c.save();
 hud(L);const P=buildPos(L),hid=new Set();fl.forEach(f=>hid.add(f.c));if(dr)dr.cards.forEach(x=>hid.add(x));
 /* Stapel */
 if(stock.length){card(L.xs[0]+1.5,L.topY+1.5,L,-1,{sh:0});card(L.xs[0],L.topY,L,-1);rrs(L.xs[0]+cw/2-13,L.topY+ch-21,26,16,8,'rgba(5,20,40,.8)');tx(String(stock.length),L.xs[0]+cw/2,L.topY+ch-8,12,'#fff','800')}
 else{slot(L.xs[0],L.topY,L);const rec=waste.length&&passes<MAXP;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();if(rec){c.arc(L.xs[0]+cw/2,L.topY+ch/2,cw*.2,.5,5.4);c.stroke()}else{const x=L.xs[0]+cw/2,y=L.topY+ch/2,r=cw*.15;c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x+r,y-r);c.lineTo(x-r,y+r);c.stroke()}}
 /* Ablage */
 slot(L.xs[1],L.topY,L);
 waste.slice(-4).forEach(id=>{if(hid.has(id))return;const p=P.get(id);card(p.x,p.y,L,id)});
 for(let k=0;k<4;k++){slot(L.xs[3+k],L.topY,L,'A');const pile=found[k];for(let j=pile.length-1;j>=0;j--){if(!hid.has(pile[j])){card(L.xs[3+k],L.topY,L,pile[j]);break}}}
 /* Tableau */
 for(let i=0;i<7;i++){const col=tab[i];if(!col.length)slot(L.xs[i],L.tabY,L,'K');
  col.forEach(q=>{if(hid.has(q.c))return;const p=P.get(q.c),ft=flips[q.c];let id=q.u?q.c:-1,sx=1;if(ft!=null){const t=ft/.26;if(t<.5){id=-1;sx=1-2*t}else sx=2*t-1}card(p.x,p.y,L,id,null,sx)})}
 /* Tipp */
 if(hint){const a=.6+.4*Math.sin(tm*10+now()/90);c.globalAlpha=a;
  if(hint.stock)rrs(L.xs[0]-3,L.topY-3,cw+6,ch+6,cw*.1,'rgba(255,209,102,.2)','#ffd166',3);
  else{const p=P.get(hint.c);if(p){let h2=ch;if(hint.n>1){const col=tab.find(cl=>cl.some(q=>q.c==hint.c)),lp=P.get(col[col.length-1].c);h2=lp.y-p.y+ch}rrs(p.x-3,p.y-3,cw+6,h2+6,cw*.1,0,'#ffd166',3)}
   const d=hint.dst;let dx,dy;if(d.t=='found'){dx=L.xs[3+d.i];dy=L.topY}else if(tab[d.i].length){const q=P.get(tab[d.i][tab[d.i].length-1].c);dx=q.x;dy=q.y}else{dx=L.xs[d.i];dy=L.tabY}
   rrs(dx-3,dy-3,cw+6,ch+6,cw*.1,'rgba(255,209,102,.2)','#ffd166',3)}
  c.globalAlpha=1}
 /* Flüge */
 for(const f of fl){if(f.t<0)continue;const tg=P.get(f.c);if(!tg)continue;const e=1-Math.pow(1-Math.min(1,f.t/f.dur),3);card(f.x0+(tg.x-f.x0)*e,f.y0+(tg.y-f.y0)*e,L,tg.u?f.c:-1)}
 /* gezogene Karten */
 if(dr)dr.cards.forEach((id,k)=>card(dr.x-dr.ox,dr.y-dr.oy+k*dr.sp,L,id));
 /* Gewinn-Kaskade */
 cas.forEach(q=>card(q.x,q.y,L,q.c,{sh:0}));
 /* Meldung */
 if(msg){const a=Math.min(1,msg.t*2),w=L.por?300:196,x=L.por?L.PW/2:685,y=L.por?L.PH-84:236;c.globalAlpha=a;rrs(x-w/2,y-20,w,36,18,'rgba(5,30,22,.88)','rgba(255,255,255,.3)',1.5);tx(msg.txt,x,y+4,L.por?16:14,'#fff','700');c.globalAlpha=1}
 c.restore()}
return api;
};
ICON.solitaire=GI(`<rect x="7" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(-9 18 24)"/><rect x="18" y="8" width="23" height="32" rx="3.5" fill="#fff" stroke="#b9c2cc" transform="rotate(8 29 24)"/><text x="29" y="31" font-size="17" text-anchor="middle" fill="#d23c3c" transform="rotate(8 29 24)">♥</text><text x="17" y="30" font-size="15" text-anchor="middle" fill="#222" transform="rotate(-9 18 24)">♠</text>`);
RULES.solitaire='Klassisches Klondike mit 52 Karten. Ziel: alle Karten nach Farbe vom Ass bis zum König auf die vier Ablagen oben rechts legen. Im Tableau legst du Karten abwechselnd rot und schwarz absteigend übereinander (z. B. rote 6 auf schwarze 7); mehrere Karten einer Reihe lassen sich zusammen verschieben. Auf leere Spalten darf nur ein König. Der Stapel oben links gibt Karten in die Ablage, bei Einfach eine, sonst drei auf einmal. Ist er leer, tippst du ihn an und mischst die Ablage neu (auf Schwer nur zweimal). Tippen auf eine Karte schickt sie automatisch auf die Ablage oder in eine passende Spalte, Ziehen setzt sie gezielt. Zurück kostet 10 Punkte. Punkte gibt es für Ablegen und Aufdecken, wer gewinnt, bekommt einen Zeitbonus. Jede Schwierigkeit hat einen eigenen Highscore.';
GAMES.push({id:'solitaire',soloOnly:true,solo:true,n:'Solitär',ic:'♠',d:'Klassisches Klondike mit den bekannten Karten: aufdecken, sortieren, alle 52 ablegen.',cat:'Karten',sub:'Solo · Klondike · Highscore',mk:solitaire,
 soloRules:'Lege alle 52 Karten nach Farbe vom Ass bis zum König auf die vier Ablagen. Im Tableau wechseln sich rote und schwarze Karten absteigend ab. Tippen schickt eine Karte automatisch an den passenden Platz, Ziehen setzt sie gezielt. Der Highscore wird je Schwierigkeit gespeichert.',
 h:'Karte antippen: automatisch ablegen · Ziehen: gezielt setzen · Stapel antippen: Karten ziehen · Tastatur: U = zurück, H = Tipp, Leertaste = ziehen'});

GAMES.forEach(g=>{const m=NM[g.id];if(m){g.n=m[0];g.d=m[1]}g.ic=ICON[g.id]||g.ic});
const revised={
  snakes:{n:'Snake Garden',d:'Wischen, Äpfel sammeln, immer länger werden.',solo:true,soloRules:'Eine Schlange, das ganze Feld: Sammle Äpfel für Punkte und wachse. Jede Schwierigkeit hat einen eigenen Highscore. Wände und dein eigener Körper beenden die Runde. Wische in die gewünschte Richtung; eine direkte Kehrtwende ist nicht möglich.',h:'Wischen: direkt in die gewünschte Richtung · Spieler 1: WASD, Spieler 2: Pfeile · Solo: ganzes Feld und beide Tastensätze'},
  blocks:{n:'Block Battle',d:'Solo-Marathon oder Duell mit Müllreihen.',solo:true,soloRules:'Spiele allein mit einem Feld und ohne Gegner. Volle Reihen geben Punkte, mehrere Reihen gleichzeitig einen Bonus. Das Tempo steigt mit jedem Level. Spiele bis das Feld voll ist; dein bester Punktestand wird je Schwierigkeit gespeichert.',h:'A/D oder ←/→ bewegen · W/↑ drehen · S/↓ schneller · Leertaste / Enter: sofort fallen · Touch: äußere Drittel bewegen, Mitte oben dreht, Mitte unten beschleunigt'},
  elf:{n:'Elfmeterschießen',d:'Vier Schussarten, präzises Krafttiming, Ballkurven und Torwartparaden.'},
  kicker:{n:'Tischkicker',d:'Alle vier Stangen gemeinsam steuern, aktiv schießen und den freien Ball ins Tor bringen.'},
  bball:{n:'Street Basketball',d:'Echtes 1v1: Dribbling, Wurftiming, Blocks und Rebounds.',solo:true,soloRules:'Spiele auf einem gemeinsamen Feld gegen die KI. Laufe dich frei, halte den Wurf bis zur grünen Zone und lasse los. Ohne Ball kannst du stehlen und blocken. Nutze Sprint, sichere Rebounds und beachte die 12-Sekunden-Shot-Clock. Sammle bis zum Buzzer möglichst viele Punkte.'},
  micro:{n:'Micro Racers',d:'Direkte Lenkung, natürliches Driften, viele zufällige Strecken.'},
  clash:{n:'Color Clash',d:'Match-3-Duell: Farbaufträge, Reihen-Blasts und Kaskaden.'},
  spinner:{n:'Spinner War',d:'Kreisel-Duell mit Turbo, Panzer und Spin-Upgrades.'}
};
GAMES.forEach(g=>{if(revised[g.id])Object.assign(g,revised[g.id])});
RULES.snakes='Sammle Äpfel und werde länger. Wische direkt nach oben, unten, links oder rechts. Im Duell verliert, wer Wand, Schlange oder Gegner trifft; Solo spielst du auf Highscore. Zwei schnelle Richtungswechsel werden gepuffert, direkte Kehrtwenden sind gesperrt.';

