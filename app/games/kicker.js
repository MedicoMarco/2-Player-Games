/* ===== Tischkicker ===== */
const kicker=(target=S.t,remote=false)=>{
  const L=63,RX=737,T0=91,B0=385,CY=238,GH=61,BR=8,G=Math.max(1,target|0),scores=[0,0],shots=[0,0],hits=[0,0],touches=new Map(),team=[0,1].map(()=>({pos:0,target:0,cd:0,swing:0,hit:false}));
  const specs=[[110,1],[190,2],[350,5],[510,3]],spacing={1:[0],2:[-65,65],3:[-84,0,84],5:[-96,-48,0,48,96]};
  const rods=[0,1].map(p=>specs.map(([x,n],i)=>({p,i,x:p?800-x:x,ys:spacing[n],y:CY,goal:CY,vy:0,cd:0,swing:0,hit:false})));
  const all=rods.flat(),col=p=>p?R:B,dir=p=>p?-1:1,travel=[112,66,36,47],SW=.32,CD=.54;
  const rodY=(r,pos)=>CY+travel[r.i]*pos;
  let ball={x:400,y:CY,vx:0,vy:0},phase='serve',timer=.85,serveP=0,stuck=0,last=-1,aiT=0,elapsed=0,acc=0,trail=[],flash=0,goalP=-1,serveCount=0;
  const human=p=>!S.cpu||p===0;
  function aim(p,v){team[p].target=cl(v,-1,1)}
  function setServe(p){phase='serve';timer=.78;serveP=p;stuck=0;last=-1;trail=[];acc=0;ball={x:400+dir(p)*rnd(-12,12),y:CY+rnd(-61,61),vx:0,vy:0};serveCount++;for(const q of team)Object.assign(q,{pos:0,target:0,cd:0,swing:0,hit:false});for(const r of all){r.goal=r.y=CY;r.vy=r.cd=r.swing=0;r.hit=false}touches.clear()}
  function launch(){phase='play';ball.vx=dir(1-serveP)*210;ball.vy=(serveCount%2?1:-1)*rnd(48,85);timer=0;snd(420,.055)}
  function kick(p){const q=team[p];if(phase!=='play'||q.cd>0)return false;q.cd=CD;q.swing=SW;q.hit=false;shots[p]++;snd(210,.035,'triangle');return true}
  function canHit(p,margin=0){return rods[p].some(r=>Math.abs(ball.x-r.x)<36+margin&&r.ys.some(z=>Math.abs(r.y+z-ball.y)<26+margin))}
  function goal(p){if(phase!=='play')return;scores[p]++;goalP=p;phase='goal';timer=1.35;ball.vx=ball.vy=0;touches.clear();spark(p?L:RX,CY,col(p),26);snd(780,.22,'triangle')}
  function step(h){
    for(const q of team){q.pos+=cl(q.target-q.pos,-3.3*h,3.3*h);q.cd=Math.max(0,q.cd-h);q.swing=Math.max(0,q.swing-h)}
    for(const r of all){const q=team[r.p],prev=r.y;r.goal=rodY(r,q.target);r.y=rodY(r,q.pos);r.vy=(r.y-prev)/h;r.cd=q.cd;r.swing=q.swing;r.hit=q.hit}
    if(phase!=='play')return;
    const b=ball;b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.y<T0+BR){b.y=T0+BR;b.vy=Math.abs(b.vy)*.83}if(b.y>B0-BR){b.y=B0-BR;b.vy=-Math.abs(b.vy)*.83}
    // End boards and two goal openings. The entire ball must cross the line.
    if(b.x<L+BR||b.x>RX-BR){const left=b.x<400,edge=left?L:RX,opening=Math.abs(b.y-CY)<GH-BR;if(opening){if(left?b.x<=L-BR:b.x>=RX+BR){goal(left?1:0);return}}else{b.x=edge+(left?BR:-BR);b.vx=(left?1:-1)*Math.abs(b.vx)*.84}}
    for(const r of all){const active=r.swing>0&&!team[r.p].hit,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0,fx=r.x+dir(r.p)*ext;
      if(Math.abs(b.x-fx)>(active?32:25))continue;
      for(const off of r.ys){const fy=r.y+off,dx=b.x-fx,dy=b.y-fy,d=Math.hypot(dx,dy),rad=BR+11+(active?7:0);if(d>=rad)continue;
        const nx=d>.001?dx/d:dir(r.p),ny=d>.001?dy/d:0;b.x=fx+nx*(rad+.12);b.y=fy+ny*(rad+.12);
        if(active){team[r.p].hit=true;hits[r.p]++;const a=cl(dy/rad,-.9,.9);b.x=fx+dir(r.p)*(rad+.3);b.vx=dir(r.p)*(375+85*(1-Math.abs(a)));b.vy=a*225+r.vy*.24;last=r.p;flash=.12;spark(b.x,b.y,col(r.p),5);snd(310,.045,'triangle')}
        else{const rvx=b.vx,rvy=b.vy-r.vy,dot=rvx*nx+rvy*ny;if(dot<0){b.vx-=1.65*dot*nx;b.vy-=1.65*dot*ny;b.vy+=r.vy*.19;last=r.p}if(Math.hypot(b.vx,b.vy)<32){b.vx+=nx*23;b.vy+=ny*23}}
      }
    }
    const speed=Math.hypot(b.vx,b.vy),drag=Math.exp(-.22*h),cap=Math.min(1,490/Math.max(1,speed));b.vx*=drag*cap;b.vy*=drag*cap;
    stuck=speed<25?stuck+h:0;
    if(stuck>1.65){phase='dead';timer=.8;serveP=last<0?1-serveP:1-last;touches.clear()}
  }
  function cpu(dt){aiT-=dt;if(aiT>0||phase!=='play')return;aiT=LV([.34,.21,.115])+rnd(0,.07);
    const p=1,b=ball,q=team[p],fx=cl(b.x+b.vx*LV([.10,.17,.22]),L,RX);
    const r=rods[p].reduce((a,z)=>Math.abs(z.x-fx)<Math.abs(a.x-fx)?z:a);
    const t=cl((r.x-b.x)/(Math.abs(b.vx)>30?b.vx:30),0,.38),height=B0-T0-2*BR,raw=((b.y+b.vy*t-(T0+BR))%(2*height)+2*height)%(2*height),fy=T0+BR+(raw>height?2*height-raw:raw)+rnd(-1,1)*LV([55,31,15]);
    const options=r.ys.map(z=>cl((fy-CY-z)/travel[r.i],-1,1));const cost=v=>Math.min(...r.ys.map(z=>Math.abs(rodY(r,v)+z-fy)))+Math.abs(v-q.pos)*LV([12,8,4]);
    aim(p,options.reduce((a,v)=>cost(v)<cost(a)?v:a));
    if(canHit(p,LV([-5,0,5]))&&rnd(0,1)<LV([.43,.68,.89]))kick(p)
  }
  function inputPlayer(x,y){return S.cpu?0:x<400?0:1}
  setServe(0);
  const phases=['serve','play','goal','dead','done'];
  return{netSnapshot(){return [ball.x,ball.y,ball.vx,ball.vy,...scores,phases.indexOf(phase),timer,goalP,flash,...team.flatMap(q=>[q.pos,q.cd,q.swing])]},
    netLoad(v){const old=phase;[ball.x,ball.y,ball.vx,ball.vy,scores[0],scores[1]]=v;phase=phases[v[6]];timer=v[7];goalP=v[8];flash=v[9];for(let i=0;i<2;i++){const q=team[i];[q.pos,q.cd,q.swing]=v.slice(10+i*3,13+i*3);for(const r of rods[i]){r.y=rodY(r,q.pos);r.swing=q.swing;r.cd=q.cd}}if(old!==phase||phase!=='play')trail=[];else{trail.push({x:ball.x,y:ball.y});if(trail.length>6)trail.shift()}},
    free:true,inputPlayer,first(p){setServe(p)},dbg(){return{phase,ball:{...ball},scores:[...scores],shots:[...shots],hits:[...hits],team:team.map(q=>({...q})),rods:all.map(r=>({...r,ys:[...r.ys]})),goalP}},
    dragStart(x,y,p,id){if(!human(p))return;if(y>=402&&y<=475){const xx=x-p*400;if(xx<0||xx>400)return;if(xx>=240){kick(p);return}touches.set(id,{p,kind:'move',v:xx<125?-1:1});return}
      if(y<T0-12||y>B0+12)return;aim(p,(y-CY)/(B0-T0)*2);touches.set(id,{p,kind:'field',x,y,moved:false});},
    dragMove(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p||t.kind!=='field')return;aim(p,(y-CY)/(B0-T0)*2);if(Math.abs(x-t.x)>28&&!t.moved){kick(p);t.moved=true}},
    dragEnd(x,y,p,id){const t=touches.get(id);if(!t||t.p!==p)return;touches.delete(id);if(t.kind==='field'&&!t.moved&&Math.hypot(x-t.x,y-t.y)<12)kick(p)},
    dragCancel(p,id){touches.delete(id)},
    key(k){for(let p=0;p<2;p++){if(!human(p))continue;const alias=S.cpu&&p===0;if(k===(p?'Enter':'Space')||alias&&k==='Enter')kick(p)}},
    update(dt){dt=cl(dt,0,.06);elapsed+=dt;flash=Math.max(0,flash-dt);
      if(phase==='done')return;
      if(phase==='goal'||phase==='dead'){timer-=dt;if(timer<=0){if(phase==='goal'&&scores[goalP]>=G){phase='done';fin(goalP+1);return}setServe(phase==='goal'?1-goalP:serveP)}return}
      if(phase==='serve'){timer-=dt;if(timer<=0)launch()}
      for(let p=0;p<2;p++)if(human(p)){const touch=[...touches.values()].find(z=>z.p===p&&z.kind==='move'),v=ky(p)||(touch?.v||0);if(v)aim(p,team[p].target+v*2.9*dt)}
      if(S.cpu)cpu(dt);
      acc+=dt;while(acc>=1/240){step(1/240);acc-=1/240;if(phase==='goal'||phase==='dead')break}
      if(phase==='play'){trail.push({x:ball.x,y:ball.y});if(trail.length>6)trail.shift()}
    },
    draw(){
      bg('#111c28','#22384a');rr(25,70,750,326,18,'#0c141c');rr(32,74,736,318,15,'#92633e');rr(38,80,724,306,12,'#ba8b57');
      const turf=c.createLinearGradient(0,T0,0,B0);turf.addColorStop(0,'#2c774b');turf.addColorStop(1,'#205d40');c.fillStyle=turf;c.fillRect(L,T0,RX-L,B0-T0);
      for(let i=0;i<10;i++){c.fillStyle=i%2?'#ffffff07':'#00000006';c.fillRect(L+i*(RX-L)/10,T0,(RX-L)/10,B0-T0)}
      c.strokeStyle='#e2f0d7a0';c.lineWidth=2;c.strokeRect(L+1,T0+1,RX-L-2,B0-T0-2);c.beginPath();c.moveTo(400,T0);c.lineTo(400,B0);c.arc(400,CY,47,-Math.PI/2,Math.PI*1.5);c.stroke();circ(400,CY,3,'#e1f1dc');
      for(const p of [0,1]){const x=p?RX:L,sign=p?-1:1;c.strokeStyle='#e2f0d7a0';c.strokeRect(p?RX-89:L,CY-86,89,172);c.strokeRect(p?RX-39:L,CY-55,39,110);rr(p?RX: L-24,CY-GH,24,GH*2,4,'#10252b');c.strokeStyle='#b8d7d36b';c.lineWidth=1;for(let y=CY-GH+8;y<CY+GH;y+=12){c.beginPath();c.moveTo(x,y);c.lineTo(x-sign*21,y);c.stroke()}c.strokeStyle='#eef2dc';c.lineWidth=4;c.beginPath();c.moveTo(x,CY-GH);c.lineTo(x-sign*21,CY-GH);c.lineTo(x-sign*21,CY+GH);c.lineTo(x,CY+GH);c.stroke()}
      for(const r of all){const own=team[r.p].swing>0,ext=r.swing>0?Math.sin(Math.PI*(1-r.swing/SW))*22:0;c.fillStyle='#061d2470';c.fillRect(r.x+3,T0,5,B0-T0);const steel=c.createLinearGradient(r.x-3,0,r.x+4,0);steel.addColorStop(0,'#627b83');steel.addColorStop(.45,'#e7edf0');steel.addColorStop(1,'#63757d');c.fillStyle=steel;c.fillRect(r.x-3,82,6,311);rr(r.x-8,r.p?81:376,16,13,4,'#293943');rr(r.x-7,r.p?72:387,14,10,3,col(r.p));if(own){rr(r.x-13,76,26,10,4,col(r.p));rr(r.x-13,390,26,8,4,col(r.p))}
        for(const z of r.ys){const y=r.y+z,fx=r.x+dir(r.p)*ext;circ(fx+3,y+4,12,'#0004');rr(Math.min(r.x,fx)-7,y-7,Math.abs(fx-r.x)+14,14,5,col(r.p));circ(fx,y,11,col(r.p));circ(fx-2,y-2,5,'#eaf1e58a');if(own){c.strokeStyle='#ffffffb0';c.lineWidth=1.5;c.beginPath();c.arc(fx,y,13,0,Math.PI*2);c.stroke()}}
      }
      for(let i=0;i<trail.length;i++)circ(trail[i].x,trail[i].y,BR*(i+1)/trail.length,'rgba(255,255,255,'+(.025+i*.028)+')');circ(ball.x+2,ball.y+4,BR,'#0005');circ(ball.x,ball.y,BR,flash?'#fff5b4':'#faf2dc');circ(ball.x-2,ball.y-2,2.4,'#aaa99d');
      for(let p=0;p<2;p++){const x=p*400,q=team[p],ready=canHit(p)&&q.cd<=0,ai=!remote&&S.cpu&&p===1;rr(x+12,405,104,43,8,'#2a3945');rr(x+126,405,104,43,8,'#2a3945');textAt('▲',x+64,432,20,'#fff','800');textAt('▼',x+178,432,20,'#fff','800');rr(x+240,405,148,43,8,ready?'#d8b54d':q.cd>0?'#34434a':col(p));textAt(ready?'JETZT SCHIESSEN':q.cd>0?'LÄDT':'SCHUSS',x+314,431,12,ready?'#17232b':'#fff','800');if(q.cd>0)rr(x+248,441,132*(1-q.cd/CD),3,2,col(p));textAt(ai?'COMPUTER':p?'↑ ↓ Team · Enter Schuss':'W / S Team · Space Schuss',x+200,465,12,'#d7e3e7');}
      hud(scores[0],scores[1],'TISCHKICKER · TEAMSTEUERUNG · '+G+' Tore');
      if(phase==='serve'||phase==='dead'||phase==='goal'||phase==='done'){rr(271,192,258,76,12,'#101e2deb');textAt(phase==='serve'?'EINWURF':phase==='dead'?'BALL BLOCKIERT':'TOOOR!',400,225,25,'#f5e5bb','900');textAt(phase==='goal'||phase==='done'?(goalP?(ON?.names?.[1]||n2()):(ON?.names?.[0]||n1))+' trifft':phase==='dead'?'Neuer Einwurf':'Bereit machen',400,248,13,'#dbe6dd')}
    }
  };
};
