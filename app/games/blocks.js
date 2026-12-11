/* ===== Block Battle ===== */
const blocks=()=>{const solo=isSolo(),CZ=20,BXs=solo?[300]:[100,500],BY=72,SH=['....|####|....|....','##|##','.#.|###|...','.##|##.|...','##.|.##|...','#..|###|...','..#|###|...'].map(s=>s.split('|').map(r=>r.split(''))),CO=['#22d3ee','#facc15','#a855f7','#22c55e','#ef4444','#3b82f6','#f97316'];
const rot=m=>m.map((_,y)=>m.map((_,x)=>m[m.length-1-x][y])),seq=[];let tm=0;const lvl=()=>1+(solo?DI():0)+Math.floor(tm/25);
const sq=n=>{while(seq.length<=n+4){const b=[0,1,2,3,4,5,6];for(let i=6;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}seq.push(...b)}return seq[n]};
const P=(solo?[0]:[0,1]).map(()=>({g:Array(200).fill(0),n:0,p:null,tm:0,lt:0,sc:0,ln:0,inc:0,dead:0,hd:0,ht:0,fl:[],ap:null,ar:0,at:.3}));
const col=(q,m,x,y)=>{for(let r=0;r<m.length;r++)for(let c0=0;c0<m[r].length;c0++)if(m[r][c0]=='#'){const gx=x+c0,gy=y+r;if(gx<0||gx>9||gy>19)return 1;if(gy>=0&&q.g[gy*10+gx])return 1}return 0};
const spawn=q=>{const t=sq(q.n++),m=SH[t].map(r=>r.slice());q.p={t,m,x:Math.floor((10-m.length)/2),y:0};q.tm=0;q.lt=0;q.ap=null;q.ar=0;q.at=LV([.9,.65,.4]);q.nf=0;q.al=0;if(col(q,m,q.p.x,q.p.y))q.dead=1};
const mv=(q,dx,dy)=>{if(!col(q,q.p.m,q.p.x+dx,q.p.y+dy)){q.p.x+=dx;q.p.y+=dy;if(dy==0)q.lt=0;return 1}return 0};
const rt=q=>{if(q.dead||!q.p)return;const m2=rot(q.p.m);for(const k of[0,-1,1,-2,2])if(!col(q,m2,q.p.x+k,q.p.y)){q.p.m=m2;q.p.x+=k;q.lt=0;snd(420,.02);return}};
const lock=i=>{const q=P[i],o=P[1-i],p=q.p;
for(let r=0;r<p.m.length;r++)for(let c0=0;c0<p.m[r].length;c0++)if(p.m[r][c0]=='#'){const gy=p.y+r;if(gy<0){q.dead=1;return}q.g[gy*10+p.x+c0]=p.t+1}
const rows=[];for(let r=0;r<20;r++)if(q.g.slice(r*10,r*10+10).every(v=>v))rows.push(r);
if(rows.length){const n=rows.length;if(n>=4&&(i==0||(!S.cpu&&!ON)))ach('tetris','4 Reihen auf einmal');rows.forEach(r=>{q.fl.push({r,t:.25});for(let k=0;k<10;k+=3)spark(BXs[i]+k*CZ+10,BY+r*CZ+10,CO[q.g[r*10+k]-1]||'#fff',2)});const keep=[];for(let r=0;r<20;r++)if(!rows.includes(r))keep.push(...q.g.slice(r*10,r*10+10));q.g=Array(n*10).fill(0).concat(keep);q.ln+=n;q.sc+=[0,100,300,500,800][n]*lvl();let a=[0,0,1,2,4][n];const c1=Math.min(a,q.inc);q.inc-=c1;a-=c1;if(o)o.inc+=a;snd(500+n*120,.12,'triangle')}
else{snd(250,.03);if(q.inc>0){for(let k=0;k<q.inc;k++){if(q.g.slice(0,10).some(v=>v))q.dead=1;const h=Math.random()*10|0,row=Array(10).fill(8);row[h]=0;q.g=q.g.slice(10).concat(row)}q.inc=0}}
if(!q.dead)spawn(q)};
const plan=q=>{let best=null,m=SH[q.p.t].map(r=>r.slice());for(let rr0=0;rr0<4;rr0++){for(let x=-2;x<10;x++){if(col(q,m,x,0))continue;let y=0;while(!col(q,m,x,y+1))y++;const g=q.g.slice();let ok=1;for(let a=0;a<m.length;a++)for(let b=0;b<m.length;b++)if(m[a][b]=='#'){const gy=y+a;if(gy<0)ok=0;else g[gy*10+x+b]=1}if(!ok)continue;
let lines=0;for(let r2=0;r2<20;r2++)if(g.slice(r2*10,r2*10+10).every(v=>v))lines++;const h=[];let holes=0;for(let cx=0;cx<10;cx++){let top=20;for(let r2=0;r2<20;r2++)if(g[r2*10+cx]){top=r2;break}h.push(20-top);for(let r2=top;r2<20;r2++)if(!g[r2*10+cx])holes++}
let bump=0;for(let k=0;k<9;k++)bump+=Math.abs(h[k]-h[k+1]);const sc=-.51*h.reduce((a,b)=>a+b,0)+.76*lines-.36*holes-.18*bump+rnd(0,LV([5,3,1.5]));if(!best||sc>best.sc)best={sc,rot:rr0,x}}m=rot(m)}return best};
const held=i=>{let d=kx(i),sd=ky(i)>0;for(const id in PT){const o=PT[id];if(!S.cpu&&(i?o.x<400:o.x>=400))continue;const u=solo?o.x/2:o.x%400;if(u<133)d-=1;else if(u>267)d+=1;else if(o.y>260)sd=true}return[cl(d,-1,1),sd]};
P.forEach(spawn);
return{key(k){if(k=='Space'||k=='Enter'){const i=S.cpu?0:k=='Enter'?1:0;if(P[i]&&!P[i].dead){while(mv(P[i],0,1));lock(i)}return}for(let i=0;i<P.length;i++){if(i&&S.cpu)break;if(k==KM[i][2]||(S.cpu&&k==KM[1][2]))rt(P[i])}},
click(x,y,h){const u=solo?x/2:x%400;if(u>=133&&u<=267&&y<=260)rt(P[S.cpu?0:h])},
update(dt){tm+=dt;for(let i=0;i<P.length;i++){const q=P[i];if(q.dead)continue;q.fl.forEach(f=>f.t-=dt);q.fl=q.fl.filter(f=>f.t>0);
if(i&&S.cpu){if(!q.ap){q.ap=plan(q)||{rot:0,x:q.p.x};if(Math.random()<LV([.35,.2,.08]))q.ap={rot:Math.random()*4|0,x:q.p.x+(Math.random()*9|0)-4};q.ar=0}q.at-=dt;if(q.at<=0){q.at=LV([.4,.26,.16]);if(q.ar<q.ap.rot){rt(q);q.ar++}else if(q.p.x!=q.ap.x&&!q.nf){const d=q.p.x<q.ap.x?1:-1;if(Math.random()<LV([.15,.08,.03]))mv(q,-d,0);else if(!mv(q,d,0))q.nf=1}else if(!q.al){q.al=1;q.at=LV([.7,.45,.28])}else{while(mv(q,0,1));lock(i)}}continue}
const hh=held(i),d=hh[0],sd=hh[1];if(d!=q.hd){q.hd=d;q.ht=0;if(d)mv(q,d,0)}else if(d){q.ht+=dt;if(q.ht>.16){q.ht-=.05;mv(q,d,0)}}
q.tm+=dt;const iv=sd?.045:Math.max(.07,.8-(lvl()-1)*.07);if(q.tm>=iv){q.tm=0;mv(q,0,1)}
if(col(q,q.p.m,q.p.x,q.p.y+1)){q.lt+=dt;if(q.lt>(sd?.05:.35))lock(i)}else q.lt=0}
if(solo&&P[0].dead){finSolo(P[0].sc,'Linien: '+P[0].ln);return}if(P[0].dead||P[1]?.dead){const a=P[0].dead,b=P[1].dead;fin(a&&b?(P[0].sc>=P[1].sc?1:2):a?2:1)}},
draw(){bg('#0a0e1f','#141a38');c.textAlign='center';
for(let i=0;i<P.length;i++){const q=P[i],bx=BXs[i],cc=i?R:B;gl(cc,18);c.strokeStyle=cc;c.lineWidth=3;c.strokeRect(bx-3,BY-3,10*CZ+6,20*CZ+6);ng();c.fillStyle='#05070f';c.fillRect(bx,BY,10*CZ,20*CZ);
c.strokeStyle='#ffffff0d';c.lineWidth=1;c.beginPath();for(let k=1;k<10;k++){c.moveTo(bx+k*CZ,BY);c.lineTo(bx+k*CZ,BY+20*CZ)}for(let k=1;k<20;k++){c.moveTo(bx,BY+k*CZ);c.lineTo(bx+10*CZ,BY+k*CZ)}c.stroke();
const cell=(x,y,v,a)=>{c.globalAlpha=a;rr(x+1,y+1,CZ-2,CZ-2,4,v==8?'#64748b':CO[v-1]);c.fillStyle='#ffffff40';c.fillRect(x+3,y+3,CZ-8,3);c.globalAlpha=1};
for(let k=0;k<200;k++)if(q.g[k])cell(bx+(k%10)*CZ,BY+(k/10|0)*CZ,q.g[k],1);
if(q.p&&!q.dead){let gy=q.p.y;while(!col(q,q.p.m,q.p.x,gy+1))gy++;q.p.m.forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#'){const gx=q.p.x+c0;if(gy+r>=0)cell(bx+gx*CZ,BY+(gy+r)*CZ,q.p.t+1,.22);if(q.p.y+r>=0)cell(bx+gx*CZ,BY+(q.p.y+r)*CZ,q.p.t+1,1)}}))}
q.fl.forEach(f=>{c.fillStyle='rgba(255,255,255,'+Math.min(1,f.t*3)+')';c.fillRect(bx,BY+f.r*CZ,10*CZ,CZ)});
const gx2=i?bx+10*CZ+8:bx-14,gh=Math.min(20,q.inc)*CZ;rr(gx2,BY,8,20*CZ,4,'#0008');if(gh)rr(gx2,BY+20*CZ-gh,8,gh,4,'#ef4444');
const nxp=sq(q.n),nx0=solo?550:i?408:338;c.font='bold 12px system-ui';c.fillStyle='#fff9';c.fillText('NEXT',nx0+28,100);SH[nxp].forEach((row,r)=>row.forEach((v,c0)=>{if(v=='#')rr(nx0+c0*14,110+r*14,13,13,3,CO[nxp])}));
c.font='bold 14px system-ui';c.fillStyle=cc;c.fillText('Linien '+q.ln,nx0+28,200);c.font='bold 16px system-ui';if(!solo)c.fillText(i?n2():n1,bx+100,66);
if(q.dead){c.fillStyle='#000b';c.fillRect(bx,BY,10*CZ,20*CZ);c.font='bold 26px system-ui';c.fillStyle='#fff';c.fillText('Voll!',bx+100,BY+200)}}
if(solo){soloHud(P[0].sc,'Level '+lvl()+' · '+P[0].ln+' Linien');c.fillStyle='#cbd5e1';c.font='15px system-ui';c.fillText('MARATHON',160,180);c.fillText('W / ↑ drehen',160,225);c.fillText('A D / ← → bewegen',160,252);c.fillText('S / ↓ schneller',160,279);c.fillText('Leertaste: fallen',160,306)}else hud(P[0].sc,P[1].sc,'Level '+lvl()+' · 2+ Reihen schicken Müll zum Gegner')}}};
