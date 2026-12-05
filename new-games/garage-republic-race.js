(function (root) {
  'use strict';
  const M = root.GarageRepublicModel;
  const clamp = M.clamp;
  const STEP = 1/100;
  const GAP = 4;
  const FLAG = {left:1,right:2,gas:4,brake:8};
  const paint = [3,2,6,5];
  const silos = [-2.7,1.9,-1.7,2.4];
  const values = ['d','x','v','vx','finish','heat','hit'];

  function curve(course,d) {
    return course.turns.reduce((sum,[from,len,k])=>
      sum+(d>from&&d<from+len?Math.sin((d-from)/len*Math.PI)**1.4*k:0),0);
  }
  function elevation(course,d) {
    return course.hills.reduce((sum,[from,len,h])=>
      sum+(d>from&&d<from+len?Math.sin((d-from)/len*Math.PI)**2*h:0),0);
  }

  function build(course) {
    const start=-80,end=course.length+620;
    let x=0,z=start,heading=0;
    const points=[];
    for(let d=start;d<=end+GAP;d+=GAP) {
      points.push({x,y:elevation(course,d),z,heading,k:curve(course,d)});
      heading+=curve(course,d+GAP*.5)*GAP;
      x+=Math.sin(heading)*GAP;
      z+=Math.cos(heading)*GAP;
    }
    function at(d) {
      const n=clamp((d-start)/GAP,0,points.length-1.00001);
      const i=Math.floor(n),f=n-i,p=points[i],q=points[i+1];
      return {x:p.x+(q.x-p.x)*f,y:p.y+(q.y-p.y)*f,z:p.z+(q.z-p.z)*f,
        heading:p.heading+(q.heading-p.heading)*f,k:p.k+(q.k-p.k)*f};
    }
    return {...course,at};
  }
  const tracks=M.COURSES.map(build);

  function create(index,profiles,online=false) {
    const track=tracks[index];
    const slots=online?2:5;
    const cars=Array.from({length:slots},(_,i)=>{
      const bot=!online&&i>0;
      const model=bot?Math.max(0,index-(i%3===0?1:0)):profiles[i].model;
      const profile=bot?{model,color:paint[i-1],wear:0,setup:'balance',upgrades:[]}:profiles[i];
      return {id:i,bot,profile,stats:M.tune(profile,track),d:online?0:-Math.floor(i/2)*10,
        x:online?(i?1.38:-1.38):(i===0?-1.35:silos[i-1]),v:0,vx:0,finish:0,heat:0,hit:0};
    });
    return {index,track,cars,online,countdown:3,elapsed:0,done:false,acc:0,seq:0,last:-1};
  }

  function drive(car,track,mask,dt) {
    const stats=car.stats;
    const gas=Boolean(mask&FLAG.gas), brake=Boolean(mask&FLAG.brake);
    const steer=Number(!!(mask&FLAG.right))-Number(!!(mask&FLAG.left));
    const k=track.at(car.d+4).k;
    const edge=track.width-.9;
    const off=Math.abs(car.x)>edge;
    const load=Math.abs(k)*car.v*car.v;
    const speedLimit=stats.speed*(off?.61:1)*(1-Math.max(0,car.heat-.63)*.23);
    const drag=.65+car.v*.018+car.v*car.v*.00015;
    const engine=gas?stats.power*stats.traction*(1-Math.min(.83,(car.v/Math.max(1,speedLimit))**3)):0;
    const grip=stats.turn*(off?.55:1);
    const drift=k*car.v*car.v*.44/grip;
    const target=steer*clamp(car.v*.23,0,10.5)*grip-drift;
    car.vx+=(target-car.vx)*Math.min(1,dt*4.6*grip);
    const scrub=Math.max(0,load-12*grip)*.24+Math.abs(car.vx)*.125+(off?3.7:0);
    car.v=clamp(car.v+(engine-drag-scrub-(brake?stats.brake:0))*dt,0,speedLimit+9);
    car.x+=car.vx*dt;
    car.hit=Math.max(0,car.hit-dt);
    if(Math.abs(car.x)>track.width+1.35){
      car.x=Math.sign(car.x)*(track.width+1.35);
      if(Math.abs(car.vx)>1.8) {
        car.v=Math.max(0,car.v-Math.abs(car.vx)*.42);
        car.hit=.21;
      }
      car.vx*=.2;
    }
    car.heat=clamp(car.heat+(gas&&car.v>speedLimit*.72?.043:-.115)*dt*(stats.fluids?.45:1),0,1);
    car.d+=car.v*dt*Math.max(.84,1-Math.abs(car.vx)*.012);
  }

  function botDrive(car,track,clock,dt) {
    const turn=Math.abs(track.at(car.d+35).k);
    const disadvantage=[0,-1.7,-.4,1.2,2.5][car.id];
    const desired=track.pace+disadvantage+Math.sin(car.d/135+car.id)*2.1-turn*1000;
    const target=silos[car.id-1]+Math.sin(car.d/76+car.id)*.55+Math.sin(clock*.41+car.id)*.46;
    car.v+=clamp(desired-car.v,-15*dt,(7.3+car.id*.4)*dt);
    car.vx=(target-car.x)*1.3;
    car.x+=car.vx*dt;
    car.d+=car.v*dt;
  }

  function step(race,dt,masks) {
    if(race.done)return;
    race.acc+=clamp(dt,0,.2);
    while(race.acc>=STEP&&!race.done){
      race.acc-=STEP;
      if(race.countdown>0){
        race.countdown=Math.max(0,race.countdown-STEP);
        continue;
      }
      race.elapsed+=STEP;
      for(const car of race.cars){
        if(car.finish)continue;
        if(car.bot)botDrive(car,race.track,race.elapsed,STEP);
        else drive(car,race.track,masks[car.id]||0,STEP);
        if(car.d>=race.track.length){
          car.d=race.track.length;
          car.finish=race.elapsed;
        }
      }
      for(let i=0;i<race.cars.length;i++)for(let j=i+1;j<race.cars.length;j++){
        const a=race.cars[i],b=race.cars[j];
        if(a.finish||b.finish||Math.abs(a.d-b.d)>2.5||Math.abs(a.x-b.x)>1.22)continue;
        const sign=Math.sign(a.x-b.x)||1;
        if(!a.bot){a.x+=sign*.028;a.v=Math.max(0,a.v-.047);}
        if(!b.bot){b.x-=sign*.028;b.v=Math.max(0,b.v-.047);}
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
  function receive(race,data) {
    if(!data||!Number.isSafeInteger(data.seq)||data.seq<=race.last||typeof data.done!=='boolean'
      ||!Number.isInteger(data.countdown)||data.countdown<0||data.countdown>301
      ||!Number.isInteger(data.elapsed)||data.elapsed<0||data.elapsed>32002
      ||!Array.isArray(data.cars)||data.cars.length!==2
      ||data.cars.some(row=>!Array.isArray(row)||row.length!==values.length||row.some(n=>!Number.isFinite(n)||Math.abs(n)>race.track.length+10)))return false;
    if(data.cars.some(row=>row[0]<-25||Math.abs(row[1])>race.track.width+2||row[2]<0||row[2]>100||row[4]<0||row[4]>320||row[5]<0||row[5]>1))return false;
    race.last=data.seq;race.countdown=data.countdown/100;race.elapsed=data.elapsed/100;race.done=data.done;
    race.cars.forEach((car,i)=>values.forEach((key,j)=>{car[key]=data.cars[i][j];}));
    return true;
  }
  root.GarageRepublicRace={FLAG,tracks,create,step,order,verdict,frame,receive};
})(globalThis);
