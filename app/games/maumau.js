/* ===== Mau-Mau: 2–10 Spieler, lokal gegen Computer oder online (Host berechnet, Hände bleiben privat) =====
   52 Karten (2 bis Ass). 6 = Richtungswechsel, 7 = nächster zieht 2 (weitergeben mit einer 7), 8 = nächster setzt aus, Bube = Farbe wünschen (auch auf Bube), Ass = normale Karte.
   15 s pro Zug (sonst Strafkarte). Erst legen, dann innerhalb von 3 s „Mau“ (vorletzte Karte, 1 Strafkarte) bzw. „Mau Mau“ (letzte Karte, 2 Strafkarten) rufen. */
const MM_HAND_SIZE=7,MM_DEAL_MS=1500;
const MMN=10,MMS=[0,1,2,3,4,5,6,7,8,9],MMC=['#e0533d','#3a7bd5','#3f9b4f','#f2c94c','#9b59b6','#e67e22','#16a5a5','#e75480','#8d6e63','#7f8c8d'];
const mmSeats=room=>MMS.map(i=>(room&&room.seats&&room.seats[i])||{k:'off'});
const mmShuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const mmDeck=k=>{const d=[];for(let q=0;q<k;q++)for(let s=0;s<4;s++)for(let r=0;r<=12;r++)d.push(s*13+r);return mmShuf(d)};
/* Darf Karte c auf den Stapel? st = öffentlicher Zustand (top, suit, pend, dr), hand = Hand des Spielers, drc = soeben gezogene Karte */
function mmOK(st,hand,c,drc){
  const r=cdR(c),s=cdS(c);
  if(st.dr&&c!==drc)return false;
  if(st.pend>0)return r==5;
  if(r==9)return true;
  return s==st.suit||r==cdR(st.top)
}
function mmNew(sp,nm,cfg,seq0,rn){
  const act=MMS.filter(s=>sp[s]!='x'),nd=act.length<=4?1:act.length<=7?2:3,deck=mmDeck(nd),H=MMS.map(()=>[]);
  const topAt=deck.findLastIndex(card=>[7,8,10,11].includes(cdR(card)));
  const [top]=deck.splice(topAt,1);
  for(let k=0;k<MM_HAND_SIZE;k++)for(const s of act)H[s].push(deck.pop());
  const st={seq:seq0|0,rn:rn|0,sp:sp.slice(),nm:nm.slice(),hu:sp.map(x=>x=='h'||x=='o'?1:0),n:H.map(h=>h.length),t:act[Math.random()*act.length|0],top,suit:cdS(top),pend:0,dr:0,nd,mau:MMS.map(()=>0),mm:MMS.map(()=>0),fin:[],gu:MMS.map(()=>0),lf:MMS.map(()=>0),ab:0,aft:0,dir:1,cw:-1,ck:0,tl:-1,cwl:-1,dk:deck.length,dcn:0,ph:'play',msg:'',rk:[],rm:MMS.map(()=>0),cfg:{d:cfg.d|0,mau:cfg.mau?1:0}};
  st.msg=st.nm[st.t]+' beginnt';
  return{st,H,deck,disc:[]}
}
/* Host: Spielablauf. emit(snapshot, event) nach jeder Änderung; hooks.onRematch(sitze) wenn alle über die Revanche entschieden haben.
   Es wird bis zum letzten Platz gespielt: Wer keine Karten mehr hat, ist fertig (st.fin = Reihenfolge) und schaut zu. Die Runde endet, wenn nur noch einer übrig ist
   oder alle noch spielenden Menschen „Aufgeben“ (st.gu) gewählt haben.
   Zeitlimit: 15 s pro Zug für Menschen (st.tl = Restzeit in ms), danach +1 Strafkarte und der Nächste ist dran.
   Mau/Mau Mau: erst die Karte legen, dann hat der Spieler 3 s (st.cw = Spieler im Zeitfenster, st.ck = Restkarten 1/0), sonst 1 bzw. 2 Strafkarten. */
function mmHostMake(G,emit,hooks){
  const st=G.st,H=G.H;let deck=G.deck,disc=G.disc,drc=-1,tm=null,tmo=null,tmb=null,rmT=null,stopped=0,rmDone=0,botOnly=0,dlT=0,cwEnd=0,cwCalled=0,pc=null;
  const TURN=15000,CALL=3000;
  const pn=H.map(h=>h.length);
  const later=(f,ms)=>{clearTimeout(tm);tm=setTimeout(()=>{if(!stopped&&st.ph!='end')f()},ms)};
  const out=ev=>{
    st.n=H.map(h=>h.length);st.dk=deck.length;st.dcn=disc.length;
    for(let s=0;s<MMN;s++){const l=H[s].length;
      if(l>=3||!l||l>pn[s])st.mau[s]=0;
      pn[s]=l}
    st.tl=dlT?Math.max(0,dlT-Date.now()):-1;
    st.cwl=st.cw>=0?Math.max(0,cwEnd-Date.now()):-1;
    st.seq++;emit(JSON.parse(JSON.stringify(st)),ev||null)
  };
  const nm=s=>st.nm[s];
  const isFin=s=>st.fin.includes(s);
  const live=s=>st.sp[s]!='x'&&!isFin(s);
  const lives=()=>MMS.filter(live);
  /* nächster Spieler in Spielrichtung (st.dir) */
  const nextOf=s=>{let n=s;for(let i=0;i<MMN;i++){n=(n+st.dir+MMN)%MMN;if(live(n))return n}return s};
  /* noch spielende Menschen (Computer-Plätze und ausgestiegene Spieler zählen nicht) */
  const actH=()=>lives().filter(s=>st.hu[s]&&st.sp[s]!='c');
  /* sind nur noch Computer im Spiel, läuft es schneller ab */
  const tt=ms=>actH().length?ms:Math.round(ms*.5);
  const human=s=>!!st.hu[s]&&st.sp[s]!='c';
  const disarm=()=>{clearTimeout(tmo);tmo=null;dlT=0};
  const arm=s=>{disarm();if(human(s)&&st.ph=='play'){dlT=Date.now()+TURN;tmo=setTimeout(()=>timeout(s),TURN)}};
  const drawN=(s,n)=>{let got=0;for(let i=0;i<n;i++){if(!deck.length&&disc.length){deck=mmShuf(disc);disc=[]}if(!deck.length)break;H[s].push(deck.pop());got++}return got};
  const ok=(s,c)=>mmOK(st,H[s],c,drc);
  const legalOf=s=>H[s].filter(c=>ok(s,c));
  const wishOf=(s,c)=>{const cnt=[0,0,0,0];H[s].forEach(x=>{if(x!==c)cnt[cdS(x)]++});let b=0;for(let i=1;i<4;i++)if(cnt[i]>cnt[b]||(cnt[i]==cnt[b]&&Math.random()<.5))b=i;return b};
  function pick(s,lg){
    const d=st.cfg.d,hand=H[s];if(d==0)return lg[Math.random()*lg.length|0];
    const nx=nextOf(s),nn=H[nx].length,cnt=[0,0,0,0];hand.forEach(c=>cnt[cdS(c)]++);
    let best=lg[0],bs=-1e9;
    for(const c of lg){
      const r=cdR(c),su=cdS(c);let sc=Math.random()*(d==1?5:1.5);
      sc+=cnt[su]*1.2;
      if(hand.some(x=>x!==c&&cdR(x)==r))sc+=1.5;
      if(r==5)sc+=nn<=3?9:3;
      if(r==6)sc+=nn<=2?8:2;
      if(r==4)sc+=nn<=2?4:1;
      if(r==9)sc+=hand.length<=1?12:hand.length<=3?2:-7;
      if(st.pend>0)sc+=50;
      if(sc>bs){bs=sc;best=c}
    }
    return best
  }
  function prompt(){
    if(stopped||st.ph!='play'||chkAbort())return;const s=st.t;
    if(st.sp[s]=='c')later(()=>bot(s),tt(650+Math.random()*750+(st.cfg.d==0?350:0)))
  }
  function bot(s){
    if(stopped||st.ph!='play'||st.t!=s)return;
    if(!actH().length&&++botOnly>700){endGame(1,null);return}
    const lg=legalOf(s);
    if(!lg.length){if(st.dr)endTurn(s);else draw(s);return}
    const c=pick(s,lg);play(s,c,cdR(c)==9?(st.cfg.d==0?Math.random()*4|0:wishOf(s,c)):-1)
  }
  /* Computer rufen „Mau“/„Mau Mau“ meist nach 0,5–1,4 s – manchmal vergessen sie es */
  function botCallSched(s){
    clearTimeout(tmb);if(st.sp[s]!='c')return;
    if(Math.random()<([.6,.88,1][st.cfg.d]??1))tmb=setTimeout(()=>{if(!stopped)doCall(s)},tt(450+Math.random()*900))
  }
  function doCall(s){
    if(!pc||pc.s!=s||!pc.need||cwCalled||st.ph!='anim')return;
    cwCalled=1;clearTimeout(tmb);st.cw=-1;
    if(st.ck==1)st.mau[s]=1;
    out({k:st.ck==1?'mau':'maumau',s});
    if(pc.base)later(settle,tt(350))
  }
  function play(s,c,w){
    disarm();
    const h=H[s];h.splice(h.indexOf(c),1);
    disc.push(st.top);st.top=c;const r=cdR(c);
    st.suit=r==9?(w>=0&&w<4?w:wishOf(s,c)):cdS(c);
    st.dr=0;drc=-1;st.aft=0;
    const ev={k:'play',s,c,w:r==9?st.suit:-1,pe:r==5?st.pend+2:0};
    if(r==5)st.pend+=2;
    /* vorletzte Karte → „Mau“ (1 Karte übrig), letzte Karte → „Mau Mau“ (0 Karten) – gerufen wird NACH dem Legen */
    const need=!!st.cfg.mau&&h.length<=1;
    pc={s,r,need,base:0};cwCalled=0;st.ck=h.length;
    if(need){st.cw=s;cwEnd=Date.now()+tt(CALL);botCallSched(s)}else st.cw=-1;
    st.ph='anim';st.msg=nm(s)+' legt '+cdName(c)+(r==9?' und wünscht '+CD.SN[st.suit]:'')+(need?' – „'+(h.length?'Mau':'Mau Mau')+'“ rufen!':'');
    out(ev);
    later(()=>{if(pc)pc.base=1;settle()},tt(r==9?950:800))
  }
  /* Nach der Karten-Animation: ggf. auf den Ruf warten, sonst Strafe, dann weiter */
  function settle(){
    const p=pc;if(!p)return;
    if(p.need&&!cwCalled&&Date.now()<cwEnd-30){p.base=1;later(settle,cwEnd-Date.now());return}
    clearTimeout(tmb);pc=null;st.cw=-1;
    const s=p.s,r=p.r;
    if(p.need&&!cwCalled){
      const g=drawN(s,st.ck==1?1:2);
      st.msg=nm(s)+' hat „'+(st.ck==1?'Mau':'Mau Mau')+'“ vergessen: +'+g+(g==1?' Karte':' Karten');
      out({k:'draw',s,n:g,pen:1});
      later(()=>complete(s,r),tt(700+g*160))
    }
    else complete(s,r)
  }
  /* Hat der Spieler keine Karten mehr (und ggf. „Mau Mau“ gerufen), ist er fertig – danach geht es weiter */
  function complete(s,r){
    if(!H[s].length){
      st.fin.push(s);const ev={k:'fin',s,fin:st.fin.length};
      if(lives().length<=1){endGame(0,ev);return}
      st.msg=nm(s)+' ist fertig (Platz '+st.fin.length+')';out(ev);
      later(()=>step(s,r),tt(600));return
    }
    step(s,r)
  }
  function step(s,r){
    let t,ev=null;
    if(r==4){
      /* 6 = Richtungswechsel; zu zweit darf der Spieler nochmal */
      st.dir=-st.dir;ev={k:'rev',s};
      if(lives().length==2&&live(s)){t=s;st.msg=nm(s)+' dreht um und ist nochmal dran'}
      else{t=nextOf(s);st.msg='Richtungswechsel: '+nm(t)+' ist dran'}
    }
    else if(r==6){const sk=nextOf(s);t=nextOf(sk);st.msg=nm(sk)+' setzt aus';ev={k:'skip',s:sk}}
    else{t=nextOf(s);st.msg=nm(t)+(st.pend?': +'+st.pend+' ziehen oder eine 7 legen':' ist dran')}
    st.t=t;st.ph='play';arm(t);out(ev);prompt()
  }
  function draw(s){
    if(st.ph!='play'||st.t!=s||st.dr)return;
    disarm();
    if(st.pend>0){
      /* 7 abbekommen: Karten ziehen – danach ist man trotzdem noch mit einem vollen Zug dran */
      const sv=st.pend/2,g=drawN(s,st.pend);st.pend=0;st.ph='anim';st.msg=nm(s)+' zieht '+g+' Karten – danach voller Zug';out({k:'draw',s,n:g,sv:sv});
      later(()=>{st.ph='play';st.aft=1;st.msg=nm(s)+' ist noch einmal ganz normal dran';arm(s);out();prompt()},tt(650+g*150));return
    }
    const g=drawN(s,1);st.aft=0;
    if(!g){st.ph='anim';st.msg='Der Stapel ist leer';out();later(()=>endTurn(s),tt(800));return}
    drc=H[s][H[s].length-1];st.ph='anim';
    if(ok(s,drc)){st.dr=1;st.msg=nm(s)+' zieht – die Karte passt';out({k:'draw',s,n:1});later(()=>{st.ph='play';arm(s);out();prompt()},tt(560))}
    else{st.msg=nm(s)+' zieht eine Karte';out({k:'draw',s,n:1});later(()=>endTurn(s),tt(800))}
  }
  function endTurn(s){
    disarm();st.dr=0;drc=-1;st.aft=0;st.t=nextOf(s);st.ph='play';arm(st.t);
    st.msg=nm(st.t)+(st.pend?': +'+st.pend+' ziehen oder eine 7 legen':' ist dran');out();prompt()
  }
  /* Zeit abgelaufen: Strafkarte (zusätzlich zu offenen 7er-Karten), dann ist der Nächste dran */
  function timeout(s){
    tmo=null;
    if(stopped||st.ph!='play'||st.t!=s)return;
    dlT=0;
    const sv=st.pend/2;let g=0;
    if(st.pend>0){g+=drawN(s,st.pend);st.pend=0}
    g+=drawN(s,1);
    st.dr=0;drc=-1;st.aft=0;st.ph='anim';
    st.msg=nm(s)+' war zu langsam: +'+g+(g==1?' Karte':' Karten');
    out({k:'draw',s,n:g,pen:1,sv:sv});
    later(()=>endTurn(s),tt(700+g*150))
  }
  /* Runde beenden: ab=1 → abgebrochen (alle haben aufgegeben), sonst ist nur noch einer übrig. Rangfolge: erst die Fertigen, dann die übrigen nach Restkarten. */
  function endGame(ab,ev){
    clearTimeout(tm);clearTimeout(tmb);disarm();pc=null;st.cw=-1;
    const rest=lives().sort((a,b)=>H[a].length-H[b].length||a-b);
    st.rk=st.fin.concat(rest);st.ab=ab?1:0;st.ph='end';st.dr=0;drc=-1;
    st.msg=ab?'Runde abgebrochen':nm(st.rk[0])+' gewinnt!';
    st.rm=MMS.map(x=>st.hu[x]?(st.sp[x]=='c'||st.lf[x]?2:0):1);
    out(ev);
    if(hooks&&hooks.onRematch){rmT=setTimeout(()=>{if(!stopped)rmCheck(1)},60000);rmCheck()}
  }
  /* Sind alle noch spielenden Menschen auf „Aufgeben“, wird abgebrochen (erst ab dem ersten Sieger) */
  function chkAbort(){
    if(st.ph=='end'||!st.fin.length)return false;
    const a=actH();
    if(a.length&&a.every(s=>st.gu[s])){endGame(1,{k:'abort'});return true}
    return false
  }
  const humans=()=>MMS.filter(s=>st.hu[s]&&st.sp[s]!='x');
  function rmCheck(force){
    if(rmDone||!hooks||!hooks.onRematch)return;
    const hs=humans();
    if(force||hs.every(s=>st.rm[s])){rmDone=1;clearTimeout(rmT);hooks.onRematch(hs.filter(s=>st.rm[s]==1))}
  }
  return{
    start(dealMs){
      const begin=()=>{st.ph='play';st.msg=nm(st.t)+' beginnt';arm(st.t);out();prompt()};
      if(!dealMs){begin();return}
      st.ph='deal';st.msg='Karten werden ausgeteilt …';out({k:'start'});later(begin,dealMs)
    },
    act(seat,a,p,w){
      if(stopped)return;
      if(st.ph=='end'){
        if((a=='rematch'||a=='leave')&&st.hu[seat]&&!st.rm[seat]){st.rm[seat]=a=='rematch'?1:2;out();rmCheck()}
        return
      }
      if(a=='giveup'){
        if(st.fin.length&&st.hu[seat]&&st.sp[seat]!='c'&&live(seat)){st.gu[seat]=st.gu[seat]?0:1;out({k:'gu',s:seat});chkAbort()}
        return
      }
      if(a=='mau'||a=='maumau'){doCall(seat);return}
      if(st.ph!='play'||seat!==st.t||st.sp[seat]=='c')return;
      if(a=='play'){if(!H[seat].includes(p)||!ok(seat,p))return;clearTimeout(tm);play(seat,p,w|0);return}
      if(a=='draw'){clearTimeout(tm);draw(seat);return}
      if(a=='pass'&&st.dr){clearTimeout(tm);endTurn(seat)}
    },
    gone(s){
      if(st.ph=='end'){if(st.hu[s]&&st.rm[s]!=2){st.rm[s]=2;out();rmCheck()}return}
      if(st.sp[s]!='o')return;
      /* schon fertiger Zuschauer verlässt die Gruppe: einfach merken */
      if(isFin(s)){if(!st.lf[s]){st.lf[s]=1;out()}return}
      st.sp[s]='c';st.nm[s]=st.nm[s]+' (Bot)';st.gu[s]=0;
      if(st.t==s)disarm();
      out();
      if(chkAbort())return;
      if(pc&&pc.s==s&&pc.need&&!cwCalled)botCallSched(s);
      if(st.t==s&&st.ph=='play')later(()=>bot(s),900)
    },
    hand:s=>H[s].slice(),
    dr:s=>s==st.t&&st.dr?drc:-1,
    stop(){stopped=1;clearTimeout(tm);clearTimeout(tmo);clearTimeout(tmb);clearTimeout(rmT)}
  }
}

function mmMk(){
  let ulS=0,ulV=0,ulBolts=[],ulBurst=[],ulP=[],ulShk=0,ulLast=0,st=null,mode='setup',host=null,my=0,myH=[],myDr=-1,ani=[],pile=[],dTop=0,endShown=0,rmSig='',lastTurn=-1,flash={},shake={},wishFor=-1,lastPlay=null,dlT=0,cwT=0,hsent={};
  const DXc=340,PXc=430,PYc=176,PW=78,HW=84,HY=352;
  let dealStart=0,handRound=null;
  const animateDeal=()=>S.anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sortH=h=>h.slice().sort((a,b)=>a-b);
  const demo=()=>{
    const G=mmNew(MMS.map((_,i)=>i<4?(i?'c':'h'):'x'),['Du','Computer 1','Computer 2','Computer 3',...MMS.slice(4).map(i=>'Platz '+(i+1))],{d:1,mau:1},0,0);
    G.st.t=0;G.st.msg='Mau-Mau';myH=sortH(G.H[0]);myDr=-1;
    pile=[{c:G.deck[0],rot:-.22,dx:-6,dy:4},{c:G.deck[1],rot:.17,dx:5,dy:-3},{c:G.st.top,rot:.04,dx:0,dy:0}];dTop=G.st.top;
    return G.st
  };
  st=demo();
  const mine=s=>(mode=='local'||mode=='host'||mode=='guest')&&s==my;
  const myTurn=()=>!!st&&mine(st.t)&&st.ph=='play';
  const inGame=()=>mode=='local'||mode=='host'||mode=='guest';
  const amFin=()=>!!st&&inGame()&&st.fin.includes(my);
  /* „Aufgeben“-Knopf: erst nach dem ersten Sieger, nur für Menschen, die noch spielen */
  const canGU=()=>!!st&&inGame()&&st.ph!='end'&&st.fin.length>0&&!amFin()&&st.sp[my]!='x'&&st.sp[my]!='c'&&wishFor<0;
  const guBtn=()=>canGU()?{x:660,y:300,w:132,h:26}:null;
  const guInfo=()=>{const a=MMS.filter(q=>st.sp[q]!='x'&&st.hu[q]&&st.sp[q]!='c'&&!st.fin.includes(q));return[a.filter(q=>st.gu[q]).length,a.length]};
  const leaveBtn=()=>{const others=MMS.some(q=>q!=my&&st.sp[q]!='x'&&st.hu[q]&&st.sp[q]!='c'&&!st.fin.includes(q));return{x:320,y:414,w:160,h:32,others,t:mode=='host'&&others?'Raum schließen':mode=='guest'?'Gruppe verlassen':'Zum Menü'}};
  const ok=c=>mmOK(st,myH,c,myDr);
  const actSeats=()=>MMS.filter(x=>st.sp[x]!='x');
  /* Platz am Tisch: 0 unten (ich), 1 links, 2 oben, 3 rechts */
  const posOf=s=>{const a=actSeats(),n=a.length,i=a.indexOf(s),j=Math.max(0,a.indexOf(my));return({1:[0],2:[0,2],3:[0,1,3],4:[0,1,2,3]}[n]||[0,1,2,3])[(i-j+n)%n]};
  const handLay=h=>{const n=h.length,sp=n>1?Math.min(HW*.74,(724-HW)/(n-1)):0,x0=400-(sp*(n-1)+HW)/2;return h.map((c,i)=>({c,x:x0+i*sp,y:HY,w:HW,vis:i<n-1?sp:HW}))};
  /* Gegner als Kacheln oben (1 oder 2 Reihen), passt für 1–9 Gegner */
  const TILE_H=50;
  function tiles(){
    const opp=actSeats(),j=Math.max(0,opp.indexOf(my)),o=[];
    for(let i=1;i<opp.length;i++)o.push(opp[(j+i)%opp.length]);
    const k=o.length,rows=k>5?2:1,per=rows==2?Math.ceil(k/2):k,R={};
    o.forEach((s,i)=>{const row=i<per?0:1,cnt=row==0?per:k-per,idx=row==0?i:i-per,w=Math.min(176,(780-(cnt-1)*8)/cnt);R[s]={x:400-(cnt*w+(cnt-1)*8)/2+idx*(w+8),y:6+row*(TILE_H+6),w,h:TILE_H}});
    return R
  }
  const anchor=s=>{if(s==my)return[400,410];const t=tiles()[s];return t?[t.x+t.w/2,t.y+t.h/2]:[400,40]};
  /* ----- Zustand empfangen ----- */
  const syncMine=()=>{if(host){myH=sortH(host.hand(my));myDr=host.dr(my)}};
  function onSnap(snap,ev){
    snap.rk=snap.rk||[];snap.rm=snap.rm||MMS.map(()=>0);snap.fin=snap.fin||[];snap.gu=snap.gu||MMS.map(()=>0);snap.mm=snap.mm||MMS.map(()=>0);snap.lf=snap.lf||MMS.map(()=>0);
    const first=!st||mode=='setup'||!st.seq||st.rn!==snap.rn,jump=!!st&&snap.seq>st.seq+1;
    let from=null;
    if(ev&&ev.k=='play'&&ev.s==my&&!first&&!jump){const i=myH.indexOf(ev.c),L=handLay(myH);from=i>=0?L[i]:(lastPlay&&lastPlay.c==ev.c?lastPlay.p:null)}
    if(snap.ph==='deal'&&(!st||st.ph!=='deal'||st.rn!==snap.rn))dealStart=now();
    st=snap;syncMine();
    dlT=st.tl>=0?now()+st.tl:0;cwT=st.cwl>=0?now()+st.cwl:0;
    if(first||jump){ulS=ulV=st.pend/2;ulBolts=[];ulBurst=[];ulP=[];ani=[];dTop=st.top;pile=[{c:st.top,rot:rnd(-.12,.12),dx:0,dy:0}];flash={};wishFor=-1}
    else if(ev){
      const T=now();
      if(ev.k=='play'){
        const an=anchor(ev.s);
        const sx=from?from.x+from.w/2:an[0],sy=from?from.y+from.w*.7:an[1],sw=from?from.w:ev.s==my?HW:30,rot=0;
        const e={k:'play',c:ev.c,x0:sx,y0:sy,w0:sw,x1:PXc,y1:PYc,w1:PW,r0:rot,r1:rnd(-.16,.16),t0:T,dur:430,done(){dTop=ev.c;pile.push({c:ev.c,rot:e.r1,dx:rnd(-4,4),dy:rnd(-3,3)});if(pile.length>5)pile.shift();snd(520+(ev.c%13)*8,.05,'triangle');if(ev.w>=0){flash.wish={t:now(),s:ev.w}}if(ev.fin){flash[ev.s]={t:now(),txt:'Fertig · Platz '+ev.fin};snd(660,.12,'triangle');setTimeout(()=>snd(880,.22,'triangle'),130)}if(ev.pe)ultiHit(ev.pe/2)}};
        ani.push(e)
      }else if(ev.k=='draw'){
        const an=anchor(ev.s);
        if(ev.sv)ultiPay(ev.sv,an,ev.n);
        for(let i=0;i<Math.min(ev.n,6);i++)ani.push({k:'draw',c:-1,x0:DXc,y0:PYc,w0:PW,x1:an[0],y1:an[1],w1:ev.s==my?HW:30,r0:0,r1:0,t0:T+i*130,dur:380,done(){snd(260,.03,'square')}});
        if(ev.pen)flash[ev.s]={t:T,txt:'+'+ev.n+' Strafe'}
      }else if(ev.k=='mau'){flash[ev.s]={t:T,txt:'MAU!'};snd(660,.12,'triangle')}
      else if(ev.k=='maumau'){flash[ev.s]={t:T,txt:'MAU MAU!'};snd(660,.12,'triangle');setTimeout(()=>snd(790,.16,'triangle'),120)}
      else if(ev.k=='rev'){flash[ev.s]={t:T,txt:'Richtungswechsel'};snd(420,.1,'triangle')}
      else if(ev.k=='fin'){flash[ev.s]={t:T,txt:'Fertig · Platz '+ev.fin};snd(660,.12,'triangle');setTimeout(()=>snd(880,.22,'triangle'),130)}
      else if(ev.k=='skip'){flash[ev.s]={t:T,txt:'setzt aus'};snd(200,.12,'sawtooth')}
    }
    if(st.ph=='end')wishFor=-1;
    if(st.ph!='end'&&endShown){endShown=0;rmSig='';ovHide()}
  }
  const hostEmit=(snap,ev)=>{pushHands(snap);onSnap(snap,ev);if(LUN.ref)LUN.ref.child('snap').set(JSON.stringify({snap,ev})).catch(e=>toast(luErr(e)))};
  function pushHands(snap){
    if(mode!='host'||!LUN.ref||!host||!LUN.room)return;const seats=mmSeats(LUN.room);
    for(let s=0;s<MMN;s++){
      if(snap.sp[s]!='o')continue;const u=seats[s].uid;if(!u)continue;
      const str=JSON.stringify({h:host.hand(s),dr:host.dr(s),rn:snap.rn});
      if(hsent[u]!==str){hsent[u]=str;OL.db.ref('hands/'+LUN.code+'/'+u).set(str).catch(e=>toast(luErr(e)))}
    }
  }
  const send=(a,p,w)=>{
    if(mode=='guest'){LUN.actN++;luRememberGuest();LUN.ref.child('act/'+OL.me).set(JSON.stringify({n:LUN.actN,a,p:p|0,w:w==null?-1:w})).catch(e=>toast(luErr(e)))}
    else if(host)host.act(my,a,p,w)
  };
  /* ----- Overlays ----- */
  const ovHide=()=>{$('#ov').style.display='none'};
  const diffTxt=['Einfach','Normal','Schwer'];
  function setupHTML(){
    const M=S.mm,sg=(cls,arr,cur)=>arr.map(([v,l])=>`<button data-lu=${cls} data-v="${v}" class="${cur==v?'on':''}">${l}</button>`).join('');
    return`<div class=luwrap><h2>Mau-Mau</h2><div class=lusetup>
<div class=lurow><b>Computer-Gegner</b><div class=seg>${sg('mn',[1,2,3,4,5,6,7,8,9].map(v=>[v,v]),M.n)}</div></div>
<div class=lurow><b>Stärke</b><div class=seg>${sg('diff',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],S.d)}</div></div>
<div class=lurow><b>„Mau“ rufen</b><div class=seg>${sg('mauopt',[[1,'Pflicht'],[0,'Aus']],M.mau)}</div></div></div>
<div><button class=btn data-lu=go>Spiel starten</button> <button class=mini data-lu=poker>Poker spielen</button></div>
<div class=luon><b>🌐 Online</b><button class=btn data-lu=create>Raum erstellen</button><input id=lucode maxlength=20 placeholder="RAUMCODE" autocomplete=off autocapitalize=characters><button class="btn r" data-lu=join>Beitreten</button></div>
<p class=luhint>Passende Farbe oder Zahl legen. 6: Richtungswechsel · 7: nächster zieht 2 (mit einer 7 weitergeben) und ist danach trotzdem noch voll dran · 8: nächster setzt aus · Bube: auch auf Bube, neue Farbe wünschen · 15 s pro Zug · Nach dem Legen der vorletzten Karte „Mau“, nach der letzten „Mau Mau“ rufen (3 s Zeit)! Gespielt wird bis zum letzten Platz.</p></div>`
  }
  const showSetup=()=>{mode='setup';st=demo();ani=[];showOv(setupHTML())};
  function frHTML(room){
    const seats=mmSeats(room||LUN.room),inRoom=seats.filter(x=>x.k=='p').map(x=>x.uid),fr=Object.keys(OL.F||{}).filter(u=>!inRoom.includes(u)&&olAllowed(u));
    if(!fr.length)return Object.keys(OL.F||{}).length?'<span class=luhint>Alle deine Freunde sind schon im Raum.</span>':'<span class=luhint>Noch keine Freunde. <button class=mini data-lu=frs>Freunde hinzufügen</button></span>';
    const st_=u=>!OL.P[u]?0:OL.P[u].g?1:2;
    return fr.sort((a,b)=>st_(b)-st_(a)||olNameOf(a).localeCompare(olNameOf(b))).map(u=>{
      const k=st_(u),sent=LUN.inv[u]&&olNow()-LUN.inv[u]<45000,col=['#9ca3af','#f59e0b','#22c55e'][k];
      const btn=k!=1?(sent?'<button class=mini disabled>Eingeladen ✓</button>':`<button class=mini data-lu=inv data-u=${u}>Einladen</button>`):'<button class=mini disabled>Beschäftigt</button>';
      return`<div class=lurow><i style="background:${col}"></i><b>${luHtml(olNameOf(u))}</b>${btn}</div>`}).join('')
  }
  const refreshFr=()=>{const e=$('#lufr');if(e&&mode=='lobby'&&LUN.role=='host'&&LUN.room&&LUN.room.status=='lobby')e.innerHTML=frHTML(LUN.room)};
  window.luFr=refreshFr;
  async function invite(u){
    if(!olCanContact(u))return;
    if(LUN.role!='host'||!LUN.room||LUN.room.status!='lobby'||!u)return;
    if(!OL.F[u]||OL.P[u]?.g){toast(olNameOf(u)+' ist gerade nicht frei.');refreshFr();return}
    try{
      await olWriteInvite(u,{mid:'room:'+LUN.code,code:LUN.code,name:OL.name,game:'maumau',t:0,ts:olTS()});
      LUN.inv[u]=olNow();
      toast('Einladung an '+olNameOf(u)+' gesendet');refreshFr();setTimeout(refreshFr,45500)
    }catch(e){toast(luErr(e))}
  }
  function lobbyHTML(room){
    const seats=mmSeats(room),isHost=LUN.role=='host',L=room.cfg||{};
    const rows=seats.map((x,s)=>{
      let lab,ctl='';
      if(x.k=='p'){lab=luHtml(x.name||'Spieler')+(x.uid==room.host?' <small>(Host)</small>':'');if(isHost&&x.uid!=room.host)ctl=`<button class=mini data-lu=sk data-s=${s} data-v=open>Entfernen</button>`}
      else{lab=x.k=='open'?'<em>wartet auf Spieler …</em>':x.k=='cpu'?'Computer':'<span style="opacity:.5">Aus</span>';
        if(isHost&&s>0)ctl=`<div class=seg>${[['open','Offen'],['cpu','Computer'],['off','Aus']].map(([v,l])=>`<button data-lu=sk data-s=${s} data-v=${v} class="${x.k==v?'on':''}">${l}</button>`).join('')}</div>`}
      return`<div class=lurow><i style="background:${MMC[s]}"></i><b>${lab}</b>${ctl}</div>`}).join('');
    const nAct=seats.filter(x=>x.k=='p'||x.k=='cpu').length,nOpen=seats.filter(x=>x.k=='open').length;
    const ok=nAct>=2&&!nOpen;
    return`<div class=luwrap><div class=kick>Mau-Mau · Online-Raum</div><div class=lucode><input id=luroomcode readonly aria-label="Raumcode" value="${LUN.code}" size=20> <button class=mini data-lu=copycode>Kopieren</button></div><p class=luhint>${isHost?'Lade Freunde unten direkt ein – oder sie geben diesen Code unter „Beitreten“ ein.':'Freunde öffnen Mau-Mau, wählen „Beitreten“ und geben diesen Code ein.'}</p><div class=lusetup style="max-height:38vh;overflow:auto">${rows}</div>
<p class=luhint>Computer: ${diffTxt[L.d|0]||'Normal'} · „Mau“ rufen: ${L.mau?'Pflicht':'aus'}</p>
${isHost&&nOpen?`<div class=lufrw><b>Freunde einladen</b><div id=lufr>${frHTML(room)}</div></div>`:''}
${isHost?`<div><button class=btn data-lu=start ${ok?'':'disabled'}>Spiel starten</button></div><p class=luhint>${ok?'Alle Plätze sind belegt.':nOpen?'Offene Plätze auf „Computer“ oder „Aus“ stellen, sobald niemand mehr kommt.':'Mindestens 2 Spieler nötig.'}</p>`:'<p class=luhint>Warte auf den Host …</p>'}
<div><button class="btn r" data-lu=leave>Raum verlassen</button></div></div>`
  }
  function endHTML(){
    const med=['🥇','🥈','🥉'],online=mode=='host'||mode=='guest',w=st.rk[0];
    const h=st.rk.map((s,i)=>{
      let tag='';
      if(online&&st.hu[s]){tag=st.rm[s]==1?'<small style="color:#4ade80">✓ bereit</small>':st.rm[s]==2?'<small style="opacity:.6">'+(st.lf&&st.lf[s]?'hat die Gruppe verlassen':'verlässt den Raum')+'</small>':'<small style="opacity:.7">überlegt …</small>'}
      const inf=st.fin.includes(s)?'alle abgelegt':st.n[s]+(st.n[s]==1?' Karte':' Karten')+' übrig';
      return`<div class=lurow style="border-color:${MMC[s]}"><i style="background:${MMC[s]}"></i><b>${med[i]||i+1+'.'} ${luHtml(st.nm[s])}</b><span class=luhint style="margin:0">${inf}</span>${tag}</div>`}).join('');
    let b='';
    if(mode=='local')b='<button class=btn data-lu=again>Nochmal spielen</button> <button class="btn r" data-lu=menu>Menü</button>';
    else if(st.rm[my]==0)b='<button class=btn data-lu=rm>Bereit fürs nächste Spiel</button> <button class="btn r" data-lu=menu>'+(mode=='host'?'Beenden':'Verlassen')+'</button><p class=luhint>Nur wer bereit ist, bleibt in der Gruppe – alle anderen verlassen den Raum.</p>';
    else b='<p class=luhint>Du bist bereit – warte auf die anderen …</p><button class="btn r" data-lu=menu>Verlassen</button>';
    return`<div class=luwrap><div class=kick>${st.ab?'Runde abgebrochen':'Runde beendet'}</div><h2 style="color:${MMC[w]}">${w==my&&mode!='setup'?'Du gewinnst!':luHtml(st.nm[w])+' gewinnt!'}</h2><p class=luhint style="margin:0 0 6px">Endstand${st.ab?' · alle haben aufgegeben':''}</p><div class=lusetup style="max-height:38vh;overflow:auto">${h}</div><div>${b}</div></div>`
  }
  /* ----- Starten ----- */
  function launch(G,emitFn){
    ani=[];endShown=0;rmSig='';wishFor=-1;hsent={};st=null;
    host=mmHostMake(G,emitFn,mode=='host'?{onRematch:doRematch}:null);
    ovHide();host.start(mode==='host'||animateDeal()?MM_DEAL_MS:0)
  }
  function startLocal(){
    const M=S.mm,n=Math.max(1,Math.min(9,M.n|0)),sp=MMS.map((_,i)=>i?'x':'h'),nm=MMS.map((_,i)=>i?'Platz '+(i+1):(OL&&OL.name)||'Du');
    for(let i=1;i<=n;i++){sp[i]='c';nm[i]='Computer '+i}
    const d=S.d==3?Math.max(0,Math.min(2,Math.round(adEff()+rnd(-.4,.4)))):S.d;
    mode='local';my=0;
    launch(mmNew(sp,nm,{d,mau:M.mau},0,0),onSnap)
  }
  function startHostOnline(room){
    const seats=mmSeats(room),sp=seats.map(x=>x.k=='p'?(x.uid==OL.me?'h':'o'):x.k=='cpu'?'c':'x');
    const nm=seats.map((x,i)=>x.k=='p'?x.name:x.k=='cpu'?'Computer '+(i+1):'Platz '+(i+1));
    const cfg=room.cfg||{};
    mode='host';my=LUN.seat;LUN.lastAct={};
    LUN.ref.update({status:'play'}).catch(e=>toast(luErr(e)));
    launch(mmNew(sp,nm,{d:cfg.d,mau:cfg.mau},1,0),hostEmit);
    try{for(const u in LUN.inv)OL.db.ref('invites/'+u+'/'+OL.me).remove()}catch(e){}LUN.inv={}
  }
  /* Revanche: alle, die zugestimmt haben (plus Computer-Plätze), spielen weiter; die anderen fliegen aus dem Raum */
  function doRematch(yes){
    if(mode!='host'||!host||!st||!LUN.room)return;
    const prev=st,seats=mmSeats(LUN.room);
    if(!yes.includes(my))yes=yes.concat(my);
    const sp=MMS.map(s=>prev.hu[s]?(yes.includes(s)?(s==my?'h':'o'):'x'):(prev.sp[s]=='c'?'c':'x'));
    if(sp.filter(x=>x!='x').length<2){const f=sp.findIndex(x=>x=='x');if(f>=0)sp[f]='c'}
    const nm=MMS.map(s=>sp[s]=='h'||sp[s]=='o'?(seats[s].name||'Spieler '+(s+1)):sp[s]=='c'?'Computer '+(s+1):'Platz '+(s+1));
    const upd={};
    for(let s=0;s<MMN;s++){const k=sp[s]=='x'?'off':sp[s]=='c'?'cpu':'p';if(k!='p'&&seats[s].k!=k)upd['seats/'+s]={k}}
    const cfg=prev.cfg;host.stop();
    const run=()=>launch(mmNew(sp,nm,cfg,prev.seq+5,prev.rn+1),hostEmit);
    if(Object.keys(upd).length)LUN.ref.update(upd).then(run,e=>toast(luErr(e)));else run()
  }
  async function create(){
    if(!await luLogin())return;
    const M=S.mm,cfg={d:S.d==3?Math.max(0,Math.min(2,Math.round(adEff()))):S.d,mau:M.mau},code=luCode(),ref=OL.db.ref('rooms/'+code);
    try{
      await luCreate(code,{host:OL.me,hn:OL.name,ts:olTS(),status:'lobby',game:'maumau',cfg,seats:Object.fromEntries(MMS.map(i=>[i,i?{k:i<4?'open':'off'}:{k:'p',uid:OL.me,name:OL.name}]))});
    }catch(e){toast(luErr(e));return}
    LUN.code=code;LUN.role='host';LUN.seat=0;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.lastAct={};
    mode='lobby';listen()
  }
  let joiningRoom=false;
  async function join(codeArg,resume=null){
    if(joiningRoom||LUN.ref)return false;
    const code=String(codeArg||(($('#lucode')||{}).value)||'').trim().toUpperCase();
    if(host&&mode!='lobby'){host.stop();host=null}
    if(!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(code)){toast('Bitte den vollständigen Raumcode eingeben.');return false}
    joiningRoom=true;
    try{
      if(!await luLogin())return false;
      const claim=resume?await luResumeGuest(resume,'maumau',()=>cur===api):await luReserve(code,'maumau',10);
      if(!claim||cur!==api)return false;
      const {ref,seat}=claim;
      LUN.code=code;LUN.role='guest';LUN.seat=seat;LUN.ref=ref;LUN.left=0;LUN.g=api;LUN.actN=claim.actN||0;
      mode='lobby';listen();
      return true
    }catch(e){toast(luErr(e));return false}finally{joiningRoom=false}
  }
  function listen(){
    LUN.ref.on('value',s=>{
      const v=s.val();if(LUN.left||!LUN.ref)return;luObserveRoom(v);
      if(!v){exit('Der Raum wurde geschlossen.');return}
      const seats=mmSeats(v);
      if(v.status!=='play'&&seats.some(x=>x.uid&&x.uid!==OL.me&&OL.BL[x.uid])){exit('Der Raum enthält einen blockierten Spieler.');return}
      if(LUN.role=='guest'){
        const i=seats.findIndex(x=>x.k=='p'&&x.uid==OL.me);
        if(i<0){exit(st&&st.ph=='end'&&mode=='guest'?'Du bist nicht mehr in der Gruppe, weil du keine Revanche gewählt hast.':'Du wurdest aus dem Raum entfernt.');return}
        LUN.seat=i;
        if(v.status=='lobby'){if(mode!='lobby'){mode='lobby';st=demo();ani=[]}showOv(lobbyHTML(v));return}
        if(v.status=='play'&&v.snap){
          let o;try{o=JSON.parse(v.snap)}catch(e){return}
          if(mode!='guest'){
            mode='guest';my=i;ani=[];endShown=0;ovHide();st=null;LUN.lastSeq=0;myH=[];myDr=-1;handRound=null;
            LUN.hr=OL.db.ref('hands/'+LUN.code+'/'+OL.me);
            LUN.hr.on('value',hs=>{const t=hs.val();if(!t)return;try{const q=JSON.parse(t);myH=sortH(q.h||[]);myDr=q.dr==null?-1:q.dr;handRound=q.rn??null}catch(e){}},e=>{if(!LUN.left)toast(luErr(e))})
          }
          if(o.snap.seq>LUN.lastSeq){LUN.lastSeq=o.snap.seq;onSnap(o.snap,o.ev)}
        }
      }else{
        if(v.status=='lobby'){
          const fix={};seats.forEach((x,i)=>{if(x.k=='gone')fix['seats/'+i]={k:'open'}});
          if(Object.keys(fix).length){LUN.ref.update(fix);return}
          if(mode!='lobby'){mode='lobby';st=demo();ani=[];if(host){host.stop();host=null}}
          showOv(lobbyHTML(v))
        }else if(v.status=='play'&&host){
          seats.forEach((x,i)=>{if(x.k=='gone')host.gone(i)});
          const a=v.act||{};
          for(const uid in a){let o;try{o=JSON.parse(a[uid])}catch(e){continue}
            if(!(o.n>(LUN.lastAct[uid]||0)))continue;LUN.lastAct[uid]=o.n;
            const si=seats.findIndex(x=>x.k=='p'&&x.uid==uid);if(si>=0)host.act(si,o.a,o.p,o.w)}
        }
      }
    },e=>{if(!LUN.left)exit(luErr(e))})
  }
  function exit(msg){LUN.left=1;if(msg)toast(msg);toMenu()}
  /* ----- Klicks in den Overlays ----- */
  function luClick(b){
    const a=b.dataset.lu,v=b.dataset.v,s=b.dataset.s;
    if(a=='poker'&&mode==='setup'){api.leave();start('poker')}
    else if(a=='mn'){S.mm.n=+v;save();showOv(setupHTML())}
    else if(a=='diff'){S.d=+v;save();showOv(setupHTML())}
    else if(a=='mauopt'){S.mm.mau=+v;save();showOv(setupHTML())}
    else if(a=='go'||a=='again')startLocal();
    else if(a=='create')create();
    else if(a=='join')join();
    else if(a=='copycode')luCopyCode();
    else if(a=='inv')invite(b.dataset.u);
    else if(a=='frs')olOpen();
    else if(a=='sk'&&LUN.role=='host'){LUN.ref.child('seats/'+s).set({k:v})}
    else if(a=='start'&&LUN.role=='host'&&LUN.room)startHostOnline(LUN.room);
    else if(a=='rm'){send('rematch')}
    else if(a=='leave'||a=='menu')toMenu()
  }
  /* ----- Eingaben im Spiel ----- */
  const btns=()=>{
    const o=[];
    if(mode=='setup')return o;
    /* „Mau“/„Mau Mau“ wird nach dem Legen gerufen (3 s Zeit) */
    if(st.cw===my)o.push({a:'mau',t:st.ck==1?'Mau!':'Mau Mau!',w:st.ck==1?116:150,hot:1,call:1});
    if(myTurn()&&st.dr&&myDr>=0)o.push({a:'pass',t:'Behalten',w:124});
    const tot=o.reduce((x,q)=>x+q.w+14,-14);let x=400-tot/2;o.forEach(q=>{q.x=x;q.y=302;q.h=36;x+=q.w+14});return o
  };
  function playSent(c,w){lastPlay={c,p:handLay(myH).find(q=>q.c==c)};send('play',c,w)}
  function tapCard(q){
    if(!ok(q.c)){snd(150,.08,'sawtooth');shake[q.c]=now();return}
    if(cdR(q.c)==9){wishFor=q.c;return}
    playSent(q.c,-1)
  }
  function click(x,y){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if(wishFor>=0){const i=[0,1,2,3].findIndex(k=>Math.hypot(x-(250+k*100),y-PYc)<40);const c=wishFor;wishFor=-1;if(i>=0)playSent(c,i);return}
    if(amFin()){const lb=leaveBtn();if(x>=lb.x&&x<=lb.x+lb.w&&y>=lb.y&&y<=lb.y+lb.h)toMenu();return}
    {const g=guBtn();if(g&&x>=g.x&&x<=g.x+g.w&&y>=g.y&&y<=g.y+g.h){send('giveup');return}}
    for(const b of btns())if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){send(b.a);return}
    if(!myTurn())return;
    if(Math.abs(x-DXc)<PW/2+6&&Math.abs(y-PYc)<PW*.7+6){
      if(st.dr){toast('Du hast schon gezogen – lege die Karte oder wähle „Behalten“.');return}
      send('draw');return
    }
    const L=handLay(myH);
    for(let i=L.length-1;i>=0;i--){const q=L[i];if(x>=q.x&&x<=q.x+q.vis&&y>=q.y-16&&y<=q.y+HW*1.4){tapCard(q);return}}
  }
  function key(k){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if(k=='KeyM'&&st.cw===my){send('mau');return}
    if(!myTurn())return;
    if(k=='Space'||k=='Enter'){if(!st.dr)send('draw');else send('pass')}
    else{const m=/^(Digit|Numpad)([1-9])$/.exec(k);if(m){const q=handLay(myH)[+m[2]-1];if(q)tapCard(q)}}
  }
  /* ----- Zeichnen ----- */
  const fitText=(t,w,size,wt)=>{c.font=(wt||700)+' '+size+'px system-ui';while(size>10&&c.measureText(t).width>w){size--;c.font=(wt||700)+' '+size+'px system-ui'}};
  /* Spieler-Kachel: Name (eigene Zeile, passt sich an), darunter Mini-Kartenfächer und Anzahl */
  function tile(t,s,n=st.n[s]){
    const on=st.sp[s]!='x',cur=on&&st.t==s&&st.ph!=='end'&&st.ph!=='deal'&&mode!='setup',x=t.x,y=t.y,w=t.w,h=t.h,fp=st.fin.indexOf(s),bds=[];
    if(st.mm&&st.mm[s]&&n==1)bds.push(['MAU MAU',58,'#ff9f1c']);else if(st.mau&&st.mau[s]&&fp<0)bds.push(['MAU',36,'#ffd24a']);
    if(st.gu&&st.gu[s]&&fp<0)bds.push(['AUFGABE',56,'#e6e9f2']);
    const mw=bds.reduce((q,b)=>q+b[1]+4,0);
    c.save();if(fp>=0)c.globalAlpha=.75;rr(x,y,w,h,12,cur?'#ffffff2e':'#0000004d');
    if(cur){c.strokeStyle=MMC[s];c.lineWidth=2.5;c.shadowColor=MMC[s];c.shadowBlur=S.anim?10:0;c.beginPath();c.roundRect(x,y,w,h,12);c.stroke();c.shadowBlur=0}
    circ(x+12,y+14,5,MMC[s]);
    c.fillStyle='#f4f7f2';c.textAlign='left';c.textBaseline='middle';
    const nmx=st.nm[s]||'';fitText(nmx,w-30-mw,13);c.fillText(nmx,x+23,y+14.5);
    if(fp>=0){c.font='800 13px system-ui';c.fillStyle='#ffd24a';c.textAlign='left';c.fillText((['🥇','🥈','🥉'][fp]||'🏁')+' Platz '+(fp+1)+' · fertig'+(st.lf&&st.lf[s]?' · weg':''),x+9,y+36)}
    else{
      const m=Math.min(n,6),sp=m>1?Math.min(7,(w*.45-18)/(m-1)):0;
      for(let i=0;i<m;i++)drawCard(x+9+i*sp,y+25,17,-1,{sh:0});
      c.textAlign='right';c.font='700 12px system-ui';c.fillStyle=n<=1?'#ffd24a':'#cfe0d8';c.fillText(n+(n==1?' Karte':' Karten'),x+w-9,y+36)
    }
    let bx=x+w-6;for(const[tx,bw,col]of bds){bx-=bw;rr(bx,y+5,bw,17,8,col);c.fillStyle='#3a2a00';c.textAlign='center';c.font='800 10px system-ui';c.fillText(tx,bx+bw/2,y+14);bx-=4}
    const f=flash[s];if(f&&f.txt&&now()-f.t<1500){const a=Math.min(1,(1500-(now()-f.t))/500);c.globalAlpha=a;rr(x+4,y+h/2-11,w-8,22,11,'#000c');c.fillStyle='#ffd24a';c.textAlign='center';c.font='800 13px system-ui';c.fillText(f.txt,x+w/2,y+h/2+.5)}
    c.restore()
  }
  /* ---- Ulti-Effekt der 7er-Kette ---- */
  const ulCol=L=>L<1.5?'#ffb02e':L<2.5?'#ff7a2e':L<3.5?'#ff3d3d':L<4.5?'#ff3da8':'#c23cff';
  function ultiHit(L){
    ulS=L;ulShk=Math.max(ulShk,Math.min(10,2+L*1.7));ulBurst.push({t:now(),x:PXc,y:PYc,L,r:1});
    snd(110-L*6,.22,'sawtooth');snd(60+L*25,.3,'square');
    if(S.anim)for(let i=0;i<10+L*6;i++){const a=rnd(0,6.3),v=rnd(80,170+L*40);ulP.push({x:PXc,y:PYc,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.4,.9),t0:now(),col:ulCol(L),z:rnd(2,3.5)})}
  }
  function ultiPay(L,an,n){
    const T=now();ulBolts.push({t0:T,L,x:an[0],y:an[1],hit:0});
    ulLast=L;ulS=0;
    for(let i=0;i<4;i++)setTimeout(()=>snd(180+i*110+L*20,.1,'sawtooth'),i*110)
  }
  function jag(x0,y0,x1,y1,amp,n){c.beginPath();c.moveTo(x0,y0);for(let i=1;i<n;i++){const f=i/n,nx=-(y1-y0),ny=x1-x0,l=Math.hypot(nx,ny)||1,o=(Math.random()-.5)*amp*(1-Math.abs(f-.5)*.6);c.lineTo(x0+(x1-x0)*f+nx/l*o,y0+(y1-y0)*f+ny/l*o)}c.lineTo(x1,y1);c.stroke()}
  function ultiFx(T,dt){
    ulV+=(ulS-ulV)*Math.min(1,dt*6);
    const anim=S.anim,L=ulV;
    c.save();c.globalCompositeOperation='lighter';
    if(L>.05){
      const col=ulCol(L),R=56+L*14,p=.8+.2*Math.sin(T/(230-Math.min(L,6)*24));
      const g=c.createRadialGradient(PXc,PYc,8,PXc,PYc,R*1.7*p);g.addColorStop(0,col+'bb');g.addColorStop(.45,col+'55');g.addColorStop(1,col+'00');
      c.fillStyle=g;c.beginPath();c.arc(PXc,PYc,R*1.7*p,0,7);c.fill();
      if(anim){
        const na=Math.min(2+Math.round(L),10);c.strokeStyle=col;c.lineWidth=2+L*.7;c.globalAlpha=.85;
        for(let i=0;i<na;i++){const a=T/320*(1+L*.18)*(i%2?-1:1)+i*6.283/na;c.beginPath();c.arc(PXc,PYc,R*.8+Math.sin(T/160+i*2)*3+(i%2)*9,a,a+.55+L*.06);c.stroke()}
        c.globalAlpha=1;
        if(L>=1.5&&(T/70|0)%2==0){c.lineWidth=1.5+L*.4;c.strokeStyle='#fff';for(let i=0;i<Math.min(1+Math.floor(L),6);i++){const a=rnd(0,6.3);jag(PXc+Math.cos(a)*30,PYc+Math.sin(a)*30,PXc+Math.cos(a)*(R+20+L*8),PYc+Math.sin(a)*(R+20+L*8),16+L*4,6)}}
        if(Math.random()<.3+L*.2)ulP.push({x:PXc+rnd(-40,40),y:PYc+30,vx:rnd(-20,20),vy:-rnd(50,120+L*20),l:rnd(.6,1.1),t0:T,col:col,z:rnd(1.5,3)});
      }
    }
    /* Entladung auf den Spieler, der ziehen muss */
    ulBolts=ulBolts.filter(b=>{
      const f=(T-b.t0)/1100;if(f>1.15)return false;const col=ulCol(b.L),Lb=b.L;
      const gather=Math.min(1,f/.55);
      if(f<.6){ /* Energie sammelt sich am Stapel und schießt zum Ziel */
        const hx=PXc+(b.x-PXc)*Math.pow(gather,2),hy=PYc+(b.y-PYc)*Math.pow(gather,2);
        const g=c.createRadialGradient(hx,hy,2,hx,hy,26+Lb*12);g.addColorStop(0,'#fff');g.addColorStop(.3,col+'cc');g.addColorStop(1,col+'00');c.fillStyle=g;c.beginPath();c.arc(hx,hy,26+Lb*12,0,7);c.fill();
        if(anim){c.strokeStyle=col;c.lineWidth=2+Lb;c.globalAlpha=.8;jag(PXc,PYc,hx,hy,22+Lb*5,9);c.strokeStyle='#fff';c.lineWidth=1;jag(PXc,PYc,hx,hy,14,9);c.globalAlpha=1}
      }else{
        if(!b.hit){b.hit=1;ulShk=Math.max(ulShk,Math.min(12,4+Lb*2.2));ulBurst.push({t:T,x:b.x,y:b.y,L:Lb*1.6,r:1});snd(70,.4,'sawtooth');snd(140+Lb*20,.25,'square');
          if(anim)for(let i=0;i<16+Lb*10;i++){const a=rnd(0,6.3),v=rnd(100,260+Lb*50);ulP.push({x:b.x,y:b.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.5,1.2),t0:T,col:i%3?col:'#ffffff',z:rnd(2,4)})}}
        const k=(f-.6)/.55,rr_=(30+Lb*14)*(1-k*.5);
        const g=c.createRadialGradient(b.x,b.y,2,b.x,b.y,rr_*2);g.addColorStop(0,'#fff');g.addColorStop(.35,col+'bb');g.addColorStop(1,col+'00');c.globalAlpha=1-k;c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,rr_*2,0,7);c.fill();c.globalAlpha=1;
      }
      return true});
    /* Stoßwellen */
    ulBurst=ulBurst.filter(b=>{const f=(T-b.t)/650;if(f>1)return false;c.globalAlpha=(1-f)*.9;c.strokeStyle=ulCol(b.L);c.lineWidth=3+b.L*1.5*(1-f);c.beginPath();c.arc(b.x,b.y,10+f*(70+b.L*26),0,7);c.stroke();c.globalAlpha=1;return true});
    /* Funken */
    ulP=ulP.filter(q=>{const a=(T-q.t0)/1000;if(a>q.l)return false;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt;c.globalAlpha=1-a/q.l;c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.z,0,7);c.fill();return true});
    c.restore();c.globalAlpha=1
  }
  function suitBadge(x,y,s,r){circ(x,y,r,'#fcfbf8');c.save();c.fillStyle=CD.COL[s];cdSuit(c,s,x,y+1,r*1.15);c.restore()}
  function draw(){
    const T=now(),dim=(mode=='setup'||mode=='lobby')&&!window.NOFIN,dtF=Math.min(.05,Math.max(.001,(T-(draw.lt||T))/1000));draw.lt=T;
    c.save();
    {const amp=ulShk+(S.anim&&ulV>=3?Math.min(2.5,(ulV-2)*.6):0);if(amp>.15&&S.anim)c.translate(rnd(-amp,amp),rnd(-amp,amp));ulShk*=Math.pow(.02,dtF)}
    /* Tisch */
    const g=c.createRadialGradient(400,210,40,400,240,520);g.addColorStop(0,'#2b6a55');g.addColorStop(1,'#0e2a23');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='#ffffff10';c.lineWidth=2;c.beginPath();c.ellipse(385,178,162,104,0,0,7);c.stroke();
    const seats=actSeats(),R=tiles(),dealing=st.ph==='deal'&&animateDeal();
    const privateHand=mode==='guest'&&handRound!==null&&handRound!==st.rn?[]:myH;
    const hand=handLay(dealing?Array.from({length:st.n[my]},(_,i)=>privateHand[i]??-1):privateHand);
    const arrived=st.n.slice(),flights=[];
    if(dealing){
      const step=900/(MM_HAND_SIZE*seats.length);
      for(let i=0;i<MM_HAND_SIZE;i++)seats.forEach((s,j)=>{
        if(i>=st.n[s])return;
        const progress=(T-dealStart-(i*seats.length+j)*step)/300;
        if(progress>=1)return;
        arrived[s]--;
        if(progress<0)return;
        const q=s===my?hand[i]:null,[x,y]=q?[q.x+q.w/2,q.y+q.w*.7]:anchor(s);
        flights.push({progress,x,y,w:q?q.w:22})
      });
    }
    /* Gegner */
    for(const s of seats)if(R[s])tile(R[s],s,arrived[s]);
    /* Stapel */
    const dk=st.dk+st.n.reduce((count,n,s)=>count+n-arrived[s],0);
    if(dk>0){for(let i=Math.min(3,dk)-1;i>=0;i--)drawCard(DXc-PW/2-i*1.6,PYc-PW*.7-i*1.6,PW,-1,{sh:i==0?1:0})}
    else{c.strokeStyle='#ffffff40';c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();c.roundRect(DXc-PW/2,PYc-PW*.7,PW,PW*1.4,PW*.09);c.stroke();c.setLineDash([])}
    c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(dk+' im Stapel',DXc,PYc+PW*.7+16);
    const canDraw=myTurn()&&!st.dr&&mode!='setup';
    if(canDraw&&!myH.some(q=>ok(q))||(canDraw&&st.pend>0)){c.save();c.globalAlpha=.55+.35*Math.sin(T/200);c.strokeStyle='#ffd24a';c.lineWidth=3;c.beginPath();c.roundRect(DXc-PW/2-3,PYc-PW*.7-3,PW+6,PW*1.4+6,PW*.1);c.stroke();c.restore()}
    for(const q of pile)drawCard(PXc-PW/2+q.dx,PYc-PW*.7+q.dy,PW,q.c,{rot:q.rot,sh:1});
    /* gewünschte / aktuelle Farbe */
    const wished=cdR(dTop)==9||st.suit!=cdS(dTop);
    suitBadge(PXc+PW/2+44,PYc-12,st.suit,20);
    c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textAlign='center';c.fillText(wished?'Wunsch':'Farbe',PXc+PW/2+44,PYc+30);
    ultiFx(T,dtF);
    if(st.pend>0){const L=st.pend/2,sc=1+Math.min(L,6)*.07,cx=DXc,cy=PYc-PW*.7-20;c.save();c.translate(cx,cy);c.scale(sc,sc);rr(-52,-14,104,28,14,ulCol(L));c.fillStyle='#fff';c.font='800 13px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('+'+st.pend+' ziehen',0,.5);c.restore();
      if(L>=1){c.save();c.textAlign='center';c.font='900 '+(11+Math.min(L,6)*2)+'px system-ui';c.fillStyle=ulCol(L);c.shadowColor=ulCol(L);c.shadowBlur=8+L*3;c.fillText('ULTI ×'+L,DXc,cy-20-Math.min(L,6));c.restore()}}
    /* Richtung */
    c.fillStyle='#cfe0d8';c.font='700 22px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(st.dir==-1?'↺':'↻',PXc+PW/2+44,PYc+58);
    /* Zeitlimit: ab 10 s sichtbar, bei 3 s rot blinkend */
    if(mode!='setup'&&dlT&&st.ph=='play'){
      const rem=Math.max(0,dlT-T)/1000;
      if(rem<=10){
        const red=rem<=3,al=red?1:Math.min(1,(10-rem)/6),bl=red&&Math.floor(T/250)%2==0,col=red?(bl?'#ff2d1f':'#ff9a90'):'#ffd24a',cx=650,cy=196,rad=30;
        c.save();c.globalAlpha=al;c.lineWidth=7;c.lineCap='round';
        c.strokeStyle='#ffffff22';c.beginPath();c.arc(cx,cy,rad,0,7);c.stroke();
        c.strokeStyle=col;c.beginPath();c.arc(cx,cy,rad,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.001,rem/15));c.stroke();
        c.fillStyle=col;c.font='900 24px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(Math.ceil(rem),cx,cy+1);
        c.fillStyle='#cfe0d8';c.font='700 11px system-ui';c.textBaseline='alphabetic';c.fillText(mine(st.t)?'Deine Zeit':'Zeit',cx,cy+rad+20);
        c.restore()
      }
    }
    /* Meldung */
    c.textAlign='center';c.fillStyle='#f4f7f2';fitText(st.msg||'',460,16,700);c.fillText(st.msg||'',400,272);
    const my_t=myTurn()&&mode!='setup';
    c.font='600 11px system-ui';c.fillStyle='#9fbfb2';
    c.fillText(my_t?(st.aft&&st.pend==0&&!st.dr?'Nach der 7: noch ein voller Zug – Karte legen oder ziehen':st.pend>0?(myH.some(q=>ok(q))?'Lege eine 7 weiter – oder ziehe +'+st.pend+' vom Stapel':'Keine 7 – ziehe +'+st.pend+' vom Stapel'):st.dr?'Gezogene Karte legen oder behalten':myH.some(q=>ok(q))?'Karte antippen · oder vom Stapel ziehen':'Keine passende Karte – ziehe vom Stapel'):'',400,290);
    /* Buttons */
    for(const b of btns()){
      c.save();if(b.hot){c.shadowColor='#ffd24a';c.shadowBlur=14+6*Math.sin(T/160)}
      rr(b.x,b.y,b.w,b.h,19,b.hot?'#ffd24a':'#ffffff26');c.restore();
      c.fillStyle=b.hot?'#3a2a00':'#f4f7f2';c.font='800 15px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(b.t,b.x+b.w/2,b.y+b.h/2+1);c.textBaseline='alphabetic';
      if(b.call){const f=Math.max(0,Math.min(1,(cwT-T)/3000));c.save();rr(b.x,b.y+b.h+6,b.w,5,2.5,'#ffffff30');rr(b.x,b.y+b.h+6,b.w*f,5,2.5,f<.4?'#ff5a4d':'#ffd24a');c.restore()}
    }
    /* Aufgeben (erst nach dem ersten Sieger) */
    {const gb=guBtn();if(gb){const on=st.gu[my],[cn,tot]=guInfo();c.save();rr(gb.x,gb.y,gb.w,gb.h,13,on?'#e6e9f2':'#ffffff1f');c.fillStyle=on?'#1b2230':'#dfe8e3';c.font='700 12px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText((on?'✓ Aufgegeben':'Aufgeben')+' · '+cn+'/'+tot,gb.x+gb.w/2,gb.y+gb.h/2+.5);c.restore()}}
    /* meine Hand – oder, wenn ich fertig bin, das Zuschauer-Feld */
    if(st.sp[my]!='x'&&amFin()){
      tile({x:14,y:300,w:176,h:TILE_H},my);
      const pl=st.fin.indexOf(my)+1,lb=leaveBtn();
      c.save();rr(190,348,420,120,18,'#0000006e');
      c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#ffd24a';c.font='800 21px system-ui';c.fillText((['🥇','🥈','🥉'][pl-1]||'🏁')+' Platz '+pl+' – du bist fertig',400,380);
      c.fillStyle='#cfe0d8';c.font='600 13px system-ui';c.fillText('Du schaust zu · am Ende siehst du den Endstand.',400,402);
      rr(lb.x,lb.y,lb.w,lb.h,16,'#ffffff26');c.fillStyle='#f4f7f2';c.font='800 14px system-ui';c.textBaseline='middle';c.fillText(lb.t,lb.x+lb.w/2,lb.y+lb.h/2+1);c.textBaseline='alphabetic';
      if(lb.t=='Raum schließen'){c.fillStyle='#9fbfb2';c.font='600 11px system-ui';c.fillText('Als Host beendest du damit die Runde für alle.',400,lb.y+lb.h+16)}
      c.restore()
    }
    else if(st.sp[my]!='x'){
      tile({x:14,y:300,w:176,h:TILE_H},my,arrived[my]);
      hand.slice(0,arrived[my]).forEach(q=>{
        const lg=my_t&&ok(q.c),dm=my_t&&!lg?.45:0;
        const sk=shake[q.c]&&T-shake[q.c]<260?Math.sin((T-shake[q.c])/22)*5:0;
        drawCard(q.x+sk,q.y+(lg?-14:0),q.w,q.c,{dim:dm,hl:my_t&&st.dr&&q.c==myDr?'#ffd24a':0})
      })
    }
    for(const {progress,x,y,w} of flights){
      const e=progress*progress*(3-2*progress),width=PW+(w-PW)*e;
      drawCard(DXc+(x-DXc)*e-width/2,PYc+(y-PYc)*e-width*.7-Math.sin(progress*Math.PI)*18,width,-1,{rot:.18*Math.sin(progress*Math.PI)});
    }
    /* Karten im Flug */
    ani=ani.filter(a=>{
      if(T<a.t0)return true;
      const f=Math.min(1,(T-a.t0)/a.dur),e=f*f*(3-2*f),w=a.w0+(a.w1-a.w0)*e;
      drawCard(a.x0+(a.x1-a.x0)*e-w/2,a.y0+(a.y1-a.y0)*e-w*.7-Math.sin(f*Math.PI)*16,w,a.c,{rot:a.r0+(a.r1-a.r0)*e});
      if(f>=1){a.done&&a.done();return false}return true
    });
    /* Wunsch-Auswahl */
    if(wishFor>=0){
      c.fillStyle='#000a';c.fillRect(0,0,W,H);c.fillStyle='#f4f7f2';c.font='800 20px system-ui';c.textAlign='center';c.fillText('Welche Farbe wünschst du dir?',400,PYc-64);
      for(let k=0;k<4;k++){const x=250+k*100;c.save();c.shadowColor='#0008';c.shadowBlur=14;suitBadge(x,PYc,k,34);c.restore()}
    }
    if(flash.wish&&T-flash.wish.t<1400){const a=Math.min(1,(1400-(T-flash.wish.t))/400);c.save();c.globalAlpha=a;c.fillStyle='#ffd24a';c.font='800 15px system-ui';c.textAlign='center';c.fillText('Wunsch: '+CD.SN[flash.wish.s],PXc+PW/2+44,PYc-46);c.restore()}
    c.restore();
    if(dim){c.fillStyle='#000b';c.fillRect(0,0,W,H)}
  }
  function update(dt){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(wishFor>=0&&!myTurn())wishFor=-1;
    if(st.t!==lastTurn){lastTurn=st.t;if(st.ph!='end')setTb(MMC[st.t])}
    if(st.ph=='end'){
      if(!endShown&&!ani.length){endShown=1;rmSig=JSON.stringify(st.rm);
        const won=st.rk[0]==my;snd(520,.2,'triangle');setTimeout(()=>snd(660,.2,'triangle'),200);setTimeout(()=>snd(800,.35,'triangle'),400);
        spark(400,200,MMC[st.rk[0]],40);
        if(mode=='local'&&S.d==3)adSet(adR()+(won?.22:-.22));
        showOv(endHTML())}
      else if(endShown&&rmSig!==JSON.stringify(st.rm)){rmSig=JSON.stringify(st.rm);showOv(endHTML())}
    }
  }
  const api={update,draw,click,key,luClick,showSetup,
    chatAnchors(){return st?{...tiles(),[my]:{x:14,y:300,w:176,h:TILE_H,side:'above'}}:{};},
    canJoin(){return !LUN.ref&&(mode=='setup'||mode=='local')},joinCode(c,resume){return join(c,resume)},
    leave(){window.luFr=null;if(host){host.stop();host=null}LUN.left=1;luCleanup();setTb(null)}};
  return api
}
