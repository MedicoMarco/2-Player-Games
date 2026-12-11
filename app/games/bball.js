/* ===== Basketball Duel ===== */
const bball=(target=S.t,remote=false)=>{
  // Shared-court 1v1 streetball. Horizontal ground plane + independent ball height.
  const solo=!remote&&isSolo(),cpu=!remote&&!!S.cpu,ai=cpu?1:-1,STEP=1/120,seconds=30+target*5;
  const X0=46,X1=754,Y0=105,Y1=369,CY=237,GR=850,RAD=15;
  const colors=['#52a9fa','#f27572'],sc=[0,0],stats=[0,1].map(()=>({shots:0,made:0,steals:0,blocks:0,rebounds:0,perfect:0}));
  const P=[0,1].map(i=>({x:i?510:290,y:CY,vx:0,vy:0,energy:100,sprint:false,action:false,charge:0,cd:0,jump:0,protect:0,aiDelay:0,aiTarget:0,aiThink:0,aiX:0,aiY:0,aiRun:false,aiState:null}));
  const hoops=[{x:713,y:CY,z:64},{x:87,y:CY,z:64}],ball={owner:0,x:0,y:0,z:13,vx:0,vy:0,vz:0,shot:null,lock:0,last:0};
  const touches=new Map(),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),attack=i=>i===0?1:-1,opp=i=>1-i;
  let time=seconds,shotClock=12,elapsed=0,acc=0,finished=false,ot=false,check=0,checkOwner=0,lastPoss=0,notice='LOS!',noticeT=1,possessions=0,turnovers=0;
  const notices=['LOS!','DUNK!','PERFEKT','BEDRÄNGT','GUTER WURF','ZU FRÜH','ZU SPÄT','STEAL!','BLOCK!','RING · REBOUND','REBOUND','SHOT CLOCK · BALLWECHSEL','GOLDEN BASKET · NÄCHSTER KORB GEWINNT','2 PUNKTE','3 PUNKTE','2 PUNKTE · GREEN!','3 PUNKTE · GREEN!'];
  const say=(s,t=1)=>{notice=s;noticeT=t};
  function held(i){const p=P[i];ball.x=p.x+attack(i)*9;ball.y=p.y+Math.sin(elapsed*15)*5;ball.z=12+9*Math.abs(Math.sin(elapsed*11))}
  function give(i,rebound=false){
    if(rebound)stats[i].rebounds++;
    if(lastPoss!==i||rebound){shotClock=12;lastPoss=i;possessions++}
    ball.owner=i;ball.last=i;ball.shot=null;ball.lock=0;ball.vx=ball.vy=ball.vz=0;P[i].protect=.52;P[i].charge=0;P[i].action=false;if(i===ai){P[i].aiDelay=LV([.51,.35,.22]);P[i].aiThink=0;P[i].aiState=null}held(i);
  }
  function inbound(i,message){
    check=.85;checkOwner=i;lastPoss=i;shotClock=12;ball.owner=-1;ball.shot=null;ball.lock=0;ball.x=400;ball.y=CY;ball.z=12;ball.vx=ball.vy=ball.vz=0;
    for(let j=0;j<2;j++){const p=P[j];p.x=j===i?400-attack(i)*43:400+attack(i)*70;p.y=CY+(j===i?0:24);p.vx=p.vy=0;p.charge=0;p.action=false;p.jump=0;p.protect=0;p.aiDelay=.45;p.aiThink=0;p.aiState=null;p.aiRun=false}
    say(message,1);
  }
  give(0);
  const rating=i=>{
    const p=P[i],h=hoops[i],d=dist(p,h),def=P[opp(i)],gap=dist(p,def),front=(def.x-p.x)*attack(i)>-10;
    const pressure=front?cl((83-gap)/83,0,1):cl((42-gap)/70,0,.4);
    const target=.43+cl(d/610,0,1)*.39;
    const window=cl(.14-d*.000115-pressure*.05,.035,.135)*(i===ai?1:LV([1.3,1,.85]));
    return {d,pressure,target,window:remote&&Number.isFinite(p.netWindow)?p.netWindow:window,points:d>=247?3:2,dunk:d<42&&gap>37};
  };
  function loose(x,y,vx,vy,vz,lock=.18){ball.owner=-1;ball.shot=null;ball.x=x;ball.y=y;ball.vx=vx;ball.vy=vy;ball.vz=vz;ball.lock=lock}
  function shoot(i){
    const p=P[i],h=hoops[i];if(finished||check>0||ball.owner!==i||(!ot&&time<=0))return false;
    const r=rating(i),timing=Math.abs(p.charge-r.target),perfect=timing<=r.window*.38;
    const error=timing/r.window,good=error<=1;
    const quality=cl(1-error*.38-r.pressure*.46-r.d/1500,0,1);
    // A perfectly timed open shot is deterministic; poor timing or a contest
    // displaces the target, rather than rolling an unexplained random miss.
    const make=r.dunk||(r.d<=405&&good&&quality>=.28&&!(r.pressure>.8&&r.d>105));
    const early=p.charge<r.target,missSide=early?-1:1;
    const offset=make?0:missSide*(21+Math.min(43,error*6)+r.pressure*16);
    const tx=h.x,ty=cl(h.y+offset,Y0+20,Y1-20),T=cl(.56+r.d*.00105,.60,1.18),z=18;
    ball.owner=-1;ball.last=i;ball.x=p.x;ball.y=p.y;ball.z=z;
    ball.vx=(tx-p.x)/T;ball.vy=(ty-p.y)/T;ball.vz=(h.z-z+.5*GR*T*T)/T;
    ball.lock=.2;ball.shot={i,T,age:0,points:r.points,perfect:perfect&&make,make,tx,ty};
    stats[i].shots++;p.charge=0;p.action=false;p.cd=.22;p.protect=0;p.jump=r.dunk?.32:0;
    say(r.dunk?'DUNK!':perfect?'PERFEKT':good?(r.pressure>.45?'BEDRÄNGT':'GUTER WURF'):(early?'ZU FRÜH':'ZU SPÄT'),.65);
    snd(280,.045,'triangle');return true;
  }
  function defend(i){
    const p=P[i],other=P[opp(i)];if(p.cd>0||check>0||finished||(!ot&&time<=0))return false;
    p.cd=.68;p.jump=.34;p.energy=Math.max(0,p.energy-7);
    if(ball.owner===opp(i)&&other.protect<=0&&dist(p,other)<34&&other.charge<.7){
      stats[i].steals++;turnovers++;give(i);say('STEAL!',.75);snd(490,.08);return true;
    }
    return true;
  }
  function actionDown(i){
    const p=P[i];if(finished||check>0||(!ot&&time<=0)||p.action)return;
    if(ball.owner===i){p.action=true;p.charge=0}else defend(i);
  }
  function actionUp(i){
    const p=P[i];if(p.action){if(ball.owner===i)shoot(i);p.action=false;p.charge=0}
  }
  const touchLayout=i=>cpu&&i===0?{jx:95,ax:625,sx:712}:{jx:i*400+66,ax:i*400+248,sx:i*400+338};
  function input(i){
    const p=P[i],v={x:0,y:0,run:false};
    if(i===ai)return bot(i);
    v.x=kx(i);v.y=ky(i);
    v.run=i?!!(K.ShiftRight||K.BasketGuestSprint):!!(K.ShiftLeft||cpu&&K.ShiftRight);
    for(const t of touches.values())if(t.i===i){if(t.kind==='move'){v.x=cl((t.x-t.x0)/37,-1,1);v.y=cl((t.y-t.y0)/37,-1,1)}if(t.kind==='sprint')v.run=true}
    return v;
  }
  function bot(i){
    const p=P[i],o=P[opp(i)],h=hoops[i],r=rating(i),d=DI(),v={x:0,y:0,run:false};
    const state=ball.owner===i?'attack':ball.owner===opp(i)?'defend':ball.shot?'flight':'loose';
    // Think at human-scale intervals, rather than perfectly tracking each physics step.
    if(p.aiState!==state){
      p.aiState=state;p.aiThink=LV([.30,.20,.13]);p.aiX=p.x;p.aiY=p.y;p.aiRun=false;
    }
    p.aiThink-=STEP;p.aiDelay=Math.max(0,p.aiDelay-STEP);
    if(p.action&&state==='attack'){
      if(p.charge>=cl(p.aiTarget,.15,1.08))actionUp(i);
      return v;
    }
    if(p.aiThink<=0){
      p.aiThink=LV([.31,.22,.14]);p.aiRun=false;
      if(state==='attack'){
        const side=o.y<CY?1:-1;
        p.aiX=h.x-attack(i)*(shotClock<4?85:150);
        p.aiY=cl(CY+side*(52+Math.sin(elapsed*.9)*18),Y0+30,Y1-30);
        if(r.pressure>.4){p.aiY=cl(p.y+side*90,Y0+25,Y1-25);p.aiRun=d>0&&p.energy>50}
        if((r.d<190&&r.pressure<.33||r.d<310&&shotClock<3||shotClock<1.6)&&p.aiDelay<=0){
          actionDown(i);
          // Aim error scales with the actual timing window; both early and late misses are possible.
          p.aiTarget=r.target+(rnd(0,1)<.5?-1:1)*r.window*rnd(LV([.35,.20,.08]),LV([1.64,1.27,1.01]));
          return v;
        }
      }else if(state==='defend'){
        const target=hoops[opp(i)],len=Math.max(1,dist(o,target)),gap=LV([63,51,40]);
        p.aiX=o.x+(target.x-o.x)/len*gap;p.aiY=o.y+(target.y-o.y)/len*gap;
        if(dist(p,o)<LV([32,33,34])&&o.protect<=0&&p.cd<=0&&p.aiDelay<=0&&(!o.action||d===2)){
          if(rnd(0,1)<LV([.34,.52,.71])){defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]))}
          p.aiDelay=LV([.80,.58,.38]);
        }
        p.aiRun=d===2&&dist(p,o)>170&&p.energy>65;
      }else if(state==='flight'){
        // Do not chase a shot with perfect knowledge of its future landing point.
        p.aiX=cl(ball.x,X0+RAD,X1-RAD);p.aiY=cl(ball.y,Y0+RAD,Y1-RAD);
        if(ball.shot.i!==i&&ball.shot.age>LV([.32,.24,.16])&&dist(p,ball)<34&&ball.z<58&&ball.z>20&&p.cd<=0&&rnd(0,1)<LV([.21,.39,.63])){
          defend(i);p.cd=Math.max(p.cd,LV([1.7,1.35,1.05]));
        }
      }else{
        p.aiX=cl(ball.x+ball.vx*.035,X0+RAD,X1-RAD);p.aiY=cl(ball.y+ball.vy*.035,Y0+RAD,Y1-RAD);
        p.aiRun=d===2&&dist(p,ball)>145&&p.energy>60;
      }
    }
    const dx=p.aiX-p.x,dy=p.aiY-p.y,len=Math.hypot(dx,dy);
    if(len>8){v.x=dx/len;v.y=dy/len;v.run=p.aiRun}return v;
  }
  function move(i,dt){
    const p=P[i];p.cd=Math.max(0,p.cd-dt);p.jump=Math.max(0,p.jump-dt);p.protect=Math.max(0,p.protect-dt);
    const v=input(i),len=Math.hypot(v.x,v.y),scale=len>1?1/len:1;
    p.sprint=v.run&&p.energy>4&&len>.15&&!p.action;
    p.energy=cl(p.energy+(p.sprint?-30:18)*dt,0,100);
    const speed=(i===ai?LV([126,151,174]):184)*(p.sprint?1.38:1)*(ball.owner===i?.88:1)*(p.action?.29:1);
    const blend=Math.min(1,dt*15);p.vx+=(v.x*scale*speed-p.vx)*blend;p.vy+=(v.y*scale*speed-p.vy)*blend;
    p.x=cl(p.x+p.vx*dt,X0+RAD,X1-RAD);p.y=cl(p.y+p.vy*dt,Y0+RAD,Y1-RAD);
    if(p.action&&ball.owner===i)p.charge=Math.min(1.15,p.charge+dt);
    else if(p.action){p.action=false;p.charge=0}
  }
  function separate(){
    const a=P[0],b=P[1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),gap=RAD*2;
    if(d>=gap)return;const nx=d>1e-5?dx/d:1,ny=d>1e-5?dy/d:0,k=(gap-d)/2;
    a.x=cl(a.x-nx*k,X0+RAD,X1-RAD);b.x=cl(b.x+nx*k,X0+RAD,X1-RAD);
    a.y=cl(a.y-ny*k,Y0+RAD,Y1-RAD);b.y=cl(b.y+ny*k,Y0+RAD,Y1-RAD);
  }
  function score(s){
    const i=s.i;sc[i]+=s.points;stats[i].made++;if(s.perfect)stats[i].perfect++;
    spark(hoops[i].x,hoops[i].y-hoops[i].z,colors[i],26);snd(760,.12,'triangle');
    if(ot){ball.shot=null;finish();return}inbound(opp(i),s.points+' PUNKTE'+(s.perfect?' · GREEN!':''));
  }
  function updateBall(dt){
    if(ball.owner>=0){held(ball.owner);return}
    if(check>0)return;
    ball.lock=Math.max(0,ball.lock-dt);ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt-.5*GR*dt*dt;ball.vz-=GR*dt;
    const s=ball.shot;
    if(s){
      s.age+=dt;const i=opp(s.i),p=P[i];
      if(p.jump>0&&ball.z>=18&&ball.z<=55&&s.age>.09&&s.age<s.T-.06&&dist(p,ball)<29){
        stats[i].blocks++;loose(ball.x,ball.y,attack(i)*90,ball.y<p.y?-90:90,110);say('BLOCK!',.85);snd(150,.08);return;
      }
      if(s.age+1e-8>=s.T){
        if(s.make){score(s);return}
        ball.z=64;loose(ball.x,ball.y,-attack(s.i)*rnd(85,145),ball.y<CY?-65:65,55,.12);say('RING · REBOUND',.85);snd(195,.06);return;
      }
    }else{
      if(ball.z<=8){ball.z=8;ball.vz=Math.abs(ball.vz)*.48;if(ball.vz<22)ball.vz=0;ball.vx*=.76;ball.vy*=.76}
      ball.vx*=Math.pow(.985,dt*60);ball.vy*=Math.pow(.985,dt*60);
      if(ball.x<X0+8||ball.x>X1-8){ball.x=cl(ball.x,X0+8,X1-8);ball.vx*=-.65}
      if(ball.y<Y0+8||ball.y>Y1-8){ball.y=cl(ball.y,Y0+8,Y1-8);ball.vy*=-.65}
      if(ball.lock<=0&&ball.z<32){const order=[0,1].sort((a,b)=>dist(P[a],ball)-dist(P[b],ball)||((a===ball.last?1:0)-(b===ball.last?1:0)));const i=order[0];if(dist(P[i],ball)<25){give(i,true);say('REBOUND',.6)}}
    }
  }
  function finish(){
    if(finished)return;finished=true;touches.clear();
    if(solo){const q=stats[0];finSolo(sc[0],sc[0]+':'+sc[1]+' gegen KI · '+q.made+'/'+q.shots+' Treffer · '+q.steals+' Steals · '+q.blocks+' Blocks')}
    else fin(sc[0]>sc[1]?1:2);
  }
  function step(dt){
    if(finished)return;elapsed+=dt;noticeT=Math.max(0,noticeT-dt);
    // The global input reset also clears pointer state on focus loss.
    if(typeof PT!=='undefined')for(const [id,t] of touches)if(!PT[id]){if(t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)}
    if(!ot)time=Math.max(0,time-dt);
    if(check>0){check=Math.max(0,check-dt);if(check===0)give(checkOwner)}
    else if(time>0||ot){
      // A held keyboard action is released only by its corresponding key.
      for(let i=0;i<2;i++){if(i!==ai){const p=P[i],key=i?'Enter':'Space',down=!!K[key]||!!(cpu&&i===0&&K.Enter);
        if(down&&!p.keyWas)actionDown(i);
        if(!down&&p.keyWas)actionUp(i);p.keyWas=down}
        move(i,dt)}
      separate();
      shotClock=Math.max(0,shotClock-dt);
      if(shotClock===0&&!ball.shot){turnovers++;inbound(opp(lastPoss),'SHOT CLOCK · BALLWECHSEL')}
      else updateBall(dt);
    }else if(ball.shot)updateBall(dt);
    if(!ot&&time<=0&&!ball.shot){
      if(solo||sc[0]!==sc[1])finish();
      else{ot=true;inbound(opp(lastPoss),'GOLDEN BASKET · NÄCHSTER KORB GEWINNT')}
    }
  }
  function drawHoop(i){
    const h=hoops[i],x=h.x,y=h.y,z=h.z,edge=x+attack(i)*23;
    circ(x,y,17,'#16273e30');c.strokeStyle='#4b596a';c.lineWidth=5;c.beginPath();c.moveTo(edge,y+17);c.lineTo(edge,y-z-15);c.stroke();
    rr(edge-6,y-z-31,12,56,4,'#e1e9ee');c.strokeStyle='#9baebd';c.lineWidth=1.5;c.strokeRect(edge-4,y-z-22,8,33);
    c.strokeStyle='#fff9';c.lineWidth=1.3;for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(x+j*6,y-z);c.lineTo(x+j*4,y-z+19);c.stroke()}
    c.strokeStyle='#f17b43';c.lineWidth=4;c.beginPath();c.ellipse(x,y-z,15,7,0,0,Math.PI*2);c.stroke();
  }
  function drawPlayer(i){
    const p=P[i],z=p.jump>0?Math.sin(p.jump/.34*Math.PI)*15:0,x=p.x,y=p.y,co=colors[i],dir=attack(i),stride=Math.sin(elapsed*19)*Math.min(4,Math.hypot(p.vx,p.vy)/35);
    circ(x,y+3,17,'#12203145');if(ball.owner===i){c.strokeStyle=co;c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,Math.PI*2);c.stroke()}
    c.strokeStyle='#17273b';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-6,y-z+4);c.lineTo(x-7+stride,y-z+13);c.moveTo(x+6,y-z+4);c.lineTo(x+7-stride,y-z+13);c.stroke();c.lineCap='butt';
    rr(x-11,y-z-17,22,25,7,co);rr(x-8,y-z-15,16,5,2,'#fff5');circ(x,y-z-24,8,i?'#c58e71':'#dbad89');
    c.strokeStyle=i?'#c58e71':'#dbad89';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-10,y-z-11);c.lineTo(x-14,y-z-(p.jump>0?24:2));c.moveTo(x+10,y-z-11);c.lineTo(x+14,y-z-(p.jump>0?24:2));c.stroke();c.lineCap='butt';
    textAt(String(i+1),x,y-z+1,11,'#172839','900');rr(x-16,y+21,32,3,1,'#243348');rr(x-16,y+21,32*p.energy/100,3,1,p.energy<25?'#fa8b64':'#8de6bd');
    if(p.action&&ball.owner===i){
      const r=rating(i),bx=x-35,by=y-z-45,w=70;rr(bx,by,w,8,3,'#182435');rr(bx+w*cl((r.target-r.window)/1.15,0,1),by,w*Math.min(1,r.window*2/1.15),8,2,'#8de6bd');
      c.fillStyle='#fff';c.fillRect(bx+w*cl(p.charge/1.15,0,1)-1,by-2,3,12);
      textAt(r.points+' PT'+(r.pressure>.45?' · CONTEST':''),x,by-5,10,'#fff','800');
    }
  }
  function draw(cover=false){
    if(cover){const backdrop=c.createLinearGradient(0,0,0,480);backdrop.addColorStop(0,'#101d2c');backdrop.addColorStop(1,'#233447');c.fillStyle=backdrop;c.fillRect(0,0,800,480)}else bg('#101d2c','#233447');const floor=c.createLinearGradient(0,Y0,0,Y1);floor.addColorStop(0,'#d0a16c');floor.addColorStop(1,'#a16a49');rr(30,84,740,302,18,'#32465b');rr(X0,Y0,X1-X0,Y1-Y0,3,floor);
    c.save();c.beginPath();c.rect(X0,Y0,X1-X0,Y1-Y0);c.clip();for(let x=X0,j=0;x<X1;x+=28,j++){c.fillStyle=j%3===0?'#fff5c315':'#623d2710';c.fillRect(x,Y0,28,Y1-Y0);c.strokeStyle='#66463230';c.beginPath();c.moveTo(x,Y0);c.lineTo(x,Y1);c.stroke()}
    c.fillStyle='#456b8e3b';c.fillRect(X0,CY-51,133,102);c.fillStyle='#a7544d3b';c.fillRect(X1-133,CY-51,133,102);
    c.strokeStyle='#fff3d3cc';c.lineWidth=2.2;c.strokeRect(X0+2,Y0+2,X1-X0-4,Y1-Y0-4);c.beginPath();c.moveTo(400,Y0);c.lineTo(400,Y1);c.stroke();c.beginPath();c.arc(400,CY,39,0,Math.PI*2);c.stroke();
    for(let i=0;i<2;i++){const h=hoops[i],dir=attack(i);c.strokeRect(i?X0:X1-133,CY-51,133,102);c.beginPath();c.arc(h.x,CY,247,dir>0?Math.PI/2:-Math.PI/2,dir>0?Math.PI*1.5:Math.PI/2);c.stroke();c.beginPath();c.arc(h.x,CY,49,0,Math.PI*2);c.stroke()}
    c.restore();textAt('STREET  /  1V1',400,CY+5,16,'#66473375','900');
    drawHoop(0);drawHoop(1);const order=[0,1].sort((a,b)=>P[a].y-P[b].y);for(const i of order)drawPlayer(i);
    circ(ball.x,ball.y,8,'#17233445');drawBall(ball.x,ball.y-ball.z,7.5,'#ee8944');
    rr(12,9,776,65,13,'#0e1928');const short=s=>String(s).slice(0,15);
    textAt(cover?'SPIELER 1':solo?'DU':short(ON?.names?.[0]||n1),148,27,11,colors[0],'800');textAt(sc[0],148,58,29,'#c5e1ff','900');
    textAt(cover?'SPIELER 2':cpu?'CPU':short(ON?.names?.[1]||n2()),652,27,11,colors[1],'800');textAt(sc[1],652,58,29,'#ffd1cd','900');
    textAt(ot?'GOLDEN BASKET':Math.ceil(time)+' s',400,33,23,'#fff','900');textAt('SHOT CLOCK  '+Math.ceil(shotClock),400,58,12,shotClock<4?'#ff8b76':'#b8cbdc','800');
    if(!cover&&noticeT>0){rr(260,79,280,23,6,'#162535ee');textAt(notice,400,95,11,'#ffe0a2','800')}
    if(!cover)for(let i=0;i<2;i++){
      if(i===ai)continue;const l=touchLayout(i),p=P[i],co=colors[i],y=431;
      const t=[...touches.values()].find(t=>t.i===i&&t.kind==='move');circ(l.jx,y,34,'#1b2b3e');circ(l.jx,y,28,'#42566b');
      circ(l.jx+(remote?p.netDX||0:t?cl(t.x-t.x0,-25,25):0),y+(remote?p.netDY||0:t?cl(t.y-t.y0,-25,25):0),13,'#9bafc3');textAt('MOVE',l.jx,478,10,'#b7c8db','700');
      circ(l.ax,y,34,p.action?'#4f906f':co);textAt(ball.owner===i?'WURF':'BLOCK',l.ax,y+4,11,'#142537','900');textAt(ball.owner===i?'HALTEN':'STEAL',l.ax,478,10,'#b7c8db','700');
      circ(l.sx,y,28,p.sprint?'#8de6bd':'#304359');textAt('SPRINT',l.sx,y+4,10,p.sprint?'#142537':'#fff','800');
    }
    if(!cover&&cpu){textAt('Treffer '+stats[0].made+'/'+stats[0].shots+'  ·  Steals '+stats[0].steals+'  ·  Blocks '+stats[0].blocks,385,421,11,'#c4d2e2','700');if(solo)textAt('BESTE '+Math.max(highScore(),sc[0]),385,442,11,'#f3d09c','800')}
    if(!cover)LS=[...sc];
  }
  function renderCover(){
    // Staged gameplay moment on this throwaway instance. The real court,
    // players, hoop, ball and scoreboard are drawn by the gameplay renderer.
    P[0].x=583;P[0].y=244;P[0].jump=.17;P[0].energy=82;
    P[1].x=633;P[1].y=227;P[1].jump=.13;P[1].energy=68;
    ball.owner=-1;ball.x=652;ball.y=237;ball.z=81;
    sc[0]=6;sc[1]=4;time=18;shotClock=7;noticeT=0;
    draw(true);
  }
  return {
    renderCover,
    netSnapshot(){return [ball.x,ball.y,ball.vx,ball.vy,ball.z,ball.owner,time,shotClock,elapsed,+ot,Math.max(0,notices.indexOf(notice)),noticeT,...sc,...P.flatMap((p,i)=>{const t=[...touches.values()].find(t=>t.i===i&&t.kind==='move');return [p.x,p.y,p.vx,p.vy,p.energy,+p.action,p.charge,p.jump,+p.sprint,rating(i).window,t?cl(t.x-t.x0,-25,25):0,t?cl(t.y-t.y0,-25,25):0]})]},
    netLoad(v){[ball.x,ball.y,ball.vx,ball.vy,ball.z,ball.owner,time,shotClock,elapsed]=v;ot=!!v[9];notice=notices[v[10]];noticeT=v[11];sc[0]=v[12];sc[1]=v[13];for(let i=0;i<2;i++){const p=P[i],q=v.slice(14+i*12);[p.x,p.y,p.vx,p.vy,p.energy]=q;p.action=!!q[5];p.charge=q[6];p.jump=q[7];p.sprint=!!q[8];[p.netWindow,p.netDX,p.netDY]=q.slice(9,12)}},
    inputPlayer(x,y){return cpu?0:x<400?0:1},
    dragStart(x,y,p,id){
      if(finished||p===ai||!P[p]||touches.has(id))return;const l=touchLayout(p);if(y<387)return;
      const kind=Math.abs(x-l.ax)<40?'action':Math.abs(x-l.sx)<34?'sprint':'move';
      if([...touches.values()].some(t=>t.i===p&&t.kind===kind))return;
      touches.set(id,{i:p,kind,x,y,x0:x,y0:y});if(kind==='action')actionDown(p);
    },
    dragMove(x,y,p,id){const t=touches.get(id);if(t){t.x=x;t.y=y}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(t&&t.kind==='action')actionUp(t.i);touches.delete(id)},
    dragCancel(p,id){const t=touches.get(id);if(t&&t.kind==='action'){P[t.i].action=false;P[t.i].charge=0}touches.delete(id)},
    key(){},update(dt){if(!Number.isFinite(dt)||dt<=0||finished)return;acc+=Math.min(.25,dt);while(acc+1e-9>=STEP&&!finished){acc-=STEP;step(STEP)}},draw,
    dbg:()=>({time,ot,check,shotClock,finished,score:[...sc],players:P.map(p=>({...p})),ball:{...ball,shot:ball.shot&&{...ball.shot}},stats:stats.map(s=>({...s})),possessions,turnovers})
  };
};
