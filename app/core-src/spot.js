/* ===== Fehlersuche ===== */
const SDW=768,SDH=576;
const sdRnd=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const sdHash=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const sdMk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const sdBad=new Set(),sdSeen=()=>new Set(S.sdn||[]),sdMark=k=>{S.sdn=S.sdn||[];if(!S.sdn.includes(k)){S.sdn.push(k);save()}};
const sdDay=(back=0)=>new Date(Date.now()-back*864e5).toISOString().slice(0,10);
const sdTimeout=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),ms))]);
const sdLoad=url=>sdTimeout(new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>ok(im);im.onerror=()=>no(new Error('img'));im.src=url}),10000);
const sdCover=im=>{const k=sdMk(SDW,SDH),g=k.getContext('2d'),iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.max(SDW/iw,SDH/ih);g.drawImage(im,(SDW-iw*s)/2,(SDH-ih*s)/2,iw*s,ih*s);return k};
const sdJson=url=>sdTimeout(fetch(url,{mode:'cors'}).then(r=>{if(!r.ok){const e=new Error('http'+r.status);e.status=r.status;throw e}return r.json()}),10000);
/* Notfall-Bilder: zufaellige gemalte Landschaften, damit das Spiel auch offline geht */
function sdScene(seed){const r=sdRnd(sdHash(seed)),k=sdMk(SDW,SDH),g=k.getContext('2d'),night=r()<.25,H0=r()*360;
  let gr=g.createLinearGradient(0,0,0,SDH*.7);gr.addColorStop(0,night?'#16204a':`hsl(${195+r()*35},70%,${52+r()*14}%)`);gr.addColorStop(1,night?'#53407d':`hsl(${25+r()*35},85%,${74+r()*10}%)`);g.fillStyle=gr;g.fillRect(0,0,SDW,SDH);
  if(night)for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;g.fillRect(r()*SDW,r()*SDH*.5,1+r()*2,1+r()*2)}
  g.fillStyle=night?'#f5f2d8':'#fff4b8';g.beginPath();g.arc(90+r()*580,70+r()*110,32+r()*24,0,7);g.fill();
  if(!night)for(let i=0;i<5;i++){const x=r()*SDW,y=40+r()*150;g.fillStyle='rgba(255,255,255,.85)';[[0,0,40],[34,6,30],[-32,8,28],[10,-12,26]].forEach(q=>{g.beginPath();g.arc(x+q[0],y+q[1],q[2]*(.7+r()*.5),0,7);g.fill()})}
  for(let L=0;L<3;L++){const base=300+L*50,a1=40+r()*40,f1=.004+r()*.006,p1=r()*9,col=`hsl(${(H0+L*18)%360},${28+L*10}%,${(night?18:40)+L*9}%)`;g.fillStyle=col;g.beginPath();g.moveTo(0,SDH);for(let x=0;x<=SDW;x+=8)g.lineTo(x,base-a1*Math.sin(x*f1+p1)-a1*.4*Math.sin(x*f1*2.3+p1*2));g.lineTo(SDW,SDH);g.fill()}
  const gy=400;g.fillStyle=`hsl(${95+r()*30},${night?22:45}%,${night?20:42}%)`;g.fillRect(0,gy,SDW,SDH-gy);
  if(r()<.6){g.fillStyle=night?'#2c4d86':'#62b6d4';g.beginPath();g.ellipse(180+r()*400,gy+90+r()*40,110+r()*60,26+r()*10,0,0,7);g.fill()}
  for(let i=0;i<4+(r()*3|0);i++){const x=40+r()*680,y=gy-8+r()*100,w=60+r()*30,h=44+r()*24;g.fillStyle=`hsl(${r()*360},45%,${night?32:70}%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${r()*30},50%,${night?22:38}%)`;g.beginPath();g.moveTo(x-6,y);g.lineTo(x+w/2,y-38);g.lineTo(x+w+6,y);g.fill();g.fillStyle=night?'#ffd36b':'#8fd0ee';g.fillRect(x+10,y+12,14,14);g.fillRect(x+w-24,y+12,14,14);g.fillStyle='#5a3b28';g.fillRect(x+w/2-7,y+h-22,14,22)}
  for(let i=0;i<14;i++){const x=20+r()*730,y=gy+10+r()*150,s=.7+r()*.8;g.fillStyle='#5b3a24';g.fillRect(x-4*s,y,8*s,26*s);g.fillStyle=`hsl(${110+r()*40},${night?28:50}%,${night?22:34}%)`;g.beginPath();g.arc(x,y-4*s,24*s,0,7);g.arc(x-14*s,y+6*s,17*s,0,7);g.arc(x+14*s,y+6*s,17*s,0,7);g.fill()}
  for(let i=0;i<40;i++){g.fillStyle=`hsl(${r()*360},85%,65%)`;g.beginPath();g.arc(r()*SDW,gy+20+r()*150,2.5+r()*2,0,7);g.fill()}
  for(let i=0;i<4;i++){const x=r()*SDW,y=60+r()*140;g.strokeStyle=night?'#ddd':'#223';g.lineWidth=2;g.beginPath();g.moveTo(x-8,y);g.quadraticCurveTo(x-4,y-6,x,y);g.quadraticCurveTo(x+4,y-6,x+8,y);g.stroke()}
  return k}
/* Bild holen: Picsum (grosser Pool, taeglich neu gemischt) oder Wikipedia-Bild des Tages (jeden Tag ein neues, rueckwaerts durch das Archiv). Jedes Bild nur einmal. */
async function sdIds(){try{const c=JSON.parse(localStorage.getItem('sd_ids')||'null');if(c&&c.ids&&c.ids.length>200&&Date.now()-c.t<6048e5)return c.ids}catch(e){}
  try{const ids=[];for(let p=1;p<=12;p++){const l=await sdJson(`https://picsum.photos/v2/list?page=${p}&limit=100`);if(!l.length)break;l.forEach(x=>ids.push(String(x.id)))}if(ids.length>200){try{localStorage.setItem('sd_ids',JSON.stringify({t:Date.now(),ids}))}catch(e){}return ids}}catch(e){}
  return Array.from({length:1085},(_,i)=>String(i))}
async function sdPicsum(){const ids=await sdIds(),seen=sdSeen(),rn=sdRnd(sdHash(sdDay())),a=ids.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rn()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  let tries=0;for(const id of a){const key='p'+id;if(seen.has(key)||sdBad.has(key))continue;if(++tries>3)break;try{const im=await sdLoad(`https://picsum.photos/id/${id}/${SDW}/${SDH}`);sdMark(key);return{canvas:sdCover(im),key,src:'Picsum Photos'}}catch(e){sdBad.add(key)}}return null}
async function sdWiki(){const seen=sdSeen();for(let back=0;back<500;back++){const day=sdDay(back),key='w'+day;if(seen.has(key))continue;const[y,m,d]=day.split('-');
    let j;try{j=await sdJson(`https://en.wikipedia.org/api/rest_v1/feed/featured/${y}/${m}/${d}`)}catch(e){if(e.status==404){sdMark(key);continue}return null}
    const t=j&&j.image&&j.image.thumbnail&&j.image.thumbnail.source;sdMark(key);if(!t)continue;
    for(const u of[t.replace(/\/\d+px-/,'/960px-'),t]){try{const im=await sdLoad(u);if((im.naturalWidth||0)<400)continue;return{canvas:sdCover(im),key,src:'Wikipedia / Wikimedia Commons · Bild des Tages '+day}}catch(e){}}}return null}
const sdGen=(()=>{
/* ===== Engine: Licht, Schatten, Tiefe, Textur ===== */
let FL=1,FOG=0,MOOD=0,SHL=.25,SNOW=0;
const cl_=(v,a,b)=>v<a?a:v>b?b:v;
const K=(h,s,l,a=1)=>{if(FOG>0){s*=1-.5*FOG;l+=([82,74,26][MOOD]-l)*.45*FOG}return`hsla(${(((h%360)+360)%360).toFixed(0)},${cl_(s,0,100).toFixed(0)}%,${cl_(l,0,99).toFixed(0)}%,${a})`};
const KC=(c,dl=0,ds=0,a=1)=>K(c[0],c[1]+ds,c[2]+dl,a);
const pick=(rn,a)=>a[Math.floor(rn()*a.length)];
const sph=(g,x,y,r,c,hl=16)=>{const q=g.createRadialGradient(x-.34*r*FL,y-.38*r,r*.06,x,y,r*1.12);q.addColorStop(0,KC(c,hl,-4));q.addColorStop(.55,KC(c));q.addColorStop(1,KC(c,-17,4));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const ell=(g,x,y,a,b,c,rot=0,hl=14)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(1,b/a);sph(g,0,0,a,c,hl);g.restore()};
const box=(g,x,y,w,h,r,c,dl=12,vert=0)=>{const q=vert?g.createLinearGradient(0,y,0,y+h):g.createLinearGradient(FL>0?x:x+w,0,FL>0?x+w:x,0);q.addColorStop(0,KC(c,dl));q.addColorStop(1,KC(c,-dl*1.1));g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const cyl=(g,x,y,w,h,c,r=2)=>{const q=g.createLinearGradient(x,0,x+w,0),a=FL>0?0:1;q.addColorStop(0,KC(c,a?-14:10));q.addColorStop(.45,KC(c,a?-3:4));q.addColorStop(1,KC(c,a?10:-16));g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,p,c,dl=12)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;p.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const q=g.createLinearGradient(FL>0?x0:x1,y0,FL>0?x1:x0,y1);q.addColorStop(0,KC(c,dl));q.addColorStop(1,KC(c,-dl*1.1));g.fillStyle=q;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()};
const flat=(g,p,col)=>{g.fillStyle=col;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()};
const fr=(g,x,y,w,h,col,r=0)=>{g.fillStyle=col;g.beginPath();r?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const fc=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const fe=(g,x,y,a,b,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill()};
const ln=(g,x1,y1,x2,y2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const shad=(g,w,a=.3)=>{const q=g.createRadialGradient(0,0,0,0,0,w);const A=a*[1,.8,.45][MOOD];q.addColorStop(0,`rgba(10,12,30,${A})`);q.addColorStop(.55,`rgba(10,12,30,${A*.55})`);q.addColorStop(1,'rgba(10,12,30,0)');g.save();g.translate(w*SHL*.8*FL,0);g.scale(1+SHL*.5,.24);g.fillStyle=q;g.beginPath();g.arc(0,0,w,0,7);g.fill();g.restore()};
const glow=(g,x,y,r,h,s,l,a=.6)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`hsla(${h},${s}%,${l}%,${a})`);q.addColorStop(1,`hsla(${h},${s}%,${l}%,0)`);g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()};
const blob=(g,P,c,rn,ds=0)=>{let y0=1e9,y1=-1e9;P.forEach(p=>{y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});P.slice().sort((a,b)=>b[1]-a[1]).forEach(p=>{const t=y1>y0?(p[1]-y0)/(y1-y0):.5;sph(g,p[0],p[1],p[2],[c[0]+(rn()-.5)*8,c[1]+ds,c[2]+7-t*12],11)});
  for(let i=0;i<P.length*2;i++){const p=P[i%P.length],a=rn()*6.28,d=rn()*p[2]*.7;fe(g,p[0]+Math.cos(a)*d-3*FL,p[1]+Math.sin(a)*d-p[2]*.25,2.5+rn()*2,1.6+rn()*1.2,KC(c,18,-4,.5),rn()*3)}};
let GRAIN=null;const grain=()=>{if(GRAIN)return GRAIN;const k=document.createElement('canvas');k.width=k.height=192;const x=k.getContext('2d'),d=x.createImageData(192,192);let a=12345;for(let i=0;i<d.data.length;i+=4){a=(Math.imul(a,1664525)+1013904223)>>>0;const v=(a>>>24);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return GRAIN=k};
const post=(g,mood,tn)=>{const W=SDW,H=SDH;
  if(tn){g.save();g.globalCompositeOperation=tn[0];g.fillStyle=tn[1];g.fillRect(0,0,W,H);g.restore()}
  const v=g.createRadialGradient(W/2,H*.5,H*.38,W/2,H*.5,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(8,6,20,.34)');g.fillStyle=v;g.fillRect(0,0,W,H);
  g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.05;g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,W,H);g.restore()};
const Star=(g,x,y,R,r,n,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r:R;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()};

/* ===== Objekte 1: Natur & Gebäude ===== */
const T_={};
const GR=[88,98,108,118,128,138,148];
const WOOD=[28,38,30];
Object.assign(T_,{
tree:{n:'Baum',mods:'remove recolor scale move variant detail',pal:[98,108,116,124,132,142,100,26,44],vn:3,det:'Äpfel',r:46,cy:66,
 d(g,o,rn){const au=o.h<60,c=[o.h,au?72:44,au?50:34];shad(g,32);
  cyl(g,-5,-46,10,46,WOOD,2);ln(g,0,-34,-11,-52,3.5,KC(WOOD));ln(g,0,-30,10,-50,3.5,KC(WOOD));
  fe(g,0,-1,10,3,KC(WOOD,-6));const P=[];
  if(o.v==0)for(let i=0;i<10;i++){const a=rn()*6.28,d=Math.sqrt(rn());P.push([Math.cos(a)*d*28,-74+Math.sin(a)*d*22,15+rn()*8])}
  else if(o.v==1)for(let i=0;i<10;i++)P.push([(rn()-.5)*22,-48-i*8.4+rn()*4,11+rn()*5]);
  else for(let i=0;i<12;i++){const a=rn()*6.28,d=Math.sqrt(rn());P.push([Math.cos(a)*d*40,-64+Math.sin(a)*d*15,14+rn()*7])}
  blob(g,P,c,rn);
  if(o.dt)for(let i=0;i<6;i++){const p=P[(i*2+1)%P.length],a=rn()*6.28,d=rn()*p[2]*.6;sph(g,p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d+3,3.2,[o.h<60?20:2,78,50],14)}}},
pine:{n:'Tanne',mods:'remove recolor scale move flip count',pal:[96,126,150,168,186],cn:'Etagen',nr:[3,5],r:36,cy:52,
 d(g,o,rn){const c=[o.h,SNOW?42:46,SNOW?30:26];shad(g,26);cyl(g,-4,-16,8,16,WOOD);
  for(let i=0;i<o.n;i++){const y=-10-i*24,w=36-i*(17/o.n),h=40,J=[];for(let j=0;j<=8;j++)J.push([w*(j/4-1),y+(j%2?-5:3)]);
   const apex=[0,y-h];flat(g,[apex,...J.slice(0,5)],KC(c,8-i*2));flat(g,[apex,...J.slice(4)],KC(c,-9-i*2));
   if(SNOW){g.fillStyle=`hsla(210,35%,${FOG?90:96}%,1)`;g.beginPath();g.moveTo(0,y-h);g.lineTo(w*.62,y-h*.38);for(let j=5;j>=-5;j--)g.lineTo(j/5*w*.6,y-h*.38+(Math.abs(j)%2?5:1));g.lineTo(-w*.62,y-h*.38);g.closePath();g.fill();fe(g,-w*.2,y-h*.5,w*.2,3,'rgba(255,255,255,.7)')}
   ln(g,-w*.55,y-6,-w*.25,y-h*.42,1.4,KC(c,-10,0,.5))}}},
bush:{n:'Busch',mods:'remove recolor scale move flip detail',pal:[100,112,124,136,148],det:'Beeren',r:26,cy:14,ok:(o,m)=>(m!='detail'&&m!='recolor')||!SNOW,
 d(g,o,rn){shad(g,26);const c=[o.h,SNOW?10:46,SNOW?78:32];const P=[[-14,-12,12],[14,-11,12],[0,-18,15],[-5,-8,12],[8,-7,11]];blob(g,P,c,rn);
  if(o.dt&&!SNOW)for(let i=0;i<7;i++){const p=P[i%5],a=rn()*6.28,d=rn()*p[2]*.7;sph(g,p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d,2.6,[350,70,48],14)}}},
flower:{n:'Blume',mods:'remove recolor accent scale move variant count',pal:[0,330,48,280,20,350,195],pal2:[48,52,320],acc:'Blütenmitte',vn:2,cn:'Blütenblätter',nr:[5,8],r:17,cy:22,ok:(o,m)=>(m!='count'&&m!='accent')||o.v==0,
 d(g,o,rn){const sw=(rn()-.5)*5;ln(g,0,0,sw,-26,2.6,KC([118,45,34]));fe(g,sw*.5+6,-11,7,2.8,KC([118,45,38]),-.6);
  if(o.v==0){for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.3;g.save();g.translate(sw,-30);g.rotate(a);fe(g,0,-7,3.6,7,KC([o.h,70,68]));fe(g,-.8,-8,1.5,4,KC([o.h,60,82],0,0,.6));g.restore()}sph(g,sw,-30,4.6,[o.h2,90,56],10)}
  else{g.save();g.translate(sw,-30);poly(g,[[-7,-6],[7,-6],[5,6],[0,9],[-5,6]],[o.h,70,56],14);flat(g,[[-7,-6],[-3,-13],[0,-6],[3,-13],[7,-6]],KC([o.h,66,62]));g.restore()}}},
mush:{n:'Pilz',mods:'remove recolor scale move variant count',pal:[4,14,24],vn:2,cn:'Punkte',nr:[2,5],r:16,cy:14,ok:(o,m)=>m!='count'||o.v==0,
 d(g,o,rn){shad(g,14);cyl(g,-4,-15,8,15,[40,28,88],3);const c=o.v==0?[o.h,72,46]:[28,42,42];g.save();g.beginPath();g.ellipse(0,-15,16,11,0,Math.PI,0);g.clip();ell(g,0,-15,16,11,c);g.restore();
  fr(g,-16,-16,32,3,KC([40,28,84]),1.5);if(o.v==0)for(let i=0;i<o.n;i++)fe(g,-9+i*(18/Math.max(1,o.n-1)),-19-(i%2)*3,2.6,2,'rgba(255,255,255,.92)')}},
rock:{n:'Stein',mods:'remove scale move detail',det:'Moos',vn:0,r:24,cy:12,ok:(o,m)=>m!='detail'||!SNOW,
 d(g,o,rn){shad(g,24);const c=SNOW?[210,14,82]:[215,8,60];poly(g,[[-22,0],[-18,-13],[-8,-22],[6,-23],[18,-15],[23,-3],[18,0]],c,16);flat(g,[[6,-23],[18,-15],[23,-3],[18,0],[8,-2],[10,-12]],KC(c,-14,0,.55));ln(g,-8,-14,-2,-7,1.2,KC(c,-18,0,.5));
  if(SNOW){fe(g,-4,-21,13,4,'rgba(255,255,255,.95)',-.1)}if(o.dt&&!SNOW){fe(g,-8,-18,9,3.2,KC([100,46,40],0,0,.95),-.3);fe(g,-12,-12,4,2,KC([100,46,46]))}}},
cloud:{n:'Wolke',sky:1,z:1,mods:'remove scale move flip variant count',vn:3,cn:'Wolkenberge',nr:[3,5],r:54,cy:0,
 d(g,o,rn){const c=MOOD==0?[212,22,98]:MOOD==1?[14,62,88]:[230,26,48],n=o.n;
  fe(g,0,8,50,8,KC(c,-10,3,.4));const P=[];for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5,rad=[15,21,25,19,14][(i+o.v)%5]+(o.v==2?5:0);P.push([-40+t*80,-Math.sin(t*3.14)*(o.v==2?19:10)+(o.v==1?(i%2)*7:0)+4,rad]);if(i%2==0)P.push([-40+t*80+(i-1)*3,8,rad*.62])}
  P.sort((a,b)=>b[1]-a[1]).forEach(p=>{const q=g.createRadialGradient(p[0]-p[2]*.25,p[1]-p[2]*.5,p[2]*.05,p[0],p[1],p[2]*1.1);q.addColorStop(0,KC(c,2));q.addColorStop(.7,KC(c,-2,1));q.addColorStop(1,KC(c,-9,4));g.fillStyle=q;g.beginPath();g.arc(p[0],p[1],p[2],0,7);g.fill()})}},
bird:{n:'Vogel',sky:1,z:3,mods:'remove scale move variant tilt',vn:3,r:18,cy:0,
 d(g,o,rn){g.strokeStyle=MOOD==2?'#0a0f26':'#2a3350';g.lineWidth=2.6;g.lineCap='round';g.lineJoin='round';const u=[[-4,-10],[-9,-2],[-8,5]][o.v];g.beginPath();g.moveTo(-17,u[1]+3);g.quadraticCurveTo(-9,u[0],0,0);g.quadraticCurveTo(9,u[0],17,u[1]+3);g.stroke();fe(g,0,1,3.4,2.4,g.strokeStyle)}},
balloon:{n:'Heißluftballon',sky:1,mods:'remove recolor accent scale move variant count',pal:[0,200,28,330,270],pal2:[48,200,120,0],acc:'Streifen',vn:2,cn:'Streifen',nr:[4,7],r:36,cy:50,
 d(g,o,rn){ln(g,-13,-9,-8,3,1.4,'#4a3a2c');ln(g,13,-9,8,3,1.4,'#4a3a2c');box(g,-9,2,18,12,2,[28,48,36],8,1);
  g.save();g.beginPath();const R=o.v==0?[28,34]:[24,40];g.ellipse(0,-46,R[0],R[1],0,0,7);g.clip();const n=o.n,w=R[0]*2/n;for(let i=0;i<n;i++)fr(g,-R[0]+i*w,-90,w+.6,100,i%2?KC([o.h2,72,60]):KC([o.h,72,52]));
  const q=g.createRadialGradient(-R[0]*.4*FL,-60,4,0,-46,R[1]*1.1);q.addColorStop(0,'rgba(255,255,255,.4)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(10,10,40,.34)');g.fillStyle=q;g.fillRect(-40,-96,80,100);g.restore();
  flat(g,[[-9,-12],[9,-12],[7,-8],[-7,-8]],KC([28,40,30]))}},
sun:{n:'Sonne',sky:1,z:0,mods:'remove scale move count',cn:'Strahlen',nr:[10,14],r:46,cy:0,
 d(g,o,rn){const h=[48,22,48][MOOD];glow(g,0,0,120,h,100,60,.34);glow(g,0,0,64,h,100,70,.5);for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.2;g.save();g.rotate(a);flat(g,[[0,-30],[-4,-47],[4,-47]],`hsla(${h},100%,64%,.95)`);g.restore()}
  const q=g.createRadialGradient(-6,-7,2,0,0,30);q.addColorStop(0,`hsl(${h+6},100%,88%)`);q.addColorStop(.6,`hsl(${h},100%,64%)`);q.addColorStop(1,`hsl(${h-6},96%,54%)`);g.fillStyle=q;g.beginPath();g.arc(0,0,29,0,7);g.fill()}},
moon:{n:'Mond',sky:1,z:0,mods:'remove scale move variant',vn:3,r:38,cy:0,
 d(g,o,rn){glow(g,0,0,100,50,40,80,.3);g.save();g.beginPath();g.arc(0,0,30,0,7);g.clip();if(o.v<2){g.beginPath();g.rect(-60,-60,120,120);const ic=o.v==0?[15,-4,27]:[34,0,34];g.arc(ic[0],ic[1],ic[2],0,7);g.clip('evenodd')}
  sph(g,0,0,30,[50,30,90],10);for(const q of[[-9,-6,5],[6,8,4],[-4,12,3],[12,-10,3.4]])fc(g,q[0],q[1],q[2],'rgba(120,110,80,.22)');g.restore()}},
house:{n:'Haus',mods:'remove recolor accent scale move flip variant detail count lit',pal:[18,30,42,50,196,340,100,158],pal2:[8,12,350,210,24,200],acc:'Dach',vn:3,det:'Schornstein',cn:'Fenster',nr:[1,3],r:54,cy:46,
 d(g,o,rn){shad(g,56);const wc=[o.h,o.h==196?30:38,SNOW?84:80],rc=[o.h2,48,SNOW?44:40];box(g,-34,-46,68,46,2,wc,8);
  fr(g,-34,-3,68,3,KC(wc,-20,0,.55));
  const win=(x,y,w,h)=>{box(g,x-1.6,y-1.6,w+3.2,h+3.2,2,[40,20,94],4);const q=g.createLinearGradient(0,y,0,y+h);if(o.lit){q.addColorStop(0,'hsl(46,100%,78%)');q.addColorStop(1,'hsl(36,96%,62%)')}else{q.addColorStop(0,KC([208,60,76]));q.addColorStop(1,KC([212,50,52]))}g.fillStyle=q;g.fillRect(x,y,w,h);
    if(!o.lit)flat(g,[[x,y+h*.62],[x+w*.55,y],[x+w,y],[x,y+h]],'rgba(255,255,255,.24)');fr(g,x+w/2-.8,y,1.6,h,KC([40,20,94]));fr(g,x,y+h/2-.8,w,1.6,KC([40,20,94]));fr(g,x-3,y+h+1.4,w+6,2.6,KC([40,16,86]),1);if(o.lit)glow(g,x+w/2,y+h/2,26,44,100,60,.3)};
  const rf=o.v==0?[[-46,-46],[0,-90],[46,-46]]:o.v==1?[[-46,-46],[-26,-82],[26,-82],[46,-46]]:[[-40,-46],[0,-88],[40,-46]];
  if(o.v==2){flat(g,[[-34,-46],[0,-84],[34,-46]],KC(wc,2))}
  poly(g,rf,rc,10);
  g.save();g.beginPath();rf.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.clip();for(let y=-84;y<-46;y+=5)fr(g,-50,y,100,1,'rgba(0,0,0,.13)');
  if(SNOW){g.fillStyle='hsl(208,40%,95%)';g.beginPath();const t=o.v==1?-82:o.v==0?-90:-88;g.moveTo(rf[0][0]+3,-47);g.lineTo(rf[1][0],t+2);if(o.v==1)g.lineTo(rf[2][0],t+2);g.lineTo(rf[rf.length-1][0]-3,-47);for(let x=40;x>=-40;x-=8)g.lineTo(x,-52+((x/8)&1?4:0));g.fill()}g.restore();
  if(o.v==2)fc(g,0,-62,6.5,KC([40,20,94])),fc(g,0,-62,4.6,o.lit?'hsl(44,100%,70%)':KC([208,56,66]));
  if(o.dt){const x=16,yr=o.v==0?-70:o.v==1?-82:-64;box(g,x,yr-14,9,22,1,[10,40,44],10);fr(g,x-2,yr-17,13,4,KC([10,10,60]),1);if(!SNOW)for(let i=0;i<3;i++)fc(g,x+6+i*6,yr-26-i*11,5+i*2.2,`rgba(235,235,240,${.5-i*.14})`)}
  const n=o.n;box(g,-8,-27,16,27,2,[o.h2+20,42,38],10);fc(g,4,-14,1.3,'#e8d9a0');fr(g,-11,-1,22,3,KC([30,10,62]),1);
  if(n==1)win(14,-36,14,16);else{win(-28,-36,14,16);win(14,-36,14,16)}if(n==3&&o.v!=2)win(-6.5,-66,13,14)}},
barn:{n:'Scheune',mods:'remove recolor accent scale move detail',pal:[2,8,354,20,30],pal2:[215,28,100],acc:'Dach',det:'Wetterfahne',r:58,cy:42,
 d(g,o,rn){shad(g,58);const wc=[o.h,58,SNOW?40:40],tr=[40,20,92];const body=[[-42,0],[-42,-52],[-32,-78],[0,-92],[32,-78],[42,-52],[42,0]];poly(g,body,wc,10);
  g.save();g.beginPath();body.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.clip();for(let x=-42;x<42;x+=6)fr(g,x,-96,.9,100,'rgba(0,0,0,.14)');g.restore();
  g.strokeStyle=KC([o.h2,34,SNOW?70:40]);g.lineWidth=5.5;g.lineJoin='round';g.beginPath();body.slice(1,6).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  if(SNOW){g.strokeStyle='hsl(208,40%,95%)';g.lineWidth=5;g.beginPath();body.slice(1,6).forEach((p,i)=>i?g.lineTo(p[0],p[1]-3):g.moveTo(p[0],p[1]-3));g.stroke()}
  g.strokeStyle=KC(tr);g.lineWidth=2.6;g.strokeRect(-17,-38,34,38);ln(g,-17,-38,0,0,2.2,KC(tr));ln(g,0,-38,17,0,2.2,KC(tr));ln(g,17,-38,0,0,2.2,KC(tr));ln(g,0,-38,-17,0,2.2,KC(tr));fr(g,-1,-38,2,38,KC(tr));
  box(g,-9,-70,18,16,1,[0,0,16],4);g.strokeStyle=KC(tr);g.lineWidth=2.2;g.strokeRect(-9,-70,18,16);ln(g,-9,-70,9,-54,1.6,KC(tr));
  if(o.dt){ln(g,0,-93,0,-112,2,'#3a3a40');flat(g,[[-8,-106],[8,-106],[11,-109],[8,-112],[-8,-112]],'#2f3238');fc(g,0,-100,3.5,'#2f3238')}}},
silo:{n:'Silo',mods:'remove recolor accent scale move count detail',pal:[210,200,35,100],pal2:[0,215,40],acc:'Kuppel',cn:'Ringe',nr:[3,5],det:'Leiter',r:34,cy:54,
 d(g,o,rn){shad(g,26);const c=[o.h,o.h<100?30:10,70];cyl(g,-20,-92,40,92,c,3);
  for(let i=1;i<=o.n;i++)fr(g,-20,-i*(88/(o.n+1))-4,40,2.2,'rgba(0,0,0,.16)');
  g.save();g.beginPath();g.ellipse(0,-92,20,15,0,Math.PI,0);g.clip();ell(g,0,-92,20,15,[o.h2,50,46]);g.restore();fr(g,-21,-94,42,4,KC([o.h2,30,38]),2);
  if(o.dt){const x=-FL*0+13;fr(g,x,-86,3.6,86,'rgba(60,60,70,.8)');for(let y=-82;y<0;y+=9)fr(g,x-1.5,y,7,1.4,'rgba(60,60,70,.8)')}}},
windmill:{n:'Windmühle',mods:'remove recolor accent scale move variant count',pal:[38,48,208,18],pal2:[4,200,28],acc:'Dach',vn:4,cn:'Flügel',nr:[3,5],r:56,cy:66,
 d(g,o,rn){shad(g,26);const wc=[o.h,24,84];poly(g,[[-20,0],[20,0],[11,-74],[-11,-74]],wc,10);for(let y=-12;y>-74;y-=11)ln(g,-17+(74+y)*.1,y,17-(74+y)*.1,y,.9,'rgba(0,0,0,.1)');
  box(g,-6,-24,12,24,5,[28,40,34],8);box(g,-3,-54,6,10,3,[208,60,70],6);
  g.save();g.beginPath();g.ellipse(0,-74,14,8,0,Math.PI,0);g.lineTo(14,-74);g.closePath();g.restore();poly(g,[[-15,-74],[15,-74],[0,-92]],[o.h2,50,40],10);
  g.save();g.translate(0,-80);g.rotate(.25+o.v*.45);const w=42;for(let i=0;i<o.n;i++){g.save();g.rotate(i/o.n*6.283);ln(g,0,0,0,-w-4,2.4,KC(WOOD,-8));box(g,3,-w-2,12,w-6,1,[40,30,92],6);g.strokeStyle=KC(WOOD,-8);g.lineWidth=1;for(let y=-w;y<-8;y+=7)ln(g,3,y,15,y,.9,KC(WOOD,-8));ln(g,9,-w-2,9,-10,.9,KC(WOOD,-8));g.restore()}sph(g,0,0,5,[28,40,30]);g.restore()}},
fence:{n:'Zaun',mods:'remove recolor scale move variant count',pal:[32,36,208,96,10],vn:2,cn:'Pfosten',nr:[4,7],r:60,cy:12,re:o=>({rr:(o.n-1)*6+16}),
 d(g,o,rn){const n=o.n,sp=12,w=(n-1)*sp,c=[o.h,o.h==32||o.h==36?38:30,o.h==32||o.h==36?52:64];shad(g,w/2+10,.2);
  for(let i=0;i<n;i++){const x=-w/2+i*sp,top=o.v==0?[[x-3.5,-22],[x,-27],[x+3.5,-22]]:[[x-3.5,-24],[x+3.5,-24]];poly(g,[[x-3.5,0],...top,[x+3.5,0]],c,10)}
  fr(g,-w/2-4,-16,w+8,3.2,KC(c,4));fr(g,-w/2-4,-7,w+8,3.2,KC(c,4));fr(g,-w/2-4,-13,w+8,1,'rgba(0,0,0,.18)')}}
});

/* ===== Objekte 2: Tiere, Fahrzeuge, Stadt, Strand ===== */
const SK_=[[28,48,76],[24,44,66],[22,38,52],[30,54,86]];
const spotC=h=>h==0?[0,0,14]:[h,48,32];
Object.assign(T_,{
cow:{n:'Kuh',mods:'remove accent scale move flip variant detail count',pal:[40],pal2:[0,28,38],acc:'Flecken',vn:2,det:'Glocke',cn:'Flecken',nr:[2,5],r:40,cy:26,
 d(g,o,rn){shad(g,38);const w=[40,10,96],sp=spotC(o.h2),gz=o.v==1;
  for(const x of[-22,-12,10,20])cyl(g,x-3,-16,6,16,[40,8,86],2);for(const x of[-22,-12,10,20])fr(g,x-3.2,-3,6.4,3,'#2a2a30',1);
  g.save();g.beginPath();g.roundRect(-30,-52,58,32,12);g.clip();box(g,-30,-52,58,32,12,w,7,1);for(let i=0;i<o.n;i++){const px=-22+i*(40/Math.max(1,o.n-1))+(rn()-.5)*5,py=-42+(rn()-.5)*14;fe(g,px,py,7+rn()*3,5.5+rn()*2,KC(sp),rn()*3)}
  const q=g.createLinearGradient(0,-52,0,-20);q.addColorStop(.5,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(30,20,40,.22)');g.fillStyle=q;g.fillRect(-32,-54,62,36);g.restore();
  fe(g,-4,-21,6,5,KC([350,50,80]));ln(g,-30,-46,-36,-30,2.8,KC([40,10,80]));fe(g,-37,-28,3,5,KC(sp));
  const hx=gz?32:34,hy=gz?-32:-52;g.save();g.translate(hx,hy);g.rotate(gz?.7:-.15);box(g,-2,-9,20,18,7,w,8,1);fe(g,17,3,5.5,6,KC([350,48,80]));fc(g,17,1,1,'#7a4a52');fc(g,12,-4,1.7,'#1a1a1a');fe(g,3,-6,3,6,KC(sp),.8);fe(g,-1,-10,5,2.4,KC([40,10,92]),.6);ln(g,2,-10,0,-16,1.8,'#e8dcc0');g.restore();
  if(o.dt){const bx=gz?26:28,by=gz?-26:-40;ln(g,bx-4,by-1,bx+3,by+3,2.4,'#5a3a28');sph(g,bx+1,by+6,3.6,[46,80,52],14)}}},
sheep:{n:'Schaf',mods:'remove accent scale move flip variant',pal:[40],pal2:[28,0,350],acc:'Gesicht',vn:2,r:28,cy:20,
 d(g,o,rn){shad(g,26);const dk=[o.h2,o.h2?38:0,o.h2?22:16];for(const x of[-10,-3,8,14])ln(g,x,-9,x,0,2.8,KC(dk));
  const P=[[-16,-24,10],[-6,-28,11],[6,-28,11],[16,-24,10],[-12,-17,9],[0,-17,10],[12,-17,9],[-6,-22,10],[6,-22,10]];blob(g,P,[40,12,92],rn,-4);
  const gz=o.v==1,hx=gz?26:24,hy=gz?-12:-26;g.save();g.translate(hx,hy);g.rotate(gz?.9:0);ell(g,0,0,7,8.5,dk,0,10);fe(g,-2,-6,4,2.4,KC([40,12,90]));fe(g,-6,-3,6,2.4,KC(dk,-4),-.5);fc(g,3,-2,1.2,'#e8e8e8');g.restore()}},
tractor:{n:'Traktor',mods:'remove recolor accent scale move flip detail',pal:[118,2,206,48],pal2:[48,208,0],acc:'Felgen',det:'Auspuff',r:46,cy:30,
 d(g,o,rn){shad(g,44);const c=[o.h,70,46],rim=[o.h2,o.h2==0?0:80,o.h2==0?85:52];
  box(g,-18,-32,40,15,3,c,10,1);box(g,-8,-58,26,30,4,c,10);g.fillStyle='rgba(180,220,245,.9)';g.beginPath();g.roundRect(-5,-54,20,20,2);g.fill();flat(g,[[-5,-34],[1,-54],[7,-54],[-1,-34]],'rgba(255,255,255,.4)');fr(g,-10,-61,30,4,KC(c,-14),2);
  fr(g,20,-28,8,6,KC([0,0,30]),1);fr(g,26,-30,4,10,'#e8e8e8',1);
  if(o.dt){fr(g,10,-46,3.4,20,'#4a4a52',1);if(!SNOW)for(let i=0;i<3;i++)fc(g,12+i*3,-50-i*9,3+i*1.8,`rgba(90,90,100,${.45-i*.12})`)}
  const wh=(x,y,r)=>{sph(g,x,y,r,[0,0,16],6);fc(g,x,y,r*.55,KC([0,0,34]));sph(g,x,y,r*.42,rim,12);for(let i=0;i<10;i++){const a=i/10*6.283;fc(g,x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86,1.2,'rgba(255,255,255,.14)')}};wh(-14,-18,18);wh(24,-12,11)}},
hay:{n:'Heuballen',mods:'remove scale move variant',vn:2,r:26,cy:15,
 d(g,o,rn){shad(g,26);const c=[44,60,62];if(o.v==0){ell(g,0,-14,16,15,c,0,14);g.save();g.beginPath();g.arc(0,-14,15,0,7);g.clip();for(let i=1;i<5;i++){g.strokeStyle='rgba(120,80,20,.28)';g.lineWidth=1.2;g.beginPath();g.arc(0,-14,i*3.3,0,7);g.stroke()}g.restore()}
  else{box(g,-22,-22,44,22,2,c,10,1);for(let x=-14;x<=14;x+=14)fr(g,x-1,-22,2.2,22,'rgba(60,40,20,.55)');for(let i=0;i<9;i++)ln(g,-20+i*5,-21,-17+i*5,-1,.8,'rgba(150,100,20,.35)')}}},
car:{n:'Auto',mods:'remove recolor accent scale move flip variant detail lit',pal:[0,24,48,100,200,214,270,330,170],pal2:[48,0,210],acc:'Streifen',vn:3,det:'Dachträger',vl:'hat eine andere Karosserie',r:46,cy:20,
 d(g,o,rn){shad(g,44);const c=[o.h,72,48],gl=q=>{const l=g.createLinearGradient(0,-48,0,-26);l.addColorStop(0,'hsl(205,50%,78%)');l.addColorStop(1,'hsl(212,46%,48%)');g.fillStyle=l;return q};
  const cab=o.v==0?[[-24,-28],[-16,-44],[14,-44],[26,-28]]:o.v==1?[[-30,-28],[-26,-45],[14,-45],[28,-28]]:[[-36,-28],[-34,-50],[22,-50],[30,-28]];
  box(g,-40,-30,80,18,7,c,12,1);poly(g,cab,c,10);
  const wi=cab.map((p,i)=>[p[0]+(i<2?(i?2:3):(i==2?-2:-3)),p[1]+(i==0||i==3?-2:3)]);gl();g.beginPath();wi.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();flat(g,[[wi[0][0]+4,wi[0][1]],[wi[1][0],wi[1][1]],[wi[1][0]+8,wi[1][1]],[wi[0][0]+12,wi[0][1]]],'rgba(255,255,255,.3)');fr(g,-3,-46,2.4,19,KC(c,-12));
  if(o.h2!=undefined)fr(g,-38,-23,76,3.2,KC([o.h2,o.h2?80:0,o.h2?56:92]),1.5);
  fr(g,-40,-14,80,3,'rgba(0,0,0,.22)');fr(g,36,-26,5,5,KC([50,100,82]),1.5);fr(g,-41,-26,4,6,KC([0,90,48]),1.5);
  if(o.lit){glow(g,40,-24,26,50,100,70,.5)}
  if(o.dt){ln(g,-14,cab[1][1]-2,12,cab[1][1]-2,1.8,'#33363c');ln(g,-10,cab[1][1]-2,-10,cab[1][1]+1,1.4,'#33363c');ln(g,8,cab[1][1]-2,8,cab[1][1]+1,1.4,'#33363c')}
  for(const x of[-24,24]){fc(g,x,-10,10,'#1a1b20');sph(g,x,-10,6,[210,8,70],10);fc(g,x,-10,2,'#444')}}},
build:{n:'Hochhaus',mods:'remove recolor accent scale move count detail variant lit',pal:[18,28,200,210,350,96,40,260],pal2:[0,210,28,96,48],acc:'Markise',cn:'Stockwerke',nr:[3,7],det:'Antenne',vn:2,vl:'hat ein anderes Dach',
 mk:(o,rn)=>({w:54+Math.floor(rn()*30)}),re:o=>({rr:Math.max(34,(o.n*24+28)/2),cyy:(o.n*24+22)/2}),r:40,cy:0,
 d(g,o,rn){const n=o.n,w=o.w,hh=n*24+22,c=[o.h,26,SNOW?78:58];box(g,-w/2,-hh,w,hh,2,c,9);const q=g.createLinearGradient(0,-hh,0,0);q.addColorStop(0,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=q;g.fillRect(-w/2,-hh,w,hh);
  fr(g,-w/2-2,-hh-5,w+4,6,KC(c,-10),1);if(o.v==1)poly(g,[[-w/2-2,-hh-5],[-w/2+8,-hh-14],[w/2-8,-hh-14],[w/2+2,-hh-5]],[c[0],18,40],8);
  if(o.dt){ln(g,w/4,-hh-(o.v?14:5),w/4,-hh-34,2,'#555a62');fc(g,w/4,-hh-35,2.4,MOOD?'#ff5050':'#a33')}
  const cols=Math.floor((w-10)/16),hs_=sdHash(o.sd);for(let r=0;r<n;r++)for(let k=0;k<cols;k++){const x=-w/2+8+k*16,y=-hh+9+r*24,on=o.lit&&((hs_>>((r*5+k*3)%20))&3)>0;fr(g,x-1.5,y-1.5,13,17,KC([40,16,92]),1.5);const l=g.createLinearGradient(0,y,0,y+14);if(on){l.addColorStop(0,'hsl(48,100%,76%)');l.addColorStop(1,'hsl(38,96%,60%)')}else{l.addColorStop(0,KC([206,56,78]));l.addColorStop(1,KC([212,48,50]))}g.fillStyle=l;g.fillRect(x,y,10,14);if(!on)flat(g,[[x,y+9],[x+6,y],[x+10,y],[x,y+14]],'rgba(255,255,255,.2)');if(on)glow(g,x+5,y+7,16,44,100,60,.25)}
  box(g,-w/2,-14,w,14,0,[o.h,18,38],6);fr(g,-6,-14,12,14,KC([210,20,28]),1);const aw=[o.h2,o.h2==0?0:70,o.h2==0?92:52];for(let i=0;i<6;i++)fr(g,-w/2+i*(w/6),-20,w/6+.3,6,i%2?KC([0,0,96]):KC(aw));fr(g,-w/2-1,-15,w+2,2,'rgba(0,0,0,.2)')}},
lamp:{n:'Laterne',mods:'remove accent scale move variant lit',pal:[210],pal2:[220,160,30],acc:'Mast',vn:2,r:32,cy:56,litl:['Licht aus','Licht an'],
 d(g,o,rn){shad(g,10,.2);const c=[o.h2,18,22];cyl(g,-2.2,-100,4.4,100,c,2);fr(g,-5,-6,10,6,KC(c),2);ln(g,0,-98,9,-104,3,KC(c));
  const on=o.lit&&MOOD>0||o.lit&&o.lit==2;const hx=9,hy=-106;if(o.v==0){sph(g,hx,hy,7.5,on?[48,100,78]:[44,40,86],on?20:8);}else{box(g,hx-6,hy-8,12,16,2,on?[48,100,76]:[44,30,82],8,1);poly(g,[[hx-8,hy-8],[hx+8,hy-8],[hx,hy-15]],c,6)}
  if(o.lit)glow(g,hx,hy,MOOD?46:20,48,100,66,MOOD?.55:.2)}},
person:{n:'Person',mods:'remove recolor accent scale move flip variant detail',pal:[0,24,48,120,200,280,330],pal2:[215,30,200,260],acc:'Hose',vn:3,det:'Mütze',vl:'hat eine andere Haltung',r:22,cy:32,
 d(g,o,rn){shad(g,14);const sk=pick(rn,SK_),hair=pick(rn,[[28,50,20],[40,60,36],[10,40,18],[48,80,60]]),pa=[o.h2,46,34],tp=[o.h,66,52];
  const w=o.v==1?5:0;cyl(g,-6+w*-.4,-22,5.4,22,pa,2);cyl(g,.8+w*.4,-22,5.4,22,pa,2);fr(g,-7-w*.4,-2,7,3,'#2a2a30',1);fr(g,.5+w*.4,-2,7,3,'#2a2a30',1);
  box(g,-9,-46,18,28,6,tp,10,1);if(o.v==2){ln(g,7,-42,14,-56,3.6,KC(sk));fc(g,14.5,-57,2.6,KC(sk))}else ln(g,8,-42,10,-26,3.6,KC(sk));ln(g,-8,-42,-10,-26,3.6,KC(sk));
  sph(g,0,-55,8,sk,12);flat(g,[[-8.5,-55],[-7,-62],[0,-65],[7,-62],[8.5,-55],[6,-58],[-6,-58]],KC(hair));fc(g,3,-55,1,'#222');
  if(o.dt){g.fillStyle=KC([o.h2+90,60,48]);g.beginPath();g.ellipse(0,-61,8.6,5.4,0,Math.PI,0);g.fill();fr(g,-9,-62,14,2.4,KC([o.h2+90,60,38]),1)}}},
traffic:{n:'Ampel',mods:'remove scale move variant',vn:3,vl:'zeigt eine andere Farbe',r:26,cy:44,
 d(g,o,rn){shad(g,8,.2);cyl(g,-2,-80,4,80,[210,10,26],1);box(g,-8,-100,16,36,3,[210,8,18],6);const C=['hsl(0,90%,52%)','hsl(48,100%,56%)','hsl(130,70%,46%)'];for(let i=0;i<3;i++){const on=i==o.v;fc(g,0,-92+i*11,4.2,on?C[i]:'rgba(40,40,46,1)');if(on)glow(g,0,-92+i*11,22,[0,48,130][i],100,60,.6)}}},
bench:{n:'Bank',mods:'remove recolor accent scale move',pal:[28,30,100,210],pal2:[210,0],acc:'Gestell',r:34,cy:14,
 d(g,o,rn){shad(g,32,.22);const c=[o.h,40,50];for(const x of[-26,24]){fr(g,x,-14,3.4,14,KC([o.h2,10,26]),1);fr(g,x-2,-22,3,10,KC([o.h2,10,26]),1)}for(let i=0;i<3;i++)box(g,-30,-18-i*0,60,4,1.5,c,8,1);g.save();for(let i=0;i<3;i++)box(g,-30,-18+i*0,60,0,0,c,0);g.restore();for(let i=0;i<3;i++)box(g,-30,-18,60,4,1.5,c,8,1);box(g,-30,-30,60,4,1.5,c,8,1);box(g,-30,-24,60,4,1.5,c,8,1)}},
bus:{n:'Bus',mods:'remove recolor accent scale move flip count lit',pal:[0,48,210,130,24],pal2:[0,210,48],acc:'Streifen',cn:'Fenster',nr:[3,5],r:66,cy:30,
 d(g,o,rn){shad(g,64);const c=[o.h,70,50];box(g,-62,-54,124,46,7,c,11,1);fr(g,-62,-26,124,5,KC([o.h2,o.h2?78:0,o.h2?58:90]),0);fr(g,-62,-18,124,2.4,'rgba(0,0,0,.2)');
  const n=o.n,ww=(100)/n;for(let i=0;i<n;i++){const x=-52+i*ww,l=g.createLinearGradient(0,-48,0,-30);if(o.lit){l.addColorStop(0,'hsl(48,100%,74%)');l.addColorStop(1,'hsl(40,96%,58%)')}else{l.addColorStop(0,'hsl(205,50%,80%)');l.addColorStop(1,'hsl(212,46%,50%)')}g.fillStyle=l;g.beginPath();g.roundRect(x,-48,ww-5,18,3);g.fill();if(!o.lit)flat(g,[[x,-32],[x+10,-48],[x+16,-48],[x+4,-32]],'rgba(255,255,255,.25)')}
  box(g,44,-48,14,32,2,[205,40,60],8);fr(g,-61,-42,9,22,'rgba(255,255,255,.1)');fr(g,-62,-10,124,3,'rgba(0,0,0,.25)');fr(g,56,-18,5,5,KC([50,100,80]),1);if(o.lit)glow(g,60,-16,30,50,100,70,.45);
  for(const x of[-38,34]){fc(g,x,-8,11,'#1a1b20');sph(g,x,-8,6.6,[210,8,72],10);fc(g,x,-8,2,'#444')}}},
palm:{n:'Palme',mods:'remove scale move flip count detail',cn:'Wedel',nr:[6,9],det:'Kokosnüsse',r:56,cy:70,
 d(g,o,rn){shad(g,24);const bend=(rn()-.5)*10+9;g.strokeStyle=KC([30,40,38]);g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(bend+6,-50,bend,-104);g.stroke();g.strokeStyle=KC([30,40,48]);g.lineWidth=4;g.beginPath();g.moveTo(-1,-2);g.quadraticCurveTo(bend+3,-50,bend-2,-104);g.stroke();
  for(let i=0;i<10;i++){const t=i/10,x=bend*t*t*1.6+1*(1-t),y=-104*t;ln(g,x-4.6,y,x+4.6,y,1.1,'rgba(0,0,0,.18)')}
  for(let i=0;i<o.n;i++){const a=-Math.PI*1.05+i/(o.n-1)*Math.PI*1.1,L=44+(i%2)*8;g.save();g.translate(bend,-104);g.strokeStyle=KC([128,52,i%2?32:38]);g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*L*.55,Math.sin(a)*L*.55-14,Math.cos(a)*L,Math.sin(a)*L*.7+16);g.stroke();g.strokeStyle=KC([128,52,48],0,0,.8);g.lineWidth=1.6;g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(Math.cos(a)*L*.55,Math.sin(a)*L*.55-15,Math.cos(a)*L,Math.sin(a)*L*.7+14);g.stroke();g.restore()}
  if(o.dt){sph(g,bend-3,-100,4,[28,50,30],10);sph(g,bend+4,-99,4,[28,50,30],10)}}},
umbrella:{n:'Sonnenschirm',mods:'remove recolor accent scale move count tilt',pal:[0,330,200,48,170],pal2:[0],acc:'Streifen',cn:'Streifen',nr:[4,8],r:40,cy:60,
 ok:(o,m)=>m!='count'||o.n%2==0||true,
 d(g,o,rn){shad(g,16,.2);ln(g,0,0,0,-74,3,'#e9e2d4');const R=42,n=o.n;for(let i=0;i<n;i++){const a0=Math.PI+i/n*Math.PI,a1=Math.PI+(i+1)/n*Math.PI,m=(a0+a1)/2;g.fillStyle=i%2?KC([40,20,97]):KC([o.h,78,54]);g.beginPath();g.moveTo(0,-74);g.arc(0,-74,R,a0,a1);g.lineTo(0,-74);g.fill()}
  const q=g.createLinearGradient(-R,0,R,0);q.addColorStop(0,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(10,10,40,.22)');g.fillStyle=q;g.beginPath();g.arc(0,-74,R,Math.PI,0);g.fill();fr(g,-R,-75,R*2,2.2,KC([o.h,70,40]),1)}},
sboat:{n:'Segelboot',mods:'remove recolor accent scale move flip count detail',pal:[28,10,350,210],pal2:[0,48,210,330],acc:'Segel',cn:'Segel',nr:[1,2],det:'Flagge',r:46,cy:40,
 d(g,o,rn){fe(g,0,3,40,5,'rgba(255,255,255,.28)');fe(g,2,5,32,2.4,'rgba(255,255,255,.35)');poly(g,[[-34,-8],[34,-8],[24,3],[-22,3]],[o.h,48,40],10);fr(g,-34,-9,68,2.4,KC([40,20,92]),1);
  ln(g,0,-8,0,-76,3,KC(WOOD));flat(g,[[3,-72],[3,-14],[34,-14]],KC([40,14,96]));flat(g,[[3,-72],[3,-14],[18,-14]],'rgba(0,0,0,.08)');
  if(o.n==2)flat(g,[[-3,-60],[-3,-14],[-26,-14]],KC([o.h2,o.h2?76:0,o.h2?58:94]));else flat(g,[[-3,-52],[-3,-14],[-20,-14]],KC([40,14,90]));
  if(o.dt){flat(g,[[0,-76],[0,-86],[12,-81]],'#d33')}}},
lighthouse:{n:'Leuchtturm',mods:'remove recolor accent scale move count lit',pal:[0,210,350],pal2:[0,215,28],acc:'Dach',cn:'Streifen',nr:[2,4],r:54,cy:72,litl:['Licht aus','Licht an'],
 d(g,o,rn){shad(g,24);g.save();g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.lineTo(11,-108);g.lineTo(-11,-108);g.closePath();g.clip();box(g,-20,-110,40,112,0,[40,12,96],10);for(let i=0;i<o.n;i++){const hh=104/(o.n*2),y=-6-i*hh*2;fr(g,-20,y-hh,40,hh,KC([o.h,72,48]))}const q=g.createLinearGradient(-18,0,18,0);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(10,10,40,.26)');g.fillStyle=q;g.fillRect(-20,-110,40,112);g.restore();
  box(g,-14,-112,28,6,1,[210,10,30],6);box(g,-10,-124,20,14,2,o.lit?[48,100,72]:[200,30,82],8);if(o.lit)glow(g,0,-117,MOOD?54:24,48,100,70,MOOD?.65:.25);poly(g,[[-14,-124],[14,-124],[0,-138]],[o.h2,50,38],8);fr(g,-3,-30,6,10,KC([210,50,70]),1);fr(g,-4,-8,8,8,KC([28,40,30]),1)}},
sandc:{n:'Sandburg',mods:'remove accent scale move count detail',pal:[40],pal2:[0,210,48,330],acc:'Flagge',cn:'Türme',nr:[2,4],det:'Muschel',r:32,cy:24,
 d(g,o,rn){shad(g,34,.24);const c=[40,52,74];box(g,-30,-18,60,18,4,c,8,1);for(let i=0;i<o.n;i++){const x=-24+i*(48/Math.max(1,o.n-1)),hh=16+(i%2)*6;cyl(g,x-6,-18-hh,12,hh,c,2);for(let k=0;k<3;k++)fr(g,x-6+k*4.4,-18-hh-4,3,4,KC(c));if(i==1||o.n==2&&i==0){ln(g,x,-18-hh-4,x,-18-hh-16,1.4,KC(WOOD));flat(g,[[x,-18-hh-16],[x+9,-18-hh-13],[x,-18-hh-10]],KC([o.h2,80,52]))}}
  fr(g,-3,-14,6,14,KC([40,40,56]),3);if(o.dt)sph(g,22,-4,4.6,[20,40,86],10)}},
crab:{n:'Krebs',mods:'remove recolor scale move variant',pal:[8,16,0],vn:2,vl:'hat die Scheren woanders',r:20,cy:11,
 d(g,o,rn){shad(g,16,.2);const c=[o.h,76,50];for(const s of[-1,1]){for(let i=0;i<3;i++)ln(g,s*(5+i*3),-4,s*(12+i*3),1,1.8,KC(c,-10));const cx=s*17,cy=o.v?-6:-18;ln(g,s*10,-8,cx,cy+3,2.2,KC(c));sph(g,cx,cy,5,c,10);flat(g,[[cx,cy],[cx+s*3,cy-6],[cx+s*6,cy-2]],KC(c,6))}ell(g,0,-9,12,8,c);for(const s of[-1,1]){ln(g,s*3,-14,s*3,-19,1.2,KC(c));fc(g,s*3,-20,2.2,'#fff');fc(g,s*3,-20,1,'#111')}}},
starf:{n:'Seestern',mods:'remove recolor scale move count',pal:[14,336,36,300],cn:'Arme',nr:[5,6],r:18,cy:7,
 d(g,o,rn){shad(g,14,.15);const c=[o.h,80,54];g.save();g.translate(0,-6);Star(g,0,0,17,6.5,o.n,KC(c,-10));g.scale(.86,.86);Star(g,-.5,-.6,17,6.5,o.n,KC(c,6));for(let i=0;i<o.n*2;i++){const a=i/(o.n*2)*6.283;fc(g,Math.cos(a)*9,Math.sin(a)*9,1,KC(c,22,-6,.8))}g.restore()}},
ball:{n:'Wasserball',mods:'remove recolor accent scale move',pal:[0,200,48,330],pal2:[210,48,120,0],acc:'Streifen',r:18,cy:15,
 d(g,o,rn){shad(g,14,.2);g.save();g.beginPath();g.arc(0,-14,14,0,7);g.clip();fr(g,-14,-28,28,28,KC([40,10,97]));for(let i=0;i<3;i++){g.fillStyle=KC(i==1?[o.h2,76,52]:[o.h,78,52]);g.beginPath();g.moveTo(0,-14);g.arc(0,-14,24,i*2.09-.3,i*2.09+.75);g.closePath();g.fill()}const q=g.createRadialGradient(-5,-20,1,0,-14,17);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.4,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(10,10,40,.3)');g.fillStyle=q;g.fillRect(-16,-30,32,32);g.restore()}},
towel:{n:'Handtuch',mods:'remove recolor accent scale move count',pal:[0,200,48,330,170],pal2:[40,200,330,120],acc:'Grundfarbe',cn:'Streifen',nr:[2,5],r:34,cy:8,
 d(g,o,rn){shad(g,32,.15);g.save();g.beginPath();g.moveTo(-32,-2);g.lineTo(-24,-18);g.lineTo(36,-18);g.lineTo(28,-2);g.closePath();g.clip();fr(g,-40,-20,80,20,KC([o.h2,o.h2==40?10:60,o.h2==40?94:84]));for(let i=0;i<o.n;i++)fr(g,-36+i*(70/o.n)+3,-20,70/o.n/2,20,KC([o.h,70,56]));const q=g.createLinearGradient(0,-18,0,-2);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=q;g.fillRect(-40,-20,80,20);g.restore();ln(g,-32,-2,28,-2,1.2,'rgba(0,0,0,.2)')}},
shell:{n:'Muschel',mods:'remove recolor scale move count',pal:[340,30,200,270],cn:'Rillen',nr:[5,8],r:14,cy:8,
 d(g,o,rn){shad(g,11,.18);const c=[o.h,70,70];g.save();g.translate(0,-2);g.beginPath();g.moveTo(0,0);g.arc(0,0,13,Math.PI*1.12,Math.PI*1.88);g.closePath();g.clip();g.translate(0,0);fr(g,-14,-14,28,14,KC(c));for(let i=0;i<=o.n;i++){const a=Math.PI*1.12+i/o.n*Math.PI*.76;ln(g,0,0,Math.cos(a)*14,Math.sin(a)*14,1.2,KC([o.h,50,58]))}g.restore();fr(g,-3,-3,6,3,KC([o.h,50,64]),1)}}
});

/* ===== Objekte 3: Unterwasser, Weltraum, Zimmer, Winter ===== */
Object.assign(T_,{
fish:{sky:1,n:'Fisch',mods:'remove recolor accent scale move flip variant count tilt',pal:[18,48,200,330,160,280,350,100],pal2:[48,200,0,330],acc:'Flossen',vn:3,cn:'Streifen',nr:[0,3],r:28,cy:0,
 d(g,o,rn){const c=[o.h,80,54],fn=[o.h2,o.h2?78:0,o.h2?56:90],sh=[[24,13],[28,9],[19,17]][o.v];flat(g,[[-sh[0]+2,0],[-sh[0]-14,-12],[-sh[0]-14,12]],KC(fn));
  if(o.v==2){flat(g,[[-6,-sh[1]+2],[2,-sh[1]-12],[10,-sh[1]+3]],KC(fn));flat(g,[[-6,sh[1]-2],[2,sh[1]+11],[10,sh[1]-3]],KC(fn))}else flat(g,[[-6,-sh[1]+1],[4,-sh[1]-10],[8,-sh[1]+2]],KC(fn));
  ell(g,0,0,sh[0],sh[1],c,0,18);g.save();g.beginPath();g.ellipse(0,0,sh[0],sh[1],0,0,7);g.clip();for(let i=0;i<o.n;i++)fr(g,-8+i*8,-sh[1],3.4,sh[1]*2,'rgba(255,255,255,.55)');fe(g,2,sh[1]*.5,sh[0]*.8,sh[1]*.5,'rgba(255,255,255,.2)');g.restore();fc(g,sh[0]*.55,-sh[1]*.2,3.4,'#fff');fc(g,sh[0]*.6,-sh[1]*.2,1.8,'#111');ln(g,sh[0]*.8,sh[1]*.25,sh[0]*.62,sh[1]*.3,1,'rgba(0,0,0,.3)')}},
coral:{n:'Koralle',mods:'remove recolor scale move count variant',pal:[340,20,300,6,180],vn:2,cn:'Äste',nr:[3,6],r:34,cy:34,
 d(g,o,rn){const c=[o.h,72,58];if(o.v==0){for(let i=0;i<o.n;i++){const a=-Math.PI/2+(i-(o.n-1)/2)*.45,L=40+(i%2)*14;g.save();g.translate(0,0);g.strokeStyle=KC(c,-4);g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(Math.cos(a)*L*.6,Math.sin(a)*L*.6);g.lineTo(Math.cos(a+.7)*L*.9,Math.sin(a+.7)*L*.9);g.stroke();sph(g,Math.cos(a)*L,Math.sin(a)*L,6,c,12);g.restore()}}
  else{g.save();g.translate(0,-2);const R=34;g.beginPath();g.moveTo(0,0);g.arc(0,0,R,Math.PI*1.1,Math.PI*1.9);g.closePath();g.fillStyle=KC(c,6);g.fill();g.clip();for(let i=0;i<=o.n+3;i++){const a=Math.PI*1.1+i/(o.n+3)*Math.PI*.8;ln(g,0,0,Math.cos(a)*R,Math.sin(a)*R,1.6,KC(c,-16))}g.restore()}}},
weed:{n:'Seegras',mods:'remove recolor scale move count',pal:[120,140,100,90],cn:'Halme',nr:[3,6],r:30,cy:40,
 d(g,o,rn){for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*8,hh=64+(i%3)*10;g.strokeStyle=KC([o.h,56,30+(i%2)*10]);g.lineWidth=5.5;g.lineCap='round';g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x-14,-hh*.35,x+14,-hh*.7,x+(i%2?4:-4),-hh);g.stroke()}}},
bubble:{n:'Blase',sky:1,mods:'remove scale move',r:12,cy:0,
 d(g,o,rn){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.8;g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.stroke();fe(g,-3,-3,2.4,1.6,'rgba(255,255,255,.9)',-.6)}},
jelly:{sky:1,n:'Qualle',mods:'remove recolor scale move count',pal:[300,330,190,260],cn:'Fangarme',nr:[4,7],r:30,cy:22,
 d(g,o,rn){glow(g,0,0,40,o.h,80,70,.22);g.strokeStyle=KC([o.h,60,74],0,0,.8);g.lineWidth=2.4;g.lineCap='round';for(let i=0;i<o.n;i++){const x=-14+i*(28/(o.n-1));g.beginPath();g.moveTo(x,2);g.bezierCurveTo(x-7,12,x+7,22,x+(i%2?3:-3),34);g.stroke()}
  g.save();g.beginPath();g.moveTo(-20,2);g.arc(0,2,20,Math.PI,0);g.quadraticCurveTo(10,8,0,5);g.quadraticCurveTo(-10,8,-20,2);g.closePath();const q=g.createRadialGradient(-6,-8,2,0,0,24);q.addColorStop(0,KC([o.h,70,86],0,0,.95));q.addColorStop(1,KC([o.h,70,58],0,0,.85));g.fillStyle=q;g.fill();g.restore();fe(g,-6,-9,5,3,'rgba(255,255,255,.5)',-.5)}},
sub:{sky:1,n:'U-Boot',mods:'remove recolor accent scale move flip count detail',pal:[48,0,200],pal2:[0,210,330],acc:'Propeller',cn:'Bullaugen',nr:[2,4],det:'Periskop',r:48,cy:22,
 d(g,o,rn){const c=[o.h,92,54];if(o.dt){ln(g,-6,-18,-6,-36,3,'#4a4e58');ln(g,-6,-36,2,-36,3,'#4a4e58')}ell(g,0,0,44,19,c,0,16);box(g,-14,-32,24,16,5,c,12,1);fr(g,-18,-18,32,3,KC(c,-18),1);flat(g,[[-42,0],[-54,-12],[-54,12]],KC([o.h2,70,48]));
  for(let i=0;i<o.n;i++){const x=-22+i*(44/Math.max(1,o.n-1))*.9;sph(g,x,-2,5.6,[200,60,36],-4);sph(g,x,-2,4.2,[190,60,76],10)}fc(g,44,0,0,'#fff')}},
chest:{n:'Schatzkiste',mods:'remove recolor scale move variant',pal:[28,0,200,110],vn:2,vl:'ist offen/zu',r:30,cy:18,
 d(g,o,rn){shad(g,28);const c=[o.h,50,34];box(g,-26,-24,52,24,3,c,10,1);for(const x of[-20,18])fr(g,x,-24,4,24,KC([46,80,52]));
  if(o.v==0){g.fillStyle=KC(c,2);g.beginPath();g.moveTo(-26,-24);g.arc(0,-24,26,Math.PI,0);g.lineTo(26,-24);g.fill();for(const x of[-20,18]){fr(g,x,-50,4,26,KC([46,80,52]))}fr(g,-4,-30,8,12,KC([46,90,64]),2)}
  else{flat(g,[[-26,-24],[-22,-46],[22,-46],[26,-24]],KC(c,-8));for(let i=0;i<9;i++)sph(g,-18+i*4.6+(i%2)*2,-26-(i%3)*3,4,[46,96,58],14);glow(g,0,-34,30,48,100,66,.4)}}},
turtle:{sky:1,n:'Schildkröte',mods:'remove recolor accent scale move flip',pal:[110,140,80],pal2:[48,28,90],acc:'Panzermuster',r:34,cy:14,
 d(g,o,rn){const c=[o.h,46,40];for(const q of[[-14,6,-.5],[14,6,.5]])ell(g,q[0],q[1],9,4.6,KC([o.h,36,52]).length?[o.h,36,52]:c,q[2]);ell(g,-26,-2,3.6,5.8,[o.h,36,52],-.3);ell(g,-5,-4,22,14,c,0,10);g.save();g.beginPath();g.ellipse(-5,-4,22,14,0,0,7);g.clip();for(const q of[[-5,-6],[-17,-6],[7,-6],[-11,3],[1,3]]){g.strokeStyle=KC([o.h2,60,62]);g.lineWidth=1.8;g.beginPath();for(let i=0;i<6;i++){const a=i/6*6.283;g.lineTo(q[0]+Math.cos(a)*6,q[1]+Math.sin(a)*5)}g.closePath();g.stroke()}g.restore();ell(g,22,-8,8,6,[o.h,36,52],.2);fc(g,25,-10,1.4,'#111');flat(g,[[-26,-2],[-34,0],[-26,2]],KC([o.h,36,48]))}},
anchor:{n:'Anker',mods:'remove scale move tilt',r:22,cy:22,
 d(g,o,rn){const c='#3a4350';ln(g,0,-36,0,-4,4,c);g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,-6,18,.15*Math.PI,.85*Math.PI);g.stroke();ln(g,-8,-28,8,-28,3.4,c);g.beginPath();g.arc(0,-38,4,0,7);g.stroke();flat(g,[[-19,-10],[-14,-16],[-12,-6]],c);flat(g,[[19,-10],[14,-16],[12,-6]],c)}},
planet:{n:'Planet',sky:1,mods:'remove recolor scale move variant count detail',pal:[20,200,280,340,140,40],vn:2,vl:'hat einen anderen Ring',cn:'Streifen',nr:[2,4],det:'Mond',r:42,cy:0,
 d(g,o,rn){const R=28,c=[o.h,60,52];if(o.v==1){g.save();g.rotate(-.35);g.strokeStyle=KC([o.h+30,40,72],0,0,.8);g.lineWidth=6;g.beginPath();g.ellipse(0,0,46,12,0,Math.PI,0);g.stroke();g.restore()}
  g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();sph(g,0,0,R,c,22);for(let i=0;i<o.n;i++){const y=-R*.6+i*(R*1.2/o.n)+3;fr(g,-R,y,R*2,R*.22,KC([o.h+24,50,44],0,0,.55))}const sh=g.createRadialGradient(-R*.4,-R*.4,R*.4,R*.3,R*.3,R*1.5);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(5,5,30,.55)');g.fillStyle=sh;g.fillRect(-R,-R,R*2,R*2);g.restore();
  if(o.v==1){g.save();g.rotate(-.35);g.strokeStyle=KC([o.h+30,40,78],0,0,.9);g.lineWidth=6;g.beginPath();g.ellipse(0,0,46,12,0,0,Math.PI);g.stroke();g.restore()}
  if(o.dt)sph(g,34,-26,5,[40,10,76],10)}},
rocket:{n:'Rakete',sky:1,mods:'remove recolor accent scale move variant detail tilt',pal:[0,200,28,330],pal2:[210,0,48],acc:'Flossen',vn:2,vl:'hat eine andere Spitze',det:'Flagge',r:52,cy:0,
 d(g,o,rn){g.rotate(.55);glow(g,0,34,30,28,100,60,.5);flat(g,[[-6,20],[6,20],[0,46]],'hsl(32,100%,62%)');flat(g,[[-3,20],[3,20],[0,36]],'hsl(50,100%,80%)');
  for(const s of[-1,1])flat(g,[[s*10,2],[s*23,26],[s*10,20]],KC([o.h2,70,48]));
  cyl(g,-11,-32,22,54,[210,12,90],8);poly(g,o.v?[[-11,-32],[11,-32],[0,-60]]:[[-11,-32],[11,-32],[6,-50],[0,-58],[-6,-50]],[o.h,76,52],10);fr(g,-11,-30,22,3.4,KC([210,10,60]));sph(g,0,-12,6.6,[210,10,40],-6);sph(g,0,-12,5,[200,70,72],14);
  if(o.dt){ln(g,0,-58,0,-70,1.6,'#555');flat(g,[[0,-70],[9,-67],[0,-64]],'#e33')}}},
ufo:{n:'Ufo',sky:1,mods:'remove recolor scale move count detail',pal:[210,150,280,0],cn:'Lichter',nr:[3,6],det:'Lichtstrahl',r:44,cy:0,
 d(g,o,rn){if(o.dt){const q=g.createLinearGradient(0,6,0,70);q.addColorStop(0,'rgba(190,255,230,.55)');q.addColorStop(1,'rgba(190,255,230,0)');g.fillStyle=q;g.beginPath();g.moveTo(-14,6);g.lineTo(14,6);g.lineTo(34,70);g.lineTo(-34,70);g.fill()}
  g.save();g.beginPath();g.arc(0,-6,17,Math.PI,0);g.clip();const q=g.createRadialGradient(-5,-16,2,0,-6,20);q.addColorStop(0,'rgba(220,255,255,.95)');q.addColorStop(1,'rgba(90,190,220,.85)');g.fillStyle=q;g.fillRect(-20,-26,40,24);fc(g,0,-12,3,'rgba(120,255,140,.9)');g.restore();ell(g,0,0,40,11,[o.h,24,66],0,18);ell(g,0,4,22,5,[o.h,20,36],0,6);
  for(let i=0;i<o.n;i++){const x=-28+i*(56/(o.n-1));fc(g,x,1,3,`hsl(${i*70},95%,64%)`);glow(g,x,1,9,i*70,95,64,.7)}}},
sat:{n:'Satellit',sky:1,mods:'remove recolor accent scale move flip detail tilt',pal:[210,28,0],pal2:[210,200,0],acc:'Solarzellen',det:'Antenne',r:36,cy:0,
 d(g,o,rn){g.rotate(-.4);for(const s of[-1,1]){box(g,s>0?10:-36,-8,26,16,1,[o.h2,70,34],12);for(let i=1;i<4;i++)fr(g,(s>0?10:-36)+i*6.5,-8,.8,16,'rgba(255,255,255,.3)')}box(g,-10,-10,20,20,3,[0,0,84],10);fr(g,-10,-3,20,5,KC([o.h,70,52]));ln(g,0,-10,0,-18,1.8,'#bbb');
  if(o.dt){g.strokeStyle='#ddd';g.lineWidth=2;g.beginPath();g.arc(0,-24,8,Math.PI*1.05,Math.PI*1.95);g.stroke();ln(g,0,-18,0,-24,1.6,'#bbb')}fc(g,0,-4,1.6,'#e33')}},
comet:{n:'Komet',sky:1,mods:'remove recolor scale move flip tilt',pal:[190,40,300,330],r:36,cy:0,
 d(g,o,rn){const q=g.createLinearGradient(8,0,-52,0);q.addColorStop(0,KC([o.h,80,74],0,0,.85));q.addColorStop(1,KC([o.h,80,74],0,0,0));g.fillStyle=q;g.beginPath();g.moveTo(8,-8);g.lineTo(8,8);g.lineTo(-52,0);g.fill();glow(g,8,0,24,o.h,80,70,.5);sph(g,8,0,9,[o.h,26,90],8)}},
astro:{n:'Astronaut',sky:1,mods:'remove recolor accent scale move flip detail tilt',pal:[0],pal2:[210,0,48,330],acc:'Anzugstreifen',det:'Flagge',r:30,cy:0,
 d(g,o,rn){g.rotate(.2);box(g,-15,-8,10,22,4,[210,10,74],6,1);box(g,-12,-6,24,28,8,[210,8,94],10);fr(g,-12,6,24,4,KC([o.h2,76,54]));ln(g,10,-2,19,-10,5,KC([210,8,90]));ln(g,-10,-2,-18,6,5,KC([210,8,90]));
  box(g,-9,24,8,9,3,[210,10,84],8);box(g,2,22,8,9,3,[210,10,84],8);sph(g,0,-16,13,[210,8,96],8);box(g,-8,-22,16,12,5,[222,50,22],8,1);flat(g,[[-6,-20],[0,-22],[-3,-16]],'rgba(255,255,255,.35)');
  if(o.dt){ln(g,20,-10,20,-34,1.6,'#aaa');flat(g,[[20,-34],[36,-30],[20,-25]],KC([0,70,50]))}}},
star:{n:'Stern',sky:1,mods:'remove recolor scale move count variant',pal:[48,200,330,160,20],vn:2,cn:'Zacken',nr:[4,6],vl:'hat eine andere Form',r:16,cy:0,
 d(g,o,rn){glow(g,0,0,18,o.h,90,70,.4);if(o.v==0)Star(g,0,0,12,5,o.n,KC([o.h,95,72]));else{for(let i=0;i<o.n;i++){g.save();g.rotate(i/o.n*Math.PI);flat(g,[[0,-13],[2,0],[0,13],[-2,0]],KC([o.h,95,76]));g.restore()}fc(g,0,0,3,'#fff')}}},
aster:{n:'Asteroid',sky:1,mods:'remove scale move flip count',cn:'Krater',nr:[1,4],r:24,cy:0,
 d(g,o,rn){poly(g,[[-20,-4],[-10,-18],[8,-16],[20,-3],[12,15],[-8,13]],[225,10,50],14);for(let i=0;i<o.n;i++){const a=i/o.n*6.283+.5;const x=Math.cos(a)*7,y=Math.sin(a)*6;fc(g,x,y,3.6-i*.3,'rgba(30,30,50,.35)');fc(g,x-1,y-1,2.4-i*.3,'rgba(255,255,255,.12)')}}},
window:{n:'Fenster',wall:1,mods:'remove accent scale move variant detail count tilt',pal:[40],pal2:[200,340,48,120],acc:'Vorhang',vn:2,vl:'zeigt etwas anderes',det:'Pflanze',cn:'Scheiben',nr:[2,4],r:48,cy:44,
 d(g,o,rn){box(g,-40,-88,80,88,3,[40,24,94],6);const q=g.createLinearGradient(0,-82,0,-6);q.addColorStop(0,'hsl(205,70%,72%)');q.addColorStop(1,'hsl(196,60%,88%)');g.fillStyle=q;g.fillRect(-34,-82,68,74);
  if(o.v==0){fe(g,-10,-40,16,6,'rgba(255,255,255,.9)');fe(g,-4,-44,12,6,'rgba(255,255,255,.9)');fc(g,16,-64,8,'hsl(46,100%,66%)')}else{flat(g,[[-34,-8],[-14,-34],[2,-20],[16,-40],[34,-8]],'hsl(130,34%,50%)');fe(g,-8,-58,14,5,'rgba(255,255,255,.9)')}
  for(let i=1;i<o.n;i++)fr(g,-34+i*(68/o.n)-1.4,-82,2.8,74,KC([40,24,94]));fr(g,-34,-46,68,2.8,KC([40,24,94]));fr(g,-44,-9,88,5,KC([40,20,88]),1);
  const cc=[o.h2,56,62];poly(g,[[-42,-92],[-18,-92],[-24,-8],[-42,-8]],cc,10);poly(g,[[42,-92],[18,-92],[24,-8],[42,-8]],cc,10);fr(g,-46,-94,92,4,KC([30,30,40]),2);
  if(o.dt){box(g,-12,-20,0,0,0,[0,0,0]);ell(g,0,-14,6,3,[20,40,50]);for(const q of[[-6,-24],[0,-30],[6,-24]])ell(g,q[0],q[1],4,6,[120,50,40],q[0]/10)}}},
poster:{n:'Bild',wall:1,mods:'remove accent scale move variant tilt',pal:[200],pal2:[28,0,350,210],acc:'Rahmen',vn:4,vl:'zeigt ein anderes Motiv',pv:1,r:32,cy:32,
 d(g,o,rn){box(g,-26,-64,52,64,2,[o.h2,o.h2?40:0,o.h2?42:20],10);fr(g,-21,-59,42,54,KC([40,20,95]));const x0=-21,y0=-59;g.save();g.beginPath();g.rect(x0,y0,42,54);g.clip();
  if(o.v==0){fr(g,x0,y0,42,54,KC([205,60,82]));fc(g,-8,-44,6,KC([48,100,62]));flat(g,[[-21,-5],[-8,-30],[2,-18],[10,-34],[21,-5]],KC([130,34,46]))}
  else if(o.v==1){fr(g,x0,y0,42,54,KC([50,60,92]));for(let i=0;i<3;i++){ln(g,-10+i*10,-6,-10+i*10,-24,1.6,KC([120,40,34]));fc(g,-10+i*10,-28,5,KC([340+i*30,70,60]))}}
  else if(o.v==2){fr(g,x0,y0,42,54,KC([210,40,24]));for(let i=0;i<5;i++)fc(g,-14+i*7,-45+((i*13)%20),3+(i%3),`hsl(${i*60},85%,62%)`)}
  else{fr(g,x0,y0,42,54,KC([190,60,80]));fr(g,x0,-24,42,20,KC([210,70,46]));flat(g,[[-8,-26],[8,-26],[4,-20],[-6,-20]],KC([20,60,40]));ln(g,0,-26,0,-42,1.2,'#333');flat(g,[[0,-42],[0,-28],[10,-28]],'#fff')}g.restore()}},
shelf:{n:'Regal',wall:1,mods:'remove accent scale move detail count',pal:[28],pal2:[28,0,200],acc:'Brett',cn:'Bücher',nr:[3,6],det:'Globus',r:48,cy:30,
 d(g,o,rn){const bc=[o.h2,o.h2?40:0,o.h2?42:80];for(let i=0;i<o.n;i++){const w=80/o.n-1.4,hh=22+((sdHash(o.sd)>>i)&3)*3;box(g,-40+i*(80/o.n),-6-hh,w,hh,1,[(i*57+o.sd)%360,55,48],10);fr(g,-40+i*(80/o.n)+1,-6-hh+4,w-2,1.2,'rgba(255,255,255,.4)')}
  if(o.dt){sph(g,28,-17,9,[210,50,54],12);ln(g,28,-8,28,-3,2,'#555')}box(g,-48,-6,96,6,2,bc,8,1);ln(g,-44,0,-44,10,3,KC(bc,-12));ln(g,44,0,44,10,3,KC(bc,-12))}},
bed:{n:'Bett',mods:'remove recolor accent scale move flip variant',pal:[200,340,100,48,270],pal2:[0,210,48],acc:'Kissen',vn:3,vl:'hat ein anderes Muster',r:62,cy:32,
 d(g,o,rn){shad(g,62,.3);box(g,-58,-14,116,14,3,[28,40,40],8,1);box(g,-58,-52,10,52,3,[28,40,36],8);box(g,-52,-30,106,18,6,[40,12,94],8,1);const c=[o.h,60,58];g.save();g.beginPath();g.roundRect(-44,-34,98,22,7);g.clip();box(g,-44,-34,98,22,7,c,10,1);
  if(o.v==1)for(let x=-40;x<54;x+=12)fr(g,x,-34,5,22,'rgba(255,255,255,.35)');if(o.v==2)for(let x=-38;x<54;x+=12)for(let y=-28;y<-12;y+=9)fc(g,x+(y%2?5:0),y,2.4,'rgba(255,255,255,.45)');g.restore();
  box(g,-46,-44,28,14,7,[o.h2,o.h2?56:0,o.h2?64:96],8,1);ln(g,-58,0,-58,8,4,'#4a3220');ln(g,54,0,54,8,4,'#4a3220')}},
rug:{n:'Teppich',mods:'remove recolor scale move count variant',pal:[0,200,48,330,160],vn:2,vl:'hat eine andere Form',cn:'Ringe',nr:[2,4],r:58,cy:6,
 d(g,o,rn){for(let i=0;i<o.n;i++){const k=1-i/(o.n+.3),L=i%2?70:50;if(o.v==0)fe(g,0,-6,58*k,17*k,KC([o.h+i*40,56,L]));else{g.fillStyle=KC([o.h+i*40,56,L]);g.beginPath();g.roundRect(-56*k,-6-16*k,112*k,32*k,5);g.fill()}}fe(g,0,-6,58,17,'rgba(0,0,0,.08)');if(o.v==0){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.beginPath();g.ellipse(0,-6,58,17,0,0,7);g.stroke()}}},
plant:{n:'Zimmerpflanze',mods:'remove accent scale move count variant',pal:[120],pal2:[16,200,48,330],acc:'Topf',vn:2,vl:'ist ein Kaktus/Blattpflanze',cn:'Blätter',nr:[4,7],ok:(o,m)=>m!='count'||o.v==0,r:34,cy:32,
 d(g,o,rn){shad(g,16,.22);if(o.v==0){for(let i=0;i<o.n;i++){const a=(i-(o.n-1)/2)*.5;g.save();g.translate(0,-18);g.rotate(a);ell(g,0,-22-(i%2)*4,7,22+(i%2)*4,[o.h,52,34+(i%2)*10],0,14);ln(g,0,0,0,-40,1,'rgba(255,255,255,.25)');g.restore()}}
  else{cyl(g,-7,-52,14,40,[110,40,38],6);cyl(g,-18,-40,6,16,[110,40,38],3);fr(g,-18,-28,18,5,KC([110,40,36]),2);cyl(g,12,-34,6,16,[110,40,38],3);fr(g,6,-22,10,5,KC([110,40,36]),2);fc(g,0,-54,3.2,'hsl(330,80%,64%)')}
  poly(g,[[-13,-18],[13,-18],[10,0],[-10,0]],[o.h2,52,50],10);fr(g,-14,-21,28,5,KC([o.h2,52,44]),2)}},
clock:{n:'Uhr',wall:1,mods:'remove recolor scale move variant tilt',pal:[0,48,200,330],vn:4,vl:'zeigt eine andere Zeit',pv:1,r:26,cy:26,
 d(g,o,rn){sph(g,0,-26,24,[o.h,60,48],10);fc(g,0,-26,19,KC([40,20,97]));for(let i=0;i<12;i++){const a=i/12*6.283;ln(g,Math.cos(a)*15,-26+Math.sin(a)*15,Math.cos(a)*17.5,-26+Math.sin(a)*17.5,i%3?1.2:2,'#444')}
  const T=[[0.5,3.2],[1.6,.4],[2.7,1.9],[4.2,5.1]][o.v];ln(g,0,-26,Math.cos(T[0])*9,-26+Math.sin(T[0])*9,3,'#222');ln(g,0,-26,Math.cos(T[1])*14,-26+Math.sin(T[1])*14,2,'#222');fc(g,0,-26,2,'#c33')}},
teddy:{n:'Teddy',mods:'remove recolor scale move flip variant detail',pal:[28,20,36,340],pal2:[0,210,120,48],acc:'Schleife',vn:2,vl:'hat eine andere Haltung',det:'Schleife',r:26,cy:26,
 d(g,o,rn){shad(g,18,.22);const c=[o.h,50,50],b=[o.h,38,68];ell(g,-12,-4,5,7,c,.3);ell(g,12,-4,5,7,c,-.3);ell(g,0,-14,13,15,c);ell(g,0,-12,8,10,b);
  ell(g,-13,-20,4.6,4.6,c,0,8);if(o.v==1){ell(g,15,-28,4.6,8,c,-.7)}else ell(g,14,-18,4.6,6,c,-.4);ell(g,-14,-18,4.6,6,c,.5);
  sph(g,0,-38,12,c);sph(g,-10,-48,5,c,10);sph(g,10,-48,5,c,10);fc(g,-10,-48,2.4,KC(b));fc(g,10,-48,2.4,KC(b));ell(g,0,-34,6,4.6,b);fc(g,0,-35,1.8,'#2a1a14');fc(g,-4.6,-40,1.4,'#111');fc(g,4.6,-40,1.4,'#111');
  if(o.dt){flat(g,[[0,-26],[-8,-30],[-8,-22]],KC([o.h2,70,52]));flat(g,[[0,-26],[8,-30],[8,-22]],KC([o.h2,70,52]));fc(g,0,-26,2.4,KC([o.h2,70,42]))}}},
blocks:{n:'Bauklötze',mods:'remove recolor scale move count',pal:[0,48,200,330],cn:'Klötze',nr:[2,5],r:30,cy:22,
 d(g,o,rn){shad(g,26,.22);const n=o.n,pos=[[-14,0],[14,0],[0,-24],[-26,-24*0],[30,0]].slice(0,n>3?3:n);const P=n==2?[[-14,0],[14,0]]:n==3?[[-14,0],[14,0],[0,-24]]:n==4?[[-26,0],[0,0],[26,0],[-13,-24]]:[[-26,0],[0,0],[26,0],[-13,-24],[13,-24]];P.forEach((p,i)=>{const c=[(o.h+i*70)%360,70,56];box(g,p[0]-12,p[1]-24,24,24,2,c,12);fr(g,p[0]-12,p[1]-24,24,4,'rgba(255,255,255,.3)',2);fr(g,p[0]-4,p[1]-16,8,8,'rgba(255,255,255,.35)',1)})}},
lampt:{n:'Tischlampe',mods:'remove accent scale move lit',pal:[210],pal2:[48,330,200,16],acc:'Schirm',litl:['Licht aus','Licht an'],r:24,cy:34,
 d(g,o,rn){shad(g,14,.2);if(o.lit)glow(g,0,-44,46,46,100,64,.5);cyl(g,-2,-34,4,34,[30,10,40],1);fr(g,-12,-4,24,4,KC([30,10,36]),2);const c=[o.h2,64,o.lit?76:62];poly(g,[[-15,-30],[15,-30],[9,-56],[-9,-56]],c,10);if(o.lit)fe(g,0,-30,13,3,'rgba(255,240,170,.9)')}},
ball2:{n:'Ball',mods:'remove recolor accent scale move',pal:[0,48,200,330,120],pal2:[210,48,0,120],acc:'Streifen',r:16,cy:14,
 d(g,o,rn){shad(g,12,.2);g.save();g.beginPath();g.arc(0,-13,12.5,0,7);g.clip();sph(g,0,-13,12.5,[o.h,80,54],14);g.strokeStyle=KC([o.h2,80,70]);g.lineWidth=3.4;g.beginPath();g.arc(0,-13,12,.3,2.8);g.stroke();g.restore()}},
toycar:{n:'Spielzeugauto',mods:'remove recolor accent scale move flip',pal:[0,48,200,120,330],pal2:[210,0],acc:'Dach',r:22,cy:12,
 d(g,o,rn){shad(g,18,.2);box(g,-16,-12,32,8,3,[o.h,76,52],10,1);box(g,-8,-20,16,9,3,[o.h2,o.h2?60:0,o.h2?58:90],8,1);sph(g,-9,-4,4,[0,0,20],4);sph(g,9,-4,4,[0,0,20],4);fr(g,-6,-18,5,5,'rgba(190,230,250,.9)');fr(g,1,-18,5,5,'rgba(190,230,250,.9)')}},
snowman:{n:'Schneemann',mods:'remove accent scale move flip variant detail count',pal:[210],pal2:[0,210,48,120],acc:'Schal',vn:2,vl:'hat andere Arme',det:'Hut',cn:'Knöpfe',nr:[2,4],r:30,cy:38,
 d(g,o,rn){shad(g,26,.22);const w=[210,30,97];sph(g,0,-14,16,w,4);sph(g,0,-40,12.5,w,4);sph(g,0,-60,9.4,w,4);
  ln(g,-10,-42,-26,o.v?-54:-40,2.2,KC(WOOD));ln(g,10,-42,26,o.v?-34:-50,2.2,KC(WOOD));for(let i=0;i<o.n;i++)fc(g,0,-44+i*9,1.7,'#2a2a30');
  flat(g,[[0,-60],[11,-58],[0,-57]],'hsl(24,100%,52%)');fc(g,-3.4,-63,1.2,'#111');fc(g,3.4,-63,1.2,'#111');
  box(g,-10,-52,20,5,2,[o.h2,76,50],8,1);box(g,3,-52,5,14,2,[o.h2,76,44],6);if(o.dt){box(g,-9,-76,18,12,1,[0,0,16],6);fr(g,-12,-69,24,3,KC([0,0,20]),1)}}},
sled:{n:'Schlitten',mods:'remove recolor accent scale move flip',pal:[0,28,200,120],pal2:[210,0],acc:'Kufen',r:30,cy:14,
 d(g,o,rn){shad(g,26,.18);g.strokeStyle=KC([o.h2,10,40]);g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(-26,-3);g.lineTo(24,-3);g.quadraticCurveTo(34,-3,32,-12);g.stroke();for(const x of[-14,12]){ln(g,x,-3,x,-11,2,KC([o.h2,10,40]))}for(let i=0;i<4;i++)box(g,-24+i*11,-16,9,5,1,[o.h,60,50],8,1);ln(g,32,-12,40,-16,1.4,'#7a5a3a')}},
gift:{n:'Geschenk',mods:'remove recolor accent scale move detail',pal:[0,200,120,280,48],pal2:[48,0,210],acc:'Schleife',det:'Karte',r:20,cy:12,
 d(g,o,rn){shad(g,16,.2);box(g,-13,-22,26,22,1,[o.h,66,50],12);fr(g,-2.4,-22,4.8,22,KC([o.h2,o.h2?80:0,o.h2?60:92]));fr(g,-13,-12,26,4.4,KC([o.h2,o.h2?80:0,o.h2?60:92]));sph(g,-4,-26,4,[o.h2,o.h2?80:0,o.h2?60:92],10);sph(g,4,-26,4,[o.h2,o.h2?80:0,o.h2?60:92],10);if(o.dt)fr(g,5,-9,6,5,KC([40,20,96]),1)}},
fir:{n:'Eisblock',mods:'remove scale move',r:20,cy:12,d(g,o,rn){}}
});
delete T_.fir;

/* ===== Layout, Rendering, Fehlerlogik ===== */
const TH_={};
const CY=o=>o.cyy!=null?o.cyy:T_[o.t].cy,RR=o=>o.rr||T_[o.t].r;
const hd_=(a,b)=>{const d=Math.abs(((a-b)%360+360)%360);return Math.min(d,360-d)};
const skyG=(g,y1,mood,rn)=>{const q=g.createLinearGradient(0,0,0,y1);
  if(mood==0){q.addColorStop(0,'hsl(208,78%,56%)');q.addColorStop(.7,'hsl(203,74%,80%)');q.addColorStop(1,'hsl(198,70%,92%)')}
  else if(mood==1){q.addColorStop(0,'hsl(252,42%,44%)');q.addColorStop(.45,'hsl(332,62%,66%)');q.addColorStop(.8,'hsl(24,96%,76%)');q.addColorStop(1,'hsl(40,100%,84%)')}
  else{q.addColorStop(0,'hsl(238,64%,8%)');q.addColorStop(.7,'hsl(248,50%,22%)');q.addColorStop(1,'hsl(262,42%,34%)')}
  g.fillStyle=q;g.fillRect(0,0,SDW,y1+1);
  if(mood==2)for(let i=0;i<120;i++){const x=rn()*SDW,y=Math.pow(rn(),1.3)*y1*.95,a=.25+rn()*.75,s=.5+rn()*1.3;g.fillStyle=`rgba(255,250,236,${a})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();if(s>1.5)glow(g,x,y,7,50,60,90,.25)}};
const hillsL=(g,rn,base,amp,h,s,l,fr_,mood)=>{const L=[1,.9,.36][mood],f1=.004+rn()*.004,p1=rn()*9,f2=f1*2.7,p2=rn()*9,pts=[];
  const q=g.createLinearGradient(0,base-amp,0,base+amp*2);q.addColorStop(0,`hsl(${h},${s}%,${(l+8)*L}%)`);q.addColorStop(1,`hsl(${h},${s}%,${(l-6)*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(0,SDH);
  for(let x=0;x<=SDW;x+=6){const y=base-amp*(.62*Math.sin(x*f1+p1)+.38*Math.sin(x*f2+p2));pts.push([x,y]);g.lineTo(x,y)}g.lineTo(SDW,SDH);g.fill();
  if(fr_)pts.forEach((p,i)=>{if(i%2)return;const r=3+rn()*4.5;fc(g,p[0],p[1]-r*.4,r,`hsl(${h+6},${s+6}%,${(l-8)*L}%)`)});return pts};
const mountains=(g,rn,base,hgt,mood,snow)=>{const L=[1,.88,.4][mood],pts=[[-20,base+10]];let x=-20,up=1;while(x<SDW+40){x+=40+rn()*60;pts.push([x,up?base-hgt*(.45+rn()*.55):base-hgt*rn()*.25]);up=!up}pts.push([SDW+40,base+10]);
  const q=g.createLinearGradient(0,base-hgt,0,base);q.addColorStop(0,`hsl(222,26%,${60*L}%)`);q.addColorStop(1,`hsl(210,34%,${80*L}%)`);g.fillStyle=q;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineTo(SDW+40,SDH);g.lineTo(-20,SDH);g.fill();
  if(snow)for(let i=1;i<pts.length-1;i++){const p=pts[i];if(p[1]<base-hgt*.55&&p[1]<pts[i-1][1]&&p[1]<pts[i+1][1]){flat(g,[[p[0],p[1]],[p[0]-18,p[1]+19],[p[0]-8,p[1]+14],[p[0]-2,p[1]+22],[p[0]+6,p[1]+13],[p[0]+17,p[1]+19]],`hsl(210,40%,${96*L}%)`)}}};
const haze=(g,y0,y1,mood,a=.55)=>{const q=g.createLinearGradient(0,y0,0,y1);const c=['238,246,252','255,226,196','70,60,120'][mood];q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=q;g.fillRect(0,y0,SDW,y1-y0)};
const grass=(g,rn,y0,n,h,s,l,mood,sc=1)=>{const L=[1,.88,.38][mood];for(let i=0;i<n;i++){const y=y0+Math.pow(rn(),.8)*(SDH-y0),x=rn()*SDW,t=(y-y0)/(SDH-y0),len=(3+t*11)*sc*(.6+rn()*.8),lean=(rn()-.5)*(2+t*5);g.strokeStyle=`hsla(${h+(rn()-.5)*18},${s}%,${(l+(rn()-.35)*16)*L}%,${.35+rn()*.4})`;g.lineWidth=.8+t*1.4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.4,y-len*.6,x+lean,y-len);g.stroke()}};
function persp(T,y){return T.pm[0]+(T.pm[1]-T.pm[0])*cl_((y-T.hy)/(SDH-T.hy),0,1.2)}
function sdFits(o,items,Z,skip){const R=RR(o)*o.s,cx=o.x,cy=o.y-CY(o)*o.s;
  if(cx-R<8||cx+R>SDW-8||cy-R<4||o.y>SDH-3)return false;
  if(!o.sky)for(const z of Z)if(Math.pow((o.x-z.x)/(z.rx+R*.3),2)+Math.pow((o.y-z.y)/(z.ry+8),2)<1)return false;
  for(const p of items){if(p===skip||p.gone)continue;if(!!p.sky!=!!o.sky)continue;const D=T_[p.t];if(!!D.wall!=!!T_[o.t].wall)continue;const pr=RR(p)*p.s,d=Math.hypot(p.x-cx,(p.y-CY(p)*p.s)-cy),ov=Math.min(o.ovl,p.ovl);if(d<(R+pr)*ov)return false}return true}
function sdNew(T,t,x,y,opt,rn,mood){const D=T_[t],o={t,x,y,sd:Math.floor(rn()*1e9),f:rn()<.5,sky:!!D.sky,band:null,ovl:opt.ovl??.6};
  o.s=D.sky||D.wall?(opt.sc?opt.sc[0]+rn()*(opt.sc[1]-opt.sc[0]):1):persp(T,y)*(opt.j?opt.j[0]+rn()*(opt.j[1]-opt.j[0]):1)*(opt.sm||1);
  o.h=D.pal?pick(rn,D.pal):0;o.h2=D.pal2?pick(rn,D.pal2):0;o.v=D.vn?Math.floor(rn()*D.vn):0;o.dt=rn()<.5?1:0;o.lit=mood>0?rn()<.85?1:0:rn()<.2?1:0;o.a=0;
  if(D.nr)o.n=D.nr[0]+Math.floor(rn()*(D.nr[1]-D.nr[0]+1));if(D.mk)Object.assign(o,D.mk(o,rn));if(D.re)Object.assign(o,D.re(o));o.fog=D.sky||D.wall||!T.fogk?0:cl_(1-(y-T.hy)/(SDH-T.hy),0,1)*T.fogk;return o}
function sdLayout(th,seed,mood){SNOW=th=='winter'?1:0;MOOD=mood;const T=TH_[th],rn=sdRnd(sdHash(seed+'L')),Z=T.zones?T.zones(sdRnd(sdHash(seed+'z')),mood):[],items=[];
  T.spec(mood,rn).forEach(row=>{const[t,cnt,xr,yr,opt={}]=row;let gc=null;for(let i=0;i<cnt;i++){for(let tr=0;tr<70;tr++){let x,y;
    if(opt.grp){if(!gc||(i%opt.grp==0&&tr==0))gc=[xr[0]+rn()*(xr[1]-xr[0]),yr[0]+rn()*(yr[1]-yr[0])];x=gc[0]+(rn()-.5)*(opt.gr||70);y=gc[1]+(rn()-.5)*(opt.gh||26)}else{x=xr[0]+rn()*(xr[1]-xr[0]);y=yr[0]+rn()*(yr[1]-yr[0])}
    const o=sdNew(T,t,x,y,opt,rn,mood);o.band=[xr[0]-25,xr[1]+25,yr[0]-10,yr[1]+10];if(sdFits(o,items,Z)){items.push(o);break}}}});
  return{items,Z,rn}}
function sdRender(th,seed,mood,items,Z){const T=TH_[th];MOOD=mood;SHL=[.22,.55,.14][mood];SNOW=th=='winter'?1:0;FL=1;FOG=0;
  const k=sdMk(SDW,SDH),g=k.getContext('2d');T.bg(g,sdRnd(sdHash(seed+'bg')),mood,Z);
  const ord=o=>o.sky?(T_[o.t].z??2)*1e3+o.s*50:(T_[o.t].wall?1e4:2e4)+o.y;
  items.filter(o=>!o.gone).sort((a,b)=>ord(a)-ord(b)).forEach(o=>{const D=T_[o.t];FL=o.f?-1:1;FOG=o.fog||0;g.save();g.translate(o.x,o.y);if(o.a){const pv=D.pv?CY(o)*o.s:0;g.translate(0,-pv);g.rotate(o.a);g.translate(0,pv)}g.scale(o.s*FL,o.s);D.d(g,o,sdRnd(o.sd));g.restore();FOG=0;FL=1});
  post(g,mood,T.tint&&T.tint[mood]);return k}
const KL={remove:'fehlt',add:'ist neu',recolor:'hat eine andere Farbe',scale:'hat eine andere Größe',move:'steht woanders',flip:'ist gespiegelt',variant:'hat eine andere Form',tilt:'steht schief',lit:'leuchtet anders'};
let LASTTH='';
function sdGen1(lvl,nd,force){const seed='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),R0=sdRnd(sdHash(seed)),ths=Object.keys(TH_).filter(t=>t!=LASTTH),th=force||ths[Math.floor(R0()*ths.length)];LASTTH=th;
  const T=TH_[th],mood=window.FM!=null?window.FM:T.moods?T.moods[Math.floor(R0()*T.moods.length)]:0,{items:A,Z}=sdLayout(th,seed,mood),Bl=A.map(o=>({...o})),rnd=Math.random;
  const KS=[['remove','add','recolor','accent','scale','move','variant','tilt','lit'],['remove','add','recolor','accent','scale','move','variant','tilt','lit','count','detail','flip'],['remove','add','recolor','accent','scale','move','variant','tilt','lit','count','detail','flip']][lvl];
  const minR=[26,15,7][lvl],MAG={sc:[[1.55,.62],[1.34,.74],[1.22,.83]][lvl],mv:[[34,52],[20,32],[12,18]][lvl],tl:[.44,.3,.18][lvl],hu:[88,38,16][lvl]};
  const diffs=[],used=new Set(),kc={},tc={},qc=[0,0,0,0],added=[];
  const nearD=(x,y,r,gap)=>diffs.every(d=>Math.hypot(d.x-x,d.y-y)>d.r+r+gap);
  const hue=(cur,pal)=>{const c=pal.filter(p=>hd_(p,cur)>=MAG.hu);if(c.length)return lvl==2?c.sort((a,b)=>hd_(a,cur)-hd_(b,cur))[0]:pick(rnd,c);const m=pal.filter(p=>hd_(p,cur)>=10).sort((a,b)=>hd_(b,cur)-hd_(a,cur));return m.length?m[0]:null};
  const mods=(o)=>{const D=T_[o.t],mm=D.mods.split(' '),out=[],r=RR(o)*o.s;
    for(const m of KS){if(m=='add')continue;if(m=='accent'?!mm.includes('accent'):m=='lit'?!mm.includes('lit'):!mm.includes(m))continue;
      if(m=='recolor'&&(!D.pal||!hue(o.h,D.pal)))continue;if(m=='accent'&&!hue(o.h2,D.pal2||D.pal))continue;if(m=='variant'&&!(D.vn>1))continue;if(D.ok&&!D.ok(o,m))continue;if(m=='count'&&!D.nr)continue;if(m=='detail'&&r<minR*1.3)continue;if(m=='lit'&&r<minR*1.2)continue;out.push(m)}return out};
  const apply=(i,m)=>{const o=A[i],b=Bl[i],D=T_[o.t];let lab,mag=.5;
    if(m=='remove'){b.gone=1;lab=D.n+' fehlt';mag=.4}
    else if(m=='recolor'){const h=hue(o.h,D.pal);b.h=h;lab=D.n+' hat eine andere Farbe';mag=1-hd_(h,o.h)/180}
    else if(m=='accent'){const p=D.pal2||D.pal,h=hue(o.h2,p);b.h2=h;lab=D.n+': '+D.acc+' hat eine andere Farbe';mag=1-hd_(h,o.h2)/180}
    else if(m=='scale'){const up=rnd()<.5,f=up?MAG.sc[0]:MAG.sc[1];b.s=o.s*f;b.sd=o.sd;lab=D.n+(up?' ist größer':' ist kleiner');mag=1-Math.abs(Math.log(f))/.5;if(!sdFits(b,Bl,Z,b))return null}
    else if(m=='move'){const d=MAG.mv[0]+rnd()*(MAG.mv[1]-MAG.mv[0]);let ok=0;for(let tr=0;tr<8&&!ok;tr++){const sx=rnd()<.5?-1:1,ang=D.sky||D.wall?(rnd()-.5)*2.4:(rnd()-.5)*.5;b.x=o.x+sx*Math.cos(ang)*d;b.y=o.y+Math.sin(ang)*d*(D.sky||D.wall?1:.4);if(b.band&&(b.x<b.band[0]||b.x>b.band[1]||b.y<b.band[2]||b.y>b.band[3]))continue;ok=sdFits(b,Bl,Z,b)&&(b.x>20&&b.x<SDW-20)}if(!ok)return null;lab=D.n+' steht woanders';mag=1-(d-10)/60}
    else if(m=='flip'){b.f=!o.f;lab=D.n+' ist gespiegelt';mag=.6}
    else if(m=='count'){const[lo,hi]=D.nr;b.n=o.n<=lo?o.n+1:o.n>=hi?o.n-1:o.n+(rnd()<.5?-1:1);if(D.re)Object.assign(b,D.re(b));lab=D.n+': '+D.cn+' – Anzahl anders';mag=.2}
    else if(m=='variant'){let v;do{v=Math.floor(rnd()*D.vn)}while(v==o.v);b.v=v;lab=D.n+' '+(D.vl||'hat eine andere Form');mag=.5}
    else if(m=='detail'){b.dt=o.dt?0:1;lab=D.n+': '+D.det+(o.dt?' fehlt':' ist neu');mag=.1}
    else if(m=='tilt'){b.a=(rnd()<.5?-1:1)*MAG.tl;lab=D.n+' steht schief';mag=1-MAG.tl/.5}
    else if(m=='lit'){b.lit=o.lit?0:1;lab=D.n+(D.litl?': '+(o.lit?D.litl[1]:D.litl[0]):': Licht '+(o.lit?'aus':'an'));mag=.3}
    return{lab,mag}};
  const hard=(kind,mag,r,x,y)=>{const B={remove:.26,add:.32,recolor:.2,accent:.46,scale:.4,move:.42,flip:.6,count:.7,variant:.48,detail:.76,tilt:.46,lit:.4}[kind];let nb=0;A.forEach(p=>{if(Math.hypot(p.x-x,p.y-y)<110)nb++});return cl_(B+(1-mag)*.28*(kind=='count'||kind=='detail'?0:1)+cl_((50-r)/60,0,1)*.3+Math.min(.16,nb*.02),.05,1)};
  let guard=0;const gaps=[78,60,44,30];
  while(diffs.length<nd&&guard++<400){const gap=gaps[Math.min(3,Math.floor(guard/40))],cand=[];
    A.forEach((o,i)=>{if(used.has(i))return;const D=T_[o.t],r=RR(o)*o.s,cy=o.y-CY(o)*o.s;if(r<minR&&lvl<2||r<minR*.6)return;if(!nearD(o.x,cy,r,gap))return;mods(o).forEach(m=>cand.push({i,m,s:rnd()-(kc[m]||0)*1.5-(tc[o.t]||0)*.9-qc[(o.x>SDW/2?1:0)+(cy>SDH/2?2:0)]*.7+(lvl==0?Math.min(.8,r/70):0)}))});
    const addOk=KS.includes('add')&&(!(kc.add>=Math.ceil(nd/4))||guard>220);
    if(addOk&&(rnd()<.2||!cand.length)){ /* neues Objekt */
      const ts=T.add.slice().sort(()=>rnd()-.5).sort((a,b)=>(tc[a]||0)-(tc[b]||0));let done=0;for(const t of ts){const D=T_[t],rows=T.spec(mood,rnd).filter(q=>q[0]==t),row=rows[0];if(!row)continue;for(let tr=0;tr<30&&!done;tr++){const x=row[2][0]+rnd()*(row[2][1]-row[2][0]),y=row[3][0]+rnd()*(row[3][1]-row[3][0]),o=sdNew(T,t,x,y,row[4]||{},rnd,mood);o.band=null;const rr=RR(o)*o.s,cy=y-CY(o)*o.s;
          if(rr<minR&&lvl<2||rr<minR*.6)continue;if(!nearD(x,cy,rr,gap))continue;if(!sdFits(o,A.concat(added),Z))continue;added.push(o);diffs.push({x,y:cy,r:Math.max(rr,minR*.8),by:-1,t:0,kind:'add',label:D.n+' ist neu dazugekommen',hd:hard('add',.5,rr,x,y)});kc.add=(kc.add||0)+1;tc[t]=(tc[t]||0)+1;qc[(x>SDW/2?1:0)+(cy>SDH/2?2:0)]++;done=1}if(done)break}
      if(done)continue;if(!cand.length)continue}
    if(!cand.length)continue;cand.sort((a,b)=>b.s-a.s);const pk=cand[Math.floor(rnd()*Math.min(4,cand.length))],res=apply(pk.i,pk.m);if(!res){used.add(pk.i);continue}
    const o=A[pk.i],D=T_[o.t],r=RR(o)*o.s,cy=o.y-CY(o)*o.s;used.add(pk.i);kc[pk.m]=(kc[pk.m]||0)+1;tc[o.t]=(tc[o.t]||0)+1;qc[(o.x>SDW/2?1:0)+(cy>SDH/2?2:0)]++;
    diffs.push({x:o.x,y:cy,r:Math.max(pk.m=='detail'?r*.55:r,minR*.7),by:-1,t:0,kind:pk.m,label:res.lab,hd:hard(pk.m,res.mag,r,o.x,cy)})}
  const a=sdRender(th,seed,mood,A,Z),b=sdRender(th,seed,mood,Bl.concat(added),Z),bad=sdMeasure(a,b,diffs,lvl)+(diffs.length<nd?1:0);
  return{a,b,swap:Math.random()<.5,diffs,src:'Gezeichnet · '+T.n+['',' (Abend)',' (Nacht)'][mood],seed,bad}}
function sdMeasure(a,b,diffs,lvl){const W=SDW,H=SDH,A=a.getContext('2d').getImageData(0,0,W,H).data,B=b.getContext('2d').getImageData(0,0,W,H).data,n=diffs.length,S=diffs.map(()=>({c:0,sx:0,sy:0,px:[]}));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,d=Math.abs(A[k]-B[k])+Math.abs(A[k+1]-B[k+1])+Math.abs(A[k+2]-B[k+2]);if(d<=24)continue;let bj=-1,bv=1e9;
    for(let j=0;j<n;j++){const q=diffs[j],dd=Math.hypot(x-q.x,y-q.y),v=dd/(q.r+25);if(v<bv&&dd<q.r*1.7+90){bv=v;bj=j}}
    if(bj>=0){const s=S[bj];s.c++;s.sx+=x;s.sy+=y;if(s.px.length<8000)s.px.push(x,y)}}
  const mn=[90,40,14][lvl];let bad=0;
  diffs.forEach((q,j)=>{const s=S[j];q.px=s.c;if(s.c<mn){bad++;return}const cx=s.sx/s.c,cy=s.sy/s.c,ds=[];for(let i=0;i<s.px.length;i+=2)ds.push(Math.hypot(s.px[i]-cx,s.px[i+1]-cy));ds.sort((p,r)=>p-r);
    q.x=cx;q.y=cy;q.r=cl_(ds[Math.floor(ds.length*.93)]+6,12,95);q.hd=cl_(q.hd*.78+.22*(1-cl_(Math.log(s.c/25)/Math.log(160),0,1)),.05,1)});
  return bad}
function sdGen(lvl,nd,force){let best=null;for(let i=0;i<8;i++){const r=sdGen1(lvl,nd,force);if(!best||r.bad<best.bad)best=r;if(!r.bad)break}sdMark(best.seed);return best}

/* ===== Welten 1: Wiese, Bauernhof ===== */
const groundG=(g,y0,c0,c1,mood)=>{const L=[1,.88,.4][mood],q=g.createLinearGradient(0,y0,0,SDH);q.addColorStop(0,`hsl(${c0[0]},${c0[1]}%,${c0[2]*L}%)`);q.addColorStop(1,`hsl(${c1[0]},${c1[1]}%,${c1[2]*L}%)`);g.fillStyle=q;g.fillRect(0,y0,SDW,SDH-y0)};
const patches=(g,rn,y0,n,col,a)=>{for(let i=0;i<n;i++){const x=rn()*SDW,y=y0+rn()*(SDH-y0),r=60+rn()*120,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col.replace('A',a));q.addColorStop(1,col.replace('A',0));g.fillStyle=q;g.save();g.translate(x,y);g.scale(1,.32);g.translate(-x,-y);g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}};
const pathG=(g,rn,mood,x0,xt,y1)=>{const L=[1,.9,.42][mood],w=120+rn()*40,s1=(rn()-.5)*200,s2=(rn()-.5)*200;
  const q=g.createLinearGradient(0,y1,0,SDH);q.addColorStop(0,`hsl(38,38%,${74*L}%)`);q.addColorStop(1,`hsl(32,36%,${58*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(x0-w/2,SDH+4);g.bezierCurveTo(x0-w/2+s1,SDH-120,xt-8+s2,y1+80,xt-7,y1);g.lineTo(xt+7,y1);g.bezierCurveTo(xt+8+s2,y1+80,x0+w/2+s1,SDH-120,x0+w/2,SDH+4);g.fill();
  for(let i=0;i<70;i++){const t=Math.pow(rn(),.7),y=y1+t*(SDH-y1),cx=xt+(x0-xt)*t+(s1*Math.sin(t*3.1)*.4),hw=(7+t*(w/2-7))*.8;fe(g,cx+(rn()-.5)*hw*2,y,1+t*2.4,.7+t*1,`hsla(30,20%,${(42+rn()*30)*L}%,.7)`)}
  for(const sd of[-1,1]){g.strokeStyle=`hsla(100,40%,${28*L}%,.35)`;g.lineWidth=2;g.beginPath();g.moveTo(x0+sd*w/2,SDH+4);g.bezierCurveTo(x0+sd*w/2+s1,SDH-120,xt+sd*8+s2,y1+80,xt+sd*7,y1);g.stroke()}};
const pondG=(g,rn,mood,z)=>{const L=[1,.9,.4][mood],q=g.createLinearGradient(0,z.y-z.ry,0,z.y+z.ry);q.addColorStop(0,`hsl(200,60%,${72*L}%)`);q.addColorStop(1,`hsl(206,58%,${40*L}%)`);
  fe(g,z.x,z.y+3,z.rx+6,z.ry+4,`rgba(60,50,30,.35)`);fe(g,z.x,z.y,z.rx,z.ry,q);
  for(let i=0;i<9;i++)fe(g,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,8+rn()*18,1.2,'rgba(255,255,255,.4)');
  fe(g,z.x-z.rx*.25,z.y-z.ry*.35,z.rx*.35,z.ry*.22,'rgba(255,255,255,.22)');
  for(let i=0;i<9;i++){const a=rn()*6.28,x=z.x+Math.cos(a)*z.rx*.98,y=z.y+Math.sin(a)*z.ry*.9;if(Math.sin(a)<-.2||rn()<.4){ln(g,x,y,x+(rn()-.5)*5,y-16-rn()*14,1.6,`hsl(100,40%,${34*L}%)`);if(rn()<.5){fe(g,x,y-22,2,6,`hsl(24,50%,${30*L}%)`)}}}
  for(let i=0;i<3;i++){const x=z.x+(rn()-.5)*z.rx,y=z.y+(rn()-.2)*z.ry*.5;fe(g,x,y,8,3,`hsl(110,50%,${38*L}%)`);if(rn()<.5)fc(g,x+2,y-1,2,'#fff')}};
TH_.meadow={n:'Wiese',hy:300,pm:[.64,1.62],fogk:.6,moods:[0,0,0,0,1,2],add:['flower','mush','bird','bush','rock','cloud','tree'],
 tint:[null,['soft-light','rgba(255,140,60,.45)'],['multiply','rgba(150,165,240,.6)']],
 zones:(rn)=>{const l=rn()<.5;return[{x:l?170+rn()*90:520+rn()*90,y:470+rn()*50,rx:85+rn()*30,ry:17}]},
 bg(g,rn,mood,Z){skyG(g,330,mood,rn);mountains(g,rn,284,74,mood,1);haze(g,210,310,mood,.5);hillsL(g,rn,302,20,138,34,62,1,mood);hillsL(g,rn,324,16,124,42,52,1,mood);
  groundG(g,318,[112,46,56],[104,50,33],mood);patches(g,rn,318,14,'hsla(80,60%,70%,A)',.18);patches(g,rn,318,10,'hsla(120,50%,20%,A)',.14);
  grass(g,rn,318,900,106,50,40,mood);pathG(g,rn,mood,SDW*(.3+rn()*.4),SDW*(.45+rn()*.3),318);pondG(g,rn,mood,Z[0]);grass(g,rn,440,160,110,56,48,mood,1.1)},
 spec(m,rn){const night=m==2;return[
  [night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,210],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,240],{sc:[.8,1.3]}],['balloon',1,[100,680],[160,240],{sc:[.7,1]}]]),
  ['windmill',1,[80,700],[304,322],{ovl:1}],['house',2,[40,730],[330,380],{ovl:.9}],['pine',5,[30,740],[316,392],{grp:3,gr:130,gh:30,ovl:.45}],['tree',6,[30,740],[362,500],{ovl:.35}],
  ['fence',2,[50,700],[430,545],{}],['bush',4,[20,750],[400,548]],['rock',3,[20,750],[420,556]],['flower',16,[20,750],[420,568],{grp:4,gr:70,gh:22,ovl:.3}],['mush',3,[20,750],[440,560],{ovl:.4}]]}};

/* ===== Welten 2: Bauernhof, Strand, Stadt ===== */
const furrows=(g,vx,vy,x0,x1,col1,col2,n,mood,rn,bot=SDH)=>{const L=[1,.88,.4][mood];for(let i=0;i<n;i++){const xa=x0+(x1-x0)*i/n,xb=x0+(x1-x0)*(i+1)/n,q=g.createLinearGradient(0,vy,0,bot);const c=i%2?col1:col2;q.addColorStop(0,`hsl(${c[0]},${c[1]}%,${c[2]*L}%)`);q.addColorStop(1,`hsl(${c[0]},${c[1]}%,${(c[2]-10)*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(vx+(xa-vx)*.06,vy);g.lineTo(vx+(xb-vx)*.06,vy);g.lineTo(xb,bot);g.lineTo(xa,bot);g.closePath();g.fill()}};
TH_.farm={n:'Bauernhof',hy:300,pm:[.55,1.4],fogk:.6,moods:[0,0,0,0,1,2],add:['flower','hay','bird','bush','rock','sheep','cloud'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,330,mood,rn);mountains(g,rn,284,64,mood,0);haze(g,210,310,mood,.5);hillsL(g,rn,304,18,128,34,56,1,mood);hillsL(g,rn,322,14,110,40,48,1,mood);
  groundG(g,318,[104,44,52],[98,48,33],mood);patches(g,rn,318,12,'hsla(80,60%,70%,A)',.16);
  g.save();g.beginPath();g.rect(0,318,SDW,SDH);g.clip();const vx=SDW/2;furrows(g,vx,318,-420,300,[46,62,58],[44,64,50],14,mood,rn);furrows(g,vx,318,470,1190,[100,46,46],[96,50,40],14,mood,rn);g.restore();
  const L=[1,.9,.4][mood],q=g.createLinearGradient(0,330,0,SDH);q.addColorStop(0,`hsl(34,34%,${68*L}%)`);q.addColorStop(1,`hsl(30,34%,${48*L}%)`);g.fillStyle=q;g.beginPath();g.moveTo(330,318);g.lineTo(440,318);g.lineTo(SDW+60,SDH);g.lineTo(-60,SDH);g.closePath();g.fill();
  for(let i=0;i<120;i++){const t=Math.pow(rn(),.7),y=318+t*(SDH-318),x=SDW/2+(rn()-.5)*(100+t*820);fe(g,x,y,1+t*2.4,.6+t,`hsla(30,20%,${(36+rn()*36)*L}%,.6)`)}
  grass(g,rn,318,350,104,50,40,mood)},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,210],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,240],{sc:[.8,1.3]}]]),
  ['barn',1,[70,300],[330,372],{ovl:.5}],['silo',1,[330,430],[330,372],{ovl:.5}],['house',1,[470,700],[330,372],{ovl:.5}],['pine',3,[30,740],[316,350],{grp:3,gr:130,gh:20,ovl:.45}],['tree',3,[30,740],[350,430],{ovl:.4}],
  ['cow',3,[40,740],[420,520],{}],['sheep',4,[40,740],[420,540],{grp:2,gr:90,gh:30,ovl:.4}],['tractor',1,[420,700],[450,540],{}],['hay',4,[30,740],[410,556],{ovl:.45}],['fence',3,[40,700],[420,560]],['bush',3,[20,750],[400,556]],['flower',8,[20,750],[430,566],{grp:4,gr:60,gh:20,ovl:.3}],['rock',2,[20,750],[430,560]]]}};
TH_.beach={n:'Strand',hy:400,pm:[.6,1.5],fogk:.35,moods:[0,0,0,0,1,2],add:['starf','crab','ball','bird','shell','sandc','cloud'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,272,mood,rn);const L=[1,.9,.4][mood];
  g.fillStyle=`hsl(210,24%,${56*L}%)`;g.beginPath();const ix=rn()<.5?120+rn()*160:520+rn()*160;g.moveTo(ix-110,274);g.quadraticCurveTo(ix-40,246,ix,254);g.quadraticCurveTo(ix+50,240,ix+120,274);g.fill();haze(g,230,280,mood,.4);
  const sg=g.createLinearGradient(0,270,0,400);sg.addColorStop(0,`hsl(204,62%,${34*L}%)`);sg.addColorStop(.5,`hsl(190,66%,${46*L}%)`);sg.addColorStop(1,`hsl(172,62%,${62*L}%)`);g.fillStyle=sg;g.fillRect(0,270,SDW,134);
  for(let i=0;i<150;i++){const t=Math.pow(rn(),1.2),y=272+t*124,x=rn()*SDW;fe(g,x,y,(4+t*22)*(.5+rn()),.5+t*1.2,`rgba(255,255,255,${.12+rn()*.3})`)}
  const wy=[396,404,412];const sd=g.createLinearGradient(0,386,0,SDH);sd.addColorStop(0,`hsl(40,52%,${72*L}%)`);sd.addColorStop(.12,`hsl(38,46%,${58*L}%)`);sd.addColorStop(.3,`hsl(40,58%,${80*L}%)`);sd.addColorStop(1,`hsl(36,56%,${64*L}%)`);
  g.fillStyle=sd;g.beginPath();g.moveTo(0,SDH);g.lineTo(0,394);for(let x=0;x<=SDW;x+=12)g.lineTo(x,394+Math.sin(x*.016+1)*6+Math.sin(x*.05)*2);g.lineTo(SDW,SDH);g.fill();
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.beginPath();for(let x=0;x<=SDW;x+=12){const y=393+Math.sin(x*.016+1)*6+Math.sin(x*.05)*2;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=12){const y=384+Math.sin(x*.02+2)*5;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  for(let i=0;i<520;i++){const t=rn(),y=420+t*(SDH-420),x=rn()*SDW;fc(g,x,y,.5+t*1.1,`rgba(${rn()<.5?'150,110,60':'255,250,230'},${.18+rn()*.3})`)}
  for(let i=0;i<9;i++){const y=440+i*16+rn()*6;g.strokeStyle='rgba(150,110,60,.1)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=16)g.lineTo(x,y+Math.sin(x*.03+i)*3);g.stroke()}},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[50,190],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,220],{sc:[.8,1.3]}]]),
  ['sboat',2,[80,700],[296,362],{sm:.9,ovl:.5}],['lighthouse',1,[460,700],[402,416],{sm:.7}],['palm',3,[30,740],[430,540],{ovl:.4}],['umbrella',2,[80,700],[450,540]],['towel',2,[60,720],[480,568]],['sandc',2,[60,720],[470,568],{ovl:.5}],['crab',3,[30,740],[470,570],{ovl:.4}],['starf',2,[30,740],[470,570],{ovl:.4}],['ball',2,[30,740],[460,570],{ovl:.4}],['shell',3,[30,740],[440,570],{ovl:.4}]]}};
TH_.city={n:'Stadt',hy:400,pm:[.92,1.35],fogk:.35,moods:[0,0,0,0,1,2],add:['bird','person','lamp','bush','cloud','car'],
 tint:TH_.meadow.tint,zones:()=>[],
 bg(g,rn,mood,Z){skyG(g,400,mood,rn);const L=[1,.9,.4][mood];
  for(let k=0;k<2;k++){let x=-20;g.fillStyle=`hsl(${214+k*6},${24-k*6}%,${(70-k*10)*L}%)`;while(x<SDW){const w=34+rn()*48,h=(k?60:100)+rn()*(k?80:130);g.fillRect(x,404-h,w,h+10);if(rn()<.4)g.fillRect(x+w*.3,404-h-14,4,14);x+=w+rn()*6}haze(g,404-250+k*60,404,mood,.3+k*.1)}
  const sw=g.createLinearGradient(0,404,0,444);sw.addColorStop(0,`hsl(210,8%,${72*L}%)`);sw.addColorStop(1,`hsl(210,8%,${64*L}%)`);g.fillStyle=sw;g.fillRect(0,404,SDW,40);for(let x=0;x<SDW;x+=48)fr(g,x,404,1,40,'rgba(0,0,0,.08)');fr(g,0,440,SDW,6,`hsl(210,8%,${82*L}%)`);fr(g,0,446,SDW,3,'rgba(0,0,0,.3)');
  const rd=g.createLinearGradient(0,449,0,SDH);rd.addColorStop(0,`hsl(220,8%,${34*L}%)`);rd.addColorStop(1,`hsl(220,8%,${24*L}%)`);g.fillStyle=rd;g.fillRect(0,449,SDW,SDH-449);for(let i=0;i<500;i++)fc(g,rn()*SDW,449+rn()*(SDH-449),.6+rn()*.8,`rgba(255,255,255,${.05+rn()*.1})`);
  for(let x=-20;x<SDW;x+=96)fr(g,x,516,52,6,`hsla(52,90%,70%,${.85})`,2);for(let i=0;i<8;i++)fr(g,500+i*20,462,10,40,'rgba(255,255,255,.55)');
  fr(g,0,SDH-12,SDW,12,`hsl(210,8%,${58*L}%)`)},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,190],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',3,[60,720],[90,230],{sc:[.8,1.3]}]]),
  ['build',7,[40,730],[398,412],{ovl:.5,sm:1}],['lamp',3,[60,720],[430,450],{ovl:.5}],['traffic',1,[60,700],[432,448]],['tree',3,[40,730],[430,446],{ovl:.5,j:[.8,.95]}],['bench',1,[60,700],[430,448]],['person',4,[40,730],[424,444],{ovl:.5,j:[.95,1.1]}],['bus',1,[100,680],[520,552],{ovl:.9}],['car',3,[60,700],[470,556],{ovl:.9}]]}};

/* ===== Welten 3: Unterwasser, Weltraum, Zimmer, Winter ===== */
TH_.sea={n:'Unterwasserwelt',hy:420,pm:[.8,1.4],fogk:0,moods:[0],add:['bubble','fish','starf','weed','shell','coral'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const q=g.createLinearGradient(0,0,0,SDH);q.addColorStop(0,'hsl(190,80%,58%)');q.addColorStop(.35,'hsl(200,80%,40%)');q.addColorStop(1,'hsl(220,76%,20%)');g.fillStyle=q;g.fillRect(0,0,SDW,SDH);
  for(let i=0;i<7;i++){const x=40+i*110+rn()*40,w=30+rn()*40,l=g.createLinearGradient(x,0,x-60,SDH*.8);l.addColorStop(0,'rgba(220,255,255,.22)');l.addColorStop(1,'rgba(220,255,255,0)');g.fillStyle=l;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w-120,SDH*.8);g.lineTo(x-140,SDH*.8);g.fill()}
  for(let i=0;i<4;i++){const x=rn()*SDW,h=60+rn()*60,w=100+rn()*120;g.fillStyle='rgba(8,50,90,.45)';g.beginPath();g.moveTo(x-w,SDH);g.quadraticCurveTo(x-w*.3,SDH-h*1.3,x,SDH-h);g.quadraticCurveTo(x+w*.4,SDH-h*1.1,x+w,SDH);g.fill()}
  for(let i=0;i<70;i++){fc(g,rn()*SDW,rn()*SDH*.8,.6+rn()*1.5,`rgba(255,255,255,${.08+rn()*.2})`)}
  const sd=g.createLinearGradient(0,480,0,SDH);sd.addColorStop(0,'hsl(42,48%,62%)');sd.addColorStop(1,'hsl(36,44%,40%)');g.fillStyle=sd;g.beginPath();g.moveTo(0,SDH);for(let x=0;x<=SDW;x+=10)g.lineTo(x,492+Math.sin(x*.012)*14+Math.sin(x*.04)*3);g.lineTo(SDW,SDH);g.fill();
  for(let i=0;i<8;i++){const y=506+i*9;g.strokeStyle='rgba(255,240,200,.12)';g.lineWidth=2;g.beginPath();for(let x=0;x<=SDW;x+=10)g.lineTo(x,y+Math.sin(x*.03+i*2)*3);g.stroke()}
  for(let i=0;i<260;i++)fc(g,rn()*SDW,500+rn()*76,.6+rn()*1.2,`rgba(${rn()<.5?'255,240,200':'110,80,40'},${.2+rn()*.3})`);
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,SDW,8)},
 spec(m,rn){return[['fish',9,[50,720],[90,400],{sc:[.8,1.5],ovl:.7}],['bubble',8,[50,720],[90,420],{sc:[.8,1.6],ovl:.6}],['jelly',2,[80,700],[130,330],{sc:[1,1.5]}],['sub',1,[110,660],[150,300],{sc:[1,1.25]}],['turtle',1,[120,640],[180,360],{sc:[1.05,1.3]}],
  ['coral',4,[30,740],[500,565],{ovl:.4}],['weed',4,[30,740],[500,570],{ovl:.35}],['starf',3,[30,740],[510,570],{ovl:.4}],['chest',1,[120,640],[500,560]],['crab',1,[40,730],[510,570]],['shell',2,[30,740],[510,570],{ovl:.4}],['anchor',1,[100,680],[500,565]]]}};
TH_.space={n:'Weltraum',hy:300,pm:[1,1],fogk:0,moods:[0],add:['star','aster','planet','comet'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const q=g.createLinearGradient(0,0,SDW,SDH);q.addColorStop(0,'hsl(236,70%,6%)');q.addColorStop(1,'hsl(266,60%,12%)');g.fillStyle=q;g.fillRect(0,0,SDW,SDH);
  for(let i=0;i<7;i++){const x=rn()*SDW,y=rn()*SDH,h=200+rn()*140;for(let k=0;k<6;k++){const xx=x+(rn()-.5)*160,yy=y+(rn()-.5)*110,rad=90+rn()*130,r=g.createRadialGradient(xx,yy,0,xx,yy,rad);r.addColorStop(0,`hsla(${h+rn()*30},80%,50%,.15)`);r.addColorStop(1,`hsla(${h},80%,40%,0)`);g.fillStyle=r;g.fillRect(0,0,SDW,SDH)}}
  g.save();g.translate(rn()*SDW,rn()*SDH);g.rotate(rn()*3);for(let i=0;i<4;i++){const r=g.createRadialGradient(0,0,0,0,0,90);r.addColorStop(0,'rgba(255,230,200,.3)');r.addColorStop(1,'rgba(255,230,200,0)');g.fillStyle=r;g.save();g.scale(1,.28);g.rotate(i*.6);g.beginPath();g.arc(0,0,90,0,7);g.fill();g.restore()}g.restore();
  for(let i=0;i<260;i++){const x=rn()*SDW,y=rn()*SDH,s=.4+Math.pow(rn(),3)*2.2;g.fillStyle=`rgba(255,${240+rn()*15|0},${220+rn()*35|0},${.25+rn()*.75})`;g.beginPath();g.arc(x,y,s,0,7);g.fill();if(s>1.9){glow(g,x,y,10,50,60,90,.35);ln(g,x-7,y,x+7,y,.6,'rgba(255,255,255,.5)');ln(g,x,y-7,x,y+7,.6,'rgba(255,255,255,.5)')}}},
 spec(m,rn){return[['planet',3,[70,700],[100,420],{sc:[1,1.7],ovl:.8}],['rocket',2,[80,700],[130,430],{sc:[1,1.4]}],['ufo',1,[100,680],[110,300],{sc:[1,1.3]}],['sat',1,[80,700],[110,400],{sc:[1,1.3]}],['comet',1,[100,700],[90,300],{sc:[1,1.3]}],['astro',1,[80,700],[200,440],{sc:[1,1.35]}],['aster',3,[40,730],[80,520],{sc:[1,1.6]}],['star',9,[30,740],[40,540],{sc:[.9,1.9],ovl:.6}]]}};
TH_.room={n:'Kinderzimmer',hy:400,pm:[1,1.7],fogk:0,moods:[0],add:['ball2','teddy','blocks','plant','toycar','gift'],tint:null,zones:()=>[],
 bg(g,rn,mood,Z){const wh=[20,200,340,100,48,270][Math.floor(rn()*6)],pat=Math.floor(rn()*3);g.fillStyle=`hsl(${wh},48%,84%)`;g.fillRect(0,0,SDW,SDH);
  if(pat==0)for(let x=0;x<SDW;x+=48){g.fillStyle=`hsla(${wh},48%,74%,.5)`;g.fillRect(x,0,24,400)}else if(pat==1)for(let y=10;y<400;y+=30)for(let x=(y/30%2)*18;x<SDW;x+=36)fc(g,x,y,3.6,`hsla(${wh},40%,98%,.7)`);
  const sh=g.createLinearGradient(0,0,0,400);sh.addColorStop(0,'rgba(0,0,0,.14)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.08)');g.fillStyle=sh;g.fillRect(0,0,SDW,400);
  fr(g,0,386,SDW,16,`hsl(${wh},20%,96%)`);fr(g,0,400,SDW,3,'rgba(0,0,0,.18)');fr(g,0,0,SDW,10,`hsl(${wh},20%,94%)`);
  const fl=g.createLinearGradient(0,403,0,SDH);fl.addColorStop(0,'hsl(30,48%,58%)');fl.addColorStop(1,'hsl(26,48%,38%)');g.fillStyle=fl;g.fillRect(0,403,SDW,SDH-403);
  for(let i=0;i<14;i++){const y=403+Math.pow(i/14,1.3)*(SDH-403);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y,SDW,1.4)}
  for(let r=0;r<14;r++){const y0=403+Math.pow(r/14,1.3)*(SDH-403),y1=403+Math.pow((r+1)/14,1.3)*(SDH-403);for(let k=0;k<3;k++){const x=rn()*SDW;g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x,y0,1.4,y1-y0)}for(let k=0;k<4;k++){g.strokeStyle=`rgba(${rn()<.5?'90,50,20':'255,230,190'},.12)`;g.lineWidth=1;g.beginPath();const y=y0+rn()*(y1-y0),x=rn()*SDW;g.moveTo(x,y);g.lineTo(x+60+rn()*160,y);g.stroke()}}
  const lq=g.createLinearGradient(0,403,0,SDH);lq.addColorStop(0,'rgba(255,240,190,.28)');lq.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=lq;g.beginPath();g.moveTo(240,403);g.lineTo(460,403);g.lineTo(560,SDH);g.lineTo(200,SDH);g.fill()},
 spec(m,rn){return[['window',1,[200,560],[262,280],{sc:[1.3,1.5]}],['poster',3,[60,720],[225,262],{sc:[1.2,1.5],ovl:.8}],['clock',1,[80,700],[110,150],{sc:[1.2,1.5],ovl:.8}],['shelf',2,[60,720],[300,350],{sc:[1.2,1.4],ovl:.8}],
  ['bed',1,[90,300],[470,520],{ovl:.6}],['rug',1,[320,520],[510,545]],['plant',2,[40,730],[430,550]],['lampt',1,[400,720],[430,480]],['teddy',2,[300,720],[470,555],{ovl:.5}],['blocks',2,[300,720],[470,558],{ovl:.5}],['ball2',2,[300,720],[480,562],{ovl:.5}],['toycar',1,[300,720],[480,560]]]}};
TH_.winter={n:'Winterlandschaft',hy:300,pm:[.52,1.42],fogk:.5,moods:[0,0,1,2],add:['bird','rock','bush','gift','pine','cloud'],
 tint:[null,['soft-light','rgba(255,150,100,.4)'],['multiply','rgba(140,160,240,.6)']],zones:(rn)=>{const l=rn()<.5;return[{x:l?190+rn()*80:500+rn()*80,y:480+rn()*40,rx:90+rn()*30,ry:18}]},
 bg(g,rn,mood,Z){const L=[1,.9,.5][mood];skyG(g,320,mood,rn);
  if(mood==0){const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'hsl(212,50%,72%)');q.addColorStop(1,'hsl(205,50%,94%)');g.fillStyle=q;g.fillRect(0,0,SDW,320)}
  mountains(g,rn,286,80,mood,1);haze(g,200,310,mood,.5);
  hillsL(g,rn,304,18,214,30,90,0,mood);hillsL(g,rn,326,15,210,36,86,0,mood);
  const gq=g.createLinearGradient(0,320,0,SDH);gq.addColorStop(0,`hsl(210,40%,${92*L}%)`);gq.addColorStop(1,`hsl(214,38%,${80*L}%)`);g.fillStyle=gq;g.fillRect(0,320,SDW,SDH-320);
  for(let i=0;i<16;i++){const x=rn()*SDW,y=330+rn()*240,r=40+rn()*110;fe(g,x,y+8,r,r*.14,`hsla(220,50%,60%,${.12+rn()*.1*L})`);fe(g,x-6,y,r,r*.12,'rgba(255,255,255,.55)')}
  const z=Z[0],iq=g.createLinearGradient(0,z.y-z.ry,0,z.y+z.ry);iq.addColorStop(0,`hsl(195,60%,${80*L}%)`);iq.addColorStop(1,`hsl(205,56%,${58*L}%)`);fe(g,z.x,z.y+3,z.rx+7,z.ry+4,'rgba(255,255,255,.9)');fe(g,z.x,z.y,z.rx,z.ry,iq);for(let i=0;i<7;i++)ln(g,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,z.x+(rn()-.5)*z.rx*1.5,z.y+(rn()-.5)*z.ry,1,'rgba(255,255,255,.55)');fe(g,z.x-z.rx*.3,z.y-z.ry*.3,z.rx*.3,z.ry*.2,'rgba(255,255,255,.5)');
  for(let i=0;i<260;i++)fc(g,rn()*SDW,322+rn()*254,.5+rn()*1.1,`rgba(255,255,255,${.3+rn()*.5})`);
  for(let i=0;i<70;i++){const x=rn()*SDW,y=rn()*SDH*.95,s=1+rn()*2.2;fc(g,x,y,s,`rgba(255,255,255,${mood==2?.7:.8})`);if(s>2.4)glow(g,x,y,8,200,40,90,.3)}},
 spec(m,rn){const night=m==2;return[[night?'moon':'sun',1,[100,680],[90,150],{sc:[.95,1.2]}],['cloud',night?2:3,[40,730],[60,200],{sc:[.75,1.3],ovl:.8}],...(night?[]:[['bird',2,[60,720],[90,230],{sc:[.8,1.2]}]]),
  ['house',2,[40,730],[318,376],{ovl:.5}],['pine',8,[30,740],[316,420],{grp:3,gr:130,gh:30,ovl:.4}],['lamp',1,[60,700],[390,470],{}],['snowman',2,[60,720],[420,520]],['sled',1,[60,720],[450,540]],['person',2,[60,720],[430,540]],['bush',3,[20,750],[400,556]],['rock',3,[20,750],[420,556]],['gift',2,[40,740],[440,560],{ovl:.5}]]}};

return sdGen})();
async function sdFetchImage(){const order=Math.random()<.6?[sdPicsum,sdWiki]:[sdWiki,sdPicsum];
  try{return await sdTimeout((async()=>{for(const f of order){try{const r=await f();if(r)return r}catch(e){}}return null})(),22000)||null}catch(e){return null}}
function sdProc(){const key='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);sdMark(key);return{canvas:sdScene(key),key,src:'gemalt (offline)'}}
/* Unterschiede einbauen */
function sdPatch(ag,src,sx,sy,dx,dy,r,mod){const s=Math.ceil(r*2),t=sdMk(s,s),tg=t.getContext('2d');tg.drawImage(src,sx-r,sy-r,s,s,0,0,s,s);if(mod)mod(tg,s);tg.globalCompositeOperation='destination-in';const m=tg.createRadialGradient(r,r,r*.6,r,r,r);m.addColorStop(0,'#000');m.addColorStop(1,'#0000');tg.fillStyle=m;tg.fillRect(0,0,s,s);ag.drawImage(t,dx-r,dy-r)}
function sdApply(type,ag,og,x,y,r,lvl,W,H){const hue=Math.random()*360,al=[.92,.78,.55][lvl];
  if(type=='shape'){const k=Math.random()*4|0,col=`hsl(${hue},90%,55%)`;ag.save();ag.translate(x,y);ag.shadowColor='#0007';ag.shadowBlur=8;ag.shadowOffsetY=3;ag.fillStyle=col;ag.strokeStyle='#fff';ag.lineWidth=3;ag.beginPath();
    if(k==0)ag.arc(0,0,r*.7,0,7);else if(k==1)for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.34:r*.78;ag.lineTo(Math.cos(a)*q,Math.sin(a)*q)}else if(k==2)ag.rect(-r*.6,-r*.6,r*1.2,r*1.2);else{ag.moveTo(0,-r*.7);ag.lineTo(r*.7,r*.6);ag.lineTo(-r*.7,r*.6)}
    ag.closePath();ag.fill();ag.stroke();ag.restore()}
  else if(type=='tint')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{tg.globalCompositeOperation='color';tg.globalAlpha=al;tg.fillStyle=`hsl(${hue},95%,52%)`;tg.fillRect(0,0,s,s);tg.globalAlpha=1;tg.globalCompositeOperation='source-over'});
  else if(type=='dark'||type=='bright')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{tg.globalAlpha=[.5,.38,.26][lvl];tg.fillStyle=type=='dark'?'#000':'#fff';tg.fillRect(0,0,s,s);tg.globalAlpha=1});
  else if(type=='clone'){let sx,sy,n=0;do{sx=r+10+Math.random()*(W-2*r-20);sy=r+10+Math.random()*(H-2*r-20)}while(Math.hypot(sx-x,sy-y)<r*2.6&&++n<40);sdPatch(ag,og,sx,sy,x,y,r)}
  else if(type=='flip')sdPatch(ag,og,x,y,x,y,r,(tg,s)=>{const c2=sdMk(s,s);c2.getContext('2d').drawImage(tg.canvas,0,0);tg.clearRect(0,0,s,s);tg.save();tg.scale(-1,1);tg.drawImage(c2,-s,0);tg.restore()});
  else if(type=='shift')sdPatch(ag,og,x,y,x+r*.55,y+r*.35,r*.9)}
function sdPair(src,lvl,nd){const og=src,alt=sdMk(SDW,SDH),ag=alt.getContext('2d');ag.drawImage(og,0,0);
  const rr=[[44,58],[30,42],[20,30]][lvl],types=[['shape','tint','clone','dark'],['shape','tint','clone','dark','bright','shift'],['tint','clone','flip','shape','shift','bright']][lvl],diffs=[];
  for(let i=0;i<nd;i++){for(let n=0;n<80;n++){const r=rr[0]+Math.random()*(rr[1]-rr[0]),x=r+30+Math.random()*(SDW-2*r-60),y=r+30+Math.random()*(SDH-2*r-60);if(diffs.some(o=>Math.hypot(o.x-x,o.y-y)<r+o.r+70))continue;
      const type=types[Math.random()*types.length|0];sdApply(type,ag,og,x,y,r,lvl,SDW,SDH);diffs.push({x,y,r,by:-1,t:0,type});break}}
  return{a:og,b:alt,swap:Math.random()<.5,diffs}}
const spot=()=>{
  const rounds={3:2,5:3,7:4}[S.t]||3,lvl=cl(DI(),0,2),nd=Math.round(LV([4,6,8])),tlim=Math.round(LV([80,68,56])),pMiss=LV([.26,.17,.1]);
  const sc=[0,0],kc=[[200,300],[600,300]],kb=[0,0],locks=[0,0],fx=[];const labs=[];const bot={tg:null,t:0,need:9,wt:0,cx:600,cy:300,wx:600,wy:300};
  let ri=0,phase='load',pair=null,src='',tl=tlim,rev=0,spin=0,nextP=null,fnd=[0,0];
  const IY=104,IS=.5,IX=[8,408];
  const gen1=()=>{const p=sdGen(lvl,nd);return{pair:p,src:p.src}};
  const want=()=>(navigator.onLine===false||Math.random()<.85)?Promise.resolve().then(gen1):sdFetchImage().then(r=>r?{img:r,src:r.src}:gen1());
  const begin=r=>{pair=r.pair||sdPair(r.img.canvas,lvl,nd);src=r.src;labs.length=0;phase='play';tl=tlim;fnd=[0,0];bot.tg=null;bot.t=-rnd(1,2.5);bot.cx=600;bot.cy=300;bot.wt=0;if(ri+1<rounds&&!window.NOFIN)nextP=want()};
  if(window.NOFIN){pair=sdGen(1,6);phase='play'}
  else{want().then(r=>{if(phase=='load')begin(r)})}
  const left=()=>pair.diffs.filter(d=>d.by<0);
  const endRound=()=>{phase='reveal';rev=left().length?5:3.2;snd(left().length?330:880,.2,'triangle')};
  const claim=(h,d)=>{d.by=h;d.t=0;sc[h]++;fnd[h]++;const col=h?R:B,px=IX[0]+d.x*IS,py=IY+d.y*IS;fx.push({x:px,y:py,txt:'+1',t:.9,col});fx.push({x:IX[1]+d.x*IS,y:py,txt:'',t:.9,col,ring:1});spark(px,py,col,14);spark(IX[1]+d.x*IS,py,col,14);if(d.label)labs.push({x:IX[1]+d.x*IS,y:py,txt:d.label,t:2.2,col});snd(760+fnd[h]*40,.09);if(!left().length)endRound()};
  const tap=(h,x,y)=>{if(phase!='play'||locks[h]>0)return;let ix=x<400?0:1;const lx=(x-IX[ix])/IS,ly=(y-IY)/IS;if(lx<0||lx>SDW||ly<0||ly>SDH)return;
    let best=null,bd=1e9;for(const d of left()){const v=Math.hypot(lx-d.x,ly-d.y);if(v<=d.r+26&&v<bd){bd=v;best=d}}
    if(best)claim(h,best);else{locks[h]=1.1;fx.push({x,y,txt:'',t:.5,col:'#ff4d4d',miss:1});snd(160,.08,'sawtooth')}};
  return{dbg:()=>({pair,phase,sc,src,ri}),key(k){const j=S.cpu?0:1;if(k=='Space')tap(0,kc[0][0],kc[0][1]);if(k=='Enter')tap(j,kc[j][0],kc[j][1])},
    click(x,y,h){if(S.cpu&&h==1)return;tap(S.cpu?0:h,x,y)},
    update(dt){spin+=dt;fx.forEach(f=>f.t-=dt);labs.forEach(l=>l.t-=dt);for(let i=labs.length-1;i>=0;i--)if(labs[i].t<=0)labs.splice(i,1);for(let i=fx.length-1;i>=0;i--)if(fx[i].t<=0)fx.splice(i,1);locks[0]=Math.max(0,locks[0]-dt);locks[1]=Math.max(0,locks[1]-dt);
      if(phase=='load'||!pair)return;pair.diffs.forEach(d=>d.t+=dt);
      for(let i=0;i<2;i++){if(i&&S.cpu)continue;const a=kx(i),b=ky(i);if(a||b){kc[i][0]=cl(kc[i][0]+a*340*dt,8,792);kc[i][1]=cl(kc[i][1]+b*340*dt,IY,IY+288);kb[i]=now()}}
      if(phase=='play'){tl-=dt;if(tl<=0){tl=0;endRound();return}
        if(S.cpu){const l=left();if(l.length){
          if(!bot.tg||bot.tg.by>=0){let bw=-1;l.forEach(d=>{const w=Math.pow(1.25-(d.hd??.5),2)*(.55+Math.random());if(w>bw){bw=w;bot.tg=d}});bot.t=Math.max(0,bot.t)*.3;bot.need=(LV([7,5,3.6])+LV([17,13,10])*(bot.tg.hd??.5))*rnd(.75,1.35)*(1+.04*fnd[1])}
          bot.t+=dt;const pr=cl(bot.t/bot.need,0,1);bot.wt-=dt;
          if(bot.wt<=0){bot.wt=rnd(.7,1.6)*(1-pr*.5);const ix=Math.random()<.5?0:1,k=Math.pow(pr,1.6),rx=Math.random()*SDW,ry=Math.random()*SDH;bot.wx=IX[ix]+((1-k)*rx+k*(bot.tg.x+(Math.random()-.5)*44*(1-pr)))*IS;bot.wy=IY+((1-k)*ry+k*(bot.tg.y+(Math.random()-.5)*44*(1-pr)))*IS}
          const ddx=bot.wx-bot.cx,ddy=bot.wy-bot.cy,dl=Math.hypot(ddx,ddy)||1,sp=Math.min(dl,300*dt*(1+pr));bot.cx+=ddx/dl*sp;bot.cy+=ddy/dl*sp;
          if(bot.t>=bot.need&&locks[1]<=0){if(Math.random()<pMiss){const mx=IX[1]+Math.random()*SDW*IS,my=IY+Math.random()*SDH*IS;locks[1]=1.1;fx.push({x:mx,y:my,txt:'',t:.5,col:'#ff4d4d',miss:1});snd(160,.06,'sawtooth');bot.t=bot.need*.55}else{claim(1,bot.tg);bot.tg=null;bot.t=0}}}}}
      else if(phase=='reveal'){rev-=dt;if(rev<=0){if(ri+1>=rounds){fin(sc[0]>sc[1]?1:sc[0]<sc[1]?2:0);return}ri++;phase='load';pair=null;const go=r=>{if(phase=='load')begin(r)};(nextP||want()).then(go);nextP=null}}},
    draw(){bg('#10142a','#1b2147');c.textAlign='center';
      if(!pair){c.save();c.translate(400,270);c.strokeStyle='#ffffff30';c.lineWidth=6;c.beginPath();c.arc(0,0,34,0,7);c.stroke();c.strokeStyle='#22d3ee';c.beginPath();c.arc(0,0,34,spin*5,spin*5+1.6);c.stroke();c.restore();textAt('Bilder werden geladen …',400,348,20,'#cfd6ff');textAt('Bild '+(ri+1)+' von '+rounds,400,376,14,'#8a93c8');hud(sc[0],sc[1],'Fehlersuche');return}
      const imgs=pair.swap?[pair.b,pair.a]:[pair.a,pair.b];
      [0,1].forEach(i=>{const x=IX[i];c.save();gl(i?R:B,14);rr(x-3,IY-3,SDW*IS+6,SDH*IS+6,10,(i?R:B)+'55');ng();c.beginPath();c.roundRect(x,IY,SDW*IS,SDH*IS,7);c.clip();c.drawImage(imgs[i],x,IY,SDW*IS,SDH*IS);
        pair.diffs.forEach(d=>{const px=x+d.x*IS,py=IY+d.y*IS,rd=d.r*IS+6;if(d.by>=0){const col=d.by?R:B,k=Math.min(1,d.t/.35),e=1-Math.pow(1-k,3);c.strokeStyle=col;c.lineWidth=4;c.globalAlpha=.95;c.beginPath();c.arc(px,py,rd*(1.5-.5*e),0,7);c.stroke();c.fillStyle=col+'33';c.fill();c.globalAlpha=1}
          else if(phase=='reveal'){c.setLineDash([6,5]);c.strokeStyle='#fff';c.lineWidth=3;c.globalAlpha=.55+.4*Math.sin(spin*7);c.beginPath();c.arc(px,py,rd,0,7);c.stroke();c.setLineDash([]);c.globalAlpha=1}});c.restore()});
      fx.forEach(f=>{c.globalAlpha=Math.min(1,f.t*2);if(f.ring){c.strokeStyle=f.col;c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,10+(.9-f.t)*50,0,7);c.stroke()}else if(f.miss){c.strokeStyle=f.col;c.lineWidth=5;c.beginPath();c.moveTo(f.x-9,f.y-9);c.lineTo(f.x+9,f.y+9);c.moveTo(f.x+9,f.y-9);c.lineTo(f.x-9,f.y+9);c.stroke()}else{c.font='bold 26px system-ui';c.fillStyle=f.col;c.fillText(f.txt,f.x,f.y-(.9-f.t)*34)}c.globalAlpha=1});
      const pill=(txt,x,y,col,al)=>{c.font='bold 12px system-ui';const w=c.measureText(txt).width+16;x=cl(x,w/2+4,796-w/2);c.globalAlpha=al;rr(x-w/2,y-11,w,22,11,'#0b1030e6');c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.roundRect(x-w/2,y-11,w,22,11);c.stroke();c.fillStyle='#fff';c.textAlign='center';c.fillText(txt,x,y+4.5);c.globalAlpha=1};
      labs.slice(-3).reverse().forEach((l,k)=>pill(l.txt,IX[1]+SDW*IS/2,IY+SDH*IS-20-k*28,l.col,Math.min(1,l.t*2)*(1-k*.25)));
      if(phase=='reveal'&&pair)pair.diffs.forEach(d=>{if(d.by<0&&d.label)pill(d.label,IX[1]+d.x*IS,IY+d.y*IS+d.r*IS+22,'#fff',.95)});
      [0,1].forEach(i=>{if(now()-kb[i]<3000&&!(i&&S.cpu)){const x=kc[i][0],y=kc[i][1];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(x,y,14,0,7);c.moveTo(x-22,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+22,y);c.moveTo(x,y-22);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+22);c.stroke()}});
      if(S.cpu&&phase=='play'){const x=bot.cx,y=bot.cy;c.save();c.globalAlpha=.7;c.strokeStyle=R;c.lineWidth=2;c.beginPath();c.arc(x,y,13,0,7);c.moveTo(x-20,y);c.lineTo(x-6,y);c.moveTo(x+6,y);c.lineTo(x+20,y);c.moveTo(x,y-20);c.lineTo(x,y-6);c.moveTo(x,y+6);c.lineTo(x,y+20);c.stroke();c.restore()}
      [0,1].forEach(i=>{if(locks[i]>0){const x=IX[i];rr(x,IY,SDW*IS,SDH*IS,7,'#ff000026');rr(x+20,IY+SDH*IS-18,(SDW*IS-40)*locks[i]/1.1,6,3,'#ff6b6b')}});
      rr(250,78,300,8,4,'#0008');rr(250,78,300*Math.max(0,tl/tlim),8,4,tl<10?'#ff6b6b':'#22d3ee');
      const n=pair.diffs.length,sp=26,x0=400-(n-1)*sp/2;pair.diffs.forEach((d,i)=>{const x=x0+i*sp;c.beginPath();c.arc(x,424,9,0,7);c.fillStyle=d.by<0?'#ffffff1c':d.by?R:B;c.fill();c.strokeStyle='#ffffff55';c.lineWidth=2;c.stroke()});
      textAt(phase=='reveal'?(left().length?'Zeit abgelaufen – weiß markierte Unterschiede hast du verpasst':'Alle Unterschiede gefunden!'):'Wer einen Unterschied zuerst antippt, bekommt den Punkt · Fehlklick sperrt kurz',400,452,13,'#aab3e6');
      textAt('Bildquelle: '+src,400,471,10,'#6f78ad');
      hud(sc[0],sc[1],'Bild '+(ri+1)+'/'+rounds+' · '+(fnd[0]+fnd[1])+'/'+n+' gefunden · '+Math.ceil(tl)+' s')}}};
RULES.spot='Zwei gezeichnete Bilder sehen fast gleich aus, doch es sind echte Fehler eingebaut: Ein Gegenstand fehlt, ist neu dazugekommen, hat eine andere Farbe, Größe oder Form, steht woanders, ist gespiegelt oder schief, hat ein anderes Detail (z. B. Schornstein, Schleife, Flagge), eine andere Teilfarbe (z. B. Dach, Schal, Streifen) oder eine andere Anzahl (Fenster, Strahlen, Streifen). Auch Licht an/aus oder ein anderes Motiv, eine andere Uhrzeit oder Ampelfarbe kommen vor. Je nach Schwierigkeit gibt es 4, 6 oder 8 Fehler, auf Schwer sind sie klein und unauffällig. Tippe einen Fehler an: Wer ihn zuerst trifft, bekommt den Punkt und sieht, was anders war. Ein Fehlklick sperrt dich kurz. Es gibt 8 Welten (Wiese, Bauernhof, Strand, Stadt, Unterwasser, Weltraum, Kinderzimmer, Winter) teils mit Tag, Abend und Nacht, jedes Bild entsteht neu und erscheint nur ein einziges Mal. Der Computergegner sucht sichtbar mit einem roten Fadenkreuz und braucht für schwere Fehler länger. Manchmal kommt auch ein Foto aus dem Internet. Ziel 3 / 5 / 7 = 2 / 3 / 4 Bilder. Wer am Ende mehr Fehler gefunden hat, gewinnt. Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2).';
GAMES.push({id:'spot',n:'Fehlersuche',ic:'🔍',d:'Finde die Unterschiede in zwei Bildern schneller als dein Gegner.',cat:'Puzzle',mk:spot,h:'Unterschiede antippen/klicken · Tastatur: WASD + Leertaste (Spieler 1), Pfeile + Enter (Spieler 2)'});
