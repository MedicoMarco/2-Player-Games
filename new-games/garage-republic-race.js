(function (root) {
  'use strict';
  const M=root.GarageRepublicModel;
  const {clamp}=M;
  const STEP=1/120, GAP=3;
  const TAU=Math.PI*2;
  const mixYaw=(a,b,t)=>a+(b-a)*t;
  const FLAG={left:1,right:2,gas:4,brake:8,shift:16,recover:32};
  const MODES=[{id:'sprint',name:'Streckenduell',value:3},{id:'drag',name:'Drag Race · ¼ Meile',value:5},{id:'time',name:'Zeitduell',value:7}];
  const findMode=id=>MODES.find(mode=>mode.id===id)??MODES[0];
  const inputMask=value=>Number.isInteger(value)&&value>=0&&value<=63?value:0;
  const roundAngle=angle=>((angle+Math.PI)%TAU+TAU)%TAU-Math.PI;
  const paint=[3,2,6,5], lanes=[1.9,-1.9,1.9,-1.9];
  const values=['d','x','v','vx','finish','heat','hit','yaw','steering','gear','rpm','shiftLag','resetFor','slip','roll','pitch','load'];
  const VERSION=15;
  const bodySizes=M.MODELS.map(({size:[width,length]})=>[width*.49,length*.49]);

  const widthAt=(track,d)=>track.widthAt?track.widthAt(d):track.width;
  const lapD=(track,d)=>((d%track.length)+track.length)%track.length;
  const smoothstep=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
  function gpEdge(track,d,side){
    const t=lapD(track,d),sgn=side<0?-1:1,w=track.nordschleifeDevelopment?track.widthAt(d,sgn):widthAt(track,d);
    if(track.nordschleifeDevelopment&&track.collisionAt){
      const limit=track.collisionAt(d,sgn).distance,kerb=Math.min(track.kerbAt?.(d,sgn)||0,Math.max(0,limit-w));
      // Registered shoulder bins cover the first three metres outside the
      // race surface. Only a continuous classified paved strip extends the
      // margin; don't turn isolated paved objects into broad asphalt runoff.
      let paved=0,classified=false;
      for(let i=0;i<6;i++){
        const material=track.shoulderMaterialAt?.(d,sgn*(w+(i+.5)*.5));
        if(material==='runoff'){paved=(i+1)*.5;classified=true;}
        else{if(material==='grass')classified=true;break;}
      }
      const asphalt=Math.min(w+Math.max(kerb,classified?paved:.7),limit);
      return {road:w,kerb,asphalt,gravel:asphalt,grass:limit,barrier:limit,pit:0};
    }
    let asphalt=.7,gravel=0,grass=3.0,kerb=0;
    for(const [from,to,s,a,g,v,k] of track.runoffZones||[]){
      if(s!==sgn||t<from-22||t>to+22)continue;
      const weight=smoothstep(Math.min((t-from+22)/34,(to+22-t)/34));
      asphalt=Math.max(asphalt,.7+(a-.7)*weight);
      gravel=Math.max(gravel,g*weight);
      grass=Math.max(grass,3+(v-3)*weight);
      kerb=Math.max(kerb,k*weight);
    }
    const pit=track.pit,main=pit&&sgn===pit.side&&(t>=pit.start||t<=pit.end);
    if(main){
      const blend=Math.min(t>=pit.start?smoothstep((t-pit.start)/36):1,t<=pit.end?smoothstep((pit.end-t)/36):1);
      const wall=w+1.15;
      // The race lane has a physical wall while the separate pit lane is scenery.
      const barrier=w+3.7+(1.15-3.7)*blend;
      return {road:w,kerb:0,asphalt:w+.7,gravel:w+.7,grass:w+3.7,barrier,pit:blend,pitInner:barrier+.65,pitOuter:barrier+.65+pit.width*blend};
    }
    const paved=Math.max(asphalt,kerb+.18);
    return {road:w,kerb,asphalt:w+paved,gravel:w+paved+gravel,grass:w+paved+gravel+grass,barrier:w+paved+gravel+grass,pit:0};
  }
  function surfaceAt(track,d,x){
    if(!track.geoReference||track.drag)return Math.abs(x)>widthAt(track,d)-.77?'grass':track.scene===2?'dirt':'road';
    const e=gpEdge(track,d,Math.sign(x)),a=Math.abs(x);
    if(a<=e.road)return 'road';
    if(track.nordschleifeDevelopment&&a<=e.road+e.kerb)return 'kerb';
    const classified=track.nordschleifeDevelopment?track.shoulderMaterialAt?.(d,x):null;
    if(classified)return classified;
    return a<=e.road+e.kerb?'kerb':a<=e.asphalt?'runoff':a<=e.gravel?'gravel':'grass';
  }
  function barrier(track,d,side){
    if(track.geoReference&&!track.drag)return gpEdge(track,d,side).barrier;
    if(track.drag)return track.width+(side>0&&track.scene>=3&&(d<220||d>track.length-240)?4.18:.94);
    // Leave room for the visible shoulder, gravel or sand before the
    // actual barrier. Do not let the coastline turn into a drivable sea.
    if(track.scene===2)return track.width+(track.theme==='desert'?6.5:5);
    if(track.theme==='coast'&&side>0)return track.width+2.6;
    return track.width+(side>0&&track.scene>=3&&(d<220||d>track.length-240)?4.18:3.4);
  }

  function curve(course,d){
    return course.turns.reduce((sum,[from,len,k])=>sum+(d>from&&d<from+len?Math.sin((d-from)/len*Math.PI)**1.35*k:0),0);
  }
  function profileValue(rows,length,d){
    const t=((d%length)+length)%length;
    let i=0;while(i<rows.length-2&&rows[i+1][0]<t)i++;
    const [a,y]=rows[i],[b,z]=rows[i+1],f=clamp((t-a)/(b-a),0,1);
    // Smooth interpolation with continuous first derivatives at all anchors.
    return y+(z-y)*f*f*(3-2*f);
  }
  // Periodic monotone cubic Hermite elevation profile. Unlike the older
  // smoothstep interpolation, it does not force zero grade at every sample.
  // Nonuniform point spacing is supported; true peaks/troughs remain exact.
  const elevationCache=new WeakMap();
  function makeElevationProfile(rows,length){
    if(!Array.isArray(rows)||rows.length<4||rows[0][0]!==0||rows.at(-1)[0]!==length||
      rows.at(-1)[1]!==rows[0][1]||rows.some((r,i)=>!Array.isArray(r)||r.length!==2||
      !r.every(Number.isFinite)||(i>0&&r[0]<=rows[i-1][0])))throw Error('Invalid closed elevation profile');
    const count=rows.length-1,span=[],secant=[],slope=[];
    for(let i=0;i<count;i++){
      span.push(rows[i+1][0]-rows[i][0]);
      secant.push((rows[i+1][1]-rows[i][1])/span[i]);
    }
    for(let i=0;i<count;i++){
      const j=(i+count-1)%count,a=secant[j],b=secant[i];
      if(a*b<=0){slope.push(0);continue;}
      const w1=2*span[i]+span[j],w2=span[i]+2*span[j];
      slope.push((w1+w2)/(w1/a+w2/b));
    }
    slope.push(slope[0]);
    const segments=span.map((h,i)=>{
      const y=rows[i][1],delta=rows[i+1][1]-y,a=slope[i]*h,b=slope[i+1]*h;
      return {d:rows[i][0],h,y,a,b:3*delta-2*a-b,c:-2*delta+a+b};
    });
    function sample(d){
      const offset=((d%length)+length)%length;
      let lo=0,hi=count-1;
      while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(segments[mid].d<=offset)lo=mid;else hi=mid-1;}
      const s=segments[lo],u=(offset-s.d)/s.h;
      return {y:s.y+u*(s.a+u*(s.b+u*s.c)),grade:(s.a+u*(2*s.b+3*u*s.c))/s.h};
    }
    return {sample,at:d=>sample(d).y,gradeAt:d=>sample(d).grade};
  }
  function elevation(course,d){
    if(course.elevationProfile){
      if(!elevationCache.has(course))elevationCache.set(course,makeElevationProfile(course.elevationProfile,course.length));
      return elevationCache.get(course).at(d);
    }
    const t=course.circuit?((d%course.length)+course.length)%course.length:d;
    return course.hills.reduce((sum,[from,len,h])=>sum+(t>from&&t<from+len?Math.sin((t-from)/len*Math.PI)**2*h:0),0);
  }
  function point(a,b,c,d,t){
    return b.map((n,i)=>.5*(2*n+(c[i]-a[i])*t+(2*a[i]-5*n+4*c[i]-d[i])*t*t+(3*n-a[i]-3*c[i]+d[i])*t*t*t));
  }

  function geographicCircuit(course){
    const corners=course.circuit,count=corners.length,p=[];
    const at=i=>corners[(i%count+count)%count];
    // Tangents weighted by neighbouring chord lengths. Long straights remain
    // straight; the 100+ actual GPS vertices constrain the entire lap.
    const tangent=i=>{const a=at(i-1),b=at(i),c=at(i+1),ab=Math.hypot(b[0]-a[0],b[1]-a[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]);
      const x=(b[0]-a[0])/ab+(c[0]-b[0])/bc,z=(b[1]-a[1])/ab+(c[1]-b[1])/bc,l=Math.hypot(x,z)||1;return [x/l,z/l];};
    for(let i=0;i<count;i++){
      const a=at(i),b=at(i+1),dist=Math.hypot(b[0]-a[0],b[1]-a[1]),v=tangent(i),w=tangent(i+1),steps=Math.max(4,Math.ceil(dist/1.5));
      // Limit handle lengths near tight corners to avoid spline overshoot.
      const l0=Math.min(dist,Math.hypot(a[0]-at(i-1)[0],a[1]-at(i-1)[1])*2.5),l1=Math.min(dist,Math.hypot(b[0]-at(i+2)[0],b[1]-at(i+2)[1])*2.5);
      for(let j=0;j<steps;j++){const t=j/steps,t2=t*t,t3=t2*t;p.push(a.map((x,k)=>(2*t3-3*t2+1)*x+(t3-2*t2+t)*v[k]*l0+(-2*t3+3*t2)*b[k]+(t3-t2)*w[k]*l1));}
    }
    let distance=0;
    const samples=p.map(([x,z],i)=>{const [nx,nz]=p[(i+1)%p.length],dx=nx-x,dz=nz-z,length=Math.hypot(dx,dz),offset=distance;distance+=length;return {x,z,dx,dz,length,offset};});
    const scale=course.length/distance;
    // An exact bucket index narrows the binary search to a handful of
    // adjacent vertices; interpolation and arithmetic remain unchanged.
    const bucketSize=8,buckets=new Uint32Array(Math.ceil(distance/bucketSize)+1);
    for(let i=0,j=0;i<buckets.length;i++){while(j+1<samples.length&&samples[j+1].offset<=i*bucketSize)j++;buckets[i]=j;}
    function center(d){const offset=(((d/scale)%distance)+distance)%distance,bucket=Math.floor(offset/bucketSize);
      let lo=buckets[bucket],hi=Math.min(samples.length-1,buckets[bucket+1]);
      while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(samples[mid].offset<=offset)lo=mid;else hi=mid-1;}
      const s=samples[lo],f=(offset-s.offset)/s.length;return {x:(s.x+s.dx*f)*scale,z:(s.z+s.dz*f)*scale};}
    function heading(d){const a=center(d-2.5),b=center(d+2.5);return Math.atan2(b.x-a.x,b.z-a.z);}
    const curvatureAt=d=>roundAngle(heading(d+5)-heading(d-5))/10;
    const vertical=makeElevationProfile(course.elevationProfile,course.length);
    return {...course,sourceLength:distance,sampleCount:samples.length,widthAt:d=>profileValue(course.widthProfile,course.length,d),
      heightAt:vertical.at,gradeAt:vertical.gradeAt,curvatureAt,
      at(d){const pos=center(d);return {...pos,heading:heading(d),y:vertical.at(d),k:curvatureAt(d)};}};
  }
  function circuit(course){
    if(course.geoReference){
      const track=geographicCircuit(course);
      if(!course.fictionalGP)return track;
      // Find separated significant curvature peaks along the authored route.
      // Use the outside of each corner for the gravel trap and brake boards.
      const peaks=[];
      for(let d=50;d<track.length-50;d+=8){
        const k=track.at(d).k;
        if(Math.abs(k)<.0045||[-24,-16,-8,8,16,24].some(x=>Math.abs(track.at(d+x).k)>Math.abs(k)))continue;
        if(peaks.length&&d-peaks.at(-1).d<95){
          if(Math.abs(k)>Math.abs(peaks.at(-1).k))peaks[peaks.length-1]={d,k};
        }else peaks.push({d,k});
      }
      track.cornerMarkers=peaks.map(({d,k},i)=>({d,n:i+1,name:(k>0?'Rechts':'Links')+'kurve '+(i+1)}));
      track.runoffZones=peaks.flatMap(({d,k})=>{
        const out=k>0?-1:1,from=Math.max(0,d-82),to=Math.min(track.length,d+76);
        return [[from,to,out,5.4,Math.min(18,8+Math.abs(k)*230),4,.85],[from,to,-out,1.9,0,3,.8]];
      });
      return track;
    }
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
  const dragTracks=M.COURSES.map(course=>roadTrack({...course,circuit:null,geoReference:false,fictionalGP:false,elevationProfile:null,widthProfile:null,cornerMarkers:null,runoffZones:null,pit:null,name:course.name+' · Drag Strip',
    series:'Drag Race',length:402.336,width:6.4,turns:[],hills:[],surface:'Asphalt',scene:course.scene<3?0:course.scene,theme:'drag',drag:true}));

  // Fixed, course-specific opposition. No rubber-banding against the
  // player's position, cash, progress or installed upgrades.
  const BOT_GRID=[
    null,
    {models:[0,1,5,1],parts:['tires','engine'],pace:36,corner:.81},
    {models:[1,2,2,2],parts:['tires','chassis','diff'],pace:40,corner:.81},
    {models:[3,6,3,7],parts:['tires','chassis','engine'],pace:49,corner:.83},
    {models:[3,4,7,8],parts:['tires','chassis','engine','brakes'],pace:54,corner:.84},
    {models:[7,10,6,8],parts:['tires','chassis','engine','brakes'],pace:63,corner:.90},
    {models:[2,9,2,9],parts:['tires','chassis','diff','engine','brakes','weight'],pace:46,corner:.88},
    {models:[8,10,7,11],parts:['tires','chassis','aero','engine','turbo','brakes','diff'],pace:65,corner:.91},
    {models:[8,11,10,11],parts:['tires','chassis','aero','engine','turbo','brakes','diff','weight'],pace:47,corner:.85},
    {models:[11,8,10,11],parts:['tires','chassis','aero','engine','turbo','brakes','diff','weight'],pace:49,corner:.86},
    {models:[11,8,11,11],parts:['tires','chassis','aero','engine','turbo','brakes','diff','weight','gearbox'],pace:50,corner:.87}
  ];
  function create(index,profiles,online=false,mode='sprint'){
    mode=online?findMode(mode).id:'sprint';
    const track=mode==='drag'?dragTracks[index]:tracks[index];
    const slots=online?2:5;
    const cars=Array.from({length:slots},(_,i)=>{
      const bot=!online&&i>0,grid=BOT_GRID[index],model=bot?(grid?grid.models[i-1]:Math.min(M.MODELS.length-1,Math.max(0,index-(i%3===0?1:0)))):profiles[i].model;
      const profile=bot?{model,color:paint[i-1],wear:0,setup:grid?'grip':'balance',
        upgrades:grid?grid.parts.slice(0,grid.parts.length-(i===1?2:i===3?1:0)):[]}:profiles[i];
      return {id:i,bot,profile,stats:M.tune(profile,track),d:online?0:-Math.floor(i/2)*10,
        x:online?(i?1.8:-1.8):(i===0?-1.9:lanes[i-1]),v:0,vx:0,finish:0,heat:0,hit:0,yaw:0,
        steering:0,gear:1,rpm:0,shiftLag:0,shiftHeld:false,resetFor:0,resetHeld:false,impactX:0,slip:0,roll:0,pitch:0,load:0};
    });
    return {index,track,cars,online,mode,countdown:3,elapsed:0,done:false,acc:0,seq:0,last:-1};
  }

  // Explicit opt-in; not part of career, saves, online matching or published
  // course IDs. The development viewer can exercise the existing physics.
  function createDevelopmentRace(track,profile,opponents=false,career=false){
    if(!track?.nordschleifeDevelopment||typeof track.roadAt!=='function'||!Number.isFinite(track.length)||track.length<=0)throw Error('Development track required');
    const spec=M.validSpec(profile);if(!spec)throw Error('Invalid development vehicle');
    const race=create(8,[spec],false);
    race.track=track;
    if(career)opponents=true;
    if(!opponents)race.cars=race.cars.slice(0,1);
    const player=race.cars[0];
    player.stats=M.tune(spec,track);player.d=0;player.x=0;
    if(opponents){
      // Stagger the five cars on the actual candidate road, even when the
      // start area is narrower than the usual GP grid. No career payouts.
      for(let i=1;i<race.cars.length;i++){
        const car=race.cars[i];
        const rival=career?{model:[11,12,11,13][i-1],color:(spec.color+i)%M.COLORS.length,wear:0,setup:'grip',upgrades:Object.keys(M.UPGRADES).filter(k=>i!==1||k!=='gearbox')}:null;
        car.profile=rival||{...spec,color:(spec.color+i)%M.COLORS.length,upgrades:[...spec.upgrades]};
        car.stats=M.tune(car.profile,track);
        car.d=-i*8;
        const margin=M.MODELS[car.profile.model].size[0]/2+.2;
        car.x=clamp(i%2?1.5:-1.5,-track.widthAt(car.d,-1)+margin,track.widthAt(car.d,1)-margin);
      }
    }
    race.development=true;race.nordschleifeCareer=career;
    return race;
  }

  // Network-ready simulation only. The lobby must negotiate the identical
  // development package before launching either client.
  function createNordschleifeDuel(track,profiles,mode='sprint'){
    if(!track?.nordschleifeDevelopment||typeof track.roadAt!=='function'||!Number.isFinite(track.length)||track.length<20000||track.length>21500)throw Error('Nordschleife development track required');
    if(!Array.isArray(profiles)||profiles.length!==2)throw Error('Two vehicle profiles required');
    const cars=profiles.map(p=>M.validSpec(p));
    if(cars.some(p=>!p))throw Error('Invalid duel vehicle');
    if(!['sprint','time'].includes(mode))throw Error('Unsupported duel mode');
    const race=create(8,cars,true,mode);
    race.track=track;race.development=true;
    for(const car of race.cars){
      car.stats=M.tune(car.profile,track);
      const margin=M.MODELS[car.profile.model].size[0]/2+.2;
      car.d=0;
      car.x=clamp(car.id?1.8:-1.8,-track.widthAt(0,-1)+margin,track.widthAt(0,1)-margin);
    }
    return race;
  }

  function transmission(car,gas,shift,track,dt){
    const limit=car.stats.speed,p=car.stats.physics,gears=p.gears;
    car.shiftLag=Math.max(0,car.shiftLag-dt);
    const cap=limit*gears[car.gear-1];
    car.rpm=clamp(.17+car.v/Math.max(1,cap)*.83+(gas&&car.v<3?.13:0),.16,1.10);
    if(track.drag?shift&&!car.shiftHeld:car.rpm>.95&&car.shiftLag===0){
      if(car.gear<gears.length){
        const perfect=car.rpm>=.83&&car.rpm<=1.035;
        car.shiftLag=track.drag?(perfect?p.shift:p.shift+.37):p.shift;
        car.gear++;
      }
    }else if(!track.drag&&car.gear>1&&car.shiftLag===0&&car.v<limit*gears[car.gear-2]*.74)car.gear--;
    car.shiftHeld=shift;
    // Broad torque curves preserve the accessible handling while distinguishing engines.
    const curve=.93+.13*Math.exp(-(((car.rpm-p.peak)/.40)**2));
    const ratio=clamp((.36/gears[car.gear-1])**.10,.91,1.08);
    return {cap:track.drag?cap:limit,torque:(car.shiftLag>0?.30:track.drag&&car.rpm>1.035?.065:1)*curve*ratio*p.torque};
  }

  // Aero increases normal load with speed squared, with a bounded tyre response.
  // Mechanical grip and agility are still separate: light cars can excel in hairpins.
  const aeroLoad=(p,v)=>Math.min(.72,p.aero*(v/55)**2);
  const mechanicalGrip=p=>1+clamp((.48-p.cg)*.30,-.04,.055);
  const tyreGrip=(s,v,surface=1)=>s.turn*surface*mechanicalGrip(s.physics)*(1+.60*aeroLoad(s.physics,v)*Math.min(1,surface));
  function lateralLimit(s,v,surface=1){return 9.4*1.28*tyreGrip(s,v,surface);}
  function apexSpeed(s,k,surface=1){
    if(k<.0008)return s.speed;
    // Solve v² k = a0 (1 + c v²) exactly up to the downforce cap.
    const a0=lateralLimit(s,0,surface)*.86,p=s.physics,c=.60*Math.min(1,surface);
    const denominator=k-a0*c*p.aero/(55*55);
    const uncapped=denominator>0?Math.sqrt(a0/denominator):Infinity;
    const capped=Math.sqrt(a0*(1+c*.72)/k);
    return Math.min(s.speed,uncapped,capped);
  }
  // Shared by the actual brake pedal and the visual braking forecast.
  function brakeForceFor(s,v,surface=1,reserve=1){
    const p=s.physics,massFactor=clamp((1450/p.mass)**.10,.93,1.08);
    const grip=surface*s.turn*(1+.30*p.aero*clamp((v/65)**2,0,1.65));
    return Math.min(s.brake*massFactor,9.81*grip*(.80+s.brake*.012)*reserve);
  }
  function brakingDeceleration(s,v,surface=1,slope=0,curvature=0){
    const lateralUse=v*v*Math.abs(curvature)/Math.max(1,lateralLimit(s,v,surface)*.95);
    const reserve=Math.sqrt(1-Math.min(.80,lateralUse*lateralUse*.36));
    const drag=.65+v*.018+v*v*(.00014+aeroLoad(s.physics,v)*.000025);
    return Math.max(.5,brakeForceFor(s,v,surface,reserve)+drag+9.81*slope);
  }
  function dynamics(car,track,off,dirt,gas,brake){
    const s=car.stats,p=s.physics,v=car.v;
    const material=track.geoReference?surfaceAt(track,car.d,car.x):null;
    const surface=material?({road:1,kerb:.90,runoff:.82,gravel:.40,grass:.48}[material]??1):off?.53:dirt?.80*p.gravel:1;
    const downforce=aeroLoad(p,v);
    const load=clamp(car.load||0,-.32,.32);
    const front=clamp(p.front-load,.30,.72);
    const driveGrip=p.drive==='AWD'?1.09:p.drive==='FWD'?.94+front*.10:.94+(1-front)*.13;
    const grip=tyreGrip(s,v,surface);
    const massFactor=clamp((1450/p.mass)**.10,.93,1.08);
    const lowAgility=clamp(1+(p.steer-1)*.27+(1-p.inertia)*.11,.87,1.17);
    const gripBias=p.drive==='FWD'?1+.035*(gas?1:0):p.drive==='RWD'?1-.035*(gas?1:0):1;
    return {grip,front,driveGrip,massFactor,lowAgility,gripBias,downforce,material};
  }

  // Simcade aid: scan the road ahead and choose a braking envelope, rather than
  // requiring keyboard players to estimate a corner radius from a 2D perspective.
  const curvature=(track,d)=>track.curvatureAt?track.curvatureAt(d):track.at(d).k;
  function cornerSpeed(car,track){
    if(track.drag)return car.stats.speed;
    const v=car.v,p=car.stats.physics,s=car.stats;
    const dirt=track.scene===2;
    const surface=dirt?.80*p.gravel:1;
    const grip=tyreGrip(s,v,surface);
    const braking=6.8*clamp(grip,.72,1.50);
    const look=clamp(v*v/(2*braking)+v*.42,45,210);
    let allowed=s.speed;
    for(let d=0;d<=look;d+=8){
      const k=Math.abs(curvature(track,car.d+d));
      if(k<.0008)continue;
      const apex=apexSpeed(s,k,surface);
      const distance=Math.max(0,d-v*.30-7);
      allowed=Math.min(allowed,Math.sqrt(apex*apex+2*braking*distance));
    }
    return allowed;
  }

  function recoverCar(car,track){
    car.x=track.drag?(car.id?1.8:-1.8):0;
    car.yaw=0;car.steering=0;car.slip=0;car.roll=0;car.pitch=0;car.load=0;car.vx=0;car.v=0;car.gear=1;car.resetFor=1.5;car.impactX=0;car.hit=0;
  }

  function drive(car,track,mask,dt){
    const stats=car.stats;
    const gas=Boolean(mask&FLAG.gas),brake=Boolean(mask&FLAG.brake),reset=Boolean(mask&FLAG.recover);
    const input=Number(Boolean(mask&FLAG.right))-Number(Boolean(mask&FLAG.left));
    if(reset&&!car.resetHeld&&car.resetFor<=0)recoverCar(car,track);
    car.resetHeld=reset;
    if(car.resetFor>0){car.resetFor=Math.max(0,car.resetFor-dt);return;}
    const road=track.at(car.d),edge=widthAt(track,car.d)-.77;
    const material=track.geoReference?surfaceAt(track,car.d,car.x):null;
    const off=material?material==='grass'||material==='gravel':Math.abs(car.x)>edge, dirt=track.scene===2&&!track.drag;
    const transmissionState=transmission(car,gas,Boolean(mask&FLAG.shift),track,dt);
    const p=stats.physics,phys=dynamics(car,track,off,dirt,gas,brake);
    const {grip,driveGrip,massFactor,lowAgility,gripBias,downforce}=phys;
    const wheelbase=p.wheelbase;
    // An acceleration-rated game model, with load-sensitive tyres and speed-dependent aero.
    const maxG=9.4*grip*(track.drag?1:1.28)*(brake?.95:1)*(1+(lowAgility-1)*clamp(1-car.v/45,0,1));
    const physical=Math.atan(wheelbase*maxG/Math.max(18,car.v*car.v));
    const lock=clamp(physical*1.45,.012,.39*lowAgility);
    const preferred=input*lock;
    const reversing=input&&Math.sign(car.steering)!==input;
    const response=(input?(reversing?17:11.5-clamp(car.v/28,0,1)*2):19)*p.steer/Math.sqrt(p.inertia);
    car.steering+=(preferred-car.steering)*(1-Math.exp(-dt*response));
    const requested=car.v*Math.tan(car.steering)/wheelbase;
    const slide=car.v*Math.abs(requested);
    const saturation=clamp((slide/maxG-.63)/.85,0,1);
    // FWD loses front-axle response under power; RWD rotates more under power.
    const under=p.drive==='FWD'?(gas?.23:.12):p.drive==='AWD'?.085:.035;
    const over=p.drive==='RWD'&&gas?.23*(1-.55*p.diff)*(1-.32*p.gripSetup):0;
    const yawLimit=maxG/Math.max(5,car.v);
    const recommended=cornerSpeed(car,track);
    // No road-following yaw component, lane target, or automatic recentering.
    // The local yaw angle is converted back to world heading as the road turns.
    // Releasing the key centers the front wheels, NOT the vehicle's heading.
    const overload=clamp((slide/maxG-.60)/.90,0,1);
    const yawRate=clamp(requested,-yawLimit,yawLimit)*(1-under*overload+over*overload*.85);
    const scrub=Math.max(0,slide-maxG)*(.12+.025*p.inertia);
    const loose=off?(material==='gravel'||(!material&&dirt)?'gravel':'grass'):null;
    const offLimit=loose?Math.min(transmissionState.cap*.38,loose==='gravel'?16:20):transmissionState.cap;
    const speedLimit=offLimit*(1-Math.max(0,car.heat-.63)*.23);
    const drag=.65+car.v*.018+car.v*car.v*(.00014+downforce*.000025);
    const driveLoss=clamp(1-saturation*(p.drive==='FWD'?.12:p.drive==='RWD'?.07:.025)*(1-.55*p.diff),.78,1);
    const longitudinalGrip=grip/tyreGrip(stats,car.v)*(stats.turn*(1+.30*p.aero*clamp((car.v/65)**2,0,1.65)));
    const longitudinal=9.81*longitudinalGrip*(1+downforce*.08),axle=p.drive==='AWD'?.96:p.drive==='FWD'?clamp(phys.front+.12,.54,.79):clamp(1-phys.front+.19,.57,.88);
    const reserve=Math.sqrt(1-Math.min(.80,(slide/maxG)**2*.36));
    const assist=track.drag||recommended>=stats.speed-.5?0:clamp((car.v-recommended*1.12-2)*.9,0,4);
    const throttle=track.drag||recommended>=stats.speed-.5?1:clamp(1-Math.max(0,car.v-recommended*1.10-1)*.07,.40,1);
    const engine=gas&&!brake?Math.min(stats.power*stats.traction*transmissionState.torque*massFactor*driveGrip*driveLoss*(1-Math.min(.93,(car.v/Math.max(1,speedLimit))**3)),longitudinal*axle*reserve)*throttle:0;
    const brakeForce=Math.max(assist,brake?brakeForceFor(stats,car.v,grip/tyreGrip(stats,car.v),reserve):0);
    const previous=car.v;
    const slopeLimit=track.nordschleifeDevelopment?.25:.12;
    const slope=track.geoReference?clamp(track.gradeAt?track.gradeAt(car.d):(track.at(car.d+4).y-track.at(car.d-4).y)/8,-slopeLimit,slopeLimit):0;
    // Static rolling resistance must stay below available traction, even
    // for a starter car on an uphill gravel trap. Speed-dependent drag
    // still makes leaving the asphalt a meaningful racing disadvantage.
    const resistance=loose==='gravel'?.45+.075*car.v+.009*car.v*car.v:
      loose==='grass'?.35+.065*car.v+.006*car.v*car.v:
      material==='runoff'?.38:material==='kerb'?.20:0;
    const looseOverspeed=loose?Math.max(0,car.v-speedLimit)*.45:0;
    car.v=clamp(car.v+(engine-drag-scrub-brakeForce-resistance-looseOverspeed-9.81*slope)*dt,0,
      loose?transmissionState.cap+10:speedLimit+10);
    const a=(car.v-previous)/dt;
    const desiredLoad=clamp(a*p.cg/(9.81*wheelbase),-.30,.30);
    car.load+=(desiredLoad-car.load)*(1-Math.exp(-dt*(4+5*p.damper)));
    const tendency=p.drive==='RWD'?1.18:p.drive==='FWD'?.78:.67;
    const slideCap=(dirt?.17:.105)*tendency*(1-.30*p.diff)*(1-.20*p.gripSetup);
    const targetSlip=clamp((slide-maxG)*.003+over*overload*.39+under*overload*.075,0,slideCap)*Math.sign(car.steering)*gripBias;
    car.slip+=(targetSlip-car.slip)*(1-Math.exp(-dt*(dirt?5.5:9)*p.damper));
    const roughness=(material==='kerb'?.012:material==='gravel'?.018:material==='grass'?.012:dirt&&p.travel?.009:0)*Math.sin(car.d*1.1)*Math.sin(car.d*.37)*clamp(car.v/24,0,1);
    const rollTarget=clamp(-yawRate*car.v/9.81*p.cg*.060/(p.spring+.25)+roughness,-.095,.095);
    const pitchTarget=clamp(car.load*.20/(p.spring+.25)+roughness*.65,-.065,.065);
    const damping=1-Math.exp(-dt*(4+6*p.damper));
    car.roll+=(rollTarget-car.roll)*damping;car.pitch+=(pitchTarget-car.pitch)*damping;
    const direction=car.yaw-car.slip;
    const forward=car.v*Math.cos(direction);
    const lateral=car.v*Math.sin(direction)+car.impactX;
    const stepD=forward*dt/clamp(1-road.k*car.x,.56,1.54);
    car.d=Math.max(-36,car.d+stepD);
    car.yaw=roundAngle(car.yaw+yawRate*dt-roundAngle(track.at(car.d).heading-road.heading));

    car.vx=lateral;
    car.x+=lateral*dt;
    car.impactX*=Math.exp(-dt*5.2);
    car.heat=clamp(car.heat+(gas&&car.v>speedLimit*.72?.043:-.115)*dt*(stats.fluids?.45:1),0,1);
  }

  function botDrive(car,race,dt){
    const {track,elapsed:clock,cars}=race;
    const curve=Math.max(Math.abs(curvature(track,car.d+10)),Math.abs(curvature(track,car.d+30)),Math.abs(curvature(track,car.d+55)));
    const disadvantage=[0,-1.7,-.4,1.2,2.5][car.id];
    const p=car.stats.physics;
    // Fixed finale difficulty envelope for the four rivals. Keep the
    // player surrogate benchmark unchanged so revisions are comparable.
    const grid=race.nordschleifeCareer?(car.id===0?{pace:car.stats.speed*.72,corner:.87}:{pace:Math.min(car.stats.speed*.70,[0,55,59,57,62][car.id]),corner:[.87,.83,.84,.85,.85][car.id]}):BOT_GRID[race.index];
    let desired=Math.min(car.stats.speed*.96,(grid?.pace??track.pace)+disadvantage+Math.sin(car.d/135+car.id)*1.8,
      apexSpeed(car.stats,curve,track.scene===2?.80*p.gravel:1)*(grid?grid.corner+(car.id-2)*.018:.78+car.id*.024));
    let target=(lanes[car.id-1]??0)+Math.sin(car.d/76+car.id)*.49+Math.sin(clock*.41+car.id)*.36;
    const lead=cars.find(other=>other!==car&&!other.finish&&other.d>car.d&&other.d<car.d+5+car.v*.27&&
      Math.abs(other.x-target)<1.9&&other.v+1<car.v);
    if(lead){
      const pass=clamp(lead.x+(lead.x<=0?2.45:-2.45),-widthAt(track,car.d)+1.25,widthAt(track,car.d)-1.25);
      if(!cars.some(other=>other!==car&&Math.abs(other.d-car.d)<6&&Math.abs(other.x-pass)<1.9))target=pass;
      if(Math.abs(car.x-lead.x)<1.85)desired=Math.min(desired,lead.v+Math.max(0,lead.d-car.d-4.9)*.95);
    }
    if(track.nordschleifeDevelopment){
      // In the development game, adapt lane targets to the asymmetric
      // road envelope instead of following a fixed GP lane.
      const margin=1.15;
      const left=Math.min(track.widthAt(car.d,-1),track.widthAt(car.d+car.v*.6,-1));
      const right=Math.min(track.widthAt(car.d,1),track.widthAt(car.d+car.v*.6,1));
      target=clamp(target,-left+margin,right-margin);
    }
    car.v+=clamp(desired-car.v,-Math.min(15,car.stats.brake*.80)*dt,(7.3+car.id*.4+(grid?1.5:0))*clamp(car.stats.power/13,.82,grid?1.4:1.14)*dt);
    car.vx=clamp((target-car.x)*1.25,-2.7,2.7)*clamp(car.v/6,0,1)+car.impactX;
    car.x+=car.vx*dt;
    const heading=Math.atan2(car.vx,Math.max(2,car.v));
    const steering=Math.atan(track.at(car.d+car.v*.14).k*p.wheelbase)+(heading-car.yaw)*1.6;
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
    const ma=a.stats.physics.mass,mb=b.stats.physics.mass,wa=mb/(ma+mb),wb=ma/(ma+mb),correction=depth+.012;
    a.x-=nx*correction*wa;b.x+=nx*correction*wb;
    a.d=Math.max(-36,a.d-nd*correction*wa);b.d=Math.max(-36,b.d+nd*correction*wb);
    const closing=(a.vx-b.vx)*nx+(a.v*u.c-b.v*v.c)*nd;
    if(closing<=.2)return;
    const impulse=Math.min(closing*1.08,40);
    a.v=clamp(a.v-impulse*wa*nd*u.c,0,a.stats.speed+10);
    b.v=clamp(b.v+impulse*wb*nd*v.c,0,b.stats.speed+10);
    a.impactX=clamp(a.impactX-nx*impulse*wa,-9,9);
    b.impactX=clamp(b.impactX+nx*impulse*wb,-9,9);
    for(const [car,side] of [[a,-1],[b,1]]){
      car.yaw=roundAngle(car.yaw+nx*side*Math.min(.10,impulse*.007/car.stats.physics.inertia));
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
      race.done=race.online ? race.cars.every(c=>c.finish)||race.elapsed>=(race.development?1800:320) :
        Boolean(race.cars[0].finish)||race.elapsed>=(race.development?1800:320);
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
    const limit=race.development&&race.online?1800:320;
    if(!data||!Number.isSafeInteger(data.seq)||data.seq<=race.last||typeof data.done!=='boolean'
      ||!Number.isInteger(data.countdown)||data.countdown<0||data.countdown>301
      ||!Number.isInteger(data.elapsed)||data.elapsed<0||data.elapsed>limit*100+2
      ||!Array.isArray(data.cars)||data.cars.length!==2
      ||data.cars.some(row=>!Array.isArray(row)||row.length!==values.length||row.some(n=>!Number.isFinite(n)||Math.abs(n)>race.track.length+10)))return false;
    if(data.cars.some((row,i)=>row[9]>race.cars[i].stats.physics.gears.length||row[0]<-38||Math.abs(row[1])>barrier(race.track,row[0],Math.sign(row[1]))+.08||row[2]<0||row[2]>120||row[4]<0||row[4]>limit+.02||row[5]<0||row[5]>1
      ||Math.abs(row[7])>3.16||row[9]<1||row[9]>7||row[10]<0||row[10]>1.1||Math.abs(row[13])>.30||Math.abs(row[14])>.11||Math.abs(row[15])>.08||Math.abs(row[16])>.33))return false;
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
  root.GarageRepublicRace={FLAG,MODES,VERSION,findMode,tracks,dragTracks,roundAngle,barrier,create,createDevelopmentRace,createNordschleifeDuel,step,order,verdict,frame,receive,courseMap,dynamics,cornerSpeed,widthAt,gpEdge,surfaceAt,lateralLimit,apexSpeed,brakeForceFor,brakingDeceleration,makeElevationProfile};
})(globalThis);
