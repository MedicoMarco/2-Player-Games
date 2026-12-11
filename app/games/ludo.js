function luMk(){
  let st=null,mode='setup',host=null,my=-1,rot=0,ani=[],dv=1,dice={t:0,d:1},tick=0,endShown=0,lastTurn=-1,hover=null,lobbyRoom=null;
  const CS=40,X0=20,Y0=20;
  const demo=()=>{const s=luNew(['h','c','c','c'],LU.NAME.slice(),{force:1,all:1,d:1});s.pw=[[-1,5,12,-1],[-1,-1,3,22],[0,-1,-1,30],[8,-1,41,-1]];s.t=1;s.msg='Mensch ärgere dich nicht';return s};
  st=demo();
  const cfgOf=()=>{const L=S.lu;return{force:L.force,all:L.all,d:DI(),np:L.np==2?2:4}};
  const mine=s=>mode=='local'?st.sp[s]=='h':(mode=='host'||mode=='guest')&&s==my;
  const P=(u,v)=>{for(let i=0;i<rot;i++){const t=u;u=11-v;v=t}return[X0+u*CS,Y0+v*CS]};
  const cellP=(s,q,p)=>{const k=luCell(s,q,p);return P(k[0]+.5,k[1]+.5)};
  /* ----- Zustand empfangen (alle Modi) ----- */
  function onSnap(snap,ev){
    snap.lg=snap.lg||[];snap.rk=snap.rk||[];
    const first=!st||mode=='setup'||!st.seq,jump=st&&snap.seq>st.seq+1;
    st=snap;
    if(ev&&ev.k=='roll'){dice={t:now(),d:ev.d};dv=ev.d;snd(300,.05,'square')}
    if(ev&&ev.k=='move'&&!first&&!jump){
      const pts=[];
      if(ev.from<0){pts.push(luCell(ev.s,-1,ev.p),luCell(ev.s,0,ev.p))}
      else for(let q=ev.from;q<=ev.to;q++)pts.push(luCell(ev.s,q,ev.p));
      const dur=(pts.length-1)*150,t0=now();
      ani.push({s:ev.s,p:ev.p,k:'walk',pts,t0,dur,i:0});
      if(ev.cap){const cs=ev.cap[0],cp=ev.cap[1];ani.push({s:cs,p:cp,k:'fly',from:luCell(cs,ev.cap[2],cp),to:luCell(cs,-1,cp),t0:t0+dur,dur:650})}
    }
    if(snap.ph=='end'){endShown=0}
    lastTurn=-1
  }
  const send=(a,p)=>{
    if(mode=='guest'){LUN.actN++;luRememberGuest();LUN.ref.child('act/'+OL.me).set(JSON.stringify({n:LUN.actN,a,p:p|0})).catch(e=>toast(luErr(e)))}
    else if(host){const s=mode=='local'?st.t:my;host.act(s,a,p)}
  };
  const canAct=()=>st&&mine(st.t)&&now()-dice.t>700&&!ani.some(a=>now()<a.t0+a.dur+50);
  /* ----- Overlays ----- */
  const ovHide=()=>{$('#ov').style.display='none'};
  function setupHTML(){
    const L=S.lu,sg=(cls,k,arr,cur)=>arr.map(([v,l])=>`<button data-lu=${cls} data-v="${v}" ${k!=null?`data-s=${k}`:''} class="${cur==v?'on':''}">${l}</button>`).join('');
    const rows=[0,1,2,3].map(s=>`<div class=lurow><i style="background:${LU.COL[s]}"></i><b>${LU.NAME[s]}</b><div class=seg>${sg('seat',s,[['h','Mensch'],['c','Computer'],['x','Aus']],L.sp[s])}</div></div>`).join('');
    return`<div class=luwrap><h2>Mensch ärgere dich nicht</h2><div class=lusetup>${rows}
<div class=lurow><b>Computer</b><div class=seg>${sg('diff',null,[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],S.d)}</div></div>
<div class=lurow><b>Ende</b><div class=seg>${sg('all',null,[[1,'Alle platzieren'],[0,'Erster gewinnt']],L.all)}</div></div>
<div class=lurow><b>Figuren</b><div class=seg>${sg('np',null,[[4,'4 Figuren'],[2,'2 Figuren (kürzer)']],L.np==2?2:4)}</div></div></div>
<div><button class=btn data-lu=go>Spiel starten</button></div>
<div class=luon><b>🌐 Online</b><button class=btn data-lu=create>Raum erstellen</button><input id=lucode maxlength=20 placeholder="RAUMCODE" autocomplete=off autocapitalize=characters><button class="btn r" data-lu=join>Beitreten</button></div>
<p class=luhint>Mit einer 6 kommst du raus. Ohne Figur auf dem Feld hast du 3 Versuche. Wer schlagen kann, muss schlagen.</p></div>`
  }
  const showSetup=()=>{mode='setup';st=demo();ani=[];showOv(setupHTML())};
  function frHTML(room){
    const seats=luSeatsOf(room||LUN.room),inRoom=seats.filter(x=>x.k=='p').map(x=>x.uid),fr=Object.keys(OL.F||{}).filter(u=>!inRoom.includes(u)&&olAllowed(u));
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
      await olWriteInvite(u,{mid:'room:'+LUN.code,code:LUN.code,name:OL.name,game:'ludo',t:0,ts:olTS()});
      LUN.inv[u]=olNow();
      toast('Einladung an '+olNameOf(u)+' gesendet');refreshFr();setTimeout(refreshFr,45500)
    }catch(e){toast(luErr(e))}
  }
  function lobbyHTML(room){
    const seats=luSeatsOf(room),isHost=LUN.role=='host',L=room.cfg||{};
    const rows=seats.map((x,s)=>{
      let lab,ctl='';
      if(x.k=='p'){lab=luHtml(x.name||'Spieler')+(x.uid==room.host?' <small>(Host)</small>':'');if(isHost&&x.uid!=room.host)ctl=`<button class=mini data-lu=sk data-s=${s} data-v=open>Entfernen</button>`}
      else{lab=x.k=='open'?'<em>wartet auf Spieler …</em>':x.k=='cpu'?'Computer':'<span style="opacity:.5">Aus</span>';
        if(isHost&&s>0)ctl=`<div class=seg>${[['open','Offen'],['cpu','Computer'],['off','Aus']].map(([v,l])=>`<button data-lu=sk data-s=${s} data-v=${v} class="${x.k==v?'on':''}">${l}</button>`).join('')}</div>`}
      return`<div class=lurow><i style="background:${LU.COL[s]}"></i><b>${lab}</b>${ctl}</div>`}).join('');
    const nAct=seats.filter(x=>x.k=='p'||x.k=='cpu').length,nOpen=seats.filter(x=>x.k=='open').length;
    const ok=nAct>=2&&!nOpen;
    return`<div class=luwrap><div class=kick>Online-Raum</div><div class=lucode><input id=luroomcode readonly aria-label="Raumcode" value="${LUN.code}" size=20> <button class=mini data-lu=copycode>Kopieren</button></div><p class=luhint>${isHost?'Lade Freunde unten direkt ein – oder sie geben diesen Code unter „Beitreten“ ein.':'Freunde öffnen das Spiel, wählen „Beitreten“ und geben diesen Code ein.'}</p><div class=lusetup>${rows}</div>
${isHost&&nOpen?`<div class=lufrw><b>Freunde einladen</b><div id=lufr>${frHTML(room)}</div></div>`:''}
${isHost?`<div><button class=btn data-lu=start ${ok?'':'disabled'}>Spiel starten</button></div><p class=luhint>${ok?'Alle Plätze sind belegt.':nOpen?'Offene Plätze auf „Computer“ oder „Aus“ stellen, sobald niemand mehr kommt.':'Mindestens 2 Spieler nötig.'}</p>`:'<p class=luhint>Warte auf den Host …</p>'}
<div><button class="btn r" data-lu=leave>Raum verlassen</button></div></div>`
  }
  function endHTML(){
    const med=['🥇','🥈','🥉','4.'],h=st.rk.map((s,i)=>`<div class=lurow style="border-color:${LU.COL[s]}"><i style="background:${LU.COL[s]}"></i><b>${med[i]||i+1+'.'} ${luHtml(st.nm[s])}</b></div>`).join('');
    let b='';
    if(mode=='local')b='<button class=btn data-lu=again>Nochmal spielen</button> <button class="btn r" data-lu=menu>Menü</button>';
    else if(mode=='host')b='<button class=btn data-lu=rematch>Revanche (Lobby)</button> <button class="btn r" data-lu=menu>Beenden</button>';
    else b='<p class=luhint>Warte auf den Host …</p><button class="btn r" data-lu=menu>Verlassen</button>';
    return`<div class=luwrap><div class=kick>Spiel beendet</div><h2 style="color:${LU.COL[st.rk[0]]}">${luHtml(st.nm[st.rk[0]])} gewinnt!</h2><div class=lusetup>${h}</div><div>${b}</div></div>`
  }
  /* ----- Starten ----- */
  function startLocal(){
    const L=S.lu,sp=L.sp.slice();
    if(sp.filter(x=>x!='x').length<2){toast('Mindestens 2 Spieler wählen.');return}
    const nm=[0,1,2,3].map(s=>LU.NAME[s]+(sp[s]=='c'?' (Computer)':''));
    const n=sp.filter(x=>x=='h').length;if(n>1)nm.forEach((x,i)=>{if(sp[i]=='h')nm[i]=LU.NAME[i]});
    mode='local';ani=[];endShown=0;rot=0;
    st=luNew(sp,nm,cfgOf());host=luHostMake(st,onSnap);
    ovHide();onSnap(JSON.parse(JSON.stringify(st)),null);host.start()
  }
  function startHostOnline(room){
    const seats=luSeatsOf(room),sp=seats.map(x=>x.k=='p'?(x.uid==OL.me?'h':'o'):x.k=='cpu'?'c':'x');
    const nm=seats.map((x,i)=>x.k=='p'?x.name:x.k=='cpu'?'Computer '+LU.NAME[i]:LU.NAME[i]);
    mode='host';my=LUN.seat;rot=(3-my+4)%4;ani=[];endShown=0;LUN.lastAct={};
    const cfg=room.cfg||{};
    st=luNew(sp,nm,{force:cfg.force,all:cfg.all,d:cfg.d,np:cfg.np});
    host=luHostMake(st,(snap,ev)=>{onSnap(snap,ev);if(LUN.ref)LUN.ref.child('snap').set(JSON.stringify({snap,ev})).catch(e=>toast(luErr(e)))});
    LUN.ref.update({status:'play'}).catch(e=>toast(luErr(e)));
    ovHide();onSnap(JSON.parse(JSON.stringify(st)),null);
    LUN.ref.child('snap').set(JSON.stringify({snap:st,ev:null}));
    host.start();
    try{for(const u in LUN.inv)OL.db.ref('invites/'+u+'/'+OL.me).remove()}catch(e){}LUN.inv={}
  }
  async function create(){
    if(!await luLogin())return;
    const cfg=cfgOf(),code=luCode(),ref=OL.db.ref('rooms/'+code);
    try{
      await luCreate(code,{host:OL.me,hn:OL.name,ts:olTS(),status:'lobby',game:'ludo',cfg,seats:{0:{k:'p',uid:OL.me,name:OL.name},1:{k:'open'},2:{k:'open'},3:{k:'open'}}});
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
      const claim=resume?await luResumeGuest(resume,'ludo',()=>cur===api):await luReserve(code,'ludo',4);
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
      const seats=luSeatsOf(v);
      if(v.status!=='play'&&seats.some(x=>x.uid&&x.uid!==OL.me&&OL.BL[x.uid])){exit('Der Raum enthält einen blockierten Spieler.');return}
      if(LUN.role=='guest'){
        const i=seats.findIndex(x=>x.k=='p'&&x.uid==OL.me);
        if(i<0){exit('Du wurdest aus dem Raum entfernt.');return}
        LUN.seat=i;
        if(v.status=='lobby'){if(mode!='lobby'){mode='lobby';st=demo();ani=[]}showOv(lobbyHTML(v));return}
        if(v.status=='play'&&v.snap){
          let o;try{o=JSON.parse(v.snap)}catch(e){return}
          if(mode!='guest'){mode='guest';my=i;rot=(3-my+4)%4;ani=[];endShown=0;ovHide();st=null;LUN.lastSeq=0}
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
            const si=seats.findIndex(x=>x.k=='p'&&x.uid==uid);if(si>=0)host.act(si,o.a,o.p)}
        }
      }
    },e=>{if(!LUN.left)exit(luErr(e))})
  }
  function exit(msg){LUN.left=1;if(msg)toast(msg);toMenu()}
  /* ----- Klicks in den Overlays ----- */
  function luClick(b){
    const a=b.dataset.lu,v=b.dataset.v,s=b.dataset.s;
    if(a=='seat'){S.lu.sp[+s]=v;save();showOv(setupHTML())}
    else if(a=='diff'){S.d=+v;save();showOv(setupHTML())}
    else if(a=='force'){S.lu.force=+v;save();showOv(setupHTML())}
    else if(a=='all'){S.lu.all=+v;save();showOv(setupHTML())}
    else if(a=='np'){S.lu.np=+v==2?2:4;save();showOv(setupHTML())}
    else if(a=='go')startLocal();
    else if(a=='again')startLocal();
    else if(a=='create')create();
    else if(a=='join')join();
    else if(a=='copycode')luCopyCode();
    else if(a=='inv')invite(b.dataset.u);
    else if(a=='frs')olOpen();
    else if(a=='sk'&&LUN.role=='host'){LUN.ref.child('seats/'+s).set({k:v})}
    else if(a=='start'&&LUN.role=='host'&&LUN.room)startHostOnline(LUN.room);
    else if(a=='rematch'&&LUN.role=='host'){LUN.ref.update({status:'lobby',snap:null,act:null,chat:null})}
    else if(a=='leave'||a=='menu')toMenu()
  }
  /* ----- Eingaben im Spiel ----- */
  const pawnScreen=(s,p)=>{const q=st.pw[s][p],pt=cellP(s,q,p);return pt};
  function click(x,y){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(st.ph=='roll'&&canAct()){
      if(x>500&&y>290)return send('roll');
      return
    }
    if(st.ph=='move'&&canAct()){
      let best=-1,bd=30;
      for(const p of st.lg){
        const a=pawnScreen(st.t,p),mv=luMoves(st,st.t,st.d).find(m=>m.p==p),t=mv?cellP(st.t,mv.to,p):a;
        const d1=Math.hypot(x-a[0],y-a[1]+8),d2=Math.hypot(x-t[0],y-t[1]);
        const d=Math.min(d1,d2);if(d<bd){bd=d;best=p}
      }
      if(best>=0)send('move',best)
    }
  }
  function key(k){
    if(mode=='setup'||mode=='lobby'||!st||st.ph=='end')return;
    if((k=='Space'||k=='Enter')&&st.ph=='roll'&&canAct())send('roll');
    const m=/^(Digit|Numpad)([1-4])$/.exec(k);
    if(m&&st.ph=='move'&&canAct()){const p=+m[2]-1;if(st.lg.includes(p))send('move',p)}
  }
  /* ----- Zeichnen ----- */
  function wrap(t,w,size){c.font='700 '+size+'px system-ui';const ws=String(t).split(' '),l=[];let cur='';for(const x of ws){if(c.measureText(cur+' '+x).width>w&&cur){l.push(cur);cur=x}else cur=cur?cur+' '+x:x}if(cur)l.push(cur);return l}
  function pawn(x,y,s,lift,hl,label,dim){
    const col=LU.COL[s];
    c.save();c.globalAlpha=dim?.5:1;
    c.fillStyle='#0004';c.beginPath();c.ellipse(x,y+9,12-lift*.15,4.5,0,0,7);c.fill();
    y-=lift;
    if(hl){c.strokeStyle='#fff';c.lineWidth=3;c.globalAlpha=.55+.45*Math.sin(now()/160);c.beginPath();c.ellipse(x,y+9+lift,17,7,0,0,7);c.stroke();c.globalAlpha=1}
    c.fillStyle=col;c.strokeStyle='#0008';c.lineWidth=2;
    c.beginPath();c.moveTo(x-12,y+9);c.quadraticCurveTo(x-10,y-3,x-5,y-4);c.lineTo(x+5,y-4);c.quadraticCurveTo(x+10,y-3,x+12,y+9);c.closePath();c.fill();c.stroke();
    c.beginPath();c.arc(x,y-11,9,0,7);c.fill();c.stroke();
    c.fillStyle='#fff6';c.beginPath();c.ellipse(x-3,y-14,3.2,4.5,-.5,0,7);c.fill();
    if(label){c.fillStyle='#fff';c.font='800 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+2,y+3);c.textBaseline='alphabetic'}
    c.restore()
  }
  function diceDraw(x,y,sz,val,rolling,col){
    c.save();c.translate(x+sz/2,y+sz/2);
    if(rolling)c.rotate(Math.sin(now()/45)*.35);
    c.shadowColor='#0007';c.shadowBlur=14;c.shadowOffsetY=5;rr(-sz/2,-sz/2,sz,sz,sz*.2,'#fbf7ee');c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.roundRect(-sz/2,-sz/2,sz,sz,sz*.2);c.stroke();
    const o=sz*.27,pp={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[val]||[];
    pp.forEach(([a,b])=>circ(a*o,b*o,sz*.085,'#1d2230'));
    c.restore()
  }
  function draw(){
    bg('#232a3d','#12151f');
    const T=now();
    /* Brett */
    rr(X0-12,Y0-12,11*CS+24,11*CS+24,24,'#2b2418');rr(X0-6,Y0-6,11*CS+12,11*CS+12,19,'#f2e3bd');
    const corner=[[0,0],[9,0],[9,9],[0,9]];
    for(let s=0;s<4;s++){
      const [u0,v0]=corner[s],A=P(u0+.05,v0+.05),B=P(u0+1.95,v0+1.95);
      const x=Math.min(A[0],B[0]),y=Math.min(A[1],B[1]),w=Math.abs(A[0]-B[0]),h=Math.abs(A[1]-B[1]);
      c.save();c.globalAlpha=.3;rr(x,y,w,h,18,LU.COL[s]);c.restore();
      c.strokeStyle=LU.COL[s];c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,18);c.stroke()
    }
    // Hausplätze (Position im Eck: Mitte der 2x2-Felder +1.. )
    for(let s=0;s<4;s++)for(let p=0;p<st.pw[s].length;p++){const [x,y]=cellP(s,-1,p);circ(x,y,16,'#ffffffa0');c.strokeStyle=LU.COL[s];c.lineWidth=2;c.beginPath();c.arc(x,y,16,0,7);c.stroke()}
    // Laufbahn
    for(let i=0;i<40;i++){const [x,y]=P(LU.TR[i][0]+.5,LU.TR[i][1]+.5);circ(x,y,15.5,'#fffaf0');c.strokeStyle='#a8926a';c.lineWidth=2;c.beginPath();c.arc(x,y,15.5,0,7);c.stroke()}
    for(let s=0;s<4;s++){
      const [x,y]=P(LU.TR[10*s][0]+.5,LU.TR[10*s][1]+.5);circ(x,y,15.5,LU.COL[s]);c.strokeStyle='#0006';c.lineWidth=2;c.beginPath();c.arc(x,y,15.5,0,7);c.stroke();
      circ(x,y,5,'#fff9');
      for(let k=0;k<4;k++){const [gx,gy]=P(LU.GL[s][k][0]+.5,LU.GL[s][k][1]+.5);circ(gx,gy,15.5,LU.COL[s]+'55');c.strokeStyle=LU.COL[s];c.lineWidth=2.5;c.beginPath();c.arc(gx,gy,15.5,0,7);c.stroke()}
    }
    // Mitte
    const C=P(5.5,5.5);
    for(let s=0;s<4;s++){
      const E=P(LU.GL[s][3][0]+.5,LU.GL[s][3][1]+.5),dx=E[0]-C[0],dy=E[1]-C[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=-uy,py=ux,h=CS*.5;
      c.fillStyle=LU.COL[s];c.beginPath();c.moveTo(C[0],C[1]);c.lineTo(C[0]+(ux+px)*h,C[1]+(uy+py)*h);c.lineTo(C[0]+(ux-px)*h,C[1]+(uy-py)*h);c.closePath();c.fill()
    }
    c.strokeStyle='#0005';c.lineWidth=1.5;c.strokeRect(C[0]-CS/2,C[1]-CS/2,CS,CS);
    /* Ziel-Markierungen (legale Züge) */
    const showHL=st.ph=='move'&&mine(st.t)&&canAct();
    if(showHL){
      for(const p of st.lg){const mv=luMoves(st,st.t,st.d).find(m=>m.p==p);if(!mv)continue;const [x,y]=cellP(st.t,mv.to,p);
        c.save();c.globalAlpha=.5+.3*Math.sin(T/200);c.strokeStyle=LU.COL[st.t];c.lineWidth=4;c.setLineDash([5,5]);c.beginPath();c.arc(x,y,17,0,7);c.stroke();c.restore()}
    }
    /* Figuren */
    ani=ani.filter(a=>T<a.t0+a.dur+20);
    const items=[];
    for(let s=0;s<4;s++){if(st.sp[s]=='x')continue;for(let p=0;p<st.pw[s].length;p++){
      let pos=cellP(s,st.pw[s][p],p),lift=0,top=0;
      const a=ani.find(z=>z.s==s&&z.p==p);
      if(a){
        if(a.k=='walk'){
          const f=Math.max(0,(T-a.t0)/150),i=Math.min(a.pts.length-2,Math.floor(f)),fr=Math.min(1,f-i);
          if(i>a.i){a.i=i;const q=cellP(s,0,p);snd(380+i*25,.04,'triangle')}
          const A=P(a.pts[i][0]+.5,a.pts[i][1]+.5),B=P(a.pts[i+1][0]+.5,a.pts[i+1][1]+.5);
          pos=[A[0]+(B[0]-A[0])*fr,A[1]+(B[1]-A[1])*fr];lift=Math.sin(fr*Math.PI)*9;top=1
        }else{
          const A=P(a.from[0]+.5,a.from[1]+.5),B=P(a.to[0]+.5,a.to[1]+.5),f=Math.max(0,Math.min(1,(T-a.t0)/a.dur));
          if(T<a.t0){pos=A}else{const e=f*f*(3-2*f);pos=[A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e];lift=Math.sin(f*Math.PI)*60;top=1;
            if(f>.97&&!a.b){a.b=1;snd(200,.1,'sawtooth');spark(B[0],B[1],LU.COL[s],8)}}
        }
      }
      items.push({s,p,x:pos[0],y:pos[1],lift,top})
    }}
    items.sort((a,b)=>(a.top-b.top)||(a.y-b.y));
    for(const it of items){
      const hl=showHL&&it.s==st.t&&st.lg.includes(it.p);
      pawn(it.x,it.y,it.s,it.lift,hl,mine(it.s)&&st.ph!='end'&&mode!='setup'?it.p+1:'',false)
    }
    /* Seitenleiste */
    const px=500;
    for(let s=0;s<4;s++){
      const y=18+s*68,on=st.sp[s]!='x',cur=on&&st.t==s&&st.ph!='end'&&mode!='setup';
      c.save();c.globalAlpha=on?1:.35;
      rr(px,y,292,60,12,cur?'#ffffff22':'#ffffff0e');
      if(cur){c.strokeStyle=LU.COL[s];c.lineWidth=3;c.shadowColor=LU.COL[s];c.shadowBlur=S.anim?14:0;c.beginPath();c.roundRect(px,y,292,60,12);c.stroke();c.shadowBlur=0}
      rr(px+10,y+10,8,40,4,LU.COL[s]);
      c.fillStyle='#f8fafc';c.font='700 16px system-ui';c.textAlign='left';c.textBaseline='alphabetic';
      let nmx=on?st.nm[s]:LU.NAME[s]+' – frei';if(c.measureText(nmx).width>180){while(nmx.length>3&&c.measureText(nmx+'…').width>180)nmx=nmx.slice(0,-1);nmx+='…'}
      c.fillText((cur?'▶ ':'')+nmx,px+28,y+25);
      if(on){
        c.font='600 11px system-ui';c.fillStyle='#cbd5e1';
        c.fillText(st.sp[s]=='c'?'Computer':st.sp[s]=='o'?'Online':'Mensch'+(mode!='local'&&s==my?' (du)':''),px+28,y+44);
        for(let p=0;p<st.pw[s].length;p++){const q=st.pw[s][p],cx=px+150+p*22;
          circ(cx,y+40,7,q>=40?LU.COL[s]:q>=0?LU.COL[s]+'88':'#ffffff22');c.strokeStyle=LU.COL[s];c.lineWidth=1.5;c.beginPath();c.arc(cx,y+40,7,0,7);c.stroke()}
        const rk=st.rk.indexOf(s);if(rk>=0){c.font='24px system-ui';c.textAlign='right';c.fillText(['🥇','🥈','🥉','4.'][rk],px+282,y+38)}
      }
      c.restore()
    }
    /* Würfel + Meldung */
    const rolling=T-dice.t<650,dcol=LU.COL[st.t];
    const val=rolling?1+((T/70|0)%6):dv;
    const myTurn=st.ph=='roll'&&mine(st.t)&&canAct()&&mode!='setup';
    if(myTurn){c.save();c.globalAlpha=.4+.3*Math.sin(T/180);rr(px+4,300,112,112,26,dcol);c.restore()}
    diceDraw(px+10,306,100,val,rolling,dcol);
    c.fillStyle='#f8fafc';c.textAlign='left';
    const lines=wrap(st.msg||'',150,15);
    c.font='700 15px system-ui';lines.slice(0,4).forEach((l,i)=>c.fillText(l,px+128,330+i*20));
    c.font='600 11px system-ui';c.fillStyle='#94a3b8';
    c.fillText(myTurn?'Würfel anklicken / Leertaste':showHL?'Figur anklicken / Taste 1–4':'',px+128,330+Math.min(4,lines.length)*20+6);
    if(mode=='setup'||mode=='lobby'){c.fillStyle='#0008';c.fillRect(0,0,W,H)}
  }
  function update(dt){
    if(mode=='setup'||mode=='lobby'||!st)return;
    if(st.t!==lastTurn){lastTurn=st.t;if(st.ph!='end')setTb(LU.COL[st.t])}
    if(st.ph=='end'&&!endShown&&!ani.length&&now()-dice.t>800){endShown=1;
      const f=[0,1,2,3].filter(s=>st.sp[s]!='x');snd(520,.2,'triangle');setTimeout(()=>snd(660,.2,'triangle'),200);setTimeout(()=>snd(800,.35,'triangle'),400);
      spark(250,240,LU.COL[st.rk[0]],40);showOv(endHTML())}
  }
  const api={update,draw,click,key,luClick,showSetup,
    chatAnchors(){return Object.fromEntries([0,1,2,3].map(i=>[i,{x:500,y:18+i*68,w:292,h:60,side:'left'}]));},
    canJoin(){return !LUN.ref&&(mode=='setup'||mode=='local')},joinCode(c,resume){return join(c,resume)},
    leave(){window.luFr=null;if(host){host.stop();host=null}LUN.left=1;luCleanup();setTb(null)}};
  return api
}
