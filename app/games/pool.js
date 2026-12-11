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
