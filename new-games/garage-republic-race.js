(function (root) {
  'use strict';
  const M=root.GarageRepublicModel;
  const {clamp}=M;
  const STEP=1/120, GAP=3;
  const TAU=Math.PI*2;
  const FLAG={left:1,right:2,gas:4,brake:8,shift:16,recover:32};
  const MODES=[{id:'sprint',name:'Streckenduell',value:3},{id:'drag',name:'Drag Race · ¼ Meile',value:5},{id:'time',name:'Zeitduell',value:7}];
  const findMode=id=>MODES.find(mode=>mode.id===id)??MODES[0];
  const inputMask=value=>Number.isInteger(value)&&value>=0&&value<=63?value:0;
  const roundAngle=angle=>((angle+Math.PI)%TAU+TAU)%TAU-Math.PI;
  const paint=[3,2,6,5], lanes=[1.9,-1.9,1.9,-1.9];
  const values=['d','x','v','vx','finish','heat','hit','yaw','steering','gear','rpm','shiftLag','resetFor'];
  const VERSION=5;
  const bodySizes=M.MODELS.map(({size:[width,length]})=>[width*.49,length*.49]);

  function barrier(track,d,side){
    if(track.scene===2)return track.width+2.35;
    return track.width+(side>0&&track.scene>=3&&(d<220||d>track.length-240)?4.18:.94);
  }

  function curve(course,d){
    return course.turns.reduce((sum,[from,len,k])=>sum+(d>from&&d<from+len?Math.sin((d-from)/len*Math.PI)**1.35*k:0),0);
  }
  function elevation(course,d){
    const t=course.circuit?((d%course.length)+course.length)%course.length:d;
    return course.hills.reduce((sum,[from,len,h])=>sum+(t>from&&t<from+len?Math.sin((t-from)/len*Math.PI)**2*h:0),0);
  }
  function point(a,b,c,d,t){
    return b.map((n,i)=>.5*(2*n+(c[i]-a[i])*t+(2*a[i]-5*n+4*c[i]-d[i])*t*t+(3*n-a[i]-3*c[i]+d[i])*t*t*t));
  }

  function circuit(course){
    const corners=course.circuit,p=[];
    for(let i=0;i<corners.length;i++){
      const at=n=>corners[(i+n+corners.length)%corners.length];
      for(let j=0;j<90;j++)p.push(point(at(-1),at(0),at(1),at(2),j/90));
    }
    let distance=0;
    const samples=p.map(([x,z],i)=>{
      const [nextX,nextZ]=p[(i+1)%p.length], dx=nextX-x, dz=nextZ-z;
      const length=Math.hypot(dx,dz),offset=distance;
      distance+=length;
      return {x,z,dx,dz,length,offset};
    });
    const scale=course.length/distance;
    function center(d){
      const offset=(((d/scale)%distance)+distance)%distance;
      let lo=0,hi=samples.length-1;
      while(lo<hi){
        const mid=Math.ceil((lo+hi)/2);
        if(samples[mid].offset<=offset)lo=mid;else hi=mid-1;
      }
      const s=samples[lo],t=(offset-s.offset)/s.length;
      return {x:(s.x+s.dx*t)*scale,z:(s.z+s.dz*t)*scale,heading:Math.atan2(s.dx,s.dz)};
    }
    return {
      ...course,
      at(d){
        const p=center(d),before=center(d-4),after=center(d+4);
        return {...p,y:elevation(course,d),k:roundAngle(after.heading-before.heading)/8};
      }
    };
  }

  function roadTrack(course){
    if(course.circuit)return circuit(course);
    let x=0,z=-90,heading=0;
    const start=-90, points=[];
    for(let d=start;d<course.length+720;d+=GAP){
      points.push({x,y:elevation(course,d),z,heading,k:curve(course,d)});
      heading+=curve(course,d+GAP*.5)*GAP;
      x+=Math.sin(heading)*GAP;z+=Math.cos(heading)*GAP;
    }
    return {...course,at(d){
      const n=clamp((d-start)/GAP,0,points.length-1.00001);
      const i=Math.floor(n),f=n-i,p=points[i],q=points[i+1];
      return {x:p.x+(q.x-p.x)*f,y:p.y+(q.y-p.y)*f,z:p.z+(q.z-p.z)*f,
        heading:p.heading+(q.heading-p.heading)*f,k:p.k+(q.k-p.k)*f};
    }};
  }

  const tracks=M.COURSES.map(roadTrack);
  const dragTracks=M.COURSES.map(course=>roadTrack({...course,circuit:null,name:course.name+' · Drag Strip',
    series:'Drag Race',length:402.336,width:6.4,turns:[],hills:[],surface:'Asphalt',scene:course.scene<3?0:course.scene,theme:'drag',drag:true}));

  function create(index,profiles,online=false,mode='sprint'){
    mode=online?findMode(mode).id:'sprint';
    const track=mode==='drag'?dragTracks[index]:tracks[index];
    const slots=online?2:5;
    const cars=Array.from({length:slots},(_,i)=>{
      const bot=!online&&i>0,model=bot?Math.min(M.MODELS.length-1,Math.max(0,index-(i%3===0?1:0))):profiles[i].model;
      const profile=bot?{model,color:paint[i-1],wear:0,setup:'balance',upgrades:[]}:profiles[i];
      return {id:i,bot,profile,stats:M.tune(profile,track),d:online?0:-Math.floor(i/2)*10,
        x:online?(i?1.8:-1.8):(i===0?-1.9:lanes[i-1]),v:0,vx:0,finish:0,heat:0,hit:0,yaw:0,
        steering:0,gear:1,rpm:0,shiftLag:0,shiftHeld:false,resetFor:0,resetHeld:false,impactX:0};
    });
    return {index,track,cars,online,mode,countdown:3,elapsed:0,done:false,acc:0,seq:0,last:-1};
  }

  function transmission(car,gas,shift,track,dt){
    const limit=car.stats.speed;
    const gears=[.32,.52,.70,.87,1.05];
    car.shiftLag=Math.max(0,car.shiftLag-dt);
    const cap=limit*gears[car.gear-1];
    car.rpm=clamp(.17+car.v/Math.max(1,cap)*.83+(gas&&car.v<3?.13:0),.16,1.10);
    if(track.drag?shift&&!car.shiftHeld:car.rpm>.95){
      if(car.gear<5){
        const perfect=car.rpm>=.83&&car.rpm<=1.035;
        car.shiftLag=track.drag?(perfect?.16:.53):.16;
        car.gear++;
      }
    }else if(!track.drag&&car.gear>1&&car.v<limit*gears[car.gear-2]*.74)car.gear--;
    car.shiftHeld=shift;
    return {cap:track.drag?cap:limit,torque:car.shiftLag>0?.30:track.drag&&car.rpm>1.035?.065:1};
  }

  function recoverCar(car,track){
    car.x=track.drag?(car.id?1.8:-1.8):0;
    car.yaw=0;car.steering=0;car.slip=0;car.vx=0;car.v=0;car.gear=1;car.resetFor=1.5;car.impactX=0;car.hit=0;
  }

  function drive(car,track,mask,dt){
    const stats=car.stats;
    const gas=Boolean(mask&FLAG.gas),brake=Boolean(mask&FLAG.brake),reset=Boolean(mask&FLAG.recover);
    const input=Number(Boolean(mask&FLAG.right))-Number(Boolean(mask&FLAG.left));
    if(reset&&!car.resetHeld&&car.resetFor<=0)recoverCar(car,track);
    car.resetHeld=reset;
    if(car.resetFor>0){car.resetFor=Math.max(0,car.resetFor-dt);return;}
    const road=track.at(car.d),edge=track.width-.77;
    const off=Math.abs(car.x)>edge, dirt=track.scene===2&&!track.drag;
    const transmissionState=transmission(car,gas,Boolean(mask&FLAG.shift),track,dt);
    const grip=stats.turn*(off?.53:dirt?.80:1);
    const wheelbase=M.MODELS[car.profile.model].size[1]*.638;
    const maxG=9.4*grip*(brake?.90:1);
    const physical=Math.atan(wheelbase*maxG/Math.max(18,car.v*car.v));
    const lock=clamp(physical*1.72,.016,.43);
    const preferred=input*lock;
    const reversing=input&&Math.sign(car.steering)!==input;
    const response=input?(reversing?13:8.4-clamp(car.v/28,0,1)*2):12;
    car.steering+=(preferred-car.steering)*(1-Math.exp(-dt*response));
    const requested=car.v*Math.tan(car.steering)/wheelbase;
    const yawLimit=maxG/Math.max(5,car.v);
    const yawRate=clamp(requested,-yawLimit,yawLimit);
    const slide=car.v*Math.abs(requested);
    const scrub=Math.max(0,slide-maxG)*.15;
    const speedLimit=transmissionState.cap*(off?.62:1)*(1-Math.max(0,car.heat-.63)*.23);
    const drag=.65+car.v*.018+car.v*car.v*.00015;
    const engine=gas?stats.power*stats.traction*transmissionState.torque*(1-Math.min(.93,(car.v/Math.max(1,speedLimit))**3)):0;
    car.v=clamp(car.v+(engine-drag-scrub-(brake?stats.brake:0)-(off?4.7:0))*dt,0,speedLimit+10);
    const targetSlip=clamp((slide-maxG)*.005,0,dirt?.16:.085)*Math.sign(car.steering);
    car.slip=(car.slip||0)+(targetSlip-(car.slip||0))*(1-Math.exp(-dt*(dirt?5.5:9)));
    const direction=car.yaw-car.slip;
    const forward=car.v*Math.cos(direction);
    const lateral=car.v*Math.sin(direction)+car.impactX;
    const stepD=forward*dt/clamp(1-road.k*car.x,.56,1.54);
    car.d=Math.max(-36,car.d+stepD);
    car.yaw=roundAngle(car.yaw+yawRate*dt-roundAngle(track.at(car.d).heading-road.heading));
    if(!input&&Math.abs(car.yaw)<.20)car.yaw*=Math.exp(-dt*.28);
    car.vx=lateral;
    car.x+=lateral*dt;
    car.impactX*=Math.exp(-dt*5.2);
    car.heat=clamp(car.heat+(gas&&car.v>speedLimit*.72?.043:-.115)*dt*(stats.fluids?.45:1),0,1);
  }

  function botDrive(car,race,dt){
    const {track,elapsed:clock,cars}=race;
    const curve=Math.max(...[10,30,55].map(d=>Math.abs(track.at(car.d+d).k)));
    const disadvantage=[0,-1.7,-.4,1.2,2.5][car.id];
    let desired=Math.min(track.pace+disadvantage+Math.sin(car.d/135+car.id)*1.8,Math.sqrt((7.2+car.id*.21)/Math.max(.0005,curve)));
    let target=lanes[car.id-1]+Math.sin(car.d/76+car.id)*.49+Math.sin(clock*.41+car.id)*.36;
    const lead=cars.find(other=>other!==car&&!other.finish&&other.d>car.d&&other.d<car.d+5+car.v*.27&&
      Math.abs(other.x-target)<1.9&&other.v+1<car.v);
    if(lead){
      const pass=clamp(lead.x+(lead.x<=0?2.45:-2.45),-track.width+1.25,track.width-1.25);
      if(!cars.some(other=>other!==car&&Math.abs(other.d-car.d)<6&&Math.abs(other.x-pass)<1.9))target=pass;
      if(Math.abs(car.x-lead.x)<1.85)desired=Math.min(desired,lead.v+Math.max(0,lead.d-car.d-4.9)*.95);
    }
    car.v+=clamp(desired-car.v,-15*dt,(7.3+car.id*.4)*dt);
    car.vx=clamp((target-car.x)*1.25,-2.7,2.7)*clamp(car.v/6,0,1)+car.impactX;
    car.x+=car.vx*dt;
    const heading=Math.atan2(car.vx,Math.max(2,car.v));
    const steering=Math.atan(track.at(car.d+car.v*.14).k*M.MODELS[car.profile.model].size[1]*.638)+(heading-car.yaw)*1.6;
    car.steering+=(clamp(steering,-.30,.30)-car.steering)*Math.min(1,dt*7);
    car.yaw+=roundAngle(heading-car.yaw)*Math.min(1,dt*6.8);
    car.d+=car.v*Math.cos(car.yaw)*dt;
    car.impactX*=Math.exp(-dt*4.8);
  }

  function footprint(car){
    const [width,length]=bodySizes[car.profile.model],s=Math.sin(car.yaw),c=Math.cos(car.yaw);
    return {width,length,s,c};
  }

  function keepInside(car,track){
    const side=Math.sign(car.x);
    const {width,length,s,c}=footprint(car);
    const limit=barrier(track,car.d,side)-width*Math.abs(c)-length*Math.abs(s);
    if(Math.abs(car.x)<=limit)return;
    car.x=side*limit;
    const impact=car.vx*side;
    if(impact<=.5)return;
    car.v=Math.max(0,car.v-impact*.54);
    car.impactX=clamp(car.impactX-impact*side*.68,-8,8);
    car.yaw*=.77;
    if(impact>1.3)car.hit=Math.max(car.hit,clamp(.19+impact*.009,.2,.44));
  }

  function contact(a,b){
    const x=b.x-a.x,d=b.d-a.d;
    if(a.finish||b.finish||a.resetFor||b.resetFor||Math.abs(x)>5||Math.abs(d)>5)return;
    const u=footprint(a),v=footprint(b);
    const radius=(body,nx,nd)=>body.width*Math.abs(nx*body.c-nd*body.s)+body.length*Math.abs(nx*body.s+nd*body.c);
    let depth=Infinity,nx=0,nd=0;
    for(const [px,pd] of [[u.c,-u.s],[u.s,u.c],[v.c,-v.s],[v.s,v.c]]){
      const gap=x*px+d*pd;
      const overlap=radius(u,px,pd)+radius(v,px,pd)-Math.abs(gap);
      if(overlap<=0)return;
      if(overlap<depth){depth=overlap;nx=px*(Math.sign(gap)||1);nd=pd*(Math.sign(gap)||1);}
    }
    const correction=(depth+.012)*.5;
    a.x-=nx*correction;b.x+=nx*correction;
    a.d=Math.max(-36,a.d-nd*correction);b.d=Math.max(-36,b.d+nd*correction);
    const closing=(a.vx-b.vx)*nx+(a.v*u.c-b.v*v.c)*nd;
    if(closing<=.2)return;
    const impulse=Math.min(closing*.54,20);
    a.v=clamp(a.v-impulse*nd*u.c,0,a.stats.speed+10);
    b.v=clamp(b.v+impulse*nd*v.c,0,b.stats.speed+10);
    a.impactX=clamp(a.impactX-nx*impulse,-9,9);
    b.impactX=clamp(b.impactX+nx*impulse,-9,9);
    for(const [car,side] of [[a,-1],[b,1]]){
      car.yaw=roundAngle(car.yaw+nx*side*Math.min(.10,impulse*.014));
      car.v*=1-Math.min(.095,closing*.009);
      if(closing>1.25)car.hit=Math.max(car.hit,clamp(.18+closing*.014,.20,.50));
    }
  }

  function step(race,dt,masks){
    if(race.done)return;
    race.acc+=clamp(dt,0,.2);
    while(race.acc>=STEP&&!race.done){
      race.acc-=STEP;
      if(race.countdown>0){race.countdown=Math.max(0,race.countdown-STEP);continue;}
      race.elapsed+=STEP;
      for(const car of race.cars){
        if(car.finish)continue;
        car.hit=Math.max(0,car.hit-STEP);
        if(car.bot)botDrive(car,race,STEP);
        else drive(car,race.track,inputMask(masks[car.id]),STEP);
      }
      if(race.mode!=='time')for(let i=0;i<race.cars.length;i++)for(let j=i+1;j<race.cars.length;j++){
        contact(race.cars[i],race.cars[j]);
      }
      for(const car of race.cars){
        if(car.finish)continue;
        keepInside(car,race.track);
        if(car.d>=race.track.length){
          car.d=race.track.length;car.finish=race.elapsed;
        }
      }
      race.done=race.online ? race.cars.every(c=>c.finish)||race.elapsed>=320 :
        Boolean(race.cars[0].finish)||race.elapsed>=320;
    }
  }

  function order(race){
    return [...race.cars].sort((a,b)=>(a.finish||Infinity)-(b.finish||Infinity)||b.d-a.d||a.id-b.id);
  }
  function verdict(race,seat){
    const car=race.cars[seat];
    return car?.finish?{place:order(race).indexOf(car)+1,time:car.finish}:null;
  }
  function frame(race){
    return {seq:race.seq++,countdown:Math.round(race.countdown*100),elapsed:Math.round(race.elapsed*100),
      done:race.done,cars:race.cars.map(car=>values.map(key=>Math.round(car[key]*100)/100))};
  }
  function receive(race,data){
    if(!data||!Number.isSafeInteger(data.seq)||data.seq<=race.last||typeof data.done!=='boolean'
      ||!Number.isInteger(data.countdown)||data.countdown<0||data.countdown>301
      ||!Number.isInteger(data.elapsed)||data.elapsed<0||data.elapsed>32002
      ||!Array.isArray(data.cars)||data.cars.length!==2
      ||data.cars.some(row=>!Array.isArray(row)||row.length!==values.length||row.some(n=>!Number.isFinite(n)||Math.abs(n)>race.track.length+10)))return false;
    if(data.cars.some(row=>row[0]<-38||Math.abs(row[1])>barrier(race.track,row[0],Math.sign(row[1]))+.08||row[2]<0||row[2]>120||row[4]<0||row[4]>320||row[5]<0||row[5]>1
      ||Math.abs(row[7])>3.16||row[9]<1||row[9]>5||row[10]<0||row[10]>1.1))return false;
    race.last=data.seq;race.countdown=data.countdown/100;race.elapsed=data.elapsed/100;race.done=data.done;
    race.cars.forEach((car,i)=>values.forEach((key,j)=>{car[key]=data.cars[i][j];}));
    return true;
  }
  const mapCache=new WeakMap();
  function courseMap(track){
    if(mapCache.has(track))return mapCache.get(track);
    const points=Array.from({length:161},(_,i)=>track.at(track.length*i/160));
    const xs=points.map(p=>p.x),zs=points.map(p=>p.z),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
    const scale=76/Math.max(1,maxX-minX,maxZ-minZ);
    const cx=(minX+maxX)/2,cz=(minZ+maxZ)/2;
    const project=p=>[46+(p.x-cx)*scale,46-(p.z-cz)*scale];
    const result={points:points.map(project),at:d=>project(track.at(clamp(d,0,track.length)))};
    mapCache.set(track,result);return result;
  }
  root.GarageRepublicRace={FLAG,MODES,VERSION,findMode,tracks,dragTracks,roundAngle,barrier,create,step,order,verdict,frame,receive,courseMap};
})(globalThis);
