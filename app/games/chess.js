/* ===== Schach ===== */
const chess=(gst)=>{const SQ=56;let X0=176,Y0=16;const PO=()=>V.por&&!ON&&!gst,lay=()=>{if(PO()){X0=16;Y0=176}else{X0=176;Y0=16}};const ysP=i=>(i?!FL():FL())?12:636;const VAL={P:100,N:320,B:330,R:500,Q:900,K:0},PV={P:1,N:3,B:3,R:5,Q:9,K:0},D8=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],ND=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
const ok=(y,x)=>y>=0&&y<8&&x>=0&&x<8,isW=p=>p==p.toUpperCase();
const att=(b,s,by)=>{const r=s>>3,c0=s&7,w=by=='w',pr=w?r+1:r-1,pp=w?'P':'p';for(const dc of[-1,1])if(ok(pr,c0+dc)&&b[pr*8+c0+dc]==pp)return 1;
const N=w?'N':'n',K=w?'K':'k';for(const[d,e]of ND)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==N)return 1;for(const[d,e]of D8)if(ok(r+d,c0+e)&&b[(r+d)*8+c0+e]==K)return 1;
for(const[d,e]of D8){let y=r+d,x=c0+e;const dg=d&&e;while(ok(y,x)){const p=b[y*8+x];if(p){const u=p.toUpperCase();if(isW(p)==w&&(u=='Q'||(dg?u=='B':u=='R')))return 1;break}y+=d;x+=e}}return 0};
const gen=g=>{const{b,t,ca,ep}=g,w=t=='w',ms=[];for(let s=0;s<64;s++){const p=b[s];if(!p||isW(p)!=w)continue;const u=p.toUpperCase(),r=s>>3,c0=s&7,add=(to,pr)=>ms.push({f:s,t:to,p:pr||''});
if(u=='P'){const d=w?-1:1,r1=r+d,st=w?6:1,pk=w?0:7;if(r1>=0&&r1<8){if(!b[r1*8+c0]){if(r1==pk)'QRBN'.split('').forEach(q=>add(r1*8+c0,w?q:q.toLowerCase()));else{add(r1*8+c0);if(r==st&&!b[(r+2*d)*8+c0])add((r+2*d)*8+c0)}}
for(const dc of[-1,1]){const cc=c0+dc;if(cc<0||cc>7)continue;const ts=r1*8+cc,q=b[ts];if(q&&isW(q)!=w){if(r1==pk)'QRBN'.split('').forEach(z=>add(ts,w?z:z.toLowerCase()));else add(ts)}else if(!q&&ts==ep)add(ts)}}}
else if(u=='N'||u=='K'){for(const[d,e]of(u=='N'?ND:D8)){const y=r+d,x=c0+e;if(!ok(y,x))continue;const q=b[y*8+x];if(!q||isW(q)!=w)add(y*8+x)}
if(u=='K'){const opp=w?'b':'w',ks=w?60:4;if(s==ks&&!att(b,s,opp)){if(ca.includes(w?'K':'k')&&!b[ks+1]&&!b[ks+2]&&b[ks+3]==(w?'R':'r')&&!att(b,ks+1,opp))add(ks+2);if(ca.includes(w?'Q':'q')&&!b[ks-1]&&!b[ks-2]&&!b[ks-3]&&b[ks-4]==(w?'R':'r')&&!att(b,ks-1,opp))add(ks-2)}}}
else{for(const[d,e]of D8){const dg=d&&e;if((u=='B'&&!dg)||(u=='R'&&dg))continue;let y=r+d,x=c0+e;while(ok(y,x)){const q=b[y*8+x];if(!q)add(y*8+x);else{if(isW(q)!=w)add(y*8+x);break}y+=d;x+=e}}}}return ms};
const mk=(g,m)=>{const b=g.b.slice(),p=b[m.f],u=p.toUpperCase(),w=isW(p);let ca=g.ca,ep=-1,cap=b[m.t];b[m.f]='';if(u=='P'&&m.t==g.ep&&!cap&&(m.t&7)!=(m.f&7)){b[m.t+(w?8:-8)]='';cap='x'}b[m.t]=m.p||p;
if(u=='K'){const dc=(m.t&7)-(m.f&7);if(dc==2){b[m.t-1]=b[m.t+1];b[m.t+1]=''}if(dc==-2){b[m.t+1]=b[m.t-2];b[m.t-2]=''}ca=ca.replace(w?/[KQ]/g:/[kq]/g,'')}
if(u=='P'&&Math.abs(m.t-m.f)==16)ep=(m.f+m.t)/2;const rm={0:'q',7:'k',56:'Q',63:'K'};if(rm[m.f])ca=ca.replace(rm[m.f],'');if(rm[m.t])ca=ca.replace(rm[m.t],'');
return{b,t:g.t=='w'?'b':'w',ca,ep,hm:(u=='P'||cap)?0:g.hm+1}};
const legal=g=>{const w=g.t=='w',o=w?'b':'w';return gen(g).filter(m=>{const n=mk(g,m);return!att(n.b,n.b.indexOf(w?'K':'k'),o)})};
const inChk=g=>att(g.b,g.b.indexOf(g.t=='w'?'K':'k'),g.t=='w'?'b':'w');
const isEp=(g,m)=>g.b[m.f].toUpperCase()=='P'&&m.t==g.ep&&!g.b[m.t]&&(m.t&7)!=(m.f&7);
/* ---- Bewertung: Material + Figurentabellen, Läuferpaar, König mittel/endspiel ---- */
const PS={P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
E:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
const ev=g=>{let s=0,mat=0,wk=0,bk=0,wb=0,bb=0;for(let i=0;i<64;i++){const p=g.b[i];if(!p)continue;const u=p.toUpperCase(),w=isW(p),ix=w?i:i^56;if(u=='K'){if(w)wk=ix;else bk=ix;continue}mat+=VAL[u];if(u=='B'){if(w)wb++;else bb++}const v=VAL[u]+PS[u][ix];s+=w?v:-v}
const ph=Math.min(1,mat/4800);s+=PS.K[wk]*ph+PS.E[wk]*(1-ph)-(PS.K[bk]*ph+PS.E[bk]*(1-ph));if(wb>1)s+=30;if(bb>1)s-=30;return s};
let nodes=0,dl=0,ab=0;
const ord=(g,ms)=>{const sc=m=>(g.b[m.t]?VAL[g.b[m.t].toUpperCase()]*10-VAL[g.b[m.f].toUpperCase()]:0)+(m.p?800:0)+(isEp(g,m)?900:0);return ms.sort((a,b)=>sc(b)-sc(a))};
const qs=(g,al,be,qd)=>{const sp=ev(g)*(g.t=='w'?1:-1);if(qd<=0||sp>=be)return sp;if(sp>al)al=sp;if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
const ms=ord(g,legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m)));for(const m of ms){const v=-qs(mk(g,m),-be,-al,qd-1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const search=(g,d,al,be)=>{const ms=legal(g);if(!ms.length)return inChk(g)?-99999-d:0;if(d<=0)return qs(g,al,be,4);if(dl&&(++nodes&127)==0&&now()>dl)ab=1;if(ab)return 0;
for(const m of ord(g,ms)){const v=-search(mk(g,m),d-1,-be,-al);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
let G={b:[],t:'w',ca:'KQkq',ep:-1,hm:0};'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'.split('').forEach(ch=>{if(ch=='/')return;if(ch>='1'&&ch<='8')for(let i=0;i<+ch;i++)G.b.push('');else G.b.push(ch)});
let LM=legal(G),sel=-1,tg=[],pm=null,anim=null,last=null,res=null,cw=[],cb=[],rep={},th=0,rg=[0,0],hist=[],ck=0,LA=null,pn=-1,hf=0,cmv=0,nm=null,lj='',lt=0;
/* Brettdrehung: eigene Figuren unten (oder oben, je nach Einstellung 'Meine Seite'); Figuren selbst stehen immer aufrecht. Der Gast zeichnet lokal und dreht nur das Brett. */
const humanBlack=!gst&&!ON&&S.cpu===1&&S.chessColor==='b';
const botColor=humanBlack?'w':'b',botSeat=humanBlack?0:1;
const botTurn=()=>!gst&&!ON&&S.cpu===1&&G.t===botColor;
const botPanel=i=>!gst&&!ON&&S.cpu===1&&i===botSeat;
const playerResult=w=>humanBlack&&w?3-w:w;
const FL=()=>gst?S.side!=1:(ON?S.side==1:(S.cpu===1&&(humanBlack!==!!S.side))),px=s=>{const q=FL()?63-s:s;return[X0+(q&7)*SQ,Y0+(q>>3)*SQ]},rot=()=>!!gst&&(FL()?1:0)!=hf,N1=()=>nm?nm[0]:humanBlack?n2():n1,N2=()=>nm?nm[1]:humanBlack?n1:n2();
/* Stellungsschlüssel: en-passant-Feld zählt nur, wenn der Schlag wirklich möglich ist (FIDE-Regel für Wiederholungen) */
const key=g=>g.b.map(q=>q||'.').join('')+g.t+g.ca+(g.ep>=0&&legal(g).some(m=>isEp(g,m))?g.ep:-1);rep[key(G)]=1;
const sq=s=>'abcdefgh'[s&7]+(8-(s>>3));
const claimable=()=>!res&&!anim&&(G.hm>=100||rep[key(G)]>=3);
/* Zu wenig Material: König allein, König+Leichtfigur gegen König, oder nur Läufer auf gleichfarbigen Feldern */
const insuf=g=>{const p=[];g.b.forEach((q,i)=>{if(q&&q.toUpperCase()!='K')p.push([q.toUpperCase(),(i>>3)+(i&7)&1])});if(!p.length)return 1;if(p.length==1)return 'NB'.includes(p[0][0]);return p.every(q=>q[0]=='B'&&q[1]==p[0][1])};
/* Zugnotation (SAN) */
const san=(g,m,n,lm)=>{const p=g.b[m.f],u=p.toUpperCase(),cap=g.b[m.t]||isEp(g,m);let s;
if(u=='K'&&Math.abs((m.t&7)-(m.f&7))==2)s=(m.t&7)>(m.f&7)?'O-O':'O-O-O';
else if(u=='P')s=(cap?'abcdefgh'[m.f&7]+'x':'')+sq(m.t)+(m.p?'='+m.p.toUpperCase():'');
else{const o=lm.filter(x=>x!==m&&x.t==m.t&&g.b[x.f]==p);let d='';if(o.length){const sf=o.some(x=>(x.f&7)==(m.f&7)),sr=o.some(x=>(x.f>>3)==(m.f>>3));d=!sf?'abcdefgh'[m.f&7]:!sr?String(8-(m.f>>3)):sq(m.f)}s=u+d+(cap?'x':'')+sq(m.t)}
const ch=inChk(n);return s+(ch?(legal(n).length?'+':'#'):'')};
const doMove=m=>{const p=G.b[m.f],w=G.t=='w',ep=isEp(G,m),cap=ep?(w?'p':'P'):G.b[m.t],nx=mk(G,m),sn=san(G,m,nx,LM),br=!botTurn()&&brilliantMove(G,m,nx,LM);if(cap)(w?cw:cb).push(cap);
const cs=p.toUpperCase()=='K'&&Math.abs((m.t&7)-(m.f&7))==2;anim={f:m.f,t:m.t,p:m.p||p,t0:now(),r:cs?((m.t&7)>(m.f&7)?{f:m.t+1,t:m.t-1}:{f:m.t-2,t:m.t+1}):null};last=[m.f,m.t];LA={f:anim.f,t:anim.t,p:anim.p,r:anim.r};
hist.push({w,n:Math.floor(hist.length/2)+1,s:sn+(br?'!!':''),br:!!br});
G=nx;sel=-1;tg=[];pm=null;LM=legal(G);const k=key(G);rep[k]=(rep[k]||0)+1;{const zk=zh(G);hz.set(zk,(hz.get(zk)||0)+1)}ck=inChk(G);if(br){snd(880,.12,'triangle');if(!ON)toast('Brillanter Zug! !!');}else snd(cap?200:330,.06);if(cap)spark(X0+(m.t&7)*SQ+SQ/2,Y0+(m.t>>3)*SQ+SQ/2,w?B:R,10);
if(!LM.length)res={w:ck?(w?1:2):0,msg:ck?'Schachmatt':'Patt',t:1.1};else if(G.hm>=150)res={w:0,msg:'Remis (75-Z\u00fcge-Regel)',t:1.1};else if(rep[k]>=5)res={w:0,msg:'Remis (f\u00fcnfmalige Wiederholung)',t:1.1};else if(insuf(G))res={w:0,msg:'Remis (zu wenig Material)',t:1.1};else if(ck)snd(600,.15,'triangle')};
/* Computer: Iterative Tiefensuche mit Alpha-Beta und Schlagzug-Nachsuche; Einfach macht Fehler, Schwer rechnet bis ca. 0,7 s */
const aiMove=()=>{const lv=DI();if(lv==0&&Math.random()<.2)return LM[Math.random()*LM.length|0];if(lv==2)return hard();
const maxD=[1,2,5][lv],noise=[40,12,2][lv],budget=lv==2?700:0;let ms=ord(G,LM.slice()),best=null,t0=now();ab=0;nodes=0;dl=budget?t0+budget:0;
for(let d=1;d<=maxD;d++){const sc=[];let al=-1e9;for(const m of ms){const v=-search(mk(G,m),d-1,-1e9,lv==2?-al:1e9);if(ab)break;sc.push({m,v});if(v>al&&lv==2)al=v}
if(ab||sc.length<ms.length)break;sc.forEach(x=>x.v+=rnd(0,noise));sc.sort((a,b)=>b.v-a.v);best=sc;ms=sc.map(x=>x.m);if(sc[0].v>90000)break;if(budget&&now()-t0>budget*.5)break}
dl=0;ab=0;if(!best)return ms[0];return(lv==0?best[Math.min(best.length-1,Math.random()*3|0)]:best[0]).m};
/* ---- Stufe Schwer: Zobrist-Hash, Transpositionstabelle, Nullzug, Zugreduktion, Killer-/History-Sortierung, Schachverlängerung, Wiederholungs-Erkennung, erweiterte Bewertung ---- */
const ZR=(()=>{let s=2463534242;const r=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0};return Array.from({length:800},()=>[r(),r()])})(),PIX={P:0,N:1,B:2,R:3,Q:4,K:5},MATE=30000,MT=29000;
const zh=g=>{let a=0,b=0;for(let i=0;i<64;i++){const p=g.b[i];if(p){const z=ZR[((isW(p)?0:6)+PIX[p.toUpperCase()])*64+i];a^=z[0];b^=z[1]}}
if(g.t=='b'){a^=ZR[768][0];b^=ZR[768][1]}for(let i=0;i<4;i++)if(g.ca.includes('KQkq'[i])){a^=ZR[769+i][0];b^=ZR[769+i][1]}if(g.ep>=0){const z=ZR[773+(g.ep&7)];a^=z[0];b^=z[1]}return(a>>>0)*2097152+(b>>>11)};
const hz=new Map();hz.set(zh(G),1);
/* Bauernstruktur, Freibäuer, Türme auf offenen Linien, Königsschutz, Könige im Endspiel näherbringen */
const PP=[0,5,10,20,35,60,100,0],WN=new Int8Array(8),WX=new Int8Array(8),BN=new Int8Array(8),BX=new Int8Array(8),WC=new Int8Array(8),BC=new Int8Array(8);
const evx=g=>{const b=g.b;let s=0,mw=0,mb=0,wk=0,bk=0;WN.fill(9);BN.fill(9);WX.fill(-1);BX.fill(-1);WC.fill(0);BC.fill(0);
for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const f=i&7,r=i>>3,u=p.toUpperCase(),w=isW(p);if(u=='P'){if(w){WC[f]++;if(r<WN[f])WN[f]=r;if(r>WX[f])WX[f]=r;mw+=100}else{BC[f]++;if(r<BN[f])BN[f]=r;if(r>BX[f])BX[f]=r;mb+=100}}else if(u=='K'){if(w)wk=i;else bk=i}else if(w)mw+=VAL[u];else mb+=VAL[u]}
const ph=Math.min(1,(mw+mb)/4800);
for(let f=0;f<8;f++){
if(WC[f]){if(WC[f]>1)s-=10*(WC[f]-1);if((f==0||!WC[f-1])&&(f==7||!WC[f+1]))s-=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(BN[g2]<WN[f])pass=0;if(pass)s+=PP[7-WN[f]]*(1+(1-ph)*.6)}
if(BC[f]){if(BC[f]>1)s+=10*(BC[f]-1);if((f==0||!BC[f-1])&&(f==7||!BC[f+1]))s+=12;let pass=1;for(let g2=Math.max(0,f-1);g2<=Math.min(7,f+1);g2++)if(WX[g2]>BX[f])pass=0;if(pass)s-=PP[BX[f]]*(1+(1-ph)*.6)}}
for(let i=0;i<64;i++){const p=b[i];if(p=='R'){const f=i&7;if(!WC[f])s+=BC[f]?9:18}else if(p=='r'){const f=i&7;if(!BC[f])s-=WC[f]?9:18}}
if(ph>.35){const wf=wk&7,bf=bk&7;if(wk>>3>=6)for(let f=Math.max(0,wf-1);f<=Math.min(7,wf+1);f++)if(!WC[f])s-=14*ph;if(bk>>3<=1)for(let f=Math.max(0,bf-1);f<=Math.min(7,bf+1);f++)if(!BC[f])s+=14*ph}
if(ph<.45){const d=Math.abs((wk>>3)-(bk>>3))+Math.abs((wk&7)-(bk&7)),adv=mw-mb;if(adv>200)s+=(14-d)*5*(1-ph);else if(adv<-200)s-=(14-d)*5*(1-ph)}
return s};
const stat=g=>(ev(g)+evx(g))*(g.t=='w'?1:-1)+8;
let tt=new Map(),kil=[],hh=new Int32Array(4096),pathH=[];
const nonP=(g,w)=>{for(let i=0;i<64;i++){const p=g.b[i];if(p&&isW(p)==w&&'NBRQ'.includes(p.toUpperCase()))return 1}return 0};
const mvs=(g,ms,tm,ply)=>{const k=kil[ply]||[];for(const m of ms){const v=g.b[m.t],a=g.b[m.f];let s;
if(tm&&m.f==tm[0]&&m.t==tm[1]&&m.p==tm[2])s=1e7;else if(v)s=1e6+VAL[v.toUpperCase()]*10-VAL[a.toUpperCase()]/10;else if(m.p)s=9e5+VAL[m.p.toUpperCase()];else if(a.toUpperCase()=='P'&&(m.f&7)!=(m.t&7))s=1e6+900;
else if(k[0]&&k[0].f==m.f&&k[0].t==m.t)s=8e5;else if(k[1]&&k[1].f==m.f&&k[1].t==m.t)s=7.9e5;else s=hh[m.f*64+m.t];m.s=s}return ms.sort((a,b)=>b.s-a.s)};
const Q2=(g,al,be,ply,qd)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g),sp=stat(g);let ms;if(inC){if(qd>=8)return sp;ms=legal(g);if(!ms.length)return-MATE+ply}else{if(sp>=be)return sp;if(sp>al)al=sp;if(qd>=8)return sp;ms=legal(g).filter(m=>g.b[m.t]||m.p||isEp(g,m))}
for(const m of mvs(g,ms,null,ply)){if(!inC&&!m.p){const v=g.b[m.t];if(v&&sp+VAL[v.toUpperCase()]+220<al)continue}
const v=-Q2(mk(g,m),-be,-al,ply+1,qd+1);if(ab)return 0;if(v>=be)return v;if(v>al)al=v}return al};
const S2=(g,d,al,be,ply,np)=>{const h=zh(g);if(ply>0){if(g.hm>=100||pathH.indexOf(h)>=0||hz.get(h)>=1)return 0}
pathH.push(h);const v=S2i(g,h,d,al,be,ply,np);pathH.pop();return v};
const S2i=(g,h,d,al,be,ply,np)=>{if(dl&&(++nodes&255)==0&&now()>dl)ab=1;if(ab)return 0;
const inC=inChk(g);if(inC&&ply<40)d++;if(d<=0)return Q2(g,al,be,ply,0);
const al0=al,e=tt.get(h);let tm=null;if(e){tm=e.m;if(e.d>=d&&ply>0){let v=e.v;if(v>MT)v-=ply;else if(v<-MT)v+=ply;if(e.f==0||(e.f==1&&v>=be)||(e.f==2&&v<=al))return v}}
if(np&&!inC&&d>=3&&be<MT&&ply>0&&nonP(g,g.t=='w')&&stat(g)>=be){const n={b:g.b,t:g.t=='w'?'b':'w',ca:g.ca,ep:-1,hm:g.hm+1},v=-S2(n,d-3,-be,-be+1,ply+1,0);if(ab)return 0;if(v>=be)return v>MT?be:v}
const ms=legal(g);if(!ms.length)return inC?-MATE+ply:0;mvs(g,ms,tm,ply);let bm=null,bv=-1e9;
for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(g,m),q=!g.b[m.t]&&!m.p&&!isEp(g,m);let v;
if(i==0)v=-S2(n,d-1,-be,-al,ply+1,1);
else{let r=0;if(i>=4&&d>=3&&q&&!inC)r=i>=10&&d>=5?2:1;v=-S2(n,d-1-r,-al-1,-al,ply+1,1);if(!ab&&v>al&&r)v=-S2(n,d-1,-al-1,-al,ply+1,1);if(!ab&&v>al&&v<be)v=-S2(n,d-1,-be,-al,ply+1,1)}
if(ab)return 0;if(v>bv){bv=v;bm=m;if(v>al){al=v;if(al>=be){if(q){const k=kil[ply]||(kil[ply]=[]);if(!k[0]||k[0].f!=m.f||k[0].t!=m.t){k[1]=k[0];k[0]=m}hh[m.f*64+m.t]+=d*d}break}}}}
let sv=bv;if(sv>MT)sv+=ply;else if(sv<-MT)sv-=ply;tt.set(h,{d,v:sv,f:bv<=al0?2:bv>=be?1:0,m:[bm.f,bm.t,bm.p]});return bv};
/* Wurzelsuche mit Iterative Deepening; Zeitbudget ca. 1,2 s */
const hard=()=>{const t0=now(),budget=1200;nodes=0;ab=0;dl=t0+budget;if(tt.size>4e5)tt.clear();kil=[];hh.fill(0);pathH.length=0;
let ms=legal(G);if(ms.length==1){dl=0;return ms[0]}
const rh=zh(G);ms.forEach(m=>m.s=0);let best=ms[0];
if(hist.length<9){/* Eröffnungsvielfalt: unter den fast gleich guten Zügen (Tiefe 3) zufällig wählen */
 const sc=ms.map(m=>{pathH.length=0;pathH.push(rh);return{m,v:-S2(mk(G,m),2,-1e9,1e9,1,1)}});sc.sort((a,b)=>b.v-a.v);const top=sc.filter(x=>x.v>=sc[0].v-12);if(!ab&&sc[0].v<MT&&top.length>1&&Math.random()<.85){dl=0;ab=0;return top[Math.random()*top.length|0].m}ab=0}
for(let d=1;d<=14;d++){pathH.length=0;pathH.push(rh);ms.sort((a,b)=>b.s-a.s);let al=-1e9,ib=null,iv=-1e9,full=1;
 for(let i=0;i<ms.length;i++){const m=ms[i],n=mk(G,m);let v;
  if(i==0)v=-S2(n,d-1,-1e9,-al,1,1);else{v=-S2(n,d-1,-al-1,-al,1,1);if(!ab&&v>al)v=-S2(n,d-1,-1e9,-al,1,1)}
  if(ab){full=0;break}m.s=v;if(i==0||v>iv){iv=v;ib=m}if(v>al)al=v}
 if(ib)best=ib;
 if(!full||Math.abs(iv)>MT||now()-t0>budget*.5)break}
dl=0;ab=0;return best};
/* Conservative, bounded tactical review, independent of bot difficulty.
   Only a real, legally capturable non-pawn sacrifice with a sound continuation qualifies.
   Equal exchanges, already lost positions and incomplete searches are not rewarded. */
const pieceValue=p=>p?VAL[p.toUpperCase()]||0:0;
const gain=(g,m)=>pieceValue(g.b[m.t])+(isEp(g,m)?100:0)+(m.p?pieceValue(m.p)-100:0);
const exchange=(g,target,depth=7)=>{
 if(!depth)return 0;
 let best=0;
 for(const m of legal(g))if(m.t===target&&g.b[target]){
  best=Math.max(best,gain(g,m)-exchange(mk(g,m),target,depth-1));
 }
 return best;
};
const brilliantMove=(g,m,next,moves)=>{
 const piece=g.b[m.f];
 if(!piece||!'NBRQ'.includes(piece.toUpperCase())||moves.length<2)return false;
 const taking=legal(next).filter(r=>r.t===m.t&&next.b[r.t]);
 if(!taking.length)return false;
 const cost=Math.max(...taking.map(r=>gain(next,r)-exchange(mk(next,r),m.t)))-gain(g,m);
 if(cost<150)return false;
 // Use a dedicated alpha-beta search with tactical captures and legal check evasions.
 // Compare the played move against every alternative at the same completed depth.
 const until=now()+550;let visited=0,stopped=false;
 const limit=()=>{if(++visited>42000||((visited&63)===0&&now()>until)){stopped=true;return true}return false};
 const review=(p,d,a,b,ply,q)=>{
  if(limit())return 0;
  if(p.hm>=100)return 0;
  const ms=legal(p),check=inChk(p);
  if(!ms.length)return check?-30000+ply:0;
  if(insuf(p))return 0;
  if(d<=0){
   const score=stat(p);
   if(q<=0)return score;
   if(!check){if(score>=b)return score;if(score>a)a=score;}
   const tactical=check?ms:ms.filter(x=>p.b[x.t]||x.p||isEp(p,x));
   for(const x of ord(p,tactical)){const v=-review(mk(p,x),0,-b,-a,ply+1,q-1);if(stopped)return 0;if(v>=b)return v;if(v>a)a=v}
   return a;
  }
  for(const x of ord(p,ms)){const v=-review(mk(p,x),d-1,-b,-a,ply+1,q);if(stopped)return 0;if(v>=b)return v;if(v>a)a=v}
  return a;
 };
 let result=null;
 for(const depth of [3,4]){
  const played=-review(next,depth-1,-31000,31000,1,4);
  if(stopped)break;
  let best=played;
  for(const alt of ord(g,moves.filter(x=>x.f!==m.f||x.t!==m.t||x.p!==m.p))){
   const score=-review(mk(g,alt),depth-1,-31000,-best,1,4);
   if(stopped)break;
   if(score>best)best=score;
  }
  if(stopped)break;
  result={played,best};
  if(best-played>65||played<-70)break;
 }
 return !!result&&result.played>=-70&&result.best-result.played<=65;
};
const hu=()=>!botTurn();
const resign=i=>{if(!rg[i]){rg[i]=now();snd(300,.05);return}res={w:i?1:2,msg:'Aufgabe',t:.6}};
/* ---- Figuren: ruhige, eigene Vektor-Silhouetten (48x48-Raster, Mitte 0/0) ---- */
const dp=(p,x,y,sc=1.1,lite)=>{const al=1;
  const type=p.toUpperCase(),white=isW(p),fill=white?'#fbf8f0':'#2c3643',edge=white?'#2a3441':lite?'#8fa3bd':'#0c1015';
  c.save();c.translate(x,y);c.scale(sc,sc);c.globalAlpha=al;c.lineWidth=1.7;c.lineJoin='round';c.lineCap='round';c.strokeStyle=edge;c.fillStyle=fill;
  c.fillStyle='#0003';c.beginPath();c.ellipse(0,17.5,14,3,0,0,7);c.fill();c.fillStyle=fill;
  const P=d=>{const q=new Path2D(d);c.fill(q);c.stroke(q)},ball=(a,b,r)=>{c.beginPath();c.arc(a,b,r,0,7);c.fill();c.stroke()};
  /* Sockel */
  P('M-13,17 L13,17 Q14,17 14,15.5 L14,13.5 Q14,12 12.5,12 L-12.5,12 Q-14,12 -14,13.5 L-14,15.5 Q-14,17 -13,17Z');
  if(type=='P'){P('M-5.5,-3 Q-3.5,4 -9,12 L9,12 Q3.5,4 5.5,-3Z');P('M-7,-4.5 h14 a1.5,1.5 0 0 1 0,3 h-14 a1.5,1.5 0 0 1 0,-3Z');ball(0,-11,6.6)}
  else if(type=='R'){P('M-8.5,12 L-7.5,-8 L-11,-11 L-11,-20 L-6.2,-20 L-6.2,-16 L-2.4,-16 L-2.4,-20 L2.4,-20 L2.4,-16 L6.2,-16 L6.2,-20 L11,-20 L11,-11 L7.5,-8 L8.5,12Z');c.beginPath();c.moveTo(-11,-11);c.lineTo(11,-11);c.stroke()}
  else if(type=='N'){P('M-10,12 C-10,3 -3,1 -1.5,-5 C-5,-4 -8,-1 -11.5,1.5 C-14.5,-1.5 -10,-8 -6.5,-11.5 C-5.5,-15 -4,-18 -3,-21 L0,-17.5 C8,-17 14,-9 12.5,12Z');c.fillStyle=edge;ball(-3.4,-12.5,1.3);c.fillStyle=fill;c.beginPath();c.moveTo(-11.6,-1);c.lineTo(-9,-3);c.stroke()}
  else if(type=='B'){P('M-8.5,12 Q-3,5 -4,-1 C-9.5,-4.5 -8.5,-14 0,-20 C8.5,-14 9.5,-4.5 4,-1 Q3,5 8.5,12Z');P('M-6,-1 h12 a1.4,1.4 0 0 1 0,2.8 h-12 a1.4,1.4 0 0 1 0,-2.8Z');ball(0,-22,2.4);c.beginPath();c.moveTo(-1.6,-13);c.lineTo(3,-8.5);c.stroke()}
  else if(type=='Q'){P('M-9,12 Q-5,3 -8.5,-6 L-13,-17 L-6.5,-11 L-6.5,-20 L0,-12 L6.5,-20 L6.5,-11 L13,-17 L8.5,-6 Q5,3 9,12Z');[-13,-6.5,0,6.5,13].forEach((v,i)=>ball(v,[-18.5,-21.5,-23.5,-21.5,-18.5][i],2));P('M-7,-3 h14 a1.4,1.4 0 0 1 0,2.8 h-14 a1.4,1.4 0 0 1 0,-2.8Z')}
  else if(type=='K'){P('M-9,12 Q-5,3 -9,-5 C-12.5,-11 -6.5,-15 0,-15 C6.5,-15 12.5,-11 9,-5 Q5,3 9,12Z');P('M-7.5,-3 h15 a1.4,1.4 0 0 1 0,2.8 h-15 a1.4,1.4 0 0 1 0,-2.8Z');P('M-1.7,-16 L-1.7,-19.5 L-5,-19.5 L-5,-23 L-1.7,-23 L-1.7,-26.5 L1.7,-26.5 L1.7,-23 L5,-23 L5,-19.5 L1.7,-19.5 L1.7,-16Z')}
  c.restore()};
const SAN_LIST=(i)=>hist.filter(h=>h.w==(i==0)).slice(-6);
const api={free:1,rot,who(){return res?9:(G.t==='w'?0:1)^(humanBlack?1:0)},click(x,y,pl){if(gst||res||th||anim)return;lay();const own=!ON||pl===(G.t=='w'?0:1);
const bi=[0,1].find(i=>(PO()?(x>352&&x<464&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>414&&y<454))&&!botPanel(i)&&(!ON||pl===i));if(bi!=null){resign(bi);return}
if(own&&claimable()&&hu()){const i=G.t=='w'?0:1;if(PO()?(x>236&&x<344&&y>ysP(i)+100&&y<ysP(i)+140):(x>(i?640:16)&&x<(i?784:160)&&y>350&&y<374)){res={w:0,msg:'Remis auf Antrag',t:.6};snd(500,.06);return}}
if(!own)return;
if(pm){const k=Math.floor((x-(X0+2*SQ))/SQ);if(y>Y0+3.5*SQ&&y<Y0+4.5*SQ&&k>=0&&k<4)doMove(pm[k]);else pm=null;return}
if(!hu())return;const c0=Math.floor((x-X0)/SQ),r0=Math.floor((y-Y0)/SQ);if(c0<0||c0>7||r0<0||r0>7){sel=-1;tg=[];return}let s=r0*8+c0;if(FL())s=63-s;const mv=tg.filter(m=>m.t==s);
if(sel>=0&&mv.length){if(mv.length>1)pm=mv;else doMove(mv[0]);return}const p=G.b[s];if(p&&isW(p)==(G.t=='w')){if(sel==s){sel=-1;tg=[];return}sel=s;tg=LM.filter(m=>m.f==s);snd(420,.03)}else{sel=-1;tg=[]}},
load(s){if(!gst||!s)return;if(pn>=0&&s.n>pn&&s.an)anim={...s.an,t0:now()};else if(s.n<pn||pn<0)anim=null;pn=s.n;G={b:s.G.b,t:s.G.t,ca:s.G.ca,ep:s.G.ep,hm:s.G.hm};tg=s.tg.map(a=>({f:a[0],t:a[1],p:''}));sel=s.sel;last=s.last;ck=!!s.ck;res=s.res;cw=s.cw;cb=s.cb;hist=s.hist;rg=s.rg;pm=s.pm&&s.pm.map(q=>({p:q}));hf=s.hf;cmv=s.cm;nm=s.nm},
update(dt){if(anim&&now()-anim.t0>220)anim=null;if(ON&&ON.role==0&&ON.send){const o={G:{b:G.b,t:G.t,ca:G.ca,ep:G.ep,hm:G.hm},tg:tg.map(m=>[m.f,m.t]),sel,last,an:LA,n:hist.length,ck:ck?1:0,res:res&&{w:res.w,msg:res.msg},cw,cb,hist:hist.slice(-14),rg:rg.map(v=>v?1:0),pm:pm&&pm.map(m=>m.p),hf:FL()?1:0,cm:claimable()?1:0,nm:[n1,n2()]},j=JSON.stringify(o);if(j!==lj||now()-lt>1000){lj=j;lt=now();ON.send({ch:o})}}if(res){res.t-=dt;if(res.t<=0&&!over){window.RX=res.msg+' \u00b7 ';fin(playerResult(res.w))}return}
if(!anim&&!th&&botTurn()){th=1;setTimeout(()=>{if(cur!==api||res||over||!botTurn()){th=0;return}doMove(aiMove());th=0},380)}rg.forEach((v,i)=>{if(v&&now()-v>2500)rg[i]=0})},
draw(){lay();if(gst&&anim&&now()-anim.t0>220)anim=null;c.textAlign='center';c.textBaseline='alphabetic';bg('#161b24','#0e1218');const BX=X0-10,BY=Y0-10,BW=8*SQ+20;
c.save();c.shadowColor='#0008';c.shadowBlur=S.anim?24:0;c.shadowOffsetY=6;rr(BX,BY,BW,BW,14,'#222a37');c.restore();
c.save();c.beginPath();c.roundRect(X0,Y0,8*SQ,8*SQ,6);c.clip();
for(let s=0;s<64;s++){const r=s>>3,c0=s&7;c.fillStyle=(r+c0)%2?'#6f8499':'#ebe7dc';c.fillRect(X0+c0*SQ,Y0+r*SQ,SQ,SQ)}
if(last)last.forEach(s=>{const[a,b]=px(s);c.fillStyle='#f2c94c66';c.fillRect(a,b,SQ,SQ)});
if(hist[hist.length-1]?.br&&last){const[a,b]=px(last[1]);c.fillStyle='#16a6a688';c.fillRect(a,b,SQ,SQ)}
if(sel>=0){const[a,b]=px(sel);c.fillStyle='#ffffff55';c.fillRect(a,b,SQ,SQ)}
if(ck&&!res){const k=G.b.indexOf(G.t=='w'?'K':'k'),kp=px(k),x=kp[0]+SQ/2,y=kp[1]+SQ/2,g=c.createRadialGradient(x,y,3,x,y,SQ*.62);g.addColorStop(0,'#ef4444ee');g.addColorStop(1,'#ef444400');c.fillStyle=g;c.fillRect(x-SQ,y-SQ,2*SQ,2*SQ)}
c.font='600 10px system-ui';for(let i=0;i<8;i++){c.textAlign='right';c.fillStyle=i%2?'#6f8499':'#ebe7dc';c.fillText((FL()?'hgfedcba':'abcdefgh')[i],X0+i*SQ+SQ-4,Y0+8*SQ-4);c.textAlign='left';c.fillStyle=i%2?'#ebe7dc':'#6f8499';c.fillText(FL()?i+1:8-i,X0+4,Y0+i*SQ+12)}c.textAlign='center';
c.restore();
const place=(s,fromS,t0)=>{const pp=px(s);let x=pp[0]+SQ/2,y=pp[1]+SQ/2;if(fromS!=null){const u=Math.min(1,(now()-t0)/200),e=1-(1-u)*(1-u),pf=px(fromS),fx=pf[0]+SQ/2,fy=pf[1]+SQ/2;x=fx+(x-fx)*e;y=fy+(y-fy)*e}return[x,y]};
for(let s=0;s<64;s++){const p=G.b[s];if(!p)continue;let q;if(anim&&s==anim.t)q=place(s,anim.f,anim.t0);else if(anim&&anim.r&&s==anim.r.t)q=place(s,anim.r.f,anim.t0);else q=place(s);dp(p,q[0],q[1])}
if(hist[hist.length-1]?.br&&last){const[a,b]=px(last[1]);circ(a+SQ-11,b+11,12,'#159b9b');c.fillStyle='#fff';c.font='800 14px system-ui';c.textAlign='center';c.fillText('!!',a+SQ-11,b+16)}
tg.forEach(m=>{const pt=px(m.t),x=pt[0]+SQ/2,y=pt[1]+SQ/2;if(G.b[m.t]||isEp(G,m)){c.strokeStyle='#1e293bcc';c.lineWidth=4;c.beginPath();c.arc(x,y,SQ*.44,0,7);c.stroke()}else circ(x,y,SQ*.15,'#1e293b77')});
if(pm){c.fillStyle='#0b0f16b0';c.fillRect(X0,Y0,8*SQ,8*SQ);rr(X0+2*SQ-8,Y0+3.5*SQ-8,4*SQ+16,SQ+16,16,'#1d2430');pm.forEach((m,k0)=>{const k=rot()?3-k0:k0;rr(X0+2*SQ+k*SQ+4,Y0+3.5*SQ+4,SQ-8,SQ-8,10,'#ffffff12');dp(m.p,X0+2*SQ+k*SQ+SQ/2,Y0+4*SQ)})}
const panelP=i=>{const Ys=ysP(i),tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw,nmS=String(i?N2():N1()),nt=nmS.length>12?nmS.slice(0,11)+'…':nmS;
rr(16,Ys,448,152,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(17,Ys+1,446,150,15);c.stroke()}
circ(52,Ys+40,22,tc);dp(i?'k':'K',52,Ys+40,.52);c.textAlign='left';c.font='700 17px system-ui';c.fillStyle='#fff';c.fillText(nt,86,Ys+36);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Weiß',86,Ys+55);
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,32+(k%12)*15,Ys+92+Math.floor(k/12)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 13px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,222,Ys+36)}
const L=SAN_LIST(i).slice(-2);c.textAlign='left';L.forEach((h,k)=>{const nw=k==L.length-1;c.fillStyle=h.br?'#51d4cf':nw?'#fff':'#ffffffa0';c.font=(nw||h.br?'700 ':'')+'15px system-ui';c.fillText(h.n+'. '+h.s,244,Ys+34+k*22)});
if(ck&&G.t==(i?'b':'w')&&!res){rr(372,Ys+14,80,26,13,'#ef4444');c.textAlign='center';c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',412,Ys+32)}
c.textAlign='center';
if(act&&(gst?cmv:claimable())&&!botPanel(i)){rr(236,Ys+100,108,40,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(236.5,Ys+100.5,107,39,11.5);c.stroke();c.font='600 13px system-ui';c.fillStyle='#fff';c.fillText('Remis',290,Ys+118);c.font='10px system-ui';c.fillText('beanspruchen',290,Ys+132)}
if(!botPanel(i)){rr(352,Ys+100,112,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich?':'Aufgeben',408,Ys+125)}return pts}; const P2=[0,1].map(i=>{if(PO())return panelP(i);const x=i?636:12,tc=i?R:B,act=G.t==(i?'b':'w')&&!res,cp=i?cb:cw;rr(x,16,152,448,16,'#ffffff0b');if(act){c.strokeStyle=tc;c.lineWidth=2.5;c.beginPath();c.roundRect(x+1,17,150,446,15);c.stroke()}
circ(x+76,56,22,tc);dp(i?'k':'K',x+76,56,.52);c.font='700 16px system-ui';c.fillStyle='#fff';c.fillText(i?N2():N1(),x+76,102);c.font='12px system-ui';c.fillStyle='#ffffff99';c.fillText(i?'Schwarz':'Wei\u00df',x+76,119);
/* Geschlagene Figuren, nach Wert sortiert, mit Vorsprung */
let pts=0;cp.forEach(q=>pts+=PV[q.toUpperCase()]);const sorted=cp.slice().sort((a,b)=>PV[b.toUpperCase()]-PV[a.toUpperCase()]);sorted.forEach((q,k)=>dp(q,x+22+(k%8)*15,146+Math.floor(k/8)*20,.3,1));
const oth=(i?cw:cb).reduce((a,q)=>a+PV[q.toUpperCase()],0),adv=pts-oth;if(adv>0){c.font='700 12px system-ui';c.fillStyle='#ffffffcc';c.textAlign='right';c.fillText('+'+adv,x+144,Math.min(146+Math.floor((sorted.length-1)/8)*20,186)+4);c.textAlign='center'}
c.strokeStyle='#ffffff18';c.lineWidth=1;c.beginPath();c.moveTo(x+14,196);c.lineTo(x+138,196);c.stroke();
c.font='600 11px system-ui';c.fillStyle='#ffffff77';c.fillText('ZÜGE',x+76,214);
const L=SAN_LIST(i);c.font='14px system-ui';c.textAlign='left';L.forEach((h,k)=>{const y=238+k*21,nw=k==L.length-1;c.fillStyle=h.br?'#51d4cf':nw?'#fff':'#ffffffa0';c.font=(nw||h.br?'700 ':'')+'14px system-ui';c.fillText(h.n+'.',x+18,y);c.fillText(h.s,x+54,y)});c.textAlign='center';
if(ck&&G.t==(i?'b':'w')&&!res){rr(x+36,378,80,24,12,'#ef4444');c.font='700 13px system-ui';c.fillStyle='#fff';c.fillText('Schach!',x+76,395)}
if(act&&(gst?cmv:claimable())&&!botPanel(i)){rr(x+4,350,144,24,12,'#f2c94c33');c.strokeStyle='#f2c94c';c.lineWidth=1.5;c.beginPath();c.roundRect(x+4.5,350.5,143,23,11.5);c.stroke();c.font='600 12px system-ui';c.fillStyle='#fff';c.fillText('Remis beanspruchen',x+76,366)}
if(!botPanel(i)){rr(x+4,414,144,40,12,rg[i]?'#ef4444':'#ffffff14');c.fillStyle='#fff';c.font='600 14px system-ui';c.fillText(rg[i]?'Wirklich aufgeben?':'Aufgeben',x+76,439)}return pts});
if(!gst)LS=humanBlack?[P2[1],P2[0]]:[P2[0],P2[1]];
if(res){c.fillStyle='#0b0f16aa';c.fillRect(X0,Y0,8*SQ,8*SQ);const who=res.w==1?N1()+' gewinnt':res.w==2?N2()+' gewinnt':'Unentschieden';rr(X0+44,Y0+3*SQ-4,8*SQ-88,2*SQ+8,16,'#1d2430');c.font='700 30px system-ui';c.fillStyle='#fff';c.fillText(res.msg,X0+4*SQ,Y0+3.5*SQ+18);c.font='600 16px system-ui';c.fillStyle='#ffffffbb';c.fillText(who,X0+4*SQ,Y0+4.5*SQ+2)}}};return api};
