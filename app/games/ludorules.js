/* ===== Mensch ärgere dich nicht: 2–4 Spieler, lokal und online (Firebase-Raum, Host berechnet, alle sehen dasselbe) ===== */
const LU={
  TR:[[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4],[8,4],[9,4],[10,4],[10,5],[10,6],[9,6],[8,6],[7,6],[6,6],[6,7],[6,8],[6,9],[6,10],[5,10],[4,10],[4,9],[4,8],[4,7],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5]],
  GL:[[[1,5],[2,5],[3,5],[4,5]],[[5,1],[5,2],[5,3],[5,4]],[[9,5],[8,5],[7,5],[6,5]],[[5,9],[5,8],[5,7],[5,6]]],
  HS:[[[0,0],[1,0],[0,1],[1,1]],[[9,0],[10,0],[9,1],[10,1]],[[9,9],[10,9],[9,10],[10,10]],[[0,9],[1,9],[0,10],[1,10]]],
  COL:['#e0533d','#3a7bd5','#3f9b4f','#f2c94c'],NAME:['Rot','Blau','Grün','Gelb']
};
const luAbs=(s,p)=>(10*s+p)%40;
const luDone=(st,s)=>st.pw[s].every(q=>q>=40);
const luCell=(s,q,p)=>q<0?LU.HS[s][p]:q<40?LU.TR[luAbs(s,q)]:LU.GL[s][q-40];
/* Nur Figuren im Haus oder ganz hinten im Ziel (nicht mehr bewegbar) -> 3 Würfe */
const luTries=(st,s)=>{const pw=st.pw[s];return pw.every(q=>{if(q<0)return true;if(q<40)return false;for(let k=q+1;k<44;k++)if(!pw.includes(k))return false;return true})?3:1};
function luOcc(st){const o={};for(let s=0;s<4;s++)for(let p=0;p<st.pw[s].length;p++){const q=st.pw[s][p];if(q>=0&&q<40)o[luAbs(s,q)]=[s,p]}return o}
function luMoves(st,s,d){
  const occ=luOcc(st),pw=st.pw[s],out=[];
  for(let p=0;p<pw.length;p++){
    const q=pw[p];let to,cap=null;
    if(q<0){if(d!=6)continue;to=0}else{to=q+d;if(to>43)continue}
    if(to>=40){let bad=0;for(let k=Math.max(q+1,40);k<=to;k++)if(pw.includes(k))bad=1;if(bad)continue}
    else{const o=occ[luAbs(s,to)];if(o){if(o[0]==s)continue;cap=o}}
    out.push({p,from:q,to,cap})
  }
  /* Freie Wahl: bei einer 6 rauskommen ODER ziehen, Schlagen ist freiwillig, das Startfeld muss nicht freigemacht werden.
     Rauskommen geht nur, wenn dort keine eigene Figur steht (oben bereits ausgeschlossen). */
  return out
}
function luNew(sp,nm,cfg){
  const act=[0,1,2,3].filter(s=>sp[s]!='x');
  const st={seq:0,sp:sp.slice(),nm:nm.slice(),pw:[0,1,2,3].map(()=>Array(cfg.np==2?2:4).fill(-1)),t:act[Math.random()*act.length|0],ph:'roll',d:0,tr:3,lg:[],rk:[],msg:'',cfg:{force:cfg.force?1:0,all:cfg.all?1:0,d:cfg.d|0,np:cfg.np==2?2:4}};
  st.msg=st.nm[st.t]+' beginnt';return st
}
function luPick(st,s,mv){
  const caps=mv.filter(m=>m.cap);
  if(caps.length){if(Math.random()<.75)mv=caps;else if(caps.length<mv.length)mv=mv.filter(m=>!m.cap)}
  const d=st.cfg.d;if(d==0&&Math.random()<.3)return mv[Math.random()*mv.length|0];
  const noise=[40,14,3][d];
  const danger=a=>{let n=0;for(let o=0;o<4;o++){if(o==s||st.sp[o]=='x')continue;for(const q of st.pw[o])if(q>=0&&q<40){const dd=(a-luAbs(o,q)+40)%40;if(dd>=1&&dd<=6)n++}}return n};
  const kw=[4,16,30][d];let best=mv[0],bs=-1e9;
  for(const m of mv){
    let sc=Math.random()*noise;
    if(m.cap)sc+=100+st.pw[m.cap[0]][m.cap[1]]*1.5;
    if(m.from<0)sc+=70;
    if(m.to>=40)sc+=45+(m.to-40)*3;else{sc+=m.to*.6;sc-=danger(luAbs(s,m.to))*kw}
    if(m.from>=0&&m.from<40){const dg=danger(luAbs(s,m.from));if(dg&&(m.to>=40||danger(luAbs(s,m.to))<dg))sc+=dg*kw*.9}
    if(m.from==0)sc+=15;
    if(sc>bs){bs=sc;best=m}
  }
  return best
}
/* Host: Spielablauf. emit(snapshot, event) wird nach jeder Zustandsänderung aufgerufen. */
function luHostMake(st,emit){
  let tm=null,stopped=0;
  const later=(f,ms)=>{clearTimeout(tm);tm=setTimeout(()=>{if(!stopped)f()},ms)};
  const out=ev=>{st.seq++;emit(JSON.parse(JSON.stringify(st)),ev||null)};
  const nm=s=>st.nm[s];
  const finishAll=()=>{
    const rest=[0,1,2,3].filter(s=>st.sp[s]!='x'&&!st.rk.includes(s)).sort((a,b)=>st.pw[b].reduce((x,y)=>x+y,0)-st.pw[a].reduce((x,y)=>x+y,0));
    st.rk.push(...rest);st.ph='end';st.lg=[];
    st.msg=nm(st.rk[0])+' gewinnt!'
  };
  const advance=()=>{
    const live=[0,1,2,3].filter(s=>st.sp[s]!='x'&&!luDone(st,s));
    if(live.length<=1||(!st.cfg.all&&st.rk.length>=1)){finishAll();return}
    let n=st.t;for(let i=0;i<4;i++){n=(n+1)%4;if(st.sp[n]!='x'&&!luDone(st,n))break}
    st.t=n;st.ph='roll';st.tr=luTries(st,n);st.lg=[];st.msg=nm(n)+' ist dran'
  };
  const prompt=()=>{if(stopped||st.ph!='roll')return;if(st.sp[st.t]=='c')later(roll,[1000,800,650][st.cfg.d])};
  function roll(){
    if(st.ph!='roll')return;
    const s=st.t,d=1+(Math.random()*6|0);st.d=d;
    const mv=luMoves(st,s,d);st.lg=mv.map(m=>m.p);
    if(!mv.length){
      st.tr--;st.ph='anim';st.msg='Kein Zug möglich';out({k:'roll',s,d,none:1});
      later(()=>{if(st.tr>0){st.ph='roll';st.msg=nm(s)+' würfelt nochmal ('+st.tr+(st.tr==1?' Versuch':' Versuche')+' übrig)'}else advance();out();prompt()},1700);
    }else{
      st.ph='move';st.msg=mv.length>1?'Wähle eine Figur':'';out({k:'roll',s,d});
      if(mv.length==1)later(()=>move(mv[0].p),1400);
      else if(st.sp[s]=='c')later(()=>move(luPick(st,s,mv).p),1500)
    }
  }
  function move(p){
    if(st.ph!='move')return;
    const s=st.t,mv=luMoves(st,s,st.d).find(m=>m.p==p);if(!mv)return;
    st.pw[s][p]=mv.to;let cap=null;
    if(mv.cap){cap=[mv.cap[0],mv.cap[1],st.pw[mv.cap[0]][mv.cap[1]]];st.pw[mv.cap[0]][mv.cap[1]]=-1}
    const six=st.d==6,fin=luDone(st,s)&&!st.rk.includes(s);if(fin)st.rk.push(s);
    const steps=mv.from<0?1:mv.to-mv.from;
    st.ph='anim';st.lg=[];
    st.msg=cap?nm(s)+' schmeißt '+nm(cap[0])+' raus!':fin?nm(s)+' ist im Ziel! ('+st.rk.length+'. Platz)':nm(s)+' zieht';
    out({k:'move',s,p,from:mv.from,to:mv.to,cap});
    later(()=>{
      const live=[0,1,2,3].filter(x=>st.sp[x]!='x'&&!luDone(st,x));
      if(!(live.length<=1||(!st.cfg.all&&st.rk.length>=1))&&six&&!luDone(st,s)){st.ph='roll';st.tr=luTries(st,s);st.lg=[];st.msg=nm(s)+' darf nochmal würfeln'}
      else advance();
      out();prompt()
    },steps*150+(cap?750:0)+350)
  }
  return{
    start(){out({k:'start'});later(()=>{prompt()},900)},
    act(seat,a,p){
      if(stopped||st.ph=='end'||seat!==st.t||st.sp[seat]=='c')return;
      if(a=='roll'&&st.ph=='roll')roll();
      else if(a=='move'&&st.ph=='move'&&st.lg.includes(p)){clearTimeout(tm);move(p)}
    },
    gone(s){
      if(st.sp[s]!='o')return;st.sp[s]='c';st.nm[s]=st.nm[s]+' (Bot)';out();
      if(st.t==s){if(st.ph=='roll')later(roll,900);else if(st.ph=='move')later(()=>{const mv=luMoves(st,s,st.d);if(mv.length)move(luPick(st,s,mv).p)},900)}
    },
    stop(){stopped=1;clearTimeout(tm)}
  }
}

/* ---- Online-Raum ---- */
