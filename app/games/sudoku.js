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
